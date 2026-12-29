"""Match John's difficulty ratings (1 easiest .. 5 hardest, one per sub-question, examiner reports as the main evidence)
to our exam parts and write data/exam/difficulty.json, which gen_exam.py reads (field "d" on each part).

    python3 tools/topic/match_difficulty.py ratings.md            # writes data/exam/difficulty.json and prints a report
    python3 tools/topic/match_difficulty.py ratings.md --dry-run  # report only

Labels it understands, anywhere in a line, with the rating (a lone 1 to 5) later on the same line, e.g. a table row:
    | Jun 2023 1P Q4(b)(ii) | 3 | ... |       June 2023 Paper 1PR Q4bii: 3       Nov 2020 2P 7(a) - 2
Series words: Jan/January, Jun/June, May, Nov/November. "1PR"/"2PR" (or "R" after the paper) = the R papers (ids ...-R).
A rating for a whole question or a bigger part (Q4(b)) goes on every part of ours inside it, unless that part has its own rating.
A rating for a smaller part than ours (Q4(b)(i) when we hold Q4(b) whole) is averaged into ours and listed.

EMBARGO: 2026 series (26xx: June and November 2026) ratings are never written, whatever the file says; they are counted and dropped.
Anything that can't be matched is listed, so nothing is lost silently. Our own parts left with no rating are listed too.
"""
import csv, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EMBARGO = "26"   # any 2026 series (John, 29 Dec)
MONTH = {"jan": "01", "january": "01", "may": "06", "jun": "06", "june": "06", "nov": "11", "november": "11"}
LABEL = re.compile(r"\b(Jan(?:uary)?|June?|May|Nov(?:ember)?)\.?\s+(20\d\d)\s+(?:Paper\s+)?([12])\s*P\s*(R)?\b[\s,:-]*(?:Q(?:uestion)?\s*)?(\d{1,2})\s*((?:\(\s*[a-z]+\s*\)|[a-z]{1,4}\b)*)", re.I)
RATING = re.compile(r"(?<![\w.])([1-5])(?![\w.])")


def part_key(sub):
    """'(b)(ii)' or 'bii' -> 'bii'"""
    return re.sub(r"[^a-z]", "", sub.lower())


def ours():
    with open(ROOT / "data/exam/parts_index.csv", encoding="utf-8") as f:
        return {r["part_id"]: r for r in csv.DictReader(f) if r["in_student_bank"] == "True" and not re.search(r"-26\d\d", r["part_id"])}


HEAD = re.compile(r"^#+ .*\((IG-PH-[12]P-(\d{4})(?:-R)?)\)")
ROW = re.compile(r"^\|\s*(\d{1,2})\s*((?:\(\s*[a-z]+\s*\))*)\s*\|\s*([1-5])?\s*\|(.*)$", re.I)


def parse(text):
    """Two layouts: a heading per paper, "## June 2019, Paper 1P (IG-PH-1P-1906)", with rows "| 1(a)(i) | 1 |" below it
    (the file John's other project made, 28 Dec); or a full label on every line, "Jun 2023 1P Q4(b)(ii) | 3"."""
    out, skipped, paper = [], [], None
    for n, line in enumerate(text.splitlines(), 1):
        h = HEAD.match(line)
        if h: paper = (h.group(1), h.group(2)); continue
        r = ROW.match(line)
        if paper and r:
            item = {"line": n, "label": paper[0][6:] + " " + r.group(1) + r.group(2), "paper": paper[0], "q": int(r.group(1)), "sub": part_key(r.group(2)),
                    "d": int(r.group(3)) if r.group(3) else None, "why": r.group(4).strip(" |")[:300]}
            (skipped if str(paper[1]).startswith(EMBARGO) else out).append(item); continue
        if line.startswith("#"): paper = None
        m = LABEL.search(line)
        if not m: continue
        rest = line[m.end():]
        r = RATING.search(rest)
        mon, yr, pp, rr, q, sub = m.groups()
        code = yr[2:] + MONTH[mon.lower()]
        item = {"line": n, "label": m.group(0).strip(), "paper": f"IG-PH-{pp}P-{code}" + ("-R" if rr else ""), "q": int(q), "sub": part_key(sub or ""),
                "d": int(r.group(1)) if r else None, "why": rest.strip(" |:-\t")[:300]}
        if str(code).startswith(EMBARGO): skipped.append(item); continue
        out.append(item)
    return out, skipped


