# Edição engraçada de Natal (vídeos da equipe decorando a firma).
# uso: python montar.py <pasta-com-os-videos> <pasta-saida>
# Músicas: melodias de domínio público (Jingle Bells, We Wish You a Merry Christmas) arranjadas e sintetizadas aqui.
import sys, os, json, subprocess, wave, numpy as np

SRC, OUT = os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2])
TMP = os.path.join(OUT, 'tmp'); os.makedirs(TMP, exist_ok=True)
AQUI = os.path.dirname(os.path.abspath(__file__))
SR, FPS, W, H = 48000, 30, 1080, 1920
def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)

# ---------------- roteiro ----------------
# tipo: v (vídeo) | img (foto) | quadro (frame congelado de um vídeo)
# som: 'manter' (áudio original) | 'mudo';  zoom: 'empurra' (aproxima devagar) | lista de (t, força) pra "punch"
SEG = [
 dict(id='desfile', src='v11', ss=0.5, to=7.0, zoom='empurra', mus='sexy', leg=[(0, 2.2, dict(t='OPERAÇÃO <b>NATAL</b><br>NA FIRMA 🎄')), (2.2, None, dict(t='QUANDO O CHEFE<br><b>NÃO TÁ OLHANDO</b> 💅', p='🔥 DESFILE DE GUIRLANDA'))], sfx=[(2.3, 'assobio', .7), (4.2, 'brilho', .5)]),
 dict(id='nota1', src='v01', ss=0, to=2.6, mus='sexy', leg=[(0, None, dict(p='JURADOS: NOTA 10 ⭐', g=1, py=1300, e=[('😍', 760, 380, 12)]))], sfx=[(0.05, 'ding', .6), (0.8, 'assobio', .5)]),
 dict(id='nota2', src='v02', ss=0, to=1.9, mus='sexy', leg=[(0, None, dict(p='NOTA 1000 ⭐⭐⭐', py=1300, e=[('🤩', 120, 380, -12)]))], sfx=[(0.05, 'ding', .6)]),
 dict(id='nota3', src='v21', ss=0, to=2.65, mus='sexy', leg=[(0, None, dict(p='ELEGÂNCIA NÍVEL MÁXIMO 👑', g=1, py=1300))], sfx=[(0.05, 'ding', .7), (2.35, 'risco', 1.0)]),
 dict(id='missao', src='v09', ss=0, to=3.5, mus='jb', leg=[(0, None, dict(t='ENFIM...<br><b>HORA DE TRABALHAR</b> 😅', p='MISSÃO: DEIXAR TUDO NATALINO'))], sfx=[(0.1, 'pop', .6)]),
 dict(id='material', src='v15', ss=0, to=5.0, vel=1.25, mus='jb', leg=[(0, None, dict(t='MATERIAL<br><b>CHEGOU</b> ✅', e=[('📦', 760, 1250, 10)]))], sfx=[(0.1, 'pop', .5), (3.4, 'whoosh', .5)]),
 dict(id='lacos', src='v12', ss=0, to=4.0, vel=1.33, mus='jb', leg=[(0, None, dict(t='PRODUÇÃO DE LAÇO<br><b>EM ESCALA INDUSTRIAL</b> 🎀'))], sfx=[(0.1, 'pop', .5)]),
 dict(id='ponta', src='v04', ss=0, to=2.4, som='manter', mus='ww', zoom=[(0.8, .12), (1.25, .22), (1.7, .32)], leg=[(0, None, dict(t='PERAÍ...<br><b>TEM ALGO ERRADO</b> 🤔', y=260))], sfx=[(0.8, 'dun', .9)]),
 dict(id='ponta2', tipo='quadro', src='v04', em=2.2, dur=1.6, girar=True, zoom=[(0, .12)], mus='ww', leg=[(0, None, dict(t='AGORA SIM 👍<br><b>CONSERTADO</b>', y=260))], sfx=[(0, 'giro', .7), (0.5, 'boing', .8)]),
 dict(id='faxina', src='v13', ss=0, to=8.8, som='manter', mus='ww', zoom=[(6.4, .2)], treme=[(6.4, .4, 14)], leg=[(0, None, dict(t='A ÚNICA<br><b>TRABALHANDO DE VERDADE</b> 🧹😤'))], sfx=[(6.4, 'vineboom', .9)]),
 dict(id='escada', src='v18', ss=0, to=2.05, mus='ww', leg=[(0, None, dict(t='ÚLTIMA GUIRLANDA,<br><b>TUDO SOB CONTROLE</b> 😎'))], sfx=[(1.75, 'risco', .9)]),
 dict(id='escada2', tipo='quadro', src='v18', em=2.05, dur=1.0, zoom=[(0, .2)], treme=[(0, .8, 30)], mus='nada', leg=[(0, None, dict(t='NÃÃÃÃO 😱', y=300))], sfx=[(0, 'boom', 1.0)]),
 dict(id='replay', src='v18', ss=1.1, to=2.9, vel=0.4, mus='nada', leg=[(0, None, dict(p='🔁 REPLAY EM CÂMERA LENTA', py=300))], sfx=[(0, 'rebobina', .7), (2.4, 'trombone', .9)]),
 dict(id='voou', src='v03', ss=0, to=6.0, vel=2.0, mus='ww', leg=[(0, None, dict(t='A GUIRLANDA<br><b>VOOU</b> 💨'))], sfx=[(0.1, 'whoosh', .7), (1.5, 'whoosh', .6)]),
 dict(id='danca', src='v17', ss=0, to=8.0, som='manter', mus='ww', leg=[(0, None, dict(t='QUANDO TOCA MÚSICA<br><b>DE NATAL NO ESCRITÓRIO</b> 💃'))], sfx=[(5.4, 'giro', .7)]),
 dict(id='paz', src='v07', ss=95.5, to=107.0, som='manter', mus='ww', zoom=[(3.0, .2), (5.6, .2)], treme=[(3.0, .3, 10), (5.6, .3, 10)], leg=[(0, 8.3, dict(t='CLIMA DE<br><b>PAZ E HARMONIA</b> 😇')), (8.3, None, dict(t='E ELA LÁ ATRÁS<br><b>DANÇANDO</b> 😂'))], sfx=[(3.0, 'vineboom', .7), (5.6, 'vineboom', .7), (8.3, 'pop', .6)]),
 dict(id='pose', src='v05', ss=2.0, to=8.0, mus='jb', leg=[(0, None, dict(t='ENQUANTO ISSO,<br><b>A PROFISSIONAL</b> ✨'))], sfx=[(0.1, 'brilho', .5), (2.5, 'assobio', .5)]),
 dict(id='rapido', src='v05', ss=25, to=205, vel=18, mus='jbrapido', leg=[(0, None, dict(t='⏩ 3 MINUTOS<br><b>DEPOIS...</b>', p='x18 🚀', py=1330))], sfx=[(0, 'tique', .6)]),
 dict(id='arvore2', src='v08', ss=0, to=8.0, vel=1.5, mus='jb', leg=[(0, None, dict(t='CADA BOLINHA<br><b>NO LUGAR CERTO</b> 🎄'))], sfx=[(0.1, 'pop', .5)]),
 dict(id='clima', src='v19', ss=0, to=5.3, mus='jb', leg=[(0, None, dict(t='CLIMA DE NATAL:<br><b>ATIVADO</b> 💃🎅'))], sfx=[(0.1, 'sino', .6)]),
 dict(id='final', src='v14', ss=0, to=8.3, zoom='empurra', mus='ww', leg=[(0, 4.0, dict(t='MISSÃO<br><b>CUMPRIDA</b> ✅', p='🎄 FICOU LINDO DEMAIS!', g=1, e=[('✨', 80, 560, 0), ('✨', 860, 820, 0), ('⭐', 840, 420, 10)])), (4.0, None, dict(t='<b>FELIZ NATAL</b><br>E UM PRÓSPERO<br>ANO NOVO! 🎄✨', y=220, p='COM CARINHO, DA EQUIPE ❤️', py=1360))], sfx=[(0.1, 'brilho', .7), (4.0, 'sino', .8), (7.6, 'ding', .7)]),
]

