# Energy stars S34 Work done (P4.11, P4.12) and S35 GPE and KE (P4.13, P4.14, P4.15).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/energy/misconceptions.md):
# not converting cm, mm, g, kJ to SI units; forgetting to square the speed; forgetting the square root; leaving out g;
# adding KE and GPE instead of subtracting; not knowing work done = energy transferred (or = the drop in kinetic energy);
# thinking a car moving on the level changes its gravitational store; not seeing KE becomes GPE at the top of a throw.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# On Earth, g = 10 N/kg is always stated in the stem.


def r6(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


def fa(x, sf=None):
    """A number as the page shows a numeric answer: whole numbers as they are, otherwise 3 s.f. (or sf), standard form from 1 000 000 or below 0.001."""
    import math
    x = float(x)
    sups = dict(zip("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻"))
    def group(t):
        w = t.split(".")[0].lstrip("-")
        return t if len(w) < 5 else t.replace(w, "{:,}".format(int(w)).replace(",", " "), 1)
    if not sf and x.is_integer() and abs(x) < 1e6:
        return group(str(int(x))).replace("-", "−")
    p = sf or 3
    if x and (abs(x) >= 1e6 or abs(x) < 1e-3):
        e = math.floor(math.log10(abs(x))); m = x / 10 ** e
        if abs(float("%.*e" % (p - 1, m))) >= 10:
            m /= 10; e += 1
        ms = "%.*f" % (p - 1, m)
        if not sf:
            ms = ms.rstrip("0").rstrip(".") if "." in ms else ms
        return ms.replace("-", "−") + " × 10" + "".join(sups[c] for c in str(e))
    t = "%.*g" % (p, x)
    if not sf:
        f = float(t); t = str(int(f)) if f.is_integer() else repr(f)
    return group(t).replace("-", "−")


def gp(x):
    """A number in full, digits grouped in threes from 10 000 up: 12000000 -> '12 000 000'."""
    s = ("%.6f" % x).rstrip("0").rstrip(".")
    w, _, d = s.partition(".")
    if len(w.lstrip("-")) > 4:
        w = "{:,}".format(int(w)).replace(",", " ")
    return w.replace("-", "−") + ("." + d if d else "")


def _split_by(item_id, notes, levels=(1, 2, 3)):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].startswith(item_id):
            for v in it["variants"]:
                v.pop("_b", None)


def _set(item_id, **k):
    for it in items:
        if it["id"] == item_id:
            it.update(k)


# =====================================================================
# S34 Work done
# =====================================================================

# ---------------- P4.11 work done = force × distance moved ----------------
v = []
for txt, F, Fk, d, dk, b in [
        ("A student pushes a trolley with a steady force of 40 N. The trolley moves 15 m in the direction of the push.", 40, 1, 15, 1, 0),
        ("A dog pulls a sledge with a steady force of 120 N. The sledge moves 25 m in the direction of the pull.", 120, 1, 25, 1, 0),
        ("A winch pulls a boat up a beach with a steady force of 750 N. The boat moves 12 m in the direction of the pull.", 750, 1, 12, 1, 0),
        ("A shopper pushes a loaded trolley with a steady force of 35 N. It moves 8.0 m in the direction of the push.", 35, 1, 8, 1, 0),
        ("A rope pulls a crate across a floor with a steady force of 64 N. The crate moves 2.5 m in the direction of the pull.", 64, 1, 2.5, 1, 0),
        ("The driving force on a bicycle is a steady 40 N. The bike moves 300 m forwards.", 40, 1, 300, 1, 0),
        ("A student pulls a drawer open with a steady force of 50 N. The drawer moves 60 cm in the direction of the pull.", 50, 1, 60, 0.01, 1),
        ("A spring balance pulls a block along a bench with a steady force of 12 N. The block moves 45 cm in the direction of the pull.", 12, 1, 45, 0.01, 1),
        ("A hammer pushes a nail into wood with an average force of 800 N. The nail moves 25 mm into the wood.", 800, 1, 25, 0.001, 1),
        ("A door closer pushes a door with a steady force of 200 N. The edge of the door moves 35 cm in the direction of the push.", 200, 1, 35, 0.01, 1),
        ("A press pushes down on a metal sheet with an average force of 6000 N. The sheet is squashed by 12 mm in the direction of the force.", 6000, 1, 12, 0.001, 1),
        ("A toy's motor pulls it with a steady force of 1.5 N. The toy moves 80 cm in the direction of the pull.", 1.5, 1, 80, 0.01, 1),
        ("A tractor pulls a trailer with a steady force of 2.5 kN. The trailer moves 40 m in the direction of the pull.", 2.5, 1000, 40, 1, 2),
        ("A crane lifts a steel beam with a steady upward force of 1.2 kN. The beam rises 15 m.", 1.2, 1000, 15, 1, 2),
        ("A tug boat pulls a ship with a steady force of 0.80 kN. The ship moves 250 m in the direction of the pull.", 0.8, 1000, 250, 1, 2),
        ("A lift motor raises a lift with a steady upward force of 4.0 kN. The lift rises 3.5 m.", 4, 1000, 3.5, 1, 2),
        ("A car's brakes give a steady backward force of 15 kN. The car moves 12 m while braking.", 15, 1000, 12, 1, 2),
        ("A horse pulls a cart with a steady force of 3.6 kN. The cart moves 25 m in the direction of the pull.", 3.6, 1000, 25, 1, 2)]:
    import re as _re
    f0 = _re.search(r"([\d.]+) k?N\b", txt).group(1)
    d0 = _re.search(r"(?:moves|rises|by) ([\d.]+) (?:cm|mm|m)\b", txt).group(1)
    v.append({"txt": txt, "F": F, "Fk": Fk, "d": d, "dk": dk, "answer": r6(F * Fk * d * dk), "_b": b,
              "f0": f0, "d0": d0, "dv": "100" if dk == 0.01 else "1000", "dm": gp(d * dk), "FN": gp(F * Fk), "ans": fa(F * Fk * d * dk)})
numeric("S34-01", "P4.11", 1, "{txt} How much work is done by the force?", "J", v,
        "Work done = force × distance moved in the direction of the force, with the force in newtons and the distance in metres.\n1 cm = 0.01 m\n1 mm = 0.001 m\n1 kN = 1000 N",
        ["work done", "force", "distance moved"],
        wrong_from=["F*d", "F/d", "d/F", "F*Fk*d*dk/1000", "F*Fk*d*dk*1000", "F*Fk*d", "F*d*dk", "F*Fk*d*dk*10", "F*Fk*d*dk/10"])
_split_by("S34-01", notes=("newtons and metres", "distance in cm or mm", "force in kN"))
_set("S34-01a", feedback="Work done = force × distance moved in the direction of the force: newtons × metres gives joules.\nW = F × d\nW = {f0} × {d0}\nW = {ans} J")
_set("S34-01b", feedback="Use the distance in metres: 1 m is 100 cm, or 1000 mm.\nd = {d0} ÷ {dv}\nd = {dm} m\nW = F × d\nW = {f0} × {dm}\nW = {ans} J")
_set("S34-01c", feedback="Use the force in newtons: 1 kN = 1000 N.\nF = {f0} × 1000\nF = {FN} N\nW = F × d\nW = {FN} × {d0}\nW = {ans} J")

v = []
for txt, W, Wk, d, dk, b in [
        ("A steady push does 600 J of work moving a box 12 m across a floor.", 600, 1, 12, 1, 0),
        ("A steady pull does 900 J of work dragging a sledge 30 m.", 900, 1, 30, 1, 0),
        ("A winch does 2400 J of work pulling a boat 16 m up a ramp.", 2400, 1, 16, 1, 0),
        ("A steady push does 360 J of work moving a wheelbarrow 4.5 m.", 360, 1, 4.5, 1, 0),
        ("A steady pull does 1500 J of work moving a cart 60 m.", 1500, 1, 60, 1, 0),
        ("A steady push does 84 J of work sliding a chair 3.5 m.", 84, 1, 3.5, 1, 0),
        ("A steady pull does 4.2 kJ of work dragging a log 35 m.", 4.2, 1000, 35, 1, 1),
        ("A winch does 18 kJ of work pulling a sledge 120 m up a slope.", 18, 1000, 120, 1, 1),
        ("A crane's cable does 2.4 kJ of work raising a load 8.0 m at a steady speed.", 2.4, 1000, 8, 1, 1),
        ("A horse does 7.5 kJ of work pulling a plough 30 m.", 7.5, 1000, 30, 1, 1),
        ("A motor does 36 kJ of work pulling a small cart 400 m.", 36, 1000, 400, 1, 1),
        ("A steady pull does 1.6 kJ of work dragging a crate 64 m.", 1.6, 1000, 64, 1, 1),
        ("A locomotive's driving force does 12 MJ of work moving a train 1.5 km.", 12, 1e6, 1.5, 1000, 2),
        ("A tug boat's pull does 4.5 MJ of work towing a barge 3.0 km.", 4.5, 1e6, 3, 1000, 2),
        ("A lorry's driving force does 36 MJ of work moving it 2.4 km.", 36, 1e6, 2.4, 1000, 2),
        ("A car's driving force does 0.90 MJ of work moving it 0.75 km.", 0.9, 1e6, 0.75, 1000, 2),
        ("A tractor's pull does 2.0 MJ of work moving a trailer 0.50 km.", 2, 1e6, 0.5, 1000, 2),
        ("A ship's engines do 60 MJ of work moving it 12 km.", 60, 1e6, 12, 1000, 2)]:
    import re as _re
    w0 = _re.search(r"do(?:es)? ([\d.]+) (?:kJ|MJ|J)", txt).group(1)
    d0 = _re.search(r"([\d.]+) (?:km|m)\b", txt).group(1)
    v.append({"txt": txt, "W": W, "Wk": Wk, "d": d, "dk": dk, "answer": r6(W * Wk / (d * dk)), "_b": b,
              "w0": w0, "d0": d0, "WJ": gp(W * Wk), "dm": gp(d * dk), "ans": fa(W * Wk / (d * dk))})
numeric("S34-02", "P4.11", 2, "{txt} Calculate the size of the force.", "N", v,
        "Work done = force × distance. Change the work to joules and the distance to metres first.\n1 kJ = 1000 J\n1 MJ = 1 000 000 J\n1 km = 1000 m\nPut the numbers in, then divide the work done by the distance.",
        ["work done", "force", "distance moved"],
        wrong_from=["W/d", "W*d", "d/W", "W*Wk*d*dk", "W*Wk/d", "W/(d*dk)", "d*dk/(W*Wk)", "W*Wk/(d*dk)/1000"])
_split_by("S34-02", notes=("joules and metres", "work in kJ", "work in MJ, distance in km"), levels=(2, 2, 3))
_set("S34-02a", feedback="W = F × d\n{w0} = F × {d0}\nF = {w0} ÷ {d0}\nF = {ans} N")
_set("S34-02b", feedback="Change the work to joules first: 1 kJ = 1000 J.\nW = {w0} × 1000\nW = {WJ} J\nW = F × d\n{WJ} = F × {d0}\nF = {WJ} ÷ {d0}\nF = {ans} N")
_set("S34-02c", feedback="Change the work to joules (1 MJ = 1 000 000 J) and the distance to metres (1 km = 1000 m) first.\n"
                         "W = {w0} × 1 000 000\nW = {WJ} J\nd = {d0} × 1000\nd = {dm} m\nW = F × d\n{WJ} = F × {dm}\nF = {WJ} ÷ {dm}\nF = {ans} N")

v = []
for txt, W, Wk, F, obj in [("A winch does 9.6 kJ of work pulling a boat with a steady force of 800 N.", 9.6, 1000, 800, "boat"),
                           ("A student does 450 J of work pushing a box with a steady force of 75 N.", 450, 1, 75, "box"),
                           ("A horse does 36 kJ of work pulling a cart with a steady force of 450 N.", 36, 1000, 450, "cart"),
                           ("A lift motor does 54 kJ of work raising a lift with a steady upward force of 6000 N.", 54, 1000, 6000, "lift"),
                           ("A boy does 84 J of work pulling a toy with a steady force of 12 N.", 84, 1, 12, "toy"),
                           ("A car's brakes do 300 kJ of work stopping it with a steady force of 7500 N.", 300, 1000, 7500, "car")]:
    v.append({"txt": txt, "W": W, "Wk": Wk, "F": F, "obj": obj, "answer": r6(W * Wk / F), "WJ": gp(W * Wk), "Fs": gp(F), "ans": fa(W * Wk / F)})
numeric("S34-03", "P4.11", 2, "{txt} How far does the {obj} move while the force acts on it?", "m", v,
        "Use the work done in joules: 1 kJ is 1000 J.\nW = {WJ} J\nW = F × d\n{WJ} = {Fs} × d\nd = {WJ} ÷ {Fs}\nd = {ans} m",
        ["work done", "distance moved"], wrong_from=["W/F", "W*F", "F/W", "W*Wk*F", "F/(W*Wk)", "W*Wk/F/1000"])

