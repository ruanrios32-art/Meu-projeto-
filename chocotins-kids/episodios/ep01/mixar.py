#!/usr/bin/env python3
"""Mixa o audio do episodio 01 a partir do timeline.json.
Vozes (01-audio/falas) + efeitos sintetizados + chuva + caixinha de musica original.
Uso: python3 mixar.py  -> gera audio-mix.wav (48 kHz, estereo)"""
import json, wave, os
import numpy as np

SR = 48000
AQUI = os.path.dirname(os.path.abspath(__file__))
FALAS = os.path.join(AQUI, '..', '01-audio', 'falas')
tl = json.load(open(os.path.join(AQUI, 'timeline.json')))
N = int((tl['total'] + 0.5) * SR)
voz = np.zeros(N); sfx = np.zeros(N); amb = np.zeros(N); mus = np.zeros(N)
rng = np.random.default_rng(7)

def ler(p):
    with wave.open(p) as w:
        sr, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth()
        x = np.frombuffer(w.readframes(w.getnframes()), dtype={2: np.int16, 4: np.int32}[sw]).astype(float)
        x /= 2 ** (8 * sw - 1)
    if ch > 1: x = x.reshape(-1, ch).mean(1)
    if sr != SR: x = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
    return x

def por(buf, x, t, g=1.0):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), N - i)
    if n > 0: buf[i:i + n] += x[:n] * g

def env(n, a=0.005, r=0.1):
    e = np.ones(n); na, nr = min(n, int(a * SR)), min(n, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[n - nr:] *= np.linspace(1, 0, nr); return e

def tom(f, d, forma='sin', dec=6.0):
    t = np.arange(int(d * SR)) / SR
    ph = 2 * np.pi * np.cumsum(np.broadcast_to(f, t.shape)) / SR if np.ndim(f) else 2 * np.pi * f * t
    x = np.sin(ph) if forma == 'sin' else np.sign(np.sin(ph)) * 0.5
    return x * np.exp(-dec * t)

def ruido(d): return rng.standard_normal(int(d * SR))

def passa_baixa(x, fc):
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); s = 0.0
    # filtro de 1 polo (vetorizado por blocos via lfilter caseiro)
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x)

def passa_alta(x, fc): return x - passa_baixa(x, fc)

# ---------- efeitos ----------
def trovao():
    d = 3.0; t = np.arange(int(d * SR)) / SR
    x = passa_baixa(ruido(d), 180) * 6
    x *= (np.exp(-1.4 * t) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * t) ** 2))
    estalo = passa_alta(ruido(0.15), 1500) * np.exp(-30 * t[:int(.15 * SR)]) * 0.5
    x[:len(estalo)] += estalo
    return x * 0.9
def passos():
    out = np.zeros(int(1.6 * SR))
    for k in range(4):
        t = np.arange(int(0.12 * SR)) / SR
        p = passa_baixa(ruido(0.12), 400) * np.exp(-40 * t) * 3 + np.sin(2 * np.pi * 90 * t) * np.exp(-35 * t)
        i = int(k * 0.38 * SR); out[i:i + len(p)] += p * 0.5
    return out
def whoosh():
    d = 0.9; t = np.arange(int(d * SR)) / SR
    x = passa_alta(passa_baixa(ruido(d), 2500), 300)
    return x * np.sin(np.pi * t / d) ** 2 * 0.5
def carimbo():
    t = np.arange(int(0.35 * SR)) / SR
    return (np.sin(2 * np.pi * 70 * t) * np.exp(-18 * t) + passa_baixa(ruido(.35), 800) * np.exp(-30 * t) * 2) * 0.7
def queda():
    d = 1.0; t = np.arange(int(d * SR)) / SR
    f = 900 * np.exp(-2.5 * t) + 120
    x = tom(f, d, dec=0.8) * 0.25
    i = int(.75 * SR); b = carimbo()[:len(x) - i]; x[i:] += b
    return x
def rugido():
    d = 1.8; t = np.arange(int(d * SR)) / SR
    f = 85 + 25 * np.sin(2 * np.pi * 7 * t)
    x = np.tanh(3 * tom(f, d, dec=0) + passa_baixa(ruido(d), 600) * 1.5)
    return passa_baixa(x, 900) * np.sin(np.pi * t / d) ** 0.7 * 0.55
def brilho():
    out = np.zeros(int(2.0 * SR))
    for k, n in enumerate([0, 4, 7, 12, 16, 19, 24]):
        b = tom(1046.5 * 2 ** (n / 12), 1.0, dec=4) * 0.12
        i = int(k * 0.12 * SR); out[i:i + len(b)] += b
    return out
