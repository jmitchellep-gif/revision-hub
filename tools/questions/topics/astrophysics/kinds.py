# Astrophysics: the website-marked question kinds John approved (22-23 Dec 2026), mixed into every Star check.
# Learn holds the activities and worked examples; Check holds the questions, and every kind sits in it together.
# Kinds: Definition (choose the one that scores, or fill the key word), Explain, in two steps, Choose the statements
# that score, Put in order (only where physics fixes the order), Spot the misconception.
# Model: tools/questions/radioactivity_kinds.py and topics/forces, electricity, waves, energy, matter and magnetism kinds.py.
# use = ["check", "fix"] (add()'s default). Definitions: year, absolute magnitude and red-shift use the wording in
# data/definitions.json. Physics-only points (P8.11-P8.18) get route 4PH1 from qlib.write().
# Levels (23 Dec): extra recall (level 1) items where Star checks were short of them (S61, S63, S64, S65, S80, S81, S82),
# written to sit together in one check: their not_with lists hold only real giveaways.
# Cross-star giveaways and Spot the error practice giveaways: zz_cross_star.py (it must run after the others).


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

# =====================================================================
# S60 Galaxies and the universe
# =====================================================================
misc("S60-81", "P8.2", 2, "On a dark night, a student sees the Milky Way as a faint band of light across the sky. She writes about it.",
     ["The band of light is called the Milky Way.",
      "It is the light of billions of stars, too far away to see one by one.",
      "We can see the whole band from outside it, so our solar system is not in the Milky Way.",
      "So the Sun is not one of the Milky Way's stars."], 2,
     [o("Our solar system is in the Milky Way: the band is the rest of our galaxy, seen from inside it.", True),
      o("Our solar system is in the Milky Way: the band is the stars of our solar system, seen from the Earth.",
        why="Our solar system has only one star, the Sun. The band is the light of billions of other stars in our galaxy, seen from inside it."),
      o("Our solar system is in the Milky Way: the band is the light of other galaxies, seen through our own.",
        why="The stars in the band are in our own galaxy. Other galaxies are far beyond them. The band is the rest of the Milky Way, seen from inside it."),
      o("Our solar system is in the Milky Way: the band is sunlight, reflected back to us by dust in space.",
        why="The band is seen at night, when the Sun is on the other side of the Earth. It is the light of billions of stars in our galaxy.")],
     "Our solar system is inside the Milky Way: the Sun is one of its billions of stars. We see the rest of the galaxy as a band of light across the sky because we are looking at it from inside. A galaxy is a large collection of billions of stars.",
     ["Milky Way", "galaxy", "solar system"], carried=[3])
K(MISC, ["S60-03", "S60-08", "S60-10", "S60-11", "S60-15", "S60-18", "S60-24", "S60-30", "S60-32", "S60-61", "S60-62", "S60-63"])

multi("S60-82", "P8.2", 2,
      "A student explains why the universe contains far more stars than the Milky Way. Which statements would score marks? Choose all that apply.",
      [o("The universe contains billions of galaxies.", True),
       o("Each galaxy contains billions of stars.", True),
       o("The Milky Way contains billions of galaxies.",
         why="The Milky Way is one galaxy. It contains billions of stars, and the universe contains billions of galaxies like it."),
       o("Each star in a galaxy has billions of planets.",
         why="Stars don't have billions of planets, and planets aren't stars anyway. The universe has billions of galaxies, each with billions of stars."),
       o("Most stars lie in the space between galaxies.",
         why="Nearly all stars are in galaxies. The universe has billions of galaxies, each with billions of stars."),
       o("Our solar system contains billions of stars.",
         why="Our solar system has only one star, the Sun. The Milky Way contains billions of stars.")],
      "The universe is a large collection of billions of galaxies, and each galaxy is a large collection of billions of stars. The Milky Way is just one of those galaxies, so the universe holds billions of times as many stars.",
      ["universe", "galaxy"])
K(SCORE, ["S60-01", "S60-02", "S60-04", "S60-05", "S60-10", "S60-12", "S60-14", "S60-19", "S60-22", "S60-23", "S60-24",
          "S60-26", "S60-29", "S60-31", "S60-61", "S60-62", "S60-63"])

order("S60-83", "P8.2", 1, "Put these in order of size, from smallest to largest.",
      [("The Earth", "A planet that orbits the Sun."),
       ("The Sun", "A star, more than 100 times as wide as the Earth."),
       ("Our solar system", "The Sun and everything that orbits it."),
       ("The Milky Way", "A galaxy of billions of stars, one of which is the Sun."),
       ("The universe", "Billions of galaxies, one of which is the Milky Way.")],
      "The Earth is a planet that orbits the Sun, a star. The Sun and everything that orbits it make up our solar system. Our solar system is in the Milky Way, a galaxy of billions of stars, and the universe is a large collection of billions of galaxies.",
      ["universe", "galaxy", "solar system"])
K(ORDER, ["S60-07", "S60-22"])

twotier("S60-84", "P8.2", 2,
        "Proxima Centauri is the nearest star to the Sun, about 4.2 light years away. The Andromeda galaxy is about 2.5 million light years away.",
        "Which of them is in the Milky Way?",
        [o("Proxima Centauri only", True),
         o("Both Proxima Centauri and Andromeda", why="Andromeda is a separate galaxy with billions of stars of its own, far outside the Milky Way."),
         o("Neither Proxima Centauri nor Andromeda", why="Proxima Centauri is outside our solar system, but it is one of the Milky Way's billions of stars.")],
        "Why?",
        [o("Proxima Centauri is one of its stars, but Andromeda is another galaxy.", True, sup="Proxima Centauri only"),
         o("Both can be seen from the Earth, so both must be in our galaxy.",
           why="Andromeda can be seen from the Earth, but it is a separate galaxy, far outside the Milky Way.", sup="Both Proxima Centauri and Andromeda"),
         o("Andromeda is a star near the Sun, so it is in our galaxy too.",
           why="Andromeda is a galaxy, a large collection of billions of stars, about 2.5 million light years away.", sup="Both Proxima Centauri and Andromeda"),
         o("Both are outside our solar system, so both are outside our galaxy.",
           why="Our solar system is a tiny part of the Milky Way. Proxima Centauri is outside our solar system but inside our galaxy.", sup="Neither Proxima Centauri nor Andromeda")],
        "Proxima Centauri is a star, one of the billions of stars in the Milky Way, like the Sun. Andromeda is a separate galaxy, a large collection of billions of stars of its own, far outside the Milky Way.",
        ["galaxy", "Milky Way", "star"])
K(TWO, ["S60-08", "S60-09", "S60-11", "S60-13", "S60-16", "S60-17", "S60-18", "S60-23", "S60-30", "S60-64"])

