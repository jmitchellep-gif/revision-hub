# Matter: the website-marked question kinds John approved (22-23 Dec 2026), mixed into every Star check.
# Learn holds the activities and worked examples; Check holds the questions, and every kind sits in it together.
# Kinds: Definition (choose the one that scores, or fill the key word), Explain, in two steps, Choose the statements
# that score, Put in order (only where physics fixes the order), Spot the misconception.
# Model: tools/questions/radioactivity_kinds.py and topics/forces, electricity, waves and energy kinds.py.
# use = ["check", "fix"] (add()'s default). Definitions: specific heat capacity uses the wording in
# data/definitions.json; density, pressure and the Kelvin scale are defined by the spec itself.
# Levels (23 Dec): extra recall (level 1) items for S40, S41, S43 and S44, written to sit together in one check.
# Cross-star giveaways between items that were already in the pool: zz_cross_star.py (it must run after the others).


def K(kind, nw=(), **extra):
    """Label the item just added with its kind and the families it must never share a check with."""
    it = items[-1]
    if kind:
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

# Items that show density = mass ÷ volume, or pressure = force ÷ area, in their stems, options or lines.
RHO_EQ = ["S37-01", "S37-19", "S37-20", "S37-21", "S37-26", "S37-61", "S37-62", "S37-63", "S37-64", "S38-20", "S38-61", "S38-64"]
P_EQ = ["S39-01", "S39-02", "S39-20", "S39-21", "S39-22", "S39-61", "S39-62", "S39-63", "S39-64",
        "S41-04", "S41-06", "S41-18", "S41-19", "S41-22", "S41-61", "S41-63", "S41-64"]

# =====================================================================
# S37 Density
# =====================================================================
mcq("S37-81", "P5.3", 1, "Which definition of density is correct?",
    [o("The mass of a material per unit volume", True),
     o("The weight of a material per unit volume",
       why="Weight is a force, measured in newtons. Density is the mass per unit volume, in kg/m³ or g/cm³."),
     o("The volume of a material per unit mass",
       why="That is the wrong way up. Density is the mass per unit volume: density = mass ÷ volume."),
     o("The mass of a material times its volume",
       why="Density is mass ÷ volume, not mass × volume: it is the mass per unit volume.")],
    "Density is the mass of a material per unit volume: density = mass ÷ volume. It is measured in kg/m³ or g/cm³. Weight is a force, so it doesn't belong in the definition.",
    ["density", "mass", "volume"])
K(DEF, RHO_EQ + ["S37-02"])

misc("S37-82", "P5.3", 2, "A bag of feathers and a small block of iron each have a mass of 1 kg. A student compares their densities.",
     ["The feathers and the iron each have a mass of 1 kg.",
      "Objects with equal masses always have equal densities.",
      "So the feathers are just as dense as the iron.",
      "So 1 cm³ of feathers has the same mass as 1 cm³ of iron."], 1,
     [o("Equal masses can have different densities: density also depends on the volume.", True),
      o("Equal masses can have different densities: density also depends on the weight.",
        why="Equal masses have equal weights in the same place, so weight can't make the difference. Density = mass ÷ volume, and the feathers take up far more volume."),
      o("Equal masses can have different densities: density also depends on the shape.",
        why="Changing the shape of an object doesn't change its density. Density = mass ÷ volume, and the feathers take up far more volume."),
      o("Equal masses can have different densities: density also depends on the hardness.",
        why="Hardness isn't part of density. Density = mass ÷ volume, and the feathers take up far more volume than the iron.")],
     "Density = mass ÷ volume, so it depends on the volume as well as the mass. 1 kg of feathers fills a large bag, while 1 kg of iron is a small block, so the iron is far denser: 1 cm³ of iron has a much greater mass than 1 cm³ of feathers.",
     ["density", "mass", "volume"], carried=[2, 3])
K(MISC, ["S37-17", "S37-81"])

multi("S37-83", "P5.3", 2,
      "Air in a sealed syringe is squashed into a smaller volume. None of it escapes. A student explains what happens to the density of the air. Which statements would score marks? Choose all that apply.",
      [o("The mass of the air stays the same.", True),
       o("The same mass now takes up a smaller volume.", True),
       o("So the density of the air increases.", True),
       o("The mass of the air increases as it is squashed.",
         why="None of the air escapes and none is added, so its mass stays the same. The same mass in a smaller volume has a greater density."),
       o("The air particles get smaller as they are squashed.",
         why="The particles stay the same size: they just move closer together. The same mass takes up a smaller volume, so the density increases."),
       o("The density stays the same, as it is still air.",
         why="The density of a gas isn't fixed: squashing the same mass into a smaller volume increases it."),
       o("The density decreases, as the volume is smaller.",
         why="Density = mass ÷ volume, so a smaller volume with the same mass gives a greater density, not a smaller one.")],
      "None of the air escapes, so its mass stays the same. The same mass now takes up a smaller volume, and density = mass ÷ volume, so the density of the air increases. The particles don't change size: they are pushed closer together.",
      ["density", "mass", "volume"])
K(SCORE, ["S37-16"])

twotier("S37-84", "P5.3", 3, "Cubes P and Q are made of the same metal. Each side of cube Q is twice as long as each side of cube P.",
        "How does the mass of cube Q compare with the mass of cube P?",
        [o("8 times as much", True),
         o("Twice as much", why="Q's sides are twice as long, but its volume is 2 × 2 × 2 = 8 times as big. The density is the same, so it has 8 times the mass."),
         o("4 times as much", why="Each face of Q has 4 times the area, but its volume is 2 × 2 × 2 = 8 times as big, so it has 8 times the mass."),
         o("The same", why="The same metal means the same density, not the same mass. Q has 8 times the volume, so 8 times the mass.")],
        "Why?",
        [o("Q has 8 times the volume, and both have the same density.", True, sup="8 times as much"),
         o("Q's sides are twice as long, so its mass is twice as big.",
           why="The mass goes with the volume, not with the length of a side. Q's volume is 2 × 2 × 2 = 8 times as big.", sup="Twice as much"),
         o("Each face of Q has 4 times the area, so it has 4 times the mass.",
           why="The mass goes with the volume, not with the area of a face. Q's volume is 2 × 2 × 2 = 8 times as big.", sup="4 times as much"),
         o("Q has 8 times the volume, so its density is 8 times smaller.",
           why="Density doesn't change with size: both cubes are the same metal. Q has 8 times the volume, so 8 times the mass.", sup="The same")],
        "Both cubes are the same metal, so they have the same density. Q's sides are twice as long, so its volume is 2 × 2 × 2 = 8 times as big. With the same density, each cm³ has the same mass, so Q has 8 times the mass of P.",
        ["density", "mass", "volume"])
K(TWO, ["S37-24"])

# =====================================================================
# S38 Measuring density (practical)
# =====================================================================
order("S38-81", "P5.4", 1,
      "A student has measured the mass of a small, dry stone. Put the steps in order to find its volume, so that she can work out its density.",
      [("Read the volume of the water in a measuring cylinder.", "This reading is needed before the stone goes in."),
       ("Lower the stone on a thread until it is fully under the water.", "Lowering it gently stops water splashing out."),
       ("Read the volume with the stone under the water.", "The water level has risen by the stone's volume."),
       ("Work out the rise in the water level: this is the stone's volume.", "The stone pushes aside its own volume of water.")],
      "Read the water level first, then lower the stone in on a thread until it is fully under the water, and read the level again. The rise in the water level is the stone's volume. Then density = mass ÷ volume.",
      ["density", "measuring cylinder", "volume"])
