"""The teacher summary page (A4). make.py writes it, pdf.js prints it. All numbers come from count.py: released papers only."""
import collections, html
import __main__ as M
from count import *

P, S, SER, A, N, V = M.P, M.S, M.SER, M.A, M.N, M.V
e = html.escape
r1 = lambda x: "%.1f" % x
per = lambda ps, pp: marks(ps) / N[pp]
LAST_OLD = "2406"

# 68 teachable ideas: (name, spec points)
IDEAS = {
    "1": [("Distance-time graphs and speed", "1.3 1.4"), ("Motion practical (toy cars, balls)", "1.5"), ("Acceleration and velocity-time graphs", "1.6 1.7 1.8 1.9"), ("v² = u² + 2as", "1.10"),
          ("Forces: types, vectors and resultants", "1.11 1.12 1.13 1.14 1.15 1.16"), ("F = ma and weight", "1.17 1.18"), ("Stopping distances", "1.19 1.20"), ("Falling objects and terminal velocity", "1.21"),
          ("Springs, Hooke's law and elastic behaviour (incl. practical)", "1.22 1.23 1.24"), ("Momentum, safety features and F = Δp/t", "1.25P 1.26P 1.27P 1.28P"), ("Newton's third law", "1.29P"), ("Moments and centre of gravity", "1.30P 1.31P 1.32P 1.33P")],
    "2": [("Mains safety, a.c. and d.c.", "2.2 2.6"), ("Electrical power and energy (P = IV, E = IVt)", "2.3 2.4 2.5"), ("Series and parallel circuits", "2.7 2.8 2.17 2.18 2.19"), ("Current-voltage graphs and components (LDR, thermistor, LED)", "2.9 2.10 2.11 2.12"),
          ("V = IR", "2.13"), ("Charge and current (Q = It)", "2.14 2.15 2.16"), ("Voltage as energy per charge (E = QV)", "2.20 2.21"), ("Conductors, insulators and charging by friction (incl. practical)", "2.22P 2.23P 2.24P 2.25P 2.26P"), ("Uses and dangers of static electricity", "2.27P 2.28P")],
    "3": [("Wave types and wave terms", "3.2 3.3 3.4"), ("Wave equations (v = fλ, f = 1/T)", "3.5 3.6 3.7"), ("Doppler effect", "3.8"), ("Electromagnetic spectrum: order, uses and dangers", "3.10 3.11 3.12 3.13"), ("Reflection, refraction and ray diagrams (incl. practical)", "3.9 3.14 3.15 3.16 3.17"),
          ("Refractive index (incl. practical)", "3.18 3.19"), ("Total internal reflection and critical angle", "3.20 3.21 3.22"), ("Sound as a longitudinal wave", "3.23"), ("Hearing range, pitch and loudness", "3.24P 3.28P 3.29P"), ("Speed of sound practical", "3.25P"), ("Oscilloscope and frequency of sound (incl. practical)", "3.26P 3.27P")],
    "4": [("Energy stores, transfers and conservation", "4.2 4.3 4.5"), ("Efficiency", "4.4"), ("Conduction, convection and radiation (incl. practical, insulation)", "4.6 4.7 4.8 4.9 4.10"), ("Work done", "4.11 4.12"), ("GPE, KE and energy conservation", "4.13 4.14 4.15"), ("Power", "4.16 4.17"), ("Electricity generation methods, pros and cons", "4.18P 4.19P")],
    "5": [("Density (incl. practical)", "5.3 5.4"), ("Pressure, including in liquids", "5.5 5.6 5.7"), ("Changes of state and the particle model (incl. practical)", "5.8P 5.9P 5.10P 5.11P"), ("Specific heat capacity (incl. practical)", "5.12P 5.13P 5.14P"), ("Gas particles, pressure and temperature", "5.15 5.18 5.19 5.20"), ("Absolute zero and the Kelvin scale", "5.16 5.17"), ("Gas law calculations", "5.21 5.22")],
    "6": [("Magnets and magnetic materials", "6.2 6.3 6.5"), ("Magnetic field lines and patterns (incl. practical)", "6.4 6.6 6.7"), ("Magnetic field around a current", "6.8"), ("Electromagnets and field patterns of coils", "6.9P 6.10P"), ("Force on a moving charge", "6.11P"), ("Motor effect and left-hand rule", "6.12 6.13 6.14"), ("Electromagnetic induction and generators", "6.15 6.16"), ("Transformers", "6.17P 6.18P 6.19P 6.20P")],
    "7": [("Atomic structure and isotopes", "7.2 7.3"), ("Alpha, beta and gamma: nature and penetration (incl. practical)", "7.4 7.5 7.6"), ("Nuclear equations", "7.7 7.8"), ("Detecting radiation and background radiation", "7.9 7.10"), ("Half-life and activity", "7.11 7.12 7.13"), ("Uses and dangers; contamination and irradiation", "7.14 7.15 7.16"), ("Fission, chain reactions and reactors", "7.17 7.18 7.19 7.20 7.21 7.22"), ("Fusion", "7.23 7.24 7.25 7.26")],
    "8": [("The universe, gravity and orbits", "8.2 8.3 8.4 8.5"), ("Orbital speed", "8.6"), ("Star colour, temperature and classification", "8.7 8.8"), ("Life cycles of stars", "8.9 8.10"), ("Absolute magnitude and the HR diagram", "8.11P 8.12P"), ("Big Bang, red-shift and CMBR", "8.13P 8.14P 8.15P 8.16P 8.17P 8.18P")],
}