# =====================================================================
# S61 Gravity on other worlds
# =====================================================================
mcq("S61-81", "P8.3", 1, "g at the Earth's surface is 10 N/kg. What does this mean?",
    [o("A 1 kg mass has a weight of 10 N", True),
     o("A 10 kg mass has a weight of 1 N",
       why="That is the wrong way round. 10 N/kg means 10 newtons for each kilogram, so a 1 kg mass has a weight of 10 N."),
     o("A 1 kg mass has a weight of 10 kg",
       why="Weight is a force, so it is measured in newtons, not kilograms. A 1 kg mass has a weight of 10 N."),
     o("Any mass has a weight of 10 N",
       why="Weight depends on mass: weight = mass × g. A 1 kg mass weighs 10 N, so a 5 kg mass weighs 50 N.")],
    "Gravitational field strength is the gravitational force on each kilogram of mass, measured in N/kg. At the Earth's surface g = 10 N/kg, so each kilogram has a weight of 10 N. On the Moon, where g = 1.6 N/kg, each kilogram weighs only 1.6 N.",
    ["gravitational field strength", "weight", "N/kg"])
K(None, ["S61-11", "S61-16", "S61-26"])

mcq("S61-82", "P8.3", 1, "An astronaut travels from the Earth to the Moon. Which of these stays the same?",
    [o("Her mass", True),
     o("Her weight", why="Weight = mass × g, and g is much smaller on the Moon, so her weight is smaller there."),
     o("The value of g", why="g is 10 N/kg at the Earth's surface but only 1.6 N/kg at the Moon's."),
     o("The force needed to lift her", why="Lifting her needs a force equal to her weight, which is much smaller on the Moon.")],
    "Mass is the amount of matter in her body, so it is the same anywhere. Her weight is mass × g, and g at the Moon's surface (1.6 N/kg) is much smaller than at the Earth's (10 N/kg), so she weighs much less on the Moon.",
    ["mass", "weight", "gravitational field strength"])
K(None, ["S61-24", "S61-27", "S61-61", "S61-64"])

misc("S61-83", "P8.3", 2, "A student explains why a rock weighs less on the Moon than on the Earth.",
     ["The Moon has almost no atmosphere.",
      "Gravity needs air to act through, so on the Moon its pull is much weaker.",
      "g at the Moon's surface is 1.6 N/kg, compared with 10 N/kg at the Earth's.",
      "So the same rock weighs less on the Moon."], 1,
     [o("Gravity doesn't need air: its pull is weaker because the Moon has much less mass than the Earth.", True),
      o("Gravity doesn't need air: its pull is weaker because the Moon is further from the Sun than the Earth.",
        why="The Moon and the Earth are about the same distance from the Sun, and that doesn't set g at a surface anyway. The Moon's pull is weaker because its mass is much smaller."),
      o("Gravity doesn't need air: its pull is weaker because the Moon has a smaller radius than the Earth.",
        why="A smaller radius on its own would make g bigger, not smaller. The Moon's pull is weaker because its mass is much smaller than the Earth's."),
      o("Gravity doesn't need air: its pull is weaker because the Earth's gravity pulls the rock back.",
        why="The Earth's pull on a rock on the Moon is tiny. g at the Moon's surface is small because the Moon has much less mass than the Earth.")],
     "Gravity acts through empty space: it is what keeps the Moon in orbit around the Earth, so air has nothing to do with g. g at the Moon's surface is smaller mainly because the Moon has a much smaller mass than the Earth. (Its smaller radius on its own would make g bigger.)",
     ["gravitational field strength", "mass"])
K(MISC, ["S61-01", "S61-10", "S61-21", "S61-27", "S61-30", "S61-63", "S61-64"])

multi("S61-84", "P8.3", 2,
      "g at the surface of Mars is 3.7 N/kg. A student explains why a space probe weighs less on Mars than on the Earth. Which statements would score marks? Choose all that apply.",
      [o("g at the surface of Mars is smaller than at the Earth's.", True),
       o("Weight = mass × g, and the probe's mass is the same.", True),
       o("Mars has a much smaller mass than the Earth.", True),
       o("Mars is further from the Sun, so g at its surface is smaller.",
         why="A planet's distance from the Sun doesn't set g at its surface. g on Mars is smaller because Mars has a much smaller mass than the Earth."),
       o("The probe's mass is smaller on Mars, so it weighs less.",
         why="Mass is the amount of matter in the probe, so it is the same on any planet. The probe weighs less because g is smaller."),
       o("Mars has a thinner atmosphere, which pulls down less.",
         why="The air doesn't cause weight: gravity does. g on Mars is smaller because Mars has a much smaller mass than the Earth.")],
      "Weight = mass × g. The probe's mass is the same on both planets, but g at the surface of Mars (3.7 N/kg) is much smaller than at the Earth's (10 N/kg), mainly because Mars has a much smaller mass than the Earth. Its distance from the Sun and its thin air don't affect g at its surface.",
      ["weight", "mass", "gravitational field strength"])
K(SCORE, ["S61-01", "S61-08", "S61-10", "S61-15", "S61-24", "S61-27", "S61-61", "S61-64", "S61-82", "S61-83"])

mcq("S61-85", "P8.3", 1,
    "A space probe lands on a planet where g at the surface is bigger than at the Earth's surface. How does the probe's weight there compare with its weight on the Earth?",
    [o("Bigger", True),
     o("Smaller", why="Weight = mass × g. The probe's mass is the same, and g is bigger, so its weight is bigger."),
     o("The same", why="The probe's mass is the same, but weight = mass × g, so a bigger g gives a bigger weight."),
     o("It has no weight there", why="Any planet pulls on the probe, so it has a weight there. A bigger g gives a bigger weight.")],
    "Weight = mass × g. The probe's mass is the same on any planet, so where g is bigger, its weight is bigger. On Jupiter's cloud tops, where g is about 25 N/kg, it would weigh about 2.5 times as much as on the Earth.",
    ["weight", "gravitational field strength"])
K(None, ["S61-14", "S61-27", "S61-64", "S61-84"])

# =====================================================================
# S62 Orbits
# =====================================================================
mcq("S62-81", "P8.4", 1, "Which definition of a year is correct?",
    [o("The time for the Earth to orbit the Sun once", True),
     o("The time for the Earth to rotate once",
       why="That is a day. A year is the time for the Earth to orbit the Sun once."),
     o("The time for the Moon to orbit the Earth once",
       why="That is about a month. A year is the time for the Earth to orbit the Sun once."),
     o("The time for the Sun to orbit the Earth once",
       why="The Earth orbits the Sun, not the other way round. A year is the time for the Earth to orbit the Sun once.")],
    "A year is the time for the Earth to orbit the Sun once. A day is the time for the Earth to rotate once. The Sun's gravitational force keeps the Earth in its orbit.",
    ["year", "orbit"])
K(DEF, ["S62-03", "S62-27", "S62-28"])

