# Energy: the website-marked question kinds John approved (22-23 Dec 2026), mixed into every Star check.
# Learn holds the activities and worked examples; Check holds the questions, and every kind sits in it together.
# Kinds: Definition (choose the one that scores, or fill the key word), Explain, in two steps, Choose the statements
# that score, Put in order (only where physics fixes the order), Spot the misconception.
# Model: tools/questions/radioactivity_kinds.py and topics/forces, electricity and waves kinds.py.
# use = ["check", "fix"] (add()'s default). Definitions use the wording in data/definitions.json ("say"); the bank has
# conservation of energy, efficiency, power, and renewable and non-renewable energy resource for this topic.
# Levels (23 Dec): extra recall (level 1) items for S35, and extra stretch (level 3) items for S30 and S75.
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
# S30 Energy stores and conservation
# =====================================================================
mcq("S30-81", "P4.3", 1, "Which statement of the principle of conservation of energy would score the mark?",
    [o("Energy cannot be created or destroyed, only transferred.", True),
     o("Energy cannot be lost, only transferred from store to store.",
       why="Examiners give no mark for 'lost': the word they want is destroyed. Energy cannot be created or destroyed."),
     o("Energy cannot be created, only transferred from store to store.",
       why="That is only half of it. Energy cannot be created, and it cannot be destroyed: both are needed for the mark."),
     o("Energy should not be wasted, so use devices that are efficient.",
       why="That is about saving energy. The principle says energy cannot be created or destroyed, only transferred.")],
    "The principle of conservation of energy: energy cannot be created or destroyed. It can only be transferred from one store to another. Examiners withhold the mark for 'lost' in place of destroyed, or for giving only one of the two.",
    ["conservation of energy", "created", "destroyed"])
K(DEF, ["S30-20", "S30-21", "S30-27", "S30-29", "S30-64"])

order("S30-82", "P4.2", 2,
      "A child winds up a clockwork toy car and lets it go on a flat floor. It runs until it stops. Put the statements in order to describe the energy transfers.",
      [("The child's chemical store decreases as she turns the key.", "Her muscles push the key round, transferring energy mechanically."),
       ("The spring inside the toy is wound tighter, so its elastic store increases.", "A twisted or stretched spring stores energy."),
       ("The toy is let go and speeds up, so its kinetic store increases.", "The spring unwinds and turns the wheels."),
       ("Friction and air resistance act against the motion until it stops.", "These forces transfer energy away from the kinetic store."),
       ("The energy has been dissipated to thermal stores of the surroundings.", "It is spread out and can't be used again, but none of it has been destroyed.")],
      "Chemical store of the child, then elastic store of the spring, then kinetic store of the toy. Forces transfer the energy mechanically from one store to the next. Friction and air resistance then dissipate it to thermal stores of the surroundings.",
      ["energy store", "elastic", "kinetic", "dissipated"])
K(ORDER, ["S30-03", "S30-08", "S30-12", "S30-25", "S30-26", "S30-28", "S31-24", "S34-14"])

misc("S30-83", "P4.3", 3,
     "A roller-coaster car starts from rest at the top of a hill 20 m high. It rolls down and then up a second hill, also 20 m high. There is friction on the track. A student predicts what happens.",
     ["The car starts from rest, so it has no energy in its kinetic store.",
      "As it rolls down, its gravitational store decreases and its kinetic store increases.",
      "So the two stores keep the same total all the way.",
      "So the car just reaches the top of the second hill."], 2,
     [o("Their total falls as it goes: friction transfers some to thermal stores.", True),
      o("Their total falls as it goes: friction destroys some of the energy on the way.",
        why="Energy can't be destroyed. Friction transfers some of it to thermal stores of the car, the track and the air."),
      o("Their total falls as it goes: the car's weight uses up some of the energy.",
        why="The weight transfers energy from the gravitational store to the kinetic store; it uses none up. Friction transfers some to thermal stores."),
      o("Their total falls as it goes: the energy is turned into the friction force.",
        why="A force is not an energy store. Friction transfers energy to thermal stores of the car, the track and the air.")],
     "Energy is conserved, but friction transfers some of it to thermal stores of the car, the track and the air. So the car's gravitational and kinetic stores add up to less and less, and it can't climb back up to 20 m: it stops below the top of the second hill and rolls back.",
     ["conservation of energy", "friction", "dissipated"], carried=[3])
K(MISC, ["S30-25", "S30-26", "S30-29", "S30-64", "S31-24", "S35-19", "S35-20", "S35-23"])

twotier("S30-84", "P4.2", 3, "A battery-powered drone hovers at a fixed height. Its propellers push air downwards.",
        "As it hovers, what happens to the energy in the drone's gravitational and kinetic stores?",
        [o("Both stay the same", True),
         o("Its gravitational store increases", why="Its height doesn't change, so its gravitational store stays the same."),
         o("Its kinetic store increases", why="Its speed doesn't change, so its kinetic store stays the same."),
         o("Both increase", why="Its height and speed don't change, so neither store changes.")],
        "Why?",
        [o("Its height and speed are steady, so the energy goes to the moving air and thermal stores.", True, sup="Both stay the same"),
         o("Holding it up against gravity puts energy into its gravitational store all the time.",
           why="Its gravitational store depends on its height, which stays the same. The battery's energy goes to the air pushed downwards and to thermal stores.",
           sup="Its gravitational store increases"),
         o("The battery's energy has to go somewhere, so it goes into the drone's gravitational store.",
           why="It does go somewhere: to the kinetic store of the air pushed downwards, and to thermal stores. The drone's height doesn't change.",
           sup="Its gravitational store increases"),
         o("The propellers keep spinning, so the drone's kinetic store keeps growing.",
           why="They spin at a steady rate, so their kinetic store stays the same. The battery's energy goes to the moving air and to thermal stores.",
           sup="Its kinetic store increases")],
        "The drone's height and speed stay the same, so its gravitational and kinetic stores don't change. The battery's chemical store decreases: the energy is transferred mechanically to the air pushed downwards, and by heating to thermal stores of the motors and the air.",
        ["energy store", "gravitational", "kinetic", "chemical"])
