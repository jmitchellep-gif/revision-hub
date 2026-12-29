"""Shared helpers for every topic's Star check pool (used by build_topic.py).

A topic's questions live in tools/questions/topics/<topic>/*.py. Each content file is exec'd with these
helpers already defined, so it just calls mcq(...), typed(...), spot(...) and so on. Rules for writing them:
data/questions/README.md (John's rules) and the review method in docs/workstreams.md, strand 3.

Text markup: [[A|Z|X]] = stacked nuclide. {name} in any text is filled from the chosen variant.
"""
import json, os, csv
from collections import Counter
import re as _re


def fill(text, v):
    return _re.sub(r"\{(\w+)\}", lambda m: str(v.get(m.group(1), m.group(0))), text)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
items = []


CAUSES = ("knowledge", "application", "technique")
def o(t, ok=False, why="", sup=None, cause=None):
    """One option. why = feedback shown when this wrong option is picked. sup (two-part reasons only) = which part-1 answer it supports.
    cause (wrong options only, John 24 Dec): why picking it loses the mark, so the website can say so instead of asking the student:
    "knowledge" (didn't know the idea), "application" (knew it but couldn't use it here) or "technique" (exam technique: units,
    rounding, misreading). Leave it out when it could come from two causes."""
    d = {"t": t, "ok": ok, "why": why}
    if sup is not None:
        d["sup"] = sup
    if cause is not None:
        assert cause in CAUSES and not ok, (t, cause)
        d["cause"] = cause
    return d


def add(**k):
    k.setdefault("level", 1)
    k.setdefault("use", ["check", "fix"])
    k.setdefault("source", "original")
    items.append(k)


def _star(id):
    return id.split("-")[0]


def _extra(d, k):
    for key in ("not_with", "use", "band", "graph", "tol", "sf", "soundalike", "scale"):
        if key in k:
            d[key] = k.pop(key)
    d.update(k)
    return d


def mcq(id, spec, level, stem, options, fb, kt, **k):
    add(**_extra(dict(id=id, star=_star(id), spec=spec, type="mcq", level=level, stem=stem, options=options, feedback=fb, key_terms=kt), k))


def multi(id, spec, level, stem, options, fb, kt, pick="all", **k):
    """pick="all" = Choose all that apply (count hidden); pick=2 = Choose two."""
    add(**_extra(dict(id=id, star=_star(id), spec=spec, type="multi", pick=pick, level=level, stem=stem, options=options, feedback=fb, key_terms=kt), k))


def cols(id, spec, level, stem, columns, fb, kt, **k):
    """columns = [(column question, [options]), ...]; one pick per column, each marked on its own."""
    add(**_extra(dict(id=id, star=_star(id), spec=spec, type="columns", level=level, stem=stem,
                      columns=[{"q": q, "options": opts} for q, opts in columns], feedback=fb, key_terms=kt), k))


def typed(id, spec, level, stem, hint, accept, reject, right, wrong, fb, kt, rw=None, suggest=None, **k):
    """accept/reject: answer lists; right/wrong: extra test answers; rw: {rejected answer: why}; suggest: {sound-alike: accepted}."""
    t = {"right": right, "wrong": wrong}
    if suggest:
        t["suggest"] = suggest
    d = dict(id=id, star=_star(id), spec=spec, type="typed", level=level, stem=stem, answer_hint=hint, accept=accept,
             reject=reject, tests=t, feedback=fb, key_terms=kt)
    if rw:
        d["reject_why"] = rw
    add(**_extra(d, k))


def twotier(id, spec, level, stem, q1, opts1, q2, opts2, fb, kt, **k):
    """Part 2 shown only after part 1 is locked. Every part-2 option carries sup; at most half support the key."""
    add(**_extra(dict(id=id, star=_star(id), spec=spec, type="twotier", level=level, stem=stem,
                      tier1={"q": q1, "options": opts1}, tier2={"q": q2, "options": opts2}, feedback=fb, key_terms=kt), k))


