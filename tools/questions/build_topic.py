"""Build one topic's Star check pool from its content files.

    python3 tools/questions/build_topic.py electricity
    node tools/questions/test-questions.js

Reads the topic's stars from mockups/lightkeeper/stars.js, exec's every tools/questions/topics/<topic>/*.py
(in name order) with the helpers from qlib.py, then writes data/questions/<topic>.json and
mockups/lightkeeper/questions/<topic>-data.js. Review page: mockups/lightkeeper/questions/index.html?topic=<topic>.
Radioactivity still has its own build_radioactivity.py (the model this was taken from).
"""
import glob, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import qlib

TOPICS = {   # key: (name shown, topic number in stars.js, spec prefix)
    "forces": ("Forces and motion", 1, "P1."),
    "electricity": ("Electricity", 2, "P2."),
    "waves": ("Waves", 3, "P3."),
    "energy": ("Energy resources and energy transfers", 4, "P4."),
    "matter": ("Solids, liquids and gases", 5, "P5."),
    "magnetism": ("Magnetism and electromagnetism", 6, "P6."),
    "astrophysics": ("Astrophysics", 8, "P8."),
}

key = sys.argv[1]
only = sys.argv[sys.argv.index("--only") + 1] if "--only" in sys.argv else None   # build just content files whose name contains this
name, t, prefix = TOPICS[key]
src = open(os.path.join(qlib.ROOT, "mockups/lightkeeper/stars.js"), encoding="utf-8").read()
all_stars = json.loads(re.search(r"^window\.LK_STARS=(.*?);?\s*$", src, re.M).group(1))
stars = {s["id"]: {"name": s["n"], "spec": s["pts"]} for s in all_stars if s["t"] == t}
extra = os.path.join(os.path.dirname(os.path.abspath(__file__)), "topics", key, "stars_extra.json")
if os.path.exists(extra):   # Physics-only stars not yet in stars.js (proposal awaiting John)
    stars.update(json.load(open(extra, encoding="utf-8")))

ns = {k: getattr(qlib, k) for k in ("o", "add", "mcq", "multi", "cols", "typed", "twotier", "spot", "numeric", "split", "items", "tfix")}
for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "topics", key, "*.py"))):
    if only and only not in os.path.basename(f):
        continue
    exec(compile(open(f, encoding="utf-8").read(), f, "exec"), dict(ns, __file__=f))

if only:   # part build: only the stars in these files, written to /tmp so it never clashes with the real pool
    used = {i["star"] for i in qlib.items}
    stars = {k: v for k, v in stars.items() if k in used}
out = qlib.write(key, name, stars, prefix, tmp_suffix=only)
from collections import Counter
items = out["items"]
vers = Counter()
for it in items:
    if "check" in it["use"]:
        vers[it["star"]] += len(it.get("variants") or [1])
print(len(items), "items")
for s in stars:
    n = sum(1 for i in items if i["star"] == s)
    print(f"  {s} {stars[s]['name']}: {n} items, {vers[s]} Star check versions, spec {Counter(i['spec'] for i in items if i['star'] == s)}")