mcq("S34-04", "P4.11", 3,
    "A crane lifts a crate with a steady upward force of 3000 N. It raises the crate 12 m, then swings it 8.0 m sideways at the same height. How much work does the upward force do?",
    [o("36 000 J", True),
     o("60 000 J", why="That uses 12 + 8.0 = 20 m. Only the 12 m upwards is in the direction of the upward force; the sideways move is at right angles to it."),
     o("24 000 J", why="That uses the 8.0 m sideways. The upward force only does work while the crate moves upwards: 3000 × 12."),
     o("12 000 J", why="That uses 12 − 8.0 = 4 m. Moving sideways doesn't undo the lift: the work is 3000 N × 12 m.")],
    "Work done = force × distance moved in the direction of the force. The crate moves 12 m upwards.\nW = F × d\n= 3000 × 12\n= 36 000 J\nMoving sideways at the same height is at right angles to the upward force, so that force does no work then.",
    ["work done", "distance moved"], not_with=["S34-62"])

spot("S34-06", "P4.11", 2, "A drawer is pulled open with a steady force of 15 N. It moves 40 cm in the direction of the pull. A student calculates the work done.",
     ["d = 4.0 m", "W = F × d", "= 15 × 4.0", "= 60 J"], 0,
     [o("d = 0.40 m", True),
      o("d = 0.040 m", why="That divides by 1000, which changes mm to m. There are 100 cm in a metre, so 40 cm = 0.40 m."),
      o("d = 0.0040 m", why="That divides by 10 000. There are 100 cm in 1 m, so divide by 100: 40 cm = 0.40 m."),
      o("d = 40 m", why="That leaves the distance in centimetres. 40 cm is less than a metre: divide by 100 to get 0.40 m.")],
     "There are 100 cm in 1 m.\n40 cm = 0.40 m\nW = F × d\n= 15 × 0.40\n= 6.0 J\nDividing by 10 instead of 100 when changing cm to m is a common exam mistake.",
     ["work done", "unit conversion"], carried=[2, 3], not_with=["S34-61"])

spot("S34-07", "P4.11", 2, "A motor does 4.8 kJ of work pulling a load 16 m. A student calculates the force on the load.",
     ["4.8 kJ = 4.8 J", "W = F × d", "4.8 = F × 16", "F = 4.8 ÷ 16", "F = 0.30 N"], 0,
     [o("4.8 kJ = 4800 J", True),
      o("4.8 kJ = 480 J", why="1 kJ is 1000 J, so 4.8 kJ is 4800 J, not 480 J."),
      o("4.8 kJ = 48 000 J", why="That multiplies by 10 000. 1 kJ is 1000 J, so 4.8 kJ is 4800 J."),
      o("4.8 kJ = 0.0048 J", why="That divides by 1000. A kilojoule is bigger than a joule: multiply by 1000 to get 4800 J.")],
     "Change kJ to J before you substitute.\n4.8 kJ = 4800 J\nW = F × d\n4800 = F × 16\nF = 4800 ÷ 16\nF = 300 N\nNot converting kJ to J is the most common way marks are lost here.",
     ["work done", "force", "unit conversion"], carried=[2, 3, 4])

spot("S34-08", "P4.11", 2, "A horse pulls a cart with a steady force of 350 N. The cart moves 1200 m in the direction of the pull. A student calculates the work done, in kJ.",
     ["W = F × d", "= 350 × 1200", "= 420 000 J", "= 42 kJ"], 3,
     [o("= 420 kJ", True),
      o("= 4200 kJ", why="That divides by 100. There are 1000 J in 1 kJ, so divide by 1000: 420 kJ."),
      o("= 0.42 kJ", why="That divides by 1 000 000, which gives MJ. For kJ divide by 1000: 420 kJ."),
      o("= 42 000 kJ", why="That divides by 10. There are 1000 J in 1 kJ, so divide by 1000: 420 kJ.")],
     "The work done is 420 000 J. There are 1000 J in 1 kJ, so divide by 1000: 420 kJ.",
     ["work done", "unit conversion"])

twotier("S34-09", "P4.11", 2,
        "Amir pushes a crate with a steady force of 200 N for 6.0 m. Beth pushes another crate with a steady force of 300 N for 4.0 m. Both push in the direction the crate moves.",
        "Who does more work?",
        [o("Both do the same", True),
         o("Beth does more", why="Beth pushes harder, but over a shorter distance. 300 × 4.0 = 1200 J, the same as Amir's 200 × 6.0 = 1200 J."),
         o("Amir does more", why="Amir pushes further, but with a smaller force. 200 × 6.0 = 1200 J, the same as Beth's 300 × 4.0 = 1200 J.")],
        "Why?",
        [o("Force × distance is 1200 J for Amir and 1200 J for Beth.", True, sup="Both do the same"),
         o("Force × distance is 1200 J for Amir and 1800 J for Beth.", why="That uses Amir's 6.0 m for Beth. Beth pushes for 4.0 m: 300 × 4.0 = 1200 J.", sup="Beth does more"),
         o("Force × distance is 1200 J for Amir and 800 J for Beth.", why="That uses Amir's 200 N for Beth. Beth pushes with 300 N: 300 × 4.0 = 1200 J.", sup="Amir does more"),
         o("Force ÷ distance is 33 N/m for Amir and 75 N/m for Beth.", why="Work done is force × distance. It is not force ÷ distance. Both come to 1200 J.", sup="Beth does more")],
        "Work done = force × distance\nAmir: 200 × 6.0 = 1200 J\nBeth: 300 × 4.0 = 1200 J\nA bigger force over a shorter distance can do the same work.",
        ["work done", "force", "distance moved"])

multi("S34-10", "P4.11", 2, "In which of these does the person do work on the object? Choose all that apply.",
      [o("Pushing a trolley along a corridor", True),
       o("Lifting a bag onto a shelf", True),
       o("Holding a heavy bag still for five minutes", why="The bag doesn't move, so the distance moved is zero and no work is done on it, however tiring it feels."),
       o("Pushing hard against a wall that doesn't move", why="The wall doesn't move, so the distance is zero and the work done is force × 0, which is 0 J."),
       o("Carrying a bag at a steady speed and height along a level corridor", why="The person's force on the bag is upwards, but the bag moves sideways, at right angles to it. Its speed and height don't change, so no work is done on it.")],
      "Work is done on an object only when a force moves it a distance in the direction of the force. If the object doesn't move, or moves at right angles to the force, that force does no work on it.",
      ["work done", "distance moved"])

v = []
for F1, d1, F2, D, ymax, xmax, xstep in [(40, 10, 20, 25, 50, 25, 5), (60, 5, 30, 20, 70, 20, 5), (50, 8, 20, 20, 60, 20, 2),
                                         (30, 12, 44, 20, 50, 20, 2), (80, 4, 40, 10, 90, 10, 1)]:
    # tmax: one small square of force (2 N) over the longer of the two distances, the graph-reading tolerance
    v.append({"F1": F1, "d1": d1, "F2": F2, "D": D, "ymax": ymax, "xmax": xmax, "xstep": xstep, "tmax": 2 * max(d1, D - d1),
              "answer": F1 * d1 + F2 * (D - d1), "d2": D - d1, "w1": F1 * d1, "w2": F2 * (D - d1), "ans": fa(F1 * d1 + F2 * (D - d1))})
numeric("S34-11", "P4.11", 3,
        "A student pulls a sledge across snow. The graph shows the force she pulls with, in the direction the sledge moves, against the distance it moves. How much work does she do on the sledge altogether?",
        "J", v,
        "The force is {F1} N for the first {d1} m, then {F2} N for the next {d2} m. Find the work for each part and add them: this is the area under the force-distance graph.\n"
        "W = F × d\nW₁ = {F1} × {d1}\nW₁ = {w1} J\nW₂ = {F2} × {d2}\nW₂ = {w2} J\nW = {w1} + {w2}\nW = {ans} J",
        ["work done", "force", "distance moved"],
        wrong_from=["F1*D", "F2*D", "(F1+F2)*D", "F1*d1", "F2*(D-d1)", "F1*d1+F2*D", "(F1+F2)/2*D", "F1*d1*F2*(D-d1)"],
        tol={"abs_from_tmax": 1},
        graph=dict(kind="line", xlabel="distance moved in m", ylabel="force in N", xmax="{xmax}", xstep="{xstep}", ymax="{ymax}", ystep=10,
                   lines=[dict(pts=[[0, "{F1}"], ["{d1}", "{F1}"], ["{d1}", "{F2}"], ["{D}", "{F2}"]])]))

cols("S34-17", "P4.11", 3,
     "A worker pushes a heavy crate at a steady speed up a long, gentle ramp onto a lorry, instead of lifting it straight up. There is a little friction on the ramp. Compared with lifting it straight up, how big are the force she needs and the work she does? Choose one answer in each column.",
     [("The force she needs",
       [o("Smaller", True),
        o("The same", why="On a gentle ramp she only has to push against part of the crate's weight, plus friction, so she needs a smaller force."),
        o("Bigger", why="A long, gentle ramp lets her use a smaller force; the price is that she pushes over a longer distance.")]),
      ("The work she does",
       [o("Smaller", why="The crate gains the same gravitational potential energy either way, and she also does work against friction, so she can't do less work."),
        o("The same", why="It would be the same with no friction. Here she also does work against friction, so she does more work in total."),
        o("Bigger", True)])],
     "A ramp swaps a smaller force for a longer distance. The crate gains the same gravitational potential energy either way, but on the ramp she also does work against friction, which transfers extra energy to thermal stores. So the force is smaller and the work done is bigger.",
     ["work done", "force", "friction"], scale=True)

_W3 = ["It doubles", "It stays the same", "It halves", "It becomes 4 times as big"]
cols("S34-21", "P4.11", 2, "A force pushes a box across a floor. What happens to the work done by the force in each case? Choose one answer in each column.",
     [("The force is doubled; the distance stays the same",
       [o(_W3[0], True),
        o(_W3[1], why="Work done = force × distance. With the same distance, twice the force means twice the work."),
        o(_W3[2], why="A bigger force does more work over the same distance, not less."),
        o(_W3[3], why="Only the force has doubled, so the work doubles. It would be 4 times only if the distance doubled too.")]),
      ("The force is doubled; the distance is halved",
       [o(_W3[1], True),
        o(_W3[0], why="The distance has halved as well: 2 × ½ = 1, so the work done is unchanged."),
        o(_W3[2], why="The force doubling cancels the distance halving: 2 × ½ = 1, so the work is unchanged."),
        o(_W3[3], why="Halving the distance halves the work again: 2 × ½ = 1, so it stays the same.")])],
     "Work done = force × distance. Double the force and the work doubles. Double the force and halve the distance and the two changes cancel, so the work stays the same.",
     ["work done", "force", "distance moved"])

# ---------------- P4.12 work done = energy transferred ----------------
v = []
for F, d in [(80, 25), (65, 40), (120, 15), (48, 25), (60, 7.5), (150, 12)]:
    v.append({"F": F, "d": d, "answer": r6(F * d), "ans": fa(F * d)})
numeric("S34-05", "P4.12", 2, "A gardener pushes a wheelbarrow with a steady force of {F} N. It moves {d} m in the direction of the push. How much energy does the push transfer?",
        "J", v,
        "Work done = energy transferred, so the energy transferred is the work done by the push, in joules (1 J is 1 N m).\nW = F × d\nW = {F} × {d}\nW = {ans} J",
        ["work done", "energy transferred"], wrong_from=["F/d", "d/F", "F*d/1000", "F+d", "F*d/2"])

cols("S34-12", "P4.12", 1,
     "A student lifts a box onto a shelf at a steady speed. Her lifting force of 60 N raises the box 1.5 m. Choose one answer in each column.",
     [("Energy transferred to the box",
       [o("90 J", True),
        o("0 J", why="The box moves up, in the direction of her force, so work is done on it: 60 × 1.5 = 90 J, and work done = energy transferred."),
        o("40 J", why="That is 60 ÷ 1.5. Work done = force × distance. Here that is 60 × 1.5 = 90 J. Work done = energy transferred."),
        o("900 J", why="60 N is already the force, so don't multiply by g again: work done is 60 × 1.5 = 90 J.")]),
      ("How the energy is transferred",
       [o("Mechanically", True),
        o("By heating", why="Heating is a transfer caused by a temperature difference. A force moving an object transfers energy mechanically."),
        o("Electrically", why="Electrical transfers need a current. A force moving an object transfers energy mechanically."),
        o("By radiation", why="Radiation transfers energy by waves such as light or infrared. A force moving an object transfers energy mechanically.")])],
     "Work done = force × distance\n= 60 × 1.5\n= 90 J\nWork done = energy transferred, so 90 J goes to the box's gravitational store. When a force moves an object, the energy is transferred mechanically.",
     ["work done", "energy transferred", "mechanically"])

mcq("S34-13", "P4.12", 1, "What is work done?",
    [o("The energy transferred by a force that moves an object", True),
     o("The energy transferred by a force that holds an object still", why="If the object doesn't move, the distance is zero and no work is done. Work is done when a force moves an object."),
     o("The size of a force that moves an object", why="Work is not a force: it is measured in joules, not newtons. It is the energy transferred by the force."),
     o("The size of a force that holds an object still", why="Work is energy, in joules, not a force in newtons, and a force that doesn't move anything does no work.")],
    "Work done is the energy transferred when a force moves an object in the direction of the force. Work done = energy transferred, both in joules.",
    ["work done", "energy transferred"])

