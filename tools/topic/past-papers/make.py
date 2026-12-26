"""python3 tools/topic/past-papers/make.py
Makes data/exam/4PH1-past-papers-full-report.md and the page behind data/exam/4PH1-teacher-summary-Dec2026.pdf (pdf.js prints it).
Everything counted comes from the released papers in data/exam/bank, so nothing from an unreleased paper can reach either file (John, 26 Dec 2026)."""
import sys
from count import *

P, S = load(), spec()
SER = sorted({p["s"] for p in P})
A = {"1P": [p for p in P if p["pp"] == "1P"], "2P": [p for p in P if p["pp"] == "2P"]}
N = {k: len({p["paper"] for p in v}) for k, v in A.items()}
ALL = {k: marks(v) for k, v in A.items()}
SHORT = {"1": "Forces", "2": "Electricity", "3": "Waves", "4": "Energy", "5": "Solids, liquids, gases", "6": "Magnetism", "7": "Radioactivity", "8": "Astrophysics"}
WHAT = {
    "1.4": "average speed", "1.9": "distance from area under a v-t graph", "1.10": "v² = u² + 2as", "1.17": "F = ma", "1.21": "forces on falling objects, terminal velocity",
    "1.25P": "p = m v", "1.27P": "conservation of momentum", "1.28P": "F = Δp / t", "1.30P": "moment = F × d", "1.32P": "principle of moments",
    "2.2": "insulation, earthing, fuses and circuit breakers", "2.4": "P = IV and fuses", "2.8": "current in a series circuit and the number and type of components",
    "2.9": "current-voltage graphs and the practical", "2.10": "effect of changing resistance on current", "2.13": "V = IR", "2.15": "Q = I t", "2.18": "voltage across parallel components is the same",
    "2.19": "series circuit calculations", "2.23P": "practical: charging insulators by friction", "2.24P": "charging by gain or loss of electrons", "2.25P": "forces between charges",
    "3.5": "v = f λ", "3.8": "Doppler effect", "3.16": "ray diagrams", "3.18": "n = sin i / sin r", "3.19": "practical: refractive index of glass", "3.22": "sin c = 1 / n",
    "3.25P": "speed of sound practical", "3.26P": "oscilloscope and sound", "3.27P": "frequency with an oscilloscope (practical)",
    "4.2": "energy stores and transfers", "4.4": "efficiency", "4.6": "conduction, convection and radiation", "4.9": "practical: conduction, convection and radiation",
    "4.14": "KE = ½ m v²", "4.17": "P = W / t", "4.19P": "electricity generation methods, pros and cons",
    "5.3": "density = m / V", "5.4": "density practical", "5.5": "p = F / A", "5.7": "pressure difference = h × ρ × g", "5.10P": "particles in solids, liquids, gases",
    "5.13P": "ΔQ = m c ΔT", "5.14P": "specific heat capacity practical", "5.21": "p₁/T₁ = p₂/T₂",
    "6.11P": "force on a charged particle moving in a magnetic field", "6.12": "why a current-carrying wire feels a force", "6.13": "left-hand rule", "6.15": "induced voltage",
    "6.17P": "how a transformer works", "6.18P": "transformers and power transmission", "6.19P": "transformer turns ratio", "6.20P": "VₚIₚ = VₛIₛ",
    "7.6": "practical: penetration of radiation", "7.8": "balancing nuclear equations", "7.13": "half-life calculations", "7.23": "fission compared with fusion",
    "8.6": "orbital speed = 2πr / T", "8.10": "life cycle of a massive star", "8.12P": "Hertzsprung-Russell diagram", "8.14P": "CMBR and the Big Bang", "8.16P": "red-shift Δλ/λ₀ = v/c", "8.17P": "red-shift and distance of galaxies"}


def what(k):
    if k not in WHAT:
        raise SystemExit("WHAT needs a short name for " + k + ": " + S[k][2])
    return WHAT[k]


def md(head, rows):
    return "\n".join("| " + " | ".join(str(c) for c in r) + " |" for r in [head, ["---"] * len(head)] + rows)


def points(ps):
    """spec points by marks: [(point, its parts)], most marks first"""
    g = collections.defaultdict(list)
    for p in ps:
        g[p["sp"]].append(p)
    order = list(S)
    return sorted(g.items(), key=lambda kv: (-marks(kv[1]), order.index(kv[0])))


