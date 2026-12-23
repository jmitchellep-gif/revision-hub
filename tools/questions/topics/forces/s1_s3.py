# Forces and motion stars S1 (Scalars and vectors), S2 (Speed), S3 (Distance-time graphs).
# Exec'd by build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions; misconceptions from the private exam analysis (examiner comments). Rules: data/questions/README.md.


def r6(x):
    """Round away float noise so every answer is exact."""
    return round(x, 9)


def gap(n):
    """Numbers of 10 000 and over with a space, as on Edexcel papers."""
    s = ("%g" % n) if not isinstance(n, str) else n
    if "." not in s and len(s) > 4:
        s = s[:-3] + " " + s[-3:]
    return s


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
# S1 Scalars and vectors (P1.13 vectors and scalars, P1.14 force is a vector)
# =====================================================================

# Why each scalar is not a vector, and why each vector is not a scalar (shown when that option is picked wrongly).
SC = {
    "speed": "Speed has a size only. Speed in a given direction is velocity, and that is the vector.",
    "mass": "Mass has a size only: 60 kg doesn't point anywhere. Weight, the force of gravity on a mass, is the vector.",
    "distance": "Distance has a size only: it doesn't say which way.",
    "energy": "Energy has a size only. It has no direction.",
    "time": "Time has a size only. It has no direction.",
    "temperature": "Temperature has a size only. A temperature below 0 °C is a value on a scale, not a direction.",
    "power": "Power has a size only. It has no direction.",
    "charge": "Charge has a size only. Its sign (+ or −) shows the type of charge, not a direction.",
    "volume": "Volume has a size only. It has no direction.",
    "density": "Density has a size only. It has no direction.",
}
VE = {
    "velocity": "Velocity is speed in a given direction, so it has a size and a direction: a vector.",
    "acceleration": "Acceleration is the rate of change of velocity. It has a size and a direction, so it is a vector.",
    "force": "Every force acts in a direction, so force is a vector.",
    "weight": "Weight is a force: it acts downwards. A force has a size and a direction, so weight is a vector.",
    "friction": "Friction is a force that opposes sliding, or the tendency to slide, between surfaces. It is a vector.",
    "tension": "Tension is a force: it pulls along the rope or string. Every force is a vector.",
    "upthrust": "Upthrust is a force: it pushes upwards. Every force is a vector.",
    "thrust": "Thrust is a force: it pushes forwards. Every force is a vector.",
    "drag": "Drag is a force: it acts against the motion. Every force is a vector.",
}


def cap(s):
    return s[0].upper() + s[1:]


v = []
for k, a, b, c in [("velocity", "speed", "distance", "time"), ("acceleration", "speed", "temperature", "mass"), ("weight", "mass", "energy", "power"),
                   ("force", "mass", "speed", "time"), ("friction", "energy", "distance", "temperature"), ("thrust", "energy", "speed", "time"),
                   ("tension", "mass", "distance", "charge"), ("upthrust", "volume", "density", "mass"), ("drag", "time", "mass", "power"),
                   ("acceleration", "speed", "distance", "temperature"), ("weight", "mass", "time", "charge"), ("velocity", "speed", "temperature", "mass")]:
    v.append({"k": cap(k), "a": cap(a), "b": cap(b), "c": cap(c), "aw": SC[a], "bw": SC[b], "cw": SC[c]})
mcq("S1-03", "P1.13", 1, "Which of these is a vector quantity?",
    [o("{k}", True), o("{a}", why="{aw}"), o("{b}", why="{bw}"), o("{c}", why="{cw}")],
    "A vector has a size and a direction. Forces (including weight), velocity and acceleration are vectors. Speed, distance, mass, time, energy and temperature are scalars: size only.",
    ["vector", "scalar"], variants=v, not_with=["S1-04", "S1-05", "S1-06", "S1-07", "S1-26"])

v = []
for k, a, b, c in [("speed", "velocity", "acceleration", "force"), ("mass", "weight", "force", "velocity"), ("energy", "force", "velocity", "weight"),
                   ("distance", "velocity", "acceleration", "friction"), ("temperature", "weight", "acceleration", "tension"), ("time", "force", "velocity", "weight"),
                   ("length", "force", "drag", "acceleration"), ("power", "thrust", "velocity", "weight"), ("density", "upthrust", "friction", "velocity"),
                   ("volume", "weight", "tension", "acceleration"), ("speed", "velocity", "weight", "drag"), ("mass", "weight", "upthrust", "acceleration")]:
    v.append({"k": cap(k), "a": cap(a), "b": cap(b), "c": cap(c), "aw": VE[a], "bw": VE[b], "cw": VE[c]})
mcq("S1-04", "P1.13", 1, "Which of these is a scalar quantity?",
    [o("{k}", True), o("{a}", why="{aw}"), o("{b}", why="{bw}"), o("{c}", why="{cw}")],
    "A scalar has a size only. Speed, distance, length, mass, time, energy, temperature, power and density are scalars. Forces (including weight), velocity and acceleration are vectors.",
    ["scalar", "vector"], variants=v, not_with=["S1-03", "S1-05", "S1-06", "S1-07", "S1-10", "S1-26"])

# ---------------- P1.13 how vectors differ from scalars ----------------
cols("S1-01", "P1.13", 1, "Complete the descriptions of vector and scalar quantities. Choose one answer in each column.",
     [("A vector quantity has", [o("A size and a direction", True),
                                 o("A size but no direction", why="That is a scalar. A vector has a direction as well: a velocity of 20 m/s north."),
                                 o("A direction but no size", why="A vector has a size too: a velocity of 20 m/s north has a size (20 m/s) and a direction (north)."),
                                 o("Neither a size nor a direction", why="A vector has both: a velocity of 20 m/s north has a size (20 m/s) and a direction (north).")]),
      ("A scalar quantity has", [o("A size but no direction", True),
                                 o("A size and a direction", why="That is a vector. A scalar, such as mass or speed, has a size only."),
                                 o("A direction but no size", why="A scalar has a size (for example 5 kg). It has no direction."),
                                 o("Neither a size nor a direction", why="A scalar has a size, such as 5 kg or 20 s. It has no direction.")])],
     "A vector has a size (magnitude) and a direction. A scalar has a size only. Both have a size: only vectors have a direction.",
     ["vector", "scalar", "magnitude", "direction"], not_with=["S1-02", "S1-14", "S1-13", "S1-21"])

typed("S1-02", "P1.13", 1, "Both scalar and vector quantities have a size. What does a vector quantity have that a scalar quantity does not?", "One word or a short phrase",
      ["only a vector has direction", "only vectors have direction", "direction", "a direction", "its direction", "size and direction", "magnitude and direction", "a size and a direction", "a direction as well", "direction too",
       "it has a direction", "it has direction", "direction it acts in", "the direction it acts in", "direction of travel", "a direction of travel", "a direction it acts in", "a direction it points in",
       "which way it acts", "which way it points", "which way it goes", "which way it moves", "which way"],
      ["size", "magnitude", "speed", "velocity", "force", "angle", "unit", "units", "a unit", "acceleration", "value", "a value", "an amount", "amount", "number", "no direction", "mass"],
      ["direction", "Direction", "a direction", "dirction", "direcion", "size and direction", "Magnitude and direction.", "it has a direction", "direction it acts in",
       "which way it goes", "which way it acts", "Which way it points.", "it shows which way it is going", "the way it points", "the way it acts",
       "heading", "a heading"],
      ["size", "magnitude", "speed", "velocity", "force", "no direction", "angle", "units"],
      "A vector has a direction as well as a size. Velocity, acceleration and force are vectors. A scalar, such as speed or mass, has a size only.",
      ["vector", "scalar", "direction"],
      rw={"size": "Both have a size: the question says so. A vector also has a direction.",
          "magnitude": "Magnitude means size, and scalars have that too. A vector also has a direction.",
          "speed": "Speed is a scalar quantity, not a property. What a vector has extra is a direction.",
          "velocity": "Velocity is an example of a vector. The question asks what every vector has that a scalar doesn't: a direction.",
          "force": "Force is an example of a vector. The question asks what every vector has that a scalar doesn't: a direction.",
          "acceleration": "Acceleration is an example of a vector. The question asks what every vector has that a scalar doesn't: a direction.",
          "angle": "A direction can be given by an angle, but the word the examiner wants is direction.",
          "unit": "Scalars have units too (kg, s). A vector also has a direction.",
          "units": "Scalars have units too (kg, s). A vector also has a direction.",
          "a unit": "Scalars have units too (kg, s). A vector also has a direction.",
          "value": "A value is a size, and scalars have that too. A vector also has a direction.",
          "a value": "A value is a size, and scalars have that too. A vector also has a direction.",
          "an amount": "An amount is a size, and scalars have that too. A vector also has a direction.",
          "amount": "An amount is a size, and scalars have that too. A vector also has a direction.",
          "number": "A number is a size, and scalars have that too. A vector also has a direction.",
          "no direction": "That's backwards: a scalar has no direction. A vector has a direction.",
          "mass": "Mass is a scalar quantity. What a vector has extra is a direction."},
      accept_if=[["direction"], ["directions"], ["which", "way"], ["way", "points"], ["way", "acts"], ["way", "goes"], ["way", "moves"], ["heading"]], reject_words=["no", "not", "without", "doesnt", "dont", "only", "irrelevant", "mass", "speed", "unit"],
      not_with=["S1-01", "S1-14", "S1-19", "S1-13", "S1-21", "S1-28"], model="direction")

multi("S1-05", "P1.13", 2, "A skydiver jumps from a plane. Which of these quantities about her fall are vectors? Choose all that apply.",
      [o("Her weight", True), o("Her velocity", True), o("The air resistance on her", True),
       o("Her mass", why="Mass has a size only: 60 kg doesn't point anywhere. Her weight, the force of gravity on her mass, is the vector."),
       o("Her speed", why="Speed has a size only. Her velocity (her speed downwards) is the vector."),
       o("The distance she has fallen", why="Distance has a size only. It doesn't include a direction.")],
      "Weight and air resistance are forces, and every force has a direction. Velocity is speed in a given direction. Mass, speed and distance have a size only: they are scalars.",
      ["vector", "scalar", "weight", "velocity"], not_with=["S1-03", "S1-04", "S1-06", "S1-07"])

cols("S1-06", "P1.13", 2, "Is each quantity a scalar or a vector? Choose one answer in each column.",
     [("Weight", [o("Vector", True), o("Scalar", why="Weight is a force, so it has a direction (downwards). Don't mix it up with mass, which is a scalar.")]),
      ("Mass", [o("Scalar", True), o("Vector", why="Mass has a size only. Weight is the vector: it is the force of gravity on the mass, acting downwards.")]),
      ("Charge", [o("Scalar", True), o("Vector", why="Charge can be + or −, but the sign shows the type of charge, not a direction. Charge has a size only.")])],
     "Weight is a force, so it is a vector. Mass is a scalar. Charge is a scalar too: its + or − sign is not a direction.",
     ["scalar", "vector", "weight", "mass"], not_with=["S1-03", "S1-04", "S1-05", "S1-18", "S1-20", "S1-24"])

cols("S1-07", "P1.13", 2, "Is each quantity a scalar or a vector? Choose one answer in each column.",
     [("Acceleration", [o("Vector", True), o("Scalar", why="Acceleration is a vector. For example, a car moving forwards has a backwards acceleration when it brakes in a straight line.")]),
      ("Distance", [o("Scalar", True), o("Vector", why="Distance has a size only: it doesn't say which way.")]),
      ("Velocity", [o("Vector", True), o("Scalar", why="Velocity is speed in a given direction, so it is a vector. Speed is the scalar.")])],
     "Velocity and acceleration are vectors: each has a size and a direction. Distance (like speed) is a scalar.",
     ["scalar", "vector", "velocity", "acceleration"], not_with=["S1-03", "S1-04", "S1-05"])

typed("S1-08", "P1.13", 1, "Speed is a scalar quantity. What is the name of the vector quantity that is speed in a given direction?", "One word",
      ["velocity", "velocities", "the velocity", "velocity v", "v velocity"],
      ["speed", "acceleration", "displacement", "momentum", "force", "distance", "direction", "vector", "speed vector", "vector speed"],
      ["velocity", "Velocity", "velosity", "velocty", "Velocity."],
      ["speed", "acceleration", "displacement", "momentum", "direction"],
      "Velocity is speed in a given direction. It has a size (the speed) and a direction, so it is a vector.",
      ["velocity", "speed", "vector"],
      rw={"speed": "Speed is the scalar in the question. Speed in a given direction has its own name: velocity.",
          "acceleration": "Acceleration is how fast the velocity changes. Speed in a given direction is velocity.",
          "displacement": "Displacement is the change in position from the start point to the end point, including direction. Speed in a given direction is velocity.",
          "momentum": "Momentum is mass × velocity. Speed in a given direction is velocity.",
          "force": "A force is a push or a pull. Speed in a given direction is velocity.",
          "distance": "Distance is a scalar, like speed. Speed in a given direction is velocity.",
          "direction": "Direction is what gets added to speed. The vector that results is velocity.",
          "vector": "Name the vector: velocity.",
          "speed vector": "Name the vector: velocity.",
          "vector speed": "Name the vector: velocity."},
      not_with=["S1-17", "S1-13"])

typed("S1-09", "P1.13", 2, "Force is a vector quantity. Name a vector quantity that is not a force.", "One word or a short phrase",
      ["electric field", "gravitational field", "magnetic field", "change in velocity", "change in momentum", "velocity", "acceleration", "displacement", "momentum", "deceleration", "the velocity", "an acceleration", "gravitational field strength",
       "field strength", "magnetic field strength", "electric field strength", "velocity of a car", "the acceleration of a car"],
      ["force", "weight", "friction", "drag", "tension", "thrust", "upthrust", "air resistance", "normal reaction", "reaction force", "gravity", "gravitational force",
       "speed", "mass", "distance", "energy", "time", "temperature", "power", "charge", "pressure", "direction", "magnetic force", "electrostatic force", "lift"],
      ["velocity", "Acceleration", "velosity", "acceleraton", "displacement", "Momentum", "deceleration", "gravitational field strength",
       "the acceleration of a car", "velocity of a car", "velocity of a ball falling", "acceleration due to gravity", "a car's velocity"],
      ["weight", "friction", "air resistance", "speed", "mass", "distance", "energy", "gravity", "drag", "gravitational force", "accelerating force",
       "the force of friction", "speed of a car"],
      "Vectors that are not forces: velocity and acceleration (displacement and momentum too). Weight, friction, drag and tension are vectors, but they are all forces.",
      ["vector", "velocity", "acceleration"],
      rw={**{f: "That is a force. The question asks for a vector that is not a force: velocity or acceleration." for f in
             ["force", "weight", "friction", "drag", "tension", "thrust", "upthrust", "air resistance", "normal reaction", "reaction force", "gravitational force",
              "magnetic force", "electrostatic force", "lift"]},
          "gravity": "Gravity names the pull, which is a force (weight). The question asks for a vector that is not a force: velocity or acceleration.",
          **{s: cap(s) + " has a size only, so it is a scalar. A vector that is not a force: velocity or acceleration." for s in
             ["speed", "mass", "distance", "energy", "time", "temperature", "power", "charge", "pressure"]},
          "direction": "Direction is what a vector has, not a quantity. Name a vector that is not a force: velocity or acceleration."},
      accept_if=[["velocity"], ["velocities"], ["acceleration"], ["deceleration"], ["displacement"], ["momentum"], ["field", "strength"]],
      reject_words=["force", "forces", "weight", "friction", "drag", "tension", "thrust", "upthrust", "resistance", "not", "magnitude", "size", "speed", "scalar"],
      not_with=["S1-26"], model="velocity")

