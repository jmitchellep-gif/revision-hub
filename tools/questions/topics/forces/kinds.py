# Forces and motion: the website-marked question kinds John approved (22-23 Dec 2026), mixed into every Star check.
# Learn holds the activities and worked examples; Check holds the questions, and every kind sits in it together.
# Kinds: Definition (choose the one that scores, or fill the key word), Explain, in two steps, Choose the statements
# that score, Put in order (only where physics fixes the order), Spot the misconception.
# Model: tools/questions/radioactivity_kinds.py. use = ["check", "fix"] (add()'s default).
# Definitions use the wording in data/definitions.json ("say"), or the spec's own wording where the bank has none.
# Cross-star giveaways between items that were already in the pool: zz_cross_star.py (it must run after the others).


def K(kind, nw=(), **extra):
    """Label the item just added with its kind and the families it must never share a check with."""
    it = items[-1]
    it["kind"] = kind
    if nw:
        it["not_with"] = sorted(set(it.get("not_with", []) + list(nw)))
    it.update(extra)


def order(id, spec, level, stem, statements, fb, kt, accept=None):
    """statements: (text, why) in the right order. accept: other orders physics also allows (lists of indices)."""
    d = dict(id=id, star=id.split("-")[0], spec=spec, type="order", level=level, stem=stem,
             statements=[{"t": t, "why": w} for t, w in statements], feedback=fb, key_terms=kt)
    if accept:
        d["accept"] = accept
    add(**d)


