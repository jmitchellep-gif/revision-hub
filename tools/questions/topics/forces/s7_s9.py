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
    v.append({"_b": b, "desc": desc, "answer": _r(ans), "S": _r(sum(abs(f) for f in forces)),
              "P": _r(abs(forces[0] + forces[1])) if len(forces) > 2 else _r(ans),
              "K": _r(abs(sum(raw))) if raw else _r(ans)})
numeric("S7-01", "P1.15", 1, "{desc} What is the size of the resultant force?", "N", v,
        "Add the forces acting in the same direction. Take away the forces acting in the opposite direction. Change kN to N first (1 kN = 1000 N).",
        ["resultant force"], wrong_from=["S", "P", "K"])
_split_by("S7-01", notes=("two forces", "three forces", "some forces in kN"), levels=(1, 2, 3))

cols("S7-02", "P1.15", 2,
     "Three forces act on a boat along a straight line: 900 N east from its engine, 650 N west from water drag and 150 N west from the wind. Choose one answer in each column.",
     [("Size of the resultant force", [o("100 N", True),
                                       o("250 N", why="That leaves out the wind. Both westward forces count: 650 + 150 = 800 N west, so 900 − 800 = 100 N."),
                                       o("1700 N", why="That adds all three forces. Forces in opposite directions are taken away: 900 − (650 + 150) = 100 N.")]),
      ("Direction of the resultant force", [o("East", True),
                                            o("West", why="The westward forces add up to 800 N, less than the 900 N east, so the resultant is east."),
                                            o("None: the forces balance", why="800 N west and 900 N east don't balance. There is 100 N left over, to the east.")])],
     "West: 650 + 150 = 800 N. East: 900 N. Resultant = 900 − 800 = 100 N east, the direction of the larger total.",
     ["resultant force", "direction"])

twotier("S7-03", "P1.15", 2,
        "A cyclist rides along a flat, straight road at a constant speed. The forward force from her pedalling is 120 N.",
        "What is the total backward force on the cyclist?",
        [o("120 N", True),
         o("Less than 120 N", why="Then there would be a resultant force forwards and she would speed up. Her speed is constant, so the forces balance."),
         o("More than 120 N", why="Then there would be a resultant force backwards and she would slow down. Her speed is constant, so the forces balance.")],
        "Why?",
        [o("Her speed is constant, so the resultant force is zero.", True, sup="120 N"),
         o("A resultant forward force is needed to keep her moving.", why="A resultant force changes the speed. Moving at a steady speed needs no resultant force at all.", sup="Less than 120 N"),
         o("She moves forwards, so the forward force must be larger.", why="The direction she moves doesn't decide which force is larger. A larger forward force would make her speed up.", sup="Less than 120 N"),
         o("Air resistance grows with speed until it is the larger force.", why="Air resistance grows until it equals the forward force, not beyond. If it were larger she would slow down.", sup="More than 120 N")],
        "Constant speed in a straight line means the resultant force is zero: the forces are balanced, so the backward forces total 120 N.",
        ["resultant force", "balanced forces", "constant speed"], not_with=["S7-17"])

multi("S7-04", "P1.15", 2,
      "The resultant force on an object is zero. Which of these could describe its motion? Choose all that apply.",
      [o("It is not moving at all.", True),
       o("It moves at a constant speed in a straight line.", True),
       o("It gets faster and faster.", why="Speeding up needs a resultant force in the direction of motion."),
       o("It is slowing down.", why="Slowing down needs a resultant force acting against the motion."),
       o("It goes round a bend at a constant speed.", why="Changing direction needs a resultant force too, even if the speed stays the same.")],
      "Zero resultant force: an object at rest stays at rest, and a moving object keeps the same speed in the same direction. Any change of speed or direction needs a resultant force.",
      ["resultant force", "balanced forces"])

cols("S7-05", "P1.15", 1,
     "A lamp hangs at rest from a cable. The weight of the lamp is 30 N. Choose one answer in each column.",
     [("Size of the force from the cable", [o("30 N", True),
                                            o("60 N", why="The cable only has to balance the weight. 60 N up and 30 N down would give a resultant force upwards."),
                                            o("0 N", why="With no upward force the lamp would fall. The cable pulls up with a force equal to the weight.")]),
      ("Direction of the force from the cable", [o("Upwards", True),
                                                 o("Downwards", why="The weight already acts downwards. The cable must pull the other way to balance it."),
                                                 o("North", why="North is a direction along the ground on a map, not up. Examiners don't accept it: say upwards.")])],
     "The lamp is at rest, so the resultant force is zero. The tension in the cable is 30 N upwards, equal and opposite to the 30 N weight.",
     ["tension", "weight", "balanced forces"])

v = []
for th, rope, T, W in [("A lift", "cable", 9000, 8000), ("A crane's load", "cable", 4500, 4000), ("A bucket of water", "rope", 150, 120),
                       ("A climber", "rope", 900, 750), ("A lift", "cable", 12000, 10500), ("A crate", "rope", 2600, 2400)]:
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
    v.append({"Ts": _nf(T), "Ws": _nf(W), "Ds": _nf(D), "T": T, "W": W, "D": D, "answer": _r(T - W - D)})
numeric("S7-07", "P1.15", 2,
        "A rocket is rising during its launch. Its engine gives an upward thrust of {Ts} N. Its weight is {Ws} N and air resistance on it is {Ds} N. What is the size of the resultant force on the rocket?",
        "N", v,
        "Thrust acts upwards. Weight acts downwards, and so does air resistance on a rising rocket. Resultant = thrust − (weight + air resistance).",
        ["resultant force", "thrust", "weight"], wrong_from=["T+W+D", "T-W", "T-D", "T-W+D"])

v = []
for th, F, R in [("box", 85, 30), ("sledge", 120, 45), ("trolley", 40, 16), ("crate", 300, 120), ("wardrobe", 450, 90), ("cart", 64, 28)]:
    v.append({"thing": th, "F": F, "R": R, "answer": F - R})
numeric("S7-08", "P1.15", 2,
        "A {thing} is pushed with a force of {F} N to the right. Friction acts to the left. The resultant force is {R} N to the right. What is the size of the friction force?",
        "N", v,
        "Resultant = push − friction, so friction = push − resultant.",
        ["resultant force", "friction"], wrong_from=["F+R", "R"])

spot("S7-09", "P1.15", 2,
     "A car has a driving force of 2500 N. Air resistance of 600 N and friction of 400 N both act backwards. A student works out the resultant force.",
     ["Backward forces = 600 + 400", "= 1000 N", "Resultant force = 2500 + 1000", "= 3500 N"], 2,
     [o("Resultant force = 2500 − 1000", True),
      o("Resultant force = 2500 − 600", why="That leaves out the friction. Use the total backward force, 1000 N."),
      o("Resultant force = 2500 + 600", why="Forces in opposite directions are subtracted, not added, and the friction is missing too."),
      o("Resultant force = 2500 − 400", why="That leaves out the air resistance. Use the total backward force, 1000 N.")],
     "Forces in opposite directions are subtracted: 2500 − 1000 = 1500 N forwards.", ["resultant force"], carried=[3])

typed("S7-10", "P1.15", 1,
      "What is the name of the single force that has the same effect as all the forces acting on an object together?", "One or two words",
      ["resultant force", "resultant", "resultant forces", "net force", "overall force", "resultant net force", "net resultant force",
       "overall resultant force", "the resultant", "a resultant force"],
      ["total force", "unbalanced force", "balanced force", "weight", "friction", "reaction force", "driving force", "force", "equilibrium", "thrust"],
      ["Resultant force", "resultent force", "resultant", "the resultant force", "net force", "Net Force", "overall force", "resultant forse",
       "resultant force (net force)", "the net force"],
      ["total force", "balanced force", "weight", "driving force", "thrust", "gravity"],
      "The resultant force is the one force that would have the same effect as all the forces on the object together.",
      ["resultant force"],
      rw={"total force": "'Total' sounds like adding all the sizes, which is wrong when forces act in opposite directions. Say resultant force.",
          "unbalanced force": "The forces are unbalanced when there is a resultant force. The name of the single force is the resultant force.",
          "balanced force": "Balanced forces have no resultant at all. The single force that replaces them all is the resultant force.",
          "weight": "Weight is just one of the forces: the pull of gravity. The single force that replaces them all is the resultant force.",
          "friction": "Friction is just one of the forces. The single force that replaces them all is the resultant force.",
          "reaction force": "That is just one of the forces. The single force that replaces them all is the resultant force.",
          "driving force": "That is just one of the forces. The single force that replaces them all is the resultant force.",
          "thrust": "Thrust is just one of the forces. The single force that replaces them all is the resultant force.",
          "force": "Which force? It has a special name: the resultant force.",
          "equilibrium": "Equilibrium describes balanced forces. The single force that replaces them all is the resultant force."},
      accept_if=[["resultant"], ["net", "force"], ["overall", "force"]], reject_words=["not", "total"])

