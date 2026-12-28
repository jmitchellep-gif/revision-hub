"""Turn the approved arm shapes (mockups/lightkeeper/img/arm-outlines.webp, John's yes 28 Dec) into points that can be dragged
(mockups/student/arm-shapes.json). Where two arms touch, both get the very same points, so moving one moves the other.
Image coordinates: 1344 x 756, the painting's own size."""
import json, sys, numpy as np
from PIL import Image
from skimage import measure
from scipy import ndimage
im = np.array(Image.open('mockups/lightkeeper/img/arm-outlines.webp').convert('RGB')).astype(int)
lab = np.rint(im[..., 0] / 28).astype(int); a = im[..., 2]; m = np.where(a > 127, lab, 0)
TOL = float(sys.argv[1]) if len(sys.argv) > 1 else 1.8; SNAP = 2.6
polys = []
for k in range(1, 9):
    b = ndimage.binary_fill_holes(m == k); l, n = ndimage.label(b)
    if n > 1: sz = ndimage.sum(b, l, range(1, n + 1)); b = l == (1 + int(np.argmax(sz)))
    c = max(measure.find_contours(np.pad(b, 1).astype(float), .5), key=len) - 1     # (row, col)
    p = measure.approximate_polygon(c, TOL)[:-1][:, ::-1]                              # (x, y), open ring
    polys.append([list(map(float, q)) for q in p])
def proj(p, a, b):
    ax, ay = a; bx, by = b; dx, dy = bx - ax, by - ay; L = dx * dx + dy * dy
    t = 0 if L == 0 else max(0, min(1, ((p[0] - ax) * dx + (p[1] - ay) * dy) / L)); q = [ax + t * dx, ay + t * dy]
    return t, q, ((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2) ** .5
for rnd in range(3):
    for A in range(8):
        for B in range(8):
            if A == B: continue
            PA, PB = polys[A], polys[B]
            for i, p in enumerate(PA):
                best = None
                for j in range(len(PB)):
                    t, q, d = proj(p, PB[j], PB[(j + 1) % len(PB)])
                    if d <= SNAP and (best is None or d < best[0]): best = (d, j, t, q)
                if not best: continue
                d, j, t, q = best; n = len(PB)
                vj = PB[j] if t < .5 else PB[(j + 1) % n]; dv = ((p[0] - vj[0]) ** 2 + (p[1] - vj[1]) ** 2) ** .5
                if dv <= SNAP:     # the same point: both take the middle
                    mid = [(p[0] + vj[0]) / 2, (p[1] + vj[1]) / 2]; p[0], p[1] = mid; vj[0], vj[1] = mid
                else: PB.insert(j + 1, [p[0], p[1]])
# exact equality for shared points, then drop repeats inside one arm
for P in polys:
    for q in P: q[0], q[1] = round(q[0], 1), round(q[1], 1)
    out = []
    for q in P:
        if not out or q != out[-1]: out.append(q)
    if out[0] == out[-1]: out.pop()
    P[:] = out
names = ['Forces', 'Electricity', 'Waves', 'Energy', 'Matter', 'Magnetism', 'Radioactivity', 'Astrophysics']
core = [[round(672 + 100 * np.cos(2 * np.pi * i / 24), 1), round(368 + 100 * np.sin(2 * np.pi * i / 24), 1)] for i in range(24)]
J = {'size': [1344, 756], 'from': 'arm-outlines.webp (approved 28 Dec)', 'shapes': [{'name': n, 'arm': i + 1, 'p': polys[i]} for i, n in enumerate(names)] + [{'name': 'Core skills', 'arm': 0, 'p': core}]}
json.dump(J, open('mockups/student/arm-shapes.json', 'w'), separators=(',', ':'))
sh = sum(1 for P in polys for q in P if sum(q in Q for Q in polys) > 1)
print([len(P) for P in polys], 'shared points', sh)