def misc(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None):
    """Spot the misconception: wrong = the first line with the misconception; carried = later knock-on lines.
    Every fix denies the misconception; they differ only in the reason, and one reason is right."""
    d = dict(id=id, star=id.split("-")[0], spec=spec, type="spot", level=level, stem=stem, lines=lines, wrong=wrong,
             fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    add(**d)


DEF, TWO, SCORE, ORDER, MISC = ("Definition", "Explain, in two steps", "Choose the statements that score",
                                "Put in order", "Spot the misconception")

# =====================================================================
# S1 Scalars and vectors
# =====================================================================
typed("S1-81", "P1.13", 1,
      "Complete the definition. A vector quantity has both ________ and direction.",
      "One word",
      ["magnitude", "size", "amount", "value", "a magnitude", "a size", "magnitude (size)"],
      ["speed", "velocity", "force", "mass", "distance", "length", "unit", "units", "position", "number"],
      ["magnitude", "Magnitude.", "size", "a size", "magnitud", "amount"],
      ["speed", "velocity", "force", "unit", "mass", "distance"],
      "A vector quantity has both magnitude (size) and direction. A scalar quantity has magnitude only. A common mistake is leaving out the magnitude.",
      ["vector", "magnitude", "direction"],
      rw={"speed": "Speed is a scalar, not part of the definition. Every vector has a magnitude (size) and a direction.",
          "velocity": "Velocity is one example of a vector. The definition is about every vector: magnitude (size) and direction.",
          "force": "Force is one example of a vector. The definition is about every vector: magnitude (size) and direction.",
          "mass": "Mass is a scalar. Every vector has a magnitude (size) and a direction.",
          "distance": "Distance is a scalar. Every vector has a magnitude (size) and a direction.",
          "length": "Length is a scalar. Every vector has a magnitude (size) and a direction.",
          "unit": "Scalars have units too, so that doesn't make something a vector. Say magnitude (size).",
          "units": "Scalars have units too, so that doesn't make something a vector. Say magnitude (size).",
          "position": "Say magnitude (size): every vector has a size as well as a direction.",
          "number": "Say magnitude (size): a vector's size includes its unit, not just a number."},
      model="magnitude")
K(DEF, ["S1-01", "S1-02", "S1-13", "S1-14", "S1-21", "S1-28", "S1-61", "S1-63"])

misc("S1-82", "P1.13", 2, "A student sorts some quantities about a ball rolling down a slope into scalars and vectors.",
     ["Its mass is 0.5 kg. Mass has only a size, so it is a scalar.",
      "Its weight is 5 N. Weight comes from its mass, so weight is a scalar too.",
      "So its weight can be added to other forces just by adding the numbers.",
      "Its velocity is 3 m/s down the slope, so velocity is a vector."], 1,
     [o("Weight is a vector: it is a force, so it acts in a direction.", True),
      o("Weight is a vector: it is measured in newtons, not kilograms.",
        why="Scalars have units too, so the unit doesn't decide it. Weight is a vector because it is a force, and a force acts in a direction."),
      o("Weight is a vector: it changes from one planet to another.",
        why="Many scalars change from place to place too. Weight is a vector because it is a force, so it acts in a direction: downwards."),
      o("Weight is a vector: it is always bigger than the mass.",
        why="You can't compare newtons with kilograms. Weight is a vector because it is a force, so it acts in a direction: downwards.")],
     "Weight is a force, so it has a size and a direction (downwards): it is a vector. Forces in different directions can't just be added; their directions count.",
     ["vector", "scalar", "weight"], carried=[2])
K(MISC, ["S1-06", "S1-20", "S1-21", "S1-23", "S1-24", "S1-63", "S1-64", "S9-12"])

twotier("S1-83", "P1.14", 2,
        "A boat's engine pushes it with a force of 500 N. At the same time, a current pushes it with a force of 500 N.",
        "What is the resultant force on the boat?",
        [o("Not enough is known", True),
         o("1000 N in total", why="That is only true if both forces act in the same direction, and we aren't told the directions."),
         o("0 N, as they cancel", why="That is only true if the forces act in opposite directions, and we aren't told the directions.")],
        "Why?",
        [o("Force is a vector, so the directions matter too.", True, sup="Not enough is known"),
         o("Forces always add up, whatever their directions.", why="Forces in opposite directions take away from each other. Force is a vector, so its direction counts.", sup="1000 N in total"),
         o("Two equal forces always cancel each other out.", why="Only if they act in opposite directions. In the same direction they add to 1000 N.", sup="0 N, as they cancel"),
         o("A force needs only a size to describe it fully.", why="A force also has a direction: it is a vector. Without the directions you can't find the resultant.", sup="1000 N in total")],
        "Force is a vector: it has a size and a direction. The resultant could be anything from 0 N (opposite directions) to 1000 N (the same direction).",
        ["vector", "force", "resultant force"])
K(TWO, ["S1-21", "S1-22", "S1-28", "S1-29", "S7-27"])

multi("S1-84", "P1.13", 2,
      "A student explains why velocity is a vector but speed is a scalar. Which statements would score marks? Choose all that apply.",
      [o("Velocity has both a magnitude and a direction.", True),
       o("Speed has a magnitude but no direction.", True),
       o("Speed and velocity are both measured in m/s.",
         why="True, but they share a unit, so it doesn't explain the difference. The marks are for direction."),
       o("A car's speedometer shows its speed in km/h.",
         why="True, but it doesn't explain why one is a vector. The marks are for magnitude and direction."),
       o("Velocity is always a bigger number than speed.",
         why="A velocity's size is the speed. What velocity adds is a direction."),
       o("Speed is measured in km/h, and velocity in m/s.",
         why="Both can be given in m/s or km/h. The difference is that velocity has a direction.")],
      "A vector has magnitude and direction; a scalar has magnitude only. Velocity is speed in a given direction, so it is a vector.",
      ["vector", "scalar", "velocity"])
K(SCORE, ["S1-01", "S1-02", "S1-08", "S1-12", "S1-13", "S1-14", "S1-16", "S1-17", "S1-19", "S1-21", "S1-61", "S1-81", "S1-83"])

# =====================================================================
# S2 Speed
# =====================================================================
order("S2-81", "P1.5", 1,
      "A student finds the average speed of a toy car rolling across the floor. Put the steps of her method in order.",
      [("Mark a start line and a finish line on the floor.", "These fix the distance the car is timed over."),
       ("Measure the distance from start to finish with a tape measure.", "This is the distance moved."),
       ("Time the car with a stopwatch as it rolls from start to finish.", "This is the time taken."),
       ("Repeat the run several more times.", "Repeats let her spot an odd result and take a mean."),
       ("Divide the distance by the mean time.", "Average speed = distance ÷ time.")],
      "Fix the distance first, measure it and the time, repeat, then work out average speed = distance ÷ time. She can measure the distance at any point before the last step.",
      ["average speed", "distance", "time"], accept=[[0, 1, 2, 3, 4], [0, 2, 1, 3, 4], [0, 2, 3, 1, 4]])
K(ORDER, ["S2-20", "S2-21", "S2-24", "S2-27", "S2-63", "S2-64"])

misc("S2-82", "P1.4", 2,
     "A car travels 3000 m at 30 m/s, then another 3000 m at 10 m/s. A student works out its average speed for the whole journey.",
     ["Average speed = distance ÷ time",
      "The car's two speeds are 30 m/s and 10 m/s.",
      "Average speed = (30 + 10) ÷ 2",
      "= 20 m/s"], 2,
     [o("Not the mean of the speeds: use total distance ÷ total time.", True),
      o("Not the mean of the speeds: add them, as the car does both parts.",
        why="Adding gives 40 m/s, faster than the car ever goes. Use total distance ÷ total time."),
      o("Not the mean of the speeds: use the higher one, its top speed.",
        why="It spends most of the time at 10 m/s, so the average is well below 30 m/s. Use total distance ÷ total time."),
      o("Not the mean of the speeds: use the last one, as it ends at that speed.",
        why="The average covers the whole journey, not just the end. Use total distance ÷ total time.")],
     "The car spends 3000 ÷ 30 = 100 s on the first part but 3000 ÷ 10 = 300 s on the second, so the mean of the two speeds is too high.\nUse total distance ÷ total time.\nAverage speed = 6000 ÷ 400\n= 15 m/s",
     ["average speed"], carried=[3])
K(MISC, ["S2-05", "S2-08"])

twotier("S2-83", "P1.4", 2, "A cyclist rides 18 km in 1 hour. Her average speed is 5 m/s.",
        "Must she have ridden at 5 m/s the whole way?",
        [o("No", True),
         o("Yes", why="An average speed of 5 m/s fits many rides: faster up some stretches, slower on others.")],
        "Why?",
        [o("Average speed is the total distance divided by the total time.", True, sup="No"),
         o("She must have stopped at least once to rest.", why="She may have, but she needn't have. She could simply have gone faster in some places and slower in others.", sup="No"),
         o("Average speed is her speed at every moment of the ride.", why="It is the total distance ÷ the total time. Her speed at any moment can be higher or lower.", sup="Yes"),
         o("A steady average means she never sped up or slowed down.", why="Any ride of 18 km in 1 hour has an average of 5 m/s, however much her speed changed on the way.", sup="Yes")],
        "Average speed is for the whole ride: it tells you nothing about the speed at each moment.\n18 km = 18 000 m and 1 hour = 3600 s\nAverage speed = distance ÷ time\nAverage speed = 18 000 ÷ 3600\n= 5 m/s",
        ["average speed"])
K(TWO, ["S2-05", "S2-08", "S2-82"])

multi("S2-84", "P1.5", 2,
      "A student fixes a card to a trolley and uses one light gate to find the trolley's speed. Which statements would score marks in her method? Choose all that apply.",
      [o("Measure the length of the card with a ruler.", True),
       o("Record the time for which the card blocks the beam.", True),
       o("Divide the card's length by the blocking time.", True),
       o("Measure the length of the ramp it rolls down.",
         why="The light gate times only the card, so the distance that matters is the card's length."),
       o("Start a stopwatch when the trolley sets off.",
         why="The light gate does the timing, without any reaction time. A stopwatch adds that delay back in."),
       o("Divide the time by the length of the card.",
         why="That is the wrong way round. Speed = distance ÷ time: the card's length ÷ the time it blocks the beam.")],
      "The card blocks the beam while it passes, so speed = length of the card ÷ time the beam is blocked. The light gate removes reaction time from the timing.",
      ["light gate", "speed"])
K(SCORE, ["S2-22", "S2-29", "S2-30"])

# =====================================================================
# S3 Distance-time graphs
# =====================================================================
twotier("S3-81", "P1.3", 2,
        "The distance-time graph of a ball rolling across grass is a curve. It gets less and less steep, then becomes horizontal.",
        "What does the ball do?",
        [o("It slows down, then stops", True),
         o("It speeds up, then moves steadily", why="A line that gets less steep shows the speed falling, and a horizontal line shows no movement at all."),
         o("It moves steadily, then stops", why="A steady speed gives a straight sloping line. This line curves, so the speed is changing.")],
        "Why?",
        [o("The gradient keeps falling until it is zero.", True, sup="It slows down, then stops"),
         o("The distance keeps increasing, so the speed keeps rising.", why="The distance does increase, but by less each second. The gradient, not the height of the line, shows the speed.", sup="It speeds up, then moves steadily"),
         o("A curved line shows a steady speed.", why="A steady speed gives a straight line. A curve means the speed is changing.", sup="It moves steadily, then stops"),
         o("A horizontal line shows a steady speed.", why="On a distance-time graph a horizontal line means the distance isn't changing: the ball has stopped.", sup="It speeds up, then moves steadily")],
        "The gradient of a distance-time graph is the speed. Here it falls steadily to zero, so the ball slows down and stops.",
        ["distance-time graph", "gradient", "speed"])
K(TWO, ["S3-01", "S3-02", "S3-12", "S3-13", "S3-23", "S3-64"])

misc("S3-82", "P1.3", 2, "A student describes the distance-time graph of a bus.",
     ["From 0 s to 30 s the line is straight and slopes upwards.",
      "So the bus moves at a steady speed for the first 30 s.",
      "From 30 s to 50 s the line is horizontal.",
      "So the bus moves at a steady speed from 30 s to 50 s."], 3,
     [o("The bus is stationary: its distance stays the same.", True),
      o("The bus is stationary: the line has its greatest gradient.",
        why="A horizontal line has no gradient at all. The bus is stationary because its distance isn't changing."),
      o("The bus is stationary: its acceleration is zero.",
        why="Zero acceleration only means a steady speed. The bus is stationary because its distance isn't changing."),
      o("The bus is stationary: the line is flat while it brakes.",
        why="Braking shows as a line getting less steep. A horizontal line means the distance isn't changing: the bus has stopped.")],
     "On a distance-time graph the gradient is the speed. A horizontal line has zero gradient: the distance isn't changing, so the bus is stationary. (It is on a velocity-time graph that a horizontal line means a steady speed.)",
     ["distance-time graph", "stationary", "gradient"])
K(MISC, ["S3-02", "S3-12", "S3-15", "S3-23", "S3-28", "S3-62", "S3-81"])

multi("S3-83", "P1.3", 2,
      "A student finds a cyclist's speed from the straight line on her distance-time graph. Which statements would score marks? Choose all that apply.",
      [o("Choose two points far apart on the line.", True),
       o("Read the distance travelled between the two points.", True),
       o("Divide distance by time for that part of the line.", True),
       o("Find the area between the line and the time axis.",
         why="That gives distance on a velocity-time graph. On a distance-time graph the speed is the gradient."),
       o("Multiply the distance by the time between them.",
         why="Speed = distance ÷ time, so divide the distance by the time."),
       o("The line is straight, so her speed is constant.",
         why="True, but it doesn't say how to find the speed. The marks are for the gradient: distance ÷ time between two points.")],
      "The speed is the gradient of the line: the distance travelled between two points ÷ the time between them. Points far apart make the reading more accurate.",
      ["gradient", "speed", "distance-time graph"])
K(SCORE, ["S3-01", "S3-14", "S3-23", "S3-31", "S3-61"])

# =====================================================================
# S4 Acceleration
# =====================================================================
misc("S4-81", "P1.6", 2, "A car is moving forwards. Its acceleration is −3 m/s². A student describes its motion.",
     ["Its velocity changes by 3 m/s every second.",
      "The minus sign shows that the car is moving backwards.",
      "So its speed backwards increases by 3 m/s every second.",
      "So after 2 s it is reversing at 6 m/s."], 1,
     [o("It is still moving forwards: the minus sign means it is slowing down.", True),
      o("It is still moving forwards: the minus sign means it is going downhill.",
        why="The sign says nothing about hills. A negative acceleration on a car moving forwards means its velocity is falling: it is slowing down."),
      o("It is still moving forwards: the minus sign means its acceleration is falling.",
        why="The acceleration stays at −3 m/s². The minus sign means the velocity is decreasing: the car is slowing down."),
      o("It is still moving forwards: the minus sign means the engine is switched off.",
        why="Brakes, friction or a hill could all slow it. The minus sign only tells you its velocity is decreasing: it is slowing down.")],
     "Acceleration is the change in velocity each second. A car moving forwards with an acceleration of −3 m/s² loses 3 m/s of velocity every second: it is decelerating.",
     ["acceleration", "deceleration", "velocity"], carried=[2, 3])
K(MISC, ["S4-01", "S4-04", "S4-10", "S4-11", "S4-12"])

twotier("S4-82", "P1.10", 3,
        "A car moving at 20 m/s brakes with a steady deceleration and stops in 40 m. Later it brakes from 40 m/s until it stops, with the same deceleration.",
        "How far does it travel while braking from 40 m/s?",
        [o("160 m", True),
         o("80 m", why="Twice the speed gives 2² = 4 times the braking distance, not twice."),
         o("40 m", why="A faster car needs further to stop with the same deceleration: 2² = 4 times as far."),
         o("320 m", why="That is 8 times as far. Twice the speed gives 2² = 4 times the braking distance.")],
        "Why?",
        [o("The braking distance increases with the speed squared.", True, sup="160 m"),
         o("Twice the speed means twice the braking distance.", why="That is true of thinking distance. In v² = u² + (2 × a × s), the distance goes with u², so it is 4 times as far.", sup="80 m"),
         o("The same deceleration always gives the same distance.", why="With the same deceleration, a faster car takes longer to stop, and it is going faster all that time.", sup="40 m"),
         o("Twice the speed means twice the braking time, so twice the distance.", why="It does brake for twice as long, but at twice the average speed too, so it goes 4 times as far.", sup="80 m")],
        "With final speed 0, v² = u² + (2 × a × s) shows that the braking distance goes with u². Twice the speed gives 2² = 4 times the distance.\nBraking distance = 4 × 40\n= 160 m",
        ["braking distance", "deceleration"])
K(TWO, ["S4-14", "S4-20", "S11-13", "S11-18"])

multi("S4-83", "P1.10", 2,
      "A car moving at 5 m/s accelerates at 2 m/s² over 50 m. A student finds its final speed with v² = u² + (2 × a × s). She does not use a = (v − u) ÷ t. Which statements would score marks for explaining her choice? Choose all that apply.",
      [o("The distance is known, but the time is not.", True),
       o("This equation links speed, acceleration and distance.", True),
       o("a = (v − u) ÷ t works only for slowing down.",
         why="It works for speeding up and slowing down. She can't use it here because she doesn't know the time."),
       o("v² = u² + (2 × a × s) gives the average speed.",
         why="It gives the final speed, v. She uses it because it needs the distance, not the time."),
       o("The car's mass is not given in the question.",
         why="True, but neither equation needs the mass. She chooses this one because she knows the distance, not the time.")],
      "Choose the equation that uses what you know. Here u, a and s are known and t is not, so use v² = u² + (2 × a × s).\nv² = 5² + (2 × 2 × 50)\nv² = 225\nv = 15 m/s",
      ["acceleration", "final speed"])
K(SCORE, ["S4-17", "S4-21"])

# =====================================================================
# S5 Velocity-time graphs
# =====================================================================
misc("S5-81", "P1.7", 2, "A student describes the velocity-time graph of a bus.",
     ["A horizontal line on a velocity-time graph shows that an object is at rest.",
      "The bus's line is horizontal at 12 m/s from 20 s to 50 s.",
      "So the bus is at rest for these 30 s.",
      "So the area under this part of the graph is zero."], 0,
     [o("It shows a steady velocity, as the velocity stays the same.", True),
      o("It shows a steady velocity, as the gradient is at its greatest.",
        why="A horizontal line has zero gradient: zero acceleration. The velocity stays the same, so the object moves steadily."),
      o("It shows a steady velocity, as the acceleration keeps rising.",
        why="A horizontal line has zero gradient, so the acceleration is zero. The velocity stays the same."),
      o("It shows a steady velocity, as the object covers no distance.",
        why="At a steady velocity an object covers the same distance every second. It is on a distance-time graph that a horizontal line means no movement.")],
     "On a velocity-time graph a horizontal line means the velocity isn't changing. The bus moves at a steady 12 m/s, and the area under the line is the distance: 12 × 30 = 360 m.",
     ["velocity-time graph", "constant velocity"], carried=[2, 3])
K(MISC, ["S5-01", "S5-04", "S5-09", "S5-61", "S3-02", "S3-12", "S3-82"])

multi("S5-82", "P1.9", 2,
      "A student finds the distance a cyclist travels from her velocity-time graph. Which statements would score marks? Choose all that apply.",
      [o("Work out the area under the graph.", True),
       o("Split the area into triangles and rectangles.", True),
       o("Use ½ × base × height for each triangle.", True),
       o("Find the gradient of the line at each point.",
         why="The gradient of a velocity-time graph gives the acceleration, not the distance."),
       o("Multiply her final velocity by the total time.",
         why="That works only if her velocity never changed. Find the area under the line."),
       o("A steeper line means a bigger acceleration.",
         why="True, but it doesn't help find the distance. The distance is the area under the line.")],
      "The area between a velocity-time graph and the time axis is the distance travelled. Split it into rectangles (base × height) and triangles (½ × base × height), and add them.",
      ["velocity-time graph", "area", "distance"])
K(SCORE, ["S5-10", "S5-16", "S5-17", "S5-18", "S5-19", "S5-20", "S5-21", "S5-22", "S5-62", "S5-64"])

twotier("S5-83", "P1.8", 2,
        "On a velocity-time graph, car P's line falls in a straight line from 20 m/s to 0 in 4 s. Car Q's line falls from 20 m/s to 0 in 8 s.",
        "Which car has the greater deceleration?",
        [o("Car P", True),
         o("Car Q", why="Q takes twice as long to lose the same 20 m/s, so its deceleration is smaller."),
         o("Both the same", why="Both lose 20 m/s, but P does it in half the time, so P's deceleration is greater.")],
        "Why?",
        [o("Its line is steeper, so its velocity falls faster.", True, sup="Car P"),
         o("It travels further before it stops.", why="True of Q, but deceleration is how fast the velocity falls. P loses 20 m/s in 4 s; Q takes 8 s.", sup="Car Q"),
         o("Both start at 20 m/s and end at rest.", why="They have the same change in velocity, but P does it in less time, so P's deceleration is greater.", sup="Both the same"),
         o("Its line lasts longer, so it slows down more.", why="Both slow down by 20 m/s. Q takes longer, so its deceleration is smaller.", sup="Car Q")],
        "The gradient of a velocity-time graph is the acceleration. P's line is steeper: −20 ÷ 4 = −5 m/s², against Q's −20 ÷ 8 = −2.5 m/s².",
        ["velocity-time graph", "gradient", "deceleration"])
K(TWO, ["S5-06", "S5-07", "S5-12", "S5-14"])

# =====================================================================
# S6 Types of force and friction
# =====================================================================
misc("S6-81", "P1.16", 2, "A student explains what happens to an ice hockey puck after it is hit across smooth ice.",
     ["The stick pushes the puck only while they are touching.",
      "On smooth ice there is very little friction on the puck.",
      "With no forward force on it, the puck soon slows down and stops.",
      "So a moving object needs a force to keep it moving."], 2,
     [o("It slides a long way: very little force acts to slow it down.", True),
      o("It slides a long way: the force from the hit stays with it.",
        why="The stick's force stops when the stick stops touching it. The puck keeps going because almost nothing slows it."),
      o("It slides a long way: the ice pushes it forwards as it goes.",
        why="The ice pushes up on the puck, not forwards. It keeps going because almost no friction acts against its motion."),
      o("It slides a long way: its weight pulls it along the ice.",
        why="Weight acts downwards, not along the ice. It keeps going because almost no friction acts against its motion.")],
     "Friction opposes motion, and it is what slows a sliding object down. With very little friction, the puck keeps moving at almost the same speed: no forward force is needed to keep it going.",
     ["friction", "resultant force"], carried=[3])
K(MISC, ["S6-22", "S6-28", "S6-63", "S7-04", "S7-18"])

multi("S6-82", "P1.16", 2,
      "A sledge is pulled across flat snow at a steady speed. A student explains why the pull is still needed. Which statements would score marks? Choose all that apply.",
      [o("Friction from the ground opposes its motion.", True),
       o("The pull is equal in size to the forces against the motion.", True),
       o("With no resultant force, the sledge keeps a steady speed.", True),
       o("Every moving object needs a forward force to keep moving.",
         why="Not if nothing slows it down. The pull is needed only because friction acts against the motion."),
       o("Friction acts in the same direction as the sledge moves.",
         why="Friction acts against the motion, opposite to the way the sledge moves."),
       o("The sledge's weight acts downwards on the snow.",
         why="True, but weight acts downwards, not against the motion, so it doesn't explain the pull.")],
      "Friction opposes the sledge's motion. The pull balances it, so the resultant force is zero and the speed stays the same. Without the pull, friction would slow the sledge down.",
      ["friction", "resultant force"])
K(SCORE, ["S6-21", "S6-23", "S6-26", "S6-30", "S6-81", "S7-03", "S7-04", "S7-17", "S7-25"])

twotier("S6-83", "P1.12", 2,
        "A satellite orbits high above the Earth with its rockets switched off. Its path keeps curving round the Earth.",
        "Which force pulls the satellite towards the Earth?",
        [o("Gravitational", True),
         o("Magnetic", why="The satellite would be pulled round even if it had no magnetic parts. The pull is gravity."),
         o("None: it is in space", why="Its path keeps curving, so a force must act on it. Gravity reaches far out into space.")],
        "Why?",
        [o("Any two masses attract each other, even far apart.", True, sup="Gravitational"),
         o("The Earth's iron core pulls on the satellite's steel.", why="A magnetic force needs magnetic materials, and it would be tiny this far away. Gravity acts on any mass.", sup="Magnetic"),
         o("A gravitational force needs air to act through.", why="Gravity acts across empty space. That is how the Sun holds the Earth in its orbit.", sup="None: it is in space"),
         o("Objects in space have no weight.", why="The satellite still has weight in space. Its weight is what keeps it curving round the Earth.", sup="None: it is in space")],
        "Gravitational force is a non-contact force between any two masses. It acts across empty space and keeps the satellite in its orbit.",
        ["gravitational force", "non-contact force"])
K(TWO, ["S6-18"])

typed("S6-84", "P1.16", 1,
      "Complete the sentence. Friction is a force that ________ motion.",
      "One word or a short phrase",
      ["opposes", "oppose", "resists", "resist", "acts against", "works against", "goes against", "is against", "against", "acts opposite to", "is opposite to", "acts in the opposite direction to", "hinders", "tries to stop", "tries to prevent"],
      ["causes", "helps", "aids", "assists", "speeds up", "increases", "starts", "stops", "slows", "slows down", "creates", "follows"],
      ["opposes", "Opposes.", "opposses", "resists", "acts against"],
      ["causes", "helps", "stops", "slows down", "speeds up", "follows"],
      "Friction is a force that opposes motion: it acts in the opposite direction to the way a surface moves, or tries to move, over another.",
      ["friction", "opposes motion"],
      rw={"causes": "Friction acts against motion. It doesn't cause it.",
          "helps": "Friction acts against motion. Say opposes.",
          "aids": "Friction acts against motion. Say opposes.",
          "assists": "Friction acts against motion. Say opposes.",
          "speeds up": "Friction acts against motion, so it never speeds it up. Say opposes.",
          "increases": "Friction acts against motion. Say opposes.",
          "starts": "Friction acts against motion. Say opposes.",
          "stops": "Friction doesn't always stop things: a car at a steady speed still has friction on it. Say opposes.",
          "slows": "Friction often slows things down, but the definition says opposes: it acts against motion even when nothing slows down.",
          "slows down": "Friction often slows things down, but the definition says opposes: it acts against motion even when nothing slows down.",
          "creates": "Friction acts against motion. Say opposes.",
          "follows": "Friction acts against motion, in the opposite direction. Say opposes."},
      model="opposes")
K(DEF, ["S6-21", "S6-22", "S6-23", "S6-25", "S6-26", "S6-63", "S6-82"])

# =====================================================================
# S7 Resultant force
# =====================================================================
misc("S7-81", "P1.15", 2, "A plane flies level, in a straight line, at a steady speed. A student describes the forces on it.",
     ["It is moving forwards, so the resultant force on it must act forwards.",
      "The engines give a forward thrust of 60 kN.",
      "So the drag on the plane must be less than 60 kN.",
      "The lift on the wings balances the plane's weight."], 0,
     [o("The resultant force is zero: its velocity is not changing.", True),
      o("The resultant force is zero: friction can't act so high up.",
        why="Air resistance (drag) acts on the plane at any height. The resultant is zero because its velocity isn't changing."),
      o("The resultant force is zero: its weight cancels the thrust.",
        why="Weight acts downwards and thrust forwards, so they can't cancel. The lift balances the weight, and the drag balances the thrust."),
      o("The resultant force is zero: the engines push it backwards too.",
        why="The engines push forwards only. The drag balances the thrust, because the plane's velocity isn't changing.")],
     "A steady speed in a straight line means no acceleration, so the resultant force is zero. The drag equals the thrust (60 kN) and the lift equals the weight.",
     ["resultant force", "balanced forces"], carried=[2])
K(MISC, ["S6-19", "S6-82", "S7-03", "S7-04", "S7-17", "S7-19", "S7-25", "S10-08", "S10-17"])

twotier("S7-82", "P1.15", 2,
        "A rocket stands on its launch pad. Its engines start, giving an upward thrust of 4000 N. Its weight is 5000 N.",
        "What does the rocket do?",
        [o("It stays on the pad", True),
         o("It rises slowly", why="The thrust is less than the weight, so it can't lift the rocket at all."),
         o("It rises, speeding up", why="The weight is bigger than the thrust, so there is no upward resultant force.")],
        "Why?",
        [o("The thrust is smaller than its weight.", True, sup="It stays on the pad"),
         o("Any upward force makes an object move upwards.", why="An upward force moves an object only if it is bigger than the downward forces.", sup="It rises slowly"),
         o("The 1000 N difference acts upwards on it.", why="The difference is 1000 N downwards, and the pad pushes up to balance it.", sup="It rises, speeding up"),
         o("Engines lift a rocket as soon as they start.", why="Only once the thrust is bigger than the weight.", sup="It rises slowly")],
        "The weight (5000 N) is bigger than the thrust (4000 N). The pad pushes up with the other 1000 N, so the resultant force is zero and the rocket stays still. It lifts off only when the thrust is more than 5000 N.",
        ["resultant force", "thrust", "weight"])
K(TWO, ["S6-19", "S7-06", "S7-07"])

multi("S7-83", "P1.15", 2,
      "A student explains how to find the resultant of several forces acting along a straight line. Which statements would score marks? Choose all that apply.",
      [o("Add up all the pushes or pulls in one direction.", True),
       o("Subtract every force pointing the other way.", True),
       o("Give the direction of the resultant as well as its size.", True),
       o("Add all the forces together, whatever their directions.",
         why="Forces in opposite directions work against each other, so take them away."),
       o("Leave out the smallest force, as it makes little difference.",
         why="Every force counts. Leaving one out gives the wrong resultant."),
       o("Divide the total by the number of forces acting.",
         why="The resultant is not an average. Add the forces one way and take away those the other way.")],
      "Along a line: add the forces in one direction, take away those in the opposite direction, and give the size and the direction of what is left.",
      ["resultant force"])
K(SCORE, ["S1-22", "S1-25", "S1-29", "S1-83", "S7-10", "S7-15", "S7-27"])

# =====================================================================
# S8 Force, mass and acceleration
# =====================================================================
order("S8-81", "P1.17", 2,
      "A car moves along a flat road at a steady speed. Then the driver presses the accelerator. Put the statements in order to explain what happens.",
      [("The engine pushes the car forwards with a bigger force.", "Pressing the accelerator increases the driving force."),
       ("The forward force is now bigger than the backward forces.", "Before, they were balanced."),
       ("There is a resultant force forwards on the car.", "Unbalanced forces give a resultant force."),
       ("The car accelerates forwards.", "F = m × a: a resultant force gives an acceleration."),
       ("As it speeds up, the air resistance on it increases.", "Air resistance grows with speed, until the forces balance again.")],
      "A bigger driving force unbalances the forces, so there is a resultant force forwards and the car accelerates (F = m × a). As its speed rises, air resistance grows until the forces balance at a new, higher steady speed.",
      ["resultant force", "acceleration", "air resistance"])
K(ORDER, ["S7-20", "S8-29", "S10-02", "S10-06"])

misc("S8-82", "P1.17", 2, "The same resultant force acts on an empty trolley and on a loaded trolley. A student compares them.",
     ["A bigger mass pushes harder, so the loaded trolley has the bigger acceleration.",
      "The loaded trolley has twice the mass of the empty one.",
      "So its acceleration is twice as big.",
      "So heavy objects are easier to speed up than light ones."], 0,
     [o("The loaded trolley accelerates less: the same force must speed up more mass.", True),
      o("The loaded trolley accelerates less: its weight acts against the push.",
        why="On a flat track the weight acts downwards, not against the push. The same force has more mass to speed up."),
      o("The loaded trolley accelerates less: more friction acts on it as it moves.",
        why="The question gives the resultant force, so friction is already counted. The same force has more mass to speed up."),
      o("The loaded trolley accelerates less: the force on it is shared out and decreases.",
        why="The resultant force is the same on both. With more mass to speed up, the same force gives less acceleration.")],
     "F = m × a: with the same resultant force, twice the mass gives half the acceleration. Heavy objects are harder to speed up.",
     ["force", "mass", "acceleration"], carried=[2, 3])
K(MISC, ["S8-09", "S8-10", "S8-18", "S8-28", "S8-30"])

twotier("S8-83", "P1.17", 2,
        "The resultant force on a trolley is doubled. Its mass is doubled too, by adding a load.",
        "What happens to its acceleration?",
        [o("It stays the same", True),
         o("It doubles", why="Twice the force would double it, but twice the mass halves it again."),
         o("It becomes 4 times as big", why="Doubling the mass makes the acceleration smaller, not bigger."),
         o("It halves", why="Twice the mass would halve it, but twice the force doubles it again.")],
        "Why?",
        [o("Each kilogram still has the same force acting on it.", True, sup="It stays the same"),
         o("Doubling the force doubles the acceleration, whatever the mass.", why="That is true only if the mass stays the same. Here the mass doubles too.", sup="It doubles"),
         o("Doubling the mass doubles the acceleration as well.", why="More mass makes an object harder to speed up, so it lowers the acceleration.", sup="It becomes 4 times as big"),
         o("Mass has no effect on how fast it speeds up.", why="With the same force, more mass gives less acceleration.", sup="It doubles")],
        "F = m × a. Doubling F and doubling m leaves the force per kilogram, and so the acceleration, the same.",
        ["force", "mass", "acceleration"])
K(TWO, ["S8-09", "S8-18", "S8-19", "S8-82"])

# =====================================================================
# S9 Weight and gravitational field strength
# =====================================================================
misc("S9-81", "P1.18", 2, "An astronaut lets go of a hammer above the Moon's surface. The Moon has no air. A student describes what happens.",
     ["The hammer starts at rest when it is let go.",
      "There is no air, so there is no air resistance on it.",
      "With no air there is no gravity, so the hammer has no weight.",
      "So the hammer floats where it was let go."], 2,
     [o("It does have weight: gravity still acts on its mass.", True),
      o("It does have weight: the Moon's rocks are magnetic.",
        why="Weight is a force due to gravity, not a magnetic one. The Moon's mass pulls on the hammer."),
      o("It does have weight: the Earth's air still reaches it.",
        why="Gravity doesn't need air. The Moon's mass pulls on the hammer, even in a vacuum."),
      o("It does have weight: weight and mass are the same thing.",
        why="Mass is in kg and weight is a force in N. The hammer has weight on the Moon because the Moon's gravitational field acts on its mass.")],
     "Gravity doesn't need air. On the Moon, g = 1.6 N/kg, so the hammer has a weight (W = m × g) and falls, speeding up all the way, as nothing slows it.",
     ["weight", "gravitational field strength"], carried=[3])
K(MISC, ["S6-18", "S6-83", "S9-05", "S9-08", "S9-19", "S10-18"])

twotier("S9-82", "P1.18", 2,
        "A rock hangs from a newtonmeter on Earth, which reads 50 N. The rock is taken to Mars, where g is smaller, and hung from the same newtonmeter.",
        "How does the reading on Mars compare?",
        [o("It is smaller", True),
         o("It is the same", why="A newtonmeter measures weight, and weight depends on g. Mars has a smaller g."),
         o("It is bigger", why="Mars has a smaller g, so the rock weighs less there.")],
        "Why?",
        [o("A newtonmeter measures weight, and weight = mass × g.", True, sup="It is smaller"),
         o("Its reading shows the rock's mass, which stays the same.", why="A newtonmeter measures weight, a force. The mass stays the same, but the weight changes.", sup="It is the same"),
         o("The rock's weight is the same everywhere.", why="Its mass is the same everywhere. Its weight, W = m × g, depends on g.", sup="It is the same"),
         o("Mars is further from the Sun, so it pulls harder.", why="The newtonmeter measures the pull of Mars, not the Sun, and Mars has a smaller g.", sup="It is bigger")],
        "W = m × g. The rock's mass stays the same, but g is smaller on Mars, so its weight, and the newtonmeter reading, is smaller.",
        ["weight", "mass", "gravitational field strength"])
K(TWO, ["S9-05", "S9-19", "S9-22", "S9-24", "S9-63"])

multi("S9-83", "P1.18", 2,
      "A student explains the difference between mass and weight. Which statements would score marks? Choose all that apply.",
      [o("Weight is a force caused by gravity; mass is not a force.", True),
       o("Mass is measured in kg; weight is measured in N.", True),
       o("An object's mass is the same everywhere; its weight is not.", True),
       o("Weight is the same on every planet; mass is not.",
         why="It is the other way round: mass stays the same, and weight changes with g."),
       o("Mass is a force, and it is measured in kilograms.",
         why="Mass is not a force. Weight is the force, measured in newtons."),
       o("Weight is the amount of matter in an object.",
         why="That describes mass. Weight is the force on that mass due to gravity.")],
      "Mass is the amount of matter, in kg, and it is the same everywhere. Weight is the force on that mass due to gravity, in N, and it changes with g (W = m × g).",
      ["mass", "weight"])
K(SCORE, ["S1-24", "S1-82", "S6-08", "S9-05", "S9-07", "S9-08", "S9-12", "S9-13", "S9-19", "S9-64", "S9-81", "S9-82"])

# =====================================================================
# S10 Falling objects and terminal velocity
# =====================================================================
order("S10-81", "P1.21", 2,
      "A skydiver jumps from a plane. Put the statements in order to explain how she reaches terminal velocity.",
      [("Her weight is much bigger than the air resistance on her.", "She has only just started to move."),
       ("She accelerates downwards and falls faster and faster.", "There is a resultant force downwards."),
       ("The upward drag on her grows as she speeds up.", "Air resistance increases with speed."),
       ("The two forces on her become equal in size.", "The air resistance has grown to match her weight."),
       ("She stops accelerating and falls at a steady velocity.", "With no resultant force, her velocity stays the same: terminal velocity.")],
      "Weight is bigger than air resistance at first, so she accelerates. Air resistance grows with speed until it equals her weight. Then the resultant force is zero and she falls at terminal velocity.",
      ["terminal velocity", "air resistance", "resultant force"])
K(ORDER, ["S8-29", "S8-81", "S10-02", "S10-04", "S10-05", "S10-06", "S10-07", "S10-08", "S10-17", "S10-21", "S10-22", "S10-61", "S10-62"])

misc("S10-82", "P1.21", 2, "A student describes a raindrop falling at its terminal velocity.",
     ["The raindrop's weight acts downwards on it.",
      "Its velocity is constant, so its acceleration is zero.",
      "So the resultant force on it is zero.",
      "So there are no forces acting on the raindrop at all."], 3,
     [o("Forces still act: its weight is balanced by air resistance.", True),
      o("Forces still act: its weight is balanced by its mass.",
        why="Mass is not a force, so it can't balance anything. The air resistance on the raindrop balances its weight."),
      o("Forces still act: its weight is balanced by upthrust alone.",
        why="Upthrust from the air is tiny. It is the air resistance that grows until it balances the weight."),
      o("Forces still act: its weight keeps growing as it falls.",
        why="Its weight stays the same. The air resistance grew until it balanced the weight.")],
     "A resultant force of zero means the forces are balanced, not that there are none. At terminal velocity the air resistance on the raindrop equals its weight.",
     ["terminal velocity", "balanced forces", "air resistance"])
K(MISC, ["S7-62", "S7-81", "S10-01", "S10-04", "S10-08", "S10-17", "S10-62"])

twotier("S10-83", "P1.21", 2,
        "A coin and a feather are dropped at the same moment inside a long tube with all the air pumped out.",
        "Which reaches the bottom first?",
        [o("Both together", True),
         o("The coin first", why="In air the coin would land first, but with no air resistance nothing slows the feather."),
         o("The feather first", why="The feather still has weight in the tube, and nothing slows it down.")],
        "Why?",
        [o("With no air resistance, they have the same acceleration.", True, sup="Both together"),
         o("The coin has more weight, so it falls faster.", why="The coin's bigger weight has more mass to speed up, so its acceleration is the same.", sup="The coin first"),
         o("Heavier objects always fall faster than light ones.", why="Only in air, where air resistance matters more for the light ones. In a vacuum all objects fall together.", sup="The coin first"),
         o("With no air, the feather has no weight.", why="Weight is the force due to gravity, and gravity doesn't need air.", sup="The feather first")],
        "With no air, the only force on each object is its weight, so both accelerate at g and land together. In air, air resistance slows the feather far more than the coin.",
        ["weight", "air resistance", "acceleration"])
K(TWO, ["S5-08", "S9-81", "S10-18", "S10-19"])

# =====================================================================
# S11 Stopping distances
# =====================================================================
order("S11-81", "P1.19", 1,
      "A driver sees a hazard and makes an emergency stop. Put the events in order.",
      [("The driver sees the hazard ahead.", "The stopping distance is measured from here."),
       ("The car carries on at the same speed while she reacts.", "This is the thinking distance."),
       ("Her foot presses the brake pedal.", "Braking starts here."),
       ("Friction between the brakes and wheels slows the car.", "This is the braking distance."),
       ("The car comes to rest.", "Together, the thinking and braking distances make the stopping distance.")],
      "Stopping distance is the thinking distance plus the braking distance. The thinking distance is covered at full speed while the driver reacts; the braking distance is covered while the brakes slow the car.",
      ["stopping distance", "thinking distance", "braking distance"])
K(ORDER, ["S11-01", "S11-02", "S11-03", "S11-25"])

misc("S11-82", "P1.20", 2,
     "A driver drives along a dry road at 15 m/s, then at 30 m/s. A student explains the change in her stopping distance.",
     ["At 30 m/s the car travels twice as far each second.",
      "Her braking distance increases.",
      "Her thinking distance increases too.",
      "This is because her reaction time is longer at the higher speed."], 3,
     [o("Her reaction time stays the same: the car just goes further in that time.", True),
      o("Her reaction time stays the same: the road is dry, so the tyres grip well.",
        why="The grip affects the braking distance, not her reactions. The car simply goes further during the same reaction time."),
      o("Her reaction time stays the same: her brakes work as well at any speed.",
        why="The brakes affect the braking distance, not her reactions. The car simply goes further during the same reaction time."),
      o("Her reaction time stays the same: the car's mass has not changed.",
        why="Mass affects the braking distance, not her reactions. The car simply goes further during the same reaction time.")],
     "Speed doesn't change how quickly a driver reacts. At twice the speed the car covers twice the distance in the same reaction time, so the thinking distance doubles.",
     ["thinking distance", "reaction time"])
K(MISC, ["S11-11", "S11-12", "S11-14", "S11-17", "S11-18", "S11-21", "S11-28", "S11-62"])

twotier("S11-83", "P1.20", 2,
        "A car has worn, smooth tyres and is driven on a wet road. The driver is alert.",
        "Which part of the stopping distance is longer than usual?",
        [o("Braking distance only", True),
         o("Thinking distance only", why="An alert driver reacts as quickly as usual. The tyres and the road affect the braking."),
         o("Both of them", why="The tyres and the road don't change the driver's reaction time, so the thinking distance is the same.")],
        "Why?",
        [o("The tyres grip the road less, so the car slows more gently.", True, sup="Braking distance only"),
         o("Drivers take longer to react on wet roads.", why="A wet road doesn't change an alert driver's reaction time. It reduces the grip.", sup="Thinking distance only"),
         o("Anything wrong with the car makes both distances longer.", why="The car's condition affects braking. Thinking distance depends on the driver and the speed.", sup="Both of them"),
         o("Smooth tyres make it take longer to press the brake.", why="The tyres don't affect the driver's foot. They affect how well the car grips the road once braking starts.", sup="Thinking distance only")],
        "Worn tyres and a wet road both reduce the friction between the tyres and the road, so the braking distance is longer. The thinking distance depends on the driver's reaction time and the speed.",
        ["braking distance", "friction"])
K(TWO, ["S11-11", "S11-12", "S11-13", "S11-15", "S11-16", "S11-22", "S11-27", "S11-64"])

multi("S11-84", "P1.19", 2,
      "A student explains why a car's stopping distance is longer than its braking distance. Which statements would score marks? Choose all that apply.",
      [o("The car keeps moving while the driver reacts.", True),
       o("Stopping distance is the thinking distance plus the braking distance.", True),
       o("The brakes need time to warm up before they work.",
         why="Brakes work straight away. The extra distance is covered during the driver's reaction time."),
       o("The braking distance includes the reaction time.",
         why="The reaction time is part of the thinking distance, not the braking distance."),
       o("A faster car has a longer braking distance.",
         why="True, but it doesn't explain why stopping distance is longer than braking distance at any speed.")],
      "The car travels the thinking distance while the driver reacts, then the braking distance once the brakes are on. Stopping distance is the thinking distance plus the braking distance.",
      ["stopping distance", "thinking distance", "braking distance"])
K(SCORE, ["S11-01", "S11-02", "S11-03", "S11-31", "S11-61", "S11-81"])

# =====================================================================
# S12 Stretching and Hooke's law
# =====================================================================
typed("S12-81", "P1.24", 1,
      "Complete the definition. Elastic behaviour is when a material returns to its original shape when the ________ is removed.",
      "One word",
      ["load", "force", "loads", "forces", "weight", "weights", "mass", "masses", "stretching force", "deforming force", "the load", "the force"],
      ["extension", "length", "spring", "shape", "material", "limit", "stretch", "energy", "deformation", "pressure"],
      ["load", "Load.", "force", "weight", "masses", "the force", "forse"],
      ["extension", "length", "spring", "shape", "limit", "stretch"],
      "Elastic behaviour: a material returns to its original shape (or length) when the load is removed. Examiners give the second mark only for saying when the load (force) is removed.",
      ["elastic behaviour", "load"],
      rw={"extension": "The extension goes when the material recovers. What is removed is the load (force).",
          "length": "The material gets its original length back. What is removed is the load (force).",
          "spring": "The definition is about any material, and what is removed is the load (force).",
          "shape": "It gets its original shape back. What is removed is the load (force).",
          "material": "The material stays. What is removed is the load (force).",
          "limit": "The limit of proportionality belongs to Hooke's law. What is removed is the load (force).",
          "stretch": "What is removed is the load (force) that caused the stretch.",
          "energy": "What is removed is the load (force).",
          "deformation": "The deformation goes when the material recovers. What is removed is the load (force) that caused it.",
          "pressure": "Say the load (force)."},
      model="load")
K(DEF, ["S12-10", "S12-20", "S12-21", "S12-23", "S12-25", "S12-63"])

misc("S12-82", "P1.23", 2,
     "A spring is 10 cm long. With a 2 N load it is 14 cm long. A student predicts its length with a 4 N load, below its limit of proportionality.",
     ["The spring is 10 cm long with no load.",
      "With a 2 N load it is 14 cm long.",
      "It obeys Hooke's law, so its length is proportional to the load.",
      "So with a 4 N load it will be 28 cm long."], 2,
     [o("Extension is proportional, not length: the first 10 cm is there with no load.", True),
      o("Extension is proportional, not length: length is in cm, not in N.",
        why="Extension is in cm too. It is the extension that is proportional, because the original 10 cm is there even with no load."),
      o("Extension is proportional, not length: length is proportional only past the limit.",
        why="Past the limit of proportionality nothing is proportional. Extension is proportional because the original 10 cm is there with no load."),
      o("Extension is proportional, not length: the coils get thinner as it stretches.",
        why="The coils don't change like that. Extension is proportional because the original 10 cm is there with no load.")],
     "Hooke's law: extension is directly proportional to the force. Here 2 N gives 4 cm, so 4 N gives 8 cm of extension.\nLength = 10 + 8\n= 18 cm",
     ["Hooke's law", "extension"], carried=[3])
K(MISC, ["S12-06", "S12-07", "S12-11", "S12-12", "S12-18", "S12-19", "S12-61", "S12-62"])

order("S12-83", "P1.22", 1,
      "A student investigates how the extension of a spring depends on the force on it. Put the steps of her method in order.",
      [("Measure the length of the spring with no masses on it.", "This is the original length."),
       ("Hang one 100 g mass on the spring and measure its length.", "The first reading with a load."),
       ("Add more masses one at a time, measuring the length after each.", "Equal steps give a good spread of readings."),
       ("Take the original length away from each length.", "Extension is the stretched length minus the original length."),
       ("Plot a graph of extension against force.", "A straight line through the origin shows Hooke's law.")],
      "Measure the original length first, then the length after each load. Extension is the stretched length minus the original length. Plot extension against force.",
      ["extension", "original length", "force-extension graph"])
K(ORDER, ["S12-04", "S12-05", "S12-07", "S12-08", "S12-51", "S12-61", "S12-64", "S12-82"])

# =====================================================================
# S66 Momentum
# =====================================================================
mcq("S66-81", "P1.27", 1, "Which statement of the principle of conservation of momentum would score the mark?",
    [o("The total momentum before a collision equals the total momentum after it.", True),
     o("Momentum is conserved, so it stays the same when two objects collide.",
       why="Examiners give no mark for 'momentum is conserved': it only repeats the name. Say total momentum before equals total momentum after."),
     o("Each object has the same momentum after a collision as it had before.",
       why="Each object's momentum can change. It is the total that stays the same."),
     o("Kinetic energy is the same before and after any collision.",
       why="That is about energy, not momentum. The principle says the total momentum before equals the total momentum after.")],
    "The total momentum before a collision equals the total momentum after it, if no external forces act. It is true of explosions too.",
    ["conservation of momentum"])
K(DEF, ["S66-12", "S66-13", "S66-17", "S66-19", "S66-20", "S66-21", "S66-63", "S66-64"])

misc("S66-82", "P1.25", 2,
     "Trolley P (2 kg) moves to the right at 3 m/s. Trolley Q (3 kg) moves to the left at 2 m/s, towards P. A student works out their total momentum.",
     ["P's momentum is 2 × 3 = 6 kg m/s to the right.",
      "Q's momentum is 3 × 2 = 6 kg m/s to the left.",
      "The trolleys are moving towards each other.",
      "Momentum has no direction, so the total is 6 + 6 = 12 kg m/s."], 3,
     [o("The total is 0 kg m/s: P and Q move in opposite directions.", True),
      o("The total is 0 kg m/s: momentum is used up as they move.",
        why="Momentum isn't used up. The total is zero because momentum is a vector and the trolleys move in opposite directions."),
      o("The total is 0 kg m/s: Q is heavier, so its momentum is negative.",
        why="Mass doesn't decide the sign. Q's momentum is negative because Q moves to the left."),
      o("The total is 0 kg m/s: two trolleys always add up to zero.",
        why="Only here, where the momenta are equal and opposite. Momentum is a vector, so the direction counts.")],
     "Momentum is a vector. Taking right as positive, Q's momentum is 3 × (−2) = −6 kg m/s.\nTotal momentum = 6 + (−6)\n= 0 kg m/s",
     ["momentum", "vector"])
K(MISC, ["S1-12", "S66-07", "S66-10", "S66-17", "S66-18", "S66-19", "S66-20"])

twotier("S66-83", "P1.27", 2,
        "A trolley moving at 4 m/s hits an identical trolley at rest. They stick together. No external forces act.",
        "How fast do they move just after the collision?",
        [o("2 m/s", True),
         o("4 m/s", why="The same momentum is now carried by twice the mass, so the speed halves."),
         o("8 m/s", why="Momentum is conserved, not doubled. Twice the mass with the same momentum means half the speed.")],
        "Why?",
        [o("The same momentum is now shared by twice the mass.", True, sup="2 m/s"),
         o("The first trolley passes all its speed to the second.", why="The two move off together, so the momentum is shared by both trolleys.", sup="4 m/s"),
         o("Joining two trolleys doubles their total momentum.", why="The total momentum stays the same when no external forces act.", sup="8 m/s"),
         o("Their speed must stay the same for energy to be conserved.", why="Use momentum here: total momentum before = total momentum after.", sup="4 m/s")],
        "Momentum is conserved: the total before equals the total after. The second trolley is at rest, so its momentum before is 0. With m for each trolley:\n(m × 4) + 0 = 2m × v\nv = 4 ÷ 2\nv = 2 m/s",
        ["conservation of momentum"])
K(TWO, ["S66-12", "S66-13", "S66-21", "S66-63", "S66-81"])

# =====================================================================
# S67 Momentum and safety
# =====================================================================
order("S67-81", "P1.26", 2,
      "Put the statements in order to explain how an airbag protects a driver's head in a crash.",
      [("The car stops very suddenly.", "The crash brings the car to rest."),
       ("The driver's head keeps moving forwards into the airbag.", "Nothing has stopped the head yet."),
       ("The airbag squashes, so the head takes longer to stop.", "The bag gives way as the head pushes into it."),
       ("The head's momentum changes at a lower rate.", "The same change in momentum, over a longer time."),
       ("A smaller force acts on the head, so there is less injury.", "Force = change in momentum ÷ time.")],
      "The head's change in momentum is the same either way. The airbag makes the time taken longer, so the momentum changes at a lower rate and the force on the head is smaller.",
      ["momentum", "airbag", "force"])
K(ORDER, ["S67-12", "S67-13", "S67-14", "S67-15", "S67-16", "S67-20", "S67-21", "S67-28", "S67-63"])

misc("S67-82", "P1.26", 2, "A student explains how a seat belt that stretches protects a passenger in a crash.",
     ["The seat belt stretches a little as it stops the passenger.",
      "This makes the passenger's change in momentum smaller.",
      "So the force on the passenger is smaller.",
      "A belt that did not stretch would give a bigger force."], 1,
     [o("The change in momentum is the same: she still goes from the same speed to rest.", True),
      o("The change in momentum is the same: momentum is always conserved in a crash.",
        why="Conservation is about the total for everything in the crash. Her own change is the same because she goes from the same speed to rest."),
      o("The change in momentum is the same: momentum depends on mass, which is the same.",
        why="Momentum depends on velocity too. Her change is the same because she goes from the same speed to rest."),
      o("The change in momentum is the same: the belt stretches only after she has stopped.",
        why="The belt stretches while it stops her. Her change in momentum is the same because she goes from the same speed to rest.")],
     "The passenger's change in momentum is fixed: from her speed to rest. The stretching belt makes it take longer, so the momentum changes at a lower rate and the force is smaller.",
     ["momentum", "seat belt", "force"])
K(MISC, ["S67-12", "S67-13", "S67-16", "S67-20", "S67-63", "S67-81"])

multi("S67-83", "P1.26", 2,
      "A person jumps down from a wall and bends her knees as she lands. Which statements explain how this reduces the force on her legs? Choose all that apply.",
      [o("Bending her knees makes the landing take longer.", True),
       o("Her momentum changes at a lower rate.", True),
       o("Bending her knees makes her change in momentum smaller.",
         why="She goes from the same speed to rest either way, so the change in momentum is the same. It just takes longer."),
       o("Bending her knees means she lands at a lower speed.",
         why="She reaches the ground at the same speed. Bending her knees makes the stop take longer."),
       o("She has the same mass whether she bends her knees or not.",
         why="True, but it doesn't explain why the force is smaller.")],
      "Her change in momentum is the same either way. Bending her knees makes the time taken longer, so the momentum changes at a lower rate and the force on her legs is smaller.",
      ["momentum", "force"])
K(SCORE, ["S67-14", "S67-16", "S67-19", "S67-20", "S67-28", "S67-30", "S67-81", "S67-82"])

twotier("S67-84", "P1.28", 3,
        "Two balls of the same mass hit a wall at 10 m/s. Ball P stops dead. Ball Q bounces straight back at 10 m/s. Each is in contact with the wall for 0.1 s.",
        "Which ball has the bigger average force on it from the wall?",
        [o("Ball Q", True),
         o("Ball P", why="Q's momentum changes by more: from 10 m/s one way to 10 m/s the other way."),
         o("The same on both", why="They hit at the same speed, but Q's momentum changes by twice as much in the same time.")],
        "Why?",
        [o("Q's momentum changes by twice as much in the same time.", True, sup="Ball Q"),
         o("P loses all of its momentum, so its change is the biggest.", why="P's change is from 10 m/s to 0. Q's is from 10 m/s to −10 m/s: twice as much.", sup="Ball P"),
         o("Both hit at the same speed, so the change is the same.", why="What counts is the change in velocity: 10 m/s for P, 20 m/s for Q.", sup="The same on both"),
         o("A ball that bounces keeps its momentum, so less force acts.", why="Q's momentum reverses direction, which is a bigger change than stopping.", sup="Ball P")],
        "Force = change in momentum ÷ time. Q's velocity changes by 20 m/s and P's by 10 m/s, in the same 0.1 s, so the force on Q is twice the force on P.",
        ["momentum", "force", "rate of change of momentum"])
K(TWO, ["S1-16", "S67-06", "S67-09", "S67-11"])

# =====================================================================
# S68 Newton's third law
# =====================================================================
misc("S68-81", "P1.29", 2, "A tennis racket hits a ball. A student describes the forces between them.",
     ["The racket is much heavier, so it pushes harder on the ball than the ball pushes on it.",
      "So the ball's push on the racket is tiny.",
      "The ball flies off at high speed.",
      "The racket slows down only a little."], 0,
     [o("The two forces are equal in size: they are a Newton's third-law pair.", True),
      o("The two forces are equal in size: the racket and ball move at the same speed.",
        why="They move off at very different speeds. The forces are equal because they are a third-law pair."),
      o("The two forces are equal in size: Newton's first law says forces always balance.",
        why="The first law is about the forces on one object. These two act on different objects: a third-law pair."),
      o("The two forces are equal in size: the strings even out the difference.",
        why="There is no difference to even out. The forces are a third-law pair, so they are always equal.")],
     "By Newton's third law, the racket's force on the ball and the ball's force on the racket are equal in size and opposite in direction. The ball speeds off because its mass is much smaller.",
     ["Newton's third law"], carried=[1])
K(MISC, ["S68-06", "S68-08", "S68-09", "S68-20", "S68-21", "S68-27", "S68-63"])

multi("S68-82", "P1.29", 2,
      "A swimmer pushes off from the wall of a pool. Which statements explain why she moves away from the wall? Choose all that apply.",
      [o("Her feet push backwards on the wall.", True),
       o("The wall pushes forwards on her feet with an equal force.", True),
       o("The force from the wall acts on her, so she accelerates.", True),
       o("Her push makes the wall move backwards a long way.",
         why="The wall is fixed to the ground, so it doesn't move. The wall's push on her is what moves her."),
       o("The wall's force on her is smaller than her force on it.",
         why="The two forces are a third-law pair, so they are equal in size."),
       o("The water pushes against her as she glides away.",
         why="True, but that slows her down. It is the wall's push that moves her away.")],
      "She pushes backwards on the wall, and by Newton's third law the wall pushes forwards on her with an equal force. That force acts on her, so she accelerates away.",
      ["Newton's third law"])
K(SCORE, ["S68-06", "S68-11", "S68-14", "S68-24", "S68-28", "S68-81"])

twotier("S68-83", "P1.29", 2,
        "Two skaters stand still on ice, facing each other. Skater P has a mass of 50 kg and skater Q has a mass of 100 kg. P pushes Q.",
        "During the push, which skater has the bigger force on them?",
        [o("Both the same", True),
         o("Skater P, the lighter one", why="The forces are equal in size. P moves off faster because P has less mass."),
         o("Skater Q, the heavier one", why="Q is pushed, but Q pushes back on P with a force of the same size.")],
        "Why?",
        [o("The two forces are a third-law pair.", True, sup="Both the same"),
         o("P moves off faster, so P must feel the bigger force.", why="P moves faster because P has half the mass. The forces are equal.", sup="Skater P, the lighter one"),
         o("By Newton's second law, the heavier skater has the bigger force.", why="F = m × a links the force on one skater to its own acceleration. The two pushes are a third-law pair, so they are equal.", sup="Skater Q, the heavier one"),
         o("Only P pushes, so only Q has a force on it.", why="When P pushes Q, Q pushes back on P at the same moment.", sup="Skater Q, the heavier one")],
        "By Newton's third law, P's push on Q and Q's push on P are equal in size and opposite in direction. P has half the mass, so P gets twice the acceleration.",
        ["Newton's third law"])
K(TWO, ["S68-06", "S68-08", "S68-20", "S68-21", "S68-63", "S68-81", "S68-82"])

# =====================================================================
# S69 Moments
# =====================================================================
typed("S69-81", "P1.32", 1,
      "Complete the principle of moments. For a balanced object, the sum of the clockwise moments about a pivot equals the sum of the ________ moments.",
      "One word",
      ["anticlockwise", "anti-clockwise", "anti clockwise", "counterclockwise", "counter-clockwise", "counter clockwise"],
      ["clockwise", "upward", "downward", "balanced", "total", "opposite", "equal", "other", "turning", "momentum"],
      ["anticlockwise", "Anticlockwise.", "anti-clockwise", "anticlockwse", "counterclockwise"],
      ["clockwise", "upward", "downward", "opposite", "equal", "momentum"],
      "Principle of moments: for a balanced object, the sum of the clockwise moments about a pivot equals the sum of the anticlockwise moments.",
      ["principle of moments", "anticlockwise", "moment"],
      rw={"clockwise": "That is already on the other side. They balance against the anticlockwise moments.",
          "upward": "Moments are described by the way they turn. Say anticlockwise.",
          "downward": "Moments are described by the way they turn. Say anticlockwise.",
          "balanced": "Say which way they turn: anticlockwise.",
          "total": "Say which way they turn: anticlockwise.",
          "opposite": "Examiners want the word: anticlockwise.",
          "equal": "Say which way they turn: anticlockwise.",
          "other": "Examiners want the word: anticlockwise.",
          "turning": "Say which way they turn: anticlockwise.",
          "momentum": "That is a different quantity, and a common mix-up. Moments balance: clockwise and anticlockwise."},
      model="anticlockwise")
K(DEF, ["S69-12", "S69-16", "S69-18", "S69-62"])

misc("S69-82", "P1.30", 2, "A student explains why a door handle is fixed far from the hinges.",
     ["The door turns about its hinges, which act as the pivot.",
      "A push near the hinges has the bigger moment, as it is nearer the pivot.",
      "So the handle is put far away, to stop the door opening too easily.",
      "The push works best at right angles to the door."], 1,
     [o("A push far from the hinges has the bigger moment: the push acts at a greater distance from the pivot.", True),
      o("A push far from the hinges has the bigger moment: the door is lighter at the edge away from them.",
        why="The door is uniform, and its weight isn't what you turn. The moment is force × perpendicular distance from the pivot."),
      o("A push far from the hinges has the bigger moment: the hinges grip the door less at that edge.",
        why="The hinges grip the door the same wherever you push. The moment is force × perpendicular distance from the pivot."),
      o("A push far from the hinges has the bigger moment: the force has further to travel to reach them.",
        why="A force doesn't travel. The moment is force × perpendicular distance from the pivot, so more distance gives more moment.")],
     "The moment is the force × the perpendicular distance from the pivot. A handle far from the hinges gives a bigger moment for the same push, so the door opens easily.",
     ["moment", "pivot"], carried=[2])
K(MISC, ["S69-03", "S69-04", "S69-05", "S69-06"])

twotier("S69-83", "P1.31", 2, "A student balances a uniform ruler on one finger. Nothing else is on the ruler.",
        "Where must her finger be?",
        [o("Under its middle", True),
         o("Under one end", why="The ruler's weight acts at its middle, so it would turn and fall off."),
         o("Anywhere along it", why="Anywhere but the middle, the weight has a moment about her finger, so the ruler turns.")],
        "Why?",
        [o("Its centre of gravity is at its middle.", True, sup="Under its middle"),
         o("The weight of a ruler acts at each of its two ends.", why="A uniform ruler's weight acts at one point: its centre of gravity, at the middle.", sup="Under one end"),
         o("Weight is spread out, so it can't turn the ruler.", why="The weight acts as if it were all at the centre of gravity. Away from that point it has a moment.", sup="Anywhere along it"),
         o("Her finger can hold the ruler up wherever it is.", why="It can hold the weight up, but away from the middle the weight has a moment about her finger, so the ruler turns.", sup="Anywhere along it")],
        "The weight of an object acts through its centre of gravity. For a uniform ruler that is the middle. With her finger there, the weight has no moment about it, so the ruler balances.",
        ["centre of gravity", "weight", "moment"])
K(TWO, ["S69-07", "S69-08", "S69-09", "S69-10", "S69-64"])

order("S69-84", "P1.31", 2,
      "A student finds the centre of gravity of a flat piece of card. Put the steps of her method in order.",
      [("Make two small holes near different edges of the card.", "Each hole gives one line."),
       ("Hang the card from a pin through one hole, so it swings freely.", "It comes to rest with its centre of gravity below the pin."),
       ("Hang a plumb line from the pin and mark its line on the card.", "The centre of gravity is somewhere on this line."),
       ("Do the same from the other hole.", "This gives a second line."),
       ("Find where the two lines cross.", "That point is the centre of gravity.")],
      "A freely hanging object comes to rest with its centre of gravity directly below the pivot. Two lines from two pivots cross at the centre of gravity.",
      ["centre of gravity", "plumb line"])
K(ORDER, ["S69-07", "S69-08", "S69-10", "S69-83"])
