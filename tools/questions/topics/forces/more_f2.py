# Forces and motion: more Star check families for S11 (Stopping distances), S67 (Momentum and safety, 4PH1 only)
# and S68 (Newton's third law, 4PH1 only), so that a 10-question first check and two 5-question reviews never repeat a family.
# Original questions. Distractors come from the examiner reports (/tmp/inputs/t1/misconceptions.md).
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.


def _r(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


def _nf(x):
    """Number for display: 12000 -> '12 000', 2.50 -> '2.5'."""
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


def _item(item_id):
    return next(it for it in items if it["id"] == item_id)


# =====================================================================
# S11 Stopping distances (P1.19 stopping = thinking + braking, P1.20 factors)
# =====================================================================

v = []
for vv, rt, b in [(20, 0.7, 30), (15, 0.6, 18), (25, 0.8, 40), (30, 0.5, 54), (12, 0.75, 10), (18, 0.9, 24), (24, 0.65, 36)]:
    v.append({"v": vv, "s": _nf(_r(vv * rt + b)), "sn": _r(vv * rt + b), "b": b, "answer": rt})
numeric("S11-24", "P1.19", 3, "A car travels at {v} m/s. Its stopping distance is {s} m and its braking distance is {b} m. What is the driver's reaction time?", "s", v,
        "Thinking distance = stopping distance − braking distance.\nThen thinking distance is speed × reaction time: substitute, and divide the thinking distance by the speed.",
        ["stopping distance", "thinking distance", "reaction time"], wrong_from=["sn/v", "b/v", "(sn+b)/v", "v/(sn-b)", "(sn-b)*v", "sn-b"])

mcq("S11-25", "P1.19", 2, "A car travels at a steady speed. The driver sees a hazard, brakes, and the car stops. Which describes the car's velocity-time graph, from the moment the driver sees the hazard until the car stops?",
    [o("Horizontal during the reaction time, then sloping down to zero", True),
     o("Sloping down during the reaction time, then more steeply down to zero",
       why="The brakes aren't on yet during the reaction time, so the car doesn't slow down: the line stays horizontal until the brakes come on."),
     o("Horizontal during the reaction time, then dropping straight down to zero",
       why="A line dropping straight down would mean the car stops in no time at all. Braking takes time, so the line slopes down to zero over the braking time."),
     o("Sloping up during the reaction time, then sloping steeply down to zero",
       why="The car gets closer to the hazard during the reaction time, but its speed doesn't rise. A velocity-time graph shows the speed: the line stays horizontal until the brakes come on.")],
    "During the reaction time the car travels the thinking distance at a steady speed (horizontal line). Then the brakes slow it to rest over the braking distance (line sloping down to zero).",
    ["thinking distance", "braking distance", "reaction time"], not_with=["S11-09", "S11-10"])

v = []
for vv, tr, tb in [(20, 1.0, 4), (15, 1.0, 4), (10, 0.8, 4), (20, 0.5, 3), (16, 1.0, 5), (12, 0.5, 5)]:
    th, bd = vv * tr, vv * tb / 2
    d = {"tr": tr, "th": _r(th), "tot": _r(th + bd), "v": vv, "tb": tb, "answer": _r(bd)}
    for k in range(9):
        tau = tb * k / 8
        d["x%d" % k] = _r(tr + tau)
        d["y%d" % k] = _r(th + vv * tau - 0.5 * (vv / tb) * tau * tau)
    v.append(d)
numeric("S11-26", "P1.19", 3,
        "A driver sees a hazard at time 0. The car keeps a steady speed until the brakes come on at {tr} s, then slows down and stops. The graph shows the distance the car has travelled. What is the braking distance?",
        "m", v,
        "Read the distance when the brakes come on (the thinking distance) and the distance where the line goes flat (the stopping distance). Braking distance = stopping distance − thinking distance.",
        ["braking distance", "thinking distance", "stopping distance"], wrong_from=["tot", "th", "tot+th", "v*tb"],
        graph=dict(kind="line", xlabel="time in s", ylabel="distance in m", xmax=7, ymax=70, xstep=1, ystep=10,
                   lines=[dict(pts=[[0, 0]] + [["{x%d}" % k, "{y%d}" % k] for k in range(9)] + [[7, "{tot}"]])]),
        tol=dict(abs=2))

BD = ["Longer", "Shorter", "No change"]
cols("S11-27", "P1.20", 2, "How does each change affect a car's braking distance? Choose one answer in each column.",
     [("The car carries four extra passengers", [o(BD[0], True),
                                                 o(BD[1], why="The passengers add mass. With the same braking force, more mass slows down less quickly, so the car needs a longer distance to stop."),
                                                 o(BD[2], why="The passengers add mass, and more mass takes a longer distance to stop with the same braking force.")]),
      ("The road is dry instead of wet", [o(BD[1], True),
                                          o(BD[0], why="A dry road gives the tyres more grip (friction) than a wet one, so the car can stop in a shorter distance."),
                                          o(BD[2], why="The road surface changes the grip (friction) between the tyres and the road. A dry road grips better, so braking takes less distance.")]),
      ("The tyres are worn", [o(BD[0], True),
                              o(BD[1], why="Worn tyres grip the road less, so the braking force they can give is smaller and the car needs a longer distance to stop."),
                              o(BD[2], why="The tyres are part of braking: worn tyres grip the road less, so the car takes a longer distance to stop.")])],
     "Braking distance depends on the car and the road: speed, mass, brakes, tyres and road surface. Things about the driver change only the thinking distance.",
     ["braking distance", "thinking distance"], not_with=["S11-11", "S11-12", "S11-13", "S11-14", "S11-23", "S11-28"])

cols("S11-28", "P1.20", 2, "How does each change affect a car's thinking distance? Choose one answer in each column.",
     [("The driver is on a hands-free phone call", [o(BD[0], True),
                                                    o(BD[1], why="The call distracts the driver, so she takes longer to react. A longer reaction time means a longer thinking distance."),
                                                    o(BD[2], why="Hands-free still distracts the driver, so her reaction time is longer, and so is the thinking distance.")]),
      ("The brakes are worn", [o(BD[2], True),
                               o(BD[0], why="Worn brakes make the braking distance longer. The thinking distance is covered before the brakes come on, so it doesn't change."),
                               o(BD[1], why="The brakes play no part until the driver presses the pedal, so the thinking distance doesn't change.")]),
      ("The driver has taken a medicine that makes her drowsy", [o(BD[0], True),
                                                                 o(BD[1], why="Drowsiness slows her reactions. A longer reaction time means a longer thinking distance."),
                                                                 o(BD[2], why="Drowsiness slows her reactions, so the car travels further before she brakes.")])],
     "Thinking distance is speed × reaction time. It changes with the speed and with anything that changes the driver's reaction time (tiredness, alcohol, drugs, distractions). The car and the road don't affect it.",
     ["thinking distance", "reaction time"], not_with=["S11-11", "S11-12", "S11-13", "S11-14", "S11-27"])

twotier("S11-29", "P1.20", 2, "Ama and Ben take turns to drive one car along a dry road at 20 m/s. Ama has a longer reaction time than Ben.",
        "How does Ama's braking distance compare with Ben's?",
        [o("The same", True),
         o("Longer", why="Ama's longer reaction time adds thinking distance. Once the brakes come on, the car is going at 20 m/s for both drivers, so braking takes the same distance."),
         o("Shorter", why="The car doesn't have a fixed distance to stop in. Ama travels further before braking, then brakes over the same distance as Ben.")],
        "Why?",
        [o("The car is going at 20 m/s when the brakes come on, whoever is driving.", True, sup="The same"),
         o("Ama brakes later, so the car is going faster than 20 m/s by then.",
           why="During the reaction time the car keeps a steady speed, so it is going at 20 m/s when the brakes come on.", sup="Longer"),
         o("Ama has a longer thinking distance, so her braking distance is longer too.",
           why="The two distances don't depend on each other. A longer reaction time adds thinking distance only.", sup="Longer"),
         o("Ama travels further before braking, so there is less distance left to brake in.",
           why="The stopping distance isn't fixed: Ama's is longer overall. The braking part is the same for both.", sup="Shorter")],
        "A longer reaction time makes only the thinking distance longer. The braking distance depends on the speed, the mass, the brakes, the tyres and the road, so it is the same for both drivers.",
        ["thinking distance", "braking distance", "reaction time"], not_with=["S11-16", "S11-23", "S11-63"])

v = []
for tr, kd, kw, speeds in [(0.8, 0.06, 0.12, (10, 20, 30)), (0.7, 0.07, 0.12, (20,)), (0.6, 0.06, 0.12, (10, 30))]:
    for s in speeds:
        d = {"s": s, "th": _r(tr * s), "dd": _r(tr * s + kd * s * s), "w": _r(tr * s + kw * s * s), "answer": _r((kw - kd) * s * s)}
        for k in range(7):
            sp = 5 * k
            d["D%d" % k] = _r(tr * sp + kd * sp * sp)
            d["W%d" % k] = _r(tr * sp + kw * sp * sp)
        v.append(d)
numeric("S11-30", "P1.20", 3,
        "The graph shows a car's stopping distance at different speeds on a dry road (line D) and on a wet road (line W). The driver's reaction time is the same on both roads. How much longer is the braking distance on the wet road at {s} m/s?",
        "m", v,
        "The thinking distance doesn't depend on the road, so it is the same on both. The whole difference between the two stopping distances is extra braking distance: read both lines at that speed and subtract.",
        ["braking distance", "thinking distance", "stopping distance"], wrong_from=["w", "dd", "w-th", "w+dd"],
        graph=dict(kind="line", xlabel="speed in m/s", ylabel="stopping distance in m", xmax=30, ymax=140, xstep=5, ystep=10,
                   lines=[dict(pts=[[5 * k, "{D%d}" % k] for k in range(7)], label="D"), dict(pts=[[5 * k, "{W%d}" % k] for k in range(7)], label="W")]),
        tol=dict(abs=2))

spot("S11-31", "P1.19", 2, "A car travels at 25 m/s. The driver's reaction time is 0.6 s and the stopping distance is 55 m. A student calculates the braking distance.",
     ["Thinking distance = speed × reaction time", "= 25 × 0.6", "= 15 m", "Braking distance = 55 + 15", "= 70 m"], 3,
     [o("Braking distance = 55 − 15", True),
      o("Braking distance = 55 − 0.6", why="Take away the thinking distance (15 m), not the reaction time: a time in seconds can't be taken from a distance in metres."),
      o("Braking distance = 55 ÷ 15", why="Stopping distance is the thinking distance plus the braking distance, so the braking distance is what is left when you subtract: 55 − 15."),
      o("Braking distance = 55 ÷ 0.6", why="Stopping distance is the thinking distance plus the braking distance, so subtract the thinking distance (15 m): 55 − 15.")],
     "The stopping distance already includes the thinking distance, so subtract.\nBraking distance = 55 − 15\n= 40 m\nSense check: the braking distance must be less than the stopping distance.",
     ["stopping distance", "thinking distance", "braking distance"], carried=[4])

v = []
for v1, d1, v2 in [(12, 9, 20), (15, 12, 25), (20, 14, 30), (10, 6, 25), (16, 12, 28), (18, 9, 30), (14, 10.5, 22)]:
    v.append({"v1": v1, "d1": d1, "v2": v2, "answer": _r(d1 * v2 / v1)})
numeric("S11-32", "P1.20", 2, "At {v1} m/s, a driver's thinking distance is {d1} m. Her reaction time stays the same. What is her thinking distance at {v2} m/s?", "m", v,
        "Thinking distance is speed × reaction time, so with the same reaction time it is proportional to speed. Find the reaction time ({d1} ÷ {v1}), then multiply by the new speed.",
        ["thinking distance", "reaction time", "speed"], wrong_from=["d1*v1/v2", "d1+v2-v1", "d1*(v2/v1)**2", "d1*v2", "d1"], not_with=["S11-17", "S11-18"])


# =====================================================================
# S67 Momentum and safety (P1.26 safety features; P1.28 force = change in momentum ÷ time)
# =====================================================================

# ---- S67-22 change in momentum = force × time: N and s / kN / ms ----
v = []
for b, F, Fs, t, ts, it in [
        (0, 40, "40 N", 3, "3 s", "a trolley"), (0, 250, "250 N", 4, "4 s", "a rowing boat"), (0, 1500, "1500 N", 6, "6 s", "a car"),
        (0, 12, "12 N", 2.5, "2.5 s", "a sledge"), (0, 600, "600 N", 0.5, "0.5 s", "a motorbike"), (0, 90, "90 N", 1.2, "1.2 s", "a cyclist and bike"),
        (1, 2500, "2.5 kN", 4, "4 s", "a car"), (1, 12000, "12 kN", 3, "3 s", "a lorry"), (1, 800, "0.8 kN", 5, "5 s", "a boat"),
        (1, 6000, "6 kN", 2.5, "2.5 s", "a van"), (1, 1500, "1.5 kN", 0.4, "0.4 s", "a motorbike"),
        (2, 1500, "1500 N", 0.02, "20 ms", "a punch bag"), (2, 3000, "3000 N", 0.0015, "1.5 ms", "a baseball"), (2, 800, "800 N", 0.012, "12 ms", "a rugby ball"),
        (2, 50, "50 N", 0.004, "4 ms", "a badminton shuttlecock"), (2, 20, "20 N", 0.0012, "1.2 ms", "a table tennis ball")]:
    tr = float(ts.split()[0])
    v.append({"_b": b, "F": F, "Fr": float(Fs.split()[0]), "Fs": Fs, "t": t, "tr": tr, "ts": ts, "it": it, "answer": _r(F * t)})
numeric("S67-22", "P1.28", 1, "An average resultant force of {Fs} acts on {it} for {ts}. What is the change in its momentum?", "kg m/s", v,
        "Force = change in momentum ÷ time. Put the numbers in, then multiply both sides by the time.",
        ["change in momentum", "force", "rearranging"], wrong_from=["F/t", "t/F", "F+t"])
_split_by("S67-22", notes=("force in N", "force in kN", "time in ms"), levels=(1, 2, 2))
_item("S67-22b").update(feedback="Change kN to N first (× 1000). Then force = change in momentum ÷ time: put the numbers in and multiply both sides by the time.")
_item("S67-22b")["tests"]["wrong_from"] = ["Fr*t", "F/t", "Fr*t*100"]
_item("S67-22c").update(feedback="Change ms to s first (÷ 1000). Then force = change in momentum ÷ time: put the numbers in and multiply both sides by the time.")
_item("S67-22c")["tests"]["wrong_from"] = ["F*tr", "F*tr/100", "F/t", "F*tr*1000"]

spot("S67-23", "P1.28", 3,
     "An average resultant force of 600 N acts on a boat for 4 s. Its velocity increases from 2 m/s to 8 m/s. A student calculates the mass of the boat.",
     ["F = (mv − mu) ÷ t", "600 = (mv − mu) ÷ 4", "mv − mu = 600 × 4", "mv − mu = 2400 kg m/s", "m = 2400 ÷ 8", "m = 300 kg"], 4,
     [o("m = 2400 ÷ (8 − 2)", True),
      o("m = 2400 ÷ (8 + 2)", why="The change in momentum is m × (change in velocity). The velocity changes by 8 − 2 = 6 m/s, not 8 + 2."),
      o("m = 2400 × (8 − 2)", why="2400 = m × (8 − 2), so divide by the change in velocity, don't multiply."),
      o("m = 2400 × (8 + 2)", why="Two slips: divide by the change in velocity, and the change is 8 − 2 = 6 m/s.")],
     "The change in momentum, mv − mu, is m × (v − u). The boat didn't start from rest.\n2400 = m × (8 − 2)\nm = 2400 ÷ (8 − 2)\nm = 400 kg",
     ["change in momentum", "mass", "rearranging"], carried=[5])

v = []
for th, m, u, F, t in [("car with its driver", 1500, 24, 4500, 3), ("lorry with its load", 8000, 20, 12000, 4), ("cyclist with her bike", 80, 9, 120, 4),
                       ("van", 2000, 18, 5000, 2), ("train", 50000, 30, 40000, 15), ("motorbike", 250, 25, 2000, 2.5)]:
    v.append({"th": th, "m": m, "ms": _nf(m), "u": u, "F": F, "Fs": _nf(F), "t": t, "answer": _r(u - F * t / m)})
numeric("S67-24", "P1.28", 3,
        "A {th}, of total mass {ms} kg, is moving at {u} m/s. A resultant braking force of {Fs} N acts on it for {t} s. What is its speed at the end of this time?",
        "m/s", v,
        "Force = change in momentum ÷ time: put the numbers in and multiply both sides by the time. Divide the change in momentum by the mass to get the change in velocity, then take it away from the starting speed (the force slows it down).",
        ["change in momentum", "force", "velocity"], wrong_from=["F*t/m", "u+F*t/m", "u-F/(m*t)", "u-F*t"])

v = []
for th, m, t1, v0, v1 in [("trolley", 2, 4, 2, 6), ("toy car", 0.5, 2, 2, 8), ("trolley", 1.5, 5, 4, 10), ("toy truck", 4, 8, 2, 12),
                          ("trolley", 2.5, 5, 2, 8), ("toy car", 0.8, 4, 4, 10)]:
    v.append({"th": th, "m": m, "t1": t1, "v0": v0, "v1": v1, "dv": v1 - v0, "answer": _r(m * (v1 - v0))})
numeric("S67-26", "P1.28", 2,
        "The graph shows how the velocity of a {th} of mass {m} kg changes with time. What is the change in its momentum during the first {t1} s?",
        "kg m/s", v,
        "Read the velocity at the start ({v0} m/s) and at {t1} s ({v1} m/s).\nChange in momentum = m × change in velocity\n= {m} × ({v1} − {v0})\n= {m} × {dv}\n= {answer} kg m/s",
        ["change in momentum", "momentum", "velocity-time graph"], wrong_from=["m*v1", "m*v0", "m*(v1+v0)", "v1-v0", "m*(v1-v0)/t1"],
        not_with=["S8-07"],
        graph=dict(kind="line", xlabel="time in s", ylabel="velocity in m/s", xmax=10, ymax=14, xstep=1, ystep=2,
                   lines=[dict(pts=[[0, "{v0}"], ["{t1}", "{v1}"], [10, "{v1}"]])]))

twotier("S67-27", "P1.28", 2,
        "A tennis ball of mass 0.06 kg and a basketball of mass 0.60 kg are each thrown from rest to 10 m/s. Each throw lasts 0.2 s.",
        "How do the average forces on the two balls compare?",
        [o("Larger on the basketball", True),
         o("The same on both", why="Both reach the same speed in the same time, but the basketball has more mass, so its change in momentum is larger. Force = change in momentum ÷ time."),
         o("Larger on the tennis ball", why="The lighter ball has the smaller change in momentum (0.06 × 10 = 0.6 kg m/s against 6 kg m/s), so it needs the smaller force.")],
        "Why?",
        [o("The basketball gains more momentum in the same time.", True, sup="Larger on the basketball"),
         o("Both change velocity by the same amount in the same time.",
           why="Same change in velocity, but force depends on the change in momentum, which includes the mass.", sup="The same on both"),
         o("Momentum is conserved, so each ball gets the same push.",
           why="Each ball has an external force on it from the hand, so its own momentum changes. F = change in momentum ÷ time, and the basketball's change is bigger.", sup="The same on both"),
         o("The tennis ball is lighter, so its momentum changes faster.",
           why="The tennis ball's momentum changes by less (0.6 kg m/s, not 6 kg m/s) in the same time, so its momentum changes more slowly.", sup="Larger on the tennis ball")],
        "Each ball starts from rest, so its momentum before is 0 kg m/s.\nF = (mv − mu) ÷ t\nBasketball:\nF = ((0.60 × 10) − 0) ÷ 0.2\nF = 30 N\nTennis ball:\nF = ((0.06 × 10) − 0) ÷ 0.2\nF = 3 N",
        ["force", "change in momentum", "mass"])

mcq("S67-28", "P1.26", 2,
    "A rock climber falls and is stopped by her rope. Climbing ropes are made to stretch. Why does this make a fall safer?",
    [o("It makes her stop over a longer time, so her momentum changes at a lower rate.", True),
     o("It makes her stop over a longer time, so her total change in momentum is smaller.",
       why="She still goes from the same speed to rest, so her change in momentum is the same. It is the rate of change that is lower."),
     o("It absorbs some of the force, so her momentum changes at a lower rate.",
       why="A force isn't something a rope can absorb. The stretch makes the stop take longer, and that is why the rate of change of momentum is lower."),
     o("It absorbs some of the force, so her total change in momentum is smaller.",
       why="Two slips: a force can't be absorbed, and her change in momentum is the same (same speed to rest). The stop takes longer, so the rate is lower.")],
    "Her change in momentum is fixed. Stretching makes the stop take longer, so the rate of change of momentum, and the force on her, are smaller: F = change in momentum ÷ time.",
    ["rate of change of momentum", "change in momentum", "force"], not_with=["S67-12", "S67-16", "S67-19", "S67-29", "S67-30"])

v = []
for desc, it, t1, t2 in [
        ("A high jumper lands on a thick crash mat and takes {t2} ms to stop. On hard ground she would take {t1} ms.", "the high jumper", 25, 200),
        ("A jumper bends her knees as she lands and takes {t2} ms to stop. With straight legs she would take {t1} ms.", "the jumper", 20, 100),
        ("A dropped phone in a rubber case takes {t2} ms to stop on the floor. Without the case it would take {t1} ms.", "the phone", 2, 5),
        ("A dropped parcel packed in bubble wrap takes {t2} ms to stop. Without the bubble wrap it would take {t1} ms.", "the parcel", 4, 24),
        ("A long jumper lands in a sand pit and takes {t2} ms to stop. On hard ground she would take {t1} ms.", "the long jumper", 30, 240),
        ("A dropped egg lands on a cushion and takes {t2} ms to stop. On a hard floor it would take {t1} ms.", "the egg", 1.5, 9)]:
    q = ("She lands at the same speed either way. How many times smaller is the average force on her when she takes longer to stop?" if "she" in desc
         else "It lands at the same speed either way. How many times smaller is the average force on it when it takes longer to stop?")
    v.append({"desc": desc.replace("{t1}", _nf(t1)).replace("{t2}", _nf(t2)), "q": q, "t1": t1, "t2": t2, "answer": _r(t2 / t1)})
numeric("S67-29", "P1.26", 2, "{desc} {q}", "", v,
        "The change in momentum is the same both ways (same speed to rest). F = change in momentum ÷ time, so a time that is n times longer gives a force n times smaller: longer time ÷ shorter time.",
        ["rate of change of momentum", "force"], wrong_from=["t1/t2", "t2-t1"], not_with=["S67-12", "S67-15", "S67-19", "S67-28", "S67-30"])

twotier("S67-30", "P1.26", 2,
        "A cricketer catches a fast ball. She can hold her hands still, or move them backwards as the ball arrives.",
        "Which way of catching gives a smaller average force on her hands?",
        [o("Moving her hands backwards", True),
         o("Holding her hands still", why="Still hands stop the ball in a very short time. The same change in momentum in less time means a larger force."),
         o("Both give the same force", why="The change in momentum is the same, but moving her hands back makes it take longer, so the force is smaller.")],
        "Why?",
        [o("The ball takes longer to stop, so its momentum changes at a lower rate.", True, sup="Moving her hands backwards"),
         o("The ball's change in momentum is smaller when her hands move back.",
           why="The ball still goes from the same speed to rest, so its change in momentum is the same. Only the time changes.", sup="Moving her hands backwards"),
         o("Still hands stop the ball quickly, so the average force is smaller.",
           why="A shorter time doesn't mean less force. The same change in momentum in a shorter time needs a larger force.", sup="Holding her hands still"),
         o("The ball's change in momentum is the same, so the force is the same.",
           why="Force also depends on the time: F = change in momentum ÷ time. A longer time means a smaller force.", sup="Both give the same force")],
        "Moving her hands back makes the catch last longer. The ball's change in momentum is fixed, so a longer time means a lower rate of change of momentum and a smaller force on her hands.",
        ["rate of change of momentum", "change in momentum", "force"], not_with=["S67-12", "S67-19", "S67-28", "S67-29"])

mcq("S67-31", "P1.28", 3,
    "A stunt performer jumps from four different heights and lands on four different surfaces. Which landing gives the smallest average force on her as she stops?",
    [o("Landing at 5 m/s and stopping in 0.50 s", True),
     o("Landing at 2 m/s and stopping in 0.10 s", why="This is the slowest landing, but the stop is quick: 2 ÷ 0.10 = 20, twice the 10 from 5 ÷ 0.50. Compare change in velocity ÷ time."),
     o("Landing at 9 m/s and stopping in 0.60 s", why="This stop takes longest, but the speed is high: 9 ÷ 0.60 = 15, more than the 10 from 5 ÷ 0.50. Compare change in velocity ÷ time."),
     o("Landing at 3 m/s and stopping in 0.12 s", why="3 ÷ 0.12 = 25, the largest of all. Her mass is the same each time, so compare change in velocity ÷ time: 5 ÷ 0.50 gives 10, the smallest.")],
    "Her mass is the same every time, so the force is proportional to change in velocity ÷ time.\nLanding at 2 m/s: 2 ÷ 0.10 = 20\nLanding at 5 m/s: 5 ÷ 0.50 = 10\nLanding at 9 m/s: 9 ÷ 0.60 = 15\nLanding at 3 m/s: 3 ÷ 0.12 = 25\n The smallest is 5 m/s stopped in 0.50 s. Neither the slowest landing nor the longest stop alone decides it.",
    ["force", "change in momentum", "rate of change of momentum"])


# =====================================================================
# S68 Newton's third law (P1.29)
# =====================================================================

typed("S68-22", "P1.29", 2,
      "An alpha particle moves towards a gold nucleus and is repelled. The nucleus pushes the alpha particle to the left. In which direction does the alpha particle push the nucleus?",
      "A direction",
      ["right not left", "to the right not the left", "to the right not left", "right", "to the right", "rightwards", "towards the right", "the right", "right hand side", "to the right hand side", "rightward",
       "away from the alpha particle", "to the right away from the alpha particle", "right, away from the alpha particle",
       "right not left", "right, not left", "to the right, not the left", "to the right not left", "away from alpha", "away from the alpha",
       "right with the same size force", "to the right, the same size", "to the right with the same size force"],
      ["left", "to the left", "leftwards", "towards the left", "the same direction", "same direction", "same way", "opposite", "the opposite direction",
       "opposite direction", "opposite way", "east", "west", "forwards", "backwards", "south", "north", "down", "up", "below", "towards the alpha particle",
       "towards the nucleus", "away", "none", "it doesnt", "no direction", "right angles", "at right angles", "right angle", "at a right angle"],
      ["right, not left", "right", "Right", "to the right", "rigth", "To the right.", "rightwards", "towards the right", "to the right, away from the alpha particle",
       "right, the opposite way to the nucleus's push", "away from the alpha particle", "to the rihgt", "right with the same size force",
       "to the right, the same size", "right not left", "away from alpha", "away from the alpha", "right, away from alpha"],
      ["left", "to the left", "same direction", "opposite", "east", "south", "towards the alpha particle", "away", "it doesn't push the nucleus", "not right",
       "at right angles", "right angle", "upwards at a right angle", "towards alpha"],
      "Third-law forces are equal in size and opposite in direction. The nucleus pushes the alpha particle to the left, so the alpha particle pushes the nucleus to the right.",
      ["Newton's third law", "direction"],
      rw={"left": "That is the direction of the nucleus's push on the alpha particle. The partner force is opposite: to the right.",
          "to the left": "That is the direction of the nucleus's push on the alpha particle. The partner force is opposite: to the right.",
          "leftwards": "That is the direction of the nucleus's push. The partner force is opposite: to the right.",
          "towards the left": "That is the direction of the nucleus's push. The partner force is opposite: to the right.",
          "the same direction": "Third-law partners act in opposite directions: to the right.",
          "same direction": "Third-law partners act in opposite directions: to the right.",
          "same way": "Third-law partners act in opposite directions: to the right.",
          "opposite": "True, but name the direction: to the right.",
          "the opposite direction": "True, but name the direction: to the right.",
          "opposite direction": "True, but name the direction: to the right.",
          "opposite way": "True, but name the direction: to the right.",
          "east": "Use left, right, up or down: to the right.",
          "west": "Use left, right, up or down. The partner is opposite to 'left': to the right.",
          "forwards": "Use left, right, up or down: to the right.",
          "backwards": "Use left, right, up or down: to the right.",
          "south": "Use left, right, up or down: to the right.",
          "north": "Use left, right, up or down: to the right.",
          "down": "The forces act along the line joining the two particles: left and right. The partner is to the right.",
          "up": "The forces act along the line joining the two particles: left and right. The partner is to the right.",
          "below": "Use left, right, up or down. The partner is to the right.",
          "towards the alpha particle": "The two repel, so the push on the nucleus is away from the alpha particle: to the right.",
          "towards the nucleus": "That is a push on the nucleus towards itself, which makes no sense. The push on the nucleus is to the right.",
          "away": "Say which way: to the right.",
          "none": "By Newton's third law the alpha particle must push back on the nucleus: to the right.",
          "it doesnt": "By Newton's third law the alpha particle must push back on the nucleus: to the right.",
          "no direction": "Every force has a direction. The partner force is to the right.",
          "right angles": "The partner force acts along the same line, the opposite way: to the right.",
          "at right angles": "The partner force acts along the same line, the opposite way: to the right.",
          "right angle": "The partner force acts along the same line, the opposite way: to the right.",
          "at a right angle": "The partner force acts along the same line, the opposite way: to the right."},
      accept_if=[["right"], ["away", "alpha"]],
      reject_words=["left", "not", "doesnt", "towards", "angle", "angles", "up", "upwards", "down", "downwards",
                    "light", "night", "fight", "sight", "tight", "might", "bright"],
      not_with=["S68-02", "S68-12", "S68-62"], model="to the right")

_S68_SZ = "Third-law partners are always equal in size, whatever the sizes, masses or motion of the two bodies."
cols("S68-23", "P1.29", 2, "{desc} By Newton's third law, this force has a partner force. Choose one answer in each column.",
     [("The body the partner force acts on", [o("{A}", True),
                                              o("{B}", why="{B} is the body the first force acts on. The partner acts on the other body in the pair: {Al}."),
                                              o("Both {Al} and {Bl}", why="Each force in a third-law pair acts on one body only. The first force acts on {Bl}, so its partner acts on {Al}.")]),
      ("The direction of the partner force", [o("{d1}", True),
                                              o("{d2}", why="{w2}")]),
      ("The size of the partner force", [o("Equal to the first force", True),
                                         o("Smaller than the first force", why=_S68_SZ),
                                         o("Larger than the first force", why=_S68_SZ)])],
     "The partner of 'A acts on B' is 'B acts on A': equal in size, opposite in direction, and the same type of force.",
     ["Newton's third law", "direction"],
     variants=[
         {"desc": "The Earth pulls the Moon towards the Earth with a gravitational force.", "A": "The Earth", "B": "The Moon",
          "Al": "the Earth", "Bl": "the Moon", "d1": "Towards the Moon", "d2": "Towards the Earth",
          "w2": "That is the direction of the first force. The partner is opposite: the Moon pulls the Earth towards the Moon."},
         {"desc": "A charged balloon attracts a small piece of paper with an electrostatic force.", "A": "The balloon", "B": "The paper",
          "Al": "the balloon", "Bl": "the paper", "d1": "Towards the paper", "d2": "Towards the balloon",
          "w2": "That is the direction of the first force. The partner is opposite: the paper pulls the balloon towards the paper."},
         {"desc": "A car skids. The road pushes the car's tyres backwards with a friction force.", "A": "The road", "B": "The car's tyres",
          "Al": "the road", "Bl": "the tyres", "d1": "Forwards", "d2": "Backwards",
          "w2": "That is the direction of the first force. The partner is opposite: the tyres push the road forwards."},
         {"desc": "A tow rope pulls a broken-down car forwards.", "A": "The rope", "B": "The car",
          "Al": "the rope", "Bl": "the car", "d1": "Backwards", "d2": "Forwards",
          "w2": "That is the direction of the first force. The partner is opposite: the car pulls the rope backwards."}])

mcq("S68-24", "P1.29", 3,
    "A person tries to start walking on very smooth ice. Her feet slide and she finds it difficult to speed up forwards. Which explains this?",
    [o("Her feet push the ice backwards with only a tiny force, and the ice pushes her forwards with an equal force.", True),
     o("Her feet push the ice backwards with a large force, but the ice pushes her forwards with a smaller force.",
       why="Third-law forces are always equal in size. If the ice can only push her forwards a little, her feet can only push it back a little."),
     o("Her feet push the ice backwards with only a tiny force, but the ice pushes her forwards with a smaller force.",
       why="Her push is tiny, but third-law forces are always equal in size: the ice pushes her forwards with the same tiny force."),
     o("Her feet push the ice backwards with a large force, and the ice pushes her forwards with an equal force.",
       why="Smooth ice gives too little friction for her feet to push it with a large force. A large forward push from the ice would move her forwards.")],
    "To walk, your feet push the ground backwards and the ground pushes you forwards with an equal force. On smooth ice there is very little friction, so both forces are tiny.",
    ["Newton's third law", "friction"], not_with=["S68-11"])

spot("S68-25", "P1.29", 2, "A hammer hits a nail, pushing it down into a block of wood with a force of 900 N. A student describes the forces.",
     ["The hammer pushes the nail downwards with a force of 900 N.",
      "The lighter nail pushes back on it with less force.",
      "The nail pushes the hammer upwards with a force of less than 900 N.", "This force from the nail slows the hammer down."], 1,
     [o("By Newton's third law, the nail pushes back on the hammer with an equal force.", True),
      o("By Newton's third law, the nail pushes back on the hammer with a larger force.",
        why="The nail does slow the hammer, but that doesn't make its push bigger. Third-law forces are equal in size: 900 N."),
      o("By Newton's third law, the wood pushes back on the nail with an equal force.",
        why="The wood's push on the nail is a different force, on a different body. The partner of the hammer's push on the nail is the nail's push on the hammer."),
      o("By Newton's third law, the wood pushes back on the nail with a larger force.",
        why="That is a force from a different body. The partner of the hammer's push on the nail is the nail's push on the hammer, equal in size: 900 N.")],
     "Third-law forces are equal in size, whatever the masses. The hammer pushes the nail down with 900 N, so the nail pushes the hammer up with 900 N. That upward force is what slows the hammer down.",
     ["Newton's third law", "direction"], carried=[2], not_with=["S68-62"])

mcq("S68-26", "P1.29", 1, "Which of these is an example of Newton's third law?",
    [o("A rocket pushes exhaust gases backwards and the gases push the rocket forwards.", True),
     o("A skydiver falls at a steady speed: air resistance pushes her up and her weight pulls her down.",
       why="Those two forces are equal and opposite, but they both act on the skydiver: they are balanced forces, not a third-law pair."),
     o("A heavy trolley needs a larger force than a light one for the same acceleration.",
       why="That is about force, mass and acceleration on one body (F = m × a). The third law is about two bodies acting on each other."),
     o("A book stays still on a table: its weight pulls it down and the table pushes it up.",
       why="Both forces act on the book, so they are balanced forces, not a third-law pair. The partner of the table's push on the book is the book's push on the table.")],
    "The rocket and the exhaust gases exert equal and opposite forces on each other: a third-law pair acting on two different bodies.",
    ["Newton's third law"], not_with=["S68-29"])

twotier("S68-27", "P1.29", 2,
        "A moving trolley rolls along a smooth track into a trolley at rest. During the collision, the moving trolley pushes the other one forwards with a force of 12 N.",
        "What happens to the moving trolley during the collision?",
        [o("It slows down", True),
         o("It keeps the same speed", why="The other trolley pushes back on it with 12 N, so there is a resultant force on it, against its motion."),
         o("It speeds up", why="The other trolley's push on it is opposite to its own push: backwards, so it slows down.")],
        "Why?",
        [o("The other trolley pushes it backwards with a force of 12 N.", True, sup="It slows down"),
         o("It passes 12 N of its force on to the other trolley, so it has less force left.",
           why="A force isn't something a body has and hands over. It slows down because the other trolley pushes it backwards with 12 N.", sup="It slows down"),
         o("The other trolley pushes it backwards, and this cancels its own force of 12 N.",
           why="The two forces act on different trolleys, so they can't cancel. The 12 N backwards is the only force along the track on the moving trolley, so it slows down.", sup="It keeps the same speed"),
         o("The other trolley pushes it forwards with a force of 12 N.",
           why="The partner force is opposite to its push on the other trolley. It pushes forwards, so it is pushed backwards.", sup="It speeds up")],
        "The moving trolley pushes the other forwards with 12 N, so the other pushes it backwards with 12 N. That backward force slows it down while the other trolley speeds up.",
        ["Newton's third law", "resultant force"])

typed("S68-28", "P1.29", 2,
      "A boy on roller skates stands next to a wall. He pushes on the wall with his hands and rolls away from it. Which object exerts the force on him that makes him move away?",
      "One or two words",
      ["the wall pushes the boy", "the wall pushes against his hands", "the wall exerts a force on the boy", "the wall", "wall", "the wall's push", "the wall pushing on him", "the wall pushes him", "force from the wall", "push from the wall",
       "reaction from the wall", "the wall pushes on his hands", "the wall pushing on his hands", "the wall's reaction force", "the brick wall",
       "the force of the wall on him", "the wall's force on him", "the wall pushes back on his hands", "the wall pushing back on his hands", "the wall pushes his hands",
       "the wall pushes the boy", "the wall pushes the boy back", "wall pushes boy", "the wall pushing the boy", "the wall pushes back on the boy",
       "the wall pushes on the boy", "the wall pushes against the boy", "the wall pushes him back", "the wall pushes back on him", "wall pushes him",
       "the wall he pushed", "the wall that he pushes", "the wall he pushes", "the wall that he pushed", "the wall, which he pushes",
       "the wall he pushes on", "the wall pushing back on the boy", "the wall pushes the boy away", "the wall pushes him away"],
      ["the push on the wall", "the boy", "boy", "him", "himself", "he does", "his hands", "hands", "his arms", "his push", "the skates", "skates", "roller skates",
       "the ground", "ground", "the floor", "floor", "friction", "momentum", "his muscles", "gravity", "the earth",
       "the boy pushes the wall", "he pushes the wall", "his hands on the wall", "his hands push the wall", "his push on the wall"],
      ["the wall", "Wall", "the wal", "teh wall", "The wall.", "the wall pushes him", "the wall pushes on his hands", "a push from the wall",
       "the force from the wall", "the wall's reaction force", "the wall pushing back on him", "the wall, by Newton's third law",
       "the wall pushes the boy", "the wall pushes the boy back", "wall pushes boy", "the wall he pushed", "the wall that he pushes"],
      ["the push on the wall", "the boy", "himself", "his hands", "his push", "the skates", "the ground", "friction", "momentum", "gravity",
       "the boy pushes the wall", "he pushes the wall", "his hands on the wall"],
      "He pushes the wall, so the wall pushes him back with an equal and opposite force. That push from the wall acts on him and moves him away.",
      ["Newton's third law", "force"],
      rw={"the boy": "His push acts on the wall, not on himself. The force on him comes from the wall pushing back.",
          "boy": "His push acts on the wall, not on himself. The force on him comes from the wall pushing back.",
          "him": "A body can't push itself along. The force on him comes from the wall pushing back.",
          "himself": "A body can't push itself along. The force on him comes from the wall pushing back.",
          "he does": "His push acts on the wall, not on himself. The wall pushes back on him.",
          "his hands": "His hands push the wall. The force on him is the wall pushing back on his hands.",
          "hands": "His hands push the wall. The force on him is the wall pushing back.",
          "his arms": "His arms push the wall. The force on him is the wall pushing back.",
          "his push": "His push acts on the wall. The force on him is the wall's push back.",
          "the skates": "The skates let him roll easily, but they don't push him away. The wall does.",
          "skates": "The skates let him roll easily, but they don't push him away. The wall does.",
          "roller skates": "The skates let him roll easily, but they don't push him away. The wall does.",
          "the ground": "The ground doesn't push him sideways here: he rolls on skates. The wall pushes him.",
          "ground": "The ground doesn't push him sideways here: he rolls on skates. The wall pushes him.",
          "the floor": "The floor doesn't push him sideways here: he rolls on skates. The wall pushes him.",
          "floor": "The floor doesn't push him sideways here: he rolls on skates. The wall pushes him.",
          "friction": "Friction from the floor would slow him down, not push him away. The wall pushes him.",
          "momentum": "Momentum isn't a force. The force on him is the wall's push.",
          "his muscles": "His muscles push his hands against the wall. The force on him comes from the wall pushing back.",
          "gravity": "His weight acts down, not away from the wall. The wall pushes him.",
          "the earth": "The Earth pulls him down, not away from the wall. The wall pushes him.",
          "the boy pushes the wall": "That force acts on the wall. The force on him is the wall pushing back.",
          "he pushes the wall": "That force acts on the wall. The force on him is the wall pushing back.",
          "his hands on the wall": "His hands push the wall. The force on him is the wall pushing back on his hands.",
          "his hands push the wall": "That force acts on the wall. The force on him is the wall pushing back on his hands.",
          "his push on the wall": "That force acts on the wall. The force on him is the wall pushing back."},
      accept_if=[["wall"]], reject_words=["he", "his", "himself", "not", "friction", "ground", "floor", "boy", "skates", "ball", "hall", "walk", "well", "mall"],
      not_with=["S68-11", "S68-08"], model="the wall")

twotier("S68-29", "P1.29", 3,
        "A rocket is far out in space, where there is no air. Its engine fires, pushing hot exhaust gas out of the back.",
        "Can the rocket speed up?",
        [o("Yes", True),
         o("No", why="The rocket doesn't need air. It pushes on the exhaust gas, and the gas pushes back on it."),
         o("Only very slowly", why="The gas pushes the rocket forwards with a force equal to the rocket's push on the gas, air or no air. With no air resistance, the rocket speeds up at least as well as in air.")],
        "Why?",
        [o("As the rocket pushes the gas backwards, the gas pushes the rocket forwards.", True, sup="Yes"),
         o("There is no air behind the rocket for the exhaust gas to push against.",
           why="The rocket pushes on its own exhaust gas, not on the air. The gas pushes back on the rocket, air or no air.", sup="No"),
         o("The rocket pushes the gas backwards, but the gas can't push back without air.",
           why="Every force has a partner, air or no air. The partner of the rocket's push on the gas is the gas's push on the rocket, forwards.", sup="No"),
         o("With no air to push against, the engine's push has much less effect.",
           why="The engine never pushed on the air. It pushes on the gas, and the gas pushes the rocket forwards with an equal force.", sup="Only very slowly")],
        "The rocket pushes exhaust gas backwards, so by Newton's third law the gas pushes the rocket forwards with an equal force. No air is needed.",
        ["Newton's third law", "force"], not_with=["S68-11"])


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


_wk("S11-24",
    "Stopping distance is the thinking distance plus the braking distance.\n{s} = thinking distance + {b}\nThinking distance = {s} − {b}\nThinking distance = {th} m\n"
    "Thinking distance is speed × reaction time.\n{th} = {v} × reaction time\nReaction time = {th} ÷ {v}\nReaction time = {xA} s",
    lambda v: {"th": _nf(_r(v["sn"] - v["b"]))})

_wk("S11-32",
    "With the same reaction time, the thinking distance is proportional to the speed. Find the reaction time first.\n"
    "Thinking distance is speed × reaction time.\n{d1s} = {v1} × reaction time\nReaction time = {d1s} ÷ {v1}\nReaction time = {rt} s\n"
    "At the new speed:\nThinking distance is speed × reaction time.\nThinking distance = {v2} × {rt}\nThinking distance = {xA} m",
    lambda v: {"d1s": _nf(v["d1"]), "rt": _wn(v["d1"] / v["v1"])})

_S67_22 = "F = (mv − mu) ÷ t\n{FN} = (mv − mu) ÷ {tsec}\nmv − mu = {FN} × {tsec}\nmv − mu = {xA} kg m/s"
_wk("S67-22", {"a": _S67_22, "b": "{Fs} is {FN} N.\n" + _S67_22, "c": "{ts} is {tsec} s.\n" + _S67_22},
    lambda v: {"FN": _nf(v["F"]), "tsec": _nf(v["t"])})

_wk("S67-24",
    "First the change in momentum. The braking force slows it down, so the momentum decreases: use the size of the change.\n"
    "Force = change in momentum ÷ time\n{Fs} = change ÷ {ts_}\n"
    "Change = {Fs} × {ts_}\nChange = {dp} kg m/s\n"
    "The change in momentum is the mass × the change in velocity, and here that is a fall in speed.\n"
    "{dp} = {ms} × fall in speed\nFall in speed = {dp} ÷ {ms}\nFall in speed = {dv} m/s\nFinal speed = {u} − {dv}\nFinal speed = {xA} m/s",
    lambda v: {"ts_": _nf(v["t"]), "dp": _wn(v["F"] * v["t"]), "dv": _wn(v["F"] * v["t"] / v["m"])})

_wk("S67-29",
    "The change in momentum is the same both ways (same speed to rest). F = change in momentum ÷ time, so a time that is n times longer gives a force n times smaller.\n"
    "Number of times smaller = {t2s} ÷ {t1s}\nNumber of times smaller = {xA}",
    lambda v: {"t1s": _nf(v["t1"]), "t2s": _nf(v["t2"])})

# Graph items that also calculate: the reading, then the working.
_wk("S11-26",
    "Read the graph: the brakes come on at {ths} m (the thinking distance), and the line goes flat at {tots} m (the stopping distance).\n"
    "Braking distance = {tots} − {ths}\nBraking distance = {xA} m",
    lambda v: {"ths": _nf(v["th"]), "tots": _nf(v["tot"])})

_wk("S11-30",
    "The thinking distance is the same on both roads, so the whole difference is extra braking distance. Read both lines at {s} m/s: {dds} m on the dry road and {ws} m on the wet road.\n"
    "Extra braking distance = {ws} − {dds}\nExtra braking distance = {xA} m",
    lambda v: {"dds": _nf(v["dd"]), "ws": _nf(v["w"])})
