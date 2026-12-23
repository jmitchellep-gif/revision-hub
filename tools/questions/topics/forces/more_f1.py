# More Star check families for S3 (Distance-time graphs, P1.3), S7 (Resultant force, P1.15),
# S8 (Force, mass and acceleration, P1.17) and S9 (Weight and gravitational field strength, P1.18).
# Added 22 Dec so the 10 + 5 + 5 Star checks never repeat a family. Existing items: s1_s3.py and s7_s9.py.
# Original questions; distractors from the examiner reports (/tmp/inputs/t1/misconceptions.md). Rules: data/questions/README.md.
# Exec'd by build_topic.py with the qlib helpers. Equations are never recalled (John, 16 Dec): students have the equation sheet.
import math as _math
import sys as _sys

_PART = "--only" in _sys.argv   # part build: the existing items are not loaded, so links to them are left out


def _nw(*ids):
    """not_with links to existing items (dropped in a part build, where those items aren't loaded)."""
    return [] if _PART else list(ids)


def _r(x):
    return round(x, 9)


def _nf(x):
    """12000 -> '12 000', 2.50 -> '2.5'."""
    s = ("%.6f" % x).rstrip("0").rstrip(".")
    i, _, d = s.partition(".")
    if len(i) >= 5:
        i = i[:-3] + " " + i[-3:]
    return i + ("." + d if d else "")


def _G(pts, xm, xs, ym, ys, xl="time in s", yl="distance in m", label=None, pts2=None, label2=None):
    lines = [dict(pts=pts, label=label)] if label else [dict(pts=pts)]
    if pts2:
        lines.append(dict(pts=pts2, label=label2))
    return dict(kind="line", xlabel=xl, ylabel=yl, xmax=xm, xstep=xs, ymax=ym, ystep=ys, lines=lines)


# =====================================================================
# S3 Distance-time graphs (P1.3: plot and explain distance-time graphs)
# =====================================================================

# ---- plotting: choosing a scale ----
v = []
for top, key, big, short, odd in [(340, 50, 100, 25, 35), (170, 20, 50, 10, 17), (680, 100, 200, 50, 70), (85, 10, 20, 5, 9)]:
    v.append({"top": top, "k": key, "big": big, "short": short, "odd": odd, "kt": key * 10, "bt": big * 10, "st": short * 10, "ot": odd * 10})
mcq("S3-27", "P1.3", 2,
    "A student's distances go from 0 m up to {top} m. The distance axis on her graph paper is 10 large squares long. Which scale should she use for the distance axis?",
    [o("1 large square = {k} m", True),
     o("1 large square = {big} m", why="It is easy to read, but the axis would go up to {bt} m, so the points would use less than half of it. Choose a scale that spreads the points over more than half the axis."),
     o("1 large square = {short} m", why="10 squares would only reach {st} m, so the points up to {top} m would not fit on the graph."),
     o("1 large square = {odd} m", why="It fits, but {odd} m per square is an awkward scale: points between the lines are hard to plot and read. Use steps such as 10, 20 or 50.")],
    "Choose a scale that is easy to read (steps such as 1, 2, 5 or 10 times a power of ten) and spreads the points over more than half of each axis.",
    ["distance-time graph", "scale"], variants=v)

# ---- a line sloping down: moving back towards the start ----
mcq("S3-28", "P1.3", 2,
    "A woman walks along a straight road away from her home and back. The graph shows her distance from home. What is she doing between 60 s and 100 s?",
    [o("Walking back towards home at a steady speed", True),
     o("Walking back towards home and slowing down", why="The line is straight, so the size of its gradient, the speed, doesn't change. Slowing down would show as a curve getting less steep."),
     o("Walking away from home and slowing down", why="Her distance from home is falling, so she is coming back. A line sloping down doesn't mean slowing down."),
     o("Walking away from home at a steady speed", why="Her distance from home falls to 0 m, so she is walking back towards home, not away from it.")],
    "A line sloping down means her distance from home is falling: she is heading back. A straight line means a steady speed (here 60 m in 40 s = 1.5 m/s).",
    ["distance-time graph", "gradient", "speed"], not_with=_nw("S3-23"),
    graph=_G([[0, 0], [40, 60], [60, 60], [100, 0]], 100, 10, 80, 10, yl="distance from home in m"))

# ---- zero speed where the gradient is zero, including the start (examiners: the start was most often missed) ----
_pts = [[t / 10, round(10 * (1 - _math.cos(_math.pi * t / 15)), 2)] for t in range(51)]
multi("S3-29", "P1.3", 3,
      "A trolley is pulled back against a spring and let go. It moves back and forth along a straight track. The graph shows its distance from where it was let go. At which times is its speed zero? Choose all that apply.",
      [o("0 s", True),
       o("1 s", why="At 1 s the line is steep, sloping up, so the trolley is moving quickly away from where it was let go."),
       o("1.5 s", True),
       o("3 s", True),
       o("4 s", why="At 4 s the line is steep, sloping up again, so the trolley is moving quickly."),
       o("5 s", why="The graph stops at 5 s, but the trolley doesn't: the line is still steep there. Zero speed needs the line to be flat.")],
      "Speed is the size of the gradient. It is zero wherever the line is flat for an instant: at the start, when it is let go, at the turning point at 1.5 s and when it gets back to the start at 3 s.",
      ["gradient", "speed", "distance-time graph", "stationary"],
      graph=_G(_pts, 5, 1, 25, 5, yl="distance from release point in cm"))

# ---- from a table of results to the shape of the graph ----
_SH = {"st": "A straight line sloping upwards", "up": "A curve that gets more steep", "dn": "A curve that gets less steep",
       "down": "A straight line sloping downwards"}
_SW = {"st": "A straight line needs the same distance every second. Here the distance gained each second {pat}.",
       "up": "A curve that gets steeper needs the distance gained each second to grow. Here it {pat}.",
       "dn": "A curve that gets less steep needs the distance gained each second to shrink. Here it {pat}."}