# ---------------- legendas ----------------
legs = []
for s in SEG:
    for k, (a0, a1, l) in enumerate(s['leg']):
        l = dict(l); l['id'] = f"{s['id']}-{k}"; legs.append(l)
json.dump(legs, open(os.path.join(TMP, 'legendas.json'), 'w'), ensure_ascii=False)
subprocess.run(['node', os.path.join(AQUI, 'legendas.js'), os.path.join(TMP, 'legendas.json'), TMP], check=True)

# ---------------- trechos ----------------
def expr_zoom(z, dur):
    if z == 'empurra': return f'(1+0.10*t/{dur:.3f})'
    if isinstance(z, list) and z: return '(1+' + '+'.join(f'{f}*between(t,{a},{a + .45})*(1-(t-{a})/0.6)' for a, f in z) + ')'
    return '1'

partes = []
for s in SEG:
    out = os.path.join(TMP, s['id'] + '.mp4'); tipo = s.get('tipo', 'v'); vel = s.get('vel', 1.0)
    if tipo == 'img':
        dur = s['dur']; ent = ['-loop', '1', '-t', f'{dur}', '-i', os.path.join(SRC, s['src'])]
    elif tipo == 'quadro':
        dur = s['dur']; png = os.path.join(TMP, s['id'] + '_q.png')
        ff('-ss', str(s['em']), '-i', os.path.join(SRC, s['src'] + '.mp4'), '-frames:v', '1', png)
        ent = ['-loop', '1', '-t', f'{dur}', '-i', png]
    else:
        dur = (s['to'] - s['ss']) / vel; ent = ['-ss', str(s['ss']), '-to', str(s['to']), '-i', os.path.join(SRC, s['src'] + '.mp4')]
    z = expr_zoom(s.get('zoom'), dur)
    v = f'[0:v]setpts=PTS/{vel},' if tipo == 'v' else '[0:v]'
    if tipo == 'img':   # foto inteira por cima de um fundo desfocado
        v += f'fps={FPS},split[f1][f2];[f1]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=30:3,eq=brightness=-0.08[fb];[f2]scale={W}:-2[ff];[fb][ff]overlay=0:(H-h)/2+80,setsar=1'
    else:
        v += f'fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1'
    if s.get('girar'): v += ',hflip,vflip'
    tr = s.get('treme')
    if tr:
        z = z if z != '1' else '1'
        z = f'({z})*1.05'
        ex = '+'.join(f'{amp}*between(t,{a0},{a0 + d})' for a0, d, amp in tr)
        v += f",scale=w='{W}*{z}':h='{H}*{z}':eval=frame,crop={W}:{H}:x='(iw-ow)/2+({ex})*sin(t*83)':y='(ih-oh)/2+({ex})*cos(t*71)'"
    elif z != '1': v += f",scale=w='{W}*{z}':h='{H}*{z}':eval=frame,crop={W}:{H}"
    v += f',trim=duration={dur:.3f},format=yuv420p[c0]'
    nl = len(s['leg'])
    for k, (a0, a1, _) in enumerate(s['leg']):
        a1 = dur + 1 if a1 is None else a1
        v += f";[{k + 1}:v]format=rgba[l{k}];[c{k}][l{k}]overlay=x=0:y='-70*exp(-(t-{a0})*7)*cos((t-{a0})*20)':enable='between(t,{a0},{a1})':shortest=0[c{k + 1}]"
    v += f';[c{nl}]null[v]'
    VOZ = 'highpass=f=110,lowpass=f=8500,afftdn=nf=-28:tn=1,equalizer=f=220:t=q:w=1:g=-5,equalizer=f=2800:t=q:w=1.3:g=7,equalizer=f=5500:t=q:w=1:g=3,acompressor=threshold=-26dB:ratio=5:attack=4:release=90:makeup=10,dynaudnorm=f=120:g=11:p=0.92:m=20'
    legin = []
    for k in range(len(s['leg'])): legin += ['-loop', '1', '-t', f'{dur:.3f}', '-i', os.path.join(TMP, f"{s['id']}-{k}.png")]
    if s.get('som') == 'manter' and tipo == 'v':
        a = f'[0:a]aresample={SR},aformat=channel_layouts=stereo,{VOZ},apad,atrim=duration={dur:.3f}[a]'
        amap = '[a]'; aent = []
    else:
        a = f'[{len(s["leg"]) + 1}:a]atrim=duration={dur:.3f}[a]'; amap = '[a]'; aent = ['-f', 'lavfi', '-t', f'{dur:.3f}', '-i', f'anullsrc=r={SR}:cl=stereo']
    ff(*ent, *legin, *aent,
       '-filter_complex', v + ';' + a, '-map', '[v]', '-map', amap, '-r', str(FPS), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
       '-c:a', 'pcm_s16le', '-t', f'{dur:.3f}', out.replace('.mp4', '.mov'))
    real = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out.replace('.mp4', '.mov')], capture_output=True, text=True).stdout)
    s['dur_real'] = real; partes.append(out.replace('.mp4', '.mov'))
    print(f"{s['id']:10s} {real:6.2f}s", flush=True)

