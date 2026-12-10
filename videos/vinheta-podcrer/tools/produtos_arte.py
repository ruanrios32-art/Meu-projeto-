"""Arquivos de IMPRESSÃO dos produtos (300 dpi):
- produtos/caneca-arte-impressao.png   2362x1122 px = 20 x 9,5 cm (caneca de sublimação 325 ml)
    metade esquerda = os três; metade direita = logo
- produtos/caderno-capa-impressao.png  1819x2551 px = A5 (14,8 x 21 cm) + 3 mm de sangria
Uso: python3 tools/produtos_arte.py  (dentro de videos/vinheta-podcrer)"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, json

def fundo(W, H, centros, simbolos=()):
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    k = np.ones((H, W), np.float32)
    for cx, cy, r in centros:
        k = np.minimum(k, np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2) / r)
    k = np.clip(k, 0, 1)[..., None] ** 1.1
    c0, c1 = np.array([28, 140, 136]), np.array([1, 36, 43])
    img = Image.fromarray((c0 * (1 - k) + c1 * k).astype(np.uint8))
    raios = Image.new('L', (W, H), 0); dr = ImageDraw.Draw(raios)
    for cx, cy, r in centros:
        for i in range(20):
            a = i / 20 * 2 * np.pi
            dr.polygon([(cx, cy)] + [(cx + np.cos(a + s) * 4000, cy + np.sin(a + s) * 4000) for s in (-.05, .05)], fill=18)
    img.paste(Image.new('RGB', (W, H), (158, 240, 210)), (0, 0), raios.filter(ImageFilter.GaussianBlur(8)))
    img = img.convert('RGBA')
    for cx, cy, sw in simbolos:
        sym = Image.open('assets/logo/simbolo.png').convert('RGBA')
        sym = sym.resize((sw, int(sw * sym.height / sym.width)), Image.LANCZOS)
        a = np.array(sym); a[..., 3] = (a[..., 3] * .10).astype(np.uint8); s2 = Image.fromarray(a)
        img.alpha_composite(s2, (int(cx - sw / 2), int(cy - s2.height / 2)))
    return img

def colar(base, arq, cx, base_y, h, rot):
    im = Image.open(arq).convert('RGBA')
    w = int(h * im.width / im.height); im = im.resize((w, h), Image.LANCZOS)
    im = im.rotate(rot, resample=Image.BICUBIC, expand=True)
    base.alpha_composite(im, (int(cx - im.width / 2), int(base_y - im.height)))

def estrela(dr, x, y, r, cor):
    dr.polygon([(x + np.cos(i * np.pi / 4 - np.pi / 2) * (r if i % 2 == 0 else r * .18),
                 y + np.sin(i * np.pi / 4 - np.pi / 2) * (r if i % 2 == 0 else r * .18)) for i in range(8)], fill=cor)

def logo_completo(largura, com_slogan=True):
    meta = json.load(open('assets/logo/pecas.json'))['pieces']
    lg = Image.new('RGBA', (1254, 1254), (0, 0, 0, 0))
    for k in meta:
        if not com_slogan and k in ('slogan', 'linha_esq', 'linha_dir', 'podcast'): continue
        lg.alpha_composite(Image.open(f'assets/logo/{k}.png').convert('RGBA'), (meta[k]['x'], meta[k]['y']))
    lg = lg.crop((195, 295, 1125, 1047 if com_slogan else 910))
    return lg.resize((largura, int(largura * lg.height / lg.width)), Image.LANCZOS)

def trio(img, cx, base_y, h, abre=1.0):
    colar(img, 'assets/pessoas/lisa-a.png', cx - 300 * abre * h / 1000, base_y - .02 * h, int(h * .93), 6)
    colar(img, 'assets/pessoas/cacheada-a.png', cx + 300 * abre * h / 1000, base_y - .03 * h, int(h * .95), -6)
    colar(img, 'assets/pessoas/menino-a.png', cx, base_y + .06 * h, h, 0)

if __name__ == '__main__':
    # ---------------- caneca ----------------
    W, H = 2362, 1122
    img = fundo(W, H, [(590, 560, 1000), (1771, 560, 1000)], [(1771, 560, 1000)])
    trio(img, 590, H + 170, 1040, abre=.95)
    lg = logo_completo(860); img.alpha_composite(lg, (1771 - lg.width // 2 + 10, 560 - lg.height // 2))
    dr = ImageDraw.Draw(img)
    for x, y, r, c in [(110, 140, 30, (255, 255, 255)), (1080, 120, 24, (243, 220, 174)), (1290, 950, 26, (255, 255, 255)), (2250, 170, 30, (158, 240, 210)), (2230, 960, 22, (243, 220, 174))]:
        estrela(dr, x, y, r, c)
    img.convert('RGB').save('produtos/caneca-arte-impressao.png', dpi=(300, 300))
    # ---------------- caderno ----------------
    W, H = 1819, 2551
    img = fundo(W, H, [(W / 2, H * .55, 1500)], [(W / 2, H * .47, 1600)])
    lg = logo_completo(1180)
    halo = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(halo).ellipse((W / 2 - 700, 260, W / 2 + 700, 300 + lg.height + 160), fill=(44, 196, 173, 55))
    img.alpha_composite(halo.filter(ImageFilter.GaussianBlur(110)))
    img.alpha_composite(lg, (W // 2 - lg.width // 2 + 18, 330))
    trio(img, W / 2, H + 300, 1520, abre=.98)
    dr = ImageDraw.Draw(img)
    for x, y, r, c in [(170, 1360, 44, (255, 255, 255)), (1650, 1300, 36, (243, 220, 174)), (1640, 230, 28, (255, 255, 255)), (180, 240, 24, (158, 240, 210)), (900, 1300, 22, (243, 220, 174))]:
        estrela(dr, x, y, r, c)
    img.convert('RGB').save('produtos/caderno-capa-impressao.png', dpi=(300, 300))
    print('ok')