typed("S34-14", "P4.12", 1,
      "A cyclist brakes and stops. The friction force from the brake pads does work on the wheels. Which energy store of the brakes and wheels increases?",
      "One or two words",
      ["thermal", "thermal store", "thermal energy store", "thermal energy", "the thermal store", "thermal energy stores", "thermal stores", "heat", "heat energy", "heat store",
       "internal", "internal energy", "thermal store of the brakes", "thermal store of the brakes and wheels", "thermal store of the wheels", "thermal energy of the brakes",
       "thermal (heat)", "thermal or heat", "kinetic to thermal", "from kinetic to thermal", "kinetic store to thermal store", "kinetic energy to thermal energy",
       "kinetic to heat", "kinetic energy to heat",
       "thermal not kinetic", "thermal store not kinetic store", "thermal store not kinetic", "thermal store not the kinetic store", "the thermal store not the kinetic store",
       "thermal energy not kinetic energy", "thermal energy not kinetic", "heat not kinetic", "thermal store of the brakes not the kinetic store",
       "the thermal store of the brakes not the kinetic store", "thermal store of the brakes and wheels not the kinetic store",
       "thermal stores of the brakes wheels and surroundings", "thermal stores of the brakes wheels and the surroundings", "thermal store of the brakes and the surroundings",
       "thermal store of the brakes and surroundings", "thermal stores of the brakes and wheels and the surroundings", "thermal store of the brakes wheels and air"],
      ["kinetic and thermal", "thermal and kinetic", "kinetic and heat", "thermal store of the surroundings", "thermal store of the air", "thermal energy of the surroundings",
       "thermal energy of the air", "kinetic", "kinetic store", "kinetic energy", "chemical", "chemical store", "chemical energy", "gravitational", "gravitational store", "gravitational potential",
       "gravitational potential energy", "elastic", "elastic store", "elastic potential", "sound", "sound energy", "nuclear", "magnetic", "electrostatic", "electrical", "light",
       "friction", "mechanical", "thermal and sound", "heat and sound", "thermal and sound energy", "thermal and light", "lost as heat", "heat lost", "wasted as heat"],
      ["Thermal", "thermall", "thermal stores", "the thermal energy store", "Heat", "heat energy store", "their thermal store", "a thermal store", "thermal energy store of the brakes", "kinetic to thermal",
       "from kinetic to thermal", "kinetic energy to heat", "thermal store of the brake pads",
       "thermal, not kinetic", "the thermal store of the brakes, not the kinetic store", "thermal stores of the brakes, wheels and surroundings"],
      ["kinetic and thermal", "thermal store of the surroundings", "thermal energy of the air", "heat in the surroundings", "kinetic", "kinetic energy", "sound", "chemical", "gravitational potential", "elastic", "light", "friction", "electrical", "mechanical", "thermal and sound", "heat and sound", "lost as heat", "thermal and light"],
      "The friction force does work on the brakes and wheels, transferring energy mechanically from the bike's kinetic store to the thermal stores of the brakes and wheels: they get warmer.",
      ["work done", "thermal store", "friction"],
      rw={"kinetic and thermal": "Only one of their stores increases. The bike's kinetic store decreases; the thermal store of the brakes and wheels increases.",
          "thermal and kinetic": "Only one of their stores increases. The bike's kinetic store decreases; the thermal store of the brakes and wheels increases.",
          "kinetic and heat": "Only one of their stores increases. The bike's kinetic store decreases; the thermal store of the brakes and wheels increases.",
          "thermal store of the surroundings": "The question asks about the brakes and wheels. Their thermal store increases first; some energy later spreads to the surroundings.",
          "thermal store of the air": "The question asks about the brakes and wheels. Their thermal store increases first; some energy later spreads to the air.",
          "thermal energy of the air": "The question asks about the brakes and wheels. Their thermal store increases first; some energy later spreads to the air.",
          "thermal energy of the surroundings": "The question asks about the brakes and wheels. Their thermal store increases first; some energy later spreads to the surroundings.",
          "kinetic": "The bike's kinetic store decreases as it stops. That energy goes into the thermal stores of the brakes and wheels.",
          "kinetic store": "The bike's kinetic store decreases as it stops. That energy goes into the thermal stores of the brakes and wheels.",
          "kinetic energy": "The bike's kinetic store decreases as it stops. That energy goes into the thermal stores of the brakes and wheels.",
          "chemical": "Braking doesn't fill a chemical store. The brakes and wheels get warmer: their thermal store increases.",
          "chemical store": "Braking doesn't fill a chemical store. The brakes and wheels get warmer: their thermal store increases.",
          "chemical energy": "Braking doesn't fill a chemical store. The brakes and wheels get warmer: their thermal store increases.",
          "gravitational": "The bike doesn't rise, so its gravitational store doesn't change. The brakes get warmer: their thermal store increases.",
          "gravitational store": "The bike doesn't rise, so its gravitational store doesn't change. The brakes get warmer: their thermal store increases.",
          "gravitational potential": "The bike doesn't rise, so its gravitational store doesn't change. The brakes get warmer: their thermal store increases.",
          "gravitational potential energy": "The bike doesn't rise, so its gravitational store doesn't change. The brakes get warmer: their thermal store increases.",
          "elastic": "Nothing is stretched or squashed and left that way. The brakes get warmer: their thermal store increases.",
          "elastic store": "Nothing is stretched or squashed and left that way. The brakes get warmer: their thermal store increases.",
          "elastic potential": "Nothing is stretched or squashed and left that way. The brakes get warmer: their thermal store increases.",
          "sound": "Sound is a way energy is transferred, not a store, and it ends up warming the surroundings. The brakes' thermal store increases.",
          "sound energy": "Sound is a way energy is transferred, not a store, and it ends up warming the surroundings. The brakes' thermal store increases.",
          "nuclear": "Braking doesn't change any nuclei. The brakes get warmer: their thermal store increases.",
          "magnetic": "No magnets are involved. The brakes get warmer: their thermal store increases.",
          "electrostatic": "No charges are moved apart. The brakes get warmer: their thermal store increases.",
          "electrical": "Electrical is a way of transferring energy (by a current), not a store. The brakes get warmer: their thermal store increases.",
          "light": "Light is radiation, a way of transferring energy, not a store. The brakes get warmer: their thermal store increases.",
          "friction": "Friction is the force doing the work. Name the store it fills: the thermal store of the brakes and wheels.",
          "mechanical": "Mechanically is how the energy is transferred, not a store. The store that increases is the thermal store.",
          "thermal and sound": "Sound is a way energy is transferred, not a store. The one store of the brakes and wheels that increases is thermal.",
          "heat and sound": "Sound is a way energy is transferred, not a store. The one store of the brakes and wheels that increases is thermal.",
          "thermal and sound energy": "Sound is a way energy is transferred, not a store. The one store of the brakes and wheels that increases is thermal.",
          "thermal and light": "Light is a way energy is transferred, not a store. The one store of the brakes and wheels that increases is thermal.",
          "lost as heat": "Name the store that increases. The energy isn't lost: it goes to the thermal store of the brakes and wheels.",
          "heat lost": "Name the store that increases. The energy isn't lost: it goes to the thermal store of the brakes and wheels.",
          "wasted as heat": "Name the store that increases. The energy isn't wasted away: it goes to the thermal store of the brakes and wheels."},
      accept_if=[["thermal"], ["heat"], ["internal"]],
      reject_words=["not", "chemical", "gravitational", "elastic", "nuclear", "magnetic", "electrostatic", "decreases", "falls", "less", "kinetic", "surroundings", "air", "environment", "sound", "light", "lost", "wasted"])

twotier("S34-15", "P4.12", 2,
        "A puck of mass 0.30 kg slides across a rough floor at 6.0 m/s. Friction slows it down until it stops. Air resistance can be ignored.",
        "How much work is done against friction as the puck stops?",
        [o("5.4 J", True),
         o("0 J", why="The puck slows down, so energy is transferred from its kinetic store. That transfer is the work done: ½ × 0.30 × 6.0² = 5.4 J."),
         o("10.8 J", why="That is 0.30 × 6.0², without the ½. KE = ½ × m × v², so KE is ½ × 0.30 × 6.0² = 5.4 J."),
         o("0.90 J", why="That is ½ × 0.30 × 6.0, with the speed not squared. KE is ½ × 0.30 × 6.0² = 5.4 J.")],
        "Why?",
        [o("All the puck's kinetic energy is transferred to thermal stores.", True, sup="5.4 J"),
         o("The puck ends with no kinetic energy, so no work is done.", why="Ending with zero kinetic energy shows the energy has been transferred. Emptying that store took 5.4 J of work against friction.", sup="0 J"),
         o("The work done is mass × speed², as the puck loses all its speed.", why="The kinetic energy has a ½ in it: KE = ½ × m × v², so KE is ½ × 0.30 × 6.0² = 5.4 J, and that is the work done.", sup="10.8 J"),
         o("Kinetic energy is ½ × mass × speed, and friction removes all of it.", why="KE = ½ × m × v²: the speed must be squared. ½ × 0.30 × 6.0² = 5.4 J.", sup="0.90 J")],
        "KE = ½ × m × v²\n= ½ × 0.30 × 6.0²\n= 5.4 J\nWork done = energy transferred: friction transfers all 5.4 J from the puck's kinetic store to thermal stores (of the puck, the floor and the surroundings), so 5.4 J of work is done against friction.",
        ["work done", "energy transferred", "kinetic store"])

v = []
for txt, E, Ek, d in [("A sledge has 1200 J in its kinetic store. A steady friction force stops it in 30 m.", 1200, 1, 30),
                      ("A loaded trolley has 2.4 kJ in its kinetic store. A steady friction force stops it in 16 m.", 2.4, 1000, 16),
                      ("A skater has 450 J in her kinetic store. A steady friction force stops her in 9.0 m.", 450, 1, 9),
                      ("A car has 90 kJ in its kinetic store. Its brakes give a steady friction force that stops it in 45 m.", 90, 1000, 45),
                      ("A puck has 36 J in its kinetic store. A steady friction force stops it in 1.2 m.", 36, 1, 1.2),
                      ("A cyclist and bike have 6.4 kJ in their kinetic store. The brakes give a steady friction force that stops them in 80 m.", 6.4, 1000, 80)]:
    import re as _re
    v.append({"txt": txt, "E": E, "Ek": Ek, "d": d, "answer": r6(E * Ek / d), "EJ": gp(E * Ek), "d0": _re.search(r"in ([\d.]+) m", txt).group(1), "ans": fa(E * Ek / d)})
numeric("S34-16", "P4.12", 3, "{txt} The ground is level. Calculate the size of the friction force.", "N", v,
        "The friction force does work equal to the energy it transfers: all the kinetic energy, in joules (1 kJ = 1000 J).\nW = {EJ} J\nW = F × d\n{EJ} = F × {d0}\nF = {EJ} ÷ {d0}\nF = {ans} N",
        ["work done", "energy transferred", "friction"], wrong_from=["E/d", "E*Ek*d", "d/(E*Ek)", "E*d", "E*Ek/d/2", "2*E*Ek/d"],
        not_with=["S34-64"])

multi("S34-18", "P4.12", 1, "Which of these quantities are measured in joules? Choose all that apply.",
      [o("Work done", True),
       o("Power", why="Power is the rate of doing work, measured in watts (W): joules per second."),
       o("Energy transferred", True),
       o("Force", why="Force is measured in newtons (N). Work done = force × distance. So newtons × metres gives joules."),
       o("Gravitational potential energy", True),
       o("Weight", why="Weight is a force, so it is measured in newtons (N). Weight × height gives the gravitational potential energy, in joules.")],
      "Work done and energy transferred are the same thing, so they have the same unit: the joule (J). Every energy store, such as gravitational potential energy, is measured in joules too. Forces, including weight, are in newtons; power is in watts.",
      ["work done", "energy transferred", "joule"])

mcq("S34-19", "P4.12", 2,
    "A student pushes a heavy box across a rough floor at a steady speed. Her push does 800 J of work on the box. Where does this 800 J of energy end up?",
    [o("All 800 J goes to thermal stores", True),
     o("All 800 J goes to the box's kinetic store", why="The box moves at a steady speed, so its kinetic store doesn't change. Friction transfers all 800 J to thermal stores."),
     o("Most goes to thermal stores, some to the box's kinetic store", why="The box moves at a steady speed, so its kinetic store doesn't change at all. All 800 J goes to thermal stores through friction."),
     o("Most goes to the box's kinetic store, some to thermal stores", why="The box's speed stays the same, so its kinetic store doesn't grow. Friction transfers all 800 J to thermal stores.")],
    "Work done = energy transferred, so 800 J is transferred. At a steady speed the box's kinetic store doesn't change, so friction transfers all 800 J to the thermal stores of the box, floor and surroundings. Energy is never destroyed.",
    ["work done", "energy transferred", "thermal store", "conservation of energy"])

v = []
for E, Ek, Es, obj in [(3.6, 1000, "3.6 kJ", "load"), (750, 1, "750 J", "bucket of water"), (48, 1000, "48 kJ", "lift"), (1.5, 1000, "1.5 kJ", "crate"),
                       (240, 1, "240 J", "box of books"), (12, 1000, "12 kJ", "steel beam")]:
    v.append({"E": E, "Ek": Ek, "Es": Es, "obj": obj, "answer": r6(E * Ek), "ans": fa(E * Ek)})
numeric("S34-20", "P4.12", 2,
        "A motor raises a {obj} at a steady speed. The gravitational potential energy of the {obj} increases by {Es}. How much work does the motor's lifting force do on the {obj}?",
        "J", v,
        "Work done = energy transferred.",
        ["work done", "energy transferred", "gravitational potential energy"], wrong_from=["E", "E*Ek/2", "E*Ek*10", "E*Ek*2", "E*Ek/10"])
