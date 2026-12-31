"""Write every text-only question (bank, labs' own, core) as Markdown batches for outside checking."""
# Steps: start a server on mockups/lightkeeper (port 8765), run node tools/questions/outside-check/extract.js (labs and core, writes /tmp/qx/live.json), then python3 tools/questions/outside-check/make_batches.py.
import json, glob, re, random, os, sys, collections, zipfile, shutil
ROOT = "/home/user/revision-hub"; OUT = os.environ.get("QOUT", "/mnt/project-files/question-check/")
_t = open(ROOT + "/mockups/lightkeeper/stars.js").read(); _t = _t[_t.index("["):]
STARS = {s["id"]: s for s in json.JSONDecoder().raw_decode(_t)[0]}
TOPIC = {1: "Forces", 2: "Electricity", 3: "Waves", 4: "Energy", 5: "Matter", 6: "Magnetism", 7: "Radioactivity", 8: "Astrophysics"}
FILEOF = {"forces": 1, "electricity": 2, "waves": 3, "energy": 4, "matter": 5, "magnetism": 6, "radioactivity": 7, "astrophysics": 8}
LV = {1: "1 (easier)", 2: "2 (medium)", 3: "3 (harder)"}
L = "ABCDEFGHIJ"
left = collections.defaultdict(list)
KEY = {}; CUR = []     # topic -> codes left out (need a picture)

def an(m):
    v = m.group(2)
    return ("an " if re.match(r"(?i)[aeiou]|8|11\b|18\b|1[18]\d\d\b", v) and not re.match(r"(?i)u[nr]i|eu|one", v) else "a ") + v
def fill(s, v):
    if s is None: return ""
    s = str(s)
    s = re.sub(r"\b(a|A) \{(\w+)\}", lambda m: (m.group(1) + ("n" if re.match(r"(?i)[aeiou]|8|11\b|18\b", str(v.get(m.group(2), "x"))) else "") + " {" + m.group(2) + "}"), s)
    return re.sub(r"\{(\w+)\}", lambda m: str(v.get(m.group(1), m.group(0))), s)
def shuf(code, n):
    o = list(range(n)); random.Random(code).shuffle(o); return o
def md(s):
    return str(s).replace("\n", "  \n")

