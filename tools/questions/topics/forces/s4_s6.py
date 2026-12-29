# Forces and motion stars S4 Acceleration (P1.6, P1.10), S5 Velocity-time graphs (P1.7, P1.8, P1.9) and
# S6 Types of force and friction (P1.11, P1.12, P1.16).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/forces/misconceptions.md).
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Force diagrams are described in words; velocity-time graphs are drawn by the page (graph=dict(kind="line", ...)).
# On Earth, g = 10 N/kg is always stated in the stem.


def r6(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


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


def _split_by(item_id, notes, levels=(1, 2, 3)):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].startswith(item_id):
            for v in it["variants"]:
                v.pop("_b", None)


KMH = {18: 5, 36: 10, 54: 15, 72: 20, 90: 25, 108: 30}   # km/h -> m/s

# =====================================================================
# S4 Acceleration
# =====================================================================

# ---------------- P1.6 acceleration = change in velocity ÷ time taken ----------------
mcq("S4-01", "P1.6", 1, "Which of these describes the acceleration of an object?",
    [o("Its change in velocity each second", True),
     o("Its change in velocity each metre", why="Acceleration is about time, not distance: the change in velocity divided by the time taken."),
     o("Its change in distance each second", why="Distance moved each second is speed. Acceleration is the change in velocity each second."),
     o("Its change in distance each metre", why="That isn't a physical quantity. Acceleration is the change in velocity divided by the time taken.")],
    "Acceleration is the change in velocity ÷ time taken: how much the velocity changes each second. Its unit is m/s².",
    ["acceleration", "change in velocity"], not_with=["S4-12"])

v = []
for th, u, vv, t in [("runner", "2.0", "8.0", "3.0"), ("cyclist", "3.0", "9.0", "4.0"), ("car", "5.0", "20.0", "6.0"),
                     ("lift", "0", "2.4", "1.5"), ("train", "8.0", "20.0", "15"), ("skier", "4.0", "13.0", "5.0")]:
    v.append({"th": th, "u": u, "v": vv, "t": t, "answer": r6((float(vv) - float(u)) / float(t)), "dv": nf(float(vv) - float(u)), "ans": nf((float(vv) - float(u)) / float(t))})
numeric("S4-02", "P1.6", 2, "A {th} speeds up from {u} m/s to {v} m/s in {t} s. Calculate the acceleration. Give the unit.",
        {"ask": True, "accept": ["m/s²", "m/s2", "m/s^2", "ms-2", "m s-2", "ms^-2", "m s^-2", "ms⁻²", "m s⁻²", "m/s/s", "m/s per s", "metres per second squared",
                                 "metres per second per second", "meters per second squared", "meters per second per second", "m/s per second", "m per s squared", "m/s squared",
                                 "metre per second squared", "meter per second squared", "metre per second per second", "meter per second per second", "m/(s^2)", "m/(s²)"]},
        v, "a = (v − u) ÷ t\na = ({v} − {u}) ÷ {t}\na = {dv} ÷ {t}\na = {ans} m/s²\nThe velocity changes by {ans} m/s every second, so the unit is metres per second squared, m/s².",
        ["acceleration", "m/s²"], wrong_from=["v/t", "(v-u)*t", "t/(v-u)", "(v+u)/t"])

v = []
for th, u, vv, t, b in [("car", 0, 24, 8, 0), ("cyclist", 0, 6, 4, 0), ("train", 0, 30, 60, 0), ("motorbike", 0, 28, 7, 0), ("lift", 0, 2, 4, 0), ("sprinter", 0, 9, 2, 0),
                        ("car", 10, 25, 5, 1), ("bus", 4, 16, 8, 1), ("cyclist", 3, 8, 2, 1), ("train", 12, 30, 20, 1), ("runner", 2, 5, 1.5, 1), ("van", 15, 27, 4, 1),
                        ("car", 0, 72, 8, 2), ("train", 36, 108, 40, 2), ("motorbike", 0, 90, 5, 2), ("bus", 18, 54, 10, 2), ("car", 54, 90, 4, 2)]:
    su = "km/h" if b == 2 else "m/s"
    us, vs = (KMH[u] if u else 0, KMH[vv]) if b == 2 else (u, vv)
    verb = ("starts from rest and accelerates steadily until it reaches %s %s" % (vv, su)) if u == 0 else ("speeds up from %s %s to %s %s" % (u, su, vv, su))
    v.append({"th": th, "verb": verb, "u": u, "v": vv, "t": t, "answer": r6((vs - us) / t), "_b": b, "us": nf(us), "vs": nf(vs), "dv": nf(vs - us), "ans": nf((vs - us) / t),
              "cv": ("%s km/h is %s m/s and %s km/h is %s m/s." % (u, nf(us), vv, nf(vs))) if u else ("%s km/h is %s m/s." % (vv, nf(vs)))})
numeric("S4-03", "P1.6", 1, "A {th} {verb} in {t} s. What is its acceleration?", "m/s²", v,
        "Acceleration is the change in velocity ÷ time: a = (v − u) ÷ t, with velocities in m/s and time in s.\nTo change km/h to m/s, divide by 3.6 (36 km/h = 10 m/s).",
        ["acceleration", "change in velocity"], wrong_from=["v/t", "(v-u)*t", "t/(v-u)", "(v-u)/t", "(v+u)/t"])
_split_by("S4-03", notes=("from rest", "from a moving start", "speeds in km/h"))
setfb("S4-03a", "Starting from rest, u = 0.\na = (v − u) ÷ t\na = ({v} − 0) ÷ {t}\na = {ans} m/s²")
setfb("S4-03b", "a = (v − u) ÷ t\na = ({v} − {u}) ÷ {t}\na = {dv} ÷ {t}\na = {ans} m/s²")
setfb("S4-03c", "Change the speeds to m/s first: divide km/h by 3.6. {cv}\na = (v − u) ÷ t\na = ({vs} − {us}) ÷ {t}\na = {dv} ÷ {t}\na = {ans} m/s²")

v = []
for th, u, vv, t in [("car", 20, 0, 4), ("car", 24, 0, 5), ("cyclist", 12, 4, 4), ("train", 30, 10, 8), ("bus", 15, 0, 6), ("lorry", 25, 5, 5), ("runner", 9, 3, 2.5)]:
    v.append({"th": th, "u": u, "v": vv, "to": "rest" if vv == 0 else "%s m/s" % vv, "t": t, "answer": r6((vv - u) / t), "dv": nf(vv - u), "ans": nf((vv - u) / t)})
numeric("S4-04", "P1.6", 2, "A {th} slows down from {u} m/s to {to} in {t} s. Calculate its acceleration.", "m/s²", v,
        "u is the starting velocity and v the final one. Taking the direction of travel as positive, slowing down makes v − u negative, so the acceleration is negative.\na = (v − u) ÷ t\na = ({v} − {u}) ÷ {t}\na = {dv} ÷ {t}\na = {ans} m/s²",
        ["acceleration", "deceleration"], wrong_from=["(u-v)/t", "u/t", "(v-u)*t", "(u+v)/t"], not_with=["S4-10"])

v = []
for th, u, a, t, b in [("car", 0, 2.5, 4, 0), ("motorbike", 0, 3, 5, 0), ("train", 0, 0.4, 25, 0), ("cyclist", 0, 1.2, 10, 0), ("rocket", 0, 6, 8, 0),
                       ("car", 5, 2, 4, 1), ("bus", 12, 1.5, 6, 1), ("train", 8, 0.5, 10, 1), ("van", 20, 3, 2.5, 1), ("cyclist", 3, 0.8, 5, 1),
                       ("car", 25, 2, 5, 2), ("lorry", 30, 4, 3, 2), ("train", 18, 1.5, 8, 2), ("cyclist", 14, 0.5, 10, 2), ("bus", 22, 3, 4, 2)]:
    if b == 0:
        txt = "A %s starts from rest and accelerates at %s m/s² for %s s." % (th, a, t)
        ans = a * t
    elif b == 1:
        txt = "A %s moving at %s m/s accelerates at %s m/s² for %s s." % (th, u, a, t)
        ans = u + a * t
    else:
        txt = "A %s moving at %s m/s slows down with a deceleration of %s m/s² for %s s." % (th, u, a, t)
        ans = u - a * t
    v.append({"txt": txt, "u": u, "a": a, "t": t, "answer": r6(ans), "_b": b, "at": nf(a * t), "ans": nf(ans)})
numeric("S4-05", "P1.6", 2, "{txt} What is its velocity at the end of this time?", "m/s", v,
        "Use v = u + at, taking forwards as positive. When the object speeds up, a is positive. When it slows down, a is minus the stated deceleration.",
        ["acceleration", "change in velocity"], wrong_from=["a/t", "t/a", "a*t", "u+a*t", "u-a*t", "u*a*t"])
_split_by("S4-05", notes=("from rest", "speeding up from a moving start", "slowing down"))
setfb("S4-05a", "Starting from rest, u = 0.\na = (v − u) ÷ t\n{a} = (v − 0) ÷ {t}\nv = {a} × {t}\nv = {ans} m/s")
setfb("S4-05b", "a = (v − u) ÷ t\n{a} = (v − {u}) ÷ {t}\nv − {u} = {a} × {t}\nv − {u} = {at}\nv = {ans} m/s")
setfb("S4-05c", "Taking forwards as positive, slowing down makes the acceleration negative: a is −{a} m/s².\na = (v − u) ÷ t\n−{a} = (v − {u}) ÷ {t}\nv − {u} = −{a} × {t}\nv − {u} = −{at}\nv = {ans} m/s")

v = []
for th, u, vv, a, b in [("car", 0, 20, 4, 0), ("cyclist", 0, 12, 1.5, 0), ("train", 0, 9, 0.5, 0), ("motorbike", 0, 30, 2.5, 0), ("bus", 0, 6, 0.4, 0),
                        ("car", 5, 20, 3, 1), ("van", 10, 25, 2.5, 1), ("cyclist", 4, 10, 0.8, 1), ("train", 12, 30, 1.2, 1), ("runner", 2, 8, 1.5, 1),
                        ("car", 0, 72, 2.5, 2), ("motorbike", 0, 108, 4, 2), ("train", 36, 90, 1.5, 2), ("bus", 18, 72, 2, 2), ("car", 0, 54, 0.6, 2)]:
    su = "km/h" if b == 2 else "m/s"
    us, vs = (KMH[u] if u else 0, KMH[vv]) if b == 2 else (u, vv)
    verb = ("from rest to %s %s" % (vv, su)) if u == 0 else ("from %s %s to %s %s" % (u, su, vv, su))
    v.append({"th": th, "verb": verb, "u": u, "v": vv, "a": a, "answer": r6((vs - us) / a), "_b": b, "us": nf(us), "vs": nf(vs), "dv": nf(vs - us), "ans": nf((vs - us) / a),
              "cv": ("%s km/h is %s m/s and %s km/h is %s m/s." % (u, nf(us), vv, nf(vs))) if u else ("%s km/h is %s m/s." % (vv, nf(vs)))})
numeric("S4-06", "P1.6", 2, "A {th} accelerates steadily at {a} m/s² {verb}. How long does this take?", "s", v,
        "a = (v − u) ÷ t, with the velocities in m/s (km/h ÷ 3.6). Put the numbers in, then rearrange to find t.",
        ["acceleration", "time"], wrong_from=["(v-u)*a", "a/(v-u)", "v/a", "(v-u)/a", "(v+u)/a"])
_split_by("S4-06", notes=("from rest", "from a moving start", "speeds in km/h"), levels=(1, 2, 3))
setfb("S4-06a", "Starting from rest, u = 0.\na = (v − u) ÷ t\n{a} = ({v} − 0) ÷ t\nt = {v} ÷ {a}\nt = {ans} s")
setfb("S4-06b", "a = (v − u) ÷ t\n{a} = ({v} − {u}) ÷ t\n{a} = {dv} ÷ t\nt = {dv} ÷ {a}\nt = {ans} s")
setfb("S4-06c", "Change the speeds to m/s first: divide km/h by 3.6. {cv}\na = (v − u) ÷ t\n{a} = ({vs} − {us}) ÷ t\n{a} = {dv} ÷ t\nt = {dv} ÷ {a}\nt = {ans} s")

v = []
for th, vv, a, t in [("car", 25, 2, 5), ("motorbike", 30, 1.5, 8), ("cyclist", 16, 0.5, 12), ("train", 20, 0.8, 15), ("bus", 12, 0.4, 20), ("van", 27, 3, 4)]:
    v.append({"th": th, "v": vv, "a": a, "t": t, "answer": r6(vv - a * t), "at": nf(a * t), "ans": nf(vv - a * t)})
numeric("S4-07", "P1.6", 3, "A {th} accelerates steadily at {a} m/s² for {t} s. At the end of this time its velocity is {v} m/s. What was its velocity at the start?", "m/s", v,
        "a = (v − u) ÷ t\n{a} = ({v} − u) ÷ {t}\n{a} × {t} = {v} − u\n{at} = {v} − u\nu = {v} − {at}\nu = {ans} m/s",
        ["acceleration", "change in velocity"], wrong_from=["v+a*t", "a*t", "v-a/t", "v/(a*t)", "v-a"])

twotier("S4-08", "P1.6", 2,
        "A car speeds up steadily from 10 m/s to 30 m/s in 10 s. A motorbike speeds up steadily from rest to 12 m/s in 4 s.",
        "Which has the greater acceleration?",
        [o("The motorbike", True),
         o("The car", why="The car gains more velocity in total (20 m/s), but it takes 10 s. That is 2 m/s each second; the motorbike gains 3 m/s each second."),
         o("They have the same acceleration", why="Work out each one: car (30 − 10) ÷ 10 = 2 m/s², motorbike (12 − 0) ÷ 4 = 3 m/s².")],
        "Why?",
        [o("Its velocity increases by more in each second.", True, sup="The motorbike"),
         o("It gains more velocity altogether.", why="The car gains 20 m/s and the motorbike only 12 m/s, but the car takes longer. Acceleration is the change each second.", sup="The car"),
         o("It reaches the higher final velocity.", why="A final velocity doesn't decide the acceleration. What matters is how fast the velocity changes.", sup="The car"),
         o("Both speed up steadily, so the rates match.", why="Steady means each acceleration is constant, not that they are equal: 2 m/s² and 3 m/s².", sup="They have the same acceleration")],
        "Acceleration is the change in velocity each second. The motorbike starts from rest, so its velocity at the start is 0 m/s.\na = (v − u) ÷ t\nCar:\na = (30 − 10) ÷ 10\na = 2 m/s²\nMotorbike:\na = (12 − 0) ÷ 4\na = 3 m/s²",
        ["acceleration", "change in velocity"])

spot("S4-09", "P1.6", 2, "A train speeds up from 15 m/s to 35 m/s in 25 s. A student calculates its acceleration.",
     ["a = v ÷ t", "= 35 ÷ 25", "= 1.4 m/s²"], 0,
     [o("a = (v − u) ÷ t", True),
      o("a = (v + u) ÷ t", why="The change in velocity is the final velocity minus the starting one: 35 − 15 = 20 m/s."),
      o("a = (v − u) × t", why="Right change in velocity, but a = (v − u) ÷ t, so divide by t."),
      o("a = (v + u) × t", why="Two slips: take the starting velocity away (v − u), and divide by the time.")],
     "The train didn't start from rest, so use the change in velocity.\na = (v − u) ÷ t\na = (35 − 15) ÷ 25\na = 0.80 m/s²\nUsing the final velocity on its own is a common exam mistake.",
     ["acceleration", "change in velocity"], carried=[1, 2])

spot("S4-10", "P1.6", 2, "A car slows down from 24 m/s to rest in 5.0 s. A student calculates its acceleration.",
     ["u = 24 m/s", "v = 0 m/s", "t = 5.0 s", "a = (v − u) ÷ t", "= (24 − 0) ÷ 5.0", "= 4.8 m/s²"], 4,
     [o("= (0 − 24) ÷ 5.0", True),
      o("= (0 + 24) ÷ 5.0", why="v − u means final minus starting velocity: 0 − 24, not 0 + 24."),
      o("= (0 − 24) × 5.0", why="Right change in velocity, but divide it by the time, don't multiply."),
      o("= (0 + 24) × 5.0", why="Two slips: v − u is 0 − 24, and acceleration is the change in velocity divided by the time.")],
     "v − u is the final velocity minus the starting one: (0 − 24) ÷ 5.0 = −4.8 m/s². The minus sign shows it is slowing down: a deceleration of 4.8 m/s². Leaving out the minus sign when an acceleration is asked for is a common exam mistake.",
     ["acceleration", "deceleration"], carried=[5], not_with=["S4-04"])