def idea(pts, pp):
    """marks per series list, series count, marks per paper, last seen; a part with two points shares its marks between them"""
    pts = pts.split()
    m = collections.Counter()
    for p in A[pp]:
        own = [p["sp"]] + ([p["sec"]] if p["sec"] else [])
        hit = sum(k in pts for k in own)
        if hit:
            m[p["s"]] += p["m"] * hit / len(own)
    return [m[s] for s in SER], len(m), sum(m.values()) / N[pp], max(m) if m else None


def bar(x, top, cls=""):
    return '<i class="bar %s" style="width:%.1fmm"></i>' % (cls, 17 * x / top)


def got(ps, least=20):
    n, f = full(ps)
    return '<span class="few">too few rated (%d)</span>' % n if n < least else '<span class="got"><i style="width:%d%%"></i></span> <b>%d%%</b>&nbsp;<small>of&nbsp;%d</small>' % (f, f, n)


def table(head, rows, cls=""):
    th = "".join("<th%s>%s</th>" % (' class="n"' if h.startswith("#") else "", h.lstrip("#")) for h in head)
    return '<table class="%s"><thead><tr>%s</tr></thead><tbody>%s</tbody></table>' % (cls, th, "".join(
        "<tr>" + "".join("<td%s>%s</td>" % (' class="n"' if h.startswith("#") else "", c) for h, c in zip(head, r)) + "</tr>" for r in rows))


def earns(title, text, ans):
    return '<div class="pair"><div><h4>%s</h4><p>%s</p></div><div class="ans"><small>What earns the marks</small><p>%s</p></div></div>' % (title, text, ans)


SLIPS = [
    ("Writes a practical method from memory: \"use a scale\", with no detail of what is measured or how.", "Named practicals", "Name the instrument (a balance, a metre rule), say exactly what is measured and how, repeat and calculate a mean, and put units in the table headings only."),
    ("Substitutes without converting units or powers of ten.", "All calculations", "Convert to SI units before substituting: hours to seconds, kJ to J, mA to A, cm to m, and °C to K for gas laws. Then write the equation, substitute and rearrange."),
    ("Describes a motor using induction ideas, such as \"the coil cuts field lines\".", "6.12 to 6.16", "Motor: the current in the wire has its own magnetic field, which interacts with the magnet's field to produce a force. Generator: a wire moving through the field cuts field lines, so a voltage is induced."),
    ("Says positive charges move when an insulator is charged by rubbing.", "2.24P to 2.26P", "Only electrons move. Friction transfers electrons from one material to the other; the one that gains electrons becomes negative, the one that loses them becomes positive."),
    ("Draws the voltmeter in series, or across the wrong component.", "Circuits (2.x)", "A voltmeter goes in parallel, across the component it measures. An ammeter goes in series."),
    ("Gives cost as an advantage or disadvantage of an energy resource.", "4.19P", "\"It is expensive\" is ignored. Name the cost (no fuel to buy, or high decommissioning cost), or give an environmental point (for example carbon dioxide emissions), a reliability point (for example wind does not always blow) or whether the resource is renewable."),
    ("Draws or recognises circuit symbols wrongly, especially the variable resistor.", "Circuits (2.x)", "Learn the specification's symbol set exactly; a symbols sheet used in every circuits lesson fixes this."),
    ("Rearranges the transformer equation wrongly.", "6.19P", "Write V<sub>p</sub>/V<sub>s</sub> = N<sub>p</sub>/N<sub>s</sub> with the unknown on top of a fraction before substituting, then solve."),
    ("Miscounts oscilloscope squares, or forgets that the timebase is in milliseconds.", "3.26P, 3.27P", "Count the squares for one complete wave, multiply by the timebase to get the period T, convert ms to s, then use f = 1/T."),
    ("Mixes up moment and momentum.", "1.25P to 1.32P", "Moment = force × perpendicular distance from the pivot (turning effect, N m). Momentum = mass × velocity (kg m/s), conserved in collisions."),
    ("Uses the wrong distance in a moments calculation, or leaves it in centimetres.", "1.30P to 1.33P", "Use the perpendicular distance from the pivot to the line of the force, in metres. When balanced, total clockwise moment = total anticlockwise moment."),
    ("Explains gas pressure by particles colliding with each other.", "5.15 to 5.20", "Particles collide with the walls of the container. Each collision exerts a force on the wall; force per unit area is pressure. Hotter gas: faster particles, more frequent and harder collisions, so higher pressure at constant volume."),
    ("Uses the wrong wavelength as λ₀ in the red-shift equation.", "8.16P", "λ₀ is the reference wavelength, measured in a laboratory where the source is not moving. The other wavelength is the one observed from the galaxy."),
    ("Describes the CMBR without saying how it supports the Big Bang.", "8.14P", "The CMBR is radiation left over from the hot early universe. As the universe expanded its wavelength was stretched into the microwave region, which is what the Big Bang predicts."),
    ("Calls heat an energy store, or names stores without saying what they belong to.", "4.2, 4.3", "Name each store and its object: for example, the chemical store of the student, transferred mechanically, to the gravitational store of the marble."),
    ("Names the wrong thermal transfer mechanism.", "4.6 to 4.8", "Say which objects are at different temperatures, how the energy moves between them (conduction through contact, convection by a moving fluid, radiation as infrared), and why the other two do not apply."),
    ("Measures angles from the surface instead of the normal.", "3.15 to 3.19", "Draw the normal (at 90° to the surface) first; the angles of incidence, reflection and refraction are all measured from it."),
    ("Calculates refractive index from the angles instead of their sines.", "3.18, 3.22", "n = sin i / sin r: work out each sine, then divide."),
    ("Says the wave speeds up in the Doppler effect.", "3.8", "The wave speed stays the same. The moving source bunches up or spreads out the waves, so the wavelength changes, and therefore the frequency changes (v = fλ)."),
    ("Thinks current is used up around a series circuit.", "2.8, 2.17", "The current is the same at every point in a series circuit. Energy is transferred in the components, not current."),
    ("Thinks adding a resistor in parallel increases the total resistance.", "2.10, 2.19", "Adding a parallel branch gives the current another path, so the total resistance goes down and the total current goes up."),
    ("Mixes up the life cycles of Sun-like stars and massive stars.", "8.9, 8.10", "Sun-like star: nebula, protostar, main sequence, red giant, white dwarf. Much more massive star: nebula, protostar, main sequence, red supergiant, supernova, then a neutron star or a black hole."),
    ("Thinks a negative absolute magnitude means a dim star.", "8.11P", "Absolute magnitude is how bright a star would look from a standard distance. The scale runs backwards: the lower (more negative) the number, the brighter the star, so −5 is brighter than +5."),
    ("Mixes up contamination and irradiation.", "7.15", "Irradiation: the body is exposed to radiation from a source outside it. Contamination: the radioactive source itself gets onto or into the body, so exposure continues."),
    ("Says atoms split or fuse.", "7.18 to 7.24", "It is the nucleus that splits in fission, and nuclei that join in fusion."),
    ("Confuses mass and weight, or labels a force \"gravity\".", "1.12, 1.18, 5.5", "Label the force \"weight\" (W = mg, in newtons). Mass is in kilograms. Pressure calculations need the weight in newtons, not the mass."),
]

