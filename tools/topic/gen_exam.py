"""Released exam parts, mapped to stars, for every topic's exam practice.

Maps every student-bank part in data/exam (released papers only) to its star through its primary spec point
(stars.js groups spec points into the 65 stars), then:
  * writes data/exam/parts-per-star.csv: how many parts each star has, and how many can be served now
  * writes mockups/lightkeeper/topic/<slug>-exam.js for each topic named on the command line

Served now = no picture in the part, its stem or an earlier part it uses (tables typed out in the text are fine),
and any earlier answer it uses is written in data/exam/earlier-answers.json (shown with that earlier question).
Also writes data/exam/figures-needed.csv: every picture still missing, and the parts waiting for it.
Embargoed series (June 2026) must never be in the repo: the script stops if it finds one.

Run:  python3 tools/topic/gen_exam.py                      (report only)
      python3 tools/topic/gen_exam.py radioactivity electricity
"""
import csv, json, os, re, sys, collections

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = lambda *a: os.path.join(ROOT, *a)
MON = {"01": "Jan", "06": "Jun", "11": "Nov", "05": "May", "10": "Oct"}
EMBARGO = re.compile(r"-(26\d\d)(-R)?$")
TOPICS = {1: "forces", 2: "electricity", 3: "waves", 4: "energy", 5: "matter",
          6: "magnetism", 7: "radioactivity", 8: "astrophysics"}
SLUG2T = {v: k for k, v in TOPICS.items()}

STARS = json.loads(re.search(r"window\.LK_STARS=(\[.*?\]);", open(P("mockups/lightkeeper/stars.js"), encoding="utf-8").read(), re.S).group(1))
# "P7.2" -> "4PH1:7.2"; Physics-only points are tagged "4PH1:1.25P" in the bank and live on the 4PH1-only stars (S66-S82)
STAR_BY_ID = {s["id"]: s for s in STARS}
# core skill points per part (data/exam/skill-tags/skill-tags.csv, from the other project's tagging; released papers only)
# why each wrong option loses the mark, decided in advance (data/exam/causes.json; John 24 Dec: the website works it out)
GROUPS = {k: v for k, v in json.load(open(P("data/exam/mark-groups.json"), encoding="utf-8")).items() if not k.startswith("_")}   # most marks per group of points
CAUSES = {k: v for k, v in json.load(open(P("data/exam/causes.json"), encoding="utf-8")).items() if not k.startswith("_")}
# John's difficulty ratings, 1 easiest to 5 hardest (data/exam/difficulty.json, from tools/topic/match_difficulty.py); none for June 2026
_DIF = P("data/exam/difficulty.json")
DIFFICULTY = {k: v["d"] for k, v in json.load(open(_DIF, encoding="utf-8")).items() if not k.startswith("_")} if os.path.exists(_DIF) else {}
assert not any(re.search(r"-26\d\d", k) for k in DIFFICULTY), "difficulty.json: June 2026 is embargoed"
assert all(c in ("knowledge", "application", "technique") for v in CAUSES.values() for c in v.values())
SKILL_NAMES = {r["Hub ID"]: r["Topic within skill"] for r in csv.DictReader(open(P("data/skill-spec-points.csv"), encoding="utf-8"))}
SKILLS = {r["part_id"]: [c for c in r["skill_codes"].split(";") if c]
          for r in csv.DictReader(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "data/exam/skill-tags/skill-tags.csv"), encoding="utf-8"))}
assert not any(re.search(r"-(26\d\d)", i) for i in SKILLS), "embargoed paper in the skill tags"
SPEC2STAR = {"4PH1:" + p[1:] + suf: s for s in STARS for p in s["pts"] for suf in ("", "P")}


def paper_name(pid):
    m = re.match(r"IG-PH-(\dP)-(\d\d)(\d\d)(-R)?$", pid)
    return f"{MON.get(m.group(3), m.group(3))} 20{m.group(2)} Paper {m.group(1)}{'R' if m.group(4) else ''}"


# pictures cut from the papers (tools/topic/extract_figures.py): "<paper>/<figure id>" -> [width, height] in pixels
_SZ = P("mockups/lightkeeper/topic/fig/sizes.json")
SIZES = json.load(open(_SZ, encoding="utf-8")) if os.path.exists(_SZ) else {}
# each picture is checked by eye before students see it: only "ok" ones are shown (data/exam/figures-checked.json)
CHECKED = {k: v for k, v in json.load(open(P("data/exam/figures-checked.json"), encoding="utf-8")).items() if not k.startswith("_")}


def paper_of(owner_id):
    return re.match(r"(IG-PH-\dP-\d{4}(?:-R)?)-", owner_id).group(1)


def has_pic(owner_id, fig):
    k = paper_of(owner_id) + "/" + fig["id"]
    return k in SIZES and CHECKED.get(k) == "ok"


def crop_state(paper, fid):
    k = paper + "/" + fid
    return "no picture" if k not in SIZES else CHECKED.get(k, "not checked yet")


# the bank crops one printed picture twice for two parts (the grid plotted on, then drawn on): both parts use the first
# crop, so a drawing made on it in one part is still there in the next
SAME_PICTURE = {"IG-PH-1P-2311/Q7-fig3": "IG-PH-1P-2311/Q7-fig2",
                # the printed variable resistor, in a blank space the size of the paper's (make_answer_space.py), so the
                # circuit drawn round it in (a)(i) is there to add the voltmeter to in (a)(ii)
                "IG-PH-1P-2101-R/Q12-fig2": "IG-PH-1P-2101-R/Q12-space"}


def no_twice(t, own):
    """An earlier part's text without a picture this part shows itself (it is drawn on there)."""
    return re.sub(r"\n{3,}", "\n\n", re.sub(r"\[\[fig:[^\]]*\]\]", lambda m: "" if m.group(0) in own else m.group(0), t)).strip()


def clean(t, owner=None):
    """Text without figure markers, except a picture we have: its own paragraph [[fig:<paper>/<id>|<width>|<alt>]]
    (width in CSS px = the paper's printed size, roughly: crops are 216 dpi)."""
    figs = {f["id"]: f for f in (owner or {}).get("figures", [])}

    def fig(m):
        f = figs.get(m.group(1))
        if not f or typed_table(f, owner) or not has_pic(owner["id"], f):
            return ""
        k = paper_of(owner["id"]) + "/" + f["id"]
        k = SAME_PICTURE.get(k, k)
        if k in DROP_PICTURE:
            return ""
        alt = re.sub(r"[|\]\[]", " ", f["label"]).strip()
        return "\n\n[[fig:%s|%d|%s]]\n\n" % (k, round(SIZES[k][0] / 2.25), alt)
    t = re.sub(r"\[\[fig:([^\]]*)\]\]", fig, t or "")
    return re.sub(r"\n{3,}", "\n\n", re.sub(r"[ \t]+\n", "\n", t)).strip()


def load():
    rows = {r["part_id"]: r for r in csv.DictReader(open(P("data/exam/parts_index.csv"), encoding="utf-8"))}
    # second look at the unsure spec tags (data/exam/tag-checks.json): corrections replace the tag, the rest are confirmed
    tc = json.load(open(P("data/exam/tag-checks.json"), encoding="utf-8"))
    for i, c in tc["changed"].items():
        rows[i]["spec_primary"], rows[i]["unsure"] = c["spec"], "False"
    for i in tc["confirmed"]:
        rows[i]["unsure"] = "False"
    blocks, parts = {}, {}
    for f in sorted(os.listdir(P("data/exam/bank"))):
        if not f.endswith(".json"):
            continue
        d = json.load(open(P("data/exam/bank", f), encoding="utf-8"))
        assert not EMBARGO.search(d["paper_id"]), "embargoed paper in the repo: " + d["paper_id"]
        for i, b in enumerate(d["blocks"]):
            blocks[b["id"]] = b
            ORDER[b["id"]] = i
            BY_PAPER.setdefault(d["paper_id"], []).append(b)
        for i, p in enumerate(d["parts"]):
            ORDER[p["id"]] = i
            r = rows.get(p["id"])
            ALL_PARTS[p["id"]] = p
            if r and r["in_student_bank"] == "True":
                assert not EMBARGO.search(r["paper_id"]), p["id"]
                p["paper_id"] = d["paper_id"]
                parts[p["id"]] = p
    fixes(blocks, parts)
    notes(parts)
    emphasis(parts)
    underline(parts)
    return rows, blocks, parts


