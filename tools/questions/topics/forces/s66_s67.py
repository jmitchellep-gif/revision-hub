# Forces and motion stars S66 (Momentum: P1.25 p = m × v, P1.27 conservation of momentum) and
# S67 (Momentum and safety: P1.26 safety features, P1.28 force = change in momentum ÷ time). Physics only (4PH1).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t1/misconceptions.md).
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Diagrams cannot be drawn, so set-ups are described in words. Directions: where the item tests direction, the stem
# states the sign convention; "size of" items accept either sign.
# No typed item has "momentum" as its answer: the marker would take "moment" as a letter slip for it.


def _r(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


def _nf(x):
    """Number for display: 12000 -> '12 000', 2.50 -> '2.5', 8500 -> '8500'."""
    s = ("%.6f" % x).rstrip("0").rstrip(".")
    neg = s.startswith("-")
    s = s.lstrip("-")
    i, _, d = s.partition(".")
    if len(i) >= 5:
        i = i[:-3] + " " + i[-3:]
    return ("−" if neg else "") + i + ("." + d if d else "")


def nf(x, sf=3):
    """A worked-working number: whole numbers in full, others to sf significant figures; 10 000 and over with a space; − for minus."""
    x = round(float(x), 9)
    if x == int(x) and abs(x) < 1e6:
        t = str(int(x))
    else:
        t = "%.*g" % (sf, x)
        if "e" in t:
            t = ("%f" % float(t)).rstrip("0").rstrip(".")
    neg, t = t.startswith("-"), t.lstrip("-")
    ip, _, fp = t.partition(".")
    if len(ip) > 4:
        ip = ip[:-3] + " " + ip[-3:]
    return ("−" if neg else "") + ip + ("." + fp if fp else "")


def setfb(item_id, fb):
    next(i for i in items if i["id"] == item_id)["feedback"] = fb


def _a(word):
    return ("an " if word[0] in "aeiou" else "a ") + word


def _split_by(item_id, notes, levels):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            for v in it["variants"]:
                v.pop("_b", None)


def _item(item_id):
    return next(it for it in items if it["id"] == item_id)


_PEOPLE = ("sprinter", "cyclist (with bike)", "skater", "runner", "skateboarder", "ice skater")
_MOM = ["kg m/s", "kgm/s", "kg m / s", "kg m /s", "kg m/ s", "kg·m/s", "kg⋅m/s", "kg.m/s", "kg*m/s", "kg x m/s", "kg × m/s",
        "kg m s-1", "kg m s^-1", "kg m s⁻¹", "kgms-1", "kgms^-1", "kgms⁻¹", "kg ms-1", "kg ms^-1", "kg ms⁻¹", "kg m/sec", "kgm/sec",
        "kg m per s", "kg m per second", "kg metres per second", "kg meters per second", "kilogram metres per second",
        "kilogram meters per second", "kilogram metre per second", "kilogram meter per second", "kilograms metres per second",
        "kilogram metres/second", "kilogram metre/second", "kg metre/second", "kg metres/second",
        "N s", "Ns", "N·s", "N.s", "N*s", "newton seconds", "newton second", "newton-seconds", "newton-second"]


# =====================================================================
# S66 Momentum (P1.25 momentum = mass × velocity; P1.27 conservation of momentum)
# =====================================================================

# ---- S66-01 p = m × v: kg and m/s / mass in g / mass in g and speed in cm/s ----
v = []
for b, th, m, mu, sp, su in [
        (0, "car", 1200, "kg", 15, "m/s"), (0, "horse", 500, "kg", 6, "m/s"), (0, "lorry", 9000, "kg", 12, "m/s"),
        (0, "runner", 65, "kg", 4, "m/s"), (0, "boat", 450, "kg", 3.2, "m/s"), (0, "trolley", 1.5, "kg", 0.8, "m/s"),
        (1, "tennis ball", 58, "g", 30, "m/s"), (1, "golf ball", 46, "g", 60, "m/s"), (1, "cricket ball", 160, "g", 35, "m/s"),
        (1, "snooker ball", 170, "g", 4, "m/s"), (1, "arrow", 25, "g", 80, "m/s"), (1, "hockey ball", 160, "g", 25, "m/s"),
        (2, "trolley", 500, "g", 40, "cm/s"), (2, "glider on an air track", 250, "g", 60, "cm/s"), (2, "toy car", 120, "g", 75, "cm/s"),
        (2, "marble", 20, "g", 85, "cm/s"), (2, "trolley", 800, "g", 35, "cm/s"), (2, "ball bearing", 45, "g", 120, "cm/s")]:
    kg = m / 1000 if mu == "g" else m
    ms = sp / 100 if su == "cm/s" else sp
    v.append({"_b": b, "thing": th, "A": _a(th).capitalize(), "ms": _nf(m), "mu": mu, "vs": _nf(sp), "vu": su, "m": m, "s": sp, "kg": kg, "ms_": ms,
              "answer": _r(kg * ms), "kgs": nf(kg), "mss": nf(ms), "ans": nf(kg * ms)})
numeric("S66-01", "P1.25", 1, "{A} of mass {ms} {mu} moves at {vs} {vu}. What is the momentum of the {thing}?", "kg m/s", v,
        "p = m × v\np = {ms} × {vs}\np = {ans} kg m/s",
        ["momentum", "mass", "velocity"], wrong_from=["m/s", "s/m", "0.5*m*s*s"])
_split_by("S66-01", notes=("mass in kg", "mass in g", "mass in g, speed in cm/s"), levels=(1, 2, 3))
_item("S66-01b").update(feedback="Change the mass to kg first: {ms} g is {kgs} kg.\np = m × v\np = {kgs} × {vs}\np = {ans} kg m/s")
_item("S66-01b")["tests"]["wrong_from"] = ["m*s", "kg/s", "0.5*kg*s*s", "m*s/100"]
_item("S66-01c").update(feedback="Change to kg and m/s first: {ms} g is {kgs} kg and {vs} cm/s is {mss} m/s.\np = m × v\np = {kgs} × {mss}\np = {ans} kg m/s")
_item("S66-01c")["tests"]["wrong_from"] = ["m*s", "kg*s", "m*ms_", "m*s/100000"]

# ---- S66-02 v = p ÷ m: kg / mass in g / weight given, so find the mass first ----
v = []
for b, th, m, mu, p in [
        (0, "car", 1000, "kg", 25000), (0, "cyclist (with bike)", 90, "kg", 540), (0, "lorry", 12000, "kg", 96000),
        (0, "boat", 300, "kg", 1350), (0, "trolley", 2.5, "kg", 3), (0, "skater", 60, "kg", 270),
        (1, "tennis ball", 60, "g", 1.5), (1, "golf ball", 45, "g", 2.7), (1, "cricket ball", 160, "g", 4.8),
        (1, "dart", 25, "g", 0.4), (1, "hockey puck", 170, "g", 3.4), (1, "arrow", 20, "g", 1.3)]:
    kg = m / 1000 if mu == "g" else m
    v.append({"_b": b, "lead": "%s of mass %s %s has a momentum of %s kg m/s." % (_a(th).capitalize(), _nf(m), mu, _nf(p)), "pos": "their" if th in _PEOPLE else "its",
              "m": m, "p": p, "W": _r(kg * 10), "answer": _r(p / kg), "Ms": _nf(m), "kgs": nf(kg), "ps": _nf(p), "ans": nf(p / kg)})
for th, W, p in [("car", 12000, 30000), ("motorbike", 2500, 5000), ("pony", 3000, 1200), ("lorry", 150000, 300000),
                 ("sledge", 400, 160), ("horse", 5000, 3500)]:
    v.append({"_b": 2, "lead": "On Earth, where g = 10 N/kg, a %s weighs %s N. It has a momentum of %s kg m/s." % (th, _nf(W), _nf(p)),
              "pos": "their" if th in _PEOPLE else "its", "m": _r(W / 10), "p": p, "W": W, "answer": _r(p / (W / 10)), "Ws": _nf(W), "kgs": nf(W / 10), "ps": _nf(p), "ans": nf(p / (W / 10))})
numeric("S66-02", "P1.25", 1, "{lead} What is {pos} speed?", "m/s", v,
        "p = m × v\n{ps} = {kgs} × v\nv = {ps} ÷ {kgs}\nv = {ans} m/s",
        ["momentum", "velocity", "rearranging"], wrong_from=["p*m", "m/p"])
_split_by("S66-02", notes=("mass in kg", "mass in g", "weight given: find the mass first"), levels=(1, 2, 3))
_item("S66-02b").update(feedback="Change the mass to kg first: {Ms} g is {kgs} kg.\np = m × v\n{ps} = {kgs} × v\nv = {ps} ÷ {kgs}\nv = {ans} m/s")
_item("S66-02b")["tests"]["wrong_from"] = ["p*m", "m/p", "p/m", "p*m/1000"]
_item("S66-02c").update(feedback="Find the mass first, with g = 10 N/kg.\nW = m × g\n{Ws} = m × 10\nm = {Ws} ÷ 10\nm = {kgs} kg\nThen the speed:\np = m × v\n{ps} = {kgs} × v\nv = {ps} ÷ {kgs}\nv = {ans} m/s")
_item("S66-02c")["tests"]["wrong_from"] = ["p*m", "m/p", "p/W", "W/p"]

v = []
for th, s, p in [("runner", 6, 390), ("lorry", 20, 240000), ("horse", 8, 4400), ("boat", 2.5, 1500), ("bowling ball", 7.5, 54), ("motorbike", 30, 9000)]:
    v.append({"thing": th, "s": s, "p": p, "ps": _nf(p), "answer": _r(p / s)})
numeric("S66-03", "P1.25", 2, "A {thing} moving at {s} m/s has a momentum of {ps} kg m/s. What is the mass of the {thing}?", "kg", v,
        "p = m × v\n{ps} = m × {s}\nm = {ps} ÷ {s}\nm = {answer} kg",
        ["momentum", "mass", "rearranging"], wrong_from=["p*s", "s/p"])

numeric("S66-04", "P1.25", 2, "A {thing} of mass {m} kg moves at {s} m/s. Calculate the momentum of the {thing}. Give the unit.",
        {"ask": True, "accept": _MOM},
        [{"thing": th, "m": m, "s": s, "answer": _r(m * s), "ans": nf(m * s)} for th, m, s in
         [("dog", 30, 5), ("canoe (with paddler)", 95, 2), ("motorbike", 240, 15), ("shopping trolley", 18, 1.5), ("pony", 250, 6), ("rowing boat", 160, 2.5)]],
        "p = m × v\np = {m} × {s}\np = {ans} kg m/s\nA mass in kg times a velocity in m/s gives kg m/s (kilogram metres per second). N s is the same unit.",
        ["momentum", "kg m/s"], wrong_from=["m/s", "s/m", "0.5*m*s*s"])

v = [
    {"k": "A 2000 kg van moving at 0.5 m/s", "a": "A 60 kg sprinter moving at 10 m/s", "b": "A 0.16 kg cricket ball moving at 40 m/s", "c": "A 0.01 kg bullet moving at 400 m/s",
     "wk": "1000", "wa": "600", "wb": "6.4", "wc": "4"},
    {"k": "A 70 kg cyclist moving at 12 m/s", "a": "A 1500 kg car moving at 0.4 m/s", "b": "A 0.06 kg tennis ball moving at 50 m/s", "c": "A 400 kg horse moving at 2 m/s",
     "wk": "840", "wa": "600", "wb": "3", "wc": "800"},
    {"k": "A 0.02 kg bullet moving at 500 m/s", "a": "A 0.45 kg football moving at 20 m/s", "b": "A 5 kg bowling ball moving at 1.5 m/s", "c": "A 0.5 kg trolley moving at 4 m/s",
     "wk": "10", "wa": "9", "wb": "7.5", "wc": "2"}]
mcq("S66-05", "P1.25", 2, "Which of these has the most momentum?",
    [o("{k}", True),
     o("{a}", why="Its momentum is {wa} kg m/s. The one with the most has {wk} kg m/s: work out mass × velocity for each."),
     o("{b}", why="Its momentum is only {wb} kg m/s. Momentum depends on mass as well as speed: mass × velocity is largest ({wk} kg m/s) for another one."),
     o("{c}", why="Its momentum is {wc} kg m/s. The one with the most has {wk} kg m/s: work out mass × velocity for each.")],
    "Work out momentum = mass × velocity for each. Neither the fastest nor the heaviest object always has the most momentum: it depends on both.",
    ["momentum"], variants=v)

cols("S66-06", "P1.25", 2, "How does the momentum of a trolley change in each case? Choose one answer in each column.",
     [("Its velocity doubles; its mass stays the same", [o("It doubles", True),
                                                          o("It halves", why="Momentum = mass × velocity. Doubling the velocity doubles the momentum."),
                                                          o("It stays the same", why="Momentum = mass × velocity, so it changes with the velocity: doubling v doubles p.")]),
      ("Its mass halves; its velocity stays the same", [o("It halves", True),
                                                         o("It doubles", why="Less mass means less momentum at the same velocity: half the mass, half the momentum."),
                                                         o("It stays the same", why="Momentum = mass × velocity, so halving the mass halves the momentum.")]),
      ("Its mass doubles and its velocity halves", [o("It stays the same", True),
                                                     o("It doubles", why="The mass doubles but the velocity halves: 2 × ½ = 1, so the momentum stays the same."),
                                                     o("It halves", why="The mass doubles but the velocity halves: 2 × ½ = 1, so the momentum stays the same.")])],
     "Momentum = mass × velocity, so it is proportional to each of them. Doubling one and halving the other leaves it unchanged.",
     ["momentum", "mass", "velocity"])

typed("S66-07", "P1.25", 2,
      "Two cars of the same mass travel along a straight road at 20 m/s, one going north and one going south. Their momenta are not the same. Why not?",
      "A short phrase",
      ["their speeds are equal but their directions are opposite", "the speeds are equal but the directions are opposite", "they move in opposite directions", "opposite directions", "different directions", "they go in different directions", "momentum is a vector",
       "momentum has direction", "momentum depends on direction", "they are going opposite ways", "the direction is different", "their directions are opposite",
       "momentum is a vector quantity", "different direction", "opposite direction", "because momentum is a vector and they move in opposite directions",
       "different ways", "they are going different ways", "they go different ways", "opposite ways", "they are going opposite ways",
       "they are not going the same way", "they are not going in the same way", "they dont go the same way", "not the same way",
       "not the same direction", "not in the same direction", "they are not moving in the same direction", "they dont move in the same direction",
       "they arent going the same way", "they arent going in the same direction", "momentum isnt the same because direction is different",
       "it isnt a scalar", "it is not a scalar", "momentum is not a scalar", "momentum isnt a scalar", "not a scalar",
       "momentum is a vector not a scalar", "vector", "a vector", "it is a vector", "its a vector", "vector quantity", "it is a vector quantity",
       "they dont travel in the same direction", "they dont go in the same direction", "they are not travelling in the same direction",
       "they arent moving in the same direction", "they are not going in the same direction", "they are not going in the same directions", "they do not move in the same direction", "they are not moving the same way"],
      ["momentum is a scalar", "different speeds", "different masses", "one is heavier", "one is faster", "friction", "the road is different",
       "momentum is not a vector", "they are not moving", "velocity", "speed", "mass", "same direction", "they move in the same direction",
       "they go the same direction", "they go in the same direction", "they travel in the same direction", "one is going north and one south",
       "one goes north and one goes south", "they have the same direction", "the directions are the same", "they are not opposite directions",
       "not opposite", "momentum is a scalar so direction matters", "speed is a vector", "they have opposite speeds", "direction"],
      ["they move in opposite directions", "Opposite directions", "they're going different directions", "momentum is a vector", "momentum has a direction",
       "different direction", "directions are different", "one goes north and the other goes south so their directions are opposite",
       "Momentum is a vector quantity so direction matters", "they travel in oposite directions", "the velocities are in opposite directions",
       "momentum depends on direction", "because it is a vector", "opposite ways", "they have different velocities", "one has negative momentum", "they have the same speed but go in opposite directions",
       "momentum is a vector, not a scalar", "they are not going in the same direction", "they are going different ways", "different ways",
       "they go different ways", "they travel different ways", "they are moving opposite ways", "they are not going the same way",
       "they don't go the same way", "not the same direction", "momentum isn't the same because direction is different", "it isn't a scalar",
       "momentum is not a scalar", "they are going in opposite directions", "the directions are different", "they move different ways",
       "momentum depends on the direction", "because momentum has a direction", "velocity is a vector and the directions are opposite",
       "one velocity is negative", "a vector", "its a vector quantity", "the same speed but opposite directions", "they don't travel in the same direction"],
      ["both have negative momentum", "momentum is a scalar", "different speeds", "one is heavier", "friction", "momentum is not a vector", "same direction", "speed", "mass",
       "momentum is a scaler", "momentum isn't a vector", "they have the same direction", "the directions are the same",
       "they are not opposite directions", "not opposite", "momentum is a scalar so direction matters", "speed is a vector",
       "they have opposite speeds", "they are not in opposite directions", "momentum has no direction", "they go in the same direction at different speeds",
       "they have different speeds", "it is a scalar", "the directions are not different", "direction"],
      "Momentum is a vector: it has a direction as well as a size. The cars' momenta are equal in size but opposite in direction, so they are not the same.",
      ["momentum", "vector", "direction"],
      rw={"momentum is a scalar": "Momentum is a vector: it has a direction. That is why the two momenta are different.",
          "different speeds": "Their speeds are the same: both 20 m/s. The difference is their directions.",
          "different masses": "The cars are identical, so their masses are the same. The difference is their directions.",
          "one is heavier": "The cars are identical, so their masses are the same. The difference is their directions.",
          "one is faster": "Both move at 20 m/s. The difference is their directions.",
          "friction": "Friction doesn't decide momentum. Momentum is a vector, and the cars move in opposite directions.",
          "the road is different": "Momentum depends on mass and velocity. The cars move in opposite directions.",
          "momentum is not a vector": "Momentum is a vector: it has a direction. That is why the two momenta are different.",
          "they are not moving": "Both cars move at 20 m/s. Their momenta differ because they move in opposite directions.",
          "velocity": "Say what is different about the velocities: their directions are opposite.",
          "speed": "Their speeds are the same. The difference is their directions.",
          "mass": "Their masses are the same. The difference is their directions.",
          "same direction": "One goes north and one goes south, so their directions are opposite.",
          "they move in the same direction": "One goes north and one goes south, so their directions are opposite.",
          "they go the same direction": "One goes north and one goes south, so their directions are opposite.",
          "they go in the same direction": "One goes north and one goes south, so their directions are opposite.",
          "they travel in the same direction": "One goes north and one goes south, so their directions are opposite.",
          "one is going north and one south": "That is in the question. Say why it matters: momentum is a vector, so the opposite directions make the momenta different.",
          "one goes north and one goes south": "That is in the question. Say why it matters: momentum is a vector, so the opposite directions make the momenta different.",
          "they have the same direction": "One goes north and one goes south, so their directions are opposite.",
          "the directions are the same": "One goes north and one goes south, so their directions are opposite.",
          "they are not opposite directions": "North and south are opposite directions. That is why the momenta are different.",
          "not opposite": "North and south are opposite directions. That is why the momenta are different.",
          "momentum is a scalar so direction matters": "Direction matters because momentum is a vector, not a scalar.",
          "speed is a vector": "Speed is a scalar. Momentum is the vector here: the cars move in opposite directions.",
          "they have opposite speeds": "Their speeds are the same, 20 m/s. It is their directions that are opposite.",
          "direction": "Say what is different about their directions: they are opposite, and momentum is a vector."},
      accept_if=[["opposite"], ["different", "direction"], ["different", "way"], ["direction", "matters"], ["depends", "direction"],
                 ["has", "direction"], ["momentum", "vector"], ["velocity", "vector"], ["velocities", "vector"], ["it", "vector"], ["its", "vector"],
                 ["velocity", "different"], ["velocities", "different"], ["negative"]],
      reject_words=["both", "not", "isnt", "arent", "dont", "doesnt", "no", "scalar", "scalars", "speeds", "masses", "faster", "slower", "heavier", "lighter"], model="They move in opposite directions")

mcq("S66-08", "P1.25", 1, "In equations, p stands for momentum, m for mass, v for velocity and a for acceleration. Which equation is correct?",
    [o("p = m × v", True),
     o("p = m ÷ v", why="Momentum is mass multiplied by velocity, not divided: a faster object has more momentum."),
     o("p = ½ × m × v²", why="That is the equation for kinetic energy. Momentum is p = m × v."),
     o("p = m × a", why="m × a is the resultant force. Momentum uses velocity: p = m × v.")],
    "Momentum is mass × velocity: p = m × v. Use p for momentum, because m stands for mass.",
    ["momentum"])

v = []
for th, m, mu, a, b in [("tennis ball", 60, "g", 20, 15), ("football", 0.45, "kg", 12, 8), ("squash ball", 25, "g", 30, 20),
                        ("basketball", 0.6, "kg", 6, 4.5), ("rubber ball", 0.15, "kg", 10, 6), ("cricket ball", 160, "g", 25, 15)]:
    kg = m / 1000 if mu == "g" else m
    v.append({"thing": th, "ms": _nf(m), "mu": mu, "u": a, "v": b, "kg": kg, "mr": m, "answer": _r(kg * (a + b)),
              "kgs": nf(kg), "pu": nf(kg * a), "pv": nf(kg * b), "ans": nf(kg * (a + b)), "cv": "%s g is %s kg. " % (_nf(m), nf(kg)) if mu == "g" else ""})
numeric("S66-09", "P1.25", 3,
        "A {thing} of mass {ms} {mu} hits a wall at {u} m/s and bounces straight back at {v} m/s. What is the size of the change in its momentum?",
        "kg m/s", v,
        "Momentum is a vector. {cv}Take the first direction as positive: the ball bounces back, so its velocity after is −{v} m/s.\nChange in momentum = mv − mu\n= ({kgs} × −{v}) − ({kgs} × {u})\n= −{pv} − {pu}\n= −{ans} kg m/s\nThe minus sign shows the change is backwards. The speeds add because the direction reverses.\nSize of the change = {ans} kg m/s",
        ["momentum", "change in momentum", "vector"], wrong_from=["kg*(u-v)", "kg*u", "mr*(u+v)", "kg*v"], either_sign=True)

v = []
for m, s in [(2, 4), (6, 3), (5, 2), (1.5, 6), (4, 0.5)]:
    v.append({"m": _nf(m), "s": _nf(s), "p": _nf(m * s), "q": _nf(m / s)})
mcq("S66-10", "P1.25", 2,
    "Velocities to the right are positive. A trolley of mass {m} kg moves to the left at {s} m/s. What is its momentum?",
    [o("−{p} kg m/s", True),
     o("{p} kg m/s", why="The size is right, but the trolley moves to the left, the negative direction, so its momentum is negative."),
     o("−{q} kg m/s", why="That is mass ÷ velocity. Momentum = mass × velocity, and it is negative because the trolley moves to the left."),
     o("{q} kg m/s", why="Two slips: momentum is mass × velocity (multiply), and a velocity to the left is negative here.")],
    "p = m × v. With right as positive, a velocity to the left is negative, so the momentum is −{p} kg m/s: its sign shows its direction.",
    ["momentum", "vector", "direction"], variants=v)

spot("S66-11", "P1.25", 2, "A tennis ball of mass 57 g moves at 40 m/s. A student calculates its momentum.",
     ["m = 57 ÷ 1000", "= 0.57 kg", "p = m × v", "= 0.57 × 40", "= 22.8 kg m/s"], 1,
     [o("= 0.057 kg", True),
      o("= 0.0057 kg", why="57 ÷ 1000 = 0.057. Dividing by 1000 moves the digits three places, not four."),
      o("= 5.7 kg", why="57 ÷ 1000 = 0.057, not 5.7. A tennis ball is much lighter than 5.7 kg."),
      o("= 57 000 kg", why="That multiplies by 1000. To change g to kg, divide by 1000: 0.057 kg.")],
     "Divide by 1000 to change g to kg.\nm = 57 ÷ 1000\n= 0.057 kg\np = m × v\n= 0.057 × 40\n= 2.28 kg m/s", ["momentum", "mass"], carried=[3, 4])

# ---- P1.27 conservation of momentum ----
mcq("S66-12", "P1.27", 1, "When is the total momentum of two colliding objects the same before and after they collide?",
    [o("When no external force acts on the objects", True),
     o("When the objects stick together afterwards", why="Momentum is conserved whether the objects stick together or bounce apart, as long as no external force acts."),
     o("When the objects have the same mass", why="The masses can be anything. Momentum is conserved as long as no external force acts."),
     o("When no kinetic energy is lost as heat", why="That is about energy. Momentum is conserved even when kinetic energy is transferred to heating and sound, as long as no external force acts.")],
    "Momentum is conserved in every collision and explosion where no external force (such as friction from outside) acts on the objects.",
    ["conservation of momentum", "external force"], not_with=["S66-13", "S66-17"])

mcq("S66-13", "P1.27", 1, "Two trolleys collide. No external forces act on them. Which statement is always true?",
    [o("The total momentum of the trolleys is the same before and after.", True),
     o("The momentum of each trolley is the same before and after.", why="Each trolley's momentum changes in a collision. It is the total that stays the same: one gains what the other loses."),
     o("The total kinetic energy of the trolleys is the same before and after.", why="Kinetic energy is often transferred to heating and sound in a collision. It is the total momentum that is always conserved."),
     o("The kinetic energy of each trolley is the same before and after.", why="Each trolley's speed usually changes, so its kinetic energy does too. It is the total momentum that is always conserved.")],
    "Conservation of momentum: with no external forces, total momentum before = total momentum after. Momentum passes from one trolley to the other.",
    ["conservation of momentum"], not_with=["S66-12", "S66-17"])

# ---- S66-14 objects stick together: one at rest / both moving the same way / moving towards each other ----
v = []
for desc, mA, uA, mB in [
        ("A trolley of mass 2 kg moves at 3 m/s and hits a stationary trolley of mass 1 kg.", 2, 3, 1),
        ("A railway wagon of mass 20 000 kg moves at 4 m/s and hits a stationary wagon of mass 30 000 kg.", 20000, 4, 30000),
        ("A car of mass 1200 kg moves at 10 m/s and hits a parked car of mass 800 kg. The two cars lock together.", 1200, 10, 800),
        ("An ice skater of mass 60 kg glides at 5 m/s and grabs a stationary skater of mass 40 kg. They hold on to each other.", 60, 5, 40),
        ("A trolley of mass 1.5 kg moves at 4 m/s and hits a stationary trolley of mass 2.5 kg.", 1.5, 4, 2.5),
        ("A lorry of mass 9000 kg moves at 5 m/s and hits a stationary car of mass 1000 kg.", 9000, 5, 1000)]:
    v.append({"_b": 0, "desc": desc if ("grabs" in desc or "lock" in desc) else desc + " They stick together.", "mA": mA, "uA": uA, "mB": mB, "uB": 0, "answer": _r(mA * uA / (mA + mB))})
for desc, mA, uA, mB, uB in [
        ("A trolley of mass 3 kg moving at 4 m/s catches up with a trolley of mass 1 kg moving at 2 m/s in the same direction.", 3, 4, 1, 2),
        ("A car of mass 1000 kg moving at 20 m/s runs into the back of a van of mass 3000 kg moving at 12 m/s in the same direction.", 1000, 20, 3000, 12),
        ("A trolley of mass 2 kg moving at 5 m/s catches up with a trolley of mass 3 kg moving at 2 m/s in the same direction.", 2, 5, 3, 2),
        ("A railway wagon of mass 25 000 kg moving at 3 m/s catches up with a wagon of mass 15 000 kg moving at 1 m/s in the same direction.", 25000, 3, 15000, 1),
        ("An ice skater of mass 70 kg moving at 6 m/s catches up with a skater of mass 50 kg moving at 3.6 m/s in the same direction and holds on.", 70, 6, 50, 3.6),
        ("A trolley of mass 0.5 kg moving at 1.2 m/s catches up with a trolley of mass 1.5 kg moving at 0.4 m/s in the same direction.", 0.5, 1.2, 1.5, 0.4)]:
    v.append({"_b": 1, "desc": desc if "holds on" in desc else desc + " They stick together.", "mA": mA, "uA": uA, "mB": mB, "uB": uB, "answer": _r((mA * uA + mB * uB) / (mA + mB))})
for desc, mA, uA, mB, uB in [
        ("A trolley of mass 3 kg moves to the right at 4 m/s. A trolley of mass 1 kg moves to the left at 6 m/s. They collide head-on.", 3, 4, 1, 6),
        ("A trolley of mass 2 kg moves to the right at 3 m/s. A trolley of mass 3 kg moves to the left at 3 m/s. They collide head-on.", 2, 3, 3, 3),
        ("A car of mass 1200 kg moves to the right at 15 m/s. A car of mass 800 kg moves to the left at 20 m/s. They collide head-on.", 1200, 15, 800, 20),
        ("An ice skater of mass 50 kg moves to the right at 4 m/s. A skater of mass 75 kg moves to the left at 4 m/s. They meet and hold on.", 50, 4, 75, 4),
        ("A trolley of mass 1.5 kg moves to the right at 2 m/s. A trolley of mass 0.5 kg moves to the left at 4 m/s. They collide head-on.", 1.5, 2, 0.5, 4),
        ("A car of mass 2000 kg moves to the right at 10 m/s. A van of mass 3000 kg moves to the left at 10 m/s. They collide head-on.", 2000, 10, 3000, 10)]:
    v.append({"_b": 2, "desc": desc + ("" if "hold on" in desc else " They stick together.") + " Velocities to the right are positive, so a velocity to the left is negative.", "mA": mA, "uA": uA, "mB": mB, "uB": uB,
              "answer": _r((mA * uA - mB * uB) / (mA + mB))})
numeric("S66-14", "P1.27", 2, "{desc} What is their velocity just after the collision?", "m/s", v,
        "Momentum is conserved: the total before equals the total after. Before: mass × velocity of the moving trolley. After: (total mass) × velocity.",
        ["conservation of momentum", "momentum"], wrong_from=["mA*uA/mB", "uA"])
for _v in v:
    _v.update(mAs=nf(_v["mA"]), mBs=nf(_v["mB"]), pA=nf(_v["mA"] * _v["uA"]), pB=nf(_v["mB"] * _v["uB"]), mt=nf(_v["mA"] + _v["mB"]),
              pb=nf(_v["mA"] * _v["uA"] + (-1 if _v["_b"] == 2 else 1) * _v["mB"] * _v["uB"]), ans=nf(_v["answer"]))
_split_by("S66-14", notes=("one object at rest", "both moving the same way", "moving towards each other"), levels=(2, 3, 3))
setfb("S66-14a", "Momentum is conserved: the total before equals the total after. Before the collision, the one at rest has 0 kg m/s of momentum.\np = m × v\nMomentum before = ({mAs} × {uA}) + 0\nMomentum before = {pb} kg m/s\nAfter, they move together with a total mass of {mt} kg.\n{pb} = {mt} × v\nv = {pb} ÷ {mt}\nv = {ans} m/s")
setfb("S66-14b", "Momentum is conserved: the total before equals the total after. Both objects move the same way before, so add their momenta.\np = m × v\nMomentum before:\np = ({mAs} × {uA}) + ({mBs} × {uB})\np = {pA} + {pB}\np = {pb} kg m/s\nAfter, they move together with a total mass of {mt} kg.\n{pb} = {mt} × v\nv = {pb} ÷ {mt}\nv = {ans} m/s")
_item("S66-14b")["tests"]["wrong_from"] = ["mA*uA/(mA+mB)", "(mA*uA-mB*uB)/(mA+mB)", "(mA*uA+mB*uB)/mA", "(uA+uB)/2"]
setfb("S66-14c", "Momentum is conserved: the total before equals the total after. Right is positive, so the object moving left has a velocity of −{uB} m/s.\np = m × v\nMomentum before:\np = ({mAs} × {uA}) + ({mBs} × −{uB})\np = {pA} − {pB}\np = {pb} kg m/s\nAfter, they move together with a total mass of {mt} kg.\n{pb} = {mt} × v\nv = {pb} ÷ {mt}\nv = {ans} m/s\nA negative answer means they move to the left.")
_item("S66-14c")["tests"]["wrong_from"] = ["(mA*uA+mB*uB)/(mA+mB)", "(mB*uB-mA*uA)/(mA+mB)", "mA*uA/(mA+mB)"]

# ---- S66-15 explosions from rest: find a speed (kg) / find a speed (mass in g) / find a mass ----
v = []
for desc, mA, vA, mB in [
        ("Two trolleys are held together at rest with a squashed spring between them. When released, trolley A (mass 1 kg) moves off at 3 m/s. Trolley B has a mass of 2 kg.", 1, 3, 2),
        ("Two ice skaters stand still, facing each other, and push apart. The skater of mass 40 kg moves off at 1.5 m/s. The other skater has a mass of 60 kg.", 40, 1.5, 60),
        ("An astronaut of mass 80 kg floats at rest in space and throws a tool of mass 4 kg away at 6 m/s. All speeds are measured relative to the astronaut's starting position.", 4, 6, 80),
        ("A cannon of mass 800 kg is at rest. It fires a shell of mass 8 kg at 150 m/s.", 8, 150, 800),
        ("A boy of mass 50 kg jumps off the back of a stationary boat of mass 100 kg. He moves off at 2 m/s. All speeds are measured relative to the ground.", 50, 2, 100),
        ("A person of mass 75 kg stands at rest on ice and throws a ball of mass 5 kg forwards at 9 m/s. All speeds are measured relative to the ground.", 5, 9, 75)]:
    q = {2: "What is the speed of trolley B?", 60: "What is the speed of the other skater?", 80: "What is the astronaut's speed just after the throw?",
         800: "What is the recoil speed of the cannon?", 100: "What is the speed of the boat?", 75: "What is the person's speed just after the throw?"}
    v.append({"_b": 0, "desc": desc, "q": q[mB], "u": "m/s", "mA": mA, "vA": vA, "mB": mB, "mAr": mA,
              "answer": _r(mA * vA / mB)})
for gun, mB, mg, vA in [("rifle", 4, 10, 300), ("air rifle", 2.5, 5, 150), ("toy cannon", 1.2, 30, 8), ("pistol", 1.2, 8, 360), ("rifle", 5, 20, 400), ("hunting rifle", 3.6, 12, 600)]:
    shot = "ball" if gun == "toy cannon" else "pellet" if gun == "air rifle" else "bullet"
    v.append({"_b": 1, "desc": "%s of mass %s kg is at rest. It fires a %s of mass %s g at %s m/s." % (_a(gun).capitalize(), _nf(mB), shot, mg, vA),
              "q": "What is the recoil speed of the %s?" % gun, "u": "m/s", "mA": mg / 1000, "vA": vA, "mB": mB, "mAr": mg, "answer": _r(mg / 1000 * vA / mB),
              "shot": shot, "gun": gun})
for desc, q, mA, vA, vB in [
        ("Two trolleys are held together at rest with a squashed spring between them. When released, trolley A (mass 1.5 kg) moves off at 0.8 m/s and trolley B moves off the other way at 0.6 m/s.", "What is the mass of trolley B?", 1.5, 0.8, 0.6),
        ("Two ice skaters stand still and push apart. The skater of mass 50 kg moves off at 3 m/s. The other skater moves off the other way at 2.5 m/s.", "What is the mass of the other skater?", 50, 3, 2.5),
        ("A cannon at rest fires a ball of mass 5 kg at 120 m/s. The cannon recoils at 0.75 m/s.", "What is the mass of the cannon?", 5, 120, 0.75),
        ("An astronaut floating at rest in space throws a tool of mass 2 kg away at 4.5 m/s. The astronaut moves off the other way at 0.12 m/s. Both speeds are measured relative to the astronaut's starting position.", "What is the mass of the astronaut?", 2, 4.5, 0.12),
        ("A diver of mass 60 kg jumps off the back of a stationary boat at 3 m/s. The boat moves off the other way at 1.2 m/s. Both speeds are measured relative to the water.", "What is the mass of the boat?", 60, 3, 1.2),
        ("A person standing at rest on ice throws a ball of mass 4 kg forwards at 7.5 m/s. The person slides backwards at 0.5 m/s. Both speeds are measured relative to the ground.", "What is the mass of the person?", 4, 7.5, 0.5)]:
    v.append({"_b": 2, "desc": desc, "q": q, "u": "kg", "mA": mA, "vA": vA, "mB": 0, "vB": vB, "mAr": mA, "answer": _r(mA * vA / vB)})
for x in v:
    x.setdefault("vB", 0)
numeric("S66-15", "P1.27", 2, "{desc} {q}", "{u}", v,
        "Everything starts at rest, so the total momentum is zero before and after. The two momenta after are equal in size and opposite in direction.",
        ["conservation of momentum", "recoil"], wrong_from=["mA*vA", "vA"])
for _v in v:
    _v.update(mAs=nf(_v["mA"]), mBs=nf(_v["mB"]), pA=nf(_v["mA"] * _v["vA"]), ans=nf(_v["answer"]))
_split_by("S66-15", notes=("find a speed", "find a speed: mass in g", "find a mass"), levels=(2, 2, 3))
setfb("S66-15a", "Everything starts at rest, so the total momentum is zero before and after: the two momenta after are equal in size and opposite in direction.\np = m × v\np = {mAs} × {vA}\np = {pA} kg m/s\nThe other object has a momentum of the same size, the other way.\n{pA} = {mBs} × v\nv = {pA} ÷ {mBs}\nv = {ans} m/s")
_item("S66-15a")["tests"]["wrong_from"] = ["mA*vA", "vA", "mB*vA/mA", "mA*vA/(mA+mB)"]
setfb("S66-15b", "Change the {shot}'s mass to kg first: {mAr} g is {mAs} kg. Everything starts at rest, so the total momentum is zero before and after.\np = m × v\np = {mAs} × {vA}\np = {pA} kg m/s\nThe {gun} has a momentum of the same size, the other way.\n{pA} = {mBs} × v\nv = {pA} ÷ {mBs}\nv = {ans} m/s")
_item("S66-15b")["tests"]["wrong_from"] = ["mAr*vA/mB", "mA*vA", "mB*vA/mA"]
setfb("S66-15c", "Everything starts at rest, so the total momentum is zero before and after: the two momenta after are equal in size and opposite in direction.\np = m × v\np = {mAs} × {vA}\np = {pA} kg m/s\nThe other object has a momentum of the same size, the other way.\n{pA} = m × {vB}\nm = {pA} ÷ {vB}\nm = {ans} kg")
_item("S66-15c")["tests"]["wrong_from"] = ["mA*vA", "mA*vA*vB", "mA*vB/vA", "vA/vB"]

# ---- S66-16 A hits stationary B and both move: find B (A continues) / find A after / find B (A bounces back) ----
v = []
for desc, mA, uA, mB, vA in [
        ("Trolley A (mass 3 kg) moves at 4 m/s and hits trolley B (mass 2 kg), which is at rest. After the collision, A carries on in the same direction at 1 m/s.", 3, 4, 2, 1),
        ("Curling stone A (mass 20 kg) slides at 2 m/s and hits stone B (mass 20 kg), which is at rest. After the collision, A carries on in the same direction at 0.5 m/s.", 20, 2, 20, 0.5),
        ("A car of mass 1500 kg moves at 8 m/s and hits a parked car of mass 1000 kg. After the collision, the first car carries on in the same direction at 2 m/s.", 1500, 8, 1000, 2),
        ("Trolley A (mass 1.2 kg) moves at 1.5 m/s and hits trolley B (mass 0.8 kg), which is at rest. After the collision, A carries on in the same direction at 0.4 m/s.", 1.2, 1.5, 0.8, 0.4),
        ("A bowling ball of mass 6 kg rolls at 5 m/s and hits a pin of mass 1.5 kg, which is at rest. After the collision, the ball carries on in the same direction at 3.5 m/s.", 6, 5, 1.5, 3.5),
        ("A lorry of mass 8000 kg moves at 5 m/s and hits a stationary car of mass 1200 kg. After the collision, the lorry carries on in the same direction at 4.1 m/s.", 8000, 5, 1200, 4.1)]:
    q = "the pin" if "pin" in desc else "the parked car" if "parked" in desc else "the car" if "lorry" in desc else "stone B" if "stone" in desc else "trolley B"
    v.append({"_b": 0, "desc": desc, "q": "What is the velocity of %s just after the collision?" % q, "mA": mA, "uA": uA, "mB": mB, "vA": vA, "vB": 0,
              "answer": _r((mA * uA - mA * vA) / mB)})
for desc, mA, uA, mB, vB in [
        ("Trolley A (mass 2 kg) moves at 5 m/s and hits trolley B (mass 3 kg), which is at rest. After the collision, B moves forwards at 2.5 m/s.", 2, 5, 3, 2.5),
        ("A car of mass 1200 kg moves at 10 m/s and hits a parked car of mass 900 kg. After the collision, the parked car moves forwards at 8 m/s.", 1200, 10, 900, 8),
        ("A bowling ball of mass 7 kg rolls at 4 m/s and hits a pin of mass 1.4 kg, which is at rest. After the collision, the pin moves forwards at 6 m/s.", 7, 4, 1.4, 6),
        ("Trolley A (mass 1.5 kg) moves at 2 m/s and hits trolley B (mass 0.5 kg), which is at rest. After the collision, B moves forwards at 3 m/s.", 1.5, 2, 0.5, 3),
        ("Curling stone A (mass 20 kg) slides at 2.5 m/s and hits stone B (mass 16 kg), which is at rest. After the collision, B moves forwards at 2.5 m/s.", 20, 2.5, 16, 2.5),
        ("A railway wagon of mass 30 000 kg moves at 3 m/s and hits a stationary wagon of mass 20 000 kg. After the collision, the second wagon moves forwards at 3 m/s.", 30000, 3, 20000, 3)]:
    q = "the bowling ball" if "bowling" in desc else "the first car" if "parked" in desc else "the first wagon" if "wagon" in desc else "stone A" if "stone" in desc else "trolley A"
    v.append({"_b": 1, "desc": desc, "q": "What is the velocity of %s just after the collision?" % q, "mA": mA, "uA": uA, "mB": mB, "vA": 0, "vB": vB,
              "answer": _r((mA * uA - mB * vB) / mA)})
for desc, mA, uA, mB, vA in [
        ("Trolley A (mass 1 kg) moves to the right at 6 m/s and hits trolley B (mass 4 kg), which is at rest. A bounces back to the left at 1 m/s.", 1, 6, 4, 1),
        ("Ball A (mass 0.5 kg) moves to the right at 4 m/s and hits ball B (mass 2 kg), which is at rest. A bounces back to the left at 1.2 m/s.", 0.5, 4, 2, 1.2),
        ("Trolley A (mass 0.4 kg) moves to the right at 3 m/s and hits trolley B (mass 1.2 kg), which is at rest. A bounces back to the left at 0.75 m/s.", 0.4, 3, 1.2, 0.75),
        ("A small car of mass 800 kg moves to the right at 10 m/s and hits a stationary lorry of mass 4000 kg. The car bounces back to the left at 1.5 m/s.", 800, 10, 4000, 1.5),
        ("Puck A (mass 0.2 kg) slides to the right at 5 m/s and hits puck B (mass 0.6 kg), which is at rest. A bounces back to the left at 1 m/s.", 0.2, 5, 0.6, 1),
        ("Ball A (mass 0.3 kg) moves to the right at 8 m/s and hits ball B (mass 1.5 kg), which is at rest. A bounces back to the left at 1.5 m/s.", 0.3, 8, 1.5, 1.5)]:
    q = "the lorry" if "lorry" in desc else "puck B" if "puck" in desc.lower() else "ball B" if "Ball" in desc else "trolley B"
    v.append({"_b": 2, "desc": desc, "q": "What is the velocity of %s just after the collision?" % q, "mA": mA, "uA": uA, "mB": mB, "vA": vA, "vB": 0,
              "answer": _r((mA * uA + mA * vA) / mB)})
numeric("S66-16", "P1.27", 2, "{desc} {q}", "m/s", v,
        "Momentum is conserved: the total before equals the total after. Before, only A has momentum. After, both objects do: what A keeps plus what B gains.",
        ["conservation of momentum", "momentum"], wrong_from=["mA*uA/mB", "(mA*uA+mA*vA)/mB"])
for _v in v:
    _pb, _pa, _pB = _v["mA"] * _v["uA"], _v["mA"] * _v["vA"], _v["mB"] * _v["vB"]
    _v.update(mAs=nf(_v["mA"]), mBs=nf(_v["mB"]), pb=nf(_pb), pa=nf(_pa), pB=nf(_pB), ans=nf(_v["answer"]),
              pBa=nf(_pb - _pa if _v["_b"] == 0 else _pb + _pa), pAa=nf(_pb - _pB))
_split_by("S66-16", notes=("find B: A carries on", "find A after the collision", "find B: A bounces back"), levels=(2, 3, 3))
_item("S66-16a")["tests"]["wrong_from"] = ["mA*uA/mB", "(mA*uA+mA*vA)/mB", "uA", "vA", "mA*(uA+vA)/mB"]
setfb("S66-16a", "Momentum is conserved: the total before equals the total after. Before the collision, the one at rest has 0 kg m/s of momentum. After, both move.\np = m × v\nMomentum before = ({mAs} × {uA}) + 0\nMomentum before = {pb} kg m/s\nFirst object after = {mAs} × {vA}\nFirst object after = {pa} kg m/s\nSecond object after = {pb} − {pa}\nSecond object after = {pBa} kg m/s\n{pBa} = {mBs} × v\nv = {pBa} ÷ {mBs}\nv = {ans} m/s")
setfb("S66-16b", "Momentum is conserved: the total before equals the total after. Before the collision, the one at rest has 0 kg m/s of momentum. After, both move.\np = m × v\nMomentum before = ({mAs} × {uA}) + 0\nMomentum before = {pb} kg m/s\nSecond object after = {mBs} × {vB}\nSecond object after = {pB} kg m/s\nFirst object after = {pb} − {pB}\nFirst object after = {pAa} kg m/s\n{pAa} = {mAs} × v\nv = {pAa} ÷ {mAs}\nv = {ans} m/s")
_item("S66-16b")["tests"]["wrong_from"] = ["mB*vB/mA", "uA-vB", "(mA*uA+mB*vB)/mA", "(mA*uA-mB*vB)/mB", "vB", "uA"]
setfb("S66-16c", "Momentum is conserved: the total before equals the total after. Right is positive, so A's velocity after is −{vA} m/s. B is at rest, so its momentum before is 0 kg m/s.\np = m × v\nMomentum before = ({mAs} × {uA}) + 0\nMomentum before = {pb} kg m/s\nA after = {mAs} × −{vA}\nA after = −{pa} kg m/s\nB after = {pb} − (−{pa})\nB after = {pBa} kg m/s\n{pBa} = {mBs} × v\nv = {pBa} ÷ {mBs}\nv = {ans} m/s\nB gains more momentum than A had, because A's momentum reverses.")
_item("S66-16c")["tests"]["wrong_from"] = ["(mA*uA-mA*vA)/mB", "mA*uA/mB", "mA*uA/(mA+mB)", "vA", "uA"]

twotier("S66-17", "P1.27", 2,
        "Two trolleys are held together at rest with a squashed spring between them. When they are released, they move apart in opposite directions.",
        "What is the total momentum of the two trolleys after they move apart?",
        [o("Zero", True),
         o("More than zero", why="Each trolley has momentum, but in opposite directions. They cancel, so the total is still zero."),
         o("It depends on their masses", why="Whatever the masses, the total momentum stays at its value before: zero, because both started at rest.")],
        "Why?",
        [o("It was zero before, and the two momenta are equal and opposite.", True, sup="Zero"),
         o("Both trolleys are moving, so each adds some momentum to the total.", why="Momentum is a vector. The two momenta point in opposite directions, so they cancel.", sup="More than zero"),
         o("The spring's stored energy gives the trolleys their momentum.", why="The spring transfers energy, but it can't change the total momentum: that stays at zero.", sup="More than zero"),
         o("The heavier trolley always has more momentum than the lighter one.", why="The momenta are equal in size. The lighter trolley moves faster to make up for its smaller mass.", sup="It depends on their masses")],
        "Total momentum before is 0, so total momentum after = 0. The trolleys' momenta are equal in size and opposite in direction.",
        ["conservation of momentum", "explosion"], not_with=["S66-12", "S66-13", "S66-19"])

v = []
for mX, uX, mY, uY in [(2, 3, 1, 4), (3, 2, 2, 5), (4, 1.5, 0.5, 4), (1.5, 6, 2, 3), (0.5, 8, 1, 2)]:
    t = mX * uX - mY * uY
    v.append({"mX": _nf(mX), "uX": _nf(uX), "mY": _nf(mY), "uY": _nf(uY), "pX": _nf(mX * uX), "pY": _nf(mY * uY),
              "t": _nf(abs(t)), "s": _nf(mX * uX + mY * uY), "sgn": "" if t > 0 else "−", "osgn": "−" if t > 0 else "",
              "dir": "to the right" if t > 0 else "to the left"})
mcq("S66-18", "P1.27", 2,
    "Velocities to the right are positive. Ball X (mass {mX} kg) moves to the right at {uX} m/s. Ball Y (mass {mY} kg) moves to the left at {uY} m/s. What is their total momentum?",
    [o("{sgn}{t} kg m/s", True),
     o("{osgn}{t} kg m/s", why="The size is right, but check the sign: X has +{pX} kg m/s and Y has −{pY} kg m/s, so the total is {sgn}{t} kg m/s, {dir}."),
     o("{s} kg m/s", why="That adds the sizes. Momentum is a vector: Y moves to the left, so its momentum is negative: {pX} − {pY}."),
     o("−{s} kg m/s", why="The balls move in opposite directions, so their momenta partly cancel: {pX} − {pY} = {sgn}{t} kg m/s.")],
    "Momentum is a vector. X: +{pX} kg m/s. Y: −{pY} kg m/s.\nTotal = {pX} − {pY}\n= {sgn}{t} kg m/s\nSo the total momentum is {dir}.",
    ["momentum", "vector", "direction"], variants=v)

cols("S66-19", "P1.27", 2,
     "Two trolleys are held together at rest with a squashed spring between them. Trolley P has a mass of 1 kg and trolley Q has a mass of 3 kg. They are released and move apart. Choose one answer in each column.",
     [("Which trolley moves off faster?", [o("Trolley P", True),
                                           o("Trolley Q", why="Their momenta are equal in size, so the trolley with less mass must move faster: P, 3 times as fast as Q."),
                                           o("Neither: the same", why="Equal momentum magnitudes with different masses mean different speeds: the lighter trolley, P, moves faster.")]),
      ("Which trolley has the greater magnitude of momentum?", [o("Neither: the same", True),
                                            o("Trolley P", why="P moves faster, but it has less mass. Total momentum stays zero, so the two momenta are equal in size."),
                                            o("Trolley Q", why="Q has more mass, but it moves more slowly. Total momentum stays zero, so the two momenta are equal in size.")])],
     "Momentum before is 0, so the momenta after are equal and opposite: 1 kg × 3v = 3 kg × v. The lighter trolley moves 3 times as fast.",
     ["conservation of momentum", "explosion"], not_with=["S66-17"])

spot("S66-20", "P1.27", 3,
     "Ball P (mass 0.2 kg) moves to the right at 3 m/s and hits ball Q (mass 0.4 kg), which is at rest. P bounces back to the left at 1 m/s. Velocities to the right are positive. A student calculates Q's velocity after the collision.",
     ["p = m × v", "Momentum before = (0.2 × 3) + 0", "= 0.6 kg m/s", "Momentum of P after = 0.2 × (+1)", "= +0.2 kg m/s", "Momentum of Q after = 0.6 − (+0.2)",
      "= 0.4 kg m/s", "Velocity of Q = 0.4 ÷ 0.4", "= 1 m/s"], 3,
     [o("Momentum of P after = 0.2 × (−1)", True),
      o("Momentum of P after = 0.4 × (−1)", why="0.4 kg is Q's mass. P's momentum uses P's mass, 0.2 kg."),
      o("Momentum of P after = 0.2 × (−3)", why="3 m/s was P's speed before the collision. After it, P moves at 1 m/s to the left: −1 m/s."),
      o("Momentum of P after = 0.4 × (−3)", why="Two slips: use P's mass (0.2 kg), and P's velocity after the collision (1 m/s to the left: −1 m/s).")],
     "Q is at rest before the collision, so its momentum before is 0. P bounces back to the left, so its velocity after is −1 m/s.\nMomentum of P after = 0.2 × (−1)\n= −0.2 kg m/s\nMomentum of Q after = 0.6 − (−0.2)\n= 0.8 kg m/s\nVelocity of Q = 0.8 ÷ 0.4\n= 2 m/s",
     ["conservation of momentum", "vector", "direction"], carried=[4, 5, 6, 7, 8], not_with=["S66-16"])

spot("S66-21", "P1.27", 2,
     "A car of mass 1500 kg moves at 12 m/s and hits a stationary car of mass 1000 kg. They lock together. A student calculates their velocity just after the collision.",
     ["p = m × v", "Momentum before = (1500 × 12) + 0", "= 18 000 kg m/s", "Momentum after = 18 000 kg m/s", "Velocity after = 18 000 ÷ 1000", "= 18 m/s"], 4,
     [o("Velocity after = 18 000 ÷ 2500", True),
      o("Velocity after = 18 000 × 2500", why="18 000 = 2500 × velocity, so divide by the mass, don't multiply."),
      o("Velocity after = 18 000 ÷ 1500", why="That uses only the first car's mass. The cars move together, so use their total mass: 2500 kg."),
      o("Velocity after = 18 000 × 1500", why="Two slips: divide momentum by mass, and use the total mass of both cars, 2500 kg.")],
     "The second car is stationary, so its momentum before is 0. Locked together, both cars move.\nTotal mass = 1500 + 1000\n= 2500 kg\nVelocity after = 18 000 ÷ 2500\n= 7.2 m/s\nA sense check: they can't move faster than the first car did.",
     ["conservation of momentum"], carried=[5], not_with=["S66-14"])

v = []
for desc, mA, uA, vv in [
        ("Trolley A (mass 0.8 kg) moves at 0.6 m/s and hits trolley B, which is at rest. They stick together and move at 0.4 m/s.", 0.8, 0.6, 0.4),
        ("Trolley A (mass 2 kg) moves at 3 m/s and hits trolley B, which is at rest. They stick together and move at 1.2 m/s.", 2, 3, 1.2),
        ("A car of mass 1000 kg moves at 12 m/s and hits a parked van. They lock together and move at 5 m/s.", 1000, 12, 5),
        ("An ice skater of mass 60 kg glides at 4 m/s and grabs a second skater who is standing still. They move off together at 2.4 m/s.", 60, 4, 2.4),
        ("A railway wagon of mass 15 000 kg moves at 2 m/s and hits a stationary wagon. They couple together and move at 1.2 m/s.", 15000, 2, 1.2),
        ("Trolley A (mass 1.5 kg) moves at 0.9 m/s and hits trolley B, which is at rest. They stick together and move at 0.6 m/s.", 1.5, 0.9, 0.6)]:
    q = "the van" if "van" in desc else "the second skater" if "skater" in desc else "the second wagon" if "wagon" in desc else "trolley B"
    v.append({"desc": desc, "q": q, "mA": mA, "uA": uA, "v": vv, "answer": _r(mA * (uA - vv) / vv), "mAs": nf(mA), "pb": nf(mA * uA), "mt": nf(mA * uA / vv), "ans": nf(mA * (uA - vv) / vv)})
numeric("S66-22", "P1.27", 3, "{desc} What is the mass of {q}?", "kg", v,
        "Momentum is conserved: the total before equals the total after. Before the collision, the one at rest has 0 kg m/s of momentum.\np = m × v\nMomentum before = ({mAs} × {uA}) + 0\nMomentum before = {pb} kg m/s\nAfter, both move together at {v} m/s.\n{pb} = total mass × {v}\nTotal mass = {pb} ÷ {v}\nTotal mass = {mt} kg\nTake away the first object's mass.\nMass = {mt} − {mAs}\nMass = {ans} kg",
        ["conservation of momentum", "mass"], wrong_from=["mA*uA/v", "mA*v/uA", "mA*uA*v"], not_with=["S66-14"])

# =====================================================================
# S67 Momentum and safety (P1.26 safety features; P1.28 force = change in momentum ÷ time)
# =====================================================================

# ---- S67-01 F = change in momentum ÷ time: from rest / between two speeds / time in ms ----
def _restf(it, start, stop):
    """Say where a 0 comes from: starting from rest, or coming to rest."""
    S, pl = it[0].upper() + it[1:], " and " in it
    if start:
        return {"rest": "%s %s from rest, so the velocity before is 0 m/s." % (S, "start" if pl else "starts"), "lab": "Change in momentum"}
    if stop:
        return {"rest": "%s %s to rest, so the velocity after is 0 m/s. The momentum decreases, so use the size of the change." % (S, "come" if pl else "comes"),
                "lab": "Size of the change in momentum"}
    return {"rest": "", "lab": "Change in momentum"}


v = []
for b, desc, it, m, u, vv, t, tu in [
        (0, "A trolley of mass 2 kg is pushed from rest to 3 m/s in 1.5 s.", "the trolley", 2, 0, 3, 1.5, "s"),
        (0, "A car of mass 1200 kg speeds up from rest to 15 m/s in 6 s.", "the car", 1200, 0, 15, 6, "s"),
        (0, "A sprinter of mass 60 kg speeds up from rest to 9 m/s in 1.8 s.", "the sprinter", 60, 0, 9, 1.8, "s"),
        (0, "A rowing boat of mass 300 kg speeds up from rest to 2 m/s in 4 s.", "the boat", 300, 0, 2, 4, "s"),
        (0, "A sledge of mass 25 kg is pulled from rest to 4 m/s in 2 s.", "the sledge", 25, 0, 4, 2, "s"),
        (0, "A motorbike of mass 250 kg speeds up from rest to 24 m/s in 8 s.", "the motorbike", 250, 0, 24, 8, "s"),
        (1, "A car of mass 1000 kg speeds up from 10 m/s to 25 m/s in 5 s.", "the car", 1000, 10, 25, 5, "s"),
        (1, "A lorry of mass 8000 kg slows down from 20 m/s to 5 m/s in 10 s.", "the lorry", 8000, 20, 5, 10, "s"),
        (1, "A cyclist and bike, of total mass 80 kg, speed up from 4 m/s to 10 m/s in 6 s.", "the cyclist and bike", 80, 4, 10, 6, "s"),
        (1, "A bus of mass 9000 kg slows down from 15 m/s to 6 m/s in 9 s.", "the bus", 9000, 15, 6, 9, "s"),
        (1, "A train of mass 40 000 kg speeds up from 5 m/s to 15 m/s in 20 s.", "the train", 40000, 5, 15, 20, "s"),
        (1, "A van of mass 2000 kg slows down from 25 m/s to 10 m/s in 5 s.", "the van", 2000, 25, 10, 5, "s"),
        (2, "A football of mass 0.45 kg is kicked from rest to 20 m/s. The foot is in contact with the ball for 15 ms.", "the ball", 0.45, 0, 20, 15, "ms"),
        (2, "A tennis ball of mass 0.06 kg is served from rest to 45 m/s. The racket is in contact with the ball for 4 ms.", "the ball", 0.06, 0, 45, 4, "ms"),
        (2, "A hockey ball of mass 0.16 kg is hit from rest to 25 m/s. The stick is in contact with the ball for 8 ms.", "the ball", 0.16, 0, 25, 8, "ms"),
        (2, "A fielder catches a cricket ball of mass 0.16 kg moving at 30 m/s. The ball takes 120 ms to stop.", "the ball", 0.16, 30, 0, 120, "ms"),
        (2, "In a crash test, a car of mass 1000 kg moving at 15 m/s hits a wall and stops in 75 ms.", "the car", 1000, 15, 0, 75, "ms"),
        (2, "A golf ball of mass 0.045 kg is hit from rest to 60 m/s. The club is in contact with the ball for 0.5 ms.", "the ball", 0.045, 0, 60, 0.5, "ms")]:
    ts = t / 1000 if tu == "ms" else t
    v.append({"_b": b, "desc": desc, "it": it, "m": m, "u": u, "v": vv, "t": ts, "tr": t, "answer": _r(m * abs(vv - u) / ts),
              "Ms": nf(m), "ts_": nf(ts), "dvv": nf(abs(vv - u)), "dp": nf(m * abs(vv - u)), "ans": nf(m * abs(vv - u) / ts),
              "pu": nf(m * u), "pv": nf(m * vv), "hi": nf(m * max(u, vv)), "lo": nf(m * min(u, vv)),
              **_restf(it, u == 0, vv == 0)})
numeric("S67-01", "P1.28", 1, "{desc} What is the size of the average resultant force on {it}?", "N", v,
        "Force = change in momentum ÷ time: F = (mv − mu) ÷ t.",
        ["force", "change in momentum", "rate of change of momentum"], wrong_from=["v/t", "m*v*t", "m*v"], either_sign=True)
_split_by("S67-01", notes=("from rest", "between two speeds", "time in ms"), levels=(1, 2, 3))
_item("S67-01a")["either_sign"] = False   # from rest it only speeds up, so a negative size has no reason behind it (Gemini, 31 Dec)
setfb("S67-01a", "Force = change in momentum ÷ time. {rest}\nF = (mv − mu) ÷ t\np = m × v\nMomentum before = {Ms} × {u}\nMomentum before = {pu} kg m/s\nMomentum after = {Ms} × {v}\nMomentum after = {pv} kg m/s\n{lab} = {hi} − {lo}\n{lab} = {dp} kg m/s\nF = {dp} ÷ {t}\nF = {ans} N")
setfb("S67-01b", "Force = change in momentum ÷ time. The speed changes from {u} m/s to {v} m/s, by {dvv} m/s, so the size of the change in momentum is m × {dvv}.\nChange in momentum = {Ms} × {dvv}\nChange in momentum = {dp} kg m/s\nF = (mv − mu) ÷ t\nF = {dp} ÷ {t}\nF = {ans} N")
_item("S67-01b")["tests"]["wrong_from"] = ["m*v/t", "m*u/t", "m*(v+u)/t", "(v-u)/t", "m*(v-u)*t"]
setfb("S67-01c", "Force = change in momentum ÷ time. Change ms to s first: {tr} ms is {ts_} s. {rest}\nF = (mv − mu) ÷ t\np = m × v\nMomentum before = {Ms} × {u}\nMomentum before = {pu} kg m/s\nMomentum after = {Ms} × {v}\nMomentum after = {pv} kg m/s\n{lab} = {hi} − {lo}\n{lab} = {dp} kg m/s\nF = {dp} ÷ {ts_}\nF = {ans} N")
_item("S67-01c")["tests"]["wrong_from"] = ["m*(v-u)/tr", "(v-u)/t", "m*(v-u)*t", "m*(v-u)/(tr/100)"]

# ---- S67-02 t = change in momentum ÷ F: force in N / force in kN / answer in ms ----
v = []
for b, desc, m, dv, F, Fr, u in [
        (0, "A football of mass 0.4 kg is kicked from rest to 15 m/s by an average force of 200 N.", 0.4, 15, 200, 200, "s"),
        (0, "A car of mass 1200 kg speeds up from rest to 20 m/s. The resultant force on it is 4000 N.", 1200, 20, 4000, 4000, "s"),
        (0, "A trolley of mass 1.5 kg is pushed from rest to 2 m/s by a resultant force of 0.6 N.", 1.5, 2, 0.6, 0.6, "s"),
        (0, "A boat of mass 500 kg speeds up from rest to 3 m/s. The resultant force on it is 300 N.", 500, 3, 300, 300, "s"),
        (0, "A cyclist and bike, of total mass 75 kg, speed up from rest to 8 m/s. The resultant force on them is 150 N.", 75, 8, 150, 150, "s"),
        (0, "A lorry of mass 10 000 kg speeds up from rest to 12 m/s. The resultant force on it is 8000 N.", 10000, 12, 8000, 8000, "s"),
        (1, "A car of mass 1500 kg is moving at 20 m/s. A braking force of 6 kN brings it to rest.", 1500, 20, 6000, 6, "s"),
        (1, "A lorry of mass 12 000 kg is moving at 15 m/s. A braking force of 9 kN brings it to rest.", 12000, 15, 9000, 9, "s"),
        (1, "A van of mass 2500 kg is moving at 18 m/s. A braking force of 7.5 kN brings it to rest.", 2500, 18, 7500, 7.5, "s"),
        (1, "A bus of mass 10 000 kg is moving at 12 m/s. A braking force of 24 kN brings it to rest.", 10000, 12, 24000, 24, "s"),
        (1, "A train of mass 30 000 kg is moving at 20 m/s. A braking force of 40 kN brings it to rest.", 30000, 20, 40000, 40, "s"),
        (1, "A motorbike of mass 300 kg is moving at 25 m/s. A braking force of 2.5 kN brings it to rest.", 300, 25, 2500, 2.5, "s"),
        (2, "In a crash test, a car of mass 1000 kg moving at 12 m/s hits a barrier. The average force on the car is 150 kN, and the car stops.", 1000, 12, 150000, 150, "ms"),
        (2, "A football of mass 0.45 kg is kicked from rest to 24 m/s by an average force of 1.2 kN.", 0.45, 24, 1200, 1.2, "ms"),
        (2, "A tennis ball of mass 0.06 kg is hit from rest to 40 m/s by an average force of 400 N.", 0.06, 40, 400, 400, "ms"),
        (2, "In a crash test, a car of mass 1200 kg moving at 15 m/s hits a wall. The average force on the car is 300 kN, and the car stops.", 1200, 15, 300000, 300, "ms"),
        (2, "A cricket ball of mass 0.16 kg moving at 25 m/s is caught. The average force on the ball is 32 N.", 0.16, 25, 32, 32, "ms"),
        (2, "A golf ball of mass 0.045 kg is hit from rest to 70 m/s by an average force of 7 kN.", 0.045, 70, 7000, 7, "ms")]:
    t = m * dv / F
    v.append({"_b": b, "desc": desc, "m": m, "dv": dv, "F": F, "Fr": Fr, "u": u, "ts": _r(t), "answer": _r(t * 1000 if u == "ms" else t),
              "gw": " Give your answer in ms." if u == "ms" else "", "Ms": nf(m), "FN": nf(F), "dp": nf(m * dv), "tS": nf(t), "ans": nf(t * 1000 if u == "ms" else t),
              "cv": "%s kN is %s N. " % (_nf(Fr), nf(F)) if Fr != F else "",
              "ub": 0 if "from rest" in desc else dv, "va": dv if "from rest" in desc else 0,
              "pu": 0 if "from rest" in desc else nf(m * dv), "pv": nf(m * dv) if "from rest" in desc else 0,
              "hi": nf(m * dv), "lo": 0, **_restf("the cyclist and bike" if "cyclist and bike" in desc else "it", "from rest" in desc, "from rest" not in desc)})
numeric("S67-02", "P1.28", 2, "{desc} For how long does the force act?{gw}", "{u}", v,
        "Force = change in momentum ÷ time. {rest}\nF = (mv − mu) ÷ t\np = m × v\nMomentum before = {Ms} × {ub}\nMomentum before = {pu} kg m/s\nMomentum after = {Ms} × {va}\nMomentum after = {pv} kg m/s\n{lab} = {hi} − {lo}\n{lab} = {dp} kg m/s\n{FN} = {dp} ÷ t\nt = {dp} ÷ {FN}\nt = {ans} s",
        ["force", "change in momentum", "rearranging"], wrong_from=["F/(m*dv)", "m*dv*F", "dv/F"])
_split_by("S67-02", notes=("force in N", "force in kN", "answer in ms"), levels=(2, 2, 3))
setfb("S67-02b", "Force = change in momentum ÷ time. Change kN to N first: {cv}{rest}\nF = (mv − mu) ÷ t\np = m × v\nMomentum before = {Ms} × {ub}\nMomentum before = {pu} kg m/s\nMomentum after = {Ms} × {va}\nMomentum after = {pv} kg m/s\n{lab} = {hi} − {lo}\n{lab} = {dp} kg m/s\n{FN} = {dp} ÷ t\nt = {dp} ÷ {FN}\nt = {ans} s")
_item("S67-02b")["tests"]["wrong_from"] = ["m*dv/Fr", "F/(m*dv)", "dv/F", "m*dv/(Fr*100)"]
setfb("S67-02c", "Force = change in momentum ÷ time. Use the force in N. {cv}{rest}\nF = (mv − mu) ÷ t\np = m × v\nMomentum before = {Ms} × {ub}\nMomentum before = {pu} kg m/s\nMomentum after = {Ms} × {va}\nMomentum after = {pv} kg m/s\n{lab} = {hi} − {lo}\n{lab} = {dp} kg m/s\n{FN} = {dp} ÷ t\nt = {dp} ÷ {FN}\nt = {tS} s\n= {ans} ms\n1 s is 1000 ms.")
_item("S67-02c")["tests"]["wrong_from"] = ["ts", "m*dv/Fr", "F/(m*dv)", "dv/F*1000"]

v = []
for th, m, a, b, t in [("tennis ball", 0.06, 25, 20, 6), ("football", 0.45, 12, 8, 45), ("squash ball", 0.024, 35, 25, 4),
                       ("basketball", 0.6, 8, 6, 30), ("hockey ball", 0.16, 15, 10, 8), ("rubber ball", 0.15, 14, 10, 12)]:
    v.append({"thing": th, "m": m, "u": a, "v": b, "tms": t, "t": t / 1000, "answer": _r(m * (a + b) / (t / 1000)),
              "dvv": nf(a + b), "dp": nf(m * (a + b)), "tS": nf(t / 1000), "ans": nf(m * (a + b) / (t / 1000))})
numeric("S67-03", "P1.28", 3,
        "A {thing} of mass {m} kg hits a wall at {u} m/s and bounces straight back at {v} m/s. It is in contact with the wall for {tms} ms. What is the size of the average force from the wall on the {thing}?",
        "N", v,
        "The direction reverses, so the speeds add: the size of the change in velocity is {u} + {v}, not {u} − {v}.\nChange in velocity = {u} + {v}\nChange in velocity = {dvv} m/s\nChange in momentum = {m} × {dvv}\nChange in momentum = {dp} kg m/s\nForce = change in momentum ÷ time. The time must be in s: {tms} ms is {tS} s.\nF = (mv − mu) ÷ t\nF = {dp} ÷ {tS}\nF = {ans} N",
        ["force", "change in momentum", "vector"], wrong_from=["m*(u-v)/t", "m*(u+v)/tms", "(u+v)/t", "m*u/t"], either_sign=True)

v = []
for th, mg, F, tms in [("golf ball", 45, 4500, 0.5), ("tennis ball", 60, 300, 8), ("football", 450, 900, 10), ("hockey ball", 160, 1200, 4),
                       ("cricket ball", 160, 2000, 2), ("volleyball", 270, 540, 15)]:
    m, t = mg / 1000, tms / 1000
    v.append({"thing": th, "mg": mg, "m": m, "F": _nf(F), "Fn": F, "tms": tms, "t": t, "answer": _r(F * t / m), "Ms": nf(m), "tS": nf(t), "dp": nf(F * t), "ans": nf(F * t / m)})
numeric("S67-04", "P1.28", 3,
        "A {thing} of mass {mg} g is at rest. It is hit with an average force of {F} N for {tms} ms. What is its speed just after it is hit?",
        "m/s", v,
        "Work in kg and s: {mg} g is {Ms} kg and {tms} ms is {tS} s.\nF = (mv − mu) ÷ t\n{F} = change in momentum ÷ {tS}\nChange in momentum = {F} × {tS}\nChange in momentum = {dp} kg m/s\nThe {thing} starts at rest, so its momentum before is 0 kg m/s.\nMomentum after = 0 + {dp}\nMomentum after = {dp} kg m/s\np = m × v\n{dp} = {Ms} × v\nv = {dp} ÷ {Ms}\nv = {ans} m/s",
        ["force", "change in momentum", "rearranging"], wrong_from=["Fn*t", "Fn*t/mg", "Fn*tms/m", "Fn*t*m", "m/(Fn*t)"], not_with=["S67-64"])

mcq("S67-05", "P1.28", 1, "Which equation links force, F, with mass, m, starting velocity, u, final velocity, v, and time taken, t?",
    [o("F = (mv − mu) ÷ t", True),
     o("F = (mv − mu) × t", why="Force is the rate of change of momentum: change in momentum divided by time, not multiplied."),
     o("F = (v − u) ÷ t", why="(v − u) ÷ t is the acceleration. Force uses the change in momentum, so the mass is needed: (mv − mu) ÷ t."),
     o("F = (v − u) × t", why="That leaves out the mass and multiplies by time. Force is change in momentum ÷ time: (mv − mu) ÷ t.")],
    "Force is the change in momentum ÷ time taken: F = (mv − mu) ÷ t. mv − mu is the change in momentum.",
    ["force", "change in momentum"])

cols("S67-06", "P1.28", 2, "How does the average force on an object change in each case? Choose one answer in each column.",
     [("Same change in momentum, twice the time", [o("It halves", True),
                                                   o("It doubles", why="Force = change in momentum ÷ time. Dividing by a bigger time gives a smaller force: half."),
                                                   o("It stays the same", why="The time is in the equation: F = change in momentum ÷ time, so doubling t halves F.")]),
      ("Twice the change in momentum, same time", [o("It doubles", True),
                                                   o("It halves", why="Force = change in momentum ÷ time. A bigger change in momentum in the same time needs a bigger force."),
                                                   o("It stays the same", why="F = change in momentum ÷ time, so doubling the change in momentum doubles F.")]),
      ("Half the change in momentum, half the time", [o("It stays the same", True),
                                                      o("It halves", why="Both halve. Half the change in momentum ÷ half the time gives the same force."),
                                                      o("It doubles", why="Both halve. Half the change in momentum ÷ half the time gives the same force.")])],
     "F = change in momentum ÷ time. The force is the rate of change of momentum: a bigger change, or a shorter time, means a bigger force.",
     ["force", "rate of change of momentum"])

spot("S67-08", "P1.28", 2,
     "A hockey ball of mass 0.16 kg is hit from rest to 30 m/s. The stick is in contact with the ball for 6 ms. A student calculates the average force on the ball.",
     ["p = m × v", "Momentum before = 0, as the ball starts at rest", "Momentum after = 0.16 × 30", "Momentum after = 4.8 kg m/s", "Change in momentum = 4.8 − 0", "Change in momentum = 4.8 kg m/s", "F = change in momentum ÷ t", "F = 4.8 ÷ 6", "F = 0.8 N"], 7,
     [o("F = 4.8 ÷ 0.006", True),
      o("F = 4.8 ÷ 0.06", why="6 ms is 6 ÷ 1000 = 0.006 s, not 0.06 s."),
      o("F = 4.8 × 0.006", why="The time in s is right. Force = change in momentum ÷ time: divide, not multiply."),
      o("F = 4.8 × 0.06", why="Two slips: divide by the time, and 6 ms = 0.006 s.")],
     "Time in s: 6 ms = 0.006 s.\nF = 4.8 ÷ 0.006\nF = 800 N\nA sense check: a hit is a large force over a very short time.",
     ["force", "change in momentum", "millisecond"], carried=[8])

spot("S67-09", "P1.28", 3,
     "A ball of mass 0.2 kg hits a wall at 15 m/s and bounces straight back at 10 m/s. It is in contact with the wall for 0.05 s. Take the direction away from the wall as positive. A student calculates the average force on the ball.",
     ["F = (mv − mu) ÷ t", "Change in velocity = 15 − 10", "= 5 m/s", "Change in momentum = 0.2 × 5", "= 1 kg m/s", "F = 1 ÷ 0.05", "= 20 N"], 1,
     [o("Change in velocity = 10 − (−15)", True),
      o("Change in velocity = −15 − 10", why="Change is final velocity − initial velocity. The final velocity is +10 m/s and the initial is −15 m/s: 10 − (−15) = +25 m/s."),
      o("Change in velocity = (15 + 10) ÷ 2", why="That is an average, not a change. The velocity goes from −15 m/s to +10 m/s: a change of +25 m/s."),
      o("Change in velocity = (15 − 10) ÷ 2", why="That is neither a change nor right for a bounce. The velocity goes from −15 m/s to +10 m/s: a change of +25 m/s.")],
     "Away from the wall is positive, so the velocity changes from −15 m/s to +10 m/s.\nChange in velocity = 10 − (−15)\n= +25 m/s\nChange in momentum = 0.2 × 25\n= +5 kg m/s\nF = 5 ÷ 0.05\n= +100 N, away from the wall",
     ["force", "change in momentum", "vector"], carried=[2, 3, 4, 5, 6], not_with=["S67-03"])

v = []
for t1, p1, th in [(4, 12, "trolley"), (5, 10, "trolley"), (2, 8, "toy car"), (8, 12, "trolley"), (6, 18, "toy car"), (4, 6, "trolley")]:
    v.append({"t1": t1, "p1": p1, "thing": th, "answer": _r(p1 / t1)})
numeric("S67-10", "P1.28", 3,
        "The graph shows how the momentum of a {thing} changes with time. What is the size of the resultant force on the {thing} during the first {t1} s?",
        "N", v,
        "Force = change in momentum ÷ time: the gradient of a momentum-time graph.\nF = {p1} ÷ {t1}\nF = {answer} N\nAfter {t1} s the momentum is constant, so the resultant force is zero.",
        ["force", "rate of change of momentum", "gradient"], wrong_from=["p1*t1", "t1/p1", "p1"],
        graph=dict(kind="line", xlabel="time in s", ylabel="momentum in kg m/s", xmax=10, ymax=20, xstep=1, ystep=2,
                   lines=[dict(pts=[[0, 0], ["{t1}", "{p1}"], [10, "{p1}"]])]))

cols("S67-11", "P1.28", 2,
     "A ball is dropped onto a hard floor and bounces straight back up. Choose one answer in each column.",
     [("Direction of the ball's momentum just before it hits the floor", [o("Downwards", True),
                                                                           o("Upwards", why="Just before it hits, the ball is moving down, so its momentum is downwards."),
                                                                           o("None: the ball is about to stop", why="Just before it hits, the ball is still moving down at its fastest, so it has momentum, and that momentum is downwards.")]),
      ("Direction of the change in the ball's momentum", [o("Upwards", True),
                                                          o("Downwards", why="The momentum changes from downwards to upwards, so the change (final momentum minus starting momentum) is upwards."),
                                                          o("None: it bounces back at the same speed", why="Even at the same speed, the direction reverses. Momentum is a vector, so it changes: from downwards to upwards, so the change is upwards.")]),
      ("Direction of the force from the floor on the ball", [o("Upwards", True),
                                                              o("Downwards", why="The force is in the direction of the change in momentum. The floor pushes the ball up."),
                                                              o("None: a floor can't push", why="A floor squashes very slightly and pushes back. That force acts in the direction of the change in momentum: upwards.")])],
     "F = change in momentum ÷ time, so the force acts in the direction of the change in momentum. The ball's momentum goes from down to up, so the floor pushes it upwards.",
     ["force", "change in momentum", "vector"], not_with=["S67-03", "S67-09"])

mcq("S67-21", "P1.28", 1, "The resultant force on an object is equal to the rate of change of which quantity?",
    [o("Its momentum", True),
     o("Its velocity", why="The rate of change of velocity is the acceleration. Force = rate of change of momentum (mass × velocity)."),
     o("Its kinetic energy", why="Force = change in momentum ÷ time. Kinetic energy is not part of this equation."),
     o("Its acceleration", why="Force = mass × acceleration, and acceleration is itself the rate of change of velocity. Force is the rate of change of momentum.")],
    "Force = change in momentum ÷ time. This is the rate of change of momentum.",
    ["force", "rate of change of momentum"], not_with=["S67-05"])

# ---- P1.26 safety features ----
twotier("S67-12", "P1.26", 2,
        "Two identical cars hit a wall at the same speed and stop. Only one has a crumple zone, a front part that crushes in a crash. Each carries a passenger of the same mass wearing a seat belt.",
        "With the crumple zone, the average force on the passenger is",
        [o("Smaller", True),
         o("Larger", why="The crumple zone makes the crash last longer. The same change in momentum over a longer time needs a smaller force."),
         o("The same", why="The change in momentum is the same, but it happens over a longer time, so the force is smaller.")],
        "Why?",
        [o("The car takes longer to stop, so momentum changes more slowly.", True, sup="Smaller"),
         o("The passengers' change in momentum is made smaller.", why="The passengers still go from the same speed to rest, so their change in momentum is the same. It is the time that changes.", sup="Smaller"),
         o("The car crushes, so it stops in a shorter distance.", why="Crushing makes the car stop over a longer distance and a longer time, which lowers the force.", sup="Larger"),
         o("The change in momentum is the same, so the force is the same.", why="The force also depends on the time: F = change in momentum ÷ time. A longer time means a smaller force.", sup="The same")],
        "F = change in momentum ÷ time. The change in momentum is fixed (from the same speed to rest), but the crumple zone makes the time longer, so the rate of change of momentum and the force are smaller.",
        ["crumple zone", "rate of change of momentum", "force"], not_with=["S67-13", "S67-20"])

cols("S67-13", "P1.26", 2,
     "In a crash, a seat belt stretches as it stops you. Compared with hitting the hard dashboard, what happens to each of these?",
     [("Change in momentum", [o("Smaller", why="You go from the car's speed to rest either way. A seat belt can't change that, only the time it takes."),
                              o("The same", True),
                              o("Larger", why="You go from the car's speed to rest either way, so the change in momentum is the same.")]),
      ("Time to stop", [o("Shorter", why="The belt stretches, so you stop over a longer time than on the hard dashboard."),
                        o("The same", why="The belt stretches, so it takes longer to stop you than the hard dashboard does."),
                        o("Longer", True)]),
      ("Average force on you", [o("Smaller", True),
                                o("The same", why="The change in momentum is the same but the time is longer, so the force is smaller."),
                                o("Larger", why="The same change in momentum over a longer time needs a smaller force: F = change in momentum ÷ time.")])],
     "The seat belt doesn't change your change in momentum. It makes the stop take longer, so the rate of change of momentum, and the force, are smaller.",
     ["seat belt", "change in momentum", "force"], scale=True, not_with=["S67-12", "S67-15", "S67-17", "S67-20"])

multi("S67-14", "P1.26", 1,
      "Which of these reduce injury in a collision by making it take longer for a person's body to stop? Choose all that apply.",
      [o("Crumple zones at the front of a car", True),
       o("Airbags in a car", True),
       o("Foam liners in cycle helmets", True),
       o("Anti-lock brakes in a car", why="Anti-lock brakes help a car stop without skidding before any collision. They don't change how long a person takes to stop in one."),
       o("Deep tread on car tyres", why="Tread gives grip on wet roads, so the car can brake in a shorter distance. It doesn't lengthen the collision itself."),
       o("A rigid steel cage around the passenger seats", why="The cage is built not to crush, so the passengers keep their space. It is the crumple zones around it that make the stop take longer.")],
      "Crumple zones, airbags and helmet foam all make the stop take longer. The change in momentum is the same, so the force is smaller.",
      ["crumple zone", "airbag", "helmet"])

typed("S67-15", "P1.26", 1,
      "In a crash, an airbag makes the driver's head take longer to stop. What happens to the average force on the head?",
      "One or two words",
      ["diminishes", "it diminishes", "declines", "decreasing", "it decreases", "decreases", "decreased", "it is reduced", "reduced", "reduces", "smaller", "it gets smaller", "it is smaller", "less", "it is less",
       "lower", "it goes down", "goes down", "it falls", "it drops", "becomes smaller", "decrease", "smaller force", "less force", "a smaller force",
       "the force decreases", "the force is smaller", "the force is reduced", "lowered", "it reduces", "it is lower", "it lessens",
       "it is not as big", "not as big", "not as large", "it is not as large", "not as much", "it is not as much", "it's not as big", "not as strong"],
      ["it increases", "increases", "increase", "increased", "bigger", "larger", "greater", "more", "it gets bigger", "it stays the same", "stays the same",
       "same", "no change", "unchanged", "it doubles", "zero", "it becomes zero", "it is absorbed", "absorbed", "it halves", "halves"],
      ["it decreases", "Decreases", "decreses", "reduced", "it gets smaller", "smaller", "Less", "it is lower", "the force is smaller",
       "it goes down", "reduces", "the force on the head decreases", "smaller force", "it decreases because the time is longer",
       "decreases as the time increases", "it is reduced, because F = change in momentum / time", "lower force",
       "it gets smaller because the change in momentum is the same but the time is longer", "weaker", "it gets less", "it is not as big", "not as large",
       "it's not as big", "not as much"],
      ["decreases to zero", "decreases by half", "it increases", "bigger", "stays the same", "same", "no change", "zero", "absorbed", "it is absorbed", "it does not decrease", "it doesn't change", "it remains the same",
       "larger", "greater", "increase"],
      "F = change in momentum ÷ time. The change in momentum is the same, so a longer time means a smaller force on the head.",
      ["airbag", "force", "rate of change of momentum"],
      rw={"it increases": "A longer time means a smaller force: F = change in momentum ÷ time.",
          "increases": "A longer time means a smaller force: F = change in momentum ÷ time.",
          "increase": "A longer time means a smaller force: F = change in momentum ÷ time.",
          "increased": "A longer time means a smaller force: F = change in momentum ÷ time.",
          "bigger": "Dividing the same change in momentum by a longer time gives a smaller force.",
          "larger": "Dividing the same change in momentum by a longer time gives a smaller force.",
          "greater": "Dividing the same change in momentum by a longer time gives a smaller force.",
          "more": "Dividing the same change in momentum by a longer time gives a smaller force.",
          "it gets bigger": "Dividing the same change in momentum by a longer time gives a smaller force.",
          "it stays the same": "The change in momentum is the same, but the time isn't. F = change in momentum ÷ time, so the force is smaller.",
          "stays the same": "The change in momentum is the same, but the time isn't. F = change in momentum ÷ time, so the force is smaller.",
          "same": "The change in momentum is the same, but the time isn't. F = change in momentum ÷ time, so the force is smaller.",
          "no change": "The time is longer, so the force changes: F = change in momentum ÷ time, so the force is smaller.",
          "unchanged": "The time is longer, so the force changes: F = change in momentum ÷ time, so the force is smaller.",
          "it doubles": "A longer time means a smaller force, not a bigger one.",
          "zero": "The head still has to stop, so there is still a force on it, just a smaller one.",
          "it becomes zero": "The head still has to stop, so there is still a force on it, just a smaller one.",
          "it is absorbed": "A force isn't absorbed. The airbag makes the stop take longer, so the force is smaller.",
          "absorbed": "A force isn't absorbed. The airbag makes the stop take longer, so the force is smaller.",
          "it halves": "No numbers are given, so you can't say by how much. The force is smaller.",
          "halves": "No numbers are given, so you can't say by how much. The force is smaller."},
      accept_if=[["decrease"], ["decreases"], ["decreased"], ["smaller"], ["less"], ["reduce"], ["reduces"], ["reduced"], ["lower"], ["lowered"],
                 ["goes", "down"], ["falls"], ["drops"], ["lessens"], ["weaker"]],
      reject_words=["zero", "half", "halves", "not", "doesnt", "unchanged", "isnt", "dont"],
      not_with=["S67-13", "S67-16", "S67-19", "S67-20"], model="It decreases")

multi("S67-16", "P1.26", 2,
      "A student explains how an airbag reduces injury to a driver's head in a crash. Which of these points are correct? Choose all that apply.",
      [o("It makes the time taken for the head to stop longer.", True),
       o("It makes the rate of change of the head's momentum smaller.", True),
       o("It makes the deceleration of the head smaller.", True),
       o("It absorbs the force of the impact on the head.", why="A force isn't something that can be absorbed. The airbag makes the head take longer to stop, so the force is smaller."),
       o("It makes the change in the head's momentum smaller.", why="The head still goes from the same speed to rest, so its change in momentum is the same. The time is longer, so the rate of change is smaller."),
       o("It cushions the head, so the head stops in a shorter time.", why="Cushioning makes the head take longer to stop, not a shorter time. A longer time means a smaller rate of change of momentum and a smaller force.")],
      "The change in momentum of the head is fixed. A longer stopping time means a smaller rate of change of momentum (a smaller deceleration), so a smaller force.",
      ["airbag", "rate of change of momentum", "deceleration"], not_with=["S67-20"])

twotier("S67-17", "P1.26", 3,
        "A cycle helmet has a foam liner that crushes when the head hits the ground. After one fall, the foam is crushed. In a second fall, the head hits the ground at the same speed.",
        "In the second fall, the average force on the head is",
        [o("Larger", True),
         o("Smaller", why="Crushed foam can't crush again, so the head stops in a shorter time. The same change in momentum in less time needs a larger force."),
         o("The same", why="The change in momentum is the same, but the crushed foam stops the head more quickly, so the force is larger.")],
        "Why?",
        [o("The crushed foam can't crush again, so the head stops in a shorter time.", True, sup="Larger"),
         o("The crushed foam is softer, so it cushions the head more than before.", why="Crushed foam is flat and hard: it can't squash any further, so the head stops more quickly.", sup="Smaller"),
         o("The head's change in momentum would be larger in the second fall.", why="The head hits at the same speed and stops, so its change in momentum is the same. The time is what changes.", sup="Larger"),
         o("The head's change in momentum is the same, so the force is the same.", why="The force depends on the time too: F = change in momentum ÷ time. A shorter time means a larger force.", sup="The same")],
        "The foam protects by crushing, which makes the head take longer to stop. Already crushed, it can't do that again, so the head stops faster and the force is larger. That is why a damaged helmet should be replaced.",
        ["helmet", "rate of change of momentum", "force"], not_with=["S67-13", "S67-20"])

v = []
for m, u, t1, t2 in [(1000, 15, 0.05, 0.15), (1200, 10, 0.06, 0.15), (800, 20, 0.04, 0.1), (1500, 12, 0.05, 0.2), (900, 16, 0.08, 0.24), (1000, 18, 0.06, 0.2)]:
    F1, F2 = m * u / t1, m * u / t2
    v.append({"m": m, "ms": _nf(m), "u": u, "t1": t1, "t2": t2, "F1": _r(F1), "F2": _r(F2), "answer": _r((F1 - F2) / 1000),
              "dp": nf(m * u), "F1s": nf(F1), "F2s": nf(F2), "dN": nf(F1 - F2), "ans": nf((F1 - F2) / 1000)})
numeric("S67-18", "P1.26", 3,
        "A car of mass {ms} kg hits a wall at {u} m/s and stops. Without a crumple zone it would stop in {t1} s. With a crumple zone it stops in {t2} s. By how much does the crumple zone reduce the average force on the car? Give your answer in kN.",
        "kN", v,
        "The change in momentum is the same both times. The car stops, so its momentum after is 0 kg m/s. Its momentum decreases, so use the size of the change.\np = m × v\nMomentum before = {ms} × {u}\nMomentum before = {dp} kg m/s\nChange in momentum = {dp} − 0\nChange in momentum = {dp} kg m/s\nForce = change in momentum ÷ time. Without a crumple zone:\nF = {dp} ÷ {t1}\nF = {F1s} N\nWith a crumple zone:\nF = {dp} ÷ {t2}\nF = {F2s} N\nReduction = {F1s} − {F2s}\nReduction = {dN} N\n= {ans} kN",
        ["crumple zone", "force", "change in momentum"], wrong_from=["F1-F2", "F2/1000", "F1/1000", "m*u/(t2-t1)/1000"])

mcq("S67-19", "P1.26", 2, "A gymnast lands on a thick, soft mat instead of a hard floor. She reaches either surface at the same speed and comes to rest. Why is she less likely to be injured?",
    [o("The landing takes longer, so the force on her is smaller.", True),
     o("The landing takes longer, so her momentum is conserved.", why="The longer time is right, but momentum being conserved doesn't explain the injury. A longer time means a smaller rate of change of momentum, so a smaller force."),
     o("Her change in momentum is smaller, so the force on her is smaller.", why="She lands at the same speed and stops either way, so her change in momentum is the same. It is the time that is longer."),
     o("Her change in momentum is smaller, so her momentum is conserved.", why="Her change in momentum is the same either way. The mat makes the landing take longer, so the force on her is smaller.")],
    "She goes from the same speed to rest either way, so her change in momentum is fixed. The soft mat makes this take longer, so the force on her is smaller.",
    ["change in momentum", "force", "time"], not_with=["S67-20"])

mcq("S67-20", "P1.26", 2,
    "In a crash, a driver is stopped by a seat belt and an airbag instead of hitting the steering wheel. Which of these is the same in both cases?",
    [o("The driver's change in momentum", True),
     o("The time over which the driver's momentum changes", why="The belt and airbag make the stop take longer. That is how they reduce the force."),
     o("The average force on the driver", why="The force is smaller with the belt and airbag, because the stop takes longer."),
     o("The driver's deceleration", why="The driver slows down over a longer time, so the deceleration is smaller.")],
    "The driver goes from the same speed to rest either way, so the change in momentum is the same. The safety features make the time longer, so the force is smaller.",
    ["change in momentum", "seat belt", "airbag"], not_with=["S67-12", "S67-13", "S67-15", "S67-16", "S67-17", "S67-19"])

# =====================================================================
# Spot the error PRACTICE sets (never in a Star check)
# =====================================================================
# S66
spot("S66-61", "P1.25", 2, "A ball of mass 400 g has a momentum of 6 kg m/s. A student calculates its velocity.",
     ["p = m × v", "6 = 400 × v", "v = 6 ÷ 400", "v = 0.015 m/s"], 1,
     [o("6 = 0.4 × v", True),
      o("6 = 4 × v", why="400 g ÷ 1000 = 0.4 kg, not 4 kg."),
      o("0.4 = 6 × v", why="That swaps the momentum and the mass. In p = m × v the momentum, 6 kg m/s, is on its own. The mass in kg is right."),
      o("4 = 6 × v", why="Two slips: the momentum goes on its own, as in p = m × v, and 400 g is 0.4 kg.")],
     "Mass in kg: 400 g = 0.4 kg.\np = m × v\n6 = 0.4 × v\nv = 6 ÷ 0.4\nv = 15 m/s", ["momentum", "velocity", "mass"], carried=[2, 3], practice=True)

spot("S66-62", "P1.25", 2, "A cyclist and bike moving at 8 m/s have a momentum of 720 kg m/s. A student calculates their total mass.",
     ["p = m × v", "720 = m × 8", "m = 720 × 8", "m = 5760 kg"], 2,
     [o("m = 720 ÷ 8", True),
      o("m = 8 ÷ 720", why="That is upside down. Divide both sides of 720 = m × 8 by 8, so the 720 goes on top."),
      o("m = 720 − 8", why="m is multiplied by 8, so undo it by dividing by 8, not subtracting."),
      o("m = 720 ÷ 64", why="64 is 8², as in kinetic energy. Momentum is m × v, with v not squared, so divide by 8.")],
     "Divide both sides by 8.\np = m × v\n720 = m × 8\nm = 720 ÷ 8\nm = 90 kg\nA sense check: 5760 kg is far too heavy for a cyclist and bike.", ["momentum", "mass", "rearranging"],
     carried=[3], practice=True, not_with=["S66-03"])

spot("S66-63", "P1.27", 3,
     "Trolley P (mass 2 kg) moving at 5 m/s catches up with trolley Q (mass 3 kg) moving at 2.5 m/s in the same direction. They stick together. A student calculates their velocity after the collision.",
     ["p = m × v", "Momentum of P = 2 × 5", "= 10 kg m/s", "Momentum of Q = 3 × 2.5", "= 7.5 kg m/s", "Total momentum = 10 − 7.5", "= 2.5 kg m/s",
      "2.5 = (2 + 3) × v", "v = 2.5 ÷ 5", "v = 0.5 m/s"], 5,
     [o("Total momentum = 10 + 7.5", True),
      o("Total momentum = 10 + 2.5", why="2.5 m/s is Q's velocity. Add Q's momentum, 7.5 kg m/s."),
      o("Total momentum = 5 + 2.5", why="That adds the two velocities. Momentum is conserved, not velocity: add the momenta, 10 + 7.5."),
      o("Total momentum = 5 + 7.5", why="5 m/s is P's velocity. Add P's momentum, 10 kg m/s.")],
     "Both move the same way, so their momenta add.\nTotal momentum = 10 + 7.5\n= 17.5 kg m/s\n17.5 = (2 + 3) × v\nv = 17.5 ÷ 5\nv = 3.5 m/s",
     ["conservation of momentum", "direction"], carried=[6, 7, 8, 9], practice=True)

spot("S66-64", "P1.27", 2,
     "Skater P (mass 60 kg) and skater Q (mass 80 kg) stand still on ice, then push apart. P moves off at 2 m/s. A student calculates the speed of Q.",
     ["p = m × v", "Momentum before = 0", "Momentum of P = 60 × 2", "= 120 kg m/s", "Momentum of Q = 120 kg m/s (opposite direction)",
      "Speed of Q = 120 ÷ 140", "= 0.857 m/s"], 5,
     [o("Speed of Q = 120 ÷ 80", True),
      o("Speed of Q = 80 ÷ 120", why="That is mass ÷ momentum, upside down. Momentum = mass × velocity, so divide the momentum by the mass."),
      o("Speed of Q = 120 ÷ 60", why="60 kg is P's mass. Divide by the mass of the skater whose speed you want: Q, 80 kg."),
      o("Speed of Q = 60 ÷ 120", why="Two slips: divide momentum by mass, and use Q's mass, 80 kg.")],
     "The skaters move apart separately, so don't add their masses. Q's momentum is 120 kg m/s, equal and opposite to P's.\nSpeed of Q = 120 ÷ 80\n= 1.5 m/s",
     ["conservation of momentum", "explosion"], carried=[6], practice=True)

# S67
spot("S67-61", "P1.28", 2,
     "A car of mass 1200 kg slows down from 20 m/s to 5 m/s in 3 s. Its weight is 12 000 N. A student calculates the average resultant force on it.",
     ["Change in momentum = mv − mu", "= 5 − 20", "= −15 kg m/s", "F = −15 ÷ 3", "= −5 N"], 1,
     [o("= (1200 × 5) − (1200 × 20)", True),
      o("= (12 000 × 5) − (12 000 × 20)", why="12 000 N is the weight. Momentum uses the mass in kg: 1200 kg."),
      o("= (1200 × 5) − 20", why="Both momenta need the mass: 1200 × 5 and 1200 × 20."),
      o("= (12 000 × 5) − 20", why="Two slips: use the mass (1200 kg), not the weight, and multiply both velocities by it.")],
     "Change in momentum = mv − mu\n= (1200 × 5) − (1200 × 20)\n= −18 000 kg m/s\nF = −18 000 ÷ 3\n= −6000 N\nThat is a force of 6000 N backwards.",
     ["change in momentum", "force", "mass"], carried=[2, 3, 4], practice=True)

spot("S67-62", "P1.28", 2,
     "A braking force of 2.5 kN brings a car of mass 1000 kg moving at 5 m/s to rest. A student calculates how long it takes.",
     ["p = m × v", "Momentum before = 1000 × 5", "Momentum before = 5000 kg m/s", "Momentum after = 0, as the car ends at rest", "Change in momentum = 5000 − 0", "Change in momentum = 5000 kg m/s", "Force = change in momentum ÷ time", "2.5 = 5000 ÷ time", "Time = 5000 ÷ 2.5", "Time = 2000 s"], 7,
     [o("2500 = 5000 ÷ time", True),
      o("5000 = 2500 ÷ time", why="That swaps the force and the change in momentum. The force, 2500 N, is on its own, as in line 7."),
      o("250 = 5000 ÷ time", why="2.5 kN is 2.5 × 1000 = 2500 N, not 250 N."),
      o("5000 = 250 ÷ time", why="Two slips: the force goes on its own, as in line 7, and 2.5 kN = 2500 N.")],
     "The car ends at rest, so its momentum after is 0 and the size of the change in momentum is 5000 − 0 = 5000 kg m/s. Force in N: 2.5 kN = 2500 N.\n2500 = 5000 ÷ time\nTime = 5000 ÷ 2500\nTime = 2 s\nA sense check: 2000 s is over half an hour.",
     ["change in momentum", "force", "kilonewton"], carried=[8, 9], practice=True)

spot("S67-63", "P1.26", 2, "A student explains how a crumple zone protects the passengers in a crash.",
     ["The crumple zone crushes during the crash.", "This increases the time taken for the car to stop.",
      "So the change in momentum of the passengers is smaller.", "So the force on the passengers is smaller."], 2,
     [o("So the passengers' momentum changes more slowly.", True),
      o("So the passengers lose less kinetic energy.", why="The passengers go from the same speed to rest either way, so they lose the same kinetic energy. What changes is how quickly their momentum changes."),
      o("So the passengers' momentum changes over a shorter distance.", why="Crushing makes the passengers move further while they stop, not less far. The longer time means their momentum changes more slowly."),
      o("So the passengers' momentum is conserved for longer.", why="The passengers' momentum isn't conserved: it falls to zero, because a force acts on them. The longer time means it changes more slowly.")],
     "The passengers' change in momentum is fixed. A longer time means a smaller rate of change of momentum, so a smaller force: F = change in momentum ÷ time.",
     ["crumple zone", "rate of change of momentum"], practice=True, not_with=["S67-12", "S67-13", "S67-16", "S67-19", "S67-20"])

spot("S67-64", "P1.28", 3,
     "A squash ball of mass 24 g is at rest. A racket hits it with an average force of 600 N for 2 ms. A student calculates the ball's speed just after it is hit.",
     ["F = (mv − mu) ÷ t", "600 = (mv − mu) ÷ 0.002", "mv − mu = 600 × 0.002", "mv − mu = 1.2 kg m/s", "mu = 0, as the ball starts at rest", "mv = 1.2 kg m/s", "1.2 = 0.024 × v", "v = 1.2 × 0.024", "v = 0.0288 m/s"], 7,
     [o("v = 1.2 ÷ 0.024", True),
      o("v = 0.024 ÷ 1.2", why="That is mass ÷ momentum, upside down. Divide both sides of 1.2 = 0.024 × v by 0.024."),
      o("v = 1.2 ÷ 24", why="24 g = 0.024 kg, as in line 7. Use the mass in kg."),
      o("v = 24 ÷ 1.2", why="Two slips: divide the momentum by the mass, and 24 g = 0.024 kg.")],
     "The ball starts at rest, so mu = 0 and its momentum after, mv, is 1.2 kg m/s.\n1.2 = 0.024 × v\nv = 1.2 ÷ 0.024\nv = 50 m/s",
     ["change in momentum", "velocity"], carried=[8], practice=True, not_with=["S67-04"])
