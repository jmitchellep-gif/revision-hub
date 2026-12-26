"""Final answers for calculation parts, read from their own mark schemes (whole-site review, 26 Dec: "the mark schemes
contain the value"). Writes data/exam/answers/_auto.json in the same form as the hand-written files, which win where both
have a part. Only parts whose scheme states one final value plainly: no "Show that", no separate unit mark, no part
with two answers. Values are as the scheme prints them, plus any numbers it allows on the same line.
Drafted by a script: listed for John to check like the hand-written ones; a student whose own answer is right can still
take the mark ("I think I'm right")."""
import glob, json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
EMBARGO = re.compile(r"-(2511|2606)(-R)?$")
NUM = re.compile(r"(?<![\w.^])(\d+(?:\.\d+)?(?:\(\d+\))?)(\.\.\.|…)?\s*(?:(?:x|×|\\times)\s*10\s*\^?\s*\{?\(?\s*([-−–]?\d+)\)?\}?)?")
PT = re.compile(r"\s\((\d)\)(?=\s*(?:$|[;,(]|allow|accept|condone|reject|ignore|e\.g|ecf|mark))", re.I)   # a mark point: " (1)" at the end or before "; allow ..."


def nums(t):
    """Numbers in a scheme line as strings for the answers file: '4.5e-4', '1.6', '1.65' for 1.6(5)."""
    out = []
    t = t.replace("$", "").replace("\\,", "").replace("{", "").replace("}", "")
    t = re.sub(r"(\d) (\d{3})\b", r"\1\2", t)   # 22 500 -> 22500
    for m in NUM.finditer(t):
        base, dots, ex = m.group(1), m.group(2), m.group(3)
        opt = re.match(r"(\d+(?:\.\d+)?)\((\d+)\)$", base)
        vals = [opt.group(1), opt.group(1) + ("" if "." in opt.group(1) else ".") + opt.group(2)] if opt else [base]
        for v in vals:
            out.append((v + ("e" + ex.replace("−", "-").replace("–", "-") if ex else ""), bool(dots), m.start()))
    return out


def unit_of(text):
    m = re.search(r"=\s*_{2,}\s*([^\n_]*)$", text.strip())
    u = (m.group(1) if m else "").strip()
    u = u.replace("$", "").replace("\\Omega", "Ω").replace("\\mathrm", "").replace("{", "").replace("}", "").replace("\\", "").strip()
    return u


def final(p):
    text, ms = p["text"], p["ms"]
    if "show" in p["tags"].get("command_word", "").lower() or "show that" in text.lower():
        return None, "show that"
    if not re.search(r"=\s*_{2,}", text):
        return None, "no answer line"
    if len(re.findall(r"=\s*_{2,}", text)) > 1:
        return None, "two answers"
    if any(re.search(r"\bunit\b", m, re.I) and PT.search(m) for m in ms):
        return None, "unit mark"
    pts = [i for i, m in enumerate(ms) if PT.search(m)]
    if not pts:
        return None, "no points"
    ev = [i for i in pts if re.search(r"evaluat|answer|^\s*\(?[A-Za-z ]{1,25}=\)?\s*\d", ms[i], re.I)]
    i = ev[-1] if ev else pts[-1]
    if i != pts[-1]:
        return None, "answer not last"
    line = ms[i]
    if not ev and re.search(r"s\.?\s?f\.?|sig|unit|working|method", line, re.I):
        return None, "answer not last"
    notes = [m for m in ms[i + 1:] if not PT.search(m)]
    # the value: on the answer line after "evaluation"/":"/"=", else the last "= number" of an e.g. line after it
    main = re.split(r"\b(allow|accept|condone|reject|ignore|-1|−1)\b", line, maxsplit=1, flags=re.I)
    head = re.sub(r"\s\(\d\)", " ", main[0])
    head = re.sub(r"^.*?(evaluation|answer)[^:=\d]*[:=]?", "", head, flags=re.I)
    if re.search(r"=\s*\(?[-−]?\)?\s*\d", head):   # "d = 9000/9600 = 0.94 m": the value after the last "="
        head = re.split(r"=", head)[-1]
    v = nums(head)
    if not v:
        eg = [m for m in notes if re.match(r"\s*(e\.?g\.?|eg)\b", m, re.I) and "=" in m]
        if not eg:
            return None, "no value"
        tail = eg[0].split("=")[-1]
        v = nums(tail)[:1]
        if not v:
            return None, "no value"
    else:
        v = v[-1:] if len(v) > 1 and not re.search(r"\bor\b|/", head) else v
    vals = [x[0] for x in v]
    rng = re.search(r"(\d+(?:\.\d+)?)\s*(?:-|–|to)\s*(\d+(?:\.\d+)?)", head) if "range" in line.lower() else None
    rest = re.sub(r"\(\d\)", "", line[len(main[0]):]) if len(main) > 1 else ""
    for m in re.finditer(r"\b(allow|accept|condone)\b([^;)]*)", rest, re.I):
        g = m.group(2)
        r2 = re.match(r"\s*(\d+(?:\.\d+)?)\s*(?:-|–|to)\s*(\d+(?:\.\d+)?)\s*[A-Za-z/^\d\s]*$", g)
        if r2:
            rng = r2
            continue
        if re.search(r"ecf|range|between|any|round|answer that|marks? for|scores|factor|power of ten|POT", g, re.I):
            continue
        g = re.split(r"\bgiv(?:ing|es)\b", g)[-1]   # "allow g = 9.8 giving 0.96 m"
        vals += [x[0] for x in nums(g)]
    out = {"v": list(dict.fromkeys(vals)), "u": unit_of(text), "by": "script"}
    if rng:
        out["r"] = [rng.group(1), rng.group(2)]
    if re.search(r"ecf|error carried|carried forward|candidate's", line + " ".join(ms), re.I):
        out["ecf"] = True
    return out, "ok"


def main():
    auto, why = {}, {}
    for f in sorted(glob.glob(os.path.join(ROOT, "data/exam/bank/*.json"))):
        if EMBARGO.search(os.path.basename(f)[:-5]):
            continue
        d = json.load(open(f, encoding="utf-8"))
        for p in d["parts"] if isinstance(d, dict) else d:
            if p["tags"].get("question_type") != "calculation":
                continue
            a, w = final(p)
            why[w] = why.get(w, 0) + 1
            if a:
                auto[p["id"]] = a
    fx = json.load(open(os.path.join(ROOT, "data/exam/answers/_auto-fixes.json"), encoding="utf-8"))
    for k, c in fx.items():   # a reviewer's corrections, part by part
        if k.startswith("_") or k not in auto: continue
        if "drop" in c: del auto[k]; continue
        auto[k].update({x: c[x] for x in ("v", "u", "r") if x in c})
        if "r" not in c: auto[k].pop("r", None)
        auto[k]["checked"] = c.get("why", "")
    out = {"_about": __doc__.strip()}
    out.update(dict(sorted(auto.items())))
    json.dump(out, open(os.path.join(ROOT, "data/exam/answers/_auto.json"), "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(len(auto), "answers;", why)


if __name__ == "__main__":
    main()