misc("S62-82", "P8.4", 2, "A student explains why astronauts float about inside the International Space Station (ISS).",
     ["The ISS orbits about 400 km above the Earth's surface.",
      "It moves at about 7.7 km/s.",
      "Astronauts on board float about inside it.",
      "This is because there is no gravity at that height."], 3,
     [o("There is gravity at that height: the Earth's pull keeps the station and its crew in orbit together.", True),
      o("There is gravity at that height: the Sun's pull on the astronauts balances out the Earth's pull.",
        why="The Sun's pull doesn't balance the Earth's. The Earth's pull keeps the ISS and the astronauts in orbit together, so they fall round the Earth side by side."),
      o("There is gravity at that height: the ISS's speed makes an outward force that balances it.",
        why="There is no outward force: the pull towards the Earth is unbalanced and keeps changing their direction. The ISS and the astronauts orbit together."),
      o("There is gravity at that height: the air inside the ISS pushes the astronauts upwards.",
        why="The air inside the ISS doesn't hold anyone up. The Earth's pull keeps the ISS and the astronauts in orbit together.")],
     "There is gravity at the height of the ISS: g there is only a little smaller than at the Earth's surface. The Earth's gravitational pull keeps the ISS and the astronauts moving in orbit together, so they fall round the Earth side by side and the astronauts float inside it.",
     ["gravitational force", "orbit", "artificial satellite"])
K(MISC, ["S61-12", "S62-01", "S62-06", "S62-08", "S62-31", "S62-61"])

multi("S62-83", "P8.4", 2,
      "A student explains why the Moon moves in a circle around the Earth, instead of in a straight line. Which statements would score marks? Choose all that apply.",
      [o("The Earth's gravitational force pulls on the Moon.", True),
       o("The Earth's pull on the Moon acts towards the centre of the Earth.", True),
       o("The Earth's pull keeps changing the direction the Moon moves in.", True),
       o("The Earth's pull acts along the Moon's path, keeping it moving.",
         why="No forward force is needed to keep the Moon moving. The pull acts towards the Earth and keeps changing the Moon's direction."),
       o("The Moon's speed makes an outward force that balances the Earth's pull on it.",
         why="There is no outward force. The pull towards the Earth is unbalanced, and it keeps changing the Moon's direction."),
       o("The Sun's gravitational force holds the Moon close to the Earth.",
         why="It is the Earth's pull that keeps the Moon in orbit around the Earth. The Sun's pull keeps the Earth and the Moon in orbit around the Sun.")],
      "The Earth's gravitational force on the Moon acts towards the centre of the Earth, at right angles to the Moon's motion. It doesn't speed the Moon up or slow it down: it keeps changing its direction, so the Moon moves in a circle instead of a straight line.",
      ["gravitational force", "orbit", "moon"])
K(SCORE, ["S62-01", "S62-02", "S62-06", "S62-07", "S62-08", "S62-10", "S62-23", "S62-26", "S62-31", "S62-32", "S62-61", "S62-82"])

order("S62-84", "P8.5", 2,
      "A comet is at the point in its orbit furthest from the Sun. Put the statements in order to describe one complete orbit, starting from there.",
      [("It moves at its slowest speed.", "Far from the Sun, a comet moves slowly."),
       ("The Sun's pull speeds it up as it falls inwards.", "Moving towards the Sun, the pull is partly along its motion."),
       ("It moves at its fastest speed.", "This happens as it passes closest to the Sun."),
       ("The Sun's pull slows it down as it moves outwards.", "Moving away from the Sun, the pull is partly against its motion.")],
      "At its furthest point from the Sun, the comet moves at its slowest speed. As it falls back towards the Sun, the Sun's gravitational pull speeds it up, so it is fastest as it passes closest to the Sun. As it moves away again, the pull slows it down, until it is slowest again at its furthest point.",
      ["comet", "elliptical orbit", "speed"])
K(ORDER, ["S62-13", "S62-14", "S62-20", "S62-21", "S62-22", "S62-30", "S62-62", "S62-64"])

twotier("S62-85", "P8.5", 2,
        "At its furthest point from the Sun, Halley's Comet is a little further out than Neptune's orbit. At its closest point, it is nearer the Sun than Venus is.",
        "Which changes its speed more during one orbit?",
        [o("Halley's Comet", True),
         o("Neptune", why="Neptune's orbit is almost circular, so its distance from the Sun and its speed hardly change."),
         o("Both about the same", why="The comet's distance from the Sun changes hugely, but Neptune's hardly changes, so the comet's speed changes far more.")],
        "Why?",
        [o("Its distance from the Sun changes a lot, so the Sun's pull speeds it up, then slows it.", True, sup="Halley's Comet"),
         o("Its mass is much smaller, so the Sun's pull can change its speed far more easily.",
           why="Mass doesn't decide it: what matters is how much the distance from the Sun changes. The comet's changes hugely; Neptune's hardly changes.", sup="Halley's Comet"),
         o("Its mass is much bigger, so the Sun's pull changes its speed by a much larger amount.",
           why="Mass doesn't decide it. Neptune's orbit is almost circular, so its distance from the Sun, and its speed, hardly change.", sup="Neptune"),
         o("Both orbit the same star, so the Sun's pull changes both their speeds by the same amount.",
           why="The Sun's pull changes an object's speed only as its distance from the Sun changes. The comet's distance changes hugely; Neptune's hardly changes.", sup="Both about the same")],
        "A planet such as Neptune has an almost circular orbit, so its distance from the Sun and its speed hardly change. A comet's orbit is very elliptical: Halley's Comet falls in from beyond Neptune to inside the orbit of Venus. The Sun's pull speeds it up as it falls inwards and slows it down as it moves out, so its speed changes a lot.",
        ["comet", "planet", "elliptical orbit"])
K(TWO, ["S62-14", "S62-15", "S62-21", "S62-24", "S62-62", "S62-84"])

# =====================================================================
# S63 Orbital speed
# =====================================================================
misc("S63-81", "P8.6", 2,
     "A satellite orbits 630 km above the Earth's surface. Its time period is 5830 s. The Earth's radius is 6370 km. A student works out its orbital speed.",
     ["The satellite is 630 km above the Earth's surface.",
      "The orbital radius is this height, so r = 6.30 × 10⁵ m.",
      "v = 2 × π × r ÷ T",
      "= 2 × π × 6.30 × 10⁵ ÷ 5830",
      "= 679 m/s"], 1,
     [o("r = 7.00 × 10⁶ m: the orbital radius is measured from the Earth's centre.", True),
      o("r = 7.00 × 10⁶ m: the orbital radius must include the height of the atmosphere.",
        why="The atmosphere isn't added. The orbital radius is measured from the Earth's centre: 6370 km + 630 km = 7000 km."),
      o("r = 7.00 × 10⁶ m: the satellite's own size must be added to its height.",
        why="A satellite is only metres across. The orbital radius is measured from the Earth's centre, so the Earth's radius is added: 6370 km + 630 km = 7000 km."),
      o("r = 7.00 × 10⁶ m: the student changed km to m wrongly.",
        why="630 km = 6.30 × 10⁵ m is right. The mistake is that the orbital radius is measured from the Earth's centre, so the Earth's radius must be added.")],
     "The orbital radius is measured from the centre of the Earth, not from its surface.\nr = 6370 km + 630 km\n= 7000 km\n= 7.00 × 10⁶ m\nv = 2 × π × r ÷ T\n= 2 × π × 7.00 × 10⁶ ÷ 5830\n= 7540 m/s",
     ["orbital radius", "orbital speed"], carried=[3, 4])
K(MISC, ["S63-07", "S63-08", "S63-18", "S63-19", "S63-24", "S63-29"])