ALL_PARTS = {}
EMPHASIS = {k: v for k, v in json.load(open(P("data/exam/scheme-emphasis.json"), encoding="utf-8")).items() if not k.startswith("_")}
assert not any(re.search(r"-26\d\d", k) for k in EMPHASIS), "embargoed"


NOTES = {k: v for k, v in json.load(open(P("data/exam/scheme-notes.json"), encoding="utf-8")).items() if not k.startswith("_")}
assert not any(re.search(r"-26\d\d", k) for k in NOTES), "embargoed"


def notes(parts):
    """data/exam/scheme-notes.json (28 Dec): the reject and ignore notes in the original schemes' Notes column that the bank
    dropped, added to the part's rejected and accepted lists (each once)."""
    for pid, n in NOTES.items():
        p = parts.get(pid)
        if p is None:
            continue
        for k in ("accepted", "rejected"):
            l = p.get(k) or []
            if isinstance(l, str): l = [l]
            p[k] = list(l) + [x for x in n.get(k, []) if x not in l]


UNDERLINE = {k: v for k, v in json.load(open(P("data/exam/scheme-underline.json"), encoding="utf-8")).items() if not k.startswith("_")}
assert not any(re.search(r"-26\d\d", k) for k in UNDERLINE), "embargoed"


def underline(parts):
    """data/exam/scheme-underline.json (29 Dec): Pearson's underlining, as ++word++, on the line as emphasis() left it."""
    for pid, pairs in UNDERLINE.items():
        p = parts.get(pid)
        if p is None:
            continue
        for was, now in pairs:
            for k in ("ms", "accepted", "rejected"):
                l = p.get(k)
                if isinstance(l, list):
                    p[k] = [now if x == was else x for x in l]
                elif isinstance(l, str) and was in l:
                    p[k] = l.replace(was, now)


def emphasis(parts):
    """data/exam/scheme-emphasis.json (28 Dec): Pearson's bold key words, which the bank lost, put back as **word** on the same line
    wherever it is in ms, accepted or rejected (after part-fixes, which may have moved it). A line that no longer matches is skipped."""
    for pid, pairs in EMPHASIS.items():
        p = parts.get(pid)
        if p is None:
            continue
        for was, now in pairs:
            for k in ("ms", "accepted", "rejected"):
                l = p.get(k)
                if isinstance(l, list):
                    p[k] = [now if x == was else x for x in l]
                elif isinstance(l, str) and was in l:
                    p[k] = l.replace(was, now)


NEWNUM = {}
for _f in sorted(os.listdir(P("data/exam/new-numbers"))):
    if _f.endswith(".json"):
        NEWNUM.update({k: v for k, v in json.load(open(P("data/exam/new-numbers", _f), encoding="utf-8")).items() if not k.startswith("_")})
assert not any(re.search(r"-26\d\d", k) for k in NEWNUM), "embargoed"
NN_USED = set()
# parts versioned together because they share set-up numbers (question bank thread, 28 Dec): an earlier part shown beside
# a later one is shown as its own version with the same number. Other earlier parts keep their original numbers.
NN_TOGETHER = ["IG-PH-1P-2506-Q9c", "IG-PH-1P-2001-R-Q12b", "IG-PH-1P-2506-R-Q6", "IG-PH-2P-2206-Q3", "IG-PH-1P-2301-R-Q3b",
               "IG-PH-2P-2306-Q7b", "IG-PH-2P-2011-R-Q2", "IG-PH-1P-2411-Q2a"]


def new_numbers(p, rec, parts):
    """data/exam/new-numbers/ (28 Dec): "Attempt again" with slightly changed numbers. Each version's swaps are made in the
    part's set-up, question and the earlier parts it shows; its own scheme, answer and accepted list replace the part's. An
    earlier part's answer shown beside it is that part's own version with the same number (parts sharing numbers are
    versioned together), so a part whose swaps reach an earlier part with no versions gets none. A part the page doesn't
    mark by itself (show that, give the unit) still doesn't. On a version the page shows the version's rejected list only
    (none if it has none), and no examiners' comment where er_hide is set."""
    out, prev = [], earlier(p, parts)
    for k, v in enumerate(NEWNUM[p["id"]]["versions"]):
        stem, text, pv = rec["stem"], rec["text"], [dict(x) for x in rec["prev"]]
        for a, b in v["swap"]:
            n = stem.count(a) + text.count(a) + sum(x["text"].count(a) for x in pv)
            assert n == 1, f"new numbers {p['id']}: {a!r} is on the page {n} times"
            stem, text = stem.replace(a, b), text.replace(a, b)
            for x in pv: x["text"] = x["text"].replace(a, b)
        for x, q, x0 in zip(pv, prev, rec["prev"]):
            sib = NEWNUM.get(q["id"]) if any(p["id"].startswith(g) and q["id"].startswith(g) for g in NN_TOGETHER) else None
            if sib and len(sib["versions"]) > k:   # versioned together: the earlier part as its own version k shows it
                for a, b in sib["versions"][k]["swap"]:
                    x["text"] = x["text"].replace(a, b)
                sa = sib["versions"][k]["answer"]
                if x.get("ans"):
                    v0 = sa["v"][0]
                    m0 = re.match(r"([\d.]+) × 10\^(\d+)", x["ans"])
                    if m0:   # the original showed standard form: so does the version, to as many figures
                        d = len(m0.group(1).replace(".", "")) - 1
                        mt, ex = f"{float(v0):.{d}e}".split("e")
                        v0 = f"{mt} × 10^{int(ex)}"
                    x["ans"] = re.sub(r"^(\d+)(\d{3})$", r"\1 \2", v0).replace("e", " × 10^") + (" " + sa["u"] if sa.get("u") else "")
            elif x["text"] != x0["text"] or x.get("ans") and any(a in rec["stem"] for a, _ in v["swap"]):
                print("new numbers: no versions for", p["id"], "(its earlier part", q["id"], "has none)")
                return []
        ans = None
        if rec["ans"]:
            q = dict(p, ms=v["ms"], accepted=v.get("accepted", [x for x in rec["accepted"] if not re.search(r"\d", x)]))
            ans = ans_more(q, {"v": list(v["answer"]["v"]), "u": v["answer"].get("u", ""), "by": "script"})
            ans.update({k2: x for k2, x in rec["ans"].items() if k2 not in ("v", "u", "r", "rr", "by", "checked", "pt")})   # ecf and the like
        out.append({"stem": stem, "text": text, "ms": split_points(v["ms"]), "ans": ans, "prev": pv,
                    # the part's own list may quote the old numbers (notes put back from the schemes): only lines with none
                    "accepted": v.get("accepted", [x for x in rec["accepted"] if not re.search(r"\d", x)]), "rejected": v.get("rejected", []),
                    "erh": bool(v.get("er_hide"))})
    NN_USED.add(p["id"])
    return out