v = []
for what, ds, key in [("A ball rolls down a slope from rest.", [0, 1, 4, 9, 16], "up"),
                      ("A sledge slides across flat snow.", [0, 7, 12, 15, 16], "dn"),
                      ("A toy train runs along a track.", [0, 3, 6, 9, 12], "st"),
                      ("A car pulls away from a junction.", [0, 2, 8, 18, 32], "up"),
                      ("A puck slides across ice.", [0, 9, 16, 21, 24], "dn"),
                      ("A cyclist rides along a flat road.", [0, 6, 12, 18, 24], "st")]:
    gains = [b - a for a, b in zip(ds, ds[1:])]
    pat = ("is the same, %d m" % gains[0]) if len(set(gains)) == 1 else ("goes " + ", ".join(str(g) for g in gains[:-1]) + " then %d m" % gains[-1])
    others = [k for k in ("st", "up", "dn") if k != key]
    v.append({"what": what, "d": ", ".join("%d s: %d m" % (t, d) for t, d in enumerate(ds)), "k": _SH[key], "a": _SH[others[0]], "b": _SH[others[1]],
              "aw": _SW[others[0]].format(pat=pat), "bw": _SW[others[1]].format(pat=pat), "c": _SH["down"],
              "cw": "The distance travelled never falls, so the line can't slope down. " + {"st": "The same distance every second gives a straight line sloping up.", "up": "The distance gained each second grows, so the line is a curve getting steeper.", "dn": "Slowing down shows as a curve that gets less steep, still rising."}[key]})
mcq("S3-30", "P1.3", 2,
    "{what} A student records the distance it has travelled every second. Her results are {d}. What shape will her distance-time graph have?",
    [o("{k}", True), o("{a}", why="{aw}"), o("{b}", why="{bw}"), o("{c}", why="{cw}")],
    "Look at the distance gained each second. The same each time: a straight line (constant speed). Growing: a curve getting steeper (speeding up). Shrinking: a curve getting less steep (slowing down).",
    ["distance-time graph", "gradient", "speed"], variants=v, not_with=["S3-02", "S3-09", "S3-13", "S3-18"])

# ---- explain: a straight line is a constant speed, even though the distance keeps rising ----
twotier("S3-31", "P1.3", 2,
        "A student looks at the distance-time graph of a lorry. The line is straight and slopes upwards.",
        "What is the lorry's speed doing?",
        [o("It is constant", True),
         o("It is increasing", why="The line is straight, so its gradient, the speed, stays the same. Speeding up would show as a line getting steeper."),
         o("It is decreasing", why="Slowing down would show as a line getting less steep. This line is straight, so the speed is constant.")],
        "Why?",
        [o("The gradient of the line stays the same.", True, sup="It is constant"),
         o("A positive gradient shows that it is speeding up.", why="That is how a velocity-time graph works. On a distance-time graph the gradient is the speed, so a steady positive gradient is a steady speed.", sup="It is increasing"),
         o("Each second it covers more distance than the second before.", why="Not on a straight line: it covers the same distance every second.", sup="It is increasing"),
         o("The line shows the lorry climbing a hill.", why="A distance-time graph is not a picture of the road. The line slopes up because the distance increases; its gradient is the speed.", sup="It is decreasing")],
        "Speed is the gradient of a distance-time graph. A straight line has the same gradient all the way, so the speed is constant, even though the distance keeps rising.",
        ["gradient", "speed", "distance-time graph"], not_with=_nw("S3-62", "S3-02", "S3-23", "S3-10"))

# ---- two lines: the gap between them is the distance apart ----
v = []
for A, B, T in [(10, 6, 30), (7, 3, 30), (9, 4, 20), (10, 4, 20), (8, 3, 30), (9, 5, 30)]:
    v.append({"A": A, "B": B, "T": T, "yA": A * 40, "yB": B * 40, "dA": A * T, "dB": B * T, "answer": (A - B) * T})
numeric("S3-32", "P1.3", 2,
        "Two cars, A and B, leave the same junction at the same time and drive in the same direction along a straight road. The graph shows their journeys. How far apart are the cars after {T} s?",
        "m", v,
        "Read each car's distance at that time and subtract: the vertical gap between the lines is how far apart the cars are.",
        ["distance-time graph", "distance"], tol=dict(abs=10), wrong_from=["dA", "dB", "dA+dB"],
        graph=_G([[0, 0], [40, "{yA}"]], 40, 10, 400, 50, label="A", pts2=[[0, 0], [40, "{yB}"]], label2="B"))

# ---- plotting experimental results: a line of best fit ----
spot("S3-33", "P1.3", 2,
     "A student lets a trolley go from rest at the top of a ramp and measures how far it has rolled at different times. She describes how she will plot her results.",
     ["I put time on the horizontal axis and distance on the vertical axis.",
      "I label each axis with the quantity and its unit.",
      "I mark each point with a small, neat cross.",
      "I join each point to the next one with a ruler."], 3,
     [o("I draw one smooth curve of best fit near the points.", True),
      o("I draw one straight line of best fit near the points.", why="The trolley speeds up down the ramp, so the points lie on a curve that gets steeper. A straight line won't fit them: draw a smooth curve of best fit."),
      o("I draw one smooth curve passing through every point.", why="Measured results scatter a little, so the line needn't pass through every point. Draw one smooth curve of best fit near the points."),
      o("I draw one straight line passing through every point.", why="Points that curve can't all lie on one straight line, and measured results scatter a little. Draw one smooth curve of best fit near the points.")],
     "Plotted results need one line of best fit following the pattern of the points. The trolley speeds up, so the pattern is a curve getting steeper: draw a smooth curve of best fit. Joining point to point with straight pieces is not a line of best fit.",
     ["line of best fit", "distance-time graph"])

# ---- parallel lines: same speed, whatever the gap ----
twotier("S3-34", "P1.3", 2,
        "The graph shows two trains, A and B, on parallel tracks. Both distances are measured from the same signal post.",
        "Which train is moving faster?",
        [o("Neither is faster", True),
         o("Train A is faster", why="A is further from the signal post, but it is not moving faster: both lines rise 200 m in 40 s, so both speeds are 5 m/s."),
         o("Train B is faster", why="B never catches up: the gap stays 50 m all the way. Both lines rise 200 m in 40 s, so both speeds are 5 m/s.")],
        "How does the graph show this?",
        [o("Their lines have the same gradient.", True, sup="Neither is faster"),
         o("A's line is higher up the graph.", why="Higher up means further from the signal post, not faster. Speed is the gradient, and the gradients are the same.", sup="Train A is faster"),
         o("A's line reaches a greater distance.", why="A started further along. Both lines rise by the same 200 m in 40 s: the same gradient, the same speed.", sup="Train A is faster"),
         o("B's line starts lower down the graph.", why="Starting lower means B started nearer the signal post, not that it goes faster. The gap stays 50 m: both lines have the same gradient.", sup="Train B is faster")],
        "Speed is the gradient of a distance-time graph, not how high the line is. Parallel lines have the same gradient: the same speed.",
        ["gradient", "speed", "distance-time graph"],
        graph=_G([[0, 50], [40, 250]], 40, 10, 300, 50, yl="distance from the signal post in m", label="A", pts2=[[0, 0], [40, 200]], label2="B"))