mcq("S63-82", "P8.6", 1, "Orbital speed v = 2 × π × r ÷ T. Here r is the orbital radius and T is the time period. What is the time period?",
    [o("The time taken to complete one orbit", True),
     o("The number of orbits made each second",
       why="That is how often it orbits, not a time. The time period is the time taken to complete one orbit."),
     o("The time taken to travel one orbital radius",
       why="The orbital radius is only part of the way round. The time period is the time for the whole orbit, a distance of 2 × π × r."),
     o("The time since the satellite was launched",
       why="The time period is the time taken to complete one orbit, however long the satellite has been in orbit.")],
    "The time period, T, is the time taken to complete one orbit. In that time the object travels once round the orbit, a distance of 2 × π × r. So v = 2 × π × r ÷ T. T must be in seconds to give v in m/s.",
    ["time period", "orbital speed"])
K(None, ["S63-10"])

mcq("S63-83", "P8.6", 1,
    "Satellites X and Y orbit different planets. Their orbital radii are the same, but X takes less time to complete one orbit. Which has the greater orbital speed?",
    [o("Satellite X", True),
     o("Satellite Y", why="Y travels the same distance in one orbit but takes longer, so it is slower."),
     o("They have the same speed", why="The distance round is the same, but X takes less time, so X is faster."),
     o("It depends on their masses", why="v = 2 × π × r ÷ T has no mass in it. The same r and a shorter T give X the greater speed.")],
    "Orbital speed v = 2 × π × r ÷ T, where T is the time period. The two orbits have the same radius r, so the satellites travel the same distance in one orbit. X does it in less time, so X has the greater orbital speed.",
    ["orbital speed", "time period"])
K(None, ["S63-20"])

twotier("S63-84", "P8.6", 2,
        "Two moons orbit different planets. Moon Y's orbital radius is twice moon X's, and its time period is also twice X's.",
        "How does Y's orbital speed compare with X's?",
        [o("The same as X's", True),
         o("Twice X's", why="Y travels twice as far, but it also takes twice as long, so its speed is the same."),
         o("Half X's", why="Y takes twice as long, but it also travels twice as far, so its speed is the same."),
         o("Four times X's", why="Doubling the radius doubles v, but doubling T halves it, so the speed is the same.")],
        "Why?",
        [o("Y travels twice as far, but takes twice as long to do it.", True, sup="The same as X's"),
         o("Speed depends only on the radius, and Y's radius is doubled.",
           why="Speed depends on the time period too. Y travels twice as far but takes twice as long, so its speed is the same.", sup="Twice X's"),
         o("Speed depends only on the time period, and Y's is doubled.",
           why="Speed depends on the radius too. Y takes twice as long but travels twice as far, so its speed is the same.", sup="Half X's"),
         o("Doubling the radius and the time period both make it faster.",
           why="A longer time period makes the speed smaller, not bigger. Doubling both r and T leaves v the same.", sup="Four times X's")],
        "v = 2 × π × r ÷ T. Doubling r doubles the distance round the orbit, and doubling T doubles the time taken, so v is unchanged: Y's orbital speed is the same as X's.",
        ["orbital speed", "orbital radius", "time period"])
K(TWO, ["S63-13", "S63-20", "S63-31"])

# =====================================================================
# S64 Star colour and temperature
# =====================================================================
order("S64-81", "P8.7", 1,
      "Stars are classified by colour. Put the colour classes in order, from the stars with the coolest surfaces to the hottest.",
      [("Red", "The coolest stars, such as Betelgeuse."),
       ("Orange", "A little hotter than red stars, such as Arcturus."),
       ("Yellow", "Stars like the Sun."),
       ("White", "Hotter than the Sun, such as Sirius."),
       ("Blue", "The hottest stars.")],
      "From coolest to hottest, the colour classes are red, orange, yellow, white and blue. A star's colour depends on its surface temperature, so as the surface gets hotter its colour moves from red towards blue.",
      ["colour", "surface temperature"])
K(ORDER, ["S64-01", "S64-07", "S64-17", "S64-21", "S64-23", "S64-24", "S64-26", "S64-33"])

mcq("S64-82", "P8.8", 1, "Betelgeuse is a red star. Aldebaran is an orange star. Which has the hotter surface?",
    [o("Aldebaran", True),
     o("Betelgeuse", why="Red stars are the coolest stars. Orange stars are a little hotter, so Aldebaran has the hotter surface."),
     o("Both the same", why="A different colour means a different surface temperature: orange stars are hotter than red ones."),
     o("You can't tell from their colours", why="A star's colour depends on its surface temperature, so colour does tell you: orange is hotter than red.")],
    "A star's colour depends on its surface temperature. Red stars are the coolest; orange stars are a little hotter. So Aldebaran, an orange star, has a hotter surface than Betelgeuse, a red star.",
    ["colour", "surface temperature"])
K(None, ["S64-01", "S64-07", "S64-21", "S64-26", "S64-31"])

misc("S64-83", "P8.8", 2, "A student compares the surface temperatures of two stars.",
     ["On a basin, red marks the hot tap and blue marks the cold tap.",
      "Betelgeuse is a red star and Rigel is a blue star.",
      "Star colours follow the same code, so red stars have the hottest surfaces.",
      "So Betelgeuse has a hotter surface than Rigel."], 2,
     [o("Red stars have the coolest surfaces: as a surface heats up, its glow goes from red to white, then blue.", True),
      o("Red stars have the coolest surfaces: they are the furthest away, so their light cools on its way to the Earth.",
        why="Light doesn't cool as it travels, and a star's distance doesn't set its colour. As a surface heats up, its glow goes from red to white, then blue."),
      o("Red stars have the coolest surfaces: they are the smallest stars, so they hold the least heat.",
        why="Betelgeuse is a red star hundreds of times wider than the Sun, so red stars aren't all small. A star's colour depends on its surface temperature."),
      o("Red stars have the coolest surfaces: only stars near the end of their lives give out red light.",
        why="Many red stars, such as Proxima Centauri, are on the main sequence. A star's colour depends on its surface temperature.")],
     "A star's colour depends on its surface temperature, and the colour code on taps doesn't apply. As anything gets hotter, its glow changes from red through orange, yellow and white to blue. So red stars such as Betelgeuse have the coolest surfaces, and blue stars such as Rigel the hottest.",
     ["colour", "surface temperature"], carried=[3])
K(MISC, ["S64-01", "S64-02", "S64-03", "S64-07", "S64-10", "S64-13", "S64-15", "S64-17", "S64-18", "S64-20", "S64-21",
         "S64-23", "S64-24", "S64-27", "S64-33", "S64-34", "S64-64", "S64-81", "S64-82"])

