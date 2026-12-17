"""Trilha de fundo original, suave (piano elétrico + pad + baixo leve + shaker), gerada na hora.
uso: python3 musica.py <duracao_s> <saida.wav> [semente] [estilo: suave|engracada]
A semente muda tom, progressão e andamento, para cada vídeo ter a sua."""
import sys, wave
import numpy as np

SR = 48000
dur = float(sys.argv[1]); out = sys.argv[2]; seed = int(sys.argv[3]) if len(sys.argv) > 3 else 1
rng = np.random.default_rng(seed)
estilo = sys.argv[4] if len(sys.argv) > 4 else 'suave'

PROGS = [[0, 9, 5, 7], [0, 7, 9, 5], [5, 7, 0, 9], [0, 4, 9, 5], [9, 5, 0, 7]]
QUAL = {0: 'M7', 2: 'm7', 4: 'm7', 5: 'M7', 7: 'add9', 9: 'm7'}
TIPOS = {'M7': [0, 4, 7, 11], 'm7': [0, 3, 7, 10], 'add9': [0, 4, 7, 14]}
tom = 57 + int(rng.integers(0, 7))          # A3..D#4
bpm = float(rng.choice([76, 80, 84, 88]))
prog = PROGS[seed % len(PROGS)]
beat = 60 / bpm; bar = 4 * beat
n = int((dur + 2) * SR); mix = np.zeros((n, 2))
t_all = np.arange(n) / SR

def hz(m): return 440 * 2 ** ((m - 69) / 12)

def nota_ep(f, d, vel):        # piano elétrico (FM simples) com decaimento
    t = np.arange(int(d * SR)) / SR
    env = np.exp(-t * 2.2) * (1 - np.exp(-t * 300))
    mod = np.sin(2 * np.pi * f * t) * 1.2 * np.exp(-t * 6)
    s = np.sin(2 * np.pi * f * t + mod) * env
    s += 0.25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 5)
    return s * vel

def pad(fs, d):
    t = np.arange(int(d * SR)) / SR
    a = np.minimum(1, t / 1.2) * np.minimum(1, (d - t) / 1.0)
    s = sum(np.sin(2 * np.pi * f * (1 + det) * t + rng.uniform(0, 6)) for f in fs for det in (-0.003, 0.003))
    return s * a / (len(fs) * 2)

def put(s, t0, g, pan=0.0):
    i = max(0, int(t0 * SR)); j = min(n, i + len(s))
    if j <= i: return
    mix[i:j, 0] += s[:j - i] * g * (1 - pan) ; mix[i:j, 1] += s[:j - i] * g * (1 + pan)


def pizz(f, d, vel=1.0):          # cordinha beliscada (pizzicato), curtinha
    t = np.arange(int(d * SR)) / SR
    s = (np.sin(2*np.pi*f*t) + 0.4*np.sin(4*np.pi*f*t) + 0.2*np.sin(6*np.pi*f*t)) * np.exp(-t*14) * (1-np.exp(-t*800))
    return s * vel

def apito(f, d, vel=1.0):         # assobio/flautinha com vibrato
    t = np.arange(int(d * SR)) / SR
    vib = 1 + 0.012*np.sin(2*np.pi*6*t)
    ph = 2*np.pi*np.cumsum(f*vib)/SR
    env = np.minimum(1, t/0.02) * np.minimum(1, (d-t)/0.04).clip(0)
    return (np.sin(ph) + 0.15*np.sin(2*ph)) * env * vel

def boing(f, d=0.35):            # "boing" que escorrega para cima
    t = np.arange(int(d * SR)) / SR
    ff = f * (1 + 1.2*t/d) * (1 + 0.05*np.sin(2*np.pi*14*t))
    return np.sin(2*np.pi*np.cumsum(ff)/SR) * np.exp(-t*5)

def bloco():                     # woodblock
    L = int(0.06*SR); t = np.arange(L)/SR
    return np.sin(2*np.pi*1600*t) * np.exp(-t*90)