typed("S4-11", "P1.6", 2, "A car is moving forwards along a straight road. Its acceleration is −2 m/s². What is happening to its speed?", "One word or a short phrase",
      ["decreasing at a constant rate", "it decreases at a constant rate", "it is decreasing at a constant rate", "slowing down", "it is slowing down", "decreases", "it decreases", "going down", "it is going down", "getting slower",
       "the car is slowing down", "falling", "it is falling", "reducing", "it is reducing", "it decreases by 2 m/s each second", "it goes down by 2 m/s every second", "slowing", "decrease", "it slows down", "slows down",
       "lower", "getting lower", "less", "getting less", "dropping", "reduces"],
      ["speeding up", "constant", "staying the same", "it stays the same", "going backwards", "reversing", "stopped", "zero",
       "it is going backwards", "it is reversing", "it is stopped", "negative", "it is negative", "stops", "it stops", "it has stopped"],
      ["decreasing at a constant rate", "decreasing", "Decreasing", "decreasng", "slowing down", "it's slowing down", "the car slows down", "it decelerates", "speed decreases", "its speed is decreasing",
       "the speed goes down", "decreases by 2 m/s each second", "it gets slower", "it's decelerating", "speed is going down", "slowing down by 2 m/s per second", "reducing", "decreasing", "it is decreasing", "decelerating", "it's decelerating",
       "decreasing by 2 m/s every second"],
      ["slowing down to zero immediately", "increasing", "speeding up", "accelerating", "constant", "it stays the same", "going backwards", "it is reversing", "zero", "stopped", "it is not slowing down", "not decreasing",
       "it speeds up", "it increases", "increasing", "it is increasing", "accelerating", "negative", "it stops"],
      "A negative acceleration on a car moving forwards means it is slowing down: its speed drops by 2 m/s every second.",
      ["acceleration", "deceleration"],
      rw={"speeding up": "That would need a positive acceleration. The minus sign means the velocity is going down.",
          "constant": "A constant speed means zero acceleration. Here the speed changes by 2 m/s every second.",
          "staying the same": "A constant speed means zero acceleration. Here the speed changes by 2 m/s every second.",
          "it stays the same": "A constant speed means zero acceleration. Here the speed changes by 2 m/s every second.",
          "going backwards": "The car is still moving forwards. The minus sign means its velocity is decreasing: it is slowing down.",
          "it is going backwards": "The car is still moving forwards. The minus sign means its velocity is decreasing: it is slowing down.",
          "reversing": "The car is still moving forwards. The minus sign means its velocity is decreasing: it is slowing down.",
          "it is reversing": "The car is still moving forwards. The minus sign means its velocity is decreasing: it is slowing down.",
          "stopped": "A stopped car has zero speed. This car is moving and its speed is decreasing.",
          "it is stopped": "A stopped car has zero speed. This car is moving and its speed is decreasing.",
          "zero": "Its speed isn't zero; it is decreasing by 2 m/s every second.",
          "negative": "The acceleration is negative. Say what that does to the speed: it is decreasing (the car is slowing down).",
          "it is negative": "The acceleration is negative. Say what that does to the speed: it is decreasing (the car is slowing down).",
          "stops": "It hasn't stopped yet: it is still moving forwards, and its speed is decreasing by 2 m/s every second.",
          "it stops": "It hasn't stopped yet: it is still moving forwards, and its speed is decreasing by 2 m/s every second.",
          "it has stopped": "It hasn't stopped yet: it is still moving forwards, and its speed is decreasing by 2 m/s every second."},
      accept_if=[["decreasing"], ["decreases"], ["decrease"], ["slowing"], ["slows"], ["slower"], ["decelerating"], ["decelerates"], ["deceleration"],
                 ["decelerate"], ["reducing"], ["reduces"], ["going", "down"], ["goes", "down"], ["falling"], ["falls"], ["dropping"], ["drops"]],
      reject_words=["immediately", "instantly", "not", "isnt", "increasing", "increases", "increase", "accelerating", "accelerates", "faster", "speeding", "up", "constant", "same", "backwards", "reverse", "reversing"], model="It decreases at a constant rate")

mcq("S4-12", "P1.6", 1, "A cyclist is speeding up with a constant acceleration of 3 m/s². What does this tell you?",
    [o("Each second, her velocity increases by 3 m/s.", True),
     o("Each second, her velocity is multiplied by 3.", why="An acceleration adds the same amount of velocity each second: 3 m/s more every second, not 3 times as much."),
     o("Each metre, her velocity increases by 3 m/s.", why="Acceleration is per second, not per metre: a = change in velocity ÷ time."),
     o("Each metre, her velocity is multiplied by 3.", why="Two slips: acceleration is per second, not per metre, and it adds 3 m/s each second rather than multiplying.")],
    "An acceleration of 3 m/s² means the velocity increases by 3 m/s in every second.",
    ["acceleration", "m/s²"], not_with=["S4-01"])

# ---------------- P1.10 v² = u² + 2as ----------------
v = []
for th, a, s in [("car", 2, 25), ("cyclist", 0.5, 36), ("train", 0.8, 250), ("motorbike", 4, 50), ("go-kart", 1.5, 27), ("skateboarder", 0.25, 32)]:
    v.append({"txt": "A %s starts from rest and accelerates at %s m/s² over a distance of %s m." % (th, a, s), "u": 0, "a": a, "s": s,
              "q": "at the end of this distance", "answer": r6((2 * a * s) ** 0.5), "_b": 0})
for obj, s in [("stone", 5), ("ball", 1.8), ("apple", 3.2), ("coin", 0.45), ("ball", 7.2), ("stone", 20), ("key", 1.25)]:
    v.append({"txt": ("An %s" if obj[0] in "aeiou" else "A %s") % obj + " is dropped from rest and falls %s m. Air resistance can be ignored. Take g = 10 N/kg." % s, "u": 0, "a": 10, "s": s,
              "q": "after falling this distance", "answer": r6((20 * s) ** 0.5), "_b": 1})
for th, u, a, s in [("car", 10, 2, 39), ("cyclist", 6, 2, 16), ("bus", 8, 1.5, 12), ("train", 12, 0.5, 112), ("motorbike", 15, 2.5, 35), ("runner", 3, 4, 5)]:
    v.append({"txt": "A %s moving at %s m/s accelerates at %s m/s² over a distance of %s m." % (th, u, a, s), "u": u, "a": a, "s": s,
              "q": "at the end of this distance", "answer": r6((u * u + 2 * a * s) ** 0.5), "_b": 2})
numeric("S4-13", "P1.10", 2, "{txt} What is its speed {q}?", "m/s", v,
        "Use v² = u² + (2 × a × s), as no time is given.\nWork out u² + (2 × a × s), then take the square root to get v. With no air resistance, a falling object accelerates at g, 10 m/s².",
        ["v² = u² + 2as", "acceleration"],
        wrong_from=["2*a*s", "u**2+2*a*s", "Math.sqrt(a*s)", "a*s", "Math.sqrt(2*a*s)", "u+Math.sqrt(2*a*s)", "Math.sqrt(u+2*a*s)", "Math.sqrt(2*s)", "s/2"])
for _it in items:
    if _it["id"] == "S4-13":
        _it["not_with"] = ["S4-18", "S4-21"]
for _v in v:
    _v.update(uu=nf(_v["u"] ** 2), tas=nf(2 * _v["a"] * _v["s"]), v2=nf(_v["u"] ** 2 + 2 * _v["a"] * _v["s"]), ans=nf(_v["answer"]))
_split_by("S4-13", notes=("from rest, acceleration given", "dropped: a = g", "moving start"), levels=(2, 2, 3))
setfb("S4-13a", "No time is given, so use v² = u² + (2 × a × s). Starting from rest, u = 0.\nv² = u² + (2 × a × s)\nv² = 0 + (2 × {a} × {s})\nv² = {v2}\nv = √{v2}\nv = {ans} m/s")
setfb("S4-13b", "No time is given, so use v² = u² + (2 × a × s). Dropped from rest, u = 0. With no air resistance, a falling object accelerates at g, 10 m/s².\nv² = u² + (2 × a × s)\nv² = 0 + (2 × 10 × {s})\nv² = {v2}\nv = √{v2}\nv = {ans} m/s")
setfb("S4-13c", "No time is given, so use v² = u² + (2 × a × s).\nv² = u² + (2 × a × s)\nv² = {u}² + (2 × {a} × {s})\nv² = {uu} + {tas}\nv² = {v2}\nv = √{v2}\nv = {ans} m/s")

v = []
for u, a, b in [(20, 5, 0), (18, 6, 0), (30, 7.5, 0), (12, 4, 0), (24, 8, 0), (15, 5, 0)]:
    v.append({"u": u, "su": "m/s", "a": a, "v": 0, "until": "until it stops", "answer": r6(u * u / (2 * a)), "_b": 0})
for u, a in [(72, 4), (54, 5), (90, 6.25), (36, 2.5), (108, 7.5)]:
    v.append({"u": u, "su": "km/h", "a": a, "v": 0, "until": "until it stops", "answer": r6(KMH[u] ** 2 / (2 * a)), "_b": 1})
for u, vv, a in [(25, 15, 2), (20, 10, 3), (30, 20, 5), (16, 8, 2), (14, 6, 4)]:
    v.append({"u": u, "su": "m/s", "a": a, "v": vv, "until": "until its speed is %s m/s" % vv, "answer": r6((u * u - vv * vv) / (2 * a)), "_b": 2})
numeric("S4-14", "P1.10", 2, "A car travelling at {u} {su} brakes with a steady deceleration of {a} m/s² {until}. How far does it travel while braking?", "m", v,
        "Use v² = u² + (2 × a × s), with a negative for slowing down. Put the numbers in, then rearrange to find s.\nThe speeds must be in m/s (km/h ÷ 3.6); v = 0 when the car stops.",
        ["v² = u² + 2as", "braking distance"],
        wrong_from=["u**2/a", "u/(2*a)", "(u-v)**2/(2*a)", "u/a", "(u**2+v**2)/(2*a)", "u**2/(2*a)", "(u**2-v**2)/a"])
for _v in v:
    _u = KMH[_v["u"]] if _v["su"] == "km/h" else _v["u"]
    _v.update(us=nf(_u), uu=nf(_u ** 2), vv=nf(_v["v"] ** 2), dd=nf(_u ** 2 - _v["v"] ** 2), a2=nf(2 * _v["a"]), ans=nf(_v["answer"]))
_split_by("S4-14", notes=("stops, m/s", "stops, speed in km/h", "slows but doesn't stop"))
setfb("S4-14a", "Taking forwards as positive, a is −{a} m/s² because the car slows down, and v = 0 when it stops.\nv² = u² + (2 × a × s)\n0 = {u}² + (2 × −{a} × s)\n0 = {uu} − ({a2} × s)\n{a2} × s = {uu}\ns = {uu} ÷ {a2}\ns = {ans} m")
setfb("S4-14b", "The speed must be in m/s: {u} km/h is {us} m/s (divide by 3.6). Taking forwards as positive, a is −{a} m/s², and v = 0 when the car stops.\nv² = u² + (2 × a × s)\n0 = {us}² + (2 × −{a} × s)\n0 = {uu} − ({a2} × s)\n{a2} × s = {uu}\ns = {uu} ÷ {a2}\ns = {ans} m")
setfb("S4-14c", "Taking forwards as positive, a is −{a} m/s² because the car slows down.\nv² = u² + (2 × a × s)\n{v}² = {u}² + (2 × −{a} × s)\n{vv} = {uu} − ({a2} × s)\n{a2} × s = {uu} − {vv}\n{a2} × s = {dd}\ns = {dd} ÷ {a2}\ns = {ans} m")

v = []
for th, vv, s in [("car", 20, 50), ("cyclist", 6, 9), ("train", 30, 450), ("sprinter", 10, 25), ("plane", 70, 1400)]:
    v.append({"txt": "A %s starts from rest and accelerates steadily until it reaches %s m/s after travelling %s m. Calculate the acceleration." % (th, vv, s), "u": 0, "v": vv, "s": s,
              "answer": r6(vv * vv / (2 * s)), "_b": 0})
for th, u, s in [("car", 20, 25), ("cyclist", 8, 16), ("bus", 15, 45), ("car", 30, 75), ("train", 40, 800)]:
    v.append({"txt": "A %s moving at %s m/s brakes steadily and stops in a distance of %s m. Calculate the deceleration." % (th, u, s), "u": u, "v": 0, "s": s,
              "answer": r6(u * u / (2 * s)), "_b": 1})
for th, u, vv, s in [("car", 10, 20, 50), ("cyclist", 5, 15, 40), ("van", 8, 12, 10), ("train", 10, 20, 100), ("bus", 6, 14, 80), ("motorbike", 20, 30, 50)]:
    v.append({"txt": "A %s speeds up steadily from %s m/s to %s m/s over a distance of %s m. Calculate the acceleration." % (th, u, vv, s), "u": u, "v": vv, "s": s,
              "answer": r6((vv * vv - u * u) / (2 * s)), "_b": 2})
numeric("S4-15", "P1.10", 2, "{txt}", "m/s²", v,
        "v² = u² + (2 × a × s). Put the numbers in, then rearrange to find a. Square each speed before you subtract.",
        ["v² = u² + 2as", "acceleration"],
        wrong_from=["(v-u)**2/(2*s)", "(v**2-u**2)/s", "(v-u)/(2*s)", "(v**2+u**2)/(2*s)", "(v-u)/s", "v/s", "u/s", "u**2/s", "v**2/s"])
for _v in v:
    _v.update(uu=nf(_v["u"] ** 2), vv=nf(_v["v"] ** 2), dd=nf(_v["v"] ** 2 - _v["u"] ** 2), s2=nf(2 * _v["s"]), ans=nf(_v["answer"]))
_split_by("S4-15", notes=("from rest", "stops: deceleration", "between two speeds"), levels=(2, 2, 3))
setfb("S4-15a", "Starting from rest, u = 0.\nv² = u² + (2 × a × s)\n{v}² = 0 + (2 × a × {s})\n{vv} = {s2} × a\na = {vv} ÷ {s2}\na = {ans} m/s²")
setfb("S4-15c", "Square each speed before you subtract.\nv² = u² + (2 × a × s)\n{v}² = {u}² + (2 × a × {s})\n{vv} = {uu} + ({s2} × a)\n{s2} × a = {vv} − {uu}\n{s2} × a = {dd}\na = {dd} ÷ {s2}\na = {ans} m/s²")
for _it in items:
    if _it["id"] == "S4-15b":
        # Edexcel allows a negative answer from v² = u² + 2as when a deceleration is asked for. Needs engine support
        # (mark.js) to accept −answer as well; until then the feedback explains the sign.
        _it["either_sign"] = True
        _it["feedback"] = ("The car stops, so v = 0.\nv² = u² + (2 × a × s)\n0 = {u}² + (2 × a × {s})\n0 = {uu} + ({s2} × a)\n{s2} × a = −{uu}\na = −{uu} ÷ {s2}\na = −{ans} m/s²\n"
                           "a is negative because the car slows down. The deceleration is the size of that answer.\nDeceleration = {ans} m/s²")

v = [{"s": s, "answer": r6((20 * s) ** 0.5)} for s in (7.2, 1.8, 3.2, 0.8, 11.25, 2.45)]
numeric("S4-16", "P1.10", 3, "A ball is thrown straight up. It rises {s} m before it stops for an instant. Air resistance can be ignored. Take g = 10 N/kg. At what speed was the ball thrown?", "m/s", v,
        "At the top the ball stops for an instant. It slows down at g, so a = −10 m/s².\nv² = u² + (2 × a × s)\n0 = u² + (2 × −10 × {s})\nu² = 20 × {s}\nu = √(20 × {s})\nu = {answer} m/s",
        ["v² = u² + 2as", "acceleration"], wrong_from=["20*s", "Math.sqrt(10*s)", "10*s", "s/10", "Math.sqrt(2*s)", "2*s"])