lst = os.path.join(TMP, 'lista.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in partes))
ff('-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', os.path.join(TMP, 'junto.mov'))
TOTAL = sum(s['dur_real'] for s in SEG); print('TOTAL', round(TOTAL, 2))

# ---------------- síntese: efeitos ----------------
rng = np.random.default_rng(3)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(n, a=.003, d=.2): t = np.arange(n) / SR; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def tom(f, n, fase=0): return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, (n,))) / SR + fase)
def ruido(n): return rng.standard_normal(n)
def passabaixa(x, k=8): return np.convolve(x, np.ones(k) / k, 'same')
def sfx(nome):
    if nome == 'boing':
        n = int(.6 * SR); t = np.arange(n) / SR; f = 160 + 260 * np.exp(-t * 6) * (1 + .25 * np.sin(2 * np.pi * 18 * t)); return tom(f, n) * env(n, .002, .25) * .9
    if nome == 'pop': n = int(.12 * SR); t = np.arange(n) / SR; return tom(900 * np.exp(-t * 30) + 300, n) * env(n, .001, .03)
    if nome == 'ding':
        n = int(1.2 * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * g for f, d, g in [(1568, 3, .6), (3136, 5, .3), (4704, 8, .15)])
    if nome == 'sino':
        n = int(1.6 * SR); t = np.arange(n) / SR; return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) * g for f, d, g in [(1047, 2, .5), (2093, 3, .3), (2637, 4, .2), (3520, 6, .12)]) + passabaixa(ruido(n), 2) * np.exp(-t * 30) * .2
    if nome == 'whoosh':
        n = int(.55 * SR); t = np.arange(n) / SR; x = ruido(n); k = np.sin(np.pi * t / t[-1]) ** 2; return passabaixa(x, 6) * k * .7
    if nome == 'assobio':   # "fiu-fiu"
        n = int(.9 * SR); t = np.arange(n) / SR
        f = np.where(t < .3, 1400 + 1400 * t / .3, np.where(t < .45, 1000, 1200 + 1600 * np.clip((t - .45) / .3, 0, 1) - 1400 * np.clip((t - .75) / .15, 0, 1)))
        g = ((t < .3) | ((t > .45) & (t < .9))).astype(float); return tom(f, n) * passabaixa(g, 400) * .5
    if nome == 'brilho':
        n = int(1.0 * SR); y = np.zeros(n)
        for i in range(10): st = int(i * .07 * SR); m = n - st; tt = np.arange(m) / SR; y[st:] += np.sin(2 * np.pi * (2000 + 220 * i) * tt) * np.exp(-tt * 9) * .18
        return y
    if nome == 'giro':
        n = int(.7 * SR); t = np.arange(n) / SR; f = 300 + 900 * t / t[-1]; return tom(f, n) * (.5 + .5 * np.sin(2 * np.pi * 14 * t)) * env(n, .01, .5) * .45
    if nome == 'risco':   # arranhão de disco
        n = int(.5 * SR); t = np.arange(n) / SR; x = passabaixa(ruido(n), 3); f = 1 + 3 * np.abs(np.sin(2 * np.pi * 3 * t)); return x * np.sin(2 * np.pi * 60 * f * t) * env(n, .005, .25) * 1.2
    if nome == 'boom':
        n = int(1.2 * SR); t = np.arange(n) / SR; return (tom(40 + 80 * np.exp(-t * 8), n) + passabaixa(ruido(n), 40) * 2) * env(n, .002, .35) * .9
    if nome == 'rebobina':
        n = int(.6 * SR); t = np.arange(n) / SR; return tom(2000 - 1700 * t / t[-1], n) * (.6 + .4 * np.sin(2 * np.pi * 40 * t)) * .35
    if nome == 'apito':   # apito de escorregar (desce)
        n = int(1.1 * SR); t = np.arange(n) / SR; return tom(1800 - 1400 * (t / t[-1]) ** .8, n) * env(n, .02, .9) * .45
    if nome == 'tique':
        y = np.zeros(int(2.5 * SR))
        for i in range(20): st = int(i * .12 * SR); m = int(.02 * SR); y[st:st + m] += ruido(m) * np.exp(-np.arange(m) / SR * 300) * .5
        return y
    if nome == 'vineboom':
        n = int(.9 * SR); t = np.arange(n) / SR; x = tom(55 * np.exp(-t * 1.2) + 30, n) + .5 * tom(110 * np.exp(-t * 1.2) + 60, n); x = np.tanh(3 * x) + passabaixa(ruido(n), 30) * np.exp(-t * 20); return x * env(n, .003, .45) * .9
    if nome == 'dun':   # "dun dun duuun"
        y = np.zeros(int(2.0 * SR))
        for st, d, raiz in [(0, .28, 50), (.4, .28, 50), (.8, 1.1, 49)]:
            n = int((d + .3) * SR); t = np.arange(n) / SR; x = sum(sum(np.sin(2 * np.pi * hz(raiz + iv) * k * t) / k ** 1.3 for k in range(1, 7)) for iv in (0, 3, 7, 12)) * env(n, .006, d * .9 + .1)
            a0 = int(st * SR); y[a0:a0 + n] += x[:len(y) - a0] * .22
        return y
    if nome == 'trombone':   # "wah wah wah waaah"
        y = np.zeros(int(3.0 * SR))
        for st, d, m in [(0, .42, 58), (.48, .42, 57), (.96, .42, 56), (1.44, 1.3, 55)]:
            n = int(d * SR); t = np.arange(n) / SR; vib = 1 + (.012 * np.sin(2 * np.pi * 6 * t) if d > 1 else 0)
            f = hz(m) * vib; x = sum(np.sin(2 * np.pi * np.cumsum(f * k) / SR) / k for k in range(1, 9))
            wah = .5 + .5 * np.sin(np.pi * np.clip(t / d, 0, 1)) ; a0 = int(st * SR); y[a0:a0 + n] += x * wah * env(n, .03, d) * .25
        return y
    raise ValueError(nome)