def papers(ps):
    return len({p["paper"] for p in ps})


def did(ps):
    n, l = lowp(ps)
    return "too few figures" if n < 3 else ("Often short of full marks" if l >= 50 else "Usually full marks" if l < 20 else "Mixed") + " (%d)" % n


def share(pp):
    rows, tot = [], collections.defaultdict(list)
    for s in SER:
        ps = [p for p in A[pp] if p["s"] == s]
        v = [100 * marks([p for p in ps if S[p["sp"]][0] == t]) / marks(ps) for t in SHORT]
        rows.append([series_name(s)] + ["%d%%" % round(x) for x in v])
    rows.append(["**Average**"] + ["**%d%%**" % pct(marks([p for p in A[pp] if S[p["sp"]][0] == t]), ALL[pp]) for t in SHORT])
    return md(["Series"] + list(SHORT.values()), rows)


def quiet(pp):
    pts = [k for k in S if k.endswith("P") == (pp == "2P")]
    seen = {k: last([p for p in A[pp] if p["sp"] == k]) for k in pts}
    name = lambda k: k + " " + S[k][2].rstrip(".")
    out = "Never: " + "; ".join(name(k) for k in pts if not seen[k]) + "."
    for s in SER:
        l = [k for k in pts if seen[k] == s]
        if s < "2406" and l:
            out += " **Last seen " + series_name(s) + ":** " + "; ".join(name(k) for k in l) + "."
    return out


def split(ps, key, names):
    return [[n, marks([p for p in ps if p[key] == n.lower()])] for n in names]


QT = ["Calculation", "Explanation (1 to 4 marks)", "Recall or definition", "Sketch or draw", "Experimental method", "Graph or data reading", "Deduce and conclude", "Extended response", "Multiple choice"]
of = lambda key, v, ps=P: [p for p in ps if p[key] == v]
qlow = lambda v: lowp(of("qt", v))[1]
F = [marks([p for p in A["1P"] if p["s"] == s and S[p["sp"]][0] == "1"]) / marks([p for p in A["1P"] if p["s"] == s]) for s in SER]
FP = [marks([p for p in A["1P"] if p["paper"] == x and S[p["sp"]][0] == "1"]) for x in {p["paper"] for p in A["1P"]}]
calc = {k: [p for p in v if p["qt"] == "calculation"] for k, v in A.items()}
prac = [p for p in P if p["prac"] != "none"]
sub = collections.OrderedDict()
for k, v in S.items():
    sub.setdefault((v[0], v[1]), [])
for p in P:
    sub[S[p["sp"]][:2]].append(p)
clean = lambda s: re.sub(r"^\(.\) ", "", s)
cw = lambda pp: ", ".join("%s %d%%" % (k, pct(v, ALL[pp])) for k, v in collections.Counter({c: marks(of("cw", c, A[pp])) for c in {p["cw"] for p in A[pp]}}).most_common(10))
often = lambda pp: ", ".join("%s (%d%s)" % (what(k), n, " of %d papers" % N[pp] if not i else "") for i, (n, k) in enumerate(sorted(((papers(v), k) for k, v in points(A[pp])), key=lambda x: (-x[0], list(S).index(x[1])))[:6]))
rate = lambda ps: "%d%%" % lowp(ps)[1]


def eqs():
    l = {pp: sorted([(k, marks(v), papers([p for p in A[pp] if p["sp"] == k])) for k, v in points(calc[pp])], key=lambda x: -x[1])[:12] for pp in A}
    return md(["Paper 1P equation", "Spec", "Calculation marks", "Papers", "", "Paper 2P equation", "Spec", "Calculation marks", "Papers"],
              [[what(a[0]), a[0], a[1], a[2], "", what(b[0]), b[0], b[1], b[2]] for a, b in zip(l["1P"], l["2P"])])


def lowsp():
    rows = []
    for k, v in points(P):
        n, l = lowp(v)
        if n >= 4 and l >= 40:
            rows.append([k, what(k), n, l, sum(len(p["err"]) for p in v)])
    rows.sort(key=lambda r: (-r[3], -r[2]))
    return md(["Spec point", "What it is", "Parts with a figure", "Low-scoring", "Errors examiners named"], [r[:3] + ["%d%%" % r[3], r[4]] for r in rows])


