"""Gera o roteiro.json (câmeras + letras) a partir de um projeto simples.

Uso: python3 montar.py <projeto.json> <pasta_trabalho> <saida_roteiro.json>

No projeto, cada bloco diz só O QUE escrever e o estilo de cada linha:
  "blocos": [
    {"cam": "largo|medio|perto", "linhas": [["Olá,", "leve"], ["pessoal!", "serif", "acento"], ["JARDIM", "anton", "atras"]]},
    {"cam": "medio", "zona": "peito", "linhas": [...]}
  ]
O tempo de cada palavra vem da fala (palavras.json). A posição sai da cabeça da pessoa (máscaras):
a linha "atras" fica com o topo da cabeça passando na frente dela; as de cima sobem a partir dela;
as de baixo vão para o peito.
"""
import json, os, re, sys, unicodedata, glob
import numpy as np
from PIL import Image, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
W, H = 1080, 1920
TAM = {'leve': 58, 'medio': 62, 'forte': 210, 'anton': 240, 'serif': 170, 'fina': 330}
CAP = {'leve': .70, 'medio': .70, 'forte': .70, 'anton': .74, 'serif': .62, 'fina': .70}
CAMS = {'largo': (1.0, None), 'medio': (1.32, 620), 'perto': (1.62, 660)}


def fonte_pil(estilo, tam):
    if estilo in ('serif',):
        return ImageFont.truetype(os.path.join(AQUI, 'fontes/InstrumentSerif-Italic.ttf'), tam)
    if estilo == 'anton':
        return ImageFont.truetype(os.path.join(AQUI, 'fontes/Anton.ttf'), tam)
    f = ImageFont.truetype(os.path.join(AQUI, 'fontes/Montserrat.ttf'), tam)
    peso = {'leve': b'Light', 'medio': b'SemiBold', 'forte': b'Black', 'fina': b'ExtraLight'}[estilo]
    try:
        f.set_variation_by_name(peso)
    except Exception:
        pass
    return f


def largura(txt, estilo, tam):
    return fonte_pil(estilo, tam).getlength(txt)


def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]', '', s)


class Tempos:
    """acha o tempo de cada palavra das linhas, andando pela fala em ordem"""
    def __init__(self, pal):
        self.p = pal; self.i = 0

    def achar(self, palavra):
        alvo = norm(palavra)
        if not alvo:
            return None
        for j in range(self.i, min(self.i + 12, len(self.p))):
            w = norm(self.p[j]['w'])
            if w == alvo or (alvo.isdigit() and w.startswith(alvo)) or (len(alvo) > 3 and (w.startswith(alvo[:4]) or alvo.startswith(w[:4]) and len(w) > 3)):
                self.i = j + 1
                return self.p[j]['s']
        return None


def cabeca(md, t, fps=30):
    """topo da cabeça, centro x e largura da cabeça (px do quadro original 1080x1920)"""
    fs = sorted(glob.glob(os.path.join(md, '*.png')))
    i = min(int(round(t * fps)), len(fs) - 1)
    m = np.asarray(Image.open(fs[i]).convert('L')) > 128
    linhas = m.sum(1)
    ys = np.where(linhas > 25)[0]
    if len(ys) == 0:
        return 560, 540, 260
    topo = int(ys[0])
    faixa = m[topo + 40: topo + 160]
    xs = np.where(faixa.any(0))[0]
    cx = float(xs.mean()) if len(xs) else 540.0
    larg = float(np.median(faixa.sum(1))) if len(faixa) else 260.0
    return topo, cx, max(160.0, larg)