# ---------------- bank ----------------
def bank_entry(it, ans):
    v = (it.get("variants") or [{}])[0]; F = lambda s: fill(s, v); out = []
    t = it["type"]; nv = len(it.get("variants") or [])
    head = "### %s\n*%s · key idea: %s (%s) · %s · level %s%s*" % (it["id"], TOPIC[STARS[it["star"]]["t"]], STARS[it["star"]]["n"], it["spec"], t,
            LV.get(it["level"], it["level"]), " · Physics only (4PH1)" if it.get("route") == "4PH1" else "")
    out.append(head)
    if nv > 1: out.append("*Some numbers or names change: %d versions. Version 1 is shown.*" % nv)
    out.append(md(F(it["stem"])))
    def opts(op, key, pick=None, keep=False):
        order = list(range(len(op))) if keep else shuf(key, len(op)); res = []; right = []
        for j, i in enumerate(order):
            o = op[i]; res.append("- %s. %s" % (L[j], md(F(o["t"]))))
            if o.get("ok"): right.append(L[j])
        txt = "\n".join(res)
        CUR.append({"k": "opts", "map": {L[j]: i for j, i in enumerate(order)}, "right": right})
        if ans:
            txt += "\n\n**Answer:** " + ", ".join(right)
            w = ["  - %s: %s" % (L[j], md(F(op[i]["why"]))) for j, i in enumerate(order) if not op[i].get("ok") and op[i].get("why")]
            if w: txt += "\n\n**Feedback on wrong options:**\n" + "\n".join(w)
        return txt
    if t in ("mcq", "multi"):
        if t == "multi" and "hoose" not in it["stem"]: out.append("*Choose %s.*" % ("all that apply" if it.get("pick") == "all" else it.get("pick", "two")))
        out.append(opts(it["options"], it["id"]))
    elif t == "columns":
        for k, c in enumerate(it["columns"]):
            out.append("**Column %d: %s**\n\n%s" % (k + 1, md(F(c["q"])), opts(c["options"], it["id"] + "|".join(sorted(o["t"] for o in c["options"])), keep=it.get("scale"))))
    elif t == "twotier":
        out.append("**Part 1: %s**\n\n%s" % (md(F(it["tier1"]["q"])), opts(it["tier1"]["options"], it["id"] + "1")))
        out.append("**Part 2: %s**\n\n%s" % (md(F(it["tier2"]["q"])), opts(it["tier2"]["options"], it["id"] + "2")))
    elif t == "spot":
        out.append("**In which line was the error made?**\n\n" + "\n".join("%d. %s" % (i + 1, F(x)) for i, x in enumerate(it["lines"])))
        CUR.append({"k": "line", "right": it["wrong"] + 1})
        if ans: out.append("**Answer:** line %d%s" % (it["wrong"] + 1, (("; line %d carries the error on" % (it["carried"][0] + 1)) if len(it["carried"]) == 1 else ("; lines %s carry the error on" % ", ".join(str(c + 1) for c in it["carried"]))) if it.get("carried") else ""))
        out.append("**Then: %s**\n\n%s" % (md(F(it["fix"]["q"])), opts(it["fix"]["options"], it["id"] + "f")))
    elif t == "order":
        st = it["statements"]; order = shuf(it["id"], len(st))
        out.append("**Put these in order.**\n\n" + "\n".join("- %s. %s" % (L[j], md(F(st[i]["t"]))) for j, i in enumerate(order)))
        CUR.append({"k": "order", "right": [L[order.index(i)] for i in range(len(st))]})
        if ans: out.append("**Answer:** " + ", ".join(L[order.index(i)] for i in range(len(st))))
    elif t == "numeric":
        un = it.get("unit") or {}; ask = un.get("ask"); u = F(un.get("show", "")) if not ask else F((un.get("accept") or (un.get("accept_map") or {}).get(str(v.get(un.get("accept_from"), "")), [""]) or [""])[0])
        CUR.append({"k": "num", "right": v.get("answer"), "unit": u if ask else ""})
        out.append("*Type a number%s.*" % (" and its unit" if ask else (" (unit shown: %s)" % u) if u else ""))
        if ans:
            a = v.get("answer"); out.append("**Answer:** %s %s%s" % (a, u, " (either sign accepted)" if it.get("either_sign") else ""))
            out.append("*Marking: within 0.5%%%s.*" % (" or ±%s" % it["tol"] if it.get("tol") else ""))
    elif t == "nuclide":
        CUR.append({"k": "nuclide", "right": v.get("answer")})
        out.append("*Type the top and bottom numbers of the symbol %s.*" % F(it.get("symbol")))
        if ans: a = v.get("answer", {}); out.append("**Answer:** top (mass number) %s, bottom (atomic number) %s" % (a.get("A"), a.get("Z")))
    elif t == "typed":
        CUR.append({"k": "typed", "right": (it.get("model") or (it.get("accept") or [""])[0])})
        if it.get("answer_hint"): out.append("*Typed answer: %s.*" % F(it["answer_hint"]))
        if ans:
            if it.get("model"): out.append("**Model answer:** " + md(F(it["model"])))
            if it.get("accept"): out.append("**Accepted answers:** " + "; ".join(F(x) for x in it["accept"]))
            if it.get("reject"): out.append("**Refused answers:** " + "; ".join(F(x) for x in it["reject"]))
            if it.get("accept_if"): out.append("**Also marked right if it has all the words of one group:** " + "; ".join(" + ".join(g) for g in it["accept_if"]))
            if it.get("reject_words"): out.append("**...unless it has any of these words:** " + ", ".join(it["reject_words"]))
    else:
        out.append("*(type %s)*" % t)
    if ans and it.get("feedback"): out.append("**Feedback shown:**  \n" + md(F(it["feedback"])))
    return "\n\n".join(out)