for it in items:
    if it["id"] == "S34-20":
        it["feedback"] = "Work done = energy transferred. At a steady speed, the lifting force's work all goes into the gravitational store, so the work done equals the increase in gravitational potential energy. Give it in joules: 1 kJ is 1000 J.\nW = {ans} J"

# ---- S34 Spot the error practice ----
spot("S34-61", "P4.11", 2, "A hammer pushes a nail 24 mm into wood with an average force of 1500 N. A student calculates the work done.",
     ["d = 0.24 m", "W = F × d", "= 1500 × 0.24", "= 360 J"], 0,
     [o("d = 0.024 m", True),
      o("d = 0.0024 m", why="That divides by 10 000. There are 1000 mm in 1 m, so 24 mm = 0.024 m."),
      o("d = 2.4 m", why="That divides by 10. There are 1000 mm in 1 m, so divide by 1000: 0.024 m."),
      o("d = 24 000 m", why="Millimetres are smaller than metres, so divide, not multiply: 24 mm = 0.024 m.")],
     "There are 1000 mm in 1 m. Dividing by 100 changes cm to m, not mm.\n24 mm = 0.024 m\nW = F × d\n= 1500 × 0.024\n= 36 J",
     ["work done", "unit conversion"], carried=[2, 3], practice=True)

spot("S34-62", "P4.11", 3, "A crane lifts a load with a steady upward force of 4000 N. It raises the load 15 m, then moves it 10 m sideways at the same height. A student calculates the work done by the upward force.",
     ["F = 4000 N", "d = 25 m", "W = F × d", "= 4000 × 25", "= 100 000 J"], 1,
     [o("d = 15 m", True),
      o("d = 10 m", why="The 10 m sideways is at right angles to the upward force. The distance in the direction of the force is the 15 m upwards."),
      o("d = 5 m", why="Moving sideways doesn't undo the lift. Use the 15 m moved upwards, in the direction of the force."),
      o("d = 150 m", why="That multiplies the two distances (15 × 10). Only the 15 m moved upwards is in the direction of the upward force, so d = 15 m.")],
     "Use the distance moved in the direction of the force. The upward force only moves the load 15 m (upwards).\nW = F × d\n= 4000 × 15\n= 60 000 J",
     ["work done", "distance moved"], carried=[3, 4], practice=True)

spot("S34-63", "P4.11", 2, "A shopper pushes a trolley with a steady force of 25 N. The trolley moves at a steady 0.80 m/s in the direction of the push for 40 s. A student calculates the work done.",
     ["F = 25 N", "d = 40 m", "W = F × d", "= 25 × 40", "= 1000 J"], 1,
     [o("d = 32 m", True),
      o("d = 0.80 m", why="0.80 m/s is the speed, not the distance. The trolley moves 0.80 m every second for 40 s, so 0.80 × 40 gives 32 m."),
      o("d = 50 m", why="That is 40 ÷ 0.80. Speed = distance ÷ time, so multiply the speed by the time: 0.80 × 40 gives 32 m."),
      o("d = 0.020 m", why="That is 0.80 ÷ 40. Speed = distance ÷ time, so multiply the speed by the time: 0.80 × 40 gives 32 m.")],
     "The 40 s is a time, not a distance.\nSpeed = distance ÷ time\n0.80 = d ÷ 40\nd = 0.80 × 40\nd = 32 m\nW = F × d\n= 25 × 32\n= 800 J",
     ["work done", "distance moved"], carried=[3, 4], practice=True)

spot("S34-64", "P4.12", 3, "A sledge has 480 J in its kinetic store. On level ground, a steady friction force stops it in 16 m. A student calculates the friction force.",
     ["Work done by friction = 480 J", "W = F × d", "480 = F × 16", "F = 480 × 16", "F = 7680 N"], 3,
     [o("F = 480 ÷ 16", True),
      o("F = 16 ÷ 480", why="That is upside down. Divide both sides of 480 = F × 16 by 16, so the 480 J goes on top."),
      o("F = 480 − 16", why="F is multiplied by 16, so undo it by dividing by 16, not subtracting."),
      o("F = 480 ÷ 10", why="10 N/kg is g, which isn't needed here. F is multiplied by the distance, 16 m, so divide by 16.")],
     "Line 1 is right: friction does work equal to the 480 J it transfers from the kinetic store.\nW = F × d\n480 = F × 16\nF = 480 ÷ 16\nF = 30 N",
     ["work done", "energy transferred", "friction"], carried=[4], practice=True)

# =====================================================================
# S35 GPE and KE
# =====================================================================

# ---------------- P4.13 GPE = m × g × h ----------------
v = []
for obj, m, ms, mk, h, hs, hk, b in [
        ("box", 2, "2.0 kg", 1, 1.5, "1.5 m", 1, 0), ("sack of rice", 50, "50 kg", 1, 4, "4.0 m", 1, 0), ("ball", 0.6, "0.60 kg", 1, 2.5, "2.5 m", 1, 0),
        ("crate", 75, "75 kg", 1, 12, "12 m", 1, 0), ("bag of flour", 1.2, "1.2 kg", 1, 0.8, "0.80 m", 1, 0), ("small car", 800, "800 kg", 1, 6, "6.0 m", 1, 0),
        ("book", 250, "250 g", 0.001, 1.6, "1.6 m", 1, 1), ("mug", 400, "400 g", 0.001, 2.2, "2.2 m", 1, 1), ("pear", 80, "80 g", 0.001, 1.5, "1.5 m", 1, 1),
        ("pot plant", 600, "600 g", 0.001, 3, "3.0 m", 1, 1), ("toy", 120, "120 g", 0.001, 2.5, "2.5 m", 1, 1), ("hen's egg", 50, "50 g", 0.001, 4, "4.0 m", 1, 1),
        ("tin of beans", 300, "300 g", 0.001, 40, "40 cm", 0.01, 2), ("bag of rice", 500, "500 g", 0.001, 80, "80 cm", 0.01, 2),
        ("cup", 200, "200 g", 0.001, 35, "35 cm", 0.01, 2), ("dictionary", 750, "750 g", 0.001, 60, "60 cm", 0.01, 2),
        ("phone", 150, "150 g", 0.001, 40, "40 cm", 0.01, 2), ("jar of honey", 900, "900 g", 0.001, 50, "50 cm", 0.01, 2)]:
    v.append({"obj": obj, "m": m, "ms": ms, "mk": mk, "h": h, "hs": hs, "hk": hk, "answer": r6(m * mk * 10 * h * hk), "_b": b})
numeric("S35-01", "P4.13", 1, "A {obj} of mass {ms} is lifted {hs} straight up. Take g = 10 N/kg. Calculate the increase in its gravitational potential energy.", "J", v,
        "GPE = m × g × h, with the mass in kg and the height in m.\n1 g = 0.001 kg\n1 cm = 0.01 m",
        ["gravitational potential energy", "gravitational field strength"],
        wrong_from=["m*10*h", "m*h", "m*mk*h*hk", "m*10*h*hk", "m*mk*10*h", "m*mk*10*h*hk*1000", "m*mk*10*h*hk*10", "m*mk*10*h*hk/10", "m*mk*h*hk/10", "m*mk*10*h*hk/2"])
_split_by("S35-01", notes=("kilograms and metres", "mass in grams", "grams and centimetres"))
_set("S35-01a", feedback="GPE = m × g × h: mass in kg × 10 N/kg × height in m gives joules.")
_set("S35-01b", feedback="GPE = m × g × h, with the mass in kg. 1 g is 0.001 kg, so divide the grams by 1000 first.")

v = []
for obj, E, Es, Ek, m, ms, mk, b in [
        ("box", 600, "600 J", 1, 20, "20 kg", 1, 0), ("suitcase", 1200, "1200 J", 1, 24, "24 kg", 1, 0), ("bucket of water", 90, "90 J", 1, 1.5, "1.5 kg", 1, 0),
        ("bag", 24, "24 J", 1, 0.3, "0.30 kg", 1, 0), ("load of bricks", 4800, "4800 J", 1, 80, "80 kg", 1, 0), ("toolbox", 35, "35 J", 1, 2.5, "2.5 kg", 1, 0),
        ("pallet of bricks", 36, "36 kJ", 1000, 120, "120 kg", 1, 1), ("crate", 4.5, "4.5 kJ", 1000, 75, "75 kg", 1, 1), ("bag of cement", 2.4, "2.4 kJ", 1000, 50, "50 kg", 1, 1),
        ("car", 120, "120 kJ", 1000, 1200, "1200 kg", 1, 1), ("barrel", 9, "9.0 kJ", 1000, 45, "45 kg", 1, 1), ("bike", 1.8, "1.8 kJ", 1000, 12, "12 kg", 1, 1),
        ("ball", 3, "3.0 J", 1, 200, "200 g", 0.001, 2), ("pear", 0.9, "0.90 J", 1, 150, "150 g", 0.001, 2), ("book", 6.4, "6.4 J", 1, 400, "400 g", 0.001, 2),
        ("pen", 1.2, "1.2 J", 1, 60, "60 g", 0.001, 2), ("bottle of water", 12, "12 J", 1, 500, "500 g", 0.001, 2), ("lemon", 0.45, "0.45 J", 1, 90, "90 g", 0.001, 2)]:
    v.append({"obj": obj, "E": E, "Es": Es, "Ek": Ek, "m": m, "ms": ms, "mk": mk, "answer": r6(E * Ek / (m * mk * 10)), "_b": b})
numeric("S35-02", "P4.13", 2, "A {obj} of mass {ms} is lifted straight up. Its gravitational potential energy increases by {Es}. Take g = 10 N/kg. How high is it lifted?", "m", v,
        "GPE = m × g × h. Change the energy to joules (1 kJ = 1000 J) and the mass to kg (1 g = 0.001 kg) first. Put the numbers in, then divide the energy by m × g.",
        ["gravitational potential energy", "height"],
        wrong_from=["E/(m*10)", "E/m", "E*Ek/(m*mk)", "E*Ek*m*mk*10", "m*mk*10/(E*Ek)", "E*Ek/(m*10)", "E/(m*mk*10)", "E*Ek*10/(m*mk)"])
_split_by("S35-02", notes=("joules and kilograms", "energy in kJ", "mass in grams"), levels=(2, 2, 3))
_set("S35-02a", feedback="GPE = m × g × h. Put the numbers in, then divide the energy by m × g.")
_set("S35-02b", feedback="Change kJ to J first: 1 kJ is 1000 J. Then GPE = m × g × h: put the numbers in, then divide the energy by m × g.")
_set("S35-02c", feedback="Change grams to kilograms first: 1 g is 0.001 kg. Then GPE = m × g × h: put the numbers in, then divide the energy by m × g.")

v = []
for E, Es, h, hs in [(240, "240 J", 4, "4.0 m"), (1800, "1800 J", 2.5, "2.5 m"), (45, "45 J", 1.5, "1.5 m"), (7.2, "7.2 J", 0.9, "0.90 m"), (13500, "13 500 J", 18, "18 m"), (96, "96 J", 1.2, "1.2 m")]:
    v.append({"E": E, "Es": Es, "h": h, "hs": hs, "answer": r6(E / (10 * h))})
numeric("S35-03", "P4.13", 2, "Lifting a load {hs} straight up increases its gravitational potential energy by {Es}. Take g = 10 N/kg. What is the mass of the load?", "kg", v,
        "GPE = m × g × h. Put the numbers in, then divide the energy by g × h.",
        ["gravitational potential energy", "mass"], wrong_from=["E/h", "E*10*h", "10*h/E", "E*h/10", "E/10", "E/(10*h)*1000"])

spot("S35-04", "P4.13", 2, "A 400 g book is lifted 1.5 m onto a shelf. Take g = 10 N/kg. A student calculates the increase in its gravitational potential energy.",
     ["GPE = m × g × h", "= 400 × 10 × 1.5", "= 6000 J"], 1,
     [o("= 0.40 × 10 × 1.5", True),
      o("= 4.0 × 10 × 1.5", why="That divides by 100. There are 1000 g in 1 kg, so 400 g = 0.40 kg."),
      o("= 0.40 × 1.5", why="Right mass in kg, but g = 10 N/kg must be in the equation too."),
      o("= 0.40 × 10 ÷ 1.5", why="Right mass in kg, but GPE = m × g × h: multiply by the height, don't divide.")],
     "The mass must be in kilograms.\n400 g = 0.40 kg\nGPE = m × g × h\n= 0.40 × 10 × 1.5\n= 6.0 J\nNot converting grams to kilograms is a common exam mistake.",
     ["gravitational potential energy", "unit conversion"], carried=[2])

mcq("S35-05", "P4.13", 2, "Each object is lifted straight up. Take g = 10 N/kg. Which object gains the most gravitational potential energy?",
    [o("A 1.5 kg bag lifted 5.0 m", True),
     o("A 2.0 kg bag lifted 3.0 m", why="2.0 × 10 × 3.0 gives 60 J. The 1.5 kg bag lifted 5.0 m gains 1.5 × 10 × 5.0, which is 75 J."),
     o("A 4.0 kg bag lifted 1.0 m", why="The heaviest bag isn't lifted far: 4.0 × 10 × 1.0 = 40 J. The 1.5 kg bag lifted 5.0 m gains 75 J."),
     o("A 500 g bag lifted 10 m", why="500 g is 0.50 kg, so this one gains 0.50 × 10 × 10 = 50 J, not 50 000 J. The 1.5 kg bag gains 75 J.")],
    "GPE = m × g × h, with the mass in kg: 1.5 × 10 × 5.0 = 75 J; 2.0 × 10 × 3.0 = 60 J; 0.50 × 10 × 10 = 50 J; 4.0 × 10 × 1.0 = 40 J.",
    ["gravitational potential energy"])