def main():
    proj, trab, saida = sys.argv[1:4]
    P = json.load(open(proj, encoding='utf-8'))
    pal = json.load(open(os.path.join(trab, 'palavras.json'), encoding='utf-8'))
    md = os.path.join(trab, 'm')
    nq = len(glob.glob(os.path.join(trab, 'q', '*.jpg')))
    fim_fala = nq / 30
    T = Tempos(pal)

    # 1) tempos de cada linha/palavra
    blocos = []
    for b in P['blocos']:
        linhas = []
        for ln in b['linhas']:
            txt, estilo = ln[0], ln[1]
            extras = ln[2:]
            ws = txt.split()
            ts = []
            for w in ws:
                t = T.achar(w)
                ts.append(t)
            # preenche os que não achou
            for k in range(len(ts)):
                if ts[k] is None:
                    ts[k] = (ts[k - 1] + 0.15) if k and ts[k - 1] is not None else None
            linhas.append({'ws': ws, 'ts': ts, 'estilo': estilo, 'extras': extras})
        blocos.append({'b': b, 'linhas': linhas})
    # tempos que ficaram vazios: usa o fim do bloco anterior
    ult = 0.0
    for bl in blocos:
        for ln in bl['linhas']:
            for k in range(len(ln['ts'])):
                if ln['ts'][k] is None:
                    ln['ts'][k] = ult + 0.1
                ult = ln['ts'][k]
        bl['de'] = max(0.0, min(min(ln['ts']) for ln in bl['linhas']) - 0.06)
    blocos[0]['de'] = 0.0
    for k, bl in enumerate(blocos):
        bl['ate'] = blocos[k + 1]['de'] if k + 1 < len(blocos) else min(fim_fala, max(max(ln['ts']) for ln in bl['linhas']) + 1.2)

    # 2) câmera de cada bloco e posição das linhas
    R = {'nome': P['nome'], 'fps': 30, 'acento': P.get('acento', '#A6E8D6'), 'cameras': [], 'chicotes': [], 'blocos': []}
    for bl in blocos:
        cam = bl['b'].get('cam', 'largo')
        z, alvo = CAMS[cam]
        meio = (bl['de'] + bl['ate']) / 2
        topo, cx, larg = cabeca(md, meio)
        if alvo is None:
            y0 = 0.0
        else:
            y0 = min(0.0, max(H - H * z, alvo - topo * z))
        fx = cx / W
        fy = (H * 0.42 - y0) / (H * z)
        x0 = min(0.0, max(W - W * z, W / 2 - fx * W * z))
        R['cameras'].append({'de': round(bl['de'], 2), 'ate': round(bl['ate'], 2), 'zoom': [z, round(z * 1.04, 3)],
                             'foco': [round(fx, 3), round(fy, 3)]})
        topo_o = y0 + topo * z
        queixo_o = y0 + (topo + larg * 1.45) * z
        cx_o = x0 + cx * z

        # tamanhos (encolhe para caber em 960 px)
        for ln in bl['linhas']:
            tam = TAM[ln['estilo']]
            for x in ln['extras']:
                if isinstance(x, (int, float)):
                    tam = int(x)
            txt = ' '.join(ln['ws'])
            while largura(txt, ln['estilo'], tam) > 960 and tam > 30:
                tam -= 4
            ln['tam'] = tam
            ln['cap'] = CAP[ln['estilo']] * tam
        idx_atras = next((k for k, ln in enumerate(bl['linhas']) if 'atras' in ln['extras']), None)
        zona = bl['b'].get('zona')
        L = bl['linhas']
        def peito(lns):                               # no peito: menor e sempre em vidro (lê sobre roupa clara)
            for ln in lns:
                if ln['tam'] > 96:
                    ln['tam'] = 96; ln['cap'] = CAP[ln['estilo']] * 96
                ln['vidro'] = True
        if zona == 'peito' or (idx_atras is None and topo_o < 520):
            peito(L)
            y = max(queixo_o + 90, 900)
            for ln in L:
                y += ln['cap']; ln['y'] = y; y += ln['tam'] * 0.34 + (40 if ln.get('vidro') else 0)
        else:
            if idx_atras is not None:
                base = topo_o + 0.40 * L[idx_atras]['cap']
                L[idx_atras]['y'] = base
                cima, baixo = L[:idx_atras], L[idx_atras + 1:]
                topo_linha = base - L[idx_atras]['cap']
            else:
                cima, baixo = L, []
                topo_linha = topo_o - 40
            for ln in reversed(cima):
                ln['y'] = topo_linha - ln['tam'] * 0.20 - 14
                topo_linha = ln['y'] - ln['cap']
            if topo_linha < 230:                      # não deixa passar da área segura de cima
                d = 230 - topo_linha
                for ln in cima + ([L[idx_atras]] if idx_atras is not None else []):
                    ln['y'] += d
            y = max(queixo_o + 90, (L[idx_atras]['y'] + 60) if idx_atras is not None else 0)
            peito(baixo)
            for ln in baixo:
                y += ln['cap']; ln['y'] = y; y += ln['tam'] * 0.34 + (40 if ln.get('vidro') else 0)
        # nada passa de 1400 embaixo
        excesso = max((ln['y'] for ln in L), default=0) - 1400
        if excesso > 0:
            for ln in L:
                if ln['y'] > 1000:
                    ln['y'] -= excesso

        itens = []
        for ln in L:
            it = {'fonte': ln['estilo'], 'tam': ln['tam'], 'x': 540, 'y': round(ln['y'])}
            if len(ln['ws']) == 1:
                it['t'] = ln['ws'][0]; it['em'] = round(ln['ts'][0], 2)
            else:
                it['palavras'] = [[w, round(t, 2)] for w, t in zip(ln['ws'], ln['ts'])]
            for x in ln['extras']:
                if x == 'atras': it['atras'] = True
                elif x == 'acento': it['cor'] = 'acento'
                elif x == 'vidro': it['vidro'] = True
            if ln.get('vidro'): it['vidro'] = True
            itens.append(it)
        for f in bl['b'].get('fotos', []):
            t = T.p and next((p['s'] for p in pal if norm(p['w']) == norm(f['palavra'])), bl['de'])
            itens.append({'foto': f['foto'], 'em': round(t, 2), 'x': 540, 'y': f.get('y', 1130), 'tam': f.get('tam', 170)})
        R['blocos'].append({'de': round(bl['de'], 2), 'ate': round(bl['ate'], 2), 'itens': itens})

    # 3) chicotes: na troca de clipe e quando a câmera muda muito
    cortes, acc = [], 0
    sj = os.path.join(trab, 'segmentos.json')
    segs = json.load(open(sj)) if os.path.exists(sj) else [s_ + [k] for k, s_ in enumerate(P['segmentos'])]
    for s0, s1 in zip(segs, segs[1:]):
        acc += s0[2] - s0[1]
        if s1[3] != s0[3]:                          # chicote só na troca de cena (pausas cortadas = corte seco)
            cortes.append(round(acc, 2))
    R['chicotes'] = sorted(set(cortes + P.get('chicotes_extra', [])))
    # câmera também troca exatamente no corte do clipe
    dur = fim_fala
    if P.get('cartao'):
        c = dict(P['cartao']); c.setdefault('em', round(fim_fala + 0.1, 2)); c.setdefault('y', 1190)
        R['cartao'] = c
        dur = fim_fala + P.get('segura', 2.2)
        R['cameras'].append({'de': round(fim_fala, 2), 'ate': round(dur, 2), 'zoom': R['cameras'][-1]['zoom'][::-1],
                             'foco': R['cameras'][-1]['foco']})
    R['cameras'][-1 if not P.get('cartao') else -2]['ate'] = round(fim_fala, 2)
    R['duracao'] = round(dur, 2)
    if P.get('contraste'):
        R['contraste'] = True
    for k in ('hdr', 'sfxVolume', 'musicaEstilo', 'musicaAbaixo', 'musicaSemente', 'semMusica'):   # opções que passam direto
        if k in P: R[k] = P[k]
    if P.get('imagens'):
        R['imagens'] = P['imagens']
    json.dump(R, open(saida, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('roteiro:', saida, f'({len(R["blocos"])} blocos, {R["duracao"]} s)')


if __name__ == '__main__':
    main()