multi("S64-84", "P8.7", 2,
      "A student explains why astronomers can sort stars into classes by their colour. Which statements would score marks? Choose all that apply.",
      [o("A star's colour depends on its surface temperature.", True),
       o("Stars of one colour all have the same mass.",
         why="Betelgeuse and Proxima Centauri are both red, but their masses are very different. Colour depends on surface temperature."),
       o("Stars of one colour are all the same size.",
         why="A huge red supergiant and a small red main sequence star are both red. Colour depends on surface temperature."),
       o("A star's colour depends on how far away it is.",
         why="Distance doesn't set a star's colour. Colour depends on surface temperature."),
       o("Stars of one colour all give out the same amount of light.",
         why="A dim red main sequence star and a bright red supergiant are both red. Colour depends on surface temperature."),
       o("Stars of one colour have similar surface temperatures.", True)],
      "A star's colour depends on its surface temperature, so stars with similar colours have similar surface temperatures. That is why colour is a good way to classify stars: red stars are the coolest and blue stars the hottest. Colour doesn't show a star's mass, size, age or distance.",
      ["colour", "surface temperature"])
K(SCORE, ["S64-05", "S64-10", "S64-11", "S64-12", "S64-21", "S64-24", "S64-25", "S64-29", "S64-61"])

typed("S64-85", "P8.7", 1, "Stars are classified by colour. Which colour class lies between red and yellow?",
      "One colour",
      ["orange", "orange stars", "orange star", "orange class", "the orange class", "orangey"],
      ["red", "yellow", "white", "blue", "green", "brown"],
      ["orange", "Orange.", "ornge"],
      ["red", "white", "blue"],
      "From coolest to hottest, the colour classes are red, orange, yellow, white and blue. Orange stars, such as Arcturus, are hotter than red stars and cooler than yellow stars like the Sun.",
      ["colour", "surface temperature"],
      rw={"red": "Red is one end of the range: the coolest stars. Orange lies between red and yellow.",
          "yellow": "Yellow is the hotter of the two classes named. Orange lies between red and yellow.",
          "white": "White stars are hotter than yellow ones. Orange lies between red and yellow.",
          "blue": "Blue stars are the hottest of all. Orange lies between red and yellow.",
          "green": "There is no green colour class. From coolest to hottest: red, orange, yellow, white, blue.",
          "brown": "There is no brown colour class. From coolest to hottest: red, orange, yellow, white, blue."},
      model="orange")
K(None, ["S64-01", "S64-07", "S64-09", "S64-21", "S64-26", "S64-35", "S64-62"])

# =====================================================================
# S65 Life cycles of stars
# =====================================================================
order("S65-81", "P8.9", 2, "Put the statements in order to describe how a star like the Sun forms.",
      [("Gravity pulls the dust and gas in a nebula together.", "Stars form in clouds of dust and gas."),
       ("The gas is squeezed and heats up, forming a protostar.", "No fusion has started yet."),
       ("Hydrogen nuclei in its core start to fuse into helium.", "Fusion starts once the core is hot enough."),
       ("Outward pressure from fusion balances gravity, so the star stays stable.", "This is the main sequence, the longest stage.")],
      "Gravity pulls the dust and gas of a nebula together. As the gas is squeezed it heats up, forming a protostar. When the core is hot enough, hydrogen nuclei fuse into helium, releasing energy. The outward pressure from this balances gravity, so the star stays stable for billions of years as a main sequence star.",
      ["nebula", "protostar", "main sequence", "fusion"])
K(ORDER, ["S65-04", "S65-05", "S65-06", "S65-07", "S65-08", "S65-12", "S65-14", "S65-29", "S65-30", "S65-38", "S65-61"])

misc("S65-82", "P8.9", 2, "A student describes what will happen to the Sun when it becomes a red giant.",
     ["When the hydrogen in its core runs out, the Sun will become a red giant.",
      "Its outer layers will expand to many times their present size.",
      "Its colour will change from yellow to red.",
      "So its surface will be hotter than it is now, as expanding gas heats up."], 3,
     [o("Its surface will be cooler than now: as the outer layers expand, they cool.", True),
      o("Its surface will be cooler than now: it will give out less light than it does now.",
        why="A red giant gives out much more light than the Sun does now, because it is so large. Its surface is cooler because the outer layers cool as they expand."),
      o("Its surface will be cooler than now: it will have moved further from the Earth.",
        why="The Sun won't move away from the Earth, and distance doesn't change a surface temperature. The outer layers cool as they expand."),
      o("Its surface will be cooler than now: its core will have shrunk and cooled.",
        why="The core shrinks, but it heats up as it does. The outer layers cool as they expand.")],
     "When the Sun becomes a red giant, its core contracts and heats up, but its outer layers expand hugely and cool. A cooler surface glows red instead of yellow. So the red giant's surface will be cooler than the Sun's surface is now, even though it gives out much more light.",
     ["red giant", "surface temperature"])
K(MISC, ["S64-28", "S64-64", "S65-09", "S65-10", "S65-11", "S65-36", "S80-17", "S80-26"])

twotier("S65-83", "P8.9", 2,
        "There is no nuclear fusion in a white dwarf. It starts off very hot and gives out light for billions of years.",
        "What happens to its brightness over billions of years?",
        [o("It slowly gets dimmer", True),
         o("It stays the same", why="With no fusion, nothing replaces the energy it gives out, so it cools and gets dimmer."),
         o("It slowly gets brighter", why="With no fusion, nothing adds energy, so it cools and gets dimmer.")],
        "Why?",
        [o("It gives out energy that nothing replaces, so it cools.", True, sup="It slowly gets dimmer"),
         o("Gravity keeps squeezing it, so it keeps heating up.",
           why="A white dwarf doesn't keep shrinking and heating up. With no fusion, it cools as it gives out energy.", sup="It slowly gets brighter"),
         o("Its outer layers fall back onto it and restart fusion.",
           why="The outer layers drifted away into space as a cloud of gas. With no fusion, the white dwarf cools and dims.", sup="It slowly gets brighter"),
         o("It is so dense that none of its energy can escape.",
           why="It shines, so energy is escaping all the time. With no fusion to replace it, the white dwarf cools and dims.", sup="It stays the same")],
        "A white dwarf is the hot core left behind by a star like the Sun. There is no fusion in it, so nothing replaces the energy it gives out as light. Over billions of years it slowly cools, so it gets dimmer.",
        ["white dwarf", "fusion"])
K(TWO, ["S65-31", "S65-33"])

multi("S65-84", "P8.10", 2,
      "A student explains why the Sun will never explode as a supernova. Which statements would score marks? Choose all that apply.",
      [o("Its mass is too small for a supernova.", True),
       o("It will end its life as a white dwarf instead.", True),
       o("The Sun has no other star close enough to make it explode.",
         why="A star doesn't need a neighbour to end in a supernova. What decides it is the star's own mass, and the Sun's is too small."),
       o("The Sun is too cool for a supernova: only blue stars explode.",
         why="Red supergiants such as Betelgeuse end in a supernova, and they are red. What decides it is a star's mass."),
       o("The Sun's hydrogen will never run out, so it will never die.",
         why="The Sun's core will run out of hydrogen in about 5 billion years, and it will become a red giant, then a white dwarf."),
       o("Only stars in other galaxies end in a supernova.",
         why="Stars in the Milky Way end in supernovae too. What decides it is a star's mass.")],
      "Whether a star ends in a supernova depends on its mass. Only stars with a much greater mass than the Sun become red supergiants and explode as supernovae. The Sun's mass is too small: it will become a red giant and end as a white dwarf.",
      ["supernova", "mass"])