cols("S4-17", "P1.10", 2, "Which equation should be used for each calculation? Choose one in each column.",
     [("A car's acceleration, from its starting speed, its final speed and the time taken",
       [o("a = (v − u) ÷ t", True),
        o("v² = u² + (2 × a × s)", why="That needs the distance, not the time. With u, v and t known, use a = (v − u) ÷ t."),
        o("speed = distance ÷ time", why="No distance is given, and you need the acceleration. Use a = (v − u) ÷ t.")]),
      ("A ball's speed after it falls a known distance from rest (time not known)",
       [o("v² = u² + (2 × a × s)", True),
        o("a = (v − u) ÷ t", why="That needs the time, which isn't known. With u, a and s, use v² = u² + (2 × a × s)."),
        o("speed = distance ÷ time", why="That gives an average speed and needs the time. The ball speeds up, so use v² = u² + (2 × a × s).")]),
      ("A train's speed, from the distance it travels at a steady speed and the time taken",
       [o("speed = distance ÷ time", True),
        o("a = (v − u) ÷ t", why="The train's speed is steady, so there is no change in velocity to use. Speed = distance ÷ time."),
        o("v² = u² + (2 × a × s)", why="The speed is steady, so the acceleration is zero. Speed = distance ÷ time.")])],
     "Pick the equation that links what you know to what you want.\nNo time given: v² = u² + (2 × a × s).\nNo distance: a = (v − u) ÷ t.\nSteady speed: speed = distance ÷ time.",
     ["v² = u² + 2as", "acceleration", "average speed"])

twotier("S4-18", "P1.10", 3,
        "A ball is dropped from rest. It falls 45 m in 3.0 s. Air resistance can be ignored. Take g = 10 N/kg.",
        "What is its speed just before it lands?",
        [o("30 m/s", True),
         o("15 m/s", why="45 m ÷ 3.0 s = 15 m/s is the average speed. The ball speeds up all the way down, so it lands faster than that."),
         o("900 m/s", why="900 is v², from 2 × 10 × 45. Take the square root: v = 30 m/s.")],
        "Why?",
        [o("v² works out at 2 × 10 × 45 = 900, and v is the square root of that.", True, sup="30 m/s"),
         o("Its speed is steady as it falls, so distance ÷ time gives it.", why="A falling ball accelerates at 10 m/s², so its speed changes all the way down.", sup="15 m/s"),
         o("Distance ÷ time gives the speed at the moment that it lands.", why="Distance ÷ time gives the average speed over the whole fall, not the final speed.", sup="15 m/s"),
         o("v² = u² + (2 × a × s). Its final speed is 2 × 10 × 45.", why="2 × 10 × 45 = 900 is v², not v. You still need to take the square root.", sup="900 m/s")],
        "v² = u² + (2 × a × s)\nv² = 0 + (2 × 10 × 45)\nv² = 900\nv = 30 m/s\nThat is twice the average speed of 15 m/s (45 m ÷ 3.0 s), because the ball speeds up steadily from rest.",
        ["v² = u² + 2as", "average speed"], not_with=["S4-13", "S4-21"])

spot("S4-19", "P1.10", 2, "A car starts from rest and accelerates at 2.0 m/s² over 100 m. A student calculates its final speed.",
     ["v² = u² + (2 × a × s)", "v² = 0² + (2 × 2.0 × 100)", "v² = 400", "v = 400 m/s"], 3,
     [o("v = 20 m/s", True),
      o("v = 20 m/s²", why="Taking the square root is right, but v is a speed, so its unit is m/s. m/s² is the unit of acceleration."),
      o("v = 200 m/s", why="Halving doesn't undo a square: v is √400, which is 20 m/s."),
      o("v = 200 m/s²", why="Two slips: halving doesn't undo a square (√400 is 20), and a speed is in m/s, not m/s².")],
     "400 is v², not v. Take the square root as the last step.\nv = √400\nv = 20 m/s\nForgetting the square root is a common exam mistake.",
     ["v² = u² + 2as"])

spot("S4-20", "P1.10", 3, "A car travelling at 18 m/s brakes steadily and stops in 27 m. A student calculates its acceleration.",
     ["v² = u² + (2 × a × s)", "0² = 18² + (2 × a × 27)", "0 = 324 + 27a", "a = −12 m/s²"], 2,
     [o("0 = 324 + 54a", True),
      o("0 = 324 + 29a", why="18² is 324, which is right, but 2 × a × 27 means multiply: 2 × 27 = 54, so 54a."),
      o("0 = 36 + 54a", why="2 × 27 is 54, which is right, but 18² means 18 × 18 = 324, not 18 × 2."),
      o("0 = 36 + 29a", why="Two slips: 18² is 18 × 18 = 324. Also 2 × a × 27 is 54a.")],
     "2 × a × 27 is 54a.\n0 = 324 + 54a\na = −324 ÷ 54\na = −6.0 m/s²\nThe minus sign shows the car is slowing down: a deceleration of 6.0 m/s². Leaving out the 2 doubles the answer.",
     ["v² = u² + 2as", "deceleration"], carried=[3])

cols("S4-21", "P1.10", 2,
     "A ball is dropped from rest from a height of 20 m. Ignore air resistance. Take g = 10 N/kg and downwards as positive. To find its landing speed with v² = u² + (2 × a × s), which values go in? Choose one answer in each column.",
     [("u", [o("0 m/s", True),
             o("10 m/s", why="u is the speed at the start. The ball is dropped from rest, so u = 0."),
             o("20 m/s", why="20 is the height in metres: that is s. The ball starts from rest, so u = 0.")]),
      ("a", [o("10 m/s²", True),
             o("0 m/s²", why="The ball speeds up as it falls, so it is accelerating. With no air resistance, a is g, 10 m/s²."),
             o("−10 m/s²", why="Downwards is positive here, and the ball accelerates downwards, so a = +10 m/s².")])],
     "Dropped means u = 0. With no air resistance, the acceleration is g, 10 m/s².\nv² = u² + (2 × a × s)\nv² = 0 + (2 × 10 × 20)\nv² = 400\nv = 20 m/s",
     ["v² = u² + 2as", "acceleration"], not_with=["S4-18", "S4-13"])

v = []
for km, a in [("1.2", 1.5), ("1.6", 2), ("1.0", 3.2), ("0.625", 2), ("1.6", 0.5), ("2.45", 1)]:
    v.append({"km": km, "a": a, "answer": r6((2 * a * float(km) * 1000) ** 0.5), "sm": nf(float(km) * 1000), "v2": nf(2 * a * float(km) * 1000)})
    v[-1]["ans"] = nf(v[-1]["answer"])
numeric("S4-22", "P1.10", 3, "A plane starts from rest and accelerates steadily at {a} m/s² along a runway. It takes off after travelling {km} km. What is its take-off speed?", "m/s", v,
        "Change km to m first: {km} km is {sm} m. Starting from rest, u = 0.\nv² = u² + (2 × a × s)\nv² = 0 + (2 × {a} × {sm})\nv² = {v2}\nv = √{v2}\nv = {ans} m/s",
        ["v² = u² + 2as", "unit conversion"], wrong_from=["Math.sqrt(2*a*km)", "2*a*km*1000", "Math.sqrt(a*km*1000)", "2*a*km", "Math.sqrt(2*a*km*100)"])

# ---- S4 Spot the error practice ----
spot("S4-61", "P1.6", 2, "A train speeds up from 10 m/s to 34 m/s in 2.0 minutes. A student calculates its acceleration.",
     ["t = 2.0 × 100", "= 200 s", "a = (v − u) ÷ t", "= (34 − 10) ÷ 200", "= 0.12 m/s²"], 0,
     [o("t = 2.0 × 60 = 120 s", True),
      o("t = 2.0 × 3600 = 7200 s", why="3600 s is one hour. One minute is 60 s, so 2.0 minutes = 120 s."),
      o("t = 2.0 ÷ 60 = 0.033 s", why="That changes seconds into minutes. To change minutes into seconds, multiply by 60: 120 s."),
      o("t = 2.0 ÷ 3600 = 0.00056 s", why="That divides, and uses the seconds in an hour. One minute is 60 s, so multiply: 2.0 × 60 = 120 s.")],
     "A minute is 60 s, not 100 s.\nt = 2.0 × 60\nt = 120 s\na = (v − u) ÷ t\na = (34 − 10) ÷ 120\na = 0.20 m/s²", ["acceleration", "unit conversion"], carried=[1, 3, 4], practice=True)

spot("S4-62", "P1.10", 2, "A cyclist moving at 10 m/s accelerates at 2.0 m/s² over 24 m. A student calculates her final speed.",
     ["v² = u² + (2 × a × s)", "v² = 10² + (2 × 2.0 × 24)", "v² = 20 + 96", "v² = 116", "v = 10.8 m/s"], 2,
     [o("v² = 100 + 96", True),
      o("v² = 100 + 48", why="10² is 100, which is now right, but 2 × 2.0 × 24 = 96: the 2 has been left out."),
      o("v² = 20 + 48", why="Squaring means multiplying a number by itself, so 10² is 100. And 2 × 2.0 × 24 = 96."),
      o("v² = 10 + 96", why="10² is 10 × 10 = 100, not 10.")],
     "10² means 10 × 10, which is 100, not 10 × 2.\nv² = 100 + 96\nv² = 196\nv = 14 m/s", ["v² = u² + 2as"], carried=[3, 4], practice=True)

spot("S4-63", "P1.6", 2, "A cyclist accelerates from 2.0 m/s to 8.0 m/s at 1.5 m/s². A student works out how long this takes.",
     ["a = (v − u) ÷ t", "1.5 = (8.0 − 2.0) ÷ t", "t = (8.0 − 2.0) × 1.5", "t = 9.0 s"], 2,
     [o("t = (8.0 − 2.0) ÷ 1.5", True),
      o("t = 1.5 ÷ (8.0 − 2.0)", why="That is upside down. Multiply both sides by t, then divide by 1.5: t = (8.0 − 2.0) ÷ 1.5."),
      o("t = (8.0 + 2.0) ÷ 1.5", why="Dividing by 1.5 is right, but the change in velocity is 8.0 − 2.0, as in line 2."),
      o("t = 1.5 ÷ (8.0 + 2.0)", why="Two slips: the change in velocity is 8.0 − 2.0, and it goes on top: t = (8.0 − 2.0) ÷ 1.5.")],
     "Multiply both sides by t, then divide by 1.5.\na = (v − u) ÷ t\n1.5 = (8.0 − 2.0) ÷ t\nt = (8.0 − 2.0) ÷ 1.5\nt = 4.0 s", ["acceleration", "rearranging"], carried=[3], practice=True, not_with=["S4-06"])

spot("S4-64", "P1.6", 3, "A car moving at 6.0 m/s accelerates at 1.5 m/s² for 8.0 s. A student calculates its final velocity.",
     ["a = (v − u) ÷ t", "1.5 = (v − 6.0) ÷ 8.0", "v − 6.0 = 1.5 × 8.0", "v = 1.5 × 8.0", "v = 12 m/s"], 3,
     [o("v = 6.0 + (1.5 × 8.0)", True),
      o("v = 6.0 − (1.5 × 8.0)", why="Moving − 6.0 to the other side changes it into + 6.0: v = 6.0 + (1.5 × 8.0)."),
      o("v = 6.0 + (1.5 ÷ 8.0)", why="Adding 6.0 is right, but line 3 has 1.5 × 8.0, not 1.5 ÷ 8.0."),
      o("v = 6.0 − (1.5 ÷ 8.0)", why="Two slips: the 6.0 is added (v = 6.0 + ...), and line 3 has 1.5 × 8.0.")],
     "1.5 × 8.0 is only the change in velocity (12 m/s). Add the starting velocity.\nv = 6.0 + 12\nv = 18 m/s", ["acceleration", "change in velocity"], carried=[4], practice=True)

# =====================================================================
# S5 Velocity-time graphs
# =====================================================================
VT = dict(kind="line", xlabel="time in s", ylabel="velocity in m/s")

# ---------------- P1.7 plot and explain velocity-time graphs ----------------
_V7 = ["Moving at a constant velocity", "Speeding up at a constant rate", "Slowing down at a constant rate", "Stationary"]
cols("S5-01", "P1.7", 1, "Each description is a part of a velocity-time graph. What does each part show? Choose one answer in each column.",
     [("A horizontal line above the time axis",
       [o(_V7[0], True), o(_V7[1], why="Speeding up needs a line sloping upwards. A horizontal line means the velocity isn't changing."),
        o(_V7[2], why="Slowing down needs a line sloping downwards. A horizontal line means the velocity isn't changing."),
        o(_V7[3], why="Stationary means zero velocity: a line along the time axis. This line is above it, so the object is moving.")]),
      ("A straight line above the time axis, sloping upwards",
       [o(_V7[1], True), o(_V7[0], why="That is a horizontal line. Sloping upwards means the velocity is increasing."),
        o(_V7[2], why="Slowing down is a line sloping downwards."),
        o(_V7[3], why="On a distance-time graph a flat line means stationary. On a velocity-time graph, sloping up means speeding up.")]),
      ("A straight line above the time axis, sloping downwards",
       [o(_V7[2], True), o(_V7[0], why="That is a horizontal line. Sloping downwards means the velocity is decreasing."),
        o(_V7[1], why="Speeding up is a line sloping upwards."),
        o(_V7[3], why="Stationary is a line along the time axis, at zero velocity. Sloping down means slowing down.")]),
      ("A horizontal line along the time axis",
       [o(_V7[3], True), o(_V7[0], why="The velocity is zero all the time, so the object isn't moving at all."),
        o(_V7[1], why="The velocity stays at zero, so it isn't speeding up."),
        o(_V7[2], why="The velocity stays at zero, so it isn't slowing down.")])],
     "On a velocity-time graph, above the time axis: horizontal, constant velocity; sloping up, speeding up; sloping down, slowing down. Along the time axis, stationary. A straight sloping line means a constant acceleration.",
     ["velocity-time graph", "acceleration"], not_with=["S5-04", "S5-09"])

mcq("S5-02", "P1.7", 2, "The graph shows how the velocity of a cyclist changes. Which describes her motion from 0 s to 10 s?",
    [o("Speeding up, and her acceleration is decreasing", True),
     o("Speeding up, and her acceleration is increasing", why="The line gets less steep as time goes on. The gradient is the acceleration, so the acceleration is decreasing."),
     o("Slowing down, and her deceleration is decreasing", why="The velocity keeps going up, so she is speeding up. On a velocity-time graph, height is velocity."),
     o("Slowing down, and her deceleration is increasing", why="The velocity keeps going up, so she is speeding up, and the line gets less steep, so her acceleration is falling.")],
    "On a velocity-time graph the height is the velocity and the gradient is the acceleration. A rising line that gets less steep means speeding up with a decreasing acceleration.",
    ["velocity-time graph", "gradient", "acceleration"],
    graph=dict(VT, xmax=10, xstep=1, ymax=16, ystep=2, lines=[dict(pts=[[0, 0], [1, 4], [2, 7], [3, 9.4], [4, 11.2], [5, 12.6], [6, 13.6], [7, 14.3], [8, 14.8], [9, 15.1], [10, 15.2]])]))

_V3 = ["Moving at a constant speed", "Speeding up at a constant rate", "Stationary"]
cols("S5-03", "P1.7", 2, "Two graphs each show a straight line sloping upwards from the origin. One is a distance-time graph and the other is a velocity-time graph. What does each graph show? Choose one answer in each column.",
     [("Distance-time graph", [o(_V3[0], True),
                               o(_V3[1], why="The distance increases by the same amount each second: that is a constant speed, not speeding up."),
                               o(_V3[2], why="Stationary is a flat line on a distance-time graph. This one slopes, so the distance is changing.")]),
      ("Velocity-time graph", [o(_V3[1], True),
                               o(_V3[0], why="This is the common mix-up: here the velocity itself increases steadily, so it is accelerating at a constant rate."),
                               o(_V3[2], why="The velocity is rising from zero, so the object is moving faster and faster.")])],
     "The same shape means different things on the two graphs. Distance-time: the gradient is the speed, so a straight slope is a constant speed. Velocity-time: the gradient is the acceleration, so a straight slope is a constant acceleration.",
     ["velocity-time graph", "distance-time graph"])

