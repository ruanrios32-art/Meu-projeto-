import sys, os, glob, numpy as np
from PIL import Image, ImageFilter
from rembg import new_session, remove
src, dst = sys.argv[1], sys.argv[2]
ses = new_session("u2net_human_seg")
prev = None
for p in sorted(glob.glob(os.path.join(src, "*.jpg"))):
    im = Image.open(p).convert("RGB")
    small = im.resize((540, 960))
    m = np.asarray(remove(small, session=ses, only_mask=True), dtype=np.float32) / 255
    if prev is not None: m = .65 * m + .35 * prev   # tira o tremido
    prev = m
    al = Image.fromarray((np.clip(m, 0, 1) * 255).astype(np.uint8), "L").resize(im.size, Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5))
    al.save(os.path.join(dst, os.path.basename(p)[:-4] + ".png"))
print("ok")