REASON = {"maths": "maths and units", "knowledge": "not known", "misconception": "misconception", "precise wording": "imprecise wording", "exam technique": "exam technique",
          "practical understanding": "practical understanding", "command word": "missed the command word", "extended writing structure": "answer not organised"}
FEED = [
    ("Calculation", "Recalling and substituting is secure. Marks go on rearranging, standard form and unit conversions (kJ, mA, cm, hours), on using the wrong value from the question, and on stopping one step short in multi-step problems.", "Write the equation, convert to SI units, substitute, rearrange, then give the answer with its unit. In two-step problems, label the value carried forward."),
    ("Explanation (1 to 4 marks)", "The most common reason is wording that is too vague for a marking point (\"energy\" instead of \"kinetic energy\", \"harm\" instead of \"electric shock\"), then a misconception, then one idea where the marks need two or three.", "One idea per mark, each linked with \"so\" or \"which means\". Use the physics term the mark scheme uses and name the quantity that changes and in which direction."),
    ("Recall or definition", "Definitions lose marks on near-miss wording (electrons removed from atoms, not objects) and on confusing related terms: moment and momentum, mass and weight, scalar and vector.", "Learn the exact definitions in the specification. For tick-box items, tick exactly the number asked for: extra ticks cancel correct ones."),
    ("Sketch or draw", "Marks are lost on presentation as much as knowledge: unlabelled axes, arrows not starting on the object, points joined with straight lines instead of a smooth curve, rays not refracting at the boundary.", "Use a ruler and a sharp pencil, label every axis and arrow, start force arrows on the object, and draw a smooth best-fit curve through plotted points."),
    ("Experimental method", "Students describe what to measure but not how to measure it accurately. Instruments, control variables, repeats and reaction time are missed, and methods read as recalled rather than done.", "Name each instrument and what it measures, say how to make the reading accurate, name the control variables, repeat and take a mean. Answers are best from students who did the practical."),
    ("Graph or data reading", "Readings are taken carelessly: no construction lines, one period measured instead of several, angles measured from the surface not the normal, trends explained when asked to describe.", "Draw construction lines on the graph, measure over several cycles and divide, quote values with units, and describe the trend in the data before explaining it."),
    ("Deduce and conclude", "Conclusions are given without using the data: no values quoted, no comparison between two values, or a formula used where a comment on the data was wanted.", "Quote the specific values that support the conclusion, compare them directly, and finish with a clear yes or no to the question asked."),
    ("Multiple choice", "Rarely commented on. Errors come from not knowing a fact or from a misconception, for example choosing a kinetic store at constant velocity, or N instead of N/kg.", "No technique fix: these are knowledge marks. Use the wrong options in class as quick misconception checks."),
    ("Extended response", "Six-mark answers drift from the question (describing forces when energy transfers were asked) or leave out a stage of the process, which caps the mark.", "Plan the stages first, cover each one in order, and keep every sentence on the quantity the question names. Use the data or context given."),
]


def topics():
    out = ""
    for pp, t in (("1P", "Paper 1P (both routes)"), ("2P", "Paper 2P (separate only)")):
        rows = ""
        for n, name in TOPICS.items():
            v = []
            for s in SER:
                ps = [p for p in A[pp] if p["s"] == s]
                v.append(marks([p for p in ps if S[p["sp"]][0] == n]) / len({p["paper"] for p in ps}))
            a = per([p for p in A[pp] if S[p["sp"]][0] == n], pp)
            x = lambda q: 100 * q / 30
            rows += '<tr><td>%s. %s</td><td class="rng"><span><i style="left:%.1f%%;width:%.1f%%"></i><b style="left:%.1f%%"></b></span></td><td class="n"><b>%s</b></td><td class="n"><small class="nw">%d to %d</small></td></tr>' % (n, name, x(min(v)), x(max(v) - min(v)), x(a), r1(a), round(min(v)), round(max(v)))
        out += '<div><h3>%s</h3><table class="tight">%s<tr><td></td><td class="ax"><span>0</span><span>10</span><span>20</span><span>30</span></td><td></td><td></td></tr></table></div>' % (t, rows)
    return '<div class="two">' + out + "</div>"


