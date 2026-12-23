# Forces and motion stars S10 (Falling objects and terminal velocity), S11 (Stopping distances), S12 (Stretching and Hooke's law).
# Exec'd by build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions; misconceptions from the private exam analysis (examiner comments). Rules: data/questions/README.md.
# Line graphs: labels are drawn just right of each line's last point, so they are one letter and the stem says what each shows.
import math


def r6(x):
    """Round away float noise so every answer is exact."""
    return round(x, 9)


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
    """Give one split question (a, b or c) its own worked working."""
    next(i for i in items if i["id"] == item_id)["feedback"] = fb


# =====================================================================
# S10 Falling objects and terminal velocity (P1.21)
# =====================================================================

cols("S10-01", "P1.21", 1, "A skydiver falls vertically through still air. Ignore upthrust. Name the two main forces on her. Choose one answer in each column.",
     [("The downward force", [o("Weight", True),
                              o("Air resistance", why="Air resistance acts upwards on a falling object, against her motion. The downward force is her weight."),
                              o("Mass", why="Mass is the amount of matter in her, measured in kg. It is not a force. The downward force is her weight."),
                              o("Thrust", why="Nothing is pushing her down like an engine. The downward force is her weight.")]),
      ("The upward force", [o("Air resistance", True),
                            o("Weight", why="Weight acts downwards. The upward force on her is air resistance (drag)."),
                            o("Lift", why="Lift is the upward force on a wing moving through air. On a falling skydiver it is air resistance (drag)."),
                            o("Normal reaction", why="A normal reaction comes from a surface pushing back, like the ground. Nothing she touches is pushing up on her: the upward force is air resistance.")])],
     "Her weight is the gravitational force acting downwards. Air resistance acts upwards, opposing her fall.",
     ["weight", "air resistance", "drag"])

typed("S10-02", "P1.21", 1, "A ball falls through the air. Name the upward force on it that gets bigger as the ball falls faster.", "One or two words",
      ["air resistance", "drag", "air friction", "friction", "drag force", "air drag", "wind resistance", "friction from the air", "frictional force",
       "resistance of the air", "air resistance drag", "drag air resistance", "air resistance force", "resistance from the air", "force of air resistance", "frictional drag"],
      ["upthrust", "lift", "gravity", "weight", "reaction", "normal reaction", "reaction force", "thrust", "tension", "air pressure", "pressure",
       "resistance", "resultant force", "terminal velocity", "gravitational force", "mass"],
      ["air resistance", "Drag", "Air Resistance.", "air resistence", "friction", "air friction", "wind resistance", "drag force", "air resistanse", "air resistance (drag)", "resistance from the air",
       "air resistance force upwards", "the air resistance acting upwards", "drag from the air", "upward drag force"],
      ["downward drag", "drag acts down", "no air resistance", "upthrust", "lift", "gravity", "weight", "reaction", "thrust", "resistance", "pressure", "not air resistance", "upthrust from the air"],
      "The air pushes back on anything moving through it. This force is called air resistance or drag, and it gets bigger as the object goes faster.",
      ["air resistance", "drag"],
      rw={"upthrust": "Upthrust from air is tiny and doesn't depend on speed. The force that grows as the ball falls faster is air resistance (drag).",
          "lift": "Lift acts on wings. The force from the air on a falling ball is air resistance (drag).",
          "gravity": "Gravity pulls the ball down. The question asks for the upward force from the air: air resistance (drag).",
          "weight": "Weight acts downwards. The upward force from the air is air resistance (drag).",
          "gravitational force": "That acts downwards. The upward force from the air is air resistance (drag).",
          "reaction": "A reaction force comes from a surface the ball touches. The force from the air is air resistance (drag).",
          "normal reaction": "A normal reaction comes from a surface the ball touches. The force from the air is air resistance (drag).",
          "reaction force": "A reaction force comes from a surface the ball touches. The force from the air is air resistance (drag).",
          "thrust": "Thrust is a driving force, like from an engine. The force from the air is air resistance (drag).",
          "tension": "Tension is the force in a stretched rope or string. The force from the air is air resistance (drag).",
          "air pressure": "Name the force: air resistance (drag).",
          "pressure": "Pressure is not a force. The force from the air is air resistance (drag).",
          "resistance": "Say which resistance: air resistance (or drag). 'Resistance' alone could be electrical.",
          "resultant force": "The resultant force is what's left when all the forces are combined. The force from the air is air resistance (drag).",
          "terminal velocity": "Terminal velocity is a speed, not a force. The force from the air is air resistance (drag).",
          "mass": "Mass is not a force. The force from the air is air resistance (drag)."},
      accept_if=[["air", "resistance"], ["drag"], ["air", "friction"]],
      reject_words=["upthrust", "lift", "not", "weight", "gravity", "gravitational", "downwards", "down", "downward", "no", "without", "zero"],
      not_with=["S10-01"])

typed("S10-03", "P1.21", 1, "A stone falls through the air. Name the downward force on it.", "One to three words",
      ["weight", "its weight", "the weight of the stone", "weight of stone", "gravitational force", "force of gravity", "gravitational pull", "pull of gravity",
       "force due to gravity", "gravitational attraction", "weight force", "earth's gravitational pull", "gravitational force of earth", "weight w",
       "pull of the earth", "earth's pull", "pull of earth", "the earth's pull", "gravitational pull of the earth", "gravity force", "the force due to gravity"],
      ["gravity", "earth's gravity", "gravity pulling it down", "gravity of the earth", "mass", "gravitational field strength", "g", "acceleration", "air resistance", "drag", "upthrust", "pressure", "air pressure", "momentum",
       "g force", "terminal velocity", "downforce"],
      ["weight", "Weight.", "wieght", "weigth", "force of gravity", "gravitational force", "its weight", "Gravitational pull", "weight force", "weight (gravity)",
       "gravitational pull of the Earth", "the weight of the stone", "pull of the earth", "the earths pull", "Earth's gravitational pull", "earths pull on it",
       "gravity force", "force due to gravity", "pull of gravity", "the pull of the Earth"],
      ["gravity", "mass", "g", "gravitational field strength", "air resistance", "acceleration", "the earths gravity", "gravity pulling it down"],
      "The downward force on a falling object is its weight, caused by the Earth's gravity. W = m × g, where g is the gravitational field strength.",
      ["weight", "gravitational field strength"],
      rw={"gravity": "Gravity is the cause. Give the name of the force: weight (or gravitational force).",
          "earth's gravity": "Name the force: weight (or the Earth's gravitational pull). 'Gravity' on its own isn't credited.",
          "gravity of the earth": "Name the force: weight (or the Earth's gravitational pull). 'Gravity' on its own isn't credited.",
          "gravity pulling it down": "Name the force: weight (or gravitational force). 'Gravity' on its own isn't credited.",
          "g force": "g is the gravitational field strength, not a force. The force is weight.",
          "mass": "Mass is measured in kg and is not a force. The force is weight = mass × g.",
          "gravitational field strength": "That is g, in N/kg. The force is weight = mass × g.",
          "g": "g is the gravitational field strength. The force is weight.",
          "acceleration": "Acceleration is not a force. The downward force is weight.",
          "air resistance": "Air resistance acts upwards on a falling object. The downward force is weight.",
          "drag": "Drag acts upwards on a falling object. The downward force is weight.",
          "upthrust": "Upthrust acts upwards. The downward force is weight.",
          "pressure": "Pressure is not a force. The downward force is weight.",
          "air pressure": "Air pressure is not the force pulling it down. The downward force is weight.",
          "momentum": "Momentum is not a force. The downward force is weight.",
          "terminal velocity": "Terminal velocity is a speed. The downward force is weight.",
          "downforce": "Downforce is a car-racing term for air pushing down on a moving car. The force pulling a stone down is its weight."},
      accept_if=[["weight"], ["gravitational", "force"], ["gravitational", "pull"], ["force", "gravity"], ["pull", "gravity"], ["pull", "earth"], ["earths", "pull"]],
      reject_words=["mass", "air", "drag", "upthrust", "resistance", "not", "no", "without"],
      not_with=["S10-01"])

cols("S10-04", "P1.21", 2, "A skydiver falls from rest and reaches terminal velocity before she opens her parachute. How does her weight compare with the air resistance on her at each moment? Choose one answer in each column.",
     [("Just after she jumps", [o("Weight is bigger", True),
                                o("They are equal", why="Her speed is still low, so air resistance is small. Weight is bigger, so she speeds up."),
                                o("Air resistance is bigger", why="Just after she jumps her speed is low, so air resistance is small. She speeds up because weight is bigger.")]),
      ("At terminal velocity", [o("Weight is bigger", why="If weight were bigger she would still be speeding up. At terminal velocity the forces are balanced."),
                                o("They are equal", True),
                                o("Air resistance is bigger", why="Then she would slow down. At terminal velocity her speed is constant, so the forces are equal.")]),
      ("Just after the parachute opens", [o("Weight is bigger", why="Her weight hasn't changed, but the big parachute suddenly makes air resistance much bigger. That is why she slows down."),
                                          o("They are equal", why="The parachute makes air resistance jump up while she is still moving fast, so it is bigger than her weight and she slows down."),
                                          o("Air resistance is bigger", True)])],
     "Speeding up: weight > air resistance. Terminal velocity: weight = air resistance. Parachute just opened: air resistance > weight, so she slows down (still moving downwards).",
     ["terminal velocity", "weight", "air resistance", "resultant force"], not_with=["S10-17"], scale=True)

twotier("S10-05", "P1.21", 2, "A ball is dropped from a high tower. It speeds up as it falls but has not yet reached terminal velocity. Take downwards as positive.",
        "What happens to its acceleration as it speeds up?",
        [o("It decreases", True),
         o("It increases", why="Its speed increases, but its acceleration gets smaller, because the resultant force gets smaller."),
         o("It stays the same", why="That would be true with no air. Air resistance grows as the ball speeds up, so the resultant force and the acceleration fall."),
         o("It becomes negative", why="The ball is moving downwards, so a negative acceleration would act upwards and slow it down. Its downward acceleration stays positive until terminal velocity.")],
        "Why?",
        [o("Faster motion means more air resistance, so the resultant force is smaller.", True, sup="It decreases"),
         o("Its speed grows, so the resultant force on it grows too.", why="A bigger speed means more air resistance, which makes the resultant force smaller, not bigger.", sup="It increases"),
         o("Its weight doesn't change, so the resultant force doesn't change.", why="Weight stays the same, but air resistance grows, so the resultant force (weight − air resistance) falls.", sup="It stays the same"),
         o("Air resistance grows with speed, so it soon becomes bigger than the weight.", why="Air resistance only rises until it equals the weight. It never gets bigger than the weight while the ball falls freely.", sup="It becomes negative")],
        "The resultant force is weight − air resistance. As speed rises, air resistance rises, so the resultant force and the acceleration fall. The ball still speeds up, but more slowly, until the forces balance.",
        ["acceleration", "air resistance", "resultant force"], not_with=["S10-21"])

mcq("S10-06", "P1.21", 1, "Why does the air resistance on a falling stone increase as it falls?",
    [o("Its speed increases.", True),
     o("Its weight increases.", why="Its weight stays the same as it falls. Air resistance grows because the stone is moving faster."),
     o("Its acceleration increases.", why="Its acceleration actually decreases as it falls. Air resistance depends on speed, and the speed increases."),
     o("Its mass increases.", why="The stone's mass doesn't change as it falls. Air resistance grows because it is moving faster.")],
    "The faster an object moves through air, the bigger the air resistance on it.",
    ["air resistance", "speed"], not_with=[])

typed("S10-07", "P1.21", 1, "A falling object stops speeding up when the air resistance on it equals its weight. It then falls at a steady speed. What is this speed called?", "Two words",
      ["terminal velocity", "terminal speed", "terminal velocity speed", "its terminal velocity", "terminal v", "terminal velocities"],
      ["constant velocity", "constant speed", "steady speed", "maximum speed", "max speed", "top speed", "final velocity", "final speed", "equilibrium", "free fall",
       "velocity", "speed", "average speed", "escape velocity", "uniform velocity", "balanced", "zero", "maximum velocity", "terminal acceleration", "terminal force", "terminal"],
      ["terminal velocity", "Terminal Velocity", "terminal speed", "terminal velosity", "termianl velocity", "teminal velocity", "terminal veloctiy", "terminal velocity (constant speed)",
       "its terminal speed", "the terminal velocity of the object"],
      ["zero terminal velocity", "no terminal speed", "constant velocity", "maximum speed", "top speed", "final velocity", "velocity", "steady speed", "free fall", "terminal acceleration", "terminal force",
       "not terminal velocity", "terminal point", "terminal", "Terminal."],
      "When air resistance equals weight, the resultant force is zero, so the object stops accelerating and falls at its terminal velocity.",
      ["terminal velocity"],
      rw={"constant velocity": "The speed is constant, but the question asks for its name: terminal velocity.",
          "constant speed": "The speed is constant, but the question asks for its name: terminal velocity.",
          "steady speed": "That's in the question. Give its name: terminal velocity.",
          "uniform velocity": "The speed is uniform, but its name is terminal velocity.",
          "maximum speed": "Give the physics name: terminal velocity. (It isn't always the fastest an object goes: a parachutist slows down to a new, lower terminal velocity.)",
          "max speed": "Give the physics name: terminal velocity.",
          "top speed": "Give the physics name: terminal velocity.",
          "final velocity": "Final velocity is the velocity at the end of a chosen time interval. Terminal velocity is the steady velocity reached when the forces balance.",
          "final speed": "Final speed is the speed at the end of any motion. The speed where the forces balance is the terminal velocity.",
          "equilibrium": "The forces are in balance, but the speed is called the terminal velocity.",
          "free fall": "Free fall means falling with only weight acting. The steady speed reached with air resistance is the terminal velocity.",
          "velocity": "Which velocity? Its name is terminal velocity.",
          "speed": "Which speed? Its name is terminal velocity.",
          "average speed": "Its name is terminal velocity.",
          "escape velocity": "Escape velocity is about leaving a planet. A steady falling speed is the terminal velocity.",
          "balanced": "The forces are balanced. The speed is called the terminal velocity.",
          "zero": "The resultant force is zero, but the speed isn't. Its name is terminal velocity.",
          "maximum velocity": "Give the physics name: terminal velocity.",
          "terminal acceleration": "At this point the acceleration is zero. The steady speed is the terminal velocity.",
          "terminal force": "The question asks for the name of the speed: terminal velocity.",
          "terminal": "Give the full name: terminal velocity."},
      accept_if=[["terminal", "velocity"], ["terminal", "speed"]],
      reject_words=["not", "isnt", "zero", "no", "without"], not_with=[])

