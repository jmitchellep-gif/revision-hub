#!/usr/bin/env python3
"""Equations never break across lines (John: "any equations always must be on one line"), and on a phone (390 px wide)
a line of question text holds about 34 characters. This finds every run of text that can't break, the way the pages
keep it whole (tools/check-page.js has the same rule): from the word before an operator to the word after it, through
any chain of operators, stopping only where a sentence ends (. : ; ! ?) or at a new line. Runs over the limit need
symbols, shorter words or working set out one step per line.
Usage: python3 tools/questions/check-eq-length.py [topic ...]   (exit 1 if any run is too long)"""
import json, os, re, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LIMIT = 34
OPS = re.compile(r"^[=+−×÷→≈<>≤≥-]$")
NUC = re.compile(r"\[\[([^|\]]+)\|([^|\]]+)\|([^\]]+)\]\]")

def shown(s):
    # a nuclide [[A|Z|X]] shows as about as wide as its symbol plus one digit
    return NUC.sub(lambda m: m.group(3) + "00", s)

def runs(text):
    out = []
    for line in str(text).split("\n"):
        t = shown(line).split()
        if len(t) < 3: continue
        op = lambda i: 0 <= i < len(t) and OPS.match(re.sub(r"[(),.]", "", t[i]) or "x")
        ends = lambda i: re.search(r"[.:;!?]$", t[i])
        keep = lambda i: op(i) or op(i + 1) or ((op(i - 1) or op(i + 2)) and not ends(i))
        cur = None
        for i in range(len(t)):
            k = i < len(t) - 1 and keep(i)
            if k and cur is None: cur = [t[i]]
            elif cur is not None: cur.append(t[i])
            if cur is not None and not k: out.append(" ".join(cur)); cur = None
    return out

def texts(it):
    """Every piece of text a student can see, with where it is."""
    v0 = (it.get("variants") or [{}])[0]
    def fill(s): return re.sub(r"\{(\w+)\}", lambda m: str(v0.get(m.group(1), m.group(0))), str(s))
    yield "stem", it.get("stem", "")
    yield "feedback", it.get("feedback", "")
    yield "model", it.get("model", "")
    for k in ("options",):
        for o in it.get(k) or []: yield "option", o.get("t", ""); yield "why", o.get("why", "")
    for k in ("tier1", "tier2", "fix"):
        if it.get(k):
            yield k, it[k].get("q", "")
            for o in it[k].get("options") or []: yield k + " option", o.get("t", ""); yield k + " why", o.get("why", "")
    for c in it.get("columns") or []:
        for o in c.get("options") or []: yield "column option", o.get("t", ""); yield "column why", o.get("why", "")
    for l in it.get("lines") or []:
        # a working line is laid out as label, =, value: on a phone the value has the line to itself
        i = l.find("= ")
        yield "line", (l[i + 2:] if i >= 0 else l)
    for st in it.get("statements") or []: yield "statement", st.get("t", ""); yield "statement why", st.get("why", "")
    for k, w in (it.get("reject_why") or {}).items(): yield "reject why", w
    return

def main(topics):
    files = [os.path.join(ROOT, "data/questions", t + ".json") for t in topics] if topics else sorted(glob.glob(os.path.join(ROOT, "data/questions/*.json")))
    bad = 0
    for f in files:
        d = json.load(open(f, encoding="utf-8")); items = d["items"] if isinstance(d, dict) else d
        for it in items:
            seen = set()
            for n, v in enumerate(it.get("variants") or [{}]):   # every version of the numbers, not just the first
                for where, s in texts(it):
                    s = re.sub(r"\{(\w+)\}", lambda m: str(v.get(m.group(1), "000")), str(s))
                    for r in runs(s):
                        if len(r) > LIMIT and (where, r) not in seen:
                            seen.add((where, r)); bad += 1; print("%s#%d  %s  %d  %s" % (it["id"], n, where, len(r), r))
                    # an equation split by hand: a name alone on one line and "= ..." on the next
                    for m in re.finditer(r"(?:^|\n)([^=\n.:;!?]{1,30})\n= ", s):
                        if ("split", m.group(1)) not in seen:
                            seen.add(("split", m.group(1))); bad += 1; print("%s#%d  %s  split  %s / = ..." % (it["id"], n, where, m.group(1)))
    print("%d equations too long for a phone (over %d characters)" % (bad, LIMIT))
    return 1 if bad else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