twotier("S35-06", "P4.13", 2, "A car drives along a level road at a steady speed.",
        "What happens to the energy in its gravitational store?",
        [o("It stays the same", True),
         o("It decreases steadily", why="The gravitational store depends on height. On a level road the car's height doesn't change, so neither does this store."),
         o("It increases steadily", why="The gravitational store only increases if the car rises. On a level road its height stays the same.")],
        "Why?",
        [o("GPE depends on height, and the car's height stays the same.", True, sup="It stays the same"),
         o("A steady speed means that none of the car's energy stores change.", why="A steady speed keeps the kinetic store the same, but the fuel's chemical store decreases. The gravitational store stays the same because the height doesn't change.", sup="It stays the same"),
         o("Some of this store is used up to keep the car moving.", why="On a level road the energy to keep it moving comes from the fuel's chemical store. The car's height doesn't change, so neither does its gravitational store.", sup="It decreases steadily"),
         o("The further the car travels, the more of this energy it has.", why="Distance along the road doesn't matter, only height. On a level road the height stays the same, so the gravitational store doesn't change.", sup="It increases steadily")],
        "Gravitational potential energy = m × g × h. On a level road the height doesn't change, so the gravitational store doesn't change. Thinking a car moving on the level loses gravitational energy is a common exam mistake.",
        ["gravitational potential energy", "height"])

typed("S35-07", "P4.13", 1, "In the equation GPE = m × g × h, what quantity does g stand for?", "A short phrase",
      ["gravitational field strength", "the gravitational field strength", "field strength", "gravitational field strength (10 N/kg)", "gravitational field strength of earth",
       "the earth's gravitational field strength", "earths gravitational field strength", "gravitational field strength on earth", "acceleration due to gravity",
       "acceleration of free fall", "acceleration due to free fall", "acceleration in free fall", "free fall acceleration", "freefall acceleration",
       "gravitational field strength or acceleration of free fall", "force per kg", "force per kilogram", "gravitational force per kg", "gravitational force per kilogram",
       "force on each kilogram", "force of gravity on each kilogram", "gravitational acceleration", "acceleration of gravity", "gravitational strength", "strength of gravity", "strength of the gravitational field",
       "the strength of the gravitational field", "gravity field strength", "g field strength", "field strength of gravity",
       "force per unit mass", "gravitational force per unit mass", "acceleration due to gravity on earth", "the strength of gravity on earth",
       "gravitational field strength not gravity", "gravitational field strength not weight", "the gravitational field strength not gravity", "field strength not gravity",
       "gravitational field strength not the force of gravity"],
      ["gravity", "gravitational force", "weight", "force of gravity", "gravitational potential energy", "gravitational field", "gravitational pull", "gravitational energy",
       "gravitational constant", "gravitational potential", "acceleration", "mass", "grams", "gram", "height", "the pull of gravity", "gravitational", "speed"],
      ["Gravitational field strength", "gravitational feild strength", "gravitationel field strength", "grav field strength", "the gravitational field strength (10 N/kg)",
       "acceleration due to free fall", "acceleration of free fall", "the acceleration of free fall", "acceleration in free fall", "acceleration due to gravity",
       "gravitational force per kg", "force per kilogram", "the force of gravity on each kilogram", "gravitational field strength in N/kg",
       "force per unit mass", "acceleration due to gravity on Earth", "the strength of gravity on Earth", "the acceleration of gravity", "gravitational force per unit mass",
       "strength of the gravity", "acceleration due to Earth's gravity", "force per unit of mass",
       "gravitational field strength, not gravity", "weight per kg", "gravitational pull per kg", "weight per unit mass"],
      ["gravity", "weight", "force of gravity", "gravitational force", "gravitational field", "grams", "acceleration", "gravitational potential energy", "gravitational pull"],
      "g is the gravitational field strength: 10 N/kg on Earth, the force due to gravity on each kilogram. Examiners don't accept 'gravity' for g.",
      ["gravitational field strength"],
      rw={"gravity": "Too vague: name the quantity. g is the gravitational field strength (10 N/kg on Earth).",
          "the pull of gravity": "Too vague: name the quantity. g is the gravitational field strength (10 N/kg on Earth).",
          "gravitational": "Gravitational what? g is the gravitational field strength.",
          "gravitational force": "That is the weight of the object, in N. g is the force on each kilogram: the gravitational field strength.",
          "force of gravity": "That is the weight of the object, in N. g is the force on each kilogram: the gravitational field strength.",
          "weight": "Weight is m × g, in N. g itself is the gravitational field strength.",
          "gravitational pull": "That is the weight of the object. g is the force on each kilogram: the gravitational field strength.",
          "gravitational potential energy": "That is the GPE on the left of the equation. g is the gravitational field strength.",
          "gravitational energy": "That is the GPE on the left of the equation. g is the gravitational field strength.",
          "gravitational potential": "That is a different quantity. g is the gravitational field strength.",
          "gravitational field": "Nearly: g is how strong the field is, the gravitational field strength.",
          "gravitational constant": "That is a different constant (G). Here g is the gravitational field strength, 10 N/kg on Earth.",
          "acceleration": "Acceleration of what? g is the gravitational field strength (10 N/kg on Earth).",
          "mass": "Mass is m. g is the gravitational field strength.",
          "grams": "Grams are a unit of mass, which is m. g in this equation is the gravitational field strength.",
          "gram": "Grams are a unit of mass, which is m. g in this equation is the gravitational field strength.",
          "height": "Height is h. g is the gravitational field strength.",
          "speed": "There is no speed in this equation. g is the gravitational field strength."},
      accept_if=[["field", "strength"], ["acceleration", "free", "fall"], ["acceleration", "freefall"], ["force", "per", "kg"], ["force", "per", "kilogram"],
                 ["force", "each", "kg"], ["force", "each", "kilogram"],
                 ["force", "per", "unit", "mass"], ["acceleration", "due", "gravity"], ["acceleration", "of", "gravity"], ["strength", "gravity"],
                 ["weight", "per", "kg"], ["weight", "per", "kilogram"], ["weight", "per", "unit", "mass"], ["pull", "per", "kg"], ["pull", "per", "kilogram"]],
      reject_words=["electric", "magnetic", "not"])

# ---------------- P4.14 KE = ½ × m × v² ----------------
v = []
for obj, m, ms, mk, sp, ss, vk, b in [
        ("box", 2, "2.0 kg", 1, 3, "3.0 m/s", 1, 0), ("go-kart", 60, "60 kg", 1, 5, "5.0 m/s", 1, 0), ("ball", 0.5, "0.50 kg", 1, 12, "12 m/s", 1, 0),
        ("car", 1200, "1200 kg", 1, 20, "20 m/s", 1, 0), ("scooter", 80, "80 kg", 1, 5, "5.0 m/s", 1, 0), ("trolley", 4, "4.0 kg", 1, 3, "3.0 m/s", 1, 0),
        ("tennis ball", 60, "60 g", 0.001, 40, "40 m/s", 1, 1), ("golf ball", 45, "45 g", 0.001, 60, "60 m/s", 1, 1), ("cricket ball", 160, "160 g", 0.001, 25, "25 m/s", 1, 1),
        ("toy car", 250, "250 g", 0.001, 1.2, "1.2 m/s", 1, 1), ("hockey puck", 170, "170 g", 0.001, 10, "10 m/s", 1, 1), ("frisbee", 175, "175 g", 0.001, 8, "8.0 m/s", 1, 1),
        ("car", 1200, "1200 kg", 1, 72, "72 km/h", 1 / 3.6, 2), ("moped", 80, "80 kg", 1, 36, "36 km/h", 1 / 3.6, 2),
        ("car", 1500, "1500 kg", 1, 72, "72 km/h", 1 / 3.6, 2), ("van", 1800, "1800 kg", 1, 90, "90 km/h", 1 / 3.6, 2),
        ("racing go-kart", 60, "60 kg", 1, 72, "72 km/h", 1 / 3.6, 2), ("motorbike", 400, "400 kg", 1, 108, "108 km/h", 1 / 3.6, 2)]:
    v.append({"obj": obj, "m": m, "ms": ms, "mk": mk, "v": sp, "ss": ss, "vk": vk, "answer": r6(0.5 * m * mk * (sp * vk) ** 2), "_b": b})
numeric("S35-08", "P4.14", 1, "A {obj} of mass {ms} moves at {ss}. Calculate its kinetic energy.", "J", v,
        "KE = ½ × m × v², with the mass in kg and the speed in m/s (1 g = 0.001 kg; km/h ÷ 3.6 gives m/s). Square the speed before multiplying.",
        ["kinetic energy", "speed"],
        wrong_from=["m*mk*(v*vk)**2", "0.5*m*mk*v*vk", "m*mk*v*vk", "0.5*m*v**2", "(0.5*m*mk*v*vk)**2", "0.5*m*mk*v*vk*2", "(0.5*m*mk*v*vk)**2", "0.5*(m*mk*v*vk)**2"])
_split_by("S35-08", notes=("kilograms and m/s", "mass in grams", "speed in km/h"))
_set("S35-08a", feedback="KE = ½ × m × v². Square the speed first, then multiply by the mass and halve.")
_set("S35-08b", feedback="KE = ½ × m × v², with the mass in kg: 1 g is 0.001 kg. Square the speed before multiplying.")
_set("S35-08c", feedback="KE = ½ × m × v², with the speed in m/s: km/h ÷ 3.6 gives m/s. Square the speed before multiplying.")

v = []
for obj, E, Es, Ek, m, ms, mk, b in [
        ("trolley", 25, "25 J", 1, 2, "2.0 kg", 1, 0), ("go-kart", 900, "900 J", 1, 50, "50 kg", 1, 0), ("ball", 64, "64 J", 1, 0.5, "0.50 kg", 1, 0),
        ("toy truck", 1.8, "1.8 J", 1, 0.4, "0.40 kg", 1, 0), ("sledge", 196, "196 J", 1, 8, "8.0 kg", 1, 0), ("scooter", 2400, "2400 J", 1, 75, "75 kg", 1, 0),
        ("car", 40, "40 kJ", 1000, 800, "800 kg", 1, 1), ("van", 90, "90 kJ", 1000, 1250, "1250 kg", 1, 1), ("go-kart", 3, "3.0 kJ", 1000, 60, "60 kg", 1, 1),
        ("car", 375, "375 kJ", 1000, 1200, "1200 kg", 1, 1), ("small car", 360, "360 kJ", 1000, 800, "800 kg", 1, 1), ("moped", 1.8, "1.8 kJ", 1000, 100, "100 kg", 1, 1),
        ("ball", 2, "2.0 J", 1, 40, "40 g", 0.001, 2), ("toy", 4.5, "4.5 J", 1, 250, "250 g", 0.001, 2), ("cricket ball", 72, "72 J", 1, 160, "160 g", 0.001, 2),
        ("ball bearing", 0.64, "0.64 J", 1, 20, "20 g", 0.001, 2), ("golf ball", 81, "81 J", 1, 45, "45 g", 0.001, 2), ("hockey ball", 8, "8.0 J", 1, 160, "160 g", 0.001, 2)]:
    v.append({"obj": obj, "E": E, "Es": Es, "Ek": Ek, "m": m, "ms": ms, "mk": mk, "answer": r6((2 * E * Ek / (m * mk)) ** 0.5), "_b": b})
numeric("S35-09", "P4.14", 2, "A {obj} of mass {ms} has {Es} of kinetic energy. How fast is it moving?", "m/s", v,
        "KE = ½ × m × v², with the energy in joules (1 kJ = 1000 J) and the mass in kg (1 g = 0.001 kg). Put the numbers in, rearrange to find v², then take the square root.",
        ["kinetic energy", "speed"],
        wrong_from=["2*E*Ek/(m*mk)", "Math.sqrt(E*Ek/(m*mk))", "Math.sqrt(E*Ek/(2*m*mk))", "E*Ek/(m*mk)", "Math.sqrt(2*E/m)", "Math.sqrt(2*E*Ek/m)", "2*E*Ek/(m*mk)/2", "E*Ek/(2*m*mk)"])
_split_by("S35-09", notes=("joules and kilograms", "energy in kJ", "mass in grams"), levels=(2, 2, 3))
_set("S35-09a", feedback="KE = ½ × m × v². Put the numbers in, rearrange to find v², then take the square root to get v.")
_set("S35-09b", feedback="Change kJ to J first (× 1000). Then put the numbers into KE = ½ × m × v², rearrange to find v², and take the square root.")
_set("S35-09c", feedback="Change grams to kilograms first (÷ 1000). Then put the numbers into KE = ½ × m × v², rearrange to find v², and take the square root.")

v = []
for E, Es, sp, vs in [(45, "45 J", 3, "3.0 m/s"), (400, "400 J", 4, "4.0 m/s"), (1.6, "1.6 J", 2, "2.0 m/s"), (180000, "180 000 J", 15, "15 m/s"),
                      (3.6, "3.6 J", 6, "6.0 m/s"), (7.5, "7.5 J", 5, "5.0 m/s")]:
    v.append({"E": E, "Es": Es, "v": sp, "vs": vs, "answer": r6(2 * E / sp ** 2)})
