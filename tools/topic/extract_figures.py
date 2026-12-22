"""Exam figure pictures: unpacks John's 05_prototype_figures_v2.zip (recut at 216 dpi; one JSON per released paper, each figure
stored as a webp data address) into mockups/lightkeeper/topic/fig/<paper>/<figure id>.webp, one small file per
picture so a page only loads the pictures it shows. Also writes fig/sizes.json (width, height in pixels).

Only papers in data/exam/bank are taken, and the script stops on an embargoed paper (Nov 2025, June 2026).

Run:  unzip 05_prototype_figures.zip -d /tmp/figzip
      python3 tools/topic/extract_figures.py /tmp/figzip
      python3 tools/topic/gen_exam.py forces electricity waves energy matter magnetism radioactivity astrophysics
"""
import base64, io, json, os, re, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EMBARGO = re.compile(r"-(2511|2606)(-R)?$")
OUT = os.path.join(ROOT, "mockups/lightkeeper/topic/fig")


def main(src):
    bank = {f[:-5] for f in os.listdir(os.path.join(ROOT, "data/exam/bank")) if f.endswith(".json")}
    sizes, n = {}, 0
    for f in sorted(os.listdir(src)):
        if not re.match(r"IG-PH-\dP-\d{4}(-R)?\.json$", f):
            continue
        d = json.load(open(os.path.join(src, f), encoding="utf-8"))
        pid = d["id"]
        assert pid == f[:-5] and not EMBARGO.search(pid), "embargoed or misnamed paper: " + f
        if pid not in bank:
            print("skipped (not in the bank):", pid); continue
        owners = list(d["blocks"].values()) + list(d["parts"].values())
        for o in owners:
            for g in o.get("figs", []):
                if not g.get("src", "").startswith("data:image/webp;base64,"):
                    continue
                raw = base64.b64decode(g["src"].split(",", 1)[1])
                w, h = Image.open(io.BytesIO(raw)).size
                os.makedirs(os.path.join(OUT, pid), exist_ok=True)
                open(os.path.join(OUT, pid, g["id"] + ".webp"), "wb").write(raw)
                sizes[pid + "/" + g["id"]] = [w, h]
                n += 1
    json.dump(sizes, open(os.path.join(OUT, "sizes.json"), "w"), sort_keys=True, indent=0)
    print(n, "pictures written to", OUT)


if __name__ == "__main__":
    main(sys.argv[1])