_SEC = {"0 s to 10 s": "the line slopes upwards: the car is speeding up", "10 s to 25 s": "the line is horizontal above the axis: a constant velocity",
        "25 s to 35 s": "the line slopes downwards: the car is slowing down", "35 s to 40 s": "the line is along the time axis: the car is stationary"}
v = []
for q, key in [("moving at a constant velocity", "10 s to 25 s"), ("speeding up", "0 s to 10 s"), ("slowing down", "25 s to 35 s"), ("stationary", "35 s to 40 s")]:
    ds = [k for k in _SEC if k != key]
    v.append({"q": q, "k": key, "d1": ds[0], "d2": ds[1], "d3": ds[2],
              "w1": "From %s %s." % (ds[0], _SEC[ds[0]]), "w2": "From %s %s." % (ds[1], _SEC[ds[1]]), "w3": "From %s %s." % (ds[2], _SEC[ds[2]])})
mcq("S5-04", "P1.7", 1, "The velocity-time graph shows a car's journey. During which time is the car {q}?",
    [o("{k}", True), o("{d1}", why="{w1}"), o("{d2}", why="{w2}"), o("{d3}", why="{w3}")],
    "Velocity-time graph, above the time axis: sloping up, speeding up; horizontal, constant velocity; sloping down, slowing down. Along the axis, stationary.",
    ["velocity-time graph"], variants=v, not_with=["S5-01"],
    graph=dict(VT, xmax=40, xstep=5, ymax=25, ystep=5, lines=[dict(pts=[[0, 0], [10, 20], [25, 20], [35, 0], [40, 0]])]))

v = [{"v1": v1, "t1": t1, "tq": tq, "answer": r6(v1 * tq / t1)} for v1, t1, tq in [(20, 8, 4), (24, 6, 4), (15, 10, 6), (30, 12, 8), (18, 6, 4)]]
numeric("S5-05", "P1.7", 1, "The graph shows how the velocity of a car changes. What is its velocity at {tq} s?", "m/s", v,
        "Go up from the time on the time axis to the line, then across to the velocity axis and read the value.",
        ["velocity-time graph"], wrong_from=["v1", "tq"], tol=dict(abs=1),
        graph=dict(VT, xmax=20, xstep=2, ymax=35, ystep=5, lines=[dict(pts=[[0, 0], ["{t1}", "{v1}"], [20, "{v1}"]])]))

twotier("S5-06", "P1.7", 2, "The velocity-time graph shows two cars, P (solid line) and Q (dashed line), speeding up from rest.",
        "Which car has the greater acceleration?",
        [o("Car P", True),
         o("Car Q", why="Q reaches a higher velocity, but it takes twice as long. P's line is steeper: 2 m/s² against Q's 1.5 m/s²."),
         o("They have the same acceleration", why="The lines have different gradients: P gains 20 m/s in 10 s (2 m/s²), Q gains 30 m/s in 20 s (1.5 m/s²).")],
        "Why?",
        [o("Its line is steeper.", True, sup="Car P"),
         o("It reaches the higher velocity.", why="The highest velocity doesn't decide the acceleration. The gradient of the line does.", sup="Car Q"),
         o("It speeds up for the longer time.", why="Speeding up for longer doesn't mean a bigger acceleration. Compare the gradients.", sup="Car Q"),
         o("Both lines are straight and start at zero.", why="Straight lines mean each acceleration is constant. Their gradients still differ.", sup="They have the same acceleration")],
        "The gradient of a velocity-time graph is the acceleration.\nP: 20 ÷ 10 = 2 m/s²\nQ: 30 ÷ 20 = 1.5 m/s²\nThe steeper line has the greater acceleration.",
        ["velocity-time graph", "gradient", "acceleration"], not_with=["S5-14"],
        graph=dict(VT, xmax=25, xstep=5, ymax=35, ystep=5, lines=[dict(pts=[[0, 0], [10, 20]], label="P"), dict(pts=[[0, 0], [20, 30]], label="Q")]))

mcq("S5-07", "P1.7", 3,
    "In a crash test, a car hits a barrier at 15 m/s and stops. A second car, with a soft front, hits the barrier at the same speed and takes longer to stop. Each deceleration is constant. How does the second car's velocity-time graph compare with the first car's?",
    [o("Less steep, because the deceleration is smaller", True),
     o("Less steep, because the deceleration is larger", why="A less steep line does mean a different deceleration, but a smaller one: the same change in velocity takes longer."),
     o("Steeper, because the deceleration is smaller", why="A smaller deceleration gives a less steep line, not a steeper one."),
     o("Steeper, because the deceleration is larger", why="The car loses the same 15 m/s over a longer time, so the deceleration is smaller and the line less steep.")],
    "The velocity falls from 15 m/s to 0 either way. Taking longer means a smaller deceleration, so the line on the velocity-time graph is less steep.",
    ["velocity-time graph", "deceleration", "gradient"])

mcq("S5-08", "P1.7", 2, "A ball is dropped from rest. Air resistance is small enough to ignore. Take downwards as positive. Which describes its velocity-time graph while it falls?",
    [o("A straight line through the origin, sloping upwards", True),
     o("A curve through the origin, getting less steep", why="That would happen if air resistance grew as it fell. With no air resistance the acceleration stays at g, so the line is straight."),
     o("A curve through the origin, getting steeper", why="That is the shape of the distance-time graph for a falling ball. Its velocity rises by the same amount each second."),
     o("A straight line from the origin going down below the time axis", why="Downwards is positive here, so the falling ball's velocity is positive and grows from zero. The line slopes upwards, above the time axis.")],
    "With no air resistance the ball accelerates at a constant g (about 10 m/s² on Earth), so its velocity rises by the same amount each second: a straight line sloping up from the origin.",
    ["velocity-time graph", "acceleration"])

spot("S5-09", "P1.7", 1, "A car moves forwards along a straight road from 0 s until it stops at 40 s. A student describes its velocity-time graph.",
     ["From 0 s to 10 s the line slopes upwards, so the car is speeding up.",
      "From 10 s to 20 s the line slopes upwards less steeply, so its acceleration is smaller.",
      "From 20 s to 30 s the line is horizontal, so the car is stationary.",
      "From 30 s to 40 s the line slopes downwards, so the car is slowing down."], 2,
     [o("From 20 s to 30 s the line is horizontal, so the car is moving at a constant velocity.", True),
      o("From 20 s to 30 s the line is horizontal, so the car is moving at a decreasing velocity.", why="A decreasing velocity is a line sloping downwards, as from 30 s to 40 s. A horizontal line means the velocity stays the same."),
      o("From 20 s to 30 s the line is horizontal, so the car is accelerating at a constant rate.", why="A straight line sloping upwards means a constant acceleration. A horizontal line has zero gradient, so the car isn't accelerating at all."),
      o("From 20 s to 30 s the line is horizontal, so the car is accelerating at a decreasing rate.", why="The acceleration got smaller from 10 s to 20 s, but a horizontal line has zero gradient: no acceleration, so the velocity stays the same.")],
     "A horizontal line above the time axis on a velocity-time graph means a constant velocity. 'Stationary' is what a horizontal line means on a distance-time graph, a common mix-up.",
     ["velocity-time graph", "distance-time graph"], not_with=["S5-01", "S5-04"])

# ---------------- P1.8 acceleration from the gradient ----------------
typed("S5-10", "P1.8", 1, "What does the gradient of a velocity-time graph represent?", "One word or a short phrase",
      ["acceleration", "the acceleration", "accelerations", "its acceleration", "acceleration of the object", "rate of change of velocity", "the rate of change of velocity",
       "change in velocity over time", "change in velocity divided by time", "change in velocity per second", "change in velocity ÷ time", "acceleration or deceleration",
       "acceleration in m/s²", "accleration", "accelaration"],
      ["velocity", "speed", "distance", "distance travelled", "displacement", "time", "force", "area", "average speed", "the velocity", "the speed", "the distance",
       "rate of change of distance", "change in distance over time", "momentum", "deceleration", "acceleration divided by time", "rate of velocity", "constant acceleration", "zero acceleration"],
      ["acceleration", "Acceleration", "acceleraton", "the acceleration", "rate of change of velocity", "acceleration (m/s²)", "the object's acceleration",
       "change of velocity per unit time", "how much the velocity changes each second", "change in velocity divided by the time taken", "acceleration or deceleration",
       "accelerations", "it's the acceleration", "how quickly velocity changes", "rate of change of speed", "change in speed over time",
       "how fast the speed changes", "the change in speed per second", "how quickly the velocity changes with time"],
      ["constant acceleration", "zero acceleration", "acceleration divided by time", "deceleration", "velocity", "speed", "distance", "distance travelled", "the speed", "area", "time", "force", "rate of change of distance", "change in distance over time",
       "not acceleration", "velocity of the object", "speed of the object", "rate of change of displacement", "change in distance per second", "how fast it goes", "terminal acceleration"],
      "The gradient is the acceleration: change in velocity ÷ time. Above the time axis, a steeper line means a greater acceleration and a line sloping down means slowing down.",
      ["gradient", "acceleration", "velocity-time graph"],
      rw={"velocity": "Velocity is read from the height of the line. The gradient tells you how fast the velocity changes: the acceleration.",
          "the velocity": "Velocity is read from the height of the line. The gradient tells you how fast the velocity changes: the acceleration.",
          "speed": "The gradient of a distance-time graph is the speed. On a velocity-time graph the gradient is the acceleration.",
          "the speed": "The gradient of a distance-time graph is the speed. On a velocity-time graph the gradient is the acceleration.",
          "distance": "Distance is the area under a velocity-time graph. The gradient is the acceleration.",
          "the distance": "Distance is the area under a velocity-time graph. The gradient is the acceleration.",
          "distance travelled": "Distance travelled is the area under a velocity-time graph. The gradient is the acceleration.",
          "displacement": "That comes from the area under the line. The gradient is the acceleration.",
          "area": "The area gives the distance travelled. The gradient is the acceleration.",
          "average speed": "The gradient of a velocity-time graph is the acceleration.",
          "rate of change of distance": "That is speed, the gradient of a distance-time graph. Here it is the rate of change of velocity: acceleration.",
          "change in distance over time": "That is speed, the gradient of a distance-time graph. Here it is the change in velocity over time: acceleration.",
          "time": "Time is on the horizontal axis. The gradient is change in velocity ÷ time: the acceleration.",
          "force": "Force needs the mass too. The gradient of a velocity-time graph is the acceleration.",
          "momentum": "The gradient of a velocity-time graph is the acceleration."},
      accept_if=[["acceleration"], ["accelerating"], ["change", "velocity", "time"], ["change", "velocity", "second"], ["rate", "velocity"],
                 ["how", "velocity", "changes"], ["how", "speed", "changes"], ["how", "quickly", "velocity"], ["how", "fast", "velocity"], ["how", "quickly", "speed"],
                 ["how", "fast", "speed"], ["rate", "speed"], ["change", "speed", "time"], ["change", "speed", "second"]],
      reject_words=["not", "distance", "area", "momentum", "force", "displacement", "terminal", "constant", "zero", "squared"], not_with=["S5-13", "S5-14", "S5-15", "S5-16"])

v = []
for u, t0, v1, t1, b in [(0, 0, 20, 4, 0), (0, 0, 15, 5, 0), (0, 0, 20, 8, 0), (0, 0, 15, 10, 0), (0, 0, 30, 6, 0),
                         (5, 0, 25, 10, 1), (10, 0, 30, 8, 1), (5, 0, 20, 4, 1), (10, 0, 25, 10, 1), (20, 0, 30, 8, 1), (15, 0, 30, 6, 1),
                         (10, 4, 30, 14, 2), (5, 6, 20, 10, 2), (15, 2, 30, 12, 2), (10, 4, 25, 10, 2), (5, 4, 25, 8, 2)]:
    v.append({"u": u, "t0": t0, "v1": v1, "t1": t1, "answer": r6((v1 - u) / (t1 - t0)), "_b": b, "dv": nf(v1 - u), "dt": nf(t1 - t0), "ans": nf((v1 - u) / (t1 - t0))})
numeric("S5-11", "P1.8", 1, "The graph shows how the velocity of a car changes. What is its acceleration between {t0} s and {t1} s?", "m/s²", v,
        "The acceleration is the gradient: change in velocity ÷ change in time. Read the velocity and the time at both ends of the sloping section and subtract.",
        ["gradient", "acceleration", "velocity-time graph"], wrong_from=["v1/t1", "(v1-u)/t1", "(v1-u)*(t1-t0)", "(t1-t0)/(v1-u)", "v1/(t1-t0)"],
        graph=dict(VT, xmax=20, xstep=2, ymax=35, ystep=5, lines=[dict(pts=[[0, "{u}"], ["{t0}", "{u}"], ["{t1}", "{v1}"], [20, "{v1}"]])]))
_split_by("S5-11", notes=("from rest at 0 s", "from a moving start", "a later section"))
setfb("S5-11a", "The acceleration is the gradient of the line. Read the velocity at the end of the sloping section; the car starts from rest at 0 s.\na = (v − u) ÷ t\na = ({v1} − 0) ÷ {t1}\na = {ans} m/s²")
setfb("S5-11b", "The acceleration is the gradient of the line. Read the velocity at both ends of the sloping section.\na = (v − u) ÷ t\na = ({v1} − {u}) ÷ {t1}\na = {dv} ÷ {t1}\na = {ans} m/s²")
setfb("S5-11c", "The acceleration is the gradient of the sloping section. Read the velocity and the time at both ends of it.\na = (v − u) ÷ t\na = ({v1} − {u}) ÷ ({t1} − {t0})\na = {dv} ÷ {dt}\na = {ans} m/s²")
for _it in items:
    if _it["id"] in ("S5-11a", "S5-11b"):   # t0 = 0: no zero-length first segment
        _it["graph"] = dict(VT, xmax=20, xstep=2, ymax=35, ystep=5, lines=[dict(pts=[[0, "{u}"], ["{t1}", "{v1}"], [20, "{v1}"]])])

v = [{"v1": v1, "t1": t1, "t2": t2, "answer": r6(-v1 / (t2 - t1)), "dt": nf(t2 - t1), "ans": nf(-v1 / (t2 - t1))} for v1, t1, t2 in [(30, 4, 10), (30, 10, 20), (15, 8, 18), (20, 6, 14), (10, 12, 20)]]
numeric("S5-12", "P1.8", 2, "The graph shows a car slowing down to a stop. Calculate its acceleration between {t1} s and {t2} s.", "m/s²", v,
        "The acceleration is the gradient of the sloping section. The car slows from {v1} m/s to 0.\na = (v − u) ÷ t\na = (0 − {v1}) ÷ ({t2} − {t1})\na = −{v1} ÷ {dt}\na = {ans} m/s²\nThe velocity falls, so the acceleration is negative. Examiners do not accept a positive value here.",
        ["gradient", "acceleration", "deceleration"], wrong_from=["v1/(t2-t1)", "v1/t2", "-v1/t2", "(t2-t1)/v1", "-v1*(t2-t1)"],
        graph=dict(VT, xmax=20, xstep=2, ymax=35, ystep=5, lines=[dict(pts=[[0, "{v1}"], ["{t1}", "{v1}"], ["{t2}", 0], [20, 0]])]))

mcq("S5-13", "P1.8", 3, "A velocity-time graph is a curve. How should a student find the acceleration at exactly 4 s?",
    [o("Draw a tangent at 4 s and find its gradient", True),
     o("Divide the velocity at 4 s by 4 s", why="That uses one reading, not a change. Even from rest it gives only the average acceleration over 4 s, not the acceleration at 4 s."),
     o("Find the gradient of the steepest part of the curve", why="That gives the greatest acceleration, wherever it happens. You want the gradient at 4 s: draw a tangent there."),
     o("Join the start of the graph to the point at 4 s and find that line's gradient", why="Joining the starting point to the point at 4 s gives the average acceleration over those 4 s. The tangent at 4 s gives the acceleration at that instant.")],
    "On a curve the gradient keeps changing. Draw a tangent touching the curve at that time; its gradient is the acceleration at that moment.",
    ["gradient", "tangent", "acceleration"], not_with=["S5-10", "S5-63"])