# ---- what one reading means (a point is a distance, not a speed) ----
mcq("S3-35", "P1.3", 2,
    "The graph shows a car speeding up from rest. What does the point at 10 s tell you?",
    [o("It has travelled 120 m in the first 10 s.", True),
     o("Its speed at that moment is 12 m/s.", why="120 ÷ 10 = 12 m/s is the average speed over the first 10 s. The car is speeding up, so at 10 s it is going faster than that."),
     o("Its speed at that moment is 120 m/s.", why="120 m is a distance, read off the vertical axis. Speed is the gradient of the line, not a reading."),
     o("It has gone 60 m from the start.", why="The line is at 60 m at about 7 s. Read straight up from 10 s to the line, then across: 120 m.")],
    "A point on a distance-time graph gives the distance travelled by that time: 120 m in the first 10 s. The speed is the gradient.",
    ["distance-time graph", "speed", "gradient"],
    graph=_G([[t, round(1.2 * t * t, 2)] for t in range(11)], 10, 2, 140, 20))

# ---- extend a constant-speed line ----
v = []
for y40, T in [(200, 60), (320, 70), (240, 90), (280, 50), (360, 60), (160, 100)]:
    v.append({"y40": y40, "T": T, "answer": _r(y40 / 40 * T)})
numeric("S3-36", "P1.3", 2,
        "The graph shows the first 40 s of a train's journey. The train carries on at the same speed. What total distance will it have travelled after {T} s?",
        "m", v,
        "The line passes through the origin, so speed = distance at 40 s ÷ 40 s.\nThen put that speed and the whole {T} s into speed = distance ÷ time, and rearrange to find the distance.",
        ["gradient", "speed", "distance-time graph"], wrong_from=["y40", "y40/40*(T-40)", "y40+T"],
        graph=_G([[0, 0], [40, "{y40}"]], 40, 10, 400, 50))
_it = items[-1]
_it["feedback"] = "The line passes through the origin, so speed = distance at 40 s ÷ 40 s.\nThen put that speed and the whole time from the start into speed = distance ÷ time, and rearrange to find the distance."


# =====================================================================
# S7 Resultant force (P1.15: calculate the resultant force of forces that act along a line)
# =====================================================================

cols("S7-22", "P1.15", 2,
     "Two forces act on a crate along a straight line: 30 N to the right and 50 N to the left. A student adds a third force along the same line so that the three forces balance. Choose one answer in each column.",
     [("Size of the third force", [o("20 N", True),
                                   o("80 N", why="That adds the two forces. They act in opposite directions, so the resultant is 50 − 30 = 20 N, and the third force must cancel just that."),
                                   o("50 N", why="That matches the larger force, but the 30 N already cancels part of it. Only 50 − 30 = 20 N is left over to cancel.")]),
      ("Direction of the third force", [o("To the right", True),
                                        o("To the left", why="The two forces already leave 20 N to the left. Another force to the left would make it bigger, not cancel it."),
                                        o("Either direction", why="Direction matters: forces are vectors. To cancel 20 N to the left, the third force must act to the right.")])],
     "The first two forces give 50 − 30 = 20 N to the left. To balance, the third force must be 20 N to the right, so the resultant is zero.",
     ["resultant force", "balanced forces", "direction"], not_with=["S7-15"])

cols("S7-23", "P1.15", 2,
     "A lift is moving upwards. Its weight is 7500 N. As it nears the top floor, the tension in its cable drops to 6000 N. Ignore any other forces. Choose one answer in each column.",
     [("Resultant force on the lift", [o("1500 N downwards", True),
                                       o("1500 N upwards", why="The weight (down) is now bigger than the tension (up), so the resultant acts downwards."),
                                       o("13 500 N upwards", why="That adds the two forces and gives the direction the lift moves. They act in opposite directions, so subtract: 7500 − 6000 = 1500 N, in the direction of the bigger force, the weight: downwards."),
                                       o("0 N", why="7500 N and 6000 N aren't equal, so they don't balance: 1500 N is left over, downwards.")]),
      ("What the lift does next", [o("Keeps moving up, but slows down", True),
                                   o("Starts to move downwards", why="A downward resultant force slows the lift. It doesn't reverse it at once: the lift keeps moving up, more and more slowly."),
                                   o("Keeps moving up at the same speed", why="A resultant force changes the speed. Here it acts against the motion, so the lift slows down."),
                                   o("Keeps moving up, and speeds up", why="Speeding up upwards needs an upward resultant force. This one acts downwards.")])],
     "Resultant force = 7500 − 6000\n= 1500 N downwards, against the motion\nThe lift keeps moving up, but slows down as it nears the top floor.",
     ["resultant force", "weight", "tension"])

v = []
for U, W in [(26000, 25600), (31500, 30800), (24800, 24350), (28000, 27200), (35500, 35000), (22600, 22150)]:
    v.append({"U": U, "W": W, "Us": _nf(U), "Ws": _nf(W), "answer": U - W})
numeric("S7-24", "P1.15", 2,
        "A hot-air balloon rises at a constant speed. The upthrust on it is {Us} N and its weight is {Ws} N. The only other force on it is air resistance. What is the size of the air resistance?",
        "N", v,
        "Constant speed means the resultant force is zero. The balloon is rising, so air resistance acts downwards with the weight: upthrust = weight + air resistance.",
        ["resultant force", "balanced forces", "upthrust"], wrong_from=["U+W", "U", "W"])

multi("S7-25", "P1.15", 2,
      "In which of these is the resultant force on the object zero? Choose all that apply.",
      [o("A book lying still on a table", True),
       o("A plane cruising level, in a straight line, at 250 m/s", True),
       o("A skydiver falling vertically at a steady speed", True),
       o("A ball at the very top of its flight, after being thrown straight up", why="It is still for an instant, but its weight still acts and nothing balances it. The resultant force is its weight, downwards."),
       o("A car slowing down as it approaches a red light", why="The car is slowing down, so there is a resultant force, acting backwards."),
       o("A bus pulling away from a bus stop", why="The bus is speeding up, so there is a resultant force, acting forwards.")],
      "The resultant force is zero when an object stays at rest or keeps moving at a constant speed in a straight line. Speeding up, slowing down, or being acted on by only one force means there is a resultant.",
      ["resultant force", "balanced forces"], not_with=_nw("S7-04"))

_BACK = ["backwards", "backward", "back", "to the back", "towards the back", "rearwards", "to the rear", "towards the rear", "behind",
         "opposite to its motion", "opposite to the motion", "opposite to the direction of motion", "in the opposite direction to its motion",
         "the opposite direction to its motion", "opposite direction to motion", "against its motion", "against the motion",
         "against the direction of motion", "against the direction it is moving", "opposite to the way it is moving",
         "the opposite way to its motion", "backwards, against the motion", "backwards (opposite to the motion)", "backwards opposite to motion",
         "backwards, not forwards", "backwards not forwards", "backwards and against the motion", "opposite to the forward motion",
         "opposite to forwards"]