K(TWO, ["S30-02", "S30-06", "S30-62", "S35-06"])

# =====================================================================
# S31 Efficiency and Sankey diagrams
# =====================================================================
mcq("S31-81", "P4.4", 1, "A motor has an efficiency of 30%. Which statement of what this means is correct?",
    [o("30% of the total energy supplied to it is transferred usefully.", True),
     o("Of each 100 J supplied, it wastes 30 J and the rest is useful.",
       why="It is the other way round: 30% is transferred usefully and the other 70% is wasted."),
     o("It transfers 30 J usefully for every 100 J that it wastes.",
       why="Efficiency compares the useful energy with the total supplied, not with the wasted energy. It transfers 30 J usefully for every 100 J supplied."),
     o("It transfers 30 J of energy usefully for every second that it runs.",
       why="That would be a useful power of 30 W. Efficiency is a proportion: 30% of the total energy supplied is transferred usefully.")],
    "Efficiency is the proportion of the total energy supplied that is transferred usefully. An efficiency of 30% means 30% of the total energy supplied is transferred usefully, and the other 70% is wasted. Examiners look for the link between the useful energy and the total supplied.",
    ["efficiency", "useful energy", "total energy supplied"])
K(DEF, ["S31-09", "S31-10", "S31-62"])

misc("S31-82", "P4.4", 2, "A motor is supplied with 800 J. It transfers 200 J usefully and wastes 600 J. A student works out its efficiency.",
     ["Efficiency compares the useful energy with the wasted energy",
      "Useful energy = 200 J",
      "Wasted energy = 600 J",
      "Efficiency = 200 ÷ 600 × 100%",
      "= 33%"], 0,
     [o("Efficiency compares the useful energy with the total energy supplied", True),
      o("Efficiency compares the useful energy with the energy the motor still has left",
        why="A motor doesn't keep the energy: it transfers it. Efficiency is the useful energy ÷ the total energy supplied: 25%."),
      o("Efficiency compares the wasted energy with the 800 J put into the motor",
        why="That gives the proportion wasted, 75%. Efficiency is the useful energy ÷ the total energy supplied: 25%."),
      o("Efficiency compares the useful energy with the time the motor runs",
        why="Energy ÷ time is power, not efficiency. Efficiency is the useful energy ÷ the total energy supplied: 25%.")],
     "Efficiency compares the useful energy with the total energy supplied, never with the wasted energy.\nEfficiency = useful ÷ total × 100%\n= 200 ÷ 800 × 100%\n= 25%",
     ["efficiency", "useful energy", "total energy supplied"], carried=[3, 4])
K(MISC, ["S31-07", "S31-09", "S31-10", "S31-61", "S31-62", "S31-81"])

twotier("S31-83", "P4.5", 2,
        "A Sankey diagram for a lamp has an input arrow 40 mm wide. The useful arrow, for light, is 10 mm wide. The only other arrow is for energy wasted by heating.",
        "How wide should the wasted arrow be?",
        [o("30 mm", True),
         o("50 mm", why="That adds the useful arrow to the input. The two output arrows together must be as wide as the input: 40 − 10 = 30 mm."),
         o("10 mm", why="The wasted energy needn't equal the useful energy. The two output arrows together must be as wide as the input: 30 mm."),
         o("40 mm", why="Then the outputs would add up to more than the input. The wasted arrow is 40 − 10 = 30 mm.")],
        "Why?",
        [o("Energy is conserved, so the outputs add up to the input.", True, sup="30 mm"),
         o("The wasted energy is the input plus the useful energy.",
           why="Energy is conserved: the useful and wasted energy add up to the input, so the wasted arrow is 40 − 10 = 30 mm.", sup="50 mm"),
         o("A lamp always wastes the same energy as it gives out as light.",
           why="There's no rule like that: this lamp wastes three times as much energy as it gives out as light.", sup="10 mm"),
         o("Energy is conserved, so the wasted arrow matches the input arrow.",
           why="Energy is conserved, so the outputs together match the input. A 40 mm wasted arrow would make the outputs add up to 50 mm.", sup="40 mm")],
        "Energy is conserved, so the useful and wasted arrows together are as wide as the input arrow.\nWasted arrow = 40 − 10\n= 30 mm\nThe lamp is 25% efficient: 10 mm of the 40 mm input is useful.",
        ["Sankey diagram", "conservation of energy"])
K(TWO, ["S31-05", "S31-27", "S31-28", "S31-63"])

multi("S31-84", "P4.5", 2,
      "A filament lamp is only 5% efficient. A student explains what happens to the energy supplied to it. Which statements would score marks? Choose all that apply.",
      [o("Most of the energy supplied heats the lamp and its surroundings.", True),
       o("Only 5 J in every 100 J supplied is given out as light.", True),
       o("The wasted energy spreads out into the surroundings and can't be used.", True),
       o("Most of the energy supplied to the lamp is destroyed as it glows.",
         why="Energy can't be destroyed. 95% of it is wasted by heating the lamp and its surroundings."),
       o("The lamp uses up 95% of the energy before it can give out light.",
         why="Energy isn't used up: it is transferred. 95% of it heats the lamp and its surroundings."),
       o("The wasted energy is stored in the filament, ready to give out later.",
         why="The filament doesn't keep it: the wasted energy spreads out into the surroundings."),
       o("The lamp is dim, so it must be wasting most of the light it makes.",
         why="Light is the useful output, not the waste. 95% of the energy supplied heats the lamp and its surroundings.")],
      "Only 5% of the energy supplied is given out as light. The other 95% is wasted: it heats the filament, the glass and the air around the lamp, and spreads out into the surroundings. None of it is destroyed or used up.",
      ["efficiency", "wasted energy", "dissipated"])
