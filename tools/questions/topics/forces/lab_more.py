# New question families for the simulation tests (24 Dec): a retake of a star's lab test should be mostly fresh.
# Only kinds the labs can use: mcq, multi, numeric, columns (columns: 2 or 3 short answers each). Each is its own family.
# Exec'd by build_topic.py with the qlib helpers. Rules: data/questions/README.md.

# ---------------- S1 Scalars and vectors ----------------
mcq("S1-30", "P1.13", 2, "Take right as positive. A trolley moves to the left at 3 m/s. What is its velocity?",
    [o("−3 m/s", True),
     o("+3 m/s", why="That is 3 m/s to the right. Left is the negative direction here, so the velocity is −3 m/s.", cause="application"),
     o("3 m/s with no sign", why="That is its speed. A velocity also gives the direction, and here the sign shows it.", cause="knowledge"),
     o("−6 m/s", why="The sign is right, but the size of the velocity is the speed, 3 m/s. Nothing doubles it.", cause="application")],
    "Velocity is a vector, so its direction matters. With right as positive, a velocity to the left is negative: −3 m/s. Its speed is 3 m/s.",
    ["velocity", "speed", "vector", "direction"], not_with=["S1-12", "S1-91"])

multi("S1-31", "P1.13", 2, "Which of these describe a velocity? Choose all that apply.",
      [o("15 m/s upwards", True),
       o("3 m/s to the left", True),
       o("40 km/h north-east", True),
       o("15 m/s", why="That is a speed only. A velocity needs a direction as well.", cause="knowledge"),
       o("40 km/h", why="That is a speed only. A velocity needs a direction as well.", cause="knowledge")],
      "A velocity is a speed in a given direction, so it has a size and a direction. Any unit of speed will do.",
      ["velocity", "speed", "direction"], not_with=["S1-17", "S1-19"])

mcq("S1-32", "P1.14", 2, "On a force diagram, 1 cm stands for 10 N. Which arrow shows a force of 20 N to the left?",
    [o("2 cm long, pointing left", True),
     o("2 cm long, pointing right", why="The length is right, but the arrow must point the way the force acts: left."),
     o("20 cm long, pointing left", why="Each 1 cm stands for 10 N, so 20 N needs 20 ÷ 10 = 2 cm.", cause="application"),
     o("20 cm long, pointing right", why="Each 1 cm stands for 10 N, so 20 N needs 2 cm. The arrow must also point left, the way the force acts.", cause="application")],
    "A force arrow shows both parts of the vector: its length gives the size (20 N ÷ 10 N per cm = 2 cm) and it points in the direction of the force.",
    ["force", "vector", "scale"], not_with=["S1-27"])

mcq("S1-33", "P1.13", 2, "Which pair has one scalar quantity and one vector quantity?",
    [o("Mass and weight", True),
     o("Speed and distance", why="Both of these are scalars: neither has a direction.", cause="knowledge"),
     o("Force and acceleration", why="Both of these are vectors: each has a direction.", cause="knowledge"),
     o("Time and energy", why="Both of these are scalars: neither has a direction.", cause="knowledge")],
    "Mass is a scalar: it has a size only. Weight is a force, so it is a vector: it acts downwards.",
    ["scalar", "vector", "mass", "weight"], not_with=["S1-03", "S1-04", "S1-06", "S1-24"])

cols("S1-34", "P1.14", 3, "Arrow A is twice as long as arrow B on the same force diagram. The arrows point opposite ways. How does force A compare with force B?",
     [("Size of A", [o("Twice as big", True),
                o("The same", why="On one diagram a longer arrow means a bigger force. A is twice as long, so it is twice the size.", cause="knowledge"),
                o("Half as big", why="The longer arrow is the bigger force, and A is the longer one.", cause="application")]),
      ("Direction", [o("Opposite", True),
                     o("The same", why="The arrows point opposite ways, so the forces act opposite ways.", cause="application"),
                     o("Can't tell", why="The way an arrow points shows the direction of the force, so you can tell: opposite.", cause="knowledge")])],
     "An arrow shows both parts of a force. Its length shows the size and the way it points shows the direction.",
     ["force", "vector", "direction"], not_with=["S1-27", "S1-32"])