bank = collections.defaultdict(lambda: collections.defaultdict(list))
for f in sorted(glob.glob(ROOT + "/data/questions/*.json")):
    d = json.load(open(f)); items = d["items"] if isinstance(d, dict) else d
    for it in items:
        if "sample" in (it.get("use") or []): continue
        tp = STARS[it["star"]]["t"]
        if it.get("graph"): left[TOPIC[tp]].append(it["id"]); continue
        bank[tp][it["star"]].append(it)

# ---------------- labs and core ----------------
R = json.load(open("/tmp/qx/live.json"))
SCREEN = re.compile(r"(?i)\b(press|drag|slider|click|tap|move the|look at|watch|run it|the bar|shown|on the (graph|chart|screen|diagram|picture)|this (graph|diagram|picture|trace)|marked|below|above|the graph|the diagram|the picture|reading|readings|record|plot|put the|set the|turn|switch|choose a|pick a|here|bars?|shows?|meter|dial|track|table|labelled|(?-i:(at|from|to|between|point) [A-Z]))\b")
def lab_part(p, ans, key):
    out = []
    if p.get("q"): out.append(md(p["q"]))
    if p.get("sub"): out.append("*" + md(p["sub"]) + "*")
    a = p["a"]
    if a["type"] == "mc":
        o = a["o"]; order = shuf(key, len(o))
        CUR.append({"k": "opts", "right": [L[j] for j, i in enumerate(order) if o[i]["ok"]]})
        out.append("\n".join("- %s. %s" % (L[j], o[i]["t"]) for j, i in enumerate(order)))
        if ans:
            out.append("**Answer:** " + ", ".join(L[j] for j, i in enumerate(order) if o[i]["ok"]))
            w = ["  - %s: %s" % (L[j], o[i]["why"]) for j, i in enumerate(order) if not o[i]["ok"] and o[i]["why"]]
            if w: out.append("**Feedback on wrong options:**\n" + "\n".join(w))
    elif a["type"] == "num":
        CUR.append({"k": "num", "right": a["v"], "tol": a.get("tol")})
        out.append("*Type a number%s.*" % ((" (%s, in %s)" % (a.get("label") or "answer", a["unit"])) if a.get("unit") else ""))
        if ans:
            out.append("**Answer:** %s %s" % (a["v"], a.get("unit", "")))
            if a.get("wv"): out.append("**Feedback for wrong numbers:** " + "; ".join("%s → %s" % (k, re.sub("<[^>]+>", "", v)) for k, v in a["wv"].items()))
    elif a["type"] == "dd":
        if a["mode"] == "tick":
            c = a["cards"]; out.append("*Tick every correct statement.*\n\n" + "\n".join("- %s. %s" % (L[j], x["t"]) for j, x in enumerate(c)))
            CUR.append({"k": "opts", "right": [L[j] for j, x in enumerate(c) if x.get("ok")]})
            if ans: out.append("**Answer:** " + ", ".join(L[j] for j, x in enumerate(c) if x.get("ok")))
        elif a["mode"] == "word" and a.get("typed"):
            out.append("*Sentence:* " + a["text"] + "\n\n*Type the missing word or words in each gap.*")
            CUR.append({"k": "gaps", "right": a["gaps"]})
            if ans: out.append("**Answer:** " + "; ".join("gap %d → %s" % (i + 1, " or ".join(g)) for i, g in enumerate(a["gaps"])))
        else:
            c = a["cards"]; CUR.append({"k": "match", "right": {x["t"]: x["z"] for x in c}})
            if a["mode"] == "word": out.append("*Sentence:* " + a["text"] + "\n\n*Put a card in each gap. Some cards are not used.*")
            out.append("*Cards:* " + "; ".join(x["t"] for x in c) + ("\n\n*Boxes:* " + "; ".join(a["zones"]) if a["zones"] else ""))
            if ans: out.append("**Answer:** " + "; ".join("%s → %s" % (x["t"], x["z"] or "not used") for x in c))
    else:
        out.append("*(answer type %s)*" % a["type"])
    return out
