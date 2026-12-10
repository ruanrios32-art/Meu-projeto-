"""Trilha ORIGINAL da vinheta, sintetizada do zero (sem samples, sem direitos de terceiros).
100 BPM, Ré maior. Cada efeito cai exatamente na batida em que algo acontece na tela.
Uso: python3 tools/musica.py   → musica.wav (48 kHz, estéreo)"""
import numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve

SR = 48000
BPM = 100
BEAT = 60 / BPM
DUR = 15.6
N = int(DUR * SR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)

def bt(b): return b * BEAT
def hz(n): return 440 * 2 ** ((n - 69) / 12)            # nota MIDI -> Hz

def add(sig, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i] * gain
    L[i:i + len(sig)] += sig * np.sqrt((1 - pan) / 2) * 1.414
    R[i:i + len(sig)] += sig * np.sqrt((1 + pan) / 2) * 1.414

def tt(d): return np.arange(int(d * SR)) / SR

def lp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'low', fs=SR, output='sos'), x)

def hp(x, fc, order=2):
    return sosfilt(butter(order, fc, 'high', fs=SR, output='sos'), x)

def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], 'band', fs=SR, output='sos'), x)

# ------------------------------ instrumentos ------------------------------
def marimba(f, d=0.9):
    t = tt(d)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 22)
    s += 0.15 * np.sin(2 * np.pi * f * 10 * t) * np.exp(-t * 60)
    return s * np.minimum(1, t * 800)

def sino(f, d=2.5):
    t = tt(d)
    s = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t * k) for m, a, k in [(1, 1, 2.2), (2.76, .45, 4), (5.4, .25, 7), (8.9, .12, 10)])
    return s * np.minimum(1, t * 1500)

def kick(d=0.45):
    t = tt(d)
    f = 45 + 95 * np.exp(-t * 30)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 7) + 0.3 * rng.standard_normal(len(t)) * np.exp(-t * 300)

def palma():
    t = tt(0.35); n = rng.standard_normal(len(t))
    env = sum(np.exp(-np.maximum(t - o, 0) * 90) * (t >= o) for o in (0, .011, .022)) + 0.6 * np.exp(-t * 18)
    return bp(n, 900, 3500) * env * 0.9

def chimbal(d=0.06, aberto=False):
    t = tt(0.3 if aberto else d); n = rng.standard_normal(len(t))
    return hp(n, 7000) * np.exp(-t * (14 if aberto else 70)) * 0.35

def shaker():
    t = tt(0.09); n = rng.standard_normal(len(t))
    return bp(n, 5000, 11000) * np.sin(np.pi * t / t[-1]) ** 2 * 0.25

def baixo(f, d):
    t = tt(d)
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    s = np.tanh(1.6 * s) * np.minimum(1, t * 200) * np.exp(-t * 1.2)
    rel = np.ones(len(t)); k = int(0.05 * SR); rel[-k:] = np.linspace(1, 0, k)
    return s * rel * 0.55

def pad(notas, d, ataque=0.6, brilho=2500):
    t = tt(d); s = np.zeros(len(t))
    for n in notas:
        for det in (-0.12, 0, 0.11):
            f = hz(n + det)
            s += 2 * ((t * f) % 1) - 1                      # dente-de-serra
    s = lp(s / (len(notas) * 3), brilho, 2)
    env = np.minimum(1, t / ataque) * np.minimum(1, (d - t) / 0.8)
    return s * env

def pop_som(f0=500, f1=1400, d=0.12):
    t = tt(d); f = np.linspace(f0, f1, len(t)); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t * 35) * 0.7

def boing(f0=220, f1=660, d=0.35):
    t = tt(d); f = f0 + (f1 - f0) * (1 - np.exp(-t * 18)); vib = 1 + 0.03 * np.sin(2 * np.pi * 22 * t)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    return np.sin(ph) * np.exp(-t * 9) * 0.5

def whoosh(d, f0, f1, curva=1.0):
    t = tt(d); n = rng.standard_normal(len(t)); out = np.zeros(len(t))
    blocos = 64; tam = len(t) // blocos + 1
    for k in range(blocos):
        a, b = k * tam, min(len(t), (k + 1) * tam)
        if a >= b: break
        fc = f0 + (f1 - f0) * (k / blocos) ** curva
        out[a:b] = bp(n[max(0, a - 2000):b], fc * .7, min(fc * 1.4, 20000))[-(b - a):]
    return out * np.sin(np.pi * t / t[-1]) ** 1.5

def sonar(f):
    t = tt(1.4)
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 3.5) * np.minimum(1, t * 400) * .35

def boom():
    t = tt(3.0); f = 32 + 60 * np.exp(-t * 6); ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t * 1.3)
    s += lp(rng.standard_normal(len(t)), 900) * np.exp(-t * 6) * 0.5
    return np.tanh(1.5 * s)

# ------------------------------ arranjo ------------------------------
# acordes: Ré | Si m | Sol | Lá (suspense) → Ré no hit
D, Bm, G, A = 62, 59, 55, 57
acordes = {0: [62, 66, 69], 4: [59, 62, 66], 8: [55, 59, 62], 12: [57, 61, 64]}
raiz = {0: D - 24, 4: Bm - 24, 8: G - 12 - 12, 12: A - 24}