# ---------------- síntese: músicas de Natal (domínio público) ----------------
JB = [(64,1),(64,1),(64,2),(64,1),(64,1),(64,2),(64,1),(67,1),(60,1.5),(62,.5),(64,4),(65,1),(65,1),(65,1.5),(65,.5),(65,1),(64,1),(64,1),(64,.5),(64,.5),(64,1),(62,1),(62,1),(64,1),(62,2),(67,2),
      (64,1),(64,1),(64,2),(64,1),(64,1),(64,2),(64,1),(67,1),(60,1.5),(62,.5),(64,4),(65,1),(65,1),(65,1.5),(65,.5),(65,1),(64,1),(64,1),(64,.5),(64,.5),(67,1),(67,1),(65,1),(62,1),(60,4)]
WW = [(67,1),(72,1),(72,.5),(74,.5),(72,.5),(71,.5),(69,1),(69,1),(69,1),(74,1),(74,.5),(76,.5),(74,.5),(72,.5),(71,1),(67,1),(67,1),(76,1),(76,.5),(77,.5),(76,.5),(74,.5),(72,1),(69,1),(67,.5),(67,.5),(69,1),(74,1),(71,1),(72,3)]
CORD = [(0, [0, 4, 7]), (7, [7, 11, 2]), (5, [5, 9, 0]), (9, [9, 0, 4]), (2, [2, 5, 9])]
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def nota(f, d, tipo):
    n = int((d + .5) * SR); t = np.arange(n) / SR
    if tipo == 'sino': return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 6) + .2 * np.sin(2 * np.pi * f * 3 * t) * np.exp(-t * 10)) * env(n, .002, .45)
    if tipo == 'baixo': return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.5 for k in range(1, 5)) * env(n, .005, .25)
    if tipo == 'pluck': return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 14)) * env(n, .002, .14)
