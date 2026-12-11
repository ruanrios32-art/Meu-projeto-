"""Trilha ORIGINAL do teaser vertical (mesmos instrumentos da vinheta), sintetizada do zero (sem samples, sem direitos de terceiros).
100 BPM, Ré maior. Cada efeito cai exatamente na batida em que algo acontece na tela.
Uso: python3 tools/musica.py   → musica.wav (48 kHz, estéreo)"""
import numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve

SR = 48000
BPM = 100
BEAT = 60 / BPM
DUR = 25.8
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

# ------------------------------ arranjo (batidas, 1 = 0,6 s) ------------------------------
# b0–4 gancho: coração batendo + drone | b4–8 frases | b8–20 groove com os três
# b20–27.5 versículo (calmo) | b27.5–31 balão, ondas, redemoinho | b31 HIT logo | b35 EM BREVE
acordes = {0: [59, 62, 66], 4: [55, 59, 62], 8: [62, 66, 69], 12: [59, 62, 66], 16: [55, 59, 62], 20: [62, 66, 69], 24: [55, 59, 62], 28: [57, 61, 64]}
raiz = {0: 35, 4: 31, 8: 38, 12: 35, 16: 31, 20: 38, 24: 31, 28: 33}

# coração batendo (tum-tum) b0..b8
for b in [0, 1, 2, 3, 4, 5, 6, 7]:
    add(kick(.5), bt(b), gain=.55 if b < 4 else .45); add(kick(.4), bt(b + .3), gain=.32 if b < 4 else .28)
# drone/pad
for blk in (0, 4):
    add(pad([n - 12 for n in acordes[blk]], bt(4) + .5, ataque=1.0 if blk == 0 else .3, brilho=1400), bt(blk), gain=.26)
# cada palavra que entra: pluck de marimba
for b, n in [(1, 74), (1.5, 78), (4, 71), (4.3, 74), (5, 74), (5.3, 78), (6, 79), (6.6, 81), (6.9, 83)]:
    add(marimba(hz(n)), bt(b), pan=rng.uniform(-.3, .3), gain=.30)
# riser curto até o groove
add(whoosh(bt(1.6), 400, 7000, 1.5), bt(6.4), gain=.35)

# GROOVE b8..b20
for i in range(16, 40):
    b = i * 0.5
    if i % 2 == 0: add(kick(), bt(b), gain=.95)
    add(chimbal(aberto=(i % 4 == 3)), bt(b), pan=.25, gain=.8); add(shaker(), bt(b + .25), pan=-.3)
    if int(b) % 2 == 1 and i % 2 == 0: add(palma(), bt(b), gain=.75)