K(SCORE, ["S31-23", "S31-24", "S31-63"])

# =====================================================================
# S32 Conduction, convection and radiation
# =====================================================================
order("S32-81", "P4.7", 2,
      "A hot-water tank has a heater near the bottom. Put the statements in order to explain how all the water in the tank is heated.",
      [("Water next to the heater is heated.", "Energy passes from the heater to the water touching it."),
       ("Its particles move further apart, so it becomes less dense.", "The same mass of water now takes up more space."),
       ("It rises to the top of the tank.", "Less dense water floats up through denser water."),
       ("Cooler, denser water sinks down to the heater.", "It takes the place of the water that rose, and is heated in turn."),
       ("A convection current carries energy round until all the water is hot.", "The heated water keeps rising and the cooler water keeps sinking.")],
      "Heated water expands and becomes less dense, so it rises. Cooler, denser water sinks to the heater and is heated in turn. This convection current carries energy through all the water in the tank.",
      ["convection", "density", "convection current"])
K(ORDER, ["S32-14", "S32-15", "S32-16", "S32-17", "S32-18", "S32-22", "S32-27", "S32-31", "S32-62"])

misc("S32-82", "P4.6", 2,
     "On a cold morning, a metal bench and a wooden bench stand side by side in a park. A student explains why the metal bench feels colder to touch.",
     ["Both benches have been outside all night.",
      "So they are both at the same temperature as the air.",
      "Your hand is warmer than either bench.",
      "Metal holds more cold than wood, so cold flows from the metal into your hand.",
      "So your hand cools down faster on the metal bench."], 3,
     [o("Energy flows from your hand into the bench: metal is a better conductor than wood.", True),
      o("Energy flows from your hand into the bench: metal is at a lower temperature than wood.",
        why="Both benches are at the same temperature. Metal feels colder because it is a better conductor, so it carries energy away from your hand faster."),
      o("Energy flows from your hand into the bench: metal is a better insulator than wood.",
        why="It is the other way round: metal is a better conductor, so energy passes from your hand into it faster."),
      o("Energy flows from your hand into the bench: metal is a better emitter of infrared than wood.",
        why="Touching passes energy on by conduction, not radiation. Metal is a better conductor than wood, so it carries energy away from your hand faster.")],
     "There is no 'cold' to flow. Energy flows from your warmer hand into the bench. Both benches are at the same temperature, but metal is a much better conductor than wood, so it carries energy away from your hand faster and your hand cools more quickly.",
     ["conduction", "conductor", "temperature"])
K(MISC, ["S32-09"])

twotier("S32-83", "P4.9", 2,
        "A metal cube full of hot water has a different surface on each side. A student holds an infrared detector 5 cm from side P and 10 cm from side Q. The reading for side P is larger.",
        "Does this show that side P is the better emitter of infrared?",
        [o("No, not from these readings", True),
         o("Yes, as its reading is larger", why="The detector was nearer to side P, so its reading would be larger anyway. Both distances must be the same."),
         o("Yes, as the cube is at one temperature", why="Every side is at one temperature, but the distances are different, so the readings can't be compared."),
         o("No, as side Q is further from the hot water", why="Every side touches the same hot water. The problem is the detector's distance from each side.")],
        "Why?",
        [o("Readings are larger closer up, so both distances must be the same.", True, sup="No, not from these readings"),
         o("A larger reading always means a surface gives out more infrared.",
           why="Not if the detector is closer to it: the reading also depends on the distance.", sup="Yes, as its reading is larger"),
         o("Every side of the cube is at the same temperature, so only the surface matters.",
           why="The temperature is the same, but the distance isn't, and the reading depends on the distance too.", sup="Yes, as the cube is at one temperature"),
         o("The detector also picks up infrared from the student's hand, so it can't be trusted.",
           why="That would affect both readings alike. The real problem is the distance: the detector was nearer to side P.", sup="No, not from these readings")],
        "The reading depends on how far the detector is from the surface, as well as on the surface. Side P was nearer, so its larger reading proves nothing. Hold the detector the same distance from every side, then compare the readings.",
        ["infrared", "emitter", "fair test"])
K(TWO, ["S32-32", "S32-33"])

multi("S32-84", "P4.9", 2,
      "A student compares how well four metal rods conduct. She fixes a pin with wax to one end of each rod, heats the other end and times how long each pin takes to fall. Which of these would help make it a fair test? Choose all that apply.",
      [o("Use rods of the same length and thickness.", True),
       o("Heat each rod with the same flame, in the same way.", True),
       o("Use the same amount of wax to fix each pin.", True),
       o("Repeat the test for each metal and work out a mean.",
         why="That makes the results more reliable, but it doesn't make the test fair: that needs everything except the metal kept the same."),
       o("Use a hotter flame for the metals that conduct poorly.",
         why="That changes a second variable, so the times can't be compared. Use the same flame for every rod."),
       o("Use longer rods for the metals that conduct well.",
         why="That changes a second variable. Every rod should be the same size, so that only the metal is different.")],
      "A fair test changes only one variable, the metal, and keeps everything else the same: the size of the rods, the flame and how it is used, and the amount of wax. Repeating and taking a mean makes the results more reliable, but it doesn't make the test fair.",
      ["fair test", "control variable", "conduction"])
K(SCORE, ["S32-23", "S32-24", "S32-26", "S32-29", "S32-63"])

