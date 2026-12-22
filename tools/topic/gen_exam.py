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
# "P7.2" -> "4PH1:7.2"; Physics-only points are tagged "4PH1:1.25P" in the bank and live on the 4PH1-only stars (S66-S82)
STAR_BY_ID = {s["id"]: s for s in STARS}
SPEC2STAR = {"4PH1:" + p[1:] + suf: s for s in STARS for p in s["pts"] for suf in ("", "P")}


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


def keywords(slug):
    """Key words per mark-scheme point (data/exam/keywords/<topic>.json), drafted for John to check."""
    f = P("data/exam/keywords", slug + ".json")
    return json.load(open(f, encoding="utf-8")) if os.path.exists(f) else None


def answers(slug):
    """Final answers for calculation parts that mark themselves (data/exam/answers/<topic>.json)."""
    f = P("data/exam/answers", slug + ".json")
    return json.load(open(f, encoding="utf-8")) if os.path.exists(f) else {}


def part_record(p, r, blocks, star, kw=None, ans=None):
    need_blocks = [blocks[n["block"]] for n in p["needs"] if n.get("block") in blocks]
    opts, text = [], p["text"]
    if p["mcq_key"]:
        lines = text.rstrip().split("\n")
        while lines:   # the options are the last lines: "A alpha" or "- A alpha"
            m = re.match(r"^(?:-\s*)?(?:\*\*)?([A-D])(?:\*\*)?\s+(.+)$", lines[-1].strip())
            if m:
                opts.insert(0, [m.group(1), m.group(2)]); lines.pop()
            elif not lines[-1].strip():
                lines.pop()
            else:
                break
        text = "\n".join(lines)
        if [o[0] for o in opts] != list("ABCD"):
            return None   # options only in a picture (e.g. bare "A B C D" labels): can't be served without it
    er = p.get("er") or {}
    return {
        "id": p["id"], "star": star, "spec": r["spec_primary"].replace("4PH1:", "P"),
        "paper": paper_name(p["paper_id"]), "pp": re.match(r"IG-PH-(\dP)", p["paper_id"]).group(1),
        "label": p["label"], "marks": int(p["marks"]),
        "cmd": p["tags"].get("command_word", ""), "type": p["tags"].get("question_type", ""),
        "stem": "\n\n".join(clean(b["text"]) for b in need_blocks if clean(b["text"])),
        "text": clean(text), "opts": opts, "key": p["mcq_key"],
        "ms": p["ms"], "accepted": p.get("accepted") or [], "rejected": p.get("rejected") or [],
        "po": bool(STAR_BY_ID[star].get("route")),   # Physics-only star: 4PH1 route only
        "kw": None if kw is None or (p["id"] not in kw and p["tags"].get("question_type") != "calculation") else ([[] for _ in p["ms"]] if p["tags"].get("question_type") == "calculation"
                                       else [[k.split(" / ") for k in kw.get(p["id"], {}).get(str(i), [])] for i in range(len(p["ms"]))]),
        "ans": (ans or {}).get(p["id"]),
        "er": {"comment": er.get("comment", ""), "band": er.get("band", ""), "errors": [e["text"] for e in er.get("errors", [])]},
    }


def main(topics):
    rows, blocks, parts = load()
    KW = {t: keywords(TOPICS[t]) for t in TOPICS}
    ANS = {t: answers(TOPICS[t]) for t in TOPICS}
    per = collections.defaultdict(collections.Counter)
    unmapped = collections.Counter()
    papers = collections.defaultdict(set)
    out = collections.defaultdict(list)
    for pid, p in parts.items():
        r = rows[pid]
        s = SPEC2STAR.get(r["spec_primary"])
        if not s:
            unmapped[r["spec_primary"]] += 1
            continue
        c = per[s["id"]]
        c["released"] += 1
        papers[s["id"]].add(p["paper_id"])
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
        rec = part_record(p, r, blocks, s["id"], KW.get(s["t"]), ANS[s["t"]])
        if rec is None:
            c["ready now"] -= 1; c["figure"] += 1
            if p["mcq_key"]: c["multiple choice"] -= 1
            continue
        if TOPICS[s["t"]] in topics:
            out[s["t"]].append(rec)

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
        info = {st["id"]: {"parts": per[st["id"]]["released"], "marks": per[st["id"]]["marks"], "papers": len(papers[st["id"]])}
                for st in STARS if st["t"] == t}
        open(dst, "w", encoding="utf-8").write(
            f"/* generated by tools/topic/gen_exam.py from data/exam (released papers only) */\nwindow.COSMOS_EXAM=" + json.dumps(lst, ensure_ascii=False) + ";\n"
            "/* released parts per star (all, with or without figures) */\nwindow.COSMOS_EXAM_INFO=" + json.dumps(info) + ";\n")
        c = collections.Counter(x["star"] for x in lst)
        print(f"{slug}: {len(lst)} parts {dict(c)}")

    for t in TOPICS:   # every hand-written key word and answer must point at a real part and scheme line
        for i, v in (KW[t] or {}).items():
            if i.startswith("_"): continue
            assert i in parts, f"keywords/{TOPICS[t]}.json: no part {i}"
            assert all(int(k) < len(parts[i]["ms"]) for k in v), f"keywords/{TOPICS[t]}.json: bad line in {i}"
        for i in ANS[t]:
            if i.startswith("_"): continue
            assert i in parts and parts[i]["tags"].get("question_type") == "calculation", f"answers/{TOPICS[t]}.json: {i}"
            assert "show" not in parts[i]["tags"].get("command_word", "").lower() and "show that" not in parts[i]["text"].lower(), \
                f"answers/{TOPICS[t]}.json: {i} is a 'Show that' part: the answer is given, so it never marks itself (John, 21 Dec)"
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
