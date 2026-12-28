"""John's arm shapes (from the drag page, arm-edit.html) back into mockups/lightkeeper/img/arm-outlines.webp, used exactly as drawn:
R = arm x 28, G = how far out along its arm (distance from the core / the arm's furthest point, x 240), B = how much of the pixel is arm (a 2.5 px soft edge).
  python3 tools/galaxy/edit/shapes-to-webp.py shapes.json [out.webp]     (shapes.json: the page's own format, or the text it copies)"""
import json, sys, base64, zlib, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
W, H = 1344, 756; CORE = (672, 368)
def load(path):
    t = open(path).read().strip()
    if t.startswith('COSMOS-ARMS-'):
        h, b = t.split(':', 1); b = b.strip()
        t = b if h.endswith('J') else zlib.decompress(base64.b64decode(b + '=' * (-len(b) % 4)), -15).decode()
        J = json.loads(t); out = []
        for arm, f in J['s']:
            x = y = 0; p = []
            for i in range(0, len(f), 2): x += f[i]; y += f[i + 1]; p.append([x / 10, y / 10])
            out.append({'arm': arm, 'p': p})
        return {'shapes': out}
    return json.loads(t)
J = load(sys.argv[1]); out = sys.argv[2] if len(sys.argv) > 2 else 'mockups/lightkeeper/img/arm-outlines.webp'
SH = np.zeros((8, H, W), bool)
for s in J['shapes']:
    if not 1 <= s['arm'] <= 8: continue
    im = Image.new('L', (W, H), 0); ImageDraw.Draw(im).polygon([tuple(q) for q in s['p']], fill=255); SH[s['arm'] - 1] = np.array(im) > 127
A = np.array([nd.gaussian_filter(x.astype(np.float32), 2.5) for x in SH]); S = A.sum(0); al = np.clip(S, 0, 1); lab = np.where(S > 0.02, A.argmax(0) + 1, 0)
yy, xx = np.mgrid[0:H, 0:W]; r = np.hypot(xx - CORE[0], yy - CORE[1]); G = np.zeros((H, W))
for t in range(8):
    k = lab == t + 1
    if k.any(): G[k] = r[k] / r[SH[t]].max() * 240 if SH[t].any() else 0
# where a pixel stays in the same arm, it keeps today's along-the-arm value, so the light on the story Map spreads exactly as before
try:
    O = np.array(Image.open('mockups/lightkeeper/img/arm-outlines.webp').convert('RGB')).astype(int); same = (np.rint(O[..., 0] / 28) == lab) & (lab > 0); G[same] = O[..., 1][same]
except FileNotFoundError: pass
rgb = np.dstack([lab * 28, np.clip(G, 0, 240), np.where(lab > 0, al * 255, 0)]).astype(np.uint8)
Image.fromarray(rgb).save(out, lossless=True); print('saved', out)
if 'core' in [s.get('name', '').lower() for s in J['shapes']] or any(s['arm'] == 0 for s in J['shapes']):
    c = [s for s in J['shapes'] if s['arm'] == 0][0]['p']; print('core shape points:', len(c))