FIXES = {k: v for k, v in json.load(open(P("data/exam/part-fixes.json"), encoding="utf-8")).items() if not k.startswith("_")}
DROP_PICTURE = set()   # "<paper>/<figure>": a picture whose words the bank also types out (shown once, typed)


def fixes(blocks, parts):
    """data/exam/part-fixes.json, by hand (25 Dec): schemes rewritten as tickable points, set-ups added from the
    paper's own earlier words, pictures or stems shown twice dropped. Every fix lifts a hold, so a fixed part never
    stays in held-back.json."""
    for pid, f in FIXES.items():
        assert pid not in HELD, "fixed and still held back: " + pid
        p = parts.get(pid)
        if p is None:
            continue
        if "ms" in f:
            p["ms"] = list(f["ms"])
        if "accepted" in f:
            p["accepted"] = list(f["accepted"])
        if "note_last" in f:
            assert p["ms"][-1].lower().startswith(f["note_last"].lower()), pid
            p["ms"][-1] = PT.sub("", p["ms"][-1]).rstrip()
        p["needs"] = list(p["needs"]) + f.get("needs", [])
        if "stem_from" in f:
            src = ALL_PARTS[f["stem_from"]["part"]]
            paras = [x for x in src["text"].split("\n") if x.strip()]   # its lines: sentences and pictures
            b = {"id": pid + "-setup", "text": "\n\n".join(paras[i] for i in f["stem_from"]["paras"]),
                 "figures": src.get("figures", []), "loc": src.get("loc")}
            blocks[b["id"]] = b
            ORDER[b["id"]] = ORDER.get(src["id"], 0)
            p["needs"].insert(0, {"block": b["id"], "use": "set-up from " + src["id"]})
        if "text_pre" in f:
            p["text"] = f["text_pre"] + "\n\n" + p["text"]
        if "text_add" in f:
            t = p["text"].split("\n\n")
            k = 2 if "text_pre" in f else 1
            p["text"] = "\n\n".join(t[:k] + [f["text_add"]] + t[k:])
        if "earlier" in f:
            EARLIER.setdefault(pid, {}).update(f["earlier"])
        for g in f.get("drop_figs", []):
            DROP_PICTURE.add(paper_of(pid) + "/" + g)
        if "draw_here" in f:   # the earlier part's picture, shown in this part to draw on (it carries that drawing)
            src = ALL_PARTS[f["draw_here"]["part"]]
            p["figures"] = list(p.get("figures") or []) + [g for g in src["figures"] if g["id"] == f["draw_here"]["fig"]]
            p["text"] = p["text"] + "\n\n[[fig:" + f["draw_here"]["fig"] + "]]"
            p["draw_here"] = SAME_PICTURE.get(paper_of(pid) + "/" + f["draw_here"]["fig"], "").split("/")[-1] or f["draw_here"]["fig"]
        if "space" in f:   # the paper's own blank answer space, made by make_answer_space.py, so it can be drawn in on screen
            p["figures"] = list(p.get("figures") or []) + [{"id": f["space"]["fig"], "label": f["space"]["alt"], "as_text": "no"}]
            p["text"] = p["text"] + "\n\n[[fig:" + f["space"]["fig"] + "]]"
        p["drop_stems"] = f.get("drop_stems", [])
        p["draw_too"] = bool(f.get("draw"))


EARLIER = {k: v for k, v in json.load(open(P("data/exam/earlier-answers.json"), encoding="utf-8")).items() if not k.startswith("_")}


ORDER = {}   # part or block id -> its place in its paper (the bank lists both in paper order)


LBL = re.compile(r"-Q(\d+)([a-h]?)((?:viii|vii|vi|iv|v|ix|x|iii|ii|i)?)(?:-stem)?$")


def own_stems(p, blocks):
    """The stems this part sits under: those the bank lists, plus every stem of its own question above it
    (Q4's and Q4b's for Q4biv), so a sub-part never shows without the set-up it builds on."""
    out = [blocks[n["block"]] for n in p["needs"] if n.get("block") in blocks and n["block"] not in p.get("drop_stems", [])]
    m = LBL.search(p["id"])
    if m:
        paper = p["id"][:m.start()]
        for b in BY_PAPER.get(paper, []):
            k = LBL.search(b["id"])
            if k and k.group(1) == m.group(1) and (not k.group(2) or k.group(2) == m.group(2)) \
                    and (not k.group(3) or (k.group(2) == m.group(2) and k.group(3) == m.group(3))) and b not in out \
                    and b["id"] not in p.get("drop_stems", []):
                out.append(b)
    return out


BY_PAPER = {}


def earlier(p, parts):
    """The earlier parts whose answers this part uses. A part listed as needing itself, or a part that comes
    after it in the paper, is a bank slip: ignored."""
    out = []
    for n in p["needs"]:
        if "part" in n and n["part"] != p["id"] and n["part"] in parts and ORDER.get(n["part"], 0) < ORDER.get(p["id"], 0) \
                and parts[n["part"]] not in out:
            out.append(parts[n["part"]])
    return out


DRAWN = ("draw or sketch", "label a diagram", "complete a table")


def own_drawn(p, parts):
    """The earlier parts the student drew, plotted or filled in whose answers aren't shown."""
    return [q for q in earlier(p, parts) if q["tags"].get("response_format") in DRAWN and not EARLIER.get(p["id"], {}).get(q["id"])]


def draws_on_screen(p, parts):
    """The part builds on a graph plotted, a line or a ray drawn on a picture in an earlier part: the page shows that
    earlier question and the student draws it there with the pen, point and line tools (25 Dec)."""
    d = own_drawn(p, parts)
    return bool(d) and all(q["tags"].get("response_format") != "complete a table" for q in d) and p["id"] not in NOT_ON_SCREEN


# parts whose earlier drawing has no picture to be drawn on (a table filled in); 2101-R Q12(a)(ii) now has one
NOT_ON_SCREEN = set()


def needs_own_drawing(p, parts):
    """True if the part builds on something the student drew, plotted or filled in on an earlier part
    (a graph, a normal, a table) whose answer isn't shown and can't be drawn on the page either."""
    return bool(own_drawn(p, parts)) and not draws_on_screen(p, parts)


def typed_table(fig, owner):
    """A table the bank has typed out as text straight after its [[fig:]] marker: no picture needed."""
    return fig["as_text"] == "yes" and re.search(r"\[\[fig:" + re.escape(fig["id"]) + r"\]\]\s*\n\s*\|", owner["text"]) is not None


def pictures(p, blocks, parts, seen=None):
    """Every (owner id, figure) the part needs a picture of: its own, its stems', and those of earlier parts it uses."""
    seen = seen if seen is not None else set()
    if p["id"] in seen:
        return []
    seen.add(p["id"])
    owners = [p] + own_stems(p, blocks)
    out = [(o["id"], f) for o in owners for f in o["figures"] if not typed_table(f, o) and not has_pic(o["id"], f)]
    for q in earlier(p, parts):
        out += pictures(q, blocks, parts, seen)
    return out


HELD = {k: v for k, v in json.load(open(P("data/exam/held-back.json"), encoding="utf-8")).items() if not k.startswith("_")}


# a part measured on its picture (an angle, a wavelength, a diameter): the page puts the ruler and protractor beside it,
# at the paper's real size (25 Dec: these were held back until the single questions had the tools as well)
MEASURES = re.compile(r"\b(?:[Mm]easure|[Uu]se a (?:ruler|protractor)|[Dd]etermine)\b[^.?]*\b(?:angle|wavelength|diameter|length|distance)", re.S)


def measures(p):
    return bool(MEASURES.search(p["text"] or "")) and not re.match(r"\s*(Name|State the name)", p["text"] or "", re.I)