numeric("S35-10", "P4.14", 2, "An object moving at {vs} has {Es} of kinetic energy. What is its mass?", "kg", v,
        "KE = ½ × m × v². Square the speed, put the numbers in, then rearrange to find m.",
        ["kinetic energy", "mass"], wrong_from=["2*E/v", "E/v**2", "E/v", "0.5*E*v**2", "E/(2*v**2)", "2*E*v**2", "E/(0.5*v)"])

twotier("S35-11", "P4.14", 3, "A car of mass 1000 kg moves at 20 m/s. A van of mass 2000 kg moves at 10 m/s.",
        "Which has more kinetic energy?",
        [o("The car", True),
         o("The van", why="The van has twice the mass, but the car has twice the speed, and speed is squared. Car: 200 000 J; van: 100 000 J."),
         o("They have the same kinetic energy", why="Mass × speed is the same for both, but KE uses speed squared: the car has 200 000 J and the van 100 000 J.")],
        "Why?",
        [o("Doubling the speed multiplies KE by 4, outweighing the doubled mass.", True, sup="The car"),
         o("The van is twice as heavy, so it has twice the kinetic energy.", why="Twice the mass would double the KE at the same speed, but the van is slower, and the speed is squared. Car: 200 000 J; van: 100 000 J.", sup="The van"),
         o("Mass × speed is 20 000 kg m/s for both of them.", why="Mass × speed is momentum, not kinetic energy. KE = ½ × m × v² uses speed squared.", sup="They have the same kinetic energy"),
         o("Kinetic energy depends only on speed squared, and the car is faster.", why="KE depends on the mass too: KE = ½ × m × v². The car wins because its doubled speed is squared, which outweighs the van's doubled mass.", sup="The car")],
        "KE = ½ × m × v²\nCar: ½ × 1000 × 20² = 200 000 J\nVan: ½ × 2000 × 10² = 100 000 J\nDoubling the speed multiplies the KE by 4; doubling the mass only by 2.",
        ["kinetic energy", "speed"])

_K3 = ["2 times", "3 times", "4 times", "6 times", "9 times"]
cols("S35-12", "P4.14", 3, "By what factor does a trolley's kinetic energy change in each case? Choose one answer in each column.",
     [("Its mass is doubled; its speed stays the same",
       [o(_K3[0], True), o(_K3[1], why="Mass isn't squared: doubling the mass doubles the KE."), o(_K3[2], why="Only the speed is squared. Doubling the mass just doubles the KE."),
        o(_K3[3], why="KE is proportional to the mass, so twice the mass gives twice the KE."), o(_K3[4], why="KE is proportional to the mass, so twice the mass gives twice the KE.")]),
      ("Its speed is tripled; its mass stays the same",
       [o(_K3[4], True), o(_K3[1], why="The speed is squared: 3² = 9, so the KE becomes 9 times as big."), o(_K3[3], why="Squaring 3 gives 9, not 3 × 2 = 6."),
        o(_K3[0], why="The speed is squared: 3² = 9, so the KE becomes 9 times as big."), o(_K3[2], why="The speed is squared: 3² = 9, so the KE becomes 9 times as big.")])],
     "KE = ½ × m × v². KE is proportional to the mass, so twice the mass gives twice the KE.\nKE is proportional to the speed squared, so 3 times the speed gives 3² = 9 times the KE.",
     ["kinetic energy", "speed"])

spot("S35-13", "P4.14", 2, "A car of mass 1200 kg travels at 54 km/h. A student calculates its kinetic energy.",
     ["v = 15 m/s", "KE = ½ × m × v²", "= 0.5 × 1200 × 15", "= 9000 J"], 2,
     [o("= 0.5 × 1200 × 15²", True),
      o("= 0.5 × 1200 × 15 × 2", why="v² means v × v = 15 × 15, not 15 × 2."),
      o("= 1200 × 15²", why="Right to square the speed, but KE = ½ × m × v²: the ½ is needed."),
      o("= 1200 × 15 × 2", why="Two slips: the ½ is needed, and v² means 15 × 15, not 15 × 2.")],
     "54 km/h ÷ 3.6 gives 15 m/s, so line 1 is right. The speed must be squared.\nKE = ½ × m × v²\n= 0.5 × 1200 × 15²\n= 135 000 J\nForgetting to square the speed is the most common KE mistake in exams.",
     ["kinetic energy", "speed"], carried=[3], not_with=["S35-08"])

spot("S35-14", "P4.14", 2, "A ball of mass 0.50 kg has 16 J of kinetic energy. A student calculates its speed.",
     ["KE = ½ × m × v²", "16 = ½ × 0.50 × v²", "16 = 0.25 × v²", "v² = 16 ÷ 0.25", "v² = 64", "v = 64 m/s"], 5,
     [o("v = 8.0 m/s", True),
      o("v = 8.0 m/s²", why="Taking the square root is right, but v is a speed, measured in m/s."),
      o("v = 32 m/s", why="Halving doesn't undo a square. v² = 64, so v is √64, which is 8.0 m/s."),
      o("v = 32 m/s²", why="Two slips: v is √64, which is 8.0 (not 64 ÷ 2), and a speed is in m/s.")],
     "64 is v², not v. Take the square root as the last step.\nv = √64\nv = 8.0 m/s\nForgetting the square root is a common exam mistake.",
     ["kinetic energy", "speed"])

v = []
_KE_SPEEDS = [i * 0.25 for i in range(1, 21)]   # a point every 0.25 m/s so the curve is drawn smooth, not as chords
for m in (0.8, 1.2, 1.6, 2, 4):
    ys = r6(2.5 * m)
    d = {"m": m, "Ex": r6(12.5 * m), "vx": 5, "ys": ys, "ymax": r6(12.5 * m), "answer": m,
         "tmax": m}   # tolerance m/20: a reading one small square (0.5m J) off at 5 m/s gives 0.04m kg
    for i, sp in enumerate(_KE_SPEEDS, 1):
        d["p%d" % i] = r6(0.5 * m * sp * sp)
    v.append(d)
numeric("S35-15", "P4.14", 3, "The graph shows how the kinetic energy of a trolley depends on its speed. Use a reading from the graph to find the mass of the trolley.", "kg", v,
        "Take a point you can read exactly, such as the end of the curve: 5 m/s and its kinetic energy. Then m = 2 × KE ÷ v².",
        ["kinetic energy", "mass"], wrong_from=["Ex/vx**2", "2*Ex/vx", "Ex/vx", "Ex/(2*vx**2)", "2*Ex", "Ex*vx**2/2"],
        tol={"abs_from_tmax": 20},
        graph=dict(kind="line", xlabel="speed in m/s", ylabel="kinetic energy in J", xmax=5, xstep=1, ymax="{ymax}", ystep="{ys}",
                   lines=[dict(pts=[[0, 0]] + [[sp, "{p%d}" % i] for i, sp in enumerate(_KE_SPEEDS, 1)])]))

# ---------------- P4.15 conservation of energy: GPE, KE and work ----------------
v = []
for txt, m, mk, h1, h2, b in [
        ("A 2.0 kg rock falls from rest from a height of 5.0 m.", 2, 1, 5, 0, 0), ("A 0.50 kg ball falls from rest from a height of 3.2 m.", 0.5, 1, 3.2, 0, 0),
        ("A 5.0 kg bag falls from rest from a height of 1.8 m.", 5, 1, 1.8, 0, 0), ("A 0.20 kg stone falls from rest from a height of 20 m.", 0.2, 1, 20, 0, 0),
        ("A 1.5 kg coconut falls from rest from a height of 2.4 m.", 1.5, 1, 2.4, 0, 0), ("A 60 kg sandbag falls from rest from a height of 2.5 m.", 60, 1, 2.5, 0, 0),
        ("A 200 g apple falls from rest from a height of 1.5 m.", 200, 0.001, 1.5, 0, 1), ("A 50 g egg falls from rest from a height of 4.0 m.", 50, 0.001, 4, 0, 1),
        ("A 400 g book falls from rest from a height of 0.80 m.", 400, 0.001, 0.8, 0, 1), ("A 120 g phone falls from rest from a height of 5.0 m.", 120, 0.001, 5, 0, 1),
        ("A 650 g plant pot falls from rest from a height of 2.0 m.", 650, 0.001, 2, 0, 1), ("An 80 g toy falls from rest from a height of 1.25 m.", 80, 0.001, 1.25, 0, 1),
        ("A 2.0 kg box falls from rest off a shelf 2.0 m above the floor and lands on a table 0.80 m above the floor.", 2, 1, 2, 0.8, 2),
        ("A 0.50 kg ball falls from rest from a window 12 m above the ground and lands on a balcony 2.0 m above the ground.", 0.5, 1, 12, 2, 2),
        ("A 3.0 kg bag falls from rest off a cupboard 1.8 m above the floor and lands on a bed 0.80 m above the floor.", 3, 1, 1.8, 0.8, 2),
        ("A 0.40 kg ball falls from rest from a ledge 6.5 m above the ground and lands on a wall 1.5 m above the ground.", 0.4, 1, 6.5, 1.5, 2),
        ("A 2.5 kg brick falls from rest from a scaffold 15 m above the ground and lands on a roof 3.0 m above the ground.", 2.5, 1, 15, 3, 2),
        ("A 0.25 kg ball falls from rest from a branch 9.0 m above the ground and lands on a shed roof 1.4 m above the ground.", 0.25, 1, 9, 1.4, 2)]:
    v.append({"txt": txt, "m": m, "mk": mk, "h1": h1, "h2": h2, "answer": r6(m * mk * 10 * (h1 - h2)), "_b": b})
numeric("S35-16", "P4.15", 2, "{txt} Air resistance can be ignored. Take g = 10 N/kg. What is its kinetic energy just before it lands?", "J", v,
        "With no air resistance, the kinetic energy gained equals the gravitational potential energy lost: KE = m × g × h, where h is the height it falls (mass in kg).",
        ["conservation of energy", "gravitational potential energy", "kinetic energy"],
        wrong_from=["m*mk*10*h1", "m*mk*10*(h1+h2)", "0.5*m*mk*10*(h1-h2)", "m*mk*(h1-h2)", "m*10*(h1-h2)", "Math.sqrt(20*(h1-h2))", "m*mk*10*h2"])
_split_by("S35-16", notes=("falls to the ground, kg", "falls to the ground, mass in grams", "lands above the ground"), levels=(2, 2, 3))

v = []
for m, ms, h, hs in [(0.4, "0.40 kg", 5, "5.0 m"), (2, "2.0 kg", 1.8, "1.8 m"), (0.15, "0.15 kg", 0.8, "0.80 m"), (0.6, "0.60 kg", 3.2, "3.2 m"),
                     (1.5, "1.5 kg", 20, "20 m"), (0.25, "0.25 kg", 7.2, "7.2 m"), (3, "3.0 kg", 0.45, "0.45 m")]:
    v.append({"m": m, "ms": ms, "h": h, "hs": hs, "answer": r6((20 * h) ** 0.5)})
numeric("S35-17", "P4.15", 3, "A ball of mass {ms} is dropped from rest from a height of {hs}. Air resistance can be ignored. Take g = 10 N/kg. How fast is it moving just before it hits the ground?", "m/s", v,
        "GPE lost = KE gained\nm × g × h = ½ × m × v²\nThe mass cancels, so v² = 2 × g × h, which is 20h. Take the square root.",
        ["conservation of energy", "gravitational potential energy", "kinetic energy"],
        wrong_from=["Math.sqrt(10*h)", "20*h", "10*h", "Math.sqrt(2*m*10*h)", "m*10*h", "Math.sqrt(m*10*h)", "Math.sqrt(20*h/m)", "2*Math.sqrt(10*h)*m"],
        not_with=["S35-24"])

v = []
for m, ms, sp, vs in [(0.2, "0.20 kg", 6, "6.0 m/s"), (0.5, "0.50 kg", 8, "8.0 m/s"), (0.15, "0.15 kg", 10, "10 m/s"), (0.06, "0.060 kg", 4, "4.0 m/s"),
                      (0.4, "0.40 kg", 12, "12 m/s"), (0.25, "0.25 kg", 14, "14 m/s"), (1, "1.0 kg", 3, "3.0 m/s")]:
    v.append({"m": m, "ms": ms, "v": sp, "vs": vs, "answer": r6(sp * sp / 20)})
numeric("S35-18", "P4.15", 3, "A ball of mass {ms} is thrown straight up at {vs}. Air resistance can be ignored. Take g = 10 N/kg. How high does it rise above the point where it was thrown?", "m", v,
        "At the top the ball stops for an instant (KE = 0 J), so all its kinetic energy has become gravitational potential energy.\n½ × m × v² = m × g × h\nThe mass cancels, so h = v² ÷ 2g, which is v² ÷ 20.",
        ["conservation of energy", "kinetic energy", "gravitational potential energy"],
        wrong_from=["v**2/10", "v/20", "v/10", "0.5*m*v**2", "v**2/(20*m)", "0.5*m*v**2/m", "m*v**2/20", "v**2*20"])