K(ORDER, ["S38-07", "S38-19", "S38-62", "S38-64"])

misc("S38-82", "P5.4", 3,
     "With nothing on its pan, a student's balance reads 0.3 g. She doesn't zero it. She measures the mass of a stone five times, measures its volume correctly, and works out a mean density. Her partner explains what this does to the result.",
     ["Every mass reading includes an extra 0.3 g.",
      "So each value of the density she works out is a little too high.",
      "Taking a mean of five readings cancels out the extra 0.3 g.",
      "So her mean value for the density is accurate."], 2,
     [o("A mean doesn't cancel the extra 0.3 g: it is in every reading alike.", True),
      o("A mean doesn't cancel the extra 0.3 g: it needs at least ten readings to do that.",
        why="No number of readings would cancel it: every reading is 0.3 g too high, so the mean is too. She must zero the balance first."),
      o("A mean doesn't cancel the extra 0.3 g: the volume readings make it bigger still.",
        why="Her volume readings are correct, so they add no error. The mean is too high because every mass reading is 0.3 g too high."),
      o("A mean doesn't cancel the extra 0.3 g: the readings vary too much from each other.",
        why="The readings may agree well with each other. The problem is that every one is 0.3 g too high, so the mean is too.")],
     "A zero error makes every reading too high by the same amount: here 0.3 g. Taking a mean reduces the effect of random errors, but it can't remove an error that is the same in every reading, so her mean density is still too high. She should zero the balance before she starts.",
     ["zero error", "mean", "accurate"], carried=[3])
K(MISC, ["S38-16", "S38-25", "S38-26"])

twotier("S38-83", "P5.4", 2,
        "A student measures 50 cm³ of oil in a measuring cylinder and pours it into an empty beaker on a balance. She divides the increase in mass by 50 cm³ to find the density. A thin layer of oil is left on the inside of the measuring cylinder.",
        "How does her value for the density compare with the true value?",
        [o("Too low", True),
         o("Too high", why="The oil left behind isn't on the balance, so the mass she measures is too small, not too large."),
         o("The same", why="Less than 50 cm³ reaches the beaker, so the mass she measures is for a smaller volume than 50 cm³.")],
        "Why?",
        [o("Less than 50 cm³ reached the beaker, but she divided by 50 cm³.", True, sup="Too low"),
         o("The oil left behind still counts as part of the oil she measured.",
           why="It was measured, but it never reached the balance. Its mass is missing, so the mass she divides by 50 cm³ is too small.", sup="The same"),
         o("The oil left in the cylinder adds to the mass on the balance.",
           why="The cylinder isn't on the balance: only the beaker is. The mass of the oil left behind is missing.", sup="Too high"),
         o("A balance can't measure the mass of a liquid as well as a solid.",
           why="A balance measures a liquid's mass just as well. The value is too low because less than 50 cm³ reached the beaker.", sup="Too low")],
        "Some of the 50 cm³ stays in the measuring cylinder, so less than 50 cm³ reaches the beaker. The increase in mass is for this smaller volume, but she divides it by 50 cm³, so her density is too low. Standing the measuring cylinder itself on the balance avoids this.",
        ["density", "mass", "volume"])
K(TWO, ["S38-12", "S38-18", "S38-61"])

multi("S38-84", "P5.4", 2,
      "A student describes how to find the density of a wooden block shaped like a cuboid. Which statements would score marks? Choose all that apply.",
      [o("Measure the block's length, width and height with a ruler.", True),
       o("Measure the block's mass on a balance.", True),
       o("Measure the block's length, width and height, and add them for its volume.",
         why="Volume = length × width × height: multiply them, don't add them."),
       o("Measure the block's mass by lowering it into a displacement can.",
         why="A displacement can gives a volume, not a mass, and a wooden block floats. Measure its mass on a balance."),
       o("Divide the volume of the block by its mass.",
         why="That is the wrong way up. Density = mass ÷ volume."),
       o("Weigh the block on a newtonmeter and use that as its mass.",
         why="A newtonmeter measures weight, in newtons. Measure the mass in grams or kilograms on a balance.")],
      "For a regular block, measure its length, width and height with a ruler and multiply them to find the volume. Measure its mass on a balance. Then density = mass ÷ volume.",
      ["density", "balance", "volume"])
K(SCORE, ["S37-63", "S38-01", "S38-02", "S38-20"])

# =====================================================================
# S39 Pressure
# =====================================================================
mcq("S39-81", "P5.5", 1, "Which definition of pressure is correct?",
    [o("The force acting per unit area", True),
     o("The force acting per unit volume",
       why="Pressure is about the area a force acts on, not a volume. It is the force per unit area, in N/m² or Pa."),
     o("The force acting per unit time",
       why="Pressure has nothing to do with time. It is the force per unit area: pressure = force ÷ area."),
     o("The force acting per unit length",
       why="Pressure is spread over an area, not along a length. It is the force per unit area: pressure = force ÷ area.")],
    "Pressure is the force acting per unit area: pressure = force ÷ area. It is measured in pascals: 1 Pa = 1 N/m². The same force on a smaller area gives a greater pressure.",
    ["pressure", "force", "area"])
K(DEF, P_EQ)

misc("S39-82", "P5.5", 2,
     "A crate is moved from resting on its large face to resting on its small face. A student compares the pressure it exerts on the floor.",
     ["The crate's mass doesn't change, so its weight stays the same.",
      "So it pushes down on the floor with the same force either way.",
      "The small face has a smaller area than the large face.",
      "The force is the same, so the pressure on the floor is the same too."], 3,
     [o("The pressure is greater on the small face: the same force acts on less area.", True),
      o("The pressure is greater on the small face: the crate is heavier standing on it.",
        why="The crate's weight is the same whichever face it stands on. The pressure is greater because the same force acts on a smaller area."),
      o("The pressure is greater on the small face: a small face pushes with more force.",
        why="The force is the crate's weight, the same on either face. The pressure is greater because that force acts on a smaller area."),
      o("The pressure is greater on the small face: its centre of gravity is higher up.",
        why="Raising the centre of gravity doesn't change the force on the floor. The pressure is greater because the same force acts on a smaller area.")],
     "Pressure = force ÷ area. The force on the floor is the crate's weight, which is the same on either face. On the small face, that force acts on a smaller area, so the pressure on the floor is greater. That is why a crate on its end sinks into soft ground more easily.",
     ["pressure", "force", "area"])
K(MISC, ["S39-11", "S39-12", "S39-13", "S39-15"])