WRITE_AND_DRAW = re.compile(r"drawing|oscilloscope")   # held reasons that still need paper (written and drawn, or a doubled picture)


def why_not(p, blocks, parts):
    """None if the part can be served now, else the reason it can't."""
    if p["id"] in HELD:
        return "held back by hand"
    if reachable(split_points(p["ms"])) < int(p["marks"]):
        return "full marks can't be ticked"
    if not p["mcq_key"] and scheme_fault(split_points(p["ms"]), int(p["marks"])):
        return "mark scheme can't be ticked fairly"
    if pictures(p, blocks, parts):
        return "figure"
    if earlier(p, parts) and not all(q["id"] in EARLIER.get(p["id"], {}) for q in earlier(p, parts)):
        return "uses an earlier answer"
    if needs_own_drawing(p, parts):
        return "uses the student's own drawing"
    return None


def keywords(slug):
    """Key words per mark-scheme point (data/exam/keywords/<topic>.json), drafted for John to check."""
    f = P("data/exam/keywords", slug + ".json")
    return json.load(open(f, encoding="utf-8")) if os.path.exists(f) else None


def answers(slug):
    """Final answers for calculation parts that mark themselves (data/exam/answers/<topic>.json)."""
    f = P("data/exam/answers", slug + ".json")
    return json.load(open(f, encoding="utf-8")) if os.path.exists(f) else {}



# ---- more of what the scheme accepts (fresh review, 26 Dec: "accept" lines were ignored, so 21.7 was marked wrong
# while the card printed "Also accepted: 21.7") and which mark point is the evaluation
ACC_SKIP = re.compile(r"ecf|\bPOT\b|power[- ]of[- ]ten|scores?\b|\bmarks?\b|\bMP\d|seen|working|symbol|substitut|route|method|ignore|reject|"
                      r"for no\b|incorrect|^\s*-\s*1\b|\bif\b|unit changed|\bsf\b|s\.f|\bdp\b|d\.p|fraction|expression|=|independent|alternative|via\b|"
                      r"\bfor\b|using|\bfrom\b|\bwith\b|divide|\bby\b|\+|\d\s*:\s*\d|\d\s*/\s*\d|use of|giv(?:es|ing)|million|thousand|billion", re.I)
NUM = r"(?<![\w.^])(\d*\.\d{3}(?:[ \u00a0]\d{3})+|\d{1,3}(?:[ \u00a0]\d{3})+(?:\.\d+)?|\d*\.?\d+)(?:\.{2,}|…)?(?:\s*[x×]\s*10\s*\^\s*\(?([-−–]?\d+)\)?|e([-+]?\d+))?"
UNIT_AFTER = re.compile(r"\s*\(?\s*([A-Za-zΩμ°%][A-Za-zΩμ°/\^\d ]{0,8}?)\s*\)?\s*(?=$|[,;]|\s(?:or|and|condoned?|however)\b)")
PRE = {"k": 1e3, "M": 1e6, "G": 1e9, "m": 1e-3, "μ": 1e-6, "n": 1e-9, "c": 1e-2}


def _num(m):
    v = float(m.group(1).replace(" ", "").replace("\u00a0", "")) * 10 ** int((m.group(2) or m.group(3) or "0").replace("−", "-").replace("–", "-"))
    return v


def _fmt(v):
    return ("%.6g" % v).replace("e+0", "e").replace("e+", "e").replace("e-0", "e-")


def _factor(unit, want):
    """what a value in `unit` is multiplied by to be in `want`; None if not the same quantity"""
    n = lambda u: re.sub(r"\s+", "", u.replace("ohms", "Ω").replace("ohm", "Ω").replace("²", "^2"))
    unit, want = n(unit), n(want)
    if not unit or unit == want or unit.lower() == want.lower() and not re.search(r"[mMpP]", unit): return 1.0
    for a, b, f in ((unit, want, 1), (want, unit, -1)):
        if len(a) > 1 and a[0] in PRE and a[1:] == b: return PRE[a[0]] ** f
        if len(a) > 1 and len(b) > 1 and a[0] in PRE and b[0] in PRE and a[1:] == b[1:]: return (PRE[a[0]] / PRE[b[0]]) ** f
    return None


def _half(t):
    """half a unit in the last place of a number as written ("0.11" -> 0.005)"""
    t = re.split(r"[x×e]", t)[0].strip().replace(" ", "").replace("\u00a0", "").rstrip(".…")
    if "." in t: return 0.5 * 10 ** -len(t.split(".")[1])
    z = len(t) - len(t.rstrip("0"))   # "rounds to 140": 2 significant figures, so 135 to 145
    return 0.5 * 10 ** z


def ans_more(p, a):
    if not a: return a
    a = dict(a); vs, rr = list(a.get("v") or []), [list(r) for r in a.get("rr") or []]
    u = a.get("u") or ""
    for item in [x for y in p.get("accepted") or [] for x in y.split(";")]:
        it = item.replace("\\times", "×").replace("$", "").replace("^{", "^").replace("}", "")
        it = re.sub(r"(\d)\.?\(\d+[.…]*\)|(?<=\d)\(\.\d+\)", r"\1", it)   # "575.(499...)", "4.76(9)", "2(.0)"
        it = re.sub(r"\(\s*[-+−]\s*\)|(?<![\^\w)])[−–-](?=\s*\d)", "", it)   # signs are ignored, as the schemes do
        it = re.sub(r"\(\s*[A-Za-zΩ%/^ \d]{1,8}\s*\)", "", it).strip()   # "(A)", "(ohm)"
        it = re.sub(r"\s*\(?\b(?:for|with|using|if)\s+g\s*=\s*9\.81?(?:\s*(?:/|or|,)\s*9\.81?)*\s*(?:N/kg)?\)?\s*$", "", it)   # "4800, 4846 for g = 9.8/9.81": answers all the same
        rnd = re.search(r"round(?:s|ing)? to|correctly rounded", it, re.I)
        if rnd: it = re.split(r"\be\.?g\.?\b", it)[0]   # "rounds to 140, e.g. 142": the examples are inside it
        if ACC_SKIP.search(it) and not rnd: continue
        nums = list(re.finditer(NUM, it))
        if not nums: continue
        # a unit written after the numbers must be the scheme's, or one a prefix away
        um = UNIT_AFTER.match(it[nums[-1].end():]); unit = um.group(1).strip() if um else ""
        if unit.lower() in ("or", "and", "to", "condone", "condoned", "however", "rounded", "etc", "e.g"): unit = ""
        if unit == "%" and u != "%": continue
        f = _factor(unit, u) if unit else 1.0
        if f is None: continue
        vals = [_num(m) * f for m in nums]
        rng = re.search(NUM + r"\s*[A-Za-zΩ%]*\s*(?:to|-|–|and)\s*" + NUM, it)
        if rnd and len(vals) >= 2 and re.search(r"\bto\b.*\bto\b", it):   # "answers rounding to 6.3 to 6.8"
            h = _half(nums[0].group(0)) * f; rr.append([_fmt(vals[0] - h), _fmt(vals[1] + h)])
        elif rnd:   # "any value that would round to 0.11 or 0.12"
            for m, v in zip(nums, vals): h = _half(m.group(0)) * f * (10 ** int((m.group(2) or m.group(3) or "0").replace("−", "-"))); rr.append([_fmt(v - h), _fmt(v + h)])
        elif rng and len(vals) == 2 and re.search(r"\d\s*[A-Za-zΩ%]*\s*(?:to|–|-|and)\s*\d", it) and (" to " in it or "between" in it or re.search(r"\d\s*[-–]\s*\d", it)):
            lo, hi = sorted(vals); rr.append([_fmt(lo), _fmt(hi)])
        else:
            for m, v in zip(nums, vals):
                plain = m.group(1).replace(" ", "").replace("\u00a0", "")
                if _fmt(v) not in vs and plain not in vs: vs.append(plain if f == 1 and not (m.group(2) or m.group(3)) else _fmt(v))
    # "allow answers that round to 1.2" written on the evaluation point itself
    ms0 = split_points(p["ms"]) if isinstance(p["ms"], str) else p["ms"]
    for line in ms0:
        if not re.search(r"evaluat|^\s*(?:speed|answer)\b", line, re.I) or re.search(r"scores|ecf:", line, re.I): continue
        for m in re.finditer(r"(?:answers?|values?|anything)\s+(?:that\s+)?(?:would\s+)?round(?:s|ing)?\s+to\s+" + NUM + r"(?:\s+or\s+" + NUM + r")?", line, re.I):
            for g in (1, 4):
                if not m.group(g): continue
                t = m.group(g); e = m.group(g + 1) or m.group(g + 2) or "0"; v = float(t.replace(" ", "")) * 10 ** int(e.replace("−", "-"))
                h = _half(t) * 10 ** int(e.replace("−", "-")); rr.append([_fmt(v - h), _fmt(v + h)])
    a["v"] = vs
    if rr: a["rr"] = rr
    # the evaluation point, where the last mark point is for significant figures, a unit or a conversion
    ms = split_points(p["ms"]) if isinstance(p["ms"], str) else p["ms"]
    pts = [i for i, m in enumerate(ms) if re.search(r"(?:^|[^\d.])\([1-9]\)\s*$", m)]
    if pts and not re.search(r"evaluat", ms[pts[-1]], re.I) and re.search(r"\bs\.?f\b|significant|decimal place|\bd\.?p\b", ms[pts[-1]], re.I):
        ev = [i for i in pts[:-1] if re.search(r"evaluat|answer", ms[i], re.I)] or pts[-2:-1]
        if ev: a["pt"] = ev[-1]
    return a


