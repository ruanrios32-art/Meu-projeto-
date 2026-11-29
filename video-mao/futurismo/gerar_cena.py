#!/usr/bin/env python3
"""Monta a cena do vídeo sobre Futurismo (áudio de 30,7 s, vertical 720x1280)."""
import json, os

AQUI = os.path.dirname(os.path.abspath(__file__))

# ---------- biblioteca de desenhos (origem no centro) ----------
def calendario(txt, cor='#e8505b'):
    return (f"<rect x='-150' y='-160' width='300' height='290' rx='24' fill='#fff'/>"
            f"<rect x='-150' y='-160' width='300' height='80' rx='24' fill='{cor}'/>"
            f"<rect x='-150' y='-105' width='300' height='25' fill='{cor}'/>"
            f"<rect x='-95' y='-185' width='20' height='55' rx='9' fill='#444'/><rect x='75' y='-185' width='20' height='55' rx='9' fill='#444'/>"
            f"<text x='0' y='60' text-anchor='middle' font-family='Anton' font-size='120' fill='#222'>{txt}</text>")

def etiqueta(txt, fundo='#ffd23f', cor='#222', tam=46):
    w = len(txt) * tam * 0.52 + 50
    return (f"<rect x='{-w/2}' y='-40' width='{w}' height='80' rx='14' fill='{fundo}'/>"
            f"<text x='0' y='17' text-anchor='middle' font-family='Anton' font-size='{tam}' fill='{cor}'>{txt}</text>")

CAVALETE = ("<g stroke='#8a5a2b' stroke-width='16' stroke-linecap='round'><path d='M-110,230 L-40,-150'/><path d='M110,230 L40,-150'/><path d='M0,-160 L0,260'/></g>"
            "<rect x='-170' y='-150' width='340' height='260' rx='8' fill='#fff'/>"
            "<polygon points='-160,90 -40,-140 10,-140 -90,100' fill='#e8505b'/>"
            "<polygon points='-60,100 60,-140 110,-140 20,100' fill='#f28c38'/>"
            "<polygon points='40,100 150,-90 160,-40 100,100' fill='#3b82d6'/>"
            "<path d='M-150,-40 C-60,-90 40,10 150,-60' stroke='#222' stroke-width='10' fill='none'/>"
            "<path d='M-150,40 C-50,0 50,70 150,10' stroke='#ffd23f' stroke-width='10' fill='none'/>"
            "<rect x='-180' y='105' width='360' height='18' rx='6' fill='#8a5a2b'/>")

ITALIA = ("<rect x='-175' y='-170' width='16' height='380' rx='6' fill='#6b7482'/>"
          "<path d='M-160,-160 C-60,-190 40,-130 170,-160 L170,40 C40,10 -60,70 -160,40 Z' fill='#fff'/>"
          "<path d='M-160,-160 C-130,-168 -100,-170 -60,-166 L-60,58 C-100,52 -130,46 -160,40 Z' fill='#2e9e3e'/>"
          "<path d='M70,-142 C100,-148 135,-154 170,-160 L170,40 C135,30 100,24 70,22 Z' fill='#e8505b'/>"
          "<text x='5' y='130' text-anchor='middle' font-family='Anton' font-size='70' fill='#fff' stroke='#222' stroke-width='8' paint-order='stroke'>ITÁLIA</text>")

ENGRENAGEM = ("<circle r='62' fill='none' stroke='#6b7482' stroke-width='34' stroke-dasharray='24 24.7'/>"
              "<circle r='55' fill='#8b95a5'/><circle r='22' fill='#4a5160'/>")
TREM = ("<rect x='-90' y='-40' width='130' height='70' rx='10' fill='#e8505b'/><rect x='20' y='-80' width='70' height='110' rx='8' fill='#3b82d6'/>"
        "<rect x='35' y='-65' width='40' height='35' rx='5' fill='#cfe8ff'/><rect x='-70' y='-80' width='26' height='45' fill='#444'/>"
        "<circle cx='-55' cy='45' r='24' fill='#222'/><circle cx='5' cy='45' r='24' fill='#222'/><circle cx='60' cy='45' r='24' fill='#222'/>"
        "<circle cx='-80' cy='-100' r='16' fill='#ccc'/><circle cx='-100' cy='-125' r='22' fill='#ddd'/>")
