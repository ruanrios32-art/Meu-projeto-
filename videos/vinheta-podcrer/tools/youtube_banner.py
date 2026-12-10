"""Banner do canal do YouTube: 2560x1440 (tamanho oficial).
Área segura (aparece em TODO aparelho, inclusive celular): 1546x423 no centro -> x 507..2053, y 508..931.
Pessoas à esquerda e logo à direita, dentro da área segura; o meio fica livre.
Gera produtos/youtube-banner.png e uma prévia com as áreas de celular/computador marcadas.
Uso: python3 tools/youtube_banner.py  (dentro de videos/vinheta-podcrer)"""
import sys; sys.path.insert(0, 'tools')
from produtos_arte import fundo, colar, estrela, logo_completo
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

W, H = 2560, 1440
SX0, SY0, SX1, SY1 = 507, 508, 2053, 931
img = fundo(W, H, [(860, 720, 1500), (1855, 720, 1500)])
# símbolo grande e clarinho no fundo, atrás do logo (como no perfil do Instagram)
sym = Image.open('assets/logo/simbolo.png').convert('RGBA'); sw = 760
sym = sym.resize((sw, int(sw * sym.height / sym.width)), Image.LANCZOS)
marca = Image.merge('RGBA', (*Image.new('RGB', sym.size, (175, 245, 222)).split(), sym.split()[3].point(lambda v: v * .09)))
img.alpha_composite(marca.filter(ImageFilter.GaussianBlur(1.5)), (1855 - sw // 2, 720 - marca.height // 2))
# logo à direita
LX, LY = 1855, 720                                   # centro do logo (mais pro canto direito)
lg = logo_completo(355)
halo = Image.new('RGBA', (W, H), (0, 0, 0, 0))
ImageDraw.Draw(halo).ellipse((LX - 260, LY - 200, LX + 260, LY + 200), fill=(44, 196, 173, 60))
img.alpha_composite(halo.filter(ImageFilter.GaussianBlur(70)))
a = lg.split()[3]
sh = Image.new('RGBA', lg.size, (0, 18, 22, 0)); sh.putalpha(a.point(lambda v: v * .5))
img.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)), (LX - lg.width // 2 + 5, LY - lg.height // 2 + 5))
img.alpha_composite(lg, (LX - lg.width // 2 + 5, LY - lg.height // 2))
# os três à esquerda (base logo abaixo da área segura: no celular parecem "subir" da borda)
h = 470
colar(img, 'assets/pessoas/lisa-a.png', 860 - 150, 985, int(h * .93), 5)
colar(img, 'assets/pessoas/cacheada-a.png', 860 + 150, 980, int(h * .95), -5)
colar(img, 'assets/pessoas/menino-a.png', 860, 1010, h, 0)
dr = ImageDraw.Draw(img)
for x, y, r, c in [(560, 560, 18, (255, 255, 255)), (1210, 560, 16, (243, 220, 174)), (1300, 860, 14, (158, 240, 210)), (1610, 580, 16, (255, 255, 255)),
                   (1600, 880, 14, (243, 220, 174)), (300, 700, 22, (255, 255, 255)), (2300, 650, 22, (158, 240, 210)), (200, 300, 16, (243, 220, 174)), (2380, 1150, 18, (255, 255, 255))]:
    estrela(dr, x, y, r, c)
img = img.convert('RGB'); img.save('produtos/youtube-banner.png')
# prévia com as áreas marcadas
pv = img.copy(); d = ImageDraw.Draw(pv)
d.rectangle((0, SY0, W, SY1), outline=(255, 220, 0), width=6)
d.rectangle((SX0, SY0, SX1, SY1), outline=(255, 60, 60), width=8)
pv.resize((1280, 720)).save('/tmp/claude-0/s/178672348915/scratchpad/yt-full.jpg', quality=88)
img.crop((SX0, SY0, SX1, SY1)).save('/tmp/claude-0/s/178672348915/scratchpad/yt-celular.jpg', quality=90)
print('ok')