typed("S1-10", "P1.13", 2, "Mass is a scalar quantity. Name one other scalar quantity.", "One word or a short phrase",
      ["capacitance", "specific latent heat", "spring constant", "refractive index", "air pressure", "mass density", "magnitude of velocity", "magnitude of acceleration", "period", "distance travelled", "speed of sound", "speed", "distance", "time", "energy", "temperature", "power", "length", "volume", "density", "charge", "area", "work done", "work", "pressure",
       "frequency", "resistance", "voltage", "kinetic energy", "the speed", "average speed", "current", "potential difference", "wavelength", "efficiency",
       "gravitational potential energy", "thermal energy", "heat", "half life", "activity", "specific heat capacity", "count rate", "speed of a car",
       "time taken", "electrical resistance", "pd", "p.d.", "electric charge", "electrical charge"],
      ["mass", "velocity", "acceleration", "force", "weight", "displacement", "momentum", "friction", "drag", "tension", "thrust", "upthrust", "air resistance",
       "gravity", "size", "magnitude", "direction", "deceleration"],
      ["speed", "Distance", "tempreture", "temperature", "energy", "Time.", "power", "volume", "work done", "kinetic energy", "current", "wavelength",
       "potential difference", "gravitational potential energy", "heat", "efficiency", "half-life", "activity", "speed of a car", "the energy stored in a battery",
       "time taken to run 100 m", "the temperature of a room", "pd", "p.d.", "electric charge"],
      ["mass", "velocity", "acceleration", "weight", "force", "displacement", "gravity", "magnitude", "air resistance", "the speed in a direction",
       "speed to the north", "energy level", "energy levels", "frictional force"],
      "Scalars have a size only: speed, distance, time, energy, temperature, power and others. Weight is a force, so it is a vector, even though mass is a scalar.",
      ["scalar", "vector"],
      rw={"mass": "The question gives mass. Name another scalar, such as speed, distance, time or energy.",
          "velocity": "Velocity is speed in a given direction, so it is a vector. Its scalar partner is speed.",
          "acceleration": "Acceleration has a direction, so it is a vector.",
          "deceleration": "Deceleration has a direction (against the motion), so it is a vector.",
          "force": "Every force has a direction, so force is a vector.",
          "weight": "Weight is a force, acting downwards, so it is a vector. Mass is the scalar.",
          "displacement": "Displacement is the change in position from the start point to the end point, including direction, so it is a vector. Distance is the scalar.",
          "momentum": "Momentum has a direction, so it is a vector.",
          "friction": "Friction is a force, so it is a vector.", "drag": "Drag is a force, so it is a vector.",
          "tension": "Tension is a force, so it is a vector.", "thrust": "Thrust is a force, so it is a vector.",
          "upthrust": "Upthrust is a force, so it is a vector.", "air resistance": "Air resistance is a force, so it is a vector.",
          "gravity": "Gravity names the pull, which is a force (weight): a vector.",
          "size": "Size is what every scalar has, not a quantity. Name one, such as speed or energy.",
          "magnitude": "Magnitude (size) is what every scalar has, not a quantity. Name one, such as speed or energy.",
          "direction": "Direction is what scalars don't have. Name a scalar quantity, such as speed or energy."},
      accept_if=[["speed"], ["distance"], ["time"], ["energy"], ["temperature"], ["power"], ["volume"], ["density"], ["length"],
                 ["current"], ["voltage"], ["potential", "difference"], ["charge"], ["resistance"], ["frequency"], ["wavelength"], ["efficiency"], ["pressure"]],
      reject_words=["force", "forces", "weight", "velocity", "acceleration", "displacement", "momentum", "direction", "air", "frictional", "drag",
                    "north", "south", "east", "west", "upwards", "downwards", "level", "levels", "not", "mass"],
      not_with=["S1-04"], model="speed")

twotier("S1-11", "P1.13", 2, "A car drives round a bend at a steady speed of 10 m/s.",
        "What happens to the car's velocity as it goes round the bend?",
        [o("It changes", True), o("It stays the same", why="The speed stays at 10 m/s, but the direction keeps changing, so the velocity changes."),
         o("It falls to zero", why="The car keeps moving at 10 m/s, so its velocity is never zero. Its direction keeps changing.")],
        "Why?",
        [o("Its direction keeps changing.", True, sup="It changes"),
         o("Its speed changes on the bend.", why="The speed is steady at 10 m/s. It is the direction that changes.", sup="It changes"),
         o("Its speed stays at 10 m/s.", why="The speed is steady, but velocity includes direction, and the direction keeps changing.", sup="It stays the same"),
         o("Velocity is a scalar, like speed.", why="Velocity is a vector: speed in a given direction. The direction keeps changing on the bend, so the velocity changes.", sup="It stays the same")],
        "Velocity is a vector: speed in a given direction. Going round a bend at a steady speed, the direction changes, so the velocity changes.",
        ["velocity", "speed", "vector"], not_with=["S1-12", "S1-16"])

mcq("S1-12", "P1.13", 2, "Car P drives north at 20 m/s. Car Q drives south at 20 m/s. Which statement is true?",
    [o("They have the same speed but different velocities.", True),
     o("They have the same speed and the same velocity.", why="Velocity includes direction. North and south are different directions, so the velocities are different."),
     o("They have different speeds but the same velocity.", why="Both move at 20 m/s, so their speeds are the same. Their directions differ, so their velocities differ."),
     o("They have different speeds and different velocities.", why="Both move at 20 m/s, so their speeds are the same. Only their velocities differ.")],
    "Speed is a scalar: both cars have a speed of 20 m/s. Velocity is a vector: 20 m/s north is a different velocity from 20 m/s south.",
    ["speed", "velocity", "vector", "scalar"], not_with=["S1-11", "S1-16"])

spot("S1-13", "P1.13", 2, "A student explains why speed and velocity are different kinds of quantity.",
     ["Speed tells you how fast something moves.", "Speed has a size only, so it is a scalar.", "Velocity is speed in a given direction.",
      "Velocity has a direction only, so it is a vector."], 3,
     [o("Velocity has a size and a direction, so it is a vector.", True),
      o("Velocity has a size and a direction, so it is a scalar.", why="Anything with a size and a direction is a vector, not a scalar."),
      o("Velocity has a size only, so it is a vector.", why="Something with a size only is a scalar. Velocity also has a direction."),
      o("Velocity has a size only, so it is a scalar.", why="Velocity is speed in a given direction, as the line above says, so it has a direction too: a vector.")],
     "A vector has a size and a direction. Examiners often see 'a vector has a direction', which misses the size. Velocity: a size (the speed) and a direction.",
     ["vector", "scalar", "velocity", "magnitude"], not_with=["S1-08", "S1-17", "S1-01", "S1-02", "S1-14", "S1-21"])

mcq("S1-14", "P1.13", 2, "Which statement about scalar quantities and vector quantities is true?",
    [o("Both have a size.", True),
     o("Both have a direction.", why="Only vectors have a direction. Scalars, such as mass, have a size only."),
     o("Only scalars have a size.", why="Vectors have a size too: 20 N downwards has a size of 20 N."),
     o("Only scalars have a direction.", why="It's the other way round: scalars have a size only, and vectors have a direction as well.")],
    "Scalars and vectors both have a size (magnitude). Only vectors also have a direction.",
    ["scalar", "vector", "magnitude"], not_with=["S1-01", "S1-02", "S1-13", "S1-21"])

cols("S1-16", "P1.13", 2, "A ball hits a wall at 8 m/s and bounces straight back at 8 m/s. Compare the ball before and after the bounce. Choose one answer in each column.",
     [("Its speed", [o("Did not change", True), o("Changed", why="Speed has a size only, and it is 8 m/s both before and after.")]),
      ("Its velocity", [o("Changed", True), o("Did not change", why="The ball now moves in the opposite direction. Velocity includes direction, so it changed.")])],
     "Speed is 8 m/s before and after. Velocity includes direction, and the direction reversed, so the velocity changed.",
     ["speed", "velocity", "vector"], not_with=["S1-11", "S1-12"])

multi("S1-15", "P1.13", 3, "A lift carrying the same passengers moves up at a steady 2 m/s. Later it moves down at a steady 2 m/s. Which of these are the same while it moves up as while it moves down? Choose all that apply.",
      [o("Its speed", True), o("Its mass", True), o("Its weight", True),
       o("Its velocity", why="The lift moves up one time and down the other. Velocity includes direction, so the velocities are different."),
       o("Its direction of motion", why="The lift moves up one time and down the other.")],
      "Speed has a size only, so 2 m/s up and 2 m/s down are the same speed but different velocities. The lift's mass doesn't change, and its weight acts downwards with the same size whichever way the lift moves.",
      ["speed", "velocity", "weight", "vector"], not_with=["S1-11", "S1-12", "S1-16"])

mcq("S1-17", "P1.13", 1, "Which of these describes velocity?",
    [o("Speed in a given direction", True),
     o("Speed in a given time", why="Speed already means distance in a given time. Velocity adds a direction: speed in a given direction."),
     o("Distance in a given direction", why="That is displacement. Velocity is speed in a given direction."),
     o("Distance in a given time", why="Average speed is distance travelled divided by time taken. Velocity also includes direction.")],
    "Velocity is speed in a given direction, so it is a vector. Speed (distance moved each second) is a scalar.",
    ["velocity", "speed", "vector"], not_with=["S1-08", "S1-13"])

twotier("S1-18", "P1.13", 3, "Electric charge can be positive or negative.",
        "Is charge a scalar or a vector quantity?",
        [o("A scalar", True), o("A vector", why="The + or − shows the type of charge, not a direction in space, so charge is a scalar."),
         o("It depends on its sign", why="Every charge, positive or negative, is a scalar: the sign is not a direction.")],
        "Why?",
        [o("Plus and minus show types of charge, not directions.", True, sup="A scalar"),
         o("A sign in front of a number means it is a scalar.", why="Vectors can be written with + or − too, for opposite directions. The reason is that positive and negative are types of charge, not directions.", sup="A scalar"),
         o("The sign tells you which way the charge points.", why="Positive and negative are types of charge. A charge doesn't point in a direction.", sup="A vector"),
         o("Only positive charge has a direction.", why="Positive or negative, a charge has a size only: the sign is not a direction.", sup="It depends on its sign")],
        "Charge is a scalar. Its + or − sign shows the type of charge, not a direction. Examiners report that students often miss charge as a scalar for this reason.",
        ["scalar", "vector", "charge"], not_with=["S1-06"])

mcq("S1-19", "P1.13", 1, "A car's speedometer reads 50 km/h. Why does this not give the car's velocity?",
    [o("It gives no direction.", True),
     o("It gives no time.", why="Speed already includes time (km per hour). What velocity needs as well is a direction."),
     o("It is not in m/s.", why="Velocity can be given in km/h. What the reading lacks is a direction."),
     o("It is not an average.", why="Velocity can be an instant value. What the reading lacks is a direction.")],
    "Velocity is speed in a given direction. 50 km/h is a speed; 50 km/h due north would be a velocity.",
    ["velocity", "speed", "vector"], not_with=["S1-02"])

spot("S1-20", "P1.13", 2, "A student sorts some quantities into scalars and vectors.",
     ["Mass is a scalar, because it has a size only.", "Speed is a scalar, because it has a size only.",
      "Weight is a scalar, because it is the same thing as mass.", "Velocity is a vector, because it has a size and a direction."], 2,
     [o("Weight is a vector, because it is a force that acts downwards.", True),
      o("Weight is a vector, because it has a size only.", why="Something with a size only is a scalar. Weight is a vector because it is a force that acts downwards."),
      o("Weight is a scalar, because it is a force that acts downwards.", why="A force that acts downwards has a direction, so it is a vector, not a scalar."),
      o("Weight is a scalar, because it has a size only.", why="Weight acts downwards, so it has a direction as well: a vector.")],
     "Weight is the force of gravity on a mass, acting downwards, so it is a vector. Mass is a scalar. Examiners report students mixing the two up.",
     ["weight", "mass", "vector", "scalar"], not_with=["S1-06", "S1-24", "S1-23"])

# ---------------- P1.14 force is a vector ----------------
mcq("S1-21", "P1.14", 1, "Why is force a vector quantity?",
    [o("It has a size and a direction.", True),
     o("It has a size and a unit.", why="Scalars have a size and a unit too, such as 5 kg. A force is a vector because it also has a direction."),
     o("It has a direction but no size.", why="A force has a size, measured in newtons, as well as a direction."),
     o("It has a unit but no size.", why="A force has a size, measured in newtons. A force is a vector because it has a size and a direction.")],
    "A force always acts in a direction and has a size (in newtons). Size and direction: a vector.",
    ["force", "vector"], not_with=["S1-28", "S1-01", "S1-02", "S1-14", "S1-13"])

mcq("S1-22", "P1.14", 2, "Two students push the same trolley at the same time, each with a force of 40 N. What else must you know to work out the resultant of the two pushes?",
    [o("Which way each student pushes", True),
     o("How long each student pushes for", why="The time doesn't decide how the forces combine. Force is a vector, so you need their directions."),
     o("How heavy the trolley is", why="The trolley's mass or weight affects how it responds, not how the two pushes combine. Force is a vector, so you need their directions."),
     o("How fast the trolley is moving", why="The speed doesn't decide how the forces combine. Force is a vector, so you need their directions.")],
    "Force is a vector. Two 40 N forces give 80 N if they act the same way, 0 N if they act in opposite directions: you need the directions.",
    ["force", "vector", "resultant force"], not_with=["S1-28", "S1-29"])