# =====================================================================
# S33 Radiation and insulation
# =====================================================================
order("S33-81", "P4.10", 1,
      "A student tests how well different materials insulate a beaker of hot water. Each beaker is wrapped in a different material. Put the steps in order.",
      [("Pour the same volume of hot water into each beaker.", "The same volume keeps the test fair."),
       ("Measure the starting temperature of each beaker's water.", "It is needed to work out the fall in temperature."),
       ("Leave all the beakers to cool for 10 minutes.", "Every beaker gets the same time."),
       ("Measure the final temperature of the water in each beaker.", "Take it after the same time for every beaker."),
       ("Compare the falls in temperature: the smallest fall shows the best insulator.", "It lets energy out of the water most slowly.")],
      "Pour in the same volume of hot water, measure its starting temperature, leave every beaker for the same time, then measure the final temperature. The material whose water has the smallest fall in temperature is the best insulator.",
      ["insulation", "fair test", "temperature"])
K(ORDER, ["S33-31", "S33-32"])

misc("S33-82", "P4.8", 3, "A cup of tea at 80 °C cools in a room. The walls of the room are at 20 °C. A student explains the infrared.",
     ["The tea is hot, so it gives out a lot of infrared.",
      "The walls are cold, so they give out no infrared.",
      "So the tea takes in no infrared from the walls.",
      "So the tea cools down as it gives out infrared."], 1,
     [o("The walls do give out infrared: all objects do, but cooler ones give out less.", True),
      o("The walls do give out infrared: only objects below 0 °C give out none at all.",
        why="No object gives out none: every object gives out infrared, whatever its temperature. Cooler objects give out less."),
      o("The walls do give out infrared: but only when sunlight has warmed them up.",
        why="Every object gives out infrared all the time, whatever its temperature. Cooler objects give out less."),
      o("The walls do give out infrared: all objects at any temperature give out the same.",
        why="Hotter objects give out more infrared. The walls at 20 °C give out less from each square metre than the tea at 80 °C.")],
     "Every object gives out infrared, whatever its temperature, and hotter objects give out more. The tea takes in some infrared from the cooler walls, but it gives out more than it takes in, so overall it loses energy and cools down.",
     ["infrared", "emit", "temperature"], carried=[2])
K(MISC, ["S32-08", "S32-12", "S33-07", "S33-10", "S33-30", "S33-62"])

twotier("S33-83", "P4.10", 2, "On a cold day, a small bird fluffs up its feathers.",
        "What does fluffing up its feathers do?",
        [o("It traps a thicker layer of air", True),
         o("It lets more air reach its skin", why="Fluffed-up feathers hold a thicker layer of air still; they don't let air flow through to the skin."),
         o("It makes its feathers shinier", why="Fluffing up doesn't change how shiny the feathers are. It traps a thicker layer of air.")],
        "Why does this help to keep the bird warm?",
        [o("Still air is a poor conductor and can't form convection currents.", True, sup="It traps a thicker layer of air"),
         o("Air soaks up the cold before it is able to reach the bird's skin.",
           why="There is no 'cold' to soak up. Still air is a poor conductor and can't form convection currents, so energy leaves the bird more slowly.",
           sup="It traps a thicker layer of air"),
         o("Moving air carries the bird's warmth evenly all over its body.",
           why="Moving air carries energy away from the skin by convection. Still, trapped air keeps it in.", sup="It lets more air reach its skin"),
         o("Shiny feathers reflect infrared back in towards the bird's body.",
           why="Fluffing up doesn't make the feathers shinier. The help comes from the thicker layer of trapped air.", sup="It makes its feathers shinier")],
        "Fluffed-up feathers trap a thicker layer of air. Still air is a poor conductor, and trapped air can't move to form convection currents, so energy is transferred from the bird's body more slowly.",
        ["insulation", "trapped air", "conductor", "convection"])
K(TWO, ["S33-14", "S33-15", "S33-20", "S33-23", "S33-27", "S33-63", "S33-64"])

multi("S33-84", "P4.8", 2,
      "In a solar oven, sunlight shines onto a matt black tray that holds a pot of food. A student explains why the tray is matt black. Which statements would score marks? Choose all that apply.",
      [o("Matt black is a good absorber of infrared.", True),
       o("Matt black reflects less infrared than a shiny surface.", True),
       o("Matt black attracts the Sun's rays towards the tray.",
         why="A colour can't pull rays towards it. Matt black absorbs more of the infrared that reaches it."),
       o("Matt black is a good conductor, so it heats the food faster.",
         why="Colour doesn't change how well the tray conducts. Matt black scores because it is a good absorber of infrared."),
       o("Matt black is a poor emitter, so the tray keeps its energy in.",
         why="Matt black is a good emitter as well as a good absorber. It scores because it absorbs more of the infrared that reaches it."),
       o("Matt black stores more thermal energy than other colours do.",
         why="Colour doesn't change how much energy a tray can store. Matt black scores because it is a good absorber of infrared.")],
      "Matt black absorbs most of the infrared that reaches it, so the tray takes in energy from the sunlight quickly and heats the food. A matt black surface is a good emitter too, not a poor one.",
      ["infrared", "absorber", "matt black"])
K(SCORE, ["S33-01", "S33-03", "S33-09", "S33-10", "S33-12", "S33-25"])

# =====================================================================
# S34 Work done
# =====================================================================
typed("S34-81", "P4.12", 1,
      "Complete the sentence. Work done is equal to the ________ transferred.",
      "One word",
      ["energy", "the energy", "amount of energy", "energy in joules"],
      ["force", "power", "heat", "distance", "work", "charge", "momentum"],
      ["energy", "Energy.", "the energy", "enrgy"],
      ["force", "power", "heat", "distance"],
      "Work done is equal to the energy transferred, and both are measured in joules. A force of 50 N that moves an object 2.0 m in its direction does 100 J of work, so it transfers 100 J of energy.",
      ["work done", "energy transferred"],
      rw={"force": "A force is what does the work. Work done is equal to the energy transferred.",
          "power": "Power is the rate of energy transfer. Work done is equal to the energy transferred, measured in joules.",
          "heat": "Some work transfers energy by heating, but not all of it. Work done is equal to the energy transferred.",
          "distance": "Work done = force × distance. What it is equal to is the energy transferred.",
          "work": "That repeats the question. Work done is equal to the energy transferred.",
          "charge": "Work done is equal to the energy transferred, measured in joules.",
          "momentum": "Momentum isn't transferred by doing work. Work done is equal to the energy transferred."},
      model="energy")
