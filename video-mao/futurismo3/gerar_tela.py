#!/usr/bin/env python3
"""Futurismo parte 3 — mesmo estilo "folha branca", com outras imagens."""
import json, os, re
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__))

pal = []
for l in open(os.path.join(AQUI, 'transcricao.txt'), encoding='utf-8'):
    if l.strip().startswith('W:'):
        for m in re.finditer(r'(\S+)@([\d.]+)-([\d.]+)', l):
            pal.append([m.group(1), float(m.group(2)), float(m.group(3))])
pal[0][1] = 0.45                      # "O" começa um pouco depois do início

DESTAQUE = {'futurismo', 'transformar', 'arte', 'novas', 'ideias', 'expressar', 'influenciou', 'movimentos',
            'artísticos', 'modernidade', 'criatividade'}
def limpa(w): return re.sub(r'[^\wÀ-ÿ]', '', w).lower()

def img(arq, credito, **kw):
    w, h = Image.open(os.path.join(AQUI, 'ref', arq)).size
    return {"src": "futurismo3/ref/" + arq, "w": w, "h": h, "credito": credito, **kw}
BOC = "Umberto Boccioni"
blocos_def = [
 (0.0, [img("boccioni_rissa.jpg", [BOC, "Briga na Galeria, 1910"], larg=470, maxAlt=600, rot=-1.5, pany=-3)]),
 (3.05, [img("marinetti_zang.jpg", ["F. T. Marinetti", "Zang Tumb Tumb – palavras em liberdade, 1914"], larg=620, rot=1.5, panx=-3)]),
 (6.0, [img("malevich_amolador.jpg", ["Kazimir Malevich", "O Amolador, 1912 – cubofuturismo russo"], larg=300, dx=-160, rot=-2.5),
        img("armory_show_1913.jpg", ["Armory Show", "Arte moderna em Nova York, 1913"], larg=300, dx=160, dy=40, rot=2.5, t=7.3)]),
 (8.6, [img("boccioni_futebol.jpg", [BOC, "Dinamismo de um Jogador de Futebol, 1913"], larg=520, maxAlt=600, rot=1.5, pany=-3)]),
]
blocos = []
for i, (t0, imgs) in enumerate(blocos_def):
    t1 = blocos_def[i + 1][0] if i + 1 < len(blocos_def) else 99
    ws = [{"txt": w, "t": round(a, 2), "d": limpa(w) in DESTAQUE} for (w, a, b) in pal if t0 <= a < t1]
    x = 0 if i % 2 == 0 else 820
    y = i * 1160 + (0 if i % 2 == 0 else 160)
    blocos.append({"x": x, "y": y, "larg": 640, "palavras": ws, "imgs": imgs})

cena = {"largura": 720, "altura": 1280, "fps": 30, "duracao": 12.15, "motor": "tela.html",
        "fimZoom": 11.85, "fimBlocos": 4, "blocos": blocos}
json.dump(cena, open(os.path.join(AQUI, 'cena_tela.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', len(blocos), 'blocos', sum(len(b['palavras']) for b in blocos), 'palavras')