typed("S1-23", "P1.14", 1, "In which direction does the weight of a ball act?", "A word or a short phrase",
      ["downwards not up", "down not up", "down", "downwards", "downward", "vertically down", "vertically downwards", "straight down", "towards the earth", "towards the ground", "towards the centre of the earth",
       "to the centre of the earth", "towards earth", "down towards the ground", "down towards the earth", "downwards towards the ground", "downwards towards the earth",
       "towards the floor", "down to the ground", "towards the center of the earth", "downwards to the centre of the earth", "to the ground",
       "towards the earths centre", "towards the earths core", "in the direction of gravity", "down not up", "downwards not upwards"],
      ["up", "upwards", "upward", "sideways", "forwards", "backwards", "towards the sky", "in all directions", "no direction", "outwards", "it doesnt have a direction",
       "the way it is moving", "towards the ball", "not down", "not downwards", "up and down", "up or down", "upwards and downwards", "both ways",
       "away from the earth", "away from the ground", "upwards away from the ground", "up not down", "upwards not down", "upwards not downwards"],
      ["down, not up", "down", "Downwards", "downwords", "vertically downwards", "towards the centre of the Earth", "Towards the ground.", "straight down", "to the ground",
       "towards Earth's centre", "towards the Earth's core", "in the direction of gravity", "down, not up", "downwards, not up", "down to the floor",
       "the way gravity pulls"],
      ["parallel to the ground", "up from the floor", "up", "upwards", "sideways", "no direction", "in all directions", "the way it is moving", "not down", "up and down", "away from the earth",
       "horizontally"],
      "Weight is the force of gravity on the ball. It always acts downwards, towards the centre of the Earth, whichever way the ball is moving.",
      ["weight", "force", "vector", "direction"],
      rw={"up": "Weight pulls the ball down, towards the Earth.", "upwards": "Weight pulls the ball down, towards the Earth.", "upward": "Weight pulls the ball down, towards the Earth.",
          "sideways": "Weight always acts downwards, towards the centre of the Earth.", "forwards": "Weight always acts downwards, towards the centre of the Earth.",
          "backwards": "Weight always acts downwards, towards the centre of the Earth.", "towards the sky": "Weight pulls the ball down, towards the Earth.",
          "in all directions": "Weight acts in one direction: downwards, towards the centre of the Earth.",
          "no direction": "Every force has a direction. Weight acts downwards.", "it doesnt have a direction": "Every force has a direction. Weight acts downwards.",
          "outwards": "Weight acts downwards, towards the centre of the Earth.",
          "the way it is moving": "Weight acts downwards whichever way the ball moves, even when it is thrown upwards.",
          "towards the ball": "The Earth pulls the ball downwards, towards the centre of the Earth.",
          "not down": "Weight always acts downwards, towards the centre of the Earth.", "not downwards": "Weight always acts downwards, towards the centre of the Earth.",
          "up and down": "Weight acts in one direction only: downwards.", "up or down": "Weight acts in one direction only: downwards.",
          "upwards and downwards": "Weight acts in one direction only: downwards.", "both ways": "Weight acts in one direction only: downwards.",
          "away from the earth": "Weight pulls the ball towards the Earth: downwards.", "away from the ground": "Weight pulls the ball towards the ground: downwards.",
          "upwards away from the ground": "Weight pulls the ball towards the ground: downwards.",
          **{w: "It's the other way round: weight always acts downwards." for w in ["up not down", "upwards not down", "upwards not downwards"]}},
      accept_if=[["down"], ["downwards"], ["downward"], ["towards", "earth"], ["towards", "ground"], ["towards", "floor"], ["to", "ground"], ["to", "floor"], ["centre", "earth"], ["center", "earth"],
                 ["direction", "gravity"], ["gravity", "pulls"]],
      reject_words=["sideways", "away", "outwards", "horizontally", "both", "either", "all", "sky", "or", "round", "around", "parallel", "up", "upwards", "upward"], not_with=["S1-20", "S1-24"], model="downwards")

twotier("S1-24", "P1.14", 2, "A bag of shopping has a mass of 5 kg and a weight of 50 N.",
        "Which of these two quantities is a vector?",
        [o("The weight", True), o("The mass", why="Mass has a size only. The weight is a force acting downwards, so it is the vector."),
         o("Both of them", why="Mass has a size only, so it is a scalar."), o("Neither of them", why="Weight is a force, and every force has a direction.")],
        "Why?",
        [o("It is a force, so it acts in a direction.", True, sup="The weight"),
         o("It is measured in kilograms, a unit with a direction.", why="Units don't have directions. Mass, in kilograms, has a size only.", sup="The mass"),
         o("They both depend on gravity, which pulls downwards.", why="Mass doesn't depend on gravity: the bag's mass is 5 kg anywhere. Only the weight is a force.", sup="Both of them"),
         o("Each one is just a number with a unit.", why="Weight acts downwards, so it is more than a size: it has a direction.", sup="Neither of them")],
        "Weight is a force, so it has a size and a direction (downwards): a vector. Mass has a size only: a scalar.",
        ["weight", "mass", "force", "vector"], not_with=["S1-06", "S1-20", "S1-23"])

spot("S1-25", "P1.14", 2, "A box is pushed to the right with a force of 50 N. A friction force of 20 N acts on it to the left. A student works out the resultant force.",
     ["Push = 50 N to the right", "Friction = 20 N to the left", "Force is a scalar, so only the sizes matter.", "Resultant force = 50 + 20", "= 70 N to the right"], 2,
     [o("Force is a vector, so the directions matter too.", True),
      o("Force is a vector, so only the sizes matter.", why="Because force is a vector, its direction matters: forces in opposite directions partly cancel."),
      o("Force is a scalar, but it acts in a direction.", why="Anything that acts in a direction is a vector, not a scalar. Force is a vector, so the directions matter."),
      o("Force is a scalar, so the larger force wins.", why="Force is a vector. The forces act in opposite directions, so subtract: 50 − 20 = 30 N to the right.")],
     "Force is a vector, so direction matters. The forces act in opposite directions, so subtract.\nResultant force = 50 − 20\n= 30 N to the right",
     ["force", "vector", "resultant force"], carried=[3, 4], not_with=["S1-29"])

multi("S1-26", "P1.14", 1, "Which of these quantities are vectors? Choose all that apply.",
      [o("Friction", True), o("Upthrust", True), o("Tension", True),
       o("Energy", why="Energy has a size only. Friction, upthrust and tension are forces, and every force is a vector."),
       o("Mass", why="Mass has a size only. Friction, upthrust and tension are forces, and every force is a vector."),
       o("Temperature", why="Temperature has a size only. Friction, upthrust and tension are forces, and every force is a vector.")],
      "Every force acts in a direction, so every force is a vector: friction, upthrust, tension, weight, drag, thrust. Energy, mass and temperature are scalars.",
      ["force", "vector", "scalar"], not_with=["S1-03", "S1-04", "S1-09"])

cols("S1-27", "P1.14", 1, "Forces are drawn as arrows on a force diagram. What does each part of an arrow show? Choose one answer in each column.",
     [("The length of the arrow", [o("The size of the force", True), o("The direction of the force", why="The arrowhead shows the direction. The length shows the size."),
                                    o("The type of force", why="The type of force is shown by its label (weight, friction...). The length shows the size."),
                                    o("The point where the force acts", why="The arrow is drawn starting from where the force acts. Its length shows the size.")]),
      ("The arrowhead", [o("The direction of the force", True), o("The size of the force", why="The length shows the size. The arrowhead shows the direction."),
                         o("The type of force", why="The type of force is shown by its label. The arrowhead shows the direction."),
                         o("The point where the force acts", why="The arrow starts where the force acts, at its tail. The arrowhead shows the direction.")])],
     "A force is a vector, so its arrow shows both: the length shows the size and the arrowhead shows the direction. Equal forces get equal-length arrows.",
     ["force", "vector", "force diagram"])

mcq("S1-28", "P1.14", 1, "Which of these is a complete description of a force?",
    [o("A force of 30 N acting upwards", True),
     o("A force of 30 N acting for 5 s", why="That gives the size and a time, but no direction. A force is a vector, so it needs a direction."),
     o("A force of 30 kg acting upwards", why="Force is measured in newtons (N), not kilograms. Kilograms are for mass."),
     o("A force of 30 kg acting for 5 s", why="Force is measured in newtons, not kilograms, and a time is not a direction. A force needs a size in newtons and a direction.")],
    "Force is a vector, so a complete description gives its size in newtons and its direction: 30 N upwards.",
    ["force", "vector", "newton"], not_with=["S1-21", "S1-22"])

twotier("S1-29", "P1.14", 3, "Two forces, each of 10 N, act on the same box at the same time.",
        "Could the resultant force on the box be 0 N?",
        [o("Yes", True), o("No", why="It could be 0 N: if the forces act in opposite directions, they cancel."),
         o("Only if the box is still", why="A moving box can have a resultant force of 0 N too (it moves at a steady velocity). What matters is the directions of the forces.")],
        "Why?",
        [o("If they act in opposite directions, they cancel.", True, sup="Yes"),
         o("Equal forces always cancel, whatever their directions.", why="Two equal forces acting the same way add to 20 N. They cancel only in opposite directions.", sup="Yes"),
         o("Forces always add, so the resultant is 20 N.", why="Forces are vectors. 10 N + 10 N = 20 N only if they act the same way.", sup="No"),
         o("A moving box always has a force acting on it.", why="A box can move at a steady velocity with a resultant force of 0 N.", sup="Only if the box is still")],
        "Force is a vector, so direction matters. Two 10 N forces give 20 N acting the same way, and 0 N acting in opposite directions.",
        ["force", "vector", "resultant force"], not_with=["S1-22", "S1-25"])


# =====================================================================
# S2 Speed (P1.4 average speed = distance moved ÷ time taken, P1.5 practical: motion of everyday objects)
# =====================================================================
SECS = {"s": 1, "minutes": 60, "hour": 3600, "hours": 3600}
KM = {"m": 1, "km": 1000}

# ---------------- P1.4 average speed = distance ÷ time ----------------
v = []
for w, d, du, t, tu in [("A cyclist rides", 240, "m", 40, "s"), ("A sprinter runs", 100, "m", 12.5, "s"), ("A bus travels", 900, "m", 60, "s"),
                        ("A swimmer swims", 50, "m", 40, "s"), ("A train travels", 1500, "m", 50, "s"), ("A snail crawls", 0.36, "m", 120, "s"),
                        ("A walker walks", 1.8, "km", 1200, "s"), ("A cyclist rides", 3.6, "km", 600, "s"), ("A runner runs", 1200, "m", 4, "minutes"),
                        ("A bus travels", 2400, "m", 5, "minutes"), ("A train travels", 45, "km", 1500, "s"), ("A horse gallops", 2700, "m", 3, "minutes"),
                        ("A car travels", 9, "km", 6, "minutes"), ("A cyclist rides", 4.5, "km", 15, "minutes"), ("A train travels", 108, "km", 1, "hour"),
                        ("A plane flies", 540, "km", 30, "minutes"), ("A runner runs", 12, "km", 50, "minutes"), ("A coach travels", 72, "km", 1, "hour")]:
    D, T = d * KM[du], t * SECS[tu]
    cv = " and ".join(x for x in ["%g km is %s m" % (d, nf(D)) if du == "km" else "", "%g %s is %s s" % (t, tu, nf(T)) if tu != "s" else ""] if x)
    v.append({"w": w, "d": d, "du": du, "t": t, "tu": tu, "D": D, "T": T, "Ds": nf(D), "Ts": nf(T), "cv": cv[:1].upper() + cv[1:] + ".", "answer": r6(D / T)})
    v[-1]["ans"] = nf(v[-1]["answer"])
numeric("S2-01", "P1.4", 1, "{w} {d} {du} in {t} {tu}. Calculate the average speed in m/s.", "m/s", v,
        "For m/s, the distance must be in metres and the time in seconds. {cv}\nAverage speed = distance moved ÷ time taken\nAverage speed = {Ds} ÷ {Ts}\nAverage speed = {ans} m/s",
        ["average speed", "distance", "time"], wrong_from=["d/t", "t/d", "d*t", "D/t", "d/T", "T/D"])
split("S2-01", lambda v: (v["du"] != "m") + (v["tu"] != "s"),
      notes=("metres and seconds", "one unit to convert", "km and minutes or hours"))
setfb("S2-01a", "Average speed = distance moved ÷ time taken\nAverage speed = {d} ÷ {t}\nAverage speed = {ans} m/s")

v = []
for w, sp, t, tu, km in [("A cyclist rides", 6, 50, "s", 0), ("A walker walks", 1.5, 120, "s", 0), ("A car travels", 25, 40, "s", 0), ("A sprinter runs", 8, 12.5, "s", 0),
                         ("A train travels", 30, 45, "s", 0), ("A swimmer swims", 1.2, 75, "s", 0),
                         ("A runner runs", 5, 4, "minutes", 0), ("A walker walks", 2, 15, "minutes", 0), ("A car travels", 20, 3, "minutes", 0),
                         ("A cyclist rides", 7.5, 10, "minutes", 0), ("A bus travels", 9, 5, "minutes", 0), ("A swimmer swims", 1.5, 2, "minutes", 0),
                         ("A car travels", 25, 10, "minutes", 1), ("A train travels", 30, 1, "hour", 1), ("A cyclist rides", 4, 30, "minutes", 1),
                         ("A bus travels", 15, 20, "minutes", 1), ("A plane flies", 250, 2, "hours", 1), ("A runner runs", 5, 40, "minutes", 1)]:
    T = t * SECS[tu]
    v.append({"w": w, "v": sp, "t": t, "tu": tu, "T": T, "gw": " Give your answer in km." if km else "", "u": "km" if km else "m",
              "Ts": nf(T), "Dm": nf(sp * T), "answer": r6(sp * T / 1000 if km else sp * T)})
    v[-1]["ans"] = nf(v[-1]["answer"])
numeric("S2-02", "P1.4", 1, "{w} at an average speed of {v} m/s for {t} {tu}. Calculate the distance travelled.{gw}", "{u}", v,
        "The speed is in m/s, so the time must be in seconds: {t} {tu} is {Ts} s.\nAverage speed = distance moved ÷ time taken\n{v} = distance ÷ {Ts}\nDistance = {v} × {Ts}\nDistance = {Dm} m\n= {ans} km\nThere are 1000 m in 1 km.",
        ["average speed", "distance", "rearranging"], wrong_from=["v*t", "v/t", "t/v", "v*T", "v*t*60", "v*T/1000", "v*t*60/1000", "T/v"])
split("S2-02", lambda v: 2 if v["u"] == "km" else 1 if v["tu"] != "s" else 0,
      notes=("seconds", "time in minutes", "answer in km"))
setfb("S2-02a", "Average speed = distance moved ÷ time taken\n{v} = distance ÷ {t}\nDistance = {v} × {t}\nDistance = {ans} m")
setfb("S2-02b", "The speed is in m/s, so the time must be in seconds: {t} {tu} is {Ts} s.\nAverage speed = distance moved ÷ time taken\n{v} = distance ÷ {Ts}\nDistance = {v} × {Ts}\nDistance = {ans} m")

v = []
for who, d, du, sp, mins in [("a cyclist", 200, "m", 5, 0), ("a train", 1500, "m", 30, 0), ("a walker", 90, "m", 1.5, 0), ("a car", 3000, "m", 12, 0),
                             ("a sprinter", 100, "m", 8, 0), ("a bus", 900, "m", 15, 0),
                             ("a cyclist", 3, "km", 6, 0), ("a walker", 1.2, "km", 1.5, 0), ("a car", 18, "km", 25, 0), ("a runner", 0.9, "km", 4.5, 0),
                             ("a train", 24, "km", 40, 0), ("a bus", 2.4, "km", 12, 0),
                             ("a runner", 3.6, "km", 5, 1), ("a car", 9, "km", 25, 1), ("a train", 54, "km", 30, 1), ("a walker", 1.8, "km", 1.5, 1),
                             ("a cyclist", 12, "km", 8, 1), ("a plane", 900, "km", 250, 1)]:
    D = d * KM[du]
    v.append({"who": who, "d": d, "du": du, "v": sp, "D": D, "gw": " Give your answer in minutes." if mins else "", "u": "minutes" if mins else "s",
              "Ds": nf(D), "Ts": nf(D / sp), "answer": r6(D / sp / 60 if mins else D / sp)})
    v[-1]["ans"] = nf(v[-1]["answer"])