K(DEF, ["S34-05", "S34-13", "S34-18"])

misc("S34-82", "P4.11", 3,
     "A waiter holds a tray up with a steady upward force of 15 N. He carries it 8.0 m across a level floor, keeping it at the same height. A student works out the work done on the tray by his upward force.",
     ["F = 15 N",
      "d = 8.0 m, as the tray moves 8.0 m",
      "W = F × d",
      "= 15 × 8.0",
      "= 120 J"], 1,
     [o("d = 0 m: the tray moves sideways, at right angles to the force", True),
      o("d = 0 m: the tray moves at a steady speed, so no force acts on it",
        why="The upward force still acts: it holds the tray up. No work is done because the tray doesn't move upwards, in the direction of the force."),
      o("d = 0 m: the force is too small to do any work on a tray",
        why="Even a small force does work if the object moves in its direction. Here the tray moves sideways, at right angles to the force."),
      o("d = 0 m: work is only done when an object speeds up",
        why="Work is done whenever an object moves in the direction of a force, even at a steady speed, as when lifting. Here the tray moves at right angles to the force.")],
     "Work done = force × distance moved in the direction of the force. The upward force holds the tray up, but the tray moves sideways, at right angles to the force, so the distance moved in its direction is 0 m.\nW = F × d\n= 15 × 0\n= 0 J",
     ["work done", "direction of the force"], carried=[3, 4])
K(MISC, ["S34-04", "S34-10", "S34-62"])

twotier("S34-83", "P4.12", 3,
        "Two identical cars brake with the same steady braking force. Car P is moving at 10 m/s and car Q at 20 m/s.",
        "How does car Q's braking distance compare with car P's?",
        [o("4 times as far", True),
         o("Twice as far", why="Q has twice the speed but 4 times the kinetic energy, so the brakes must do 4 times the work."),
         o("The same distance", why="The force is the same, but Q has more kinetic energy to remove, so the brakes must act over a longer distance.")],
        "Why?",
        [o("Q has 4 times the kinetic energy, and work done = force × distance.", True, sup="4 times as far"),
         o("Q has twice the speed, so twice the kinetic energy and twice the distance.",
           why="Kinetic energy goes with speed squared, so Q has 4 times the kinetic energy and the brakes must do 4 times the work. With the same force, that takes 4 times the distance.",
           sup="Twice as far"),
         o("Q takes twice as long to stop, so it travels twice as far.",
           why="Q does take twice as long, but its average speed is twice as big too, so it travels 4 times as far. Q has 4 times the kinetic energy, so the brakes do 4 times the work.", sup="Twice as far"),
         o("The braking force is the same, so both cars stop in the same distance.",
           why="The same force must do more work to stop Q, so it has to act over a longer distance.", sup="The same distance")],
        "KE = ½ × m × v², so twice the speed gives 4 times the kinetic energy. The brakes must do work equal to all of it. Work done = force × distance, so with the same force, car Q needs 4 times the braking distance.",
        ["work done", "kinetic energy", "braking distance"])
K(TWO, ["S35-11", "S35-12"])

multi("S34-84", "P4.12", 2,
      "A car brakes and stops, and its brakes get hot. A student explains why, using work done. Which statements would score marks? Choose all that apply.",
      [o("The friction force from the brakes does work as the car slows down.", True),
       o("Energy is transferred from the car's kinetic store to thermal stores of the brakes.", True),
       o("Friction destroys the energy in the car's kinetic store as the brakes slow the car down.",
         why="Energy can't be destroyed. The work done by friction transfers it to thermal stores of the brakes."),
       o("The friction force from the brakes creates energy in their thermal stores.",
         why="Energy can't be created. The work done by friction transfers energy from the kinetic store to thermal stores."),
       o("No work is done, because the car ends up not moving at all.",
         why="Work is done while the car moves and the friction force acts. It doesn't matter that the car ends at rest."),
       o("Energy is transferred from the car's kinetic store to an elastic store in the brake pads.",
         why="The energy isn't stored elastically in the brake pads. It goes to thermal stores of the brakes and the air.")],
      "As the car slows down, the friction force from the brakes does work on the wheels. Work done is equal to energy transferred, so energy goes from the car's kinetic store to thermal stores of the brakes and the surroundings.",
      ["work done", "friction", "thermal store"])
K(SCORE, ["S30-03", "S30-28", "S34-13", "S34-14", "S34-81"])

# =====================================================================
# S35 GPE and KE
# =====================================================================
typed("S35-81", "P4.14", 1,
      "Complete the sentence. The kinetic energy of an object depends on its mass and its ________.",
      "One word",
      ["speed", "velocity", "speed squared", "velocity squared", "the speed", "its speed", "speed (velocity)", "speed or velocity", "v"],
      ["height", "weight", "acceleration", "momentum", "force", "distance", "direction", "energy"],
      ["speed", "Speed.", "velocity", "speeed"],
      ["height", "weight", "acceleration", "momentum"],
      "Kinetic energy depends on mass and speed: KE = ½ × m × v². The speed counts for more, because it is squared: twice the speed gives 4 times the kinetic energy.",
      ["kinetic energy", "speed", "mass"],
      rw={"height": "Height sets the gravitational store. The kinetic store depends on mass and speed.",
          "weight": "The sentence already has the mass. The other quantity is the speed: KE = ½ × m × v².",
          "acceleration": "An object at a steady speed still has kinetic energy. It depends on mass and speed.",
          "momentum": "Momentum is a different quantity. Kinetic energy depends on mass and speed.",
          "force": "No force is needed for an object to have kinetic energy. It depends on mass and speed.",
          "distance": "How far it has gone doesn't matter. Kinetic energy depends on mass and speed.",
          "direction": "Kinetic energy has no direction. It depends on mass and speed.",
          "energy": "That repeats the question. Kinetic energy depends on mass and speed."},
      model="speed")