ANS_CHECKED = json.load(open(P("data/exam/answers/_checked.json"), encoding="utf-8"))["parts"]


def checked(pid, a):
    """the second check's corrections (data/exam/answers/_checked.json): values and ranges added or taken away"""
    c = ANS_CHECKED.get(pid)
    if not a or not c: return a
    a = dict(a); a["v"] = [v for v in a["v"] if v not in c.get("remove_v", [])] + [v for v in c.get("add_v", []) if v not in a["v"]]
    bad = [[float(x) for x in r] for r in c.get("remove_range", [])]
    rr = [r for r in a.get("rr", []) if [float(x) for x in r] not in bad]
    if c.get("add_range"): rr.append(c["add_range"])
    if a.get("r") and [float(x) for x in a["r"]] in bad: del a["r"]
    if rr: a["rr"] = rr
    elif "rr" in a: del a["rr"]
    return a

BLANK = re.compile(r"^[ \t]*(?:_{2,}|=[ \t]*_{2,}|\[answer lines\]|\d[ \t]+_{2,})[ \t]*$", re.M)
ANSLINE = re.compile(r"^[^\n]{0,80}=[ \t]*_{2,}[^\n]*$", re.M)


def reflow(t):
    """A few bank texts (June 2025 Paper 1P) lost their line breaks: put each sentence of the question, the
    instruction and the answer line back on lines of their own."""
    out = []
    for para in t.split("\n\n"):
        if "\n" not in para and not para.lstrip().startswith(("|", "[[")):
            if len(para) > 80:
                para = re.sub(r"(?<=[a-z0-9)%°][.?])\s+(?=[A-Z\[])", "\n\n", para)
            para = re.sub(r"(?<=[.?])[ \t]+([^.?\n]{1,60}=\s*_{2,}[^\n]*)$", r"\n\1", para)
        out.append(para)
    return "\n\n".join(out)


def unblank(t, answer_lines=False):
    """Drop the paper's empty answer lines ("____", "= ____", "1 ____", "[answer lines]"); with answer_lines,
    also lines such as "mean force = ____ N" (for earlier parts, whose answer lines are never filled in here)."""
    t = BLANK.sub("", reflow(t))
    t = re.sub(r"^\(table heading: ([^()\n]+)\)$", r"\1", t, flags=re.M)   # a bank note: keep the heading, drop the wrapper
    # a bank note for a heading over several columns ("(The Test 1 to Test 3 columns are headed '...'.)") goes
    # back into the table as a grouped heading, which the page draws over those columns
    m = re.search(r"\n*\(The (.+?) to .+? columns are headed '([^']+)'\.\)", t)
    if m:
        t = t.replace(m.group(0), "").replace("| " + m.group(1) + " |", "| " + m.group(2) + ": " + m.group(1) + " |", 1)
    if answer_lines:
        t = ANSLINE.sub("", t)
    return re.sub(r"\n{3,}", "\n\n", t).strip()


PT = re.compile(r"(?<![\d.])\(([1-9])\)\s*$")   # "(1)" after a space, never "0.59(2)"


def split_points(ms):
    """Scheme lines as tickable points: a line holding several "(1)" points is split into one line per point, and
    an "any two from:" lead-in goes on its own line (a note, never ticked)."""
    out = []
    for m in ms:
        m = re.sub(r"^\s*((?:any|max(?:imum)?)\b[^:]{0,30}?from:?)\s*(?=\S.*[^\d.]\(\d\)\s*$)", r"\1\n", m, flags=re.I)
        for line in m.split("\n"):
            if len(re.findall(r"(?<![\d.])\([1-9]\)", line)) > 1:
                out += [x.strip(" ;|,") for x in re.split(r"(?<=[^\d.]\([1-9]\))\s*[;|,]?\s*(?=\S)", line) if x.strip(" ;|,")]
            elif re.match(r"\s*e\.?g\.?\b", line, re.I):
                out.append(PT.sub("", line).rstrip())   # a worked example, never a mark point
            else:
                # "... (1) (mark independently)" / "... (1); ignore units": the mark goes last, where the page looks for it
                # (also "... (1) [-1 for POT error]" and "... (1) (ECF from (c)(i))", 25 Dec)
                out.append(re.sub(r"(?<![\d.])\s*\((\d)\)\s*((?:(?:\[[^\]]*\]|\((?:[^()]|\([^()]*\))*\))\s*)+|[;,]\s*[^()]*?\s*)$", r" \2 (\1)", line).replace("  ", " ").replace(" ;", ";").replace(" ,", ","))
    return out


def reachable(ms):
    """The most marks ticking every point can give (lines without "(n)" are notes, unless no line has one)."""
    pts = [int(PT.search(m).group(1)) for m in ms if PT.search(m)]
    return sum(pts) if pts else len(ms)


WRITTEN = ("describe", "explain", "suggest", "state", "give", "discuss", "evaluate", "justify", "comment", "comment on", "name")


def on_paper(p, text):
    """Answered by drawing, plotting, ticking a table or labelling ("I've drawn it on paper", then self-mark),
    including a calculation that needs a tangent or line drawn on the graph first; never a written answer."""
    cmd = p["tags"].get("command_word", "").lower()
    if re.search(r"\b(?:[Dd]raw(?:ing)?|[Uu]se) (?:a |the )?(?:tangent|curve|line|straight line)\b", text):
        return True
    if cmd in WRITTEN:
        return False
    return p["tags"].get("response_format") in DRAWN or p["tags"].get("question_type") == "sketch or draw" \
        or cmd in ("draw", "circle", "plot", "sketch", "label")