numeric("S2-03", "P1.4", 2, "How long does it take {who} to travel {d} {du} at an average speed of {v} m/s?{gw}", "{u}", v,
        "The speed is in m/s, so the distance must be in metres: {d} km is {Ds} m.\nAverage speed = distance moved ÷ time taken\n{v} = {Ds} ÷ time\nTime = {Ds} ÷ {v}\nTime = {Ts} s\n= {ans} minutes\nThere are 60 s in 1 minute.",
        ["average speed", "time", "rearranging"], wrong_from=["d/v", "v/d", "d*v", "D/v", "D*v", "D/v*60", "d/v*60", "v/D"])
split("S2-03", lambda v: 2 if v["u"] == "minutes" else 1 if v["du"] == "km" else 0,
      notes=("metres", "distance in km", "answer in minutes"), levels=(1, 2, 3))
setfb("S2-03a", "Average speed = distance moved ÷ time taken\n{v} = {d} ÷ time\nTime = {d} ÷ {v}\nTime = {ans} s")
setfb("S2-03b", "The speed is in m/s, so the distance must be in metres: {d} km is {Ds} m.\nAverage speed = distance moved ÷ time taken\n{v} = {Ds} ÷ time\nTime = {Ds} ÷ {v}\nTime = {ans} s")

numeric("S2-04", "P1.4", 2, "{thing} travels at {k} km/h. What is this speed in m/s?", "m/s",
        [{"thing": th, "k": k, "km": nf(k * 1000), "ans": nf(k / 3.6), "answer": r6(k * 1000 / 3600)} for th, k in
         [("A car", 36), ("A car", 54), ("A car", 72), ("A lorry", 90), ("A train", 108), ("A cyclist", 18), ("A bus", 45), ("A train", 126)]],
        "1 km is 1000 m and 1 hour is 3600 s, so {k} km/h is {km} m in 3600 s.\nSpeed = {km} ÷ 3600\nSpeed = {ans} m/s\nDividing by 3.6 does the same in one step.",
        ["speed", "units"], wrong_from=["k*3.6", "k*1000/60", "k/60", "k*1000", "k*60/1000", "k/1000"])

v = []
for desc, d1, t1, d2, t2, ts in [("A student walks 300 m in 200 s, then runs 600 m in 100 s.", 300, 200, 600, 100, 0),
                                 ("A cyclist rides 1200 m up a hill in 240 s, then 600 m down the other side in 60 s.", 1200, 240, 600, 60, 0),
                                 ("A car travels 3000 m along a main road in 150 s, then 1000 m through a town in 250 s.", 3000, 150, 1000, 250, 0),
                                 ("A runner jogs 600 m in 250 s, then sprints 300 m in 50 s.", 600, 250, 300, 50, 0),
                                 ("A bus travels 2000 m in 200 s, waits at a bus stop for 60 s, then travels 1200 m in 140 s.", 2000, 200, 1200, 140, 60),
                                 ("A train travels 9 km in 300 s, waits at a station for 120 s, then travels 6 km in 180 s.", 9000, 300, 6000, 180, 120)]:
    v.append({"desc": desc, "d1": d1, "t1": t1, "d2": d2, "t2": t2, "ts": ts, "answer": r6((d1 + d2) / (t1 + t2 + ts)),
              "D1": nf(d1), "D2": nf(d2), "tx": " + %d" % ts if ts else "", "Dt": nf(d1 + d2), "Tt": nf(t1 + t2 + ts)})
    v[-1]["ans"] = nf(v[-1]["answer"])
numeric("S2-05", "P1.4", 3, "{desc} Calculate the average speed for the whole journey.", "m/s", v,
        "The total time includes any time spent stopped.\nAverage speed = distance moved ÷ time taken\nAverage speed = ({D1} + {D2}) ÷ ({t1} + {t2}{tx})\nAverage speed = {Dt} ÷ {Tt}\nAverage speed = {ans} m/s\nA simple mean of two speeds gives the average speed only if the two stages take equal times and there are no stops.",
        ["average speed", "distance", "time"],
        wrong_from=["(d1/t1+d2/t2)/2", "(d1+d2)/(t1+t2)", "d1/t1", "d2/t2", "(d1+d2)/1000/(t1+t2+ts)"])

numeric("S2-06", "P1.4", 2, "An athlete runs {d} m in {t} s. Calculate her average speed. Give your answer in SI units and include the unit.",
        {"ask": True, "accept": ["m/s", "m / s", "m/ s", "m /s", "m s-1", "ms-1", "m s^-1", "ms^-1", "m s⁻¹", "ms⁻¹", "m.s-1", "m.s^-1", "m.s⁻¹", "m/sec", "m / sec",
                                 "metres per second", "meters per second", "metre per second", "meter per second", "metres per sec", "meters per sec", "metre per sec",
                                 "m per s", "m per sec", "m per second", "metres per s", "meters per s", "metres/second", "meters/second", "metre/second", "meter/second",
                                 "metres/s", "meters/s", "metre/s", "meter/s", "metres / second", "metres / s", "metres/sec", "meters/sec"]},
        [{"d": d, "t": t, "ans": nf(d / t), "answer": r6(d / t)} for d, t in [(200, 25), (1500, 300), (50, 20), (100, 10), (800, 125), (5000, 1250)]],
        "Average speed = distance moved ÷ time taken\nAverage speed = {d} ÷ {t}\nAverage speed = {ans} m/s\nMetres ÷ seconds gives metres per second (m/s).",
        ["average speed", "metres per second"], wrong_from=["t/d", "d*t"], not_with=["S2-01"])

mcq("S2-07", "P1.4", 3, "Which of these is moving fastest?",
    [o("A train covering 1.8 km in 1 minute", True),
     o("A car moving at 90 km/h", why="90 km/h is 90 000 m ÷ 3600 s = 25 m/s. The train covers 1800 m in 60 s: 30 m/s."),
     o("A cheetah running at 28 m/s", why="28 m/s is fast, but the train covers 1800 m in 60 s: 30 m/s."),
     o("A cyclist covering 600 m in 50 s", why="600 m ÷ 50 s = 12 m/s. The train covers 1800 m in 60 s: 30 m/s.")],
    "Put every speed into m/s before comparing. Train: 1800 m ÷ 60 s = 30 m/s.\nCheetah: 28 m/s. Car: 90 km/h is 25 m/s. Cyclist: 12 m/s.",
    ["speed", "units"], not_with=["S2-04"])

mcq("S2-08", "P1.4", 2, "A bus takes 30 minutes to travel 12 km through a town. It stops at several bus stops on the way. A student calculates 12 km ÷ 0.5 h = 24 km/h. What does 24 km/h tell you?",
    [o("The bus's average speed over the whole trip", True),
     o("The bus's average speed while it was moving", why="The 30 minutes includes the time at bus stops, so this is the average over the whole trip. Its average while moving is higher."),
     o("The bus's steady speed over the whole trip", why="The bus stops and starts, so its speed keeps changing. 24 km/h is the average over the whole trip."),
     o("The bus's steady speed while it was moving", why="Between stops the bus speeds up and slows down, so its speed isn't steady. It must also go faster than 24 km/h at times to make up for the time spent stopped.")],
    "Total distance ÷ total time gives the average speed. The real speed changes: sometimes 0, sometimes faster than the average.",
    ["average speed"])

spot("S2-09", "P1.4", 2, "A cyclist rides 3 km in 10 minutes. A student works out the cyclist's average speed in m/s.",
     ["Speed = distance ÷ time", "= 3000 ÷ 10", "= 300 m/s"], 1,
     [o("= 3000 ÷ 600", True),
      o("= 3 ÷ 600", why="The time is now in seconds, but the distance must be in metres too: 3 km = 3000 m."),
      o("= 3000 ÷ 100", why="A minute has 60 seconds, not 100, so 10 minutes is 10 × 60 = 600 s."),
      o("= 3 ÷ 10", why="That gives km per minute. For m/s, use metres and seconds: 3000 ÷ 600.")],
     "For m/s, use metres and seconds.\n3 km = 3000 m\n10 minutes = 600 s\nSpeed = distance ÷ time\nSpeed = 3000 ÷ 600\nSpeed = 5 m/s\n300 m/s should look wrong: that is nearly the speed of sound.",
     ["average speed", "units"], carried=[2])

spot("S2-10", "P1.4", 2, "A train travels 4800 m at an average speed of 40 m/s. A student works out the time taken.",
     ["Speed = distance ÷ time", "40 = 4800 ÷ time", "Time = 4800 × 40", "Time = 192 000 s"], 2,
     [o("Time = 4800 ÷ 40", True),
      o("Time = 40 ÷ 4800", why="40 m/s ÷ 4800 m gives units of 1/s, not seconds. To get a time, divide the distance by the speed."),
      o("Time = 4800 − 40", why="4800 m and 40 m/s have different units, so one can't be taken away from the other. Divide: 4800 ÷ 40."),
      o("Time = 40 − 4800", why="40 m/s and 4800 m have different units, so one can't be taken away from the other. Divide: 4800 ÷ 40.")],
     "Multiply both sides by the time, then divide by 40.\nSpeed = distance ÷ time\n40 = 4800 ÷ time\nTime = 4800 ÷ 40\nTime = 120 s",
     ["average speed", "rearranging"], carried=[3])

twotier("S2-12", "P1.4", 2, "One runner runs 200 m in 25 s. Another runs 300 m in 40 s.",
        "Which runner has the greater average speed?",
        [o("The 200 m runner", True), o("The 300 m runner", why="The 300 m runner goes further, but takes longer. 200 ÷ 25 = 8 m/s and 300 ÷ 40 = 7.5 m/s."),
         o("They have the same average speed", why="Work out each one: 200 ÷ 25 = 8 m/s and 300 ÷ 40 = 7.5 m/s.")],
        "Why?",
        [o("This runner covers more metres per second on average.", True, sup="The 200 m runner"),
         o("This runner covers more distance in total.", why="Total distance isn't speed: the 300 m runner also takes longer. On average the 200 m runner covers 8 m each second, the 300 m runner 7.5 m.", sup="The 300 m runner"),
         o("This runner keeps running for longer.", why="Running for longer doesn't make a runner faster. Speed is the distance covered each second.", sup="The 300 m runner"),
         o("This runner and the other both run for under a minute.", why="The times are different (25 s and 40 s), and so are the distances. Work out distance ÷ time for each.", sup="They have the same average speed")],
        "Average speed = distance ÷ time.\n200 m runner: 200 ÷ 25 = 8 m/s\n300 m runner: 300 ÷ 40 = 7.5 m/s\nOn average, the 200 m runner covers more distance per second.",
        ["average speed"])

v = []
for th, k, a, b, c, aw, bw, cw in [
        ("a person walking", 1.5, 15, 150, 1500, "15 m/s is about 54 km/h: faster than any sprinter.", "150 m/s is about 540 km/h: as fast as a plane.", "1500 m/s is faster than sound."),
        ("a cyclist on a road", 6, 0.6, 60, 600, "0.6 m/s is slower than walking.", "60 m/s is about 216 km/h: faster than a car on a motorway.", "600 m/s is faster than sound."),
        ("a car on a motorway", 30, 0.3, 3, 300, "0.3 m/s is a slow crawl, slower than walking.", "3 m/s is jogging pace, not a car on a motorway.", "300 m/s is about 1080 km/h, close to the speed of sound."),
        ("a passenger jet in flight", 250, 0.25, 2.5, 25, "0.25 m/s is slower than walking.", "2.5 m/s is a brisk walk.", "25 m/s is about 90 km/h: a car's speed. A jet cruises about ten times faster."),
        ("a sprinter in a 100 m race", 10, 1, 100, 1000, "1 m/s is a slow walk: the race would take 100 s.", "100 m/s would finish the race in 1 s.", "1000 m/s is faster than sound.")]:
    v.append({"th": th, "k": k, "a": a, "b": b, "c": c, "aw": aw, "bw": bw, "cw": cw})
mcq("S2-14", "P1.4", 1, "Which of these is a sensible average speed for {th}?",
    [o("{k} m/s", True), o("{a} m/s", why="{aw}"), o("{b} m/s", why="{bw}"), o("{c} m/s", why="{cw}")],
    "Know a few typical speeds to check your answers: walking about 1.5 m/s, cycling about 6 m/s, a sprinter about 10 m/s, a car on a motorway about 30 m/s, a jet about 250 m/s. Sound travels at about 340 m/s.",
    ["speed"], variants=v)

# ---------------- P1.5 practical: investigate the motion of everyday objects ----------------
multi("S2-20", "P1.5", 1, "A student wants to find the average speed of a toy car as it rolls down a ramp. Which measurements does she need to take? Choose all that apply.",
      [o("The distance the car travels", True), o("The time the car takes", True),
       o("The mass of the car", why="Mass isn't in average speed = distance ÷ time. She needs only the distance and the time."),
       o("The angle of the ramp", why="The angle may change the speed, but it isn't needed to calculate it. Average speed = distance ÷ time."),
       o("The weight of the car", why="Weight isn't in average speed = distance ÷ time. She needs only the distance and the time.")],
      "Average speed = distance moved ÷ time taken, so measure the distance (metre rule or tape measure) and the time (stopwatch or light gates).",
      ["average speed", "practical"], not_with=["S2-21", "S2-25", "S2-27", "S2-28"])

cols("S2-21", "P1.5", 1, "A student measures the average speed of a tennis ball rolling across a playground. Which instrument should she use for each measurement? Choose one answer in each column.",
     [("To measure the distance", [o("Tape measure", True), o("Stopwatch", why="A stopwatch measures time. Use a tape measure (or metre rule) for distance."),
                                    o("Top-pan balance", why="A balance measures mass. Use a tape measure (or metre rule) for distance."),
                                    o("Protractor", why="A protractor measures angles. Use a tape measure (or metre rule) for distance.")]),
      ("To measure the time", [o("Stopwatch", True), o("Tape measure", why="A tape measure measures distance. Use a stopwatch (or light gates) for time."),
                                o("Top-pan balance", why="A balance measures mass. Use a stopwatch (or light gates) for time."),
                                o("Protractor", why="A protractor measures angles. Use a stopwatch (or light gates) for time.")])],
     "Distance: tape measure or metre rule. Time: stopwatch, or light gates connected to a timer. Examiners often find the instrument for time left out.",
     ["practical", "stopwatch", "light gate"], not_with=["S2-20", "S2-22", "S2-27"])