twotier("S39-83", "P5.5", 3,
        "A drawing pin is pushed into a board. The thumb presses on the head of the pin, which has an area of 1.0 cm². The point of the pin has an area of 0.010 cm².",
        "How does the pressure of the point on the board compare with the pressure of the thumb on the head?",
        [o("100 times greater", True),
         o("The same", why="The force is the same at both ends, but the point's area is 100 times smaller, so its pressure is 100 times greater."),
         o("100 times smaller", why="A smaller area gives a greater pressure for the same force, not a smaller one.")],
        "Why?",
        [o("The same force acts on an area 100 times smaller.", True, sup="100 times greater"),
         o("The point pushes on the board harder than the thumb pushes on the head.",
           why="The pin passes on the same force from end to end. The point's area is 100 times smaller, so its pressure is 100 times greater.",
           sup="100 times greater"),
         o("The force is the same at each end, so the pressure is the same too.",
           why="The force is the same, but pressure is force ÷ area, and the point's area is 100 times smaller.", sup="The same"),
         o("The point's area is 100 times smaller, so it takes less of the same force.",
           why="The point doesn't take less of the force: the pin passes the same force from end to end. On a 100 times smaller area, it gives a 100 times greater pressure.",
           sup="100 times smaller")],
        "Pressure = force ÷ area. The pin passes the same force from the thumb to the board, but the point's area is 100 times smaller than the head's, so the pressure on the board is 100 times greater. That is enough to push the point into the wood, while the head doesn't hurt the thumb.",
        ["pressure", "force", "area"])
K(TWO, ["S39-12", "S39-13", "S39-82"])

multi("S39-84", "P5.5", 2,
      "A tractor has very wide tyres, so that it doesn't sink into soft ground. A student explains how the wide tyres help. Which statements would score marks? Choose all that apply.",
      [o("The force on the ground is the tractor's weight, which stays the same.", True),
       o("The wide tyres spread the tractor's weight over a larger area.", True),
       o("So the pressure on the ground is smaller.", True),
       o("The wide tyres make the tractor's weight smaller.",
         why="The weight depends on the tractor's mass, which doesn't change. The same weight is spread over a larger area."),
       o("The wide tyres push on the ground with less force.",
         why="The force on the ground is still the tractor's weight. It is spread over a larger area, so the pressure is smaller."),
       o("A larger area gives a greater pressure, so the tyres grip.",
         why="A larger area gives a smaller pressure for the same force. That is why the tractor doesn't sink in.")],
      "The force on the ground is the tractor's weight, which is the same whatever tyres it has. Wide tyres spread it over a larger area, and pressure = force ÷ area, so the pressure on the ground is smaller and the tractor doesn't sink in.",
      ["pressure", "force", "area"])
K(SCORE, ["S39-11", "S39-15", "S39-17", "S39-82", "S39-83"])

# =====================================================================
# S40 Pressure in liquids and gases (three extra recall items, 81-83)
# =====================================================================
typed("S40-81", "P5.7", 1,
      "Complete the sentence. The deeper a point is below the surface of a liquid, the ________ the pressure there.",
      "One word",
      ["greater", "higher", "bigger", "larger", "more", "stronger", "greater pressure", "higher pressure"],
      ["smaller", "lower", "less", "same", "weaker", "equal", "constant"],
      ["greater", "Higher.", "bigger", "greatr"],
      ["smaller", "lower", "less", "same"],
      "Pressure in a liquid increases with depth: the deeper the point, the more liquid there is above it. The pressure difference from the surface is p = h × ρ × g, so twice the depth gives twice the pressure difference.",
      ["pressure", "depth"],
      rw={"smaller": "It is the other way round: the deeper the point, the more liquid above it, so the greater the pressure.",
          "lower": "It is the other way round: the deeper the point, the more liquid above it, so the higher the pressure.",
          "less": "It is the other way round: the deeper the point, the more liquid above it, so the greater the pressure.",
          "same": "The pressure changes with depth: the deeper the point, the greater the pressure.",
          "weaker": "It is the other way round: the deeper the point, the greater the pressure.",
          "equal": "The pressure changes with depth: the deeper the point, the greater the pressure.",
          "constant": "The pressure changes with depth: the deeper the point, the greater the pressure."},
      model="greater")
K(None, ["S40-07", "S40-17", "S40-19", "S40-29"])

mcq("S40-82", "P5.7", 1,
    "Points X and Y are in a tank of still water, both 2.0 m below the surface. X is next to a wall of the tank and Y is in the middle. How does the pressure at X compare with the pressure at Y?",
    [o("It is the same at X and Y", True),
     o("It is greater at X than at Y", why="The wall doesn't add to the pressure. X and Y are at the same depth, so the pressure is the same at both."),
     o("It is greater at Y than at X", why="Being in the middle doesn't add to the pressure. X and Y are at the same depth, so the pressure is the same at both.")],
    "The pressure in a liquid depends on the depth, the density of the liquid and g. X and Y are at the same depth in the same water, so the pressure is the same at both. Where they are across the tank makes no difference.",
    ["pressure", "depth"])
K(None, ["S40-02"])

mcq("S40-83", "P5.7", 1,
    "A tank holds water 1.0 m deep. It is emptied and filled to the same depth with oil, which is less dense than water. How does the pressure difference between the surface and the bottom change?",
    [o("It decreases", True),
     o("It increases", why="A less dense liquid gives a smaller pressure difference at the same depth, not a greater one."),
     o("It stays the same", why="The depth is the same, but the pressure difference also depends on the density of the liquid: p = h × ρ × g.")],
    "Pressure difference = height × density × g. The depth and g are the same, but oil is less dense than water, so the pressure difference between the surface and the bottom is smaller.",
    ["pressure difference", "density", "depth"])
K(None, ["S40-18", "S40-20", "S40-26"])

misc("S40-84", "P5.7", 2,
     "A garden pond and a narrow water butt both hold water 1.2 m deep. The pond holds far more water. A student compares the pressure difference between the surface and the bottom of each.",
     ["The pond holds far more water, so more weight presses on each square metre of its bottom.",
      "The water in both is 1.2 m deep, and it has the same density in both.",
      "So the pressure difference is greater at the bottom of the pond."], 0,
     [o("The same weight presses on each square metre of both: the water above each square metre is 1.2 m deep in both.", True),
      o("The same weight presses on each square metre of both: the pond's extra water pushes on its sides instead.",
        why="The extra water presses on the bottom too, but on a larger area. Above each square metre, the water is 1.2 m deep in both, so the pressure is the same."),
      o("The same weight presses on each square metre of both: the air above the pond holds up some of the extra water.",
        why="The air pushes down on the water, not up. Above each square metre, the water is 1.2 m deep in both, so the pressure is the same."),
      o("The same weight presses on each square metre of both: the pond's water is warmer, so it weighs less for its size.",
        why="Both hold water of the same density, as the second line says. Above each square metre, the water is 1.2 m deep in both.")],
     "The pressure difference depends only on the depth, the density and g: p = h × ρ × g. Above each square metre of either bottom there is a column of water 1.2 m deep, so the pressure difference is the same in both. The pond's extra water is spread over a larger bottom.",
     ["pressure difference", "depth", "density"], carried=[2])
K(MISC, ["S40-16", "S40-82"])