cols("S7-11", "P1.15", 1,
     "A boat floats at rest on a lake. Its weight is 5000 N. Choose one answer in each column.",
     [("Upthrust from the water", [o("5000 N upwards", True),
                                   o("5000 N downwards", why="Upthrust pushes up from the water. A downward force could not hold the boat up against its weight."),
                                   o("0 N", why="Forces still act on an object at rest. Without an upward force the boat would sink.")]),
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
        "Resultant force = 2600 − 2000 = 600 N backwards. A resultant force against the motion slows the car down.",
        ["resultant force", "driving force"])

mcq("S7-13", "P1.15", 2,
    "Four forces act on a car on a flat road: a driving force of 2400 N forwards, air resistance of 1600 N backwards, its weight of 8000 N downwards and an upward force of 8000 N from the road. What is the resultant force on the car?",
    [o("800 N forwards", True),
     o("4000 N forwards", why="That adds the driving force and the air resistance. They act in opposite directions, so subtract: 2400 − 1600 = 800 N."),
     o("20 000 N forwards", why="That adds all four forces. The vertical forces cancel, and the horizontal ones act in opposite directions."),
     o("0 N", why="Only the up and down forces balance. Forwards and backwards, 2400 N is larger than 1600 N, so there is a resultant.")],
    "The weight and the upward force from the road cancel. Forwards: 2400 − 1600 = 800 N.",
    ["resultant force", "weight"])

cols("S7-14", "P1.15", 1,
     "In a tug of war, team A pulls the rope to the left with a force of 1200 N. Team B pulls it to the right with a force of 1150 N. The rope starts at rest. Choose one answer in each column.",
     [("Size of the resultant force on the rope", [o("50 N", True),
                                                   o("2350 N", why="That adds the two pulls. They act in opposite directions, so subtract them: 1200 − 1150 = 50 N."),
                                                   o("0 N", why="The pulls are not equal, so they don't cancel: 1200 − 1150 = 50 N.")]),
      ("How the rope starts to move", [o("To the left", True),
                                       o("To the right", why="Team A's pull is the larger one, so the resultant force, and the movement, is towards team A."),
                                       o("It stays still", why="There is a resultant force of 50 N to the left, so the rope starts to move that way.")])],
     "1200 N left and 1150 N right give a resultant of 50 N to the left, so the rope starts to move to the left, towards team A.",
     ["resultant force"])

mcq("S7-15", "P1.15", 2, "Which pair of forces, acting along the same line, has a resultant of 20 N to the right?",
    [o("50 N to the right and 30 N to the left", True),
     o("30 N to the right and 50 N to the left", why="The larger force acts to the left, so the resultant is 20 N to the left."),
     o("50 N to the right and 30 N to the right", why="Both act to the right, so they add: 80 N to the right."),
     o("30 N to the left and 50 N to the left", why="Both act to the left, so they add: 80 N to the left.")],
    "Opposite directions: subtract, and the resultant acts in the direction of the larger force. Same direction: add.",
    ["resultant force", "direction"])

mcq("S7-16", "P1.15", 1, "A ball rests on the ground. Which describes the forces acting on it?",
    [o("Two forces act: equal in size, opposite in direction.", True),
     o("No forces act, because the ball is not moving.", why="Forces still act on an object at rest. Its weight pulls down and the ground pushes up."),
     o("One force acts: its weight, pulling it downwards.", why="If only the weight acted, the ball would accelerate downwards. The ground pushes up with an equal force."),
     o("Two forces act: the downward one is the larger.", why="Then there would be a resultant force downwards and the ball would move down. At rest, the forces are equal.")],
    "At rest, the resultant force is zero: the weight (down) and the upward force from the ground are equal and opposite.",
    ["weight", "balanced forces"])

typed("S7-17", "P1.15", 1,
      "A car travels at a constant speed along a straight, flat road. What is the resultant force on the car?", "A number, a word or a short phrase",
      ["0", "0 N", "zero", "0 newtons", "zero newtons", "zero N", "none", "no resultant force", "there is no resultant force", "it is zero",
       "nothing", "no force", "it is 0 N", "the resultant force is zero", "resultant force is zero", "0 because the forces are balanced",
       "zero because the forces are balanced", "zero, the forces balance", "nil"],
      ["forwards", "forward", "driving force", "the driving force", "friction", "weight", "air resistance",
       "it is forwards", "it is moving forwards", "backwards"],
      ["0", "0 N", "0N", "zero", "Zero N", "zero newtons", "none", "no resultant force", "the resultant force is zero", "nothing",
       "the forces are balanced", "balanced", "it's balanced so zero", "forces cancel out", "they cancel", "zero, balanced forces", "0 (balanced)"],
      ["forwards", "driving force", "unbalanced", "the forces are unbalanced", "not zero", "it is not balanced", "1 N", "10 N", "air resistance"],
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
          "backwards": "A backward resultant force would slow the car down. At a constant speed the resultant is zero."},
      accept_if=[["zero"], ["0"], ["balanced"], ["balance"], ["no", "resultant"], ["none"], ["nothing"], ["cancel"]],
      reject_words=["not", "unbalanced", "isnt", "forwards", "forward", "backwards"], not_with=["S7-03"])

twotier("S7-18", "P1.15", 2,
        "A space probe moves in a straight line far from any planet or star. Its engine is switched off. No forces act on it.",
        "What happens to its speed?",
        [o("It stays the same", True),
         o("It gradually decreases", why="Nothing acts on the probe to slow it down. With no resultant force its speed doesn't change."),
         o("It gradually increases", why="Speeding up needs a resultant force in the direction of motion, and there is none.")],
        "Why?",
        [o("With no resultant force, its velocity does not change.", True, sup="It stays the same"),
         o("With no force pushing it, it gradually slows down.", why="A moving object needs no force to keep moving. Only a resultant force against the motion slows it.", sup="It gradually decreases"),
         o("It no longer has its engine force, so it soon stops.", why="A force is needed to change the speed, not to keep it. With no force at all, nothing stops it.", sup="It gradually decreases"),
         o("Nothing slows it down, so it keeps getting faster.", why="Getting faster needs a resultant force forwards. With no force at all, the speed stays the same.", sup="It gradually increases")],
        "A resultant force is needed to change speed or direction, not to keep moving. With no resultant force the probe carries on at the same speed in a straight line.",
        ["resultant force", "velocity"])

spot("S7-19", "P1.15", 2, "A student explains the forces on a lorry.",
     ["The lorry moves forwards at a constant speed.",
      "So the driving force is bigger than the resistive forces.",
      "So the resultant force on the lorry is forwards."], 1,
     [o("So the driving force is equal to the resistive forces.", True),
      o("So the driving force is smaller than the resistive forces.", why="Then the resultant would be backwards and the lorry would slow down."),
      o("So the driving force is equal to the weight of the lorry.", why="The weight acts downwards, at right angles to the driving force. Compare forces along the same line: forwards and backwards."),
      o("So the driving force is smaller than the weight of the lorry.", why="The weight acts downwards, so it isn't compared with the driving force. At a constant speed, the driving force equals the resistive forces.")],
     "Constant speed means the forces are balanced. The driving force equals the resistive forces and the resultant force is zero.",
     ["resultant force", "balanced forces"], carried=[2])

cols("S7-20", "P1.15", 2,
     "A cyclist is riding at a constant speed. She then pedals harder, so her forward force increases. At first the backward forces stay the same. Choose one answer in each column.",
     [("Resultant force on her now", [o("Forwards", True),
                                      o("Zero", why="The forward force has grown but the backward forces haven't, so they no longer balance."),
                                      o("Backwards", why="The forward force is now the larger, so the resultant acts forwards.")]),
      ("What her speed does", [o("Increases", True),
                               o("Stays the same", why="A resultant force changes the speed. With a forward resultant she speeds up."),
                               o("Decreases", why="A resultant force forwards, in the direction she moves, makes her speed up, not slow down.")])],
     "Before: balanced forces, steady speed. After: the forward force is larger, so the resultant is forwards and she speeds up.",
     ["resultant force", "balanced forces"])

v = []
for th, A, B in [("van", 1200, 300), ("car", 450, 150), ("lorry", 2500, 800), ("motorbike", 90, 30), ("coach", 3600, 1400), ("car", 700, 250)]:
    v.append({"thing": th, "A": A, "B": B, "answer": A + B})
numeric("S7-21", "P1.15", 2,
        "A {thing} moves along a straight, flat road at a constant speed. Air resistance of {A} N and friction of {B} N act backwards on it. What is the driving force?",
        "N", v,
        "Constant speed means the resultant force is zero, so the driving force equals the total backward force.",
        ["resultant force", "balanced forces"], wrong_from=["A-B", "A", "B"], not_with=["S7-17"])

# =====================================================================
# S8 Force, mass and acceleration (P1.17: F = m × a)
# =====================================================================