mcq("S2-22", "P1.5", 2, "A student times a trolley between two marks with a stopwatch. Her teacher suggests using two light gates connected to a timer instead. Why do light gates give a more accurate time?",
    [o("They remove the delay from human reaction time.", True),
     o("They make the trolley roll at a steady speed.", why="Light gates don't change how the trolley moves. They time it without a person's reaction time."),
     o("They measure the distance as well as the time.", why="Light gates only time the trolley. You still measure the distance between them with a ruler."),
     o("They let the trolley start without being pushed.", why="Light gates don't start the trolley. They time it without a person's reaction time.")],
    "A person may start and stop a stopwatch late, and the two delays can differ, making the measured time too long or too short. Light gates connected to a timer start and stop automatically.",
    ["light gate", "reaction time", "practical"], not_with=["S2-21"])

cols("S2-23", "P1.5", 2, "A student wants to find out whether a toy car is faster at the bottom of a ramp when the ramp is higher. Choose one answer in each column.",
     [("Independent variable", [o("The height of the ramp", True), o("The speed at the bottom", why="The speed is what she measures, so it is the dependent variable."),
                                o("The mass of the car", why="The mass of the car should be kept the same: a control variable."),
                                o("The time taken to roll down", why="The total time to roll down may change with ramp height, but it is not the quantity she deliberately changes.")]),
      ("Dependent variable", [o("The speed at the bottom", True), o("The height of the ramp", why="The height is what she changes, so it is the independent variable."),
                              o("The mass of the car", why="The mass of the car should be kept the same: a control variable."),
                              o("The length of the ramp", why="The length of the ramp should be kept the same: a control variable. She measures the speed at the bottom.")]),
      ("Control variable", [o("The mass of the car", True), o("The height of the ramp", why="She changes the height on purpose: it is the independent variable."),
                            o("The speed at the bottom", why="She measures the speed: it is the dependent variable."),
                            o("The time taken to roll down", why="The time changes whenever the height changes, so it can't be kept the same. The car's mass can: she uses the same car.")])],
     "Independent: what you change (ramp height). Dependent: what you measure (speed at the bottom). Control: what you keep the same (the car, so its mass; the length of the ramp; the release point).",
     ["independent variable", "dependent variable", "control variable"])

mcq("S2-24", "P1.5", 1, "A student times a toy car rolling down a ramp. How can she make her time for each ramp height more reliable?",
    [o("Repeat each run several times and calculate a mean.", True),
     o("Use a heavier car so that it rolls more steadily.", why="Changing the car adds another variable. Repeat each run and take a mean."),
     o("Time just one run very carefully at each height.", why="One run can't show up an odd result. Repeat each run and take a mean."),
     o("Change the ramp height for each repeat.", why="Repeats must be at the same height, or they aren't repeats. Repeat each run and take a mean.")],
    "Repeat each measurement. Check any anomalous result and repeat it if possible; leave it out if it is unreliable, then calculate the mean. Repeats for each setting, not more settings, make the results reliable.",
    ["mean", "reliable", "practical"])

v = []
for th, d, ts in [("a toy car", "1.20", (2.2, 2.5, 2.5)), ("a toy car", "0.90", (0.56, 0.62, 0.62)), ("a trolley", "2.00", (1.52, 1.64, 1.64)),
                  ("a tennis ball", "1.60", (0.78, 0.78, 0.84)), ("a toy car", "2.40", (1.9, 1.9, 2.2)), ("a marble", "1.50", (2.8, 3.1, 3.1))]:
    t1, t2, t3 = ts
    f = "%.1f" if all(round(x, 1) == x for x in ts) else "%.2f"
    v.append({"th": th, "d": d, "t1": f % t1, "t2": f % t2, "t3": f % t3, "mt": f % ((t1 + t2 + t3) / 3), "answer": r6(float(d) / ((t1 + t2 + t3) / 3))})
    v[-1]["ans"] = nf(v[-1]["answer"])
numeric("S2-25", "P1.5", 2, "A student times {th} as it rolls {d} m along a flat floor. She carries out three runs in total. Her times are {t1} s, {t2} s and {t3} s. Calculate the average speed, using the mean time.", "m/s", v,
        "Mean time = ({t1} + {t2} + {t3}) ÷ 3\nMean time = {mt} s\nAverage speed = distance moved ÷ time taken\nAverage speed = {d} ÷ {mt}\nAverage speed = {ans} m/s",
        ["average speed", "mean", "practical"], wrong_from=["d/t1", "d/t3", "d/(t1+t2+t3)", "(t1+t2+t3)/3/d"], not_with=["S2-20"])

v = []
for th, ts, bad in [("a tennis ball falling from a fixed height", (0.62, 0.64, 0.91, 0.63, 0.63), 2), ("a toy car rolling down a ramp", (1.42, 1.38, 1.40, 1.12, 1.40), 3),
                    ("a trolley rolling down a ramp", (2.45, 2.51, 2.48, 2.48, 3.10), 4), ("a marble rolling along a track", (0.85, 0.47, 0.83, 0.86, 0.86), 1),
                    ("a ball rolling across a playground", (3.2, 3.4, 3.3, 3.3, 4.6), 4)]:
    a, b, c, d, e = ts
    good = [x for i, x in enumerate(ts) if i != bad]
    f = "%.1f" if all(round(x, 1) == x for x in ts) else "%.2f"
    v.append({"th": th, "a": f % a, "b": f % b, "c": f % c, "d": f % d, "e": f % e, "answer": r6(sum(good) / 4),
              "odd": f % ts[bad], "g1": f % good[0], "g2": f % good[1], "g3": f % good[2], "g4": f % good[3], "sm": f % sum(good)})
    v[-1]["ans"] = nf(v[-1]["answer"])
numeric("S2-26", "P1.5", 2, "A student times {th} five times. Her times, in seconds, are {a}, {b}, {c}, {d} and {e}. One of them is anomalous. Calculate the mean time, leaving out the anomalous result.", "s", v,
        "{odd} s doesn't fit the pattern of the others, so it is the anomalous result. Leave it out and take the mean of the other four.\nMean time = ({g1} + {g2} + {g3} + {g4}) ÷ 4\nMean time = {sm} ÷ 4\nMean time = {ans} s",
        ["mean", "anomalous", "practical"], wrong_from=["(a+b+c+d+e)/5", "(a+b+c+d+e)/4"])

spot("S2-27", "P1.5", 2, "A student plans how to find the average speed of a toy car rolling down a ramp.",
     ["Measure the length of the ramp with a metre rule.", "Hold the car at the top and let go without pushing it.",
      "Start the stopwatch when the car reaches the bottom, and stop it when the car stops moving.", "Average speed = length of ramp ÷ time taken."], 2,
     [o("Start the stopwatch as the car is let go, and stop it when the car reaches the bottom.", True),
      o("Start the stopwatch as the car is let go, and stop it when the car stops moving.", why="The time must be for the same journey as the distance. Stopping when the car stops adds the time it rolls along the floor after the ramp."),
      o("Start the stopwatch when the car is halfway down, and stop it when the car reaches the bottom.", why="Then the time covers only half the ramp, but the distance is the whole ramp. Start it as the car is let go."),
      o("Start the stopwatch when the car is halfway down, and stop it when the car stops moving.", why="The time must be for the same journey as the distance: from letting go at the top to reaching the bottom of the ramp.")],
     "The distance and the time must be for the same journey: start timing as the car is let go and stop as it reaches the bottom of the ramp.",
     ["average speed", "practical"], not_with=["S2-20", "S2-21"])

mcq("S2-28", "P1.5", 3, "A student lets a ball roll from rest down a ramp. She measures the length of the ramp and the time the ball takes to roll down it, then calculates distance ÷ time. Why is this not the ball's speed at the bottom of the ramp?",
    [o("The ball speeds up, so it ends faster than this.", True),
     o("The ramp is sloping, so the distance is too long.", why="The ramp's length is the distance the ball travels, so it is the right distance. The ball speeds up, so this is an average."),
     o("Speed at the bottom needs the mass of the ball.", why="Speed doesn't depend on mass in this calculation. The ball speeds up, so distance ÷ time gives the average."),
     o("Distance ÷ time gives the acceleration, not speed.", why="Distance ÷ time gives a speed. Acceleration is change in velocity ÷ time. Here it is the average speed.")],
    "The ball speeds up as it rolls, so distance ÷ time gives its average speed. To estimate the speed at the bottom, time it over a very short known distance at the bottom, for example with a light gate.",
    ["average speed", "practical"], not_with=["S2-20"])

mcq("S2-29", "P1.5", 2, "A trolley rolls down a ramp. A card fixed to the trolley passes through one light gate, which measures how long the card blocks the beam. What else must be measured to find the trolley's speed as it passes the gate?",
    [o("The length of the card", True),
     o("The height of the card", why="While the beam is blocked, the trolley moves forward by the card's length (along the direction of motion), not its height."),
     o("The length of the ramp", why="The time is for the card passing the gate, so the distance must be the card's length, not the ramp's."),
     o("The height of the ramp", why="The height may change the speed, but it isn't needed to calculate it. Speed = length of card ÷ time the beam is blocked.")],
    "In the time the beam is blocked, the trolley moves the length of the card. Length of card ÷ blocking time gives the average speed over that short interval.",
    ["light gate", "speed", "practical"], not_with=["S2-30"])

v = []
for L, Lc, t in [("10 cm", 10, 0.050), ("5.0 cm", 5, 0.020), ("8.0 cm", 8, 0.040), ("12 cm", 12, 0.080), ("4.0 cm", 4, 0.025), ("6.0 cm", 6, 0.015)]:
    v.append({"L": L, "Lc": Lc, "t": "%g" % t if t >= 0.1 else "%.3f" % t, "Lm": nf(Lc / 100), "ans": nf(Lc / 100 / t), "answer": r6(Lc / 100 / t)})
numeric("S2-30", "P1.5", 2, "A card {L} long is fixed to a trolley. The card blocks the beam of a light gate for {t} s. Calculate the speed of the trolley.", "m/s", v,
        "While the beam is blocked, the trolley moves the length of the card. For m/s, change the length to metres: {L} is {Lm} m.\nAverage speed = distance moved ÷ time taken\nAverage speed = {Lm} ÷ {t}\nAverage speed = {ans} m/s",
        ["light gate", "speed", "practical"], wrong_from=["Lc/t", "t/Lc", "Lc*t", "Lc/100*t", "t/(Lc/100)", "Lc/1000/t"], not_with=["S2-29"])


# =====================================================================
# S3 Distance-time graphs (P1.3 plot and explain distance-time graphs)
# =====================================================================
def G(pts, xm, xs, ym, ys, xl="time in s", yl="distance in m", label=None, pts2=None, label2=None):
    lines = [dict(pts=pts, label=label)] if label else [dict(pts=pts)]
    if pts2:
        lines.append(dict(pts=pts2, label=label2))
    return dict(kind="line", xlabel=xl, ylabel=yl, xmax=xm, xstep=xs, ymax=ym, ystep=ys, lines=lines)


mcq("S3-01", "P1.3", 1, "What does the gradient of a distance-time graph show?",
    [o("Speed", True),
     o("Acceleration", why="The gradient of a velocity-time graph gives acceleration. On a distance-time graph the gradient is change in distance ÷ change in time: speed."),
     o("Distance travelled", why="Distance is read straight off the vertical axis. The gradient (change in distance ÷ change in time) gives speed."),
     o("Time taken", why="Time is read off the horizontal axis. The gradient (change in distance ÷ change in time) gives speed.")],
    "Gradient = change in distance ÷ change in time, which is the speed. Steeper line, greater speed.",
    ["gradient", "speed", "distance-time graph"], not_with=["S3-23"])

cols("S3-02", "P1.3", 1, "What does each shape of line on a distance-time graph show? Choose one answer in each column.",
     [("A horizontal line", [o("Stationary", True), o("Moving at a steady speed", why="A horizontal line has zero gradient, so the object is stationary. A steady speed that isn't zero gives a straight sloping line."),
                             o("Speeding up", why="The distance isn't changing at all, so the object is stationary."), o("Slowing down", why="The distance isn't changing at all, so the object is stationary.")]),
      ("A straight line sloping up", [o("Moving at a steady speed", True), o("Stationary", why="The distance is increasing, so the object is moving."),
                                      o("Speeding up", why="A straight line has a constant gradient, so the speed is constant. A line that gets steeper shows speeding up."),
                                      o("Slowing down", why="A straight line has a constant gradient, so the speed is constant.")]),
      ("A curve that gets steeper", [o("Speeding up", True), o("Stationary", why="The distance is increasing, so the object is moving."),
                                     o("Moving at a steady speed", why="A steady speed gives a straight line. A gradient that keeps increasing means the speed is increasing."),
                                     o("Slowing down", why="A curve that gets less steep shows slowing down. Steeper and steeper means faster and faster.")])],
     "On a distance-time graph, gradient = speed. Horizontal: stationary. Straight sloping line: constant speed. Getting steeper: speeding up. Getting less steep: slowing down.",
     ["distance-time graph", "gradient", "stationary"], not_with=["S3-12", "S3-13", "S3-18", "S3-23", "S3-09"])

# Gradient = speed: a) straight line from the origin, b) a later section (change in distance ÷ change in time), c) km and minutes to m/s.
v = []
for band, xm, xs, ym, ys, x1, y1, x2, y2, who in [
        (0, 50, 10, 200, 50, 20, 80, 40, 160, "a cyclist"), (0, 25, 5, 120, 20, 10, 50, 20, 100, "a runner"), (0, 60, 10, 300, 50, 25, 150, 50, 300, "a bus"),
        (0, 40, 10, 60, 10, 20, 30, 40, 60, "a walker"), (0, 10, 2, 100, 20, 5, 40, 10, 80, "a sprinter"), (0, 30, 5, 250, 50, 12.5, 125, 25, 250, "a car"),
        (1, 40, 10, 200, 50, 20, 40, 40, 160, "a cyclist"), (1, 60, 10, 300, 50, 20, 40, 60, 300, "a bus"), (1, 50, 10, 100, 20, 30, 40, 50, 100, "a jogger"),
        (1, 25, 5, 150, 50, 10, 100, 25, 130, "a runner"), (1, 80, 20, 400, 100, 40, 80, 80, 400, "a car"),
        (2, 10, 2, 15, 3, 5, 7.5, 10, 15, "a car"), (2, 20, 5, 8, 2, 10, 3, 20, 6, "a cyclist"), (2, 5, 1, 10, 2, 2.5, 4.5, 5, 9, "a train"),
        (2, 30, 5, 20, 5, 15, 9, 30, 18, "a bus"), (2, 4, 1, 3, 1, 2, 1.5, 4, 3, "a moped")]:
    k = 1000 / 60 if band == 2 else 1
    whose = "the " + who.split(" ", 1)[1] + "'s"
    ask = "Calculate {} speed between {} s and {} s.".format(whose, x1, x2) if band == 1 else "Calculate {} speed in m/s.".format(whose) if band == 2 else "Calculate {} speed.".format(whose)
    v.append({"band": band, "xm": xm, "xs": xs, "ym": ym, "ys": ys, "x1": x1, "y1": y1, "x2": x2, "y2": y2, "who": who, "ask": ask,
              "xl": "time in minutes" if band == 2 else "time in s", "yl": "distance in km" if band == 2 else "distance in m",
              "answer": r6((y2 - y1) / (x2 - x1) * k) if band == 1 else r6(y2 / x2 * k),
              "dy": nf(y2 - y1), "dx": nf(x2 - x1), "Dm": nf(y2 * 1000), "Ts": nf(x2 * 60)})
    v[-1]["ans"] = nf(v[-1]["answer"])
