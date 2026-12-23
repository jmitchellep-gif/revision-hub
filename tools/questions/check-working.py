#!/usr/bin/env python3
"""Worked answers must agree with themselves and with the answer: in each version's feedback working, a line that is
plain arithmetic (numbers, × ÷ + −, brackets, powers of ten) must give the value on the next line, and the last value
must round to the same 3 s.f. answer the item marks. Usage: python3 tools/questions/check-working.py [topic ...]"""
import json, math, os, re, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SUP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻", "0123456789-")

def num(s):
    """The arithmetic in s as a Python expression, or None if it has words or symbols."""
    t = s.strip().rstrip(".").replace("\u202f", "").replace("\u00a0", " ")
    t = re.sub(r"(?<=\d) (?=\d{3}\b)", "", t)                       # 12 000 -> 12000
    t = re.sub(r"\s+[a-zA-ZΩ°%µμ][a-zA-ZΩ°%µμ/²³\d ]*$|%$", "", t)   # a unit at the end
    t = re.sub(r"([\d.]+) × 10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)", lambda m: "(" + m.group(1) + "*10**(" + m.group(2).translate(SUP) + "))", t)   # one number
    t = re.sub(r"(?<=[\d)])([²³⁴⁵⁶⁷⁸⁹]+)", lambda m: "**" + m.group(1).translate(SUP), t)
    t = t.replace("×", "*").replace("÷", "/").replace("−", "-").replace("²", "**2")
    if not t or re.search(r"[^0-9.+\-*/() ]", t) or not re.search(r"\d", t): return None
    try: return float(eval(t, {"__builtins__": {}}))
    except Exception: return None

UNITS = (1, 1000, 0.001, 1e6, 1e-6, 100, 0.01, 60, 1 / 60, 3600, 1 / 3600, 86400, 1 / 86400, 3.15e7, 3.16e7, 1 / 3.15e7, 1 / 3.16e7, 3.6, 1 / 3.6)   # a change of unit
def sf3(x):
    return float("%.3g" % x)
def close(a, b):
    """The same value to 3 significant figures (a value shown to fewer figures only has to round to it)."""
    if a == b or abs(a - b) < 1e-12: return True
    d = max(2, min(3, len(("%.10g" % a).split("e")[0].replace(".", "").replace("-", "").strip("0")) or 1))
    if a and abs(a - b) <= 0.5005 * 10 ** (math.floor(math.log10(abs(a))) - d + 1): return True   # a is b rounded (2 or 3 s.f.)
    return sf3(a) == sf3(b) or (b != 0 and abs(a - b) / abs(b) <= 0.0005) or float("%.2g" % a) == b or float("%.1g" % a) == b

def main(topics):
    files = [os.path.join(ROOT, "data/questions", t + ".json") for t in topics] if topics else sorted(glob.glob(os.path.join(ROOT, "data/questions/*.json")))
    bad = 0
    for f in files:
        d = json.load(open(f, encoding="utf-8")); items = d["items"] if isinstance(d, dict) else d
        for it in items:
            if it.get("type") != "numeric": continue
            for n, v in enumerate(it.get("variants") or []):
                fb = re.sub(r"\{(\w+)\}", lambda m: str(v.get(m.group(1), m.group(0))), str(it.get("feedback", "")))
                vals = []   # (line, label, value): a line "= ..." carries on the label above it
                for line in fb.split("\n"):
                    m = re.match(r"^([^=]{1,40}\s)?=\s(.+)$", line.strip())
                    if not m: vals.append((line, None, None, False)); continue
                    lab = (m.group(1) or "").strip() or (vals[-1][1] if vals and vals[-1][1] is not None else "")
                    vals.append((line.strip(), lab, num(m.group(2)), bool(re.search(r"[×÷+−]|\d[²³]", re.sub(r"× 10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+", "", m.group(2))))))
                for (l1, k1, a, op), (l2, k2, b, _) in zip(vals, vals[1:]):
                    if op and k1 is not None and k1 == k2 and a is not None and b is not None and not any(close(a, b * k) for k in UNITS):
                        bad += 1; print("%s#%d  working  %r -> %r" % (it["id"], n, l1, l2))
                vals = [x for x in vals if x[1] is not None]
                ans = v.get("answer")
                if vals and isinstance(ans, (int, float)) and vals[-1][2] is not None and not any(close(vals[-1][2], ans * k) for k in UNITS):
                    bad += 1; print("%s#%d  answer %s, working ends %r" % (it["id"], n, ans, vals[-1][0]))
    print("%d places where the working and the answer disagree" % bad)
    return 1 if bad else 0

if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
