# Coloca a letra no vídeo, palavra por palavra, no estilo da referência ("Love ... Me" dividido e as palavras soltas no centro).
# uso: python montar.py <video> <saida.mp4>
import sys, os, json, subprocess
VID, OUT = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
TMP = OUT + '.tmp'; os.makedirs(TMP, exist_ok=True)
W, H = 1920, 1080
VERM, BRANCO = '#E3262F', '#FFFFFF'
# (início, fim, id) — tempos da letra medidos na voz
TL = []
def frase(said, do, love, me, fim, cor):
    TL.extend([(said, do, 'w_said'), (do, love, 'w_do'), (love, fim, f'love_{cor}'), (me, fim, f'me_{cor}')])
frase(0.10, 0.34, 0.66, 1.04, 3.10, 'v')
frase(3.18, 3.48, 3.80, 4.06, 6.14, 'b')
frase(6.30, 6.56, 6.90, 7.20, 8.98, 'v')
frase(9.15, 9.56, 9.78, 10.08, 10.54, 'v')
TL += [(10.54, 11.04, 'w_tell'), (11.04, 11.28, 'w_only'), (11.28, 12.40, 'w_partly'),
       (12.42, 12.66, 'w_love'), (12.66, 12.86, 'w_my'), (12.86, 13.48, 'w_bed'), (13.48, 13.66, 'w_my'), (13.66, 14.02, 'w_mama'),
       (14.02, 14.34, 'w_im'), (14.34, 14.98, 'w_sorry')]
frase(15.15, 15.40, 15.75, 16.05, 99, 'b')
PAL = dict(said='Said', do='Do', tell='Tell her', only='Only', partly='Partly', love='Love', my='My', bed='Bed', mama='Mama', im="I'm", sorry='Sorry')
itens = [dict(id=f'w_{k}', txt=v, tam=150, cor=BRANCO, y=700) for k, v in PAL.items()]
for c, cor in (('v', VERM), ('b', BRANCO)):
    itens += [dict(id=f'love_{c}', txt='Love', tam=250, cor=cor, lado='esq', x=110, y=90), dict(id=f'me_{c}', txt='Me', tam=250, cor=cor, lado='dir', x=150, y=90)]
json.dump(itens, open(os.path.join(TMP, 'itens.json'), 'w'))
subprocess.run(['node', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'textos.js'), os.path.join(TMP, 'itens.json'), TMP, str(W), str(H)], check=True)
ids = sorted({i for _, _, i in TL})
ent = []; [ent.extend(['-loop', '1', '-i', os.path.join(TMP, i + '.png')]) for i in ids]
fc = f'[0:v]fps=30,scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,format=yuv420p[c0]'
k = 0
for a, b, i in TL:
    n = ids.index(i) + 1
    fc += f";[{n}:v]format=rgba,fade=in:st={a:.2f}:d=0.07:alpha=1[t{k}];[c{k}][t{k}]overlay=0:0:enable='between(t,{a:.2f},{b:.2f})':shortest=0[c{k + 1}]"
    k += 1
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', VID], capture_output=True, text=True).stdout)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', VID, *ent, '-filter_complex', fc, '-map', f'[c{k}]', '-map', '0:a:0', '-t', f'{dur:.3f}',
                '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT], check=True)
print('OK', OUT)
