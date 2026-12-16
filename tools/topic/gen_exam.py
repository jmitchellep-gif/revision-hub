"""Released exam parts, mapped to stars, for every topic's exam practice.

Maps every student-bank part in data/exam (released papers only) to its star through its primary spec point
(stars.js groups spec points into the 65 stars), then:
  * writes data/exam/parts-per-star.csv: how many parts each star has, and how many can be served now
  * writes mockups/lightkeeper/topic/<slug>-exam.js for each topic named on the command line

Served now = no figure in the part or its stem, and no answer needed from an earlier part.
Embargoed series (Nov 2025, June 2026) must never be in the repo: the script stops if it finds one.

Run:  python3 tools/topic/gen_exam.py                      (report only)
      python3 tools/topic/gen_exam.py radioactivity electricity
"""
import csv, json, os, re, sys, collections

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = lambda *a: os.path.join(ROOT, *a)
MON = {"01": "Jan", "06": "Jun", "11": "Nov", "05": "May", "10": "Oct"}
EMBARGO = re.compile(r"-(2511|2606)(-R)?$")
TOPICS = {1: "forces", 2: "electricity", 3: "waves", 4: "energy", 5: "solids-liquids-gases",
          6: "magnetism", 7: "radioactivity", 8: "astrophysics"}
SLUG2T = {v: k for k, v in TOPICS.items()}

STARS = json.loads(re.search(r"window\.LK_STARS=(\[.*?\]);", open(P("mockups/lightkeeper/stars.js"), encoding="utf-8").read(), re.S).group(1))
SPEC2STAR = {"4PH1:" + p[1:]: s for s in STARS for p in s["pts"]}   # "P7.2" -> "4PH1:7.2"


def paper_name(pid):
    m = re.match(r"IG-PH-(\dP)-(\d\d)(\d\d)(-R)?$", pid)
    return f"{MON.get(m.group(3), m.group(3))} 20{m.group(2)} Paper {m.group(1)}{'R' if m.group(4) else ''}"


def clean(t):
    t = re.sub(r"\[\[fig:[^\]]*\]\]", "", t or "")
    return re.sub(r"\n{3,}", "\n\n", t).strip()


def load():
    rows = {r["part_id"]: r for r in csv.DictReader(open(P("data/exam/parts_index.csv"), encoding="utf-8"))}
    blocks, parts = {}, {}
    for f in sorted(os.listdir(P("data/exam/bank"))):
        if not f.endswith(".json"):
            continue
        d = json.load(open(P("data/exam/bank", f), encoding="utf-8"))
        assert not EMBARGO.search(d["paper_id"]), "embargoed paper in the repo: " + d["paper_id"]
        for b in d["blocks"]:
            blocks[b["id"]] = b
        for p in d["parts"]:
            r = rows.get(p["id"])
            if r and r["in_student_bank"] == "True":
                assert not EMBARGO.search(r["paper_id"]), p["id"]
                p["paper_id"] = d["paper_id"]
                parts[p["id"]] = p
    return rows, blocks, parts


def why_not(p, blocks):
    """None if the part can be served now, else the reason it can't."""
    need_blocks = [blocks[n["block"]] for n in p["needs"] if n.get("block") in blocks]
    if p["figures"] or any(b["figures"] for b in need_blocks):
        return "figure"
    if any("block" not in n for n in p["needs"]):
        return "uses an earlier answer"
    return None


def part_record(p, r, blocks, star):
    need_blocks = [blocks[n["block"]] for n in p["needs"] if n.get("block") in blocks]
    opts, text = [], p["text"]
    if p["mcq_key"]:
        lines = text.rstrip().split("\n")
        while lines:   # the options are the last lines: "A alpha" or "- A alpha"
            m = re.match(r"^(?:-\s*)?([A-D])\s+(.+)$", lines[-1].strip())
            if m:
                opts.insert(0, [m.group(1), m.group(2)]); lines.pop()
            elif not lines[-1].strip():
                lines.pop()
            else:
                break
        text = "\n".join(lines)
        assert [o[0] for o in opts] == list("ABCD"), (p["id"], opts)
    er = p.get("er") or {}
    return {
        "id": p["id"], "star": star, "spec": r["spec_primary"].replace("4PH1:", "P"),
        "paper": paper_name(p["paper_id"]), "pp": re.match(r"IG-PH-(\dP)", p["paper_id"]).group(1),
        "label": p["label"], "marks": int(p["marks"]),
        "cmd": p["tags"].get("command_word", ""), "type": p["tags"].get("question_type", ""),
        "stem": "\n\n".join(clean(b["text"]) for b in need_blocks if clean(b["text"])),
        "text": clean(text), "opts": opts, "key": p["mcq_key"],
        "ms": p["ms"], "accepted": p.get("accepted") or [], "rejected": p.get("rejected") or [],
        "er": {"comment": er.get("comment", ""), "band": er.get("band", ""), "errors": [e["text"] for e in er.get("errors", [])]},
    }


def main(topics):
    rows, blocks, parts = load()
    per = collections.defaultdict(collections.Counter)
    unmapped = collections.Counter()
    out = collections.defaultdict(list)
    for pid, p in parts.items():
        r = rows[pid]
        s = SPEC2STAR.get(r["spec_primary"])
        if not s:
            unmapped[r["spec_primary"]] += 1
            continue
        c = per[s["id"]]
        c["released"] += 1
        c["paper " + re.match(r"IG-PH-(\dP)", p["paper_id"]).group(1)] += 1
        c["marks"] += int(p["marks"])
        if r["unsure"] == "True":
            c["tag unsure"] += 1
        reason = why_not(p, blocks)
        if reason:
            c[reason] += 1
            continue
        c["ready now"] += 1
        if p["mcq_key"]:
            c["multiple choice"] += 1
        if p["tags"].get("question_type") == "calculation":
            c["calculation"] += 1
        if TOPICS[s["t"]] in topics:
            out[s["t"]].append(part_record(p, r, blocks, s["id"]))

    cols = ["released", "ready now", "figure", "uses an earlier answer", "paper 1P", "paper 2P", "multiple choice", "calculation", "tag unsure", "marks"]
    with open(P("data/exam/parts-per-star.csv"), "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["topic", "star", "star name"] + cols)
        for s in STARS:
            w.writerow([TOPICS[s["t"]], s["id"], s["n"]] + [per[s["id"]][k] for k in cols])

    for t, lst in out.items():
        order = {s["id"]: i for i, s in enumerate(STARS)}
        lst.sort(key=lambda x: (order[x["star"]], x["paper"], x["label"]))
        slug = TOPICS[t]
        dst = P("mockups/lightkeeper/topic", slug + "-exam.js")
        open(dst, "w", encoding="utf-8").write(
            f"/* generated by tools/topic/gen_exam.py from data/exam (released papers only) */\nwindow.COSMOS_EXAM=" + json.dumps(lst, ensure_ascii=False) + ";\n")
        c = collections.Counter(x["star"] for x in lst)
        print(f"{slug}: {len(lst)} parts {dict(c)}")

    tot = collections.Counter()
    for s in STARS:
        tot.update(per[s["id"]])
    print("all stars:", {k: tot[k] for k in cols})
    empty = [s["id"] for s in STARS if not per[s["id"]]["ready now"]]
    print("stars with no part ready now:", ", ".join(empty) or "none")
    if unmapped:
        print("parts whose spec point is in no star:", dict(unmapped))


if __name__ == "__main__":
    bad = [a for a in sys.argv[1:] if a not in SLUG2T]
    assert not bad, f"unknown topic {bad}; use {sorted(SLUG2T)}"
    main(set(sys.argv[1:]))