v = []
for obj, m, ms, mk, h, hs, hk, sp, b in [
        ("box", 2, "2.0 kg", 1, 3, "3.0 m", 1, 7, 0), ("book", 0.5, "0.50 kg", 1, 4, "4.0 m", 1, 8, 0), ("sack of sand", 30, "30 kg", 1, 2.5, "2.5 m", 1, 6, 0),
        ("wooden block", 1, "1.0 kg", 1, 5, "5.0 m", 1, 8, 0), ("crate", 4, "4.0 kg", 1, 1.8, "1.8 m", 1, 5, 0), ("loaded sledge", 70, "70 kg", 1, 20, "20 m", 1, 15, 0),
        ("plastic block", 200, "200 g", 0.001, 1.5, "1.5 m", 1, 5, 1), ("small block", 50, "50 g", 0.001, 2, "2.0 m", 1, 6, 1), ("block", 400, "400 g", 0.001, 0.9, "0.90 m", 1, 4, 1),
        ("block of ice", 120, "120 g", 0.001, 2.5, "2.5 m", 1, 6, 1), ("puck", 250, "250 g", 0.001, 1.6, "1.6 m", 1, 4, 1), ("toy sledge", 80, "80 g", 0.001, 3.2, "3.2 m", 1, 7, 1),
        ("wooden block", 200, "200 g", 0.001, 80, "80 cm", 0.01, 3, 2), ("block", 500, "500 g", 0.001, 45, "45 cm", 0.01, 1, 2), ("puck", 150, "150 g", 0.001, 60, "60 cm", 0.01, 2, 2),
        ("block of ice", 100, "100 g", 0.001, 90, "90 cm", 0.01, 4, 2), ("small box", 300, "300 g", 0.001, 50, "50 cm", 0.01, 2, 2)]:
    v.append({"obj": obj, "m": m, "ms": ms, "mk": mk, "h": h, "hs": hs, "hk": hk, "v": sp, "vs": ("%.1f m/s" % sp) if sp < 10 else "%d m/s" % sp,
              "answer": r6(m * mk * 10 * h * hk - 0.5 * m * mk * sp * sp), "_b": b})
numeric("S35-19", "P4.15", 3,
        "A {obj} of mass {ms} starts from rest at the top of a slope {hs} high and slides to the bottom. At the bottom its speed is {vs}. Air resistance can be ignored. Take g = 10 N/kg. How much work is done against friction on the way down?",
        "J", v,
        "Conservation of energy: GPE lost = KE gained + work done against friction.\nSo work against friction = (m × g × h) − (½ × m × v²), with mass in kg and height in m.",
        ["conservation of energy", "work done", "friction"],
        wrong_from=["m*mk*10*h*hk+0.5*m*mk*v**2", "m*mk*10*h*hk", "0.5*m*mk*v**2", "m*10*h*hk-0.5*m*v**2", "m*mk*10*h*hk-m*mk*v**2", "m*mk*10*h*hk-0.5*m*mk*v",
                    "m*mk*10*h-0.5*m*mk*v**2", "0.5*m*mk*v**2-m*mk*10*h*hk"])
_split_by("S35-19", notes=("kilograms and metres", "mass in grams", "grams and centimetres"), levels=(3, 3, 3))

twotier("S35-20", "P4.15", 2, "A trolley starts from rest and rolls down a ramp. There is friction between the trolley and the ramp.",
        "Compare the kinetic energy it gains with the gravitational potential energy it loses.",
        [o("The KE gained is less than the GPE lost", True),
         o("The KE gained is equal to the GPE lost", why="That is only true with no friction. Here friction does work, so some of the GPE ends up in thermal stores."),
         o("The KE gained is more than the GPE lost", why="Energy can't be created. The KE can only come from the GPE, and friction takes some of that away.")],
        "Why?",
        [o("Friction transfers some energy to thermal stores.", True, sup="The KE gained is less than the GPE lost"),
         o("Energy is conserved, so all the GPE becomes KE.", why="Energy is conserved, but not all of it becomes KE: friction transfers some to thermal stores.", sup="The KE gained is equal to the GPE lost"),
         o("The ramp gives it extra energy as it rolls.", why="The ramp doesn't add energy. Its friction transfers some energy away from the trolley, to thermal stores.", sup="The KE gained is more than the GPE lost"),
         o("Friction pushes it along, adding energy to it.", why="Friction acts against the motion, so it transfers energy away from the trolley, not to it.", sup="The KE gained is more than the GPE lost")],
        "GPE lost = KE gained + work done against friction. Friction transfers some energy mechanically to the thermal stores of the trolley, ramp and surroundings, so the KE gained is less than the GPE lost.",
        ["conservation of energy", "kinetic energy", "gravitational potential energy", "work done"])

_S3 = ["Zero", "Its greatest value", "Half its greatest value"]
cols("S35-21", "P4.15", 2, "A ball is thrown straight up. Air resistance can be ignored. At its highest point, how much energy is in each of its stores? Choose one answer in each column.",
     [("Kinetic store",
       [o(_S3[0], True),
        o(_S3[1], why="The kinetic store is greatest when the ball is moving fastest, as it leaves the hand. At the top it stops for an instant."),
        o(_S3[2], why="Its kinetic store is half its greatest value when it is half-way up. At the top it stops for an instant, so its KE is zero.")]),
      ("Gravitational store",
       [o(_S3[1], True),
        o(_S3[0], why="The ball is at its greatest height, so its gravitational store is at its greatest."),
        o(_S3[2], why="All the kinetic energy has gone into the gravitational store by the top, so that store is at its greatest.")])],
     "As the ball rises, energy is transferred from its kinetic store to its gravitational store. At the top it stops for an instant: the kinetic store is empty and the gravitational store is at its greatest.",
     ["conservation of energy", "kinetic energy", "gravitational potential energy"], not_with=["S35-18"])

typed("S35-22", "P4.15", 2,
      "A student drops a ball from a high window. She uses GPE lost = KE gained to predict its speed just before it lands. The speed she measures is lower than her prediction. Which force causes the difference?",
      "One or two words",
      ["air resistance", "drag", "air friction", "friction", "friction with the air", "air drag", "resistance from the air", "the air resistance", "drag force", "friction from the air",
       "air resistance (drag)", "drag (air resistance)", "air resistance or friction", "aerodynamic drag", "wind resistance", "the wind resistance"],
      ["friction with the window", "friction with the ground", "friction with her hand", "friction from the window",
       "resistance", "gravity", "weight", "gravitational force", "upthrust", "tension", "normal force", "reaction force", "thermal", "heat", "sound", "energy lost", "air", "thrust", "mass"],
      ["Air resistance", "air resistence", "air resistanse", "airresistance", "Drag", "frictoin", "air resistance acting on the ball", "the drag force", "drag from the air", "wind resistance", "wind resistence"],
      ["friction with the window", "friction with the ground", "friction from her hand", "gravity", "weight", "upthrust", "heat", "sound", "air", "the ball's weight", "no air resistance", "not air resistance", "tension"],
      "Air resistance (drag) does work against the ball as it falls, transferring some energy to thermal stores of the ball and air. So less of the GPE becomes KE, and the ball lands more slowly than predicted.",
      ["air resistance", "conservation of energy", "work done"],
      rw={"friction with the window": "The ball has left the window, so nothing touches it as it falls except the air. The force is air resistance.",
          "friction from the window": "The ball has left the window, so nothing touches it as it falls except the air. The force is air resistance.",
          "friction with the ground": "Friction with the ground acts only after it lands. The force that slows it as it falls is air resistance.",
          "friction with her hand": "Once she lets go, her hand no longer touches the ball. The force that slows it as it falls is air resistance.",
          "resistance": "Resistance from what? Say air resistance (drag).",
          "gravity": "Gravity makes the ball speed up. The force that holds it back, and makes it slower than predicted, is air resistance.",
          "weight": "Weight makes the ball speed up. The force that holds it back, and makes it slower than predicted, is air resistance.",
          "gravitational force": "Gravity makes the ball speed up. The force that holds it back is air resistance.",
          "upthrust": "Upthrust from air is tiny for a ball. The force that slows it noticeably is air resistance.",
          "tension": "Nothing pulls on the ball by a string. The force against its motion is air resistance.",
          "normal force": "That acts only when the ball touches a surface. The force against its motion as it falls is air resistance.",
          "reaction force": "That acts only when the ball touches a surface. The force against its motion as it falls is air resistance.",
          "thermal": "That is where the energy ends up, not a force. The force is air resistance.",
          "heat": "That is where the energy ends up, not a force. The force that does the work is air resistance.",
          "sound": "Sound isn't a force. The force that does work against the ball is air resistance.",
          "energy lost": "Say which force: air resistance does work against the ball, so not all the GPE becomes KE.",
          "air": "Say which force the air gives: air resistance.",
          "thrust": "Nothing drives the ball forwards. The force against its motion is air resistance.",
          "mass": "Mass isn't a force, and it cancels out anyway. The force against its motion is air resistance."},
      accept_if=[["air", "resistance"], ["drag"], ["friction"], ["air", "resistence"], ["wind", "resistance"]],
      reject_words=["no", "not", "without", "gravity", "weight", "upthrust", "window", "ground", "hand", "floor", "table", "surface"])

spot("S35-23", "P4.15", 3,
     "A 0.40 kg block slides from rest down a slope 2.0 m high. Its speed at the bottom is 6.0 m/s. Air resistance can be ignored. Take g = 10 N/kg. A student calculates the work done against friction.",
     ["GPE = m × g × h", "= 0.40 × 10 × 2.0", "= 8.0 J", "KE = ½ × m × v²", "= 0.5 × 0.40 × 6.0²", "= 7.2 J", "Work against friction = 8.0 + 7.2", "= 15.2 J"], 6,
     [o("Work against friction = 8.0 − 7.2", True),
      o("Work against friction = 7.2 − 8.0", why="That gives a negative answer. The GPE lost (8.0 J) is shared between KE (7.2 J) and work against friction, so 8.0 − 7.2."),
      o("Work against friction = 8.0 ÷ 7.2", why="Dividing gives a ratio, with no unit, not an amount of energy. The work against friction is what is left of the GPE lost: 8.0 − 7.2."),
      o("Work against friction = 7.2 ÷ 8.0", why="That is the fraction of the GPE that became KE, not an amount of energy. The work against friction is the rest: 8.0 − 7.2.")],
     "The block starts from rest, so its kinetic energy at the start is 0 J and the KE gained is 7.2 J. The GPE lost becomes KE plus work done against friction, so subtract the KE from the GPE.\nKE gained = 7.2 − 0\n= 7.2 J\nWork against friction = 8.0 − 7.2\n= 0.8 J\nAdding the KE to the GPE instead of subtracting is a common exam mistake.",
     ["conservation of energy", "work done", "friction"], carried=[7])

twotier("S35-24", "P4.15", 3, "A 0.10 kg ball and a 1.0 kg ball are dropped from rest from the same height. Air resistance can be ignored.",
        "Which ball is moving faster just before it lands?",
        [o("Both have the same speed", True),
         o("The 1.0 kg ball is faster", why="It has 10 times the GPE, but at any given speed it has 10 times the KE, so the speeds come out the same."),
         o("The 0.10 kg ball is faster", why="It has less mass to speed up, but also only a tenth of the GPE to turn into KE, so the speeds are the same.")],
        "Why?",
        [o("Each kilogram of either ball gains equal KE, so the speeds are equal.", True, sup="Both have the same speed"),
         o("The 1.0 kg ball loses more GPE, so it reaches a higher final speed.", why="It loses 10 times the GPE, but at any given speed it has 10 times the KE. Its speed ends up the same.", sup="The 1.0 kg ball is faster"),
         o("Both balls have the same weight, so the speeds are equal.", why="The speeds are equal, but the 1.0 kg ball's weight is 10 times bigger. It also has 10 times the mass to speed up, so each kilogram gains the same KE.", sup="Both have the same speed"),
         o("The 0.10 kg ball is easier to speed up, so it reaches a higher speed.", why="It is easier to speed up, but its weight is only a tenth as big, in the same ratio. Both reach the same speed.", sup="The 0.10 kg ball is faster")],
        "GPE lost = KE gained\nm × g × h = ½ × m × v²\nMass is on both sides, so it cancels: v² = 2 × g × h. With no air resistance, objects dropped from the same height land at the same speed.",
        ["conservation of energy", "kinetic energy", "gravitational potential energy"], not_with=["S35-17"])

# ---- S35 Spot the error practice ----
spot("S35-61", "P4.14", 2, "A car of mass 1.5 tonnes travels at 20 m/s. A student calculates its kinetic energy. (1 tonne = 1000 kg)",
     ["m = 150 kg", "KE = ½ × m × v²", "= 0.5 × 150 × 20²", "= 30 000 J"], 0,
     [o("m = 1500 kg", True),
      o("m = 15 000 kg", why="1 tonne is 1000 kg, so 1.5 tonnes is 1.5 × 1000 = 1500 kg."),
      o("m = 1.5 kg", why="A tonne is much bigger than a kilogram: multiply by 1000, giving 1500 kg."),
      o("m = 0.0015 kg", why="That divides by 1000. To change tonnes to kg, multiply by 1000: 1500 kg.")],
     "1 tonne = 1000 kg\n1.5 tonnes = 1500 kg\nKE = ½ × m × v²\n= 0.5 × 1500 × 20²\n= 300 000 J\nNot converting tonnes to kg loses marks in exams.",
     ["kinetic energy", "unit conversion"], carried=[2, 3], practice=True)

