"""Checks data/exam/new-numbers/*.json: every part exists, every swap's "from" occurs exactly once in the
part's own text plus the blocks it needs, swaps leave no old value behind, and each version has answer, ms, working."""
import json, glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
parts, blocks = {}, {}
for f in glob.glob(ROOT + "/data/exam/bank/*.json"):
    b = json.load(open(f))
    for p in b["parts"]: parts[p["id"]] = p
    for bl in b.get("blocks", []): blocks[bl["id"]] = bl
bad = n = 0
for f in sorted(glob.glob(ROOT + "/data/exam/new-numbers/*.json")):
    for pid, d in json.load(open(f)).items():
        p = parts.get(pid)
        if not p: print("NO PART", pid); bad += 1; continue
        texts = [p["text"]] + [blocks[x["block"]]["text"] for x in p.get("needs", []) if x.get("block") in blocks]
        for k, v in enumerate(d["versions"]):
            n += 1
            pts = lambda ms: re.findall(r"(?<![\w.])\((\d)[);]", " ".join(l for l in ms if "marks only" not in l))
            if pts(v["ms"]) != pts(p["ms"]): print("MARK POINTS differ", pid, k + 1); bad += 1
            if any(re.search(r"\(\d;", l) for l in v["ms"]): print("'(1;' in ms", pid, k + 1); bad += 1
            for key in ("swap", "answer", "ms", "working"):
                if not v.get(key): print("MISSING", key, pid, k + 1); bad += 1
            t = list(texts)
            for a, b2 in v["swap"]:
                c = sum(x.count(a) for x in t)
                if c != 1: print("SWAP x%d" % c, pid, k + 1, repr(a)); bad += 1
                t = [x.replace(a, b2) for x in t]
            olds = [a for a, _ in v["swap"]]
            nums = set(re.findall(r"\d+(?:\.\d+)?", " ".join(olds)))
            has = lambda txt: any(re.search(r"(?<![\d.])%s(?![\d.])" % re.escape(x), txt) for x in nums)
            if re.search(r"\d", " | ".join(p.get("accepted", []))) and "accepted" not in v: print("NUMBERS IN accepted, give the version its own", pid, k + 1); bad += 1
            com = (p.get("er") or {}).get("comment", "")
            msnums = set(re.findall(r"\d+(?:\.\d+)?", " ".join(p["ms"] + p.get("accepted", [])))) - set(re.findall(r"\d+(?:\.\d+)?", " ".join(v["ms"])))
            hasms = any(re.search(r"(?<![\d.])%s(?![\d.])" % re.escape(x), com) for x in msnums if not re.fullmatch(r"\d", x))
            if (has(com) or hasms) and not v.get("er_hide"): print("OLD NUMBER IN er comment", pid, k + 1); bad += 1
print(n, "versions checked,", bad, "problems"); sys.exit(1 if bad else 0)