def festa():
    out = np.zeros(int(1.8 * SR))
    for k, n in enumerate([0, 4, 7, 12, 7, 12]):
        b = tom(523.25 * 2 ** (n / 12), 0.5, 'sq', dec=7) * 0.12
        i = int(k * 0.13 * SR); out[i:i + len(b)] += b
    for k in range(10):
        c = passa_alta(ruido(0.05), 2000) * np.exp(-60 * np.arange(int(.05 * SR)) / SR) * 0.2
        i = int(rng.uniform(0.2, 1.6) * SR); out[i:i + len(c)] += c
    return out
def clic():
    t = np.arange(int(0.06 * SR)) / SR
    return (passa_alta(ruido(.06), 2000) * np.exp(-80 * t) + np.sin(2 * np.pi * 1800 * t) * np.exp(-90 * t)) * 0.5
def plim():
    return tom(1318.5, 1.2, dec=3.5) * 0.25 + tom(1975.5, 1.2, dec=4.5) * 0.15

EFEITOS = dict(trovao=trovao, passos=passos, whoosh=whoosh, carimbo=carimbo, queda=queda,
               rugido=rugido, brilho=brilho, festa=festa, clic=clic, plim=plim)
cache = {}
for e in tl['sfx']:
    if e['nome'] not in cache: cache[e['nome']] = EFEITOS[e['nome']]()
    por(sfx, cache[e['nome']], e['t'])

# ---------- vozes ----------
GANHO = dict(cacau=0.9)
for f in tl['falas']:
    x = ler(os.path.join(FALAS, f['clip'] + '.wav'))
    x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.12  # nivela as vozes
    x *= env(len(x), 0.004, 0.03)
    por(voz, x, f['start'], GANHO.get(f['quem'], 1.0))

# ---------- chuva nas cenas do quarto ----------
for s in tl['shots']:
    if s['id'] in ('quarto1', 'quarto2', 'revela'):
        d = s['end'] - s['start']
        c = passa_alta(passa_baixa(ruido(d), 5000), 600) * 0.03
        gotas = np.zeros(len(c))
        for _ in range(int(d * 25)):
            i = rng.integers(0, len(c) - 400); gotas[i:i + 400] += rng.uniform(.02, .06) * np.exp(-np.arange(400) / 60) * rng.choice([-1, 1])
        c = (c + passa_baixa(gotas, 3000)) * env(len(c), 0.6, 0.8)
        por(amb, c, s['start'], 0.5 if s['id'] == 'revela' else 1.0)

# ---------- musica de fundo: caixinha de musica original (C - Am - F - G) ----------
BPM = 84; bt = 60 / BPM
acordes = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]]
melodia = [7, 4, 0, 4, 9, 7, 4, 0, 5, 4, 2, 0, 7, 5, 2, -1]  # 4 notas por acorde
def nota(semi, d, g):
    f = 523.25 * 2 ** (semi / 12)
    return (tom(f, d, dec=3.0) + 0.3 * tom(2 * f, d, dec=5.0)) * g
def trilha(t0, t1, g=1.0, tenso=False):
    out = np.zeros(int((t1 - t0) * SR)); t = 0.0; k = 0
    while t < t1 - t0:
        ac = acordes[(k // 4) % 4]
        if tenso:
            n = nota(-12 + [0, 1, 0, -1][k % 4], bt * 2, 0.10)
        else:
            n = nota(melodia[k % 16], bt * 1.6, 0.09) + nota(ac[k % 3] - 12, bt * 1.6, 0.05)
        i = int(t * SR); m = min(len(n), len(out) - i); out[i:i + m] += n[:m]
        t += bt * (2 if tenso else 1); k += 1
    if tenso:
        tt = np.arange(len(out)) / SR
        out += np.sin(2 * np.pi * 65.4 * tt) * 0.05 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.3 * tt))
    out *= env(len(out), 1.0, 1.5)
    por(mus, out * g, t0)

sh = {s['id']: s for s in tl['shots']}
trilha(sh['quarto1']['start'], sh['quarto1']['end'] + 0.5, 1.0, tenso=True)
trilha(sh['cozinha1']['start'], sh['livroFecha']['start'], 0.8)
trilha(sh['h_cova']['start'], sh['h_anjo']['start'], 0.9, tenso=True)
trilha(sh['livroFecha']['start'], sh['quarto2']['start'] + 1, 0.8)
trilha(sh['revela']['start'] + 1.4, tl['total'], 1.0)

# ducking: musica e chuva abaixam quando alguem fala
e = np.abs(voz); from scipy.signal import lfilter
a = np.exp(-1 / (0.25 * SR)); e = lfilter([1 - a], [1, -a], e)
duck = 1 - 0.55 * np.clip(e / 0.03, 0, 1)

mix = voz + sfx * 0.8 + (amb + mus) * duck
mix = np.tanh(mix * 1.6) / np.tanh(1.6) * 0.89
st = np.stack([mix, mix], 1)
with wave.open(os.path.join(AQUI, 'audio-mix.wav'), 'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes())
print('ok', N / SR, 's  pico', np.abs(mix).max())
