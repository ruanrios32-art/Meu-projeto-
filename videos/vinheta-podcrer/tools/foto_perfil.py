"""Foto de perfil do grupo (1080x1080): os três adesivos com as reações engraçadas,
fundo nas cores do POD CRER. Tudo que importa fica dentro do círculo (grupos cortam redondo).
Gera: foto-perfil/perfil-pod-crer.png (com logo) e perfil-trio.png (só os três).
Uso: python3 tools/foto_perfil.py  (dentro de videos/vinheta-podcrer)"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, json

S = 1080
def fundo():
    yy, xx = np.mgrid[0:S, 0:S]
    d = np.sqrt((xx - S / 2) ** 2 + (yy - S * .42) ** 2) / (S * .75)
    c0, c1 = np.array([28, 140, 136]), np.array([1, 40, 47])
    k = np.clip(d, 0, 1)[..., None] ** 1.2
    img = Image.fromarray((c0 * (1 - k) + c1 * k).astype(np.uint8))
    # raios suaves saindo do centro
    raios = Image.new('L', (S, S), 0); dr = ImageDraw.Draw(raios)
    for i in range(16):
        a = i / 16 * 2 * np.pi
        p = [(S / 2, S * .42)] + [(S / 2 + np.cos(a + s) * 1200, S * .42 + np.sin(a + s) * 1200) for s in (-.06, .06)]
        dr.polygon(p, fill=22)
    img.paste(Image.new('RGB', (S, S), (158, 240, 210)), (0, 0), raios.filter(ImageFilter.GaussianBlur(6)))
    # símbolo do logo bem grande e apagadinho atrás
    sym = Image.open('assets/logo/simbolo.png').convert('RGBA')
    sym = sym.resize((760, int(760 * sym.height / sym.width)))
    a = np.array(sym); a[..., 3] = (a[..., 3] * .13).astype(np.uint8)
    img.paste(Image.fromarray(a), ((S - 760) // 2, 40), Image.fromarray(a))
    return img.convert('RGBA')

def colar(base, arq, cx, base_y, h, rot):
    im = Image.open(arq).convert('RGBA')
    w = int(h * im.width / im.height); im = im.resize((w, h), Image.LANCZOS)
    im = im.rotate(rot, resample=Image.BICUBIC, expand=True)
    base.alpha_composite(im, (int(cx - im.width / 2), int(base_y - im.height)))

def estrela(dr, x, y, r, cor):
    pts = []
    for i in range(8):
        a = i * np.pi / 4 - np.pi / 2; rr = r if i % 2 == 0 else r * .18
        pts.append((x + np.cos(a) * rr, y + np.sin(a) * rr))
    dr.polygon(pts, fill=cor)

def montar(com_logo):
    img = fundo()
    # laterais atrás, meio na frente (embaixo passam da borda: o corte fica escondido)
    dy, k = (-175, .86) if com_logo else (0, 1)                          # com logo: sobem pra caber o nome embaixo
    colar(img, 'assets/pessoas/lisa-a.png', 255 + (1 - k) * 200, 1175 + dy, int(860 * k), 7)      # piscadinha
    colar(img, 'assets/pessoas/cacheada-a.png', 830 - (1 - k) * 200, 1170 + dy, int(880 * k), -7)  # surpresa
    colar(img, 'assets/pessoas/menino-a.png', 540, 1250 + dy, int(900 * k), 0)                     # desconfiado
    dr = ImageDraw.Draw(img)
    for x, y, r, c in [(150, 250, 34, (255, 255, 255)), (930, 215, 28, (243, 220, 174)), (540, 95, 22, (255, 255, 255)), (985, 520, 18, (158, 240, 210))]:
        estrela(dr, x, y, r, c)
    if com_logo:
        # faixa escura embaixo + "POD CRER" montado das peças do logo
        g = np.zeros((S, S), np.uint8); yy = np.arange(S)[:, None]
        g[:] = np.clip((yy - 760) / 170, 0, 1) * 250
        img.alpha_composite(Image.fromarray(np.dstack([np.full((S, S, 3), (1, 40, 47), np.uint8), g])))
        meta = json.load(open('assets/logo/pecas.json'))['pieces']
        logo = Image.new('RGBA', (1254, 1254), (0, 0, 0, 0))
        for k in ('P', 'simbolo', 'D', 'CRER', 'balao'):
            pc = Image.open(f'assets/logo/{k}.png').convert('RGBA'); logo.alpha_composite(pc, (meta[k]['x'], meta[k]['y']))
        logo = logo.crop((195, 295, 1125, 910))
        lw = 330; logo = logo.resize((lw, int(lw * logo.height / logo.width)), Image.LANCZOS)
        img.alpha_composite(logo, ((S - lw) // 2 + 8, 1045 - logo.height))
    return img.convert('RGB')

for nome, com in [('perfil-pod-crer', True), ('perfil-trio', False)]:
    im = montar(com); im.save(f'foto-perfil/{nome}.png')
    # prévia de como fica cortado redondo
    m = Image.new('L', (S, S), 0); ImageDraw.Draw(m).ellipse((0, 0, S, S), fill=255)
    pv = Image.new('RGB', (S, S), (240, 240, 240)); pv.paste(im, (0, 0), m); pv.save(f'foto-perfil/{nome}-previa-redonda.png')
print('ok')
