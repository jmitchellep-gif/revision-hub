"""Export a question pool for an independent (blind) review.

    python3 tools/questions/export_review.py data/questions/radioactivity.json OUTDIR [STAR ...]

Writes, for each group of stars:
  OUTDIR/student-<stars>.md  what a student sees: no keys, no feedback, options shuffled
                            and lettered; for two-part and Spot the error items the second
                            part is printed after a "LOCK" marker (the student must commit first)
  OUTDIR/key.json            letter keys for every item, used to compare the reviewer's answers
Nothing here is pushed: the output folder is scratch.
"""
import json, random, re, sys, pathlib

L = "ABCDEFGH"


def nuc(text):
    # [[A|Z|X]] -> A/Z X written inline for plain-text review
    return re.sub(r"\[\[([^|\]]*)\|([^|\]]*)\|([^\]]*)\]\]", r"(\1 over \2) \3", text)


def fill(text, v):
    if not v:
        return text
    return re.sub(r"\{(\w+)\}", lambda m: str(v.get(m.group(1), m.group(0))), text)


def opts(options, rnd, v=None):
    order = list(range(len(options)))
    rnd.shuffle(order)
    lines, key = [], []
    for li, oi in enumerate(order):
        o = options[oi]
        lines.append(f"  {L[li]}. {nuc(fill(o['t'], v))}")
        if o.get("ok"):
            key.append(L[li])
    return lines, "".join(key)


def render(it, rnd):
    v = it["variants"][0] if it.get("variants") else None
    out = [f"### {it['id']}  ({it['type']}, level {it['level']}, spec {it['spec']})", nuc(fill(it["stem"], v))]
    key = {}
    t = it["type"]
    if it.get("graph"):
        g = json.loads(fill(json.dumps(it["graph"]), v))
        if g.get("kind") == "decay":  # describe what the student would read off the curve, not its settings
            a0, T, tm = float(g["A0"]), float(g["T"]), float(g["tmax"])
            pts = ", ".join(f"t={tm*i/10:g}: {a0*0.5**(tm*i/10/T):.0f}" for i in range(11))
            out.append(f"  [graph, {g['ylabel']} against {g['xlabel']}; points read off the curve: {pts}]")
        elif g.get("kind") == "line":  # what a student sees: axes and the straight segments between the given points
            segs = "; ".join((f"line {ln['label']}: " if ln.get("label") else "line: ") + " -> ".join(f"({p[0]}, {p[1]})" for p in ln["pts"]) for ln in g["lines"])
            out.append(f"  [graph, {g['ylabel']} against {g['xlabel']}; x axis 0-{g['xmax']} (labelled every {g['xstep']}, 5 small squares each), y axis 0-{g['ymax']} (every {g['ystep']}); straight segments joining {segs}]")
        else:
            out.append(f"  [graph: {json.dumps(g)[:400]}]")
    if t in ("mcq", "multi"):
        if t == "multi" and it.get("pick") != "all":
            out.append("  (Choose two.)")
        lines, k = opts(it["options"], rnd, v)
        out += lines
        key["answer"] = k
    elif t == "twotier":
        out.append("Part 1: " + nuc(it["tier1"]["q"]))
        lines, k1 = opts(it["tier1"]["options"], rnd, v)
        out += lines
        out.append("  -- LOCK part 1 before reading part 2 --")
        out.append("Part 2: " + nuc(it["tier2"]["q"]))
        lines, k2 = opts(it["tier2"]["options"], rnd, v)
        out += lines
        key["answer"] = k1 + "/" + k2
    elif t == "columns":
        ks = []
        for ci, c in enumerate(it["columns"]):
            out.append(f"Column {ci+1}: " + nuc(c["q"]))
            lines, k = opts(c["options"], rnd, v)
            out += lines
            ks.append(k)
        key["answer"] = "/".join(ks)
    elif t == "typed":
        if it.get("answer_hint"):
            out.append(f"  [typing box; hint: {it['answer_hint']}]")
        key["answer"] = it["accept"][0]
    elif t == "numeric":
        u = it.get("unit") or {}
        out.append("  [number box" + (f"; shown after box: {fill(u['show'], v)}" if u.get("show") else "") +
                   ("; student must type the unit" if u.get("ask") else "") + "]")
        key["answer"] = v["answer"]
    elif t == "nuclide":
        out.append(f"  [stacked symbol {fill(it.get('symbol','X'), v)} with two boxes: top and bottom number]")
        key["answer"] = v["answer"]
    elif t == "spot":
        out.append("  In which line was the error made?")
        for i, ln in enumerate(it["lines"]):
            out.append(f"  line {i+1}: {nuc(fill(ln, v))}")
        out.append("  -- LOCK the line before reading the corrections --")
        out.append("  " + it["fix"]["q"])
        lines, k = opts(it["fix"]["options"], rnd, v)
        out += lines
        key["answer"] = f"line {it['wrong']+1}/{k}"
    return "\n".join(out), key


def main():
    src, outdir, *stars = sys.argv[1:]
    data = json.load(open(src))
    outdir = pathlib.Path(outdir)
    outdir.mkdir(parents=True, exist_ok=True)
    rnd = random.Random(20261216)
    keys, groups = {}, {}
    for it in data["items"]:
        if stars and it["star"] not in stars:
            continue
        txt, k = render(it, rnd)
        keys[it["id"]] = k["answer"]
        groups.setdefault(it["star"], []).append(txt)
    names = data["stars"]
    for star, items in groups.items():
        head = f"# {star} {names[star]['name']} (spec {', '.join(names[star]['spec'])})\n"
        (outdir / f"student-{star}.md").write_text(head + "\n\n".join(items) + "\n")
    (outdir / "key.json").write_text(json.dumps(keys, indent=0, ensure_ascii=False))
    print(len(keys), "items", "->", outdir)


if __name__ == "__main__":
    main()
