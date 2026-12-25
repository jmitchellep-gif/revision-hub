# Astrophysics: extra stretch (level 3) questions, 23 Dec 2026, so the "harder" target-grade mix [1, 5, 4]
# can find 4 stretch questions that sit together in one Star check on S60 and S62.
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
# S60 Galaxies and the universe
# =====================================================================
twotier("S60-91", "P8.2", 2,
        "On a dark night, the brightest star in the sky looks like a brilliant point of light. The Andromeda galaxy looks like a faint, fuzzy smudge.",
        "Which of the two contains more stars?",
        [o("The Andromeda galaxy", True),
         o("The bright star", why="A star's brightness doesn't tell you how many stars there are. Andromeda is a galaxy of billions of stars; it looks faint because it is so far away."),
         o("They contain about the same", why="A galaxy is a collection of billions of stars, so Andromeda holds far more than the star does.")],
        "Why?",
        [o("Andromeda holds billions of stars, but it is much further away.", True, sup="The Andromeda galaxy"),
         o("Brighter objects in the night sky must contain more stars.",
           why="How bright something looks depends on how far away it is, too. Andromeda is millions of light years away, so its billions of stars look faint.", sup="The bright star"),
         o("Andromeda is a cloud of gas inside the Milky Way, lit by nearby stars.",
           why="Andromeda is a separate galaxy of billions of stars, far beyond the Milky Way.", sup="The bright star"),
         o("Every point or smudge of light in the sky is a single star.",
           why="Some smudges are whole galaxies. Andromeda is a galaxy of billions of stars, so far away that they blur together.", sup="They contain about the same")],
        "A galaxy is a large collection of billions of stars. Andromeda looks faint only because it is so far away; the bright star is much nearer, inside the Milky Way.",
        ["galaxy", "star"])
K(TWO, ["S60-08", "S60-09", "S60-11", "S60-16", "S60-17", "S60-30", "S60-64", "S60-84"])

misc("S60-92", "P8.2", 3, "On a clear night, a student can see thousands of stars. She writes about them.",
     ["All the stars I can see belong to our solar system.",
      "So our solar system contains thousands of stars.",
      "So our solar system is a galaxy, like the Milky Way.",
      "Other galaxies lie far beyond the Milky Way."], 0,
     [o("Our solar system has only one star: the others are in the Milky Way.", True),
      o("Our solar system has only one star: the others are in other galaxies.",
        why="Nearly every star you can see by eye is in the Milky Way. Other galaxies are so far away that their stars can't be seen one by one."),
      o("Our solar system has only one star: the others are planets lit by it.",
        why="Only a few planets can be seen, and they don't twinkle like stars. The stars are other suns, in the Milky Way."),
      o("Our solar system has only one star: the others belong to no galaxy.",
        why="The stars we see are part of a galaxy: the Milky Way, which has billions of stars, including the Sun.")],
     "Our solar system has one star, the Sun. Nearly all the stars we see at night are other stars in the Milky Way, a galaxy of billions of stars. Our solar system is a tiny part of it.",
     ["solar system", "Milky Way", "galaxy"], carried=[1, 2])
K(MISC, ["S60-06", "S60-13", "S60-15", "S60-18", "S60-20", "S60-22", "S60-61", "S60-62", "S60-81"])

mcq("S60-93", "P8.2", 3,
    "Suppose a typical galaxy holds about as many stars as the Milky Way. How does the number of stars in the whole universe compare with the number in the Milky Way?",
    [o("There are billions of times as many.", True),
     o("There are a few billion more stars.",
       why="That adds one galaxy's worth. The universe has billions of galaxies, each with billions of stars, so multiply: billions of times as many."),
     o("There are about twice as many stars.",
       why="That would mean only two galaxies. The universe holds billions of galaxies, so it has billions of times as many stars."),
     o("There are about the same number.",
       why="The Milky Way is just one of billions of galaxies, so the universe has billions of times as many stars.")],
    "The universe is a collection of billions of galaxies, and each holds billions of stars. With billions of galaxies like the Milky Way, the universe holds billions of times as many stars as the Milky Way does.",
    ["universe", "galaxy", "star"])
K(None, ["S60-05", "S60-10", "S60-12", "S60-14", "S60-19", "S60-23", "S60-26", "S60-29", "S60-31", "S60-63", "S60-82"])

mcq("S60-94", "P8.2", 3,
    "The Milky Way galaxy is shaped like a flat disc of stars. On a dark night it looks like a faint band of light stretching across the sky. Why do we see it as a band?",
    [o("We are inside the disc, looking along it.", True),
     o("It is a band of gas inside our solar system, lit by the Sun.",
       why="The band is the light of billions of distant stars. Our solar system has only one star, and it is inside the Milky Way."),
     o("It is another galaxy, seen edge-on from far beyond our solar system.",
       why="The Milky Way is our own galaxy, and our solar system is inside it. We see the band because we look along its disc from within."),
     o("Its stars are lined up in one row, all the same distance away.",
       why="The Milky Way's stars are spread through a huge flat disc. We are inside that disc, so looking along it we see a band.")],
    "Our solar system is in the Milky Way, a galaxy of billions of stars spread out in a flat disc. Looking along the disc from inside it, we see so many distant stars that they merge into a faint band.",
    ["Milky Way", "galaxy", "solar system"])
K(None, ["S60-33", "S60-81"])

