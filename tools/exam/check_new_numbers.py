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
            for key in ("swap", "answer", "ms", "working"):
                if not v.get(key): print("MISSING", key, pid, k + 1); bad += 1
            t = list(texts)
            for a, b2 in v["swap"]:
                c = sum(x.count(a) for x in t)
                if c != 1: print("SWAP x%d" % c, pid, k + 1, repr(a)); bad += 1
                t = [x.replace(a, b2) for x in t]
            olds = [a for a, _ in v["swap"]]
            if any(re.search(r"\d", x) for x in p.get("accepted", [])) and "accepted" not in v: print("NEEDS accepted", pid, k + 1); bad += 1
            com = (p.get("er") or {}).get("comment", "")
            nums = set(re.findall(r"\d+(?:\.\d+)?", " ".join(olds)))
            if "er_comment" not in v and any(re.search(r"(?<![\d.])%s(?![\d.])" % re.escape(x), com) for x in nums):
                print("OLD NUMBER IN er comment", pid, k + 1); bad += 1
print(n, "versions checked,", bad, "problems"); sys.exit(1 if bad else 0)