def guizo(n): x = ruido(n); return np.diff(np.concatenate([[0], x])) * env(n, .001, .05) * .25
def musica(seq, bpm, dur, transp=0):
    y = np.zeros(int(dur * SR) + SR); b = 60 / bpm; t = 0.0; i = 0
    while t < dur:
        m, d = seq[i % len(seq)]; m += transp; f = hz(m); st = int(t * SR)
        def mix(s, g):
            e = min(len(y), st + len(s)); y[st:e] += g * s[:e - st]
        mix(nota(f, d * b, 'sino'), .30); mix(nota(f * 2, d * b, 'pluck'), .08)
        if (t / b) % 1 < 1e-6 or d >= 1:   # baixo no tempo
            pc = (m - transp) % 12; raiz = next((r for r, c in CORD if pc in c), 0)
            mix(nota(hz(36 + raiz + transp), b * .9, 'baixo'), .30)
        t += d * b; i += 1
    k = 0.0
    while k < dur:   # guizo de trenó + batida leve
        st = int(k * SR); seg = guizo(int(.1 * SR)); e = min(len(y), st + len(seg)); y[st:e] += seg[:e - st] * (1 if (k / (b / 2)) % 2 < 1e-6 else .6)
        if (k / b) % 2 < 1e-6:
            kk = sfx('pop') * .0; n2 = int(.25 * SR); tt = np.arange(n2) / SR; kick = np.sin(2 * np.pi * np.cumsum(50 + 70 * np.exp(-tt * 30)) / SR) * env(n2, .001, .12)
            e = min(len(y), st + n2); y[st:e] += .35 * kick[:e - st]
        k += b / 2
    return y[:int(dur * SR)]