mcq("S5-14", "P1.8", 1, "Two straight lines on a velocity-time graph slope upwards from the origin. Line P is steeper than line Q. What does this tell you?",
    [o("P has the greater acceleration", True),
     o("Q has travelled further at every time", why="Distance is the area under the line. P's line is above Q's, so P has travelled further."),
     o("Q has the greater velocity at every time", why="Both start at zero, and P rises faster, so P's velocity is higher at every later time."),
     o("Both have the same acceleration", why="Straight lines mean each acceleration is constant, but different gradients mean different accelerations.")],
    "The gradient of a velocity-time graph is the acceleration: the steeper line has the greater acceleration.",
    ["gradient", "acceleration"], not_with=["S5-06", "S5-10"])

spot("S5-15", "P1.8", 2, "A velocity-time graph is a straight line from 4 m/s at 0 s to 28 m/s at 8 s. A student calculates the acceleration.",
     ["Acceleration = gradient of the line", "Change in velocity = 28 − 4", "= 24 m/s", "Change in time = 8 − 0", "= 8 s", "a = 8 ÷ 24", "= 0.33 m/s²"], 5,
     [o("a = 24 ÷ 8", True),
      o("a = 28 ÷ 8", why="Velocity ÷ time is the right way up, but use the change in velocity: the line starts at 4 m/s, so 28 − 4 = 24 m/s."),
      o("a = 8 ÷ 28", why="The change in velocity is 24 m/s, as in line 3. The real error is the order: change in velocity ÷ change in time."),
      o("a = 24 × 8", why="The gradient is a division: change in velocity ÷ change in time.")],
     "The gradient is the change in velocity ÷ the change in time.\na = 24 ÷ 8\na = 3.0 m/s²\nThe student's division is upside down.",
     ["gradient", "acceleration"], carried=[6], not_with=["S5-10"])

multi("S5-16", "P1.7", 2, "A student has a velocity-time graph for a cyclist. Which of these can be found from the graph alone? Choose all that apply.",
      [o("Her acceleration at any time", True),
       o("The distance she travels", True),
       o("Her velocity at any time", True),
       o("The force acting on her", why="Force needs her mass too (F = m × a). The graph alone doesn't give the mass."),
       o("Her mass", why="A velocity-time graph shows only velocity and time; mass isn't on it."),
       o("Her kinetic energy at any time", why="Kinetic energy = ½ × m × v². The graph gives v, but not her mass.")],
      "From a velocity-time graph: velocity from the height, acceleration from the gradient, distance from the area under the line. Forces, mass and kinetic energy need more information.",
      ["velocity-time graph", "gradient", "area"], not_with=["S5-10", "S5-17", "S5-21"])

# ---------------- P1.9 distance from the area ----------------
typed("S5-17", "P1.9", 1, "The velocity stays positive throughout a journey. What does the area between the velocity-time graph and the time axis represent?", "One word or a short phrase",
      ["distance", "distance travelled", "the distance travelled", "distance moved", "the distance moved", "total distance", "displacement", "distance covered",
       "how far it travels", "how far it has travelled", "how far it went", "distance gone", "the distance", "distance travelled in m", "distance it travels"],
      ["acceleration", "velocity", "speed", "time", "gradient", "deceleration", "average speed", "the acceleration", "the speed", "the velocity", "force",
       "momentum", "distance per second"],
      ["distance", "Distance", "distnace", "distance travelled", "the distance travelled", "displacement", "how far it travelled", "total distance travelled",
       "the distance moved by the object", "distance gone", "distance travelled (m)"],
      ["distance divided by time", "distance squared", "change in distance", "acceleration", "velocity", "speed", "gradient", "time", "the acceleration", "average speed", "not distance", "distance per second"],
      "The area under a velocity-time graph is the distance travelled. Split it into rectangles and triangles; the gradient gives the acceleration.",
      ["area", "distance", "velocity-time graph"],
      rw={"acceleration": "The gradient gives the acceleration. The area gives the distance travelled.",
          "the acceleration": "The gradient gives the acceleration. The area gives the distance travelled.",
          "deceleration": "The gradient gives the acceleration or deceleration. The area gives the distance travelled.",
          "velocity": "The vertical axis shows velocity and the horizontal axis shows time. The area gives the distance travelled.",
          "the velocity": "The vertical axis shows velocity and the horizontal axis shows time. The area gives the distance travelled.",
          "speed": "The vertical axis shows velocity and the horizontal axis shows time. The area gives the distance travelled.",
          "the speed": "The vertical axis shows velocity and the horizontal axis shows time. The area gives the distance travelled.",
          "average speed": "Average speed is total distance ÷ total time. The area itself is the distance.",
          "gradient": "The gradient is the slope of the line. The area under it is the distance travelled.",
          "time": "Time is on the horizontal axis. The area between the line and the axis gives the distance travelled.",
          "force": "A velocity-time graph gives no forces. The area is the distance travelled.",
          "momentum": "The area under a velocity-time graph is the distance travelled.",
          "distance per second": "Distance per second is a speed. The area is the distance itself."},
      accept_if=[["distance"], ["displacement"], ["how", "far"]], reject_words=["not", "per", "second", "acceleration", "gradient", "divided", "squared", "change"],
      not_with=["S5-21", "S5-16"], model="distance travelled")

v = []
for t1, v1, t2 in [(10, 20, 16), (8, 15, 14), (6, 25, 12), (4, 30, 10), (12, 20, 16)]:
    v.append({"u": 0, "t1": t1, "v1": v1, "t2": t2, "t3": 20, "v3": v1, "te": t1, "answer": r6(0.5 * v1 * t1), "_b": 0})
for u, t1, v1, t2 in [(5, 10, 25, 14), (10, 8, 30, 14), (10, 6, 20, 12), (5, 4, 15, 10), (15, 10, 25, 16)]:
    v.append({"u": u, "t1": t1, "v1": v1, "t2": t2, "t3": 20, "v3": v1, "te": t1, "answer": r6(0.5 * (u + v1) * t1), "_b": 1})
for t1, v1, t2, t3 in [(4, 20, 12, 16), (6, 30, 10, 20), (4, 15, 14, 18), (2, 10, 16, 20), (6, 25, 14, 18)]:
    v.append({"u": 0, "t1": t1, "v1": v1, "t2": t2, "t3": t3, "v3": 0, "te": t3,
              "answer": r6(0.5 * v1 * t1 + v1 * (t2 - t1) + 0.5 * v1 * (t3 - t2)), "_b": 2})
numeric("S5-18", "P1.9", 1, "The graph shows how the velocity of a car changes. How far does the car travel between 0 s and {te} s?", "m", v,
        "Distance = area between the line and the time axis. Split it into rectangles (base × height) and triangles (½ × base × height), and add them.",
        ["area", "distance", "velocity-time graph"], wrong_from=["v1*te", "u*te", "v1*(t2-t1)", "(u+v1)*t1", "v1/te", "0.5*v1*te", "0.5*v1*t1"],
        graph=dict(VT, xmax=20, xstep=2, ymax=35, ystep=5, lines=[dict(pts=[[0, "{u}"], ["{t1}", "{v1}"], ["{t2}", "{v1}"], ["{t3}", "{v3}"]])]))
for _v in v:
    _v.update(dv=nf(_v["v1"] - _v["u"]), d2=nf(_v["t2"] - _v["t1"]), d3=nf(_v["t3"] - _v["t2"]), R=nf(_v["t1"] * _v["u"]), T=nf(0.5 * _v["t1"] * (_v["v1"] - _v["u"])),
              A1=nf(0.5 * _v["t1"] * _v["v1"]), A2=nf((_v["t2"] - _v["t1"]) * _v["v1"]), A3=nf(0.5 * (_v["t3"] - _v["t2"]) * _v["v1"]), ans=nf(_v["answer"]))
_split_by("S5-18", notes=("triangle", "trapezium (moving start)", "whole journey"))
setfb("S5-18a", "The distance travelled is the area under the line: here a triangle.\nDistance = ½ × base × height\nDistance = ½ × {t1} × {v1}\nDistance = {ans} m")
setfb("S5-18b", "The distance travelled is the area under the line: a rectangle {u} m/s high, with a triangle on top of it.\nRectangle = {t1} × {u}\nRectangle = {R} m\nTriangle = ½ × {t1} × {dv}\nTriangle = {T} m\nDistance = {R} + {T}\nDistance = {ans} m")
setfb("S5-18c", "The distance travelled is the area under the line: a triangle, a rectangle, then another triangle.\nFirst triangle = ½ × {t1} × {v1}\nFirst triangle = {A1} m\nRectangle = {d2} × {v1}\nRectangle = {A2} m\nLast triangle = ½ × {d3} × {v1}\nLast triangle = {A3} m\nDistance = {A1} + {A2} + {A3}\nDistance = {ans} m")

v = [{"n": n, "dv": dv, "dt": dt, "answer": r6(n * dv * dt), "sq": nf(dv * dt), "ans": nf(n * dv * dt)} for n, dv, dt in [(9, 2, 5), (12, 5, 2), (14, 2, 10), (8, 0.5, 4), (11, 2, 2), (10, 4, 5)]]
numeric("S5-19", "P1.9", 2, "The area under a curved velocity-time graph is about {n} large squares. On this graph, each large square is {dv} m/s high and {dt} s wide. Estimate the distance travelled.", "m", v,
        "One large square stands for a velocity × a time, which is a distance.\nOne square = {dv} × {dt}\nOne square = {sq} m\nDistance = {n} × {sq}\nDistance = {ans} m",
        ["area", "distance"], wrong_from=["n*dv", "n*dt", "n*dv/dt", "n*dt/dv", "dv*dt", "n+dv*dt"])

twotier("S5-20", "P1.9", 2,
        "A cyclist accelerates steadily from rest to 8.0 m/s in 5.0 s.",
        "How far does she travel in this time?",
        [o("20 m", True),
         o("40 m", why="8.0 m/s is only her speed at the end. She was slower before that, so she travels less than 8.0 × 5.0 = 40 m."),
         o("1.6 m", why="8.0 ÷ 5.0 is the gradient, her acceleration (1.6 m/s²), not a distance.")],
        "Why?",
        [o("Distance is the area under the graph: ½ × 5.0 × 8.0.", True, sup="20 m"),
         o("Her speed is 8.0 m/s, so the area is a 5.0 × 8.0 rectangle.", why="Her speed rises from 0 to 8.0 m/s, so the area is a triangle, not a rectangle: ½ × 5.0 × 8.0.", sup="40 m"),
         o("Distance is speed × time, and her speed is 8.0 m/s.", why="Her speed is only 8.0 m/s at the end. Use the area under the graph, a triangle.", sup="40 m"),
         o("Distance is the gradient of the graph: 8.0 ÷ 5.0.", why="The gradient gives the acceleration. Distance is the area under the line.", sup="1.6 m")],
        "Distance = area under the velocity-time graph\n= ½ × 5.0 × 8.0\n= 20 m\nMultiplying the final speed by the time is a common exam mistake.",
        ["area", "distance", "velocity-time graph"])

mcq("S5-21", "P1.9", 1, "Which feature of a velocity-time graph gives the distance travelled?",
    [o("The area between the line and the time axis", True),
     o("The gradient of the line at its steepest point", why="The gradient gives the acceleration, not the distance."),
     o("The highest velocity reached on the line", why="The highest point is the greatest velocity, not a distance."),
     o("The total length of the line from start to end", why="The length of the line isn't a physical quantity. Distance is the area under the line.")],
    "Distance travelled = area between the line and the time axis. The gradient gives the acceleration.",
    ["area", "distance"], not_with=["S5-17", "S5-16"])

spot("S5-22", "P1.9", 2, "A bus accelerates steadily from rest to 12 m/s in 8.0 s. A student uses the velocity-time graph to find how far it travels.",
     ["Distance = area under the line", "The area is a triangle, base 8.0 s and height 12 m/s", "Area = base × height", "= 8.0 × 12", "= 96 m"], 2,
     [o("Area = ½ × base × height", True),
      o("Area = height ÷ base", why="Height ÷ base is the gradient of the line: the acceleration, not the distance."),
      o("Area = ½ × height ÷ base", why="Dividing gives a gradient, not an area. A triangle's area is ½ × base × height."),
      o("Area = ½ × (base + height)", why="A time can't be added to a velocity. A triangle's area is ½ × base × height.")],
     "The shape under the line is a triangle.\nDistance = ½ × 8.0 × 12\n= 48 m\nUsing base × height finds the whole rectangle and doubles the answer.",
     ["area", "distance"], carried=[3, 4])

# ---- S5 Spot the error practice ----
spot("S5-61", "P1.7", 1, "A lift starts from rest, travels upwards and comes to rest at 10 s. Take upwards as positive. A student describes its velocity-time graph.",
     ["From 0 s to 2 s the line slopes upwards, so the lift is speeding up.",
      "From 2 s to 8 s the line is horizontal, so the lift moves at a constant velocity.",
      "From 8 s to 10 s the line slopes downwards, so the lift is moving back down."], 2,
     [o("From 8 s to 10 s the line slopes downwards, so the lift is slowing down as it goes up.", True),
      o("From 8 s to 10 s the line slopes downwards, so the lift is slowing down as it goes down.", why="Slowing down is right, but the line is still above the time axis, so the lift is still moving up."),
      o("From 8 s to 10 s the line slopes downwards, so the lift is speeding up as it goes down.", why="The line is still above the time axis, so the lift is moving up, and its velocity is falling: it is slowing down."),
      o("From 8 s to 10 s the line slopes downwards, so the lift is speeding up as it goes up.", why="It is still going up, but the velocity is falling, so it is slowing down.")],
     "On a velocity-time graph, a line sloping downwards above the axis means slowing down. The lift is still going up while it slows.",
     ["velocity-time graph", "deceleration"], practice=True)

spot("S5-62", "P1.9", 2, "A car's velocity-time graph is a straight line from 5 m/s at 0 s to 25 m/s at 10 s. A student calculates how far it travels.",
     ["Distance = area under the line", "The area is a triangle on top of a rectangle", "Triangle = ½ × 10 × (25 − 5)", "= 100 m",
      "Rectangle = 10 × 25", "= 250 m", "Distance = 100 + 250", "= 350 m"], 4,
     [o("Rectangle = 10 × 5", True),
      o("Rectangle = ½ × 10 × 5", why="The height of 5 m/s is now right, but a rectangle's area is base × height, with no ½."),
      o("Rectangle = 10 × 20", why="20 m/s is the height of the triangle. The rectangle under it runs from 0 to 5 m/s."),
      o("Rectangle = ½ × 10 × 20", why="Two slips: the rectangle is only 5 m/s high, and its area has no ½.")],
     "The rectangle runs from 0 up to 5 m/s.\nRectangle = 10 × 5\n= 50 m\nDistance = 100 + 50\n= 150 m\nThat is the same as ½ × (5 + 25) × 10. Using 25 m/s instead of 5 m/s as the rectangle's height adds an extra 10 × 20 = 200 m.",
     ["area", "distance"], carried=[5, 6, 7], practice=True, not_with=["S5-18"])

spot("S5-63", "P1.8", 3, "A velocity-time graph is curved. At 4.0 s the velocity is 12 m/s. A student finds the acceleration at 4.0 s.",
     ["The line is curved, so the acceleration is changing.", "Acceleration at 4.0 s = velocity ÷ time at that point", "= 12 ÷ 4.0", "= 3.0 m/s²"], 1,
     [o("Acceleration at 4.0 s = gradient of a tangent drawn at 4.0 s", True),
      o("Acceleration at 4.0 s = area under the curve up to 4.0 s", why="The area gives the distance travelled, not the acceleration."),
      o("Acceleration at 4.0 s = gradient of a line joining the start of the graph to that point", why="That gives the average acceleration over the first 4.0 s, not the acceleration at that instant."),
      o("Acceleration at 4.0 s = time ÷ velocity at that point", why="That is upside down, and one point never gives the gradient of a curve. Use a tangent.")],
     "For a curve, draw a tangent at 4.0 s and find its gradient. Dividing one velocity by one time gives no credit in the exam.",
     ["tangent", "gradient", "acceleration"], carried=[2, 3], practice=True, not_with=["S5-10", "S5-13"])