def dedupe(t, stems):
    """Drop a paragraph of the part's own text that its stem already says word for word."""
    seen = {x.strip() for st in stems for x in st.split("\n\n") if x.strip()}
    return "\n\n".join(x for x in t.split("\n\n") if x.strip() not in seen) or t


def scheme_fault(ms, marks):
    """True when ticking the scheme wouldn't be fair: a note from the bank's extraction in the scheme, one point
    worth every mark beside other points (an examiner's note ending in the total), or a single all-or-nothing
    point for a part worth 2 or more marks (partial marks can't be claimed)."""
    if any(re.search(r"not in extracted|not legible|extracted MS|MS grid", m, re.I) for m in ms):
        return True
    if any(PT.search(m) and not re.sub(r"\(\d\)|\W", "", m) for m in ms):   # a bare "(1)"
        return True
    w = [int(PT.search(m).group(1)) for m in ms if PT.search(m)]
    if not w:   # no "(1)" points at all: rows would be ticked as guesses at what earns a mark
        return True
    if marks >= 2 and len(w) >= 2 and any(x >= marks for x in w):
        return True
    return marks >= 2 and len(w) == 1


def kw_record(p, kw):
    """Key words per (split) scheme line, each a list of accepted forms ("V = IR | R = V / I"). Lines that
    split_points breaks up keep their words on the piece that is the mark point; notes get none."""
    calc = p["tags"].get("question_type") == "calculation"
    if kw is None or (p["id"] not in kw and not calc):
        return None
    out = []
    for i, line in enumerate(p["ms"]):
        words = [k.split(" | ") for k in kw.get(p["id"], {}).get(str(i), [])] if not calc else []
        pieces = split_points([line])
        pts = [j for j, x in enumerate(pieces) if re.search(r"(?:^|[^\d.])\(([1-9])\)\s*$", x)] or [len(pieces) - 1]
        out += [words if j == pts[0] else [] for j in range(len(pieces))]
    return out if len(out) == len(split_points(p["ms"])) else [[] for _ in split_points(p["ms"])]


JOIN = {k: v for k, v in json.load(open(P("data/exam/join-lines.json"), encoding="utf-8")).items() if not k.startswith("_")}
NEEDS = {k: v for k, v in json.load(open(P("data/exam/also-needs.json"), encoding="utf-8")).items() if not k.startswith("_")}


def also(p, star):
    """Other key ideas a part needs, for a test on only what has been covered in school: the bank's second tag, and also-needs.json."""
    s = SPEC2STAR.get(p["tags"].get("spec_secondary") or "")
    l = sorted(set(NEEDS.get(p["id"], []) + ([s["id"]] if s else [])) - {star})
    assert all(x in STAR_BY_ID for x in l), f"also-needs.json: no such star in {p['id']}"
    return {"also": l} if l else {}


def part_record(p, r, blocks, star, kw=None, ans=None, parts=None):
    prev = earlier(p, parts or {})
    need_blocks = []
    for q in prev + [p]:   # the earlier parts' stems first, then this part's own (each stem once)
        for b in own_stems(q, blocks):
            if b not in need_blocks:
                need_blocks.append(b)
    need_blocks.sort(key=lambda b: ORDER[b["id"]])   # in paper order: the question's stem before a sub-part's
    opts, text = [], p["text"]
    if p["mcq_key"]:
        lines = text.rstrip().split("\n")
        while lines:   # the options are the last lines: "A alpha" or "- A alpha"
            m = re.match(r"^(?:-\s*)?(?:\*\*)?([A-D])(?:\*\*)?\.?\s+(.+)$", lines[-1].strip())   # "A. alpha" in the Nov 2025 bank
            if m:
                opts.insert(0, [m.group(1), "" if m.group(2).strip() == m.group(1) else m.group(2)]); lines.pop()   # "A A": a letter on the diagram
            elif not lines[-1].strip():
                lines.pop()
            else:
                break
        text = "\n".join(lines)
        if [o[0] for o in opts] != list("ABCD"):
            # options shown in a picture (diagrams lettered A to D) or a table with rows A to D: the buttons carry the
            # letters only. Trailing bare letters and extraction notes such as "A, B, C, D (four diagrams ...)" go.
            # Checked by eye on 22 Dec: every such picture shows the letters A to D.
            lines = text.rstrip().split("\n")
            while lines and (not lines[-1].strip() or re.match(r"^\s*(?:\*\*)?[A-D](?:\*\*)?\s*$", lines[-1])
                             or re.match(r"^\s*A, B, C, D\b", lines[-1])):
                lines.pop()
            text = "\n".join(lines)
            stem_figs = any("[[fig:" in (b.get("text") or "") for b in need_blocks)
            table = all(re.search(r"^\|\s*%s\s*\|" % L, text, re.M) for L in "ABCD")
            if not ("[[fig:" in text or stem_figs or table):
                return None   # options nowhere on screen: can't be served
            opts = [[L, ""] for L in "ABCD"]
    er = p.get("er") or {}
    return {
        "id": p["id"], "star": star, "spec": r["spec_primary"].replace("4PH1:", "P"),
        "paper": paper_name(p["paper_id"]), "pp": re.match(r"IG-PH-(\dP)", p["paper_id"]).group(1),
        "label": p["label"], "marks": int(p["marks"]),
        "cmd": p["tags"].get("command_word", ""), "type": p["tags"].get("question_type", ""),
        "stem": unblank("\n\n".join(clean(b["text"], b) for b in need_blocks if clean(b["text"], b)), True),
        "text": dedupe(unblank(clean(text, p)), [clean(b["text"], b) for b in need_blocks]), "opts": opts, "key": p["mcq_key"],
        # earlier parts this one uses: their question (answer line dropped when the answer is shown) and the scheme's answer
        "prev": [{"label": q["label"], "text": no_twice(unblank(clean(q["text"], q), True), clean(text, p)),
                  "ans": EARLIER[p["id"]][q["id"]]} for q in prev],
        "ms": split_points(p["ms"]),
        # answered by drawing, plotting, ticking a table or labelling: "I've drawn it on paper", then self-mark
        "onpaper": on_paper(p, text) and p["id"] not in JOIN, "meas": measures(p), "draws": (draws_on_screen(p, parts or {}) or bool(p.get("draw_too"))) and p["id"] not in JOIN,
        # "join the boxes": lines snap from dot to dot on the paper's own picture and the website marks them (join-lines.json)
        **({"join": {k: v for k, v in JOIN[p["id"]].items()}} if p["id"] in JOIN else {}), "accepted": p.get("accepted") or [], "rejected": p.get("rejected") or [],
        "po": bool(STAR_BY_ID[star].get("route")),   # Physics-only star: 4PH1 route only
        # key words are written per line of the scheme as printed: a part whose lines were split keeps none
        "kw": kw_record(p, kw),
        "ans": checked(p["id"], ans_more(p, (ans or {}).get(p["id"]))),
        "sk": SKILLS.get(p["id"], []),
        **({"groups": GROUPS[p["id"]]} if p["id"] in GROUPS else {}),
        "cause": {L: c for L, c in CAUSES.get(p["id"], {}).items() if L != p["mcq_key"]},   # wrong option letter -> cause   # core skill points it tests (the other project's uncapped tags)
        "er": {"comment": er.get("comment", ""), "band": er.get("band", ""), "errors": [e["text"] for e in er.get("errors", [])]},
        **also(p, star),
        **({"d": DIFFICULTY[p["id"]]} if p["id"] in DIFFICULTY else {}),
    }