K(DEF, ["S34-15", "S35-08", "S35-09", "S35-10", "S35-11", "S35-12", "S35-13", "S35-14", "S35-61", "S35-84", "S36-14", "S36-61"])

typed("S35-82", "P4.15", 1,
      "Complete the sentence. When an object falls and air resistance can be ignored, the gravitational potential energy it loses is equal to the ________ energy it gains.",
      "One word",
      ["kinetic", "KE", "kinetic energy", "kinetic store"],
      ["thermal", "elastic", "chemical", "gravitational", "potential", "heat", "sound", "electrical", "nuclear", "movement"],
      ["kinetic", "Kinetic.", "KE", "kinetc"],
      ["thermal", "elastic", "potential", "heat"],
      "With no air resistance, all the gravitational potential energy an object loses as it falls goes to its kinetic store: GPE lost = KE gained. With air resistance, some of it is transferred to thermal stores of the air, so the kinetic energy gained is less.",
      ["gravitational potential energy", "kinetic energy", "conservation of energy"],
      rw={"thermal": "With air resistance ignored, nothing is wasted on the way down. All the energy lost from the gravitational store goes to the kinetic store.",
          "elastic": "Nothing is stretched or squashed as it falls. The energy goes to its kinetic store: it speeds up.",
          "chemical": "The energy goes to its kinetic store: it speeds up as it falls.",
          "gravitational": "That is the store that loses energy. It goes to the kinetic store: the object speeds up.",
          "potential": "Gravitational potential energy is what it loses. It gains kinetic energy: it speeds up.",
          "heat": "With air resistance ignored, nothing is wasted on the way down. The energy goes to the kinetic store.",
          "sound": "The energy goes to its kinetic store: it speeds up as it falls.",
          "electrical": "The energy goes to its kinetic store: it speeds up as it falls.",
          "nuclear": "The energy goes to its kinetic store: it speeds up as it falls.",
          "movement": "The store's name is kinetic."},
      model="kinetic")
K(DEF, ["S30-01", "S30-16", "S35-16", "S35-17", "S35-18", "S35-20", "S35-21", "S35-22", "S35-24", "S35-63", "S35-64", "S35-85"])

twotier("S35-83", "P4.13", 1,
        "Two identical books are lifted from the floor. Book P is put on a shelf 2.0 m high. Book Q is put on a table 0.80 m high.",
        "Which book gained more gravitational potential energy?",
        [o("Book P", True),
         o("Book Q", why="Q was lifted through a smaller height, so it gained less gravitational potential energy."),
         o("Both the same", why="They have the same mass, but P was lifted higher, so it gained more.")],
        "Why?",
        [o("Book P was lifted higher, and the two books have equal mass.", True, sup="Book P"),
         o("Book P is further from the Earth, so its weight is bigger.",
           why="The books have the same weight on the shelf as on the table: g is about 10 N/kg for both. P gained more because it was lifted higher.", sup="Book P"),
         o("The books have the same mass, so they gain the same energy.",
           why="The mass is the same, but GPE also depends on the height lifted, and P was lifted higher.", sup="Both the same"),
         o("Book Q is nearer the ground, so its weight is bigger.",
           why="The books have the same weight at both heights: g is about 10 N/kg near the ground. P gained more because it was lifted higher.", sup="Book Q")],
        "GPE = m × g × h. The books have the same mass and g is the same for both, so the one lifted higher gains more. Book P was lifted 2.0 m and book Q only 0.80 m, so P gained 2.5 times as much.",
        ["gravitational potential energy", "height"])
K(TWO, ["S35-06"])

misc("S35-84", "P4.14", 2,
     "A cyclist speeds up from 4.0 m/s to 8.0 m/s. At 4.0 m/s her kinetic energy is 640 J. A student works out her kinetic energy at 8.0 m/s.",
     ["Her mass stays the same as she speeds up.",
      "Her speed goes from 4.0 m/s to 8.0 m/s, so it doubles.",
      "So her kinetic energy doubles too.",
      "New kinetic energy = 2 × 640",
      "= 1280 J"], 2,
     [o("It doesn't double: kinetic energy depends on speed squared, so it becomes 4 times the size.", True),
      o("It doesn't double: kinetic energy depends on her mass alone, so it stays just the same.",
        why="Kinetic energy depends on mass and speed: KE = ½ × m × v². The speed is squared, so twice the speed gives 4 times the energy."),
      o("It doesn't double: kinetic energy depends on half the speed, so it rises by half.",
        why="The ½ in KE = ½ × m × v² multiplies everything; it doesn't halve the effect of the speed. The speed is squared: 4 times the energy."),
      o("It doesn't double: speeding up wastes some energy, so it is less than twice as big.",
        why="Energy wasted on the way doesn't change her kinetic energy at 8.0 m/s. The speed is squared, so twice the speed gives 4 times the energy.")],
     "KE = ½ × m × v². The speed is squared, so twice the speed gives 2² = 4 times the kinetic energy.\nNew kinetic energy = 4 × 640\n= 2560 J",
     ["kinetic energy", "speed squared"], carried=[3, 4])
K(MISC, ["S34-83", "S35-11", "S35-12"])