# ---- S8-01 F = m × a: whole numbers / decimals / mass in g or answer in kN ----
v = []
for b, th, m, mu, a, ans_u in [
        (0, "trolley", 2, "kg", 3, "N"), (0, "car", 1200, "kg", 2, "N"), (0, "box", 5, "kg", 4, "N"), (0, "sprinter", 70, "kg", 4, "N"),
        (0, "shopping trolley", 15, "kg", 2, "N"), (0, "motorbike", 250, "kg", 6, "N"),
        (1, "toy car", 0.25, "kg", 1.2, "N"), (1, "cyclist and bike", 75, "kg", 1.6, "N"), (1, "car", 950, "kg", 2.4, "N"),
        (1, "trolley", 1.5, "kg", 0.8, "N"), (1, "skateboarder", 52, "kg", 0.75, "N"), (1, "lift", 650, "kg", 1.2, "N"),
        (2, "toy car", 400, "g", 2.5, "N"), (2, "model rocket", 250, "g", 18, "N"), (2, "dynamics trolley", 800, "g", 0.6, "N"),
        (2, "lorry", 12000, "kg", 1.5, "kN"), (2, "bus", 9500, "kg", 0.8, "kN"), (2, "train", 45000, "kg", 0.4, "kN")]:
    kg = m / 1000 if mu == "g" else m
    F = kg * a
    v.append({"_b": b, "thing": th, "m": m, "ms": _nf(m), "mu": mu, "a": a, "u": ans_u,
              "gw": " Give your answer in kN." if ans_u == "kN" else "", "answer": _r(F / 1000 if ans_u == "kN" else F)})
numeric("S8-01", "P1.17", 1, "A {thing} of mass {ms} {mu} accelerates at {a} m/s². What is the resultant force on it?{gw}", "{u}", v,
        "Resultant force = mass × acceleration, with the mass in kg (g ÷ 1000). 1 kN = 1000 N.",
        ["resultant force", "mass", "acceleration"], wrong_from=["m/a", "a/m", "m*a"])
_split_by("S8-01", notes=("whole numbers", "decimals", "mass in g or answer in kN"), levels=(1, 2, 3))

# ---- S8-02 a = F ÷ m: whole numbers / decimals / force in kN or mN, mass in g ----
v = []
for b, F, Fu, th, m, mu in [
        (0, 30, "N", "cart", 15, "kg"), (0, 3000, "N", "car", 1000, "kg"), (0, 1200, "N", "boat", 400, "kg"), (0, 160, "N", "cyclist and bike", 80, "kg"),
        (0, 12, "N", "trolley", 4, "kg"), (0, 1500, "N", "motorbike", 250, "kg"),
        (1, 90, "N", "cyclist and bike", 75, "kg"), (1, 1800, "N", "car", 1200, "kg"), (1, 3, "N", "trolley", 1.2, "kg"),
        (1, 45, "N", "sledge", 18, "kg"), (1, 26, "N", "skater", 52, "kg"), (1, 2550, "N", "van", 1500, "kg"),
        (2, 4.5, "kN", "car", 1500, "kg"), (2, 14, "kN", "lorry", 7000, "kg"), (2, 0.6, "N", "toy car", 300, "g"),
        (2, 0.45, "N", "trolley", 900, "g"), (2, 120, "mN", "model boat", 0.4, "kg"), (2, 33, "kN", "train", 22000, "kg")]:
    N = F * 1000 if Fu == "kN" else F / 1000 if Fu == "mN" else F
    kg = m / 1000 if mu == "g" else m
    v.append({"_b": b, "F": F, "Fu": Fu, "thing": th, "m": m, "ms": _nf(m), "mu": mu, "answer": _r(N / kg)})
numeric("S8-02", "P1.17", 1, "A resultant force of {F} {Fu} acts on a {thing} of mass {ms} {mu}. What is its acceleration?", "m/s²", v,
        "Acceleration = resultant force ÷ mass, with the force in N (kN × 1000, mN ÷ 1000) and the mass in kg (g ÷ 1000).",
        ["acceleration", "resultant force", "mass"], wrong_from=["F*m", "m/F", "F/m"], not_with=["S8-14"])
_split_by("S8-02", notes=("whole numbers", "decimals", "kN, mN or g"), levels=(1, 2, 3))

# ---- S8-03 m = F ÷ a: whole numbers / decimals / force in kN or answer in g ----
v = []
for b, F, Fu, a, ans_u in [
        (0, 400, "N", 2, "kg"), (0, 12, "N", 3, "kg"), (0, 900, "N", 3, "kg"), (0, 6000, "N", 4, "kg"), (0, 240, "N", 4, "kg"), (0, 50, "N", 5, "kg"),
        (1, 3.6, "N", 1.2, "kg"), (1, 150, "N", 2.5, "kg"), (1, 2100, "N", 1.4, "kg"), (1, 0.9, "N", 0.6, "kg"), (1, 630, "N", 0.9, "kg"), (1, 84, "N", 1.2, "kg"),
        (2, 4.8, "kN", 3.2, "kg"), (2, 18, "kN", 1.5, "kg"), (2, 2.4, "kN", 0.8, "kg"), (2, 0.5, "N", 2.5, "g"), (2, 0.24, "N", 0.8, "g"), (2, 1.5, "N", 6, "g")]:
    N = F * 1000 if Fu == "kN" else F
    kg = N / a
    v.append({"_b": b, "F": F, "Fu": Fu, "a": a, "u": ans_u, "gw": " Give your answer in g." if ans_u == "g" else "",
              "answer": _r(kg * 1000 if ans_u == "g" else kg)})
numeric("S8-03", "P1.17", 2, "A resultant force of {F} {Fu} gives an object an acceleration of {a} m/s². What is the mass of the object?{gw}", "{u}", v,
        "Mass = resultant force ÷ acceleration, with the force in N (1 kN = 1000 N). The answer is in kg; × 1000 for g.",
        ["mass", "resultant force", "acceleration"], wrong_from=["F*a", "a/F", "F/a"])
_split_by("S8-03", notes=("whole numbers", "decimals", "kN or answer in g"), levels=(2, 2, 3))

# ---- S8-04 find the resultant force first: horizontal in N / horizontal in kN / vertical with weight ----
v = []
for b, desc, F, R, m, Fraw, Rraw in [
        (0, "A car of mass 1200 kg has a driving force of 3000 N. Resistive forces of 600 N act backwards.", 3000, 600, 1200, None, None),
        (0, "A cyclist and bike have a total mass of 80 kg. The forward force is 200 N and air resistance is 120 N.", 200, 120, 80, None, None),
        (0, "A boat of mass 400 kg has an engine thrust of 1600 N. Water drag of 600 N acts backwards.", 1600, 600, 400, None, None),
        (0, "A sledge of mass 40 kg is pulled forwards with a force of 150 N. Friction of 70 N acts backwards.", 150, 70, 40, None, None),
        (0, "A motorbike of mass 250 kg has a driving force of 1400 N. Resistive forces of 650 N act backwards.", 1400, 650, 250, None, None),
        (0, "A trolley of mass 25 kg is pushed forwards with a force of 85 N. Friction of 10 N acts backwards.", 85, 10, 25, None, None),
        (1, "A lorry of mass 12 000 kg has a driving force of 30 kN. Resistive forces of 6 kN act backwards.", 30000, 6000, 12000, 30, 6),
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
              "w3": _r((Fraw - Rraw) / m) if Fraw is not None else _r(ans)})
numeric("S8-04", "P1.17", 2, "{desc} What is its acceleration?", "m/s²", v,
        "Find the resultant force first: take away the forces acting the other way (resistive forces, or the weight, W = m × g, when the motion is upwards). Then a = F ÷ m, with F in N.",
        ["resultant force", "acceleration", "weight"], wrong_from=["w1", "w2", "w3"])
_split_by("S8-04", notes=("forces in N", "forces in kN", "upwards: include the weight"), levels=(2, 2, 3))

v = []
for th, m, a, R in [("car", 1200, 2, 800), ("lorry", 10000, 0.5, 3000), ("cyclist and bike", 80, 1.5, 60),
                    ("boat", 600, 1.2, 450), ("motorbike", 220, 3, 340), ("van", 1800, 2.5, 1100)]:
    v.append({"thing": th, "m": m, "ms": _nf(m), "a": a, "R": R, "answer": _r(m * a + R)})
numeric("S8-05", "P1.17", 3,
        "A {thing} of mass {ms} kg needs to accelerate at {a} m/s². Resistive forces of {R} N act on it. What driving force is needed?",
        "N", v,
        "m × a gives the resultant force needed. The driving force must also balance the resistive forces: driving force = m × a + resistive forces.",
        ["resultant force", "driving force", "acceleration"], wrong_from=["m*a", "m*a-R", "R"])

# ---- S8-06 force from a change of speed: from rest / speeding up / slowing down ----
v = []
for b, th, m, u, vv, t in [
        (0, "car", 1200, 0, 15, 6), (0, "cyclist and bike", 80, 0, 6, 4), (0, "sprinter", 60, 0, 10, 2.5), (0, "motorbike", 300, 0, 20, 5),
        (0, "bus", 9000, 0, 12, 15), (0, "lorry", 15000, 0, 10, 20),
        (1, "car", 1000, 10, 25, 5), (1, "train", 40000, 5, 15, 20), (1, "cyclist and bike", 75, 4, 7, 3), (1, "van", 2000, 12, 20, 8),
        (1, "motorbike", 250, 8, 26, 6), (1, "bus", 8000, 6, 14, 16),
        (2, "car", 1200, 20, 0, 4), (2, "cyclist and bike", 90, 8, 2, 3), (2, "lorry", 12000, 25, 10, 6), (2, "train", 50000, 30, 0, 60),
        (2, "bus", 9000, 15, 5, 5), (2, "runner", 65, 6, 0, 1.5)]:
    v.append({"_b": b, "thing": th, "m": m, "ms": _nf(m), "u": u, "v": vv, "t": t, "change": "speeds up" if vv > u else "slows down",
              "answer": _r(m * abs(vv - u) / t)})