mcq("S1-36", "P1.13", 3, "Which statement about speed and velocity is true?",
    [o("Objects with equal velocities have equal speeds", True),
     o("Objects moving opposite ways can't have equal speeds", why="Speed has no direction, so they can: 5 m/s left and 5 m/s right are the same speed.", cause="knowledge"),
     o("A steady speed always means a steady velocity", why="Its direction could be changing, as on a bend. Then its velocity is changing.", cause="application"),
     o("Velocity is speed without a direction", why="It is the other way round: velocity is speed in a given direction.", cause="knowledge")],
    "Velocity is speed in a given direction. The same velocity means the same size and the same direction, so the speeds must match. The same speed says nothing about direction.",
    ["velocity", "speed", "direction"], not_with=["S1-14", "S1-17", "S1-30"])

# ---------------- S2 Speed ----------------
multi("S2-31", "P1.4", 1, "Which of these are units of speed? Choose all that apply.",
      [o("m/s", True),
       o("km/h", True),
       o("m/s²", why="That is the unit of acceleration: how quickly the velocity changes.", cause="knowledge"),
       o("km", why="That is a unit of distance. A speed is a distance per unit of time.", cause="knowledge"),
       o("N", why="The newton is the unit of force.", cause="knowledge")],
      "A speed is a distance divided by a time, so its unit is a distance unit per time unit, such as m/s or km/h.",
      ["speed", "unit"], not_with=["S2-06"])

mcq("S2-32", "P1.4", 1, "A car's average speed is 20 m/s. What does this mean?",
    [o("It covers 20 m per second, on average", True),
     o("Its whole trip is 20 metres long", why="20 m is a distance. 20 m/s means 20 metres for every second.", cause="knowledge"),
     o("It takes 20 s to travel each metre", why="That is the wrong way round: m/s means metres per second.", cause="knowledge"),
     o("It speeds up by 20 m/s each second", why="That would be an acceleration of 20 m/s². Average speed is distance ÷ time.", cause="knowledge")],
    "Average speed = distance ÷ time. So 20 m/s means that, on average, the car covers 20 metres every second.",
    ["average speed", "unit"])

mcq("S2-33", "P1.5", 1, "A student times a toy car between a start line and a finish line. When should she stop the stopwatch?",
    [o("As the car crosses the finish line", True),
     o("When the car comes to a stop", why="The car may roll on past the line. Time only the distance you measured.", cause="application"),
     o("After exactly 5 s on the stopwatch", why="The time is what she is measuring, so she can't choose it in advance.", cause="knowledge"),
     o("When the car is halfway along", why="Then the time would not match the distance from start to finish.", cause="application")],
    "The time must match the distance measured. Start the stopwatch as the car crosses the start line and stop it as it crosses the finish line.",
    ["average speed", "stopwatch"], not_with=["S2-27", "S2-81"])

mcq("S2-34", "P1.5", 3, "A student times a toy car with a stopwatch. Why is her time more accurate over 5 m than over 0.5 m?",
    [o("Her reaction time is a smaller part of the total", True),
     o("The car speeds up, so it is easier to see", why="The car's motion doesn't change her reaction time. Over a longer time, the same delay matters less.", cause="application"),
     o("Her reaction time is shorter over long distances", why="Her reaction time stays about the same. It is the total time that gets bigger.", cause="knowledge"),
     o("A tape measure is more accurate than a ruler", why="The question is about the timing. The stopwatch error comes from her reaction time.", cause="application")],
    "Her reaction time adds about the same error each run. Over a longer distance the total time is bigger, so that error is a smaller fraction of it.",
    ["reaction time", "accuracy", "stopwatch"], not_with=["S2-22"])

mcq("S2-35", "P1.4", 3, "Cars A and B drive the same route. Car A has a greater average speed than car B. Which must be true?",
    [o("Car A took less time", True),
     o("Car A was faster at every moment", why="Average speed covers the whole trip. Car B could have been faster for part of it.", cause="knowledge"),
     o("Car A had the higher top speed", why="Car B could have had a higher top speed but stopped for longer.", cause="application"),
     o("Car A never stopped on the way", why="Car A could have stopped and still have taken less time overall.", cause="application")],
    "Average speed is total distance ÷ total time. Both cars cover the same distance, so the one with the greater average speed must have taken less time.",
    ["average speed", "distance", "time"], not_with=["S2-08", "S2-83"])

multi("S2-36", "P1.4", 3, "Which of these journeys have an average speed of 5 m/s? Choose all that apply.",
      [o("100 m in 20 s", True),
       o("1.5 km in 5 minutes", True),
       o("3 km in 10 minutes", True),
       o("20 m in 100 s", why="That is time ÷ distance. The speed is 20 ÷ 100 = 0.2 m/s.", cause="application"),
       o("5 km in 1 hour", why="That is 5 km/h, not 5 m/s: 5000 m ÷ 3600 s is about 1.4 m/s.", cause="technique")],
      "Change to metres and seconds, then use average speed = distance ÷ time. For example, 1.5 km in 5 minutes is 1500 m ÷ 300 s = 5 m/s.",
      ["average speed", "unit"], not_with=["S2-04", "S2-07", "S2-83"])