order("S35-85", "P4.15", 2,
      "A bungee jumper steps off a high platform. Her elastic cord becomes tight partway down and stops her at the lowest point. Put the statements in order.",
      [("She falls freely, so her kinetic store increases as her gravitational store decreases.", "Her weight speeds her up."),
       ("The cord becomes tight and starts to stretch, so its elastic store increases.", "A stretched cord stores energy."),
       ("She slows down as the cord stretches further, so her kinetic store decreases.", "The stretched cord pulls up on her harder than her weight pulls down."),
       ("At the lowest point she is at rest for a moment, and the elastic store is at its greatest.", "Her kinetic store is empty, and the energy from her gravitational store is now in the cord."),
       ("The cord pulls her back up, and its elastic store decreases.", "The energy goes back to her kinetic and gravitational stores.")],
      "While she falls freely, her gravitational store decreases and her kinetic store increases. Once the cord is tight it stretches, so its elastic store increases. She slows down and stops for a moment at the lowest point, where the elastic store is greatest. Then the cord pulls her back up.",
      ["gravitational store", "kinetic store", "elastic store"])
K(ORDER, ["S30-01", "S30-08", "S30-12", "S30-16"])

# =====================================================================
# S36 Power
# =====================================================================
mcq("S36-81", "P4.16", 1, "Which definition of power would score the mark?",
    [o("The energy transferred per unit time", True),
     o("The amount of energy transferred in a given time",
       why="Examiners give no mark for this: it is still an amount of energy, not a rate. Say per unit time, or per second."),
     o("The current in a device multiplied by the voltage",
       why="That works out electrical power, but it doesn't say what power is: the energy transferred per unit time."),
     o("The total energy transferred by a device in use",
       why="That is an amount of energy, not a rate. Power is the energy transferred per unit time.")],
    "Power is the rate of energy transfer, or the rate of doing work: the energy transferred per second (per unit time). Examiners give no mark for 'energy in a given time', which is still an amount, or for a formula such as P = I × V.",
    ["power", "rate of energy transfer"])
K(DEF, ["S36-01", "S36-02", "S36-03", "S36-06", "S36-51"])

misc("S36-82", "P4.16", 2,
     "A 2000 W kettle and a 1000 W kettle each heat 1.0 kg of water from 20 °C to 100 °C. Ignore any energy wasted. A student compares them.",
     ["The 2000 W kettle is more powerful, so it transfers more energy to its water.",
      "So the water in the 2000 W kettle gains more energy in its thermal store.",
      "The 2000 W kettle boils its water in less time."], 0,
     [o("Both transfer the same energy: a more powerful kettle transfers it faster.", True),
      o("Both transfer the same energy: a more powerful kettle wastes more of it.",
        why="The question says ignore any energy wasted. A more powerful kettle transfers the energy faster: power is the rate of energy transfer."),
      o("Both transfer the same energy: a more powerful kettle stays on for longer.",
        why="It is the other way round: the 2000 W kettle boils its water in half the time, because it transfers energy faster."),
      o("Both transfer the same energy: a more powerful kettle holds less water.",
        why="Both kettles heat 1.0 kg of water. A more powerful kettle transfers the energy faster: power is the rate of energy transfer.")],
     "Power is the rate of energy transfer. Both kettles heat 1.0 kg of water by 80 °C, so (ignoring waste) both transfer the same energy to it. The 2000 W kettle transfers 2000 J each second, twice as much as the 1000 W kettle, so it takes half the time.",
     ["power", "rate of energy transfer"], carried=[1])
K(MISC, ["S36-01", "S36-03", "S36-04", "S36-17", "S36-19", "S36-51", "S36-81"])

twotier("S36-83", "P4.17", 2,
        "A 1200 W motor lifts a load through a height in 30 s. A 600 W motor lifts an identical load through the same height. Ignore any energy wasted.",
        "How long does the 600 W motor take?",
        [o("60 s", True),
         o("15 s", why="Half the power means energy is transferred at half the rate, so the same energy takes twice as long: 60 s."),
         o("30 s", why="The same work is done, but at half the rate, so it takes twice as long: 60 s.")],
        "Why?",
        [o("With half the power, the same work takes it twice as long.", True, sup="60 s"),
         o("It has only half the power, so it does the job in half the time.",
           why="Less power means a lower rate of energy transfer, so the job takes longer, not less time.", sup="15 s"),
         o("It does the same work, so it takes the same time as the 1200 W one.",
           why="The work is the same, but it is done at half the rate, so it takes twice as long.", sup="30 s"),
         o("A less powerful motor does less work, so it finishes the job sooner.",
           why="Both motors do the same work: identical loads through the same height. The 600 W motor does it at half the rate.", sup="15 s")],
        "Both motors do the same work, lifting identical loads through the same height.\nP = W ÷ t\n1200 = W ÷ 30\nW = 1200 × 30\n= 36 000 J\nFor the 600 W motor:\n600 = 36 000 ÷ t\nt = 36 000 ÷ 600\n= 60 s",
        ["power", "work done", "time"])
K(TWO, ["S36-04", "S36-19"])

multi("S36-84", "P4.16", 2,
      "Lamp P has a power of 60 W and lamp Q has a power of 9 W. Both are switched on for 10 minutes. A student explains which lamp transfers more energy. Which statements would score marks? Choose all that apply.",
      [o("Lamp P transfers more energy each second than lamp Q.", True),
       o("Both are on for the same time, so lamp P transfers more energy in total.", True),
       o("Lamp P must be more efficient, so it transfers more energy each second.",
         why="Efficiency is about how much of the energy is useful, not how fast it is transferred. P transfers more each second because its power is higher."),
       o("Lamp Q transfers less because a 9 W lamp has less energy stored in it.",
         why="A lamp doesn't store the energy: it is supplied all the time it is on. Q transfers less because its power is lower."),
       o("Power is the total energy a lamp transfers, so P transfers 60 J.",
         why="Power is the energy transferred each second. In 10 minutes, P transfers 60 × 600 = 36 000 J."),
       o("Lamp P transfers more energy in total, as it is switched on for longer.",
         why="Both are on for 10 minutes. P transfers more because it transfers more energy each second.")],
      "Power is the energy transferred each second. P transfers 60 J each second and Q only 9 J. Both are on for the same time, 600 s, so P transfers more in total: 36 000 J, against 5400 J for Q.",
      ["power", "energy transferred", "time"])