numeric("S8-06", "P1.17", 2,
        "A {thing} of mass {ms} kg {change} from {u} m/s to {v} m/s in {t} s. What is the size of the resultant force on it?",
        "N", v,
        "First the acceleration: a = (v − u) ÷ t, using the change in velocity. Then F = m × a.",
        ["resultant force", "acceleration", "change in velocity"], wrong_from=["m*v/t", "m*(v+u)/t", "m*(v-u)*t", "(v-u)/t", "m*u/t", "m*(v-u)"])
_split_by("S8-06", notes=("from rest", "speeding up", "slowing down"), levels=(2, 3, 3))

v = []
for th, m, v1, t1 in [("car", 1000, 12, 4), ("cyclist and bike", 80, 6, 5), ("motorbike", 200, 16, 4), ("van", 2500, 10, 5), ("bus", 8000, 6, 4), ("sprinter", 60, 10, 2)]:
    v.append({"thing": th, "m": m, "ms": _nf(m), "v1": v1, "t1": t1, "answer": _r(m * v1 / t1)})
numeric("S8-07", "P1.17", 3,
        "The graph shows how the velocity of a {thing} of mass {ms} kg changes with time. What is the resultant force on it during the first {t1} s?",
        "N", v,
        "The gradient of a velocity-time graph is the acceleration: a = change in velocity ÷ time. Then F = m × a.",
        ["resultant force", "acceleration", "gradient"], wrong_from=["m*v1", "v1/t1", "m*v1*t1", "m*t1/v1"],
        graph=dict(kind="line", xlabel="time in s", ylabel="velocity in m/s", xmax=10, ymax=20, xstep=1, ystep=2,
                   lines=[dict(pts=[[0, 0], ["{t1}", "{v1}"], [10, "{v1}"]])]))

mcq("S8-08", "P1.17", 2, "The graph shows how the velocity of a car changes. During which time is the resultant force on the car zero?",
    [o("Between 4 s and 10 s", True),
     o("Between 0 s and 4 s", why="The velocity is rising, so the car is accelerating. That needs a resultant force."),
     o("Between 10 s and 14 s", why="The velocity is falling, so the car is decelerating. That needs a resultant force, acting backwards."),
     o("At no time between 0 s and 14 s", why="Between 4 s and 10 s the line is flat: constant velocity, no acceleration, so F = m × a = 0.")],
    "A flat line on a velocity-time graph means zero acceleration. F = m × a, so zero acceleration means zero resultant force.",
    ["resultant force", "acceleration"],
    graph=dict(kind="line", xlabel="time in s", ylabel="velocity in m/s", xmax=14, ymax=14, xstep=2, ystep=2,
               lines=[dict(pts=[[0, 0], [4, 12], [10, 12], [14, 0]])]))

cols("S8-09", "P1.17", 2, "How does the acceleration of a trolley change in each case? Choose one answer in each column.",
     [("The resultant force is doubled; the mass stays the same", [o("It doubles", True),
                                                                    o("It halves", why="A bigger resultant force gives a bigger acceleration: a = F ÷ m, so doubling F doubles a."),
                                                                    o("It stays the same", why="a = F ÷ m. With the same mass, doubling F doubles a.")]),
      ("The mass is doubled; the resultant force stays the same", [o("It halves", True),
                                                                    o("It doubles", why="More mass is harder to speed up: a = F ÷ m, so doubling m halves a."),
                                                                    o("It stays the same", why="a = F ÷ m. With the same force, doubling m halves a.")])],
     "a = F ÷ m. Acceleration is proportional to the resultant force, and gets smaller when the mass gets bigger.",
     ["acceleration", "resultant force", "mass"], not_with=["S8-10", "S8-18"])

twotier("S8-10", "P1.17", 2,
        "The same resultant force acts on two trolleys on a flat bench. Trolley A has a mass of 1 kg. Trolley B has a mass of 2 kg.",
        "Which trolley has the larger acceleration?",
        [o("Trolley A", True),
         o("Trolley B", why="B has more mass, so the same force gives it less acceleration: a = F ÷ m."),
         o("Both the same", why="The force is the same but the masses aren't. a = F ÷ m, so the lighter trolley accelerates more.")],
        "Why?",
        [o("The same force gives a smaller mass a bigger acceleration.", True, sup="Trolley A"),
         o("Trolley B has more mass, so the force has more to push on.", why="More mass means more to speed up, so the same force gives it less acceleration.", sup="Trolley B"),
         o("Trolley B's weight adds to the force, so it speeds up more.", why="Weight acts downwards. On a flat bench it doesn't push the trolley along.", sup="Trolley B"),
         o("The force is the same, so the acceleration is the same.", why="The acceleration depends on the mass too: a = F ÷ m.", sup="Both the same")],
        "a = F ÷ m: for the same force, halving the mass doubles the acceleration. Trolley A accelerates twice as fast as B.",
        ["acceleration", "mass"], not_with=["S8-09"])

mcq("S8-11", "P1.17", 1, "A student knows the resultant force, F, on an object and its acceleration, a. Which equation gives its mass, m?",
    [o("m = F ÷ a", True),
     o("m = a ÷ F", why="That is upside down. Dividing both sides of F = m × a by a gives m = F ÷ a."),
     o("m = F × a", why="F = m × a, so to get m on its own, divide by a: m = F ÷ a."),
     o("m = F − a", why="F = m × a is a multiplication, so undo it by dividing: m = F ÷ a.")],
    "F = m × a. Divide both sides by a: m = F ÷ a.", ["mass", "rearranging"], not_with=["S8-03"])

mcq("S8-12", "P1.17", 1, "Which two quantities are needed to calculate the acceleration of a car using F = m × a?",
    [o("The resultant force and the mass", True),
     o("The driving force and the speed", why="Use the resultant force, not just the driving force, and the mass. Speed isn't in this equation."),
     o("The mass and the speed", why="Speed isn't in F = m × a. You need the resultant force and the mass: a = F ÷ m."),
     o("The weight and the driving force", why="Neither is the resultant force on its own, and you need the mass: a = resultant force ÷ mass.")],
    "a = F ÷ m, where F is the resultant force (not just the driving force) and m is the mass in kg.",
    ["resultant force", "mass"])

twotier("S8-13", "P1.17", 3,
        "A rocket rises vertically. Its engine thrust stays the same, but it burns fuel, so its mass falls. Ignore air resistance.",
        "What happens to the rocket's acceleration as it rises?",
        [o("It increases", True),
         o("It decreases", why="The thrust stays the same while the weight falls, so the resultant force rises, and there is less mass to accelerate."),
         o("It stays the same", why="Both the resultant force and the mass change, so a = F ÷ m changes too.")],
        "Why?",
        [o("The resultant force rises while the mass falls.", True, sup="It increases"),
         o("The thrust is constant, so the acceleration is constant.", why="a = resultant force ÷ mass. The weight falls, so the resultant force rises, and the mass falls.", sup="It stays the same"),
         o("Burning fuel uses up thrust, so the resultant force falls.", why="The thrust stays the same. Burning fuel lowers the mass, and so the weight.", sup="It decreases"),
         o("Its speed rises, so it needs more force to keep accelerating.", why="With air resistance ignored, speed doesn't change the forces. a = resultant force ÷ mass.", sup="It decreases")],
        "Resultant force = thrust − weight. As fuel burns, the weight falls, so the resultant force rises; the mass falls too. Both make a = F ÷ m bigger.",
        ["resultant force", "acceleration", "weight"])

_ACC = ["m/s²", "m/s2", "m/s^2", "m s⁻²", "m s-2", "m s^-2", "ms⁻²", "ms-2", "ms^-2", "m/s/s", "metres per second squared",
        "meters per second squared", "metre per second squared", "metres per second per second", "meters per second per second"]
numeric("S8-14", "P1.17", 2, "A resultant force of {F} N acts on a {thing} of mass {m} kg. Calculate its acceleration. Give the unit.",
        {"ask": True, "accept": _ACC},
        [{"thing": th, "F": F, "m": m, "answer": _r(F / m)} for th, F, m in [("cyclist and bike", 120, 80), ("car", 3000, 1250), ("sledge", 75, 30),
                                                                            ("trolley", 7, 2), ("boat", 900, 600), ("skateboarder", 40, 50)]],
        "a = F ÷ m. Acceleration is measured in m/s² (metres per second squared).",
        ["acceleration", "m/s²"], wrong_from=["F*m", "m/F"], not_with=["S8-02"])

