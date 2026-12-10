"""Tira o fundo branco das caricaturas e transforma cada uma em "adesivo"
(contorno branco + sombra suave), pronto para animar.
Entrada: assets/pessoas/originais/*.jpg   Saída: assets/pessoas/*.png
Uso: python3 tools/recortar_caricaturas.py   (dentro de videos/vinheta-podcrer)"""
from PIL import Image
import numpy as np, glob, os
from scipy import ndimage

PAD = 50          # margem para o contorno e a sombra
BORDA = 13        # espessura do contorno branco (px)

for f in sorted(glob.glob('assets/pessoas/originais/*.jpg')):
    im = np.array(Image.open(f).convert('RGB')).astype(np.float32)
    h, w, _ = im.shape
    mn = im.min(2)
    cand = mn > 236                                          # pixels "brancos de papel"
    lab, n = ndimage.label(cand)
    borda = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])))
    tam = ndimage.sum(cand, lab, range(1, n + 1))
    fundo_ids = [i for i in range(1, n + 1) if i in borda or tam[i - 1] > 5000]   # fundo + buracos grandes (entre braço e corpo)
    fundo = np.isin(lab, fundo_ids)
    # alfa macio só na faixa de borda
    faixa = ndimage.binary_dilation(fundo, iterations=3) & ~fundo
    a = np.where(fundo, 0.0, 1.0)
    a[faixa] = np.clip((255 - mn[faixa]) / 45, 0, 1)
    sa = np.maximum(a, 1e-3)[..., None]
    cor = np.clip((im - 255 * (1 - sa)) / sa, 0, 255)
    # tira ciscos soltos (pontinhos fora da figura)
    lab2, n2 = ndimage.label(a > .5)
    if n2 > 1:
        t2 = ndimage.sum(a > .5, lab2, range(1, n2 + 1)); principal = np.argmax(t2) + 1
        a[(lab2 != principal) & (lab2 > 0) & np.isin(lab2, [i + 1 for i, s in enumerate(t2) if s < 800])] = 0
    H2, W2 = h + 2 * PAD, w + 2 * PAD
    A = np.zeros((H2, W2)); A[PAD:PAD + h, PAD:PAD + w] = a
    C = np.zeros((H2, W2, 3)); C[PAD:PAD + h, PAD:PAD + w] = cor
    # contorno branco: dilata a silhueta e suaviza
    sil = ndimage.binary_fill_holes(A > .4)
    dist = ndimage.distance_transform_edt(~sil)
    contorno = np.clip(BORDA + 1 - dist, 0, 1)
    contorno = ndimage.gaussian_filter(contorno, .8)
    # sombra
    sombra = ndimage.gaussian_filter(contorno, 9)
    sombra = np.roll(sombra, (12, 6), (0, 1)) * .30
    # composição: sombra -> contorno branco -> arte
    out_a = sombra + contorno * (1 - sombra)
    out_c = np.zeros((H2, W2, 3))
    out_c[:] = (contorno[..., None] * 255) / np.maximum(out_a, 1e-3)[..., None] * 1.0
    out_c = np.where(out_a[..., None] > 0, out_c, 0)
    out_c = np.clip(out_c, 0, 255)
    fa = A[..., None]
    out_c = C * fa + out_c * (1 - fa)
    out_a = A + out_a * (1 - A)
    rgba = np.dstack([out_c, out_a * 255]).astype(np.uint8)
    nome = os.path.splitext(os.path.basename(f))[0]
    Image.fromarray(rgba, 'RGBA').save(f'assets/pessoas/{nome}.png', optimize=True)
    print(nome, 'buracos removidos:', len(fundo_ids) - len(borda & set(fundo_ids)))