def spot(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None, keep_values=False, practice=False, **k):
    """Spot the error. wrong = 0-based index of the line where the error was FIRST made; carried = later knock-on lines.
    practice=True: Spot the error practice set only (never in a Star check)."""
    d = dict(id=id, star=_star(id), spec=spec, type="spot", level=level, stem="Spot the error. " + stem, lines=lines, wrong=wrong,
             fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if practice:   # Spot the error worked answers join the Star checks (John, 23 Dec: no separate section)
        d["use"] = ["check", "fix", "practice"]
    if carried:
        d["carried"] = carried
    if keep_values:
        d["keep_values"] = True
    add(**_extra(d, k))


def numeric(id, spec, level, stem, unit, variants, fb, kt, wrong_from=(), **k):
    """unit: text shown after the box, or a dict {ask: True, accept: [...]} when the student must type the unit.
    variants: dicts of values, each with a precomputed answer. wrong_from: expressions of common wrong methods (test script checks none marks right)."""
    u = unit if isinstance(unit, dict) else {"show": unit}
    add(**_extra(dict(id=id, star=_star(id), spec=spec, type="numeric", level=level, stem=stem, unit=u, variants=variants,
                      feedback=fb, key_terms=kt, tests={"wrong_from": list(wrong_from)}), k))


def split(item_id, band, notes=("easier numbers", "medium numbers", "harder numbers"), levels=(1, 2, 3)):
    """Turn one templated item into easier (a), medium (b) and harder (c) questions; band(v) gives 0, 1 or 2 per variant."""
    i = next(k for k, it in enumerate(items) if it["id"] == item_id)
    it = items.pop(i)
    new = []
    for k, suffix in enumerate("abc"):
        vs = [v for v in it["variants"] if band(v) == k]
        assert len(vs) >= 3, (item_id, suffix, len(vs))
        new.append(dict(json.loads(json.dumps(it)), id=item_id + suffix, level=levels[k], band=notes[k], variants=vs))
    items[i:i] = new


def check(stars):
    """Structural rules the build enforces (the test script checks marking and option patterns)."""
    ids = [i["id"] for i in items]
    assert len(ids) == len(set(ids)), [x for x, n in Counter(ids).items() if n > 1]
    for it in items:
        assert it["star"] in stars, (it["id"], "unknown star")
        assert it["spec"] in stars[it["star"]]["spec"], (it["id"], it["spec"], "spec point not in this star")
        assert it["level"] in (1, 2, 3), it["id"]
        if it["type"] in ("mcq", "multi"):
            n_ok = sum(1 for x in it["options"] if x["ok"])
            assert n_ok == it.get("pick", 1) or (it.get("pick") == "all" and n_ok >= 1), it["id"]
            for x in it["options"]:
                assert x["ok"] or x["why"], (it["id"], x["t"])
        g = it.get("graph")
        if g and g.get("kind") == "line":   # a graph students read: every point on the grid, whole number of labelled steps
            for v in (it.get("variants") or [{}]):
                gg = json.loads(fill(json.dumps(g), v))
                for k in ("xlabel", "ylabel", "xmax", "ymax", "xstep", "ystep", "lines"):
                    assert k in gg, (it["id"], "line graph needs " + k)
                xm, ym = float(gg["xmax"]), float(gg["ymax"])
                assert abs(xm / float(gg["xstep"]) - round(xm / float(gg["xstep"]))) < 1e-9 and abs(ym / float(gg["ystep"]) - round(ym / float(gg["ystep"]))) < 1e-9, (it["id"], "axis max must be whole steps")
                assert 1 <= len(gg["lines"]) <= 2 and (len(gg["lines"]) == 1 or all(l.get("label") for l in gg["lines"])), (it["id"], "one line, or two labelled lines")
                for l in gg["lines"]:
                    for x, y in l["pts"]:
                        assert 0 <= float(x) <= xm and 0 <= float(y) <= ym, (it["id"], "graph point off the axes", x, y)
        if it["type"] == "twotier":
            for tier in ("tier1", "tier2"):
                assert sum(1 for x in it[tier]["options"] if x["ok"]) == 1, it["id"]
                for x in it[tier]["options"]:
                    assert x["ok"] or x["why"], (it["id"], x["t"])
            sups = [x.get("sup") for x in it["tier2"]["options"]]
            key1 = next(x["t"] for x in it["tier1"]["options"] if x["ok"])
            assert all(sups), (it["id"], "every reason needs sup")
            assert sups.count(key1) * 2 <= len(sups), (it["id"], "most reasons point to the right part-1 answer")
            assert len(set(sups)) >= 2, (it["id"], "all reasons point the same way")
        if it["type"] == "columns":
            for col in it["columns"]:
                assert sum(1 for x in col["options"] if x["ok"]) == 1, it["id"]
                for x in col["options"]:
                    assert x["ok"] or x["why"], (it["id"], x["t"])
        if it["type"] == "spot":
            assert sum(1 for x in it["fix"]["options"] if x["ok"]) == 1, it["id"]
            for x in it["fix"]["options"]:
                assert x["ok"] or x["why"], (it["id"], x["t"])
            assert 0 <= it["wrong"] < len(it["lines"]), it["id"]
            assert all(c > it["wrong"] for c in it.get("carried", [])), it["id"]
            if it.get("carried") and not it.pop("keep_values", False):
                # the next line already holds "= answer", so a correction replaces only this line
                for x in it["fix"]["options"]:
                    if x["t"].count("=") >= 2:
                        x["t"] = x["t"].rsplit(" = ", 1)[0]
            it.pop("keep_values", None)
        if it["type"] == "typed":
            for k in (it.get("reject_why") or {}):
                assert k in it["reject"], (it["id"], k)
        if it["type"] == "numeric":
            for vv in it["variants"]:
                a = vv["answer"]
                if isinstance(a, float) and a.is_integer():
                    vv["answer"] = int(a)
        for fam in it.get("not_with", []):
            assert any(i["id"].rstrip("abc") == fam for i in items), (it["id"], "not_with names no question", fam)


def _same_figures(it):
    """A reading like 4.0 shows as "4" once filled in, beside "6.5" in the same set. Where a stem number's versions
    have decimals, it is shown through a text copy (<name>_t) with the same number of decimal places."""
    vs = it.get("variants") or []
    for k in sorted(set(_re.findall(r"\{(\w+)\}", it.get("stem", "")))):
        vals = [v.get(k) for v in vs]
        if not all(isinstance(x, (int, float)) and not isinstance(x, bool) for x in vals):
            continue
        if not any(isinstance(x, float) and x.is_integer() for x in vals):
            continue
        dp = max((len(repr(x).split(".")[1]) for x in vals if isinstance(x, float) and not x.is_integer()), default=0)
        if not dp:
            continue
        for v in vs:
            v[k + "_t"] = ("%%.%df" % dp) % v[k] if isinstance(v[k], float) else str(v[k])
        it["stem"] = it["stem"].replace("{%s}" % k, "{%s_t}" % k)


def write(topic_key, topic_name, stars, prefix, version="1", tmp_suffix=None):
    """Sort, check and write data/questions/<topic>.json and mockups/lightkeeper/questions/<topic>-data.js."""
    check(stars)
    items.sort(key=lambda i: (int(i["star"][1:]), int(i["spec"].split(".")[1]), i["id"]))
    spec = {}
    with open(os.path.join(ROOT, "data/master-spec-points.csv"), encoding="utf-8-sig") as f:
        for r in csv.DictReader(f):
            if r["Hub ID"].startswith(prefix):
                spec[r["Hub ID"]] = {"key_idea": r["Key idea"], "official": r["Official statement"],
                                     "physics_only": r["In Double Award (4SD0)"].strip().lower() != "yes"}
    for it in items:
        _same_figures(it)
        if spec.get(it["spec"], {}).get("physics_only"):
            it["route"] = "4PH1"   # Physics-only: never shown on the Double Award (4SD0) route
    out = {
        "topic": topic_name, "spec": spec, "version": version, "stars": stars, "items": items,
        "rules": {
            "check_length": "first Star check 10 questions, later checks 5; one question per spec point in turn",
            "early_stop": "stop after 2 wrong of the first 2",
            "fresh": "no item seen recently; numeric items pick a new variant; never two versions of one question; never two items that show each other's answers (not_with)",
            "equations": "never recalled: students have Pearson's equation sheet",
            "sig_figs": "numbers marked right within 0.5% (3 s.f.) unless an item sets sf",
            "units": "unit shown after the box unless the item asks for it; then number and unit must both be right",
            "typed": "case, spaces, punctuation and 'the/a/an' ignored; 1 letter slip in words of 4-7 letters, 2 in 8+; a rejected answer beats a slip unless the answer is closer to an accepted one; a different physics word is never a slip; a spelling that sounds like an accepted answer prompts 'Did you mean ...?'",
            "mcq": "options shuffled each time; 'choose two' needs exactly both; two-part and column items need every part right",
        },
    }
    if tmp_suffix:
        os.makedirs("/tmp/qbuild", exist_ok=True)
        p = "/tmp/qbuild/%s-%s.json" % (topic_key, tmp_suffix)
        with open(p, "w", encoding="utf-8") as f:
            json.dump(out, f, ensure_ascii=False, indent=1)
        print("part build ->", p, "  test it: node tools/questions/test-questions.js", p)
        return out
    with open(os.path.join(ROOT, "data/questions", topic_key + ".json"), "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    with open(os.path.join(ROOT, "mockups/lightkeeper/questions", topic_key + "-data.js"), "w", encoding="utf-8") as f:
        f.write("/* generated by tools/questions/build_topic.py " + topic_key + ": do not edit by hand */\n")
        f.write("window.LK_QUESTIONS=window.LK_QUESTIONS||{};window.LK_QUESTIONS[" + json.dumps(topic_key) + "]=")
        json.dump(out, f, ensure_ascii=False)
        f.write(";\n")
    return out


def tfix(id, accept=(), reject=(), add_if=(), add_rw=(), drop_rw=(), drop_if=(), drop_acc=(), why=None, right=(), wrong=(), pool=None):
    """Typed-answer marking fix (fresh blind check, 29 Dec): extend accept/reject, edit accept_if/reject_words,
    drop accepts that are wrong physics, add reject_why lines, and put the examples into the item's tests."""
    it = next(i for i in (items if pool is None else pool) if i["id"] == id)
    assert it["type"] == "typed", id
    it["accept"] = [a for a in it["accept"] if a not in drop_acc] + [a for a in accept if a not in it["accept"]]
    it["reject"] = it["reject"] + [r for r in list(reject) + list(drop_acc) if r not in it["reject"]]
    if add_if or drop_if:
        it["accept_if"] = [s for s in it.get("accept_if", []) if s not in [list(x) for x in drop_if]] + [list(s) for s in add_if]
    if add_rw or drop_rw:
        rw = [w for w in it.get("reject_words", []) if w not in drop_rw]
        it["reject_words"] = rw + [w for w in add_rw if w not in rw]
    if why:
        it.setdefault("reject_why", {}).update(why)
    t = it.setdefault("tests", {"right": [], "wrong": []})
    t["right"] = [a for a in t["right"] if a not in drop_acc] + [a for a in list(right) + list(accept) if a not in t["right"]]
    t["wrong"] = t["wrong"] + [r for r in list(wrong) + list(reject) + list(drop_acc) if r not in t["wrong"]]