spot("S8-15", "P1.17", 2, "A car of mass 1200 kg has a resultant force of 3.6 kN on it. A student calculates its acceleration.",
     ["a = F ÷ m", "= 3.6 ÷ 1200", "= 0.003 m/s²"], 1,
     [o("= 3600 ÷ 1200", True),
      o("= 360 ÷ 1200", why="1 kN = 1000 N, so 3.6 kN = 3600 N, not 360 N."),
      o("= 1200 ÷ 3600", why="That is mass ÷ force, upside down. a = F ÷ m. The force in N is right."),
      o("= 1200 ÷ 360", why="Two slips: a = F ÷ m, not m ÷ F, and 3.6 kN = 3600 N.")],
     "Change kN to N first: 3.6 kN = 3600 N. a = 3600 ÷ 1200 = 3 m/s².", ["acceleration", "kilonewton"], carried=[2])

spot("S8-16", "P1.17", 3,
     "A lift of mass 600 kg is pulled upwards by its cable with a force of 7200 N. Take g = 10 N/kg. A student calculates its acceleration.",
     ["a = F ÷ m", "= 7200 ÷ 600", "= 12 m/s²"], 1,
     [o("= (7200 − 6000) ÷ 600", True),
      o("= (7200 + 6000) ÷ 600", why="The weight acts downwards, against the cable's pull, so subtract it."),
      o("= (7200 − 600) ÷ 600", why="600 kg is the mass. Subtract the weight in newtons: W = 600 × 10 = 6000 N."),
      o("= (7200 + 600) ÷ 600", why="Two slips: subtract the weight, as it acts downwards, and use the weight in N (6000 N), not the mass.")],
     "F must be the resultant force. The weight (600 × 10 = 6000 N) acts down, so F = 7200 − 6000 = 1200 N and a = 1200 ÷ 600 = 2 m/s².",
     ["resultant force", "weight"], carried=[2])

mcq("S8-17", "P1.17", 2,
    "A resultant force of 3000 N acts on a car of mass 1500 kg. A student writes: acceleration = 0.5 m/s². What mistake did the student make?",
    [o("They worked out mass ÷ force instead of force ÷ mass.", True),
     o("They worked out force × mass instead of force ÷ mass.", why="3000 × 1500 = 4 500 000, not 0.5. 1500 ÷ 3000 = 0.5: they divided the wrong way round."),
     o("They used the force in kN instead of the force in N.", why="3 ÷ 1500 = 0.002, not 0.5. 1500 ÷ 3000 = 0.5: they divided the wrong way round."),
     o("They worked out force − mass instead of force ÷ mass.", why="3000 − 1500 = 1500, not 0.5. 1500 ÷ 3000 = 0.5: they divided the wrong way round.")],
    "a = F ÷ m = 3000 ÷ 1500 = 2 m/s². A sense check: a force twice as big (in N) as the mass (in kg) gives 2 m/s².",
    ["acceleration", "rearranging"])

typed("S8-18", "P1.17", 2,
      "The resultant force on a trolley is made three times as big. Its mass stays the same. How does its acceleration change?", "A short phrase",
      ["it triples", "triples", "tripled", "it is tripled", "three times as big", "three times bigger", "three times as much", "3 times as big", "3 times bigger",
       "3 times as much", "x3", "it is multiplied by 3", "multiplied by 3", "multiplied by three", "trebles", "it trebles", "trebled",
       "three times larger", "3 times larger", "it is three times bigger", "it is three times as big", "it becomes three times bigger",
       "increases by a factor of 3", "increases by a factor of three", "three times greater", "3 times greater", "triple", "it is 3 times bigger",
       "it increases three times", "it goes up 3 times"],
      ["it decreases", "decreases", "a third", "one third", "it is a third", "it stays the same", "stays the same", "same", "it doubles", "doubles",
       "it halves", "three times smaller", "3 times smaller", "increases", "it increases", "it goes up"],
      ["It triples", "tripples", "trebles", "three times as big", "3 times bigger", "x3", "multiplied by 3", "it is three times bigger",
       "it becomes 3 times bigger", "it is tripled", "it gets three times bigger", "3x bigger", "three times as large", "it trebles, as a = F/m",
       "it triples because a is proportional to F"],
      ["it decreases", "a third", "it stays the same", "it doubles", "three times smaller", "it increases", "it does not triple", "it is divided by 3",
       "one third as big"],
      "a = F ÷ m. With the same mass, the acceleration is proportional to the resultant force: three times the force gives three times the acceleration.",
      ["acceleration", "resultant force"],
      rw={"it decreases": "A bigger resultant force gives a bigger acceleration, not a smaller one.",
          "decreases": "A bigger resultant force gives a bigger acceleration, not a smaller one.",
          "a third": "That would happen if the mass were tripled. Tripling the force triples the acceleration.",
          "one third": "That would happen if the mass were tripled. Tripling the force triples the acceleration.",
          "it is a third": "That would happen if the mass were tripled. Tripling the force triples the acceleration.",
          "it stays the same": "a = F ÷ m, so a bigger F gives a bigger a.",
          "stays the same": "a = F ÷ m, so a bigger F gives a bigger a.",
          "same": "a = F ÷ m, so a bigger F gives a bigger a.",
          "it doubles": "The force is three times as big, so the acceleration is three times as big, not two.",
          "doubles": "The force is three times as big, so the acceleration is three times as big, not two.",
          "it halves": "A bigger resultant force gives a bigger acceleration. It triples.",
          "three times smaller": "A bigger resultant force gives a bigger acceleration. It triples.",
          "3 times smaller": "A bigger resultant force gives a bigger acceleration. It triples.",
          "increases": "Right way, but by how much? a is proportional to F, so it triples.",
          "it increases": "Right way, but by how much? a is proportional to F, so it triples.",
          "it goes up": "Right way, but by how much? a is proportional to F, so it triples."},
      accept_if=[["three", "times"], ["3", "times"], ["triple"], ["treble"], ["factor", "3"], ["factor", "three"], ["x3"], ["3x"]],
      reject_words=["third", "not", "smaller", "less", "decrease", "decreases", "divided", "same", "half", "halves", "doubles"],
      not_with=["S8-09"])

twotier("S8-19", "P1.17", 3,
        "Car P has a mass of 1000 kg and a resultant force of 2000 N on it. Car Q has a mass of 1500 kg and a resultant force of 2400 N on it.",
        "Which car has the larger acceleration?",
        [o("Car P", True),
         o("Car Q", why="Q has the larger force, but also more mass. a = F ÷ m: P gets 2 m/s², Q gets 1.6 m/s²."),
         o("Both the same", why="Work them out: P: 2000 ÷ 1000 = 2 m/s². Q: 2400 ÷ 1500 = 1.6 m/s².")],
        "Why?",
        [o("It has more resultant force for each kilogram of mass.", True, sup="Car P"),
         o("It has the larger resultant force acting on it.", why="The force alone doesn't decide it. Q's mass is larger too, so a = F ÷ m is smaller.", sup="Car Q"),
         o("Its mass is larger, so its acceleration is larger too.", why="More mass gives less acceleration for the same force, not more.", sup="Car Q"),
         o("Each force is about twice the mass in kg, so they match.", why="Only P's is exactly twice: 2400 is 1.6 times 1500, not 2.", sup="Both the same")],
        "a = F ÷ m. P: 2000 ÷ 1000 = 2 m/s². Q: 2400 ÷ 1500 = 1.6 m/s². P has more newtons of resultant force for each kilogram.",
        ["acceleration", "resultant force", "mass"])