spot("S5-64", "P1.9", 2, "A train's velocity-time graph shows it moving at a steady 20 m/s for 3 minutes. A student calculates how far it travels.",
     ["Distance = area under the line", "Distance = height × width", "= 20 × 3", "= 60 m"], 2,
     [o("= 20 × 180", True),
      o("= 20 ÷ 180", why="The area of a rectangle is height × width: multiply."),
      o("= 20 × 10 800", why="10 800 s is 3 hours. 3 minutes is 3 × 60 = 180 s."),
      o("= 20 ÷ 10 800", why="Two slips: the area is height × width, and 3 minutes is 180 s, not 10 800 s.")],
     "The velocity is in m/s, so the time must be in seconds.\n3 minutes = 3 × 60\n= 180 s\nDistance = 20 × 180\n= 3600 m",
     ["area", "distance", "unit conversion"], carried=[3], practice=True)

# =====================================================================
# S6 Types of force and friction
# =====================================================================

# ---------------- P1.11 effects of forces ----------------
multi("S6-01", "P1.11", 1, "Which of these can a force change about an object? Choose all that apply.",
      [o("Its speed", True), o("Its direction of motion", True), o("Its shape", True),
       o("Its mass", why="Mass is the amount of matter in the object. Pushing or pulling it doesn't change that."),
       o("The material it is made of", why="Pushing or pulling an object can change its shape, but it is still made of the same material.")],
      "A force can change an object's speed (including starting or stopping it), its direction of motion, or its shape.",
      ["force", "speed", "direction", "shape"], not_with=["S6-02", "S6-05"])

_EF = ["How fast it moves", "Which way it moves", "What shape it is"]
cols("S6-02", "P1.11", 1, "What does the force mainly change in each situation? Choose one answer in each column.",
     [("A cyclist brakes on a straight, flat road", [o(_EF[0], True),
        o(_EF[1], why="She keeps going in a straight line. The brakes slow her down."),
        o(_EF[2], why="The bike keeps its shape. The braking force slows it down.")]),
      ("A string keeps a ball moving in a circle at a steady speed", [o(_EF[1], True),
        o(_EF[0], why="The ball's speed stays steady. The pull of the string keeps turning it, changing its direction."),
        o(_EF[2], why="The ball keeps its shape. The string's pull bends its path into a circle.")]),
      ("A load hangs at rest from a spring and stretches it", [o(_EF[2], True),
        o(_EF[0], why="Nothing is moving once the load hangs at rest. The force has stretched the spring."),
        o(_EF[1], why="Nothing is moving once the load hangs at rest. The force has changed the spring's length.")])],
     "Forces change speed, direction or shape. Brakes change speed; a pull towards the centre of a circle changes direction; a load on a spring changes its shape.",
     ["force", "speed", "direction", "shape"], not_with=["S6-01", "S6-03"])

v = []
for sit, key, w in [
        ("A toy car rolling along a table is pushed from behind and goes faster.", _EF[0],
         {_EF[1]: "The push is along its line of travel, so it keeps rolling the same way, only faster.", _EF[2]: "The toy car keeps its shape. The push makes it go faster."}),
        ("A rocket's engines fire along its line of travel, in deep space, and it goes faster.", _EF[0],
         {_EF[1]: "The engines push along its line of travel, so it keeps going the same way, only faster.", _EF[2]: "The rocket keeps its shape. The thrust makes it go faster."}),
        ("The Earth pulls on a satellite. The satellite moves in a circular orbit at a constant speed.", _EF[1],
         {_EF[0]: "Its speed is constant. The Earth's pull keeps turning it, so its direction changes.", _EF[2]: "The satellite keeps its shape. The Earth's pull bends its path into a circle."}),
        ("A wire pulls on a heavy metal ball. The ball moves round in a circle at a steady speed.", _EF[1],
         {_EF[0]: "Its speed is steady. The pull of the wire keeps turning it, so its direction changes.", _EF[2]: "The metal ball keeps its shape. The wire's pull bends its path into a circle."}),
        ("A hand squeezes a soft sponge ball.", _EF[2],
         {_EF[0]: "The sponge ball isn't moving. The squeeze changes its shape.", _EF[1]: "The sponge ball isn't moving. The squeeze changes its shape."}),
        ("A climber hangs at rest from a rope. Her weight stretches the rope.", _EF[2],
         {_EF[0]: "Nothing is moving once she hangs at rest. Her weight has stretched the rope.", _EF[1]: "Nothing is moving once she hangs at rest. Her weight has changed the rope's length."}),
        ("A cyclist stops pedalling on a flat road. Air resistance gradually slows her down.", _EF[0],
         {_EF[1]: "She keeps going the same way. Friction and air resistance slow her down.", _EF[2]: "The cyclist and bike keep their shape. Friction and air resistance slow them down."}),
        ("The track pushes sideways on a runner's feet. She goes round the bend at a steady speed.", _EF[1],
         {_EF[0]: "Her speed is steady. The sideways push of the track on her feet keeps turning her.", _EF[2]: "The runner keeps her shape. The force on her feet turns her round the bend."})]:
    ds = [e for e in _EF if e != key]
    v.append({"sit": sit, "k": key, "d1": ds[0], "d2": ds[1], "w1": w[ds[0]], "w2": w[ds[1]]})
mcq("S6-03", "P1.11", 2, "{sit} What does the force mainly change?",
    [o("{k}", True), o("{d1}", why="{w1}"), o("{d2}", why="{w2}")],
    "A force can change an object's speed, its direction of motion or its shape. Starting to move or slowing down is a change of speed; a curving path at a steady speed is a change of direction.",
    ["force", "speed", "direction", "shape"], variants=v, not_with=["S6-02", "S6-05"])

twotier("S6-04", "P1.11", 3, "A car goes round a bend at a constant speed of 15 m/s.",
        "Is a resultant force acting on the car?",
        [o("Yes", True),
         o("No", why="Its speed is constant, but its direction keeps changing. A change of direction needs a resultant force."),
         o("Only as it enters and leaves the bend", why="The car's direction changes all the way round the bend, so the resultant force acts the whole time.")],
        "Why?",
        [o("Its direction of motion is changing.", True, sup="Yes"),
         o("A moving car always has a resultant force on it.", why="A car moving at a steady speed in a straight line has no resultant force. Here the change of direction needs one.", sup="Yes"),
         o("Its speed is constant, so the forces balance.", why="Balanced forces mean no change in speed and no change in direction. Here the direction changes.", sup="No"),
         o("The car changes direction only when it enters or leaves the bend.", why="Its direction changes all the time while it follows the curved road.", sup="Only as it enters and leaves the bend")],
        "A resultant force can change an object's direction without changing its speed. Going round a bend, the car's direction changes all the time, so a resultant force acts on it all the time.",
        ["force", "direction", "resultant force"])

typed("S6-05", "P1.11", 1, "A force can change an object's speed or its direction of motion. Name the third effect that a force can have on an object.", "One word or a short phrase",
      ["volume", "its volume", "dimensions", "its dimensions", "the object's dimensions", "shape", "its shape", "the shape", "shape of the object", "the object's shape", "form", "its form", "shape or size", "size or shape", "shape and size", "size",
       "it can deform it", "deform it", "deformation", "it can squash or stretch it", "squash it", "stretch it", "its length", "length", "shape (deform it)"],
      ["mass", "its mass", "weight", "its weight", "colour", "temperature", "energy", "density", "position", "velocity", "acceleration", "momentum",
       "gravity", "material", "kinetic energy", "its kinetic energy"],
      ["shape", "Shape", "shpae", "its shape", "the shape of the object", "it can change its shape", "change its shape", "shape or size", "deform it", "it can stretch or squash it",
       "the object's shape", "it changes shape", "change its size", "change its volume and shape"],
      ["mass", "its mass", "weight", "colour", "energy", "position", "velocity", "density", "not its shape", "kinetic energy", "shape and energy"],
      "A force can change an object's speed, its direction of motion or its shape (stretching, squashing, bending or twisting it).",
      ["force", "shape"],
      rw={"mass": "Mass is the amount of matter in the object; a push or pull doesn't change it. The third effect is a change of shape.",
          "its mass": "Mass is the amount of matter in the object; a push or pull doesn't change it. The third effect is a change of shape.",
          "weight": "Weight depends on mass and the gravitational field strength, not on the forces you apply. The third effect is a change of shape.",
          "its weight": "Weight depends on mass and the gravitational field strength, not on the forces you apply. The third effect is a change of shape.",
          "velocity": "Velocity is speed in a direction, which the question already covers. The third effect is a change of shape.",
          "acceleration": "Acceleration is the rate of change of velocity, so it is about changes in speed or direction, already in the question. The third effect is a change of shape.",
          "position": "An object can change position while moving at constant velocity. The effect asked for is a change of shape.",
          "colour": "Forces don't change colour. The third effect is a change of shape.",
          "temperature": "Friction can warm things, but that isn't one of the three effects listed. The third effect is a change of shape.",
          "energy": "Energy can be transferred, but the third effect named for a force is a change of shape.",
          "density": "Squashing can change density, but the effect to name is the change of shape.",
          "momentum": "Momentum changes when speed or direction changes, already in the question. The third effect is a change of shape.",
          "kinetic energy": "Kinetic energy changes when the speed changes, already in the question. The third effect is a change of shape.",
          "its kinetic energy": "Kinetic energy changes when the speed changes, already in the question. The third effect is a change of shape.",
          "gravity": "Name the effect on the object: the third one is a change of shape.",
          "material": "A force doesn't change what an object is made of. The third effect is a change of shape."},
      accept_if=[["shape"], ["deform"], ["deforms"], ["deformation"], ["stretch"], ["squash"], ["compress"], ["bend"], ["twist"], ["length"], ["size"], ["volume"], ["dimensions"]],
      reject_words=["not", "mass", "weight", "colour", "energy", "temperature", "position"], not_with=["S6-01", "S6-03"], model="Change its shape")

# ---------------- P1.12 types of force ----------------
_CN = ["Contact force", "Non-contact force"]
cols("S6-06", "P1.12", 1, "Is each force a contact force or a non-contact force? Choose one answer in each column.",
     [("Weight", [o(_CN[1], True), o(_CN[0], why="Weight is the force due to gravity. It acts even when nothing is touching, for example on a falling ball.")]),
      ("Friction", [o(_CN[0], True), o(_CN[1], why="Friction only acts where two surfaces touch, or where an object moves through air or water.")]),
      ("Magnetic force", [o(_CN[1], True), o(_CN[0], why="A magnet pulls a paper clip towards it from a distance, so the force acts without touching.")]),
      ("Upthrust", [o(_CN[0], True), o(_CN[1], why="Upthrust is the push of a liquid or gas on an object in it, so the fluid must touch the object.")])],
     "Contact forces need the objects to touch: friction, air resistance, drag, tension, upthrust, normal reaction, thrust. Non-contact forces act at a distance: gravitational (weight), electrostatic and magnetic.",
     ["contact force", "non-contact force"], not_with=["S6-07"])

multi("S6-07", "P1.12", 1, "Which of these are non-contact forces? Choose all that apply.",
      [o("Gravitational force", True), o("Electrostatic force", True), o("Magnetic force", True),
       o("Frictional force", why="Friction acts where two surfaces touch, or where an object moves through air or water, so it is a contact force."),
       o("Tension force", why="Tension acts through a rope, string or cable attached to the object, so it is a contact force."),
       o("Normal reaction force", why="Normal reaction is the push of a surface on an object resting on it, so they must touch.")],
      "Gravitational, electrostatic and magnetic forces act at a distance. Friction, tension, normal reaction, air resistance, upthrust and thrust need contact.",
      ["non-contact force", "gravitational force", "electrostatic force"], not_with=["S6-06", "S6-10", "S6-11"])

typed("S6-08", "P1.12", 1, "What is the name of the force that the Earth exerts on an object because of its mass?", "One word or a short phrase",
      ["weight", "its weight", "the weight", "weight force", "gravitational force", "gravitational pull", "force of gravity", "the force of gravity", "force due to gravity",
       "gravitational pull of the earth", "earth's gravitational pull", "weight (gravitational force)", "gravitational attraction", "gravity force", "w", "weight (W)", "weight w",
       "pull of gravity", "the pull of gravity", "earth's pull", "pull of the earth", "the earth's pull"],
      ["gravity", "mass", "gravitational field strength", "g", "gfs", "gravitational field", "upthrust", "downthrust", "normal reaction", "pull", "attraction",
       "acceleration due to gravity", "gravitation", "gravitational"],
      ["weight", "Weight", "wieght", "weigth", "its weight", "gravitational force", "force of gravity", "force due to gravity", "the gravitational pull of the Earth",
       "weight (W)", "the pull of gravity", "earth's pull", "pull of the earth", "the earth's pull on it", "the gravitational force of the earth", "its weight in newtons"],
      ["weight and tension", "gravity", "Gravity", "mass", "g", "gravitational field strength", "downthrust", "pull", "gravitation", "gravitational field", "acceleration due to gravity", "not weight", "gravitational"],
      "The force on an object due to gravity is its weight, measured in newtons.",
      ["weight"],
      rw={"gravity": "Gravity is the cause. Give the name of the force: weight.",
          "gravitation": "Name the force: weight.",
          "gravitational": "Name the force: weight.",
          "mass": "Mass is the amount of matter, in kg. The force caused by gravity is weight, in N.",
          "gravitational field strength": "Field strength, g, is the force on each kilogram (N/kg). The force itself is the weight.",
          "g": "g is the gravitational field strength, not the force. The force is called weight.",
          "gfs": "g is the gravitational field strength, not the force. The force is called weight.",
          "gravitational field": "The field is the region where the force acts. The force on the object is its weight.",
          "acceleration due to gravity": "That is g. The force on the object is its weight.",
          "upthrust": "Upthrust is the upward push of a liquid or gas. The downward force due to gravity is weight.",
          "downthrust": "There is no force called downthrust. The downward force due to gravity is weight.",
          "normal reaction": "Normal reaction is the push from a surface. The force due to gravity is weight.",
          "pull": "Name the force: it is called weight.",
          "attraction": "Name the force: it is called weight."},
      accept_if=[["weight"], ["gravitational", "force"], ["gravitational", "pull"], ["pull", "earth"], ["pull", "gravity"], ["force", "gravity"]],
      reject_words=["tension", "not", "field", "strength", "mass", "acceleration", "upthrust"],
      not_with=["S6-14", "S6-26"])

typed("S6-09", "P1.12", 1, "A boat floats on a lake. What is the name of the upward force that the water exerts on the boat?", "One word or a short phrase",
      ["up thrust", "the up thrust", "buoyancy", "buoyancy force", "buoyant force", "up thrust force", "up thrust from the water", "up thrust (buoyancy)"],
      ["thrust", "normal reaction", "reaction", "tension", "lift", "drag", "friction", "weight", "gravity", "air resistance", "pressure", "water pressure", "upforce"],
      ["upthrust", "Upthrust", "upthurst", "up thrust", "buoyancy", "buoyant force", "the upthrust from the water"],
      ["upthrust and weight", "thrust", "normal reaction", "lift", "tension", "drag", "weight", "gravity", "friction"],
      "A liquid or gas pushes up on an object in it: this force is called upthrust. A floating boat's upthrust is equal to its weight.",
      ["upthrust"],
      rw={"thrust": "Thrust is the driving force of an engine or propeller. The water's upward push is upthrust.",
          "normal reaction": "Normal reaction is the push of a solid surface. The upward push of a liquid is upthrust.",
          "reaction": "Normal reaction is the push of a solid surface. The upward push of a liquid is upthrust.",
          "tension": "Tension acts in a stretched rope or cable. The water's upward push is upthrust.",
          "lift": "Lift is the upward force on a wing from moving air. The water's upward push on a boat is upthrust.",
          "drag": "Drag acts against motion through water. The upward push holding the boat up is upthrust.",
          "friction": "Friction acts along a surface against motion. The upward push of the water is upthrust.",
          "weight": "Weight acts downwards on the boat. The water's upward push is upthrust.",
          "gravity": "Gravity pulls the boat down (its weight). The water's upward push is upthrust.",
          "air resistance": "The force is from the water, pushing up: upthrust.",
          "pressure": "Water pressure causes the push, but name the force: upthrust.",
          "water pressure": "Water pressure causes the push, but name the force: upthrust.",
          "upforce": "Name the force: upthrust."},
      accept_if=[["upthrust"], ["up", "thrust"], ["buoyancy"], ["buoyant"]], reject_words=["weight", "not", "down", "downthrust"], model="upthrust")