arp = {8: [74, 78, 81, 78], 12: [71, 74, 78, 74], 16: [67, 71, 74, 79]}
for i in range(16, 40):
    b = i * 0.5; blk = int(b // 4) * 4; add(marimba(hz(arp[blk][i % 4])), bt(b), pan=(-.35 if i % 2 else .35), gain=.26)
for blk in (8, 12, 16):
    for k, (off, dur) in enumerate([(0, 1.4), (1.5, .45), (2, 1.4), (3.5, .45)]):
        add(baixo(hz(raiz[blk] + (12 if k % 2 else 0)), bt(dur)), bt(blk + off), gain=.9)
    add(pad([n - 12 for n in acordes[blk]], bt(4) + .3, ataque=.3), bt(blk), gain=.2)
# os três: boing na entrada, estalo na troca de expressão, pulos
for b, f in [(8, 300), (10, 340), (12, 380), (14, 300), (14.5, 340), (15, 380)]: add(boing(f, f * 2.2), bt(b), gain=.55)
for b, n in [(9, 81), (11, 85), (13, 88)]: add(pop_som(900, 2600, .08), bt(b), gain=.6); add(sino(hz(n), .9), bt(b), pan=.25, gain=.14)
for b, f in [(17.5, 260), (18, 300), (18.5, 340)]: add(boing(f, f * 3, .5), bt(b), gain=.6)
for b, n in [(14, 81), (15, 83), (16, 86)]: add(sino(hz(n), 1.2), bt(b), pan=.2, gain=.12)
add(whoosh(bt(1.2), 6000, 500, .8), bt(19.2), gain=.4)

# VERSÍCULO b20..b27.5 — calmo: pad + sinos lentos
for blk in (20, 24):
    add(pad([n - 12 for n in acordes[blk]] + [acordes[blk][0]], bt(4) + .8, ataque=.8, brilho=2200), bt(blk), gain=.3)
    add(baixo(hz(raiz[blk]), bt(3.5)), bt(blk), gain=.5)
for b, n in [(20.6, 78), (21.6, 81), (22.6, 86), (23.9, 74), (25, 78), (26, 81)]:
    add(sino(hz(n), 2.5), bt(b), pan=rng.uniform(-.4, .4), gain=.16)

# BALÃO + ONDAS + REDEMOINHO b27.5..b31
add(pad([n - 12 for n in acordes[28]], bt(3.4), ataque=.2), bt(27.5), gain=.22)
add(pop_som(300, 1800, .18), bt(27.5), gain=.8); add(sino(hz(81)), bt(27.5), gain=.3)
for k, b in enumerate([28.4, 28.85, 29.3]): add(sonar(hz(69 + k * 5)), bt(b), pan=(-.3, 0, .3)[k], gain=.8)
add(whoosh(bt(2.4), 300, 9000, 1.6), bt(28), gain=.55); add(whoosh(bt(1.1), 4000, 300, .8), bt(29.4), pan=-.2, gain=.6)
tr = tt(bt(2.6)); f = np.linspace(hz(45), hz(69), len(tr)); add(np.sin(2 * np.pi * np.cumsum(f) / SR) * (tr / tr[-1]) ** 2 * .18, bt(28))
for i in range(int(28 * 4), int(30.4 * 4)):                    # caixa acelerando
    b = i / 4; add(palma(), bt(b), gain=.15 + .35 * (b - 28) / 2.4)

# HIT b31 (respiro antes: b30.5–31)
add(boom(), bt(31), gain=1.0); add(kick(), bt(31), gain=1.0)
add(pad([50, 57, 62, 66, 69, 74], 6.4, ataque=.02, brilho=4200), bt(31), gain=.42)
add(pad([38, 45], 6.4, ataque=.02, brilho=600), bt(31), gain=.35)
add(whoosh(.6, 9000, 2000, 1), bt(31) - .02, gain=.25); add(sino(hz(86), 3.5), bt(31), pan=.2, gain=.25)
for b, n in [(31.8, 74), (32.2, 78), (32.6, 81), (33.2, 86), (33.6, 83), (34.1, 90)]:
    add(sino(hz(n), 2.2), bt(b), pan=rng.uniform(-.4, .4), gain=.16); add(marimba(hz(n - 12), 1.0), bt(b), gain=.12)
# EM BREVE: batida leve volta + acorde brilhante
add(pop_som(500, 2400, .12), bt(35), gain=.7); add(sino(hz(93), 2.5), bt(35), gain=.2); add(sino(hz(86), 2.5), bt(35.05), gain=.15)
for i in range(int(35 * 2), int(41 * 2)):
    b = i * 0.5
    if i % 2 == 0: add(kick(.35), bt(b), gain=.45)
    add(chimbal(), bt(b), pan=.25, gain=.45)
    add(marimba(hz([74, 78, 81, 86][i % 4])), bt(b), pan=(-.3 if i % 2 else .3), gain=.18)
add(pad([62, 66, 69, 74], bt(7), ataque=.4, brilho=3000), bt(35), gain=.2)
add(sino(hz(93), 2.0), bt(37.5), gain=.08)

# ------------------------------ mixagem ------------------------------
# reverb (resposta ao impulso sintética)
ir_t = tt(2.2); ir = rng.standard_normal((2, len(ir_t))) * np.exp(-ir_t * 3.2)
ir[:, :int(.01 * SR)] = 0
ir = lp(ir, 6000)
wetL = fftconvolve(L, ir[0])[:N]; wetR = fftconvolve(R, ir[1])[:N]
mix = np.stack([L + 0.22 * wetL / np.abs(ir[0]).sum() * 40, R + 0.22 * wetR / np.abs(ir[1]).sum() * 40])
mix = hp(mix, 28)
# fade de saída no fim do logo
fo = np.ones(N); a = int(24.1 * SR); fo[a:] = np.linspace(1, 0, N - a) ** 2
mix *= fo
mix = np.tanh(mix / np.max(np.abs(mix)) * 1.6) / np.tanh(1.6) * 0.89   # limitador suave
import wave
pcm = (mix.T * 32767).astype('<i2')
with wave.open('musica.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('musica.wav', round(DUR, 2), 's')