_OPP = "Opposite to what? Say opposite to its motion, or backwards."
_FWD = "A forward resultant force would speed the car up. It is slowing down, so the resultant acts backwards."
_MOT = "A resultant in the direction of motion speeds an object up. Slowing down needs it backwards."
_NONE = "The car is slowing down, so there is a resultant force. It acts backwards."
_UPDN = "The weight and the road's push cancel. The resultant force that slows the car acts backwards."
_S726_RW = {"forwards": _FWD, "forward": _FWD, "it acts forwards": _FWD, "in the forward direction": _FWD,
            "forwards and backwards": "It can only act one way. The car is slowing down, so the resultant acts backwards.",
            "backwards and forwards": "It can only act one way. The car is slowing down, so the resultant acts backwards.",
            "both ways": "It can only act one way. The car is slowing down, so the resultant acts backwards.",
            "both directions": "It can only act one way. The car is slowing down, so the resultant acts backwards.",
            "not backwards": "The car is slowing down, so the resultant force acts backwards, against its motion.",
            "it is not backwards": "The car is slowing down, so the resultant force acts backwards, against its motion.",
            "isnt backwards": "The car is slowing down, so the resultant force acts backwards, against its motion.",
            "not against the motion": "The car is slowing down, so the resultant force acts backwards, against its motion.",
            "in the direction of motion": _MOT, "the same direction as its motion": _MOT, "in the direction it is moving": _MOT,
            "in the direction of travel": _MOT, "the same way it is moving": _MOT,
            "downwards": _UPDN, "down": _UPDN, "upwards": "The up and down forces cancel. The resultant force that slows the car acts backwards.",
            "none": _NONE, "zero": _NONE, "no direction": _NONE, "there is no resultant force": _NONE,
            "opposite": _OPP, "opposite direction": _OPP, "the opposite direction": _OPP, "in the opposite direction": _OPP,
            "opposite way": _OPP, "the opposite way": _OPP,
            "back to front": "That describes the car turned round, not a direction. Say backwards, or opposite to its motion."}
typed("S7-26", "P1.15", 2,
      "A car is travelling forwards along a straight, level road. The driver brakes and the car slows down without changing direction. In which direction is the resultant force on the car while it slows down?",
      "A word or a short phrase",
      _BACK,
      list(_S726_RW),
      ["Backwards", "backwords", "backwrds", "back", "towards the back of the car", "opposite to the direction it is moving",
       "against its motion", "the opposite way to how it is moving", "backwards, opposite to its motion", "it acts backwards",
       "against the direction of travel", "opposite to the direction of travel", "to the rear", "backward",
       "opposite to the forward motion", "opposite to forwards", "the opposite direction to forwards", "backwards, not forwards",
       "backwards and against the motion", "opposite to its velocity", "opposite to the direction the car is travelling",
       "opposite to where the car is going", "it acts in the opposite direction to the car", "against its velocity",
       "opposite to the way the car is going", "backwards because it is slowing down", "against the way it moves"],
      ["forwards", "forward", "the same way it is moving", "in the direction of travel", "downwards", "none", "0 N", "zero",
       "it is not backwards", "not against the motion", "forwards and backwards", "in the same direction as the motion",
       "opposite", "opposite direction", "the opposite direction", "opposite way", "back to front", "not backwards",
       "it isn't backwards", "backwards and forwards", "it acts forwards", "forwards, in the direction of motion"],
      "A resultant force against the motion slows an object down. The car slows while moving forwards, so the resultant force acts backwards.",
      ["resultant force", "direction"],
      rw=_S726_RW,
      accept_if=[["backwards"], ["backward"], ["back"], ["rear"], ["rearwards"], ["behind"], ["opposite", "motion"], ["opposite", "moving"],
                 ["opposite", "travel"], ["opposite", "travelling"], ["opposite", "velocity"], ["opposite", "going"], ["opposite", "forwards"],
                 ["opposite", "forward"], ["opposite", "car"], ["against", "motion"], ["against", "moving"], ["against", "travel"],
                 ["against", "travelling"], ["against", "velocity"], ["against", "going"], ["against", "moves"], ["opposite", "moves"]],
      reject_words=["front", "not", "same", "downwards", "upwards", "isnt"],
      not_with=_nw("S7-63", "S7-12"))

multi("S7-27", "P1.15", 2,
      "Two forces act on an object along the same straight line: one of 6 N and one of 4 N. Which of these could be the size of the resultant force? Choose all that apply.",
      [o("2 N", True), o("10 N", True),
       o("0 N", why="Only equal forces in opposite directions cancel. 6 N and 4 N in opposite directions leave 6 − 4 = 2 N."),
       o("6 N", why="The larger force doesn't simply win on its own: the 4 N adds to it (10 N) or takes away from it (2 N).")],
      "Along a line, forces in the same direction add (6 + 4 = 10 N).\nForces in opposite directions subtract (6 − 4 = 2 N).",
      ["resultant force", "direction"])

mcq("S7-28", "P1.15", 2,
    "A student pushes horizontally on a heavy wardrobe with a force of 200 N, but it does not move. What is the friction force from the floor on the wardrobe?",
    [o("200 N, so the resultant force is zero", True),
     o("More than 200 N, so the push can't win", why="If friction were bigger than the push, there would be a resultant force towards her and the wardrobe would slide towards her. Friction only matches the push."),
     o("0 N, as friction only acts on moving things", why="With no friction, the 200 N push would be a resultant force and the wardrobe would move. Friction acts as soon as something tries to slide."),
     o("It depends on its weight, not on the push", why="The maximum friction depends on the surfaces and how hard they press together. Below that, friction just matches the push, so here it is 200 N.")],
    "The wardrobe stays at rest, so the resultant force is zero: friction is equal and opposite to the push, 200 N.",
    ["friction", "resultant force", "balanced forces"])

cols("S7-29", "P1.15", 2,
     "A crane lifts a crate vertically upwards at a constant speed. A student draws a force diagram of the crate. The tension in the cable is an upward arrow 4 cm long. She adds one arrow for the only other force on the crate. Choose one answer in each column.",
     [("Label for the new arrow", [o("Weight", True),
                                   o("Upthrust", why="Upthrust acts upwards. The downward force on the crate is its weight."),
                                   o("Mass", why="Mass, in kg, is not a force. The downward force is the weight, in N.")]),
      ("The new arrow", [o("Downwards, 4 cm long", True),
                         o("Downwards, shorter than 4 cm", why="The crate is rising, but at a constant speed, so the forces balance. The weight arrow must be the same length as the tension arrow."),
                         o("Downwards, longer than 4 cm", why="A bigger weight would give a resultant force downwards and the crate would slow down. At a constant speed the arrows are equal.")])],
     "Constant speed means balanced forces: the weight arrow points down and is the same length as the tension arrow.",
     ["weight", "tension", "balanced forces"])