twotier("S40-85", "P5.7", 2,
        "Astronauts fill a tank on the Moon with water to the same depth as an identical tank on Earth. On the Moon, g is 1.6 N/kg; on Earth it is 10 N/kg.",
        "How does the pressure difference between the surface and the bottom of the tank on the Moon compare with the one on Earth?",
        [o("Smaller on the Moon", True),
         o("Greater on the Moon", why="Weaker gravity gives the water less weight, so the pressure difference is smaller, not greater."),
         o("The same in both", why="The depth and density are the same, but g is smaller on the Moon, so p = h × ρ × g is smaller.")],
        "Why?",
        [o("The water has less weight on the Moon, as g is smaller there.", True, sup="Smaller on the Moon"),
         o("Water is less dense on the Moon, as gravity pulls on it less.",
           why="Density is mass ÷ volume, and gravity doesn't change either. The water has less weight, as g is smaller.", sup="Smaller on the Moon"),
         o("The depth and density are the same, so the pressure is too.",
           why="The pressure difference also depends on g, which is smaller on the Moon: p = h × ρ × g.", sup="The same in both"),
         o("With weaker gravity, the water spreads out and pushes harder.",
           why="The water fills the tank to the same depth either way. Weaker gravity gives it less weight, so it pushes less hard.", sup="Greater on the Moon")],
        "Pressure difference = height × density × g. The depth and the density of the water are the same in both tanks, but g on the Moon is 1.6 N/kg instead of 10 N/kg. The water has less weight, so the pressure difference on the Moon is less than a sixth of the one on Earth.",
        ["pressure difference", "gravitational field strength"])
K(TWO, ["S40-27"])

# =====================================================================
# S41 Gas molecules and pressure (two extra recall items, 81-82)
# =====================================================================
mcq("S41-81", "P5.15", 1, "A gas molecule moves across a sealed box. What makes it change direction?",
    [o("Hitting another molecule or a wall", True),
     o("Gravity pulling it down towards the base",
       why="Gravity has almost no effect on a gas molecule's path. It changes direction only when it hits another molecule or a wall."),
     o("Slowing down as it crosses the box",
       why="A gas molecule doesn't slow down between collisions: it moves in a straight line until it hits another molecule or a wall."),
     o("The pressure of the gas pushing it",
       why="Pressure is caused by the molecules' collisions, so it can't steer them. A molecule changes direction only when it hits another molecule or a wall.")],
    "A gas molecule moves in a straight line until it hits another molecule or a wall of the box. Each collision changes its direction, so its path is a random zigzag.",
    ["random motion", "collision"])
K(None, ["S41-05", "S41-29"])

mcq("S41-82", "P5.15", 1, "A small amount of gas is let into an empty, sealed box. Where in the box does the gas go?",
    [o("It spreads out to fill the whole box", True),
     o("It stays near the place it was let in",
       why="Its molecules move quickly in random directions, so the gas spreads out and fills the whole box."),
     o("It sinks down to the bottom of the box",
       why="Gas molecules don't settle at the bottom: they move in all directions, so the gas fills the whole box."),
     o("It rises up to the top of the box",
       why="Gas molecules don't collect at the top: they move in all directions, so the gas fills the whole box.")],
    "Gas molecules move quickly in random directions, so a gas spreads out until it fills the whole of any container it is in. Its molecules then hit every wall: the base, the sides and the lid.",
    ["gas", "random motion"])
K(None, ["S41-20"])

order("S41-83", "P5.15", 2,
      "Put the statements in order to explain how a gas exerts a pressure on the walls of its container.",
      [("The gas molecules are always moving, in every direction.", "Gas molecules never stop moving."),
       ("Molecules hit a wall of the container and bounce off.", "Every wall is hit, because the molecules move in every direction."),
       ("Each collision exerts a small force on the wall.", "The molecule pushes on the wall as it bounces back."),
       ("Huge numbers of collisions each second add up to a steady force.", "There are so many that their pushes add up evenly."),
       ("The force on each square metre of wall is the pressure.", "Pressure is force per unit area.")],
      "Gas molecules are always moving in random directions, so they keep hitting the walls and bouncing off. Each collision exerts a small force on the wall. Huge numbers of collisions each second add up to a steady total force, and the force on each square metre of wall is the pressure.",
      ["gas pressure", "collision", "force"])
K(ORDER, ["S39-02", "S39-81", "S41-01", "S41-02", "S41-04", "S41-06", "S41-07", "S41-10", "S41-18", "S41-19", "S41-22",
          "S41-23", "S41-61", "S41-63", "S41-64"])

misc("S41-84", "P5.15", 3,
     "A rubber sucker is pressed onto a smooth window, pushing out most of the air from under it. It stays stuck to the glass. A student explains why.",
     ["Air molecules move about randomly and hit any surface they reach.",
      "Very few air molecules are left under the sucker to hit its inside.",
      "So the sucker pulls itself onto the glass by suction.",
      "The pull of the suction is what holds the sucker on."], 2,
     [o("It doesn't pull itself on: far more molecules hit its outside than its inside.", True),
      o("It doesn't pull itself on: the glass attracts the rubber once the air has gone.",
        why="The glass doesn't pull on the rubber. The air outside pushes it on: far more molecules hit the outside of the sucker than the inside."),
      o("It doesn't pull itself on: the air outside is warmer than the air under it.",
        why="Temperature isn't the difference here. Far more molecules hit the outside of the sucker than its inside."),
      o("It doesn't pull itself on: the few molecules under it pull the rubber in.",
        why="Molecules can only push on a surface when they hit it, never pull. Far more molecules hit the outside of the sucker than its inside.")],
     "There is no such force as suction. Air molecules hit the outside of the sucker far more often than the few molecules left underneath hit its inside, so the air outside pushes on it much harder than the air inside. That resultant push holds the sucker against the glass.",
     ["gas pressure", "collision", "force"], carried=[3])
K(MISC, ["S41-25", "S41-27", "S41-32"])

multi("S41-85", "P5.15", 2,
      "A sealed bag of crisps is carried from sea level up a high mountain, where the air is thinner. Its temperature stays the same, and the bag puffs up. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("Fewer air molecules hit the outside of the bag each second.", True),
       o("The air inside now pushes out harder than the air outside pushes in.", True),
       o("The air molecules inside the bag grow bigger as they rise.",
         why="Molecules don't change size. The bag puffs up because fewer air molecules hit its outside each second."),
       o("The air molecules inside the bag move faster up there.",
         why="The temperature stays the same, so the molecules move at the same speed on average. Fewer molecules hit the outside of the bag each second."),
       o("More air gets into the bag through tiny holes in the plastic.",
         why="The bag is sealed, so no air gets in. It puffs up because fewer molecules hit its outside each second."),
       o("The thin air outside sucks the plastic of the bag outwards.",
         why="Air can't pull: molecules push only when they hit. Fewer of them hit the outside each second, so the air inside pushes the bag out.")],
      "The bag is sealed, so the air inside it doesn't change, and nor does its temperature. Up the mountain, fewer air molecules hit the outside of the bag each second, so the air outside pushes in less hard than the air inside pushes out, and the bag puffs up.",
      ["gas pressure", "collision"])
K(SCORE, ["S41-27", "S41-32", "S41-84"])