def main(topics):
    rows, blocks, parts = load()
    # every released part's core skill points, for any page that counts exam results towards the four skills
    with open(P("mockups/lightkeeper/part-skills.js"), "w", encoding="utf-8") as f:
        f.write("/* generated by tools/topic/gen_exam.py from data/exam/skill-tags/skill-tags.csv (released papers only):\n"
                "   exam part id -> the core skill points (S1.1 to S4.9) it tests. Results saved with a part id count towards these. */\n"
                "window.COSMOS_PART_SKILLS=" + json.dumps({i: SKILLS[i] for i in sorted(SKILLS) if i in parts}, separators=(",", ":")) + ";\n")
    KW = {t: keywords(TOPICS[t]) for t in TOPICS}
    AUTO = {k: v for k, v in answers("_auto").items() if not k.startswith("_") and k in parts}   # read from the schemes by tools/topic/extract_answers.py
    ANS = {t: {**AUTO, **answers(TOPICS[t])} for t in TOPICS}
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
        reason = why_not(p, blocks, parts)
        if reason:
            c[reason] += 1
            continue
        c["ready now"] += 1
        if p["mcq_key"]:
            c["multiple choice"] += 1
        if p["tags"].get("question_type") == "calculation":
            c["calculation"] += 1
        rec = part_record(p, r, blocks, s["id"], KW.get(s["t"]), ANS[s["t"]], parts)
        if rec is not None and p["id"] in NEWNUM:
            rec["nn"] = new_numbers(p, rec, parts)
        if rec is None:
            c["ready now"] -= 1; c["figure"] += 1
            if p["mcq_key"]: c["multiple choice"] -= 1
            continue
        if rec["draws"] and "[[fig:" not in " ".join([rec["stem"], rec["text"]] + [q["text"] for q in rec["prev"]]):
            c["ready now"] -= 1; c["uses the student's own drawing"] += 1   # nothing on the page to draw on
            if p["mcq_key"]: c["multiple choice"] -= 1
            continue
        if TOPICS[s["t"]] in topics:
            out[s["t"]].append(rec)

    cols = ["released", "ready now", "figure", "uses an earlier answer", "uses the student's own drawing", "held back by hand", "needs a ruler or protractor on the printed page", "full marks can't be ticked", "mark scheme can't be ticked fairly", "paper 1P", "paper 2P", "multiple choice", "calculation", "tag unsure", "marks"]
    with open(P("data/exam/parts-per-star.csv"), "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f)
        w.writerow(["topic", "star", "star name"] + cols)
        for s in STARS:
            w.writerow([TOPICS[s["t"]], s["id"], s["n"]] + [per[s["id"]][k] for k in cols])

    write_figures(rows, blocks, parts)

    for t, lst in out.items():
        order = {s["id"]: i for i, s in enumerate(STARS)}
        lst.sort(key=lambda x: (order[x["star"]], x["paper"], x["label"]))
        slug = TOPICS[t]
        dst = P("mockups/lightkeeper/topic", slug + "-exam.js")
        info = {st["id"]: {"parts": per[st["id"]]["released"], "marks": per[st["id"]]["marks"], "papers": len(papers[st["id"]])}
                for st in STARS if st["t"] == t}
        open(dst, "w", encoding="utf-8").write(
            f"/* generated by tools/topic/gen_exam.py from data/exam (released papers only) */\nwindow.COSMOS_EXAM=" + json.dumps(lst, ensure_ascii=False) + ";\n"
            # a core skill run (#go/S1.10) is named after its skill topic, e.g. "Rearranging" (student website thread, 26 Dec)
            + "window.COSMOS_SKILL_NAMES=" + json.dumps(SKILL_NAMES, ensure_ascii=False) + ";\n"
            "/* released parts per star (all, with or without figures) */\nwindow.COSMOS_EXAM_INFO=" + json.dumps(info) + ";\n")
        c = collections.Counter(x["star"] for x in lst)
        print(f"{slug}: {len(lst)} parts {dict(c)}")

    # WHOLE PAST PAPERS (John, 24 Dec: "entire past papers"; coordinator: parts the website can't mark are answered on paper
    # and the student ticks the scheme): topic/papers/<paper id>.js, every part of the paper in order. A part not ready on
    # the website gets onpaper: true and its reason (why). Embargoed papers never reach here (load() refuses them).
    if len(out) == len(TOPICS):
        ready = {x["id"]: x for lst in out.values() for x in lst}
        os.makedirs(P("mockups/lightkeeper/topic/papers"), exist_ok=True)
        whole = collections.defaultdict(list)
        for pid, p in parts.items():
            whole[p["paper_id"]].append(p)
        listing = []
        for paper, ps in sorted(whole.items()):
            assert not EMBARGO.search(paper)
            ps.sort(key=lambda q: ORDER[q["id"]])
            recs = []
            # for the printed copy (topic/paper.html#print): each set-up text once, just before the first part that
            # follows it, and every part's own words with its answer lines; a picture we don't hold makes the paper
            # not printable as a whole one
            at = lambda o: (o["loc"][0]["page"], o["loc"][0]["y0"]) if o.get("loc") else (0, 0)   # blocks and parts are listed apart: place by page and height
            pblocks = sorted([b for b in blocks.values() if b["id"].startswith(paper + "-Q")], key=at)
            missing, last = [], (-1, -1)
            def ptext(o):
                for f in o.get("figures", []):
                    if not typed_table(f, o) and not has_pic(o["id"], f) and f["id"] not in missing:
                        missing.append(f["id"])
                return clean(reflow(o.get("text") or ""), o)
            for p in ps:
                r = rows[p["id"]]; s = SPEC2STAR.get(r["spec_primary"])
                if p["id"] in ready:
                    rec = dict(ready[p["id"]])
                else:
                    try:
                        rec = part_record(p, r, blocks, s["id"] if s else "", KW.get(s["t"]) if s else None, ANS[s["t"]] if s else {}, {})
                    except Exception:
                        rec = None
                    built = rec
                    if rec is None:   # a picture we don't have: the question's words only, the picture is on the printed paper
                        rec = {"id": p["id"], "star": s["id"] if s else "", "spec": r["spec_primary"].replace("4PH1:", "P"), "paper": paper_name(paper),
                               "pp": re.match(r"IG-PH-(\dP)", paper).group(1), "label": p["label"], "marks": int(p["marks"]), "cmd": p["tags"].get("command_word", ""),
                               "type": p["tags"].get("question_type", ""), "stem": "", "text": re.sub(r"\[\[fig:[^\]]*\]\]", "", p["text"] or "").strip(),
                               "opts": [], "key": "", "prev": [], "ms": split_points(p["ms"]), "accepted": [], "rejected": [], "po": False, "kw": None, "ans": None, "sk": SKILLS.get(p["id"], []), "cause": {},
                               "er": {"comment": "", "band": "", "errors": []}, **({"d": DIFFICULTY[p["id"]]} if p["id"] in DIFFICULTY else {})}
                    why = why_not(p, blocks, parts) or "figure"
                    # a written part held back is still written in a box here:
                    # on the whole paper the set-up is above it, and it is self-marked anyway (the check, 24 Dec: the
                    # Antares part said "Answer on paper")
                    # (review, 24 Dec: the same for every written part the website can't mark itself, such as a
                    # scheme that can't be ticked or a missing picture: it is self-marked on the whole paper either way)
                    typed = not on_paper(p, p["text"] or "") and not p["mcq_key"] and not (built and built.get("onpaper")) \
                        and not WRITE_AND_DRAW.search(HELD.get(p["id"], ""))
                    rec["onpaper"] = not typed; rec["opts"] = rec["opts"] if typed and rec.get("key") else []; rec["key"] = rec["key"] if typed else ""; rec["ans"] = None
                    rec["why"] = why
                rec["prev"] = []   # earlier parts are above it on the paper; their answers are never given
                rec["print"] = {"pre": [ptext(bl) for bl in pblocks if last < at(bl) <= at(p)], "text": ptext(p)}
                if p.get("draw_here"):   # printed once, in the earlier part, as the paper does
                    rec["print"]["text"] = re.sub(r"\s*\[\[fig:[^\]]*/" + re.escape(p["draw_here"]) + r"\|[^\]]*\]\]", "", rec["print"]["text"]).strip()
                last = at(p)
                recs.append(rec)
            total = sum(x["marks"] for x in recs)
            qs = []
            for x in recs:
                q = re.sub(r"(Q\d+).*", r"\1", x["id"])
                if q not in qs: qs.append(q)
            # parts typed on the picture instead (on-figure.js) are not on paper
            onfig = set(re.findall(r'"(IG-PH-[^"]+)"\s*:', open(P("mockups/lightkeeper/topic/on-figure.js"), encoding="utf-8").read()))
            d = {"id": paper, "name": paper_name(paper), "marks": total, "qs": qs, "onpaper": sum(1 for x in recs if x.get("onpaper") and x["id"] not in onfig), "missing": missing}
            topics = [0] * 8   # marks from each of the eight topics (the first number of the spec point), for the sheet on Past papers
            for x in recs: topics[int(re.match(r"P(\d)", x["spec"]).group(1)) - 1] += x["marks"]
            listing.append({**d, "topics": topics})
            open(P("mockups/lightkeeper/topic/papers", paper + ".js"), "w", encoding="utf-8").write(
                "/* generated by tools/topic/gen_exam.py: the whole released paper, every part in order (parts the website can't mark: onpaper) */\n"
                "window.COSMOS_WHOLE=" + json.dumps(d) + ";\nwindow.COSMOS_EXAM=" + json.dumps([{k: v for k, v in x.items() if k != "nn"} for x in recs], ensure_ascii=False) + ";\n")   # Attempt again is on single questions only
        WHOLE_LIST = listing   # goes into exam-index.js below
        print("whole papers:", len(listing), "· parts on paper:", sum(d["onpaper"] for d in listing))

    # small index for pages that list questions without loading every topic (the student site's Exams page):
    # topic -> key idea or core skill point -> [questions on the 4PH1 route, on the 4SD0 route]
    if len(out) == len(TOPICS):
        idx = {}
        for t, lst in out.items():
            d = idx.setdefault(t, {})
            for x in lst:
                da = x["pp"] != "2P" and not x["po"]
                for k in [x["star"]] + x["sk"]:
                    c = d.setdefault(k, [0, 0]); c[0] += 1; c[1] += da
        # "_test": marks a made test can draw on, per route (test-maker.js: whole questions of 3+ marks, parts
        # answered on paper left out, and parts that need a missing earlier part)
        onfig = set(re.findall(r'"(IG-PH-[^"]+)"\s*:', open(P("mockups/lightkeeper/topic/on-figure.js"), encoding="utf-8").read()))
        # "_types": the same for a test of one type of question (test-maker.js isType): long answers = written answers of 4+ marks
        written = re.compile(r"^(extended response|explanation|explanation \(1 to 4 marks\)|experimental method|deduce and conclude)$")
        def is_type(x, ty):
            return not ty or (x["type"] == "calculation" if ty == "calc" else x["marks"] >= 4 and bool(written.match(x["type"] or "")))
        for t, lst in out.items():
            types = {}
            for ty in (None, "long", "calc"):
                av = [0, 0]; sets = {}
                for r, keep_route in ((0, lambda x: True), (1, lambda x: x["pp"] != "2P" and not x["po"])):
                    by = {}
                    for x in lst:
                        if keep_route(x): by.setdefault(re.sub(r"(Q\d+).*", r"\1", x["id"]), []).append(x)
                    for ps in by.values():
                        keep = [x for x in ps if is_type(x, ty) and not ((x.get("onpaper") if x.get("onpaper") is not None else x["type"] == "sketch or draw") and x["id"] not in onfig)]
                        while True:
                            have = {x["label"] for x in keep}
                            k2 = [x for x in keep if all(e.get("label") in have for e in x.get("prev") or [])]
                            if len(k2) == len(keep): break
                            keep = k2
                        m = sum(x["marks"] for x in keep)
                        if m >= (2 if ty else 3):
                            av[r] += m
                            # "_sets": the same marks, by every key idea the question's parts need, for a test on only what has been covered
                            sets.setdefault(" ".join(sorted({s for x in keep for s in [x["star"]] + x.get("also", [])})), [0, 0])[r] += m
                if ty: types[ty] = {"_test": av, "_sets": sets}
                else: idx[t]["_test"] = av; idx[t]["_sets"] = sets
            idx[t]["_types"] = types
        open(P("mockups/lightkeeper/topic/exam-index.js"), "w", encoding="utf-8").write(
            "/* generated by tools/topic/gen_exam.py: questions ready on the website, per topic number, key idea and core skill point,\n"
            "   as [4PH1 route, 4SD0 route], and the whole released papers sat on the website (topic/paper.html?id=<id>).\n"
            "   Read by the student site's Exams page. */\nwindow.COSMOS_EXAM_INDEX=" + json.dumps(idx, separators=(",", ":"), sort_keys=True) + ";\n"
            "window.COSMOS_WHOLE_PAPERS=" + json.dumps(WHOLE_LIST) + ";\n")

    assert all(i in parts for i in NEEDS), "also-needs.json: no such part"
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


def write_figures(rows, blocks, parts):
    """data/exam/figures-needed.csv: one row per missing picture, with every part waiting for it.
    "unlocks" = parts that become servable once this picture alone arrives (no other picture missing)."""
    need = collections.defaultdict(list)   # (paper, figure id) -> [part ids]
    figs = {}
    for pid, p in parts.items():
        for owner, f in pictures(p, blocks, parts):
            k = (p["paper_id"], f["id"])
            figs[k] = (owner, f)
            if pid not in need[k]:
                need[k].append(pid)
    alone = collections.Counter()
    for pid, p in parts.items():
        ks = {(p["paper_id"], f["id"]) for _, f in pictures(p, blocks, parts)}
        if len(ks) == 1:
            alone[ks.pop()] += 1
    with open(P("data/exam/figures-needed.csv"), "w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["paper", "figure", "page", "box (x0 y0 x1 y1, PDF points)", "kind", "what it shows", "in", "topics", "stars",
                    "parts waiting", "unlocks on its own", "picture", "part ids"])
        for (paper, fid), (owner, f) in sorted(figs.items()):
            ids = need[(paper, fid)]
            st = sorted({SPEC2STAR[rows[i]["spec_primary"]]["id"] for i in ids if rows[i]["spec_primary"] in SPEC2STAR}, key=lambda x: int(x[1:]))
            tp = sorted({TOPICS[STAR_BY_ID[x]["t"]] for x in st})
            w.writerow([paper, fid, f["page"], " ".join(str(round(v)) for v in f["box"]), f["kind"], f["label"],
                        owner.replace(paper + "-", ""), " ".join(tp), " ".join(st), len(ids), alone[(paper, fid)], crop_state(paper, fid), " ".join(ids)])
    print(f"figures-needed.csv: {len(figs)} pictures, {len({i for v in need.values() for i in v})} parts waiting")


if __name__ == "__main__":
    bad = [a for a in sys.argv[1:] if a not in SLUG2T]
    assert not bad, f"unknown topic {bad}; use {sorted(SLUG2T)}"
    main(set(sys.argv[1:]))
    if set(sys.argv[1:]) == set(SLUG2T):
        print("new-number parts not on any topic page:", sorted(set(NEWNUM) - NN_USED) or "none")