LABMAP = collections.defaultdict(list)
for _m in re.finditer(r"(S\d+): \[([^\]]*)\]", open(ROOT + "/mockups/lightkeeper/sims/lab-map.js").read()):
    for _id in re.findall(r's\("(\w+)"', _m.group(2)): LABMAP[_id].append(_m.group(1))
def lab_entry(r, ans, versions):
    r = dict(r, stars=r["stars"] or LABMAP.get(r["sim"], []))
    star = ", ".join("%s %s" % (s, STARS[s]["n"]) for s in r["stars"] if s in STARS) or "-"
    out = ["### %s\n*%s Lab · %s · %s%s*" % (r["code"], r["lab"].capitalize(), r["simName"], r["part"], "" if star == "-" else " · key idea: " + star)]
    if versions > 1: out.append("*The numbers or words change: %d versions seen. One is shown.*" % versions)
    if r["part"].startswith("Learn"):
        if r.get("do"): out.append(md(r["do"]))
    for k, p in enumerate(r["parts"]):
        if len(r["parts"]) > 1: out.append("**Part %d**" % (k + 1))
        out += lab_part(p, ans, r["code"] + str(k))
    if ans:
        fb = r.get("ok") if r["part"].startswith("Learn") else "\n".join(p.get("why", "") for p in r["parts"] if p.get("why"))
        if fb: out.append("**Feedback shown:**  \n" + md(fb))
    return "\n\n".join(out)
def core_entry(r, ans, versions):
    c = r["rec"]; out = ["### %s\n*Core skills · %s · %s %s (%s) · %s*" % (r["code"], r["skill"], r["star"], r["starName"], r["point"], "typed number" if c["type"] == "num" else "choice")]
    if versions > 1: out.append("*The numbers or words change: %d versions seen. One is shown.*" % versions)
    out.append(md(c["stem"]))
    if c["figText"]: out.append(md(c["figText"]))
    if c["opts"]:
        order = shuf(r["code"], len(c["opts"]))
        CUR.append({"k": "opts", "right": [L[j] for j, i in enumerate(order) if c["opts"][i]["ok"]]})
        out.append("\n".join("- %s. %s" % (L[j], c["opts"][i]["t"]) for j, i in enumerate(order)))
        if ans:
            out.append("**Answer:** " + ", ".join(L[j] for j, i in enumerate(order) if c["opts"][i]["ok"]))
            w = ["  - %s: %s" % (L[j], c["opts"][i]["why"]) for j, i in enumerate(order) if c["opts"][i]["why"]]
            if w: out.append("**Reasons shown:**\n" + "\n".join(w))
    elif c["type"] == "num":
        CUR.append({"k": "num", "right": c["answer"]})
        out.append("*Type a number%s.*" % (" in " + c["unit"] if c["unit"] else ""))
        if ans: out.append("**Answer:** %s %s" % (c["answer"], c["unit"]))
    if ans and c["work"]: out.append("**Working shown:**  \n" + "  \n".join(c["work"]))
    if ans and c["say"]: out.append("**Feedback shown:** " + md(c["say"]))
    return "\n\n".join(out)

# group lab/core versions: a template with more than 6 versions is one question whose words or numbers change
labs = collections.defaultdict(lambda: collections.defaultdict(list)); core = collections.defaultdict(list)
groups = collections.defaultdict(list)
for r in R: groups[r["code"].rsplit(".", 1)[0] if re.search(r"\.\d+$", r["code"]) else r["code"]].append(r)
for base, rs in groups.items():
    reps = [(r, 1 + (1 if r.get("varies") else 0)) for r in rs] if len(rs) <= 6 else [(dict(rs[0], code=base), len(rs))]
    for r, n in reps:
        if r["src"] == "core":
            if "<svg" in r["rec"]["fig"] or "<canvas" in r["rec"]["fig"] or r["rec"]["type"] == "place": left["Core skills"].append(r["code"]); continue
            core[r["skill"]].append((r, n)); continue
        tp = FILEOF[r["lab"]]; text = (r.get("do") or "") + " " + " ".join(p.get("q", "") for p in r["parts"])
        need = any(p["kind"] == "sim" or p["a"]["type"] in ("goal", "nums", "none") or (p["a"]["type"] == "dd" and p["a"].get("mode") == "label" and not all(p["a"].get("zones") or [""])) or (p["a"]["type"] == "num" and p["a"].get("v") is None) for p in r["parts"]) or \
               (r["part"].startswith("Learn") and SCREEN.search(text)) or (r["part"] == "Check" and not all(p.get("plain") for p in r["parts"]) and SCREEN.search(text)) or \
               any(re.search(r"\?\s*$", p.get("q", "")) and re.search(r"marked \?|is \?", p.get("q", "")) for p in r["parts"])
        need = need or "FN⟪⟫" in json.dumps(r, ensure_ascii=False)
        if need: left[TOPIC[tp] + " lab"].append(r["code"]); continue
        labs[tp][r["sim"]].append((r, n))