numeric("S3-03", "P1.3", 1, "The graph shows the journey of {who}. {ask}", "m/s", v,
        "The speed is the gradient: change in distance ÷ change in time. For one section, use the distance and time at each end of it. For m/s, the distance must be in metres and the time in seconds (km × 1000, minutes × 60).",
        ["gradient", "speed", "distance-time graph"], wrong_from=["y2/x2", "(y2-y1)/x2", "y2/(x2-x1)", "x2/y2", "y2*1000/x2", "y2/(x2*60)", "y2/x2*60", "y1/x1"],
        graph=G([[0, 0], ["{x1}", "{y1}"], ["{x2}", "{y2}"]], "{xm}", "{xs}", "{ym}", "{ys}", xl="{xl}", yl="{yl}"))
split("S3-03", lambda v: v["band"], notes=("line from the origin", "one section of the journey", "km and minutes to m/s"))
setfb("S3-03a", "The speed is the gradient of the line. Read any point on it, such as its end.\nSpeed = change in distance ÷ change in time\nSpeed = {y2} ÷ {x2}\nSpeed = {ans} m/s")
setfb("S3-03b", "The speed is the gradient of that section. Read the distance and the time at each end of it.\nSpeed = change in distance ÷ change in time\nSpeed = ({y2} − {y1}) ÷ ({x2} − {x1})\nSpeed = {dy} ÷ {dx}\nSpeed = {ans} m/s")
setfb("S3-03c", "The speed is the gradient of the line. For m/s, the distance must be in metres and the time in seconds: {y2} km is {Dm} m and {x2} minutes is {Ts} s.\nSpeed = change in distance ÷ change in time\nSpeed = {Dm} ÷ {Ts}\nSpeed = {ans} m/s")

v = []
for pts, T in [([[0, 0], [30, 150], [50, 150], [60, 250]], 20), ([[0, 0], [20, 60], [40, 60], [60, 300]], 50), ([[0, 0], [20, 100], [40, 200], [60, 260]], 30),
               ([[0, 0], [10, 80], [30, 80], [60, 260]], 40), ([[0, 0], [20, 120], [40, 120], [60, 240]], 10)]:
    ans = next(y0 + (y1 - y0) * (T - x0) / (x1 - x0) for (x0, y0), (x1, y1) in zip(pts, pts[1:]) if x0 <= T <= x1)
    v.append({"T": T, "p": pts, "answer": r6(ans)})
for k, vv in enumerate(v):
    for i, (x, y) in enumerate(vv["p"]):
        vv["x%d" % i], vv["y%d" % i] = x, y
    vv["x3"], vv["y3"] = vv["p"][-1]
    del vv["p"]
numeric("S3-04", "P1.3", 1, "The graph shows a cyclist's journey. How far had the cyclist travelled after {T} s?", "m", v,
        "Go up from the time on the horizontal axis to the line, then across to the distance axis. Read the scale carefully: here each small square is 10 m.",
        ["distance-time graph", "distance"], tol=dict(abs=10),
        graph=G([["{x0}", "{y0}"], ["{x1}", "{y1}"], ["{x2}", "{y2}"], ["{x3}", "{y3}"]], 60, 10, 300, 50))

v = []
for k, a, b, c, pts in [("20 s to 30 s", "0 s to 10 s", "10 s to 20 s", "30 s to 40 s", [[0, 0], [10, 50], [20, 70], [30, 70], [40, 120]]),
                        ("10 s to 20 s", "0 s to 10 s", "20 s to 30 s", "30 s to 40 s", [[0, 0], [10, 30], [20, 30], [30, 60], [40, 140]]),
                        ("30 s to 40 s", "0 s to 10 s", "10 s to 20 s", "20 s to 30 s", [[0, 0], [10, 80], [20, 100], [30, 140], [40, 140]])]:
    d = {"k": k, "a": a, "b": b, "c": c}
    for i, (x, y) in enumerate(pts):
        d["y%d" % i] = y
    v.append(d)
mcq("S3-05", "P1.3", 1, "The graph shows a jogger's run. Between which times was the jogger stationary?",
    [o("{k}", True),
     o("{a}", why="Between {a} the line slopes upwards, so the distance from the start is increasing: the jogger is moving."),
     o("{b}", why="Between {b} the line slopes upwards, even if only gently, so the jogger is still moving."),
     o("{c}", why="Between {c} the line slopes upwards, so the jogger is moving. Stationary means a horizontal line.")],
    "Stationary means the distance isn't changing: a horizontal line on a distance-time graph. A gentle slope is a low speed, not stopped.",
    ["stationary", "distance-time graph"], variants=v, not_with=["S3-06"],
    graph=G([[0, 0], [10, "{y1}"], [20, "{y2}"], [30, "{y3}"], [40, "{y4}"]], 40, 10, 150, 50))

multi("S3-06", "P1.3", 2, "The graph shows a delivery van's journey. During which parts of the journey was the van stationary? Choose all that apply.",
      [o("0 s to 10 s", why="The line slopes upwards here, so the van is moving."), o("10 s to 20 s", True),
       o("20 s to 30 s", why="The line slopes upwards here, so the van is moving."), o("30 s to 45 s", True),
       o("45 s to 50 s", why="The line slopes upwards here, so the van is moving.")],
      "The van is stationary wherever the line is horizontal: from 10 s to 20 s and from 30 s to 45 s. Examiners report students giving only one of the stationary parts.",
      ["stationary", "distance-time graph"], not_with=["S3-05"],
      graph=G([[0, 0], [10, 40], [20, 40], [30, 100], [45, 100], [50, 130]], 50, 10, 150, 50))

mcq("S3-07", "P1.3", 2, "The graph shows a car's journey. In which part of the journey was the car moving fastest?",
    [o("50 s to 60 s", True),
     o("10 s to 40 s", why="The car covers the most distance here (120 m), but it takes 30 s: 4 m/s. From 50 s to 60 s it covers 60 m in 10 s: 6 m/s."),
     o("0 s to 10 s", why="50 m in 10 s is 5 m/s. From 50 s to 60 s the line is steeper: 60 m in 10 s, 6 m/s."),
     o("40 s to 50 s", why="The line is horizontal here, so the car is stationary.")],
    "The steepest part of a distance-time graph is the fastest. Compare gradients, not the distance covered: 60 m in 10 s (6 m/s) beats 120 m in 30 s (4 m/s).",
    ["gradient", "speed", "distance-time graph"],
    graph=G([[0, 0], [10, 50], [40, 170], [50, 170], [60, 230]], 60, 10, 250, 50))

v = []
for who, xm, xs, ym, ys, pts in [("a cyclist", 50, 10, 200, 50, [[0, 0], [10, 50], [20, 100], [30, 100], [50, 200]]), ("a runner", 30, 5, 150, 30, [[0, 0], [5, 30], [10, 60], [20, 60], [30, 150]]),
                                 ("a skateboarder", 25, 5, 100, 20, [[0, 0], [5, 40], [15, 40], [20, 70], [25, 100]]), ("a bus", 100, 20, 300, 50, [[0, 0], [20, 200], [40, 200], [60, 300], [100, 300]])]:
    D, T = pts[-1][1], pts[-1][0]
    Tm = sum(x1 - x0 for (x0, y0), (x1, y1) in zip(pts, pts[1:]) if y1 != y0)
    d = {"who": who, "xm": xm, "xs": xs, "ym": ym, "ys": ys, "D": D, "T": T, "Tm": Tm, "answer": r6(D / T), "ans": nf(D / T)}
    assert len(pts) == 5   # every variant draws 5 points (a point part-way along a straight section adds no new segment)
    for i, (x, y) in enumerate(pts):
        d["x%d" % i], d["y%d" % i] = x, y
    v.append(d)
numeric("S3-08", "P1.3", 2, "The graph shows the motion of {who}. Calculate the average speed over the whole time shown, including any time stationary.", "m/s", v,
        "Read the total distance and the total time at the end of the line. The total time includes the time spent stationary.\nAverage speed = distance moved ÷ time taken\nAverage speed = {D} ÷ {T}\nAverage speed = {ans} m/s",
        ["average speed", "distance-time graph"], wrong_from=["D/Tm", "T/D"],
        graph=G([["{x%d}" % i, "{y%d}" % i] for i in range(5)], "{xm}", "{xs}", "{ym}", "{ys}"))

twotier("S3-09", "P1.3", 2, "The graph shows a car pulling away from traffic lights.",
        "What is happening to the speed of the car?",
        [o("It is increasing", True), o("It is decreasing", why="The line gets steeper, so the gradient (the speed) is increasing."),
         o("It is constant", why="Constant speed gives a straight line. This line curves and gets steeper."),
         o("It is zero", why="The distance is increasing, so the car is moving.")],
        "How does the graph show this?",
        [o("Its gradient keeps getting bigger.", True, sup="It is increasing"),
         o("Its distance keeps getting bigger.", why="Distance increases at any speed, even a constant one. It is the increasing gradient that shows the speed increasing.", sup="It is increasing"),
         o("Its gradient keeps getting smaller.", why="The line gets steeper, so its gradient is getting bigger, not smaller.", sup="It is decreasing"),
         o("It goes up by the same distance every second.", why="It doesn't: 4 m in the first 2 s but 36 m in the last 2 s. Equal distances each second would be a straight line.", sup="It is constant")],
        "Gradient = speed. A curve that gets steeper has an increasing gradient, so the speed is increasing.",
        ["gradient", "speed", "distance-time graph"], not_with=["S3-13", "S3-18"],
        graph=G([[t, t * t] for t in range(11)], 10, 2, 100, 20))

cols("S3-10", "P1.3", 2, "The graph shows the motion of two cars, P and Q. Choose one answer in each column.",
     [("Car P", [o("Constant speed", True), o("Speeding up", why="P's line is straight, so its gradient (speed) doesn't change."),
                 o("Slowing down", why="P's line is straight, so its gradient (speed) doesn't change."), o("Stationary", why="P's distance keeps increasing, so it is moving.")]),
      ("Car Q", [o("Slowing down", True), o("Speeding up", why="Q's line gets less steep, so its speed is decreasing."),
                 o("Constant speed", why="Q's line is curved: it gets less steep, so the speed is decreasing."), o("Stationary", why="Q's distance keeps increasing until 10 s, so it is moving.")])],
     "A straight line means constant speed. A curve that gets less steep means the speed is decreasing: the car is slowing down.",
     ["gradient", "speed", "distance-time graph"], not_with=["S3-02", "S3-18"],
     graph=G([[0, 0], [10, 80]], 10, 2, 100, 20, label="P", pts2=[[t, 20 * t - t * t] for t in range(11)], label2="Q"))

mcq("S3-11", "P1.3", 2, "The graph shows two runners, P and Q, running from the same starting line along a straight track. Q sets off later than P. What is true at the moment the two lines cross?",
    [o("P and Q have run the same distance.", True),
     o("P and Q are running at the same speed.", why="The lines have different gradients where they cross, so the speeds are different. Crossing means the same distance at the same time."),
     o("P and Q have both stopped running.", why="Stopped would mean horizontal lines. Both lines slope upwards where they cross."),
     o("Q is running more slowly than P.", why="Q's line is steeper where they cross, so Q is faster. That is how Q catches up.")],
    "Where two distance-time lines cross, both have covered the same distance at the same time: one runner draws level with the other. The steeper line is the faster runner.",
    ["distance-time graph", "gradient"],
    graph=G([[0, 0], [40, 160]], 40, 10, 200, 50, yl="distance from the start in m", label="P", pts2=[[20, 0], [40, 200]], label2="Q"))

typed("S3-12", "P1.3", 1, "Part of a distance-time graph is a horizontal line. What does this show about the object?", "A few words",
      ["stationary", "it is stationary", "at rest", "it is at rest", "not moving", "it is not moving", "its not moving", "it isnt moving", "stopped", "it has stopped",
       "it is stopped", "still", "it is still", "standing still", "zero speed", "speed is zero", "its speed is zero", "speed of zero", "no speed", "it has no speed",
       "speed is 0", "0 speed", "0 m/s", "speed 0", "it stopped", "it stops", "not moving stationary", "stationary not moving", "it is stationary not moving",
       "it has stopped moving", "stopped moving", "it doesnt move", "it does not move", "zero velocity", "velocity is zero", "object has no speed",
       "it stays in the same place", "distance is not changing", "not moving it has stopped", "it is staying still", "it stays still", "it is keeping still",
       "0 metres per second", "speed is 0 metres per second", "no movement", "no motion", "the distance stays the same", "the distance is the same",
       "the distance is constant", "the distance is not changing", "distance stays constant"],
      ["its speed is not zero", "speed is not zero", "its speed isnt zero", "constant speed", "moving at a constant speed", "steady speed", "constant velocity", "moving", "speeding up", "accelerating", "slowing down", "decelerating",
       "still moving", "same speed", "it is moving at a constant speed", "constant", "no acceleration", "zero acceleration", "travelling at constant speed",
       "it is moving", "it is still moving", "not stationary", "it is not stationary", "not at rest", "it is not at rest", "not stopped", "it has not stopped",
       "hasnt stopped", "it hasnt stopped", "moving slowly", "it is moving slowly"],
      ["stationary", "Stationary", "stationery", "statonary", "at rest", "It is not moving.", "it has stopped", "its speed is zero", "standing still", "it is stationary, not moving",
       "it has stopped moving", "it doesn't move", "it does not move", "zero velocity", "velocity is zero", "the object has no speed", "it stays in the same place",
       "distance is not changing", "not moving, it has stopped", "the distance stays the same", "the distance is constant", "it isn't going anywhere",
       "it stays in one place", "its position doesn't change", "the object is at rest", "it is not moving at all", "the speed is 0 m/s",
       "stationary for a few seconds", "it stopped for 20 seconds", "it has stopped moving each time", "it stayed still", "it stood still",
       "the speed is zero metres per second", "it is stationary for 10 seconds"],
      ["never stationary", "its speed is not zero", "constant speed", "steady speed", "constant velocity", "still moving", "no acceleration", "moving", "it is moving at a steady speed",
       "it travels the same distance every second", "it moves the same distance each second", "it is still moving", "not stationary", "moving slowly",
       "it is slowing down to a stop", "constant speed then stops", "it travels the same distance every second", "it covers the same distance per second",
       "the distance it moves each second is the same", "same distance each second", "the distance is the same every second"],
      "A horizontal line means the distance isn't changing, so the object is stationary. On a velocity-time graph a horizontal line means constant speed: don't mix them up.",
      ["stationary", "distance-time graph"],
      rw={"constant speed": "That is what a horizontal line means on a velocity-time graph. On a distance-time graph the distance isn't changing: stationary.",
          "moving at a constant speed": "That is what a horizontal line means on a velocity-time graph. On a distance-time graph the distance isn't changing: stationary.",
          "steady speed": "That is a horizontal line on a velocity-time graph. Here the distance isn't changing: stationary.",
          "constant velocity": "That is a horizontal line on a velocity-time graph. Here the distance isn't changing: stationary.",
          "moving": "The distance isn't changing, so the object isn't moving: it is stationary.",
          "speeding up": "Speeding up gives a line that gets steeper. A horizontal line means stationary.",
          "accelerating": "Accelerating gives a line that gets steeper. A horizontal line means stationary.",
          "slowing down": "Slowing down gives a line that gets less steep. A horizontal line means stationary.",
          "decelerating": "Decelerating gives a line that gets less steep. A horizontal line means stationary.",
          "still moving": "The distance isn't changing, so the object isn't moving: it is stationary.",
          "same speed": "The distance isn't changing, so the speed is zero: stationary.",
          "it is moving at a constant speed": "That is what a horizontal line means on a velocity-time graph. On a distance-time graph the distance isn't changing: stationary.",
          "constant": "What is constant? Here the distance stays the same, so the object is stationary.",
          "no acceleration": "No acceleration could still be moving at a steady speed. Here the distance isn't changing: stationary.",
          "zero acceleration": "Zero acceleration could still be moving at a steady speed. Here the distance isn't changing: stationary.",
          "travelling at constant speed": "That is what a horizontal line means on a velocity-time graph. On a distance-time graph the distance isn't changing: stationary.",
          **{w: "The distance isn't changing, so the object isn't moving: it is stationary." for w in
             ["it is moving", "it is still moving", "not stationary", "it is not stationary", "not at rest", "it is not at rest", "not stopped", "it has not stopped",
              "hasnt stopped", "it hasnt stopped", "moving slowly", "it is moving slowly"]}},
      accept_if=[["stationary"], ["rest"], ["stopped"], ["stops"], ["not", "moving"], ["isnt", "moving"], ["not", "move"], ["doesnt", "move"], ["no", "movement"],
                 ["no", "motion"], ["zero", "speed"], ["speed", "zero"], ["speed", "0"], ["0", "speed"], ["has", "no", "speed"], ["zero", "velocity"],
                 ["velocity", "zero"], ["velocity", "0"], ["same", "place"], ["one", "place"], ["same", "position"], ["position", "not", "change"],
                 ["position", "doesnt", "change"], ["distance", "not", "changing"], ["distance", "not", "change"], ["distance", "doesnt", "change"],
                 ["distance", "stays", "same"], ["distance", "remains", "same"], ["distance", "stays", "constant"], ["distance", "remains", "constant"],
                 ["distance", "unchanged"], ["standing", "still"], ["stays", "still"], ["staying", "still"], ["stayed", "still"], ["stood", "still"], ["stands", "still"],
                 ["keeps", "still"], ["keeping", "still"], ["remains", "still"], ["not", "going", "anywhere"], ["isnt", "going", "anywhere"]],
      reject_words=["never", "speeding", "slowing", "slowly", "accelerating", "accelerates", "decelerating", "decelerates", "faster", "slower", "quickly",
                    "then"],
      not_with=["S3-02", "S3-23"])

