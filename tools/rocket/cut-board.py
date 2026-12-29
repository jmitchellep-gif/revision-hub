"""Cut the rocket's large view out of ChatGPT's review board (29 Dec), as STAND-INS for the preview only (rocket.html?big=1).
John has not approved the board (engines don't attach): replace these files with the corrected layers when they come.
Board: design-collaboration/briefs/2026-12-24-demo-ship-pictures-chatgpt/starship-v4-cutaway-full-built-review-chatgpt.png
Left half = every part as blueprint, right half = every part built, 1330 px to the right, same places.
Writes mockups/lightkeeper/img/rocket/big/: ship-frame, booster-frame (blueprint, the steel skin only an outline) and ship-parts, booster-parts (finished parts),
booster-fuel.webp (white where the tanks' empty space is, for the fuel), ship-out, booster-out (the approved outside pictures).
Run: python3 tools/rocket/cut-board.py  (from the repo root)"""
import numpy as np
from PIL import Image
from scipy import ndimage
R = 'design-collaboration/briefs/'
B = np.asarray(Image.open(R + '2026-12-24-demo-ship-pictures-chatgpt/starship-v4-cutaway-full-built-review-chatgpt.png').convert('RGB')).astype(float)
OUT = 'mockups/lightkeeper/img/rocket/big/'
TMP = '/tmp/rocket-cut/'  # the plain cut-outs, only used to make the files below
DX = 1330
BGS = [np.array(c, float) for c in [(55, 63, 72), (57, 66, 76)]]
SHIP = (128, 325, 556, 2040)
BOOST = (655, 200, 1142, 2168)
def clear(a, blank=()):
    d = np.min([np.abs(a - c).sum(2) for c in BGS], 0)
    al = np.clip((d - 5) / 12, 0, 1)
    for x0, y0, x1, y1 in blank: al[y0:y1, x0:x1] = 0
    return np.dstack([a, al * 255]).astype(np.uint8)
def cut(box, dx, blank=()):
    x0, y0, x1, y1 = box
    a = B[y0:y1, x0 + dx:x1 + dx]
    return clear(a, [(bx0 - x0, by0 - y0, bx1 - x0, by1 - y0) for bx0, by0, bx1, by1 in blank])
# the "30 px hull test" thumbnails and their words sit beside each stage: keep them out
SHIP_BLANK = [(541, 1520, 556, 2040)]
BOOST_BLANK = [(655, 1500, 760, 2168)]
import os; os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
for name, box, bl in [('ship', SHIP, SHIP_BLANK), ('booster', BOOST, BOOST_BLANK)]:
    for k, dx in [('plan', 0), ('built', DX)]:
        Image.fromarray(cut(box, dx, bl), 'RGBA').save(TMP + f'{name}-{k}.webp', quality=90, method=6)
        print(name, k, box[2] - box[0], box[3] - box[1])
# fuel: the dark empty space inside the built booster's tanks (board x 800..1002, y 275..2028), not the pipe or bulkheads
x0, y0, x1, y1 = BOOST
a = B[y0:y1, x0 + DX:x1 + DX]
cav = (np.abs(a - np.array([35, 50, 64])).sum(2) < 26)
win = np.zeros_like(cav); win[275 - y0:2028 - y0, 800 - x0:1002 - x0] = True
cav &= win
cav = ndimage.binary_opening(cav, iterations=1)
lab, n = ndimage.label(cav); sizes = ndimage.sum(cav, lab, range(1, n + 1))
keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 2000])
m = ndimage.gaussian_filter(keep.astype(float), .7)
Image.fromarray((np.clip(m, 0, 1) * 255).astype(np.uint8), 'L').save(OUT + 'booster-fuel.png')
ys = np.where(keep.any(1))[0]; print('fuel rows', ys[0] + y0, ys[-1] + y0, 'pieces', int((sizes > 2000).sum()))
# the approved outside pictures (25 Dec): trimmed to the rocket, background made clear
for name, f in [('ship', 'cutaway-base-ship.png'), ('booster', 'cutaway-base-booster.png')]:
    a = np.asarray(Image.open(R + '2026-12-25-ship-model-corrected-claude/' + f).convert('RGB')).astype(float)
    bg = a[5, 5]; d = np.abs(a - bg).sum(2); al = np.clip((d - 5) / 12, 0, 1)
    ys = np.where((al > .5).any(1))[0]; xs = np.where((al > .5).any(0))[0]
    im = np.dstack([a, al * 255]).astype(np.uint8)[ys[0]:ys[-1] + 1, xs[0]:xs[-1] + 1]
    Image.fromarray(im, 'RGBA').save(OUT + f'{name}-out.webp', quality=90, method=6)
    print(name, 'out', im.shape[1], im.shape[0], 'bbox', xs[0], ys[0], xs[-1], ys[-1])

# The hull goes on last (John, 29 Dec): until the rocket is ready, the steel skin is only a faint outline, so the parts inside
# are what changes. Writes *-frame.webp (blueprint with the skin as an outline) and *-parts.webp (the finished parts with the skin taken out).
ON_SKIN = {'ship': {'7': [(190, 48, 236, 94)], '11': [(172, 133, 252, 393)], '15': [(134, 228, 164, 302), (262, 228, 292, 302)]}, 'booster': {}}
KEEP_ALL = {'ship': [(111, 392, 126, 672), (298, 392, 314, 672)], 'booster': []}  # the radiation shielding is the deck's walls: keep it whole
for name in ['ship', 'booster']:
    plan = np.asarray(Image.open(TMP + f'{name}-plan.webp').convert('RGBA')).astype(float)
    built = np.asarray(Image.open(TMP + f'{name}-built.webp').convert('RGBA')).astype(float)
    lum = plan[..., :3].mean(2)
    blue = plan[..., 2] - plan[..., 0]
    navy = (blue > 18) & (lum < 90) & (plan[..., 3] > 128)
    navy = ndimage.binary_opening(navy, iterations=2)
    inside = ndimage.binary_fill_holes(ndimage.binary_closing(navy, iterations=4))
    skin = (plan[..., 3] > 128) & ~inside                        # the steel: everything that isn't the space inside
    hp = lum - ndimage.gaussian_filter(lum, 3)
    lines = skin & (hp > 14)                                      # blueprint lines drawn on the skin (nose parts) stay
    shape = plan[..., 3] > 128
    edge = shape & ~ndimage.binary_erosion(shape, iterations=2)
    frame = plan.copy()
    ghost = np.array([20, 32, 52, 150], float)
    frame[skin] = ghost
    frame[lines] = np.array([150, 205, 255, 170], float)
    line = np.array([150, 205, 255, 200], float)
    frame[edge] = line
    # seams where skin meets the inside, so the walls still read
    inner = skin & ~ndimage.binary_erosion(skin, iterations=1) & ~edge
    frame[inner] = np.array([150, 205, 255, 90], float)
    Image.fromarray(frame.astype(np.uint8), 'RGBA').save(OUT + f'{name}-frame.webp', quality=90, method=6)
    diff = np.abs(built[..., :3] - plan[..., :3]).sum(2) > 40
    diff = ndimage.binary_dilation(ndimage.binary_opening(diff, iterations=1), iterations=2)
    keep = ~skin | diff
    for x0, y0, x1, y1 in KEEP_ALL[name]: keep[y0:y1, x0:x1] = True
    parts = built.copy(); parts[~keep] = frame[~keep]
    Image.fromarray(parts.astype(np.uint8), 'RGBA').save(OUT + f'{name}-parts.webp', quality=90, method=6)
    print(name, 'frame + parts')