# =====================================================================
# S42 Absolute zero and the Kelvin scale
# =====================================================================
mcq("S42-81", "P5.17", 1, "Which description of the Kelvin scale is correct?",
    [o("It starts at absolute zero, and 1 K is the same size as 1 °C.", True),
     o("It starts at 0 °C, and 1 K is the same size as 1 °C.",
       why="0 K is absolute zero, which is −273 °C. 0 °C is 273 K."),
     o("It starts at absolute zero, and 1 K is 273 times as big as 1 °C.",
       why="A change of 1 K is the same as a change of 1 °C. The two scales differ only in where they start."),
     o("It starts at 0 °C, and 1 K is 273 times as big as 1 °C.",
       why="0 K is absolute zero, −273 °C, not 0 °C. And a change of 1 K is the same as a change of 1 °C.")],
    "The Kelvin scale starts at absolute zero, 0 K, which is −273 °C. Its steps are the same size as Celsius degrees, so a change of 1 K is a change of 1 °C. To convert a temperature in °C to kelvin, add 273. There are no negative kelvin temperatures.",
    ["Kelvin scale", "absolute zero"])
K(DEF, ["S42-06", "S42-11", "S42-13", "S42-19", "S42-26", "S42-28", "S42-62"])

misc("S42-82", "P5.16", 2, "A student writes about absolute zero.",
     ["As a gas is cooled, its particles move more and more slowly.",
      "So the particles' kinetic energy gets less and less.",
      "Scientists have cooled gases to within a tiny fraction of a degree of absolute zero.",
      "No one has cooled anything below absolute zero yet, but a better freezer could."], 3,
     [o("Nothing can ever be colder than absolute zero: the particles' kinetic energy is at its least.", True),
      o("Nothing can ever be colder than absolute zero: all substances turn into solids at −273 °C.",
        why="Most substances are solid long before then, and that isn't the reason. Nothing can be colder because the particles' kinetic energy can't get any lower."),
      o("Nothing can ever be colder: the particles move at their fastest at −273 °C.",
        why="Cooling slows the particles down. At absolute zero they have the least kinetic energy possible, so nothing can be colder."),
      o("Nothing can ever be colder than absolute zero: water can't be cooled below its freezing point.",
        why="Ice can be cooled far below 0 °C. Nothing can be colder than absolute zero because the particles' kinetic energy can't get any lower.")],
     "At absolute zero, −273 °C or 0 K, the particles have the least kinetic energy they can have. They can't lose any more, so nothing can ever be colder than absolute zero, however good the freezer.",
     ["absolute zero", "kinetic energy"])
K(MISC, ["S42-02", "S42-03", "S42-06", "S42-07", "S42-08", "S42-09", "S42-19", "S42-64"])

twotier("S42-83", "P5.17", 2, "A sealed flask of gas P is at 200 K. A sealed flask of gas Q is at −50 °C.",
        "Which gas is at the higher temperature?",
        [o("Gas Q", True),
         o("Gas P", why="−50 °C is 223 K, which is higher than 200 K."),
         o("Both the same", why="200 K is −73 °C, not −50 °C, so the temperatures differ.")],
        "Why?",
        [o("−50 °C is 223 K, which is higher than 200 K.", True, sup="Gas Q"),
         o("200 is a bigger number than 50, so P is hotter.",
           why="The numbers are on different scales, so compare them on one scale: −50 °C is 223 K, higher than 200 K.", sup="Gas P"),
         o("A temperature below 0 °C is colder than any temperature in kelvin.",
           why="Kelvin temperatures below 273 K are below 0 °C too: 200 K is −73 °C, colder than −50 °C.", sup="Gas P"),
         o("200 K take away 273 gives −50 °C, so they are equal.",
           why="200 − 273 = −73, so 200 K is −73 °C, colder than −50 °C.", sup="Both the same")],
        "Convert to one scale: add 273 to a temperature in °C to get kelvin.\nTemperature of Q = −50 + 273\n= 223 K\nSo Q, at 223 K, is at a higher temperature than P, at 200 K.",
        ["Kelvin scale", "conversion"])
K(TWO, ["S42-17", "S42-20", "S42-61", "S43-63", "S44-16"])

multi("S42-84", "P5.16", 2,
      "A student explains why there is a lowest possible temperature, absolute zero. Which statements would score marks? Choose all that apply.",
      [o("Cooling a substance lowers the kinetic energy of its particles.", True),
       o("At absolute zero, the particles have the least kinetic energy possible.", True),
       o("Their kinetic energy can't get any lower, so nothing can be colder.", True),
       o("At absolute zero, the particles have shrunk to their smallest possible size.",
         why="Particles don't change size as they cool. At absolute zero, their kinetic energy is the least it can be."),
       o("At absolute zero, the particles have the most kinetic energy possible.",
         why="Cooling slows particles down, so at absolute zero they have the least kinetic energy, not the most."),
       o("Absolute zero is the temperature at which water freezes.",
         why="Water freezes at 0 °C, which is 273 K. Absolute zero is −273 °C.")],
      "Cooling a substance lowers the kinetic energy of its particles. At absolute zero, −273 °C or 0 K, they have the least kinetic energy possible. They can't lose any more, so nothing can be colder.",
      ["absolute zero", "kinetic energy"])
K(SCORE, ["S42-02", "S42-03", "S42-06", "S42-07", "S42-08", "S42-09", "S42-19", "S42-64", "S42-82"])

# =====================================================================
# S43 Temperature and molecular speed (two extra recall items, 81-82)
# =====================================================================
mcq("S43-81", "P5.18", 1,
    "Two sealed cans hold the same gas at the same temperature. Can X is much larger than can Y. How does the average speed of the molecules in can X compare with can Y?",
    [o("The same in both cans", True),
     o("Faster in can X than in Y",
       why="A bigger can doesn't speed the molecules up. Their average speed depends on the temperature, and both cans are at the same temperature."),
     o("Faster in can Y than in X",
       why="A smaller can doesn't speed the molecules up. Their average speed depends on the temperature, the same in both cans."),
     o("It depends on the amount of gas",
       why="The amount of gas changes the pressure, not the average speed. That depends on the temperature, the same in both cans.")],
    "The average speed of the molecules of a gas depends on its temperature. Both cans hold the same gas at the same temperature, so the molecules move at the same average speed, whatever the size of the can.",
    ["temperature", "average speed"])
K(None, ["S43-15", "S43-16", "S43-26", "S44-03", "S44-04", "S44-07", "S44-63"])

mcq("S43-82", "P5.18", 1, "A gas in a sealed, rigid can is heated. Which energy store of its molecules does the heating increase?",
    [o("Their kinetic store", True),
     o("Their gravitational store", why="The molecules aren't lifted up. They move faster, so it is their kinetic store that increases."),
     o("Their chemical store", why="Heating doesn't change the molecules chemically. They move faster, so their kinetic store increases."),
     o("Their elastic store", why="Nothing is stretched or squashed. The molecules move faster, so their kinetic store increases.")],
    "Heating transfers energy to the kinetic stores of the gas molecules, so they move faster on average. That is why a higher temperature means a higher average speed.",
    ["kinetic energy", "temperature"])
K(None, ["S43-01", "S43-03", "S43-06", "S43-61", "S43-64"])