# melodia de marimba (arpejo) — b0..b12, colcheias
escala_arp = {0: [74, 78, 81, 78], 4: [71, 74, 78, 74], 8: [67, 71, 74, 79], 12: [69, 73, 76, 73]}
for i in range(int(12 * 2)):                                  # meia batida
    b = i * 0.5; blk = int(b // 4) * 4
    nota = escala_arp[blk][i % 4]
    if b < 4 and i % 2 == 1: nota += 12                       # na abertura, mais brilho
    add(marimba(hz(nota)), bt(b), pan=(-.35 if i % 2 else .35), gain=.30)

# "pop" de cada cartão que nasce (b0..b3.5)
for k in range(8):
    add(pop_som(400 + k * 90, 1200 + k * 160), bt(k * 0.5), pan=(-.2 if k % 2 else .2), gain=.55)

# bateria: entra na b2, cai na b13.5
for i in range(int(2 * 2), int(13.5 * 2)):
    b = i * 0.5
    if i % 2 == 0: add(kick(), bt(b), gain=.95 if b >= 4 else .6)
    add(chimbal(aberto=(i % 4 == 3)), bt(b), pan=.25, gain=.8)
    add(shaker(), bt(b + .25), pan=-.3)
    if b >= 4 and int(b) % 2 == 1 and i % 2 == 0: add(palma(), bt(b), gain=.75)

# baixo (b4..b13.5) — tercinas simples, na cabeça e no contratempo
for blk in (4, 8, 12):
    for k, (off, dur) in enumerate([(0, 1.4), (1.5, .45), (2, 1.4), (3.5, .45)]):
        b = blk + off
        if b >= 13.5: break
        add(baixo(hz(raiz[blk] + (12 if k % 2 else 0)), bt(dur)), bt(b), gain=.9)
add(baixo(hz(raiz[0]), bt(1.4)), bt(2), gain=.6); add(baixo(hz(raiz[0] + 12), bt(.45)), bt(3.5), gain=.6)

# pad de fundo
for blk, notas in acordes.items():
    d = 4.0 if blk < 12 else 3.5
    add(pad([n - 12 for n in notas], bt(d) + .4, ataque=.4), bt(blk), gain=.22)

# personagens: "boing" quando cada um aparece / pula
for b, f in [(4, 300), (5, 340), (6, 380), (7, 300), (7.5, 340), (8, 380), (10.5, 300), (11, 340), (11.5, 380)]:
    add(boing(f, f * 2.2), bt(b), pan=0, gain=.55)
for b, f in [(8.5, 260), (9, 300), (9.5, 340)]:
    add(boing(f, f * 3, .5), bt(b), gain=.6)
add(sino(hz(86), 1.2), bt(10), pan=.3, gain=.18)
# troca de expressão das caricaturas (contratempo): estalinho + brilho
for b, n in [(4.5, 81), (5.5, 85), (6.5, 88)]:
    add(pop_som(900, 2600, .08), bt(b), gain=.6); add(sino(hz(n), .9), bt(b), pan=.25, gain=.14)                # aceno: brilhinho

# balão com a cruz: pop + sino
add(pop_som(300, 1800, .18), bt(12.4), gain=.8)
add(sino(hz(81)), bt(12.4), gain=.35); add(sino(hz(88)), bt(12.65), pan=.3, gain=.22)
# ondas de som: "sonar"
for k, b in enumerate([13.6, 14.05, 14.5]):
    add(sonar(hz(69 + k * 5)), bt(b), pan=(-.3, 0, .3)[k], gain=.8)
# riser + redemoinho
add(whoosh(bt(2.2), 300, 9000, 1.6), bt(13.4), gain=.55)
add(whoosh(bt(1.1), 4000, 300, .8), bt(14.5), pan=-.2, gain=.6)
tr = tt(bt(2.1)); f = np.linspace(hz(45), hz(69), len(tr))      # tom subindo
add(np.sin(2 * np.pi * np.cumsum(f) / SR) * (tr / tr[-1]) ** 2 * .18, bt(13.5))

# respiro (b15.6–b16): nada além da cauda do reverb
# HIT no b16: boom + acorde grande de Ré + sinos
add(boom(), bt(16), gain=1.0)
add(kick(), bt(16), gain=1.0)
add(pad([50, 57, 62, 66, 69, 74], 5.8, ataque=.02, brilho=4200), bt(16), gain=.42)
add(pad([38, 45], 5.8, ataque=.02, brilho=600), bt(16), gain=.35)
add(whoosh(.6, 9000, 2000, 1), bt(16) - .02, gain=.25)
add(sino(hz(86), 3.5), bt(16), pan=.2, gain=.25)
# brilhos em cada peça do logo que entra (escala subindo)
for b, n in [(16.8, 74), (17.2, 78), (17.6, 81), (18.2, 86), (18.6, 83), (19.1, 90)]:
    add(sino(hz(n), 2.2), bt(b), pan=rng.uniform(-.4, .4), gain=.16)
    add(marimba(hz(n - 12), 1.0), bt(b), gain=.12)
add(sino(hz(93), 2.0), bt(20.7), gain=.08)                       # reflexo passando no logo

# ------------------------------ mixagem ------------------------------
# reverb (resposta ao impulso sintética)
ir_t = tt(2.2); ir = rng.standard_normal((2, len(ir_t))) * np.exp(-ir_t * 3.2)
ir[:, :int(.01 * SR)] = 0
ir = lp(ir, 6000)
wetL = fftconvolve(L, ir[0])[:N]; wetR = fftconvolve(R, ir[1])[:N]
mix = np.stack([L + 0.22 * wetL / np.abs(ir[0]).sum() * 40, R + 0.22 * wetR / np.abs(ir[1]).sum() * 40])
mix = hp(mix, 28)
# fade de saída no fim do logo
fo = np.ones(N); a = int(12.8 * SR); fo[a:] = np.linspace(1, 0, N - a) ** 2
mix *= fo
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.6) / np.tanh(1.6) * 0.89   # limitador suave
import wave
pcm = (mix.T * 32767).astype('<i2')
with wave.open('musica.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('musica.wav', round(DUR, 2), 's')
