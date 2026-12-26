"""Prepara um vídeo para o estilo bonito: corta, tira quadros, transcreve e recorta a pessoa.

Uso: python3 preparar.py <projeto.json> <pasta_dos_clipes> <pasta_trabalho>

projeto.json -> "segmentos": [["1.mov", inicio, fim], ...]  (tempos do clipe original)
Gera na pasta de trabalho: corte.mov, voz.wav, q/0001.jpg..., palavras.json, m/ (máscara) e ma/ (alfa)
"""
import json, os, subprocess, sys, glob
import numpy as np


TONEMAP = ('zscale=tin={tin}:min=bt2020nc:pin=bt2020:rin=tv:t=linear:npl=203,format=gbrpf32le,'
           'zscale=p=bt709,tonemap=reinhard:param=0.6:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=saturation=1.1')

def sh(*a):
    subprocess.run(a, check=True)


def main():
    proj, clipes, trab = sys.argv[1:4]
    P = json.load(open(proj, encoding='utf-8'))
    os.makedirs(trab, exist_ok=True)
    # 0) tirar pausas: divide cada segmento onde a fala para por mais de 0,6 s (usa <clipe>.words.json)
    segs = []
    for k, sg in enumerate(P['segmentos']):
        c, a, b = sg[:3]
        manter = len(sg) > 3 and sg[3] == 'manter'   # trecho sem fala que deve ficar (ex.: pulo na piscina)
        wj = os.path.join(clipes, c.rsplit('.', 1)[0] + '.words.json')
        if P.get('tirar_pausas') and not manter and os.path.exists(wj):
            ws = [w for w in json.load(open(wj, encoding='utf-8')) if w['s'] >= a - 0.05 and w['e'] <= b + 0.3]
            ini = a
            for w0, w1 in zip(ws, ws[1:]):
                if w1['s'] - w0['e'] > P.get('pausa_max', 0.6):
                    segs.append([c, ini, min(b, w0['e'] + 0.18), k]); ini = max(a, w1['s'] - 0.12)
            segs.append([c, ini, b, k])
        else:
            segs.append([c, a, b, k])
    segs = [s_ for s_ in segs if s_[2] - s_[1] > 0.12]
    json.dump(segs, open(os.path.join(trab, 'segmentos.json'), 'w'))
    # 1) corte
    f, ins, n = '', [], len(segs)
    # vídeo de iPhone vem em HDR (HLG/PQ): converte para cor normal (SDR) com tonemap, senão fica esbranquiçado
    def cor(c):
        tr = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_transfer',
                             '-of', 'csv=p=0', os.path.join(clipes, c)], capture_output=True, text=True).stdout.strip()
        return TONEMAP.format(tin=tr) + ',' if tr in ('arib-std-b67', 'smpte2084') else ''
    for i, (c, a, b, _) in enumerate(segs):
        d = b - a
        ins += ['-ss', f'{a:.3f}', '-t', f'{d:.3f}', '-i', os.path.join(clipes, c)]   # pula direto pro trecho
        f += (f"[{i}:v]{cor(c)}setpts=PTS-STARTPTS,fps=30,scale=1080:1920:force_original_aspect_ratio=increase,"
              f"crop=1080:1920,setsar=1[v{i}];"
              f"[{i}:a]asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=mono,"
              f"afade=t=in:d=0.02,afade=t=out:st={d - 0.03:.3f}:d=0.03[a{i}];")
    f += ''.join(f'[v{i}][a{i}]' for i in range(n)) + f'concat=n={n}:v=1:a=1[v][a]'
    sh('ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', f, '-map', '[v]', '-map', '[a]',
       '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'pcm_s16le', os.path.join(trab, 'corte.mov'))
    sh('ffmpeg', '-v', 'error', '-y', '-i', os.path.join(trab, 'corte.mov'), '-vn', '-c:a', 'pcm_s16le', os.path.join(trab, 'voz.wav'))
    q = os.path.join(trab, 'q'); os.makedirs(q, exist_ok=True)
    sh('ffmpeg', '-v', 'error', '-y', '-i', os.path.join(trab, 'corte.mov'), '-q:v', '2', os.path.join(q, '%04d.jpg'))
    print('cortado:', len(os.listdir(q)), 'quadros', flush=True)

    # 2) transcrição palavra por palavra do corte
    from faster_whisper import WhisperModel
    m = WhisperModel('medium', device='cpu', compute_type='int8')
    a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(trab, 'voz.wav'), '-ac', '1', '-ar', '16000',
                                      '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
    segs, _ = m.transcribe(a, language='pt', beam_size=5, word_timestamps=True, initial_prompt=P.get('dica', ''))
    pal = []
    for s in segs:
        print(f'  [{s.start:5.2f}] {s.text.strip()}', flush=True)
        pal += [{'w': w.word.strip(), 's': round(w.start, 2), 'e': round(w.end, 2)} for w in s.words]
    json.dump(pal, open(os.path.join(trab, 'palavras.json'), 'w'), ensure_ascii=False)
    del m

    # 3) recorte da pessoa (máscara + alfa); "sem_recorte": pula (as máscaras são feitas à parte)
    if P.get('sem_recorte'):
        print('sem recorte', flush=True); return
    from PIL import Image, ImageFilter
    from rembg import new_session, remove
    ses = new_session('u2net_human_seg')
    md, mad = os.path.join(trab, 'm'), os.path.join(trab, 'ma')
    os.makedirs(md, exist_ok=True); os.makedirs(mad, exist_ok=True)
    prev = None
    for p in sorted(glob.glob(os.path.join(q, '*.jpg'))):
        im = Image.open(p).convert('RGB')
        mk = np.asarray(remove(im.resize((540, 960)), session=ses, only_mask=True), dtype=np.float32) / 255
        if prev is not None and abs(mk.mean() - prev.mean()) < 0.03:
            mk = .65 * mk + .35 * prev           # tira o tremido (mas não arrasta nos cortes)
        prev = mk
        al = Image.fromarray((np.clip(mk, 0, 1) * 255).astype(np.uint8), 'L').resize(im.size, Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5))
        nome = os.path.basename(p)[:-4] + '.png'
        al.save(os.path.join(md, nome))
        la = Image.new('LA', al.size, 255); la.putalpha(al); la.save(os.path.join(mad, nome))
    print('recorte pronto', flush=True)


if __name__ == '__main__':
    main()