NAMED = [("Density by direct measurement", "5.4"), ("Speed of sound in air", "3.25P"), ("Frequency of a sound wave with an oscilloscope", "3.27P"), ("Refractive index of a glass block", "3.19"),
         ("Motion of everyday objects", "1.5"), ("Specific heat capacity", "5.14P"), ("Penetration of radiation", "7.6"), ("Conduction, convection and radiation", "4.9"),
         ("Force-extension (springs, rubber bands)", "1.22"), ("Magnetic field patterns", "6.6"), ("Temperature-time graph through a change of state", "5.11P"),
         ("Charging insulators by friction", "2.23P"), ("Refraction with rectangular, semi-circular and triangular blocks", "3.17")]
sp = lambda k, ps=P: [p for p in ps if p["sp"] == k]
practicals = sorted([(n, k, "separate" if k.endswith("P") else "both", papers(sp(k)), marks(sp(k)), series_name(last(sp(k)))) for n, k in NAMED], key=lambda r: -r[4])
years = sorted({p["s"][:2] for p in P})
six12 = sp("6.12")

ERR = lambda ps=P: collections.Counter(k for p in ps for k, _ in p["err"]).most_common()
NAME = {"extended writing structure": "extended-writing structure"}
say = lambda l: (", ".join("%s (%d)" % (NAME.get(k, k), n) for k, n in l[:-1]) + " and " if len(l) > 1 else "") + "%s (%d)" % (NAME.get(l[-1][0], l[-1][0]), l[-1][1])
NREP = len({p["paper"] for p in P if p["err"]})     # papers with an examiner report that names errors