multi("S8-20", "P1.17", 2,
      "A resultant force of 600 N acts on an object of mass 300 kg. Which statements are true? Choose all that apply.",
      [o("Its acceleration is 2 m/s².", True),
       o("Its velocity changes by 2 m/s every second.", True),
       o("Its speed is 2 m/s.", why="2 m/s² is the acceleration: how fast the velocity changes. The speed itself isn't given."),
       o("It travels 2 m every second.", why="That would be a speed of 2 m/s. The acceleration, 2 m/s², means the velocity changes by 2 m/s each second."),
       o("Its acceleration is 0.5 m/s².", why="That is mass ÷ force, upside down. a = F ÷ m = 600 ÷ 300 = 2 m/s².")],
      "a = F ÷ m = 600 ÷ 300 = 2 m/s²: the velocity changes by 2 m/s every second.",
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
    v.append({"_b": b, "q": q, "m": m, "g": g, "E": 10, "answer": _r(ans)})
numeric("S9-01", "P1.18", 1, "{q}", "N", v,
        "Weight = mass × gravitational field strength, with the mass in kg (g ÷ 1000) and the g for the place the object is.",
        ["weight", "mass", "gravitational field strength"], wrong_from=["m/g", "g/m", "m*g", "m*E", "m"])
_split_by("S9-01", notes=("on Earth", "on another world", "mass in g"), levels=(1, 2, 2))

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
    v.append({"_b": b, "q": q, "W": W, "g": g, "E": 10, "u": "g" if b == 2 else "kg", "answer": _r(ans)})
numeric("S9-02", "P1.18", 2, "{q}", "{u}", v,
        "W = m × g, so mass = weight ÷ gravitational field strength. Use the g where the object was weighed. The answer is in kg; × 1000 for g.",
        ["mass", "weight", "gravitational field strength"], wrong_from=["W*g", "g/W", "W/g", "W/E"])
_split_by("S9-02", notes=("on Earth", "on another world", "answer in g"), levels=(2, 2, 3))

v = []
for place, m, W, g in [("the Moon", 5, 8, 1.6), ("Mars", 2, 7.4, 3.7), ("Venus", 10, 89, 8.9), ("Mercury", 4, 14.8, 3.7),
                       ("Titan, one of Saturn's moons", 3, 4.2, 1.4), ("Io, one of Jupiter's moons", 2.5, 4.5, 1.8)]:
    v.append({"place": place, "m": m, "W": W, "answer": g})
numeric("S9-03", "P1.18", 2,
        "An astronaut hangs a {m} kg mass on a newton meter on {place}. The newton meter reads {W} N. What is the gravitational field strength there?",
        "N/kg", v,
        "g = W ÷ m: the weight in N on each kilogram of mass.",
        ["gravitational field strength", "weight", "newton meter"], wrong_from=["W*m", "m/W", "W"], not_with=["S9-04"])

v = []
for place, mend, Wend in [("the Moon", 10, 16), ("Mars", 10, 37), ("Earth", 4, 40), ("Titan, one of Saturn's moons", 10, 14),
                          ("Pluto", 10, 6), ("Io, one of Jupiter's moons", 10, 18)]:
    v.append({"place": place, "mend": mend, "Wend": Wend, "answer": _r(Wend / mend)})
numeric("S9-04", "P1.18", 3,
        "The graph shows how the weight of an object depends on its mass on {place}. Use the graph to find the gravitational field strength on {place}.",
        "N/kg", v,
        "g = W ÷ m. Read a point on the line, such as its end, and divide the weight by the mass. This is the gradient of the line.",
        ["gravitational field strength", "gradient"], wrong_from=["mend/Wend", "Wend", "Wend*mend"], not_with=["S9-03"], tol=dict(abs=0.1),
        graph=dict(kind="line", xlabel="mass in kg", ylabel="weight in N", xmax=10, ymax=40, xstep=1, ystep=5,
                   lines=[dict(pts=[[0, 0], ["{mend}", "{Wend}"]])]))

cols("S9-05", "P1.18", 2,
     "An astronaut has a mass of 80 kg. On Earth, g = 10 N/kg. She travels to the Moon, where g = 1.6 N/kg. Choose one answer in each column.",
     [("Her mass on the Moon", [o("80 kg", True),
                                o("12.8 kg", why="Mass is the amount of matter in her. It doesn't change when she moves to the Moon."),
                                o("0 kg", why="She still has all her matter on the Moon. Her mass is still 80 kg.")]),
      ("Her weight on the Moon", [o("128 N", True),
                                  o("800 N", why="That is her weight on Earth. On the Moon use g = 1.6 N/kg: 80 × 1.6 = 128 N."),
                                  o("12.8 N", why="W = m × g = 80 × 1.6 = 128 N. Don't divide by 10: that g is for Earth.")])],
     "Mass stays 80 kg everywhere. Weight depends on g: on the Moon W = 80 × 1.6 = 128 N.",
     ["mass", "weight", "gravitational field strength"], not_with=["S9-08", "S9-19"])

typed("S9-06", "P1.18", 1, "In the equation W = m × g, what is the name of the quantity g, measured in N/kg?", "A few words",
      ["gravitational field strength", "the gravitational field strength", "field strength", "gravitational field strength g",
       "gravitational strength", "strength of the gravitational field", "gravitational field strength (g)",
       "gravity field strength", "gravitational field strength of the planet", "gravitational field strength of the Earth"],
      ["gravity", "gravitational force", "weight", "acceleration due to gravity", "gravitational pull", "force of gravity", "mass",
       "gravitational potential energy", "acceleration", "gravitational field"],
      ["Gravitational field strength", "gravitational feild strength", "gravitaional field strength", "field strength",
       "the gravitational field strength", "gravitational field strenght", "grav field strength", "gravitational field strength (N/kg)"],
      ["gravity", "gravitational force", "weight", "force of gravity", "the force of gravity", "gravitational pull", "mass"],
      "g is the gravitational field strength: the force of gravity on each kilogram, in N/kg. Examiners don't accept 'gravity' for g.",
      ["gravitational field strength"],
      rw={"gravity": "Examiners don't accept 'gravity'. g is the gravitational field strength, in N/kg.",
          "gravitational force": "That is the weight, W. g is the gravitational field strength: the force on each kilogram.",
          "weight": "Weight is W, in N. g is the gravitational field strength, in N/kg.",
          "acceleration due to gravity": "That name goes with the unit m/s². Measured in N/kg, g is the gravitational field strength.",
          "acceleration": "That name goes with the unit m/s². Measured in N/kg, g is the gravitational field strength.",
          "gravitational pull": "That is the weight, W. g is the gravitational field strength: the pull on each kilogram.",
          "force of gravity": "That is the weight, W. g is the gravitational field strength: the force on each kilogram.",
          "mass": "Mass is m, in kg. g is the gravitational field strength, in N/kg.",
          "gravitational field": "Nearly: g measures how strong the field is. It is the gravitational field strength, in N/kg.",
          "gravitational potential energy": "That is an energy, in J. g is the gravitational field strength, in N/kg."},
      accept_if=[["field", "strength"]], reject_words=["force", "pull", "energy", "acceleration", "not"])

cols("S9-07", "P1.18", 1, "Which description goes with each quantity? Choose one answer in each column.",
     [("Mass", [o("The amount of matter in an object, in kg", True),
                o("The gravitational force on an object, in N", why="That is weight. Mass is the amount of matter, in kg."),
                o("The gravitational force on each kilogram, in N/kg", why="That is gravitational field strength. Mass is the amount of matter, in kg.")]),
      ("Weight", [o("The gravitational force on an object, in N", True),
                  o("The amount of matter in an object, in kg", why="That is mass. Weight is a force, so it is measured in newtons."),
                  o("The gravitational force on each kilogram, in N/kg", why="That is gravitational field strength, g. Weight is the force on the whole object, in N.")]),
      ("Gravitational field strength", [o("The gravitational force on each kilogram, in N/kg", True),
                                        o("The amount of matter in an object, in kg", why="That is mass. g is the force on each kilogram, in N/kg."),
                                        o("The gravitational force on an object, in N", why="That is weight. g is the force on each kilogram, in N/kg.")])],
     "Mass: amount of matter, kg. Weight: gravitational force, N. Gravitational field strength: force per kilogram, N/kg. W = m × g.",
     ["mass", "weight", "gravitational field strength"])

twotier("S9-08", "P1.18", 2,
        "An astronaut's weight on the Moon is less than her weight on Earth.",
        "What happens to her mass on the Moon?",
        [o("It stays the same", True),
         o("It gets smaller", why="Only her weight is smaller, because g is smaller on the Moon. Her mass doesn't change."),
         o("It gets larger", why="Mass doesn't depend on where she is. It stays the same.")],
        "Why?",
        [o("Mass is the amount of matter in her, which does not change.", True, sup="It stays the same"),
         o("W = m × g, so a smaller weight means a smaller mass.", why="Her weight is smaller because g is smaller, not because her mass has changed.", sup="It gets smaller"),
         o("Weight and mass are two names for the same thing.", why="Weight is a force, in N; mass is the amount of matter, in kg. They are different.", sup="It gets smaller"),
         o("m = W ÷ g, and dividing by a smaller g gives a larger mass.", why="Her weight falls by the same factor as g, so W ÷ g, her mass, is unchanged.", sup="It gets larger")],
        "Mass is the amount of matter and is the same everywhere. Weight = m × g, so it is smaller where g is smaller.",
        ["mass", "weight"], not_with=["S9-05", "S9-19"])

spot("S9-09", "P1.18", 2, "An apple has a mass of 150 g. On Earth, g = 10 N/kg. A student calculates its weight.",
     ["W = m × g", "= 150 × 10", "= 1500 N"], 1,
     [o("= 0.15 × 10", True),
      o("= 1.5 × 10", why="150 g ÷ 1000 = 0.15 kg, not 1.5 kg."),
      o("= 0.15 ÷ 10", why="W = m × g, so multiply. The mass in kg is right."),
      o("= 1.5 ÷ 10", why="Two slips: 150 g = 0.15 kg, and W = m × g, so multiply.")],
     "Mass must be in kg: 150 g = 0.15 kg. W = 0.15 × 10 = 1.5 N. A sense check: an apple can't weigh 1500 N.",
     ["weight", "mass"], carried=[2])

spot("S9-10", "P1.18", 2, "A rock weighs 74 N on Mars, where g = 3.7 N/kg. A student calculates its mass.",
     ["W = m × g", "m = W × g", "= 74 × 3.7", "= 273.8 kg"], 1,
     [o("m = W ÷ g", True),
      o("m = g ÷ W", why="That is upside down: it gives 3.7 ÷ 74. Divide both sides of W = m × g by g: m = W ÷ g."),
      o("m = W − g", why="W = m × g is a multiplication, so undo it by dividing, not subtracting: m = W ÷ g."),
      o("m = g − W", why="Two slips: undo a multiplication by dividing, and the weight goes on top: m = W ÷ g.")],
     "W = m × g, so m = W ÷ g = 74 ÷ 3.7 = 20 kg.", ["mass", "rearranging"], carried=[2, 3])

spot("S9-11", "P1.18", 2, "An astronaut has a mass of 75 kg. On the Moon, g = 1.6 N/kg. A student calculates her weight on the Moon.",
     ["W = m × g", "= 75 × 10", "= 750 N"], 1,
     [o("= 75 × 1.6", True),
      o("= 75 ÷ 1.6", why="W = m × g, so multiply. 1.6 N/kg is the right g."),
      o("= 750 × 1.6", why="750 N is her weight on Earth, not her mass. Use the mass, 75 kg."),
      o("= 750 ÷ 1.6", why="Use her mass (75 kg), not her Earth weight, and multiply by g: W = m × g.")],
     "Use the g for where she is: on the Moon, W = 75 × 1.6 = 120 N.", ["weight", "gravitational field strength"], carried=[2])

mcq("S9-12", "P1.18", 1, "A student writes: 'The weight of my bag is 5 kg.' What is wrong with this?",
    [o("Weight is a force, so it is measured in newtons.", True),
     o("Weight should be given in grams, not in kilograms.", why="Grams and kilograms are both units of mass. Weight is a force, in newtons."),
     o("Weight is measured in N/kg, the same unit as g.", why="N/kg is the unit of gravitational field strength. Weight is a force, in newtons."),
     o("Nothing: weight and mass are the same thing.", why="Mass is the amount of matter, in kg. Weight is the force of gravity on it, in N.")],
    "5 kg is the mass of the bag. Its weight is a force: W = 5 × 10 = 50 N on Earth.",
    ["weight", "mass", "newton"])

typed("S9-13", "P1.18", 1, "What name is given to the downward force on an object caused by the Earth's gravitational field?", "One word or a short phrase",
      ["weight", "its weight", "weight force", "the weight of the object", "gravitational force", "force of gravity", "gravitational pull",
       "pull of gravity", "weight (gravitational force)", "weight W", "W", "weights"],
      ["gravity", "mass", "g", "gravitational field strength", "reaction", "normal reaction", "friction", "upthrust", "air resistance", "tension"],
      ["Weight", "wieght", "weigth", "its weight", "the weight", "gravitational force", "force of gravity", "weight force", "weight (W)"],
      ["gravity", "mass", "gravitational field strength", "upthrust", "tension", "the mass", "its mass"],
      "The force on an object due to gravity is its weight, measured in newtons. Examiners don't accept 'gravity' as the name of the force.",
      ["weight"],
      rw={"gravity": "Examiners don't accept 'gravity' as the name of a force. The force is called weight.",
          "mass": "Mass is the amount of matter, in kg, not a force. The force is weight, in N.",
          "g": "g is the gravitational field strength, in N/kg. The force on the object is its weight.",
          "gravitational field strength": "That is g, the force on each kilogram. The force on the whole object is its weight.",
          "reaction": "The reaction force from a surface pushes up. The downward pull of gravity is weight.",
          "normal reaction": "The normal reaction pushes up from a surface. The downward pull of gravity is weight.",
          "friction": "Friction opposes motion along a surface. The downward pull of gravity is weight.",
          "upthrust": "Upthrust pushes up from a liquid or gas. The downward pull of gravity is weight.",
          "air resistance": "Air resistance opposes motion through the air. The downward pull of gravity is weight.",
          "tension": "Tension is the pull in a rope or cable. The downward pull of gravity is weight."})

v = []
for th, We, place, g in [("An astronaut", 800, "the Moon", 1.6), ("A rover", 1500, "Mars", 3.7), ("A toolbox", 200, "Mars", 3.7),
                         ("A rock sample", 50, "the Moon", 1.6), ("A lander", 1200, "Mars", 3.7), ("A camera", 600, "the Moon", 1.6)]:
    v.append({"thing": th, "We": We, "place": place, "g": g, "answer": _r(We / 10 * g)})
numeric("S9-14", "P1.18", 3,
        "{thing} weighs {We} N on Earth, where g = 10 N/kg. What does it weigh on {place}, where g = {g} N/kg?", "N", v,
        "Find the mass first: m = W ÷ g = weight on Earth ÷ 10. Then weight there = m × g there.",
        ["weight", "mass", "gravitational field strength"], wrong_from=["We*g", "We/g", "We", "We/10"])

mcq("S9-15", "P1.18", 2, "Which is the best estimate of the weight of an adult on Earth?",
    [o("700 N", True),
     o("70 N", why="That is the weight of a 7 kg mass, like a small baby. An adult's mass is about 70 kg, so the weight is about 70 × 10 = 700 N."),
     o("7000 N", why="That is the weight of a 700 kg mass, like a small car. An adult's weight is about 70 × 10 = 700 N."),
     o("70 kg", why="That is a typical adult mass, not a weight. Weight is a force, in newtons: 70 × 10 = 700 N.")],
    "A typical adult mass is about 70 kg, so the weight on Earth is about 70 × 10 = 700 N.",
    ["weight", "mass"])

mcq("S9-16", "P1.18", 1, "Object A has twice the mass of object B. Both are on Earth. How does A's weight compare with B's?",
    [o("A's weight is twice B's.", True),
     o("A's weight is half B's.", why="More mass means more weight: W = m × g, so twice the mass gives twice the weight."),
     o("A's weight is four times B's.", why="W = m × g. Weight is proportional to mass, not to mass squared: twice the mass, twice the weight."),
     o("A's weight is the same as B's.", why="g is the same for both, but the masses aren't. W = m × g, so A's weight is twice B's.")],
    "W = m × g. In the same place g is the same, so weight is proportional to mass.",
    ["weight", "mass"])

v = []
for T in [12000, 4500, 25000, 8400, 650, 30000]:
    v.append({"T": T, "Ts": _nf(T), "answer": _r(T / 10)})
numeric("S9-17", "P1.18", 3,
        "A crane lifts a load at a constant speed. The tension in the cable is {Ts} N. Take g = 10 N/kg and ignore air resistance. What is the mass of the load?",
        "kg", v,
        "At a constant speed the forces balance, so the weight equals the tension. Then m = W ÷ g.",
        ["weight", "mass", "balanced forces"], wrong_from=["T*10", "T"])

mcq("S9-18", "P1.18", 2, "On Earth, g = 10 N/kg. What does this mean?",
    [o("Each kilogram of mass has a weight of 10 N.", True),
     o("A force of 1 N acts on every 10 kg.", why="That is upside down: 10 N/kg means 10 newtons for every kilogram."),
     o("Each object falls a distance of 10 m every second.", why="g is not a distance per second. It is the force of gravity on each kilogram: 10 N."),
     o("Every object on Earth weighs 10 N, whatever its mass.", why="Weight depends on mass: W = m × g. A 3 kg object weighs 30 N.")],
    "N/kg means newtons per kilogram: on Earth, gravity pulls on each kilogram with a force of 10 N.",
    ["gravitational field strength"])

multi("S9-19", "P1.18", 2,
      "An object is taken from the Earth to the Moon. Which of these are different on the Moon? Choose all that apply.",
      [o("Its weight", True),
       o("The gravitational field strength acting on it", True),
       o("Its mass", why="Mass is the amount of matter. Moving the object doesn't change it."),
       o("The amount of matter in it", why="Nothing is added or taken away, so the amount of matter, its mass, is the same."),
       o("The number of atoms in it", why="Moving the object doesn't add or remove atoms, so its mass is the same.")],
      "g is smaller on the Moon, so the weight (W = m × g) is smaller. The mass, the amount of matter, is the same everywhere.",
      ["weight", "mass", "gravitational field strength"], not_with=["S9-05", "S9-08"])

mcq("S9-20", "P1.18", 2, "A ball of mass 0.4 kg floats at rest on water. Take g = 10 N/kg. What is the upthrust on the ball?",
    [o("4 N", True),
     o("0.4 N", why="0.4 kg is the mass. The upthrust balances the weight: W = 0.4 × 10 = 4 N."),
     o("0 N", why="The ball still has weight while it floats, so something must hold it up: the upthrust, equal to its weight."),
     o("40 N", why="W = m × g = 0.4 × 10 = 4 N, not 40 N. The upthrust equals the weight.")],
    "At rest the forces balance: upthrust = weight = 0.4 × 10 = 4 N.",
    ["weight", "upthrust"])

# =====================================================================
# Spot the error PRACTICE sets (never in a Star check)
# =====================================================================
# S7
spot("S7-61", "P1.15", 1, "Two forces act on a trolley: 30 N to the left and 50 N to the right. A student works out the resultant force.",
     ["Resultant force = 50 + 30", "= 80 N", "The resultant force acts to the right."], 0,
     [o("Resultant force = 50 − 30", True),
      o("Resultant force = 30 − 50", why="That gives −20 N. Take the smaller force from the larger: 50 − 30 = 20 N, to the right."),
      o("Resultant force = (50 + 30) ÷ 2", why="The resultant isn't an average. Forces in opposite directions are subtracted."),
      o("Resultant force = 50 × 30", why="Forces aren't multiplied. Forces in opposite directions are subtracted.")],
     "Opposite directions: subtract. 50 − 30 = 20 N, to the right (the direction of the larger force).", ["resultant force"],
     carried=[1], practice=True)

spot("S7-62", "P1.15", 1, "A student describes the forces on a box.",
     ["The box is at rest on the floor.", "So there are no forces acting on the box.", "So the resultant force on the box is zero."], 1,
     [o("So the forces on the box are balanced.", True),
      o("So only its weight acts on the box.", why="If only the weight acted, the box would accelerate downwards. The floor pushes up too."),
      o("So the upward force is bigger than its weight.", why="Then the box would accelerate upwards. At rest, the forces are equal."),
      o("So its weight is bigger than the upward force.", why="Then the box would accelerate downwards. At rest, the forces are equal.")],
     "Forces still act on an object at rest: its weight and the upward push of the floor. They are balanced, so the resultant is zero.",
     ["balanced forces", "weight"], practice=True)

spot("S7-63", "P1.15", 2, "A car is moving forwards. Its driving force is 400 N and the resistive forces on it total 650 N. A student works out what happens.",
     ["Resultant force = 650 − 400", "= 250 N", "The resultant force acts forwards.", "So the car speeds up."], 2,
     [o("The resultant force acts backwards.", True),
      o("The resultant force acts downwards.", why="All these forces act along the road, so the resultant does too: 650 N backwards beats 400 N forwards."),
      o("The resultant force acts upwards.", why="All these forces act along the road, so the resultant does too: 650 N backwards beats 400 N forwards."),
      o("The resultant force is zero.", why="650 N and 400 N don't balance: there is 250 N left over, backwards.")],
     "The backward forces are larger, so the 250 N resultant acts backwards, against the motion: the car slows down.",
     ["resultant force", "direction"], carried=[3], practice=True)

spot("S7-64", "P1.15", 1, "A student describes the forces on a lamp.",
     ["The lamp hangs at rest from a cable.", "The cable pulls the lamp upwards with a tension force.",
      "Gravity pulls the lamp downwards with a force of 20 N.", "The resultant force on the lamp is 0 N."], 2,
     [o("Its weight pulls the lamp downwards with a force of 20 N.", True),
      o("Its mass pulls the lamp downwards with a force of 20 N.", why="Mass is the amount of matter, not a force. The downward force is the weight."),
      o("Its weight pulls the lamp downwards with a force of 20 kg.", why="A force is measured in newtons, not kilograms."),
      o("Its mass pulls the lamp downwards with a force of 20 kg.", why="Mass isn't a force, and forces are measured in newtons. Say: its weight, 20 N.")],
     "Name the downward force weight: examiners don't give the mark for 'gravity'.", ["weight", "tension"], practice=True)

# S8
spot("S8-61", "P1.17", 2, "A toy car of mass 250 g has a resultant force of 0.75 N on it. A student calculates its acceleration.",
     ["a = F ÷ m", "= 0.75 ÷ 250", "= 0.003 m/s²"], 1,
     [o("= 0.75 ÷ 0.25", True),
      o("= 0.75 ÷ 2.5", why="250 g ÷ 1000 = 0.25 kg, not 2.5 kg."),
      o("= 0.25 ÷ 0.75", why="That is mass ÷ force, upside down. a = F ÷ m. The mass in kg is right."),
      o("= 2.5 ÷ 0.75", why="Two slips: a = F ÷ m, and 250 g = 0.25 kg.")],
     "Mass in kg: 250 g = 0.25 kg. a = 0.75 ÷ 0.25 = 3 m/s².", ["acceleration", "mass"], carried=[2], practice=True)

spot("S8-62", "P1.17", 2, "A resultant force of 1500 N gives a motorbike an acceleration of 6 m/s². A student calculates its mass.",
     ["F = m × a", "m = F × a", "= 1500 × 6", "= 9000 kg"], 1,
     [o("m = F ÷ a", True),
      o("m = a ÷ F", why="That is upside down: it gives 6 ÷ 1500. Divide both sides of F = m × a by a: m = F ÷ a."),
      o("m = F − a", why="F = m × a is a multiplication, so undo it by dividing, not subtracting: m = F ÷ a."),
      o("m = a − F", why="Two slips: undo a multiplication by dividing, and the force goes on top: m = F ÷ a.")],
     "F = m × a, so m = F ÷ a = 1500 ÷ 6 = 250 kg.", ["mass", "rearranging"], carried=[2, 3], practice=True)

spot("S8-63", "P1.17", 1, "A resultant force of 12 N acts on a trolley of mass 4 kg. A student calculates its acceleration.",
     ["a = F ÷ m", "= 12 ÷ 4", "= 3 N"], 2,
     [o("= 3 m/s²", True),
      o("= 3 kg/N", why="That is the unit of mass ÷ force, upside down. a = F ÷ m, measured in m/s²."),
      o("= 3 N/m²", why="N/m² is a unit of pressure. Acceleration is in m/s²."),
      o("= 3 kg", why="kg is the unit of mass. Acceleration is in m/s².")],
     "Acceleration is measured in m/s²: a = 3 m/s².", ["acceleration", "m/s²"], practice=True)

spot("S8-64", "P1.17", 2, "A car of mass 1000 kg has a driving force of 2000 N. Resistive forces of 500 N act on it. A student calculates its acceleration.",
     ["a = F ÷ m", "= 2000 ÷ 1000", "= 2 m/s²"], 1,
     [o("= (2000 − 500) ÷ 1000", True),
      o("= (2000 + 500) ÷ 1000", why="The resistive forces act backwards, against the driving force, so subtract them."),
      o("= 2000 ÷ (1000 − 500)", why="The 500 N is a force, so it comes off the driving force, not the mass."),
      o("= 2000 ÷ (1000 + 500)", why="The 500 N is a force, not a mass. Subtract it from the driving force.")],
     "F in a = F ÷ m is the resultant force: 2000 − 500 = 1500 N. a = 1500 ÷ 1000 = 1.5 m/s².",
     ["resultant force", "acceleration"], carried=[2], practice=True)

# S9
spot("S9-61", "P1.18", 2, "A coin has a mass of 5 g. On Earth, g = 10 N/kg. A student gives its weight in mN.",
     ["W = m × g", "= 0.005 × 10", "= 0.05 N", "= 5 mN"], 3,
     [o("= 50 mN", True),
      o("= 0.5 mN", why="1 N = 1000 mN, so multiply by 1000: 0.05 × 1000 = 50 mN."),
      o("= 500 mN", why="0.05 × 1000 = 50, not 500."),
      o("= 0.000 05 mN", why="That divides by 1000. There are 1000 mN in 1 N, so multiply: 0.05 × 1000 = 50 mN.")],
     "1 N = 1000 mN, so 0.05 N = 50 mN.", ["weight", "millinewton"], practice=True)

spot("S9-62", "P1.18", 1, "A climber has a mass of 60 kg. On Earth, g = 10 N/kg. A student calculates the climber's weight.",
     ["W = m × g", "= 60 × 10", "= 600 kg"], 2,
     [o("= 600 N", True),
      o("= 600 N/kg", why="N/kg is the unit of gravitational field strength. Weight is a force, in N."),
      o("= 600 g", why="Grams measure mass. Weight is a force, in N."),
      o("= 600 J", why="Joules measure energy. Weight is a force, in N.")],
     "Weight is a force, measured in newtons: 600 N.", ["weight", "newton"], practice=True)

spot("S9-63", "P1.18", 2, "A bag weighs 45 N on Earth, where g = 10 N/kg. A student calculates its mass.",
     ["W = m × g", "m = g ÷ W", "= 10 ÷ 45", "= 0.22 kg"], 1,
     [o("m = W ÷ g", True),
      o("m = W × g", why="W = m × g, so divide both sides by g: m = W ÷ g."),
      o("m = W − g", why="W = m × g is a multiplication, so undo it by dividing: m = W ÷ g."),
      o("m = g − W", why="Undo a multiplication by dividing, and the weight goes on top: m = W ÷ g.")],
     "m = W ÷ g = 45 ÷ 10 = 4.5 kg.", ["mass", "rearranging"], carried=[2, 3], practice=True)

spot("S9-64", "P1.18", 1, "A student writes about an astronaut.",
     ["An astronaut travels from the Earth to the Moon.", "The gravitational field strength on the Moon is smaller than on Earth.",
      "So her weight on the Moon is smaller than on Earth.", "Her mass on the Moon is smaller as well."], 3,
     [o("Her mass on the Moon is the same as on Earth.", True),
      o("Her mass on the Moon is larger than on Earth.", why="Mass is the amount of matter. It doesn't depend on where she is."),
      o("Her mass on the Moon is zero.", why="She still has all her matter on the Moon, so her mass hasn't changed."),
      o("Her mass on the Moon is a sixth of her mass on Earth.", why="Her weight is about a sixth, because g is smaller. Her mass is the same.")],
     "Weight depends on g; mass doesn't. Her mass is the same everywhere.", ["mass", "weight"], practice=True)