K(SCORE, ["S36-01", "S36-02", "S36-03", "S36-06", "S36-18", "S36-81"])

# =====================================================================
# S75 Power stations
# =====================================================================
mcq("S75-81", "P4.19", 1, "Which definition of a non-renewable energy resource would score the mark?",
    [o("A resource that will run out, as it cannot be replaced", True),
     o("A resource that cannot be renewed once it has been used",
       why="Examiners ignore this: it just repeats the word. Say it will run out, because it cannot be replaced."),
     o("A resource that cannot be re-used once it has been burned",
       why="Examiners ignore this, and uranium isn't burned anyway. Say it will run out, because it cannot be replaced."),
     o("A resource that releases carbon dioxide when it is used",
       why="That isn't what non-renewable means: uranium releases none, but it is non-renewable. It will run out, because it cannot be replaced.")],
    "A non-renewable energy resource will run out, because it cannot be replaced: coal, oil, natural gas and uranium are examples. Examiners ignore answers that only say it can't be renewed or re-used.",
    ["non-renewable", "energy resource"])
K(DEF, ["S75-22", "S75-24", "S75-25", "S75-64"])

order("S75-82", "P4.18", 2,
      "Put the statements in order to describe how a geothermal power station generates electricity.",
      [("Cold water is pumped down a borehole to hot rocks deep underground.", "Some places have hot rocks near enough to the surface to reach."),
       ("The rocks' thermal store decreases as they heat the water until it boils.", "Energy is transferred to the water by heating."),
       ("Steam rises to the surface through a second borehole.", "It carries the energy up in its thermal store."),
       ("A turbine is pushed round, so its kinetic store increases.", "The steam is forced through the turbine's blades."),
       ("A generator transfers the energy electrically to the grid.", "The turbine turns the generator.")],
      "Cold water is pumped down to hot rocks, which heat it until it boils. The steam rises and turns a turbine, the turbine turns a generator, and the generator transfers the energy electrically to the grid.",
      ["geothermal", "turbine", "generator"])
K(ORDER, ["S75-01", "S75-02", "S75-03", "S75-04", "S75-05", "S75-07", "S75-08", "S75-10", "S75-31"])

twotier("S75-83", "P4.18", 3,
        "At night, a pumped-storage power station uses electricity to pump water up to a high lake. In the day, the water flows back down through its turbines to generate electricity.",
        "How does the electricity it generates compare with the electricity it used for pumping?",
        [o("Less than it used", True),
         o("More than it used", why="That would mean energy was created. Some of it is dissipated in the pumps, pipes and turbines, so it gets back less."),
         o("The same as it used", why="Energy is conserved, but not all of it comes back as electricity: some is dissipated by heating in the pumps, pipes and turbines.")],
        "Why?",
        [o("Some energy is dissipated by heating in the pumps and turbines.", True, sup="Less than it used"),
         o("The water speeds up as it falls, so it gains extra energy.",
           why="The water's kinetic energy comes from its gravitational store; nothing extra is gained. Some energy is dissipated, so less comes back.",
           sup="More than it used"),
         o("Energy is conserved, so all of it comes back as electricity.",
           why="Energy is conserved, but some of it is transferred to thermal stores in the pumps, pipes and turbines, not back to electricity.",
           sup="The same as it used"),
         o("The raised water keeps gaining energy while it waits in the lake.",
           why="Its gravitational store stays the same while it waits. Some energy is dissipated, so less comes back.", sup="More than it used")],
        "Energy is conserved, but no pump or turbine is 100% efficient. Some energy is dissipated by heating in the pumps, pipes and turbines, so the station generates less electricity than it used. It is still worth doing: it keeps energy ready for when demand is high.",
        ["pumped storage", "conservation of energy", "dissipated"])
K(TWO, ["S30-30", "S75-32"])

misc("S75-84", "P4.19", 2, "A student argues that nuclear power is a renewable energy resource.",
     ["Uranium is not burned, so no carbon dioxide is released while generating.",
      "Only a small mass of uranium is used each year.",
      "There is enough uranium in the ground to last for many years.",
      "So uranium will never run out, and nuclear power is renewable."], 3,
     [o("Nuclear power is non-renewable: uranium is not replaced once it is mined.", True),
      o("Nuclear power is non-renewable: uranium is a fossil fuel, like coal and gas.",
        why="Uranium isn't a fossil fuel. Nuclear power is non-renewable because uranium will run out: it isn't replaced."),
      o("Nuclear power is non-renewable: its waste stays radioactive for a long time.",
        why="That is a disadvantage, but it isn't why it is non-renewable. Uranium will run out, because it isn't replaced."),
      o("Nuclear power is non-renewable: it releases carbon dioxide as it generates.",
        why="It releases none while generating, as the first line says. It is non-renewable because uranium will run out: it isn't replaced.")],
     "However slowly it is used, uranium is not replaced once it has been mined, so in the end it will run out. That makes nuclear power non-renewable, even though it releases no carbon dioxide while generating.",
     ["non-renewable", "nuclear power", "uranium"])
K(MISC, ["S75-20", "S75-21", "S75-24", "S75-35", "S75-62", "S75-81"])
