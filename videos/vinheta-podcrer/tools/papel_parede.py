"""Papel de parede vertical (celular / fundo de conversa do WhatsApp), 1290x2796.
Logo completo em cima, os três com as reações engraçadas embaixo.
As faixas de cima (~12%) e de baixo (~8%) ficam livres porque a barra do app cobre.
Uso: python3 tools/papel_parede.py  (dentro de videos/vinheta-podcrer)"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, json

W, H = 1290, 2796
CX, CY = W / 2, H * .56

def fundo():
    yy, xx = np.mgrid[0:H, 0:W]
    d = np.sqrt((xx - CX) ** 2 + ((yy - CY) * .75) ** 2) / (W * 1.05)
    c0, c1 = np.array([28, 140, 136]), np.array([1, 36, 43])
    k = np.clip(d, 0, 1)[..., None] ** 1.1
    img = Image.fromarray((c0 * (1 - k) + c1 * k).astype(np.uint8))
    raios = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(raios)
    for i in range(22):
        a = i / 22 * 2 * np.pi
        dr.polygon([(CX, CY)] + [(CX + np.cos(a + s) * 3000, CY + np.sin(a + s) * 3000) for s in (-.045, .045)], fill=20)
    img.paste(Image.new('RGB', (W, H), (158, 240, 210)), (0, 0), raios.filter(ImageFilter.GaussianBlur(8)))
    sym = Image.open('assets/logo/simbolo.png').convert('RGBA'); sw = 1250
    sym = sym.resize((sw, int(sw * sym.height / sym.width)), Image.LANCZOS)
    a = np.array(sym); a[..., 3] = (a[..., 3] * .10).astype(np.uint8)
    img.paste(Image.fromarray(a), (int(CX - sw / 2), int(CY - sym.height / 2 - 120)), Image.fromarray(a))
    return img.convert('RGBA')

def colar(base, arq, cx, base_y, h, rot):
    im = Image.open(arq).convert('RGBA')
    w = int(h * im.width / im.height); im = im.resize((w, h), Image.LANCZOS)
    im = im.rotate(rot, resample=Image.BICUBIC, expand=True)
    base.alpha_composite(im, (int(cx - im.width / 2), int(base_y - im.height)))

def estrela(dr, x, y, r, cor):
    pts = [(x + np.cos(i * np.pi / 4 - np.pi / 2) * (r if i % 2 == 0 else r * .18),
            y + np.sin(i * np.pi / 4 - np.pi / 2) * (r if i % 2 == 0 else r * .18)) for i in range(8)]
    dr.polygon(pts, fill=cor)

img = fundo()
# logo completo (com slogan e PODCAST) no alto
meta = json.load(open('assets/logo/pecas.json'))['pieces']
logo = Image.new('RGBA', (1254, 1254), (0, 0, 0, 0))
for k in meta:
    pc = Image.open(f'assets/logo/{k}.png').convert('RGBA'); logo.alpha_composite(pc, (meta[k]['x'], meta[k]['y']))
logo = logo.crop((195, 295, 1125, 1047)); lw = 880
logo = logo.resize((lw, int(lw * logo.height / logo.width)), Image.LANCZOS)
brilho = Image.new('RGBA', (W, H), (0, 0, 0, 0))                        # leve halo atrás do logo
ImageDraw.Draw(brilho).ellipse((CX - 560, 330, CX + 560, 330 + logo.height + 140), fill=(44, 196, 173, 55))
img.alpha_composite(brilho.filter(ImageFilter.GaussianBlur(90)))
img.alpha_composite(logo, (int(CX - lw / 2) + 14, 400))
# os três embaixo
colar(img, 'assets/pessoas/lisa-a.png', 320, H + 120, 1180, 6)          # piscadinha
colar(img, 'assets/pessoas/cacheada-a.png', 975, H + 110, 1210, -6)     # surpresa
colar(img, 'assets/pessoas/menino-a.png', 645, H + 230, 1260, 0)        # desconfiado
dr = ImageDraw.Draw(img)
rng = np.random.default_rng(3)
for x, y, r, c in [(150, 1350, 44, (255, 255, 255)), (1130, 1300, 36, (243, 220, 174)), (1180, 300, 26, (255, 255, 255)),
                   (120, 330, 22, (158, 240, 210)), (1170, 1700, 24, (158, 240, 210)), (110, 1780, 28, (255, 255, 255)), (645, 1290, 20, (243, 220, 174))]:
    estrela(dr, x, y, r, c)
img.convert('RGB').save('foto-perfil/papel-de-parede-pod-crer.png')
img.convert('RGB').resize((W // 2, H // 2), Image.LANCZOS).save('/tmp/claude-0/s/178672348915/scratchpad/wall.jpg', quality=88)
print('ok')
