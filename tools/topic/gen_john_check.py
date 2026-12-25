"""One page for John (25 Dec): the exam parts whose answers we worked out ourselves, or that wait on him, shown as
the real question (set-up, picture, the part itself) beside the mark points we used. Writes
mockups/lightkeeper/topic/check-answers.html (it uses the topic page's own picture files and text renderer).
Released papers only: the bank never holds embargoed ones (gen_exam asserts it)."""
import glob, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen_exam as G

MONTH = {"01": "January", "06": "June", "11": "November", "05": "May", "10": "October"}
FIXES = G.FIXES

# the parts that need John's answer, each with its one question; the rest of the "check" entries follow
ASK = [
    ("IG-PH-1P-2306-R-Q4dii", "Does the scheme credit, ignore or reject \u201cincreasing the length of wire in the circuit\u201d?",
     "Our copy ends with \u201cincreasing length of wire in circuit (note)\u201d and we can't tell what the note says. A longer wire in the circuit lowers the current, so we'd guess the scheme allows it. For now the website leaves it out, so a student who writes it gets no mark for it.", None),
    ("IG-PH-1P-2301-R-Q9b", "Should gamma get a cross for 10 cm of lead?",
     "Our copy only says \u201ceach correct row scores 1 mark\u201d: the scheme's grid is lost. 10 cm of lead stops most gamma but not all of it, so the lead row could be marked either way. Held back until you say.",
     ["alpha: crosses for 10 cm of air, 2 cm of aluminium and 10 cm of lead (1)", "beta: crosses for 2 cm of aluminium and 10 cm of lead (1)", "gamma: a cross for 10 cm of lead only, or no crosses (1)"]),
    ("IG-PH-1P-2406-Q4a", "What is the right tick for the chemical store: increases, decreases or stays the same?",
     "Our copy has the other three rows but lost the chemical row. Held back until you say.",
     ["thermal: increases (1)", "gravitational potential: decreases (1)", "nuclear: stays the same (1)", "chemical: stays the same (our guess) (1)"]),
    ("IG-PH-1P-2506-R-Q4aii", "This part is worth 5 marks but the scheme says \u201cany four from\u201d. Is it any five from the six points?",
     "Held back until you say.", []),
]


def paper_words(pid, label):
    m = re.match(r"IG-PH-(\dP)-(\d\d)(\d\d)(-R)?$", pid)
    return "%s 20%s, Paper %s%s, Question %s" % (MONTH[m.group(3)], m.group(2), m.group(1), "R" if m.group(4) else "", label)


def main():
    rows, blocks, parts = G.load()
    raw = {}
    for f in glob.glob(G.P("data/exam/bank/*.json")):
        d = json.load(open(f, encoding="utf-8"))
        assert not G.EMBARGO.search(d["paper_id"])
        for p in d["parts"]:
            raw[p["id"]] = dict(p, paper_id=d["paper_id"])

    def record(pid):
        p = parts.get(pid) or raw[pid]
        prev = G.earlier(p, parts)
        need = []
        for q in prev + [p]:
            for b in G.own_stems(q, blocks):
                if b not in need:
                    need.append(b)
        need.sort(key=lambda b: G.ORDER[b["id"]])
        return {
            "id": pid, "where": paper_words(raw[pid]["paper_id"], p["label"]), "marks": int(p["marks"]),
            "stem": G.unblank("\n\n".join(G.clean(b["text"], b) for b in need if G.clean(b["text"], b)), True),
            "text": G.dedupe(G.unblank(G.clean(p["text"], p)), [G.clean(b["text"], b) for b in need]),
            "prev": [{"label": q["label"], "text": G.unblank(G.clean(q["text"], q), True),
                      "ans": G.EARLIER.get(pid, {}).get(q["id"], "")} for q in prev],
            "scheme": raw[pid]["ms"], "used": p["ms"] if pid in FIXES else [],
        }

    asked = []
    for pid, q, why, ours in ASK:
        r = record(pid); r["ask"], r["why"] = q, why
        if ours is not None:
            r["used"], r["held"] = ours, True
        asked.append(r)
    done = []
    for pid, f in FIXES.items():
        if pid.startswith("_") or "check" not in f or pid in [a[0] for a in ASK]:
            continue
        r = record(pid); r["why"] = f["check"][0].upper() + f["check"][1:] + "."
        r["used"] = [m.replace("POT error", "power of ten error") for m in r["used"]]
        r["head"] = "Mark points we worked out" if "worked out" in f["check"] or "order from" in f["check"] else "Mark scheme (the words we added are in the question)"
        done.append(r)
    for r in asked + done:
        assert not re.search(r"-(2511|2606)", r["id"])
    src = open(G.P("mockups/lightkeeper/topic/topic-views.js"), encoding="utf-8").read()
    a, b = src.index("var SUP0 ="), src.index("// the stem, then any earlier part")
    page = open(G.P("tools/topic/check-answers.template.html"), encoding="utf-8").read()
    page = page.replace("/*RENDER*/", src[a:b]).replace("/*DATA*/", "var ASKED = %s, DONE = %s;" % (
        json.dumps(asked, ensure_ascii=False), json.dumps(done, ensure_ascii=False)))
    out = G.P("mockups/lightkeeper/topic/check-answers.html")
    open(out, "w", encoding="utf-8").write(page)
    print("asked", len(asked), "worked out", len(done), "->", out)


if __name__ == "__main__":
    main()