twotier("S7-30", "P1.15", 3,
        "A lift is moving downwards and speeding up.",
        "How does the tension in the lift's cable compare with the lift's weight?",
        [o("Less than the weight", True),
         o("More than the weight", why="That gives an upward resultant force, which would slow a lift moving down. This lift is speeding up downwards."),
         o("Equal to the weight", why="Equal forces give zero resultant force and a constant speed. This lift is speeding up.")],
        "Why?",
        [o("The resultant force must act downwards.", True, sup="Less than the weight"),
         o("The cable has to hold up the lift as well as move it.", why="Holding the lift up at a steady speed needs tension equal to the weight. Speeding up downwards needs less.", sup="More than the weight"),
         o("It moves down, so the cable pulls harder to control it.", why="Pulling harder than the weight would give an upward resultant and slow the lift. It is speeding up, so the tension is less.", sup="More than the weight"),
         o("The lift is moving, so the forces on it must balance.", why="Balanced forces give a constant speed. Speeding up needs a resultant force.", sup="Equal to the weight")],
        "Speeding up downwards needs a downward resultant force, so the weight (down) must be bigger than the tension (up).",
        ["resultant force", "tension", "weight"])

multi("S7-31", "P1.15", 2,
      "A cyclist pedals with a forward force of 250 N. Air resistance and friction add up to 150 N backwards. Which single change would make the resultant force on the cyclist zero? Choose all that apply.",
      [o("Reduce the forward force by 100 N", True),
       o("Increase the backward force by 100 N", True),
       o("Increase the forward force by 100 N", why="That gives 350 N forwards against 150 N backwards: a 200 N resultant forwards."),
       o("Reduce the backward force by 100 N", why="That gives 250 N forwards against 50 N backwards: a 200 N resultant forwards."),
       o("Reduce the forward force by 150 N", why="That gives 100 N forwards against 150 N backwards: a 50 N resultant backwards."),
       o("Increase the backward force by 150 N", why="That gives 250 N forwards against 300 N backwards: a 50 N resultant backwards.")],
      "The resultant now is 250 − 150 = 100 N forwards. To make it zero, the forward and backward forces must be equal: 150 N and 150 N, or 250 N and 250 N.",
      ["resultant force", "balanced forces"])


# =====================================================================
# S8 Force, mass and acceleration (P1.17: F = m × a)
# =====================================================================

v = []
for F, a, mv in [(6000, 2.5, 1800), (9000, 2, 3800), (3600, 1.2, 2500), (7200, 3, 2000), (5600, 2, 2300), (10000, 2.5, 3200)]:
    v.append({"F": F, "Fs": _nf(F), "a": a, "mv": mv, "answer": _r(F / a - mv)})
numeric("S8-21", "P1.17", 3,
        "A van carries a load. With the load, a resultant force of {Fs} N gives the van an acceleration of {a} m/s². The empty van has a mass of {mv} kg. What is the mass of the load?",
        "kg", v,
        "First the total mass: put the numbers into F = m × a, then divide the force by the acceleration. Then take away the mass of the empty van to leave the load.",
        ["mass", "resultant force", "acceleration"], wrong_from=["F/a", "F/a+mv", "F*a-mv"])

v = []
for m1, a1, m2 in [(2, 3, 6), (4, 1.5, 3), (0.5, 6, 1.5), (1.2, 2, 0.8), (3, 2, 5), (2.5, 4, 4)]:
    v.append({"m1": m1, "a1": a1, "m2": m2, "answer": _r(m1 * a1 / m2)})
numeric("S8-22", "P1.17", 2,
        "A resultant force gives a trolley of mass {m1} kg an acceleration of {a1} m/s². The same resultant force then acts on a trolley of mass {m2} kg. What is its acceleration?",
        "m/s²", v,
        "Find the force first: F = m × a for the first trolley.\nThen put that force and the second trolley's mass into F = m × a, and divide the force by the mass.",
        ["acceleration", "resultant force", "mass"], wrong_from=["a1*m2/m1", "a1", "m1*a1"])

mcq("S8-23", "P1.17", 3,
    "Force = mass × acceleration. Which of these units is the same as one newton?",
    [o("kg m/s²", True),
     o("kg m/s", why="Acceleration is in m/s², not m/s, so kg × m/s² gives kg m/s²."),
     o("kg m²/s²", why="That is the unit of energy (the joule). Force = mass × acceleration, so the unit is kg × m/s², which is kg m/s²."),
     o("kg m²/s", why="That multiplies by an extra metre and divides by only one second. Force is mass × acceleration: kg × m/s² = kg m/s².")],
    "Units follow the equation: force (N) = mass (kg) × acceleration (m/s²).\nSo 1 N = 1 kg m/s².",
    ["newton", "acceleration", "mass"])

cols("S8-24", "P1.17", 2,
     "A cyclist and bike have a total mass of 80 kg. They are moving forwards and slowing down at 2 m/s². Choose one answer in each column.",
     [("Size of the resultant force", [o("160 N", True),
                                       o("40 N", why="That is mass ÷ acceleration. F = m × a, so F is 80 × 2 = 160 N."),
                                       o("800 N", why="That is the weight (80 × 10). The force that changes the speed is F = m × a, so F is 80 × 2 = 160 N.")]),
      ("Direction of the resultant force", [o("Backwards", True),
                                            o("Forwards", why="A forward resultant would speed them up. Slowing down needs a resultant force against the motion."),
                                            o("Downwards", why="Their weight acts downwards, but the ground's push balances it. The resultant force that slows them acts backwards.")])],
     "F = m × a\nF = 80 × 2\nF = 160 N\nThey are slowing down, so the resultant force acts against the motion: backwards.",
     ["resultant force", "acceleration", "deceleration"])

v = []
for Fe, ae, ym, ys in [(4, 8, 10, 2), (3, 2, 5, 1), (3, 5, 5, 1), (6, 3, 5, 1), (5, 2, 5, 1), (4, 10, 10, 2)]:
    v.append({"Fe": Fe, "ae": ae, "ym": ym, "ys": ys, "answer": _r(Fe / ae)})
