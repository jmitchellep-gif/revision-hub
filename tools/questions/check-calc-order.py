"""Find calculations that rearrange a formula before substituting (John, 22 Dec 2026).

John's rule: write the formula as given, substitute the numbers, then rearrange, then the answer with its unit,
equals signs lined up. So a formula written with its symbols rearranged (a = F ÷ m, I = V ÷ R, m = ρ × V) must
never appear in our worked answers, Spot the error working, feedback or Learn cards.

    python3 tools/questions/check-calc-order.py            # list every case, exit 1 if any
    python3 tools/questions/check-calc-order.py --count    # counts only

Checks data/questions/*.json (stems, feedback, option text and why, Spot the error lines) and
tools/questions/topics/*/learn_*.json plus mockups/lightkeeper/topic/*-learn.js (all Learn card text).
"""
import glob, json, re, sys, collections

# Each formula as the equation sheet gives it: (subject, other symbols). A symbolic line whose symbols are exactly
# one formula's set, with a different symbol on the left, is a rearrangement.
FORMULAS = [
    ("v", "s t"), ("a", "v u t"), ("F", "m a"), ("W", "m g"), ("p", "m v"), ("V", "I R"), ("P", "I V"),
    ("E", "I V t"), ("Q", "I t"), ("E", "Q V"), ("v", "f λ"), ("f", "T"), ("ρ", "m V"), ("p", "F A"),
    ("p", "ρ g h"), ("P", "W t"), ("P", "E t"), ("W", "F d"), ("M", "F d"), ("moment", "F d"),
    ("v", "r T"), ("ΔQ", "m c ΔT"), ("Q", "m c ΔT"), ("E", "m c ΔT"), ("GPE", "m g h"), ("KE", "m v"),
    ("n", "i r"), ("z", "λ λ0"), ("Vp", "Vs np ns"), ("Vp", "Vs Np Ns"), ("p1", "V1 p2 V2"), ("p₁", "V₁ p₂ V₂"), ("p1", "T1 p2 T2"), ("p₁", "T₁ p₂ T₂"), ("Ip", "Vs Is Vp"),
]
SYM = r"(?:Δ?[A-Za-zλρ][a-z0-9₀-₉]?|GPE|KE|moment)"
LINE = re.compile(r"(?<![\w.])(" + SYM + r")\s*=\s*([^=.;:,]*?)(?=$|[.;,]\s|\s=|\))")


def symbols(expr):
    if re.search(r"\d", re.sub(r"[₀-₉²]|\b\d\b(?=\s*[×÷]?\s*[a-zλρ])|½|²", "", expr)):
        return None     # has numbers: a substituted or numeric line, which may be rearranged
    toks = re.findall(SYM, expr)
    return set(toks) if toks else None


def rearranged(text):
    out = []
    for m in LINE.finditer(text):
        lhs, rhs = m.group(1), m.group(2).strip()
        syms = symbols(rhs)
        if not syms:
            continue
        allsyms = syms | {lhs}
        for subj, rest in FORMULAS:
            full = {subj} | set(rest.split())
            if allsyms == full and lhs != subj and lhs in full:
                out.append(m.group(0).strip())
                break
    return out


# John, 22 Dec: where a line adds or subtracts and also multiplies or divides, the multiplied or divided part goes in
# brackets, as in 0.5 + (6 × 0.05). Scientific notation (4.2 × 10⁷) is one number, not a product.
SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻"
NUM = r"(?:\d[\d ]*\d|\d)(?:\.\d+)?(?:\s*×\s*10[%s]+)?" % SUP
MIXED = re.compile(r"(?<![\w(.])(%s(?:\s[+−×÷]\s%s){2,})(?![\w)]|\s[×÷])" % (NUM, NUM))


def unbracketed(text):
    out = []
    for m in MIXED.finditer(text):
        e = re.sub(r"×\s*10[%s]+" % SUP, "", m.group(1))
        terms = re.split(r"\s[+−]\s", e)
        if len(terms) > 1 and any(re.search(r"[×÷]", t) for t in terms):
            out.append(m.group(1))
    return out