# ---------------- prompts ----------------
RULES = """Rules we chose on purpose (do not report these as faults):
- The course is Pearson Edexcel International GCSE Physics 4PH1 (students aged 14 to 16). Questions marked "Physics only (4PH1)" are not taken by Double Award (4SD0) students.
- Students have Pearson's equation list, so equations are used, not recalled. Take g = 10 N/kg unless the question says otherwise.
- Typed numbers are marked right within 0.5% (3 significant figures). A unit is marked only when the question asks for one.
- Working is set out as formula, then numbers substituted, then rearranged, then the answer with its unit. Products inside a sum are bracketed: 0.5 + (6 × 0.05). A value of 0 (from rest, at rest, stationary) is always stated.
- Spot the error: the answer is the FIRST wrong line. Later lines that only carry that error on are listed as knock-on lines and are not separate errors. Students pick the line first and only then see the fix options, so the fix options can't give the line away.
- Wrong options are written to be the same length and shape as the right one, so that the answer can't be picked by its look. Easier, medium and harder versions of one question are separate questions on purpose, and so is the same idea asked in a different kind of question (a calculation and a Spot the error, say). Report only near-identical questions.
- Words: the force on a mass due to gravity is called "weight"; changes are "increases" and "decreases", never "goes up" or "goes down"; definitions use the mark schemes' wording (half-life uses activity).
- Marking is strict on purpose, so that students learn the exact words that score: a borderline wording is refused and the feedback teaches the phrase to use (for power, "energy transferred per second", not "in one second"). Anything Pearson's mark schemes accept must still be marked right: report a refused answer only if a mark scheme would credit it.
- Keep to IGCSE level: don't add university-level caveats.
- Some questions show "Version 1" of several: only the numbers or names change.
- Codes ending .1, .2 (such as L-forces-fall-C7.1 and C7.2) are two versions of one question that the website picks between at random, not two separate questions.
- Stored numbers such as 6.666666666666667 are the exact values the website marks against, not what students see.
- Typed answers are marked in this order: an answer on the refused list loses; an answer on the accepted list wins (small spelling slips allowed); any other answer wins only if it has every word of one accepted group and none of the "unless" words. So the "unless" words never refuse an answer that is on the accepted list. Words are compared after lower-casing and removing punctuation, so "won't" is "wont".
- Option letters are shuffled for students; the letters here are fixed for this check."""
P1 = """# Checking prompt, pass 1 (answer blind)

You are checking revision questions for the website of a physics teacher at a school. %s

This file has no answers. For every question:
1. Answer it as a strong student would.
2. Say how sure you are: high, medium or low.
3. Say whether the answer could be guessed without knowing the physics, from the question's wording or the look of the options (for example, the longest option, the odd one out, or words repeated from the question). If so, say how.

Reply with one line per question and nothing else, in exactly this form:

`CODE | your answer | high/medium/low | guessable: no` or `CODE | your answer | high/medium/low | guessable: yes, because ...`

How to write your answer:
- One option: its letter, e.g. `B`. Several options (choose two, choose all that apply, tick every correct statement): the letters, e.g. `A, C, D`.
- A number: the number and its unit, e.g. `2.5 s`.
- Typed words: the words, e.g. `It decreases`.
- A nuclear symbol: `top 14, bottom 6`.
- Put in order: the letters in order, e.g. `C, A, B, D`.
- Matching cards to boxes: `card → box` pairs separated by "; ".
- Spot the error: the line, then the fix, e.g. `line 3; B`.
- Several parts or columns: the answers in order, separated by "; ", e.g. `C; B`.

%s
"""
P2 = """# Checking prompt, pass 2 (check with answers)

You are checking revision questions for the website of a physics teacher at a school. %s

This file has the answers, feedback and marking. Check each question for:
1. **Accuracy:** is the physics right, and is the given answer right (work every number out yourself)?
2. **One right answer:** could a good student fairly argue for another option?
3. **Give-aways:** does the question give the answer away, or can it be inferred from the options?
4. **Clarity:** does a student know what to do after one read?
5. **Specification:** is it on the 4PH1 specification, in Pearson's terms?
6. **Fair marking:** would right answers in other words, units or rounding be accepted, and wrong ones refused?
7. **Feedback:** is it correct, and does it deal with the actual mistake?
8. **Worth asking:** right level, not trivial, not a near-repeat of another question in this file.
9. **Wrong options:** are they mistakes students really make?

Report ONLY real faults. Say nothing about questions that are fine. Reply with one line per fault, in exactly this form:

`CODE | wrong / unclear / could be better | the problem | the suggested fix`

If one fault is the same on several questions, list their codes together, separated by commas: `CODE, CODE, CODE | ...`.

"wrong" = the physics, answer or marking is incorrect. "unclear" = a student could misread it. "could be better" = it works but should improve. If you find no faults, reply `NONE`.

%s
"""