# ---------------- S9 Weight and gravitational field strength ----------------
mcq("S9-31", "P1.18", 1, "A 1 kg bag of feathers and a 1 kg block of iron are both on Earth. How do their weights compare?",
    [o("They weigh the same", True),
     o("The iron block weighs more", why="Weight depends on mass and g, not on what the object is made of. Both have a mass of 1 kg.", cause="knowledge"),
     o("The feathers weigh more", why="The bag is bigger, but its mass is the same 1 kg, so its weight is the same.", cause="knowledge"),
     o("You need their volumes to tell", why="W = m × g has no volume in it. The same mass in the same field has the same weight.", cause="knowledge")],
    "W = m × g. Both have a mass of 1 kg and both are on Earth, where g = 10 N/kg, so each weighs 10 N.",
    ["weight", "mass", "gravitational field strength"])

multi("S9-32", "P1.18", 2, "Which of these would change an object's weight? Choose all that apply.",
      [o("Taking it to Mars", True),
       o("Cutting a piece off it", True),
       o("Squashing it into a ball", why="Its mass and g stay the same, so W = m × g stays the same.", cause="application"),
       o("Melting it", why="Melting doesn't change its mass, so its weight on Earth stays the same.", cause="application"),
       o("Turning it upside down", why="Its mass and g don't change, so neither does its weight.", cause="application")],
      "W = m × g, so the weight changes only if the mass or the gravitational field strength changes. g is smaller on Mars, and cutting a piece off lowers the mass.",
      ["weight", "mass", "gravitational field strength"], not_with=["S9-19", "S9-82"])

mcq("S9-33", "P1.18", 3, "An astronaut's weight on a planet is 2.5 times her weight on Earth, where g = 10 N/kg. What is g on the planet?",
    [o("25 N/kg", True),
     o("4 N/kg", why="That is 10 ÷ 2.5. Her mass is the same, so g must be 2.5 times bigger: 2.5 × 10.", cause="application"),
     o("12.5 N/kg", why="Don't add. Her mass is the same, so W = m × g increases by the same factor as g.", cause="application"),
     o("2.5 N/kg", why="2.5 is how many times bigger g is, not the value of g itself.", cause="application")],
    "Her mass is the same everywhere. W = m × g, so if her weight is 2.5 times bigger, g is 2.5 times bigger too: 2.5 × 10 = 25 N/kg.",
    ["weight", "gravitational field strength", "mass"])

v = []
for place, g, m in [("Mars", 3.7, 30), ("the Moon", 1.6, 50), ("the Moon", 1.6, 25), ("Mars", 3.7, 40), ("Pluto", 0.6, 20), ("Mars", 3.7, 60)]:
    dg = round(10 - g, 1)
    v.append({"place": place, "g": g, "dg": "%g" % dg, "dW": "%g" % round(m * dg, 1), "dWn": round(m * dg, 1), "gn": g, "m": m, "answer": m})
numeric("S9-34", "P1.18", 3, "An object weighs {dW} N less on {place} than on Earth. On Earth, g = 10 N/kg. On {place}, g = {g} N/kg. What is the mass of the object?", "kg", v,
        "Difference in weight = m × difference in g\nDifference in g = 10 − {g}\nDifference in g = {dg} N/kg\n{dW} = m × {dg}\nm = {dW} ÷ {dg}\nm = {m} kg",
        ["weight", "mass", "gravitational field strength"], wrong_from=["dWn/10", "dWn/gn", "dWn/(10+gn)", "dWn*(10-gn)"])

mcq("S9-35", "P1.18", 3, "Far out in space, away from any star or planet, g is almost 0. What does a 1000 kg probe have there?",
    [o("Almost no weight, but a mass of 1000 kg", True),
     o("Almost no weight and almost no mass", why="Mass is the amount of matter in the probe. That doesn't change when g changes.", cause="knowledge"),
     o("A weight of 10 000 N, as on Earth", why="That is its weight on Earth. W = m × g, and here g is almost 0.", cause="application"),
     o("A mass of almost 0, but some weight", why="It is the other way round: its mass stays 1000 kg, and W = m × g is almost 0.", cause="knowledge")],
    "Its mass stays 1000 kg wherever it is. W = m × g, and with g almost 0 its weight is almost 0 too.",
    ["weight", "mass", "gravitational field strength"], not_with=["S9-81"])