def subtopics():
    body = ""
    for n, name in TOPICS.items():
        ps = [p for p in P if S[p["sp"]][0] == n]
        f = lambda q, pp: per([p for p in q if p["pp"] == pp], pp)
        rows = '<tr class="top"><td>%s. %s</td><td>%s</td><td>%s</td><td></td><td>%s</td></tr>' % (n, name, r1(f(ps, "1P")), r1(f(ps, "2P")), got(ps))
        for (t, s), q in M.sub.items():
            if t == n and "Units" not in s:
                sep = all(k.endswith("P") for k, x in S.items() if x[:2] == (t, s))
                rows += "<tr><td>%s</td><td>%s</td><td>%s %s</td><td class='n'>%d</td><td>%s</td></tr>" % (M.clean(s), "–" if sep and not f(q, "1P") else bar(f(q, "1P"), 14) + " " + r1(f(q, "1P")), bar(f(q, "2P"), 14), r1(f(q, "2P")), len({p["s"] for p in q}), got(q))
        body += "<tbody>" + rows + "</tbody>"
    return '<table class="subs"><thead><tr><th>Sub-topic</th><th>Paper 1P: marks per paper</th><th>Paper 2P: marks per paper</th><th class="n">Series it appeared in (of %d)</th><th>Most got full marks, %% of rated questions</th></tr></thead>%s</table>' % (len(SER), body)


def bykind(key, names, least):
    return table([{"qt": "Question type", "cw": "Command word"}[key], "#1P marks", "#2P marks", "Most got full marks"],
                 [[n, r1(per(M.of(key, n if key == "cw" else n.lower(), A["1P"]), "1P")), r1(per(M.of(key, n if key == "cw" else n.lower(), A["2P"]), "2P")), got(M.of(key, n if key == "cw" else n.lower()), least)] for n in names], "tight")


def years():
    G = [("Calculation", ["calculation"]), ("Explanation and extended writing", ["explanation (1 to 4 marks)", "extended response"]), ("Drawing, graphs and data", ["sketch or draw", "graph or data reading"]), ("Experimental method", ["experimental method"])]
    y = lambda k: [p for p in P if p["s"][:2] == k]
    return table(["Share of marks (both papers)"] + ["#20" + k for k in M.years], [["<b>%s</b>" % n] + ["%d%%" % pct(marks([p for p in y(k) if p["qt"] in q]), marks(y(k))) for k in M.years] for n, q in G])


def seen(s):
    return "<span class='nw%s'>%s</span>" % (" old" if s < LAST_OLD else "", series_name(s))


