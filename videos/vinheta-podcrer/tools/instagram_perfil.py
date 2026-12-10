"""Foto de perfil do Instagram (1080x1080) só com o logo, no fundo do POD CRER.
Letras com sombra + brilho suave; o símbolo do "O" com halo turquesa, anel fino e cor mais viva.
Gera duas versões: completa (com "Ouvir para crer · Podcast") e só "POD CRER" (lê melhor em tamanho pequeno).
Uso: python3 tools/instagram_perfil.py  (dentro de videos/vinheta-podcrer)"""
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
import numpy as np, json

S = 1080
meta = json.load(open('assets/logo/pecas.json'))['pieces']

def fundo():
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    d = np.sqrt((xx - S / 2) ** 2 + (yy - S / 2) ** 2) / (S * .72)
    k = np.clip(d, 0, 1)[..., None] ** 1.15
    c0, c1 = np.array([30, 146, 141]), np.array([1, 36, 43])
    img = Image.fromarray((c0 * (1 - k) + c1 * k).astype(np.uint8))
    raios = Image.new('L', (S, S), 0); dr = ImageDraw.Draw(raios)
    for i in range(18):
        a = i / 18 * 2 * np.pi + .09
        dr.polygon([(S / 2, S / 2)] + [(S / 2 + np.cos(a + s) * 1500, S / 2 + np.sin(a + s) * 1500) for s in (-.05, .05)], fill=20)
    img.paste(Image.new('RGB', (S, S), (158, 240, 210)), (0, 0), raios.filter(ImageFilter.GaussianBlur(7)))
    img = img.convert('RGBA')
    sym = Image.open('assets/logo/simbolo.png').convert('RGBA'); sw = 1000
    sym = sym.resize((sw, int(sw * sym.height / sym.width)), Image.LANCZOS)
    rgb = Image.new('RGB', sym.size, (175, 245, 222))                 # tom menta claro, bem transparente
    marca = Image.merge('RGBA', (*rgb.split(), sym.split()[3].point(lambda v: v * .10)))
    marca = marca.filter(ImageFilter.GaussianBlur(1.5))
    img.alpha_composite(marca, ((S - sw) // 2, (S - marca.height) // 2))
    return img

def estrela(dr, x, y, r, cor):
    dr.polygon([(x + np.cos(i * np.pi / 4 - np.pi / 2) * (r if i % 2 == 0 else r * .18),
                 y + np.sin(i * np.pi / 4 - np.pi / 2) * (r if i % 2 == 0 else r * .18)) for i in range(8)], fill=cor)

def montar(com_slogan, largura):
    img = fundo()
    caixa = (195, 295, 1125, 1047 if com_slogan else 910)
    esc = largura / (caixa[2] - caixa[0])
    alt = (caixa[3] - caixa[1]) * esc
    ox, oy = (S - largura) / 2 + 10, (S - alt) / 2 + (0 if com_slogan else 10)
    P = lambda lx, ly: (ox + (lx - caixa[0]) * esc, oy + (ly - caixa[1]) * esc)
    def camada(nomes, realce_simbolo=False):
        c = Image.new('RGBA', (S, S), (0, 0, 0, 0))
        for k in nomes:
            pc = Image.open(f'assets/logo/{k}.png').convert('RGBA')
            if realce_simbolo and k == 'simbolo':
                rgb = ImageEnhance.Color(pc.convert('RGB')).enhance(1.25)
                rgb = ImageEnhance.Brightness(rgb).enhance(1.08)
                pc = Image.merge('RGBA', (*rgb.split(), pc.split()[3]))
            w, h = round(pc.width * esc), round(pc.height * esc)
            x, y = P(meta[k]['x'], meta[k]['y'])
            c.alpha_composite(pc.resize((w, h), Image.LANCZOS), (round(x), round(y)))
        return c
    letras = ['P', 'D', 'CRER', 'balao'] + (['slogan', 'linha_esq', 'linha_dir', 'podcast'] if com_slogan else [])
    L = camada(letras); SY = camada(['simbolo'], True)
    tudo = Image.alpha_composite(L, SY)
    a = tudo.split()[3]
    # halo turquesa atrás do símbolo + anel fino
    sx, sy = P(624, 459); r = 152 * esc
    halo = Image.new('RGBA', (S, S), (0, 0, 0, 0)); dh = ImageDraw.Draw(halo)
    dh.ellipse((sx - r * 1.55, sy - r * 1.55, sx + r * 1.55, sy + r * 1.55), fill=(60, 220, 190, 80))
    img.alpha_composite(halo.filter(ImageFilter.GaussianBlur(r * .45)))
    # sombra e brilho das letras
    sombra = Image.new('RGBA', (S, S), (0, 18, 22, 0)); sombra.putalpha(a.point(lambda v: v * .55))
    img.alpha_composite(Image.new('RGBA', (S, S), (0, 0, 0, 0)), (0, 0))
    sh = Image.new('RGBA', (S, S), (0, 0, 0, 0)); sh.alpha_composite(sombra, (0, 0))
    sh = sh.filter(ImageFilter.GaussianBlur(14)); img.alpha_composite(sh.transform(sh.size, Image.AFFINE, (1, 0, -4, 0, 1, -10)))
    glow = Image.new('RGBA', (S, S), (190, 255, 230, 0)); glow.putalpha(a.point(lambda v: v * .35))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(22)))
    anel = Image.new('RGBA', (S, S), (0, 0, 0, 0)); da = ImageDraw.Draw(anel)
    da.ellipse((sx - r * 1.13, sy - r * 1.13, sx + r * 1.13, sy + r * 1.13), outline=(190, 255, 232, 95), width=max(3, round(4 * esc)))
    img.alpha_composite(anel.filter(ImageFilter.GaussianBlur(.6)))
    img.alpha_composite(tudo)
    dr = ImageDraw.Draw(img)
    # brilho na estrela do símbolo + estrelinhas no fundo
    estrela(dr, *P(632, 455), 15 * esc / .8, (255, 255, 255))
    for x, y, rr, c in [(250, 230, 20, (255, 255, 255)), (835, 200, 16, (243, 220, 174)), (870, 860, 18, (255, 255, 255)), (205, 840, 14, (158, 240, 210)), (540, 120, 12, (255, 255, 255))]:
        estrela(dr, x, y, rr, c)
    return img.convert('RGB')

for nome, com, larg in [('instagram-perfil', True, 760), ('instagram-perfil-sem-slogan', False, 800)]:
    im = montar(com, larg); im.save(f'produtos/{nome}.png')
    m = Image.new('L', (S, S), 0); ImageDraw.Draw(m).ellipse((0, 0, S, S), fill=255)
    pv = Image.new('RGB', (S, S), (255, 255, 255)); pv.paste(im, (0, 0), m); pv.save(f'produtos/{nome}-previa-redonda.png')
print('ok')