K(SCORE, ["S65-13", "S65-15", "S65-19", "S65-20", "S65-22", "S65-28", "S65-35", "S65-62", "S65-64"])

typed("S65-85", "P8.9", 1, "Complete the sentence. A main sequence star releases energy by nuclear ________ in its core.",
      "One word",
      ["fusion", "nuclear fusion", "fusing", "fusion of hydrogen", "hydrogen fusion", "fusion reactions"],
      ["fission", "burning", "combustion", "decay", "radiation"],
      ["fusion", "Fusion.", "nuclear fusion"],
      ["fission", "burning", "decay"],
      "In the core of a main sequence star, hydrogen nuclei fuse to make helium. This nuclear fusion releases energy, and the outward pressure it causes balances gravity.",
      ["fusion", "main sequence"],
      rw={"fission": "Fission splits large nuclei, as in a nuclear reactor. A star releases energy by fusion: small nuclei, such as hydrogen, join together.",
          "burning": "Nothing burns in a star: there is no chemical reaction. Energy is released by the fusion of hydrogen nuclei.",
          "combustion": "Combustion is burning, a chemical reaction. A star releases energy by the fusion of hydrogen nuclei.",
          "decay": "Radioactive decay isn't what powers a star. Hydrogen nuclei fuse to make helium.",
          "radiation": "A star gives out energy as radiation, but it releases that energy by the fusion of hydrogen nuclei."},
      model="fusion")
K(None, ["S65-05", "S65-06", "S65-07", "S65-08", "S65-14", "S65-23", "S65-29", "S65-30", "S65-33", "S65-34", "S65-37",
         "S65-38", "S65-61", "S65-81", "S65-83"])

mcq("S65-86", "P8.10", 1, "What is a supernova?",
    [o("A huge explosion that ends the life of a massive star", True),
     o("A cloud of dust and gas in which new stars begin to form",
       why="That is a nebula. A supernova is the explosion that ends the life of a star much more massive than the Sun."),
     o("The small, hot core left behind when a star like the Sun dies",
       why="That is a white dwarf. A supernova is the explosion that ends the life of a star much more massive than the Sun."),
     o("A very large, cool, bright star that has left the main sequence",
       why="That is a red supergiant or a red giant. A red supergiant explodes as a supernova when its core collapses.")],
    "A supernova is the huge explosion that ends the life of a star much more massive than the Sun. It happens when the core of a red supergiant collapses. A neutron star or a black hole is left behind.",
    ["supernova"])
K(None, ["S65-16", "S65-17", "S65-18", "S65-20", "S65-21", "S65-23", "S65-26", "S65-27", "S65-63", "S65-64", "S65-84"])

# =====================================================================
# S80 Absolute magnitude and the HR diagram (Physics only)
# =====================================================================
typed("S80-81", "P8.11", 1, "Complete the definition. Absolute magnitude is the ________ of a star at a standard distance.",
      "One word",
      ["brightness", "luminosity", "power", "intensity", "light intensity", "how bright it is", "absolute brightness",
       "actual brightness", "true brightness", "real brightness", "light output"],
      ["size", "distance", "temperature", "mass", "magnitude", "apparent brightness", "apparent magnitude", "colour"],
      ["brightness", "Brightness.", "brightnes", "luminosity"],
      ["size", "distance", "temperature"],
      "Absolute magnitude is the brightness of a star at a standard distance. Using one standard distance for every star takes out the effect of how far away each star really is, so it compares how much light the stars give out.",
      ["absolute magnitude", "standard distance"],
      rw={"size": "Absolute magnitude is about brightness, not size: how bright the star would be at a standard distance.",
          "distance": "The distance is fixed: it is the standard distance. What is compared is the star's brightness.",
          "temperature": "Temperature is shown by a star's colour. Absolute magnitude is its brightness at a standard distance.",
          "mass": "Absolute magnitude doesn't measure mass. It is the star's brightness at a standard distance.",
          "magnitude": "That is the word being defined. Absolute magnitude is a star's brightness at a standard distance.",
          "apparent brightness": "Apparent brightness is how bright the star looks from the Earth, at its real distance. Absolute magnitude is its brightness at a standard distance.",
          "apparent magnitude": "Apparent brightness is how bright the star looks from the Earth, at its real distance. Absolute magnitude is its brightness at a standard distance.",
          "colour": "Colour shows surface temperature. Absolute magnitude is a star's brightness at a standard distance."},
      model="brightness")
K(DEF, ["S80-01", "S80-02", "S80-11", "S80-61", "S80-64"])

misc("S80-82", "P8.11", 2, "Sirius and Rigel are two stars in the night sky. A student compares their absolute magnitudes.",
     ["A star that looks brighter from the Earth always gives out more light.",
      "Sirius looks brighter than Rigel from the Earth.",
      "So Sirius gives out more light than Rigel.",
      "So Sirius has a lower absolute magnitude than Rigel."], 0,
     [o("A brighter-looking star doesn't always give out more light: it may just be much closer to the Earth.", True),
      o("A brighter-looking star doesn't always give out more light: it may just have a hotter surface than the other.",
        why="A hotter surface makes a star give out more light, not less. The star that looks brighter may just be much closer to the Earth."),
      o("A brighter-looking star doesn't always give out more light: absolute magnitude is measured from the Sun.",
        why="Absolute magnitude uses a standard distance, not the Sun. The star that looks brighter may just be much closer to the Earth."),
      o("A brighter-looking star doesn't always give out more light: it may just be a much larger star.",
        why="A larger star gives out more light, not less, at the same temperature. The star that looks brighter may just be much closer to the Earth.")],
     "How bright a star looks from the Earth depends on how much light it gives out and on how far away it is. Sirius is only about 8.6 light years away; Rigel is more than 700 light years away. Rigel gives out thousands of times as much light as Sirius, so Rigel has the much lower absolute magnitude.",
     ["absolute magnitude", "brightness", "distance"], carried=[2, 3])
K(MISC, ["S80-06", "S80-07", "S80-08", "S80-29", "S80-64"])

multi("S80-83", "P8.12", 2,
      "A student describes the axes of an HR diagram. Which statements would score marks? Choose all that apply.",
      [o("The vertical axis shows absolute magnitude.", True),
       o("The horizontal axis shows surface temperature.", True),
       o("Surface temperature decreases from left to right.", True),
       o("The vertical axis shows distance from the Earth.",
         why="Distance isn't plotted. The vertical axis shows absolute magnitude, the brightness at a standard distance."),
       o("The horizontal axis shows the mass of each star.",
         why="Mass isn't plotted. The horizontal axis shows surface temperature."),
       o("The brightest stars are plotted at the bottom.",
         why="The brightest stars, with the lowest absolute magnitudes, are at the top.")],
      "An HR diagram plots absolute magnitude on the vertical axis, with the brightest stars at the top, against surface temperature on the horizontal axis. Temperature decreases from left to right, so the hottest stars are on the left.",
      ["HR diagram", "absolute magnitude", "surface temperature"])