multi("S43-83", "P5.18", 2,
      "A student explains why the molecules of a gas move faster on average when the gas is heated. Which statements would score marks? Choose all that apply.",
      [o("Energy is transferred to the molecules' kinetic energy stores.", True),
       o("The average kinetic energy of the molecules increases.", True),
       o("The molecules expand as they warm, so they push off the walls harder.",
         why="Molecules don't change size when they are heated. Energy goes to their kinetic energy stores, so they move faster."),
       o("The molecules get lighter as they warm, so the same pushes move them faster.",
         why="Heating doesn't change the mass of a molecule. Energy goes to their kinetic energy stores, so they move faster."),
       o("The heater pushes on each of the molecules, so they speed up.",
         why="The heater transfers energy by heating, not by pushing each molecule. The energy goes to their kinetic energy stores."),
       o("The molecules collide with each other less, so they lose less speed.",
         why="Collisions between gas molecules don't slow them down overall. Heating speeds them up by transferring energy to their kinetic energy stores.")],
      "Heating transfers energy to the kinetic energy stores of the molecules, so their average kinetic energy increases and they move faster on average. The molecules themselves don't change: their size and mass stay the same.",
      ["kinetic energy", "average speed", "temperature"])
K(SCORE, ["S43-01", "S43-03", "S43-06", "S43-61", "S43-82"])

misc("S43-84", "P5.19", 3,
     "A gas is heated from 300 K to 1200 K. At 300 K, the average speed of its molecules is 500 m/s. A student works out their average speed at 1200 K.",
     ["The kelvin temperature rises from 300 K to 1200 K, so it is 4 times as high.",
      "So the average kinetic energy of the molecules is 4 times as big.",
      "So their average speed is 4 times as big too.",
      "New average speed = 4 × 500",
      "= 2000 m/s"], 2,
     [o("Their average speed is only twice as big: kinetic energy depends on speed squared.", True),
      o("Their average speed is only twice as big: the molecules gain mass as they are heated.",
        why="Heating doesn't change the mass of a molecule. Kinetic energy depends on speed squared, so 4 times the kinetic energy needs only twice the speed."),
      o("Their average speed is only twice as big: the molecules collide with each other more often.",
        why="Collisions don't take away kinetic energy overall. Kinetic energy depends on speed squared, so 4 times the kinetic energy needs only twice the speed."),
      o("Their average speed is only twice as big: some of the energy is wasted heating the container.",
        why="The second line already says the kinetic energy is 4 times as big. Kinetic energy depends on speed squared, so that needs only twice the speed.")],
     "KE = ½ × m × v², so the kinetic energy goes with the speed squared. 4 times the average kinetic energy needs only √4 = 2 times the average speed.\nNew average speed = 2 × 500\n= 1000 m/s",
     ["kinetic energy", "average speed", "kelvin"], carried=[3, 4])
K(MISC, ["S43-08", "S43-10", "S43-12", "S43-13", "S43-14", "S43-17", "S43-20", "S43-21", "S43-29"])

# =====================================================================
# S44 Gas laws (three extra recall items, 81-83)
# =====================================================================
mcq("S44-81", "P5.20", 1,
    "A fixed mass of gas is squashed slowly into a smaller volume. Its temperature stays the same. What happens to its pressure?",
    [o("It increases", True),
     o("It decreases", why="In the smaller volume, the molecules hit each square metre of wall more often, so the pressure increases."),
     o("It stays the same", why="The temperature stays the same, but the molecules hit each square metre of wall more often, so the pressure increases.")],
    "In a smaller volume, the molecules hit each square metre of wall more often. They hit no harder, as the temperature is the same, but the more frequent hits increase the pressure. For a fixed mass of gas at constant temperature, p₁V₁ = p₂V₂.",
    ["pressure", "volume", "constant temperature"])
K(None, ["S44-03", "S44-04", "S44-07", "S44-09", "S44-22", "S44-62", "S44-63"])

mcq("S44-82", "P5.22", 1, "A student uses p₁V₁ = p₂V₂ to find the new volume of a gas. Which units can she use for the volumes?",
    [o("Any, if V₁ and V₂ use the same unit", True),
     o("Only m³, as it is the SI unit",
       why="Any unit works, as long as V₁ and V₂ are in the same one: the units cancel out. m³ is fine, but so is cm³."),
     o("Any unit, even if V₁ and V₂ use different ones",
       why="V₁ and V₂ must be in the same unit as each other, or the two sides don't compare like with like."),
     o("Only m³, if the pressures are in Pa",
       why="The volume units needn't match the pressure units: V₁ and V₂ just need to be in the same unit as each other.")],
    "p₁V₁ = p₂V₂ compares two volumes of the same gas, so any unit of volume works, as long as V₁ and V₂ are both in it. The new volume comes out in the same unit. The same goes for the two pressures.",
    ["pressure", "volume"])
K(None, ["S44-25"])

mcq("S44-83", "P5.20", 1, "A fixed mass of gas is heated in a sealed, rigid container. Which of these stays the same?",
    [o("The number of molecules inside", True),
     o("The average speed of the molecules", why="Heating gives the molecules more kinetic energy, so their average speed increases."),
     o("How often the molecules hit the walls", why="Faster molecules hit the walls more often, so this increases."),
     o("How hard each molecule hits the walls", why="Faster molecules hit the walls harder, so this increases.")],
    "The container is sealed, so no molecules get in or out: the number inside stays the same. Heating makes the molecules move faster, so they hit the walls more often and harder, and the pressure increases.",
    ["pressure", "temperature", "constant volume"])
K(None, ["S44-01", "S44-02", "S44-06"])

multi("S44-84", "P5.20", 2,
      "The plunger of a sealed syringe of air is pushed in slowly, so the temperature of the air stays the same. A student explains why the pressure of the air increases. Which statements would score marks? Choose all that apply.",
      [o("The same number of molecules is in a smaller volume.", True),
       o("The molecules hit each square metre of wall more often.", True),
       o("Each hit is just as hard as before, as the temperature is the same.", True),
       o("The molecules move faster, as they are pushed closer together.",
         why="The temperature stays the same, so the molecules' average speed does too."),
       o("Each molecule hits the walls harder, as it is squashed.",
         why="The temperature stays the same, so each hit is just as hard. The pressure rises because the hits are more frequent."),
       o("The molecules get smaller, so more of them fit in.",
         why="Molecules don't change size. The same number of molecules is in a smaller volume, so they hit each square metre of wall more often."),
       o("The pressure rises because the molecules collide with each other more.",
         why="Collisions between molecules don't push on the walls. The pressure comes from hits on the walls, which happen more often.")],
      "Pushing the plunger in puts the same number of molecules into a smaller volume, so they hit each square metre of wall more often. The temperature stays the same, so they move at the same average speed and each hit is just as hard. More frequent hits give a greater pressure.",
      ["pressure", "volume", "constant temperature"])
K(SCORE, ["S41-15", "S41-31", "S43-15", "S43-81", "S44-03", "S44-04", "S44-07", "S44-09", "S44-63", "S44-81"])

