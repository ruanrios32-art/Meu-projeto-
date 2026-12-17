"""Efeitos sonoros sintetizados (sem arquivos de terceiros).

Uso: python3 sfx.py <roteiro.json> <saida.wav>

Se o roteiro tiver "sons": [[tempo, "click|whoosh|riser|pop"], ...] usa essa lista.
Senão monta sozinho:
  - click  quando entra uma palavra grande (tam >= 140) ou um bloco novo
  - whoosh nos chicotes
  - riser  terminando na 1ª palavra "atrás da pessoa" e no cartão final
  - pop    quando entra uma foto ou o cartão
"""
import json, sys, wave
import numpy as np

SR = 48000
rng = np.random.default_rng(7)


def env(n, a, r):
    """envelope ataque/decaimento em amostras"""
    e = np.ones(n)
    a = max(1, int(a)); r = max(1, int(r))
    e[:a] = np.linspace(0, 1, a)
    e[-r:] *= np.exp(-np.linspace(0, 5, r))
    return e


def passa_baixa(x, k):
    k = max(1, int(k))
    return np.convolve(x, np.ones(k) / k, mode='same')


def click():
    n = int(0.045 * SR); t = np.arange(n) / SR
    tom = np.sin(2 * np.pi * 2300 * t) * np.exp(-t * 140)
    ruido = rng.standard_normal(n) * np.exp(-t * 400)
    s = 0.55 * tom + 0.35 * (ruido - passa_baixa(ruido, 6))
    return s * 0.8


def whoosh(d=0.42):
    n = int(d * SR); t = np.arange(n) / SR
    r = rng.standard_normal(n)
    # filtro que abre e fecha: média móvel com janela variando
    out = np.zeros(n)
    for i, k in enumerate((40, 24, 12, 8, 12, 24, 40)):
        a, b = i * n // 7, (i + 1) * n // 7
        out[a:b] = passa_baixa(r, k)[a:b]
    forma = np.sin(np.pi * t / d) ** 2
    return out * forma * 2.2


def riser(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR
    f = 180 + (1400 - 180) * (t / d) ** 2
    fase = 2 * np.pi * np.cumsum(f) / SR
    tom = np.sin(fase) * 0.25 + np.sin(fase * 1.5) * 0.12
    ruido = rng.standard_normal(n); ruido = ruido - passa_baixa(ruido, 30)
    forma = (t / d) ** 2.2
    s = (tom + ruido * 0.35) * forma
    s[-int(0.01 * SR):] *= np.linspace(1, 0, int(0.01 * SR))
    return s * 0.9


def pop():
    n = int(0.12 * SR); t = np.arange(n) / SR
    f = 650 * np.exp(-t * 18) + 180
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35)
    return s * 0.9


SONS = {'click': click, 'whoosh': whoosh, 'riser': riser, 'pop': pop}


def automatico(R):
    sons = []
    primeiro_atras = None
    for b in R['blocos']:
        prim = True
        for it in b['itens']:
            em = it.get('em', it['palavras'][0][1] if 'palavras' in it else b['de'])
            if it.get('foto'):
                sons.append([em, 'pop'])
            elif it.get('atras') or it.get('tam', 60) >= 140 or prim:
                sons.append([em, 'click'])
            if it.get('atras') and primeiro_atras is None:
                primeiro_atras = em
            prim = False
    for c in R.get('chicotes', []):
        sons.append([c - 0.21, 'whoosh'])
    if primeiro_atras is not None and primeiro_atras > 0.95:
        sons.append([primeiro_atras - 0.9, 'riser'])
    if R.get('cartao'):
        sons.append([R['cartao']['em'] - 0.9, 'riser'])
        sons.append([R['cartao']['em'], 'pop'])
    # tira cliques grudados (menos de 0,18 s entre eles)
    sons.sort()
    limpo = []
    for s in sons:
        if s[1] == 'click' and limpo and limpo[-1][1] == 'click' and s[0] - limpo[-1][0] < 0.18:
            continue
        limpo.append(s)
    return limpo


def main():
    R = json.load(open(sys.argv[1], encoding='utf-8'))
    n = int((R['duracao'] + 1) * SR)
    pista = np.zeros(n)
    sons = R.get('sons') or automatico(R)
    for t, tipo in sons:
        s = SONS[tipo]()
        i = int(max(0, t) * SR)
        j = min(n, i + len(s))
        pista[i:j] += s[:j - i]
    pista = np.clip(pista, -1, 1)
    with wave.open(sys.argv[2], 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((pista * 32767).astype(np.int16).tobytes())
    print(f'{len(sons)} efeitos sonoros')


if __name__ == '__main__':
    main()
