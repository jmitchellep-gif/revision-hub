"""Cut ChatGPT's whole-rocket picture (30 Dec, approved by John) into the rocket's 15 parts, for the try-out page rocket-v4.html.
Where each part is: tools/rocket/v4-cut.json. Rerun on a corrected picture (same layout):
    python3 tools/rocket/cut-v4.py [picture.png]        (from the repo root; default = 'source' in the json)
Writes mockups/lightkeeper/img/rocket/v4/:
  {stage}-base.webp     the structure that is always there (bay floors, frames), with each part's place filled as if empty
  {stage}-{id}.webp     each finished part, cut to its own box; hull = the outer steel (goes on last)
  {stage}-{id}-bp.webp  each part's blueprint: its outlines only, as a white mask (the page colours it from tokens.css)
  {stage}-fuel-{tank}.webp  where fuel shows inside each tank (methane, oxygen, landing) (white mask); pipes and the column in front stay in front
  v4.json, v4.js        the size of each stage and where every layer goes, in the output's pixels"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

CFG = json.load(open('tools/rocket/v4-cut.json'))
SRC = sys.argv[1] if len(sys.argv) > 1 else CFG['source']
OUT = 'mockups/lightkeeper/img/rocket/v4/'
os.makedirs(OUT, exist_ok=True)
K = CFG['scale']
im = Image.open(SRC).convert('RGBA')
A = np.asarray(im).astype(float)
H, W = A.shape[:2]
lum = A[..., :3] @ [0.299, 0.587, 0.114]
alpha = A[..., 3] > 8
def col(pt):
    x, y = pt; return np.median(A[y - 6:y + 6, x - 6:x + 6, :3].reshape(-1, 3), 0)
FILL = {k: col(v) for k, v in CFG['colours'].items()}

def boxmask(boxes):
    m = np.zeros((H, W), bool)
    for x0, y0, x1, y1 in boxes: m[y0:y1, x0:x1] = True
    return m

def objects(boxes):
    """things set into the hull: the shapes closed by a dark outline, filled in, inside the boxes"""
    m = np.zeros((H, W), bool)
    for x0, y0, x1, y1 in boxes:
        dark = lum[y0:y1, x0:x1] < 70
        dark = ndimage.binary_closing(dark, iterations=2)
        f = ndimage.binary_fill_holes(dark)
        lab, n = ndimage.label(f)
        if n:
            sizes = ndimage.sum(f, lab, range(1, n + 1))
            keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 400])
            m[y0:y1, x0:x1] |= ndimage.binary_dilation(keep, iterations=2)
    return m

def placed(spec, rgba=False):
    """a picture cut to one part's area, placed at spec['at'] in the source's pixels (the drive, 31 Dec: ChatGPT's SVG gives its exact outline and the empty bay behind it)"""
    im = Image.open(spec['file']).convert('RGBA' if rgba else 'L'); a = np.asarray(im).astype(float)
    out = np.zeros((H, W, 4) if rgba else (H, W)); x, y = spec['at']; out[y:y + a.shape[0], x:x + a.shape[1]] = a
    return out if rgba else out > 127

def small(arr, w, h, mode):
    return Image.fromarray(arr).resize((w, h), mode)

def edges(rgba, mask):
    """a part's outlines: where brightness or the edge of the picture changes sharply, about 2 px wide at the output size"""
    L = ndimage.gaussian_filter(rgba[..., :3] @ [0.299, 0.587, 0.114], 1.6)
    g = np.hypot(ndimage.sobel(L, 0), ndimage.sobel(L, 1))
    a = ndimage.gaussian_filter(rgba[..., 3], 1.2)
    ga = np.hypot(ndimage.sobel(a, 0), ndimage.sobel(a, 1))
    e = (g > 150) | (ga > 300)
    e = ndimage.binary_dilation(e, iterations=1) & ndimage.binary_dilation(mask, iterations=2)
    return e

def save_mask(m, path, w, h):
    a = Image.fromarray((m * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)
    a = np.asarray(a)
    rgba = np.dstack([np.full_like(a, 255)] * 3 + [a])
    Image.fromarray(rgba).save(path, 'WEBP', lossless=True)

meta = {'scale': K, 'source': os.path.basename(SRC), 'stages': {}}
for sname, S in CFG['stages'].items():
    bx0, by0, bx1, by1 = S['box']
    taken = np.zeros((H, W), bool)
    masks = {}
    for pid in S['order']:
        P = S['parts'][pid]
        m = (placed(P['mask']) if P.get('mask') else objects(P['boxes']) if P.get('objects') else boxmask(P['boxes'])) & alpha & ~taken
        m &= boxmask([S['box']])
        masks[pid] = m; taken |= m
    # a part with 'under': what is behind it (pipes, the empty bay) belongs to another part's layer, drawn under it
    SRCOF = {}
    for pid in S['order']:
        P = S['parts'][pid]
        if P.get('under'):
            U = placed(P['under'], True); to = P['under']['to']; m = masks[pid]
            src = SRCOF.get(to, A).copy(); src[m] = U[m]; SRCOF[to] = src; masks[to] = masks[to] | m
    base = A.copy()
    for pid in S['order']:
        P = S['parts'][pid]; m = masks[pid]
        if P['fill'] == 'none': base[m, 3] = 0
        else: base[m, :3] = FILL[P['fill']]
    base[~boxmask([S['box']]), 3] = 0
    sw, sh = round((bx1 - bx0) * K), round((by1 - by0) * K)
    st = {'w': sw, 'h': sh, 'layers': {}}
    crop = lambda arr: arr[by0:by1, bx0:bx1]
    Image.fromarray(crop(base).astype(np.uint8)).resize((sw, sh), Image.LANCZOS).save(OUT + sname + '-base.webp', 'WEBP', quality=90, alpha_quality=100)
    for pid in S['order']:
        m = masks[pid]
        ys, xs = np.where(m)
        if not len(ys): print('EMPTY', sname, pid); continue
        pad = 6
        x0, y0 = max(bx0, xs.min() - pad), max(by0, ys.min() - pad)
        x1, y1 = min(bx1, xs.max() + pad + 1), min(by1, ys.max() + pad + 1)
        # keep the size a whole number of output pixels from a whole-pixel origin, so layers line up exactly
        ox, oy = int((x0 - bx0) * K), int((y0 - by0) * K)
        ow, oh = int(np.ceil((x1 - bx0) * K)) - ox, int(np.ceil((y1 - by0) * K)) - oy
        sx0, sy0 = bx0 + ox / K, by0 + oy / K
        sx1, sy1 = sx0 + ow / K, sy0 + oh / K
        sl = (slice(int(sy0), int(sy1)), slice(int(sx0), int(sx1)))
        SA = SRCOF.get(pid, A)
        part = SA[sl].copy(); part[..., 3] = np.where(m[sl], part[..., 3], 0)
        Image.fromarray(part.astype(np.uint8)).resize((ow, oh), Image.LANCZOS).save(OUT + '%s-%s.webp' % (sname, pid), 'WEBP', quality=90, alpha_quality=100)
        save_mask(edges(SA[sl], m[sl]), OUT + '%s-%s-bp.webp' % (sname, pid), ow, oh)
        st['layers'][pid] = [ox, oy, ow, oh]
        fz = S['parts'][pid].get('fuel')
        if fz:
            st['fuel'] = []
            walls = ndimage.binary_dilation(lum > 95, iterations=4)  # the tanks' light outlines, thickened so small gaps close
            for tank, seeds in fz.items():
                f = np.zeros((H, W), bool)
                for x, y in seeds:
                    near = (lum < 95) & m & (A[..., 3] > 200) & ~walls  # dark inside, bounded by the light outlines
                    lab, _ = ndimage.label(near)
                    if lab[y, x]: f |= lab == lab[y, x]
                    else: print('SEED OFF', sname, tank, x, y)
                f = ndimage.binary_closing(f, iterations=3) & m
                f = ndimage.binary_dilation(f, iterations=4) & m & ~ndimage.binary_dilation(lum > 95, iterations=1)  # back out to the outline
                fy, fx = np.where(f)
                tx0, ty0 = int((fx.min() - bx0) * K), int((fy.min() - by0) * K)
                tw, th = int(np.ceil((fx.max() + 1 - bx0) * K)) - tx0, int(np.ceil((fy.max() + 1 - by0) * K)) - ty0
                q = (slice(int(by0 + ty0 / K), int(by0 + (ty0 + th) / K)), slice(int(bx0 + tx0 / K), int(bx0 + (tx0 + tw) / K)))
                save_mask(f[q], OUT + '%s-fuel-%s.webp' % (sname, tank), tw, th)
                st['fuel'].append({'tank': tank, 'box': [tx0, ty0, tw, th]})  # filled from the bottom of its box
    # where each part can be pointed at or clicked on the rocket page: its boxes, in the output's pixels
    st['hit'] = {pid: [[round((max(x0, bx0) - bx0) * K), round((max(y0, by0) - by0) * K), round((min(x1, bx1) - bx0) * K), round((min(y1, by1) - by0) * K)] for x0, y0, x1, y1 in S['parts'][pid]['boxes']] for pid in S['order'] if pid != 'hull'}
    meta['stages'][sname] = st
json.dump(meta, open(OUT + 'v4.json', 'w'), indent=1)
open(OUT + 'v4.js', 'w').write('/* made by tools/rocket/cut-v4.py: do not edit */\nwindow.RB_V4_META = ' + json.dumps(meta) + ';\n')
print(json.dumps(meta))