K(SCORE, ["S80-13", "S80-14", "S80-16", "S80-25", "S80-30", "S80-62", "S80-63"])

order("S80-84", "P8.12", 3,
      "Put the statements in order to describe how the Sun's position on an HR diagram will change, starting from now.",
      [("It is near the middle of the main sequence.", "The Sun is a main sequence star now."),
       ("It moves up and to the right, among the cool, bright stars.", "As a red giant it will be cooler, but far brighter."),
       ("Its outer layers drift away, leaving only its core.", "The core left behind is a white dwarf."),
       ("It moves down and to the left, among the hot, dim stars.", "A white dwarf is hot, but dim.")],
      "The Sun is now near the middle of the main sequence. When it becomes a red giant, its surface will be cooler but it will be far brighter, so it moves up and to the right. Its outer layers then drift away, leaving its core as a white dwarf. A white dwarf is hot but very dim, so it moves down and to the left, to the bottom left of the diagram.",
      ["HR diagram", "main sequence", "red giant", "white dwarf"])
K(ORDER, ["S65-01", "S65-02", "S65-03", "S65-10", "S65-13", "S65-15", "S65-22", "S65-28", "S65-62", "S65-82",
          "S80-15", "S80-16", "S80-17", "S80-18", "S80-22", "S80-26", "S80-27", "S80-30", "S80-63"])

# =====================================================================
# S81 Red-shift (Physics only)
# =====================================================================
mcq("S81-81", "P8.15", 1, "Which definition of red-shift is correct?",
    [o("An increase in wavelength because the source is moving away from the observer", True),
     o("An increase in wavelength because the source is a long way from the observer",
       why="Red-shift isn't caused by distance: it happens because the source is moving away from the observer."),
     o("A decrease in wavelength because the source is moving away from the observer",
       why="A source moving away stretches the waves, so the wavelength increases. A decrease is blue-shift, from a source moving towards the observer."),
     o("A decrease in wavelength because the source is a long way from the observer",
       why="Red-shift is an increase in wavelength, and it happens because the source is moving away, not because it is far away.")],
    "Red-shift is an increase in the wavelength of light because the source, such as a galaxy, is moving away from the observer. The frequency decreases too. Many students lose this mark by writing that the galaxy is far away instead of moving away.",
    ["red-shift", "wavelength"])
K(DEF, ["S81-01", "S81-04", "S81-08", "S81-09", "S81-63", "S82-20", "S82-23", "S82-24", "S82-30", "S82-64"])

typed("S81-82", "P8.15", 1,
      "Complete the definition. Red-shift is an increase in the ________ of light because the source is moving away from the observer.",
      "One word",
      ["wavelength", "wavelengths", "wave length", "wave-length"],
      ["frequency", "speed", "amplitude", "brightness", "energy", "colour"],
      ["wavelength", "Wavelength.", "wavelenght", "wave length"],
      ["frequency", "speed", "amplitude"],
      "Red-shift is an increase in the wavelength of light because the source is moving away from the observer. As the wavelength increases, the frequency decreases, and the speed of light stays the same.",
      ["red-shift", "wavelength"],
      rw={"frequency": "The frequency decreases in red-shift. What increases is the wavelength.",
          "speed": "Light from a moving source still travels at the speed of light. What increases is the wavelength.",
          "amplitude": "Red-shift doesn't change the amplitude. What increases is the wavelength.",
          "brightness": "Red-shift isn't about brightness. What increases is the wavelength.",
          "energy": "Red-shift is about the waves being stretched: what increases is the wavelength.",
          "colour": "Red-shift moves lines in the spectrum towards the red end, because the wavelength increases."},
      model="wavelength")
K(DEF, ["S81-01", "S81-08", "S81-09", "S81-63", "S81-81"])

mcq("S81-83", "P8.17", 1,
    "Galaxy P is about 100 million light years from the Earth. Galaxy Q is about 1000 million light years away. Light from which galaxy shows the larger red-shift?",
    [o("Galaxy Q", True),
     o("Galaxy P", why="Red-shift is larger for more distant galaxies, and Q is about 10 times as far away as P."),
     o("Both the same", why="Red-shift isn't the same at every distance: the more distant a galaxy, the larger its red-shift."),
     o("Neither shows red-shift", why="Light from almost all distant galaxies is red-shifted, and the more distant the galaxy, the larger the red-shift.")],
    "The further away a galaxy is, the larger the red-shift of its light, because more distant galaxies are moving away faster. Q is about 10 times as far away as P, so its light shows the larger red-shift.",
    ["red-shift", "distance"])
K(None, ["S81-15", "S81-21", "S81-22", "S81-23", "S81-25", "S81-26", "S81-27", "S81-28",
         "S82-23", "S82-24", "S82-25", "S82-31", "S82-37", "S82-64"])

misc("S81-84", "P8.15", 2, "A student writes about the red-shift of light from distant galaxies.",
     ["Red-shift means that the light from a galaxy looks red to us.",
      "Light from almost all distant galaxies is red-shifted.",
      "So almost all distant galaxies must look red.",
      "So a galaxy full of blue stars can never show red-shift."], 0,
     [o("Red-shift doesn't mean the light looks red: it means every wavelength in it is longer than when given out.", True),
      o("Red-shift doesn't mean the light looks red: it means its stars are cooler than those in nearby galaxies.",
        why="Red-shift has nothing to do with how hot the stars are. It means every wavelength is longer than when it was given out, because the galaxy is moving away."),
      o("Red-shift doesn't mean the light looks red: it means the light reaches us more slowly than other light.",
        why="Light from a moving galaxy still travels at the speed of light. Red-shift means every wavelength is longer than when it was given out."),
      o("Red-shift doesn't mean the light looks red: it means only the red part of the light reaches the Earth.",
        why="All of the galaxy's light reaches us. Red-shift means every wavelength is longer than when it was given out.")],
     "Red-shift doesn't mean the light looks red. Every wavelength in the light from a galaxy moving away is stretched, so every line in its spectrum moves towards the red end. Blue light is shifted, but so is all the rest, so a galaxy with blue stars still shows red-shift if it is moving away.",
     ["red-shift", "wavelength", "spectrum"], carried=[2, 3])
K(MISC, ["S81-01", "S81-08", "S81-09", "S81-63", "S81-81", "S81-82"])

multi("S81-85", "P8.17", 2,
      "Astronomers measure the red-shift of light from galaxies at different distances. A student describes what they find. Which statements would score marks? Choose all that apply.",
      [o("The further away a galaxy is, the larger its red-shift.", True),
       o("So more distant galaxies are moving away faster.", True),
       o("So nearer galaxies are moving away faster than distant ones.",
         why="Nearer galaxies have smaller red-shifts, so they are moving away more slowly. The more distant a galaxy, the faster it moves away."),
       o("Distant galaxies are red-shifted only because their light has come so far.",
         why="Red-shift is caused by a galaxy moving away, not by distance itself. Distant galaxies have larger red-shifts because they are moving away faster."),
       o("So every galaxy is moving away from us at the same speed.",
         why="Then every galaxy would show the same red-shift. The more distant a galaxy, the larger its red-shift and the faster it moves away."),
       o("Distant galaxies look redder because they contain cooler stars.",
         why="Red-shift is a shift of every line in the spectrum to longer wavelengths, caused by the galaxy moving away, not by the colour of its stars.")],
      "Astronomers find that light from almost all distant galaxies is red-shifted, and the further away a galaxy is, the larger its red-shift. So the more distant a galaxy, the faster it is moving away from us.",
      ["red-shift", "distance"])