# ---------------- S67 Momentum and safety ----------------
mcq("S67-32", "P1.28", 1, "A change in momentum, in kg m/s, is divided by the time taken, in s. What is the unit of the answer?",
    [o("N", True),
     o("kg m/s", why="That is the unit of momentum. Dividing it by a time gives the rate of change of momentum: a force.", cause="knowledge"),
     o("J", why="The joule is the unit of energy. Change in momentum ÷ time is a force.", cause="knowledge"),
     o("m/s²", why="That is the unit of acceleration. The mass is part of the momentum, so the answer is a force.", cause="knowledge")],
    "F = (mv − mu) ÷ t, so kg m/s divided by s gives a force, in newtons (N).",
    ["momentum", "force", "unit"])

mcq("S67-33", "P1.28", 1, "In F = (mv − mu) ÷ t, what does mv stand for?",
    [o("The final momentum", True),
     o("The starting momentum", why="That is mu: the mass times the starting velocity, u.", cause="knowledge"),
     o("The change in momentum", why="The change is mv − mu: the final momentum minus the starting momentum.", cause="knowledge"),
     o("Its velocity at the end", why="The final velocity is v. Multiplying it by the mass, m, gives the final momentum.", cause="knowledge")],
    "Momentum = mass × velocity. v is the final velocity, so mv is the final momentum. mu is the starting momentum, and mv − mu is the change.",
    ["momentum", "velocity"], not_with=["S67-05"])

mcq("S67-34", "P1.28", 1, "The resultant force on a moving object is zero. What happens to its momentum?",
    [o("It stays the same", True),
     o("It falls to zero", why="A force is needed to change momentum. With no resultant force, it keeps the momentum it has.", cause="knowledge"),
     o("It increases steadily", why="Momentum changes only when there is a resultant force, and here there is none.", cause="knowledge"),
     o("It decreases steadily", why="Momentum changes only when there is a resultant force, and here there is none.", cause="knowledge")],
    "F = (mv − mu) ÷ t. With a resultant force of zero, the change in momentum is zero: the object keeps the same momentum.",
    ["momentum", "resultant force"])

mcq("S67-35", "P1.28", 2, "A car moving east slows down. Which way does its change in momentum point?",
    [o("West, against its motion", True),
     o("East, the way it moves", why="Its momentum east is getting smaller, so the change points the other way: west.", cause="application"),
     o("Down, towards the road", why="The car slows along the road, so its momentum changes along the road, not downwards.", cause="application"),
     o("It has no direction", why="Momentum is a vector, so a change in momentum has a direction too.", cause="knowledge")],
    "Momentum is a vector. The car's momentum east is getting smaller, so the change in momentum points west. The resultant force on it points west too.",
    ["momentum", "vector", "resultant force"])

# ---------------- S8 Force, mass and acceleration ----------------
mcq("S8-31", "P1.17", 1, "A 900 kg car and a 1800 kg van have the same acceleration. Which has the bigger resultant force on it?",
    [o("The 1800 kg van", True),
     o("The 900 kg car", why="F = m × a. With the same acceleration, the bigger mass needs the bigger force.", cause="knowledge"),
     o("Both have the same force", why="The same force would give the lighter car the bigger acceleration. Here the accelerations match, so the forces don't.", cause="application"),
     o("You need to know their speeds", why="F = m × a has no speed in it. The mass and the acceleration are enough.", cause="knowledge")],
    "F = m × a. Both have the same acceleration, so the force goes with the mass: the 1800 kg van needs twice the resultant force.",
    ["resultant force", "mass", "acceleration"])

mcq("S8-32", "P1.17", 1, "The resultant force on a 5 kg trolley is 0 N. What is its acceleration?",
    [o("0 m/s²", True),
     o("5 m/s²", why="That is the mass in kg, not an acceleration. F = m × a, and F is 0.", cause="application"),
     o("0.2 m/s²", why="That is 1 ÷ 5. The force is 0, so there is nothing to make it accelerate.", cause="application"),
     o("10 m/s²", why="That is g on Earth. The resultant force here is 0, so the acceleration is 0.", cause="knowledge")],
    "F = m × a. Here 0 = 5 × a, so the acceleration is 0 m/s². With no resultant force, the trolley stays still or keeps moving at a steady velocity.",
    ["resultant force", "acceleration"], not_with=["S8-08"])