typed("S6-10", "P1.12", 1, "A lamp hangs at rest from a cable fixed to the ceiling. What is the name of the force that the cable exerts on the lamp?", "One word or a short phrase",
      ["tension", "the tension", "tension force", "tension in the cable", "the tension in the cable", "cable tension", "tensile force", "tension (pull)",
       "tensional force", "tensional"],
      ["weight", "gravity", "upthrust", "normal reaction", "reaction", "pull", "friction", "thrust", "compression", "lift", "support force", "the pull of the cable", "pull of the cable"],
      ["tension", "Tension", "tenson", "tention", "the tension in the cable", "tension force", "tension from the cable", "upward tension", "tensile", "tension pulling up", "tensional force", "tensional force from the cable"],
      ["downward tension", "weight", "gravity", "upthrust", "normal reaction", "pull", "compression", "not tension", "the pull of the cable"],
      "A stretched rope, string or cable pulls on whatever it is attached to: this force is tension. Here it balances the lamp's weight.",
      ["tension"],
      rw={"weight": "Weight is the Earth's pull on the lamp, acting down. The cable pulls up: tension.",
          "gravity": "Gravity pulls the lamp down (its weight). The cable pulls up: tension.",
          "upthrust": "Upthrust is the push of a liquid or gas. A stretched cable pulls with tension.",
          "normal reaction": "Normal reaction is the push of a surface that something rests on. A cable pulls with tension.",
          "reaction": "Normal reaction is the push of a surface that something rests on. A cable pulls with tension.",
          "pull": "Name the force: a cable pulls with tension.",
          "friction": "Friction acts along surfaces against motion. A cable pulls with tension.",
          "thrust": "Thrust is a driving force from an engine. A cable pulls with tension.",
          "compression": "The cable is being stretched, not squashed. A stretched cable pulls with tension.",
          "lift": "Lift is the force on a wing. A cable pulls with tension.",
          "support force": "Name the force: a cable pulls with tension.",
          "the pull of the cable": "Name the force: a cable pulls with tension.",
          "pull of the cable": "Name the force: a cable pulls with tension."},
      accept_if=[["tension"], ["tensile"], ["tensional"]], reject_words=["downward", "downwards", "not", "compression"], not_with=["S6-29", "S6-07"])

typed("S6-11", "P1.12", 2, "A box rests on a flat floor. What is the name of the upward force that the floor exerts on the box?", "One word or a short phrase",
      ["normal reaction", "reaction", "reaction force", "normal force", "normal reaction force", "the normal reaction", "normal contact force", "contact force",
       "support force", "the reaction force", "upward reaction", "reaction from the floor", "normal"],
      ["non-contact force", "noncontact force", "downward reaction", "downward normal force", "upthrust", "friction", "weight", "gravity", "tension", "thrust", "lift", "air resistance", "upforce", "push", "pressure", "upthrust from the floor"],
      ["normal reaction", "Normal reaction", "normal raction", "reaction force", "the reaction force", "normal force", "contact force", "the normal reaction force",
       "upward reaction force", "normal reaction force from the floor", "support force from the floor", "the normal contact force"],
      ["upthrust", "friction", "weight", "gravity", "tension", "push", "not reaction", "upthrust from the floor"],
      "A surface pushes back up on an object resting on it: the normal reaction (reaction force). For a box at rest on a flat floor it balances the weight.",
      ["normal reaction"],
      rw={"upthrust": "Upthrust is the push of a liquid or gas. A solid floor pushes up with the normal reaction.",
          "friction": "Friction acts along the floor and only when something slides or tries to. The upward push is the normal reaction.",
          "weight": "Weight is the Earth's pull on the box, acting down. The floor pushes up: the normal reaction.",
          "gravity": "Gravity pulls the box down (its weight). The floor pushes up: the normal reaction.",
          "tension": "Tension acts in a stretched rope. The floor pushes up with the normal reaction.",
          "thrust": "Thrust is a driving force from an engine. The floor pushes up with the normal reaction.",
          "lift": "Lift is the force on a wing. The floor pushes up with the normal reaction.",
          "air resistance": "Air resistance acts on moving objects. The floor pushes up with the normal reaction.",
          "upforce": "Name the force: the normal reaction.",
          "push": "Name the force: the normal reaction.",
          "pressure": "Name the force: the normal reaction.",
          "upthrust from the floor": "Upthrust is the push of a liquid or gas. A solid floor pushes up with the normal reaction."},
      accept_if=[["reaction"], ["normal"], ["contact", "force"], ["support", "force"]], reject_words=["not", "upthrust", "friction", "tension", "non", "noncontact", "downward", "downwards"],
      not_with=["S6-15", "S6-07", "S6-28"])

_NF = {"Upthrust": "Upthrust is the upward push of a liquid or gas on an object in it.",
       "Normal reaction": "Normal reaction is the push of a solid surface on an object resting against it.",
       "Tension": "Tension is the pull of a stretched rope, string or cable.",
       "Air resistance": "Air resistance acts against an object moving through air.",
       "Thrust": "Thrust is the driving force from an engine, propeller or jet.",
       "Electrostatic force": "Electrostatic forces act between charged objects.",
       "Magnetic force": "Magnetic forces act on magnets and on iron, steel, nickel and cobalt.",
       "Gravitational force": "Gravitational forces pull masses together, like the Earth pulling on you.",
       "Friction": "Friction acts along surfaces that slide or try to slide over each other.",
       "Drag": "Drag acts against an object moving through a liquid or gas.",
       "Weight": "Weight is the Earth's downward pull on an object."}
v = []
for sit, key, ds in [("A swimmer swims horizontally through still water. Which force from the water opposes her motion?", "Drag", ["Upthrust", "Thrust", "Tension"]),
                     ("A child pulls a sledge along with a rope. Which force does the rope exert on the sledge?", "Tension", ["Friction", "Thrust", "Normal reaction"]),
                     ("A book rests on a shelf. Which force from the shelf pushes up on the book?", "Normal reaction", ["Upthrust", "Tension", "Air resistance"]),
                     ("A skydiver falls with her parachute still closed. Which force acts upwards on her?", "Air resistance", ["Normal reaction", "Tension", "Thrust"]),
                     ("A rocket lifts off from its launch pad. Which force from its engines pushes it upwards?", "Thrust", ["Upthrust", "Tension", "Normal reaction"]),
                     ("A balloon rubbed on a jumper pulls small bits of paper towards it. Which type of force is this?", "Electrostatic force", ["Magnetic force", "Gravitational force", "Friction"]),
                     ("A magnet pulls a steel paper clip towards it across a table. Which type of force does the magnet exert?", "Magnetic force", ["Electrostatic force", "Gravitational force", "Tension"]),
                     ("The Moon is kept in orbit by a pull from the Earth. Which type of force is this?", "Gravitational force", ["Magnetic force", "Electrostatic force", "Upthrust"]),
                     ("A box slides across a floor and slows down. Which force from the floor slows it?", "Friction", ["Normal reaction", "Upthrust", "Tension"]),
                     ("A car goes round a bend on a flat, horizontal road. Which force from the road pushes the car sideways?", "Friction", ["Normal reaction", "Thrust", "Tension"]),
                     ("A beach ball is held under water and then let go. Which force pushes it up to the surface?", "Upthrust", ["Normal reaction", "Thrust", "Tension"]),
                     ("An apple falls from a tree. Which force makes it fall?", "Weight", ["Upthrust", "Normal reaction", "Air resistance"])]:
    vv = {"sit": sit, "k": key}
    for i, d in enumerate(ds, 1):
        vv["d%d" % i], vv["w%d" % i] = d, _NF[d]
    v.append(vv)
mcq("S6-12", "P1.12", 1, "{sit}",
    [o("{k}", True), o("{d1}", why="{w1}"), o("{d2}", why="{w2}"), o("{d3}", why="{w3}")],
    "Drag and air resistance act against motion through a liquid or gas. Friction acts along touching surfaces. Tension is the pull of a rope, upthrust the upward push of a liquid or gas, thrust the push of an engine and normal reaction the push of a surface. Gravitational, electrostatic and magnetic forces act without touching.",
    ["force", "contact force", "non-contact force"], variants=v, not_with=["S6-13", "S6-08", "S6-09", "S6-10", "S6-11", "S6-14", "S6-15", "S6-16", "S6-17", "S6-19", "S6-20", "S6-29"])

cols("S6-13", "P1.12", 1, "Which type of force acts in each situation? Choose one answer in each column.",
     [("A rubbed plastic comb picks up tiny bits of paper", [o("Electrostatic", True),
        o("Magnetic", why="Paper isn't magnetic. Rubbing charges the comb, and the charged comb attracts the small pieces of paper by an electrostatic force."),
        o("Gravitational", why="The paper is pulled up, against gravity, by the charge on the comb.")]),
      ("A compass needle turns to point north", [o("Magnetic", True),
        o("Electrostatic", why="The needle is a magnet, turned by the Earth's magnetic field."),
        o("Gravitational", why="Gravity pulls down, not north. The needle is a magnet, turned by the Earth's magnetic field.")]),
      ("A dropped key falls to the floor", [o("Gravitational", True),
        o("Magnetic", why="Keys made of brass or aluminium still fall. Weight acts on every mass."),
        o("Electrostatic", why="The key isn't charged. Its weight makes it fall.")])],
     "Non-contact forces: electrostatic (between charges), magnetic (magnets and magnetic materials), gravitational (between all masses).",
     ["electrostatic force", "magnetic force", "gravitational force"], not_with=["S6-12", "S6-16"])

mcq("S6-14", "P1.12", 2, "A student draws a free-body diagram of an apple falling from a tree. How should the downward arrow be labelled?",
    [o("Weight", True),
     o("Acceleration due to gravity", why="Acceleration is measured in m/s². A force arrow must be labelled with a force."),
     o("Mass", why="Mass is the amount of matter in kg, not a force. The downward force is the weight, in N."),
     o("Gravitational field strength", why="That is g, the force on each kilogram (N/kg). The force on the apple is its weight.")],
    "The downward force is the apple's weight, measured in newtons. Mass and g are not forces.",
    ["weight", "gravitational force"], not_with=["S6-08", "S6-26"])

mcq("S6-15", "P1.12", 1, "A book rests on a table. Which two forces act on the book?",
    [o("Weight downwards and normal reaction upwards", True),
     o("Weight downwards and upthrust upwards", why="Upthrust is the push of a liquid or gas. A table pushes up with the normal reaction."),
     o("Mass downwards and normal reaction upwards", why="Mass isn't a force. The Earth's pull on the book is its weight."),
     o("Mass downwards and upthrust upwards", why="Mass isn't a force (the pull is weight), and a solid table pushes with the normal reaction, not upthrust.")],
    "The Earth pulls the book down (its weight) and the table pushes it up (the normal reaction). At rest, these are equal in size.",
    ["weight", "normal reaction"], not_with=["S6-11", "S6-12"])

twotier("S6-16", "P1.12", 2, "A plastic comb is rubbed with a dry cloth. It then bends a thin stream of tap water towards it without touching it.",
        "Which type of force causes the noticeable sideways bend in the water?",
        [o("Electrostatic", True),
         o("Magnetic", why="Neither plastic nor water is magnetic. Rubbing has charged the comb."),
         o("Gravitational", why="Gravity pulls the water straight down. The sideways pull comes from the charged comb.")],
        "Why?",
        [o("Rubbing gives the comb an electric charge.", True, sup="Electrostatic"),
         o("Rubbing turns the plastic comb into a magnet.", why="Rubbing a plastic comb charges it; it doesn't magnetise it.", sup="Magnetic"),
         o("The comb has mass, so it pulls on the water.", why="Its gravitational pull is far too tiny to notice. The bend appears only after rubbing, which charges the comb.", sup="Gravitational"),
         o("Water is attracted to any nearby plastic object.", why="An uncharged comb doesn't bend the water. Rubbing charges it.", sup="Gravitational")],
        "Rubbing charges the comb, and charged objects exert electrostatic forces, even without touching.",
        ["electrostatic force", "non-contact force"], not_with=["S6-13"])

multi("S6-17", "P1.12", 2, "A skydiver jumps from a plane and falls with her parachute closed. Which forces act on her as she falls? Choose all that apply.",
      [o("Weight", True), o("Air resistance", True),
       o("Normal reaction", why="Normal reaction needs a surface to push on her. She isn't touching anything solid."),
       o("Tension", why="Tension would come from parachute lines, and the parachute is still closed."),
       o("Thrust", why="Thrust is a driving force from an engine or jet. She has none."),
       o("Magnetic force", why="She isn't a magnet, and the Earth's magnetic field has no noticeable effect on her.")],
      "A falling skydiver has two forces on her: her weight (down) and air resistance (up, against her motion).",
      ["weight", "air resistance"], not_with=["S6-12"])

mcq("S6-18", "P1.12", 2, "Two objects attract each other with a gravitational force. What must be true about them?",
    [o("They must both have mass.", True),
     o("They must both be very large objects.", why="Every mass attracts every other mass. Between small objects the force is just too tiny to notice."),
     o("They must both carry an electric charge.", why="That describes electrostatic forces. Gravity acts between all masses, charged or not."),
     o("They must both be made of iron or steel.", why="That describes magnetic forces. Gravity acts between all masses, whatever they are made of.")],
    "Every mass attracts every other mass. The force is tiny unless one of them is very massive, like the Earth.",
    ["gravitational force", "non-contact force"])

typed("S6-19", "P1.12", 1, "A rocket's engines push hot gas out downwards. What is the name of the force that pushes the rocket upwards?", "One word or a short phrase",
      ["thrust", "the thrust", "thrust force", "engine thrust", "forward thrust", "upward thrust", "thrust from the engines", "driving force"],
      ["upthrust", "lift", "tension", "normal reaction", "reaction", "reaction force", "weight", "gravity", "drag", "air resistance", "friction", "push", "propulsion"],
      ["thrust", "Thrust", "thrst", "the thrust", "thrust force", "thrust from the engines", "rocket thrust", "thrust from the gas", "upward thrust", "the engines' thrust"],
      ["downward thrust", "upthrust", "lift", "tension", "weight", "push", "drag", "up thrust", "not thrust", "reaction force"],
      "Engines, propellers and jets produce a driving force called thrust. Upthrust is something different: the upward push of a liquid or gas.",
      ["thrust"],
      rw={"upthrust": "Upthrust is the push of a liquid or gas that an object sits in, as on a floating boat. An engine's driving force is thrust.",
          "lift": "Lift is the force on a wing from the air flowing past it. An engine's driving force is thrust.",
          "tension": "Tension is the pull of a stretched rope. An engine's driving force is thrust.",
          "normal reaction": "Normal reaction is the push of a surface. An engine's driving force is thrust.",
          "reaction": "It is the reaction to the rocket pushing the gas out, but the force has a name: thrust.",
          "reaction force": "It is the reaction to the rocket pushing the gas out, but the force has a name: thrust.",
          "weight": "Weight pulls the rocket down. The engines' upward push is thrust.",
          "gravity": "Gravity pulls the rocket down (its weight). The engines' upward push is thrust.",
          "drag": "Drag acts against motion through air. The engines' push is thrust.",
          "air resistance": "Air resistance acts against motion. The engines' push is thrust.",
          "friction": "Friction acts against motion. The engines' push is thrust.",
          "push": "Name the force: an engine's driving force is thrust.",
          "propulsion": "Name the force: an engine's driving force is thrust."},
      accept_if=[["thrust"]], reject_words=["downward", "downwards", "not", "upthrust"])

