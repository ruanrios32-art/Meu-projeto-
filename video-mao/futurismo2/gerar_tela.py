#!/usr/bin/env python3
"""Futurismo parte 2 — mesmo estilo "folha branca" da parte 1, com outras imagens."""
import json, os, re
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__))

pal = []
for l in open(os.path.join(AQUI, 'transcricao.txt'), encoding='utf-8'):
    if l.strip().startswith('W:'):
        for m in re.finditer(r'(\S+)@([\d.]+)-([\d.]+)', l):
            pal.append([m.group(1), float(m.group(2)), float(m.group(3))])
pal[0][1] = 0.55                      # "Por" começa logo no início da fala
for p in pal:                         # a fala é "um mundo moderno"
    if p[0] == 'o' and 8.0 < p[1] < 8.5: p[0] = 'um'

DESTAQUE = {'futuro', 'importante', 'passado', 'artistas', 'moderno', 'mundo', 'máquinas', 'tecnologias',
            'velocidade', 'novidades', 'tradições', 'antigas', 'trás'}
def limpa(w): return re.sub(r'[^\wÀ-ÿ]', '', w).lower()

def img(arq, credito, **kw):
    w, h = Image.open(os.path.join(AQUI, 'ref', arq)).size
    return {"src": "futurismo2/ref/" + arq, "w": w, "h": h, "credito": credito, **kw}

tem_gp = os.path.exists(os.path.join(AQUI, 'ref', 'grand_prix_1906.jpg'))
grade = [img("ford_1913.jpg", ["Linha de montagem da Ford", "Detroit, 1913"], larg=290, dx=-160, rot=-2.5, t=9.32),
         img("wright_1903.jpg", ["Irmãos Wright", "Primeiro voo, 1903"], larg=290, dx=160, dy=25, rot=2.5, t=10.0)]
if tem_gp:
    grade += [img("grand_prix_1906.jpg", ["Grand Prix da França", "Corrida de carros, 1906"], larg=290, dx=-160, dy=285, rot=2, t=11.14),
              img("luna_park_1905.jpg", ["Luna Park à noite", "Nova York, 1905"], larg=290, dx=160, dy=300, rot=-2, t=11.94)]
else:
    grade += [img("luna_park_1905.jpg", ["Luna Park à noite", "Nova York, 1905"], larg=320, dy=285, rot=-1.5, t=11.94)]

blocos_def = [
 (0.0, [img("futuristas_1912.jpg", ["Russolo, Carrà, Marinetti, Boccioni e Severini", "Os futuristas em Paris, 1912"], larg=620, rot=-1.5, pany=-3)]),
 (7.2, [img("palacio_eletricidade.jpg", ["Palácio da Eletricidade", "Exposição Universal, Paris, 1900"], larg=600, rot=1.5, panx=-4)]),
 (9.05, grade),
 (12.8, [img("veneza_bellotto.jpg", ["Bernardo Bellotto", "Grande Canal de Veneza, séc. XVIII"], larg=620, cinza=True, riscar=14.6, rot=-1)]),
]
blocos = []
for i, (t0, imgs) in enumerate(blocos_def):
    t1 = blocos_def[i + 1][0] if i + 1 < len(blocos_def) else 99
    ws = [{"txt": w, "t": round(a, 2), "d": limpa(w) in DESTAQUE} for (w, a, b) in pal if t0 <= a < t1]
    x = 0 if i % 2 == 0 else 820
    y = i * 1160 + (0 if i % 2 == 0 else 160)
    blocos.append({"x": x, "y": y, "larg": 640, "palavras": ws, "imgs": imgs})

cena = {"largura": 720, "altura": 1280, "fps": 30, "duracao": 16.27, "motor": "tela.html",
        "fimZoom": 15.15, "fimBlocos": 4, "blocos": blocos}
json.dump(cena, open(os.path.join(AQUI, 'cena_tela.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', len(blocos), 'blocos', sum(len(b['palavras']) for b in blocos), 'palavras', '| grand prix:', tem_gp)
