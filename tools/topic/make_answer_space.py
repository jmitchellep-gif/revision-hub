"""Answer space for a drawing part whose crop holds only what the paper printed in the space (2101-R Q12(a)(i):
"The variable resistor has been drawn for you"). The printed symbol is placed, at the same size, in a blank space
the size of the paper's own answer space, so the whole circuit can be drawn round it on screen and carried into
part (a)(ii). Run after extract_figures.py; gen_exam.py shows the new picture in place of the crop (SAME_PICTURE)."""
import json, os
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
FIG = os.path.join(HERE, "..", "..", "mockups", "lightkeeper", "topic", "fig")
# (paper, crop, new id, space width and height in px at 216 dpi, top of the symbol in the space)
SPACES = [("IG-PH-1P-2101-R", "Q12-fig2", "Q12-space", 1200, 600, 70)]

sizes_path = os.path.join(FIG, "sizes.json")
sizes = json.load(open(sizes_path, encoding="utf-8"))
for paper, crop, new, w, h, top in SPACES:
    im = Image.open(os.path.join(FIG, paper, crop + ".webp")).convert("RGB")
    out = Image.new("RGB", (w, h), "white")
    out.paste(im, ((w - im.width) // 2, top))
    ImageDraw.Draw(out).rectangle([0, 0, w - 1, h - 1], outline=(200, 205, 214), width=3)   # the space's edge, faint
    out.save(os.path.join(FIG, paper, new + ".webp"), "WEBP", lossless=True)
    sizes[paper + "/" + new] = [w, h]
# a whole answer space with nothing printed in it: (paper, new id, width, height, side of a square in px, 0 for plain)
for paper, new, w, h, sq in [("IG-PH-1P-2301", "Q3bi-space", 1344, 672, 42), ("IG-PH-1P-2206", "Q8biii-space", 1344, 672, 42),
                             ("IG-PH-2P-2201", "Q6bv-space", 1000, 440, 0)]:
    out = Image.new("RGB", (w, h), "white")
    d = ImageDraw.Draw(out)
    for k in range(sq, w, sq) if sq else []:
        d.line([(k, 0), (k, h)], fill=(190, 205, 222), width=2)
    for k in range(sq, h, sq) if sq else []:
        d.line([(0, k), (w, k)], fill=(190, 205, 222), width=2)
    d.rectangle([0, 0, w - 1, h - 1], outline=(150, 165, 185), width=3)
    out.save(os.path.join(FIG, paper, new + ".webp"), "WEBP", lossless=True)
    sizes[paper + "/" + new] = [w, h]
json.dump(sizes, open(sizes_path, "w", encoding="utf-8"), indent=0)