# ---------------- batches ----------------
def chunks(groups, size=80):
    """Keep each key idea whole where possible: start a new batch when adding the next key idea would pass size."""
    out, cur = [], []
    for g in groups:
        if cur and len(cur) + len(g) > size * 1.15: out.append(cur); cur = []
        while len(g) > size * 1.3: out.append(g[:size]); g = g[size:]
        cur += g
    if cur: out.append(cur)
    return out
batches = []   # (name, slug, list of render functions)
for tp in range(1, 9):
    gs = [[("bank", it) for it in bank[tp][s]] for s in sorted(bank[tp], key=lambda s: int(s[1:]))]
    cs = chunks(gs); n = len(cs)
    for i, c in enumerate(cs): batches.append(("%s questions %d of %d" % (TOPIC[tp], i + 1, n), "%d-%s-questions-%02d" % (tp, TOPIC[tp].lower(), i + 1), c))
    gs = [[("lab", x) for x in labs[tp][s]] for s in labs[tp]]
    cs = chunks(gs); n = len(cs)
    for i, c in enumerate(cs): batches.append(("%s lab %d of %d" % (TOPIC[tp], i + 1, n), "%d-%s-lab-%02d" % (tp, TOPIC[tp].lower(), i + 1), c))
# --extra: add batches only for core questions not yet in answer-key.json, leaving every existing file as it is
EXTRA = "--extra" in sys.argv
if EXTRA:
    OLDKEY = json.load(open(OUT + "answer-key.json"))
    for k in core: core[k] = [x for x in core[k] if x[0]["code"] not in OLDKEY]
    # --expand=CODE,CODE: a question shown above as one of many versions is listed version by version (codes CODE.vN)
    EXP = next((a.split("=", 1)[1].split(",") for a in sys.argv if a.startswith("--expand=")), [])
    for base in EXP:
        rs = groups[base]; assert len(rs) > 6, base
        for j, r in enumerate(rs): core[r["skill"]].append((dict(r, code="%s.v%d" % (base, j + 1)), 1))
    batches = []
gs = [[("core", x) for x in core[k]] for k in ["Calculations", "Data and graphs", "Practical skills", "Exam technique"]]
cs = chunks(gs); n = len(cs)
for i, c in enumerate(cs):
    if EXTRA: batches.append(("Core skills, extra %d of %d" % (i + 1, n), "9-core-skills-extra-%02d" % (i + 1), c))
    else: batches.append(("Core skills %d of %d" % (i + 1, n), "9-core-skills-%02d" % (i + 1), c))