typed("S6-20", "P1.12", 1, "A cyclist rides along a flat road. What is the name of the force from the air that acts against her motion?", "One word or a short phrase",
      ["air resistance", "the air resistance", "drag", "air drag", "drag force", "wind resistance", "friction", "air friction", "friction from the air", "resistance",
       "air resistance (drag)", "drag (air resistance)", "aerodynamic drag"],
      ["upthrust", "wind", "weight", "gravity", "thrust", "tension", "lift", "normal reaction", "air pressure", "pressure"],
      ["air resistance", "Air resistance", "air resistence", "air resistanse", "drag", "air drag", "wind resistance", "friction", "air friction"],
      ["upthrust", "wind", "gravity", "thrust", "lift", "air pressure"],
      "The air pushes back on anything moving through it: air resistance, also called drag. It is a type of friction and acts against the motion.",
      ["air resistance", "drag"],
      rw={"upthrust": "Upthrust pushes up on an object in a fluid. The force against her motion is air resistance (drag).",
          "wind": "There is a force even on a still day: air resistance (drag), caused by her moving through the air.",
          "weight": "Weight pulls down. The force against her motion is air resistance (drag).",
          "gravity": "Gravity pulls down. The force against her motion is air resistance (drag).",
          "thrust": "Thrust is a driving force. The force against her motion is air resistance (drag).",
          "tension": "Tension acts in a stretched rope. The force against her motion is air resistance (drag).",
          "lift": "Lift is the upward force on a wing. The force against her motion is air resistance (drag).",
          "normal reaction": "Normal reaction is the push of the road. The force from the air is air resistance (drag).",
          "air pressure": "Name the force: air resistance (drag).",
          "pressure": "Name the force: air resistance (drag)."},
      not_with=["S6-17", "S6-28"])

# ---------------- P1.16 friction opposes motion ----------------
_FD = {}
v = []
for sit, key, ds in [("A box is pushed to the right across a floor.", "To the left", [("To the right", "That is the direction of the motion. Friction acts against it."),
                                                                                      ("Upwards", "The floor pushes up with the normal reaction. Friction acts along the floor, against the motion."),
                                                                                      ("Downwards", "Downwards is the weight. Friction acts along the floor, against the motion.")]),
                     ("A sledge slides down a snowy slope.", "Up the slope", [("Down the slope", "That is the direction the sledge moves. Friction acts against it."),
                                                                             ("Vertically downwards", "Vertically downwards is the weight. Friction acts along the slope, against the motion."),
                                                                             ("At right angles to the slope, away from it", "That is the normal reaction from the snow. Friction acts along the slope, against the motion.")]),
                     ("A crate is pulled up a ramp by a rope.", "Down the ramp", [("Up the ramp", "That is the direction the crate moves. Friction acts against it."),
                                                                                 ("Vertically downwards", "Vertically downwards is the weight. Friction acts along the ramp, against the motion."),
                                                                                 ("At right angles to the ramp, away from it", "That is the normal reaction from the ramp. Friction acts along the ramp, against the motion.")]),
                     ("A hockey puck slides west across the ice.", "Towards the east", [("Towards the west", "That is the direction the puck moves. Friction acts against it."),
                                                                                       ("Towards the north", "Friction acts directly against the motion, not at right angles to it."),
                                                                                       ("Towards the south", "Friction acts directly against the motion, not at right angles to it.")]),
                     ("A drawer is pulled open, towards you.", "Away from you", [("Towards you", "That is the direction the drawer moves. Friction acts against it."),
                                                                                 ("Upwards, off the runners", "Friction acts along the runners, against the motion."),
                                                                                 ("Downwards, into the runners", "Downwards is the weight. Friction acts along the runners, against the motion.")]),
                     ("A suitcase slides forwards along a corridor with its wheels locked.", "Backwards", [("Forwards", "That is the direction the suitcase slides. Friction acts against it."),
                                                                                  ("Upwards", "The floor pushes up with the normal reaction. Friction acts along the floor, against the motion."),
                                                                                  ("Downwards", "Downwards is the weight. Friction acts along the floor, against the motion.")])]:
    vv = {"sit": sit, "k": key}
    for i, (d, w) in enumerate(ds, 1):
        vv["d%d" % i], vv["w%d" % i] = d, w
    v.append(vv)
mcq("S6-21", "P1.16", 1, "{sit} In which direction does friction act on it?",
    [o("{k}", True), o("{d1}", why="{w1}"), o("{d2}", why="{w2}"), o("{d3}", why="{w3}")],
    "Sliding friction acts along the surface and opposes the sliding motion.",
    ["friction", "opposes motion"], variants=v, not_with=["S6-23", "S6-25"])

twotier("S6-22", "P1.16", 2, "A hockey puck is hit and slides across a rough wooden floor. Nothing else pushes it after it is hit.",
        "What happens to its speed?",
        [o("It decreases", True),
         o("It stays the same", why="Friction from the floor (and air resistance) acts against its motion, so the puck slows down."),
         o("It increases", why="Nothing pushes the puck forwards after it is hit. Friction acts against its motion, so it slows down.")],
        "Why?",
        [o("Friction acts against its motion.", True, sup="It decreases"),
         o("The force from the hit is used up as it slides.", why="The hit is over once the puck leaves the stick; no force is carried with it. Friction against its motion slows it.", sup="It decreases"),
         o("Friction acts across its motion.", why="Friction acts along the floor directly against the motion, not across it, so it slows the puck.", sup="It stays the same"),
         o("Friction acts along with its motion.", why="The puck slides forwards across the floor, so friction acts backwards on it.", sup="It increases")],
        "Friction acts against the direction of motion, so the puck slows down. A full answer gives both ideas: it slows down, and the force acts opposite to its velocity.",
        ["friction", "opposes motion"])

typed("S6-23", "P1.16", 1, "A box slides across a stationary floor. Complete the sentence. Friction acts in the ________ direction to the box's motion.", "One word",
      ["opposite", "the opposite", "opposing", "reverse", "the reverse", "contrary", "opposite way", "backward", "backwards",
       "opposite direction", "the opposite direction", "reverse direction", "the reverse direction"],
      ["same", "the same", "forward", "forwards", "upward", "downward", "perpendicular", "right angle", "sideways", "parallel", "positive", "negative", "similar"],
      ["opposite", "Opposite", "oposite", "opposit", "the opposite", "reverse", "backwards", "opposing", "opposite direction", "the opposite direction", "reverse direction"],
      ["same", "the same", "forwards", "upward", "perpendicular", "sideways", "similar"],
      "Friction opposes the sliding of the box across the floor, so it acts in the opposite direction to its motion.",
      ["friction", "opposes motion"],
      rw={"same": "Friction acts against the motion, so it is in the opposite direction.",
          "the same": "Friction acts against the motion, so it is in the opposite direction.",
          "forward": "Friction acts against the motion, so it is in the opposite direction.",
          "forwards": "Friction acts against the motion, so it is in the opposite direction.",
          "similar": "Friction acts against the motion, so it is in the opposite direction.",
          "upward": "Friction acts along the surface, opposite to the motion.",
          "downward": "Friction acts along the surface, opposite to the motion.",
          "perpendicular": "Friction acts along the surface, opposite to the motion, not at right angles to it.",
          "right angle": "Friction acts along the surface, opposite to the motion, not at right angles to it.",
          "sideways": "Friction acts along the surface, opposite to the motion.",
          "parallel": "Friction is along the surface, but the word needed is opposite: it acts against the motion.",
          "positive": "Friction acts against the motion, so it is in the opposite direction.",
          "negative": "Friction acts against the motion: the word is opposite."},
      not_with=["S6-21", "S6-25"])

mcq("S6-24", "P1.16", 2, "A cyclist brakes and slows down. Friction between the brake pads and the wheels transfers energy. Which store is this energy transferred to?",
    [o("The thermal store of the brakes and wheels", True),
     o("The chemical store of the cyclist", why="Braking doesn't refill her chemical store: that is emptied when she pedals. Friction warms the brakes."),
     o("The gravitational store of the bicycle", why="On a flat road the bike doesn't rise, so its gravitational store doesn't change. Friction warms the brakes."),
     o("The elastic store of the brake cables", why="The cables stretch only very slightly. The energy from the moving bike ends up warming the brakes.")],
    "Friction opposes the motion and transfers energy from the kinetic store of the moving bike to the thermal store of the brakes and wheels (they get hot).",
    ["friction", "thermal store"], not_with=["S6-12"])

multi("S6-25", "P1.16", 2, "A motor boat moves forwards across a lake. Which of these forces on the boat act against its motion? Choose all that apply.",
      [o("Drag from the water", True), o("Air resistance", True),
       o("Thrust from the propeller", why="Thrust is what drives the boat forwards."),
       o("Upthrust from the water", why="Upthrust acts upwards. It holds the boat up but doesn't push against its forward motion."),
       o("Weight of the boat", why="Weight acts downwards, at right angles to the boat's forward motion.")],
      "Drag (water resistance) and air resistance are both types of friction: they act against the motion. Thrust drives the boat; weight and upthrust act vertically.",
      ["friction", "drag", "air resistance"], not_with=["S6-21", "S6-23"])

spot("S6-26", "P1.16", 1, "A box is pushed horizontally across a floor at a steady speed. Air resistance is negligible. A student describes the forces on it.",
     ["The push acts forwards on the box.", "Friction acts forwards on the box too.", "The weight of the box acts downwards.",
      "The normal reaction from the floor acts upwards."], 1,
     [o("Friction acts backwards on the box.", True),
      o("Friction acts upwards on the box.", why="Upwards is the normal reaction. Friction acts along the floor, against the motion."),
      o("Friction acts downwards on the box.", why="Downwards is the weight. Friction acts along the floor, against the motion."),
      o("Friction does not act on a moving box.", why="Friction acts whenever surfaces slide over each other. It acts backwards, against the motion.")],
     "The box slides forwards, so friction acts backwards on it. At a steady speed it is equal in size to the push.",
     ["friction", "opposes motion"], not_with=["S6-08", "S6-14"])

mcq("S6-27", "P1.16", 3, "A student pushes horizontally on a heavy box resting on a flat floor with a force of 50 N, but the box does not move. What is the friction force on the box?",
    [o("50 N, acting against the push", True),
     o("Less than 50 N, acting against the push", why="Then the forces wouldn't balance and the box would move. It stays still, so friction is exactly 50 N."),
     o("More than 50 N, acting against the push", why="Then the box would move backwards towards the student. It stays still, so the forces balance: 50 N."),
     o("Zero, because the box is not moving", why="Friction acts even before a box moves, against the direction it would move. Here it balances the 50 N push.")],
    "Friction opposes the motion an object would have. While the box stays still, friction is equal and opposite to the push: 50 N.",
    ["friction", "opposes motion", "balanced forces"])

mcq("S6-28", "P1.16", 2, "A cyclist stops pedalling on a flat road and gradually slows down. Which forces slow her down?",
    [o("Friction and air resistance", True),
     o("Her weight and air resistance", why="Air resistance does act against her motion, but her weight acts straight down. On a flat road it doesn't slow her."),
     o("Her weight and the normal reaction", why="Both act vertically: weight down, the road's normal reaction up. Neither acts against her forward motion."),
     o("Upthrust and the normal reaction", why="Both act upwards, and upthrust from the air is tiny. The forces against her motion are friction and air resistance.")],
    "Friction and air resistance oppose motion. With no forward force to balance them, the resultant force is backwards and she slows down.",
    ["friction", "air resistance", "opposes motion"], not_with=["S6-03", "S6-11", "S6-20"])

spot("S6-29", "P1.12", 1, "A student lists the forces on a lamp hanging at rest from a cable.",
     ["Mass acts downwards on the lamp.", "Tension in the cable acts upwards on the lamp.", "The lamp is at rest, so these forces are balanced.",
      "So the two forces are equal in size."], 0,
     [o("Weight acts downwards on the lamp.", True),
      o("Upthrust acts downwards on the lamp.", why="Upthrust from the air acts upwards and is tiny. The downward force on the lamp is its weight."),
      o("Gravitational field strength acts downwards on the lamp.", why="Field strength is the force on each kilogram (N/kg). The force on the lamp is its weight."),
      o("Downthrust acts downwards on the lamp.", why="There is no force called downthrust. The Earth's pull on the lamp is its weight.")],
     "Mass is measured in kilograms and is not a force. The downward force on the lamp due to gravity is its weight, measured in newtons.",
     ["weight", "tension"], not_with=["S6-08", "S6-14", "S6-10"])

multi("S6-30", "P1.12", 2, "A box is dragged across a rough floor at a steady speed by a rope pulled parallel to the floor. Which forces act on the box? Choose all that apply.",
      [o("Weight", True), o("Normal reaction", True), o("Tension", True), o("Friction", True),
       o("Thrust", why="Thrust is a driving force from an engine or jet. The rope pulls the box with tension."),
       o("Magnetic force", why="The box isn't a magnet or near one. The forces on it are weight, normal reaction, tension and friction.")],
      "Weight (down), normal reaction from the floor (up), tension in the rope (forwards) and friction (backwards, against the motion).",
      ["weight", "normal reaction", "tension", "friction"], not_with=["S6-01", "S6-26"])

# ---- S6 Spot the error practice ----
spot("S6-61", "P1.11", 1, "A student describes what forces can do.",
     ["A force can make a still object start to move.", "A force can change the speed of a moving object.", "A force can change the direction an object moves in.",
      "A force can change the mass of an object."], 3,
     [o("A force can change the shape of an object.", True),
      o("A force can change the weight of an object.", why="Weight depends on mass and the field strength, not on pushes and pulls. The third effect is shape."),
      o("A force can change the material of an object.", why="Pushing or pulling doesn't change what an object is made of. A force can change its shape."),
      o("A force can change the number of atoms in an object.", why="Stretching or squashing changes the spacing of the particles. It doesn't add or remove atoms.")],
     "The three effects of a force: a change in speed (including starting or stopping), a change in direction, a change in shape.",
     ["force", "shape"], practice=True)

spot("S6-62", "P1.12", 2, "A student sorts forces into contact and non-contact forces.",
     ["Friction is a contact force.", "Tension is a contact force.", "Magnetic force is a contact force, like tension.", "Air resistance is a contact force."], 2,
     [o("Magnetic force is a non-contact force, like weight.", True),
      o("Magnetic force is a non-contact force, like upthrust.", why="Magnetic force is non-contact, but upthrust needs the liquid or gas to touch the object: it is a contact force."),
      o("Magnetic force is a non-contact force, like drag.", why="Magnetic force is non-contact, but drag needs the water or air to touch the object: it is a contact force."),
      o("Magnetic force is a contact force, like normal reaction.", why="A magnet pulls a paper clip towards it before they touch, so magnetic force is non-contact.")],
     "Magnetic, electrostatic and gravitational forces (weight) act at a distance: they are non-contact forces. Upthrust, drag, friction, tension and normal reaction need contact.",
     ["non-contact force", "magnetic force"], practice=True)

spot("S6-63", "P1.16", 2, "A student explains why a box pushed across a floor slows down when the push stops.",
     ["The box is moving forwards.", "Friction acts on the box from the floor.", "Friction acts in the same direction as the motion.", "So the box slows down and stops."], 2,
     [o("Friction acts against the direction of motion.", True),
      o("Friction acts at right angles to the motion.", why="Friction acts along the floor, against the motion, not at right angles to it."),
      o("Friction acts only while the push is acting.", why="Friction acts whenever the box slides. That is why it slows down after the push stops."),
      o("Friction acts downwards, adding to the weight.", why="Friction acts along the floor, against the motion.")],
     "Friction opposes motion: it acts backwards on a box sliding forwards, so the box slows down.",
     ["friction", "opposes motion"], practice=True)

spot("S6-64", "P1.12", 2, "A student describes the forces on a ship floating at rest in a harbour.",
     ["The ship's weight acts downwards.", "The water exerts a force on the ship.", "This force is called normal reaction.", "The two forces are equal in size."], 2,
     [o("This force is called upthrust.", True),
      o("This force is called thrust.", why="Thrust is the driving force from an engine or propeller. The water's upward push is upthrust."),
      o("This force is called tension.", why="Tension is the pull of a stretched rope or cable. The water pushes up with upthrust."),
      o("This force is called lift.", why="Lift is the force on a wing in moving air. The water pushes up with upthrust.")],
     "Normal reaction is the push of a solid surface. The upward push of a liquid or gas on an object in it is upthrust.",
     ["upthrust", "normal reaction"], practice=True)