numeric("S8-25", "P1.17", 3,
        "A student pulls a trolley with different resultant forces and measures its acceleration each time. The graph shows her results. What is the mass of the trolley?",
        "kg", v,
        "Read a point on the line, such as its end. Put the force and the acceleration into F = m × a, then divide the force by the acceleration.",
        ["mass", "resultant force", "acceleration"], wrong_from=["ae/Fe", "Fe*ae"],
        graph=dict(kind="line", xlabel="resultant force in N", ylabel="acceleration in m/s²", xmax=6, xstep=1, ymax="{ym}", ystep="{ys}",
                   lines=[dict(pts=[[0, 0], ["{Fe}", "{ae}"]])]))

v = []
for m, F, h in [(500, 0.25, 10), (1000, 0.5, 5), (600, 0.2, 10), (900, 0.3, 20), (250, 0.1, 25), (800, 0.4, 15)]:
    v.append({"m": m, "F": F, "h": h, "answer": _r(F / m * h * 3600)})
numeric("S8-26", "P1.17", 3,
        "Far from any planet, a space probe of mass {m} kg switches on a small engine that gives a thrust of {F} N. No other forces act on it. By how much does the probe's speed increase in {h} hours?",
        "m/s", v,
        "F = m × a gives a tiny acceleration, but it acts for a long time.\nPut it into a = (v − u) ÷ t, with t in seconds (hours × 3600), and rearrange to find v − u, the change in speed. Even a small force changes the velocity a lot over a long time.",
        ["acceleration", "resultant force", "change in velocity"], wrong_from=["F/m*h", "F/m*h*60", "F/m", "F*m*h*3600"])

v = []
for m, a in [(80, 0.5), (90, 1), (75, 0.4), (60, 1.5), (85, 0.2), (100, 0.8)]:
    v.append({"m": m, "a": a, "answer": _r(m * (10 + a))})
numeric("S8-27", "P1.17", 3,
        "A winch lifts a climber of mass {m} kg (with her kit) straight up. She accelerates upwards at {a} m/s². Take g = 10 N/kg. What tension in the rope is needed?",
        "N", v,
        "The rope must hold up her weight (m × g) and give a resultant force of m × a upwards: tension = weight + m × a.",
        ["resultant force", "tension", "weight"], wrong_from=["m*a", "m*10", "m*10-m*a", "m*a+m"])

multi("S8-28", "P1.17", 2,
      "A go-kart's engine gives the same driving force each time. Which of these changes would give the go-kart a greater acceleration? Choose all that apply.",
      [o("A lighter driver", True),
       o("Smoother wheel bearings, so there is less friction", True),
       o("A heavier engine that gives the same driving force", why="More mass with the same force gives less acceleration: F = m × a."),
       o("A bigger fuel tank, filled right up", why="The extra fuel adds mass, so the same force gives less acceleration."),
       o("Starting from a higher speed", why="Speed isn't in F = m × a. If anything, more air resistance at a higher speed makes the resultant force, and so the acceleration, smaller.")],
      "Resultant force = mass × acceleration. Less mass, or a bigger resultant force (less friction taken away from the driving force), gives a bigger acceleration.",
      ["acceleration", "resultant force", "mass"])

twotier("S8-29", "P1.17", 3,
        "A ball is dropped from a tall building. As it falls faster, the air resistance on it increases. Its mass stays the same.",
        "What happens to the ball's acceleration as it falls?",
        [o("It decreases", True),
         o("It increases", why="The ball speeds up, but its acceleration is set by the resultant force, which gets smaller as air resistance grows."),
         o("It stays the same", why="That would be true with no air resistance. Here the air resistance grows, so the resultant force falls.")],
        "Why?",
        [o("The resultant force on it gets smaller.", True, sup="It decreases"),
         o("Its speed increases, so its acceleration increases.", why="Speed and acceleration are different things. The acceleration depends on the resultant force, which is falling.", sup="It increases"),
         o("Air resistance adds to its weight as it speeds up.", why="Air resistance acts upwards, against the motion, so it takes away from the weight.", sup="It increases"),
         o("Its weight doesn't change, so neither does its acceleration.", why="The acceleration depends on the resultant force: weight − air resistance. That gets smaller.", sup="It stays the same")],
        "Resultant force = weight − air resistance. The air resistance grows, so the resultant force falls.\nWith the same mass, F = m × a means the acceleration falls too.",
        ["resultant force", "acceleration", "air resistance"])

mcq("S8-30", "P1.17", 2,
    "A student investigates how the mass of a trolley affects its acceleration. She adds masses to the trolley and measures its acceleration each time. Which quantity must she keep the same?",
    [o("The resultant force on the trolley", True),
     o("The acceleration of the trolley", why="The acceleration is what she measures: it is meant to change as the mass changes."),
     o("The mass of the trolley", why="The mass is what she changes on purpose. She must keep the resultant force the same."),
     o("The time it takes to travel along the runway", why="That depends on the acceleration, so it changes as she adds mass: she can't keep it the same. Keep the resultant force the same.")],
    "a depends on both F and m. To see the effect of the mass alone, keep the resultant force the same.",
    ["resultant force", "mass", "acceleration"])


# =====================================================================
# S9 Weight and gravitational field strength (P1.18: W = m × g)
# =====================================================================

v = []
for m1, m2 in [(250.0, 248.6), (182.5, 180.3), (304.2, 303.5), (126.8, 124.2), (215.0, 213.8), (98.4, 95.9)]:
    v.append({"m1": m1, "m2": m2, "s1": "%.1f" % m1, "s2": "%.1f" % m2, "answer": _r(round((m1 - m2) * 10, 6))})
numeric("S9-21", "P1.18", 3,
        "A flask stands on a top-pan balance while a gas escapes from it. The reading falls from {s1} g to {s2} g. Take g = 10 N/kg. By how much has the weight of the flask and its contents fallen? Give your answer in mN.",
        "mN", v,
        "Change in mass in kg (g ÷ 1000), then W = m × g gives the change in weight in N. × 1000 for mN.",
        ["weight", "mass", "gravitational field strength"], wrong_from=["(m1-m2)/100", "(m1-m2)*100", "(m1-m2)*10000", "(m1-m2)"])

cols("S9-22", "P1.18", 1, "What does each instrument measure? Choose one answer in each column.",
     [("Newton meter", [o("Weight", True),
                        o("Mass", why="A newton meter is a spring that measures a force, in newtons. Hanging an object from it measures its weight."),
                        o("Gravitational field strength", why="It reads a force in N, so it gives the weight. Divide by the mass to get g.")]),
      ("Top-pan balance", [o("Mass", True),
                           o("Weight", why="A top-pan balance reads in grams or kilograms, the units of mass."),
                           o("Gravitational field strength", why="It reads in grams or kilograms, the units of mass.")])],
     "A newton meter measures weight, a force in N. A balance gives mass, in g or kg.",
     ["weight", "mass", "newton meter"], not_with=_nw("S9-03"))