mcq("S8-33", "P1.17", 1, "What is 1 newton (1 N)?",
    [o("The force that accelerates 1 kg at 1 m/s²", True),
     o("The force that moves 1 kg at 1 m/s", why="A force is needed to change the velocity, not to keep it. 1 N gives 1 kg an acceleration of 1 m/s².", cause="knowledge"),
     o("The weight of a mass of 1 kg on Earth", why="On Earth 1 kg weighs 10 N, not 1 N.", cause="knowledge"),
     o("The force that lifts 1 kg at 1 m/s", why="Lifting 1 kg at a steady speed on Earth takes 10 N, to balance its weight.", cause="knowledge")],
    "F = m × a. A force of 1 N gives a mass of 1 kg an acceleration of 1 m/s², so 1 N is 1 kg m/s².",
    ["newton", "force", "acceleration"], not_with=["S8-23"])

mcq("S8-34", "P1.17", 1, "The resultant force on a trolley acts to the right. Which way does it accelerate?",
    [o("To the right", True),
     o("To the left", why="The acceleration is always in the same direction as the resultant force.", cause="knowledge"),
     o("It depends which way it is moving", why="It may be moving either way, but its acceleration is in the direction of the resultant force: to the right.", cause="knowledge"),
     o("It doesn't accelerate", why="A resultant force always causes an acceleration, in the direction of the force.", cause="knowledge")],
    "F = m × a, and force and acceleration are both vectors. The acceleration always points the same way as the resultant force. If the trolley moves left, it slows down.",
    ["resultant force", "acceleration", "direction"], not_with=["S8-24"])

# ---------------- S68 Newton's third law ----------------
mcq("S68-30", "P1.29", 1, "Which forces come in Newton's third-law pairs?",
    [o("Every type of force", True),
     o("Only contact forces", why="Forces at a distance come in pairs too: the Earth pulls the Moon, and the Moon pulls the Earth.", cause="knowledge"),
     o("Only gravitational forces", why="Contact, magnetic and electric forces come in pairs too. Every force does.", cause="knowledge"),
     o("Only forces on moving objects", why="The law holds whether or not things move: a book on a table pushes down, and the table pushes up on it.", cause="knowledge")],
    "Newton's third law holds for every force. If body A exerts a force on body B, then B exerts an equal and opposite force of the same type on A.",
    ["Newton's third law", "force"])

mcq("S68-31", "P1.29", 1, "A car speeds up. Its tyres push the road backwards. How big is the road's forward push on the tyres?",
    [o("Equal to the tyres' push", True),
     o("Bigger than the tyres' push", why="The car speeds up because of the forces on the car, not because the pair is unequal. The two forces in a pair are always equal.", cause="knowledge"),
     o("Smaller than the tyres' push", why="The two forces in a third-law pair are always equal in size.", cause="knowledge"),
     o("Zero, as the road doesn't move", why="The road still pushes back. A body doesn't have to move to exert a force.", cause="knowledge")],
    "The tyres' push on the road and the road's push on the tyres are a Newton's third-law pair, so they are equal and opposite, even while the car speeds up.",
    ["Newton's third law", "force", "friction"], not_with=["S68-14", "S68-15"])

multi("S68-32", "P1.29", 3, "A woman stands in a lift that is speeding up as it goes up. Which of these are true? Choose all that apply.",
      [o("Her push on the floor equals the floor's push on her", True),
       o("The floor's push on her is bigger than her weight", True),
       o("The floor's push on her equals her weight", why="She is speeding up upwards, so there is a resultant force upwards. The floor's push must be bigger than her weight.", cause="application"),
       o("Her weight and the floor's push are a third-law pair", why="Both act on her, and they are different types of force. The partner of the floor's push is her push on the floor.", cause="knowledge"),
       o("The floor pushes her harder than she pushes the floor", why="Those two forces are a third-law pair, so they are always equal, even while the lift speeds up.", cause="knowledge")],
      "Her push on the floor and the floor's push on her are a third-law pair: always equal. Her weight is a different force. It is smaller than the floor's push, so there is a resultant force upwards.",
      ["Newton's third law", "weight", "resultant force"], not_with=["S68-07", "S68-19"])

# ---------------- S5 Velocity-time graphs ----------------
cols("S5-30", "P1.7", 1, "On a velocity-time graph, what goes on each axis?",
     [("Across (x-axis)", [o("Time", True),
                           o("Velocity", why="Velocity goes up the side. A velocity-time graph shows velocity against time, with time along the bottom.", cause="knowledge"),
                           o("Distance", why="Distance is not on a velocity-time graph at all. It comes from the area under the line.", cause="knowledge")]),
      ("Up (y-axis)", [o("Velocity", True),
                       o("Time", why="Time goes along the bottom. Velocity goes up the side.", cause="knowledge"),
                       o("Distance", why="Distance goes up the side of a distance-time graph. Here it is velocity.", cause="knowledge")])],
     "A velocity-time graph has time along the x-axis and velocity up the y-axis, so you can read the velocity at any time.",
     ["velocity-time graph", "axis"])

