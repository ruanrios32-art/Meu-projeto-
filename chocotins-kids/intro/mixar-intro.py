#!/usr/bin/env python3
"""Jingle + efeitos da intro (original, sintetizado). Usa eventos.json gerado pelo render.cjs.
Saida: intro-audio.wav (48 kHz estereo)."""
import json, os, wave
import numpy as np
from scipy.signal import lfilter

SR = 48000
AQUI = os.path.dirname(os.path.abspath(__file__))
EV = json.load(open(os.path.join(AQUI, 'eventos.json')))
N = int(EV['duracao'] * SR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(3)

def por(x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    x = x[:N - i] * g
    L[i:i + len(x)] += x * np.sqrt((1 - pan) / 2) * 1.414
    R[i:i + len(x)] += x * np.sqrt((1 + pan) / 2) * 1.414

def nota_f(n): return 440 * 2 ** ((n - 69) / 12)  # n = MIDI
def tt(d): return np.arange(int(d * SR)) / SR
def pb(x, fc): a = np.exp(-2 * np.pi * fc / SR); return lfilter([1 - a], [1, -a], x)
def pa(x, fc): return x - pb(x, fc)
def ruido(d): return rng.standard_normal(int(d * SR))

def glock(n, d=1.2, g=1.0):
    f = nota_f(n); t = tt(d)
    return (np.sin(2 * np.pi * f * t) * np.exp(-3.5 * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-9 * t)
            + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-16 * t)) * g * np.minimum(1, t * 400)
def xilo(n, d=.6, g=1.0):
    f = nota_f(n); t = tt(d)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-25 * t)) * np.exp(-9 * t) * g * np.minimum(1, t * 500)
def pluck(n, d=.9, g=1.0):  # Karplus-Strong (ukulele)
    f = nota_f(n); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(int(d * SR))
    for i in range(len(out)):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return pb(out, 4000) * g
def baixo(n, d=.45, g=1.0):
    f = nota_f(n); t = tt(d)
    x = np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)
    return x * np.exp(-4 * t) * np.minimum(1, t * 300) * g
def palma(g=1.0):
    t = tt(.18); x = pa(pb(ruido(.18), 3500), 900)
    e = np.exp(-30 * t) + .6 * np.exp(-30 * np.maximum(t - .012, 0)) * (t > .012) + .4 * np.exp(-30 * np.maximum(t - .024, 0)) * (t > .024)
    return x * e * .18 * g
def chocalho(g=1.0):
    t = tt(.08); return pa(ruido(.08), 5000) * np.exp(-45 * t) * .07 * g
def bumbo(g=1.0):
    t = tt(.35); f = 50 + 110 * np.exp(-25 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-9 * t) * .9 * g
def boing(f0, f1, d=.35, g=1.0):
    t = tt(d); f = f0 + (f1 - f0) * (1 - np.exp(-8 * t)) + 25 * np.sin(2 * np.pi * 14 * t) * np.exp(-4 * t)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-5 * t) * np.minimum(1, t * 300) * .5 * g
def bolha(g=1.0):
    t = tt(.15); f = 300 + 1500 * t / .15
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .15) * .5 * g
def whoosh(d=.6, g=1.0, sobe=True):
    t = tt(d); x = pa(pb(ruido(d), 2800), 250); e = np.sin(np.pi * t / d) ** 2
    return x * e * .18 * g
def tum(g=1.0):  # placa caindo
    t = tt(.5); return (np.sin(2 * np.pi * 75 * t) * np.exp(-10 * t) + pb(ruido(.5), 500) * np.exp(-18 * t) * 1.5) * .7 * g
def toc(g=1.0):  # bloco de madeira (cruz)
    t = tt(.15); return (np.sin(2 * np.pi * 820 * t) + .5 * np.sin(2 * np.pi * 1350 * t)) * np.exp(-40 * t) * .4 * g
def brilho(g=1.0):
    out = np.zeros(int(1.6 * SR))
    for k, n in enumerate([84, 88, 91, 96, 100, 103]):
        x = glock(n, 1.0, .18); i = int(k * .06 * SR); out[i:i + len(x)] += x[:len(out) - i]
    return out * g