if estilo == 'engracada':
    bpm = float(rng.choice([112, 116, 120])); beat = 60/bpm; bar = 4*beat
    tom = 60 + int(rng.integers(0, 5))
    graus = [0, 5, 7, 0, 0, 5, 7, 7]
    escala = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16]
    k = 0; t = 0.0
    while t < dur + 1:
        g = graus[k % len(graus)]; raiz = tom + g
        tri = [raiz, raiz + 4, raiz + 7]
        for b in range(4):                                   # baixo "pum-pá"
            m = raiz - 12 if b % 2 == 0 else raiz - 5
            put(pizz(hz(m), beat*0.9, 1.0), t + b*beat, 0.30)
            for f_ in tri:                                   # acordezinho no contratempo
                put(pizz(hz(f_), beat*0.4, 0.6), t + b*beat + beat/2, 0.07, pan=0.25)
            put(bloco(), t + b*beat + (beat*0.75 if b % 2 else 0), 0.05, pan=-0.3)
        pos = 0.0                                            # melodia saltitante
        while pos < 4 - 0.01:
            d_ = float(rng.choice([0.5, 0.5, 0.25, 1.0]))
            if rng.random() < 0.8:
                m = raiz + 12 + int(rng.choice(escala[:7])) - (g if g > 5 else 0)
                put(apito(hz(m), beat*d_*0.7, 1.0), t + pos*beat, 0.13, pan=0.15)
            pos += d_
        if k % 4 == 3:
            put(boing(hz(tom)), t + 3.5*beat, 0.12)
        t += bar; k += 1
    k = 10**9; t = dur + 10                                  # pula o modo suave
if estilo != 'engracada':
    k = 0; t = 0.0
    padrao = rng.choice([[0, 1, 2, 3, 2, 1, 2, 3], [0, 2, 1, 3, 2, 3, 1, 2], [0, 1, 3, 2, 3, 1, 2, 1]])
    while t < dur + 1:
        grau = prog[k % 4]; raiz = tom + grau
        nt = [raiz + i for i in TIPOS[QUAL[grau]]]
        put(pad([hz(m) for m in nt], bar + 0.8), t, 0.16)
        put(nota_ep(hz(raiz - 12), bar, 1.0) * 0.5, t, 0.18)                 # baixo suave
        for i in range(8):                                                   # arpejo em colcheias
            m = nt[padrao[i] % 4] + (12 if i in (3, 7) and rng.random() < 0.4 else 0)
            put(nota_ep(hz(m), beat * 2.5, 0.55 + 0.2 * rng.random()), t + i * beat / 2 + rng.normal(0, 0.006), 0.22,
                pan=rng.uniform(-0.35, 0.35))
        if k % 2 == 1:                                                       # notinha de melodia
            m = nt[int(rng.integers(1, 4))] + 12
            put(nota_ep(hz(m), beat * 3, 0.5), t + beat * float(rng.choice([1.5, 2, 2.5])), 0.16, pan=0.2)
        for i in range(8):                                                   # shaker bem baixinho
            L = int(0.05 * SR); nz = rng.normal(0, 1, L) * np.exp(-np.arange(L) / SR * 70)
            nz = np.diff(nz, prepend=0)
            put(nz, t + i * beat / 2, 0.012 if i % 2 else 0.02)
        t += bar; k += 1

# reverb simples (eco difuso) + fade in/out
rev = np.zeros_like(mix)
for d_, g in [(0.031, 0.35), (0.047, 0.3), (0.071, 0.25), (0.113, 0.2), (0.173, 0.15), (0.257, 0.1)]:
    s = int(d_ * SR); rev[s:] += mix[:-s] * g
mix = mix + rev * 0.6
mix = mix[:int(dur * SR)]
L = len(mix); tt = np.arange(L) / SR
env = np.minimum(1, tt / 1.0) * np.minimum(1, (dur - tt) / 1.8)
mix *= env[:, None]
mix /= np.max(np.abs(mix)) + 1e-9; mix *= 0.7
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('musica:', out, f'{bpm:.0f} bpm, tom {tom}')