V = {
    "nseries": len(SER), "nerr": "{:,}".format(sum(n for _, n in ERR())), "nrep": NREP, "err4": say(ERR()[:4]), "errrest": say(ERR()[4:]),
    "err_ex": say(ERR(of("qt", "explanation (1 to 4 marks)"))[:2]), "err_calc": say(ERR(of("qt", "calculation"))[:1]), "err_meth": say(ERR(of("qt", "experimental method"))[:1]), "err_sk": say(ERR(of("qt", "sketch or draw"))[:2]),
    "parts": "{:,}".format(len(P)), "marks": "{:,}".format(marks(P)), "rated": sum(p["rated"] for p in P), "ratedpc": pct(sum(p["rated"] for p in P), len(P)), "partial": sum(p["partial"] for p in P),
    "f_series": "%d%% to %d%%" % (round(100 * min(F)), round(100 * max(F))), "f_paper": "%d to %d" % (min(FP), max(FP)),
    "calc1": pct(marks(calc["1P"]), ALL["1P"]), "calc2": pct(marks(calc["2P"]), ALL["2P"]),
    "ex1": pct(marks(of("cw", "Explain", A["1P"])), ALL["1P"]), "ex2": pct(marks(of("cw", "Explain", A["2P"])), ALL["2P"]),
    "low_expl": qlow("explanation (1 to 4 marks)"), "low_calc": qlow("calculation"), "low_recall": qlow("recall or definition"), "low_exp": qlow("experimental method"),
    "most1": often("1P"), "most2": often("2P"),
    "prac1": pct(marks([p for p in prac if p["pp"] == "1P"]), ALL["1P"]), "prac2": pct(marks([p for p in prac if p["pp"] == "2P"]), ALL["2P"]),
    "ponly": pct(marks([p for p in A["2P"] if p["sp"].endswith("P")]), ALL["2P"]),
    "share1": share("1P"), "share2": share("2P"), "quiet1": quiet("1P"), "quiet2": quiet("2P"),
    "styles": md(["", "Paper 1P", "Paper 2P"], [[q] + ["%d%%" % pct(marks(of("qt", q.lower(), A[pp])), ALL[pp]) for pp in A] for q in QT]),
    "cw1": cw("1P"), "cw2": cw("2P"),
    "calcyears": md(["Calculation share of marks"] + ["20" + y for y in years], [["Paper " + pp] + ["%d%%" % pct(marks([p for p in calc[pp] if p["s"][:2] == y]), marks([p for p in A[pp] if p["s"][:2] == y])) for y in years] for pp in A]),
    "eqs": eqs(),
    "lowtype": md(["Question type", "Marks (all papers)", "Share of marks", "Parts with an examiner figure", "Low-scoring (half or fewer got full marks)"],
                  [[q, "{:,}".format(marks(of("qt", q.lower()))), "%d%%" % pct(marks(of("qt", q.lower())), marks(P)), lowp(of("qt", q.lower()))[0], rate(of("qt", q.lower())) if lowp(of("qt", q.lower()))[0] >= 5 else "too few to say"]
                   for q in sorted(QT, key=lambda q: -lowp(of("qt", q.lower()))[1] if lowp(of("qt", q.lower()))[0] >= 5 else 1)]),
    "lowcw": '"Explain" parts are low-scoring %s of the time (%d parts with a figure), against "Calculate" %s (%d), "State" %s (%d) and "Which" %s (%d). "Suggest" (%s) and "Complete" (%s) sit between'
             % sum(((rate(of("cw", c)), lowp(of("cw", c))[0]) for c in ("Explain", "Calculate", "State", "Which")), ()).__add__((rate(of("cw", "Suggest")), rate(of("cw", "Complete")))),
    "lowmarks": "%s of 1-mark parts are low-scoring, %s of 2-mark parts, %s of 3-mark parts and %s of 4-mark parts" % tuple(rate(of("m", m)) for m in (1, 2, 3, 4)),
    "m_comp": rate([p for p in P if "compare values to conclude" in p["maths"]]), "m_multi": rate([p for p in P if "multi-step calculation" in p["maths"]]), "m_one": rate([p for p in P if "substitute or rearrange one equation" in p["maths"]]),
    "lowsub": md(["Sub-topic", "Parts with a figure", "Low-scoring"], [["%s%s %s%s" % (t, s[1], clean(s), " (separate only)" if all(k.endswith("P") for k, x in S.items() if x[:2] == (t, s)) else ""), lowp(v)[0], rate(v)] for (t, s), v in sorted(sub.items(), key=lambda kv: -lowp(kv[1])[1]) if lowp(v)[0] >= 9]),
    "lowsp": lowsp(),
    "p612": "6.12 (why a current-carrying wire feels a force) has only %d parts with a figure, but %s are low-scoring and examiners named %d errors on it; it belongs with 6.11P and 6.15 as one problem area." % (lowp(six12)[0], "all" if lowp(six12)[1] == 100 else rate(six12), sum(len(p["err"]) for p in six12)),
    "pracs": md(["Practical", "Spec point", "Route", "Papers (of %d)" % sum(N.values()), "Marks", "Last seen on either paper"], [list(r) for r in practicals]),
    "iv": "%d marks in %d papers" % (marks(sp("2.9")), papers(sp("2.9"))),
    "low_prac": lowp(prac)[1], "low_noprac": lowp([p for p in P if p["prac"] == "none"])[1],
    "mathst": md(["Maths skill", "Sub-questions", "Low-scoring (where a figure exists)"], [[k.capitalize(), n, "%s of %d" % (rate(v), lowp(v)[0]) if lowp(v)[0] >= 5 else "too few to say"] for k, n, v in
                 sorted(((m, sum(m in p["maths"] for p in P), [p for p in P if m in p["maths"]]) for m in {m for p in P for m in p["maths"]} - {"none"}), key=lambda r: -r[1])]),
    "qual": md(["Check", "Result"], [["Sub-questions with a second spec point", "%d (rule: only when a third of the marks assess it)" % sum(bool(p["sec"]) for p in P)],
                                     ["Spec tags corrected after a second check", "%d" % len(json.load(open(os.path.join(ROOT, "data", "exam", "tag-checks.json"), encoding="utf-8"))["changed"])]]),
}
for pp in A:
    V["top" + pp[0]] = md(["Spec point", "What it is", "Marks", "Papers (of %d)" % N[pp], "Last seen", "How students did (parts with an examiner figure)"],
                          [[k, what(k), marks(v), papers(v), series_name(last(v)), did(v)] for k, v in points(A[pp])[:20]])

if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    t = open(os.path.join(here, "report.template.md"), encoding="utf-8").read()
    t = re.sub(r"\{\{(\w+)\}\}", lambda m: str(V[m[1]]), t)
    open(os.path.join(ROOT, "data", "exam", "4PH1-past-papers-full-report.md"), "w", encoding="utf-8").write(t)
    import summary
    open(sys.argv[1] if len(sys.argv) > 1 else "/tmp/teacher-summary.html", "w", encoding="utf-8").write(summary.page())