SAX = [(69,.5),(72,.5),(74,1.5),(72,.5),(69,1),(67,.5),(69,.5),(71,1),(74,1),(71,1),(76,2),(74,.5),(72,.5),(71,1),(69,3),(None,1)]
PROG = [50, 43, 48, 45]   # Dm7 G7 Cmaj7 Am7
ACORDES = {50: [62, 65, 69, 72], 43: [55, 59, 62, 65], 48: [60, 64, 67, 71], 45: [57, 60, 64, 67]}
def sax(f, d):
    n = int((d + .25) * SR); t = np.arange(n) / SR; vib = 1 + .008 * np.sin(2 * np.pi * 5.5 * t) * np.clip(t / .3, 0, 1)
    x = sum(np.sin(2 * np.pi * np.cumsum(f * k * vib) / SR) * (1 / k) * (1 if k % 2 else .7) for k in range(1, 9))
    x = passabaixa(x, 5) + passabaixa(ruido(n), 3) * .05
    e = np.minimum(1, t / .06) * np.where(t < d, 1, np.exp(-(t - d) * 18)); return x * e * .35
def musica_sexy(dur, bpm=84):
    y = np.zeros(int(dur * SR) + SR); b = 60 / bpm; t = 0.0; i = 0
    def mix(s, st, g):
        e = min(len(y), st + len(s));
        if st < len(y): y[st:e] += g * s[:e - st]
    while t < dur:   # melodia de sax
        m, d = SAX[i % len(SAX)]
        if m: mix(sax(hz(m), d * b), int(t * SR), .9)
        t += d * b; i += 1
    compasso = 4 * b; c = 0
    while c * compasso < dur:
        r = PROG[c % 4]; st = int(c * compasso * SR)
        pad = sum(nota(hz(m), compasso * .95, 'sino') * .5 for m in ACORDES[r]); mix(pad * .25, st, .5)
        for bt, dd in [(0, .9), (1.5, .4), (2, .9), (3.5, .4)]: mix(nota(hz(r - 12), b * dd, 'baixo'), st + int(bt * b * SR), .5)
        for bt in (1, 3):   # estalo de dedo
            n = int(.06 * SR); sn = passabaixa(ruido(n), 2) * np.exp(-np.arange(n) / SR * 90); mix(sn, st + int(bt * b * SR), .35)
        c += 1
    return y[:int(dur * SR)]