def main(path, dry):
    have = ours()
    rated, embargoed = parse(Path(path).read_text(encoding="utf-8"))
    byq = {}
    for pid in have:
        m = re.match(r"(IG-PH-[12]P-\d{4}(?:-R)?)-Q(\d+)([a-z]*)$", pid)
        if m: byq.setdefault((m.group(1), int(m.group(2))), []).append((m.group(3), pid))
    exact, wider, finer, unmatched, norate = {}, {}, {}, [], []
    for x in rated:
        if x["d"] is None: norate.append(x); continue
        parts = byq.get((x["paper"], x["q"]))
        if not parts: unmatched.append(x); continue
        hit = [pid for s, pid in parts if s == x["sub"]]
        if hit: exact[hit[0]] = x; continue
        inside = [pid for s, pid in parts if s.startswith(x["sub"])]           # a rating for a bigger part than ours
        if inside:
            for pid in inside: wider.setdefault(pid, x)
            continue
        outer = [pid for s, pid in parts if x["sub"].startswith(s) and s]      # a smaller part than ours
        if outer: finer.setdefault(max(outer, key=len), []).append(x); continue
        unmatched.append(x)
    result = {}
    for pid, l in finer.items(): result[pid] = {"d": round(sum(x["d"] for x in l) / len(l)), "from": [x["label"] for x in l]}
    for pid, x in wider.items(): result.setdefault(pid, {"d": x["d"], "from": [x["label"]]})
    for pid, x in exact.items(): result[pid] = {"d": x["d"], "from": [x["label"]]} | ({"why": x["why"]} if x["why"] else {})
    missing = sorted(set(have) - set(result))
    print(f"ratings read: {len(rated)} · June 2026 dropped: {len(embargoed)}")
    print(f"matched: {len(exact)} exactly, {len(wider)} parts from a rating of a bigger part, {len(finer)} parts from ratings of smaller parts")
    print(f"our released parts with a rating: {len(result)} of {len(have)}")
    for name, l in (("NO RATING ON THE LINE", norate), ("NOT MATCHED", unmatched)):
        if l: print(f"\n{name} ({len(l)}):"); [print(f"  line {x['line']}: {x['label']}") for x in l[:200]]
    if finer: print(f"\nAVERAGED (several ratings for one part of ours, {len(finer)}):"); [print(f"  {pid}: {', '.join(v['from'])} -> {result[pid]['d']}") for pid in finer for v in [result[pid]]]
    if missing:
        per = {}
        for pid in missing: k = re.sub(r"-Q\d+[a-z]*$", "", pid); per[k] = per.get(k, 0) + 1
        print(f"\nOUR PARTS WITH NO RATING ({len(missing)}), by paper:"); print("  " + " · ".join(f"{k[6:]} {n}" for k, n in sorted(per.items())))
    if dry: return
    assert not any(re.search(r"-26\d\d", k) for k in result)
    out = {"_about": "John's difficulty ratings, 1 easiest to 5 hardest, per part (tools/topic/match_difficulty.py). Never June 2026."}
    out.update(dict(sorted(result.items())))
    (ROOT / "data/exam/difficulty.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print("\nwrote data/exam/difficulty.json; now run gen_exam.py")


if __name__ == "__main__":
    a = [x for x in sys.argv[1:] if not x.startswith("--")]
    if len(a) != 1: sys.exit(__doc__)
    main(a[0], "--dry-run" in sys.argv)