typed("S3-13", "P1.3", 2, "The line on a distance-time graph gets steeper and steeper. What is happening to the object's speed?", "A few words",
      ["it goes up", "it is going up", "going up", "goes up", "getting greater", "it is getting greater", "speeding up", "it is speeding up", "getting faster", "it is getting faster", "going faster", "increases",
       "it increases", "speed increases", "the speed increases", "rising", "getting bigger", "faster", "speed is going up", "the speed goes up", "it speeds up",
       "speed up", "it gets quicker", "speed rises", "getting quicker"],
      ["slowing down", "getting slower", "constant", "it is constant", "staying the same", "stays the same", "zero",
       "stationary", "constant speed", "it is slowing down", "decreases", "acceleration is increasing", "its acceleration is increasing", "increasing acceleration",
       "acceleration increases", "its acceleration increases", "acceleration increasing", "it has increasing acceleration", "acceleration is getting bigger",
       "its acceleration is getting bigger", "acceleration is greater", "the acceleration is going up"],
      ["it goes up", "going up", "increasing", "Increasing", "incresing", "speeding up", "It's getting faster.", "accelerating", "the speed increases", "it is increasing", "the speed is increasing", "it's accelerating",
       "speed is going up", "the speed goes up", "it speeds up", "speed up", "it gets quicker", "speed rises", "the speed is getting higher", "it goes faster and faster"],
      ["the distance is increasing", "decreasing", "slowing down", "constant", "stays the same", "decelerating", "stationary", "decreases", "it is decreasing", "the speed is decreasing", "decresing",
       "its acceleration is increasing", "acceleration is increasing", "increasing acceleration", "the acceleration increases", "terminal acceleration",
       "the acceleration is getting greater"],
      "Gradient = speed. A line that gets steeper has an increasing gradient, so the speed is increasing.",
      ["gradient", "speed", "distance-time graph"],
      rw={"slowing down": "A steeper line means a bigger gradient: the object is speeding up.", "getting slower": "A steeper line means a bigger gradient: the object is getting faster.",
          "constant": "Constant speed gives a straight line. Steeper and steeper means the speed is increasing.",
          "it is constant": "Constant speed gives a straight line. Steeper and steeper means the speed is increasing.",
          "staying the same": "The same speed gives a straight line. Steeper and steeper means the speed is increasing.",
          "stays the same": "The same speed gives a straight line. Steeper and steeper means the speed is increasing.",
          "zero": "Zero speed is a horizontal line. A steepening line means the speed is increasing.", "stationary": "Stationary is a horizontal line. A steepening line means the speed is increasing.",
          "constant speed": "Constant speed gives a straight line. Steeper and steeper means the speed is increasing.",
          "it is slowing down": "A steeper line means a bigger gradient: the object is speeding up.", "decreases": "A steeper line means a bigger gradient, so the speed increases.",
          **{w: "The question asks about the speed. A distance-time line getting steeper shows the speed increasing." for w in
             ["acceleration is increasing", "its acceleration is increasing", "increasing acceleration", "acceleration increases", "its acceleration increases",
              "acceleration increasing", "it has increasing acceleration", "acceleration is getting bigger", "its acceleration is getting bigger",
              "acceleration is greater", "the acceleration is going up"]}},
      accept_if=[["increasing"], ["increases"], ["increase"], ["faster"], ["speeding", "up"], ["speed", "up"], ["speeds", "up"], ["accelerating"], ["accelerates"],
                 ["bigger"], ["greater"], ["higher"], ["rising"], ["rises"], ["quicker"]],
      reject_words=["not", "distance", "decreasing", "decreases", "decrease", "slower", "slowing", "down", "constant", "same", "steady", "less", "smaller", "lower", "decelerating",
                    "acceleration", "terminal"],
      not_with=["S3-02", "S3-09", "S3-23", "S3-18"], model="It increases")

spot("S3-14", "P1.3", 2, "The graph shows a scooter's journey. A student works out the scooter's speed between 40 s and 60 s.",
     ["Change in distance = 250 − 100", "= 150 m", "Speed = change in distance ÷ change in time", "= 150 ÷ 60", "= 2.5 m/s"], 3,
     [o("= 150 ÷ 20", True),
      o("= 250 ÷ 20", why="250 m is the distance from the start at 60 s. The lines above already worked out the change in distance in this section: 150 m."),
      o("= 250 ÷ 60", why="That uses the readings at 60 s, which gives the average speed from the start. For this section use the changes: 150 m in 60 − 40 = 20 s."),
      o("= 150 ÷ 40", why="40 s is when the section starts, not how long it lasts. It lasts from 40 s to 60 s: 20 s.")],
     "For one section, use the change in distance ÷ the change in time.\nSpeed = 150 ÷ (60 − 40)\n= 150 ÷ 20\n= 7.5 m/s",
     ["gradient", "speed", "distance-time graph"], carried=[4],
     graph=G([[0, 0], [20, 100], [40, 100], [60, 250]], 60, 10, 300, 50))

spot("S3-15", "P1.3", 2, "The graph shows a car's journey. A student describes the car's motion.",
     ["From 0 s to 20 s the line slopes upwards, so the car is moving.", "From 20 s to 40 s the line is horizontal, so the car moves at a constant speed.",
      "From 40 s to 60 s the line slopes upwards again, so the car is moving again."], 1,
     [o("From 20 s to 40 s the line is horizontal, so the car is stationary.", True),
      o("From 20 s to 40 s the line is horizontal, so the car is slowing down.", why="Slowing down gives a line that gets less steep. Horizontal means the distance isn't changing: stationary."),
      o("From 20 s to 40 s the line is horizontal, so the car is speeding up.", why="Speeding up gives a line that gets steeper. Horizontal means the distance isn't changing: stationary."),
      o("From 20 s to 40 s the line is horizontal, so the car is at top speed.", why="A horizontal line has zero gradient, so the speed is zero: stationary.")],
     "On a distance-time graph a horizontal line means the distance isn't changing: the car is stationary. Constant speed on a horizontal line belongs to a velocity-time graph.",
     ["stationary", "distance-time graph"], not_with=["S3-12", "S3-02", "S3-23"],
     graph=G([[0, 0], [20, 120], [40, 120], [60, 200]], 60, 10, 250, 50))

mcq("S3-17", "P1.3", 2, "A student records how far a toy car has rolled along a flat floor at a steady speed. Times: 0 s, 2 s, 4 s, 6 s, 8 s. Distances: 0 m, 0.6 m, 1.2 m, 2.0 m, 2.4 m. When she plots the graph, one point is off the straight line. Which distance is anomalous?",
    [o("2.0 m", True),
     o("0.6 m", why="0.6 m in 2 s is 0.3 m/s, and 1.2 m, 2.4 m fit that too. At 6 s it should be 1.8 m, not 2.0 m."),
     o("1.2 m", why="1.2 m at 4 s fits 0.3 m/s, like 0.6 m and 2.4 m. The point at 6 s should be 1.8 m, not 2.0 m."),
     o("2.4 m", why="2.4 m at 8 s fits 0.3 m/s, like 0.6 m and 1.2 m. The point at 6 s should be 1.8 m, not 2.0 m.")],
    "At a steady speed the distance goes up by the same amount every 2 s (0.6 m), so the points lie on a straight line through the origin. 2.0 m at 6 s is off the line (it should be 1.8 m): draw the line of best fit and ignore that point.",
    ["distance-time graph", "anomalous"])

cols("S3-18", "P1.3", 3, "A car slows down as it comes to a red traffic light, waits there, then pulls away and speeds up. What shape does each part of its distance-time graph have? Choose one answer in each column.",
     [("Slowing down", [o("Curve getting less steep", True), o("Curve getting steeper", why="Getting steeper means speeding up. Slowing down: the gradient gets smaller."),
                        o("Horizontal line", why="A horizontal line means stationary. While slowing down the car is still moving, so the line still slopes up, less and less steeply."),
                        o("Line sloping down", why="On a distance-time graph the distance can't fall just because the car slows. Slowing down: the line gets less steep. A line sloping down would mean it was heading back towards where it started.")]),
      ("Waiting", [o("Horizontal line", True), o("Curve getting steeper", why="While waiting the car doesn't move, so the distance stays the same: a horizontal line."),
                   o("Curve getting less steep", why="While waiting the car doesn't move, so the distance stays the same: a horizontal line."),
                   o("Line sloping down", why="A stationary car's distance stays the same: a horizontal line. It doesn't go back down.")]),
      ("Pulling away", [o("Curve getting steeper", True), o("Curve getting less steep", why="Getting less steep means slowing down. Speeding up: the gradient gets bigger."),
                        o("Horizontal line", why="A horizontal line means stationary. Pulling away, the car moves faster and faster: the line gets steeper."),
                        o("Line sloping down", why="The distance keeps increasing as the car moves away: the line curves upwards, getting steeper.")])],
     "Gradient = speed. Slowing down: curve getting less steep. Stationary: horizontal. Speeding up: curve getting steeper. A line sloping down would mean the car was heading back, not slowing down.",
     ["distance-time graph", "gradient", "stationary"], not_with=["S3-02", "S3-10", "S3-13", "S3-09"])

v = []
for pts, T1, T2 in [([[0, 0], [20, 100], [30, 100], [60, 250]], 30, 60), ([[0, 0], [10, 30], [40, 270], [60, 300]], 10, 40),
                    ([[0, 0], [20, 160], [40, 160], [60, 220]], 20, 60), ([[0, 0], [30, 90], [50, 290], [60, 290]], 30, 50)]:
    at = lambda T: next(y0 + (y1 - y0) * (T - x0) / (x1 - x0) for (x0, y0), (x1, y1) in zip(pts, pts[1:]) if x0 <= T <= x1)
    d = {"T1": T1, "T2": T2, "d1": at(T1), "d2": at(T2), "answer": r6(at(T2) - at(T1)), "r1": nf(at(T1)), "r2": nf(at(T2)), "ans": nf(at(T2) - at(T1))}
    for i, (x, y) in enumerate(pts):
        d["x%d" % i], d["y%d" % i] = x, y
    v.append(d)
numeric("S3-19", "P1.3", 2, "The graph shows a cyclist's journey. How far did the cyclist travel between {T1} s and {T2} s?", "m", v,
        "Read the distance at each time: {r1} m at {T1} s and {r2} m at {T2} s.\nDistance travelled = {r2} − {r1}\nDistance travelled = {ans} m",
        ["distance-time graph", "distance"], tol=dict(abs=10), wrong_from=["d2", "d1", "d1+d2"],
        graph=G([["{x%d}" % i, "{y%d}" % i] for i in range(4)], 60, 10, 300, 50))

v = []
for pts, D in [([[0, 0], [20, 100], [40, 200], [60, 300]], 100), ([[0, 0], [20, 40], [40, 40], [60, 240]], 140), ([[0, 0], [25, 125], [50, 250], [60, 250]], 200),
               ([[0, 0], [10, 20], [30, 220], [60, 300]], 120), ([[0, 0], [20, 60], [40, 60], [60, 280]], 170)]:
    ans = next(x0 + (x1 - x0) * (D - y0) / (y1 - y0) for (x0, y0), (x1, y1) in zip(pts, pts[1:]) if y0 < D <= y1)
    assert len(pts) == 4
    d = {"D": D, "answer": r6(ans)}
    for i, (x, y) in enumerate(pts):
        d["x%d" % i], d["y%d" % i] = x, y
    v.append(d)
numeric("S3-20", "P1.3", 1, "The graph shows a runner's journey. How long after the start had the runner travelled {D} m?", "s", v,
        "Go across from the distance on the vertical axis to the line, then down to the time axis. Each small square on the time axis is 2 s.",
        ["distance-time graph", "time"], tol=dict(abs=2),
        graph=G([["{x%d}" % i, "{y%d}" % i] for i in range(4)], 60, 10, 300, 50))