VELOCIMETRO = ("<path d='M-90,30 A90,90 0 0,1 90,30 Z' fill='#fff'/><path d='M-90,30 A90,90 0 0,1 -30,-55' stroke='#2e9e3e' stroke-width='16' fill='none'/>"
               "<path d='M-30,-55 A90,90 0 0,1 45,-48' stroke='#ffd23f' stroke-width='16' fill='none'/><path d='M45,-48 A90,90 0 0,1 90,30' stroke='#e8505b' stroke-width='16' fill='none'/>"
               "<path d='M0,30 L62,-30' stroke='#222' stroke-width='10' stroke-linecap='round'/><circle cy='30' r='14' fill='#222'/>")
PROGRESSO = ("<rect x='-90' y='10' width='45' height='60' fill='#3b82d6'/><rect x='-30' y='-30' width='45' height='100' fill='#2e9e3e'/>"
             "<rect x='30' y='-80' width='45' height='150' fill='#e8505b'/>"
             "<path d='M-100,-10 L-10,-60 L40,-40 L100,-120' stroke='#ffd23f' stroke-width='14' fill='none' stroke-linecap='round' stroke-linejoin='round'/>"
             "<polygon points='112,-138 70,-122 100,-95' fill='#ffd23f'/>")

TEMPLO = ("<polygon points='-160,-80 0,-170 160,-80' fill='#c9b89a'/><rect x='-160' y='-80' width='320' height='24' fill='#b4a281'/>"
          "<g fill='#d8cbb0'><rect x='-140' y='-56' width='40' height='190'/><rect x='-60' y='-56' width='40' height='190'/><rect x='20' y='-56' width='40' height='190'/><rect x='100' y='-56' width='40' height='190'/></g>"
          "<rect x='-170' y='134' width='340' height='30' fill='#b4a281'/>"
          "<path d='M-60,-40 L-20,0 M-30,60 L10,30' stroke='#8a7b60' stroke-width='5'/>")
XIS = "<circle r='70' fill='#e8505b'/><path d='M-32,-32 L32,32 M32,-32 L-32,32' stroke='#fff' stroke-width='22' stroke-linecap='round'/>"
FOGUETE = ("<polygon points='-40,120 -95,175 -40,160' fill='#e8505b'/><polygon points='40,120 95,175 40,160' fill='#e8505b'/>"
           "<path d='M0,-170 C70,-110 60,40 40,160 L-40,160 C-60,40 -70,-110 0,-170 Z' fill='#f4f4f4'/>"
           "<path d='M0,-170 C30,-145 45,-120 52,-95 L-52,-95 C-45,-120 -30,-145 0,-170 Z' fill='#e8505b'/>"
           "<circle cy='-20' r='34' fill='#3b82d6' stroke='#8b95a5' stroke-width='10'/>"
           "<path d='M-30,165 C-25,230 0,260 0,260 C0,260 25,230 30,165 Z' fill='#f28c38'/><path d='M-14,165 C-10,205 0,222 0,222 C0,222 10,205 14,165 Z' fill='#ffd23f'/>")
BRASIL = ("<rect x='-180' y='-125' width='360' height='250' rx='10' fill='#2e9e3e'/>"
          "<polygon points='0,-100 155,0 0,100 -155,0' fill='#ffd23f'/><circle r='62' fill='#2b4bb0'/>"
          "<path d='M-60,-12 C-20,-25 30,-15 60,12' stroke='#fff' stroke-width='12' fill='none'/>")
RELOGIO = ("<circle r='120' fill='#c9a46a'/><circle r='98' fill='#f5e9d0'/>"
           "<path d='M0,0 L0,-62 M0,0 L45,25' stroke='#5a3d1e' stroke-width='12' stroke-linecap='round'/><circle r='10' fill='#5a3d1e'/>"
           "<path d='M-60,-140 L-90,-175 M60,-140 L90,-175' stroke='#5a3d1e' stroke-width='14' stroke-linecap='round'/>")
BRILHO = "<path d='M0,-40 C5,-10 10,-5 40,0 C10,5 5,10 0,40 C-5,10 -10,5 -40,0 C-10,-5 -5,-10 0,-40 Z' fill='#fff'/>"
SETA_ESQ = "<path d='M80,0 L-50,0' stroke='#fff' stroke-width='22' stroke-linecap='round'/><polygon points='-90,0 -40,-40 -40,40' fill='#fff'/>"