misc("S44-85", "P5.22", 3,
     "A diver breathes out a bubble of air deep in a lake. The water is at the same temperature at every depth. The bubble gets bigger as it rises. A student explains why.",
     ["As the bubble rises, the air molecules inside it get bigger.",
      "So the air in the bubble takes up more space.",
      "The bubble holds a fixed mass of air, and its temperature stays the same.",
      "So the volume of the bubble increases as it rises."], 0,
     [o("The molecules stay the same size: the water pressure on the bubble falls as it rises.", True),
      o("The molecules stay the same size: there is more water above the bubble as it rises.",
        why="It is the other way round: there is less water above the bubble as it rises, so the pressure on it falls."),
      o("The molecules stay the same size: the air molecules speed up as the bubble rises.",
        why="The temperature stays the same, so their average speed does too. The bubble grows because the water pressure on it falls."),
      o("The molecules stay the same size: more air molecules get into the bubble as it rises.",
        why="The bubble holds a fixed mass of air: no molecules join it. It grows because the water pressure on it falls.")],
     "Molecules don't change size. As the bubble rises there is less water above it, so the pressure on it falls. For a fixed mass of air at constant temperature, p₁V₁ = p₂V₂, so a lower pressure means a larger volume.",
     ["pressure", "volume", "constant temperature"])
K(MISC, ["S40-81", "S44-03", "S44-20", "S44-22"])

# =====================================================================
# S76 Changes of state
# =====================================================================
order("S76-81", "P5.11", 1,
      "Ice at −10 °C is heated steadily until it has all turned to steam at 110 °C. Put the stages in order.",
      [("The temperature of the ice rises.", "Below 0 °C the ice is still solid, so it warms up."),
       ("The ice melts, and the temperature stays the same.", "At 0 °C the energy goes into melting the ice."),
       ("The temperature of the water rises.", "Once all the ice has melted, the water warms up."),
       ("The water boils, and the temperature stays the same.", "At 100 °C the energy goes into boiling the water."),
       ("The temperature of the steam rises.", "Once all the water has boiled, the steam warms up.")],
      "The temperature rises while the ice warms to 0 °C, stays at 0 °C while it melts, rises while the water warms to 100 °C, stays at 100 °C while it boils, then rises again as the steam warms up. The flat parts of the temperature–time graph are the changes of state.",
      ["change of state", "melting", "boiling"])
K(ORDER, ["S43-27", "S76-13", "S76-17", "S76-18", "S76-19", "S76-22", "S76-24", "S76-25", "S76-26", "S76-27", "S76-51",
          "S76-61", "S76-63", "S76-64"])

mcq("S76-82", "P5.9", 1, "Which description of evaporation is correct?",
    [o("Particles escape from the surface of a liquid, at any temperature.", True),
     o("Particles escape from all through a liquid, only at its boiling point.",
       why="That describes boiling. Evaporation happens only at the surface, at any temperature."),
     o("Particles escape from the surface of a liquid, only at its boiling point.",
       why="A liquid evaporates at any temperature, well below its boiling point, as a drying puddle does."),
     o("Particles of a gas cool and join together to form a liquid.",
       why="That is condensation, the reverse of evaporation.")],
    "Evaporation is a change from liquid to gas that happens only at the surface of a liquid. The faster particles escape from the surface, at any temperature. Boiling happens throughout the liquid, at its boiling point.",
    ["evaporation", "boiling"])
K(DEF, ["S76-10", "S76-11", "S76-12"])

misc("S76-83", "P5.10", 2, "1 g of steam takes up far more space than 1 g of liquid water. A student explains why.",
     ["1 g of steam and 1 g of liquid water hold the same number of particles.",
      "When water boils, each particle becomes much bigger.",
      "So 1 g of steam has a much larger volume than 1 g of water."], 1,
     [o("The particles stay the same size: in steam, they are much further apart from each other.", True),
      o("The particles stay the same size: in steam, they are much lighter.",
        why="The particles' mass doesn't change when water boils. Steam takes up more space because its particles are much further apart."),
      o("The particles stay the same size: in steam, they move more slowly, so they drift apart.",
        why="Steam particles move faster, not slower. Steam takes up more space because its particles are much further apart."),
      o("The particles stay the same size: in steam, each one splits up into several smaller ones.",
        why="Water particles don't split when water boils. Steam takes up more space because its particles are much further apart.")],
     "Particles don't change size when a substance changes state. In liquid water they are close together; in steam they are far apart, moving quickly in all directions. So the same mass of steam takes up far more space.",
     ["particles", "gas", "liquid"])
K(MISC, ["S76-01", "S76-05", "S76-07", "S76-08", "S76-62"])

twotier("S76-84", "P5.8", 3, "A student compares 1 kg of water at 100 °C with 1 kg of steam at 100 °C.",
        "Which stores more energy?",
        [o("The steam", True),
         o("The water", why="The water must be given extra energy to boil, so the steam stores more."),
         o("Both the same", why="They are at the same temperature, but energy was needed to turn the water into steam, so the steam stores more.")],
        "Why?",
        [o("Energy had to be supplied to boil the water into steam.", True, sup="The steam"),
         o("They are at the same temperature, so they store the same energy.",
           why="Temperature alone doesn't show the energy stored: boiling the water into steam needs energy, so the steam stores more.", sup="Both the same"),
         o("The particles in water are closer, so they hold more energy.",
           why="Closer particles don't store more energy. Energy has to be supplied to pull them apart, so the steam stores more.", sup="The water"),
         o("The steam particles move faster, as steam is hotter than water.",
           why="Both are at 100 °C, so their particles have the same average kinetic energy. The steam stores more because energy was supplied to boil the water.",
           sup="The steam")],
        "Both are at 100 °C, but energy has to be supplied to boil the water: it pulls the particles apart without raising the temperature. So 1 kg of steam at 100 °C stores more energy than 1 kg of water at 100 °C. That is why a scald from steam is worse than one from boiling water.",
        ["boiling", "energy stored", "change of state"])
K(TWO, ["S43-27", "S76-13", "S76-15", "S76-17", "S76-18", "S76-28", "S76-51", "S76-63", "S76-81"])

multi("S76-85", "P5.8", 2,
      "Crushed ice at 0 °C is heated, and its temperature stays at 0 °C until it has all melted. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("The energy breaks the particles free of their fixed positions.", True),
       o("The particles' average kinetic energy stays the same while it melts.", True),
       o("No energy reaches the ice until all of it has melted.",
         why="The heater supplies energy the whole time. It breaks the particles free, so the temperature doesn't rise."),
       o("The energy makes the particles vibrate faster about fixed positions.",
         why="Faster vibration would raise the temperature. The energy breaks the particles free of their fixed positions instead."),
       o("The ice loses energy to the air as fast as the heater supplies it.",
         why="The ice gains energy as it melts. It breaks the particles free, so the temperature doesn't rise."),
       o("The particles get bigger as they take in energy from the heater.",
         why="Particles don't change size. The energy breaks them free of their fixed positions.")],
      "While the ice melts, the energy supplied breaks the particles free of their fixed positions. It doesn't make them move faster on average, so the temperature stays at 0 °C until all the ice has melted. Then the temperature of the water starts to rise.",
      ["melting", "change of state", "energy stored"])
K(SCORE, ["S76-09", "S76-14", "S76-17", "S76-19", "S76-51", "S76-61"])