twotier("S3-21", "P1.3", 2, "The graph shows two cyclists, P and Q, riding along the same road.",
        "Which cyclist is riding faster?",
        [o("Cyclist P", True), o("Cyclist Q", why="Q rides further, but over a longer time. P: 200 m in 40 s = 5 m/s. Q: 240 m in 60 s = 4 m/s."),
         o("Both at the same speed", why="The lines have different gradients. P: 5 m/s. Q: 4 m/s.")],
        "How does the graph show this?",
        [o("Its line is steeper.", True, sup="Cyclist P"),
         o("Its line reaches a greater distance.", why="The final distance depends on how long each rides, too. Speed is the gradient: P's line is steeper.", sup="Cyclist Q"),
         o("Its line goes on for a longer time.", why="Riding for longer doesn't mean riding faster. Speed is the gradient: P's line is steeper.", sup="Cyclist Q"),
         o("Both lines are straight.", why="Straight lines show that each speed is constant, not that they are equal. P's line is steeper.", sup="Both at the same speed")],
        "Speed is the gradient of a distance-time graph. P's line is steeper.\nP: 200 ÷ 40 = 5 m/s\nQ: 240 ÷ 60 = 4 m/s",
        ["gradient", "speed", "distance-time graph"],
        graph=G([[0, 0], [40, 200]], 60, 10, 250, 50, label="P", pts2=[[0, 0], [60, 240]], label2="Q"))

multi("S3-23", "P1.3", 2, "Which of these statements about distance-time graphs are true? Choose all that apply.",
      [o("A steeper line means a greater speed.", True), o("A horizontal line means the object is stationary.", True),
       o("A straight sloping line means a constant speed.", True),
       o("The gradient of the line gives the acceleration.", why="That is true of a velocity-time graph. On a distance-time graph the gradient gives speed."),
       o("A line sloping down means the object is slowing down.", why="On a distance-time graph, slowing down shows as a line that gets less steep. A line sloping down means the object is moving back towards its start."),
       o("The area under the line gives the distance.", why="That is true of a velocity-time graph. On a distance-time graph you read the distance straight off the axis.")],
      "On a distance-time graph, the gradient is the speed, a horizontal line means stationary and a straight slope means constant speed. A gradient giving acceleration and an area giving distance belong to velocity-time graphs.",
      ["distance-time graph", "gradient", "velocity-time graph"], not_with=["S3-01", "S3-02", "S3-12", "S3-13"])

mcq("S3-26", "P1.3", 2, "A student measures the distance a trolley has travelled at different times. Why should she plot her results as a line graph, not a bar chart?",
    [o("Time and distance are both continuous.", True),
     o("Time and distance are both categoric.", why="Categoric variables have named groups, like the type of ball. Time and distance can take any value: they are continuous, so plot a line graph."),
     o("Distance is continuous but time is categoric.", why="Time can take any value, such as 2.35 s, so it is continuous too. Both variables are continuous: a line graph."),
     o("Time is continuous but distance is categoric.", why="Distance can take any value, such as 1.47 m, so it is continuous too. Both variables are continuous: a line graph.")],
    "Use a line graph when both variables are continuous (they can take any value), like time and distance. Use a bar chart when the independent variable is categoric.",
    ["distance-time graph", "continuous variable"])


# =====================================================================
# Spot the error PRACTICE sets (never in a Star check)
# =====================================================================
# S1
spot("S1-61", "P1.13", 1, "A student writes a definition.",
     ["A scalar quantity has a size only.", "Mass and speed are examples of scalars.", "A vector quantity has a direction only.", "Velocity and force are examples of vectors."], 2,
     [o("A vector quantity has a size and a direction.", True),
      o("A vector quantity has a size only.", why="That is a scalar. A vector has a direction as well."),
      o("A vector quantity has a direction but no size.", why="A vector must have both: magnitude (size) and direction."),
      o("A vector quantity has a size and a unit.", why="Scalars have a size and a unit too. A vector also has a direction.")],
     "A vector has a size and a direction. Examiners often see answers that give only the direction.",
     ["vector", "scalar", "magnitude"], practice=True, not_with=["S1-01", "S1-02", "S1-14", "S1-13", "S1-21"])

spot("S1-62", "P1.13", 2, "A student describes a runner going round a circular track at a steady 6 m/s.",
     ["The runner's speed is 6 m/s all the way round.", "Speed is a scalar, so it has a size only.", "The runner's velocity stays the same all the way round.", "Velocity is a vector, so it includes direction."], 2,
     [o("The runner's velocity keeps changing all the way round.", True),
      o("The runner's velocity keeps increasing all the way round.", why="The speed stays at 6 m/s, so the velocity doesn't get bigger. Its direction keeps changing."),
      o("The runner's speed keeps changing all the way round.", why="The speed is a steady 6 m/s, as the first line says. It is the velocity that changes, because the direction changes."),
      o("The runner's speed keeps increasing all the way round.", why="The speed is a steady 6 m/s, as the first line says. It is the velocity that changes, because the direction changes.")],
     "Going round a bend at a steady speed, the direction changes, so the velocity changes even though the speed doesn't.",
     ["velocity", "speed", "vector"], practice=True, not_with=["S1-11", "S1-12", "S1-15", "S1-16"])

spot("S1-63", "P1.14", 1, "A student explains why force is a vector.",
     ["Force is measured in newtons.", "A force always acts in a particular direction.", "So force has a size only.", "This means that force is a vector."], 2,
     [o("So force has both size and direction.", True),
      o("So force has a direction instead of a size.", why="A force has a size too, measured in newtons, as the first line says. A vector has a size and a direction."),
      o("So force has a unit as well as a size.", why="Line 1 says it acts in a direction. A vector must have both magnitude and direction."),
      o("So force has a size and a speed.", why="A force needn't move anything: a book resting on a table has forces on it but no speed. Force is a vector because it has a size and a direction.")],
     "A force has a size (in newtons) and acts in a direction, so it is a vector.",
     ["force", "vector"], practice=True)

spot("S1-64", "P1.14", 2, "A ball is thrown straight up. A student describes the forces on it as it rises.",
     ["Two forces act on the ball: its weight and air resistance.", "Weight is a force, so it is a vector.", "As the ball moves up, its weight acts upwards.",
      "So the weight pushes the ball higher."], 2,
     [o("As the ball moves up, its weight acts downwards.", True),
      o("As the ball moves up, the air resistance acts upwards.", why="Air resistance acts against the motion, so it acts downwards while the ball rises. The weight acts downwards too."),
      o("As the ball moves down, its weight acts upwards.", why="Weight acts downwards whether the ball moves up or down: it always pulls towards the centre of the Earth."),
      o("As the ball moves down, the air resistance acts downwards.", why="Air resistance acts against the motion: upwards while the ball falls. As it rises, the weight acts downwards.")],
     "Weight always acts downwards, whichever way the ball moves. On the way up the weight and the air resistance both act downwards, against the motion, so the ball slows down.",
     ["weight", "force", "vector", "air resistance"], carried=[3], practice=True)

# S2
spot("S2-61", "P1.4", 2, "A car travels at 54 km/h. A student converts this speed to m/s.",
     ["54 km = 54 000 m", "1 hour = 60 s", "Speed = distance ÷ time", "Speed = 54 000 ÷ 60", "= 900 m/s"], 1,
     [o("1 hour = 3600 s", True),
      o("1 hour = 6000 s", why="That uses 100 seconds in a minute. A minute has 60 s, so an hour is 60 × 60 = 3600 s."),
      o("1 hour = 600 s", why="600 s is 10 minutes. An hour is 60 × 60 = 3600 s."),
      o("1 hour = 360 s", why="360 s is 6 minutes. An hour is 60 × 60 = 3600 s.")],
     "An hour is 60 minutes of 60 s each.\n1 hour = 60 × 60\n= 3600 s\nSpeed = 54 000 ÷ 3600\nSpeed = 15 m/s\n900 m/s should look wrong: that is faster than sound.",
     ["speed", "units"], carried=[3, 4], practice=True)

spot("S2-62", "P1.4", 2, "A runner runs at an average speed of 4 m/s for 3 minutes. A student works out the distance.",
     ["Time = 3 × 60", "= 180 s", "Speed = distance ÷ time", "4 = distance ÷ 180", "Distance = 4 ÷ 180", "Distance = 0.022 m"], 4,
     [o("Distance = 4 × 180", True),
      o("Distance = 180 ÷ 4", why="That gives 45, which has no meaning here. 4 = distance ÷ 180, so multiply both sides by 180."),
      o("Distance = 4 × 180 × 60", why="Lines 1 and 2 have already changed 3 minutes to 180 s. Multiplying by 60 again converts the time twice."),
      o("Distance = 180 ÷ 4 × 60", why="180 ÷ 4 isn't a distance, and lines 1 and 2 have already changed the minutes to seconds, so don't multiply by 60 again.")],
     "Speed = distance ÷ time\n4 = distance ÷ 180\nDistance = 4 × 180\nDistance = 720 m\nA runner going 0.022 m in 3 minutes should look wrong.",
     ["average speed", "rearranging"], carried=[5], practice=True)

spot("S2-63", "P1.5", 1, "A student plans an investigation into how the height of a ramp affects the speed of a toy car at the bottom.",
     ["I will change the height of the ramp.", "This is the dependent variable.", "I will measure the speed at the bottom with a light gate.", "I will use the same car each time."], 1,
     [o("This is the independent variable.", True),
      o("This is the outcome I record.", why="The outcome recorded is the speed at the bottom. The height is changed on purpose: the independent variable."),
      o("This is a categoric variable.", why="Height can take any value, so it is continuous. It is the variable being changed: the independent variable."),
      o("This is a variable I must keep constant.", why="The student deliberately changes the height. That makes it the independent variable.")],
     "Independent variable: the one you change (height). Dependent variable: the one you measure (speed). Control variables: the ones you keep the same (the car).",
     ["independent variable", "dependent variable"], practice=True)

spot("S2-64", "P1.5", 2, "A student times a toy car four times and works out the mean time.",
     ["Times: 2.4 s, 2.5 s, 3.9 s, 2.6 s", "3.9 s is anomalous, so I leave it out.", "Mean time = (2.4 + 2.5 + 3.9 + 2.6) ÷ 4", "= 2.85 s"], 2,
     [o("Mean time = (2.4 + 2.5 + 2.6) ÷ 3", True),
      o("Mean time = (2.4 + 2.5 + 2.6) ÷ 4", why="With 3.9 s left out there are three times, so divide by 3."),
      o("Mean time = (2.4 + 2.5 + 3.9 + 2.6) ÷ 3", why="The anomalous 3.9 s must be left out of the total as well as the count."),
      o("Mean time = (2.4 + 2.6) ÷ 2", why="Only the anomalous result is left out. Use all three of the others.")],
     "Leave out the anomalous result, then add the rest and divide by how many there are: (2.4 + 2.5 + 2.6) ÷ 3 = 2.5 s.",
     ["mean", "anomalous"], carried=[3], practice=True)

# S3
spot("S3-61", "P1.3", 2, "The graph shows a car's journey. A student works out the car's speed in m/s.",
     ["Speed = gradient", "= 6000 ÷ 4", "= 1500 m/s"], 1,
     [o("= 6000 ÷ 240", True),
      o("= 6 ÷ 240", why="The time is now in seconds, but the distance must be in metres too: 6 km = 6000 m."),
      o("= 6000 × 60 ÷ 4", why="6000 ÷ 4 is metres per minute. A second is shorter than a minute, so to get metres per second divide by 60, don't multiply."),
      o("= 6 ÷ 4", why="That gives km per minute. For m/s, use metres and seconds: 6000 ÷ 240.")],
     "The graph is in km and minutes. For m/s, use metres and seconds.\n6 km = 6000 m\n4 minutes = 240 s\nSpeed = 6000 ÷ 240\nSpeed = 25 m/s",
     ["gradient", "speed", "units"], carried=[2], practice=True,
     graph=G([[0, 0], [4, 6]], 5, 1, 8, 2, xl="time in minutes", yl="distance in km"))

spot("S3-62", "P1.3", 1, "The graph shows a cyclist's journey. A student describes it.",
     ["The line is straight and slopes upwards.", "So the cyclist is speeding up.", "The cyclist travels 300 m in 60 s.", "So the speed is 5 m/s."], 1,
     [o("So the cyclist's speed is constant.", True),
      o("So the cyclist is slowing down.", why="Slowing down gives a line that gets less steep. A straight line has a constant gradient: constant speed."),
      o("So the cyclist is stationary.", why="Stationary is a horizontal line. This line slopes up: the cyclist is moving, at a constant speed."),
      o("So the cyclist is going downhill.", why="A distance-time graph doesn't show hills. A straight sloping line means constant speed.")],
     "A straight sloping line has a constant gradient, so the speed is constant. Speeding up would make the line get steeper.",
     ["gradient", "speed", "distance-time graph"], practice=True,
     graph=G([[0, 0], [60, 300]], 60, 10, 300, 50))

spot("S3-63", "P1.3", 2, "Two runners, P and Q, set off together from the same starting line on a straight track. The distance-time graph shows both runners. A student compares them.",
     ["Both runners start from the same place at the same time.", "Line P is steeper than line Q.", "So runner P has a smaller speed than runner Q.", "Runner P's speed is 200 ÷ 40 = 5 m/s."], 2,
     [o("So runner P has a greater speed than runner Q.", True),
      o("So runner P has the same speed as runner Q.", why="The lines have different gradients, so the speeds are different. Both runners reach 200 m, but P gets there sooner: P is faster."),
      o("So runner P has a greater acceleration than runner Q.", why="The gradient of a distance-time graph is the speed, not the acceleration. Both lines are straight, so neither runner is accelerating."),
      o("So runner P has a smaller acceleration than runner Q.", why="The gradient of a distance-time graph is the speed, not the acceleration. Both lines are straight, so neither runner is accelerating.")],
     "Gradient = speed, so the steeper line is the faster runner.\nP: 200 ÷ 40 = 5 m/s\nQ: 200 ÷ 50 = 4 m/s",
     ["gradient", "speed", "distance-time graph"], practice=True,
     graph=G([[0, 0], [40, 200]], 50, 10, 250, 50, label="P", pts2=[[0, 0], [50, 200]], label2="Q"))

spot("S3-64", "P1.3", 2, "The graph shows a ball rolling to a stop along a carpet. A student describes the motion.",
     ["The distance keeps increasing until 10 s.", "The line gets less and less steep.", "So the ball's speed is increasing.", "After 10 s the line is horizontal, so the ball has stopped."], 2,
     [o("So the ball's speed is decreasing.", True),
      o("So the ball's speed is constant.", why="Constant speed gives a straight line. This line gets less steep, so the speed is decreasing."),
      o("So the ball's acceleration is decreasing.", why="On a distance-time graph the gradient is the speed, not the acceleration. The line gets less steep, so the speed is decreasing."),
      o("So the ball's acceleration is increasing.", why="The gradient of a distance-time graph is the speed. The line gets less steep, so the speed is decreasing: the ball is slowing down.")],
     "Gradient = speed. A line that gets less steep shows the speed decreasing: the ball is slowing down. Horizontal means stopped.",
     ["gradient", "speed", "distance-time graph"], practice=True,
     graph=G([[t, round(2 * t - 0.1 * t * t, 2)] for t in range(11)] + [[14, 10]], 14, 2, 12, 2))