v = []
for mE, place, g in [(60, "the Moon", 1.6), (40, "the Moon", 1.6), (48, "the Moon", 1.6), (37, "Mars", 3.7), (74, "Mars", 3.7), (55.5, "Mars", 3.7)]:
    v.append({"mE": mE, "place": place, "g": g, "answer": _r(mE * 10 / g)})
numeric("S9-23", "P1.18", 3,
        "On Earth, where g = 10 N/kg, the heaviest crate an astronaut can lift has a mass of {mE} kg. On {place}, where g = {g} N/kg, she can pull upwards with the same largest force. What is the mass of the heaviest crate she can lift there?",
        "kg", v,
        "Her largest force is the weight of the heaviest crate on Earth: W = m × g.\nOn the new world, put that weight and the g there into W = m × g, then divide the weight by g: a bigger mass weighs that much.",
        ["weight", "mass", "gravitational field strength"], wrong_from=["mE", "mE*g/10", "mE*10", "mE*10*g"])

twotier("S9-24", "P1.18", 2,
        "The graph shows how the weight of an object depends on its mass on two planets, A and B.",
        "Which planet has the greater gravitational field strength?",
        [o("Planet A", True),
         o("Planet B", why="B's line reaches a greater weight only because it goes on to a greater mass. For each kilogram, A gives 8 N and B only 4 N."),
         o("Both the same", why="The lines have different gradients. A: 64 ÷ 8 = 8 N/kg. B: 80 ÷ 20 = 4 N/kg.")],
        "How does the graph show this?",
        [o("Its line has a greater gradient.", True, sup="Planet A"),
         o("Its line reaches a greater weight.", why="That depends on how far the line goes. Compare the weight for each kilogram: the gradient.", sup="Planet B"),
         o("Its line goes on to a greater mass.", why="The range of masses tested doesn't set g. The gradient (weight ÷ mass) does.", sup="Planet B"),
         o("Both lines are straight and start at the origin.", why="That shows weight is proportional to mass on each planet, not that g is the same. The gradients differ.", sup="Both the same")],
        "W = m × g, so g is the weight on each kilogram: the gradient of a weight-mass graph.\nA: 64 ÷ 8 = 8 N/kg\nB: 80 ÷ 20 = 4 N/kg",
        ["gravitational field strength", "gradient", "weight"],
        graph=dict(kind="line", xlabel="mass in kg", ylabel="weight in N", xmax=20, xstep=2, ymax=80, ystep=10,
                   lines=[dict(pts=[[0, 0], [8, 64]], label="A"), dict(pts=[[0, 0], [20, 80]], label="B")]))

spot("S9-25", "P1.18", 2, "A car has a mass of 1200 kg. On Earth, g = 10 N/kg. A student calculates its weight in kN.",
     ["W = m × g", "= 1200 × 10", "= 12 000 N", "= 120 kN"], 3,
     [o("= 12 kN", True),
      o("= 1.2 kN", why="1 kN is 1000 N, so divide by 1000: 12 000 ÷ 1000 = 12 kN, not 1.2."),
      o("= 1200 kN", why="That divides by 10. 1 kN is 1000 N, so 12 000 N = 12 kN."),
      o("= 0.012 kN", why="That divides by 1000 twice. 12 000 N ÷ 1000 = 12 kN.")],
     "W = m × g\nW = 1200 × 10\nW = 12 000 N\n1 kN is 1000 N, so the weight is 12 kN.",
     ["weight", "kilonewton"])

