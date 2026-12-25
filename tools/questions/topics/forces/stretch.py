# Forces and motion: extra stretch (level 3) questions, 23 Dec 2026, so the "harder" target-grade mix [1, 5, 4]
# can find 4 stretch questions that sit together in one Star check on S1, S6 and S7.
# Stretch = grade 8-9 demand on the star's own spec points: a trap strong students avoid, an unfamiliar context,
# or two ideas linked. Runs after kinds.py and before zz_cross_star.py. Ids Sxx-91 upward.


def K(kind=None, nw=()):
    """Label the item just added with its kind (if any) and the families it must never share a check with."""
    it = items[-1]
    if kind:
        it["kind"] = kind
    if nw:
        it["not_with"] = sorted(set(it.get("not_with", []) + list(nw)))


def misc(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None):
    """Spot the misconception: wrong = the first line with the misconception; carried = later knock-on lines."""
    d = dict(id=id, star=id.split("-")[0], spec=spec, type="spot", level=level, stem=stem, lines=lines, wrong=wrong,
             fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    add(**d)


TWO, SCORE, MISC = "Explain, in two steps", "Choose the statements that score", "Spot the misconception"

# =====================================================================
# S1 Scalars and vectors
# =====================================================================
twotier("S1-91", "P1.13", 3,
        "A car drives east at 20 m/s. Later, the same car drives west at 20 m/s.",
        "How does its kinetic energy going west compare with its kinetic energy going east?",
        [o("It is the same", True),
         o("It acts the other way", why="Kinetic energy has no direction. It depends on the car's mass and speed, and neither has changed."),
         o("It is negative now", why="Kinetic energy is never negative. West may be the negative direction for velocity, but energy has no direction.")],
        "Why?",
        [o("Kinetic energy is a scalar: it depends on speed, not direction.", True, sup="It is the same"),
         o("Kinetic energy is a vector, as it comes from the velocity.",
           why="It comes from the speed, which is the size of the velocity. Energy has a size only, so it is a scalar.", sup="It acts the other way"),
         o("Going west is the negative direction, so every quantity turns negative.",
           why="Only vectors carry a direction sign. Mass, speed and kinetic energy are scalars, so they stay positive.", sup="It is negative now"),
         o("Its velocity has changed, so its kinetic energy must change as well.",
           why="Its velocity has changed direction, but its speed hasn't. Kinetic energy depends on speed, so it stays the same.", sup="It acts the other way")],
        "Kinetic energy = ½ × m × v². The speed is 20 m/s both times, so the kinetic energy is the same. Energy is a scalar: it has a size but no direction, even though velocity is a vector.",
        ["scalar", "vector", "kinetic energy"])
K(TWO, ["S1-03", "S1-04", "S1-10", "S1-26"])

multi("S1-92", "P1.13", 3,
      "A car is travelling at 20 m/s. In which of these has its velocity definitely changed? Choose all that apply.",
      [o("It goes round a bend at a steady 20 m/s.", True),
       o("It slows to 15 m/s on a straight road.", True),
       o("It drives north at 20 m/s, then south at 20 m/s.", True),
       o("It drives along a straight road at a steady 20 m/s.",
         why="Its speed and its direction both stay the same, so its velocity is unchanged."),
       o("Its speedometer shows 20 m/s for the whole trip.",
         why="A speedometer shows speed only. The car could still have turned a corner, so you can't tell whether its velocity changed.")],
      "Velocity is speed in a given direction. It changes if the speed changes, the direction changes, or both. Turning back the way it came at the same speed is still a change of velocity.",
      ["velocity", "vector", "speed"])
K(None, ["S1-11", "S1-12", "S1-15", "S1-16", "S1-62", "S6-04"])

misc("S1-93", "P1.14", 3,
     "A box rests on a smooth floor. A push of 10 N acts on it to the right, and a pull of 20 N acts on it to the left. A student takes right as the positive direction.",
     ["The push to the right is +10 N.",
      "The pull to the left is −20 N.",
      "−20 is less than +10, so the pull is the smaller force.",
      "So the box starts to move to the right."], 2,
     [o("The pull is the bigger force: the minus sign shows only its direction.", True),
      o("The pull is the bigger force: left is the stronger direction here.",
        why="Neither direction is stronger: the student could just as well have taken left as positive. The size of the pull is 20 N; the sign shows only its direction."),
      o("The pull is the bigger force: a pull beats a push of any size.",
        why="A push can be bigger or smaller than a pull. Here the pull is 20 N, and its minus sign shows only that it acts to the left."),
      o("The pull is the bigger force: only a negative force is a vector.",
        why="Both forces are vectors: every force has a size and a direction. The minus sign shows only which way the pull acts.")],
     "Force is a vector. The sign shows its direction; its size is the number without the sign, so the pull is 20 N.\nResultant force = +10 + (−20)\n= −10 N\nThe resultant is 10 N to the left, so the box starts to move to the left.",
     ["vector", "force", "direction"], carried=[3])
K(MISC)

# =====================================================================
# S6 Types of force and friction
# =====================================================================
multi("S6-91", "P1.12", 3,
      "A balloon is rubbed on a jumper and then pressed against a wall. When it is let go, it stays stuck to the wall without moving. Which forces act on the balloon? Choose all that apply.",
      [o("Its weight, pulling it down", True),
       o("An electrostatic force, pulling it towards the wall", True),
       o("Friction from the wall, stopping it sliding down", True),
       o("A normal reaction from the wall, pushing it away from the wall", True),
       o("A magnetic force, pulling it towards the wall",
         why="Neither the balloon nor the wall is magnetic. Rubbing charged the balloon, so the pull towards the wall is electrostatic."),
       o("Tension, holding it up against the wall",
         why="Tension is the pull of a stretched string, rope or cable, and nothing is tied to the balloon. Friction from the wall holds it up."),
       o("Air resistance, holding it up as it falls",
         why="Air resistance acts only on something moving through the air. The balloon is still, so friction is what holds it up.")],
      "The electrostatic pull towards the wall is balanced by the wall's normal reaction pushing it away from the wall. The balloon's weight is balanced by friction from the wall acting upwards. There is no resultant force, so it stays still.",
      ["electrostatic force", "friction", "normal reaction", "weight"])
K(None, ["S6-11", "S6-15"])

twotier("S6-92", "P1.16", 2,
        "A student flicks a small box up a rough ramp. It slides up the ramp, stops, then slides back down.",
        "As the box slides back down, in which direction does friction act on it?",
        [o("Up the ramp", True),
         o("Down the ramp", why="That was the direction of friction while the box slid up. Now it slides down, so friction acts up the ramp."),
         o("There is no friction", why="The ramp is rough and the box is sliding over it, so there is friction. It acts up the ramp, against the motion.")],
        "Why?",
        [o("Friction opposes motion, and the box now moves down the ramp.", True, sup="Up the ramp"),
         o("Friction keeps the direction it had while the box slid up.",
           why="Friction doesn't keep a direction of its own. It always acts against the way the box is moving at that moment.", sup="Down the ramp"),
         o("Friction acts in the same direction as the box's weight.",
           why="Friction acts along the ramp, against the motion, not with the weight. Going up it acted down the ramp; coming down it acts up the ramp.", sup="Down the ramp"),
         o("Friction acts only while something pushes the box along.",
           why="Friction acts whenever surfaces slide over each other, pushed or not. Here it acts up the ramp, against the sliding.", sup="There is no friction")],
        "Friction is a force that opposes motion. Going up the ramp, it acts down the ramp; once the box slides back down, friction changes direction and acts up the ramp.",
        ["friction", "opposes motion"])
K(TWO, ["S6-21", "S6-23", "S6-84"])

# =====================================================================
# S7 Resultant force
# =====================================================================
v = []
for E, D, R in [(800, 300, 200), (1200, 500, 100), (950, 400, 150), (600, 250, 50), (1500, 700, 300), (1000, 450, 250)]:
    v.append({"E": E, "D": D, "R": R, "answer": R + E - D})
numeric("S7-91", "P1.15", 3,
        "A boat is moving forwards. Its engine pushes it forwards with {E} N. Water drag acts on it backwards with {D} N. The wind also pushes it backwards. The resultant force on the boat is {R} N backwards. What is the size of the wind force?",
        "N", v,
        "The resultant is backwards, so the backward forces add up to more than the forward force. Take the forward force away from the backward forces.\n{R} = ({D} + wind) − {E}\nwind = {R} + {E} − {D}\n= {answer} N",
        ["resultant force", "direction"], wrong_from=["E-D-R", "E-D", "R", "D+R", "E+D+R"])
K(None, ["S7-02", "S7-08"])

mcq("S7-92", "P1.15", 3,
    "Two tugs tow a ship forwards at a steady speed. Each tug pulls forwards with 6000 N. Water drag is the only other force along the ship's path. Then one tow rope snaps. What is the resultant force on the ship just after the rope snaps?",
    [o("6000 N backwards", True),
     o("6000 N forwards",
       why="That leaves out the drag. At a steady speed the drag balanced both tugs, so it was 12 000 N, and just after the snap it is still that big."),
     o("Zero, as the ship still moves", why="Moving doesn't mean balanced. The drag is still 12 000 N but only 6000 N pulls forwards now."),
     o("12 000 N backwards", why="That is the drag alone. The other tug still pulls forwards with 6000 N, so 12 000 − 6000 = 6000 N backwards."),
     o("18 000 N backwards", why="That adds the tug's pull to the drag. The tug pulls forwards, against the drag, so take it away: 12 000 − 6000 = 6000 N backwards.")],
    "At a steady speed the forces were balanced, so the drag was 6000 + 6000 = 12 000 N. Just after the snap the ship's speed, and so the drag, hasn't changed yet.\nResultant force = 12 000 − 6000\n= 6000 N backwards\nThe ship starts to slow down.",
    ["resultant force", "balanced forces", "drag"])
K(None, ["S7-03", "S7-17", "S7-21"])

multi("S7-93", "P1.15", 3,
      "Three forces act on an object along the same straight line: 5 N, 3 N and 2 N. Each can act either way along the line. Which of these could be the size of the resultant force? Choose all that apply.",
      [o("0 N", True),
       o("2 N", why="No arrangement gives 2 N. The possible sizes are 10 N (all one way), 6 N (2 N reversed), 4 N (3 N reversed) and 0 N (5 N against the other two)."),
       o("4 N", True),
       o("6 N", True),
       o("8 N", why="No arrangement gives 8 N. Reversing any one force takes away twice its size from 10 N: 10 − 4 = 6; 10 − 6 = 4; 10 − 10 = 0."),
       o("10 N", True)],
      "Try each arrangement. All one way: 5 + 3 + 2 = 10 N. Reverse the 2 N: 5 + 3 − 2 = 6 N. Reverse the 3 N: 5 − 3 + 2 = 4 N. Reverse the 5 N: 3 + 2 − 5 = 0 N.",
      ["resultant force", "direction"])
K(None, ["S7-27", "S1-29", "S1-83"])