def coro(notas, d, g=1.0):  # "aaah" suave
    t = tt(d); x = np.zeros(len(t))
    for n in notas:
        for dt in (-0.12, 0, 0.12):
            f = nota_f(n) * 2 ** (dt / 12); ph = 2 * np.pi * f * t + 0.003 * np.sin(2 * np.pi * 5 * t) * 2 * np.pi * f
            x += np.sin(ph) * .5 + np.sin(2 * ph) * .2 + np.sin(3 * ph) * .1
    x = pb(x, 2500); e = np.minimum(1, t / .25) * np.minimum(1, (d - t) / .5)
    return x / len(notas) * .12 * e * g

# ---------------- efeitos de entrada ----------------
por(whoosh(.55), 0.0, .9)
por(glock(72, .8, .25), .05); por(glock(79, .8, .2), .12)
por(bolha(), EV['sol'] + .05)
por(whoosh(.5, .5), EV['nuvens'], pan=-.4); por(whoosh(.5, .5), EV['nuvens'] + .1, pan=.4)
por(boing(220, 520), EV['choc'] + .05, pan=-.2)
por(boing(420, 900, .3), EV['cacau'] + .05, .8, pan=.3)
por(toc(), EV['cruz'] + .1, pan=.4); por(toc(.6), EV['cruz'] + .3, pan=.4)
queda = EV['placa'] + .6 / 2.75
por(whoosh(.3, .6), EV['placa']); por(tum(), queda); por(tum(.35), EV['placa'] + .6 * (2 / 2.75)); por(tum(.15), EV['placa'] + .6 * (2.5 / 2.75))
# letras: escala subindo (do maior) quando cada letra encosta
escala = [60, 62, 64, 65, 67, 69, 71, 72, 74]
for i, n in enumerate(escala):
    por(xilo(n + 12, .6, .5), EV['letras'] + i * EV['passoLetra'] + .5 / 2.75, pan=-.6 + i * .15)
for i, n in enumerate([76, 79, 84, 88]):
    por(xilo(n, .7, .55), EV['kids'] + i * EV['passoKids'] + .5 / 2.75, pan=-.3 + i * .2)
por(boing(300, 600, .3, .5), EV['kids'] - .2)
por(brilho(), EV['biblia'] + .1); por(coro([60, 64, 67, 72], 1.6, 1.0), EV['biblia'])

# levada leve de chocalho preparando (colcheias) a partir das letras
b = .25
t = EV['letras']
while t < EV['slogan']: por(chocalho(.7), t); t += b

# ---------------- jingle (120 bpm) do slogan ate o fim ----------------
t0 = EV['slogan']
mel = [(67, 0), (69, .25), (71, .5), (72, .75), (76, 1.0), (74, 1.25), (72, 1.5), (74, 1.75), (76, 2.0), (79, 2.25)]
for n, d in mel: por(glock(n + 12, 1.0, .45), t0 + d)
acordes = [([60, 64, 67, 72], 0), ([65, 69, 72, 77], .5), ([67, 71, 74, 79], 1.0), ([60, 64, 67, 72], 1.5), ([65, 69, 72, 77], 2.0)]
for notas, d in acordes:
    for k, n in enumerate(notas): por(pluck(n, .8, .28), t0 + d + k * .012, pan=.25)
    for k, n in enumerate(notas[::-1]): por(pluck(n, .5, .16), t0 + d + .25 + k * .01, pan=.25)
for n, d in [(36, 0), (41, .5), (43, 1.0), (36, 1.5), (41, 2.0)]: por(baixo(n, .45, .55), t0 + d)
for d in np.arange(0, 2.4, .5): por(bumbo(.6), t0 + d)
for d in np.arange(.5, 2.4, 1.0): por(palma(), t0 + d)
for d in np.arange(0, 2.4, .25): por(chocalho(), t0 + d + .02)
# acorde final + fechamento
fim = t0 + 2.4
for n in [48, 60, 64, 67, 72, 76]: por(glock(n + 12 if n > 50 else n, 1.6, .3 if n > 50 else .5), fim)
for k, n in enumerate([60, 64, 67, 72]): por(pluck(n, 1.2, .3), fim + k * .02)
por(baixo(36, 1.0, .6), fim); por(bumbo(.8), fim); por(palma(1.2), fim)
por(whoosh(.55, .7), EV['fecha'])

# master
st = np.stack([L, R], 1)
st = np.tanh(st * 1.3) / np.tanh(1.3)
st *= .9 / np.abs(st).max()
fade = np.ones(N); nf = int(.15 * SR); fade[-nf:] = np.linspace(1, 0, nf); st *= fade[:, None]
with wave.open(os.path.join(AQUI, 'intro-audio.wav'), 'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype(np.int16).tobytes())
print('ok', N / SR)