# monta a trilha por blocos de música
t0 = 0.0; blocos = []
for s in SEG:
    m = s['mus']
    if blocos and blocos[-1][0] == m: blocos[-1][2] += s['dur_real']
    else: blocos.append([m, t0, s['dur_real']])
    t0 += s['dur_real']
N = int(TOTAL * SR) + SR
trilha = np.zeros(N); efeitos = np.zeros(N)
for m, ini, d in blocos:
    if m == 'nada': continue
    y = musica(JB, 168, d + .3) if m == 'jb' else musica(WW, 156, d + .3) if m == 'ww' else musica_sexy(d + .3) if m == 'sexy' else musica(JB, 290, d + .3, transp=5)
    fade = np.ones(len(y)); nf = int(.08 * SR); fade[:nf] = np.linspace(0, 1, nf); fade[-int(.3 * SR):] = np.linspace(1, 0, int(.3 * SR))
    st = int(ini * SR); e = min(N, st + len(y)); trilha[st:e] += (y * fade)[:e - st]
# abaixa a música onde tem fala original
ganho = np.ones(N) * .55; t0 = 0.0
for s in SEG:
    a, b_ = int(t0 * SR), int((t0 + s['dur_real']) * SR)
    if s.get('som') == 'manter': ganho[a:b_] = .045
    for tt, nome, vol in s.get('sfx', []):
        x = sfx(nome) * vol; st = int((t0 + tt) * SR); e = min(N, st + len(x)); efeitos[st:e] += x[:e - st]
    t0 += s['dur_real']
ganho = np.convolve(ganho, np.ones(int(.15 * SR)) / int(.15 * SR), 'same')
mix = trilha * ganho + efeitos * .55
mix /= max(1e-6, np.abs(mix).max()) * 1.05
with wave.open(os.path.join(TMP, 'musica.wav'), 'w') as o:
    o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix * 32767).astype(np.int16).tobytes())

final = os.path.join(OUT, 'natal-na-firma.mp4')
ff('-i', os.path.join(TMP, 'junto.mov'), '-i', os.path.join(TMP, 'musica.wav'),
   '-filter_complex', '[0:a]volume=2.2[f];[1:a]aformat=channel_layouts=stereo,volume=0.8[m];[f][m]amix=inputs=2:normalize=0,alimiter=limit=0.6:attack=1:release=50:level=disabled,loudnorm=I=-14:TP=-2:LRA=11,aresample=48000[a]',
   '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', final)
print('OK', final, round(TOTAL, 1), 's')