spot("S35-62", "P4.13", 2, "A 2.0 kg bag is lifted 85 cm onto a table. Take g = 10 N/kg. A student calculates the increase in its gravitational potential energy.",
     ["h = 0.85 m", "GPE = m × g × h", "= 2.0 × 10 × 85", "= 1700 J"], 2,
     [o("= 2.0 × 10 × 0.85", True),
      o("= 2.0 × 10 × 8.5", why="85 cm is 0.85 m, as line 1 says: divide by 100, not by 10."),
      o("= 2.0 ÷ 10 × 0.85", why="Right height, but GPE = m × g × h: multiply by g (10 N/kg), don't divide."),
      o("= 2.0 ÷ 10 × 8.5", why="Two slips: GPE = m × g × h, so multiply by g, and the height is 0.85 m, as line 1 says.")],
     "The student converted 85 cm to 0.85 m in line 1 but then used 85.\nGPE = m × g × h\n= 2.0 × 10 × 0.85\n= 17 J",
     ["gravitational potential energy", "unit conversion"], carried=[3], practice=True)

spot("S35-63", "P4.15", 3, "A 0.20 kg ball is thrown straight up at 8.0 m/s. Air resistance can be ignored. Take g = 10 N/kg. A student calculates how high it rises.",
     ["KE = ½ × m × v²", "= 0.5 × 0.20 × 8.0²", "= 6.4 J", "GPE = m × g × h", "6.4 = 0.20 × 10 × h", "h = 6.4 ÷ 0.20", "h = 32 m"], 5,
     [o("h = 6.4 ÷ (0.20 × 10)", True),
      o("h = 6.4 × (0.20 × 10)", why="In line 5, h is multiplied by 0.20 × 10, so divide by it, don't multiply."),
      o("h = 6.4 ÷ (0.20 ÷ 10)", why="Line 5 has 0.20 × 10, the ball's weight of 2.0 N, not 0.20 ÷ 10. So h = 6.4 ÷ (0.20 × 10)."),
      o("h = 6.4 × (0.20 ÷ 10)", why="Two slips: h is multiplied by 0.20 × 10, so divide, and keep 0.20 × 10, not 0.20 ÷ 10.")],
     "Lines 1 to 5 are right: at the top the ball stops for an instant (KE = 0 J), so all the KE has become GPE. Divide both sides by 0.20 × 10.\n6.4 = 0.20 × 10 × h\nh = 6.4 ÷ (0.20 × 10)\nh = 3.2 m",
     ["conservation of energy", "gravitational potential energy"], carried=[6], practice=True)

spot("S35-64", "P4.15", 2, "A 50 g egg falls from rest from a height of 5.0 m. Air resistance can be ignored. Take g = 10 N/kg. A student calculates its kinetic energy just before it lands.",
     ["KE gained = GPE lost", "GPE = m × g × h", "= 50 × 10 × 5.0", "= 2500 J"], 2,
     [o("= 0.050 × 10 × 5.0", True),
      o("= 0.50 × 10 × 5.0", why="That divides by 100. There are 1000 g in 1 kg, so 50 g = 0.050 kg."),
      o("= 0.050 × 5.0", why="Right mass in kg, but GPE = m × g × h needs g (10 N/kg) too."),
      o("= 0.050 × 10 ÷ 5.0", why="Right mass in kg, but GPE = m × g × h: multiply by the height, don't divide.")],
     "Lines 1 and 2 are right: the egg falls from rest, so its kinetic energy at the start is 0 J, and with no air resistance the KE gained equals the GPE lost. But the mass must be in kg.\n50 g = 0.050 kg\nGPE = m × g × h\n= 0.050 × 10 × 5.0\n= 2.5 J\nKE just before it lands = 0 + 2.5\n= 2.5 J",
     ["conservation of energy", "unit conversion"], carried=[3], practice=True)


# =====================================================================
# Worked working in numeric feedback (23 Dec): formula, substitute, rearrange, answer with unit.
# _wk adds display fields to each variant; xA is the answer as shown. Field names never repeat a formula's
# symbols, so a line such as "a = {Fs} ÷ {ms}" is never read as a rearranged formula.
# =====================================================================
import math as _wmath
_WSUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def _wn(x, p=3):
    """A worked-working number: p significant figures, standard form when very big or small, 10 000 with a space, − for minus."""
    x = float("%.12g" % x)
    a = abs(x)
    if a and (a >= 1e6 or a < 1e-3):
        e = _wmath.floor(_wmath.log10(a))
        m = float("%.*g" % (p, x / 10 ** e))
        if abs(m) >= 10:
            m, e = m / 10, e + 1
        return ("%g" % m).replace("-", "−") + " × 10" + str(e).translate(_WSUP)
    s = str(int(x)) if x == int(x) else ("%.*g" % (p, x))
    if "e" in s:
        s = ("%f" % float(s)).rstrip("0").rstrip(".")
    neg, s = s.startswith("-"), s.lstrip("-")
    ip, _, fp = s.partition(".")
    if len(ip) > 4:
        ip = ip[:-3] + " " + ip[-3:]
    return ("−" if neg else "") + ip + ("." + fp if fp else "")


def _wb(x, p=3):
    """_wn(x), in brackets when it is in standard form."""
    s = _wn(x, p)
    return "(" + s + ")" if "×" in s else s


def _wk(item_id, fb, fields=None):
    """Worked working for a numeric item (or its a/b/c split). fb: text, or {"a": .., "b": .., "c": ..}."""
    its = [i for i in items if i["id"] == item_id or (i["id"][:-1] == item_id and i["id"][-1] in "abc")]
    assert its, item_id
    for it in its:
        if isinstance(fb, dict) and it["id"][-1] not in fb:
            continue
        for v in it["variants"]:
            v.update(fields(v) if fields else {})
            v.setdefault("xA", _wn(v["answer"]))
        it["feedback"] = fb[it["id"][-1]] if isinstance(fb, dict) else fb
import re as _wre


def _n0(s):
    """The number in a given value such as '2.0 kg' or '13 500 J', as the stem writes it."""
    return s.rsplit(" ", 1)[0]


_GPE = "GPE = m × g × h\nGPE = {mkg} × 10 × {hm}\nGPE = {xA} J"
_wk("S35-01", {"a": _GPE, "b": "{ms} is {mkg} kg.\n" + _GPE, "c": "{ms} is {mkg} kg and {hs} is {hm} m.\n" + _GPE},
    lambda v: {"mkg": _n0(v["ms"]) if v["mk"] == 1 else gp(v["m"] * v["mk"]), "hm": _n0(v["hs"]) if v["hk"] == 1 else gp(v["h"] * v["hk"])})

_GH = "GPE = m × g × h\n{EJ} = {mkg} × 10 × h\n{EJ} = {mg} × h\nh = {EJ} ÷ {mg}\nh = {xA} m"
_wk("S35-02", {"a": _GH, "b": "{Es} is {EJ} J.\n" + _GH, "c": "{ms} is {mkg} kg.\n" + _GH},
    lambda v: {"EJ": _n0(v["Es"]) if v["Ek"] == 1 else gp(v["E"] * v["Ek"]), "mkg": _n0(v["ms"]) if v["mk"] == 1 else gp(v["m"] * v["mk"]),
               "mg": gp(r6(v["m"] * v["mk"] * 10))})

_wk("S35-03", "GPE = m × g × h\n{EJ} = m × 10 × {hm}\n{EJ} = m × {gh}\nm = {EJ} ÷ {gh}\nm = {xA} kg",
    lambda v: {"EJ": _n0(v["Es"]), "hm": _n0(v["hs"]), "gh": gp(r6(10 * v["h"]))})

_KE = "KE = ½ × m × v²\nKE = ½ × {mkg} × {vm}²\nKE = ½ × {mkg} × {v2}\nKE = {xA} J"
_wk("S35-08", {"a": "Square the speed first.\n" + _KE, "b": "{ms} is {mkg} kg.\n" + _KE,
               "c": "To change km/h to m/s, divide by 3.6: {ss} is {vm} m/s.\n" + _KE},
    lambda v: {"mkg": _n0(v["ms"]) if v["mk"] == 1 else gp(v["m"] * v["mk"]), "vm": _n0(v["ss"]) if v["vk"] == 1 else gp(r6(v["v"] * v["vk"])),
               "v2": gp(r6((v["v"] * v["vk"]) ** 2))})

_KV = ("KE = ½ × m × v²\n{EJ} = ½ × {mkg} × v²\n{EJ} = {hm} × v²\nv² = {EJ} ÷ {hm}\nv² = {v2} m²/s²\n"
       "Take the square root to find v.\nv = √{v2}\nv = {xA} m/s")
_wk("S35-09", {"a": _KV, "b": "{Es} is {EJ} J.\n" + _KV, "c": "{ms} is {mkg} kg.\n" + _KV},
    lambda v: {"EJ": _n0(v["Es"]) if v["Ek"] == 1 else gp(v["E"] * v["Ek"]), "mkg": _n0(v["ms"]) if v["mk"] == 1 else gp(v["m"] * v["mk"]),
               "hm": gp(r6(v["m"] * v["mk"] / 2)), "v2": gp(r6(2 * v["E"] * v["Ek"] / (v["m"] * v["mk"])))})

_wk("S35-10", "KE = ½ × m × v²\n{EJ} = ½ × m × {vm}²\n{EJ} = m × {hv2}\nm = {EJ} ÷ {hv2}\nm = {xA} kg",
    lambda v: {"EJ": _n0(v["Es"]), "vm": _n0(v["vs"]), "hv2": gp(r6(v["v"] ** 2 / 2))})


def _f16(v):
    t = v["txt"]
    d = {"mgr": _wre.search(r"An? ([\d.]+) (?:kg|g) ", t).group(1), "mkg": gp(v["m"] * v["mk"]) if v["mk"] != 1 else _wre.search(r"An? ([\d.]+) kg ", t).group(1)}
    hs = _wre.findall(r"([\d.]+) m\b", t)
    d.update(h1s=hs[0], h2s=hs[1] if len(hs) > 1 else "", hd=hs[0] if len(hs) == 1 else gp(r6(v["h1"] - v["h2"])))
    return d


_KG = ("It falls from rest, so its kinetic energy at the start is 0 J. With no air resistance, the kinetic energy gained equals the gravitational potential energy lost.\n"
       "GPE = m × g × h\nGPE = {mkg} × 10 × {hd}\nGPE = {xA} J\nKE just before it lands = 0 + {xA}\nKE just before it lands = {xA} J")
_wk("S35-16", {"a": _KG, "b": "{mgr} g is {mkg} kg.\n" + _KG,
               "c": "It falls from {h1s} m down to {h2s} m.\nHeight fallen = {h1s} − {h2s}\nHeight fallen = {hd} m\n" + _KG}, _f16)

_wk("S35-17",
    "It is dropped from rest, so its kinetic energy at the start is 0 J. All the kinetic energy it has at the end is gained as it falls.\nGPE lost = KE gained\nm × g × h = ½ × m × v²\n{mkg} × 10 × {hm} = ½ × {mkg} × v²\n{Ep} = {hm_} × v²\nv² = {Ep} ÷ {hm_}\nv² = {v2} m²/s²\n"
    "Take the square root to find v.\nv = √{v2}\nv = {xA} m/s\nThe mass cancels, so any mass dropped from this height gives the same speed.",
    lambda v: {"mkg": _n0(v["ms"]), "hm": _n0(v["hs"]), "Ep": gp(r6(v["m"] * 10 * v["h"])), "hm_": gp(r6(v["m"] / 2)), "v2": gp(r6(20 * v["h"]))})

_wk("S35-18",
    "At the top the ball stops for an instant (KE = 0 J), so all its kinetic energy has become gravitational potential energy.\n"
    "KE lost = GPE gained\n½ × m × v² = m × g × h\n½ × {mkg} × {vm}² = {mkg} × 10 × h\n{Ek_} = {mg} × h\nh = {Ek_} ÷ {mg}\nh = {xA} m",
    lambda v: {"mkg": _n0(v["ms"]), "vm": _n0(v["vs"]), "Ek_": gp(r6(0.5 * v["m"] * v["v"] ** 2)), "mg": gp(r6(v["m"] * 10))})

_FR = ("GPE lost = KE gained + work done against friction\nFirst the GPE lost:\nGPE = m × g × h\nGPE = {mkg} × 10 × {hm}\nGPE = {Ep} J\n"
       "It starts from rest, so its kinetic energy at the start is 0 J. The KE gained is its KE at the bottom:\nKE = ½ × m × v²\nKE = ½ × {mkg} × {vm}²\nKE = {Ek_} J\nKE gained = {Ek_} − 0\nKE gained = {Ek_} J\n"
       "{Ep} = {Ek_} + work against friction\nWork against friction = {Ep} − {Ek_}\nWork against friction = {xA} J")
_wk("S35-19", {"a": _FR, "b": "{ms} is {mkg} kg.\n" + _FR, "c": "{ms} is {mkg} kg and {hs} is {hm} m.\n" + _FR},
    lambda v: {"mkg": _n0(v["ms"]) if v["mk"] == 1 else gp(v["m"] * v["mk"]), "hm": _n0(v["hs"]) if v["hk"] == 1 else gp(r6(v["h"] * v["hk"])),
               "vm": _n0(v["vs"]), "Ep": gp(r6(v["m"] * v["mk"] * 10 * v["h"] * v["hk"])), "Ek_": gp(r6(0.5 * v["m"] * v["mk"] * v["v"] ** 2))})

_wk("S35-15",
    "Read the end of the curve: at {vx} m/s the kinetic energy is {Exs} J.\nKE = ½ × m × v²\n{Exs} = ½ × m × {vx}²\n{Exs} = m × {hv2}\nm = {Exs} ÷ {hv2}\nm = {xA} kg",
    lambda v: {"Exs": gp(v["Ex"]), "hv2": gp(r6(v["vx"] ** 2 / 2))})