def texts_of_item(it):
    yield "stem", it.get("stem", "")
    yield "feedback", it.get("feedback", "")
    for o in it.get("options", []) or []:
        yield "option", o.get("t", ""); yield "why", o.get("why", "")
    for k, l in enumerate(it.get("lines", []) or []):
        yield "line %d" % (k + 1), l
    for part in ("tier1", "tier2"):
        for o in (it.get(part) or {}).get("options", []) or []:
            yield "part option", o.get("t", ""); yield "why", o.get("why", "")
    for c in it.get("columns", []) or []:
        for o in c.get("options", []) or []:
            yield "column option", o.get("t", ""); yield "why", o.get("why", "")
    fx = it.get("fix") or {}
    for o in fx.get("options", []) or []:
        yield "fix option", o.get("t", ""); yield "fix why", o.get("why", "")


def main():
    found = []
    for f in sorted(glob.glob("data/questions/*.json")):
        d = json.load(open(f)); items = d["items"] if isinstance(d, dict) else d
        topic = f.split("/")[-1][:-5]
        for it in items:
            for where, t in texts_of_item(it):
                for hit in rearranged(str(t)):
                    found.append((topic, "question", it["id"], where, hit))
                if where in ("feedback", "why", "fix why", "option", "fix option", "part option", "column option") and "--no-lines" not in sys.argv:
                    # a chain of steps run along one line (separate statements such as "A: 80 ÷ 200 = 40%. B: ..." are fine)
                    for ln in re.split(r"\n|(?<=[.;%])\s+|,\s|\sand\s|\sbut\s", str(t)):
                        if len(re.findall(r"\s=\s", ln)) >= 2:
                            found.append((topic, "question", it["id"], where, "one step per line: " + ln[:90]))
                for hit in unbracketed(str(t)):
                    found.append((topic, "question", it["id"], where, "needs brackets: " + hit))
            # dividing by a number in standard form needs brackets once the numbers are filled in: 1 ÷ (5 × 10⁻⁴), not 1 ÷ 5 × 10⁻⁴
            for k, v in enumerate(it.get("variants") or []):
                ft = re.sub(r"\{(\w+)\}", lambda m: str(v.get(m.group(1), m.group(0))), str(it.get("feedback", "")))
                for m in re.finditer(r"÷\s*-?\d+(?:\.\d+)?\s*×\s*10[%s]+" % SUP, ft):
                    found.append((topic, "question", "%s#%d" % (it["id"], k), "feedback", "needs brackets: " + m.group(0)))
    for f in sorted(glob.glob("tools/questions/topics/*/learn_*.json")):
        topic = f.split("/")[-2]
        for p, c in json.load(open(f)).items():
            for hit in rearranged(json.dumps(c, ensure_ascii=False)):
                found.append((topic, "learn", p, "card", hit))
            for hit in unbracketed(json.dumps(c, ensure_ascii=False)):
                found.append((topic, "learn", p, "card", "needs brackets: " + hit))
    for f in sorted(glob.glob("mockups/lightkeeper/topic/radioactivity-learn.js")):
        for hit in rearranged(open(f).read()) + ["needs brackets: " + h for h in unbracketed(open(f).read())]:
            found.append(("radioactivity", "learn", "", "card", hit))
    if "--count" in sys.argv:
        c = collections.Counter((t, k) for t, k, *_ in found)
        ids = collections.Counter((a, b) for a, b, c_ in {(a, b, c_) for a, b, c_, *_ in found})
        for (t, k), n in sorted(c.items()):
            print("%-13s %-8s %4d places in %3d %s" % (t, k, n, ids[(t, k)], "questions" if k == "question" else "cards"))
        print("total", len(found), "places in", len({(a, c_) for a, b, c_, *_ in found}), "questions or cards")
    else:
        for row in found:
            print(" | ".join(row))
    sys.exit(1 if found else 0)


if __name__ == "__main__":
    main()