def practicals():
    rows = []
    for n, k in M.NAMED:
        pp = "2P" if k.endswith("P") else "1P"
        q = [p for p in A[pp] if p["sp"] == k]
        rows.append((marks(q), [n, k, pp, r1(per(q, pp)), marks(q), len({p["s"] for p in q}), seen(last(q))]))
    rows = [r for m, r in sorted([x for x in rows if x[1][2] == "1P"], key=lambda x: -x[0]) + sorted([x for x in rows if x[1][2] == "2P"], key=lambda x: -x[0])]
    return table(["Practical", "Point", "Paper", "#Marks per paper", "#Marks in all %d papers" % (len({p["paper"] for p in P}) // 2), "#Series (of %d)" % len(SER), "Last seen"], rows)


def feedback():
    out = ""
    for n, text, ans in FEED:
        q = M.of("qt", n.lower())
        c = collections.Counter(k for p in q for k, _ in p["err"])
        tot = sum(c.values())
        why = ", ".join("%s %d%%" % (REASON[k], pct(v, tot)) for k, v in c.most_common(3)) if tot >= 25 else "too few named errors to rank"
        out += earns("%s <small>%s marks per Paper 1P, %s per Paper 2P</small>" % (n, r1(per([p for p in q if p["pp"] == "1P"], "1P")), r1(per([p for p in q if p["pp"] == "2P"], "2P"))), "%s<br><b>Main reasons:</b> %s. %s" % (got(q, 15), why, text), ans)
    return out


def worth(pp, n=15):
    l = [(name, idea(k, pp)) for t in IDEAS.values() for name, k in t]
    l.sort(key=lambda x: -x[1][2])
    return table(["Idea", "#Marks per paper", "#Series (of %d)" % len(SER)], [[a, r1(b[2]), b[1]] for a, b in l[:n]], "tight")


def equations(pp):
    l = sorted([(k, marks(v), M.papers(M.sp(k, A[pp]))) for k, v in M.points(M.calc[pp])], key=lambda x: -x[1])[:12]
    return table(["Point", "Equation", "#Marks", "#Papers"], [[k, M.what(k), m, n] for k, m, n in l], "tight")


def how_often():
    out = ""
    for t, l in IDEAS.items():
        rows = ""
        for name, k in l:
            sep = k.split()[0].endswith("P")
            m, n, a, s = idea(k, "2P" if sep else "1P")
            top = 16
            strip = "".join('<i class="s%d"></i>' % (0 if not x else 1 if x < 4 else 2 if x < 8 else 3) for x in m)
            c = 4 if n >= 11 else 3 if n >= 7 else 2 if n >= 3 else 1
            rows += '<tr><td>%s%s</td><td class="sp">%s</td><td class="strip">%s</td><td class="cnt"><span><i class="c%d" style="width:%d%%"></i></span> <b>%d</b> <small>/%d</small></td><td class="n">%s</td><td>%s</td></tr>' % (
                name, " <small>(separate only)</small>" if sep else "", k.replace(" ", ", "), strip, c, 100 * n / len(SER), n, len(SER), r1(a), seen(s) if s else "Never")
        out += '<table class="often"><thead><tr><th>%s. %s</th><th>Spec points</th><th>Series</th><th>Series (of %d)</th><th class="n">Marks per paper</th><th>Last seen</th></tr></thead><tbody>%s</tbody></table>' % (t, TOPICS[t], len(SER), rows)
    return out


def page():
    names = {n for t in IDEAS.values() for _, k in t for n in k.split()}
    left = [k for k in S if k not in names and "Units" not in S[k][1]]
    if left:
        raise SystemExit("ideas leave out " + ", ".join(left))
    long = [p for p in P if p["m"] in (5, 6)]
    lc = lambda f: "; ".join("%s %d" % x for x in collections.Counter(f(p) for p in long).most_common(4))
    mv = lambda f: pct(marks([p for p in P if f(p["m"])]), marks(P))
    mc = lambda f: pct(sum(f(p["m"]) for p in P), len(P))
    B = [("1", lambda m: m == 1), ("2", lambda m: m == 2), ("3", lambda m: m == 3), ("4", lambda m: m == 4), ("5", lambda m: m == 5), ("6+", lambda m: m > 5)]
    expl, calc, word = full(M.of("qt", "explanation (1 to 4 marks)")), full(M.of("qt", "calculation")), full(M.of("cw", "Explain"))
    exp, pr = full(M.of("qt", "experimental method")), full(M.prac)
    one = full([p for p in P if "substitute or rearrange one equation" in p["maths"]])
    pm = {k: per([p for p in M.prac if p["pp"] == k], k) for k in A}
    find = [("Every topic is examined every series, but the weight swings a long way.", "Forces and motion has been anywhere from %s of Paper 1P in a single series. Last year's paper does not predict next year's balance, so revision has to cover the whole specification." % V["f_series"]),
            ("Written explanations cost the most marks.", "Every sub-question was sorted by what it asks students to do, whatever its command word. On explanation questions (a written reason worth 1 to 4 marks), most students got full marks on only %d%% of those examiners rated, against %d%% for calculations. Explanation questions are about a quarter of the marks on both papers. Questions that begin with the command word \"Explain\" are hardest of all: %d%%." % (expl[1], calc[1], word[1])),
            ("Calculations are about 30% of the marks and are mostly done well.", "Recalling an equation and substituting is secure. Marks go on unit conversions and powers of ten, on carrying a value through two or three steps, and on not saying what the answer shows."),
            ("A core of ideas comes up almost every series and carries the most marks.", "On Paper 1P: current-voltage graphs and components, conduction, convection and radiation, series and parallel circuits, pressure and velocity-time graphs. On Paper 2P: momentum, transformers, moments, the Big Bang and red-shift, specific heat capacity and static electricity. The section \"How often each idea comes up\" covers the whole specification."),
            ("Paper 2P is about two-thirds (%d%%) separate-only content." % V["ponly"], "The other third goes back over Paper 1P content, often more deeply, so separate students need both papers' content secure. Paper 1P has essentially no separate-only content."),
            ("Practical skills are the main demand on about one mark in seven.", "Density, refractive index and the penetration of radiation lead on Paper 1P; speed of sound, specific heat capacity and the oscilloscope on Paper 2P. Method answers often fall short, and examiners say the best answers come from students who have done the practical."),
            ("The same confusions come back every year.", "Motor effect and induction, moment and momentum, positive charge \"moving\" in static electricity, gas particles hitting each other instead of the walls, contamination and irradiation. The misconceptions section gives the wording that earns the marks for each."),
            ("Quiet is not the same as gone.", "The board samples the specification rather than rotating it. In the frequency tables, a last-seen date before June 2024 is highlighted so these are easy to check.")]
    say = [(39, "Read the command word: describe is not explain"), (38, "Show all working so method marks can be given"), (31, "Use the marks as a guide to how many ideas are needed"), (28, "Convert units to SI before substituting"), (24, "Draw labelled diagrams, with a ruler"), (21, "Students often give one idea where several are needed"), (16, "The best practical answers come from students who did the practical")]
    H = []
    a = H.append
    a('<p class="kick">Edexcel International GCSE Physics (4PH1) · teacher summary · December 2026</p><h1>Physics marks are lost in the writing, not the sums</h1>')
    a("<p>Every released Edexcel International GCSE Physics Paper 1P and Paper 2P from June 2019 to November 2025: %d papers, %s sub-questions and %s marks, with the examiners' reports. Combined-science (Double Award, 4SD0) students sit Paper 1P only; separate Physics (4PH1) students sit Paper 1P and Paper 2P. No count or average here includes a paper Pearson has not released.</p>" % (sum(N.values()), V["parts"], V["marks"]))
    a('<h3>In this summary</h3><ol class="toc"><li>Misconceptions and how to get the marks</li><li>Marks per topic</li><li>Command words and skills</li><li>Marks per practical</li><li>Examiner feedback</li><li>Revision advice</li></ol><p class="toc2">Reference: how the papers work, how often each idea comes up, reading the figures</p>')
    a('<h2>Key findings</h2><ol class="find">' + "".join("<li><b>%s</b> %s</li>" % f for f in find) + "</ol>")
    a('<h2 class="new">1. Misconceptions and how to get the marks</h2><p>The patterns that cost the most marks, each with a real example from the examiners\' reports and the answer that earns the marks.</p>')
    a(earns("Explaining a mechanism in linked steps", 'Most students got full marks on only %d%% of rated "Explain" sub-questions. Paper 1P January 2022 Q12(b)(i), why a motor coil turns: few got all 4 marks.' % word[1], "Current in the coil has a magnetic field; the fields interact; this gives a force; the forces on opposite sides of the coil are in opposite directions."))
    a(earns("Mixing up ideas that look alike", "Motor effect and induction, moment and momentum, contamination and irradiation return every year. Paper 2P June 2022 regional Q5(c)(ii) on induction: very few focused on the key physics.", "Induction: field lines are cut; a voltage is induced; free electrons feel a force; their movement is the current."))
    a(earns("Static charge described as moving positive charge (Paper 2P)", "Paper 2P January 2023 regional Q3(b): only a few described electron transfer.", "Friction transfers electrons; the material that gains electrons becomes negative, the other positive; opposite charges attract."))
    a(earns("Gas pressure without the walls", 'Particles "hit each other" instead of the container. Paper 1P November 2024 Q7(c)(i): about an even split between 0 and 3 marks.', "Particles collide with the walls; each collision exerts a force; force over an area is pressure. Hotter: faster, more frequent and harder collisions."))
    a(earns("Practical methods written from memory", "Most students got full marks on %d%% of rated experimental method questions. 16 reports say the best answers come from students who did the practical." % exp[1], "Name the instrument (a balance, not a scale), say what is measured and how, repeat and take a mean, and put units in the table headings only."))
    a(earns("Units and powers of ten", "Unit conversions are the maths error examiners name most, then rearranging and powers of ten. Single-equation substitution is secure: most students got full marks on %d%% of rated questions." % one[1], "Convert to SI before substituting: hours to seconds, kJ to J, mA to A, cm to m, and °C to K for gas laws. Write the equation, substitute, then rearrange."))
    a("<h3>Errors examiners name most often</h3>" + table(["What students write or think", "Where", "What earns the marks"], SLIPS, "slips"))
    a('<h2 class="new">2. Marks per topic</h2><p>How many marks each topic carries, not how well students score on it (that is the last column of the tables below). Average marks per paper for each topic (Paper 1P is out of 110, Paper 2P out of 70). The bar shows the lowest and highest in any single series, the dot the average.</p>' + topics())
    a("<h3>Sub-topics: marks per paper and how students did</h3><p>The last column is the share of rated sub-questions where most students got full marks, from the examiners' own words (shown where at least 20 were rated, or 15 for question types and command words).</p>" + subtopics())
    a('<h2 class="new">3. Command words and skills</h2><p>"How students did" comes from the examiners\' own words about how many candidates got full marks on a sub-question (for example "about a third", "most"). Examiners gave such a figure for %d sub-questions. The percentages are the share of those rated questions where most students (more than half) got full marks. Question type is what the question asks students to do, judged from the question and its mark scheme; command word is the first word of the question.</p>' % V["rated"])
    a('<div class="two"><div><h3>By skill (marks per paper)</h3>%s</div><div><h3>By command word (marks per paper)</h3>%s</div></div>' % (bykind("qt", M.QT, 15), bykind("cw", ["Calculate", "Explain", "Describe", "State", "Draw", "Complete", "Give", "Determine", "Which", "Discuss", "Show that", "Suggest"], 15)))
    a("<h3>Questions by mark value</h3>" + table(["Marks per sub-question"] + ["#" + b for b, _ in B], [["<b>Share of sub-questions</b>"] + ["%d%%" % mc(f) for _, f in B], ["<b>Share of marks</b>"] + ["%d%%" % mv(f) for _, f in B]]))
    a("<p>Long answers: %d sub-questions are worth 5 or 6 marks (%d on Paper 1P, %d on Paper 2P), usually one or two per paper. By style: %s. By topic: %s. They are where a planned, sequenced answer pays, and where examiners most often say students wrote too little.</p>" % (len(long), sum(p["pp"] == "1P" for p in long), sum(p["pp"] == "2P" for p in long), lc(lambda p: p["qt"]), lc(lambda p: TOPICS[S[p["sp"]][0]])))
    a("<h3>Has the mix of skills changed over time?</h3>" + years() + "<p>No real shift. Each style stays within a few percentage points from year to year (2024 had slightly fewer calculation marks and more drawing and graph work), so the balance is stable enough to plan teaching and mock papers around.</p>")
    a('<h2 class="new">4. Marks per practical</h2><div class="big"><div><b>%s marks</b>per Paper 1P on practical skills (%d%% of the paper)</div><div><b>%s marks</b>per Paper 2P on practical skills (%d%% of the paper)</div><div><b>%d%%</b>of %d rated practical sub-questions where most students got full marks</div></div>' % (r1(pm["1P"]), V["prac1"], r1(pm["2P"]), V["prac2"], pr[1], pr[0]))
    a("<p>Marks on sub-questions whose main point is the named practical. Papers also use these practicals as a setting for calculations and graph work, so the practical matters more than these marks alone suggest. Students who have done the practical write better method answers, so these are worth running, not just describing.</p>" + practicals())
    a('<h2 class="new">5. Examiner feedback</h2><p>For each question type: how much it is worth, how students did, why examiners say marks were lost and what earns them. Reasons are counted from the ' + V["nerr"] + ' specific errors examiners named in their reports.</p>' + feedback())
    a('<h3>What examiners say again and again</h3><p>Number of the 42 examiner reports with general comments that make the point.</p><div class="say">' + "".join("<div><b>%d</b><span>%s</span></div>" % x for x in say) + "</div>")
    a('<h2 class="new">6. Revision advice</h2><div class="two"><div><h3>Combined science (Paper 1P)</h3><ul><li>Cover every non-P statement: Paper 1P samples widely and the topic balance swings.</li><li>Make linked-step explanations a routine: one idea per mark, each linked to the next with "so" or "which means".</li><li>Drill the core equations with units first: V = IR, <span class="nw">v² = u² + 2as</span>, pressure difference, density, power and energy.</li><li>Teach circuit drawing and symbols explicitly; they are cheap marks lost every year.</li><li>Do the named practicals and have students write the method from what they did.</li></ul></div><div><h3>Separate science (Papers 1P and 2P)</h3><ul><li>Everything for combined, plus the P statements, which carry two-thirds of Paper 2P.</li><li>Paper 2P is a third shared content asked more deeply, so revisit Paper 1P topics in Year 11.</li><li>Prioritise generation methods (4.19P), specific heat capacity (5.13P, 5.14P), transformers (6.19P), the oscilloscope and speed of sound (3.25P to 3.27P), momentum and moments.</li><li>Static charge, red-shift and the CMBR need precise wording; practise against the mark scheme.</li></ul></div></div>')
    a('<h3>The ideas worth the most marks</h3><p>Average marks per paper on each idea. Paper 2P includes the shared ideas it revisits, so separate students can see where Paper 1P content returns. Practise these every year.</p><div class="two"><div><h3>Paper 1P (both routes)</h3>%s</div><div><h3>Paper 2P (separate only)</h3>%s</div></div>' % (worth("1P"), worth("2P")))
    a('<h2 class="new">Equations to practise</h2><p>Calculations are about %d%% of Paper 1P and %d%% of Paper 2P marks, steady from year to year. Since 2022 an equation sheet has been provided in almost every series and is confirmed for 2025 to 2027, so marks for recalling an equation are rare: the skill to teach is choosing the right equation, converting units and rearranging. Marks below are calculation marks where the equation is the main point.</p><div class="two"><div><h3>Paper 1P</h3>%s</div><div><h3>Paper 2P</h3>%s</div></div>' % (V["calc1"], V["calc2"], equations("1P"), equations("2P")))
    a("<p class='kick ref'>Reference</p><h2>How the papers work</h2>" + table(["", "Paper 1P", "Paper 2P"], [
        ["<b>Who sits it</b>", "Double Award (combined science, 4SD0) and separate Physics (4PH1) students: the same paper", "Separate Physics (4PH1) students only"], ["<b>Time and marks</b>", "2 hours, 110 marks", "1 hour 15 minutes, 70 marks"], ["<b>Content</b>", "All statements not marked P", "All statements, mainly the bold P statements"],
        ["<b>Separate-only content</b>", "None in practice", "About two-thirds of the marks"], ["<b>Calculations</b>", "About %d%% of marks" % V["calc1"], "About %d%% of marks" % V["calc2"]], ["<b>Practical skills</b>", "%d%% as the main demand" % V["prac1"], "%d%% as the main demand" % V["prac2"]], ["<b>Papers analysed</b>", "%d (%d series, main and regional versions)" % (N["1P"], len(SER)), str(N["2P"])]]))
    a("<ul><li>Regional (R) papers are a different paper set for another time zone in the same series. A student sits one or the other; both are counted.</li><li>June 2020 was never sat; November 2020 reused it and is counted once. June 2021 was written but not sat; it is counted and has no examiner report.</li><li>Every paper since June 2022, apart from January 2023, came with an equation booklet, and Pearson has confirmed a formulae sheet for the 2025, 2026 and 2027 exams. Students still need to choose and rearrange the equation.</li></ul>")
    a('<h2 class="new">How often each idea comes up</h2><p>The content statements grouped into %d teachable ideas (unit statements left out; units are tested inside other questions). The bar shows the number of exam series (of %d) in which the idea came up in a released paper: on Paper 1P for ideas both routes study, on Paper 2P for separate-only ideas. A rare or long-unseen idea is not a prediction either way.</p>' % (sum(map(len, IDEAS.values())), len(SER)))
    a('<p class="key"><span><i class="c4"></i>11 or more series</span><span><i class="c3"></i>7 to 10</span><span><i class="c2"></i>3 to 6</span><span><i class="c1"></i>1 or 2</span><span><b class="old">Last seen in bold</b> = last seen before June 2024</span></p><p class="key">Strip: one cell per series, June 2019 to November 2025 <span><i class="s0"></i>no marks</span><span><i class="s1"></i>under 4</span><span><i class="s2"></i>4 to 7</span><span><i class="s3"></i>8 or more</span></p>' + how_often())
    a('<h2>Reading the figures</h2><ul><li>How often an idea came up counts any sub-question tagged with one of its spec points. Marks are split equally between a sub-question\'s tagged points.</li><li>Series = the %d exam series from June 2019 to November 2025. Papers = the %d papers of each kind (main and regional versions).</li><li>"Most got full marks" is the examiners\' own approximate words, given for %d of %s sub-questions; it is not a measured success rate. "Most" means more than half; often it is 50%% to 75%% of candidates.</li><li>Paper 1P is the same paper for combined and separate students, so every Paper 1P figure applies to both routes.</li></ul>' % (len(SER), N["1P"], V["rated"], V["parts"]))
    return '<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Edexcel International GCSE Physics: teacher summary</title><style>' + CSS + "</style></head><body>" + "".join(H) + "</body></html>"


CSS = """
@page{size:A4;margin:14mm 14mm 13mm}*{box-sizing:border-box}
body{font:9.2pt/1.42 Inter,Arial,sans-serif;color:#222;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1{font-size:23pt;line-height:1.1;margin:0 0 8pt;max-width:130mm}h2{font-size:14pt;margin:14pt 0 5pt}h3{font-size:10pt;margin:10pt 0 4pt}h4{font-size:9.5pt;margin:0 0 2pt}h4 small{font-weight:400;display:block}
h2,h3,h4{break-after:avoid;color:#111}p{margin:0 0 6pt}.new{break-before:page;margin-top:0}.kick{color:#9b0f3f;font-weight:600;font-size:8.5pt}.ref{margin-top:14pt}
small,.few{font-size:7.6pt;color:#555}ul,ol{margin:0 0 6pt;padding-left:14pt}li{margin-bottom:3pt}.toc{columns:2;margin-bottom:2pt}.toc2{color:#444}.find li{margin-bottom:5pt}.find b{display:block}
table{border-collapse:collapse;width:100%;margin:0 0 8pt;font-size:8.3pt}th{font-size:7.6pt;text-align:left;vertical-align:bottom;border-bottom:1.2pt solid #222;padding:2pt 5pt 3pt 0;line-height:1.25}
td{padding:2.6pt 5pt 2.6pt 0;border-bottom:.5pt solid #d9cfc9;vertical-align:top}tr{break-inside:avoid}thead{display:table-header-group}.n{text-align:right;padding-right:9pt}
.two{display:grid;grid-template-columns:1fr 1fr;gap:9mm}.two>div{min-width:0}.tight td,.tight th{padding-right:3pt}.tight .n{padding-right:6pt}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:7mm;padding:6pt 0;border-bottom:.5pt solid #d9cfc9;break-inside:avoid}.pair p{margin:0}.ans{background:#fdf3ee;border-left:2pt solid #9b0f3f;padding:5pt 7pt}.ans small{color:#9b0f3f;font-weight:600}
.slips{font-size:7.9pt;line-height:1.3}.slips td{padding:2pt 5pt 2pt 0}.slips td:first-child{width:33%}.slips td:nth-child(2){width:13%}
.bar{display:inline-block;height:6.5pt;background:#1b7a87;vertical-align:-.5pt}.tight .got{width:7mm}.got{display:inline-block;width:11mm;height:6.5pt;background:#f1ddd4;vertical-align:-.5pt}.got i{display:block;height:100%;background:#5a4f4f}
.subs td{white-space:nowrap}.subs td:first-child{white-space:normal;width:32%}.subs tbody{break-inside:avoid}.top td{font-weight:700;padding-top:6pt}.top small,.top .few{font-weight:400}
.rng{width:26mm}.rng span{position:relative;display:block;height:9pt}.rng i{position:absolute;top:3pt;height:4pt;background:#eab8a4}.rng b{position:absolute;top:1.5pt;width:7pt;height:7pt;margin-left:-3.5pt;border-radius:50%;background:#9b0f3f}.ax{display:flex;justify-content:space-between;font-size:7pt;color:#555;border:0;padding-right:0}.ax span{width:0;display:flex;justify-content:center}
.big{display:grid;grid-template-columns:repeat(3,1fr);gap:6mm;margin:4pt 0 9pt}.big div{border-top:1.5pt solid #9b0f3f;padding-top:4pt}.big b{display:block;font-size:15pt}
.say{display:grid;grid-template-columns:1fr 1fr;gap:5pt 8mm}.say div{display:flex;gap:8pt;align-items:baseline;border-bottom:.5pt solid #d9cfc9;padding-bottom:3pt}.say b{font-size:13pt;width:18pt}
.often{break-inside:avoid;margin-bottom:9pt}.often th:first-child{font-size:9pt;width:33%}.often .sp{width:19%;font-size:7.4pt;color:#444}.strip{white-space:nowrap}.strip i,.key i{display:inline-block;width:5.4pt;height:8pt;margin-right:1pt;vertical-align:-1pt}.key i{width:9pt;margin-right:3pt}
.s0{background:#f3ebe7}.s1{background:#efb9a2}.s2{background:#d0694a}.s3{background:#7d0b33}.c1{background:#f0d3c6}.c2{background:#e6a78e}.c3{background:#d0694a}.c4{background:#7d0b33}
.cnt{white-space:nowrap}.cnt span{display:inline-block;width:14mm;height:7pt;background:#f3ebe7;vertical-align:-1pt}.cnt i{display:block;height:100%}.old{color:#9b0f3f;font-weight:700}.nw{white-space:nowrap}.key span{margin-left:8pt}.key{font-size:8pt;margin-bottom:4pt}
"""