mcq("S5-31", "P1.8", 1, "The gradient of a velocity-time graph is 3 m/s². What does this tell you?",
    [o("Its velocity rises by 3 m/s each second", True),
     o("The object moves 3 m in every second", why="That would be a steady velocity of 3 m/s. The gradient here is how fast the velocity changes.", cause="knowledge"),
     o("The object has a velocity of 3 m/s", why="The velocity is read off the graph. The gradient is the acceleration: the change in velocity each second.", cause="knowledge"),
     o("The object travels 3 m in total", why="Distance comes from the area under the line, not from the gradient.", cause="knowledge")],
    "The gradient of a velocity-time graph is the acceleration. 3 m/s² means the velocity increases by 3 m/s in every second.",
    ["gradient", "acceleration", "velocity-time graph"], not_with=["S5-10"])

mcq("S5-32", "P1.9", 1, "On a velocity-time graph, velocity is in m/s and time is in s. What is the unit of the area under the line?",
    [o("m", True),
     o("m/s", why="That is the unit up the side. Area is height × width: m/s × s = m.", cause="application"),
     o("m/s²", why="That is the unit of the gradient: m/s ÷ s. The area is m/s × s = m.", cause="application"),
     o("s", why="That is the unit along the bottom. Area is height × width: m/s × s = m.", cause="application")],
    "Area = height × width, so its unit is m/s × s = m. The area under a velocity-time graph is the distance travelled.",
    ["area", "distance", "velocity-time graph"], not_with=["S5-17", "S5-21"])

mcq("S5-33", "P1.7", 2, "The lines for two cars on one velocity-time graph cross at 5 s. What is the same for both cars at 5 s?",
    [o("Their velocities", True),
     o("Their positions", why="That would be true where lines cross on a distance-time graph. Here the crossing shows equal velocities.", cause="knowledge"),
     o("Their accelerations", why="The accelerations are the gradients. The lines cross, so their gradients are different.", cause="application"),
     o("The distances they have gone", why="The distances are the areas under the lines up to 5 s, and these can be different.", cause="application")],
    "A point on a velocity-time graph gives a velocity at a time. Where two lines cross, both cars have the same velocity at that moment.",
    ["velocity-time graph", "velocity"])

mcq("S5-34", "P1.9", 3, "Car A speeds up steadily from rest to 20 m/s in 10 s. Car B moves at a steady 10 m/s for 10 s. Which travels further?",
    [o("They go the same distance", True),
     o("Car A, as it ends faster", why="A is faster at the end but slower at the start. Its area is ½ × 10 × 20 = 100 m.", cause="application"),
     o("Car B, as it starts faster", why="B is faster at first but A catches up. B's area is 10 × 10 = 100 m.", cause="application"),
     o("Car A, as it accelerates", why="Accelerating doesn't by itself mean going further. Compare the areas: 100 m each.", cause="application")],
    "Distance is the area under the velocity-time graph. Car A: a triangle, ½ × 10 × 20 = 100 m. Car B: a rectangle, 10 × 10 = 100 m. They go the same distance.",
    ["area", "distance", "velocity-time graph"], not_with=["S5-20"])

# ---------------- S3 Distance-time graphs (level 3, 24 Dec) ----------------
mcq("S3-37", "P1.3", 2, "On a distance-time graph, two straight lines start at the origin. Line A reaches 100 m at 20 s. Line B reaches 60 m at 10 s. What is the difference between their speeds?",
    [o("1 m/s", True),
     o("4 m/s", why="That divides 100 − 60 by 20 − 10. Work out each line's own gradient: 100 ÷ 20 = 5 m/s and 60 ÷ 10 = 6 m/s.", cause="application"),
     o("40 m/s", why="That is the difference in distance, 100 − 60, not in speed. Work out each gradient first.", cause="application"),
     o("11 m/s", why="That adds the two speeds. The difference is 6 − 5 = 1 m/s.", cause="application")],
    "Speed is the gradient of a distance-time graph.\nA: 100 ÷ 20 = 5 m/s\nB: 60 ÷ 10 = 6 m/s\nB is faster, by 1 m/s.",
    ["gradient", "speed", "distance-time graph"], not_with=["S3-21", "S3-63"])

