#!/usr/bin/env python3
"""Futurismo no estilo "folha branca": o texto da fala vai sendo escrito e as obras aparecem embaixo,
com a câmera passeando pro lado e pra baixo. Usa os tempos de cada palavra de transcricao.txt."""
import json, os, re
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__))

# palavras com tempo (da transcrição)
pal = []
for l in open(os.path.join(AQUI, 'transcricao.txt'), encoding='utf-8'):
    if l.strip().startswith('W:'):
        for m in re.finditer(r'(\S+)@([\d.]+)-([\d.]+)', l):
            pal.append((m.group(1), float(m.group(2)), float(m.group(3))))

DESTAQUE = {'futurismo', 'artístico', 'itália', '1909', 'tecnologia', 'máquinas', 'velocidade', 'progresso',
            'tradições', 'antigas', 'futuro', 'importante', 'modernismo', 'brasil', 'semana', 'arte', 'moderna',
            '1922', 'passado', 'trás', 'novidades'}
def limpa(w): return re.sub(r'[^\wÀ-ÿ]', '', w).lower()

def img(arq, credito, **kw):
    w, h = Image.open(os.path.join(AQUI, 'ref', arq)).size
    return {"src": "futurismo/ref/" + arq, "w": w, "h": h, "credito": credito, **kw}
BOC = "Umberto Boccioni"
# (início do bloco em segundos, imagens)
blocos_def = [
 (0.00, [img("boccioni_formas.jpg", [BOC, "Formas Únicas da Continuidade no Espaço, 1913"], larg=480, maxAlt=640)]),
 (2.56, [img("manifesto.jpg", ["F. T. Marinetti", "Manifesto do Futurismo, 1909"], larg=620, rot=-1.5)]),
 (5.38, [img("cidade_sobe.jpg", [BOC, "A Cidade que Sobe, 1910"], larg=620, rot=1, panx=-4)]),
 (8.10, [img("russolo_carro.jpg", ["Luigi Russolo", "Dinamismo de um Automóvel, 1913"], larg=620, rot=-1.5, panx=5)]),
 (9.88, [img("laocoonte.jpg", ["Laocoonte e seus Filhos", "Escultura clássica, Museus Vaticanos"], larg=460, maxAlt=600, cinza=True, riscar=12.3, rot=-1)]),
 (13.14, [img("santelia_estacao.png", ["Antonio Sant'Elia", "A Cidade Nova, 1914"], larg=470, maxAlt=640, rot=1.5, pany=-4)]),
 (16.12, [img("theatro_noite.jpg", ["Theatro Municipal de São Paulo", "Palco da Semana de Arte Moderna"], larg=620, rot=-1, panx=4)]),
 (19.52, [img("theatro_interior.jpg", ["Theatro Municipal", "Semana de Arte Moderna, 1922"], larg=320, dx=-160, rot=-3),
          img("semana100.jpg", ["Semana de 22", "100 anos, 2022"], larg=320, dx=160, dy=70, rot=3, t=21.6)]),
 (23.54, [img("boccioni_formas2.jpg", [BOC, "Formas Únicas da Continuidade no Espaço, 1913"], larg=470, maxAlt=640, rot=1.5)]),
 (26.84, [img("ciclista.jpg", [BOC, "Dinamismo de um Ciclista, 1913"], larg=620, rot=1.5, panx=-5)]),
]
LARG = 640
blocos = []
for i, (t0, imgs) in enumerate(blocos_def):
    t1 = blocos_def[i + 1][0] if i + 1 < len(blocos_def) else 99
    ws = [{"txt": w, "t": round(a, 2), "d": limpa(w) in DESTAQUE} for (w, a, b) in pal if t0 <= a < t1]
    # caminho em zigue-zague: vai pro lado e desce
    x = 0 if i % 2 == 0 else 820
    y = i * 1080 + (0 if i % 2 == 0 else 160)
    b = {"x": x, "y": y, "larg": LARG, "palavras": ws, "imgs": imgs}
    if not imgs: b.update(tam=96, alinhar="left")
    blocos.append(b)

cena = {"largura": 720, "altura": 1280, "fps": 30, "duracao": 30.7, "motor": "tela.html",
        "fimZoom": 29.35, "fimBlocos": 4, "blocos": blocos}
json.dump(cena, open(os.path.join(AQUI, 'cena_tela.json'), 'w'), ensure_ascii=False, indent=1)
print('ok', len(blocos), 'blocos', sum(len(b['palavras']) for b in blocos), 'palavras')
