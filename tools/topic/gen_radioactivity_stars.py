"""Builds mockups/lightkeeper/topic/radioactivity-stars.js: what each Radioactivity star contains.

Sources (all in this repo):
  stars.js (star groups), data.js (spec wording), data/questions/radioactivity.json (Star check pool),
  data/exam/parts_index.csv + data/exam/bank/*.json (released exam parts only; embargoed papers are never in the repo).
Run: python3 tools/topic/gen_radioactivity_stars.py
"""
import csv, json, os, re, collections

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = lambda *a: os.path.join(ROOT, *a)

stars_js = open(P("mockups/lightkeeper/stars.js"), encoding="utf-8").read()
STARS = [s for s in json.loads(re.search(r"window\.LK_STARS=(\[.*?\]);", stars_js, re.S).group(1)) if s["t"] == 7]

data_js = open(P("mockups/lightkeeper/data.js"), encoding="utf-8").read()
POINTS = {m.group(1): {"k": m.group(2), "m": m.group(3)}
          for m in re.finditer(r'"id":"(P7\.\d+)","t":7,"s":"[^"]*","k":"([^"]*)","m":"([^"]*)"', data_js)}

# Radioactivity Lab v19 sections (sim ids inside the lab). Best match per star; John to confirm.
LAB = {
    "S51": ("atom", "Atom", "Build nuclei and isotopes; read the nuclear symbol.", ""),
    "S52": [("equation", "Decay", "See what alpha, beta and gamma are as they leave an unstable nucleus.", "Also covers nuclear equations (Nuclear equations star)."),
            ("geiger", "Penetration", "Fire alpha, beta and gamma at paper, aluminium and lead (the practical).", "Also covers detectors and background radiation (Detection star).")],
    "S53": ("equation", "Decay", "Watch a nucleus decay and balance its equation.", "Also covers what alpha, beta and gamma are (Alpha, beta and gamma star)."),
    "S54": ("geiger", "Penetration", "Switch between the Geiger-Müller tube and film; measure background.", "Also covers penetration through paper, aluminium and lead (Alpha, beta and gamma star)."),
    "S55": ("decay", "Half-life", "Watch a sample decay, plot the curve and read off the half-life.", ""),
    "S56": ("uses", "Uses and dangers", "Smoke alarm, thickness gauge, tracers; irradiation versus contamination.", ""),
    "S57": ("chain", "Chain", "Fire a neutron at uranium-235 and watch it split.", "Also covers chain reactions, control rods and the moderator (Chain reactions star)."),
    "S58": ("chain", "Chain", "Run a chain reaction; add control rods and the moderator.", "Also covers a single fission event (Fission star)."),
    "S59": ("fusion", "Fission and Fusion", "Compare splitting and joining nuclei; heat and squeeze hydrogen.", "Also compares fusion with fission (Fission star)."),
}
SPEC2STAR = {p: s["id"] for s in STARS for p in s["pts"]}

q = json.load(open(P("data/questions/radioactivity.json"), encoding="utf-8"))["items"]
pool = collections.defaultdict(lambda: {"questions": set(), "versions": 0, "spot": 0, "types": collections.Counter()})
for it in q:
    b = pool[it["star"]]
    if "check" not in it.get("use", ["check"]):
        b["practice"] = b.get("practice", 0) + 1   # Spot the error practice set: not in the Star check
        continue
    b["questions"].add(re.sub(r"[abc]$", "", it["id"]))
    b["versions"] += max(len(it.get("variants") or []), 1)
    b["types"][it["type"]] += 1
    if it["type"] == "spot":
        b["spot"] += 1

MON = {"01": "Jan", "06": "Jun", "11": "Nov", "05": "May", "10": "Oct"}
def paper_name(pid):
    m = re.match(r"IG-PH-(\dP)-(\d\d)(\d\d)(-R)?$", pid)
    return f"{MON.get(m.group(3), m.group(3))} 20{m.group(2)} Paper {m.group(1)}{'R' if m.group(4) else ''}"

texts = {}
for f in os.listdir(P("data/exam/bank")):
    if f.endswith(".json"):
        for part in json.load(open(P("data/exam/bank", f), encoding="utf-8"))["parts"]:
            texts[part["id"]] = part["text"]

exam = collections.defaultdict(list)
for r in csv.DictReader(open(P("data/exam/parts_index.csv"), encoding="utf-8")):
    sp = "P" + r["spec_primary"].replace("4PH1:", "")
    if r["in_student_bank"] != "True" or sp not in SPEC2STAR:
        continue
    exam[SPEC2STAR[sp]].append({
        "id": r["part_id"], "paper": paper_name(r["paper_id"]), "label": r["label"], "marks": int(r["marks"] or 0),
        "spec": sp, "cmd": r["command_word"], "type": r["question_type"], "auto": r["auto_markable"] == "yes",
        "fig": int(r["figure_count"] or 0) > 0, "first": (texts.get(r["part_id"], "").strip().split("\n")[0])[:110],
    })

out = []
for s in STARS:
    sid = s["id"]; b = pool[sid]; parts = sorted(exam[sid], key=lambda p: (-p["marks"], p["paper"]))
    out.append({
        "id": sid, "name": s["n"], "sub": s["sub"],
        "pts": [{"id": p, "k": POINTS[p]["k"], "m": POINTS[p]["m"]} for p in s["pts"]],
        "check": {"questions": len(b["questions"]), "versions": b["versions"], "types": dict(b["types"])},
        "spot": b["spot"], "practice": b.get("practice", 0),
        "exam": {"parts": len(parts), "marks": sum(p["marks"] for p in parts), "auto": sum(p["auto"] for p in parts),
                 "nofig": sum(not p["fig"] for p in parts), "papers": len({p["paper"] for p in parts}), "list": parts},
        "lab": [{"sim": l[0], "name": l[1], "does": l[2], "also": l[3]} for l in (LAB[sid] if isinstance(LAB[sid], list) else [LAB[sid]])],
    })

os.makedirs(P("mockups/lightkeeper/topic"), exist_ok=True)
with open(P("mockups/lightkeeper/topic/radioactivity-stars.js"), "w", encoding="utf-8") as f:
    f.write("/* What each Radioactivity star contains. Made by tools/topic/gen_radioactivity_stars.py; do not edit by hand. */\n")
    f.write("window.COSMOS_TOPIC=" + json.dumps({"topic": "Radioactivity", "stars": out}, ensure_ascii=False) + ";\n")
for s in out:
    print(s["id"], s["name"], s["check"]["questions"], s["check"]["versions"], s["spot"], s["exam"]["parts"], s["exam"]["marks"], s["exam"]["auto"], " + ".join(l["name"] for l in s["lab"]))