def render(kind, x, ans):
    CUR.clear(); t = _render(kind, x, ans)
    if ans:
        code = x["id"] if kind == "bank" else x[0]["code"]
        KEY[code] = {"src": kind, "id": x["id"] if kind == "bank" else None, "type": x["type"] if kind == "bank" else None, "parts": list(CUR)}
    return t
def _render(kind, x, ans):
    if kind == "bank": return bank_entry(x, ans)
    if kind == "lab": return lab_entry(x[0], ans, x[1])
    return core_entry(x[0], ans, x[1])
for sub in ("with-answers", "without-answers"):
    if EXTRA: break
    if os.path.isdir(OUT + sub): shutil.rmtree(OUT + sub)
    os.makedirs(OUT + sub)
os.makedirs(OUT + "replies", exist_ok=True)
rows = []
for name, slug, items in batches:
    for sub, ans, P in (("with-answers", True, P2), ("without-answers", False, P1)):
        intro = "This file is \"%s\" (%d questions)." % (name, len(items))
        body = "\n\n---\n\n".join(render(k, x, ans) for k, x in items)
        open(OUT + sub + "/" + slug + ".md", "w").write((P % (intro, RULES)) + "\n---\n\n# Questions\n\n" + body + "\n")
    rows.append((name, slug, len(items)))
if EXTRA:
    assert not set(KEY) & set(OLDKEY); OLDKEY.update(KEY); KEY = OLDKEY
json.dump(KEY, open(OUT + "answer-key.json", "w"), ensure_ascii=False)
for sub in ("with-answers", "without-answers"):
    with zipfile.ZipFile(OUT + "question-check-" + sub + ".zip", "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(os.listdir(OUT + sub)): z.write(OUT + sub + "/" + f, sub + "/" + f)
if EXTRA:
    ck = open(OUT + "checklist.md").read().rstrip("\n").split("\n")
    t = next(j for j, l in enumerate(ck) if l.startswith("**") and "questions in" in l)
    m = re.match(r"\*\*(\d+) questions in (\d+) batches", ck[t])
    ck[t] = "**%d questions in %d batches.**" % (int(m.group(1)) + sum(r[2] for r in rows), int(m.group(2)) + len(rows))
    ck[t - 1:t - 1] = ["| %s | %s.md | %d | | |" % r for r in rows]
    open(OUT + "checklist.md", "w").write("\n".join(ck) + "\n"); print(rows); sys.exit()
ck = ["# Question check: batches", "",
      "Each batch has two files with the same name. The checking prompt is at the top of each file, so upload the file on its own.", "",
      "1. **Pass 1:** upload the file from without-answers. The checker answers every question blind.",
      "2. **Pass 2:** in a new chat, upload the file with the same name from with-answers. The checker reports faults only.",
      "3. Save each reply as a text file named with the checker first, the batch and the pass, e.g. `chatgpt 4-energy-questions-03 pass 1.txt`, in the replies folder beside this list.",
      "4. Ask Claude to compare the replies. Answers that differ from ours, questions that could be guessed and faults come back in one list, with anything two checkers found first.", "",
      "Rebuilding the files reshuffles option letters, so compare replies only against the files they were made from.", "",
      "| Batch | File | Questions | Pass 1 by | Pass 2 by |", "|---|---|---|---|---|"]
ck += ["| %s | %s.md | %d | | |" % r for r in rows]
tot = sum(r[2] for r in rows)
ck += ["", "**%d questions in %d batches.**" % (tot, len(rows)), "", "## Left out because they need a picture, graph or the simulation on screen", ""]
for k in sorted(left): ck.append("- **%s: %d.** %s" % (k, len(left[k]), ", ".join(left[k])))
open(OUT + "checklist.md", "w").write("\n".join(ck) + "\n")
print(tot, len(rows)); [print(r) for r in rows]; print({k: len(v) for k, v in left.items()})