K(SCORE, ["S81-15", "S81-21", "S81-22", "S81-23", "S81-25", "S81-26", "S81-27", "S81-28", "S81-83",
          "S82-20", "S82-22", "S82-23", "S82-24", "S82-25", "S82-31", "S82-37", "S82-64"])

# =====================================================================
# S82 The Big Bang (Physics only)
# =====================================================================
order("S82-81", "P8.18", 2,
      "Put the statements in order to explain how red-shift is evidence that the universe began from a single point.",
      [("Light from almost all distant galaxies is red-shifted.", "This is what astronomers observe."),
       ("Distant galaxies are moving away from us.", "Red-shift means the source is moving away."),
       ("Galaxies are moving apart: the universe is expanding.", "Galaxies in every direction are moving away from each other."),
       ("Long ago, all the matter in the universe was together at one point.", "Run the expansion backwards in time.")],
      "Light from almost all distant galaxies is red-shifted, so they are moving away from us: galaxies are moving apart, and the universe is expanding. Running the expansion backwards, everything was once much closer together, so long ago the universe began from a single tiny, hot, dense point: the Big Bang.",
      ["red-shift", "expanding universe", "Big Bang"])
K(ORDER, ["S81-04", "S81-09", "S81-81", "S82-01", "S82-08", "S82-15", "S82-18", "S82-20", "S82-21", "S82-23", "S82-24",
          "S82-25", "S82-31", "S82-37", "S82-61", "S82-64"])

misc("S82-82", "P8.14", 3, "A student argues about whether CMB radiation supports the Big Bang theory.",
     ["The Big Bang theory says the universe began from a single tiny, hot, dense point.",
      "So all CMB radiation should come from one direction.",
      "CMB radiation reaches us from every direction in space.",
      "So CMB radiation can't be evidence for the Big Bang."], 1,
     [o("It shouldn't all come from one direction: all of space was once that hot point, so it now reaches us from every direction.", True),
      o("It shouldn't all come from one direction: it has bounced off the distant galaxies, so it now reaches us from every direction.",
        why="The radiation doesn't bounce off galaxies. The whole universe was once tiny, hot and dense, so the radiation from then is everywhere."),
      o("It shouldn't all come from one direction: the Earth's air scatters it, so it now reaches us from every direction.",
        why="Satellites above the air measure it coming from every direction too. The whole universe was once tiny, hot and dense, so the radiation from then is everywhere."),
      o("It shouldn't all come from one direction: the Milky Way's stars give it out, so it now reaches us from every direction.",
        why="Stars don't give out the CMB radiation. It is left over from when the whole universe was tiny, hot and dense.")],
     "The Big Bang didn't happen at one place in space: the whole universe was once tiny, hot and dense. The radiation given out then was everywhere, so it now reaches us from every direction, stretched by the expansion into microwaves. That is why CMB radiation is evidence for the Big Bang.",
     ["CMB radiation", "Big Bang"], carried=[3])
K(MISC, ["S82-09", "S82-11", "S82-12", "S82-13", "S82-16", "S82-28", "S82-29", "S82-32", "S82-63"])

multi("S82-83", "P8.14", 2,
      "A student explains how CMB radiation supports the Big Bang theory. Which statements would score marks? Choose all that apply.",
      [o("It is left over from the hot, dense early universe.", True),
       o("The expansion of the universe has stretched its wavelength to microwaves.", True),
       o("It is given out today by the hottest stars in distant galaxies.",
         why="Stars don't give out the CMB radiation. It is left over from the early universe, when it was very hot and dense."),
       o("It comes from radioactive rocks, so it shows that the Earth is very old.",
         why="That is background radiation from rocks, detected with a Geiger-Müller tube. CMB radiation is microwave radiation from space, left over from the early universe."),
       o("It reaches us only from the centre of the universe, where the Big Bang was.",
         why="CMB radiation reaches us from every direction in space: the whole universe was once hot and dense."),
       o("Its wavelength has got shorter as the universe has cooled and spread out.",
         why="As the universe has expanded, the wavelength of the radiation has been stretched, so it is longer, not shorter.")],
      "CMB radiation is left over from when the universe was very hot and dense, soon after the Big Bang. As the universe has expanded, the wavelength of this radiation has been stretched, so today it is detected as microwaves, reaching us from every direction.",
      ["CMB radiation", "Big Bang", "wavelength"])
K(SCORE, ["S82-09", "S82-11", "S82-12", "S82-13", "S82-14", "S82-16", "S82-17", "S82-27", "S82-28", "S82-29", "S82-32",
          "S82-63", "S82-82"])

typed("S82-84", "P8.14", 1, "Complete the name. CMB radiation is cosmic microwave ________ radiation.",
      "One word",
      ["background", "back ground", "back-ground"],
      ["bang", "big bang", "black", "burst", "beam", "body"],
      ["background", "Background.", "backround"],
      ["bang", "black", "burst"],
      "CMB stands for cosmic microwave background radiation. It is microwave radiation reaching the Earth from every direction in space, left over from the early universe, and it is evidence for the Big Bang.",
      ["CMB radiation"],
      rw={"bang": "It is evidence for the Big Bang, but the B in CMB stands for background: it reaches us from every direction in space.",
          "big bang": "It is evidence for the Big Bang, but the B in CMB stands for background: it reaches us from every direction in space.",
          "black": "The B in CMB stands for background: the radiation fills the background of space in every direction.",
          "burst": "The B in CMB stands for background: the radiation fills the background of space in every direction.",
          "beam": "It isn't a beam: it reaches us from every direction. The B in CMB stands for background.",
          "body": "The B in CMB stands for background: the radiation fills the background of space in every direction."},
      model="background")
K(None, ["S82-09", "S82-10", "S82-11"])

mcq("S82-85", "P8.18", 1, "The universe is expanding. What is happening to the distances between distant galaxies?",
    [o("They are increasing", True),
     o("They are decreasing", why="An expanding universe means the galaxies are moving apart, so the distances between them are increasing."),
     o("They are staying the same", why="The galaxies are moving apart as the universe expands, so the distances between them are increasing."),
     o("They are increasing for nearby galaxies only", why="Distant galaxies in every direction are moving apart: the further apart they are, the faster.")],
    "An expanding universe means the galaxies are moving apart, so the distances between distant galaxies are increasing. Galaxies that are further apart move apart faster. That is what red-shift shows.",
    ["expanding universe", "galaxies"])
K(None, ["S82-02", "S82-15", "S82-18", "S82-20", "S82-21", "S82-22", "S82-23", "S82-24", "S82-25", "S82-31", "S82-64", "S82-81"])