mcq("S10-08", "P1.21", 1, "A skydiver of mass 65 kg is falling at her terminal velocity. g = 10 N/kg. What is the resultant force on her?",
    [o("0 N", True),
     o("65 N", why="65 is her mass in kg, not a force. At terminal velocity the forces on her are balanced, so the resultant force is zero."),
     o("650 N", why="650 N is her weight. At terminal velocity the air resistance is also 650 N, upwards, so the two cancel and the resultant force is zero."),
     o("10 N", why="10 N/kg is g, the force on each kilogram, not a force on her. At terminal velocity her weight and the air resistance cancel, so the resultant force is zero.")],
    "At terminal velocity the weight (650 N) and the air resistance (650 N) are equal and opposite, so the resultant force is zero and the speed stays constant.",
    ["terminal velocity", "resultant force"], not_with=["S10-07"])

# ---------- resultant force on a falling skydiver ----------
v = []
for W, D in [(800, 300), (700, 250), (600, 450), (750, 500), (900, 350)]:
    v.append({"intro": "A skydiver of weight %d N is falling." % W, "W": W, "m": W // 10, "D": D, "answer": W - D})
for W, D in [(800, 2000), (700, 1500), (650, 1800), (900, 2500)]:
    v.append({"intro": "A skydiver of weight %d N has just opened his parachute." % W, "W": W, "m": W // 10, "D": D, "answer": D - W})
for m, D in [(75, 450), (80, 320), (65, 200), (90, 600), (85, 350)]:
    v.append({"intro": "A skydiver of mass %d kg is falling (g = 10 N/kg)." % m, "W": m * 10, "m": m, "D": D, "answer": m * 10 - D})
numeric("S10-09", "P1.21", 1, "{intro} At one moment the air resistance on him is {D} N. What is the size of the resultant force on him?", "N", v,
        "The two forces act in opposite directions, so the resultant force is the bigger force minus the smaller one.\nUse weight = mass × g, with g as 10 N/kg, when you are given a mass.",
        ["resultant force", "weight", "air resistance"], wrong_from=["W+D", "W", "D", "m+D", "D-m"])
split("S10-09", lambda v: 0 if "weight" in v["intro"] and "parachute" not in v["intro"] else 1 if "parachute" in v["intro"] else 2,
      notes=("weight given, speeding up", "parachute just opened", "mass given"), levels=(1, 2, 2))
setfb("S10-09a", "The weight acts down and the air resistance acts up, so take the smaller force from the bigger one.\nResultant force = {W} − {D}\nResultant force = {answer} N")
setfb("S10-09b", "The weight acts down and the air resistance acts up. With the parachute just open, the air resistance is the bigger force.\nResultant force = {D} − {W}\nResultant force = {answer} N")
setfb("S10-09c", "Find his weight first, with g = 10 N/kg.\nW = m × g\nW = {m} × 10\nW = {W} N\nThe weight acts down and the air resistance acts up.\nResultant force = {W} − {D}\nResultant force = {answer} N")

v = []
for m in [60, 72, 85, 90, 55]:
    v.append({"desc": "A skydiver of mass %d kg falls" % m, "x": m, "m": m, "answer": m * 10})
for name, g in [("hailstone", 2), ("shuttlecock", 5), ("table-tennis ball", 2.7), ("paper cone", 3), ("sycamore seed", 0.4)]:
    v.append({"desc": "A %s of mass %s g falls" % (name, g), "x": g, "m": r6(g / 1000), "answer": r6(g / 100), "ms": nf(g / 1000), "ans": nf(g / 100)})
for m, e, what in [(68, 12, "equipment"), (75, 15, "a parachute"), (62, 10, "a suit and pack"), (80, 14, "a parachute")]:
    v.append({"desc": "A parachutist of mass %d kg, carrying %s of mass %d kg, falls with the parachute open" % (m, what, e) if what == "a parachute"
              else "A skydiver of mass %d kg, wearing %s of mass %d kg, falls" % (m, what, e), "x": m, "e": e, "m": m + e, "answer": (m + e) * 10})
numeric("S10-10", "P1.21", 2, "{desc} at terminal velocity. g = 10 N/kg. What is the size of the air resistance at this moment?", "N", v,
        "At terminal velocity the air resistance equals the weight. Weight = mass × g, with the mass in kg (grams ÷ 1000) and every mass that is falling added together.",
        ["terminal velocity", "weight", "air resistance"], wrong_from=["m", "x*10", "m/10", "x"])
split("S10-10", lambda v: 0 if v["desc"].startswith("A skydiver of mass") and "wearing" not in v["desc"] else 1 if " g falls" in v["desc"] else 2,
      notes=("mass in kg", "mass in grams", "two masses to add"), levels=(2, 2, 3))
setfb("S10-10a", "At terminal velocity the air resistance equals the weight.\nW = m × g\nW = {m} × 10\nW = {answer} N")
setfb("S10-10b", "At terminal velocity the air resistance equals the weight. Change the mass to kg first: {x} g is {ms} kg.\nW = m × g\nW = {ms} × 10\nW = {ans} N")
setfb("S10-10c", "At terminal velocity the air resistance equals the weight of everything that is falling.\nTotal mass = {x} + {e}\nTotal mass = {m} kg\nW = m × g\nW = {m} × 10\nW = {answer} N")

v = []
for m, D in [(80, 400), (60, 420), (75, 600), (50, 200), (90, 540), (70, 210), (100, 250), (64, 320)]:
    v.append({"m": m, "D": D, "answer": r6((m * 10 - D) / m), "W": m * 10, "FR": m * 10 - D, "ans": nf((m * 10 - D) / m)})
numeric("S10-11", "P1.21", 3, "A skydiver of mass {m} kg is falling. At one moment the air resistance on her is {D} N. g = 10 N/kg. What is the size of her downward acceleration at this moment?", "m/s²", v,
        "First her weight:\nW = m × g\nW = {m} × 10\nW = {W} N\nThe air resistance acts against the weight.\nResultant force = {W} − {D}\nResultant force = {FR} N\nThen the acceleration:\nF = m × a\n{FR} = {m} × a\na = {FR} ÷ {m}\na = {ans} m/s²\nUsing the weight alone (an acceleration of 10 m/s²) ignores the air resistance.",
        ["acceleration", "resultant force", "weight"], wrong_from=["D/m", "(m*10+D)/m", "m*10/m", "m*10-D", "(m-D)/m"])

# ---------- reading the terminal velocity from a velocity-time graph ----------
v = []
TS = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30]
for vt in [36, 40, 44, 48, 50, 52, 56, 60]:
    d = {"vt": vt, "answer": vt}
    for k, t in enumerate(TS):
        d["p%d" % k] = round(vt * math.tanh(10 * t / vt), 1)
    d["p1"] = 10.0   # first second: a is g, 10 m/s², as everywhere else in the course
    v.append(d)
numeric("S10-12", "P1.21", 1, "The graph shows the velocity of a skydiver from the moment she jumps. What is her terminal velocity?", "m/s", v,
        "Terminal velocity is the steady velocity where the line levels off and becomes horizontal.",
        ["terminal velocity", "velocity-time graph"], wrong_from=["vt/2", "vt*30"],
        graph=dict(kind="line", xlabel="time in s", ylabel="velocity in m/s", xmax=30, ymax=70, xstep=5, ystep=10,
                   lines=[dict(pts=[[t, "{p%d}" % k] for k, t in enumerate(TS)])]),
        tol=dict(abs=2))

PARA = [[0, 0], [1, 9.9], [2, 19.0], [3, 26.9], [4, 33.2], [5, 38.1], [6, 41.8], [8, 46.1], [10, 48.2], [12, 49.2], [15, 49.8], [18, 50], [30, 50],
        [31, 28], [32, 16], [33, 10], [34, 7], [35, 5.6], [36, 5], [50, 5]]
PG = dict(kind="line", xlabel="time in s", ylabel="velocity in m/s", xmax=50, ymax=60, xstep=10, ystep=10, lines=[dict(pts=PARA)])
mcq("S10-13", "P1.21", 2, "The graph shows the velocity of a skydiver as she falls. She opens her parachute part-way down. During which time is the resultant force on her upwards?",
    [o("30 s to 35 s", True),
     o("0 s to 5 s", why="Her velocity is increasing here, so the resultant force is downwards: weight is bigger than air resistance."),
     o("20 s to 25 s", why="Her velocity is constant here (terminal velocity), so the resultant force is zero."),
     o("40 s to 45 s", why="Her velocity is constant here at a new, lower terminal velocity, so the resultant force is zero.")],
    "An upward resultant force makes a falling object slow down. That happens just after the parachute opens, when air resistance is bigger than her weight. She still moves downwards.",
    ["resultant force", "terminal velocity", "velocity-time graph"], graph=PG, not_with=["S10-14"])

multi("S10-14", "P1.21", 2, "The graph shows the velocity of a skydiver as she falls. She opens her parachute part-way down. During which times is the resultant force on her zero? Choose all that apply.",
      [o("20 s to 25 s", True), o("40 s to 45 s", True),
       o("0 s to 5 s", why="Her velocity is increasing, so there is a downward resultant force: weight is bigger than air resistance."),
       o("30 s to 35 s", why="Her velocity is falling, so there is an upward resultant force: air resistance is bigger than her weight.")],
      "The resultant force is zero wherever the velocity is constant: at her first terminal velocity (before the parachute opens) and at her second, lower one.",
      ["resultant force", "terminal velocity", "velocity-time graph"], graph=PG)

twotier("S10-15", "P1.21", 2, "A skydiver is falling at terminal velocity. She opens her parachute.",
        "What happens to her motion just after the parachute opens?",
        [o("She slows down, but still falls", True),
         o("She moves upwards for a short time", why="It can look like that on film, because the camera falls past her. She keeps moving downwards, just more slowly."),
         o("She keeps falling at the same speed", why="Opening the parachute changes the forces, so her speed changes. She slows down."),
         o("She speeds up as she falls", why="The parachute makes the air resistance much bigger, so she slows down, not speeds up.")],
        "Why?",
        [o("Air resistance is now bigger than her weight, so the resultant force is upwards.", True, sup="She slows down, but still falls"),
         o("Air resistance is now bigger than her weight, so she has to go up for a moment.", why="An upward resultant force changes her velocity upwards: she slows down while still moving down.", sup="She moves upwards for a short time"),
         o("Air resistance is now equal to her weight, so the resultant force is zero.", why="The parachute makes air resistance jump up, so the forces are no longer balanced.", sup="She keeps falling at the same speed"),
         o("Her weight is now bigger than air resistance, so the resultant force is downwards.", why="Her weight hasn't changed, and the parachute makes air resistance much bigger, so the resultant force is upwards.", sup="She speeds up as she falls")],
        "Opening the parachute suddenly increases the air resistance. Air resistance > weight, so the resultant force is upwards and she decelerates, while still moving downwards.",
        ["resultant force", "air resistance", "terminal velocity"], not_with=["S10-04"])

mcq("S10-16", "P1.21", 2, "With her parachute open, a skydiver reaches a new terminal velocity. Why is it lower than her terminal velocity before?",
    [o("The parachute gives more drag at each speed, so the forces balance at a lower speed.", True),
     o("The parachute makes her weight smaller, so the forces balance at a lower speed.", why="Her weight (mass × g) doesn't change. The parachute's large area gives much more air resistance at each speed."),
     o("The parachute adds upthrust to the air resistance, so the forces balance at a lower speed.", why="The upward force from the parachute is air resistance (drag), not upthrust. Its large area gives much more air resistance at each speed."),
     o("The parachute keeps air resistance the same at all speeds, so the forces balance at a lower speed.", why="Air resistance still grows with speed. The parachute's large area just gives much more air resistance at each speed.")],
    "A parachute gives much more air resistance at each speed. Air resistance balances her weight at a lower speed, so the new terminal velocity is lower.",
    ["terminal velocity", "air resistance"])

multi("S10-17", "P1.21", 2, "A raindrop of constant mass falls vertically at its terminal velocity. Ignore upthrust. Which statements are true? Choose all that apply.",
      [o("The resultant force on it is zero.", True),
       o("Its acceleration is zero.", True),
       o("The air resistance on it is smaller than its weight.", why="Then there would be a downward resultant force and it would still be speeding up. At terminal velocity the two forces are equal."),
       o("No forces act on it.", why="Two forces still act: weight and air resistance. They are balanced, so they cancel."),
       o("Its speed is slowly decreasing.", why="At terminal velocity the speed is constant: it neither increases nor decreases."),
       o("Its weight has become smaller than when it started to fall.", why="Its weight (mass × g) stays the same. Air resistance has grown until it equals the weight.")],
      "At terminal velocity, air resistance = weight. The forces are balanced, so the resultant force is zero, the acceleration is zero and the speed is constant.",
      ["terminal velocity", "resultant force", "acceleration"], not_with=["S10-08", "S10-04"])

twotier("S10-18", "P1.21", 3, "An astronaut drops a hammer on the Moon, which has no atmosphere. The hammer falls a long way into a deep crater.",
        "Does the hammer reach a terminal velocity?",
        [o("No, it keeps speeding up until it lands", True),
         o("Yes, at a lower speed than on Earth", why="Terminal velocity needs air resistance to grow until it balances the weight. With no air, nothing balances the hammer's weight."),
         o("Yes, at a higher speed than on Earth", why="With no air there is no air resistance, so the forces never balance and there is no terminal velocity at all."),
         o("No, it falls at a steady speed all the way", why="The Moon's gravity is weaker than the Earth's, but the hammer still has a weight. With nothing to balance it, the hammer speeds up all the way down.")],
        "Why?",
        [o("Nothing ever balances its weight, so it keeps accelerating.", True, sup="No, it keeps speeding up until it lands"),
         o("Its weight on the Moon is smaller, so air resistance balances it sooner.", why="There is no air on the Moon, so there is no air resistance to balance the weight.", sup="Yes, at a lower speed than on Earth"),
         o("With no air resistance to slow it, it reaches a higher steady speed.", why="With nothing to balance its weight, it never reaches a steady speed: it keeps accelerating.", sup="Yes, at a higher speed than on Earth"),
         o("There is no gravity on the Moon, so no resultant force acts on it.", why="The Moon's gravity is weaker than the Earth's, not zero. It gives the hammer a weight, which makes it speed up.", sup="No, it falls at a steady speed all the way")],
        "Terminal velocity happens when air resistance grows to equal the weight. With no air, only the weight acts, so the hammer keeps accelerating until it hits the ground.",
        ["terminal velocity", "air resistance", "weight"])

twotier("S10-19", "P1.21", 3, "Two balls have the same size, shape and surface texture, but one has twice the mass of the other. Both are dropped from a tall tower.",
        "Which ball has the higher terminal velocity?",
        [o("The heavier ball", True),
         o("The lighter ball", why="It is lighter, so a smaller air resistance balances its weight. It reaches that at a lower speed."),
         o("They have the same terminal velocity", why="Same size and shape means the same air resistance at each speed, but the heavier ball's weight is bigger, so it needs a higher speed to balance it.")],
        "Why?",
        [o("More air resistance is needed to balance its weight, so it must fall faster.", True, sup="The heavier ball"),
         o("Heavier objects always have a bigger acceleration caused by gravity.", why="Without air resistance all objects fall with the same acceleration. The heavier ball is faster at the end only because it needs more air resistance to balance its weight.", sup="The heavier ball"),
         o("Lighter objects get less air resistance, so they keep speeding up for longer.", why="Air resistance depends on speed, size and shape, not mass. The lighter ball is balanced at a lower speed.", sup="The lighter ball"),
         o("Same size and shape gives the same air resistance, so the speeds must match.", why="Air resistance must equal the weight at terminal velocity, and the weights are different.", sup="They have the same terminal velocity")],
        "At terminal velocity, air resistance = weight. The heavier ball needs more air resistance, and for the same shape that means a higher speed.",
        ["terminal velocity", "air resistance", "weight"])

mcq("S10-20", "P1.21", 2, "A skydiver at terminal velocity changes from a spread-out position to a head-down dive. Her frontal area becomes smaller. What happens next?",
    [o("Air resistance falls at first, and she speeds up to a higher terminal velocity.", True),
     o("Air resistance falls at first, and she slows to a lower terminal velocity.", why="Less air resistance leaves her weight bigger, so the resultant force is downwards: she speeds up, not down."),
     o("Air resistance rises at first, and she speeds up to a higher terminal velocity.", why="A smaller area gives less air resistance at the same speed, not more."),
     o("Air resistance rises at first, and she slows to a lower terminal velocity.", why="That is what a bigger area does, like opening a parachute. A smaller area gives less air resistance, so she speeds up.")],
    "Smaller area: less air resistance at the same speed, so weight > air resistance and she speeds up. Air resistance grows again until it equals her weight at a higher terminal velocity.",
    ["terminal velocity", "air resistance", "resultant force"])

spot("S10-21", "P1.21", 2, "A student explains how a dropped ball's motion changes as it falls.",
     ["At first, the ball's weight is bigger than the air resistance.", "So the ball accelerates downwards.",
      "As it falls, the air resistance increases, so the ball slows down.", "Then the air resistance equals the weight, and the ball falls at terminal velocity."], 2,
     [o("As it falls, the air resistance increases, so its acceleration decreases.", True),
      o("As it falls, the air resistance increases, so its acceleration increases.", why="More air resistance makes the resultant force smaller, so the acceleration gets smaller, not bigger."),
      o("As it falls, its weight decreases, so its acceleration decreases.", why="The ball's weight doesn't change as it falls. The acceleration falls because air resistance grows."),
      o("As it falls, its weight decreases, so its acceleration increases.", why="The ball's weight doesn't change as it falls, and its acceleration gets smaller, not bigger.")],
     "The ball keeps speeding up until terminal velocity. Air resistance grows, so the resultant force and the acceleration get smaller. Examiners reject 'it slows down'.",
     ["acceleration", "air resistance", "terminal velocity"], not_with=["S10-05", "S10-22"])

mcq("S10-22", "P1.21", 2, "A heavy ball is dropped from a very tall tower and falls until it reaches terminal velocity. Take downwards as the positive direction. Which describes the shape of its velocity-time graph?",
    [o("A curve that gets less steep, then becomes horizontal", True),
     o("A curve that gets less steep, then slopes back down", why="Sloping down would mean the ball slows down. Air resistance only grows until it equals the weight, so the speed then stays constant."),
     o("A curve that gets steeper, then becomes horizontal", why="Getting steeper would mean the acceleration is increasing. It decreases as air resistance grows."),
     o("A curve that gets steeper, then slopes back down", why="Two slips: the acceleration decreases as air resistance grows, so the curve gets less steep, and at terminal velocity the speed stays constant, so it becomes horizontal.")],
    "The gradient of a velocity-time graph is the acceleration. It starts steep (about 10 m/s²), gets less steep as air resistance grows, and becomes horizontal at terminal velocity.",
    ["terminal velocity", "velocity-time graph", "acceleration"], not_with=["S10-12", "S10-21"])


# =====================================================================
# S11 Stopping distances (P1.19 stopping = thinking + braking, P1.20 factors)
# =====================================================================

typed("S11-01", "P1.19", 1, "Complete the sentence. Stopping distance is thinking distance plus ________ distance.", "One word",
      ["braking", "breaking", "brake", "braking distance", "breaking distance", "brake distance", "brakeing"],
      ["thinking", "stopping", "reaction", "reacting", "skidding", "slowing", "total", "travelling", "driving", "stop"],
      ["braking", "Braking", "breaking", "braking distance", "brakng", "brakign", "BRAKING."],
      ["thinking", "stopping", "reaction", "skidding", "total"],
      "Stopping distance is the thinking distance plus the braking distance. Thinking distance is covered during the reaction time; braking distance while the brakes slow the car.",
      ["stopping distance", "thinking distance", "braking distance"],
      rw={"thinking": "Thinking distance is already in the sentence. The other part is the braking distance.",
          "stopping": "Stopping distance is the total. The two parts are thinking distance and braking distance.",
          "reaction": "The distance covered during the reaction time is the thinking distance, already in the sentence. The other part is the braking distance.",
          "reacting": "The distance covered while reacting is the thinking distance, already in the sentence. The other part is the braking distance.",
          "skidding": "A car need not skid. The distance covered while the brakes slow it is the braking distance.",
          "slowing": "Use the name examiners want: braking distance.",
          "total": "The total is the stopping distance. The missing part is the braking distance.",
          "travelling": "Name the part: braking distance.",
          "driving": "Name the part: braking distance.",
          "stop": "The total is the stopping distance. The missing part is the braking distance."},
      not_with=["S11-02", "S11-03"])

typed("S11-02", "P1.19", 1, "A driver sees a hazard and brakes. The car travels some distance during the driver's reaction time, before the brakes come on. What is this distance called?", "One or two words",
      ["reaction distance", "the reaction distance", "thinking distance", "thinking", "the thinking distance", "think distance", "thinking dist"],
      ["braking distance", "braking", "stopping distance", "stopping", "reaction", "reaction time", "breaking distance",
       "skidding distance", "total distance", "thinking time", "safe distance", "displacement", "reaction time distance"],
      ["reaction distance", "thinking distance", "Thinking", "thinking distance.", "thinkng distance", "Thinking Distance", "thnking distance"],
      ["braking distance", "stopping distance", "reaction time", "thinking time"],
      "The distance travelled during the driver's reaction time is called the thinking distance, also known as the reaction distance. Then the braking distance is travelled while the brakes slow the car.",
      ["thinking distance", "reaction time"],
      rw={"braking distance": "Braking distance comes after the brakes are on. Before that, during the reaction time, the car travels the thinking distance.",
          "braking": "Braking comes after the reaction time. The distance during the reaction time is the thinking distance.",
          "breaking distance": "Braking distance comes after the brakes are on. During the reaction time the car travels the thinking distance.",
          "stopping distance": "Stopping distance is the total. The part during the reaction time is the thinking distance.",
          "stopping": "Stopping distance is the total. The part during the reaction time is the thinking distance.",
          "reaction": "Its name is the thinking distance (covered during the reaction time).",
          "reaction time": "Reaction time is a time in seconds. The distance covered in it is the thinking distance.",
          "thinking time": "That is a time. The distance is the thinking distance.",
          "reaction time distance": "It's the distance covered in the reaction time, but its name is the thinking distance.",
          "skidding distance": "The car hasn't started braking yet. This is the thinking distance.",
          "total distance": "The total is the stopping distance. This part is the thinking distance.",
          "safe distance": "This part of the stopping distance is the thinking distance.",
          "displacement": "Name the part of the stopping distance: thinking distance."}, model="thinking distance")

mcq("S11-03", "P1.19", 1, "What is the stopping distance of a car?",
    [o("The distance it travels from when the driver sees a hazard until it stops", True),
     o("The distance it travels from when the brakes come on until it stops", why="That is only the braking distance. The stopping distance adds the thinking distance, travelled before the brakes come on."),
     o("The distance it travels from when the driver sees a hazard until it reaches it", why="That is how far away the hazard is. The car may stop before it gets there: the stopping distance ends when the car stops."),
     o("The distance it travels from when the brakes come on until it reaches the hazard", why="It starts when the driver sees the hazard, not when the brakes come on, and it ends when the car stops, wherever the hazard is.")],
    "Stopping distance is the thinking distance plus the braking distance: everything from seeing the hazard to the car stopping.",
    ["stopping distance", "thinking distance", "braking distance"])

numeric("S11-04", "P1.19", 1, "A car's thinking distance is {t} m and its braking distance is {b} m. What is its stopping distance?", "m",
        [{"t": t, "b": b, "answer": r6(t + b), "ans": nf(t + b)} for t, b in [(12, 24), (9, 14), (15, 38), (18, 55), (6, 6), (21, 75), (10.5, 13.5)]],
        "Stopping distance is the thinking distance plus the braking distance.\nStopping distance = {t} + {b}\nStopping distance = {ans} m",
        ["stopping distance", "thinking distance", "braking distance"], wrong_from=["b-t", "t*b", "b", "t"], not_with=["S11-01"])

v = []
for vv, rt in [(15, 0.6), (20, 0.7), (25, 0.8), (12, 0.5), (30, 0.9)]:
    v.append({"v": vv, "vu": "m/s", "rt": rt, "ru": "s", "vs": vv, "rs": rt, "answer": r6(vv * rt)})
for vv, rt in [(20, 700), (25, 600), (18, 500), (30, 800), (15, 1200)]:
    v.append({"v": vv, "vu": "m/s", "rt": rt, "ru": "ms", "vs": vv, "rs": rt / 1000, "answer": r6(vv * rt / 1000)})
for vv, rt in [(72, 0.5), (54, 0.8), (90, 0.6), (108, 0.7), (36, 0.9)]:
    v.append({"v": vv, "vu": "km/h", "rt": rt, "ru": "s", "vs": r6(vv / 3.6), "rs": rt, "answer": r6(vv / 3.6 * rt)})
numeric("S11-05", "P1.20", 1, "A car travels at a steady {v} {vu}. The driver's reaction time is {rt} {ru}. What is the thinking distance?", "m", v,
        "Thinking distance is speed × reaction time, with the speed in m/s and the time in s (ms ÷ 1000; km/h ÷ 3.6).",
        ["thinking distance", "reaction time", "speed"], wrong_from=["v*rt", "vs/rs", "rs/vs", "vs+rs", "v*3.6*rs"])
for _v in v:
    _v.update(vS=nf(_v["vs"]), rS=nf(_v["rs"]), ans=nf(_v["answer"]))
split("S11-05", lambda v: 1 if v["ru"] == "ms" else 2 if v["vu"] == "km/h" else 0,
      notes=("m/s and seconds", "reaction time in ms", "speed in km/h"))
setfb("S11-05a", "Thinking distance is speed × reaction time.\nThinking distance = {v} × {rt}\nThinking distance = {ans} m")
setfb("S11-05b", "Change the reaction time to seconds first: {rt} ms is {rS} s.\nThinking distance is speed × reaction time.\nThinking distance = {v} × {rS}\nThinking distance = {ans} m")
setfb("S11-05c", "Change the speed to m/s first: {v} km/h is {vS} m/s (divide by 3.6).\nThinking distance is speed × reaction time.\nThinking distance = {vS} × {rt}\nThinking distance = {ans} m")

numeric("S11-06", "P1.20", 2, "A car travels at {v} m/s. Its thinking distance is {d} m. What is the driver's reaction time?", "s",
        [{"v": vv, "d": d, "answer": r6(d / vv), "ans": nf(d / vv)} for vv, d in [(20, 14), (15, 9), (25, 20), (30, 18), (12, 6), (18, 12.6), (22, 17.6)]],
        "Thinking distance is speed × reaction time.\n{d} = {v} × reaction time\nReaction time = {d} ÷ {v}\nReaction time = {ans} s",
        ["reaction time", "thinking distance"], wrong_from=["d*v", "v/d", "d-v"])

numeric("S11-07", "P1.19", 2, "A car travels at {v} m/s. The driver's reaction time is {rt} s and the braking distance is {b} m. What is the stopping distance?", "m",
        [{"v": vv, "rt": rt, "b": b, "answer": r6(vv * rt + b), "td": nf(vv * rt), "ans": nf(vv * rt + b)} for vv, rt, b in [(20, 0.7, 24), (15, 0.6, 14), (25, 0.8, 38), (30, 0.7, 54), (12, 0.5, 9), (18, 0.9, 20)]],
        "First the thinking distance:\nThinking distance is speed × reaction time.\nThinking distance = {v} × {rt}\nThinking distance = {td} m\nThen the stopping distance:\nStopping distance is the thinking distance plus the braking distance.\nStopping distance = {td} + {b}\nStopping distance = {ans} m",
        ["stopping distance", "thinking distance", "braking distance"], wrong_from=["v*rt", "b", "v*rt*b", "v+rt+b", "v/rt+b", "b-v*rt"])

numeric("S11-08", "P1.20", 3, "A driver's reaction time is normally {r1} s. While she uses a phone it is {r2} s. How much longer is her stopping distance at {v} m/s when she uses the phone?", "m",
        [{"v": vv, "r1": a, "r2": b, "answer": r6(vv * (b - a)), "dr": nf(b - a), "ans": nf(vv * (b - a))} for vv, a, b in [(20, 0.7, 1.5), (25, 0.6, 1.4), (15, 0.8, 2.0), (30, 0.7, 1.2), (18, 0.5, 1.5), (22, 0.6, 1.1)]],
        "Only the thinking distance changes: the braking distance doesn't depend on the driver.\nExtra reaction time = {r2} − {r1}\nExtra reaction time = {dr} s\nExtra distance is speed × extra reaction time.\nExtra distance = {v} × {dr}\nExtra distance = {ans} m",
        ["thinking distance", "reaction time", "stopping distance"], wrong_from=["v*r2", "v*r1", "v*(r2+r1)", "r2-r1"])

SV = [(20, 0.6, 4.6), (15, 0.8, 3.8), (25, 0.6, 5.6), (30, 0.8, 5.8), (10, 1.0, 4.0), (18, 0.6, 4.2)]
SG = dict(kind="line", xlabel="time in s", ylabel="velocity in m/s", xmax=6, ymax=30, xstep=0.2, ystep=5, lines=[dict(pts=[[0, "{v}"], ["{tr}", "{v}"], ["{ts}", 0]])])
numeric("S11-09", "P1.19", 2, "A driver sees a hazard at time 0 and brakes. The graph shows the car's velocity until it stops. What is the thinking distance?", "m",
        [{"v": a, "tr": b, "ts": c, "answer": r6(a * b), "ans": nf(a * b)} for a, b, c in SV],
        "The thinking distance is travelled at a constant {v} m/s until the brakes come on at {tr} s: the area of the rectangle under the flat part.\nThinking distance is speed × reaction time.\nThinking distance = {v} × {tr}\nThinking distance = {ans} m",
        ["thinking distance", "velocity-time graph", "reaction time"], wrong_from=["v*ts", "0.5*v*tr", "0.5*v*(ts-tr)", "v*(ts-tr)"],
        graph=SG, tol=dict(abs=0.6), not_with=["S11-10"])

numeric("S11-10", "P1.19", 3, "A driver sees a hazard at time 0 and brakes. The graph shows the car's velocity until it stops. What is the braking distance?", "m",
        [{"v": a, "tr": b, "ts": c, "answer": r6(0.5 * a * (c - b)), "bt": nf(c - b), "ans": nf(0.5 * a * (c - b))} for a, b, c in SV],
        "The braking distance is the area under the sloping part, from {tr} s to {ts} s: a triangle.\nBraking time = {ts} − {tr}\nBraking time = {bt} s\nTriangle area = ½ × base × height\nBraking distance = ½ × {bt} × {v}\nBraking distance = {ans} m\nMultiplying the initial speed by the braking time gives twice the braking distance, because the speed falls steadily to zero.",
        ["braking distance", "velocity-time graph"], wrong_from=["v*(ts-tr)", "0.5*v*ts", "v*ts", "v*tr", "0.5*v*ts+v*tr"],
        graph=SG, tol=dict(abs=1))

FC = ["Thinking distance only", "Braking distance only", "Both thinking and braking distance"]
cols("S11-11", "P1.20", 2, "Which part of a car's stopping distance does each change increase? Choose one answer in each column.",
     [("The driver is very tired", [o(FC[0], True), o(FC[1], why="Tiredness slows the driver's reactions. It doesn't change how well the car brakes."),
                                    o(FC[2], why="Tiredness affects the driver, not the car's brakes or tyres, so only the thinking distance increases.")]),
      ("The tyres are worn", [o(FC[1], True), o(FC[0], why="Worn tyres don't change the driver's reaction time. They grip the road less, so braking takes longer."),
                              o(FC[2], why="Worn tyres don't affect the driver's reactions, so the thinking distance stays the same.")]),
      ("The car is going faster", [o(FC[2], True), o(FC[0], why="Faster also means a longer braking distance: the brakes need longer to stop a faster car."),
                                   o(FC[1], why="Faster also means a longer thinking distance: the car covers more ground during the reaction time.")])],
     "Factors about the driver (tiredness, alcohol, drugs, distractions) increase the thinking distance. Factors about the car and road (worn tyres or brakes, wet or icy road, more mass) increase the braking distance. Speed increases both.",
     ["thinking distance", "braking distance", "stopping distance"], not_with=["S11-12"])

cols("S11-12", "P1.20", 2, "Which part of a car's stopping distance does each change increase? Choose one answer in each column.",
     [("The road is icy", [o(FC[1], True), o(FC[0], why="Ice doesn't change the driver's reaction time. It reduces the grip (friction), so braking takes longer."),
                           o(FC[2], why="Ice affects the grip of the tyres on the road, not the driver's reactions.")]),
      ("The driver has drunk alcohol", [o(FC[0], True), o(FC[1], why="Alcohol affects the driver, not the brakes. It makes the reaction time longer."),
                                        o(FC[2], why="Alcohol doesn't change how well the car brakes, so only the thinking distance increases.")]),
      ("The car is carrying a heavy load", [o(FC[1], True), o(FC[0], why="The load doesn't change the driver's reactions. More mass needs a longer distance to stop with the same braking force."),
                                            o(FC[2], why="The load doesn't change the driver's reaction time, so only the braking distance increases.")])],
     "Driver factors (alcohol, tiredness, distractions) lengthen the thinking distance. Car and road factors (more mass, icy or wet road, worn tyres or brakes) lengthen the braking distance.",
     ["thinking distance", "braking distance"])

multi("S11-13", "P1.20", 2, "Which of these increase the braking distance of a car? Choose all that apply.",
      [o("Worn brakes", True), o("A wet road", True), o("Extra passengers and luggage", True), o("A higher speed", True),
       o("A driver who has drunk alcohol", why="Alcohol slows the driver's reactions, so it increases the thinking distance, not the braking distance."),
       o("A driver talking on a phone", why="Distraction lengthens the reaction time, so it increases the thinking distance, not the braking distance."),
       o("A driver who is very tired", why="Tiredness lengthens the reaction time, so it increases the thinking distance, not the braking distance.")],
      "Braking distance depends on the car and the road: speed, mass, the brakes and tyres, and road conditions. Driver factors change the thinking distance instead.",
      ["braking distance", "thinking distance"], not_with=["S11-11", "S11-12", "S11-14"])

multi("S11-14", "P1.20", 2, "Which of these increase the thinking distance of a car? Choose all that apply.",
      [o("A driver who has taken drugs", True), o("A driver who is very tired", True), o("A higher speed", True), o("A driver distracted by a passenger", True),
       o("An icy road", why="Ice reduces grip, so it increases the braking distance. It doesn't change the driver's reactions."),
       o("Worn tyres", why="Worn tyres grip less, so they increase the braking distance, not the thinking distance."),
       o("A heavier car", why="More mass increases the braking distance. It doesn't change how long the driver takes to react.")],
      "Thinking distance is speed × reaction time. Anything that slows the driver's reactions, or a higher speed, increases it.",
      ["thinking distance", "reaction time"], not_with=["S11-11", "S11-12"])

typed("S11-15", "P1.20", 2, "Give one change, not to do with the driver's condition, that would increase a car's braking distance. Say which way it changes.", "A short phrase",
      ["less friction between the tyres and the road", "less friction between tyres and road", "less friction on the road", "less friction", "less grip", "less friction between the tyres and road", "less grip on the road", "reduced braking force", "smaller braking force", "a smaller braking force", "the road changes from dry to wet", "dry road becomes wet", "higher speed", "more speed", "faster", "going faster", "faster speed", "greater speed", "increased speed", "more mass", "bigger mass", "greater mass",
       "heavier car", "heavier", "heavy load", "more passengers", "wet road", "icy road", "ice", "wet", "snow", "rain", "oil on the road", "worn tyres", "worn brakes",
       "bald tyres", "worn out tyres", "worn out brakes", "slippery road", "gravel", "leaves on the road", "a wet road", "an icy road", "more weight",
       "bigger load", "more load", "larger load", "bad brakes", "faulty brakes", "damaged tyres", "smooth tyres", "under inflated tyres", "road going downhill",
       "heavier driver", "flat tyres", "going downhill", "greater weight", "bigger weight", "increased weight", "higher velocity", "greater velocity",
       "more velocity", "old tyres", "lower tyre pressure", "low tyre pressure", "loaded car", "towing a trailer", "more kinetic energy", "fully loaded"],
      ["speed", "mass", "weather", "road", "road condition", "tyres", "brakes", "alcohol", "drugs", "tiredness", "tired", "drunk", "phone", "distraction",
       "slower", "lower speed", "less mass", "lighter car", "dry road", "new tyres", "fog", "dark", "night", "reaction time", "visibility", "weight", "friction", "bad weather",
       "drunk driver", "tired driver", "more friction"],
      ["reduced braking force", "the road changes from dry to wet", "going faster", "Higher speed", "a heavier car", "wet road", "icy road", "worn tyres", "the road is icy", "the tyres are worn", "if the car is heavier",
       "more mass", "the brakes are worn", "car is going faster", "carrying more passengers", "wet roads", "worn tires", "increase the speed", "increased mass",
       "rain on the road", "less friction between the tyres and the road", "the road is wet", "less friction", "lower friction", "a heavy car", "poor road conditions", "less grip",
       "bigger load", "more load", "larger load", "bad brakes", "faulty brakes", "damaged tyres", "smooth tyres", "under-inflated tyres", "road going downhill",
       "heavier driver", "flat tyres", "damaged brakes", "driving downhill", "a heavier load in the boot",
       "greater weight", "bigger weight", "increased weight", "car carrying more weight", "higher velocity", "more velocity", "old tyres",
       "lower tyre pressure", "loaded car", "towing a trailer", "the car is fully loaded", "more kinetic energy", "higher speed of the car"],
      ["less worn tyres", "removing a trailer", "more oil in the engine", "speed", "mass", "weather", "tyres", "alcohol", "tired", "slower", "fog", "reaction time", "dry road", "lighter car", "friction", "bad weather", "drunk driver",
       "not worn tyres", "more friction", "a bad driver", "less weight", "lower velocity", "unloaded car", "new tyres", "higher tyre pressure"],
      "Braking distance increases with a higher speed, a bigger mass, a wet or icy road, and worn tyres or brakes. Examiners want the direction: 'a larger mass', not just 'mass'.",
      ["braking distance"],
      accept_if=[["fast"], ["faster"], ["higher", "speed"], ["greater", "speed"], ["more", "speed"], ["increase", "speed"], ["increased", "speed"], ["heavier"],
                 ["more", "mass"], ["greater", "mass"], ["bigger", "mass"], ["larger", "mass"], ["increase", "mass"], ["increased", "mass"], ["more", "passengers"],
                 ["heavy"], ["wet"], ["icy"], ["ice"], ["snow"], ["rain"], ["oil"], ["worn"], ["bald", "tyres"], ["bald", "tires"], ["slippery"], ["gravel"], ["leaves"],
                 ["less", "friction"], ["lower", "friction"], ["reduced", "friction"], ["low", "friction"], ["less", "grip"], ["reduced", "grip"], ["poor", "grip"],
                 ["poor", "road"], ["poor", "brakes"], ["poor", "tyres"], ["more", "load"], ["bigger", "load"], ["larger", "load"], ["bad", "brakes"],
                 ["faulty", "brakes"], ["damaged", "tyres"], ["damaged", "brakes"], ["smooth", "tyres"], ["flat", "tyres"], ["under", "inflated"], ["downhill"],
                 ["down", "hill"], ["more", "weight"], ["greater", "weight"], ["bigger", "weight"], ["increased", "weight"], ["increase", "weight"],
                 ["higher", "velocity"], ["greater", "velocity"], ["more", "velocity"], ["increased", "velocity"], ["old", "tyres"], ["old", "tires"],
                 ["old", "brakes"], ["low", "pressure"], ["lower", "pressure"], ["trailer"], ["loaded"], ["towing"], ["more", "kinetic"], ["greater", "kinetic"]],
      reject_words=["less", "removing", "remove", "removed", "without", "engine", "slower", "lighter", "dry", "new", "not", "alcohol", "drunk", "drugs", "tired", "tiredness", "phone", "distracted", "distraction", "reaction",
                    "sleepy", "asleep", "unloaded"],
      rw={"speed": "Say which way: a higher speed increases the braking distance.",
          "mass": "Say which way: a larger mass increases the braking distance.",
          "weight": "Say which way: a heavier car (larger mass) increases the braking distance.",
          "weather": "Too vague: say what the weather does, for example a wet or icy road.",
          "road": "Say what about the road: for example a wet or icy road.",
          "road condition": "Say which condition: for example a wet or icy road.",
          "tyres": "Say what about the tyres: worn tyres increase the braking distance.",
          "brakes": "Say what about the brakes: worn brakes increase the braking distance.",
          "bad weather": "Too vague: examiners don't credit 'the weather'. Say what it does to the road, for example a wet or icy road.",
          "drunk driver": "Alcohol slows the driver's reactions: it increases the thinking distance, not the braking distance.",
          "tired driver": "Tiredness increases the thinking distance, not the braking distance.",
          "more friction": "More friction (grip) shortens the braking distance. Less friction lengthens it.",
          "friction": "Say which way: less friction (grip) between the tyres and the road increases the braking distance.",
          "alcohol": "Alcohol slows the driver's reactions: it increases the thinking distance, not the braking distance.",
          "drugs": "Drugs slow the driver's reactions: they increase the thinking distance, not the braking distance.",
          "tiredness": "Tiredness increases the thinking distance, not the braking distance.",
          "tired": "Tiredness increases the thinking distance, not the braking distance.",
          "drunk": "Alcohol increases the thinking distance, not the braking distance.",
          "phone": "A phone distracts the driver: it increases the thinking distance, not the braking distance.",
          "distraction": "Distraction increases the thinking distance, not the braking distance.",
          "slower": "Going slower reduces the braking distance.",
          "lower speed": "A lower speed reduces the braking distance.",
          "less mass": "Less mass reduces the braking distance.",
          "lighter car": "A lighter car has a shorter braking distance.",
          "dry road": "A dry road gives good grip, so the braking distance is shorter than on a wet road.",
          "new tyres": "New tyres grip well. Worn tyres increase the braking distance.",
          "fog": "Fog makes hazards harder to see, but it doesn't change how far the car travels once the brakes are on. Give a change to the car or the road surface.",
          "dark": "Darkness affects what the driver sees, not the braking distance. Give a change to the car or the road surface.",
          "night": "Darkness affects what the driver sees, not the braking distance. Give a change to the car or the road surface.",
          "visibility": "Visibility affects what the driver sees, not the braking distance. Give a change to the car or the road surface.",
          "reaction time": "Reaction time affects the thinking distance, not the braking distance."},
      not_with=["S11-11", "S11-12", "S11-13"])

twotier("S11-16", "P1.20", 2, "A driver has drunk alcohol.",
        "Which part of her stopping distance increases?",
        [o("Thinking distance only", True),
         o("Braking distance only", why="Alcohol affects the driver, not the car's brakes or tyres."),
         o("Both thinking and braking distance", why="Once the brakes are on, the car slows just as it would with a sober driver. Only the thinking distance changes."),
         o("Neither", why="Alcohol slows her reactions, so the car travels further before she brakes.")],
        "Why?",
        [o("Her reaction time is longer, so the car goes further before braking.", True, sup="Thinking distance only"),
         o("Her braking is weaker, so the car goes further after braking starts.", why="Once the brakes are on, the braking force depends on the car and road, not on alcohol.", sup="Braking distance only"),
         o("Her reactions and the tyres' grip are both worse, so both distances grow.", why="Alcohol has no effect on the tyres or the road. Only the reaction time changes.", sup="Both thinking and braking distance"),
         o("Her speed is the same, so the car goes no further than before.", why="The speed is the same, but the reaction time is longer, so the car travels further before braking.", sup="Neither")],
        "Alcohol, drugs, tiredness and distractions lengthen the reaction time, so the car travels further before braking starts: the thinking distance increases. The braking distance doesn't change.",
        ["thinking distance", "reaction time"], not_with=["S11-12"])

twotier("S11-17", "P1.20", 3, "A driver with the same reaction time drives first at 15 m/s and then at 30 m/s.",
        "How does the thinking distance at 30 m/s compare with that at 15 m/s?",
        [o("It is twice as big", True),
         o("It is the same", why="The reaction time is the same, but at double the speed the car covers twice the distance in that time."),
         o("It is four times as big", why="Thinking distance is speed × reaction time, so it doubles when the speed doubles. (Braking distance increases by more.)"),
         o("It is half as big", why="A faster car covers more distance in the same reaction time, not less.")],
        "Why?",
        [o("In the same reaction time, the car covers twice the distance.", True, sup="It is twice as big"),
         o("The reaction time is the same, so the distance must be the same.", why="Speed = distance ÷ time. Same time but double the speed gives double the distance.", sup="It is the same"),
         o("The thinking distance depends on the square of the speed.", why="Thinking distance is speed × reaction time, which is proportional to speed, not speed squared.", sup="It is four times as big"),
         o("At a higher speed the driver reacts in half the time.", why="Reaction time depends on the driver, not the speed.", sup="It is half as big")],
        "Thinking distance is speed × reaction time. With the same reaction time, double the speed gives double the thinking distance.",
        ["thinking distance", "reaction time", "speed"])

mcq("S11-18", "P1.20", 3, "A test car is driven at three speeds. At 10 m/s: thinking distance 7 m, braking distance 6 m. At 20 m/s: thinking distance 14 m, braking distance 24 m. At 30 m/s: thinking distance 21 m, braking distance 54 m. Which statement describes these results?",
    [o("Thinking distance is proportional to speed; braking distance grows faster than speed.", True),
     o("Thinking distance grows faster than speed; braking distance is proportional to speed.", why="Doubling the speed from 10 to 20 m/s doubles the thinking distance (7 to 14 m) but quadruples the braking distance (6 to 24 m)."),
     o("Thinking distance is proportional to speed; braking distance is proportional to speed.", why="Braking distance goes 6, 24, 54 m: doubling the speed makes it four times bigger, not twice."),
     o("Thinking distance grows faster than speed; braking distance grows faster than speed.", why="Thinking distance goes 7, 14, 21 m: it doubles when the speed doubles, so it is proportional to speed.")],
    "Thinking distance is speed × reaction time, so it is proportional to speed. Braking distance increases much faster: double the speed and it is about four times bigger.",
    ["thinking distance", "braking distance", "speed"], not_with=["S11-17"])

BG = [[0, 0], [5, 1.5], [10, 6], [15, 13.5], [20, 24], [25, 37.5], [30, 54]]
DG = dict(kind="line", xlabel="speed in m/s", ylabel="distance in m", xmax=30, ymax=60, xstep=5, ystep=10,
          lines=[dict(pts=[[0, 0], [30, "{d}"]], label="T"), dict(pts=BG, label="B")])
numeric("S11-19", "P1.19", 2, "The graph shows a car's thinking distance (line T) and braking distance (line B) at different speeds. Use it to find the car's stopping distance at {s} m/s.", "m",
        [{"s": s, "d": d, "answer": r6(s * d / 30 + 0.06 * s * s), "td": nf(s * d / 30), "bd": nf(0.06 * s * s), "ans": nf(s * d / 30 + 0.06 * s * s)} for s in (10, 20, 30) for d in (18, 24, 30)],
        "Read both lines at {s} m/s: the thinking distance is {td} m and the braking distance is {bd} m.\nStopping distance is the thinking distance plus the braking distance.\nStopping distance = {td} + {bd}\nStopping distance = {ans} m",
        ["stopping distance", "thinking distance", "braking distance"], wrong_from=["s*d/30", "0.06*s*s", "0.06*s*s-s*d/30"],
        graph=DG, tol=dict(abs=2), not_with=["S11-20"])

numeric("S11-20", "P1.20", 3, "The graph shows a car's thinking distance (line T) and braking distance (line B) at different speeds. What is the driver's reaction time?", "s",
        [{"d": d, "answer": r6(d / 30), "ans": nf(d / 30)} for d in (18, 24, 27, 36, 42)],
        "Choose a point on line T where the speed is greater than zero, such as its end: {d} m at 30 m/s.\nThinking distance is speed × reaction time.\n{d} = 30 × reaction time\nReaction time = {d} ÷ 30\nReaction time = {ans} s",
        ["reaction time", "thinking distance"], wrong_from=["30/d", "d", "d/60"],
        graph=DG, tol=dict(abs=0.07))

spot("S11-21", "P1.20", 2, "A car travels at 24 m/s. The driver's reaction time is 750 ms. A student calculates the thinking distance.",
     ["Thinking distance = speed × reaction time", "= 24 × 750", "= 18 000 m"], 1,
     [o("= 24 × 0.75", True),
      o("= 24 ÷ 0.75", why="Thinking distance is speed × reaction time: multiply. The 0.75 s is right."),
      o("= 24 × 0.075", why="750 ms ÷ 1000 = 0.75 s, not 0.075 s."),
      o("= 24 ÷ 0.075", why="Two slips: multiply speed by time, and 750 ms = 0.75 s.")],
     "Change ms to s first: 750 ms = 0.75 s.\nThinking distance = 24 × 0.75\n= 18 m\nSense check: a car cannot travel 18 km while the driver reacts.",
     ["thinking distance", "reaction time"], carried=[2], not_with=["S11-05"])

spot("S11-22", "P1.20", 2, "A student writes about how the weather affects stopping distance.",
     ["On a dry road, the tyres grip well.", "Rain makes the road wet, so the thinking distance increases.",
      "So in the rain, the stopping distance is longer.", "Drivers should leave a bigger gap in wet weather."], 1,
     [o("Rain makes the road wet, so the braking distance increases.", True),
      o("Rain makes the road wet, so the reaction time increases.", why="Water on the road doesn't change how quickly the driver reacts. It reduces the grip, which increases the braking distance."),
      o("Rain makes the driver tired, so the reaction time increases.", why="Rain doesn't make the driver tired. It wets the road, which reduces the grip and increases the braking distance."),
      o("Rain makes the driver tired, so the braking distance increases.", why="Rain doesn't make the driver tired, and tiredness changes the thinking distance, not the braking distance. A wet road reduces the grip.")],
     "A wet road reduces the friction between the tyres and the road, so the braking distance increases. Weather on the road doesn't change the driver's reaction time.",
     ["braking distance", "thinking distance"], not_with=["S11-12", "S11-13"])

mcq("S11-23", "P1.20", 1, "Which change increases a car's thinking distance but does **not** change its braking distance?",
    [o("The driver is distracted by her phone.", True),
     o("The driver goes at a higher speed.", why="A higher speed increases both the thinking distance and the braking distance."),
     o("The driver brakes on an icy road.", why="Ice reduces grip, which increases the braking distance."),
     o("The car carries four extra passengers.", why="More mass increases the braking distance. The reaction time doesn't change.")],
    "Distractions, tiredness, alcohol and drugs lengthen the reaction time, so only the thinking distance increases.",
    ["thinking distance", "braking distance", "reaction time"], not_with=["S11-11", "S11-12", "S11-14", "S11-16"])


# =====================================================================
# S12 Stretching and Hooke's law (P1.22 practical, P1.23 Hooke's law, P1.24 elastic behaviour)
# =====================================================================

# ---------------- P1.22 practical ----------------
v = []
for a, b in [(4.0, 6.5), (5.0, 8.2), (3.5, 7.9), (6.0, 9.0), (4.5, 11.3), (2.8, 5.0)]:
    v.append({"intro": "A spring is", "L0": a, "u": "cm", "mid": "With a load on it, it is", "ask": "What is its extension?", "answer": r6(b - a), "L1": b})
for a, b in [(40, 65), (52, 87), (35, 79), (60, 92), (48, 116)]:
    v.append({"intro": "A spring is", "L0": a, "u": "mm", "mid": "With a load on it, it is", "ask": "What is its extension in cm?", "answer": r6((b - a) / 10), "L1": b})
for a, b in [(6.0, 9.6), (5.4, 7.8), (8.2, 12.0), (7.5, 10.9), (4.6, 6.1)]:
    v.append({"intro": "With a 2 N load, a spring is", "L0": a, "u": "cm", "mid": "With a 5 N load, it is", "ask": "How much further does it stretch when the load goes from 2 N to 5 N?",
              "answer": r6(b - a), "L1": b})
numeric("S12-01", "P1.22", 1, "{intro} {L0} {u} long. {mid} {L1} {u} long. {ask}", "cm", v,
        "Extension is the stretched length minus the original length. Convert mm to cm by dividing by 10. The change in extension between two loads is the change in length.",
        ["extension", "length"], wrong_from=["L1+L0", "L1", "L1-L0", "L0"])
split("S12-01", lambda v: 1 if v["u"] == "mm" else 2 if "2 N" in v["intro"] else 0,
      notes=("lengths in cm", "lengths in mm", "between two loads"), levels=(1, 2, 2))
for _v in (x for it in items if it["id"].startswith("S12-01") for x in it["variants"]):
    _v.update(mm=nf(_v["L1"] - _v["L0"]), ans=nf(_v["answer"]))
for _it in items:
    if _it["id"] == "S12-01a":
        _it["feedback"] = "The extension is the stretched length minus the original length.\nExtension = {L1} − {L0}\nExtension = {ans} cm"
        _it["tests"]["wrong_from"] = ["L1+L0", "L1", "L0"]
    elif _it["id"] == "S12-01b":
        _it["feedback"] = "The extension is the stretched length minus the original length.\nExtension = {L1} − {L0}\nExtension = {mm} mm\n= {ans} cm\nThere are 10 mm in 1 cm, so divide by 10."
        _it["tests"]["wrong_from"] = ["L1+L0", "L1", "L1-L0", "L0", "(L1-L0)/100"]
    elif _it["id"] == "S12-01c":
        _it["feedback"] = "The extra stretch is the change in length between the two loads.\nExtra stretch = {L1} − {L0}\nExtra stretch = {ans} cm"
        _it["tests"]["wrong_from"] = ["L1+L0", "L1", "L0"]

numeric("S12-02", "P1.22", 2, "A student hangs a load on a spring. The spring's length is now {L1} cm and its extension is {e} cm. What was its original length?", "cm",
        [{"L1": a, "e": b, "answer": r6(a - b), "ans": nf(a - b)} for a, b in [(12.5, 4.5), (9.6, 3.2), (15.0, 6.5), (7.3, 2.8), (20.4, 11.4), (10.0, 2.5)]],
        "The extension is the stretched length minus the original length.\n{e} = {L1} − original length\nOriginal length = {L1} − {e}\nOriginal length = {ans} cm",
        ["extension", "original length"], wrong_from=["L1+e", "L1/e", "e"])

v = []
FQ = "What downward force does the hanging load exert on the spring?"
for n in [3, 4, 5, 6, 8]:
    v.append({"desc": "A student hangs %d masses of 100 g each from a spring." % n, "ask": FQ, "u": "N", "F": r6(n * 100 / 1000 * 10), "n": n, "each": 100, "hanger": 0, "answer": r6(n * 100 / 1000 * 10)})
for n in [3, 5, 7, 4, 9]:
    v.append({"desc": "A student hangs %d masses of 50 g each from a spring." % n, "ask": FQ, "u": "N", "F": r6(n * 50 / 1000 * 10), "n": n, "each": 50, "hanger": 0, "answer": r6(n * 50 / 1000 * 10)})
for n in [4, 6, 3, 8, 5]:
    v.append({"desc": "A student hangs a 100 g mass hanger carrying %d slotted masses of 50 g each from a spring." % n, "ask": FQ, "u": "N", "F": r6((100 + n * 50) / 1000 * 10),
              "n": n, "each": 50, "hanger": 100, "answer": r6((100 + n * 50) / 1000 * 10)})
for n in [4, 3, 6, 5, 7]:
    F = r6((100 + n * 50) / 1000 * 10)
    v.append({"desc": "A student hangs a 100 g mass hanger from a spring and puts 50 g slotted masses on it.", "ask": "The hanger and masses exert a downward force of %s N on the spring. How many slotted masses are on the hanger?" % F,
              "u": "", "F": F, "n": n, "each": 50, "hanger": 100, "count": 1, "answer": n})
numeric("S12-03", "P1.22", 1, "{desc} g = 10 N/kg. {ask}", "{u}", v,
        "The downward force on the spring is the weight of everything hanging from it: add the masses, convert grams to kilograms (÷ 1000) and multiply by 10 N/kg. "
        "Each 100 g adds 1 N and each 50 g adds 0.5 N.",
        ["weight", "force", "mass"], wrong_from=["(hanger+n*each)*10", "(hanger+n*each)/1000", "n*each/100", "n*10", "F*2", "F", "F*10", "F-1"])
for _v in v:
    _g = _v["hanger"] + _v["n"] * _v["each"]
    _v.update(tg=nf(_g), tkg=nf(_g / 1000), sg=nf(_g - _v["hanger"]), ans=nf(_v["answer"]))
split("S12-03", lambda v: 2 if v.get("count") else 1 if v["hanger"] else 0,
      notes=("masses only", "hanger and masses", "how many masses"), levels=(1, 2, 3))
setfb("S12-03a", "The downward force on the spring is the weight of the masses hanging from it.\nTotal mass = {n} × {each}\nTotal mass = {tg} g\n= {tkg} kg\nW = m × g\nW = {tkg} × 10\nW = {ans} N")
setfb("S12-03b", "The downward force on the spring is the weight of everything hanging from it, hanger included.\nTotal mass = {hanger} + ({n} × {each})\nTotal mass = {tg} g\n= {tkg} kg\nW = m × g\nW = {tkg} × 10\nW = {ans} N")
setfb("S12-03c", "The downward force is the weight of the hanger and the slotted masses together.\nW = m × g\n{F} = m × 10\nm = {F} ÷ 10\nm = {tkg} kg\n= {tg} g\nTake away the 100 g hanger:\nSlotted masses = {tg} − 100\nSlotted masses = {sg} g\nNumber of masses = {sg} ÷ 50\nNumber of masses = {answer}")

cols("S12-04", "P1.22", 1, "A student measures the length of a spring as she adds masses to it. A pointer is fixed to the bottom of the spring. Choose one answer in each column.",
     [("What she should measure the length with", [o("Metre rule", True),
                                                   o("Newtonmeter", why="A newtonmeter measures force, not length. A metre rule measures the length."),
                                                   o("Top-pan balance", why="A balance measures mass, not length. A metre rule measures the length."),
                                                   o("Measuring cylinder", why="A measuring cylinder measures volume. A metre rule measures the length.")]),
      ("Where her eye should be", [o("Level with the tip of the pointer, looking across at it", True),
                                   o("Level with the top of the spring, looking down at the pointer", why="Looking down at the pointer at an angle makes the reading wrong (parallax). Put your eye level with the pointer."),
                                   o("Level with the bottom of the masses, looking up at the pointer", why="Looking up at the pointer at an angle makes the reading wrong (parallax). Put your eye level with the pointer."),
                                   o("Level with the middle of the spring, looking down at the pointer", why="From there you still look down at the pointer at an angle, so the reading is off (parallax). Put your eye level with the pointer.")])],
     "Measure length with a metre rule, clamped vertically next to the spring. Read it with your eye level with the bottom of the spring (or a pointer fixed to it) to avoid parallax.",
     ["extension", "parallax"])

VARS = ["The force on the spring", "The extension of the spring", "The spring that is used", "The original length of the spring", "The number of masses added"]
cols("S12-05", "P1.22", 2, "A student investigates how the extension of a spring depends on the force on it. Choose one answer in each column.",
     [("Independent variable (what she changes)", [o(VARS[0], True), o(VARS[1], why="The extension is what she measures each time: the dependent variable."),
                                                    o(VARS[2], why="She keeps the same spring all through, so it is a control variable."),
                                                    o(VARS[3], why="She measures the original length once, at the start, and doesn't change it. What she changes is the force.")]),
      ("Dependent variable (what she measures)", [o(VARS[1], True), o(VARS[0], why="She chooses the force by adding masses: that is the independent variable."),
                                                  o(VARS[2], why="She keeps the same spring all through: a control variable."),
                                                  o(VARS[3], why="The original length is measured once, before any masses go on. What she measures for each force is the extension.")]),
      ("Control variable (what she keeps the same)", [o(VARS[2], True), o(VARS[0], why="She changes the force on purpose: it is the independent variable."),
                                                      o(VARS[1], why="The extension changes as she adds masses: it is the dependent variable."),
                                                      o(VARS[4], why="Adding masses is how she changes the force, so the number of masses changes: it goes with the independent variable.")])],
     "Independent variable: the force (the weight of the masses). Dependent variable: the extension. Control variable: the same spring (and the same way of measuring).",
     ["independent variable", "dependent variable", "control variable"])

twotier("S12-06", "P1.22", 3, "A student forgets to work out extensions. She plots a graph of the spring's stretched length against force, for forces below the limit of proportionality.",
        "What does her graph look like?",
        [o("A straight line not through the origin", True),
         o("A straight line through the origin", why="At zero force the spring still has its original length, so the line starts above zero."),
         o("A curve not through the origin", why="The length goes up by the same amount for each newton, so the line is straight."),
         o("A curve through the origin", why="At zero force the spring still has its original length, and it grows by the same amount for each newton: a straight line starting above zero.")],
        "Why?",
        [o("It has an original length, and each newton adds the same length.", True, sup="A straight line not through the origin"),
         o("Length is directly proportional to force, just as extension is for a spring.", why="Extension is proportional to force. Length is the original length plus the extension, so it is not proportional.", sup="A straight line through the origin"),
         o("A spring gets harder to stretch as its length grows.", why="Below the limit of proportionality each extra newton gives the same extra length, so the line is straight.", sup="A curve not through the origin")],
        "Length is the original length plus the extension. The extension is proportional to force, so a length-force graph is straight but starts at the original length, not at zero.",
        ["extension", "Hooke's law", "original length"])

typed("S12-07", "P1.22", 1, "Complete the sentence. The extension is the stretched length minus the ________ length.", "One word",
      ["original", "un stretched", "natural", "starting", "initial", "start", "normal", "first", "original length", "un stretched length", "initial length", "un loaded", "relaxed", "old", "old length"],
      ["new", "final", "stretched", "extended", "total", "longest", "end", "maximum", "loaded", "shortest"],
      ["original", "Original", "orignal", "unstretched", "un-stretched", "unloaded", "initial", "natural", "original length", "orginal", "unstretched length"],
      ["new", "final", "stretched", "extended", "total", "loaded"],
      "The extension is the stretched length minus the original (unstretched) length. It is how much longer the spring has become.",
      ["extension", "original length"],
      rw={"new": "The new length is the stretched length. Take away the length it had before any force: the original length.",
          "final": "The final length is the stretched length. Take away the original length.",
          "stretched": "That would give zero. Take away the original (unstretched) length.",
          "extended": "That would give zero. Take away the original (unstretched) length.",
          "total": "Take away the original (unstretched) length.",
          "longest": "Take away the original (unstretched) length.",
          "end": "Take away the original (unstretched) length.",
          "maximum": "Take away the original (unstretched) length.",
          "loaded": "That is the stretched length. Take away the original (unstretched) length.",
          "shortest": "Say which length: the original (unstretched) length."},
      not_with=["S12-01", "S12-02"])

multi("S12-08", "P1.22", 2, "A student measures how a spring stretches. Which of these make her length readings more accurate? Choose all that apply.",
      [o("Fixing a pointer to the bottom of the spring", True),
       o("Reading the metre rule with her eye level with the pointer", True),
       o("Waiting for the spring to stop moving before each reading", True),
       o("Taking each reading while the spring is still bouncing", why="While the spring is moving, its length changes. Wait until it settles before reading the scale."),
       o("Holding the metre rule in her hand next to the spring", why="A hand-held rule moves and tilts. Clamp it vertically next to the spring."),
       o("Using a new spring for each different force", why="Different springs stretch differently. Use the same spring for every force (a control variable).")],
      "A pointer, a clamped vertical rule, the eye level with the pointer (to avoid parallax) and a still spring all make each length reading more accurate.",
      ["extension", "parallax"], not_with=["S12-04"])

GS = ["Straight line through the origin", "Curve from the origin", "Straight line not through the origin"]
cols("S12-09", "P1.22", 2, "A student plots a force-extension graph for a steel spring and a copper wire, both kept below their limits of proportionality, and for a rubber band stretched a long way. What shape is each graph? Choose one answer in each column.",
     [("Steel spring", [o(GS[0], True), o(GS[1], why="For small forces a spring obeys Hooke's law, so its graph is straight."),
                          o(GS[2], why="Zero force gives zero extension, so the line goes through the origin.")]),
      ("Copper wire", [o(GS[0], True), o(GS[1], why="For small forces a metal wire obeys Hooke's law, so its graph is straight."),
                         o(GS[2], why="Zero force gives zero extension, so the line goes through the origin.")]),
      ("Rubber band", [o(GS[1], True), o(GS[0], why="Rubber doesn't obey Hooke's law: its extension is not proportional to force, so the graph curves."),
                         o(GS[2], why="Zero force gives zero extension, so the graph starts at the origin. It is curved, not straight.")])],
     "Below the limit of proportionality, springs and metal wires obey Hooke's law: straight lines through the origin. Over a wide range, a rubber band gives a curve.",
     ["Hooke's law", "extension", "force-extension graph"])

twotier("S12-10", "P1.24", 3, "A student stretches a rubber band, then removes the masses one by one. The unloading graph is a different curve from the loading graph, but the band ends at zero extension.",
        "Did the rubber band show elastic behaviour?",
        [o("Yes", True),
         o("No", why="It went back to zero extension: its original length. That is elastic behaviour, whatever the shape of the graph."),
         o("Only for the smallest forces", why="Elastic behaviour is about getting back the original shape once the forces are removed. The band did that.")],
        "Why?",
        [o("It went back to its original length once the forces were removed.", True, sup="Yes"),
         o("Its extension was not proportional to the force, so it is not elastic.", why="Proportional is Hooke's law, not elastic behaviour. Elastic means it gets back its original shape, which the band did.", sup="No"),
         o("Its unloading graph does not match its loading graph.", why="The two curves differ, but the band still ended at its original length. That is what makes it elastic.", sup="No"),
         o("Only the first part of its graph is close to a straight line.", why="Hooke's law needs a straight force-extension line through the origin. Elastic behaviour means recovering the original shape when unloaded.", sup="Only for the smallest forces")],
        "Elastic behaviour: a material recovers its original shape when the forces are removed. A rubber band is elastic even though it does not obey Hooke's law.",
        ["elastic behaviour", "Hooke's law"], not_with=["S12-20", "S12-63"])

# ---------------- P1.23 Hooke's law ----------------
typed("S12-11", "P1.23", 1, "Complete the sentence. Hooke's law says that the extension of a spring is directly ________ to the force on it.", "One word",
      ["proportional", "proportionate", "proportionally", "proportional to", "related proportionally", "directly proportional"],
      ["equal", "related", "linked", "connected", "dependent", "similar", "opposite", "inversely proportional", "inverse", "relative", "increasing", "linear",
       "correlated", "comparable", "linearly"],
      ["proportional", "Proportional", "propotional", "proportinal", "porportional", "proportional."],
      ["equal", "related", "linked", "inversely proportional", "increasing", "linear"],
      "Hooke's law: the extension is directly proportional to the force, up to the limit of proportionality. Double the force, double the extension.",
      ["Hooke's law", "directly proportional", "extension"],
      rw={"equal": "Extension (in cm) can't equal force (in N). Double one and the other doubles: directly proportional.",
          "related": "Too vague: Hooke's law says exactly how. Directly proportional.",
          "linked": "Too vague: the word is proportional.",
          "connected": "Too vague: the word is proportional.",
          "dependent": "Too vague: the word is proportional.",
          "similar": "The word is proportional.",
          "opposite": "The word is proportional: both increase together, in the same ratio.",
          "inversely proportional": "For inverse proportionality, doubling one quantity halves the other. Here doubling the force doubles the extension: directly proportional.",
          "inverse": "Both go up together: directly proportional.",
          "relative": "The word is proportional.",
          "increasing": "Examiners don't credit just 'increases'. The law says proportional: double the force, double the extension.",
          "linear": "A linear graph is the result, but the law's word is proportional.",
          "linearly": "A straight-line graph is the result, but the law's word is proportional.",
          "correlated": "Examiners don't credit 'correlation' here. The word is proportional.",
          "comparable": "The word is proportional."})

mcq("S12-12", "P1.23", 1, "Which of these is Hooke's law for a spring?",
    [o("Its extension is directly proportional to the force, up to the limit of proportionality.", True),
     o("Its extension increases when the force increases, up to the limit of proportionality.", why="That is only a pattern. Hooke's law says more: the extension is directly proportional to the force."),
     o("Its length is directly proportional to the force, up to the limit of proportionality.", why="It is the extension, not the length, that is proportional. At zero force the length isn't zero."),
     o("Its length increases when the force increases, up to the limit of proportionality.", why="Two slips: Hooke's law is about extension, not length, and it says proportional, not just 'increases'.")],
    "Hooke's law: extension is directly proportional to force, up to the limit of proportionality. 'Extension increases as force increases' isn't enough for the mark.",
    ["Hooke's law", "directly proportional", "limit of proportionality"], not_with=["S12-11"])

v = []
CX = [0.2, 0.4, 0.6, 0.8]   # curve points past the limit of proportionality: at least one small square off the line from the first one
for P, k in [(3, 2.5), (4, 2), (5, 2), (6, 1.5), (7, 2), (4, 3)]:
    d = {"P": P, "k": k, "answer": P, "x0": P, "y0": r6(k * P)}
    for j, dx in enumerate(CX):
        d["x%d" % (j + 1)] = r6(P + dx)
        d["y%d" % (j + 1)] = r6(round(k * (P + dx) + 5 * dx + 5 * dx * dx, 2))
    v.append(d)
numeric("S12-13", "P1.23", 2, "The graph shows how the extension of a spring changes as the force on it increases. Up to what force does the spring obey Hooke's law?", "N", v,
        "The spring obeys Hooke's law while the graph is a straight line through the origin. The point where it starts to curve is the limit of proportionality.",
        ["Hooke's law", "limit of proportionality", "force-extension graph"], wrong_from=["P*k", "P+2", "P-2"], tol=dict(abs=0.2), not_with=["S12-17"],
        graph=dict(kind="line", xlabel="force in N", ylabel="extension in cm", xmax=10, ymax=25, xstep=1, ystep=5,
                   lines=[dict(pts=[[0, 0]] + [["{x%d}" % j, "{y%d}" % j] for j in range(len(CX) + 1)])]))

numeric("S12-14", "P1.23", 2, "A spring obeys Hooke's law. A force of {F1} N stretches it by {e1} cm. What is its extension when the force is {F2} N? Neither force takes it past its limit of proportionality.", "cm",
        [{"F1": a, "e1": b, "F2": c, "answer": r6(b * c / a), "per": nf(b / a), "ans": nf(b * c / a)} for a, b, c in [(2, 3.0, 6), (4, 5.0, 6), (3, 4.5, 5), (5, 8.0, 2), (1.5, 2.4, 4.5), (4, 6.4, 7), (2.5, 4.0, 6)]],
        "Extension is directly proportional to force. Find the extension for 1 N, then multiply by the new force.\nExtension for 1 N = {e1} ÷ {F1}\nExtension for 1 N = {per} cm\nExtension at {F2} N = {per} × {F2}\nExtension at {F2} N = {ans} cm",
        ["Hooke's law", "directly proportional", "extension"], wrong_from=["e1+F2-F1", "e1*F1/F2", "F2", "e1*F2", "F2/e1"])

numeric("S12-15", "P1.23", 3, "A spring obeys Hooke's law. A force of {F1} N stretches it by {e1} cm. What force stretches it by {e2} cm? This is below its limit of proportionality.", "N",
        [{"F1": a, "e1": b, "e2": c, "answer": r6(a * c / b), "pr": nf(a * c), "ans": nf(a * c / b)} for a, b, c in [(2, 4.0, 10), (3, 4.5, 7.5), (4, 2.0, 3.5), (5, 6.0, 4.8), (6, 9.0, 12), (2.5, 3.0, 7.2)]],
        "Force is directly proportional to extension, so force ÷ extension stays the same.\n{F1} ÷ {e1} = force ÷ {e2}\nForce = ({F1} × {e2}) ÷ {e1}\nForce = {pr} ÷ {e1}\nForce = {ans} N",
        ["Hooke's law", "directly proportional"], wrong_from=["F1*e1/e2", "F1+e2-e1", "e2", "F1*e2"], not_with=["S12-14"])

RB = [[F / 4, round(23 * (3 * (F / 28) ** 2 - 2 * (F / 28) ** 3), 2)] for F in range(29)]   # smooth S-shaped curve to 7 N, 23 cm
twotier("S12-16", "P1.23", 2, "The graph shows how the extension of a rubber band changes as the force on it increases.",
        "Does the rubber band obey Hooke's law?",
        [o("No", True),
         o("Yes", why="Hooke's law needs extension proportional to force: a straight line through the origin. This graph curves from the start."),
         o("Only above 4 N", why="The graph curves above 4 N as well: the extension for each extra newton keeps changing.")],
        "Why?",
        [o("The line is curved, so the extension is not proportional to the force.", True, sup="No"),
         o("The line starts at the origin, so the extension is proportional to the force.", why="Starting at the origin isn't enough: the line must also be straight.", sup="Yes"),
         o("The extension keeps increasing whenever the force increases.", why="Increasing together isn't the same as proportional. The extension per newton must stay the same, and here it doesn't.", sup="Yes"),
         o("Above 4 N, the extension goes up by the same amount for each newton.", why="Read the graph: from 4 N to 5 N it rises about 4 cm, from 6 N to 7 N only about 1 cm. The line still curves.", sup="Only above 4 N")],
        "Hooke's law needs a straight line through the origin (extension proportional to force). A rubber band's graph is curved, so it doesn't obey Hooke's law.",
        ["Hooke's law", "force-extension graph"],
        graph=dict(kind="line", xlabel="force in N", ylabel="extension in cm", xmax=8, ymax=25, xstep=1, ystep=5, lines=[dict(pts=RB)]), not_with=["S12-09"])

typed("S12-17", "P1.23", 2, "A spring is loaded with bigger and bigger forces. Its force-extension graph is straight at first, then starts to curve. What is the name of the point where it stops being straight?", "Two or three words",
      ["limit of proportionality", "the limit of proportionality", "proportional limit", "proportionality limit", "limit of proportion", "limit of proportionallity",
       "the limit of proportion", "limit of proportionality point", "limit of being proportional"],
      ["elastic limit", "the elastic limit", "limit of elasticity", "breaking point", "yield point", "hooke's limit", "hookes limit", "hooke's law", "hookes law",
       "plastic point", "elastic point", "limit", "maximum force", "terminal point", "turning point", "gradient", "origin"],
      ["limit of proportionality", "Limit of Proportionality", "limit of proportionallity", "limit of propotionality", "limit of porportionality",
       "the limit of proportionality.", "proportional limit"],
      ["elastic limit", "breaking point", "limit", "hooke's law", "turning point", "limit of elasticity"],
      "The straight part ends at the limit of proportionality. Up to there, extension is proportional to force (Hooke's law). The elastic limit is about whether the spring returns to its original length when unloaded. The two limits need not be the same point.",
      ["limit of proportionality", "Hooke's law"],
      rw={"elastic limit": "The elastic limit is about whether the spring gets its shape back. The end of the straight section is the limit of proportionality: examiners don't accept 'elastic limit' here.",
          "the elastic limit": "The end of the straight section is the limit of proportionality. Examiners don't accept 'elastic limit' here.",
          "limit of elasticity": "The end of the straight section is the limit of proportionality. Examiners don't accept 'elastic limit' here.",
          "breaking point": "The spring hasn't broken: it just stops stretching in proportion. That point is the limit of proportionality.",
          "yield point": "Use the spec's term: the limit of proportionality.",
          "hooke's limit": "Use the spec's term: the limit of proportionality.",
          "hookes limit": "Use the spec's term: the limit of proportionality.",
          "hooke's law": "Hooke's law applies up to this point. The point itself is the limit of proportionality.",
          "hookes law": "Hooke's law applies up to this point. The point itself is the limit of proportionality.",
          "plastic point": "Use the spec's term: the limit of proportionality.",
          "elastic point": "Use the spec's term: the limit of proportionality.",
          "limit": "Which limit? The limit of proportionality.",
          "maximum force": "Name the point: the limit of proportionality.",
          "terminal point": "Name the point: the limit of proportionality.",
          "turning point": "Name the point: the limit of proportionality.",
          "gradient": "Name the point: the limit of proportionality.",
          "origin": "The origin is where the line starts. The point where it stops being straight is the limit of proportionality."},
      not_with=["S12-12"])

mcq("S12-18", "P1.23", 3, "A spring obeys Hooke's law. The stretching force is doubled, staying below its limit of proportionality. What happens to its total length?",
    [o("It increases, but less than doubles.", True),
     o("It doubles, as the extension does.", why="The extension doubles, not the whole length. The original length stays part of it, so the length less than doubles."),
     o("It more than doubles.", why="Only the extension doubles; the original length doesn't grow. So the length goes up by less than double."),
     o("It stays the same as before.", why="A bigger force stretches the spring more, so its length increases.")],
    "Hooke's law is about extension. Length is the original length plus the extension, so when the extension doubles the length goes up by less than double.",
    ["Hooke's law", "extension", "original length"], not_with=["S12-06"])

spot("S12-19", "P1.23", 2, "A student describes her results for a spring.",
     ["I measured the original length of the spring.", "I added masses and measured the new length each time.",
      "My graph of extension against force was a straight line through the origin.", "So the length was directly proportional to the force."], 3,
     [o("So the extension was directly proportional to the force.", True),
      o("So the extension was inversely proportional to the force.", why="Inversely proportional would mean more force gives less extension. Her line goes up through the origin: directly proportional."),
      o("So the extension was inversely proportional to the length.", why="Stretched length is the original length plus the extension. Her graph was of extension against force, and a line going up through the origin means directly proportional."),
      o("So the extension was directly proportional to the length.", why="Stretched length is the original length plus the extension. At zero extension the spring still has its original length, so extension is not proportional to the total length.")],
     "Her graph was of extension, so the extension is directly proportional to the force. The length isn't: at zero force the spring still has its original length.",
     ["Hooke's law", "directly proportional"], not_with=["S12-12", "S12-11"])

# ---------------- P1.24 elastic behaviour ----------------
mcq("S12-20", "P1.24", 1, "What is elastic behaviour?",
    [o("Getting back its original shape once the forces are removed", True),
     o("Stretching in proportion to the forces acting on it, up to a limit", why="That is Hooke's law. Elastic behaviour is about getting back the original shape once the forces are removed."),
     o("Changing its shape as soon as any force acts on it", why="Every material changes shape a little when a force acts. Elastic means it gets back its original shape once the forces are removed."),
     o("Stretching a long way when only small forces act on it", why="Elastic isn't about how easily it stretches. It means it recovers its original shape once the forces are removed.")],
    "Elastic behaviour: the ability of a material to recover its original shape after the forces causing deformation are removed. Examiners want both parts: original shape, forces removed.",
    ["elastic behaviour"])

typed("S12-21", "P1.24", 2, "Complete the sentence. Elastic behaviour is the ability of a material to recover its ________ shape after the forces causing deformation have been removed.", "One word",
      ["original", "initial", "starting", "first", "natural", "previous", "un stretched", "original shape", "starting shape", "normal", "former", "old", "usual",
       "un deformed", "un deformed shape", "unloaded", "unstretched", "relaxed"],
      ["new", "stretched", "final", "deformed", "same", "elastic", "own", "proper", "different", "plastic", "bigger"],
      ["original", "Original", "orignal", "initial", "natural", "previous", "orginal", "original shape", "unstretched", "undeformed", "un-deformed", "undeformed shape"],
      ["new", "stretched", "final", "deformed", "same", "elastic"],
      "Elastic behaviour: the material recovers its original shape after the forces causing deformation are removed.",
      ["elastic behaviour", "original shape"],
      rw={"new": "It recovers the shape it had before the forces acted: its original shape.",
          "stretched": "It goes back from the stretched shape to its original shape.",
          "final": "It recovers the shape it had at the start: its original shape.",
          "deformed": "It goes back from the deformed shape to its original shape.",
          "same": "Say which shape: its original shape.",
          "elastic": "'Elastic' is the behaviour being defined. The missing word is original.",
          "own": "Say which shape: its original shape.",
          "proper": "Say which shape: its original shape.",
          "different": "It recovers the shape it had before: its original shape.",
          "plastic": "Plastic deformation leaves a permanent change in shape after the forces are removed. Elastic deformation is reversible.",
          "bigger": "It recovers the shape it had before the forces: its original shape."},
      not_with=["S12-20", "S12-10", "S12-23", "S12-25", "S12-63"])

numeric("S12-22", "P1.24", 2, "A spring is {L0} cm long. With a large load on it, it is {L1} cm long. When the load is removed, it is {L2} cm long. By how much is it now longer than its original length?", "cm",
        [{"L0": a, "L1": b, "L2": c, "answer": r6(c - a), "ans": nf(c - a)} for a, b, c in [(4.0, 9.5, 4.6), (5.0, 12.2, 5.8), (3.0, 8.4, 3.5), (6.0, 14.0, 7.2), (4.5, 10.0, 4.9), (5.5, 13.1, 6.4)]],
        "Compare the unloaded length with the original length.\nExtra length = {L2} − {L0}\nExtra length = {ans} cm\nA spring that stays longer has been stretched beyond its elastic limit: it hasn't behaved elastically.",
        ["elastic behaviour", "extension"], wrong_from=["L1-L0", "L1-L2", "L2", "L1"])

twotier("S12-23", "P1.24", 2, "A steel spring and a brass spring are each 5.0 cm long. Both are stretched with a heavy load. When the load is removed, the steel spring is 5.0 cm long and the brass spring is 5.8 cm long.",
        "Which spring showed fully elastic behaviour?",
        [o("The steel spring", True),
         o("The brass spring", why="It stayed 0.8 cm longer than it started, so it didn't recover its original shape."),
         o("Both springs", why="The brass spring stayed longer than its original length, so it didn't behave elastically."),
         o("Neither spring", why="The steel spring went back to its original 5.0 cm, so it did behave elastically.")],
        "Why?",
        [o("It went back to its original length when unloaded.", True, sup="The steel spring"),
         o("It kept some extension, so it can still stretch further.", why="Keeping part of the extension means it did not recover its original shape: that is not elastic.", sup="The brass spring"),
         o("Both springs got shorter when the load was removed.", why="Getting shorter isn't enough. Elastic means going all the way back to the original length.", sup="Both springs"),
         o("Neither spring went back to zero length when unloaded.", why="It is the extension that should go back to zero, not the length. The steel spring's extension did.", sup="Neither spring")],
        "Elastic behaviour means recovering the original shape once the forces are removed. The steel spring went back to 5.0 cm; the brass spring was permanently stretched.",
        ["elastic behaviour", "extension"], not_with=["S12-22", "S12-20", "S12-25", "S12-10"])

v = []
LF = [22, 24, 26, 28, 30]
for p in [0.4, 0.6, 0.8, 1.0]:
    d = {"p": p, "top": r6(1.5 + p), "answer": p}
    for j, F in enumerate(LF):
        d["l%d" % j] = r6(round(0.05 * F + (p / 100) * (F - 20) ** 2, 3))
    v.append(d)
numeric("S12-24", "P1.24", 3, "A student loads a metal wire past its limit of proportionality, up to 30 N, then removes the load. The graph shows the extension. Once the load is removed, how much longer is the wire than at the start?", "mm", v,
        "Read where the line meets zero force after the load comes off: the extension that is left. The unloading line is straight and parallel to the first part of the loading line.",
        ["elastic behaviour", "extension", "force-extension graph"], wrong_from=["top", "top-p"], tol=dict(abs=0.2),
        graph=dict(kind="line", xlabel="force in N", ylabel="extension in mm", xmax=30, ymax=4, xstep=5, ystep=1,
                   lines=[dict(pts=[[0, 0], [20, 1.0]] + [[F, "{l%d}" % j] for j, F in enumerate(LF)] + [[0, "{p}"]])]))

multi("S12-25", "P1.24", 1, "Which of these show fully elastic behaviour? Choose all that apply.",
      [o("A tennis ball that is round again after it is squashed", True),
       o("A diving board that goes back to flat after a jump", True),
       o("A lump of modelling clay that keeps a thumbprint after it is pressed", why="The clay keeps its new shape when the thumb is removed, so it is not elastic."),
       o("A paperclip that stays open after it is pulled apart", why="The paperclip keeps its new shape, so it has not behaved elastically."),
       o("A spring that goes only part of the way back after a heavy load", why="It didn't recover its original length, so it was stretched beyond its elastic limit.")],
      "Elastic behaviour: getting back the original shape once the forces are removed. Clay, a bent paperclip and an overstretched spring keep a new shape.",
      ["elastic behaviour"], not_with=["S12-20", "S12-10", "S12-63"])


# =====================================================================
# Spot the error practice sets (practice=True: never in a Star check)
# =====================================================================

# S10
spot("S10-61", "P1.21", 1, "A student describes the forces on a falling skydiver.",
     ["Two vertical forces act on the skydiver.", "The downward force is her mass.", "The upward force is air resistance.",
      "Air resistance increases as her speed increases."], 1,
     [o("The downward force is her weight.", True),
      o("The downward force is her speed.", why="Speed is not a force. The downward force is her weight."),
      o("The downward force is her acceleration.", why="Acceleration is not a force. The downward force is her weight."),
      o("The downward force is air resistance.", why="Air resistance acts upwards on a falling object. The downward force is her weight.")],
     "The downward force is her weight, which is the gravitational force on her. Mass is measured in kilograms and is not a force.",
     ["weight", "air resistance"], practice=True)

spot("S10-62", "P1.21", 1, "A student explains terminal velocity.",
     ["A falling object speeds up at first.", "Air resistance increases as it speeds up.",
      "At terminal velocity, its weight is bigger than the air resistance.", "So it falls at a constant speed."], 2,
     [o("At terminal velocity, its weight is equal to the air resistance.", True),
      o("At terminal velocity, its weight is smaller than the air resistance.", why="Then there would be an upward resultant force, and it would slow down."),
      o("At terminal velocity, its mass is equal to the air resistance.", why="Mass (kg) is not a force, so it can't balance a force. Its weight equals the air resistance."),
      o("At terminal velocity, its mass is smaller than the air resistance.", why="Mass is not a force, and the forces are equal, not unequal. Its weight equals the air resistance.")],
     "At terminal velocity, weight = air resistance. The resultant force is zero, so the speed stays constant.",
     ["terminal velocity", "resultant force"], carried=[3], practice=True)

spot("S10-63", "P1.21", 2, "A student describes what happens when a skydiver opens her parachute while falling at terminal velocity.",
     ["The parachute has a large area.", "So the air resistance suddenly increases.", "Air resistance is now bigger than her weight.",
      "So she moves upwards for a moment."], 3,
     [o("So she slows down, but keeps moving downwards.", True),
      o("So she speeds up, but keeps moving downwards.", why="The resultant force is upwards, against her motion, so she slows down, not speeds up."),
      o("So she slows down, and then moves upwards.", why="As she slows, air resistance falls back until it equals her weight. Her velocity never reverses: she keeps moving down."),
      o("So she speeds up, and then moves upwards.", why="An upward resultant force on a falling object slows it down. It doesn't send her upwards.")],
     "An upward resultant force on a falling object slows it down; it doesn't make it rise. Air resistance then falls as she slows, until it equals her weight again.",
     ["resultant force", "air resistance", "terminal velocity"], practice=True, not_with=["S10-04", "S10-15"])

spot("S10-64", "P1.21", 2, "A skydiver of mass 70 kg is falling. The air resistance on her is 250 N. g = 10 N/kg. A student calculates the resultant force.",
     ["W = m × g", "= 70 × 10", "= 700 N", "Resultant force = 700 + 250", "= 950 N"], 3,
     [o("Resultant force = 700 − 250", True),
      o("Resultant force = 250 − 70", why="Use her weight (700 N), not her mass (70 kg). Mass is not a force."),
      o("Resultant force = 700 ÷ 250", why="Forces in opposite directions are subtracted, not divided."),
      o("Resultant force = 250 ÷ 70", why="Two slips: use her weight (700 N), not her mass, and subtract forces that act in opposite directions.")],
     "Weight acts down and air resistance acts up, so subtract: 700 − 250 = 450 N downwards.",
     ["resultant force", "weight"], carried=[4], practice=True, not_with=["S10-09"])

# S11
spot("S11-61", "P1.19", 1, "A car's thinking distance is 9 m and its braking distance is 14 m. A student works out the stopping distance.",
     ["Stopping distance = 9 × 14", "= 126 m"], 0,
     [o("Stopping distance = 9 + 14", True),
      o("Stopping distance = 14 − 9", why="The car travels both distances, one after the other, so add them."),
      o("Stopping distance = 9 ÷ 14", why="The car travels both distances, one after the other, so add them."),
      o("Stopping distance = 14 ÷ 9", why="The car travels both distances, one after the other, so add them.")],
     "Stopping distance is the thinking distance plus the braking distance.\nStopping distance = 9 + 14\n= 23 m",
     ["stopping distance", "thinking distance", "braking distance"], carried=[1], practice=True)

spot("S11-62", "P1.20", 2, "A car travels at 72 km/h. The driver's reaction time is 0.5 s. A student calculates the thinking distance.",
     ["Thinking distance = speed × reaction time", "= 72 × 0.5", "= 36 m"], 1,
     [o("= 20 × 0.5", True),
      o("= 20 ÷ 0.5", why="Thinking distance is speed × reaction time: multiply. Changing 72 km/h to 20 m/s was right."),
      o("= 259.2 × 0.5", why="That multiplies by 3.6. To change km/h to m/s, divide by 3.6: 72 ÷ 3.6 = 20 m/s."),
      o("= 259.2 ÷ 0.5", why="Two slips: km/h to m/s is ÷ 3.6, and thinking distance = speed × time.")],
     "Change km/h to m/s first: 72 ÷ 3.6 = 20 m/s.\nThinking distance = 20 × 0.5\n= 10 m",
     ["thinking distance", "reaction time", "speed"], carried=[2], practice=True, not_with=["S11-05"])

spot("S11-63", "P1.20", 1, "A student writes about a tired driver.",
     ["A tired driver takes longer to react.", "So the tired driver's reaction time is longer.", "So the car's braking distance is longer.",
      "So the stopping distance is longer."], 2,
     [o("So the car's thinking distance is longer.", True),
      o("So the car's braking force is smaller.", why="Tiredness affects how quickly the driver reacts, not how hard the brakes work once they are on. It increases the thinking distance."),
      o("So the car's braking distance is shorter.", why="Tiredness doesn't change the braking at all. It increases the thinking distance."),
      o("So the car's speed is lower.", why="Tiredness doesn't change the car's speed. It increases the thinking distance.")],
     "Tiredness, alcohol, drugs and distractions lengthen the reaction time, so the thinking distance increases. The braking distance doesn't change.",
     ["thinking distance", "reaction time"], practice=True)

spot("S11-64", "P1.20", 2, "A student writes about driving on an icy road.",
     ["The car is driven on an icy road.", "The ice makes the driver's reaction time longer.", "So the car travels further before it stops.",
      "Drivers should slow down on icy roads."], 1,
     [o("The ice reduces the grip of the tyres, so the braking distance is longer.", True),
      o("The ice reduces the grip of the tyres, so the thinking distance is longer.", why="Grip only matters once the brakes are on. Less grip increases the braking distance."),
      o("The ice increases the grip of the tyres, so the braking distance is longer.", why="Ice reduces grip (friction). That is why braking takes longer."),
      o("The ice increases the grip of the tyres, so the thinking distance is longer.", why="Ice reduces grip, and grip doesn't affect the driver's reactions. Less grip increases the braking distance.")],
     "Ice and water reduce the friction between the tyres and the road, so the braking distance increases. They don't change the driver's reaction time.",
     ["braking distance", "thinking distance"], practice=True)

# S12
spot("S12-61", "P1.22", 1, "A spring is 4.0 cm long. With a 3 N load it is 9.6 cm long. A student works out the extension.",
     ["Original length = 4.0 cm", "Stretched length = 9.6 cm", "Extension = stretched length − original length", "Extension = 9.6 + 4.0", "= 13.6 cm"], 3,
     [o("Extension = 9.6 − 4.0", True),
      o("Extension = 9.6 − 3", why="3 is the load in newtons, not a length. Extension is the stretched length minus the original length."),
      o("Extension = 9.6 ÷ 4.0", why="Extension is how much longer the spring is: subtract, don't divide."),
      o("Extension = 9.6 ÷ 3", why="That divides the length by the load. Extension is how much longer the spring is: the stretched length minus the original length.")],
     "The extension is the stretched length minus the original length.\n= 9.6 − 4.0\n= 5.6 cm",
     ["extension", "original length"], carried=[4], practice=True)

spot("S12-62", "P1.23", 1, "A student writes about Hooke's law.",
     ["Hooke's law is about how springs stretch.", "It says that the extension is directly proportional to the force.",
      "It only applies up to the limit of proportionality.", "On a force-extension graph, it is shown by a curve through the origin."], 3,
     [o("On a force-extension graph, it is shown by a straight line through the origin.", True),
      o("On a force-extension graph, it is shown by a straight line that starts above zero.", why="Zero force gives zero extension, so the line must start at the origin."),
      o("On a force-extension graph, it is shown by a curve that starts above zero.", why="Two slips: directly proportional means the same extra extension for each newton, so the line is straight, and zero force gives zero extension."),
      o("On a force-extension graph, it is shown by a horizontal straight line.", why="A horizontal line means the quantity on the vertical axis stays constant. Hooke's law gives a straight line with a positive gradient through the origin.")],
     "Hooke's law: extension is directly proportional to force, up to the limit of proportionality. On a force-extension graph that is a straight line through the origin.",
     ["Hooke's law", "directly proportional"], practice=True)

spot("S12-63", "P1.24", 2, "A student hangs masses on a rubber band, then takes them all off again.",
     ["The rubber band's force-extension graph was a curve.", "So it does not obey Hooke's law.", "With the masses off, its extension was zero.",
      "So it is not elastic, because its graph was not a straight line."], 3,
     [o("So it is elastic, because it recovered its original shape.", True),
      o("So it is elastic, because its loading graph started at the origin.", why="Starting at zero extension tells us nothing about recovery. The evidence is that the extension returned to zero after unloading."),
      o("So it is not elastic, because it does not obey Hooke's law.", why="Elastic behaviour isn't the same as obeying Hooke's law. Its extension went back to zero, so it is elastic."),
      o("So it is not elastic, because it stretched a long way.", why="Stretching a long way doesn't decide it. Its extension went back to zero once the masses were off, so it is elastic.")],
     "Elastic means recovering the original shape once the forces are removed. A rubber band is elastic, even though it doesn't obey Hooke's law.",
     ["elastic behaviour", "Hooke's law"], practice=True)

spot("S12-64", "P1.22", 2, "A student hangs a 300 g mass on a spring. g = 10 N/kg. She works out the downward force the mass exerts on the spring.",
     ["Force = weight", "W = m × g", "= 300 × 10", "= 3000 N"], 2,
     [o("= 0.3 × 10", True),
      o("= 0.3 ÷ 10", why="Weight = mass × g: multiply. Changing 300 g to 0.3 kg was right."),
      o("= 3 × 10", why="300 g ÷ 1000 = 0.3 kg, not 3 kg."),
      o("= 3 ÷ 10", why="Two slips: 300 g is 0.3 kg, and weight = mass × g.")],
     "Mass must be in kg: 300 g = 0.3 kg.\nW = m × g\nW = 0.3 × 10\nW = 3 N\nA sense check: 3000 N would be the weight of a small car's load.",
     ["weight", "mass"], carried=[3], practice=True)