# =====================================================================
# S77 Specific heat capacity
# =====================================================================
typed("S77-81", "P5.12", 1,
      "Complete the definition. Specific heat capacity is the ________ needed to change the temperature of 1 kg of a substance by 1 °C.",
      "One word",
      ["energy", "the energy", "thermal energy", "heat energy", "amount of energy", "amount of heat energy",
       "amount of thermal energy", "quantity of energy", "energy in joules"],
      ["heat", "power", "temperature", "mass", "force", "joules", "work"],
      ["energy", "Energy.", "thermal energy", "heat energy", "enrgy"],
      ["heat", "power", "temperature", "joules"],
      "Specific heat capacity is the energy needed to change the temperature of 1 kg of a substance by 1 °C. Examiners ignore 'heat' in place of energy. Its unit is J/kg °C: joules of energy, per kilogram, per degree Celsius.",
      ["specific heat capacity", "energy"],
      rw={"heat": "Examiners ignore 'heat': the word they want is energy.",
          "power": "Power is the energy transferred per second. Specific heat capacity is the energy needed for each kg and each °C.",
          "temperature": "The change in temperature is already in the sentence: by 1 °C. The missing word is energy.",
          "mass": "The mass is already in the sentence: 1 kg. The missing word is energy.",
          "force": "No force comes into it. Specific heat capacity is the energy needed for each kg and each °C.",
          "joules": "Joules are the unit of energy. Use the word for the quantity itself: energy.",
          "work": "Specific heat capacity is about the energy needed to warm a substance: the word is energy."},
      model="energy")
K(DEF, ["S77-01", "S77-02", "S77-03"])

order("S77-82", "P5.14", 2,
      "A student has measured the mass of a metal block with a hole for a heater and a hole for a thermometer. Put the steps in order to find its specific heat capacity.",
      [("Put the heater and the thermometer in the holes, and wrap the block in insulation.", "The insulation cuts down the energy lost to the surroundings."),
       ("Record the starting temperature and the joulemeter reading.", "These are needed for the temperature rise and the energy supplied."),
       ("Switch the heater on for 10 minutes, then switch it off.", "The heater supplies energy to the block."),
       ("Record the new joulemeter reading and the highest temperature the block reaches.", "The temperature keeps rising for a short while after the heater is switched off."),
       ("Use ΔQ = m × c × ΔT to work out the specific heat capacity.", "The energy supplied, the mass and the temperature rise are all known.")],
      "Put the heater and thermometer in the block and insulate it. Record the starting temperature and the joulemeter reading, heat the block for a set time, then record the new joulemeter reading and the highest temperature reached. The energy supplied, the mass and the temperature rise give the specific heat capacity: ΔQ = m × c × ΔT.",
      ["specific heat capacity", "joulemeter", "insulation"])
K(ORDER, ["S77-17", "S77-19", "S77-20", "S77-23", "S77-24", "S77-64"])

misc("S77-83", "P5.13", 2,
     "A cup holds 0.25 kg of tea at 80 °C. A bath holds 100 kg of water at 40 °C. The room is at 20 °C. A student compares the energy in their thermal stores.",
     ["The tea is at a higher temperature than the bath water.",
      "The hotter of two objects always has more energy in its thermal store.",
      "So the tea's thermal store holds more energy than the bath water's.",
      "So as they cool to 20 °C, the tea gives out more energy."], 1,
     [o("A higher temperature needn't mean more energy: the mass matters too.", True),
      o("A higher temperature needn't mean more energy: the cooler bath stores more as it is cooler.",
        why="Being cooler doesn't make the bath store more. It stores more because its mass is 400 times as big."),
      o("A higher temperature needn't mean more energy: the cup takes most of the tea's energy.",
        why="The cup does warm a little, but that isn't the reason. The energy stored depends on the mass as well as the temperature, and the bath has 400 times the mass."),
      o("A higher temperature needn't mean more energy: the bath water's particles move faster.",
        why="The tea is hotter, so its particles move faster on average. The bath stores more because its mass is 400 times as big.")],
     "The energy in a thermal store depends on the mass as well as the temperature. Taking both as water (4200 J/kg °C), the energy each gives out as it cools to 20 °C is ΔQ = m × c × ΔT:\nTea: ΔQ = 0.25 × 4200 × 60\n= 63 000 J\nBath: ΔQ = 100 × 4200 × 20\n= 8 400 000 J\nThe bath gives out over 100 times as much.",
     ["specific heat capacity", "thermal store", "mass"], carried=[2, 3])
K(MISC, ["S77-11", "S77-16"])

twotier("S77-84", "P5.13", 3,
        "A 1.0 kg block of aluminium and a 2.0 kg block of copper are each given 9000 J of energy. The specific heat capacity of aluminium is 900 J/kg °C, and of copper 385 J/kg °C.",
        "Which block has the bigger rise in temperature?",
        [o("The copper block", True),
         o("The aluminium block", why="The aluminium rises by 10 °C; the copper by about 12 °C."),
         o("Both the same", why="They are given the same energy, but each needs a different amount of energy for each °C: 900 J for the aluminium, 770 J for the copper.")],
        "Why?",
        [o("The copper needs less energy for each °C than the aluminium.", True, sup="The copper block"),
         o("Copper always warms more, as its specific heat capacity is smaller.",
           why="Not always: the mass counts too. Here the 2.0 kg of copper needs 770 J for each °C, less than the aluminium's 900 J.", sup="The copper block"),
         o("The copper has more mass, so it warms up less than the aluminium.",
           why="More mass does need more energy for each °C, but copper's specific heat capacity is much smaller. Overall the copper needs 770 J for each °C, the aluminium 900 J.",
           sup="The aluminium block"),
         o("Both are given 9000 J, so their temperatures rise by the same amount.",
           why="The same energy gives different rises when each block needs a different amount of energy for each °C.", sup="Both the same")],
        "ΔQ = m × c × ΔT\nFor the aluminium:\n9000 = 1.0 × 900 × ΔT\nΔT = 9000 ÷ (1.0 × 900)\n= 10 °C\nFor the copper:\n9000 = 2.0 × 385 × ΔT\nΔT = 9000 ÷ (2.0 × 385)\n= 11.7 °C\nThe copper needs only 2.0 × 385 = 770 J for each °C, so it warms more.",
        ["specific heat capacity", "mass", "temperature rise"])
K(TWO, ["S77-10", "S77-11"])

multi("S77-85", "P5.12", 2,
      "Water carries energy from a boiler to the radiators in a house. A student explains why water is a good choice. Which statements would score marks? Choose all that apply.",
      [o("Water has a high specific heat capacity.", True),
       o("Each kilogram of water gives out a lot of energy for each °C it cools.", True),
       o("Water heats up more quickly than most other liquids.",
         why="A high specific heat capacity means water heats up more slowly for the same energy. Each kg carries a lot of energy for each °C."),
       o("Water has a low specific heat capacity, so it gives out energy fast.",
         why="Water's specific heat capacity is high, 4200 J/kg °C. That means each kg gives out a lot of energy for each °C it cools."),
       o("Water is a good conductor, so it gives out all its energy at once.",
         why="Water is a poor conductor. It is a good choice because each kg carries a lot of energy for each °C."),
       o("Water keeps its energy and gives none of it out to the room.",
         why="The radiators must give out energy to warm the room. Water is a good choice because each kg gives out a lot of energy for each °C it cools.")],
      "Water has a high specific heat capacity, 4200 J/kg °C. Each kilogram carries a lot of energy from the boiler and gives out 4200 J for each °C it cools in the radiators, so a small flow of water can keep a room warm.",
      ["specific heat capacity", "energy"])
K(SCORE, ["S77-04"])
