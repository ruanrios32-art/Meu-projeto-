#!/usr/bin/env python3
"""Vídeo do Futurismo no estilo cinema: obras reais + câmera lenta + legenda escrita pela mão.
Uso: python3 gerar_cena_cinema.py [--sem-mao]"""
import json, os, sys
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__))
def foto(arq, t0, some, credito, **kw):
    w, h = Image.open(os.path.join(AQUI, 'ref', arq)).size
    return {"tipo": "foto", "t0": t0, "some": some, "src": "futurismo/ref/" + arq, "w": w, "h": h, "credito": credito, **kw}

BOC = "Umberto Boccioni"
fotos = [
 foto("boccioni_formas.jpg", 0.0, 2.6, [BOC, "Formas Únicas da Continuidade no Espaço, 1913"], z0=1.05, z1=1.22, py0=.4, py1=-.2),
 foto("manifesto.jpg", 2.6, 5.3, ["F. T. Marinetti", "Manifesto do Futurismo, 1909"], modo="moldura", larguraMoldura=660, z0=1.0, z1=1.12, rot0=-2, rot1=1),
 foto("cidade_sobe.jpg", 5.3, 7.35, [BOC, "A Cidade que Sobe, 1910"], z0=1.0, z1=1.1, px0=-1, px1=.6),
 foto("russolo_carro.jpg", 7.35, 8.75, ["Luigi Russolo", "Dinamismo de um Automóvel, 1913"], modo="moldura", larguraMoldura=640, z0=1.0, z1=1.1),
 foto("ciclista.jpg", 8.75, 9.85, [BOC, "Dinamismo de um Ciclista, 1913"], z0=1.0, z1=1.15, px0=.9, px1=-.3),
 foto("laocoonte.jpg", 9.85, 13.1, ["Laocoonte e seus Filhos", "Escultura clássica, Museus Vaticanos"], z0=1.25, z1=1.0, py0=-.6, py1=0),
 foto("santelia_estacao.png", 13.1, 16.0, ["Antonio Sant'Elia", "A Cidade Nova, 1914"], z0=1.0, z1=1.2, py0=.7, py1=-.5),
 foto("theatro_noite.jpg", 16.0, 19.5, ["Theatro Municipal de São Paulo", "Palco da Semana de Arte Moderna"], z0=1.0, z1=1.08, px0=-.9, px1=.9),
 foto("theatro_interior.jpg", 19.5, 21.6, ["Theatro Municipal de São Paulo", "Semana de Arte Moderna, fev. 1922"], z0=1.0, z1=1.15),
 foto("semana100.jpg", 21.6, 23.45, ["Semana de Arte Moderna", "Homenagem aos 100 anos, 2022"], z0=1.2, z1=1.0, px0=.2, px1=-.2),
 foto("boccioni_formas2.jpg", 23.45, 26.3, [BOC, "Formas Únicas da Continuidade no Espaço, 1913"], z0=1.3, z1=1.05, py0=-.3, py1=.3),
 foto("ciclista.jpg", 26.3, 28.55, [BOC, "Dinamismo de um Ciclista, 1913"], z0=1.35, z1=1.1, px0=-1, px1=.2),
 foto("santelia_estacao.png", 28.55, None, ["Antonio Sant'Elia", "A Cidade Nova, 1914"], z0=1.25, z1=1.45, py0=-.2, py1=-.8),
]
leg = [
 ("O *FUTURISMO*", 0.00, 1.24), ("FOI UM MOVIMENTO", 1.24, 1.94), ("*ARTÍSTICO*", 1.94, 2.56),
 ("QUE SURGIU NA *ITÁLIA*", 2.56, 3.74), ("EM *1909*.", 3.74, 4.98),
 ("ELE VALORIZAVA", 5.38, 6.22), ("A *TECNOLOGIA*,", 6.22, 7.04), ("AS *MÁQUINAS*,", 7.38, 7.90),
 ("A *VELOCIDADE*", 8.10, 8.78), ("E O *PROGRESSO*.", 8.78, 9.54),
 ("OS FUTURISTAS", 9.88, 10.54), ("NÃO GOSTAVAM MUITO", 10.54, 11.46), ("DAS *TRADIÇÕES ANTIGAS*,", 11.46, 13.08),
 ("POIS ACREDITAVAM", 13.14, 13.96), ("QUE O *FUTURO*", 13.96, 14.52), ("ERA MAIS *IMPORTANTE*.", 14.52, 15.72),
 ("ESSE MOVIMENTO", 16.12, 16.86), ("TAMBÉM *INFLUENCIOU*", 16.86, 17.80), ("O *MODERNISMO*", 17.80, 18.44),
 ("NO *BRASIL*,", 18.44, 19.12), ("PRINCIPALMENTE", 19.52, 20.06), ("NA *SEMANA DE ARTE MODERNA*,", 20.06, 21.56),
 ("EM *1922*.", 21.60, 23.00),
 ("*BASICAMENTE*,", 23.54, 24.18), ("O FUTURISMO QUERIA", 24.50, 25.28), ("DEIXAR O *PASSADO*", 25.28, 26.18),
 ("PARA TRÁS", 26.18, 26.84), ("E VALORIZAR", 26.84, 27.86), ("AS *NOVIDADES*", 27.86, 28.58), ("E O *FUTURO*.", 28.58, 29.24),
]
FIM = 30.7
itens = list(fotos)
for i, (txt, a, b) in enumerate(leg):
    prox = leg[i + 1][1] if i + 1 < len(leg) else FIM
    itens.append({"tipo": "texto", "t0": a, "t1": round(a + max(0.35, min(b - a, 1.1)), 2), "some": prox, "texto": txt,
                  "x": 360, "y": 1000, "cor": "#fff", "contorno": "#000", "contornoLarg": 9, "tam": 78, "destaque": "#ffcf3a"})
sem_mao = "--sem-mao" in sys.argv
cena = {"largura": 720, "altura": 1280, "fps": 30, "duracao": FIM, "cinema": True, "semMao": sem_mao, "itens": itens}
saida = os.path.join(AQUI, "cena_cinema_sem_mao.json" if sem_mao else "cena_cinema.json")
json.dump(cena, open(saida, "w"), ensure_ascii=False, indent=1); print(saida)