itens = []
def fundo(t, cor): itens.append({"tipo": "fundo", "t": t, "cor": cor})
def fig(t0, some, x, y, svg, **kw): itens.append({"tipo": "figura", "t0": t0, "some": some, "x": x, "y": y, "svg": svg, **kw})

# ---------- cenas ----------
fundo(0.0, '#f28c38')
fig(0.0, 2.6, 360, 520, CAVALETE)
fig(0.65, 2.6, 360, 160, etiqueta('FUTURISMO', '#222', '#ffd23f', 70))
fundo(2.6, '#3b6fd8')
fig(2.7, 5.3, 330, 520, ITALIA)
fig(3.9, 5.3, 520, 260, calendario('1909'), esc=0.65, rot=8)

fundo(5.3, '#7a4bd1')
fig(6.4, 9.8, 220, 330, ENGRENAGEM, balanco=4)
fig(7.45, 9.8, 500, 340, TREM, balanco=4)
fig(8.15, 9.8, 220, 620, VELOCIMETRO, balanco=4)
fig(9.1, 9.8, 500, 620, PROGRESSO, balanco=4)

fundo(9.8, '#c94a5c')
fig(9.9, 13.1, 360, 520, TEMPLO)
fig(10.6, 13.1, 360, 160, etiqueta('ANTIGO', '#fff', '#222', 60))
fig(11.75, 13.1, 470, 380, XIS)
fundo(13.1, '#2a2f5c')
fig(13.1, 16.0, 120, 250, BRILHO, esc=0.7, balanco=10)
fig(13.1, 16.0, 600, 330, BRILHO, esc=0.5, balanco=8)
fig(13.1, 16.0, 560, 720, BRILHO, esc=0.6, balanco=12)
fig(13.15, 16.0, 360, 560, FOGUETE, mov={"t": 14.9, "dx": 0, "dy": -90, "dur": 0.8})
fig(14.35, 16.0, 360, 150, etiqueta('FUTURO', '#ffd23f', '#222', 64))

fundo(16.0, '#2fa866')
fig(16.1, 23.4, 360, 470, BRASIL)
fig(17.8, 23.4, 360, 160, etiqueta('MODERNISMO', '#fff', '#222', 62))
fig(20.1, 23.4, 360, 720, etiqueta('SEMANA DE ARTE MODERNA', '#ffd23f', '#222', 44), rot=-3)
fig(21.6, 23.4, 560, 310, calendario('1922', '#3b82d6'), esc=0.6, rot=-8)

fundo(23.4, '#e07b39')
fig(24.5, 27.0, 360, 520, RELOGIO, mov={"t": 26.2, "dx": -520, "dy": 0, "dur": 0.7})
fig(25.3, 27.0, 360, 200, etiqueta('PASSADO', '#5a3d1e', '#f5e9d0', 64), mov={"t": 26.2, "dx": -520, "dy": 0, "dur": 0.7})
fig(26.2, 27.0, 560, 760, SETA_ESQ, balanco=0)
fundo(27.0, '#2a2f5c')
fig(27.0, 31, 140, 260, BRILHO, esc=0.8, balanco=10)
fig(27.0, 31, 600, 380, BRILHO, esc=0.6, balanco=8)
fig(27.9, 31, 600, 700, BRILHO, esc=0.7, balanco=12)
fig(27.1, 31, 360, 560, FOGUETE, mov={"t": 28.6, "dx": 0, "dy": -120, "dur": 1.0})
fig(28.6, 31, 360, 150, etiqueta('FUTURO', '#ffd23f', '#222', 64))

# ---------- legendas (tempos das palavras no áudio) ----------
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
for i, (txt, a, b) in enumerate(leg):
    prox = leg[i + 1][1] if i + 1 < len(leg) else FIM
    escrita = max(0.35, min(b - a, 1.1))          # a mão termina de escrever logo que a fala termina
    itens.append({"tipo": "texto", "t0": a, "t1": round(a + escrita, 2), "some": prox, "texto": txt,
                  "x": 360, "y": 960, "cor": "#fff", "contorno": "#111", "contornoLarg": 12, "tam": 84})

cena = {"largura": 720, "altura": 1280, "fps": 30, "duracao": FIM, "itens": itens}
json.dump(cena, open(os.path.join(AQUI, 'cena.json'), 'w'), ensure_ascii=False, indent=1)
print('cena.json com', len(itens), 'itens')
