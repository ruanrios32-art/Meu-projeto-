"""Separa o logo (PNG com fundo verde-petróleo) em peças com transparência
para animar cada uma: símbolo do "O", P, D, CRER, balão, slogan, linhas, PODCAST.
Uso: python3 tools/separar_logo.py   (rodar dentro de videos/vinheta-podcrer)"""
from PIL import Image
import numpy as np, json, os

SRC = 'assets/logo-original.png'
OUT = 'assets/logo'
os.makedirs(OUT, exist_ok=True)
im = np.array(Image.open(SRC).convert('RGB')).astype(np.float32)
H, W, _ = im.shape
bg = np.array([1, 47, 54], np.float32)

# alfa = quanto o pixel se afasta do fundo; cor "desmisturada" do fundo
diff = im - bg
dist = np.sqrt((diff ** 2).sum(2))
REF = 150.0
a = np.clip((dist - 6) / (REF - 6), 0, 1)
safe = np.maximum(a, 1e-3)[..., None]
col = np.clip(bg + diff / safe, 0, 255)

# símbolo = pixels "turquesa" (vermelho baixo em relação ao verde), letras = menta clara
turq = (col[..., 0] < 150) & (col[..., 1] - col[..., 0] > 60)
yy, xx = np.mgrid[0:H, 0:W]

def piece(name, mask, box):
    x0, y0, x1, y1 = box
    m = mask[y0:y1, x0:x1]
    rgba = np.zeros((y1 - y0, x1 - x0, 4), np.uint8)
    rgba[..., :3] = col[y0:y1, x0:x1].astype(np.uint8)
    rgba[..., 3] = (a[y0:y1, x0:x1] * m * 255).astype(np.uint8)
    Image.fromarray(rgba, 'RGBA').save(f'{OUT}/{name}.png')
    return {'x': x0, 'y': y0, 'w': x1 - x0, 'h': y1 - y0}

row1 = (yy >= 295) & (yy < 625)
sym_box = (470, 295, 780, 625)
inbox = (xx >= sym_box[0]) & (xx < sym_box[2]) & row1
# o símbolo: turquesa dentro da caixa (com uma pequena dilatação para pegar a borda)
from PIL import ImageFilter
tm = Image.fromarray((turq & inbox).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(5))
sym = (np.array(tm) > 0) & inbox & (((xx - 624) ** 2 + (yy - 459) ** 2) < 160 ** 2)
# tira ciscos: fica só com as partes grandes do símbolo
from scipy import ndimage
lab, n = ndimage.label(sym)
sizes = ndimage.sum(sym, lab, range(1, n + 1))
sym = np.isin(lab, [i + 1 for i, sz in enumerate(sizes) if sz > 400])
sym = ndimage.binary_closing(sym, iterations=3)
# tudo que está dentro do círculo do "O" pertence ao símbolo (as partes claras dele também)
sym = sym | ((((xx - 624) ** 2 + (yy - 459) ** 2) < 152 ** 2) & row1)
letters1 = row1 & ~sym
meta = {'size': [W, H], 'bg': '#012f36', 'pieces': {}}
P = meta['pieces']
P['simbolo'] = piece('simbolo', sym, sym_box)
P['P'] = piece('P', letters1 & (xx < 625), (235, 295, 625, 625))
P['D'] = piece('D', letters1 & (xx >= 625), (625, 295, 1025, 625))
row2 = (yy >= 625) & (yy < 910)
bubble = row2 & (xx >= 985) & (yy < 728)
P['CRER'] = piece('CRER', row2 & ~bubble, (195, 625, 1030, 910))
P['balao'] = piece('balao', bubble, (985, 625, 1125, 728))
P['slogan'] = piece('slogan', (yy >= 935) & (yy < 982), (345, 935, 910, 982))
r4 = (yy >= 1015) & (yy < 1047)
P['linha_esq'] = piece('linha_esq', r4 & (xx < 510), (345, 1015, 510, 1047))
P['podcast'] = piece('podcast', r4 & (xx >= 510) & (xx < 745), (510, 1015, 745, 1047))
P['linha_dir'] = piece('linha_dir', r4 & (xx >= 745), (745, 1015, 910, 1047))
json.dump(meta, open(f'{OUT}/pecas.json', 'w'), indent=1)
print(json.dumps(meta['pieces']))
