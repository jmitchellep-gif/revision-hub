"""Makes the site's copy of a ChatGPT pack opening (opening-v3 and later).
Usage: python3 -I tools/art/pack-frames.py <folder with card-positions.json> <unzipped frames folder> <out folder>
Writes <out>/meta.json (fps, frame count, canvas size, per-frame card list) and <out>/<720|480>/{r,f}NNN.webp,
sized by canvas WIDTH so a taller canvas (e.g. 1080 x 2400) swaps straight in."""
import json, os, sys
from PIL import Image
src, frames, out = sys.argv[1:4]
d = json.load(open(os.path.join(src, 'card-positions.json')))
W, H = d['canvas_px']; N = d['frame_count']
cards = []
for f in d['frames']:
    if not f.get('visible'): cards.append(0); continue
    q = [round(v, 1) for p in f['quad_px'] for v in p]
    e = [[round(v, 1) for p in quad for v in p] for quad in f.get('edge_quads_px', [])]
    cards.append([1 if f['face'] == 'front' else 0, q, round(f.get('brightness', 1), 3), e])
json.dump({'fps': d['fps'], 'n': N, 'w': W, 'h': H, 'card': d['card_image_px'], 'cards': cards}, open(os.path.join(out, 'meta.json'), 'w'), separators=(',', ':'))
tot = {}
for s in (720, 480):
    os.makedirs(os.path.join(out, str(s)), exist_ok=True); tot[s] = 0
    for i in range(N):
        for k, name in (('r', 'foil-rear'), ('f', 'foil-front')):
            im = Image.open(os.path.join(frames, f'{name}-{i:04d}.webp')).convert('RGBA')
            p = os.path.join(out, str(s), f'{k}{i:03d}.webp')
            im.resize((s, round(s * H / W)), Image.LANCZOS).save(p, quality=78, method=4); tot[s] += os.path.getsize(p)
print({k: round(v / 1e6, 2) for k, v in tot.items()}, 'MB', W, H, N)
