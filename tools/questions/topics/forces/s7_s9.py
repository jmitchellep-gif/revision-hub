# Forces and motion stars S7 (Resultant force, P1.15), S8 (Force, mass and acceleration, P1.17),
# S9 (Weight and gravitational field strength, P1.18).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/forces/misconceptions.md).
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Force diagrams cannot be drawn, so forces are described in words.


def _r(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


def _nf(x):
    """Number for display: 12000 -> '12 000', 2.50 -> '2.5', 8500 -> '8500'."""
    s = ("%.6f" % x).rstrip("0").rstrip(".")
    i, _, d = s.partition(".")
    if len(i) >= 5:
        i = i[:-3] + " " + i[-3:]
    return i + ("." + d if d else "")


def _split_by(item_id, notes, levels):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            for v in it["variants"]:
                v.pop("_b", None)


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
    _item(item_id)["feedback"] = fb


def _work(v, steps):
    """Worked lines that differ between variants: steps = [(left, right), ...], the same number for every variant."""
    for k, (l, r) in enumerate(steps, 1):
        v["L%d" % k], v["R%d" % k] = l, r


def _item(item_id):
    return next(it for it in items if it["id"] == item_id)


# =====================================================================
# S7 Resultant force (P1.15: calculate the resultant force of forces that act along a line)
# =====================================================================

# ---- S7-01 resultant of forces along a line: two forces / several forces / some in kN ----
v = []
for b, desc, forces, raw in [
        (0, "A 50 N push to the right and a 20 N friction force to the left act on a box.", [50, -20], None),
        (0, "A sledge is pulled forwards with a force of 120 N. A friction force of 45 N acts backwards.", [120, -45], None),
        (0, "A boat's engine gives a forward thrust of 800 N. Water drag of 350 N acts backwards.", [800, -350], None),
        (0, "A cyclist has a forward force of 150 N. Air resistance of 90 N acts backwards.", [150, -90], None),
        (0, "A trolley is pushed forwards with a force of 35 N. A friction force of 12 N acts backwards.", [35, -12], None),
        (0, "A car has a driving force of 2400 N. Resistive forces of 1700 N act backwards.", [2400, -1700], None),
        (1, "A car has a driving force of 3000 N. Air resistance of 900 N and friction of 400 N act backwards.", [3000, -900, -400], None),
        (1, "Two dogs pull a sledge forwards with forces of 160 N and 140 N. A friction force of 110 N acts backwards.", [160, 140, -110], None),
        (1, "A boat's engine gives a forward thrust of 1500 N. The wind pushes it forwards with 200 N. Water drag of 1100 N acts backwards.", [1500, 200, -1100], None),
        (1, "Two students push a piano to the right with forces of 250 N and 180 N. A friction force of 330 N acts to the left.", [250, 180, -330], None),
        (1, "A cyclist has a forward force of 200 N. Air resistance of 85 N and friction of 25 N act backwards.", [200, -85, -25], None),
        (1, "A tractor pulls a trailer forwards with a force of 4000 N. Friction of 1200 N and air resistance of 600 N act backwards.", [4000, -1200, -600], None),
        (2, "A lorry has a driving force of 6.5 kN. Air resistance of 1800 N and friction of 1200 N act backwards.", [6500, -1800, -1200], [6.5, -1800, -1200]),
        (2, "A train has a driving force of 12 kN. Air resistance of 4500 N and friction of 2500 N act backwards.", [12000, -4500, -2500], [12, -4500, -2500]),
        (2, "An aircraft on a runway has a thrust of 40 kN. Air resistance of 3000 N and friction of 7000 N act backwards.", [40000, -3000, -7000], [40, -3000, -7000]),
        (2, "A boat has two engines, each giving a forward thrust of 1.2 kN. Water drag of 900 N acts backwards.", [1200, 1200, -900], [1.2, 1.2, -900]),
        (2, "A van has a driving force of 4.2 kN. Resistive forces of 2.7 kN act backwards. The wind pushes it forwards with 300 N.", [4200, -2700, 300], [4.2, -2.7, 300]),
        (2, "A rocket sled has a thrust of 25 kN. Air resistance of 8.5 kN and friction of 1500 N act backwards.", [25000, -8500, -1500], [25, -8.5, -1500])]:
    ans = abs(sum(forces))
    fw, bw = [f for f in forces if f > 0], [-f for f in forces if f < 0]
    term = lambda fs: nf(fs[0]) if len(fs) == 1 else "(" + " + ".join(nf(f) for f in fs) + ")"
    cv = " and ".join(dict.fromkeys("%g kN is %s N" % (abs(r), nf(abs(f))) for r, f in zip(raw, forces) if r != f)) if raw else ""
    v.append({"_b": b, "desc": desc, "answer": _r(ans), "S": _r(sum(abs(f) for f in forces)),
              "P": _r(abs(forces[0] + forces[1])) if len(forces) > 2 else _r(ans),
              "K": _r(abs(sum(raw))) if raw else _r(ans),
              "ex": term(fw) + " − " + term(bw), "mid": nf(sum(fw)) + " − " + nf(sum(bw)), "ans": nf(ans), "cv": cv + "."})
numeric("S7-01", "P1.15", 1, "{desc} What is the size of the resultant force?", "N", v,
        "Add the forces acting in the same direction. Take away the forces acting in the opposite direction. Change kN to N first (1 kN = 1000 N).",
        ["resultant force"], wrong_from=["S", "P", "K"])
_split_by("S7-01", notes=("two forces", "three forces", "some forces in kN"), levels=(1, 2, 3))
setfb("S7-01a", "The forces act in opposite directions, so take the smaller from the larger.\nResultant force = {ex}\nResultant force = {ans} N")
setfb("S7-01b", "Add the forces acting in the same direction. Take away the forces acting in the opposite direction to find the resultant force, F.\nF = {ex}\nF = {mid}\nF = {ans} N")
setfb("S7-01c", "Change kN to N first: {cv} Then add the forces acting in the same direction and take away the forces acting in the opposite direction to find the resultant force, F.\nF = {ex}\nF = {mid}\nF = {ans} N")
_item("S7-01a")["tests"]["wrong_from"] = ["S"]
_item("S7-01b")["tests"]["wrong_from"] = ["S", "P"]

cols("S7-02", "P1.15", 2,
     "Three forces act on a boat along a straight line: 900 N east from its engine, 650 N west from water drag and 150 N west from the wind. Choose one answer in each column.",
     [("Size of the resultant force", [o("100 N", True),
                                       o("250 N", why="That leaves out the wind. Both westward forces count: 650 + 150 = 800 N west, so 900 − 800 = 100 N."),
                                       o("1700 N", why="That adds all three forces. Forces in opposite directions are taken away: 900 − (650 + 150) = 100 N.")]),
      ("Direction of the resultant force", [o("East", True),
                                            o("West", why="The westward forces add up to 800 N, less than the 900 N east, so the resultant is east."),
                                            o("None: the forces balance", why="800 N west and 900 N east don't balance. There is 100 N left over, to the east.")])],
     "West: 650 + 150 = 800 N. East: 900 N.\nResultant force = 900 − 800\n= 100 N east\nIt acts in the direction of the larger total.",
     ["resultant force", "direction"])

twotier("S7-03", "P1.15", 2,
        "A cyclist rides along a flat, straight road at a constant speed. The forward force from her pedalling is 120 N.",
        "What is the total backward force on the cyclist?",
        [o("Equal to 120 N", True),
         o("Less than 120 N", why="Then there would be a resultant force forwards and she would speed up. Her speed is constant, so the forces balance."),
         o("More than 120 N", why="Then there would be a resultant force backwards and she would slow down. Her speed is constant, so the forces balance.")],
        "Why?",
        [o("She is not accelerating, so the resultant force is zero.", True, sup="Equal to 120 N"),
         o("A resultant forward force is needed to keep her moving.", why="A resultant force changes velocity. At constant speed in a straight line, the resultant force is zero.", sup="Less than 120 N"),
         o("She moves forwards, so the forward force must be larger.", why="The direction she moves doesn't decide which force is larger. A larger forward force would make her speed up.", sup="Less than 120 N"),
         o("Air resistance grows with speed until it is the larger force.", why="The total backward force, including air resistance and friction, equals 120 N. If it were larger, she would slow down.", sup="More than 120 N")],
        "Constant speed in a straight line means the resultant force is zero: the forces are balanced, so the backward forces total 120 N.",
        ["resultant force", "balanced forces", "constant speed"], not_with=["S7-17", "S7-19", "S7-21"])

multi("S7-04", "P1.15", 2,
      "The resultant force on an object is zero. Which of these could describe its motion? Choose all that apply.",
      [o("It is at rest and it stays at rest.", True),
       o("It moves at a constant speed in a straight line.", True),
       o("It speeds up at a steady rate.", why="Speeding up needs a resultant force in the direction of motion."),
       o("It slows down at a steady rate.", why="Slowing down needs a resultant force acting against the motion."),
       o("It goes round a bend at a constant speed.", why="Changing direction needs a resultant force too, even if the speed stays the same.")],
      "Zero resultant force: an object at rest stays at rest, and a moving object keeps the same speed in the same direction. Any change of speed or direction needs a resultant force.",
      ["resultant force", "balanced forces"], not_with=["S7-17", "S7-25"])

cols("S7-05", "P1.15", 1,
     "A lamp hangs at rest from a cable. The weight of the lamp is 30 N. Choose one answer in each column.",
     [("Size of the force from the cable", [o("30 N", True),
                                            o("60 N", why="The cable only has to balance the weight. 60 N up and 30 N down would give a resultant force upwards."),
                                            o("0 N", why="With no upward force the lamp would fall. The cable pulls up with a force equal to the weight.")]),
      ("Direction of the force from the cable", [o("Upwards", True),
                                                 o("Downwards", why="The weight already acts downwards. The cable must pull the other way to balance it."),
                                                 o("None: the lamp is at rest", why="Being at rest doesn't mean no force. The cable still pulls, upwards, to balance the weight.")])],
     "The lamp is at rest, so the resultant force is zero. The tension in the cable is 30 N upwards, equal and opposite to the 30 N weight.",
     ["tension", "weight", "balanced forces"], not_with=["S7-64"])

v = []
for th, rope, T, W in [("A lift", "cable", 9000, 8000), ("A crane's load", "cable", 4500, 4000), ("A bucket of water", "rope", 150, 120),
                       ("A sack of sand", "rope", 900, 750), ("A lift", "cable", 12000, 10500), ("A crate", "rope", 2600, 2400)]:
    v.append({"thing": th, "rope": rope, "T": _nf(T), "W": _nf(W), "D": _nf(T - W), "S": _nf(T + W)})
mcq("S7-06", "P1.15", 1, "{thing} is pulled upwards by a {rope} with a force of {T} N. Its weight is {W} N. What is the resultant force on it?",
    [o("{D} N upwards", True),
     o("{D} N downwards", why="The upward pull is larger than the weight, so the resultant force acts upwards."),
     o("{S} N upwards", why="That adds the two forces. They act in opposite directions, so take the smaller from the larger."),
     o("{S} N downwards", why="The forces act in opposite directions, so subtract them. And the upward force is the larger one, so the resultant is upwards.")],
    "Forces in opposite directions: subtract. The resultant acts in the direction of the larger force, here upwards.",
    ["resultant force", "tension", "weight"], variants=v)

v = []
for T, W, D in [(60000, 40000, 5000), (9000, 6000, 1200), (150000, 120000, 8000), (24, 15, 3), (4800, 3500, 700), (75000, 50000, 10000)]:
    v.append({"Ts": _nf(T), "Ws": _nf(W), "Ds": _nf(D), "T": T, "W": W, "D": D, "answer": _r(T - W - D), "WD": nf(W + D), "ans": nf(T - W - D)})
numeric("S7-07", "P1.15", 2,
        "A rocket is rising during its launch. Its engine gives an upward thrust of {Ts} N. Its weight is {Ws} N and air resistance on it is {Ds} N. What is the size of the resultant force on the rocket?",
        "N", v,
        "Thrust acts upwards. Weight acts downwards, and so does air resistance on a rising rocket.\nDownward forces = {Ws} + {Ds}\nDownward forces = {WD} N\nResultant force:\nF = {Ts} − {WD}\nF = {ans} N",
        ["resultant force", "thrust", "weight"], wrong_from=["T+W+D", "T-W", "T-D", "T-W+D"])

v = []
for th, F, R in [("box", 85, 30), ("sledge", 120, 45), ("trolley", 40, 16), ("crate", 300, 120), ("wardrobe", 450, 90), ("cart", 64, 28)]:
    v.append({"thing": th, "F": F, "R": R, "answer": F - R})
numeric("S7-08", "P1.15", 2,
        "A {thing} is pushed with a force of {F} N to the right. Friction acts to the left. The resultant force is {R} N to the right. What is the size of the friction force?",
        "N", v,
        "Push and friction act in opposite directions.\nResultant force = push − friction\n{R} = {F} − friction\nFriction = {F} − {R}\nFriction = {answer} N",
        ["resultant force", "friction"], wrong_from=["F+R", "R"])

spot("S7-09", "P1.15", 2,
     "Two dogs pull a sledge forwards with forces of 230 N and 190 N. Friction of 140 N and air resistance of 60 N act backwards. A student works out the resultant force.",
     ["Forward forces = 230 + 190", "= 420 N", "Backward forces = 140 + 60", "= 200 N", "Resultant force = 420 + 200", "= 620 N"], 4,
     [o("Resultant force = 420 − 200", True),
      o("Resultant force = 230 − 200", why="That leaves out the second dog. Both dogs pull forwards, so use the forward total, 420 N."),
      o("Resultant force = 420 − 140", why="That leaves out the air resistance. Both backward forces count, so use the backward total, 200 N."),
      o("Resultant force = 230 − 140", why="That uses one force from each side. Use both totals: 420 N forwards and 200 N backwards.")],
     "The two totals act in opposite directions, so subtract them: 420 − 200 = 220 N forwards.", ["resultant force"], carried=[5])

typed("S7-10", "P1.15", 1,
      "What is the name of the single force that has the same effect as all the forces acting on an object together?", "One or two words",
      ["resultant force", "resultant", "resultant forces", "net force", "overall force", "resultant net force", "net resultant force",
       "overall resultant force", "the resultant", "a resultant force"],
      ["total force", "unbalanced force", "balanced force", "weight", "friction", "reaction force", "driving force", "force", "equilibrium", "thrust"],
      ["Resultant force", "resultent force", "resultant", "the resultant force", "net force", "Net Force", "overall force", "resultant forse",
       "resultant force (net force)", "the net force"],
      ["resultant moment", "resultant velocity", "total force", "balanced force", "weight", "driving force", "thrust", "gravity"],
      "The resultant force is the one force that would have the same effect as all the forces on the object together.",
      ["resultant force"],
      rw={"total force": "'Total' sounds like adding all the sizes, which is wrong when forces act in opposite directions. Say resultant force.",
          "unbalanced force": "The forces are unbalanced when there is a resultant force. The name of the single force is the resultant force.",
          "balanced force": "Balanced forces have no resultant at all. The single force that replaces them all is the resultant force.",
          "weight": "Weight is just one of the forces: the force due to gravity. The single force that replaces them all is the resultant force.",
          "friction": "Friction is just one of the forces. The single force that replaces them all is the resultant force.",
          "reaction force": "That is just one of the forces. The single force that replaces them all is the resultant force.",
          "driving force": "That is just one of the forces. The single force that replaces them all is the resultant force.",
          "thrust": "Thrust is just one of the forces. The single force that replaces them all is the resultant force.",
          "force": "Which force? It has a special name: the resultant force.",
          "equilibrium": "Equilibrium describes balanced forces. The single force that replaces them all is the resultant force."},
      accept_if=[["resultant"], ["net", "force"], ["overall", "force"]], reject_words=["moment", "velocity", "not", "total"])

cols("S7-11", "P1.15", 1,
     "A boat floats at rest on a lake. Its weight is 5000 N. Choose one answer in each column.",
     [("Size of the upthrust from the water", [o("Equal to 5000 N", True),
                                               o("More than 5000 N", why="Then there would be a resultant force upwards and the boat would rise out of the water. At rest, the upthrust just balances the weight."),
                                               o("Less than 5000 N", why="Then there would be a resultant force downwards and the boat would sink lower. At rest, the upthrust just balances the weight.")]),
      ("Resultant force on the boat", [o("0 N", True),
                                       o("5000 N downwards", why="That leaves out the upthrust. The upthrust balances the weight, so nothing is left over."),
                                       o("10 000 N upwards", why="Weight and upthrust act in opposite directions, so subtract them: 5000 − 5000 = 0 N.")])],
     "The boat is at rest, so the forces are balanced: the upthrust is 5000 N upwards and the resultant force is zero.",
     ["upthrust", "weight", "resultant force"])

twotier("S7-12", "P1.15", 2,
        "A car is moving forwards. The driving force on it is 2000 N and the backward forces on it total 2600 N.",
        "What happens to the car's speed?",
        [o("It slows down", True),
         o("It speeds up", why="The backward forces are larger, so the resultant force acts backwards, against the motion."),
         o("It stays the same", why="2000 N and 2600 N are not balanced: the resultant force is 600 N backwards.")],
        "Why?",
        [o("The resultant force acts backwards, against its motion.", True, sup="It slows down"),
         o("It is still moving forwards, so the resultant force is forwards.", why="The direction of motion doesn't tell you the resultant force. 2600 N backwards minus 2000 N forwards leaves 600 N backwards.", sup="It speeds up"),
         o("There is still a driving force, so it keeps its speed.", why="A forward force alone doesn't keep the speed steady. That needs balanced forces, and here the backward forces are larger.", sup="It stays the same"),
         o("The driving force has fallen, so the resultant force is zero.", why="Zero needs equal forces. 2600 − 2000 = 600 N backwards.", sup="It stays the same")],
        "Resultant force = 2600 − 2000\n= 600 N backwards\nA resultant force against the motion slows the car down.",
        ["resultant force", "driving force"], not_with=["S7-26", "S7-63"])

mcq("S7-13", "P1.15", 2,
    "Four forces act on a car on a flat road: a driving force of 2400 N forwards, air resistance of 1600 N backwards, its weight of 8000 N downwards and an upward force of 8000 N from the road. What is the resultant force on the car?",
    [o("800 N forwards", True),
     o("4000 N forwards", why="That adds the driving force and the air resistance. They act in opposite directions, so subtract: 2400 − 1600 = 800 N."),
     o("20 000 N forwards", why="That adds all four forces. The vertical forces cancel, and the horizontal ones act in opposite directions."),
     o("0 N", why="Only the up and down forces balance. Forwards and backwards, 2400 N is larger than 1600 N, so there is a resultant.")],
    "The weight and the upward force from the road cancel. Forwards: 2400 − 1600 = 800 N.",
    ["resultant force", "weight"])

cols("S7-14", "P1.15", 1,
     "In a tug of war, one team pulls the rope to the left with 1200 N. The other team pulls it to the right with 1150 N. The rope starts at rest. Choose one answer in each column.",
     [("Size of the resultant force on the rope", [o("50 N", True),
                                                   o("2350 N", why="That adds the two pulls. They act in opposite directions, so subtract them: 1200 − 1150 = 50 N."),
                                                   o("0 N", why="The pulls are not equal, so they don't cancel: 1200 − 1150 = 50 N.")]),
      ("What the rope does", [o("It moves to the left", True),
                              o("It moves to the right", why="The pull to the left is the larger one, so the resultant force, and the movement, is to the left."),
                              o("It stays still", why="There is a resultant force of 50 N to the left, so the rope starts to move that way.")])],
     "1200 N left and 1150 N right give a resultant of 50 N to the left, so the rope starts to move to the left.",
     ["resultant force"])

mcq("S7-15", "P1.15", 2, "Which pair of forces, acting along the same line, has a resultant of 20 N to the right?",
    [o("50 N to the right and 30 N to the left", True),
     o("30 N to the right and 50 N to the left", why="The larger force acts to the left, so the resultant is 20 N to the left."),
     o("50 N to the right and 30 N to the right", why="Both act to the right, so they add: 80 N to the right."),
     o("30 N to the left and 50 N to the left", why="Both act to the left, so they add: 80 N to the left.")],
    "Opposite directions: subtract, and the resultant acts in the direction of the larger force. Same direction: add.",
    ["resultant force", "direction"], not_with=["S7-22"])

mcq("S7-16", "P1.15", 1, "A ball rests on the ground. Which describes the forces acting on it?",
    [o("Its weight and the normal reaction, equal in size.", True),
     o("Its weight and the normal reaction; the weight is larger.", why="Then there would be a resultant force downwards and the ball would move down. At rest, the forces are equal."),
     o("Only its weight, as nothing pushes up on it.", why="If only the weight acted, the ball would accelerate downwards. The ground pushes up on it with the normal reaction, equal to the weight."),
     o("No forces at all, as the ball is not moving.", why="Forces still act on an object at rest. Its weight pulls down and the normal reaction from the ground pushes up.")],
    "At rest, the resultant force is zero: the weight (down) and the normal reaction from the ground (up) are equal and opposite.",
    ["weight", "balanced forces"], not_with=["S7-62"])

# Right answers that give a reason with "not" in it: listed in full, because "not" is a veto word for the key-word route
# ("it is not 0 N", "the forces aren't balanced" must stay wrong).
_S717_NOT = [p + c + r for p in ["0", "0 N", "zero", "zero N", "it is zero", "it is 0 N", "its zero", "the resultant force is zero", "resultant force is zero",
                                  "no resultant force", "there is no resultant force", "none", "no net force"]
             for c in [" ", " because ", " as ", " since "]
             for r in ["it is not accelerating", "its not accelerating", "it isnt accelerating", "it does not accelerate", "it doesnt accelerate",
                       "it is not speeding up or slowing down", "its speed is not changing", "its speed does not change", "its speed doesnt change",
                       "the speed is not changing", "the speed does not change", "its velocity is not changing", "its velocity does not change", "its velocity doesnt change", "the velocity doesnt change", "its speed isnt changing",
                       "the car is not accelerating", "the car isnt accelerating"]]

typed("S7-17", "P1.15", 1,
      "A car travels at a constant speed along a straight, flat road. What is the resultant force on the car?", "A number, a word or a short phrase",
      ["the forward and backward forces balance", "the forward and backward forces are balanced", "0", "0 N", "zero", "0 newtons", "zero newtons", "zero N", "none", "no resultant force", "there is no resultant force", "it is zero",
       "nothing", "no force", "it is 0 N", "the resultant force is zero", "resultant force is zero", "0 because the forces are balanced",
       "zero because the forces are balanced", "zero, the forces balance", "nil", "no net force", "net force is zero", "zero net force"] + _S717_NOT,
      ["forwards", "forward", "driving force", "the driving force", "friction", "weight", "air resistance",
       "it is forwards", "it is moving forwards", "backwards",
       "not zero", "it is not zero", "it isnt zero", "the resultant force is not zero", "resultant force is not zero", "not 0", "it is not 0",
       "not balanced", "it is not balanced", "the forces are not balanced", "forces are not balanced", "they are not balanced",
       "the forces do not balance", "the forces dont balance", "they do not cancel", "they dont cancel", "the forces do not cancel out",
       "the resultant force is not zero because it is moving", "not zero because it is moving", "it is not zero because it is moving", "not zero because the car is moving", "it isnt zero because it is moving", "the forces are not balanced because it is moving"],
      ["0", "0 N", "0N", "zero", "Zero N", "zero newtons", "none", "no resultant force", "the resultant force is zero", "nothing",
       "the forces are balanced", "balanced", "it's balanced so zero", "forces cancel out", "they cancel", "zero, balanced forces", "0 (balanced)",
       "zero because it is not accelerating", "0 N as it is not accelerating", "zero, it isn't accelerating", "no net force", "net force is zero",
       "0 because its speed is not changing", "zero, as it does not accelerate", "equal and opposite forces",
       "0 because the car isn't accelerating", "zero since its velocity doesn't change", "zero because there is no acceleration"],
      ["greater than zero", "almost zero", "zero because no forces act on it", "forwards", "driving force", "unbalanced", "the forces are unbalanced", "not zero", "it is not balanced", "1 N", "10 N", "air resistance",
       "it isn't zero", "the forces are not balanced", "the resultant force is not zero", "they don't cancel",
       "the resultant force is not zero because it is moving", "not zero, because the car is moving",
       "the forces arent balanced", "they dont cancel out", "it is not 0 N", "the forces are not equal", "it is never zero", "it doesnt balance",
       "equal to the driving force"],
      "Constant speed in a straight line means the forces are balanced: the resultant force is zero.",
      ["resultant force", "balanced forces"],
      rw={"forwards": "Moving forwards doesn't need a resultant force. At a constant speed the forces balance, so the resultant is zero.",
          "forward": "Moving forwards doesn't need a resultant force. At a constant speed the forces balance, so the resultant is zero.",
          "it is forwards": "Moving forwards doesn't need a resultant force. At a constant speed the forces balance, so the resultant is zero.",
          "it is moving forwards": "That is how it moves, not the resultant force. At a constant speed the forces balance, so the resultant is zero.",
          "driving force": "The driving force is just one of the forces. It is balanced by the backward forces, so the resultant is zero.",
          "the driving force": "The driving force is just one of the forces. It is balanced by the backward forces, so the resultant is zero.",
          "friction": "Friction is just one of the forces. The forces balance, so the resultant is zero.",
          "air resistance": "Air resistance is just one of the forces. The forces balance, so the resultant is zero.",
          "weight": "Weight is just one of the forces, and it is balanced by the road's upward push. The resultant is zero.",
          "backwards": "A backward resultant force would slow the car down. At a constant speed the resultant is zero.",
          **{k: "At a constant speed in a straight line the forces do balance, so the resultant force is zero." for k in
             ["not zero", "it is not zero", "it isnt zero", "the resultant force is not zero", "resultant force is not zero", "not 0", "it is not 0",
              "not balanced", "it is not balanced", "the forces are not balanced", "forces are not balanced", "they are not balanced",
              "the forces do not balance", "the forces dont balance", "they do not cancel", "they dont cancel", "the forces do not cancel out",
              "the resultant force is not zero because it is moving", "not zero because it is moving", "it is not zero because it is moving", "not zero because the car is moving", "it isnt zero because it is moving", "the forces are not balanced because it is moving"]}},
      accept_if=[["zero"], ["0"], ["balanced"], ["balance"], ["no", "resultant"], ["no", "net"], ["none"], ["nothing"], ["cancel"],
                 ["equal", "opposite"]],
      reject_words=["greater", "almost", "nearly", "act", "acts", "unbalanced", "forwards", "forward", "backwards", "not", "arent", "dont", "isnt", "doesnt", "never", "cant", "wont"],
      not_with=["S7-03", "S7-19", "S7-04"], model="0 N")

twotier("S7-18", "P1.15", 2,
        "A space probe moves in a straight line far from any planet or star. Its engine is switched off. No forces act on it.",
        "What happens to its speed?",
        [o("It stays the same", True),
         o("It gradually decreases", why="Nothing acts on the probe to slow it down. With no resultant force its speed doesn't change."),
         o("It gradually increases", why="Speeding up needs a resultant force in the direction of motion, and there is none.")],
        "Why?",
        [o("With no resultant force, its velocity does not change.", True, sup="It stays the same"),
         o("With no resultant force forwards, it gradually slows down.", why="A moving object needs no force to keep moving. Only a resultant force against the motion slows it.", sup="It gradually decreases"),
         o("It no longer has its engine force, so it soon stops.", why="A force is needed to change the speed, not to keep it. With no force at all, nothing stops it.", sup="It gradually decreases"),
         o("Nothing slows it down, so it keeps getting faster.", why="Getting faster needs a resultant force forwards. With no force at all, the speed stays the same.", sup="It gradually increases")],
        "A resultant force is needed to change speed or direction, not to keep moving. With no resultant force the probe carries on at the same speed in a straight line.",
        ["resultant force", "velocity"])

spot("S7-19", "P1.15", 2, "A student explains the forces on a lorry.",
     ["The lorry travels along a straight, level road at a constant speed.",
      "So the driving force is bigger than the resistive forces.",
      "So the resultant force on the lorry is forwards."], 1,
     [o("So the driving force is equal to the resistive forces.", True),
      o("So the driving force is smaller than the resistive forces.", why="Then the resultant would be backwards and the lorry would slow down."),
      o("So the driving force is equal to the weight of the lorry.", why="The weight acts downwards, at right angles to the driving force. Compare forces along the same line: forwards and backwards."),
      o("So the driving force is smaller than the weight of the lorry.", why="The weight acts downwards, so it isn't compared with the driving force. At a constant speed, the driving force equals the resistive forces.")],
     "Constant velocity means the resultant force is zero. On this level road, the driving force equals the resistive forces.",
     ["resultant force", "balanced forces"], carried=[2], not_with=["S7-03", "S7-17", "S7-21"])

cols("S7-20", "P1.15", 2,
     "A cyclist is riding along a straight, level road at a constant speed. She then pedals harder, so her forward force increases. At first the backward forces stay the same. Choose one answer in each column.",
     [("Resultant force on her now", [o("Forwards", True),
                                      o("Zero", why="The forward force has grown but the backward forces haven't, so they no longer balance."),
                                      o("Backwards", why="The forward force is now the larger, so the resultant acts forwards.")]),
      ("What her speed does", [o("Increases", True),
                               o("Stays the same", why="The resultant force acts in the direction of motion, so her speed increases."),
                               o("Decreases", why="A resultant force forwards, in the direction she moves, makes her speed up, not slow down.")])],
     "Before: balanced forces, steady speed. After: the forward force is larger, so the resultant is forwards and she speeds up.",
     ["resultant force", "balanced forces"], scale=True)

v = []
for th, A, B in [("van", 1200, 300), ("car", 450, 150), ("lorry", 2500, 800), ("motorbike", 90, 30), ("coach", 3600, 1400), ("car", 700, 250)]:
    v.append({"thing": th, "A": A, "B": B, "answer": A + B})
numeric("S7-21", "P1.15", 2,
        "A {thing} moves along a straight, flat road at a constant speed. Air resistance of {A} N and friction of {B} N act backwards on it. What is the driving force?",
        "N", v,
        "Constant speed means the resultant force is zero, so the driving force equals the total backward force.\nDriving force = {A} + {B}\nDriving force = {answer} N",
        ["resultant force", "balanced forces"], wrong_from=["A-B", "A", "B"], not_with=["S7-17", "S7-03", "S7-19"])

# =====================================================================
# S8 Force, mass and acceleration (P1.17: F = m × a)
# =====================================================================

# ---- S8-01 F = m × a: numbers in kg and N / a unit to change (g, kN) / weight given, so find the mass first ----
_PEOPLE = ("sprinter", "cyclist (with bike)", "skateboarder", "skater", "runner")
v = []
for b, th, m, mu, a, ans_u in [
        (0, "trolley", 2, "kg", 3, "N"), (0, "car", 1200, "kg", 2, "N"), (0, "box", 5, "kg", 4, "N"), (0, "sprinter", 70, "kg", 4, "N"),
        (0, "shopping trolley", 15, "kg", 2, "N"), (0, "motorbike", 250, "kg", 6, "N"),
        (0, "toy car", 0.25, "kg", 1.2, "N"), (0, "cyclist (with bike)", 75, "kg", 1.6, "N"), (0, "car", 950, "kg", 2.4, "N"),
        (0, "trolley", 1.5, "kg", 0.8, "N"), (0, "skateboarder", 52, "kg", 0.75, "N"), (0, "lift", 650, "kg", 1.2, "N"),
        (1, "toy car", 400, "g", 2.5, "N"), (1, "model rocket", 250, "g", 18, "N"), (1, "dynamics trolley", 800, "g", 0.6, "N"),
        (1, "lorry", 12000, "kg", 1.5, "kN"), (1, "bus", 9500, "kg", 0.8, "kN"), (1, "train", 45000, "kg", 0.4, "kN")]:
    kg = m / 1000 if mu == "g" else m
    F = kg * a
    v.append({"_b": b, "lead": "A %s of mass %s %s" % (th, _nf(m), mu), "m": m, "W": _r(kg * 10), "a": a, "u": ans_u,
              "pr": "them" if th in _PEOPLE else "it", "ms": nf(kg),
              "gw": " Give your answer in kN." if ans_u == "kN" else "", "answer": _r(F / 1000 if ans_u == "kN" else F)})
    v[-1]["ans"] = nf(v[-1]["answer"])
    if mu == "g":
        _work(v[-1], [("Mass", "%s ÷ 1000" % _nf(m)), ("Mass", "%s kg" % nf(kg)), ("F", "m × a"), ("F", "%s × %s" % (nf(kg), a)), ("F", "%s N" % nf(F))])
    elif ans_u == "kN":
        _work(v[-1], [("F", "m × a"), ("F", "%s × %s" % (nf(kg), a)), ("F", "%s N" % nf(F)), ("Force in kN", "%s ÷ 1000" % nf(F)), ("Force in kN", "%s kN" % nf(F / 1000))])
for th, W, a in [("box", 50, 4), ("trolley", 15, 2), ("skateboarder", 600, 1.5), ("car", 12000, 2.5), ("motorbike", 2500, 4), ("sledge", 300, 0.8)]:
    v.append({"_b": 2, "lead": "A %s weighs %s N on Earth, where g = 10 N/kg. The %s" % (th, _nf(W), th), "m": _r(W / 10), "W": W, "a": a,
              "u": "N", "pr": "them" if th in _PEOPLE else "it", "gw": "", "answer": _r(W / 10 * a), "Ws": _nf(W), "ms": nf(W / 10), "ans": nf(W / 10 * a)})
numeric("S8-01", "P1.17", 1, "{lead} accelerates at {a} m/s². What is the resultant force on {pr}?{gw}", "{u}", v,
        "F = m × a\nF = {ms} × {a}\nF = {ans} N",
        ["resultant force", "mass", "acceleration"], wrong_from=["m/a", "a/m"])
_split_by("S8-01", notes=("mass in kg, force in N", "mass in g or answer in kN", "weight given: find the mass first"), levels=(1, 2, 3))
_item("S8-01b").update(feedback="Work with the mass in kg and the force in N: 1 kg is 1000 g, and 1 kN is 1000 N.\n{L1} = {R1}\n{L2} = {R2}\n{L3} = {R3}\n{L4} = {R4}\n{L5} = {R5}")
_item("S8-01b")["tests"]["wrong_from"] = ["m/a", "a/m", "m*a"]
_item("S8-01c").update(feedback="Find the mass first, with g = 10 N/kg.\nW = m × g\n{Ws} = m × 10\nm = {Ws} ÷ 10\nm = {ms} kg\nThen the force:\nF = m × a\nF = {ms} × {a}\nF = {ans} N")
_item("S8-01c")["tests"]["wrong_from"] = ["m/a", "a/m", "W*a", "W/a"]

# ---- S8-02 a = F ÷ m: numbers in N and kg / a unit to change (kN, mN, g) / weight given, so find the mass first ----
v = []
for b, F, Fu, th, m, mu in [
        (0, 30, "N", "cart", 15, "kg"), (0, 3000, "N", "car", 1000, "kg"), (0, 1200, "N", "boat", 400, "kg"), (0, 160, "N", "cyclist (with bike)", 80, "kg"),
        (0, 12, "N", "trolley", 4, "kg"), (0, 1500, "N", "motorbike", 250, "kg"),
        (0, 90, "N", "cyclist (with bike)", 75, "kg"), (0, 1800, "N", "car", 1200, "kg"), (0, 3, "N", "trolley", 1.2, "kg"),
        (0, 45, "N", "sledge", 18, "kg"), (0, 26, "N", "skater", 52, "kg"), (0, 2550, "N", "van", 1500, "kg"),
        (1, 4.5, "kN", "car", 1500, "kg"), (1, 14, "kN", "lorry", 7000, "kg"), (1, 0.6, "N", "toy car", 300, "g"),
        (1, 0.45, "N", "trolley", 900, "g"), (1, 120, "mN", "model boat", 0.4, "kg"), (1, 33, "kN", "train", 22000, "kg")]:
    N = F * 1000 if Fu == "kN" else F / 1000 if Fu == "mN" else F
    kg = m / 1000 if mu == "g" else m
    v.append({"_b": b, "F": F, "Fu": Fu, "obj": "a %s of mass %s %s" % (th, _nf(m), mu), "m": m, "W": _r(kg * 10),
              "pos": "their" if th in _PEOPLE else "its", "answer": _r(N / kg), "FN": nf(N), "ms": nf(kg), "ans": nf(N / kg),
              "cv": "%s %s is %s N." % (_nf(F), Fu, nf(N)) if Fu != "N" else "%s g is %s kg." % (_nf(m), nf(kg)) if mu == "g" else ""})
for th, W, F in [("cart", 240, 60), ("car", 12000, 3000), ("boat", 4000, 1200), ("trolley", 40, 6), ("motorbike", 2500, 1500), ("skater", 500, 40)]:
    v.append({"_b": 2, "F": F, "Fu": "N", "obj": "a %s that weighs %s N on Earth, where g = 10 N/kg" % (th, _nf(W)), "m": _r(W / 10), "W": W,
              "pos": "their" if th in _PEOPLE else "its", "answer": _r(F / (W / 10)), "FN": nf(F), "Ws": _nf(W), "ms": nf(W / 10), "ans": nf(F / (W / 10))})
numeric("S8-02", "P1.17", 1, "A resultant force of {F} {Fu} acts on {obj}. What is {pos} acceleration?", "m/s²", v,
        "F = m × a\n{FN} = {ms} × a\na = {FN} ÷ {ms}\na = {ans} m/s²",
        ["acceleration", "resultant force", "mass"], wrong_from=["F*m", "m/F"], not_with=["S8-14"])
_split_by("S8-02", notes=("force in N, mass in kg", "kN, mN or g to change", "weight given: find the mass first"), levels=(1, 2, 3))
_item("S8-02b").update(feedback="Work with the force in N and the mass in kg. {cv}\nF = m × a\n{FN} = {ms} × a\na = {FN} ÷ {ms}\na = {ans} m/s²")
_item("S8-02b")["tests"]["wrong_from"] = ["F*m", "m/F", "F/m"]
_item("S8-02c").update(feedback="Find the mass first, with g = 10 N/kg.\nW = m × g\n{Ws} = m × 10\nm = {Ws} ÷ 10\nm = {ms} kg\nThen the acceleration:\nF = m × a\n{FN} = {ms} × a\na = {FN} ÷ {ms}\na = {ans} m/s²")
_item("S8-02c")["tests"]["wrong_from"] = ["F*m", "m/F", "F/W", "W/F"]

# ---- S8-03 m = F ÷ a: resultant force in N / a unit to change (kN, answer in g) / find the resultant force first ----
v = []
for b, F, Fu, a, ans_u in [
        (0, 400, "N", 2, "kg"), (0, 12, "N", 3, "kg"), (0, 900, "N", 3, "kg"), (0, 6000, "N", 4, "kg"), (0, 240, "N", 4, "kg"), (0, 50, "N", 5, "kg"),
        (0, 3.6, "N", 1.2, "kg"), (0, 150, "N", 2.5, "kg"), (0, 2100, "N", 1.4, "kg"), (0, 0.9, "N", 0.6, "kg"), (0, 630, "N", 0.9, "kg"), (0, 84, "N", 1.2, "kg"),
        (1, 4.8, "kN", 3.2, "kg"), (1, 18, "kN", 1.5, "kg"), (1, 2.4, "kN", 0.8, "kg"), (1, 0.5, "N", 2.5, "g"), (1, 0.24, "N", 0.8, "g"), (1, 1.5, "N", 6, "g")]:
    N = F * 1000 if Fu == "kN" else F
    kg = N / a
    v.append({"_b": b, "q": "A resultant force of %s %s gives an object an acceleration of %s m/s². What is the mass of the object?%s"
              % (_nf(F), Fu, a, " Give your answer in g." if ans_u == "g" else ""),
              "F": F, "R": 0, "a": a, "u": ans_u, "answer": _r(kg * 1000 if ans_u == "g" else kg), "FN": nf(N), "ans": nf(kg * 1000 if ans_u == "g" else kg)})
    if Fu == "kN":
        _work(v[-1], [("F", "%s × 1000" % _nf(F)), ("F", "%s N" % nf(N)), ("F", "m × a"), (nf(N), "m × %s" % a), ("m", "%s ÷ %s" % (nf(N), a)), ("m", "%s kg" % nf(kg))])
    elif ans_u == "g":
        _work(v[-1], [("F", "m × a"), (nf(N), "m × %s" % a), ("m", "%s ÷ %s" % (nf(N), a)), ("m", "%s kg" % nf(kg)), ("m", "%s × 1000" % nf(kg)), ("m", "%s g" % nf(kg * 1000))])
for th, F, R, a in [("go-kart", 900, 300, 2), ("car", 3000, 600, 2), ("motor scooter", 250, 70, 1.5), ("boat", 1600, 400, 3),
                    ("trolley", 85, 25, 2.4), ("bus", 6000, 1500, 0.5)]:
    v.append({"_b": 2, "q": "A forward force of %s N acts on a %s. Resistive forces of %s N act backwards. The %s accelerates at %s m/s². What is its mass?"
              % (_nf(F), th, _nf(R), th, a), "F": F, "R": R, "a": a, "u": "kg", "answer": _r((F - R) / a), "Fs": _nf(F), "Rs": _nf(R), "FR": nf(F - R), "ans": nf((F - R) / a)})
numeric("S8-03", "P1.17", 1, "{q}", "{u}", v,
        "F = m × a\n{FN} = m × {a}\nm = {FN} ÷ {a}\nm = {ans} kg",
        ["mass", "resultant force", "acceleration"], wrong_from=["F*a", "a/F"])
_split_by("S8-03", notes=("force in N", "kN or answer in g", "find the resultant force first"), levels=(1, 2, 3))
_item("S8-03b").update(feedback="Work with the force in N and the mass in kg: 1 kN is 1000 N, and 1 kg is 1000 g.\n{L1} = {R1}\n{L2} = {R2}\n{L3} = {R3}\n{L4} = {R4}\n{L5} = {R5}\n{L6} = {R6}")
_item("S8-03b")["tests"]["wrong_from"] = ["F*a", "a/F", "F/a"]
_item("S8-03c").update(feedback="Find the resultant force first: the forward force take away the resistive forces.\nResultant force = {Fs} − {Rs}\nResultant force = {FR} N\nThen the mass:\nF = m × a\n{FR} = m × {a}\nm = {FR} ÷ {a}\nm = {ans} kg")
_item("S8-03c")["tests"]["wrong_from"] = ["F/a", "(F+R)/a", "R/a", "(F-R)*a"]

# ---- S8-04 find the resultant force first: horizontal in N / horizontal in kN / vertical with weight ----
v = []
for b, desc, F, R, m, Fraw, Rraw in [
        (0, "A car of mass 1200 kg has a driving force of 3000 N. Resistive forces of 600 N act backwards.", 3000, 600, 1200, None, None),
        (0, "A cyclist and bike have a total mass of 80 kg. The forward force is 200 N and air resistance is 120 N.", 200, 120, 80, None, None),
        (0, "A boat of mass 400 kg has an engine thrust of 1600 N. Water drag of 600 N acts backwards.", 1600, 600, 400, None, None),
        (0, "A sledge of mass 40 kg is pulled forwards with a force of 150 N. Friction of 70 N acts backwards.", 150, 70, 40, None, None),
        (0, "A motorbike of mass 250 kg has a driving force of 1400 N. Resistive forces of 650 N act backwards.", 1400, 650, 250, None, None),
        (0, "A trolley of mass 25 kg is pushed forwards with a force of 85 N. Friction of 10 N acts backwards.", 85, 10, 25, None, None),
        (1, "A lorry of mass 12 000 kg has a driving force of 33 kN. Resistive forces of 6 kN act backwards.", 33000, 6000, 12000, 33, 6),
        (1, "A car of mass 1500 kg has a driving force of 5.1 kN. Resistive forces of 1.2 kN act backwards.", 5100, 1200, 1500, 5.1, 1.2),
        (1, "A train of mass 50 000 kg has a driving force of 85 kN. Resistive forces of 35 kN act backwards.", 85000, 35000, 50000, 85, 35),
        (1, "A van of mass 2000 kg has a driving force of 6.5 kN. Resistive forces of 1.5 kN act backwards.", 6500, 1500, 2000, 6.5, 1.5),
        (1, "A bus of mass 10 000 kg has a driving force of 18 kN. Resistive forces of 6 kN act backwards.", 18000, 6000, 10000, 18, 6),
        (1, "A car of mass 1250 kg has a driving force of 3.5 kN. Resistive forces of 0.5 kN act backwards.", 3500, 500, 1250, 3.5, 0.5),
        (2, "A rocket of mass 2000 kg has an engine thrust of 50 000 N upwards. Take g = 10 N/kg and ignore air resistance.", 50000, 20000, 2000, None, None),
        (2, "A lift of mass 800 kg is pulled upwards by its cable with a force of 9600 N. Take g = 10 N/kg.", 9600, 8000, 800, None, None),
        (2, "A hot-air balloon of mass 500 kg has an upthrust of 5400 N. Take g = 10 N/kg and ignore air resistance.", 5400, 5000, 500, None, None),
        (2, "A model rocket of mass 0.5 kg has an engine thrust of 12 N upwards. Take g = 10 N/kg and ignore air resistance.", 12, 5, 0.5, None, None),
        (2, "A crane lifts a load of mass 1200 kg. The tension in the cable is 13 200 N. Take g = 10 N/kg.", 13200, 12000, 1200, None, None),
        (2, "A helicopter of mass 1500 kg has an upward force of 18 000 N from its rotor. Take g = 10 N/kg and ignore air resistance.", 18000, 15000, 1500, None, None)]:
    ans = (F - R) / m
    v.append({"_b": b, "desc": desc, "answer": _r(ans), "w1": _r(F / m), "w2": _r((F + R) / m),
              "Fs": nf(F), "Rs": nf(R), "FR": nf(F - R), "ms": nf(m), "ans": nf(ans),
              "cv": "%g kN is %s N and %g kN is %s N." % (Fraw, nf(F), Rraw, nf(R)) if Fraw is not None else "",
              "w3": _r((Fraw - Rraw) / m) if Fraw is not None else _r(ans), "pos": "their" if "cyclist" in desc else "its"})
numeric("S8-04", "P1.17", 2, "{desc} What is {pos} acceleration?", "m/s²", v,
        "Find the resultant force first: take away the forces acting the other way (resistive forces, or the weight, W = m × g, when the motion is upwards).\nThen F = m × a, with F in N: put the numbers in, then divide the force by the mass.",
        ["resultant force", "acceleration", "weight"], wrong_from=["w1", "w2", "w3"], not_with=["S8-16"])
_split_by("S8-04", notes=("forces in N", "forces in kN", "upwards: include the weight"), levels=(2, 3, 3))
setfb("S8-04a", "Find the resultant force first: the forward force take away the resistive forces.\nResultant force = {Fs} − {Rs}\nResultant force = {FR} N\nThen the acceleration:\nF = m × a\n{FR} = {ms} × a\na = {FR} ÷ {ms}\na = {ans} m/s²")
setfb("S8-04b", "Change kN to N first: {cv} Then find the resultant force: the forward force take away the resistive forces.\nResultant force = {Fs} − {Rs}\nResultant force = {FR} N\nThen the acceleration:\nF = m × a\n{FR} = {ms} × a\na = {FR} ÷ {ms}\na = {ans} m/s²")
setfb("S8-04c", "The weight acts downwards, against the upward force, so find it first.\nW = m × g\nW = {ms} × 10\nW = {Rs} N\nResultant force = {Fs} − {Rs}\nResultant force = {FR} N\nThen the acceleration:\nF = m × a\n{FR} = {ms} × a\na = {FR} ÷ {ms}\na = {ans} m/s²")
_item("S8-04a")["tests"]["wrong_from"] = ["w1", "w2"]
_item("S8-04c")["tests"]["wrong_from"] = ["w1", "w2"]

v = []
for th, m, a, R in [("car", 1200, 2, 800), ("lorry", 10000, 0.5, 3000), ("cyclist (with bike)", 80, 1.5, 60),
                    ("boat", 600, 1.2, 450), ("motorbike", 220, 3, 340), ("van", 1800, 2.5, 1100)]:
    v.append({"thing": th, "m": m, "ms": _nf(m), "a": a, "R": R, "pr": "them" if th in _PEOPLE else "it", "answer": _r(m * a + R), "ma": nf(m * a), "ans": nf(m * a + R)})
numeric("S8-05", "P1.17", 3,
        "A {thing} of mass {ms} kg needs to accelerate at {a} m/s². Resistive forces of {R} N act on {pr}. What driving force is needed?",
        "N", v,
        "First the resultant force needed for this acceleration:\nF = m × a\nF = {ms} × {a}\nF = {ma} N\nThe driving force must give this resultant force and also balance the resistive forces.\nDriving force = {ma} + {R}\nDriving force = {ans} N",
        ["resultant force", "driving force", "acceleration"], wrong_from=["m*a", "m*a-R", "R"])

# ---- S8-06 force from a change of speed: from rest / speeding up / slowing down ----
v = []
for b, th, m, u, vv, t in [
        (0, "car", 1200, 0, 15, 6), (0, "cyclist (with bike)", 80, 0, 6, 4), (0, "sprinter", 60, 0, 10, 2.5), (0, "motorbike", 300, 0, 20, 5),
        (0, "bus", 9000, 0, 12, 15), (0, "lorry", 15000, 0, 10, 20),
        (1, "car", 1000, 10, 25, 5), (1, "train", 40000, 5, 15, 20), (1, "cyclist (with bike)", 75, 4, 7, 3), (1, "van", 2000, 12, 20, 8),
        (1, "motorbike", 250, 8, 26, 6), (1, "bus", 8000, 6, 14, 16),
        (2, "car", 1200, 20, 4, 4), (2, "cyclist (with bike)", 90, 8, 2, 3), (2, "lorry", 12000, 25, 10, 6), (2, "train", 50000, 30, 6, 60),
        (2, "bus", 9000, 15, 5, 5), (2, "runner", 65, 6, 1.5, 1.5)]:
    v.append({"_b": b, "thing": th, "m": m, "ms": _nf(m), "u": u, "v": vv, "t": t, "change": "speeds up" if vv > u else "slows down",
              "pr": "them" if th in _PEOPLE else "it", "answer": _r(m * abs(vv - u) / t),
              "dv": nf(abs(vv - u)), "acc": nf(abs(vv - u) / t), "ans": nf(m * abs(vv - u) / t)})
numeric("S8-06", "P1.17", 2,
        "A {thing} of mass {ms} kg {change} from {u} m/s to {v} m/s in {t} s. What is the size of the resultant force on {pr}?",
        "N", v,
        "First the acceleration: a = (v − u) ÷ t, using the change in velocity.\nThen F = m × a.",
        ["resultant force", "acceleration", "change in velocity"], wrong_from=["m*v/t", "m*(v+u)/t", "m*(v-u)*t", "(v-u)/t", "m*u/t", "m*(v-u)"])
_split_by("S8-06", notes=("from rest", "speeding up", "slowing down"), levels=(2, 3, 3))
setfb("S8-06a", "First the acceleration. Starting from rest, u = 0.\na = (v − u) ÷ t\na = ({v} − 0) ÷ {t}\na = {acc} m/s²\nThen the force:\nF = m × a\nF = {ms} × {acc}\nF = {ans} N")
setfb("S8-06b", "First the acceleration.\na = (v − u) ÷ t\na = ({v} − {u}) ÷ {t}\na = {dv} ÷ {t}\na = {acc} m/s²\nThen the force:\nF = m × a\nF = {ms} × {acc}\nF = {ans} N")
setfb("S8-06c", "First the acceleration. It is negative because the speed falls.\na = (v − u) ÷ t\na = ({v} − {u}) ÷ {t}\na = −{dv} ÷ {t}\na = −{acc} m/s²\nThen the force:\nF = m × a\nF = {ms} × −{acc}\nF = −{ans} N\nThe minus sign shows the force acts backwards. The question asks for its size.\nSize of the force = {ans} N")
for _s in "c":   # only the slowing-down version: for speeding up a negative answer has no reason behind it (Gemini, 31 Dec)
    _item("S8-06" + _s)["either_sign"] = True   # "size of": a = (4 − 20) ÷ 4 = −4 gives −4800 N, which Edexcel condones

v = []
for th, m, v1, t1 in [("car", 1000, 12, 4), ("cyclist (with bike)", 80, 6, 5), ("motorbike", 200, 16, 4), ("van", 2500, 10, 5), ("bus", 8000, 6, 4), ("sprinter", 60, 10, 2)]:
    v.append({"thing": th, "m": m, "ms": _nf(m), "v1": v1, "t1": t1, "pr": "them" if th in _PEOPLE else "it", "answer": _r(m * v1 / t1), "acc": nf(v1 / t1), "ans": nf(m * v1 / t1)})
numeric("S8-07", "P1.17", 3,
        "The graph shows how the velocity of a {thing} of mass {ms} kg changes with time. What is the resultant force on {pr} during the first {t1} s?",
        "N", v,
        "The acceleration is the gradient of the sloping line: it rises from 0 to {v1} m/s in {t1} s.\na = (v − u) ÷ t\na = ({v1} − 0) ÷ {t1}\na = {acc} m/s²\nThen the force:\nF = m × a\nF = {ms} × {acc}\nF = {ans} N",
        ["resultant force", "acceleration", "gradient"], wrong_from=["m*v1", "v1/t1", "m*v1*t1", "m*t1/v1"],
        graph=dict(kind="line", xlabel="time in s", ylabel="velocity in m/s", xmax=10, ymax=20, xstep=1, ystep=2,
                   lines=[dict(pts=[[0, 0], ["{t1}", "{v1}"], [10, "{v1}"]])]))

mcq("S8-08", "P1.17", 2, "The graph shows how the velocity of a car changes. During which time is the resultant force on the car zero?",
    [o("Between 4 s and 10 s", True),
     o("Between 0 s and 4 s", why="The velocity is rising, so the car is accelerating. That needs a resultant force."),
     o("Between 10 s and 14 s", why="The velocity is falling, so the car is decelerating. That needs a resultant force, acting backwards."),
     o("At no time between 0 s and 14 s", why="Between 4 s and 10 s the line is flat: constant velocity, no acceleration, so the resultant force, m × a, is zero.")],
    "A flat line on a velocity-time graph means zero acceleration. F = m × a, so zero acceleration means zero resultant force.",
    ["resultant force", "acceleration"],
    graph=dict(kind="line", xlabel="time in s", ylabel="velocity in m/s", xmax=14, ymax=14, xstep=2, ystep=2,
               lines=[dict(pts=[[0, 0], [4, 12], [10, 12], [14, 0]])]))

cols("S8-09", "P1.17", 2, "How does the acceleration of a trolley change in each case? Choose one answer in each column.",
     [("The resultant force is doubled; the mass stays the same", [o("It doubles", True),
                                                                    o("It halves", why="A bigger resultant force gives a bigger acceleration: F = m × a, so with the same mass, doubling F doubles a."),
                                                                    o("It stays the same", why="F = m × a. With the same mass, doubling F doubles a.")]),
      ("The mass is doubled; the resultant force stays the same", [o("It halves", True),
                                                                    o("It doubles", why="More mass is harder to speed up: F = m × a, so with the same force, doubling m halves a."),
                                                                    o("It stays the same", why="F = m × a. With the same force, doubling m halves a.")])],
     "F = m × a. Acceleration is proportional to the resultant force, and decreases when the mass increases.",
     ["acceleration", "resultant force", "mass"], not_with=["S8-10", "S8-18"])

twotier("S8-10", "P1.17", 2,
        "The same resultant force acts on a 1 kg trolley and a 2 kg trolley on a flat bench.",
        "Which trolley has the larger acceleration?",
        [o("The 1 kg trolley", True),
         o("The 2 kg trolley", why="It has more mass, so the same force gives it less acceleration: F = m × a."),
         o("Both the same", why="The force is the same but the masses aren't. F = m × a, so the lighter trolley accelerates more.")],
        "Why?",
        [o("It has less mass, so it is easier to speed up.", True, sup="The 1 kg trolley"),
         o("It has more mass, so the force has more to push on.", why="More mass means more to speed up, so the same force gives it less acceleration.", sup="The 2 kg trolley"),
         o("Its greater weight adds to the force, so it speeds up more.", why="Weight acts downwards. On a flat bench it doesn't push the trolley along.", sup="The 2 kg trolley"),
         o("The force is the same, so the acceleration is the same.", why="The acceleration depends on the mass too: F = m × a.", sup="Both the same")],
        "The 1 kg trolley has half the mass, so the same force gives it twice the acceleration. For example, a 2 N force gives it 2 m/s² but the 2 kg trolley only 1 m/s².",
        ["acceleration", "mass"], not_with=["S8-09"])

mcq("S8-11", "P1.17", 1, "A resultant force of 1200 N gives a car an acceleration of 4 m/s². A student writes F = m × a. Then she writes 1200 = m × 4. What should the next line be?",
    [o("m = 1200 ÷ 4", True),
     o("m = 4 ÷ 1200", why="That is upside down. Dividing both sides of 1200 = m × 4 by 4 leaves the 1200 on top."),
     o("m = 1200 − 4", why="m is multiplied by 4, so undo it by dividing, not subtracting: m = 1200 ÷ 4."),
     o("m = 4 − 1200", why="Two slips: undo a multiplication by dividing, and the force goes on top: m = 1200 ÷ 4.")],
    "Divide both sides by 4.\nF = m × a\n1200 = m × 4\nm = 1200 ÷ 4\nm = 300 kg", ["mass", "rearranging"], not_with=["S8-03"])

mcq("S8-12", "P1.17", 1, "Which two quantities are needed to calculate the acceleration of a car using F = m × a?",
    [o("The resultant force and the mass", True),
     o("The driving force and the speed", why="Use the resultant force, not just the driving force, and the mass. Speed isn't in this equation."),
     o("The resultant force and the speed", why="Speed isn't in F = m × a. You need the resultant force and the mass."),
     o("The driving force and the mass", why="The driving force is only one of the forces. Use the resultant force, after taking away the backward forces.")],
    "In F = m × a, F is the resultant force (not just the driving force) and m is the mass in kg.",
    ["resultant force", "mass"])

twotier("S8-13", "P1.17", 3,
        "A rocket rises vertically. Its engine thrust stays the same, but it burns fuel, so its mass falls. Ignore air resistance.",
        "What happens to the rocket's acceleration as it rises?",
        [o("It increases", True),
         o("It decreases", why="The thrust stays the same while the weight falls, so the resultant force rises, and there is less mass to accelerate."),
         o("It stays the same", why="Both the resultant force and the mass change, so the acceleration changes too: F = m × a.")],
        "Why?",
        [o("The resultant force rises while the mass falls.", True, sup="It increases"),
         o("The thrust is constant, so the acceleration is constant.", why="Resultant force = m × a. The weight falls, so the resultant force rises, and the mass falls.", sup="It stays the same"),
         o("Burning fuel uses up thrust, so the resultant force falls.", why="The thrust stays the same. Burning fuel lowers the mass, and so the weight.", sup="It decreases"),
         o("Its speed rises, so it needs more force to keep accelerating.", why="With air resistance ignored, speed doesn't change the forces. The acceleration depends only on the resultant force and the mass.", sup="It decreases")],
        "Resultant force = thrust − weight. As fuel burns, the weight falls, so the resultant force rises; the mass falls too.\nF = m × a, so both make the acceleration bigger.",
        ["resultant force", "acceleration", "weight"])

_ACC = ["m/s²", "m/s2", "m/s^2", "m s⁻²", "m s-2", "m s^-2", "ms⁻²", "ms-2", "ms^-2", "m/s/s", "metres per second squared",
        "meters per second squared", "metre per second squared", "metres per second per second", "meters per second per second",
        "m / s²", "m / s2", "m / s^2", "m/ s²", "m /s²", "m / s / s", "m/s / s", "m/s squared", "m / s squared", "m/s sq",
        "m per s²", "m per s2", "m per s^2", "m per s squared", "m per second squared", "m per second per second",
        "metres/second²", "metres/second2", "metres/second^2", "metres/second squared", "metres/s²", "metres/s2", "metres/s^2",
        "meters/second²", "meters/second2", "meters/second^2", "meters/second squared", "meters/s²", "meters/s2", "meters/s^2",
        "metres per second²", "meters per second²", "metres per s²", "metres per s squared", "meters per s squared",
        "metre per second per second", "metres per sec squared", "meters per sec squared", "m/sec²", "m/sec2", "m/sec^2", "m/sec squared",
        "metres/second/second", "meters/second/second", "metre/second²", "metre/second squared"]
numeric("S8-14", "P1.17", 2, "A resultant force of {F} N acts on a {thing} of mass {m} kg. Calculate {pos} acceleration. Give the unit.",
        {"ask": True, "accept": _ACC},
        [{"thing": th, "F": F, "m": m, "ms": nf(m), "pos": "their" if th in _PEOPLE else "its", "answer": _r(F / m), "ans": nf(F / m)} for th, F, m in [("cyclist (with bike)", 120, 80), ("car", 3000, 1250), ("sledge", 75, 30),
                                                                            ("trolley", 7, 2), ("boat", 900, 600), ("skateboarder", 40, 50)]],
        "F = m × a\n{F} = {ms} × a\na = {F} ÷ {ms}\na = {ans} m/s²\nAcceleration is measured in m/s² (metres per second squared).",
        ["acceleration", "m/s²"], wrong_from=["F*m", "m/F"], not_with=["S8-02"])

spot("S8-15", "P1.17", 2, "A car of mass 1200 kg has a resultant force of 3.6 kN on it. A student calculates its acceleration.",
     ["F = m × a", "3.6 = 1200 × a", "a = 3.6 ÷ 1200", "a = 0.003 m/s²"], 1,
     [o("3600 = 1200 × a", True),
      o("360 = 1200 × a", why="1 kN is 1000 N, so 3.6 kN = 3600 N, not 360 N."),
      o("1200 = 3600 × a", why="That swaps the force and the mass. In F = m × a the force, 3600 N, is on its own. The force in N is right."),
      o("1200 = 360 × a", why="Two slips: the force goes on its own, as in F = m × a, and 3.6 kN is 3600 N.")],
     "Change kN to N first.\n3.6 kN = 3600 N\nF = m × a\n3600 = 1200 × a\na = 3600 ÷ 1200\na = 3 m/s²", ["acceleration", "kilonewton"], carried=[2, 3])

spot("S8-16", "P1.17", 3,
     "A lift of mass 600 kg is pulled upwards by its cable with a force of 7200 N. Take g = 10 N/kg. A student calculates its acceleration.",
     ["F = m × a", "7200 = 600 × a", "a = 7200 ÷ 600", "a = 12 m/s²"], 1,
     [o("7200 − 6000 = 600 × a", True),
      o("7200 + 6000 = 600 × a", why="The weight acts downwards, against the cable's pull, so subtract it."),
      o("7200 − 600 = 600 × a", why="600 kg is the mass. Subtract the weight in newtons: 600 × 10 = 6000 N."),
      o("7200 + 600 = 600 × a", why="Two slips: subtract the weight, as it acts downwards, and use the weight in N (6000 N), not the mass.")],
     "F must be the resultant force, so take away the weight, which acts down.\nW = m × g\nW = 600 × 10\nW = 6000 N\nF = 7200 − 6000\nF = 1200 N\nF = m × a\n1200 = 600 × a\na = 1200 ÷ 600\na = 2 m/s²",
     ["resultant force", "weight"], carried=[2, 3], not_with=["S8-04"])

mcq("S8-17", "P1.17", 2,
    "A resultant force of 3000 N acts on a car of mass 1500 kg. A student writes: acceleration = 0.5 m/s². What mistake did the student make?",
    [o("They worked out mass ÷ force instead of force ÷ mass.", True),
     o("They worked out force ÷ weight instead of force ÷ mass.", why="The weight is 1500 × 10 = 15 000 N, and 3000 ÷ 15 000 is 0.2, not 0.5. They divided 1500 by 3000: the wrong way round."),
     o("They used the force in kN instead of the force in N.", why="3 ÷ 1500 = 0.002, not 0.5. They divided 1500 by 3000: the wrong way round."),
     o("They worked out force − mass instead of force ÷ mass.", why="3000 − 1500 = 1500, not 0.5. They divided 1500 by 3000: the wrong way round.")],
    "F = m × a\n3000 = 1500 × a\na = 3000 ÷ 1500\na = 2 m/s²\nA sense check: a force twice as big (in N) as the mass (in kg) gives 2 m/s².",
    ["acceleration", "rearranging"])

typed("S8-18", "P1.17", 2,
      "The resultant force on a trolley is made three times as big. Its mass stays the same. How does its acceleration change?", "A short phrase",
      ["it triples", "three times as big", "it is tripled", "triples", "tripled", "three times bigger", "three times as much", "3 times as big", "3 times bigger",
       "3 times as much", "x3", "it is multiplied by 3", "multiplied by 3", "multiplied by three", "trebles", "it trebles", "trebled",
       "three times larger", "3 times larger", "it is three times bigger", "it is three times as big", "it becomes three times bigger",
       "increases by a factor of 3", "increases by a factor of three", "three times greater", "3 times greater", "triple", "it is 3 times bigger",
       "it increases three times", "it goes up 3 times"],
      ["it decreases", "decreases", "a third", "one third", "it is a third", "it stays the same", "stays the same", "same", "it doubles", "doubles",
       "it halves", "three times smaller", "3 times smaller", "increases", "it increases", "it goes up"],
      ["It triples", "tripples", "trebles", "three times as big", "3 times bigger", "x3", "multiplied by 3", "it is three times bigger",
       "it becomes 3 times bigger", "it is tripled", "it gets three times bigger", "3x bigger", "three times as large", "it trebles, as a = F/m",
       "it triples because a is proportional to F", "threefold", "three fold", "it increases threefold", "multiply by 3", "multiply by three",
       "it is multiplied by three"],
      ["it decreases", "a third", "it stays the same", "it doubles", "three times smaller", "it increases", "it does not triple", "it is divided by 3",
       "one third as big", "it increases by 3"],
      "F = m × a. With the same mass, the acceleration is proportional to the resultant force: three times the force gives three times the acceleration.",
      ["acceleration", "resultant force"],
      rw={"it decreases": "A bigger resultant force gives a bigger acceleration, not a smaller one.",
          "decreases": "A bigger resultant force gives a bigger acceleration, not a smaller one.",
          "a third": "That would happen if the mass were tripled. Tripling the force triples the acceleration.",
          "one third": "That would happen if the mass were tripled. Tripling the force triples the acceleration.",
          "it is a third": "That would happen if the mass were tripled. Tripling the force triples the acceleration.",
          "it stays the same": "F = m × a, so with the same mass a bigger F gives a bigger a.",
          "stays the same": "F = m × a, so with the same mass a bigger F gives a bigger a.",
          "same": "F = m × a, so with the same mass a bigger F gives a bigger a.",
          "it doubles": "The force is three times as big, so the acceleration is three times as big, not two.",
          "doubles": "The force is three times as big, so the acceleration is three times as big, not two.",
          "it halves": "A bigger resultant force gives a bigger acceleration. It triples.",
          "three times smaller": "A bigger resultant force gives a bigger acceleration. It triples.",
          "3 times smaller": "A bigger resultant force gives a bigger acceleration. It triples.",
          "increases": "Right way, but by how much? a is proportional to F, so it triples.",
          "it increases": "Right way, but by how much? a is proportional to F, so it triples.",
          "it goes up": "Right way, but by how much? a is proportional to F, so it triples."},
      accept_if=[["three", "times"], ["3", "times"], ["triple"], ["treble"], ["factor", "3"], ["factor", "three"], ["x3"], ["3x"],
                 ["threefold"], ["three", "fold"], ["3", "fold"], ["multiply", "3"], ["multiply", "three"], ["multiplied", "3"], ["multiplied", "three"]],
      reject_words=["third", "not", "smaller", "less", "decrease", "decreases", "divided", "same", "half", "halves", "doubles"],
      not_with=["S8-09"], model="It triples")

twotier("S8-19", "P1.17", 3,
        "Car P has a mass of 1000 kg and a resultant force of 2000 N on it. Car Q has a mass of 1500 kg and a resultant force of 2400 N on it.",
        "Which car has the larger acceleration?",
        [o("Car P", True),
         o("Car Q", why="Q has the larger force, but also more mass. F = m × a: P gets 2 m/s², Q gets 1.6 m/s²."),
         o("Both the same", why="Work them out: P: 2000 ÷ 1000 = 2 m/s². Q: 2400 ÷ 1500 = 1.6 m/s².")],
        "Why?",
        [o("It has more resultant force for each kilogram of mass.", True, sup="Car P"),
         o("It has the larger resultant force acting on it.", why="The force alone doesn't decide it. Q's mass is larger too, so its acceleration is smaller.", sup="Car Q"),
         o("Its mass is larger, so its acceleration is larger too.", why="More mass gives less acceleration for the same force, not more.", sup="Car Q"),
         o("Each force is about twice the mass in kg, so they match.", why="Only P's is exactly twice: 2400 is 1.6 times 1500, not 2.", sup="Both the same")],
        "F = m × a, so divide each force by the mass.\nP: 2000 ÷ 1000 = 2 m/s²\nQ: 2400 ÷ 1500 = 1.6 m/s²\nP has more newtons of resultant force for each kilogram.",
        ["acceleration", "resultant force", "mass"])

multi("S8-20", "P1.17", 2,
      "A resultant force of 600 N acts on an object of mass 300 kg. Which statements are true? Choose all that apply.",
      [o("Its acceleration is 2 m/s².", True),
       o("Its velocity changes by 2 m/s every second.", True),
       o("Its speed is 2 m/s.", why="2 m/s² is the acceleration: how fast the velocity changes. The speed itself isn't given."),
       o("It travels 0.5 m every second.", why="That is a speed, and 0.5 is mass ÷ force, upside down. 600 ÷ 300 = 2 m/s²: the velocity changes by 2 m/s each second."),
       o("Its acceleration is 0.5 m/s².", why="That is mass ÷ force, upside down. Divide force by mass: 600 ÷ 300 = 2 m/s²."),
       o("Its velocity changes by 0.5 m/s every second.", why="0.5 is mass ÷ force, upside down. 600 ÷ 300 = 2 m/s², so the velocity changes by 2 m/s each second.")],
      "F = m × a\n600 = 300 × a\na = 600 ÷ 300\na = 2 m/s²\nThe velocity changes by 2 m/s every second.",
      ["acceleration", "velocity"])

# =====================================================================
# S9 Weight and gravitational field strength (P1.18: W = m × g)
# =====================================================================

# ---- S9-01 W = m × g: Earth / choose the right g / mass in g ----
v = []
for b, q, m, g, ans in [
        (0, "A suitcase has a mass of 23 kg. On Earth, g = 10 N/kg. What is the weight of the suitcase?", 23, 10, 230),
        (0, "A student has a mass of 55 kg. On Earth, g = 10 N/kg. What is the weight of the student?", 55, 10, 550),
        (0, "A car has a mass of 1200 kg. On Earth, g = 10 N/kg. What is the weight of the car?", 1200, 10, 12000),
        (0, "A dog has a mass of 18 kg. On Earth, g = 10 N/kg. What is the weight of the dog?", 18, 10, 180),
        (0, "A bag of potatoes has a mass of 5 kg. On Earth, g = 10 N/kg. What is the weight of the bag?", 5, 10, 50),
        (0, "A bike has a mass of 12 kg. On Earth, g = 10 N/kg. What is the weight of the bike?", 12, 10, 120),
        (1, "A rover has a mass of 180 kg. On Earth, g = 10 N/kg. On Mars, g = 3.7 N/kg. What is the weight of the rover on Mars?", 180, 3.7, 666),
        (1, "An astronaut in a spacesuit has a total mass of 150 kg. On Earth, g = 10 N/kg. On the Moon, g = 1.6 N/kg. What is her weight on the Moon?", 150, 1.6, 240),
        (1, "A lunar buggy has a mass of 210 kg. On Earth, g = 10 N/kg. On the Moon, g = 1.6 N/kg. What is the weight of the buggy on the Moon?", 210, 1.6, 336),
        (1, "A lander has a mass of 600 kg. On Earth, g = 10 N/kg. On Mars, g = 3.7 N/kg. What is the weight of the lander on Mars?", 600, 3.7, 2220),
        (1, "A box of rock samples has a mass of 25 kg. On Earth, g = 10 N/kg. On the Moon, g = 1.6 N/kg. What is the weight of the box on the Moon?", 25, 1.6, 40),
        (1, "A probe has a mass of 500 kg. On Earth, g = 10 N/kg. On Venus, g = 8.9 N/kg. What is the weight of the probe on Venus?", 500, 8.9, 4450),
        (2, "An apple has a mass of 120 g. On Earth, g = 10 N/kg. What is the weight of the apple?", 120, 10, 1.2),
        (2, "A phone has a mass of 180 g. On Earth, g = 10 N/kg. What is the weight of the phone?", 180, 10, 1.8),
        (2, "A dynamics trolley has a mass of 850 g. On Earth, g = 10 N/kg. What is the weight of the trolley?", 850, 10, 8.5),
        (2, "A table tennis ball has a mass of 2.7 g. On Earth, g = 10 N/kg. What is the weight of the ball?", 2.7, 10, 0.027),
        (2, "A tennis ball has a mass of 58 g. On Earth, g = 10 N/kg. What is the weight of the ball?", 58, 10, 0.58),
        (2, "A football has a mass of 430 g. On Earth, g = 10 N/kg. What is the weight of the football?", 430, 10, 4.3)]:
    assert abs((m / 1000 if b == 2 else m) * g - ans) < 1e-9, q
    v.append({"_b": b, "q": q, "m": m, "g": g, "E": 10, "answer": _r(ans), "ms": nf(m), "kg": nf(m / 1000), "ans": nf(ans)})
numeric("S9-01", "P1.18", 1, "{q}", "N", v,
        "Weight = mass × gravitational field strength, with the mass in kg (g ÷ 1000) and the g for the place the object is.",
        ["weight", "mass", "gravitational field strength"], wrong_from=["m/g", "g/m", "m*g", "m*E", "m"])
_split_by("S9-01", notes=("on Earth", "on another world", "mass in g"), levels=(1, 2, 2))
setfb("S9-01a", "W = m × g\nW = {ms} × 10\nW = {ans} N")
setfb("S9-01b", "Use the g for the place where the object is.\nW = m × g\nW = {ms} × {g}\nW = {ans} N")
setfb("S9-01c", "Change the mass to kg first: {ms} g is {kg} kg.\nW = m × g\nW = {kg} × 10\nW = {ans} N")

# ---- S9-02 m = W ÷ g: Earth / another world / answer in g ----
v = []
for b, q, W, g, ans in [
        (0, "A student weighs 450 N on Earth, where g = 10 N/kg. What is the student's mass?", 450, 10, 45),
        (0, "A box weighs 300 N on Earth, where g = 10 N/kg. What is the mass of the box?", 300, 10, 30),
        (0, "A small car weighs 9000 N on Earth, where g = 10 N/kg. What is the mass of the car?", 9000, 10, 900),
        (0, "A dog weighs 250 N on Earth, where g = 10 N/kg. What is the mass of the dog?", 250, 10, 25),
        (0, "A bag of shopping weighs 35 N on Earth, where g = 10 N/kg. What is the mass of the bag?", 35, 10, 3.5),
        (0, "A horse weighs 5000 N on Earth, where g = 10 N/kg. What is the mass of the horse?", 5000, 10, 500),
        (1, "A rover weighs 3330 N on Mars, where g = 3.7 N/kg. On Earth, g = 10 N/kg. What is the mass of the rover?", 3330, 3.7, 900),
        (1, "An astronaut in a spacesuit weighs 192 N on the Moon, where g = 1.6 N/kg. On Earth, g = 10 N/kg. What is the total mass?", 192, 1.6, 120),
        (1, "A lander weighs 7120 N on Venus, where g = 8.9 N/kg. On Earth, g = 10 N/kg. What is the mass of the lander?", 7120, 8.9, 800),
        (1, "A rock weighs 8 N on the Moon, where g = 1.6 N/kg. On Earth, g = 10 N/kg. What is the mass of the rock?", 8, 1.6, 5),
        (1, "A drill weighs 1110 N on Mars, where g = 3.7 N/kg. On Earth, g = 10 N/kg. What is the mass of the drill?", 1110, 3.7, 300),
        (1, "A toolbox weighs 74 N on Mars, where g = 3.7 N/kg. On Earth, g = 10 N/kg. What is the mass of the toolbox?", 74, 3.7, 20),
        (2, "A pencil case weighs 2.4 N on Earth, where g = 10 N/kg. What is its mass? Give your answer in g.", 2.4, 10, 240),
        (2, "A pen weighs 0.35 N on Earth, where g = 10 N/kg. What is its mass? Give your answer in g.", 0.35, 10, 35),
        (2, "A slice of bread weighs 0.4 N on Earth, where g = 10 N/kg. What is its mass? Give your answer in g.", 0.4, 10, 40),
        (2, "A cup of tea weighs 1.5 N on Earth, where g = 10 N/kg. What is its mass? Give your answer in g.", 1.5, 10, 150),
        (2, "A tin of beans weighs 4.5 N on Earth, where g = 10 N/kg. What is its mass? Give your answer in g.", 4.5, 10, 450),
        (2, "A coin weighs 0.06 N on Earth, where g = 10 N/kg. What is its mass? Give your answer in g.", 0.06, 10, 6)]:
    assert abs((W / g) * (1000 if b == 2 else 1) - ans) < 1e-9, q
    v.append({"_b": b, "q": q, "W": W, "g": g, "E": 10, "u": "g" if b == 2 else "kg", "answer": _r(ans), "Ws": nf(W), "kg": nf(W / g), "ans": nf(ans)})
numeric("S9-02", "P1.18", 2, "{q}", "{u}", v,
        "W = m × g. Put in the weight and the g where the object was weighed, then divide the weight by g. The answer is in kg; × 1000 for g.",
        ["mass", "weight", "gravitational field strength"], wrong_from=["W*g", "g/W", "W/g", "W/E"])
_split_by("S9-02", notes=("on Earth", "on another world", "answer in g"), levels=(2, 2, 3))
setfb("S9-02a", "W = m × g\n{Ws} = m × 10\nm = {Ws} ÷ 10\nm = {ans} kg")
setfb("S9-02b", "Use the g for the place where the object was weighed. Its mass is the same everywhere.\nW = m × g\n{Ws} = m × {g}\nm = {Ws} ÷ {g}\nm = {ans} kg")
setfb("S9-02c", "W = m × g\n{Ws} = m × 10\nm = {Ws} ÷ 10\nm = {kg} kg\n= {ans} g\n1 kg is 1000 g.")

v = []
for place, m, W, g in [("Pluto", 5, 3, 0.6), ("Triton, one of Neptune's moons", 4, 3.2, 0.8), ("Europa, one of Jupiter's moons", 5, 6.5, 1.3),
                       ("Callisto, one of Jupiter's moons", 5, 6, 1.2), ("Titan, one of Saturn's moons", 3, 4.2, 1.4), ("Io, one of Jupiter's moons", 2.5, 4.5, 1.8)]:
    assert abs(W / m - g) < 1e-9, place
    v.append({"place": place, "m": m, "W": W, "answer": g, "Ws": nf(W), "ms": nf(m), "ans": nf(g)})
numeric("S9-03", "P1.18", 2,
        "On {place}, a probe hangs a {m} kg mass from a newton meter. The newton meter reads {W} N. What is the gravitational field strength there?",
        "N/kg", v,
        "W = m × g\n{Ws} = {ms} × g\ng = {Ws} ÷ {ms}\ng = {ans} N/kg\ng is the weight in N on each kilogram of mass.",
        ["gravitational field strength", "weight", "newton meter"], wrong_from=["W*m", "m/W", "W"],
        not_with=["S9-04"])

v = []
for place, mend, Wend, ymax, ystep in [("Pluto", 10, 6, 10, 1), ("Triton, one of Neptune's moons", 10, 8, 10, 1),
                                      ("Callisto, one of Jupiter's moons", 10, 12, 20, 2), ("Titan, one of Saturn's moons", 10, 14, 20, 2),
                                      ("Io, one of Jupiter's moons", 10, 18, 20, 2), ("Ganymede, one of Jupiter's moons", 5, 7, 10, 1)]:
    v.append({"place": place, "mend": mend, "Wend": Wend, "ymax": ymax, "ystep": ystep, "answer": _r(Wend / mend), "ans": nf(Wend / mend)})
numeric("S9-04", "P1.18", 3,
        "The graph shows how the weight of an object depends on its mass on {place}. Use the graph to find the gravitational field strength there.",
        "N/kg", v,
        "Read a point on the line, such as its end: {Wend} N at {mend} kg.\nW = m × g\n{Wend} = {mend} × g\ng = {Wend} ÷ {mend}\ng = {ans} N/kg\nThis is the gradient of the line.",
        ["gravitational field strength", "gradient"], wrong_from=["mend/Wend", "Wend", "Wend*mend"],
        not_with=["S9-03"], tol=dict(abs=0.04),   # one small square on the weight axis ÷ the mass read (0.02 to 0.04 N/kg)
        graph=dict(kind="line", xlabel="mass in kg", ylabel="weight in N", xmax=10, ymax="{ymax}", xstep=1, ystep="{ystep}",
                   lines=[dict(pts=[[0, 0], ["{mend}", "{Wend}"]])]))

cols("S9-05", "P1.18", 2,
     "An astronaut weighs 800 N on Earth, where g = 10 N/kg. She travels to the Moon, where g = 1.6 N/kg. Choose one answer in each column.",
     [("Her mass on the Moon", [o("80 kg", True),
                                o("800 kg", why="800 N is her weight, a force. 800 = m × 10, so her mass is 800 ÷ 10 = 80 kg, and it is the same on the Moon."),
                                o("500 kg", why="That divides her Earth weight by the Moon's g. Find her mass with Earth's g: 800 ÷ 10 = 80 kg. It doesn't change on the Moon."),
                                o("128 kg", why="128 N is her weight on the Moon. Mass is the amount of matter in her, so it stays 80 kg.")]),
      ("Her weight on the Moon", [o("128 N", True),
                                  o("800 N", why="That is her weight on Earth. Weight depends on g: on the Moon W is 80 × 1.6 = 128 N."),
                                  o("500 N", why="That divides her Earth weight by g. Find her mass first, 800 ÷ 10 = 80 kg, then W = m × g, so W is 80 × 1.6 = 128 N."),
                                  o("80 N", why="80 kg is her mass, and it doesn't turn into a weight in N. W = m × g, so W is 80 × 1.6 = 128 N.")])],
     "W = m × g\n800 = m × 10\nm = 800 ÷ 10\nm = 80 kg\nMass is the same everywhere, but weight depends on g. On the Moon:\nW = 80 × 1.6\nW = 128 N",
     ["mass", "weight", "gravitational field strength"], not_with=["S9-08", "S9-19", "S9-64", "S9-14"])

typed("S9-06", "P1.18", 1, "In the equation W = m × g, what is the name of the quantity g, measured in N/kg?", "A few words",
      ["gravitational field strength", "the gravitational field strength", "field strength", "gravitational field strength g",
       "strength of the gravitational field", "gravitational field strength (g)",
       "gravity field strength", "gravitational field strength of the planet", "gravitational field strength of the Earth"],
      ["gravity", "gravitational force", "weight", "acceleration due to gravity", "gravitational pull", "force of gravity", "mass",
       "gravitational potential energy", "acceleration", "gravitational field", "gravitational strength", "gravity strength", "strength of gravity"],
      ["Gravitational field strength", "gravitational feild strength", "gravitaional field strength", "field strength",
       "the gravitational field strength", "gravitational field strenght", "grav field strength", "gravitational field strength (N/kg)",
       "gravity field strength", "the strength of the gravitational field"],
      ["gravity", "gravitational force", "weight", "force of gravity", "the force of gravity", "gravitational pull", "mass",
       "gravitational strength", "gravity strength", "strength of gravity"],
      "g is the gravitational field strength: the force due to gravity on each kilogram, in N/kg. Examiners don't accept 'gravity' for g.",
      ["gravitational field strength"],
      rw={"gravity": "Examiners don't accept 'gravity'. g is the gravitational field strength, in N/kg.",
          "gravitational force": "That is the weight, W. g is the gravitational field strength: the force on each kilogram.",
          "weight": "Weight is W, in N. g is the gravitational field strength, in N/kg.",
          "acceleration due to gravity": "In W = m × g the exam calls g the gravitational field strength, measured in N/kg.",
          "acceleration": "In W = m × g the exam calls g the gravitational field strength, measured in N/kg.",
          "gravitational pull": "That is the weight, W. g is the gravitational field strength: the pull on each kilogram.",
          "force of gravity": "That is the weight, W. g is the gravitational field strength: the force on each kilogram.",
          "mass": "Mass is m, in kg. g is the gravitational field strength, in N/kg.",
          "gravitational field": "Nearly: g measures how strong the field is. It is the gravitational field strength, in N/kg.",
          "gravitational potential energy": "That is an energy, in J. g is the gravitational field strength, in N/kg.",
          **{k: "Nearly: the name includes the word field. g is the gravitational field strength, in N/kg." for k in
             ["gravitational strength", "gravity strength", "strength of gravity"]}},
      accept_if=[["field", "strength"]], reject_words=["force", "pull", "energy", "acceleration", "not"],
      not_with=["S9-03", "S9-04", "S9-07", "S9-19", "S9-64"])

cols("S9-07", "P1.18", 1, "Which description goes with each quantity? Choose one answer in each column.",
     [("Mass", [o("The amount of matter in an object, in kg", True),
                o("The force on an object due to gravity, in N", why="That is weight. Mass is the amount of matter, in kg."),
                o("The force on each kilogram due to gravity, in N/kg", why="That is gravitational field strength. Mass is the amount of matter, in kg.")]),
      ("Weight", [o("The force on an object due to gravity, in N", True),
                  o("The amount of matter in an object, in kg", why="That is mass. Weight is a force, so it is measured in newtons."),
                  o("The force on each kilogram due to gravity, in N/kg", why="That is gravitational field strength, g. Weight is the force on the whole object, in N.")]),
      ("Gravitational field strength", [o("The force on each kilogram due to gravity, in N/kg", True),
                                        o("The amount of matter in an object, in kg", why="That is mass. g is the force on each kilogram, in N/kg."),
                                        o("The force on an object due to gravity, in N", why="That is weight. g is the force on each kilogram, in N/kg.")])],
     "Mass: amount of matter, kg. Weight: force due to gravity, N. Gravitational field strength: force per kilogram, N/kg. W = m × g.",
     ["mass", "weight", "gravitational field strength"], not_with=["S9-12", "S9-18", "S9-06"])

twotier("S9-08", "P1.18", 2,
        "An astronaut's weight on the Moon is less than her weight on Earth.",
        "What happens to her mass on the Moon?",
        [o("It's the same", True),
         o("It decreases", why="Only her weight is smaller, because g is smaller on the Moon. Her mass doesn't change."),
         o("It increases", why="Mass doesn't depend on where she is. It stays the same.")],
        "Why?",
        [o("Mass is the amount of matter in her, which does not change.", True, sup="It's the same"),
         o("W = m × g, so a smaller weight means a smaller mass.", why="Her weight is smaller because g is smaller, not because her mass has changed.", sup="It decreases"),
         o("Weight and mass are two names for the same thing.", why="Weight is a force, in N; mass is the amount of matter, in kg. They are different.", sup="It decreases"),
         o("W = m × g, so with a smaller g her mass must be larger.", why="Her weight falls by the same factor as g, so her mass is unchanged.", sup="It increases")],
        "Mass is the amount of matter and is the same everywhere. Weight = m × g, so it is smaller where g is smaller.",
        ["mass", "weight"], not_with=["S9-05", "S9-19", "S9-64"])

spot("S9-09", "P1.18", 2, "An apple has a mass of 150 g. On Earth, g = 10 N/kg. A student calculates its weight.",
     ["W = m × g", "= 150 × 10", "= 1500 N"], 1,
     [o("= 0.15 × 10", True),
      o("= 1.5 × 10", why="150 g ÷ 1000 = 0.15 kg, not 1.5 kg."),
      o("= 0.15 ÷ 10", why="W = m × g, so multiply. The mass in kg is right."),
      o("= 1.5 ÷ 10", why="Two slips: 150 g is 0.15 kg, and W = m × g, so multiply.")],
     "Mass must be in kg: 150 g = 0.15 kg.\nW = m × g\nW = 0.15 × 10\nW = 1.5 N\nA sense check: an apple can't weigh 1500 N.",
     ["weight", "mass"], carried=[2])

spot("S9-10", "P1.18", 2, "A rock weighs 74 N on Mars, where g = 3.7 N/kg. A student calculates its mass.",
     ["W = m × g", "74 = m × 3.7", "m = 74 × 3.7", "m = 273.8 kg"], 2,
     [o("m = 74 ÷ 3.7", True),
      o("m = 3.7 ÷ 74", why="That is upside down. Divide both sides of 74 = m × 3.7 by 3.7, so the 74 goes on top."),
      o("m = 74 − 3.7", why="m is multiplied by 3.7, so undo it by dividing by 3.7, not subtracting."),
      o("m = 3.7 − 74", why="Two slips: undo a multiplication by dividing, and the weight, 74 N, goes on top.")],
     "Divide both sides by 3.7.\nW = m × g\n74 = m × 3.7\nm = 74 ÷ 3.7\nm = 20 kg", ["mass", "rearranging"], carried=[3])

spot("S9-11", "P1.18", 2, "An astronaut has a mass of 75 kg. On the Moon, g = 1.6 N/kg. A student calculates her weight on the Moon.",
     ["W = m × g", "= 75 × 10", "= 750 N"], 1,
     [o("= 75 × 1.6", True),
      o("= 75 ÷ 1.6", why="W = m × g, so multiply. 1.6 N/kg is the right g."),
      o("= 750 × 1.6", why="750 N is her weight on Earth, not her mass. Use the mass, 75 kg."),
      o("= 750 ÷ 1.6", why="Use her mass (75 kg), not her Earth weight, and multiply by g: W = m × g.")],
     "Use the g for where she is, the Moon.\nW = m × g\nW = 75 × 1.6\nW = 120 N", ["weight", "gravitational field strength"], carried=[2])

mcq("S9-12", "P1.18", 1, "A student writes: 'The weight of my bag is 5 kg.' What is wrong with this?",
    [o("Weight is a force, so it is measured in newtons.", True),
     o("Weight should be given in grams, not in kilograms.", why="Grams and kilograms are both units of mass. Weight is a force, in newtons."),
     o("Weight is measured in N/kg, the same unit as g.", why="N/kg is the unit of gravitational field strength. Weight is a force, in newtons."),
     o("Nothing: weight and mass are the same thing.", why="Mass is the amount of matter, in kg. Weight is the force due to gravity on it, in N.")],
    "5 kg is the mass of the bag. Its weight is a force. On Earth:\nW = m × g\nW = 5 × 10\nW = 50 N",
    ["weight", "mass", "newton"])

typed("S9-13", "P1.18", 1, "What name is given to the downward force on an object caused by the Earth's gravitational field?", "One word or a short phrase",
      ["weight", "its weight", "weight force", "the weight of the object", "gravitational force", "force of gravity", "gravitational pull",
       "pull of gravity", "weight (gravitational force)", "weight W", "weights", "force due to gravity", "the force due to gravity",
       "gravity force", "gravitational attraction", "gravitational force of attraction", "weight in newtons", "weight (N)", "weight W in N",
       "earth's pull", "the earth's pull", "pull of the earth", "pull of earth", "earth's gravitational pull", "gravitational pull of the earth",
       "the pull of the earth's gravity", "earth's pull on it"],
      ["gravity", "W", "earth's gravity", "gravity of the earth", "mass", "g", "gravitational field strength", "reaction", "normal reaction", "friction", "upthrust", "air resistance", "tension",
       "drag", "thrust"],
      ["Weight", "wieght", "weigth", "its weight", "the weight", "gravitational force", "force of gravity", "weight force", "weight (W)",
       "force due to gravity", "the force due to gravity", "gravity force", "gravitational attraction", "weight, in newtons", "weight (N)",
       "weight W in N", "the gravitational force on it", "its weight, which pulls it down", "the pull of the Earth's gravity",
       "earth's pull", "the Earth's pull", "pull of the Earth", "earths pull on it", "Earth's gravitational pull"],
      ["gravity", "mass", "gravitational field strength", "upthrust", "tension", "the mass", "its mass", "gravitational field",
       "not weight", "mass times gravity", "field strength", "W", "earth's gravity"],
      "The force on an object due to gravity is its weight, measured in newtons. Examiners don't accept 'gravity' as the name of the force.",
      ["weight"],
      rw={"gravity": "Examiners don't accept 'gravity' as the name of a force. The force is called weight.",
          "W": "W is the symbol. Give the name of the force: weight.",
          "earth's gravity": "Name the force: weight. 'Gravity' on its own isn't credited.",
          "gravity of the earth": "Name the force: weight. 'Gravity' on its own isn't credited.",
          "mass": "Mass is the amount of matter, in kg, not a force. The force is weight, in N.",
          "g": "g is the gravitational field strength, in N/kg. The force on the object is its weight.",
          "gravitational field strength": "That is g, the force on each kilogram. The force on the whole object is its weight.",
          "reaction": "The reaction force from a surface pushes up. The downward force due to gravity is weight.",
          "normal reaction": "The normal reaction pushes up from a surface. The downward force due to gravity is weight.",
          "friction": "Friction opposes motion along a surface. The downward force due to gravity is weight.",
          "upthrust": "Upthrust pushes up from a liquid or gas. The downward force due to gravity is weight.",
          "air resistance": "Air resistance opposes motion through the air. The downward force due to gravity is weight.",
          "tension": "Tension is the pull in a rope or cable. The downward force due to gravity is weight.",
          "drag": "Drag opposes motion through a fluid. The downward force due to gravity is weight.",
          "thrust": "Thrust is a pushing force, for example from an engine. The downward force due to gravity is weight."},
      accept_if=[["weight"], ["force", "gravity"], ["gravitational", "force"], ["gravitational", "attraction"], ["gravitational", "pull"],
                 ["pull", "gravity"], ["pull", "earth"]],
      reject_words=["mass", "field", "strength", "not", "reaction", "upthrust", "upward", "upwards", "tension", "normal"])

v = []
for th, pron, We, place, g in [("An astronaut", "she", 650, "the Moon", 1.6), ("A rover", "it", 1500, "Mars", 3.7), ("A toolbox", "it", 300, "Mars", 3.7),
                               ("A rock sample", "it", 40, "the Moon", 1.6), ("A lander", "it", 1200, "Mars", 3.7), ("A camera", "it", 15, "the Moon", 1.6)]:
    v.append({"thing": th, "pron": pron, "We": _nf(We), "W": We, "place": place, "g": g, "answer": _r(We / 10 * g), "ms": nf(We / 10), "ans": nf(We / 10 * g)})
numeric("S9-14", "P1.18", 3,
        "{thing} weighs {We} N on Earth, where g = 10 N/kg. What does {pron} weigh on {place}, where g = {g} N/kg?", "N", v,
        "Find the mass first, from the weight on Earth. The mass is the same everywhere.\nW = m × g\n{We} = m × 10\nm = {We} ÷ 10\nm = {ms} kg\nThen the weight on {place}:\nW = m × g\nW = {ms} × {g}\nW = {ans} N",
        ["weight", "mass", "gravitational field strength"], wrong_from=["W*g", "W/g", "W", "W/10"])

mcq("S9-15", "P1.18", 2, "Which is the best estimate of the weight of an adult on Earth?",
    [o("700 N", True),
     o("70 N", why="That is the weight of a 7 kg mass, like a small baby. An adult's mass is about 70 kg, so the weight is about 70 × 10 = 700 N."),
     o("7000 N", why="That is the weight of a 700 kg mass, like a small car. An adult's weight is about 70 × 10 = 700 N."),
     o("70 kg", why="That is a typical adult mass, not a weight. Weight is a force, in newtons: 70 × 10 = 700 N.")],
    "A typical adult mass is about 70 kg, so the weight on Earth is about 70 × 10 = 700 N.",
    ["weight", "mass"])

mcq("S9-16", "P1.18", 1, "A box has a mass of 6 kg. A bag has a mass of 3 kg. Both are on Earth. How does the box's weight compare with the bag's?",
    [o("The box's weight is twice the bag's.", True),
     o("The box's weight is three times the bag's.", why="6 − 3 = 3 is the difference in mass, not how many times bigger it is. 6 kg is twice 3 kg, so the weight is twice as big."),
     o("The box's weight is four times the bag's.", why="W = m × g. Weight is proportional to mass, not to mass squared: twice the mass, twice the weight."),
     o("The box's weight is the same as the bag's.", why="g is the same for both, but the masses aren't. W = m × g, so the box's weight is twice the bag's.")],
    "W = m × g. In the same place g is the same, so weight is proportional to mass.",
    ["weight", "mass"])

v = []
for T in [12000, 4500, 25000, 8400, 650, 30000]:
    v.append({"T": T, "Ts": _nf(T), "answer": _r(T / 10), "ans": nf(T / 10)})
numeric("S9-17", "P1.18", 3,
        "A crane lifts a load at a constant speed. The tension in the cable is {Ts} N. Take g = 10 N/kg and ignore air resistance. What is the mass of the load?",
        "kg", v,
        "At a constant speed the forces balance, so the weight equals the tension, {Ts} N.\nW = m × g\n{Ts} = m × 10\nm = {Ts} ÷ 10\nm = {ans} kg",
        ["weight", "mass", "balanced forces"], wrong_from=["T*10", "T"])

mcq("S9-18", "P1.18", 2, "On Earth, g = 10 N/kg. What does this mean?",
    [o("Each kilogram of mass has a weight of 10 N.", True),
     o("Each kilogram of mass falls 10 m every second.", why="g is not a distance per second. It is the force due to gravity on each kilogram: 10 N."),
     o("Every object has a weight of 10 N.", why="Weight depends on mass: W = m × g. A 3 kg object weighs 30 N. It is each kilogram that has a weight of 10 N."),
     o("Every object falls 10 m every second.", why="g is not a distance per second, and it isn't about whole objects. It is the force due to gravity on each kilogram: 10 N.")],
    "N/kg means newtons per kilogram: on Earth, each kilogram has a weight of 10 N.",
    ["gravitational field strength"])

multi("S9-19", "P1.18", 2,
      "An object is taken from the Earth to the Moon. Which of these are different on the Moon? Choose all that apply.",
      [o("The weight of the object", True),
       o("The value of g where it is", True),
       o("The mass of the object", why="Mass is the amount of matter. Moving the object doesn't change it."),
       o("The volume of the object", why="Moving the object doesn't change its size, so its volume is the same."),
       o("The density of the object", why="Density = mass ÷ volume. Neither changes, so the density is the same.")],
      "g is smaller on the Moon, so the weight (W = m × g) is smaller. The mass, the amount of matter, is the same everywhere, and so are the volume and density.",
      ["weight", "mass", "gravitational field strength"], not_with=["S9-05", "S9-08", "S9-64", "S9-06"])

mcq("S9-20", "P1.18", 2, "A ball of mass 0.4 kg floats at rest on water. Take g = 10 N/kg. What is the upthrust on the ball?",
    [o("4 N", True),
     o("0.4 N", why="0.4 kg is the mass. The upthrust balances the weight: 0.4 × 10 = 4 N."),
     o("0 N", why="The ball still has weight while it floats, so something must hold it up: the upthrust, equal to its weight."),
     o("40 N", why="The weight is 0.4 × 10 = 4 N, not 40 N. The upthrust equals the weight.")],
    "At rest the forces balance, so the upthrust equals the weight.\nW = m × g\nW = 0.4 × 10\nW = 4 N",
    ["weight", "upthrust"])

# =====================================================================
# Spot the error PRACTICE sets (never in a Star check)
# =====================================================================
# S7
spot("S7-61", "P1.15", 1, "Two students push a box to the right with forces of 40 N and 35 N. Friction of 25 N acts to the left. A student works out the resultant force.",
     ["Resultant force = 40 + 35 + 25", "= 100 N", "The resultant force acts to the right."], 0,
     [o("Resultant force = 40 + 35 − 25", True),
      o("Resultant force = 40 − 35 − 25", why="Both pushes act to the right, so add them. Only the friction acts the other way: take that away."),
      o("Resultant force = 40 − 35 + 25", why="That has the directions mixed up. The two pushes act to the right, so add them; take away the friction."),
      o("Resultant force = 40 + 35", why="That leaves out the friction. It acts to the left, against the pushes, so take it away: 75 − 25 = 50 N.")],
     "Add the forces to the right and take away the force to the left: 40 + 35 − 25 = 50 N, to the right.", ["resultant force"],
     carried=[1], practice=True)

spot("S7-62", "P1.15", 1, "A student describes the forces on a box.",
     ["The box is at rest on the floor.", "So there are no forces acting on the box.", "So the resultant force on the box is zero."], 1,
     [o("So its weight is balanced by the normal reaction.", True),
      o("So its weight is larger than the normal reaction.", why="Then there would be a resultant force downwards and the box would move down. At rest, the forces are equal."),
      o("So its mass is balanced by the normal reaction.", why="Mass is the amount of matter, not a force, so it can't be balanced by a force. The normal reaction balances the weight."),
      o("So its mass is larger than the normal reaction.", why="Mass is in kg and a force is in N, so they can't be compared. At rest, the weight and the normal reaction are equal.")],
     "Forces still act on an object at rest: its weight (down) and the normal reaction from the floor (up). They are balanced, so the resultant is zero.",
     ["balanced forces", "weight"], practice=True, not_with=["S7-16"])

spot("S7-63", "P1.15", 2, "A car is moving forwards. A student works out the resultant force on it and what happens next.",
     ["The driving force is 400 N forwards.", "The resistive forces total 650 N backwards.", "So the resultant force is 1050 N backwards.",
      "So the car slows down."], 2,
     [o("So the resultant force is 250 N backwards.", True),
      o("So the resultant force is 250 N forwards.", why="650 − 400 = 250 N is right, but the larger force sets the direction. The resistive forces are larger, so the resultant is backwards."),
      o("So the resultant force is 1050 N forwards.", why="The forces act in opposite directions, so subtract them: 650 − 400 = 250 N. The car moving forwards doesn't make the resultant forwards."),
      o("So the resultant force is 650 N backwards.", why="The larger force sets the direction, but the other force still counts: 650 − 400 = 250 N.")],
     "The forces act in opposite directions, so subtract: 650 − 400 = 250 N. The larger force is backwards, so the resultant is 250 N backwards, against the motion: the car slows down.",
     ["resultant force", "direction"], practice=True, not_with=["S7-12", "S7-26"])

spot("S7-64", "P1.15", 1, "A lamp of mass 2 kg hangs at rest from a cable. On Earth, g = 10 N/kg. A student describes the forces on the lamp.",
     ["The lamp is at rest.", "So the resultant force on the lamp is zero.", "Its weight pulls the lamp downwards with a force of 2 N.",
      "So the cable pulls the lamp upwards with a force of 2 N."], 2,
     [o("Its weight pulls the lamp downwards with a force of 20 N.", True),
      o("Its mass pulls the lamp downwards with a force of 20 N.", why="Mass is the amount of matter, not a force. The force is the weight, 2 × 10 = 20 N."),
      o("Its weight pulls the lamp downwards with a force of 2 kg.", why="2 kg is the mass. A force is measured in newtons: the weight is 2 × 10 = 20 N."),
      o("Its mass pulls the lamp downwards with a force of 2 kg.", why="Mass isn't a force, and forces are measured in newtons. The weight is 2 × 10 = 20 N.")],
     "W = m × g\nW = 2 × 10\nW = 20 N, downwards\nThe cable balances it with 20 N upwards.", ["weight", "tension"],
     carried=[3], practice=True, not_with=["S7-05"])

# S8
spot("S8-61", "P1.17", 2, "A toy car of mass 250 g has a resultant force of 0.75 N on it. A student calculates its acceleration.",
     ["F = m × a", "0.75 = 250 × a", "a = 0.75 ÷ 250", "a = 0.003 m/s²"], 1,
     [o("0.75 = 0.25 × a", True),
      o("0.75 = 2.5 × a", why="250 g ÷ 1000 = 0.25 kg, not 2.5 kg."),
      o("0.25 = 0.75 × a", why="That swaps the force and the mass. In F = m × a the force, 0.75 N, is on its own. The mass in kg is right."),
      o("2.5 = 0.75 × a", why="Two slips: the force goes on its own, as in F = m × a, and 250 g is 0.25 kg.")],
     "Mass in kg: 250 g = 0.25 kg.\nF = m × a\n0.75 = 0.25 × a\na = 0.75 ÷ 0.25\na = 3 m/s²", ["acceleration", "mass"], carried=[2, 3], practice=True)

spot("S8-62", "P1.17", 2, "A resultant force of 1500 N gives a motorbike an acceleration of 6 m/s². A student calculates its mass.",
     ["F = m × a", "1500 = m × 6", "m = 1500 × 6", "m = 9000 kg"], 2,
     [o("m = 1500 ÷ 6", True),
      o("m = 6 ÷ 1500", why="That is upside down. Divide both sides of 1500 = m × 6 by 6, so the 1500 goes on top."),
      o("m = 1500 − 6", why="m is multiplied by 6, so undo it by dividing by 6, not subtracting."),
      o("m = 1500 ÷ 10", why="That divides by g = 10 N/kg, as if 1500 N were a weight. The acceleration here is 6 m/s², so divide by 6.")],
     "Divide both sides by 6.\nF = m × a\n1500 = m × 6\nm = 1500 ÷ 6\nm = 250 kg", ["mass", "rearranging"], carried=[3], practice=True)

spot("S8-63", "P1.17", 1, "A resultant force of 12 N acts on a trolley of mass 4 kg. A student calculates its acceleration.",
     ["F = m × a", "12 = 4 × a", "a = 12 ÷ 4", "a = 3 N"], 3,
     [o("a = 3 m/s²", True),
      o("a = 3 m/s", why="m/s is the unit of speed or velocity. Acceleration is the change in velocity each second, in m/s²."),
      o("a = 0.33 m/s²", why="That is 4 ÷ 12, mass ÷ force. The division 12 ÷ 4 = 3 was right: only the unit was wrong."),
      o("a = 0.33 m/s", why="Two slips: 12 ÷ 4 = 3, not 0.33, and acceleration is in m/s², not m/s.")],
     "Acceleration is measured in m/s²: a = 3 m/s².", ["acceleration", "m/s²"], practice=True)

spot("S8-64", "P1.17", 2, "A car of mass 1000 kg has a driving force of 2000 N. Resistive forces of 500 N act on it. A student calculates its acceleration.",
     ["F = m × a", "2000 = 1000 × a", "a = 2000 ÷ 1000", "a = 2 m/s²"], 1,
     [o("2000 − 500 = 1000 × a", True),
      o("2000 + 500 = 1000 × a", why="The resistive forces act backwards, against the driving force, so subtract them."),
      o("2000 = (1000 − 500) × a", why="The 500 N is a force, so it comes off the driving force, not the mass."),
      o("2000 = (1000 + 500) × a", why="The 500 N is a force, not a mass. Subtract it from the driving force.")],
     "F in F = m × a is the resultant force.\nF = 2000 − 500\nF = 1500 N\n1500 = 1000 × a\na = 1500 ÷ 1000\na = 1.5 m/s²",
     ["resultant force", "acceleration"], carried=[2, 3], practice=True)

# S9
spot("S9-61", "P1.18", 2, "A coin has a mass of 5 g. On Earth, g = 10 N/kg. A student gives its weight in mN.",
     ["m = 5 ÷ 1000", "= 0.005 kg", "W = m × g", "= 0.005 × 10", "= 0.05 N", "= 5 mN"], 5,
     [o("= 50 mN", True),
      o("= 0.5 mN", why="1 N is 1000 mN, so multiply by 1000: 0.05 × 1000 = 50 mN."),
      o("= 500 mN", why="0.05 × 1000 = 50, not 500."),
      o("= 0.000 05 mN", why="That divides by 1000. There are 1000 mN in 1 N, so multiply: 0.05 × 1000 = 50 mN.")],
     "1 N is 1000 mN, so 0.05 N = 50 mN.", ["weight", "millinewton"], practice=True)

spot("S9-62", "P1.18", 1, "A climber has a mass of 60 kg. On Earth, g = 10 N/kg. A student calculates the climber's weight.",
     ["W = m × g", "= 60 × 10", "= 600 kg"], 2,
     [o("= 600 N", True),
      o("= 600 N/kg", why="N/kg is the unit of gravitational field strength. Weight is a force, in N."),
      o("= 60 N", why="60 × 10 = 600, so the number 600 was right. Only the unit was wrong: weight is a force, in N."),
      o("= 60 N/kg", why="Two slips: 60 × 10 = 600, and N/kg is the unit of g. Weight is a force, in N.")],
     "Weight is a force, measured in newtons: 600 N.", ["weight", "newton"], practice=True)

spot("S9-63", "P1.18", 2, "A toolbox weighs 200 N on Earth, where g = 10 N/kg. A student calculates its weight on Mars, where g = 3.7 N/kg.",
     ["W = m × g", "200 = m × 10", "m = 200 ÷ 10", "m = 20 kg", "Weight on Mars = 200 × 3.7", "= 740 N"], 4,
     [o("Weight on Mars = 20 × 3.7", True),
      o("Weight on Mars = 20 ÷ 3.7", why="W = m × g, so multiply the mass by g. Using the mass, 20 kg, was right."),
      o("Weight on Mars = 200 ÷ 3.7", why="Two slips: 200 N is the weight on Earth, not the mass, and W = m × g, so multiply."),
      o("Weight on Mars = 200 ÷ 10", why="That works out the mass again (20 kg), not the weight. Use W = m × g with g on Mars: 20 × 3.7.")],
     "The mass is the same everywhere: 20 kg. On Mars:\nW = m × g\nW = 20 × 3.7\nW = 74 N", ["weight", "mass", "gravitational field strength"],
     carried=[5], practice=True)

spot("S9-64", "P1.18", 1, "A student writes about an astronaut.",
     ["An astronaut travels from the Earth to the Moon.", "The gravitational field strength on the Moon is smaller than on Earth.",
      "So her weight on the Moon is smaller than on Earth.", "Her mass on the Moon is smaller as well."], 3,
     [o("Her mass on the Moon is the same as on Earth.", True),
      o("Her mass on the Moon is larger than on Earth.", why="Mass is the amount of matter. It doesn't depend on where she is."),
      o("Her mass on the Moon is zero.", why="She still has all her matter on the Moon, so her mass hasn't changed."),
      o("Her mass on the Moon is a sixth of her mass on Earth.", why="Her weight is about a sixth, because g is smaller. Her mass is the same.")],
     "Weight depends on g; mass doesn't. Her mass is the same everywhere.", ["mass", "weight"], practice=True,
     not_with=["S9-05", "S9-08", "S9-19", "S9-06"])