v = []
for L, mp in [(8000, 80), (6400, 80), (9000, 75), (5600, 70), (12000, 80), (7200, 90)]:
    v.append({"L": L, "Ls": _nf(L), "mp": mp, "answer": L // (10 * mp)})
    assert L % (10 * mp) == 0
numeric("S9-26", "P1.18", 2,
        "The cable of a small lift can safely carry a load of {Ls} N. Take g = 10 N/kg. Each passenger has a mass of about {mp} kg. What is the largest number of passengers the lift can carry?",
        "passengers", v,
        "The load is a weight, in N. Each passenger weighs m × g, their mass × 10 N.\nNumber = maximum load ÷ weight of one passenger.",
        ["weight", "mass"], wrong_from=["L/mp", "L*10/mp"])

mcq("S9-27", "P1.18", 3,
    "A rock of mass 10 kg is on a planet where g = 4 N/kg. A second rock is on a planet where g = 8 N/kg. The two rocks have the same weight. What is the mass of the second rock?",
    [o("5 kg", True),
     o("20 kg", why="A bigger g means each kilogram weighs more, so a smaller mass gives the same weight: 40 ÷ 8 = 5 kg."),
     o("10 kg", why="The same weight doesn't mean the same mass when g is different. The weight is 10 × 4 = 40 N, and 40 ÷ 8 gives 5 kg."),
     o("40 kg", why="40 N is the weight of each rock. The mass of the second rock is 40 ÷ 8 = 5 kg.")],
    "First rock:\nW = m × g\nW = 10 × 4\nW = 40 N\nSecond rock:\n40 = m × 8\nm = 40 ÷ 8\nm = 5 kg\nTwice the g, half the mass for the same weight.",
    ["weight", "mass", "gravitational field strength"])

mcq("S9-28", "P1.18", 1,
    "A 5.0 kg mass weighs 8.0 N on the Moon. A student writes W = m × g, then 8.0 = 5.0 × g. What should the next line be?",
    [o("g = 8.0 ÷ 5.0", True),
     o("g = 5.0 ÷ 8.0", why="That is upside down. Dividing both sides of 8.0 = 5.0 × g by 5.0 leaves the 8.0 on top."),
     o("g = 8.0 × 5.0", why="g is multiplied by 5.0, so undo it by dividing by 5.0, not by multiplying again. 8.0 N × 5.0 kg would be in N kg, not N/kg.")],
    "Divide both sides by 5.0.\nW = m × g\n8.0 = 5.0 × g\ng = 8.0 ÷ 5.0\ng = 1.6 N/kg\ng is in N/kg: newtons for each kilogram.",
    ["gravitational field strength", "rearranging"])

v = []
for Wb, mw in [(12, 2.5), (8, 4), (15, 6.5), (6, 3.2), (20, 9), (14, 5.5)]:
    v.append({"Wb": Wb, "mw": mw, "answer": _r(Wb + 10 * mw)})
numeric("S9-29", "P1.18", 2,
        "An empty bucket weighs {Wb} N. It is filled with {mw} kg of water. Take g = 10 N/kg. What is the total weight of the bucket and water?",
        "N", v,
        "Change the water's mass into a weight first: W = m × g, with g as 10 N/kg. Only then add it to the bucket's weight: N + N.",
        ["weight", "mass"], wrong_from=["Wb+mw", "(Wb+mw)*10", "Wb*10+mw"])

mcq("S9-30", "P1.18", 2, "Which of these rocks has the greatest weight?",
    [o("A 9 kg rock on Earth, where g = 10 N/kg", True),
     o("A 50 kg rock on the Moon, where g = 1.6 N/kg", why="It has the most mass, but the Moon's g is small: 50 × 1.6 = 80 N, less than the 90 N of the rock on Earth."),
     o("A 3 kg rock on Jupiter, where g = 25 N/kg", why="Jupiter has the biggest g, but this rock has little mass: 3 × 25 = 75 N, less than 90 N."),
     o("A 20 kg rock on Mars, where g = 3.7 N/kg", why="20 × 3.7 = 74 N, less than the 90 N of the rock on Earth.")],
    "Weight depends on both mass and g: W = m × g. Earth 90 N, Moon 80 N, Jupiter 75 N, Mars 74 N.",
    ["weight", "mass", "gravitational field strength"])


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


_wk("S7-24",
    "Constant speed means the resultant force is zero. The balloon is rising, so air resistance acts downwards, with the weight.\n"
    "Upthrust = weight + air resistance\n{Us} = {Ws} + air resistance\nAir resistance = {Us} − {Ws}\nAir resistance = {xA} N")

_wk("S8-21",
    "First the total mass of the van and its load.\nF = m × a\n{Fs} = m × {as_}\nm = {Fs} ÷ {as_}\nm = {mt} kg\n"
    "Take away the mass of the empty van to leave the load.\nMass of load = {mt} − {mvs}\nMass of load = {xA} kg",
    lambda v: {"as_": _nf(v["a"]), "mt": _wn(v["F"] / v["a"]), "mvs": _nf(v["mv"])})

_wk("S8-22",
    "Find the force first, from the first trolley.\nF = m × a\nF = {m1s} × {a1s}\nF = {F1} N\n"
    "The same force acts on the second trolley.\nF = m × a\n{F1} = {m2s} × a\na = {F1} ÷ {m2s}\na = {xA} m/s²",
    lambda v: {"m1s": _nf(v["m1"]), "a1s": _nf(v["a1"]), "m2s": _nf(v["m2"]), "F1": _wn(v["m1"] * v["a1"])})

_wk("S8-26",
    "First the acceleration.\nF = m × a\n{Fs} = {ms} × a\na = {Fs} ÷ {ms}\na = {acc} m/s²\n"
    "The time in seconds: {h} hours is {ts} s.\na = (v − u) ÷ t\n{acc} = (v − u) ÷ {ts}\nv − u = {accb} × {ts}\nv − u = {xA} m/s\n"
    "Even a tiny acceleration changes the speed a lot over a long time.",
    lambda v: {"Fs": _nf(v["F"]), "ms": _nf(v["m"]), "acc": _wn(v["F"] / v["m"]), "accb": _wb(v["F"] / v["m"]), "ts": _nf(v["h"] * 3600)})

_wk("S8-27",
    "The rope must hold up her weight and also give her a resultant force upwards.\nHer weight:\nW = m × g\nW = {ms} × 10\nW = {Wt} N\n"
    "The resultant force:\nF = m × a\nF = {ms} × {as_}\nF = {Fr} N\nTension = weight + resultant force\nTension = {Wt} + {Fr}\nTension = {xA} N",
    lambda v: {"ms": _nf(v["m"]), "as_": _nf(v["a"]), "Wt": _wn(v["m"] * 10), "Fr": _wn(v["m"] * v["a"])})

_wk("S9-21",
    "Change in mass = {s1} − {s2}\nChange in mass = {dg} g\nThat is {dkg} kg: there are 1000 g in 1 kg.\n"
    "W = m × g\nW = {dkg} × 10\nW = {WN} N\nThere are 1000 mN in 1 N.\nChange in weight = {WN} × 1000\nChange in weight = {xA} mN",
    lambda v: {"dg": _nf(round(v["m1"] - v["m2"], 6)), "dkg": _nf(round((v["m1"] - v["m2"]) / 1000, 9)),
               "WN": _nf(round((v["m1"] - v["m2"]) / 100, 9))})

_wk("S9-23",
    "Her largest force is the weight of the heaviest crate she can lift on Earth.\nW = m × g\nW = {mEs} × 10\nW = {WE} N\n"
    "On {place} she can pull with the same force.\nW = m × g\n{WE} = m × {gs}\nm = {WE} ÷ {gs}\nm = {xA} kg",
    lambda v: {"mEs": _nf(v["mE"]), "gs": _nf(v["g"]), "WE": _wn(v["mE"] * 10)})

_wk("S9-26",
    "The load is a weight, in N, so find the weight of one passenger.\nW = m × g\nW = {mp} × 10\nW = {Wp} N\n"
    "Number of passengers = {Ls} ÷ {Wp}\nNumber of passengers = {xA}",
    lambda v: {"Wp": _wn(v["mp"] * 10)})

_wk("S9-29",
    "Change the water's mass into a weight first. Only then add it to the bucket's weight: N + N.\nW = m × g\nW = {mws} × 10\nW = {Ww} N\n"
    "Total weight = {Wbs} + {Ww}\nTotal weight = {xA} N",
    lambda v: {"mws": _nf(v["mw"]), "Wbs": _nf(v["Wb"]), "Ww": _wn(v["mw"] * 10)})

# Graph items that also calculate: the reading, then the working.
_wk("S3-32", "Read both lines at {T} s: car A has travelled {dA} m and car B {dB} m.\nDistance apart = {dA} − {dB}\nDistance apart = {xA} m")

_wk("S3-36",
    "The line passes through the origin. At 40 s the train has travelled {y40} m.\nAverage speed = distance moved ÷ time taken\nAverage speed = {y40} ÷ 40\n"
    "Average speed = {sp} m/s\nThe speed stays the same for the whole {T} s.\nAverage speed = distance moved ÷ time taken\n{sp} = distance ÷ {T}\n"
    "Distance = {sp} × {T}\nDistance = {xA} m",
    lambda v: {"sp": _wn(v["y40"] / 40)})

_wk("S8-25", "Read the end of the line: a force of {Fe} N gives an acceleration of {ae} m/s².\nF = m × a\n{Fe} = m × {ae}\nm = {Fe} ÷ {ae}\nm = {xA} kg")