mcq("S3-38", "P1.3", 3, "Why can't a distance-time graph for a real object have a vertical section?",
    [o("It would mean moving a distance in no time", True),
     o("It would mean the object had stopped", why="Stopped is a flat (horizontal) line. A vertical line means distance changes with no time passing.", cause="knowledge"),
     o("It would mean the object went backwards", why="Going back towards the start makes the line slope down. A vertical line means distance changes with no time passing.", cause="knowledge"),
     o("It would show a speed that is too low", why="A steeper line means a faster speed. A vertical line would mean an impossibly fast one: distance with no time.", cause="application")],
    "The gradient is the speed. A vertical line has no change in time, so it would mean an infinite speed, which no real object can have.",
    ["gradient", "speed", "distance-time graph"], not_with=["S3-02", "S3-23"])

v = []
for t1, d1, t2, d2 in [(10, 250, 40, 850), (5, 60, 25, 220), (20, 250, 60, 650), (4, 30, 12, 70), (10, 120, 30, 280), (15, 150, 45, 390)]:
    sp = (d2 - d1) / (t2 - t1)
    v.append({"t1": t1, "d1": d1, "t2": t2, "d2": d2, "dd": d2 - d1, "dt": t2 - t1, "ans": "%g" % sp, "answer": sp})
numeric("S3-39", "P1.3", 2, "A train's distance-time graph is a straight line. It shows {d1} m at {t1} s and {d2} m at {t2} s. What is the train's speed?", "m/s", v,
        "speed = gradient of the line\nspeed = ({d2} − {d1}) ÷ ({t2} − {t1})\nspeed = {dd} ÷ {dt}\nspeed = {ans} m/s",
        ["gradient", "speed", "distance-time graph"], wrong_from=["d2/t2", "d1/t1", "(d2+d1)/(t2+t1)", "(t2-t1)/(d2-d1)"], not_with=["S3-03", "S3-19", "S3-36"])

mcq("S3-40", "P1.3", 3, "Cars P and Q have straight lines on a distance-time graph. P's line is twice as steep as Q's. Q travels 300 m in 1 minute. How far does P travel in 20 s?",
    [o("200 m", True),
     o("100 m", why="That is how far Q goes in 20 s. P is twice as fast, so it goes twice as far: 200 m.", cause="application"),
     o("600 m", why="That is how far P goes in a whole minute. 20 s is a third of that: 200 m.", cause="application"),
     o("50 m", why="That halves Q's distance instead of doubling it. A steeper line means a faster car.", cause="knowledge")],
    "Twice as steep means twice the speed.\nQ: 300 ÷ 60 = 5 m/s\nP: 2 × 5 = 10 m/s\nIn 20 s, P goes 10 × 20 = 200 m.",
    ["gradient", "speed", "distance-time graph"], not_with=["S3-10", "S3-37"])


# ---------------- 24 Dec evening: more S1 retake questions for the lab test ----------------
mcq("S1-38", "P1.13", 2, "A runner goes once round a 400 m track and finishes where she started. Which is true?",
    [o("Distance 400 m, displacement zero", True),
     o("Distance 400 m, displacement 400 m", why="Displacement is how far she ends up from the start, in a direction. She ends at the start, so it is zero.", cause="knowledge"),
     o("Distance zero, displacement 400 m", why="That is the wrong way round. Distance counts the whole 400 m run; displacement is from start to finish.", cause="knowledge"),
     o("Distance zero, displacement zero", why="She did run 400 m. Distance is a scalar that counts the whole path.", cause="knowledge")],
    "Distance is a scalar: the whole length of the path, 400 m. Displacement is a vector: how far, and in which direction, she ends up from the start. She ends at the start, so it is zero.",
    ["distance", "displacement", "scalar", "vector"])

multi("S1-39", "P1.13", 2, "Two cars have the same velocity. Which of these must be true? Choose all that apply.",
      [o("They have the same speed", True),
       o("They are moving in the same direction", True),
       o("They have the same mass", why="Velocity says nothing about mass."),
       o("They are in the same place", why="Two cars can move at the same velocity in different places, such as in two lanes."),
       o("They have travelled the same distance", why="Velocity is how fast and which way now. It doesn't tell you how far each car has gone.")],
      "Velocity is speed in a given direction. The same velocity means the same speed and the same direction.",
      ["velocity", "speed", "vector"], not_with=["S1-12", "S1-36"])