mcq("S60-95", "P8.2", 2,
    "A science-fiction story says: 'The spaceship left the Milky Way. Days later, it reached the edge of our solar system.' Why does this order not make sense?",
    [o("The solar system is inside the Milky Way, so its edge comes first.", True),
     o("The Milky Way is inside the solar system, so it can't be left at all.",
       why="It is the other way round: our solar system is a tiny part of the Milky Way. The ship would leave the solar system first."),
     o("The Milky Way is the whole universe, so it has no edge to leave.",
       why="The Milky Way is one galaxy among billions. Our solar system is inside it, so the ship would leave the solar system first."),
     o("The solar system and the Milky Way are the same, so there is only one edge to leave.",
       why="Our solar system has one star; the Milky Way has billions. The solar system is inside the Milky Way, so it would be left first.")],
    "Our solar system is in the Milky Way galaxy, and the Milky Way is one of billions of galaxies in the universe. A ship heading out would leave the solar system long before it left the Milky Way.",
    ["solar system", "Milky Way", "galaxy"])
K(None, ["S60-18", "S60-32", "S60-61", "S60-81"])

# =====================================================================
# S62 Orbits
# =====================================================================
misc("S62-91", "P8.4", 3, "A student explains why a comet keeps coming back to the Sun.",
     ["A comet moves in a very elliptical orbit around the Sun.",
      "Close to the Sun, the Sun's gravitational force on it is strong.",
      "Far from the Sun, the gravitational force on it is zero.",
      "So far out, nothing pulls the comet back towards the Sun."], 2,
     [o("The force is never zero: gravity still acts far out, only weaker.", True),
      o("The force is never zero: far out, the comet's own speed pulls it back.",
        why="Speed isn't a force. The Sun's gravity, weaker but never zero, pulls the comet back."),
      o("The force is never zero: far out, the planets pull it back instead.",
        why="The planets' pulls are tiny and in many directions. It is the Sun's gravity, weaker but never zero, that turns the comet back."),
      o("The force is never zero: far out, the Sun's pull is at its strongest.",
        why="The Sun's pull is weakest when the comet is furthest away. It is weaker there, but it is never zero.")],
     "The Sun's gravitational force on the comet gets weaker with distance, but it is never zero. Far out it is weak, but it still slows the comet and pulls it back towards the Sun.",
     ["gravitational force", "comet", "orbit"], carried=[3])
K(MISC, ["S62-19", "S62-23", "S62-63", "S62-64"])

twotier("S62-92", "P8.4", 3,
        "Imagine that a satellite in orbit around the Earth suddenly stopped moving, while the Earth's gravity still pulled on it.",
        "What would happen to the satellite?",
        [o("Fall straight towards the Earth", True),
         o("Stay still where it stopped", why="Gravity still pulls on it, and nothing balances that pull, so it would start to fall."),
         o("Keep moving in the same orbit", why="With no sideways motion, gravity can't bend its path into an orbit. It would fall straight down.")],
        "Why?",
        [o("Gravity pulls it towards the Earth, and it no longer moves sideways.", True, sup="Fall straight towards the Earth"),
         o("Objects in orbit are weightless, so nothing pulls on them.",
           why="Gravity pulls on a satellite all the time; it is what keeps it in orbit. Without sideways motion, that pull makes it fall.", sup="Stay still where it stopped"),
         o("Gravity acts only on objects that are already moving.",
           why="Gravity pulls on objects whether they are moving or not. A stopped satellite would fall straight towards the Earth.", sup="Stay still where it stopped"),
         o("Gravity alone keeps it moving round, so its motion doesn't matter.",
           why="Gravity only bends a moving satellite's path. Without its sideways motion, gravity would pull it straight down.", sup="Keep moving in the same orbit")],
        "An orbit needs two things: the satellite's sideways motion and the Earth's gravitational pull towards its centre. The pull bends the path into a circle. Take away the motion, and the pull makes it fall straight down.",
        ["gravitational force", "orbit", "artificial satellite"])
K(TWO, ["S62-07", "S62-31", "S62-61", "S62-82", "S62-83"])

twotier("S62-93", "P8.5", 3,
        "Suppose astronomers find an object that orbits the Sun once every 76 years. Over each orbit, its distance from the Sun changes from about 1 to about 35 times the Earth's distance from the Sun.",
        "Is the object more likely to be a planet or a comet?",
        [o("A comet", True),
         o("A planet", why="A planet's orbit is almost circular, so its distance from the Sun hardly changes. This distance changes hugely, so it is a comet.")],
        "Why?",
        [o("Its distance changes hugely, so its orbit is very elliptical.", True, sup="A comet"),
         o("It takes more than a year to go round, which no planet does.",
           why="Many planets take longer than a year: Jupiter takes about 12 years. The clue is the hugely changing distance.", sup="A comet"),
         o("Every orbit is an ellipse, so planets' distances change this much too.",
           why="Planets' orbits are almost circular, so their distances from the Sun change very little.", sup="A planet"),
         o("It orbits the Sun, and only planets orbit the Sun.",
           why="Comets orbit the Sun too. Its very elliptical orbit is what marks it out as a comet.", sup="A planet")],
        "Planets have almost circular orbits, so their distance from the Sun stays nearly the same. Comets have very elliptical orbits, coming close to the Sun and then going far out, so their distance changes hugely.",
        ["comet", "planet", "elliptical orbit"])
K(TWO, ["S62-12", "S62-15", "S62-16", "S62-17", "S62-22", "S62-62"])