mcq("S1-40", "P1.14", 3, "A box is pushed to the right with a force of 30 N. A friction force of 30 N acts on it. A student says the two forces are the same. What is wrong with this statement?",
    [o("They are the same size but act in opposite directions", True),
     o("Friction is a scalar, so it can't be compared", why="Friction is a force, so it is a vector, with a size and a direction.", cause="knowledge"),
     o("Forces only have a direction while the box moves", why="A force always has a direction, whether or not the box moves.", cause="knowledge"),
     o("Friction is always smaller than the push", why="Friction can equal the push. Here both are 30 N.", cause="knowledge")],
    "Force is a vector, so a force is only fully described by its size and its direction. These forces have the same size, 30 N, but friction acts to the left, against the push.",
    ["force", "vector", "direction"], not_with=["S1-25", "S1-29"])

mcq("S1-41", "P1.13", 3, "Temperature can be written with a minus sign, such as −5 °C. Is temperature a vector?",
    [o("No: −5 °C means colder than zero, not a direction", True),
     o("Yes: the minus sign gives its direction", why="The minus sign means colder than 0 °C. Temperature has no direction in space.", cause="knowledge"),
     o("Yes: anything that can be negative is a vector", why="A scalar can be negative too. A vector has a direction in space, which temperature doesn't.", cause="knowledge"),
     o("No: temperature is too small to have a direction", why="Size has nothing to do with it. Temperature has no direction in space, whatever its value.", cause="knowledge")],
    "A vector has a size and a direction in space. A minus sign on a temperature means below 0 °C, not a direction, so temperature is a scalar.",
    ["scalar", "vector"], not_with=["S1-18"])

mcq("S1-42", "P1.13", 3, "A car is moving forwards and slowing down. Which way does its acceleration act?",
    [o("Backwards, opposite to its velocity", True),
     o("Forwards, the way the car is moving", why="Forwards acceleration would make the car go faster. It is slowing down, so the acceleration acts backwards.", cause="application"),
     o("It has no direction, because it is negative", why="Acceleration is a vector, so it always has a direction. Negative here means backwards.", cause="knowledge"),
     o("Upwards, away from the road", why="The change in velocity is along the road. Slowing down means the acceleration acts backwards.", cause="application")],
    "Acceleration is a vector. A car slowing down while moving forwards has its velocity getting smaller, so its acceleration acts backwards, opposite to its velocity.",
    ["acceleration", "vector", "velocity"])


# ---------------- 24 Dec night: easier S4 questions for the lab test (the test had one easy question) ----------------
mcq("S4-30", "P1.6", 1, "The velocity of a car increases by 6 m/s every second. What is its acceleration?",
    [o("6 m/s²", True),
     o("3 m/s²", why="That halves it. A rise of 6 m/s each second is an acceleration of 6 m/s².", cause="knowledge"),
     o("0.17 m/s²", why="That is 1 ÷ 6. A rise of 6 m/s each second is an acceleration of 6 m/s².", cause="knowledge"),
     o("36 m/s²", why="That is 6 × 6. A rise of 6 m/s each second is an acceleration of 6 m/s².", cause="knowledge")],
    "Acceleration is the change in velocity per second. A rise of 6 m/s every second is an acceleration of 6 m/s².",
    ["acceleration", "velocity"], not_with=["S4-12", "S4-01"])

mcq("S4-31", "P1.10", 1, "A runner starts from rest and speeds up. A student uses v² = u² + (2 × a × s). What value should she use for u?",
    [o("0 m/s", True),
     o("1 m/s", why="u is the initial velocity. Starting from rest means it is 0 m/s.", cause="knowledge"),
     o("The runner's final speed", why="That is v, the final velocity. u is the initial velocity: 0 m/s from rest.", cause="knowledge"),
     o("9.8 m/s", why="That is about the size of g, which is an acceleration, not a starting velocity. From rest, u = 0 m/s.", cause="knowledge")],
    "In v² = u² + (2 × a × s), u is the initial velocity. \"From rest\" means it starts with u = 0 m/s.",
    ["initial velocity", "rest"], not_with=["S4-21", "S4-13", "S4-19"])

cols("S4-32", "P1.6", 1, "In a = (v − u) ÷ t, what does each letter stand for? Choose one answer in each column.",
     [("v", [o("final velocity", True), o("initial velocity", why="That is u. v is the final velocity.", cause="knowledge"), o("volume", why="Here v is a velocity: the final velocity.", cause="knowledge")]),
      ("u", [o("initial velocity", True), o("final velocity", why="That is v. u is the initial velocity.", cause="knowledge"), o("time", why="Time is t. u is the initial velocity.", cause="knowledge")])],
     "v is the final velocity and u is the initial velocity, so v − u is the change in velocity. Dividing by the time t gives the acceleration.",
     ["acceleration", "velocity"], not_with=["S4-17"])
