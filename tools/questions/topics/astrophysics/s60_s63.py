# Astrophysics stars S60 (Galaxies and the universe, P8.2), S61 (Gravity on other worlds, P8.3),
# S62 (Orbits, P8.4 and P8.5) and S63 (Orbital speed, P8.6).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t8/misconceptions.md):
# 'Universe' given for the Milky Way; not knowing the name solar system; g linked to distance from the Sun, or to 'size'
# or 'weight of the planet'; N given as the unit of g; gravitational field strength, gravitational potential or GPE given as
# the force that causes orbits; comets or asteroids said to orbit the Earth; comets drawn orbiting planets; circular comet
# orbits; the Sun at the centre of a comet's ellipse; speed not linked to distance from the Sun; days, hours or years not
# changed to seconds; km to m power-of-ten slips; 2π left out; diameter used as radius; orbital radius not changed to height.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Astronomical data are real values, rounded to 3 s.f. and given in each stem (sources: NASA planetary fact sheets).
# On Earth, g = 10 N/kg is always stated in the stem.

PI = 3.141592653589793


def _r(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6) if abs(x) < 1e6 else round(x, 1)


def _split_by(item_id, notes, levels):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            for v in it["variants"]:
                v.pop("_b", None)


def _set(item_id, **kw):
    for it in items:
        if it["id"] == item_id:
            it.update(kw)


def _sf(x):
    """Standard form as students write it, 3 s.f.: 2.66 × 10⁷."""
    sup = str.maketrans("-0123456789", "⁻⁰¹²³⁴⁵⁶⁷⁸⁹")
    m, e = ("%.2e" % x).split("e")
    return "%s × 10%s" % (m, str(int(e)).translate(sup))


def _n(x):
    """Plain number with a space every three digits from 10 000 up: 43 200, 5570, 0.80."""
    s = ("%f" % x).rstrip("0").rstrip(".") if isinstance(x, float) else str(x)
    i, _, d = s.partition(".")
    if len(i) >= 5:
        i = "{:,}".format(int(i)).replace(",", " ")
    return i + ("." + d if d else "")


# =====================================================================
# S60 Galaxies and the universe (P8.2: the universe is a large collection of billions of galaxies; a galaxy is a
# large collection of billions of stars; our solar system is in the Milky Way galaxy)
# =====================================================================

mcq("S60-01", "P8.2", 1, "What is a galaxy?",
    [o("A large collection of billions of stars", True),
     o("A large collection of billions of galaxies", why="That describes the universe. A galaxy, such as the Milky Way, is a large collection of billions of stars."),
     o("A large collection of billions of moons", why="Moons orbit planets. A galaxy is made of stars: billions of them."),
     o("One star and all the objects that orbit it", why="That is a solar system, like ours: the Sun and its planets. A galaxy contains billions of stars.")],
    "A galaxy is a large collection of billions of stars. The Milky Way is the galaxy our solar system is in.",
    ["galaxy", "star"], not_with=['S60-04', 'S60-19'])

_D = ["The universe", "A galaxy", "A solar system", "A planet"]
cols("S60-02", "P8.2", 1, "Which name goes with each description? Choose one answer in each column.",
     [("A large collection of billions of galaxies",
       [o(_D[0], True), o(_D[1], why="A galaxy is a collection of billions of stars. Billions of galaxies together make up the universe."),
        o(_D[2], why="A solar system is one star with the objects that orbit it. Billions of galaxies make up the universe."),
        o(_D[3], why="A planet is a single body that orbits a star. Billions of galaxies make up the universe.")]),
      ("A large collection of billions of stars",
       [o(_D[0], why="The universe is bigger still: it contains billions of galaxies. A collection of billions of stars is a galaxy."), o(_D[1], True),
        o(_D[2], why="A solar system has just one star. A collection of billions of stars is a galaxy."),
        o(_D[3], why="A planet orbits one star. A collection of billions of stars is a galaxy.")]),
      ("One star and the objects that orbit it",
       [o(_D[0], why="The universe contains billions of galaxies. One star and the objects that orbit it make a solar system."),
        o(_D[1], why="A galaxy has billions of stars. One star and the objects that orbit it make a solar system."), o(_D[2], True),
        o(_D[3], why="A planet is one of the objects that orbit a star. The star and everything orbiting it is a solar system.")])],
     "Solar system: one star and the objects that orbit it. Galaxy: billions of stars. Universe: billions of galaxies.",
     ["universe", "galaxy", "solar system"])

typed("S60-03", "P8.2", 1, "What is the name of the galaxy that our solar system is in?", "One or two words",
      ["Milky Way", "the Milky Way galaxy", "Milky Way galaxy", "milkyway", "our galaxy the Milky Way", "the milky way"],
      ["universe", "the universe", "solar system", "andromeda", "andromeda galaxy", "our galaxy", "galaxy", "the galaxy", "sun", "earth",
       "orion", "space", "local group", "milky"],
      ["Milky Way", "the milky way", "Milky way galaxy", "milkey way", "The Milky Way.", "milkyway", "our galaxy, the Milky Way"],
      ["universe", "The Universe", "solar system", "Andromeda", "our galaxy", "galaxy", "the Sun", "space", "milky"],
      "Our solar system is in the Milky Way, a galaxy of billions of stars. The Milky Way is just one of billions of galaxies in the universe.",
      ["Milky Way", "galaxy", "solar system"],
      rw={"universe": "The universe contains billions of galaxies. Name the one galaxy our solar system is in: the Milky Way.",
          "the universe": "The universe contains billions of galaxies. Name the one galaxy our solar system is in: the Milky Way.",
          "solar system": "The solar system is the Sun and the objects that orbit it. Name the galaxy it is in: the Milky Way.",
          "andromeda": "Andromeda is a different galaxy. Our solar system is in the Milky Way.",
          "andromeda galaxy": "Andromeda is a different galaxy. Our solar system is in the Milky Way.",
          "our galaxy": "Give its name: the Milky Way.",
          "galaxy": "Give its name: the Milky Way.",
          "the galaxy": "Give its name: the Milky Way.",
          "sun": "The Sun is the star at the centre of our solar system. The galaxy it is in is the Milky Way.",
          "earth": "The Earth is a planet in our solar system. The galaxy is the Milky Way.",
          "orion": "Orion is a pattern of stars in the night sky, not a galaxy. Our solar system is in the Milky Way.",
          "space": "Give the name of the galaxy: the Milky Way.",
          "local group": "The Local Group is a group of galaxies. Name the one galaxy our solar system is in: the Milky Way.",
          "milky": "Give the full name: the Milky Way."},
      accept_if=[["milky", "way"]], reject_words=["not", "andromeda"], not_with=['S60-08', 'S60-18', 'S60-24', 'S60-11'])

typed("S60-04", "P8.2", 1, "Complete the sentence. A galaxy is a large collection of billions of ________, such as the Sun.", "One word",
      ["stars", "star", "suns"],
      ["planets", "galaxies", "moons", "solar systems", "comets", "asteroids", "universes", "nebulae", "atoms", "particles", "systems"],
      ["stars", "Stars.", "star", "strs", "starrs", "stars like the Sun", "stars, like the sun"],
      ["planets", "galaxies", "moons", "solar systems", "universes", "asteroids"],
      "A galaxy is a large collection of billions of stars. The Sun is one of the billions of stars in the Milky Way.",
      ["galaxy", "star"],
      rw={"planets": "Planets orbit stars, and the Sun is a star, not a planet. A galaxy is a collection of billions of stars.",
          "galaxies": "Billions of galaxies make up the universe. A galaxy is a collection of billions of stars, such as the Sun.",
          "moons": "Moons orbit planets. The Sun is a star: a galaxy is a collection of billions of stars.",
          "solar systems": "Many stars do have planets, but the Sun is a star: a galaxy is a collection of billions of stars.",
          "comets": "Comets orbit the Sun. The Sun itself is a star: a galaxy is a collection of billions of stars.",
          "asteroids": "Asteroids orbit the Sun. The Sun itself is a star: a galaxy is a collection of billions of stars.",
          "universes": "There is one universe, and it contains billions of galaxies. A galaxy contains billions of stars.",
          "nebulae": "A nebula is a cloud of gas and dust. The Sun is a star: a galaxy is a collection of billions of stars.",
          "atoms": "Everything is made of atoms. The Sun is a star: a galaxy is a collection of billions of stars.",
          "particles": "The Sun is a star: a galaxy is a collection of billions of stars.",
          "systems": "The Sun is a star: a galaxy is a collection of billions of stars."},
      accept_if=[["stars"], ["star"]], reject_words=["not", "planets", "galaxies", "moons", "systems", "solar"],
      not_with=['S60-01', 'S60-22', 'S60-19', 'S60-24'])

typed("S60-05", "P8.2", 1, "Complete the sentence. The universe is a large collection of billions of ________, such as the Milky Way.", "One word",
      ["galaxies", "galaxy", "galaxys"],
      ["stars", "solar systems", "planets", "universes", "milky ways", "nebulae", "star systems", "constellations", "systems"],
      ["galaxies", "Galaxies.", "galaxys", "galaxy", "galaxeis", "galixies"],
      ["stars", "solar systems", "planets", "universes", "constellations"],
      "The universe is a large collection of billions of galaxies. The Milky Way, which contains our solar system, is one of them.",
      ["universe", "galaxy"],
      rw={"stars": "The Milky Way isn't a star: it is a galaxy of billions of stars. The universe is a collection of billions of galaxies.",
          "solar systems": "The Milky Way isn't a solar system: it contains our solar system. The universe is a collection of billions of galaxies.",
          "planets": "The Milky Way isn't a planet: it is a galaxy. The universe is a collection of billions of galaxies.",
          "universes": "The Milky Way is a galaxy, and the universe contains billions of them.",
          "milky ways": "The Milky Way is the name of our own galaxy. The general word is galaxies.",
          "nebulae": "A nebula is a cloud of gas and dust. The Milky Way is a galaxy: the universe is a collection of billions of galaxies.",
          "star systems": "The Milky Way is a galaxy: the universe is a collection of billions of galaxies.",
          "constellations": "A constellation is a pattern of stars in the night sky. The Milky Way is a galaxy.",
          "systems": "The Milky Way is a galaxy: the universe is a collection of billions of galaxies."}, not_with=['S60-19'])

typed("S60-06", "P8.2", 1, "What is the name for the Sun together with all the planets, moons and other objects that orbit it?", "Two words",
      ["solar system", "the solar system", "our solar system", "planetary system", "sun's solar system"],
      ["galaxy", "milky way", "universe", "star system", "orbit", "system", "solar", "sun system", "planets", "space", "cosmos", "solar galaxy"],
      ["solar system", "The Solar System", "our solar system", "solar sytem", "soler system", "solar systen", "Solar System."],
      ["galaxy", "the Milky Way", "universe", "star system", "system", "solar", "the galaxy", "the universe"],
      "The Sun and everything that orbits it make up our solar system. Our solar system is in the Milky Way galaxy.",
      ["solar system"],
      rw={"galaxy": "A galaxy has billions of stars. One star and the objects orbiting it make a solar system.",
          "milky way": "The Milky Way is the galaxy our solar system is in. The Sun and its planets make up the solar system.",
          "universe": "The universe contains billions of galaxies. The Sun and its planets make up the solar system.",
          "star system": "A star system usually means a group of stars. The Sun and the objects that orbit it make up the solar system.",
          "orbit": "An orbit is the path of one object around another. The Sun and its planets together are the solar system.",
          "system": "Say which system: the solar system.",
          "solar": "Give both words: the solar system.",
          "sun system": "The name is the solar system ('solar' means of the Sun).",
          "planets": "The planets are only part of it. The Sun and everything that orbits it is the solar system.",
          "space": "Give the name: the solar system.",
          "cosmos": "Cosmos usually means the whole universe. The Sun and its planets make up the solar system.",
          "solar galaxy": "A galaxy has billions of stars. The Sun and its planets make up the solar system."},
      accept_if=[["solar", "system"]], reject_words=["not", "galaxy", "universe"], not_with=['S60-02', 'S60-22', 'S60-25', 'S60-18'])

# ---- smallest to largest ----
v = []
for a, b, c in [("the Earth", "the solar system", "the Milky Way"), ("a planet", "a galaxy", "the universe"),
                ("the solar system", "the Milky Way", "the universe"), ("the Sun", "the Milky Way", "the universe"),
                ("the Moon", "the solar system", "the Milky Way"), ("the Earth", "the Milky Way", "the universe")]:
    C = lambda s: s[0].upper() + s[1:]
    v.append({"A": a, "B": b, "Cc": c, "A1": C(a), "B1": C(b), "C1": C(c)})
mcq("S60-07", "P8.2", 1, "Which list is in order of size, from smallest to largest?",
    [o("{A1}, {B}, {Cc}", True),
     o("{B1}, {A}, {Cc}", why="{B1} contains {A}, so {A} is the smaller of the two. Smallest to largest: {A}, {B}, {Cc}."),
     o("{A1}, {Cc}, {B}", why="{C1} contains {B}, so {B} is the smaller of the two. Smallest to largest: {A}, {B}, {Cc}."),
     o("{C1}, {B}, {A}", why="That is largest to smallest. Smallest to largest: {A}, {B}, {Cc}.")],
    "Each fits inside the next: planets and moons are in a solar system, a solar system is in a galaxy (ours is the Milky Way), and the universe contains billions of galaxies.",
    ["solar system", "galaxy", "universe"], variants=v, not_with=['S60-22'])

v = [{"obj": "our solar system", "Obj": "Our solar system"}, {"obj": "the Earth", "Obj": "The Earth"},
     {"obj": "the Sun", "Obj": "The Sun"}, {"obj": "the planet Jupiter", "Obj": "Jupiter"},
     {"obj": "the Moon", "Obj": "The Moon"}, {"obj": "Halley's Comet", "Obj": "Halley's Comet"}]
mcq("S60-08", "P8.2", 1, "Where is {obj}?",
    [o("In the Milky Way galaxy", True),
     o("In the Andromeda galaxy", why="Andromeda is a different galaxy. {Obj} is in the Milky Way, like the rest of our solar system."),
     o("At the centre of the universe", why="Nothing marks a centre of the universe: the Milky Way is just one of billions of galaxies. {Obj} is in the Milky Way."),
     o("In the space between galaxies", why="{Obj} is part of our solar system, which is inside the Milky Way galaxy.")],
    "Our solar system, with the Sun, the Earth and the other planets, is in the Milky Way galaxy.",
    ["Milky Way", "solar system", "galaxy"], variants=v, not_with=['S60-03', 'S60-18', 'S60-11', 'S60-24', 'S60-30'])

v = [{"g": "Andromeda"}, {"g": "The Milky Way"}, {"g": "Triangulum"}]
mcq("S60-09", "P8.2", 1, "Which of these is a galaxy?",
    [o("{g}", True),
     o("The Sun", why="The Sun is a star: one of the billions of stars in the Milky Way galaxy."),
     o("The solar system", why="The solar system is the Sun and the objects that orbit it. It is inside a galaxy, the Milky Way."),
     o("The Moon", why="The Moon orbits the Earth. It is part of our solar system, inside the Milky Way galaxy.")],
    "A galaxy is a large collection of billions of stars. The Milky Way, Andromeda and Triangulum are galaxies.",
    ["galaxy"], variants=v, not_with=['S60-16', 'S60-17', 'S60-30'])

multi("S60-10", "P8.2", 2, "Which of these statements are true? Choose all that apply.",
      [o("The Sun is one of billions of stars in the Milky Way.", True),
       o("The Milky Way is one of billions of galaxies in the universe.", True),
       o("Our solar system contains only one star.", True),
       o("The Milky Way is one of billions of stars in the universe.", why="The Milky Way isn't a star: it is a galaxy containing billions of stars."),
       o("Our solar system contains billions of stars.", why="Our solar system has one star, the Sun. Billions of stars make up a galaxy."),
       o("The universe is one of billions of galaxies.", why="It is the other way round: the universe contains billions of galaxies.")],
      "Solar system: one star (the Sun) and the objects that orbit it. The Sun is one of billions of stars in the Milky Way galaxy, and the Milky Way is one of billions of galaxies in the universe.",
      ["solar system", "galaxy", "universe"], not_with=['S60-15'])

v = [{"st": "Sirius"}, {"st": "Polaris"}, {"st": "Betelgeuse"}]
multi("S60-11", "P8.2", 2, "Which of these are in the Milky Way galaxy? Choose all that apply.",
      [o("The Sun", True), o("The Earth", True), o("{st}, a star in the night sky", True),
       o("The Andromeda galaxy", why="Andromeda is a separate galaxy, outside the Milky Way."),
       o("Most of the galaxies in the universe", why="The Milky Way is one galaxy. The other galaxies in the universe are outside it."),
       o("The whole universe", why="The universe contains the Milky Way and billions of other galaxies, so it can't be inside the Milky Way.")],
      "The Earth, the Sun and the stars we see at night are all in the Milky Way. Other galaxies, such as Andromeda, are outside it.",
      ["Milky Way", "galaxy"], variants=v, not_with=['S60-03', 'S60-08', 'S60-30'])

twotier("S60-12", "P8.2", 2, "A student says: 'The Milky Way and the universe are the same thing.'",
        "How does the Milky Way compare with the universe?",
        [o("It is a small part of the universe", True),
         o("It is the whole of the universe", why="The universe contains billions of galaxies. The Milky Way is only one of them."),
         o("It contains the whole universe", why="It is the other way round: the Milky Way is one of billions of galaxies in the universe.")],
        "Why?",
        [o("The universe contains billions of galaxies, and the Milky Way is one of them.", True, sup="It is a small part of the universe"),
         o("The Milky Way contains every galaxy, so the universe is just a part of it.", why="The Milky Way is a galaxy: it contains billions of stars, not galaxies. The universe contains billions of galaxies.", sup="It contains the whole universe"),
         o("Every star that exists is in the Milky Way, so there is nothing beyond it.", why="Other galaxies, such as Andromeda, also contain billions of stars. The Milky Way is only one galaxy.", sup="It is the whole of the universe"),
         o("The Milky Way is so big that no other galaxy could fit outside it.", why="Billions of other galaxies are outside the Milky Way, all in the universe.", sup="It is the whole of the universe")],
        "The universe is a large collection of billions of galaxies. The Milky Way, which contains our solar system, is just one of them.",
        ["Milky Way", "universe", "galaxy"], not_with=['S60-05', 'S60-19'])

v = [{"st": "Sirius"}, {"st": "Polaris"}, {"st": "Betelgeuse"}, {"st": "Vega"}]
twotier("S60-13", "P8.2", 2, "{st} is a bright star that can be seen in the night sky.",
        "Where is {st}?",
        [o("In the Milky Way, but not in our solar system", True),
         o("In our solar system, and in the Milky Way", why="Our solar system has only one star, the Sun. {st} is another of the billions of stars in the Milky Way."),
         o("In our solar system, but not in the Milky Way", why="Our solar system is itself inside the Milky Way, and its only star is the Sun. {st} is another star in the Milky Way."),
         o("In another galaxy, not in the Milky Way", why="The stars we see one by one at night are in our own galaxy, the Milky Way. Other galaxies are so far away that their single stars can't be seen without a telescope.")],
        "Why?",
        [o("Our solar system has only one star, and the Milky Way has billions.", True, sup="In the Milky Way, but not in our solar system"),
         o("Our solar system contains billions of stars, including {st}.", why="Our solar system has one star: the Sun. Billions of stars make up a galaxy.", sup="In our solar system, and in the Milky Way"),
         o("Every star in the night sky orbits the Sun.", why="Stars don't orbit the Sun. Planets, moons and comets in our solar system do.", sup="In our solar system, and in the Milky Way"),
         o("Stars are so far away that they must be in other galaxies.", why="Stars are very far away, but the ones we see are still in the Milky Way. Other galaxies are much further away.", sup="In another galaxy, not in the Milky Way")],
        "Our solar system has one star, the Sun. {st} is one of the billions of other stars in the Milky Way galaxy.",
        ["solar system", "Milky Way", "star"], variants=v, not_with=['S60-20'])

_N = ["One", "Hundreds", "Billions", "None"]
cols("S60-14", "P8.2", 1, "About how many are there of each? Choose one answer in each column.",
     [("Stars in the Milky Way",
       [o(_N[0], why="Our solar system has one star. The Milky Way galaxy has billions."),
        o(_N[1], why="Far more than that: the Milky Way is a galaxy of billions of stars."), o(_N[2], True),
        o(_N[3], why="The Milky Way is made of stars, including the Sun: billions of them.")]),
      ("Stars in our solar system",
       [o(_N[0], True), o(_N[1], why="Our solar system has just one star, the Sun. The other stars are elsewhere in the Milky Way."),
        o(_N[2], why="Billions of stars make up a galaxy. Our solar system has one star, the Sun."),
        o(_N[3], why="The Sun is a star, at the centre of our solar system.")]),
      ("Galaxies in the universe",
       [o(_N[0], why="The Milky Way is only one galaxy. The universe contains billions of galaxies."),
        o(_N[1], why="Far more than that: the universe is a collection of billions of galaxies."), o(_N[2], True),
        o(_N[3], why="The Milky Way is a galaxy, and the universe contains billions of them.")])],
     "Solar system: one star. Galaxy: billions of stars. Universe: billions of galaxies.",
     ["galaxy", "universe", "solar system"], not_with=['S60-22'])

mcq("S60-15", "P8.2", 1, "Which of these describes the Sun?",
    [o("One of billions of stars in the Milky Way", True),
     o("One of billions of galaxies in the universe", why="The Sun is a star, not a galaxy. It is one of the billions of stars in the Milky Way galaxy."),
     o("The only star in the Milky Way", why="The Milky Way is a galaxy: it contains billions of stars. The Sun is the only star in our solar system."),
     o("The only galaxy in the universe", why="The Sun is a star, not a galaxy, and the universe contains billions of galaxies.")],
    "The Sun is a star at the centre of our solar system. It is one of billions of stars in the Milky Way galaxy.",
    ["star", "Milky Way", "galaxy"], not_with=['S60-10'])

v = [{"g": "Andromeda", "d": "the nearest large galaxy to the Milky Way"}, {"g": "Triangulum", "d": "a galaxy close to Andromeda"},
     {"g": "The Whirlpool", "d": "a spiral galaxy far from the Milky Way"}, {"g": "The Sombrero", "d": "a galaxy far from the Milky Way"}]
mcq("S60-16", "P8.2", 2, "{g} is {d}. Which statement about it is correct?",
    [o("It is outside the Milky Way and contains billions of stars.", True),
     o("It is inside the Milky Way and contains billions of stars.", why="{g} is a separate galaxy, not part of the Milky Way. Like every galaxy, it contains billions of stars."),
     o("It is outside the Milky Way and contains billions of galaxies.", why="{g} is a single galaxy, so it contains billions of stars. It is the universe that contains billions of galaxies."),
     o("It is inside the Milky Way and contains billions of galaxies.", why="{g} is a separate galaxy outside the Milky Way, and a galaxy contains billions of stars, not galaxies.")],
    "Every galaxy is a large collection of billions of stars. {g} is one of the billions of galaxies in the universe, outside our own galaxy, the Milky Way.",
    ["galaxy", "star"], variants=v, not_with=['S60-09', 'S60-17'])

typed("S60-17", "P8.2", 2, "Name one galaxy other than the Milky Way.", "One or two words",
      ["Andromeda", "Andromeda galaxy", "M31", "Messier 31", "Triangulum", "Triangulum galaxy", "M33", "Large Magellanic Cloud", "Small Magellanic Cloud",
       "Magellanic Cloud", "LMC", "SMC", "Whirlpool", "Whirlpool galaxy", "Sombrero", "Sombrero galaxy", "Pinwheel galaxy", "Cartwheel galaxy",
       "Centaurus A", "Messier 87", "M87", "Black Eye galaxy", "Cigar galaxy", "Sculptor galaxy", "Bode's galaxy", "M81", "M82", "Tadpole galaxy"],
      ["milky way", "universe", "solar system", "sun", "orion", "alpha centauri", "proxima centauri", "sirius", "polaris", "betelgeuse",
       "the plough", "big dipper", "jupiter", "earth", "nebula", "black hole", "local group", "galaxy"],
      ["Andromeda", "the Andromeda Galaxy", "andromida", "andromeda galaxy", "M31", "triangulum", "large magellanic cloud", "the Whirlpool Galaxy", "sombrero galaxy", "Andromeda galaxy (M31)", "the Andromeda galaxy, our neighbour"],
      ["Milky Way", "the universe", "Orion", "Alpha Centauri", "Sirius", "solar system", "the Sun", "galaxy"],
      "The universe contains billions of galaxies. Andromeda is the nearest large galaxy to the Milky Way. Triangulum and the Magellanic Clouds are other nearby galaxies.",
      ["galaxy", "universe"],
      rw={"milky way": "That is our own galaxy. Name a different one, such as Andromeda.",
          "universe": "The universe contains every galaxy. Name one galaxy, such as Andromeda.",
          "solar system": "Our solar system is one star with its planets, inside the Milky Way. Name another galaxy, such as Andromeda.",
          "sun": "The Sun is a star in the Milky Way. Name another galaxy, such as Andromeda.",
          "orion": "Orion is a pattern of stars in our own galaxy. Name another galaxy, such as Andromeda.",
          "alpha centauri": "Alpha Centauri is a nearby star system in the Milky Way. Name another galaxy, such as Andromeda.",
          "proxima centauri": "Proxima Centauri is the nearest star to the Sun, in the Milky Way. Name another galaxy, such as Andromeda.",
          "sirius": "Sirius is a star in the Milky Way. Name another galaxy, such as Andromeda.",
          "polaris": "Polaris (the Pole Star) is a star in the Milky Way. Name another galaxy, such as Andromeda.",
          "betelgeuse": "Betelgeuse is a star in the Milky Way. Name another galaxy, such as Andromeda.",
          "the plough": "The Plough is a pattern of stars in the Milky Way. Name another galaxy, such as Andromeda.",
          "big dipper": "The Big Dipper is a pattern of stars in the Milky Way. Name another galaxy, such as Andromeda.",
          "jupiter": "Jupiter is a planet in our solar system. Name another galaxy, such as Andromeda.",
          "earth": "The Earth is a planet in our solar system. Name another galaxy, such as Andromeda.",
          "nebula": "A nebula is a cloud of gas and dust. Name a galaxy, such as Andromeda.",
          "black hole": "A black hole is not a galaxy. Name one, such as Andromeda.",
          "local group": "The Local Group is a group of galaxies. Name one of them, such as Andromeda.",
          "galaxy": "Give the name of a galaxy, such as Andromeda."},
      accept_if=[["andromeda"], ["triangulum"], ["magellanic"], ["whirlpool"], ["sombrero"], ["m31"], ["m33"]], reject_words=["milky", "not", "constellation"],
      not_with=['S60-09', 'S60-16', 'S60-23', 'S60-30'])

spot("S60-18", "P8.2", 2, "A student describes where the Earth is.",
     ["The Earth is a planet that orbits the Sun.", "The Sun is the star at the centre of our solar system.",
      "Our solar system is in the Andromeda galaxy.", "That galaxy is one of billions in the universe."], 2,
     [o("Our solar system is in the Milky Way galaxy.", True),
      o("Our solar system is a galaxy of its own.", why="A galaxy has billions of stars. Our solar system has one star, and it is inside the Milky Way galaxy."),
      o("Our solar system contains the Andromeda galaxy.", why="A galaxy is far bigger than a solar system. Andromeda is a separate galaxy: our solar system is in the Milky Way."),
      o("Our solar system is in the universe, outside any galaxy.", why="Our solar system is inside a galaxy: the Milky Way.")],
     "Our solar system is in the Milky Way galaxy. Andromeda is a different galaxy, one of the billions in the universe.",
     ["Milky Way", "solar system", "galaxy"], not_with=['S60-03', 'S60-08', 'S60-06'])

spot("S60-19", "P8.2", 2, "A student explains three words.",
     ["A galaxy is one star with billions of planets orbiting it.", "The Sun is one of the stars in a galaxy.",
      "The universe is a large collection of billions of galaxies.", "So a galaxy is only a small part of the universe."], 0,
     [o("A galaxy is a large collection of billions of stars.", True),
      o("A galaxy is one star with a few planets orbiting it.", why="That is a solar system, like ours. A galaxy contains billions of stars."),
      o("A galaxy is a cloud of gas and dust between the stars.", why="That describes a nebula. A galaxy is a large collection of billions of stars."),
      o("A galaxy is one planet with billions of moons orbiting it.", why="A galaxy is made of stars: billions of them.")],
     "A galaxy is a large collection of billions of stars, and the universe is a large collection of billions of galaxies. One star with its planets is a solar system.",
     ["galaxy", "universe", "solar system"], not_with=['S60-01', 'S60-04', 'S60-05', 'S60-12'])

mcq("S60-20", "P8.2", 2, "Nearly every star you can see in the night sky without a telescope is in which of these?",
    [o("The Milky Way", True),
     o("Our solar system", why="Our solar system has only one star, the Sun, which you can't see at night. The stars in the night sky are other stars in the Milky Way."),
     o("The Andromeda galaxy", why="Andromeda is so far away that it looks like a faint smudge: its single stars can't be seen without a telescope."),
     o("Many different galaxies", why="Other galaxies are so far away that their single stars can't be seen without a telescope. The stars you see are in the Milky Way.")],
    "The stars we see one by one at night are some of the billions of stars in our own galaxy, the Milky Way.",
    ["Milky Way", "galaxy", "star"], not_with=['S60-13'])

twotier("S60-22", "P8.2", 2, "Two students compare a galaxy with a solar system.",
        "Which is bigger?",
        [o("A galaxy", True),
         o("A solar system", why="A solar system has one star. A galaxy has billions of stars, so it is far bigger."),
         o("They are about the same size", why="A galaxy contains billions of stars, and a solar system has just one.")],
        "Why?",
        [o("A galaxy has billions of stars, and a solar system has one.", True, sup="A galaxy"),
         o("A solar system contains billions of galaxies.", why="It is the universe that contains billions of galaxies. A solar system is one star and its planets.", sup="A solar system"),
         o("A galaxy is one star, and a solar system is many stars.", why="It is the other way round: a solar system has one star, and a galaxy has billions.", sup="A solar system"),
         o("Each one contains a single star.", why="Only a solar system has a single star. A galaxy has billions.", sup="They are about the same size")],
        "A solar system is one star and the objects that orbit it. A galaxy is a large collection of billions of stars, so it is far bigger.",
        ["galaxy", "solar system"], not_with=['S60-04', 'S60-07', 'S60-14', 'S60-06'])

v = [{"g": "Andromeda"}, {"g": "Triangulum"}, {"g": "The Whirlpool galaxy"}]
multi("S60-23", "P8.2", 1, "Which of these contain billions of stars? Choose all that apply.",
      [o("The Milky Way", True), o("{g}", True), o("The universe", True),
       o("Our solar system", why="Our solar system has one star, the Sun."),
       o("The Sun", why="The Sun is a single star, one of the billions in the Milky Way."),
       o("Jupiter and its moons", why="Jupiter is a planet with moons. It has no stars: it orbits the Sun.")],
      "Every galaxy, such as the Milky Way or {g}, contains billions of stars. The universe contains billions of galaxies, so it contains even more stars.",
      ["galaxy", "universe", "star"], variants=v, not_with=['S60-17'])

_K = ["A galaxy", "A solar system", "A star", "A planet"]
cols("S60-24", "P8.2", 1, "Describe the Milky Way. Choose one answer in each column.",
     [("What it is", [o(_K[0], True),
                      o(_K[1], why="A solar system has only one star. The Milky Way is a galaxy, and our solar system is inside it."),
                      o(_K[2], why="The Milky Way isn't one star: it is a galaxy of billions of stars."),
                      o(_K[3], why="The Milky Way isn't a planet: it is a galaxy of billions of stars.")]),
      ("What it contains", [o("Billions of stars, including the Sun", True),
                            o("Billions of galaxies, including Andromeda", why="Andromeda is a separate galaxy. The Milky Way contains billions of stars, including the Sun."),
                            o("One star and the planets that orbit it", why="That is our solar system, which is only a tiny part of the Milky Way."),
                            o("Billions of planets, but no stars", why="The Milky Way is made of stars: billions of them, including the Sun.")])],
     "The Milky Way is a galaxy: a large collection of billions of stars, including the Sun. Our solar system is inside it.",
     ["Milky Way", "galaxy"], not_with=['S60-03', 'S60-04'])

v = [{"k": "The Sun, the Earth and Mars", "d1": "The Sun, Sirius and Andromeda", "d2": "The Earth, Sirius and the Milky Way", "d3": "Mars, Andromeda and the Milky Way",
      "w1": "Sirius is another star, and our solar system's only star is the Sun. Andromeda is another galaxy.",
      "w2": "Sirius is another star, and our solar system's only star is the Sun. The Milky Way is the galaxy our solar system is in, so it can't be inside it.",
      "w3": "Andromeda is another galaxy. The Milky Way is the galaxy our solar system is in, so it can't be inside it."},
     {"k": "Jupiter, Saturn and the Moon", "d1": "Jupiter, Polaris and Triangulum", "d2": "Saturn, Polaris and the Milky Way", "d3": "The Moon, Triangulum and the Milky Way",
      "w1": "Polaris is another star, and our solar system's only star is the Sun. Triangulum is another galaxy.",
      "w2": "Polaris is another star, and our solar system's only star is the Sun. The Milky Way is the galaxy our solar system is in, so it can't be inside it.",
      "w3": "Triangulum is another galaxy. The Milky Way is the galaxy our solar system is in, so it can't be inside it."}]
mcq("S60-25", "P8.2", 2, "Which list contains only objects in our solar system?",
    [o("{k}", True), o("{d1}", why="{w1}"), o("{d2}", why="{w2}"), o("{d3}", why="{w3}")],
    "Our solar system is the Sun and the objects that orbit it: planets, moons, comets and more. Other stars and other galaxies are outside it.",
    ["solar system", "galaxy", "star"], variants=v, not_with=['S60-06'])

mcq("S60-26", "P8.2", 3, "A telescope photographs a tiny patch of sky, much smaller than the full Moon looks. The photo shows thousands of galaxies. Which conclusion fits best?",
    [o("The whole sky holds billions of galaxies.", True),
     o("All the galaxies are in that one patch of sky.", why="Photos of other patches show thousands of galaxies too. Galaxies are found in every direction."),
     o("Those galaxies are all inside the Milky Way.", why="The Milky Way is one galaxy. Other galaxies are separate from it, far beyond its stars."),
     o("Each of those galaxies is a single star.", why="Each galaxy is a large collection of billions of stars. It looks small only because it is so far away.")],
    "If one tiny patch of sky holds thousands of galaxies, the whole sky holds billions. The universe is a large collection of billions of galaxies.",
    ["universe", "galaxy"])

mcq("S60-29", "P8.2", 3, "Ali says the universe contains billions of stars. Beth says the universe contains billions of galaxies. Who is right?",
    [o("Both of them", True),
     o("Only Ali", why="Beth is right too: the universe is a large collection of billions of galaxies."),
     o("Only Beth", why="Ali is right too: each of those billions of galaxies contains billions of stars, so the universe contains far more than billions of stars."),
     o("Neither of them", why="Both are right. The universe contains billions of galaxies, each with billions of stars.")],
    "The universe is a large collection of billions of galaxies, and each galaxy is a large collection of billions of stars. So the universe contains billions of galaxies and many billions of stars.",
    ["universe", "galaxy", "star"])

v = [{"g": "Andromeda"}, {"g": "Triangulum"}]
mcq("S60-30", "P8.2", 1, "Which of these is not in the Milky Way?",
    [o("{g}", True),
     o("The Sun", why="The Sun is one of the billions of stars in the Milky Way."),
     o("Sirius", why="Sirius is a star in the night sky, in the Milky Way like the Sun."),
     o("The Earth", why="The Earth orbits the Sun, so it is in our solar system, inside the Milky Way.")],
    "Our solar system and the stars we see at night are in the Milky Way. {g} is a separate galaxy outside it.",
    ["Milky Way", "galaxy"], variants=v, not_with=['S60-08', 'S60-09', 'S60-11', 'S60-17'])

# ---- S60 Spot the error practice set ----
spot("S60-61", "P8.2", 1, "A student describes our place in space.",
     ["The Moon orbits the Earth.", "The Earth orbits the Sun.", "The Sun is one star in the Milky Way galaxy.",
      "The Milky Way is the only galaxy in the universe."], 3,
     [o("The Milky Way is one of billions of galaxies in the universe.", True),
      o("The Milky Way is one of billions of stars in the universe.", why="The Milky Way isn't a star: it is a galaxy of billions of stars."),
      o("The Milky Way is one of a few galaxies in the universe.", why="The universe contains billions of galaxies, not a few."),
      o("The Milky Way is one of a few stars in the universe.", why="The Milky Way isn't a star, and there are far more than a few stars: the Milky Way alone has billions.")],
     "The universe is a large collection of billions of galaxies. The Milky Way is just one of them.",
     ["universe", "galaxy", "Milky Way"], practice=True)

spot("S60-62", "P8.2", 1, "A student describes our solar system.",
     ["The Sun is a star.", "Our solar system contains billions of stars.", "Our solar system is in the Milky Way galaxy.",
      "The Milky Way contains billions of stars."], 1,
     [o("Our solar system contains one star, the Sun.", True),
      o("Our solar system contains billions of galaxies.", why="It is the universe that contains billions of galaxies. Our solar system has one star."),
      o("Our solar system contains a few hundred stars.", why="Our solar system has just one star, the Sun. The other stars are elsewhere in the Milky Way."),
      o("Our solar system contains no stars at all.", why="The Sun is a star, at the centre of our solar system.")],
     "Our solar system is the Sun (its one star) and the objects that orbit it. Billions of stars make up a galaxy such as the Milky Way.",
     ["solar system", "star"], practice=True)

spot("S60-63", "P8.2", 2, "A student compares the universe and a galaxy.",
     ["The universe contains billions of galaxies.", "Each galaxy contains billions of stars.",
      "So the universe contains fewer stars than the Milky Way.", "The Sun is one of the stars in the Milky Way."], 2,
     [o("So the universe contains far more stars than the Milky Way.", True),
      o("So the universe contains about as many stars as the Milky Way.", why="The universe has billions of galaxies like the Milky Way, so it has billions of times as many stars."),
      o("So the universe contains only one star in each galaxy.", why="Line 2 says each galaxy has billions of stars."),
      o("So the universe contains no stars outside the Milky Way.", why="Every one of the billions of galaxies contains billions of stars.")],
     "The universe holds billions of galaxies, each with billions of stars, so it contains far more stars than any one galaxy.",
     ["universe", "galaxy"], practice=True)

spot("S60-64", "P8.2", 2, "A student describes Andromeda.",
     ["Andromeda is a star close to the Sun.", "It contains billions of stars.", "It is outside the Milky Way.",
      "It is one of billions of galaxies in the universe."], 0,
     [o("Andromeda is a galaxy, like the Milky Way.", True),
      o("Andromeda is a planet in our solar system.", why="A planet doesn't contain billions of stars. Andromeda is a galaxy."),
      o("Andromeda is the universe that contains the Milky Way.", why="The universe contains billions of galaxies, and Andromeda is one of them."),
      o("Andromeda is a star far from the Sun.", why="A single star can't contain billions of stars. Andromeda is a galaxy.")],
     "Andromeda is a galaxy: a large collection of billions of stars, outside the Milky Way. It is one of billions of galaxies in the universe.",
     ["galaxy", "universe"], practice=True)


# =====================================================================
# S61 Gravity on other worlds (P8.3: why g varies; g is different on other planets and the Moon; weight = m × g)
# Values used (N/kg, rounded): Mercury 3.7, Venus 8.9, Earth 10 (9.8), Moon 1.6, Mars 3.7, Jupiter 25 (cloud tops),
# Saturn 10.4, Uranus 8.7, Neptune 11, Io 1.8, Europa 1.3, Ganymede 1.4, Callisto 1.2, Titan 1.4, Pluto 0.62.
# =====================================================================

mcq("S61-01", "P8.3", 1, "Why is the gravitational field strength at the surface of the Moon smaller than at the surface of the Earth?",
    [o("The Moon has a smaller mass than the Earth.", True),
     o("The Moon is further from the Sun than the Earth.", why="The Moon and the Earth are about the same distance from the Sun. g at a surface depends on the mass of the body itself (and its radius)."),
     o("The Moon has almost no atmosphere.", why="Air doesn't cause gravity. g on the Moon is smaller because the Moon has much less mass than the Earth."),
     o("The Moon orbits the Earth, not the Sun.", why="What a body orbits doesn't set g at its surface. g depends on the body's own mass: the Moon's is much smaller.")],
    "g at the surface of a planet or moon depends on its mass (and its radius). The Moon's mass is much smaller than the Earth's, so g is only about 1.6 N/kg there, compared with about 10 N/kg on Earth.",
    ["gravitational field strength", "mass"], not_with=["S61-02"])

typed("S61-02", "P8.3", 2, "Planets A and B are exactly the same size. The gravitational field strength at the surface of A is greater than at the surface of B. What must planet A have more of?", "One word",
      ["mass", "more mass", "greater mass", "larger mass", "bigger mass", "higher mass", "its mass", "mass of the planet", "density", "greater density",
       "higher density", "more density", "matter", "more matter", "mass and density", "density and mass", "a greater mass", "the planet's mass"],
      ["size", "weight", "gravity", "volume", "radius", "diameter", "atmosphere", "air", "distance from the sun", "surface area", "area",
       "gravitational field strength", "gravitational pull", "force", "moons", "speed", "heat", "energy", "gas", "water", "weight of the planet", "pull", "heavier"],
      ["mass", "Mass.", "more mass", "a greater mass", "it has more mass", "density", "it is denser", "more dense", "greater density", "the mass of planet A", "masss", "mas",
       "mass (it is denser)", "more matter", "higher mass than B", "it is more massive", "more massive"],
      ["size", "weight", "gravity", "volume", "radius", "atmosphere", "distance from the Sun", "less mass", "smaller mass", "gravitational field strength",
       "mass number", "atomic mass", "weight of the planet"],
      "Two planets of the same size: the one with more mass (so it is also denser) has the stronger gravitational field at its surface.",
      ["gravitational field strength", "mass"],
      rw={"size": "The question says they are the same size. The difference must come from mass.",
          "weight": "A planet's weight isn't what sets g. It is the planet's mass.",
          "weight of the planet": "A planet's weight isn't what sets g. It is the planet's mass.",
          "gravity": "Stronger gravity is what the question describes. What causes it? More mass.",
          "volume": "Same size means the same volume. The difference must come from mass.",
          "radius": "Same size means the same radius. The difference must come from mass.",
          "diameter": "Same size means the same diameter. The difference must come from mass.",
          "atmosphere": "An atmosphere doesn't cause gravity. The difference comes from mass.",
          "air": "Air doesn't cause gravity. The difference comes from mass.",
          "distance from the sun": "Distance from the Sun doesn't set g at a planet's surface. The planet's own mass does.",
          "surface area": "Same size means the same surface area. The difference must come from mass.",
          "area": "Same size means the same surface area. The difference must come from mass.",
          "gravitational field strength": "That is what the question says is greater. What causes it? More mass.",
          "gravitational pull": "That is the effect. What causes it? More mass.",
          "force": "The stronger pull is the effect. What causes it? More mass.",
          "moons": "Moons don't change g at a planet's surface. Its own mass does.",
          "speed": "How fast a planet moves doesn't set g at its surface. Its mass does.",
          "heat": "Temperature doesn't set g. The planet's mass does.",
          "energy": "g at the surface is set by the planet's mass.",
          "gas": "g at the surface is set by the planet's mass.",
          "water": "g at the surface is set by the planet's mass.",
          "pull": "That is the effect. What causes it? More mass.",
          "heavier": "'Heavier' suggests weight. Say what the planet has more of: mass."},
      accept_if=[["mass"], ["massive"], ["density"], ["dense"], ["denser"], ["matter"]],
      reject_words=["less", "smaller", "lower", "not", "number", "atomic", "weight", "size"])

v = []
for q, m, G, We, g, b in [
        ("A {G} kg astronaut is on {body}, where g = {g} N/kg. Calculate the astronaut's weight there.", 80, 80, 0, 1.6, 0),
        ("A {G} kg rover is on {body}, where g = {g} N/kg. Calculate the rover's weight there.", 900, 900, 0, 3.7, 0),
        ("A {G} kg lander is on {body}, where g = {g} N/kg. Calculate the lander's weight there.", 600, 600, 0, 1.6, 0),
        ("A {G} kg probe is on {body}, where g = {g} N/kg. Calculate the probe's weight there.", 350, 350, 0, 3.7, 0),
        ("A {G} kg robot is on {body}, where g = {g} N/kg. Calculate the robot's weight there.", 45, 45, 0, 1.4, 0),
        ("A {G} kg probe is on {body}, where g = {g} N/kg. Calculate the probe's weight there.", 250, 250, 0, 8.9, 0),
        ("A rock sample has a mass of {G} g. Calculate its weight on {body}, where g = {g} N/kg.", 0.4, 400, 0, 1.6, 1),
        ("A rock sample has a mass of {G} g. Calculate its weight on {body}, where g = {g} N/kg.", 0.25, 250, 0, 3.7, 1),
        ("A soil sample has a mass of {G} g. Calculate its weight on {body}, where g = {g} N/kg.", 0.75, 750, 0, 3.7, 1),
        ("An ice sample has a mass of {G} g. Calculate its weight on {body}, where g = {g} N/kg.", 0.8, 800, 0, 1.3, 1),
        ("A camera has a mass of {G} g. Calculate its weight on {body}, where g = {g} N/kg.", 0.6, 600, 0, 1.8, 1),
        ("A rock sample has a mass of {G} g. Calculate its weight on {body}, where g = {g} N/kg.", 0.15, 150, 0, 1.4, 1),
        ("An astronaut weighs {We} N on Earth, where g = 10 N/kg. Calculate the astronaut's weight on {body}, where g = {g} N/kg.", 75, 750, 750, 1.6, 2),
        ("A rover weighs {We} N on Earth, where g = 10 N/kg. Calculate the rover's weight on {body}, where g = {g} N/kg.", 900, 9000, 9000, 3.7, 2),
        ("A probe weighs {We} N on Earth, where g = 10 N/kg. Calculate the probe's weight on {body}, where g = {g} N/kg.", 450, 4500, 4500, 1.4, 2),
        ("A robot weighs {We} N on Earth, where g = 10 N/kg. Calculate the robot's weight on {body}, where g = {g} N/kg.", 60, 600, 600, 3.7, 2),
        ("A lander weighs {We} N on Earth, where g = 10 N/kg. Calculate the lander's weight on {body}, where g = {g} N/kg.", 1200, 12000, 12000, 1.6, 2),
        ("An instrument weighs {We} N on Earth, where g = 10 N/kg. Calculate its weight on {body}, where g = {g} N/kg.", 25, 250, 250, 0.62, 2)]:
    body = {1.6: "the Moon", 3.7: "Mars", 1.4: "Titan (a moon of Saturn)", 8.9: "Venus", 1.3: "Europa (a moon of Jupiter)", 1.8: "Io (a moon of Jupiter)", 0.62: "Pluto"}[g]
    if b == 1 and g == 3.7 and G == 750:
        body = "Mercury"
    if b == 2 and g == 3.7 and G == 600:
        body = "Mercury"
    v.append({"q": q.replace("{body}", body).replace("{g}", str(g)).replace("{G}", _n(G)).replace("{We}", _n(We)),
              "m": m, "G": G, "We": We, "g": g, "answer": _r(m * g), "_b": b})
numeric("S61-03", "P8.3", 1, "{q}", "N", v,
        "Weight = mass × gravitational field strength (W = m × g), with mass in kg. Use the value of g for the place the object is: the mass is the same everywhere.",
        ["weight", "mass", "gravitational field strength"],
        wrong_from=["m/g", "g/m", "m*10", "G*g", "G/g", "We*g", "We/g", "m*(10-g)", "m*g*10"])
_split_by("S61-03", notes=("mass in kg", "mass in g to convert", "mass from the weight on Earth first"), levels=(1, 2, 3))

v = []
for th, W, g, m in [("A rock", 24, 1.6, 15), ("A rover", 666, 3.7, 180), ("A lander", 1120, 1.6, 700), ("A probe", 518, 3.7, 140),
                    ("A robot", 126, 1.4, 90), ("A drill", 54, 1.8, 30), ("A camera", 7.4, 3.7, 2)]:
    body = {1.6: "the Moon", 3.7: "Mars", 1.4: "Titan", 1.8: "Io"}[g]
    if th == "A probe":
        body = "Mercury"
    v.append({"th": th, "W": W, "Ws": _n(W), "g": g, "body": body, "answer": m})
numeric("S61-04", "P8.3", 2, "{th} weighs {Ws} N on the surface of {body}, where g = {g} N/kg. Calculate its mass.", "kg", v,
        "Rearrange weight = mass × g to get mass = weight ÷ g. The mass would be the same on Earth.",
        ["weight", "mass", "gravitational field strength"], wrong_from=["W*g", "g/W", "W/10", "W*10", "W/g/10"])

v = []
for th, m, W, body, g in [("lander", 50, 185, "Mars", 3.7), ("rover", 200, 320, "the Moon", 1.6), ("probe", 150, 1335, "Venus", 8.9),
                          ("robot", 40, 56, "Titan", 1.4), ("sample box", 5.0, 9.0, "Io", 1.8), ("instrument", 12, 44.4, "Mercury", 3.7)]:
    v.append({"th": th, "m": m, "W": W, "ms": _n(m) if m != 5.0 else "5.0", "Ws": _n(W) if W != 9.0 else "9.0", "body": body, "answer": g})
numeric("S61-05", "P8.3", 2, "A {ms} kg {th} weighs {Ws} N on the surface of {body}. Calculate the gravitational field strength there.", "N/kg", v,
        "Rearrange weight = mass × g to get g = weight ÷ mass. The unit is N/kg: newtons of weight for each kilogram of mass.",
        ["gravitational field strength", "weight", "mass"], wrong_from=["m/W", "W*m", "W/m/10", "W-m", "W/(m*10)"])

v = []
for We, Wx, body, g in [(500, 185, "Mars", 3.7), (800, 128, "the Moon", 1.6), (650, 578.5, "Venus", 8.9), (300, 42, "Titan", 1.4),
                        (1200, 444, "Mercury", 3.7), (450, 81, "Io", 1.8)]:
    v.append({"We": We, "Wx": Wx, "Wes": _n(We), "Wxs": _n(Wx), "body": body, "answer": g})
numeric("S61-06", "P8.3", 3, "An object weighs {Wes} N on Earth, where g = 10 N/kg. On {body} the same object weighs {Wxs} N. Calculate the gravitational field strength on {body}.", "N/kg", v,
        "The mass is the same in both places. Mass = weight on Earth ÷ 10. Then g on the other body = its weight there ÷ mass.",
        ["gravitational field strength", "weight", "mass"],
        wrong_from=["Wx/We", "We/Wx", "We/Wx*10", "Wx/(We*10)", "Wx/10", "We/10", "(We-Wx)/(We/10)"])

_C = ["Stays the same", "Gets smaller", "Gets bigger"]
v = [{"body": "the Moon"}, {"body": "Mars"}, {"body": "Mercury"}]
cols("S61-07", "P8.3", 1, "An astronaut travels from the Earth to {body}, where g is smaller. What happens to her mass and her weight? Choose one answer in each column.",
     [("Her mass", [o(_C[0], True), o(_C[1], why="Mass is the amount of matter in her. It doesn't change from place to place: only her weight does."),
                    o(_C[2], why="Mass is the amount of matter in her. It doesn't change from place to place.")]),
      ("Her weight", [o(_C[0], why="Weight = mass × g. Her mass stays the same, but g is smaller, so her weight is smaller."), o(_C[1], True),
                      o(_C[2], why="Weight = mass × g, and g is smaller on {body}, so her weight is smaller.")])],
     "Mass stays the same everywhere. Weight = mass × g, so where g is smaller her weight is smaller.",
     ["mass", "weight", "gravitational field strength"], variants=v)

mcq("S61-08", "P8.3", 3, "Mars has about twice the mass of Mercury, yet g at the surface of each planet is about 3.7 N/kg. What is the best explanation?",
    [o("The surface of Mars is further from its centre.", True),
     o("Mars is further from the Sun than Mercury.", why="Distance from the Sun doesn't set g at a planet's surface. Mars is larger: its surface is further from its centre, which balances its extra mass."),
     o("Mars has two moons and Mercury has none.", why="Moons don't change g at a planet's surface. Mars has a larger radius, so its surface is further from its centre."),
     o("Mars has a thin atmosphere and Mercury has none.", why="An atmosphere doesn't cause gravity. Mars has a larger radius, which balances its greater mass.")],
    "g at a surface depends on the planet's mass and on how far the surface is from its centre. Mars has more mass, but a larger radius, so the two effects cancel and g is about the same.",
    ["gravitational field strength", "mass", "radius"], not_with=["S61-10"])

mcq("S61-09", "P8.3", 3, "Saturn has about 95 times the mass of the Earth, but g at its cloud tops is about 10.4 N/kg, close to the Earth's value. Why isn't g much bigger on Saturn?",
    [o("Its cloud tops are much further from its centre.", True),
     o("It is much further from the Sun than the Earth.", why="Distance from the Sun doesn't set g at a planet's surface. Saturn's radius is about 9 times the Earth's, so its cloud tops are much further from its centre."),
     o("Its rings pull objects away from the planet.", why="The rings have very little mass. Saturn's huge radius keeps g down: its cloud tops are far from its centre."),
     o("Its gas is too spread out to pull on objects.", why="All mass pulls, gas included. g isn't huge because Saturn's cloud tops are far from its centre.")],
    "g depends on mass and on distance from the centre. Saturn has a huge mass, but its radius is about 9 times the Earth's, so at its cloud tops g is only about the same as on Earth.",
    ["gravitational field strength", "mass", "radius"], not_with=["S61-10"])

multi("S61-10", "P8.3", 2, "Which of these affect the gravitational field strength at the surface of a planet? Choose all that apply.",
      [o("The mass of the planet", True),
       o("The radius of the planet", True),
       o("The planet's distance from the Sun", why="Distance from the Sun doesn't set g at a planet's surface. Mercury is closest to the Sun, but g there is no bigger than on Mars."),
       o("The mass of the object being weighed", why="g is the force on each kilogram, so it is the same for every object in that place. The object's mass changes its weight, not g."),
       o("Whether the planet has an atmosphere", why="Air doesn't cause gravity. g depends on the planet's mass and radius."),
       o("How hot the planet's surface is", why="Temperature doesn't change g. g depends on the planet's mass and radius.")],
      "A planet with more mass has a stronger field. The further the surface is from the planet's centre (a larger radius), the weaker the field there.",
      ["gravitational field strength", "mass", "radius"], not_with=["S61-02", "S61-08", "S61-09", "S61-18"])

_U = ["N", "kg", "N/kg", "J"]
cols("S61-11", "P8.3", 1, "What is the unit of each quantity? Choose one answer in each column.",
     [("Weight", [o(_U[0], True), o(_U[1], why="kg is the unit of mass. Weight is a force, measured in newtons (N)."),
                  o(_U[2], why="N/kg is the unit of gravitational field strength. Weight is a force, in N."),
                  o(_U[3], why="J is the unit of energy. Weight is a force, in N.")]),
      ("Mass", [o(_U[0], why="N is the unit of force, such as weight. Mass is in kg."), o(_U[1], True),
                o(_U[2], why="N/kg is the unit of g. Mass is in kg."), o(_U[3], why="J is the unit of energy. Mass is in kg.")]),
      ("Gravitational field strength", [o(_U[0], why="N is the unit of force. g is the force on each kilogram, so its unit is N/kg."),
                                        o(_U[1], why="kg is the unit of mass. g is the force on each kilogram: N/kg."), o(_U[2], True),
                                        o(_U[3], why="J is the unit of energy. g is in N/kg.")])],
     "Weight in N, mass in kg, gravitational field strength in N/kg (newtons per kilogram). W = m × g: N = kg × N/kg.",
     ["weight", "mass", "gravitational field strength"], not_with=["S61-16"])

twotier("S61-12", "P8.3", 3, "The International Space Station orbits about 400 km above the Earth's surface. The Earth's radius is about 6400 km.",
        "How does g at the height of the space station compare with g at the Earth's surface?",
        [o("A little smaller", True),
         o("Zero", why="The Earth's gravity still acts there: it is what keeps the station in orbit. g is a little smaller, about 9 N/kg."),
         o("Exactly the same", why="g gets smaller as you go further from the Earth's centre. At 400 km up it is about 9 N/kg."),
         o("A little larger", why="Going further from the Earth's centre makes g smaller, not larger.")],
        "Why?",
        [o("The station is a little further from the Earth's centre.", True, sup="A little smaller"),
         o("There is no air at that height.", why="Air has nothing to do with gravity. The station is a little further from the Earth's centre, so g is a little smaller.", sup="Zero"),
         o("Gravity only acts on objects touching the ground.", why="Gravity acts at a distance: it keeps the Moon and satellites in orbit.", sup="Zero"),
         o("The Earth's mass is the same wherever you are.", why="The Earth's mass doesn't change, but g also depends on distance from the Earth's centre.", sup="Exactly the same")],
        "g depends on distance from the Earth's centre. 400 km up is only a little further than 6400 km, so g is a little smaller (about 9 N/kg). It is far from zero: gravity keeps the station in orbit.",
        ["gravitational field strength", "orbit"])

twotier("S61-13", "P8.3", 3,
        "Data for the Earth: at 6400 km from the Earth's centre (its surface), g = 10 N/kg. At 12 800 km, g = 2.5 N/kg. At 19 200 km, g = 1.1 N/kg. At 25 600 km, g = 0.63 N/kg. "
        "A student says g is inversely proportional to the distance from the Earth's centre.",
        "Does the data support the student?",
        [o("No", True),
         o("Yes", why="Inversely proportional means doubling the distance halves g. Here doubling the distance (6400 km to 12 800 km) makes g a quarter."),
         o("There is not enough data to tell", why="Two readings are enough to test the idea: 6400 km to 12 800 km doubles the distance, but g falls to a quarter, not a half.")],
        "Why?",
        [o("Doubling the distance makes g a quarter, not a half.", True, sup="No"),
         o("g falls as the distance rises, and that is what inversely proportional means.", why="Inversely proportional means more than 'one goes down as the other goes up': doubling one must halve the other.", sup="Yes"),
         o("g × distance is the same at every distance.", why="Check it: 10 × 6400 = 64 000 but 2.5 × 12 800 = 32 000. The products are not the same.", sup="Yes"),
         o("Four readings are too few to show any pattern.", why="Two pairs of readings are enough to test the idea, and the first two already fail it.", sup="There is not enough data to tell")],
        "If g were inversely proportional to distance, g × distance would be constant. 10 × 6400 = 64 000 and 2.5 × 12 800 = 32 000, so it is not. g falls faster: doubling the distance makes it a quarter.",
        ["gravitational field strength"])

v = [{"which": "smallest", "list": "the Earth 10 N/kg, Venus 8.9 N/kg, Mars 3.7 N/kg, the Moon 1.6 N/kg",
      "k": "The Moon", "a": "The Earth", "b": "Venus", "c": "Mars", "ga": "10", "gb": "8.9", "gc": "3.7", "gk": "1.6"},
     {"which": "greatest", "list": "Jupiter 25 N/kg, Saturn 10.4 N/kg, the Earth 10 N/kg, Uranus 8.7 N/kg",
      "k": "Jupiter", "a": "Saturn", "b": "The Earth", "c": "Uranus", "ga": "10.4", "gb": "10", "gc": "8.7", "gk": "25"},
     {"which": "smallest", "list": "Mercury 3.7 N/kg, Io 1.8 N/kg, the Moon 1.6 N/kg, Titan 1.4 N/kg",
      "k": "Titan", "a": "Mercury", "b": "Io", "c": "The Moon", "ga": "3.7", "gb": "1.8", "gc": "1.6", "gk": "1.4"},
     {"which": "greatest", "list": "Neptune 11 N/kg, the Earth 10 N/kg, Venus 8.9 N/kg, Uranus 8.7 N/kg",
      "k": "Neptune", "a": "The Earth", "b": "Venus", "c": "Uranus", "ga": "10", "gb": "8.9", "gc": "8.7", "gk": "11"}]
mcq("S61-14", "P8.3", 1, "The gravitational field strength at the surface (or cloud tops) of four bodies is: {list}. Where would a 1 kg mass have the {which} weight?",
    [o("{k}", True),
     o("{a}", why="There a 1 kg mass weighs {ga} N. At {k}, g = {gk} N/kg, so 1 kg weighs {gk} N: the {which} weight."),
     o("{b}", why="There a 1 kg mass weighs {gb} N. At {k}, g = {gk} N/kg, so 1 kg weighs {gk} N: the {which} weight."),
     o("{c}", why="There a 1 kg mass weighs {gc} N. At {k}, g = {gk} N/kg, so 1 kg weighs {gk} N: the {which} weight.")],
    "Weight = mass × g, so a 1 kg mass weighs g newtons. The {which} g gives the {which} weight.",
    ["weight", "gravitational field strength"], variants=v)

mcq("S61-15", "P8.3", 2, "In order of distance from the Sun, g at the surface of four planets is: Mercury 3.7 N/kg, Venus 8.9 N/kg, the Earth 10 N/kg, Mars 3.7 N/kg. What does this data show?",
    [o("g does not depend on a planet's distance from the Sun.", True),
     o("g gets smaller the further a planet is from the Sun.", why="Mercury is closest to the Sun but has one of the smallest values. Distance from the Sun is not the pattern."),
     o("g is largest for the planet closest to the Sun.", why="Mercury is closest, but its g (3.7 N/kg) is the joint smallest of the four."),
     o("g is the same for all four rocky planets.", why="The values range from 3.7 N/kg to 10 N/kg, so they are not the same.")],
    "g goes up and then down with distance from the Sun, so it doesn't depend on that distance. It depends on each planet's own mass and radius.",
    ["gravitational field strength"], not_with=["S61-01"])

typed("S61-16", "P8.3", 1, "What is the unit of gravitational field strength? Give it in newtons and kilograms.", "A unit",
      ["N/kg", "newtons per kilogram", "newton per kilogram", "N per kg", "newtons per kg", "N kg^-1", "Nkg-1", "N kg-1", "N/kilogram",
       "N per kilogram", "N/kg.", "newtons for each kilogram"],
      ["N", "newton", "newtons", "kg", "kilogram", "kilograms", "J", "joule", "kg/N", "N/m", "m/s", "J/kg", "N/g", "kg/m3", "g", "N/s"],
      ["N/kg", "n/kg", "N / kg", "newtons per kilogram", "Newtons per kg", "N per kilogram", "Nkg-1", "N kg^-1", "newton per kilogramme"],
      ["N", "newtons", "kg", "J", "kg/N", "N/m", "m/s", "N/s"],
      "Gravitational field strength is the force on each kilogram, so its unit is N/kg. On Earth g = 10 N/kg: each kilogram has a weight of 10 N.",
      ["gravitational field strength"],
      rw={"N": "The newton is the unit of force (such as weight). g is the force on each kilogram: N/kg.",
          "newton": "The newton is the unit of force (such as weight). g is the force on each kilogram: N/kg.",
          "newtons": "The newton is the unit of force (such as weight). g is the force on each kilogram: N/kg.",
          "kg": "The kilogram is the unit of mass. g is the force on each kilogram: N/kg.",
          "kilogram": "The kilogram is the unit of mass. g is the force on each kilogram: N/kg.",
          "kilograms": "The kilogram is the unit of mass. g is the force on each kilogram: N/kg.",
          "J": "The joule is the unit of energy. g is in N/kg.",
          "joule": "The joule is the unit of energy. g is in N/kg.",
          "kg/N": "Upside down: g is newtons per kilogram, N/kg.",
          "N/m": "N/m is the unit of a spring constant. g is in N/kg.",
          "m/s": "m/s is the unit of speed. Give g in newtons and kilograms: N/kg.",
          "J/kg": "g is a force on each kilogram, in N/kg.",
          "N/g": "Per kilogram, not per gram: N/kg.",
          "kg/m3": "kg/m³ is the unit of density. g is in N/kg.",
          "g": "g is the symbol for gravitational field strength. Its unit is N/kg.",
          "N/s": "Per kilogram, not per second: N/kg."},
      not_with=["S61-11"])

v = [{"body": "the Moon", "W": 16}, {"body": "Titan", "W": 14}, {"body": "Io", "W": 18}, {"body": "Callisto", "W": 12}]
for x in v:
    x["answer"] = _r(x["W"] / 10)
numeric("S61-17", "P8.3", 2, "The graph shows how the weight of an object depends on its mass on the surface of {body}. Use the graph to find the gravitational field strength on {body}.", "N/kg", v,
        "g = weight ÷ mass. Read any point on the line, for example the end: weight ÷ mass. This is the gradient of the line.",
        ["gravitational field strength", "weight", "mass"], wrong_from=["10/W", "W", "W*10"],
        graph=dict(kind="line", xlabel="mass in kg", ylabel="weight in N", xmax=10, ymax=20, xstep=1, ystep=2,
                   lines=[dict(pts=[[0, 0], [10, "{W}"]])]))

twotier("S61-18", "P8.3", 3, "Two moons, X and Y, have the same mass. Moon X has a larger radius than moon Y.",
        "At which moon's surface is g larger?",
        [o("Moon Y", True),
         o("Moon X", why="A bigger moon of the same mass has its surface further from its centre, so g there is smaller."),
         o("It is the same at both", why="Equal masses aren't enough: g also depends on how far the surface is from the centre.")],
        "Why?",
        [o("Its surface is closer to its centre.", True, sup="Moon Y"),
         o("A bigger moon always has stronger gravity.", why="Size alone doesn't decide it. With the same mass, the bigger moon has the weaker field at its surface.", sup="Moon X"),
         o("Its larger surface pulls on more of an object.", why="Gravity depends on the moon's mass and how far you are from its centre, not on its surface area.", sup="Moon X"),
         o("Equal masses always give equal g at the surface.", why="g also depends on the distance from the centre to the surface.", sup="It is the same at both")],
        "g at a surface depends on the body's mass and on the distance from its centre. With equal masses, the smaller moon's surface is closer to its centre, so g there is larger.",
        ["gravitational field strength", "mass", "radius"], not_with=["S61-10"])

mcq("S61-19", "P8.3", 2, "Ganymede and Callisto are moons of Jupiter. Ganymede orbits closer to Jupiter. g at the surface of Ganymede is 1.4 N/kg and at the surface of Callisto 1.2 N/kg. What is the most likely reason for the difference?",
    [o("Ganymede has a greater mass than Callisto.", True),
     o("Ganymede is closer to Jupiter than Callisto.", why="That is true, but Jupiter's pull doesn't set g at a moon's surface. That depends on the moon's own mass and radius."),
     o("Ganymede is closer to the Sun than Callisto.", why="Both moons are about the same distance from the Sun, and distance from the Sun doesn't set g at a moon's surface."),
     o("Ganymede has a thicker atmosphere than Callisto.", why="An atmosphere doesn't cause gravity. g at a surface depends on the moon's own mass and radius.")],
    "g at the surface of a moon depends on its own mass (and radius), not on how far it is from its planet or the Sun. Ganymede has more mass than Callisto.",
    ["gravitational field strength", "mass"])

v = []
for m, g, body in [(50, 1.6, "the Moon"), (80, 3.7, "Mars"), (120, 3.7, "Mercury"), (200, 1.4, "Titan"), (30, 0.62, "Pluto"), (60, 8.9, "Venus")]:
    v.append({"m": m, "g": g, "body": body, "answer": _r(m * (10 - g))})
numeric("S61-20", "P8.3", 2, "A {m} kg robot is taken from the Earth, where g = 10 N/kg, to {body}, where g = {g} N/kg. By how much does its weight decrease?", "N", v,
        "Its mass stays the same. Weight on Earth = m × 10. Weight on {body} = m × {g}. The decrease is the difference: m × (10 − {g}).",
        ["weight", "mass", "gravitational field strength"],
        wrong_from=["m*g", "m*10", "m*(10+g)", "10-g", "m/(10-g)", "m*10/g"])

# ---- Spot the error (Star check) ----
spot("S61-21", "P8.3", 2, "A rover has a mass of 60 kg. On Mars, g = 3.7 N/kg. A student calculates its weight on Mars.",
     ["W = m × g", "= 60 × 10", "= 600 N"], 1,
     [o("= 60 × 3.7", True),
      o("= 60 ÷ 3.7", why="Weight = mass × g: multiply by Mars's g, don't divide."),
      o("= 60 × 6.3", why="6.3 is 10 − 3.7. Use g on Mars itself: 3.7 N/kg."),
      o("= 60 ÷ 6.3", why="Two slips: use Mars's own g (3.7 N/kg), and multiply.")],
     "On Mars, use g on Mars: W = 60 × 3.7 = 222 N. The student used the Earth's value of g.",
     ["weight", "gravitational field strength"], carried=[2])

spot("S61-22", "P8.3", 3, "An astronaut weighs 450 N on Earth, where g = 10 N/kg. On Mars, g = 3.7 N/kg. A student calculates her weight on Mars.",
     ["m = W ÷ g", "= 450 ÷ 10", "= 45 kg", "W on Mars = 45 ÷ 3.7", "= 12.2 N"], 3,
     [o("W on Mars = 45 × 3.7", True),
      o("W on Mars = 450 × 3.7", why="450 N is her weight on Earth, not her mass. Use her mass, 45 kg: W = 45 × 3.7."),
      o("W on Mars = 450 ÷ 3.7", why="Use her mass, 45 kg, and multiply: W = m × g."),
      o("W on Mars = 45 × 10", why="That is her weight on Earth again. On Mars use g = 3.7 N/kg.")],
     "Her mass, 45 kg, is the same on Mars. W = m × g = 45 × 3.7 = 166.5 N. Dividing by g gives a mass, not a weight.",
     ["weight", "mass", "gravitational field strength"], carried=[4])

# ---- S61 Spot the error practice set ----
spot("S61-61", "P8.3", 1, "A 20 kg box is on the Moon, where g = 1.6 N/kg. A student calculates its weight.",
     ["W = m × g", "= 20 × 1.6", "= 32 kg"], 2,
     [o("= 32 N", True),
      o("= 32 N/kg", why="N/kg is the unit of g. Weight is a force, in newtons."),
      o("= 3.2 N", why="20 × 1.6 = 32, not 3.2."),
      o("= 3.2 N/kg", why="Two slips: 20 × 1.6 = 32, and weight is a force, in newtons (N/kg is the unit of g).")],
     "Lines 1 and 2 are right: 20 × 1.6 = 32. Weight is a force, so its unit is the newton: 32 N. kg is the unit of mass.",
     ["weight", "mass"], practice=True)

spot("S61-62", "P8.3", 2, "A 12 kg instrument weighs 44.4 N on Mercury. A student calculates g on Mercury.",
     ["g = m ÷ W", "= 12 ÷ 44.4", "= 0.27 N/kg"], 0,
     [o("g = W ÷ m", True),
      o("g = W × m", why="W = m × g, so g = W ÷ m: divide the weight by the mass."),
      o("g = W − m", why="W = m × g, so g = W ÷ m: divide, don't subtract."),
      o("g = W ÷ (m × 10)", why="The 10 N/kg is the Earth's g and has no place here. g = W ÷ m.")],
     "W = m × g, so g = W ÷ m = 44.4 ÷ 12 = 3.7 N/kg. The student divided the wrong way round.",
     ["gravitational field strength", "weight", "mass"], carried=[1, 2], practice=True)

spot("S61-63", "P8.3", 1, "A student explains what happens to an astronaut on the Moon.",
     ["The Moon's mass is much smaller than the Earth's.", "So g at the Moon's surface is smaller.",
      "So the astronaut's weight is smaller on the Moon.", "Her mass is smaller on the Moon too."], 3,
     [o("Her mass is the same on the Moon.", True),
      o("Her mass is larger on the Moon.", why="Mass is the amount of matter in her. It doesn't change from place to place."),
      o("Her mass is zero on the Moon.", why="She still has the same amount of matter in her. Her mass is the same as on Earth."),
      o("Her mass is smaller, but her weight is the same.", why="It is the other way round: her mass stays the same and her weight is smaller.")],
     "Mass is the amount of matter in an object, so it is the same everywhere. Only weight changes, because weight = mass × g.",
     ["mass", "weight"], practice=True)

spot("S61-64", "P8.3", 2, "A student explains why a rover weighs less on Mars.",
     ["On Mars g = 3.7 N/kg, and on Earth g = 10 N/kg.", "This is because Mars is further from the Sun than the Earth.",
      "So the rover weighs less on Mars than on Earth.", "Its mass is the same on both planets."], 1,
     [o("This is because Mars has a smaller mass than the Earth.", True),
      o("This is because Mars has a hotter core than the Earth.", why="Temperature doesn't set g, and Mars's core is in fact cooler. g depends on the planet's mass and radius."),
      o("This is because Mars is closer to the Sun than the Earth.", why="Mars is further from the Sun, and anyway distance from the Sun doesn't set g at a planet's surface."),
      o("This is because Mars has a thinner atmosphere than the Earth.", why="An atmosphere doesn't cause gravity. g depends on the planet's mass and radius.")],
     "g at a planet's surface depends on the planet's own mass (and radius). Mars has about a tenth of the Earth's mass. Linking g to distance from the Sun is a common exam mistake.",
     ["gravitational field strength", "mass"], practice=True)


# =====================================================================
# S62 Orbits (P8.4: gravitational force causes moons to orbit planets, planets to orbit the Sun, artificial satellites
# to orbit the Earth and comets to orbit the Sun; P8.5: differences in the orbits of comets, moons and planets)
# =====================================================================

typed("S62-01", "P8.4", 1, "Name the force that keeps the Moon in its orbit around the Earth.", "One to three words",
      ["gravitational force", "gravity", "gravitational pull", "gravitational attraction", "force of gravity", "weight", "pull of gravity",
       "the earth's gravitational pull", "earth's gravity", "gravitational force of the earth", "the earth's pull", "pull of the earth",
       "gravitational", "gravity force", "the force of gravity from the earth", "earth's gravitational force", "gravitational force from the earth"],
      ["gravitational field strength", "gravitational potential", "gravitational potential energy", "gpe", "g", "centripetal force", "centripetal",
       "centrifugal force", "magnetism", "magnetic force", "friction", "momentum", "inertia", "thrust", "tension", "air resistance",
       "upthrust", "mass", "electrostatic force", "reaction force", "speed", "field strength", "magnetic attraction"],
      ["gravity", "Gravitational force.", "gravitational pull", "the Earth's gravity", "gravitational attraction", "force of gravity", "weight",
       "the gravitational pull of the earth", "gravatational force", "gravitational forse", "gravitational force (gravity)", "the Earth's pull on the Moon",
       "Earth's gravitational pull", "gravitational force towards the earth"],
      ["gravitational field strength", "gravitational potential energy", "GPE", "centripetal force", "centrifugal force", "magnetism", "friction",
       "momentum", "not gravity", "the gravitational field strength of the earth", "mass", "magnetic force"],
      "The Earth's gravitational force on the Moon keeps it in orbit. The same kind of force keeps planets, comets and artificial satellites in their orbits.",
      ["gravitational force", "orbit"],
      rw={"gravitational field strength": "Gravitational field strength (g) is the force on each kilogram, not the force itself. Name the force: gravitational force (gravity).",
          "gravitational potential": "That isn't a force. Name the force: gravitational force (gravity).",
          "gravitational potential energy": "That is an energy store, not a force. Name the force: gravitational force (gravity).",
          "gpe": "GPE is an energy store, not a force. Name the force: gravitational force (gravity).",
          "g": "g is the gravitational field strength. Name the force: gravitational force (gravity).",
          "field strength": "Field strength is the force on each kilogram. Name the force: gravitational force (gravity).",
          "centripetal force": "'Centripetal' only says the force points to the centre. Name the force that does it: gravitational force.",
          "centripetal": "'Centripetal' only says the force points to the centre. Name the force that does it: gravitational force.",
          "centrifugal force": "No outward force keeps the Moon in orbit. The Earth's gravitational force pulls it towards the Earth.",
          "magnetism": "Magnetic forces don't hold the Moon in orbit. The force is gravitational.",
          "magnetic force": "Magnetic forces don't hold the Moon in orbit. The force is gravitational.",
          "magnetic attraction": "Magnetic forces don't hold the Moon in orbit. The force is gravitational.",
          "friction": "There is no friction in space to hold the Moon. The force is gravitational.",
          "momentum": "Momentum isn't a force. The Earth's gravitational force keeps the Moon in orbit.",
          "inertia": "Inertia isn't a force. The Earth's gravitational force keeps the Moon in orbit.",
          "thrust": "Nothing pushes the Moon along. The Earth's gravitational force keeps it in orbit.",
          "tension": "There is no string! The Earth's gravitational force keeps the Moon in orbit.",
          "air resistance": "There is no air in space. The force is gravitational.",
          "upthrust": "Upthrust needs a fluid. The force is gravitational.",
          "mass": "Mass isn't a force. The force is gravitational.",
          "electrostatic force": "The Moon and the Earth are not held by charges. The force is gravitational.",
          "reaction force": "The Moon isn't touching anything. The force is gravitational.",
          "speed": "Speed isn't a force. The force is gravitational."},
      accept_if=[["gravity"], ["gravitational", "force"], ["gravitational", "pull"], ["gravitational", "attraction"], ["weight"], ["pull", "earth"], ["earths", "pull"]],
      reject_words=["field", "strength", "potential", "energy", "centripetal", "centrifugal", "magnetic", "not", "store", "gpe"],
      not_with=["S62-06", "S62-26", "S62-23"])

v = [{"S": "Titan", "s": "Titan", "big": "Saturn", "pre": "Titan is a moon of Saturn."},
     {"S": "The International Space Station", "s": "the station", "big": "the Earth", "pre": "The International Space Station orbits the Earth."},
     {"S": "The Earth", "s": "the Earth", "big": "the Sun", "pre": "The Earth orbits the Sun."},
     {"S": "A comet", "s": "the comet", "big": "the Sun", "pre": "A comet orbits the Sun."}]
mcq("S62-02", "P8.4", 1, "{pre} In which direction does the gravitational force on {s} act?",
    [o("Towards {big}", True),
     o("Away from {big}", why="Gravity is a pull: the force on {s} points towards {big}."),
     o("In the direction {s} is moving", why="The force isn't along the path. It pulls towards {big}, which keeps bending the path into an orbit."),
     o("Opposite to the direction {s} is moving", why="The force isn't along the path. It pulls towards {big}.")],
    "The gravitational force on an orbiting object always pulls it towards the body it orbits. This pull keeps changing its direction, so it moves in an orbit.",
    ["gravitational force", "orbit"], variants=v, not_with=["S62-10", "S62-08"])

_O = ["The Sun", "A planet", "A moon"]
cols("S62-03", "P8.4", 1, "What does each object orbit? Choose one answer in each column.",
     [("A moon", [o(_O[0], why="Moons orbit planets. For example, the Moon orbits the Earth and Titan orbits Saturn."), o(_O[1], True),
                  o(_O[2], why="Moons orbit planets. For example, the Moon orbits the Earth.")]),
      ("A planet", [o(_O[0], True), o(_O[1], why="Planets orbit the Sun (a star), not other planets."),
                    o(_O[2], why="It is the other way round: moons orbit planets, and planets orbit the Sun.")]),
      ("A comet", [o(_O[0], True), o(_O[1], why="Comets orbit the Sun, not planets. Their orbits are very elliptical."),
                   o(_O[2], why="Comets orbit the Sun, not moons.")])],
     "Moons orbit planets. Planets and comets orbit the Sun. Artificial satellites orbit the Earth. In every case gravitational force keeps the object in orbit.",
     ["orbit", "moon", "planet", "comet"], not_with=["S62-05", "S62-17", "S62-23"])

multi("S62-04", "P8.4", 1, "Which of these orbit the Earth? Choose all that apply.",
      [o("The Moon", True), o("The International Space Station", True), o("A weather satellite", True),
       o("Halley's Comet", why="Comets orbit the Sun, not the Earth."),
       o("Mars", why="Mars is a planet: it orbits the Sun."),
       o("The Sun", why="The Earth orbits the Sun, not the other way round.")],
      "The Moon (a natural satellite) and artificial satellites, such as the ISS and weather satellites, orbit the Earth. Comets and planets orbit the Sun.",
      ["orbit", "artificial satellite"], not_with=["S62-05", "S62-09"])

multi("S62-05", "P8.4", 2, "Which of these are in orbit around the Sun, not around a planet? Choose all that apply.",
      [o("Mars", True), o("Halley's Comet", True), o("Jupiter", True),
       o("The Moon", why="The Moon orbits the Earth, a planet."),
       o("The International Space Station", why="The ISS is an artificial satellite: it orbits the Earth."),
       o("A GPS satellite", why="GPS satellites are artificial satellites: they orbit the Earth.")],
      "Planets (such as Mars and Jupiter) and comets (such as Halley's Comet) orbit the Sun. Moons and artificial satellites orbit planets.",
      ["orbit", "planet", "comet"], not_with=["S62-04", "S62-03", "S62-09"])

v = [{"big": "the Sun", "s": "the Earth", "pre": "the Earth in its orbit around the Sun"},
     {"big": "the Earth", "s": "the Moon", "pre": "the Moon in its orbit around the Earth"},
     {"big": "the Earth", "s": "the satellite", "pre": "an artificial satellite in its orbit around the Earth"},
     {"big": "the Sun", "s": "the comet", "pre": "a comet in its orbit around the Sun"}]
mcq("S62-06", "P8.4", 1, "What keeps {pre}?",
    [o("The gravitational force of {big} on {s}", True),
     o("The gravitational field strength of {s}", why="Field strength (g) is the force on each kilogram, not the force itself. The orbit is caused by the gravitational force of {big} on {s}."),
     o("The gravitational potential energy of {s}", why="That is an energy store, not a force. The gravitational force of {big} on {s} keeps it in orbit."),
     o("The magnetic field strength of {big}", why="Magnetism doesn't hold objects in orbit. The gravitational force of {big} on {s} does.")],
    "Gravitational force keeps moons, planets, comets and artificial satellites in orbit. Name the force: gravitational force (gravity), not field strength or potential energy.",
    ["gravitational force", "orbit"], variants=v, not_with=["S62-01", "S62-26"])

v = [{"S": "the Moon", "big": "the Earth"}, {"S": "the Earth", "big": "the Sun"}, {"S": "the International Space Station", "big": "the Earth"}]
twotier("S62-07", "P8.4", 3, "Imagine that every gravitational force on {S} suddenly stopped acting.",
        "What would {S} do next?",
        [o("Move off in a straight line", True),
         o("Keep moving in the same orbit", why="With no force pulling it towards {big}, nothing would keep changing its direction, so it would leave the orbit."),
         o("Fall straight towards {big}", why="Falling towards {big} needs a force towards {big}: that is the gravitational force that has stopped."),
         o("Slow down and stop", why="With no force on it at all, it would keep moving at the same speed.")],
        "Why?",
        [o("Its direction changes only while a force pulls on it.", True, sup="Move off in a straight line"),
         o("Once an object moves in a circle, it keeps moving in a circle.", why="Moving in a circle needs a force towards the centre all the time. Without it, the path is a straight line.", sup="Keep moving in the same orbit"),
         o("Without gravity nothing would hold it up, so it would drop.", why="Dropping towards {big} is caused by gravity. With no force at all, it keeps going in a straight line.", sup="Fall straight towards {big}"),
         o("A force is needed to keep anything moving.", why="An object keeps moving at a steady speed in a straight line unless a resultant force acts on it.", sup="Slow down and stop")],
        "In an orbit, the gravitational force towards {big} keeps changing the direction of {S}. Take away the force and it would carry on in a straight line at a steady speed.",
        ["gravitational force", "orbit"], variants=v)

v = [{"sat": "The International Space Station"}, {"sat": "A GPS satellite"}]
twotier("S62-08", "P8.4", 3, "{sat} moves around the Earth in a circular orbit at a constant speed.",
        "Is there a resultant force on it?",
        [o("Yes, towards the Earth's centre", True),
         o("Yes, in the direction it is moving", why="No forward force is needed to keep it moving. The resultant force is gravity, towards the Earth's centre."),
         o("No, the forces on it are balanced", why="If the forces were balanced it would move in a straight line. Its direction keeps changing, so there is a resultant force.")],
        "Why?",
        [o("Its direction keeps changing, so its velocity keeps changing.", True, sup="Yes, towards the Earth's centre"),
         o("It needs a forward force to keep it moving.", why="A moving object keeps moving without a forward force. The force on it is gravity, towards the Earth.", sup="Yes, in the direction it is moving"),
         o("Its speed is constant, so its motion is not changing.", why="Its speed is constant but its direction changes all the time, so its velocity changes.", sup="No, the forces on it are balanced"),
         o("Gravity is balanced by an outward force from its motion.", why="There is no outward force. The only force is gravity, towards the Earth's centre.", sup="No, the forces on it are balanced")],
        "The satellite's direction changes all the time, so its velocity changes and there must be a resultant force. That force is the Earth's gravitational pull, towards the Earth's centre.",
        ["gravitational force", "orbit", "artificial satellite"], variants=v, not_with=["S62-02", "S62-10"])

typed("S62-09", "P8.4", 1, "Name one object, natural or made by people, that orbits the Earth.", "One to four words",
      ["Moon", "the Moon", "satellite", "artificial satellite", "a satellite", "ISS", "International Space Station", "space station",
       "Hubble", "Hubble Space Telescope", "GPS satellite", "weather satellite", "communications satellite", "space debris", "space junk",
       "rocket debris", "Tiangong", "Starlink satellite", "GPS", "Starlink", "natural satellite", "geostationary satellite", "TV satellite", "spy satellite"],
      ["comet", "asteroid", "sun", "mars", "venus", "jupiter", "planet", "star", "meteor", "meteorite", "halleys comet", "rocket", "galaxy", "moons of jupiter", "titan"],
      ["the Moon", "Moon", "a satellite", "satelite", "ISS", "the international space station", "Hubble telescope", "a GPS satellite", "weather satellites",
       "space junk", "the moon (a natural satellite)", "an artificial satellite", "sattelite", "a communications satellite"],
      ["comet", "an asteroid", "the Sun", "Mars", "a planet", "a star", "meteor", "Halley's comet", "rocket", "Titan"],
      "The Moon (a natural satellite) and artificial satellites such as the ISS orbit the Earth. Comets and planets orbit the Sun.",
      ["orbit", "artificial satellite", "moon"],
      rw={"comet": "Comets orbit the Sun, not the Earth.",
          "halleys comet": "Comets orbit the Sun, not the Earth.",
          "asteroid": "Asteroids orbit the Sun. Name something that orbits the Earth, such as the Moon or a satellite.",
          "sun": "The Earth orbits the Sun, not the other way round.",
          "mars": "Mars is a planet: it orbits the Sun.",
          "venus": "Venus is a planet: it orbits the Sun.",
          "jupiter": "Jupiter is a planet: it orbits the Sun.",
          "planet": "Planets orbit the Sun.",
          "star": "Stars don't orbit the Earth. Name something that does, such as the Moon or a satellite.",
          "meteor": "A meteor is a streak of light from a rock burning up in the air. It doesn't orbit the Earth.",
          "meteorite": "A meteorite is a rock that has reached the ground. It doesn't orbit the Earth.",
          "rocket": "A rocket launches objects into orbit. Name something that stays in orbit, such as a satellite.",
          "galaxy": "The Earth is inside a galaxy, the Milky Way. Name something that orbits the Earth, such as the Moon.",
          "moons of jupiter": "Those moons orbit Jupiter. The Earth's moon is the Moon.",
          "titan": "Titan is a moon of Saturn. The Earth's moon is the Moon."},
      accept_if=[["satellite"], ["moon"], ["space", "station"], ["debris"], ["junk"], ["hubble"]],
      reject_words=["not", "jupiter", "saturn", "mars", "comet", "asteroid", "sun"],
      not_with=["S62-04", "S62-05"])

v = [{"s": "the International Space Station", "big": "the Earth", "pre": "The International Space Station"},
     {"s": "the Moon", "big": "the Earth", "pre": "The Moon"},
     {"s": "the satellite", "big": "the Earth", "pre": "A weather satellite"}]
mcq("S62-10", "P8.4", 2, "{pre} moves in an almost circular orbit around {big}. Which statement about the gravitational force on it is correct?",
    [o("It acts towards {big} and keeps changing the direction of {s}.", True),
     o("It acts towards {big} and keeps slowing {s} down.", why="In an almost circular orbit the force is at right angles to the motion, so it changes the direction, not the speed."),
     o("It acts along the orbit and keeps changing the direction of {s}.", why="The force acts towards {big}, not along the path. That is why it bends the path into an orbit."),
     o("It acts along the orbit and keeps slowing {s} down.", why="The force acts towards {big}, and in an almost circular orbit it changes the direction, not the speed.")],
    "Gravitational force pulls an orbiting object towards the body it orbits. In an almost circular orbit this changes its direction all the time but not its speed.",
    ["gravitational force", "orbit"], variants=v, not_with=["S62-02", "S62-08"])

_SH = ["Very elliptical", "Almost circular", "Exactly circular"]
_SU = ["Near one end of the orbit", "At the centre of the orbit", "Outside the orbit"]
v = [{"c": "Halley's Comet"}, {"c": "Comet Encke"}, {"c": "Comet Hale-Bopp"}]
cols("S62-12", "P8.5", 1, "Describe the orbit of {c}. Choose one answer in each column.",
     [("Shape of its orbit", [o(_SH[0], True), o(_SH[1], why="Planets and moons have almost circular orbits. A comet's orbit is very elliptical: a long, stretched oval."),
                              o(_SH[2], why="A comet's orbit is far from circular. It is very elliptical.")]),
      ("Where the Sun is", [o(_SU[0], True), o(_SU[1], why="The Sun is not at the centre of a comet's orbit. It is near one end, so the comet's distance from the Sun changes a lot."),
                            o(_SU[2], why="The comet goes around the Sun, so the Sun is inside the orbit, near one end.")])],
     "A comet's orbit is very elliptical, with the Sun near one end (not at the centre). So the comet comes very close to the Sun, then travels far away from it.",
     ["comet", "elliptical", "orbit"], variants=v, not_with=["S62-16", "S62-17", "S62-22", "S62-15"])

v = [{"c": "Halley's Comet", "w": "fastest", "k": "Where it is closest to the Sun", "n": "Where it is furthest from the Sun",
      "nw": "That is where it is slowest. A comet speeds up as it falls towards the Sun, so it is fastest at its closest point."},
     {"c": "Comet Encke", "w": "slowest", "k": "Where it is furthest from the Sun", "n": "Where it is closest to the Sun",
      "nw": "That is where it is fastest. A comet slows down as it moves away from the Sun, so it is slowest at its furthest point."},
     {"c": "Comet Hale-Bopp", "w": "fastest", "k": "Where it is closest to the Sun", "n": "Where it is furthest from the Sun",
      "nw": "That is where it is slowest. A comet speeds up as it falls towards the Sun, so it is fastest at its closest point."},
     {"c": "Halley's Comet", "w": "slowest", "k": "Where it is furthest from the Sun", "n": "Where it is closest to the Sun",
      "nw": "That is where it is fastest. A comet slows down as it moves away from the Sun, so it is slowest at its furthest point."}]
mcq("S62-13", "P8.5", 1, "Where in its orbit does {c} move {w}?",
    [o("{k}", True),
     o("{n}", why="{nw}"),
     o("Halfway between its closest and furthest points", why="A comet's speed keeps changing as its distance from the Sun changes. It is fastest at its closest point and slowest at its furthest."),
     o("Its speed is the same all the way round", why="A comet's speed changes a lot: it is fastest closest to the Sun and slowest furthest away.")],
    "A comet speeds up as it moves towards the Sun and slows down as it moves away. It is fastest at its closest point and slowest at its furthest point.",
    ["comet", "orbit", "speed"], variants=v, not_with=["S62-14", "S62-20"])

v = [{"c": "Halley's Comet"}, {"c": "Comet Encke"}, {"c": "a comet"}]
twotier("S62-14", "P8.5", 2, "{c} is at the point in its orbit furthest from the Sun. It starts to move back towards the Sun.",
        "What happens to its speed as it moves towards the Sun?",
        [o("It increases", True),
         o("It decreases", why="The Sun's pull speeds the comet up as it moves closer. It is fastest at its closest point."),
         o("It stays the same", why="A comet's speed changes a lot around its orbit: it speeds up on the way in towards the Sun.")],
        "Why?",
        [o("The Sun's gravitational pull speeds it up as it falls inwards.", True, sup="It increases"),
         o("The Sun's gravitational pull gets weaker as it gets closer.", why="The pull gets stronger as the comet gets closer to the Sun, not weaker.", sup="It decreases"),
         o("The Sun's gravitational pull slows anything moving towards it.", why="A pull towards the Sun speeds up anything moving towards the Sun, like a ball falling to the ground.", sup="It decreases"),
         o("No force acts along its path, so its speed can't change.", why="On a very elliptical orbit, part of the Sun's pull is along the comet's path, so its speed changes.", sup="It stays the same")],
        "As a comet falls in towards the Sun, the Sun's gravitational pull speeds it up. It moves fastest when closest to the Sun, then slows down as it moves away.",
        ["comet", "speed", "gravitational force"], variants=v, not_with=["S62-13", "S62-20", "S62-21"])

multi("S62-15", "P8.5", 2, "Compared with a planet's orbit, what is different about a comet's orbit? Choose all that apply.",
      [o("It is much more elliptical.", True),
       o("Its speed changes much more.", True),
       o("Its distance changes much more.", True),
       o("It goes around a planet, not the Sun.", why="Comets orbit the Sun, just like planets. It is moons that orbit planets."),
       o("The Sun is at the centre of its orbit.", why="The Sun is near one end of a comet's orbit, not at the centre."),
       o("No gravitational force acts on it far from the Sun.", why="The Sun's pull is weaker far away, but it never stops. It is what brings the comet back.")],
      "A planet's orbit is almost circular, so its distance and speed hardly change. A comet's orbit is very elliptical: its distance from the Sun and its speed change a lot.",
      ["comet", "planet", "elliptical", "orbit"], not_with=["S62-12", "S62-16", "S62-21", "S62-22"])

typed("S62-16", "P8.5", 1, "Planets have almost circular orbits. What word describes the shape of a comet's orbit?", "One or two words",
      ["elliptical", "ellipse", "very elliptical", "highly elliptical", "oval", "eccentric", "highly eccentric", "elliptic", "an ellipse",
       "elongated ellipse", "stretched oval", "long oval", "elongated", "very eccentric", "oval shaped", "egg shaped", "elliptical orbit", "squashed circle"],
      ["circular", "circle", "round", "spiral", "straight", "straight line", "parabolic", "hyperbolic", "square", "irregular", "figure of eight", "curved",
       "almost circular", "triangle", "rectangle", "zigzag"],
      ["elliptical", "Elliptical.", "eliptical", "elliptcal", "ellipse", "an ellipse", "very elliptical", "oval", "it is elliptical", "highly elliptical (oval)",
       "an elongated ellipse", "eccentric"],
      ["circular", "a circle", "round", "spiral", "straight line", "almost circular", "curved"],
      "A comet's orbit is very elliptical: a long, stretched oval (an ellipse) with the Sun near one end. Planets' orbits are almost circular.",
      ["elliptical", "comet", "orbit"],
      rw={"circular": "Planets' orbits are almost circular. A comet's orbit is very elliptical.",
          "circle": "Planets' orbits are almost circles. A comet's orbit is a long, stretched oval: an ellipse.",
          "round": "A comet's orbit is a long, stretched oval: very elliptical.",
          "spiral": "A comet keeps going round the same path. Its orbit is very elliptical.",
          "straight": "An orbit is a closed loop. A comet's is very elliptical.",
          "straight line": "An orbit is a closed loop. A comet's is very elliptical.",
          "parabolic": "Some comets pass the Sun only once on paths close to that, but the orbit of a comet that keeps returning is elliptical.",
          "hyperbolic": "Some comets pass the Sun only once on paths like that, but the orbit of a comet that keeps returning is elliptical.",
          "square": "An orbit has no corners. A comet's is very elliptical.",
          "irregular": "A comet's orbit has a regular shape: very elliptical.",
          "figure of eight": "A comet goes round the Sun in a very elliptical orbit.",
          "curved": "Every orbit is curved. Name the shape: elliptical.",
          "almost circular": "That describes a planet's orbit. A comet's is very elliptical.",
          "triangle": "An orbit has no corners. A comet's is very elliptical.",
          "rectangle": "An orbit has no corners. A comet's is very elliptical.",
          "zigzag": "An orbit is a smooth closed loop. A comet's is very elliptical."},
      accept_if=[["ellipse"], ["elliptical"], ["oval"], ["eccentric"]],
      reject_words=["not", "circular", "circle"],
      not_with=["S62-12", "S62-15", "S62-17", "S62-22", "S62-23"])

_T = ["A planet", "A comet", "A moon", "A star"]
cols("S62-17", "P8.5", 1, "Which type of object has each orbit? Choose one answer in each column.",
     [("Almost circular, around the Sun", [o(_T[0], True), o(_T[1], why="A comet orbits the Sun, but its orbit is very elliptical."),
                                           o(_T[2], why="A moon orbits a planet, not the Sun."), o(_T[3], why="Stars don't orbit the Sun. Planets do, in almost circular orbits.")]),
      ("Very elliptical, around the Sun", [o(_T[0], why="Planets orbit the Sun in almost circular orbits. A very elliptical orbit is a comet's."), o(_T[1], True),
                                           o(_T[2], why="A moon orbits a planet, not the Sun."), o(_T[3], why="Stars don't orbit the Sun. Comets do, in very elliptical orbits.")]),
      ("Almost circular, around a planet", [o(_T[0], why="Planets orbit the Sun, not other planets."), o(_T[1], why="Comets orbit the Sun, in very elliptical orbits."),
                                            o(_T[2], True), o(_T[3], why="Stars don't orbit planets. Moons do.")])],
     "Planets: almost circular orbits around the Sun. Comets: very elliptical orbits around the Sun. Moons: almost circular orbits around planets.",
     ["orbit", "planet", "comet", "moon"], not_with=["S62-03", "S62-12", "S62-16", "S62-23"])

v = [{"c": "Halley's Comet"}, {"c": "Comet Encke"}, {"c": "Comet Hale-Bopp"}]
mcq("S62-19", "P8.5", 2, "How does the Sun's gravitational force on {c} change around its orbit?",
    [o("It is greatest when the comet is closest to the Sun.", True),
     o("It is greatest when the comet is furthest from the Sun.", why="Gravitational force gets weaker with distance, so it is smallest at the furthest point."),
     o("It is the same all the way round the orbit.", why="That is nearly true for a planet, whose distance hardly changes. A comet's distance from the Sun changes a lot, so the force does too."),
     o("It is zero when the comet is far from the Sun.", why="The pull is weak far from the Sun, but never zero. It is what turns the comet round and brings it back.")],
    "Gravitational force gets weaker with distance. A comet's distance from the Sun changes a lot, so the Sun's pull on it is greatest at its closest point and smallest at its furthest point.",
    ["gravitational force", "comet", "orbit"], variants=v)

v = [{"c": "Halley's Comet"}, {"c": "Comet Encke"}, {"c": "Comet Hale-Bopp"}]
twotier("S62-20", "P8.5", 3, "{c} has a very elliptical orbit around the Sun.",
        "Where does it spend most of its time?",
        [o("Far from the Sun", True),
         o("Close to the Sun", why="It passes close to the Sun quickly, because that is where it moves fastest."),
         o("Equally at every distance", why="Its speed changes around the orbit, so it doesn't spend equal time at every distance.")],
        "Why?",
        [o("It moves slowly when it is far from the Sun.", True, sup="Far from the Sun"),
         o("It moves slowly when it is close to the Sun.", why="It is the other way round: it moves fastest close to the Sun.", sup="Close to the Sun"),
         o("The Sun's strong pull holds it close for longest.", why="The strong pull close to the Sun goes with high speed there, so the comet passes quickly.", sup="Close to the Sun"),
         o("Its speed is the same all the way round.", why="A comet's speed changes a lot: fastest closest to the Sun, slowest furthest away.", sup="Equally at every distance")],
        "A comet moves fastest close to the Sun and slowest far away, so it spends most of each orbit far from the Sun.",
        ["comet", "speed", "orbit"], variants=v, not_with=["S62-13", "S62-14", "S62-21"])

_SP = ["Stays almost the same", "Changes a lot", "Drops to zero at one point"]
v = [{"p": "The Earth", "c": "Halley's Comet"}, {"p": "Venus", "c": "Comet Encke"}]
cols("S62-21", "P8.5", 2, "How does the speed of each object change as it goes around its orbit? Choose one answer in each column.",
     [("{p}", [o(_SP[0], True), o(_SP[1], why="A planet's orbit is almost circular, so its distance from the Sun, and its speed, hardly change."),
               o(_SP[2], why="Planets never stop. Their almost circular orbits keep their speed almost the same.")]),
      ("{c}", [o(_SP[0], why="A comet's orbit is very elliptical: it is much faster close to the Sun than far away."), o(_SP[1], True),
               o(_SP[2], why="A comet slows down far from the Sun but never stops. Its speed changes a lot.")])],
     "Almost circular orbit (planets, moons): speed stays almost the same. Very elliptical orbit (comets): speed changes a lot, fastest closest to the Sun.",
     ["orbit", "speed", "comet", "planet"], variants=v, not_with=["S62-13", "S62-14", "S62-20"])

spot("S62-22", "P8.5", 2, "A student describes a comet's orbit.",
     ["A comet orbits the Sun.", "Its orbit is very elliptical.", "The Sun is at the centre of the orbit.",
      "The comet moves fastest when it is closest to the Sun."], 2,
     [o("The Sun is near one end of the orbit.", True),
      o("The Sun is outside the orbit, near one end.", why="The comet goes around the Sun, so the Sun is inside the orbit."),
      o("The Sun moves along the orbit with the comet.", why="The comet orbits the Sun: the Sun stays inside the orbit, near one end."),
      o("The Sun is at the centre, so the orbit is circular.", why="Line 2 is right: a comet's orbit is very elliptical, with the Sun near one end.")],
     "The Sun is near one end of a comet's very elliptical orbit, not at its centre. Putting the Sun at the centre of the ellipse is a common exam mistake.",
     ["comet", "elliptical", "orbit"], not_with=["S62-12", "S62-15", "S62-16"])

spot("S62-23", "P8.4", 2, "A student explains how gravity causes orbits.",
     ["Gravitational force keeps a moon in orbit around a planet.", "The force on the moon acts towards the planet.",
      "Planets are kept in orbit around the Sun in the same way.", "Comets are kept in orbit around the Earth by its gravity."], 3,
     [o("Comets are kept in orbit around the Sun by its gravity.", True),
      o("Comets are kept in orbit around the Moon by its gravity.", why="Comets orbit the Sun, not the Moon."),
      o("Comets are kept in orbit around the Earth by its magnetism.", why="Comets don't orbit the Earth, and magnetism doesn't cause orbits. The Sun's gravity keeps comets in orbit."),
      o("Comets are kept in orbit around the Sun by its magnetism.", why="Comets do orbit the Sun, but it is the Sun's gravitational force that keeps them in orbit.")],
     "Gravitational force causes every orbit: moons around planets, planets and comets around the Sun, artificial satellites around the Earth. Saying comets orbit the Earth is a common exam mistake.",
     ["orbit", "comet", "gravitational force"], not_with=["S62-01", "S62-03", "S62-16", "S62-17"])

v = [{"p": "the Earth"}, {"p": "Venus"}, {"p": "Neptune"}]
twotier("S62-24", "P8.5", 2, "{P} has an almost circular orbit around the Sun.",
        "How does the Sun's gravitational force on {p} change during one orbit?",
        [o("It stays almost the same", True),
         o("It changes a lot", why="A big change needs a big change in distance from the Sun. {P}'s orbit is almost circular, so the distance hardly changes."),
         o("It is zero for part of the orbit", why="The Sun's pull never stops: it is what keeps {p} in orbit all the way round.")],
        "Why?",
        [o("Its distance from the Sun hardly changes.", True, sup="It stays almost the same"),
         o("Its orbit is very elliptical.", why="Comets have very elliptical orbits. {P}'s orbit is almost circular.", sup="It changes a lot"),
         o("It moves at very different speeds around its orbit.", why="In an almost circular orbit its speed hardly changes. A comet's speed changes a lot.", sup="It changes a lot"),
         o("Gravity only acts when it is closest to the Sun.", why="Gravity acts all the time. It is what keeps {p} in its orbit.", sup="It is zero for part of the orbit")],
        "Gravitational force depends on distance. A planet's almost circular orbit keeps its distance from the Sun nearly constant, so the force hardly changes. For a comet, the force changes a lot.",
        ["gravitational force", "orbit", "planet"], variants=v)
for it in items:
    if it["id"] == "S62-24":
        for vv in it["variants"]:
            vv["P"] = vv["p"][0].upper() + vv["p"][1:]

v = [{"s": "Titan", "big": "Saturn", "B": "Saturn's", "S": "Titan's"}, {"s": "the Moon", "big": "the Earth", "B": "The Earth's", "S": "The Moon's"},
     {"s": "Phobos", "big": "Mars", "B": "Mars's", "S": "Phobos's"}, {"s": "Io", "big": "Jupiter", "B": "Jupiter's", "S": "Io's"}]
for x in v:
    x["s1"] = x["s"][0].upper() + x["s"][1:]
mcq("S62-26", "P8.4", 2, "{s1} is a moon that orbits {big}. Which force keeps {s} in its orbit?",
    [o("{B} gravitational pull on {s}", True),
     o("{S} gravitational pull on {big}", why="That force acts on {big}, not on {s}. The force that keeps {s} in orbit is {big}'s pull on it, towards {big}."),
     o("The Sun's gravitational pull on {s}", why="The Sun keeps {big} and its moons going around the Sun. {s1} orbits {big} because of {big}'s pull on it."),
     o("{B} magnetic pull on {s}", why="Magnetism doesn't hold moons in orbit. It is {big}'s gravitational pull.")],
    "Moons orbit planets because of the planet's gravitational pull on the moon, towards the planet.",
    ["gravitational force", "moon", "orbit"], variants=v, not_with=["S62-01", "S62-06"])

mcq("S62-27", "P8.5", 2, "Halley's Comet takes about 76 years to orbit the Sun once. The Earth takes 1 year. What is the main reason the comet's time period is so much longer?",
    [o("Its orbit takes it much further from the Sun.", True),
     o("It moves faster than the Earth all the way round.", why="Moving faster would make the time shorter, not longer. Far from the Sun the comet moves slowly."),
     o("It orbits the Earth as well as the Sun.", why="Comets orbit the Sun only. Its long, very elliptical path takes it far beyond the planets."),
     o("The Sun's pull on it is always stronger.", why="Far from the Sun the pull on the comet is much weaker. Its long path far from the Sun is what makes the period long.")],
    "A comet's very elliptical orbit carries it far from the Sun, where it moves slowly. The long path and the slow speed far out give a long time period.",
    ["comet", "orbit", "time period"])

_MO = ["Both almost circular", "Both very elliptical"]
cols("S62-28", "P8.5", 2, "Compare the orbit of the Moon with the orbit of the Earth. Choose one answer in each column.",
     [("Shape of both orbits", [o(_MO[0], True), o(_MO[1], why="Moons and planets have almost circular orbits. Very elliptical orbits belong to comets."),
                                o("Moon's circular, Earth's very elliptical", why="The Earth's orbit is almost circular too. Very elliptical orbits belong to comets.")]),
      ("What each one orbits", [o("Moon: the Earth. Earth: the Sun.", True),
                                o("Moon: the Sun. Earth: the Sun.", why="The Moon orbits a planet, the Earth. Moons orbit planets; planets orbit the Sun."),
                                o("Moon: the Sun. Earth: the Moon.", why="It is the other way round: the Moon orbits the Earth, and the Earth orbits the Sun.")])],
     "Moons and planets both have almost circular orbits. The difference is what they orbit: a moon orbits a planet, and a planet orbits the Sun.",
     ["orbit", "moon", "planet"], not_with=["S62-03", "S62-17"])

# ---- S62 Spot the error practice set ----
spot("S62-61", "P8.4", 1, "A student explains how the ISS stays in orbit.",
     ["The ISS orbits the Earth.", "The force keeping it in orbit is the Earth's gravitational field strength.",
      "This force acts towards the centre of the Earth.", "It keeps changing the direction the ISS moves in."], 1,
     [o("The force keeping it in orbit is the Earth's gravitational pull on the ISS.", True),
      o("The force keeping it in orbit is the ISS's gravitational pull on the Earth.", why="That force acts on the Earth. The force on the ISS is the Earth's pull on it."),
      o("The force keeping it in orbit is the Earth's magnetic pull on the ISS.", why="Magnetism doesn't hold satellites in orbit. Gravity does."),
      o("The force keeping it in orbit is the ISS's magnetic pull on the Earth.", why="Two slips: magnetism doesn't hold satellites in orbit, and the force on the ISS is the Earth's pull on it.")],
     "Gravitational field strength (g) is the force on each kilogram, not the force itself. The force is the Earth's gravitational pull (gravity) on the ISS.",
     ["gravitational force", "artificial satellite"], practice=True)

spot("S62-62", "P8.5", 2, "A student compares the orbits of the Earth and a comet.",
     ["Both the Earth and a comet orbit the Sun.", "The Earth's orbit is almost circular.", "A comet's orbit is very elliptical.",
      "So the comet's speed stays the same all the way round."], 3,
     [o("So the comet's speed changes a lot.", True),
      o("So the Earth's speed changes a lot.", why="The Earth's orbit is almost circular, so its speed hardly changes. The line is about the comet."),
      o("So the comet's speed is greatest far from the Sun.", why="A comet is slowest far from the Sun and fastest closest to it."),
      o("So the comet's speed is zero far from the Sun.", why="A comet slows down far from the Sun but never stops.")],
     "On a very elliptical orbit the comet's distance from the Sun changes a lot, and so does its speed: fastest closest to the Sun.",
     ["comet", "speed", "elliptical"], practice=True)

spot("S62-63", "P8.4", 1, "A student explains a comet's orbit.",
     ["A comet is kept in orbit by the gravitational pull of the Earth.", "This pull is strongest when the comet is closest.",
      "So the comet moves fastest there.", "Far away the pull is weaker and the comet moves slowly."], 0,
     [o("A comet is kept in orbit by the gravitational pull of the Sun.", True),
      o("A comet is kept in orbit by the gravitational pull of the Moon.", why="Comets orbit the Sun, not the Moon."),
      o("A comet is kept in orbit by the magnetic pull of the Sun.", why="Comets do orbit the Sun, but the force is gravitational, not magnetic."),
      o("A comet is kept in orbit by the magnetic pull of the Moon.", why="Two slips: comets orbit the Sun, and the force is gravitational.")],
     "Comets orbit the Sun, held by the Sun's gravitational pull. Saying comets orbit the Earth is a common exam mistake.",
     ["comet", "gravitational force"], practice=True)

spot("S62-64", "P8.5", 2, "A student describes a comet moving in towards the Sun from far away.",
     ["The comet moves towards the Sun from far away.", "The Sun's gravitational pull on it gets stronger.",
      "So the comet slows down as it gets closer.", "It is moving slowest as it passes closest to the Sun."], 2,
     [o("So the comet speeds up as it gets closer.", True),
      o("So the comet keeps a steady speed as it gets closer.", why="The Sun's pull speeds the comet up as it moves in, so its speed rises."),
      o("So the comet speeds up as it moves away.", why="Line 3 is about moving closer. Moving in, it speeds up; moving away, it slows down."),
      o("So the comet keeps a steady speed as it moves away.", why="Line 3 is about moving closer, and the comet's speed changes all the time: it speeds up on the way in.")],
     "A comet speeds up as it falls in towards the Sun and is fastest at its closest point. Line 4 is wrong only because of line 3.",
     ["comet", "speed", "gravitational force"], carried=[3], practice=True)


# =====================================================================
# S63 Orbital speed (P8.6: orbital speed = (2 × π × orbital radius) ÷ time period, v = 2πr ÷ T)
# Real orbits, values rounded to 3 s.f. Units: v in m/s, r in m, T in s. 1 day = 86 400 s; 1 year = 365 days (stated).
# =====================================================================
import math

_TS = {"s": 1, "minutes": 60, "hours": 3600, "days": 86400, "years": 365 * 86400}


def _r4(x):
    """π answers stored to 4 significant figures, so the answer shown is tidy and a 3 s.f. answer is always within 0.5%."""
    return float("%.4g" % x)


def _prune(item_id):
    """Drop any wrong_from expression that gives the right answer (within 1%) for some variant of this part:
    e.g. hours × 3600 is the right conversion when the variant's time is in hours."""
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            keep = []
            for ex in it["tests"]["wrong_from"]:
                bad = False
                for vv in it["variants"]:
                    env = {k: x for k, x in vv.items() if isinstance(x, (int, float))}
                    w = eval(ex, {"__builtins__": {}}, env)
                    if abs(w - vv["answer"]) <= 0.01 * abs(vv["answer"]):
                        bad = True
                if not bad:
                    keep.append(ex)
            it["tests"]["wrong_from"] = keep


def _tt(n, u):
    """Time as written: '27.3 days', '86 400 s'."""
    return "%s %s" % (_n(n) if not isinstance(n, str) else n, u)


# ---- S63-01 v = 2πr / T: r in m and T in s / T to convert / r in km and T in days or years ----
v = []
for who, rtxt, R, Rg, tg, tu, b in [
        ("The International Space Station orbits the Earth.", "6.79 × 10⁶ m", 6.79e6, 6.79e6, 5570, "s", 0),
        ("A geostationary satellite orbits the Earth.", "4.22 × 10⁷ m", 4.22e7, 4.22e7, 86400, "s", 0),
        ("A GPS satellite orbits the Earth.", "2.66 × 10⁷ m", 2.66e7, 2.66e7, 43100, "s", 0),
        ("The Moon orbits the Earth.", "3.84 × 10⁸ m", 3.84e8, 3.84e8, "2.36 × 10⁶", "s", 0),
        ("The Earth orbits the Sun.", "1.50 × 10¹¹ m", 1.50e11, 1.50e11, "3.16 × 10⁷", "s", 0),
        ("The Hubble Space Telescope orbits the Earth.", "6.92 × 10⁶ m", 6.92e6, 6.92e6, 5730, "s", 0),
        ("The Moon orbits the Earth.", "3.84 × 10⁸ m", 3.84e8, 3.84e8, 27.3, "days", 1),
        ("A geostationary satellite orbits the Earth.", "4.22 × 10⁷ m", 4.22e7, 4.22e7, "24.0", "hours", 1),
        ("A GPS satellite orbits the Earth.", "2.66 × 10⁷ m", 2.66e7, 2.66e7, "12.0", "hours", 1),
        ("Io, a moon of Jupiter, orbits Jupiter.", "4.22 × 10⁸ m", 4.22e8, 4.22e8, 1.77, "days", 1),
        ("Titan, a moon of Saturn, orbits Saturn.", "1.22 × 10⁹ m", 1.22e9, 1.22e9, 15.9, "days", 1),
        ("Phobos, a moon of Mars, orbits Mars.", "9.38 × 10⁶ m", 9.38e6, 9.38e6, 7.65, "hours", 1),
        ("The International Space Station orbits the Earth.", "6.79 × 10⁶ m", 6.79e6, 6.79e6, 92.7, "minutes", 1),
        ("Mars orbits the Sun.", "2.28 × 10⁸ km", 2.28e11, 2.28e8, 687, "days", 2),
        ("Europa, a moon of Jupiter, orbits Jupiter.", "671 000 km", 6.71e8, 671000, 3.55, "days", 2),
        ("Venus orbits the Sun.", "1.08 × 10⁸ km", 1.08e11, 1.08e8, 225, "days", 2),
        ("Jupiter orbits the Sun.", "7.78 × 10⁸ km", 7.78e11, 7.78e8, 11.9, "years", 2),
        ("Ganymede, a moon of Jupiter, orbits Jupiter.", "1.07 × 10⁶ km", 1.07e9, 1.07e6, 7.15, "days", 2),
        ("Neptune orbits the Sun.", "4.50 × 10⁹ km", 4.50e12, 4.50e9, 165, "years", 2)]:
    Tg = float(str(tg).replace(" × 10⁶", "e6").replace(" × 10⁷", "e7"))
    T = Tg * _TS[tu]
    yr = " Take 1 year = 365 days." if tu == "years" else ""
    v.append({"q": "%s Its orbital radius is %s and its time period is %s.%s" % (who, rtxt, _tt(tg, tu), yr),
              "R": R, "Rg": Rg, "T": T, "Tg": Tg, "answer": _r4(2 * PI * R / T), "_b": b})
numeric("S63-01", "P8.6", 1, "{q} Calculate its orbital speed. Give your answer to 3 significant figures.", "m/s", v,
        "Orbital speed = (2 × π × orbital radius) ÷ time period, with r in m and T in s: km × 1000, minutes × 60, hours × 3600, days × 86 400.",
        ["orbital speed", "orbital radius", "time period"],
        wrong_from=["2*3.141592653589793*R/Tg", "2*3.141592653589793*Rg/T", "2*3.141592653589793*Rg/Tg", "3.141592653589793*R/T", "R/T", "2*R/T",
                    "2*3.141592653589793*T/R", "2*3.141592653589793*R*T", "2*3.141592653589793*R/(Tg*3600)", "2*3.141592653589793*R/(Tg*60)",
                    "2*3.141592653589793*R/T/1000", "2*3.141592653589793*R/(Tg*24)"])
_split_by("S63-01", notes=("r in m and T in s", "time to change to seconds", "km and days or years to convert"), levels=(1, 2, 3))
_prune("S63-01")

# ---- S63-02 T = 2πr / v: m and m/s / km and km/s / answer in days ----
v = []
for who, rtxt, R, Rg, vtxt, vv, vg, b in [
        ("A satellite", "7.00 × 10⁶ m", 7.00e6, 7.00e6, "7550 m/s", 7550, 7550, 0),
        ("The Moon", "3.84 × 10⁸ m", 3.84e8, 3.84e8, "1020 m/s", 1020, 1020, 0),
        ("A GPS satellite", "2.66 × 10⁷ m", 2.66e7, 2.66e7, "3870 m/s", 3870, 3870, 0),
        ("The Hubble Space Telescope", "6.92 × 10⁶ m", 6.92e6, 6.92e6, "7590 m/s", 7590, 7590, 0),
        ("Titan, a moon of Saturn,", "1.22 × 10⁹ m", 1.22e9, 1.22e9, "5570 m/s", 5570, 5570, 0),
        ("Io, a moon of Jupiter,", "4.22 × 10⁸ m", 4.22e8, 4.22e8, "17 300 m/s", 17300, 17300, 0),
        ("A geostationary satellite", "42 200 km", 4.22e7, 42200, "3070 m/s", 3070, 3070, 1),
        ("The Moon", "384 000 km", 3.84e8, 384000, "1020 m/s", 1020, 1020, 1),
        ("The Earth", "1.50 × 10⁸ km", 1.50e11, 1.50e8, "29 800 m/s", 29800, 29800, 1),
        ("Mars", "2.28 × 10⁸ km", 2.28e11, 2.28e8, "24 100 m/s", 24100, 24100, 1),
        ("Europa, a moon of Jupiter,", "671 000 km", 6.71e8, 671000, "13 700 m/s", 13700, 13700, 1),
        ("The International Space Station", "6790 km", 6.79e6, 6790, "7660 m/s", 7660, 7660, 1),
        ("The Moon", "3.84 × 10⁸ m", 3.84e8, 3.84e8, "1020 m/s", 1020, 1020, 2),
        ("Mars", "2.28 × 10¹¹ m", 2.28e11, 2.28e11, "2.41 × 10⁴ m/s", 24100, 24100, 2),
        ("Titan, a moon of Saturn,", "1.22 × 10⁹ m", 1.22e9, 1.22e9, "5570 m/s", 5570, 5570, 2),
        ("Venus", "1.08 × 10¹¹ m", 1.08e11, 1.08e11, "3.50 × 10⁴ m/s", 35000, 35000, 2),
        ("The Earth", "1.50 × 10¹¹ m", 1.50e11, 1.50e11, "2.98 × 10⁴ m/s", 29800, 29800, 2),
        ("Io, a moon of Jupiter,", "4.22 × 10⁸ m", 4.22e8, 4.22e8, "1.73 × 10⁴ m/s", 17300, 17300, 2)]:
    T = 2 * PI * R / vv
    v.append({"who": who, "r": rtxt, "vs": vtxt, "R": R, "Rg": Rg, "v": vv, "vg": vg, "answer": _r4(T / 86400 if b == 2 else T), "_b": b})
numeric("S63-02", "P8.6", 2, "{who} has an orbital radius of {r} and an orbital speed of {vs}. Calculate its time period. Give your answer to 3 significant figures.", "s", v,
        "Rearrange v = 2πr ÷ T to get T = 2πr ÷ v, with r in m and v in m/s: then T is in seconds.",
        ["time period", "orbital speed", "rearranging"],
        wrong_from=["2*3.141592653589793*R*v", "v/(2*3.141592653589793*R)", "R/v", "2*3.141592653589793*Rg/vg", "2*3.141592653589793*Rg/v",
                    "2*3.141592653589793*R/vg", "3.141592653589793*R/v", "2*3.141592653589793*R/v/3600", "2*3.141592653589793*R/v",
                    "2*3.141592653589793*R/v/60"])
_split_by("S63-02", notes=("r in m, v in m/s", "r in km to convert", "answer in days"), levels=(2, 2, 3))
_prune("S63-02")
_set("S63-02a", level=1)
_set("S63-02c", unit={"show": "days"},
     stem="{who} has an orbital radius of {r} and an orbital speed of {vs}. Calculate its time period in days. Give your answer to 3 significant figures.",
     feedback="T = 2πr ÷ v gives the time period in seconds (r in m, v in m/s). One day is 24 × 3600 = 86 400 s, so divide by 86 400 for days.")

# ---- S63-03 r = vT / 2π: T in s / hours or minutes / days ----
v = []
for who, vv, tg, tu, b in [("The Hubble Space Telescope", 7590, 5730, "s", 0), ("Io, a moon of Jupiter,", 17300, 153000, "s", 0),
                           ("A geostationary satellite", 3070, 86400, "s", 0),
                           ("A GPS satellite", 3870, "12.0", "hours", 1), ("The International Space Station", 7660, 92.7, "minutes", 1),
                           ("Phobos, a moon of Mars,", 2140, 7.65, "hours", 1),
                           ("The Moon", 1020, 27.3, "days", 2), ("The Earth", 29800, 365, "days", 2), ("Titan, a moon of Saturn,", 5570, 15.9, "days", 2)]:
    Tg = float(tg)
    T = Tg * _TS[tu]
    v.append({"who": who, "vs": _n(vv), "Ts": _tt(tg, tu), "v": vv, "T": T, "Tg": Tg, "answer": _r4(vv * T / (2 * PI)), "_b": b})
numeric("S63-03", "P8.6", 2, "{who} has an orbital speed of {vs} m/s and a time period of {Ts}. Calculate its orbital radius. Give your answer to 3 significant figures.", "m", v,
        "Rearrange v = 2πr ÷ T to get r = v × T ÷ 2π, with v in m/s and T in s: then r is in metres.",
        ["orbital radius", "orbital speed", "rearranging"],
        wrong_from=["v*T", "v*T*2*3.141592653589793", "2*3.141592653589793*v/T", "v*Tg/(2*3.141592653589793)", "v/(2*3.141592653589793*T)",
                    "v*T/3.141592653589793", "v*T/(4*3.141592653589793)", "2*3.141592653589793*T/v"])
_split_by("S63-03", notes=("time in s", "hours or minutes to convert", "days to convert"), levels=(2, 3, 3))
_prune("S63-03")

v = []
for who, rtxt, R in [("The International Space Station", "6.79 × 10⁶ m", 6.79e6), ("The Moon", "3.84 × 10⁸ m", 3.84e8), ("A GPS satellite", "2.66 × 10⁷ m", 2.66e7),
                     ("The Earth", "1.50 × 10¹¹ m", 1.50e11), ("A geostationary satellite", "4.22 × 10⁷ m", 4.22e7), ("Titan, a moon of Saturn,", "1.22 × 10⁹ m", 1.22e9)]:
    v.append({"who": who, "r": rtxt, "R": R, "answer": _r4(2 * PI * R)})
numeric("S63-04", "P8.6", 1, "{who} has a circular orbit with an orbital radius of {r}. How far does it travel in one complete orbit? Give your answer to 3 significant figures.", "m", v,
        "One orbit is once round the circle: its circumference, 2 × π × r. That is the top of the orbital speed equation.",
        ["orbital radius", "orbit"],
        wrong_from=["2*R", "3.141592653589793*R", "3.141592653589793*R*R", "2*3.141592653589793*R*R", "R"])

v = []
for dtxt, dm, dg, T in [("120 cm", 1.20, 120, "0.80"), ("80.0 cm", 0.80, 80, "0.50"), ("150 cm", 1.50, 150, "1.20"), ("60.0 cm", 0.60, 60, "0.40"),
                        ("90.0 cm", 0.90, 90, "0.75"), ("100 cm", 1.00, 100, "0.60"), ("50.0 cm", 0.50, 50, "0.25")]:
    v.append({"d": dtxt, "Ts": T, "dm": dm, "dg": dg, "T": float(T), "answer": _r4(PI * dm / float(T))})
numeric("S63-05", "P8.6", 2, "A ball on a string is whirled in a horizontal circle of diameter {d}. It goes round once every {Ts} s. Calculate the speed of the ball. Give your answer to 3 significant figures.", "m/s", v,
        "The radius is half the diameter. Speed = 2 × π × r ÷ T, with r in metres (cm ÷ 100).",
        ["orbital speed", "orbital radius", "time period"],
        wrong_from=["2*3.141592653589793*dm/T", "3.141592653589793*dg/T", "2*3.141592653589793*dg/T", "dm/T", "3.141592653589793*dm*T", "3.141592653589793*dm/T/2"])

v = []
for q, tg, tu in [("The Moon's time period is {t}.", 27.3, "days"), ("A GPS satellite's time period is {t}.", "12.0", "hours"),
                  ("The International Space Station's time period is {t}.", 92.7, "minutes"), ("Io's time period is {t}.", 1.77, "days"),
                  ("Jupiter's time period is {t}. Take 1 year = 365 days.", 11.9, "years"), ("Phobos's time period is {t}.", 7.65, "hours")]:
    Tg = float(tg)
    v.append({"q": q.replace("{t}", _tt(tg, tu)), "Tg": Tg, "answer": _r(Tg * _TS[tu])})
numeric("S63-06", "P8.6", 1, "{q} What is this time period in seconds?", "s", v,
        "Change times to seconds before using v = 2πr ÷ T: minutes × 60, hours × 3600, days × 24 × 3600 = 86 400, years × 365 × 86 400.",
        ["time period", "unit conversion"],
        wrong_from=["Tg*60", "Tg*3600", "Tg*86400", "Tg*1440", "Tg*24", "Tg*100", "Tg*365*24", "Tg/60"])

v = []
for who, vk, Th in [("A GPS satellite", 3.87, "12.0"), ("A geostationary satellite", 3.07, "24.0"), ("A Galileo navigation satellite", 3.67, 14.1),
                    ("A GLONASS navigation satellite", 3.95, 11.3), ("A communications satellite", 5.25, "4.80")]:
    T = float(Th) * 3600
    rk = vk * 1000 * T / (2 * PI) / 1000
    v.append({"who": who, "vk": vk, "Th": float(Th), "Ts": Th, "rk": _r(rk), "answer": _r4(rk - 6370)})
numeric("S63-07", "P8.6", 3, "{who} moves at {vk} km/s and takes {Ts} hours to orbit the Earth once. The Earth's radius is 6370 km. Calculate the satellite's height above the Earth's surface. Give your answer to 3 significant figures.", "km", v,
        "r = v × T ÷ 2π gives the orbital radius, measured from the Earth's centre (with v in m/s and T in s, r is in m). The height above the surface is r − the Earth's radius.",
        ["orbital radius", "orbital speed", "rearranging"],
        wrong_from=["rk", "rk+6370", "rk-12740", "vk*Th/(2*3.141592653589793)-6370", "vk*Th*60/(2*3.141592653589793)-6370", "rk*1000-6370"], tol={"rel": 0.01})

v = []
for who, h, tg, tu in [("The International Space Station", 420, 92.8, "minutes"), ("The Hubble Space Telescope", 540, 95.4, "minutes"),
                       ("A weather satellite", 850, 102, "minutes"), ("The Tiangong space station", 390, 92.2, "minutes"),
                       ("A GPS satellite", 20200, "12.0", "hours"), ("A geostationary satellite", 35800, "24.0", "hours")]:
    Tg = float(tg)
    T = Tg * _TS[tu]
    v.append({"who": who, "hs": _n(h), "h": h, "Ts": _tt(tg, tu), "T": T, "Tg": Tg, "answer": _r4(2 * PI * (6370 + h) * 1000 / T)})
numeric("S63-08", "P8.6", 3, "{who} orbits {hs} km above the Earth's surface. Its time period is {Ts}. The Earth's radius is 6370 km. Calculate its orbital speed. Give your answer to 3 significant figures.", "m/s", v,
        "The orbital radius is measured from the Earth's centre: r = 6370 km + height. Change r to m and T to s, then v = 2πr ÷ T.",
        ["orbital speed", "orbital radius", "time period"],
        wrong_from=["2*3.141592653589793*h*1000/T", "2*3.141592653589793*(6370+h)/T", "2*3.141592653589793*(6370+h)*1000/Tg",
                    "2*3.141592653589793*6370*1000/T", "2*3.141592653589793*(6370-h)*1000/T", "3.141592653589793*(6370+h)*1000/T"])

v = []
for who, rtxt, R, vv in [("The International Space Station", "6.79 × 10⁶ m", 6.79e6, 7660), ("The Hubble Space Telescope", "6.92 × 10⁶ m", 6.92e6, 7590),
                         ("The Tiangong space station", "6.76 × 10⁶ m", 6.76e6, 7680), ("A weather satellite", "7.22 × 10⁶ m", 7.22e6, 7430),
                         ("A communications satellite", "1.44 × 10⁷ m", 1.44e7, 5250), ("A GPS satellite", "2.66 × 10⁷ m", 2.66e7, 3870)]:
    v.append({"who": who, "r": rtxt, "R": R, "v": vv, "vs": _n(vv), "answer": _r4(86400 / (2 * PI * R / vv))})
numeric("S63-09", "P8.6", 3, "{who} has an orbital radius of {r} and an orbital speed of {vs} m/s. How many orbits does it make in one day (24 hours)? Give your answer to 3 significant figures.", "orbits", v,
        "First find the time period: T = 2πr ÷ v, in seconds. One day is 86 400 s, so the number of orbits = 86 400 ÷ T.",
        ["time period", "orbital speed", "rearranging"],
        wrong_from=["2*3.141592653589793*R/v/86400", "1440/(2*3.141592653589793*R/v)", "24/(2*3.141592653589793*R/v)",
                    "86400/(3.141592653589793*R/v)", "86400/(R/v)", "3600/(2*3.141592653589793*R/v)"])

mcq("S63-10", "P8.6", 1, "In orbital speed = (2 × π × orbital radius) ÷ time period, what does 2 × π × orbital radius stand for?",
    [o("The distance round the orbit", True),
     o("The area inside the orbit", why="The area of a circle is π × r². 2 × π × r is the distance round the circle: the circumference."),
     o("The time taken for one orbit", why="That is the time period, T, on the bottom of the equation. 2 × π × r is a distance."),
     o("The diameter of the orbit", why="The diameter is 2 × r. 2 × π × r is the distance all the way round: the circumference.")],
    "2 × π × r is the circumference: the distance travelled in one complete orbit. Dividing by the time for one orbit gives the speed.",
    ["orbital speed", "orbital radius", "time period"], not_with=["S63-04"])

_U = ["m/s", "m", "s", "N"]
cols("S63-11", "P8.6", 1, "To use orbital speed = (2 × π × orbital radius) ÷ time period, what unit should each quantity be in? Choose one answer in each column.",
     [("Orbital speed", [o(_U[0], True), o(_U[1], why="m is the unit of distance. Speed is in m/s."), o(_U[2], why="s is the unit of time. Speed is in m/s."),
                         o(_U[3], why="N is the unit of force. Speed is in m/s.")]),
      ("Orbital radius", [o(_U[0], why="m/s is the unit of speed. The radius is a distance, in m."), o(_U[1], True),
                          o(_U[2], why="s is the unit of time. The radius is a distance, in m."), o(_U[3], why="N is the unit of force. The radius is a distance, in m.")]),
      ("Time period", [o(_U[0], why="m/s is the unit of speed. The time period is in s."), o(_U[1], why="m is the unit of distance. The time period is in s."),
                       o(_U[2], True), o(_U[3], why="N is the unit of force. The time period is in s.")])],
     "With r in metres and T in seconds, v comes out in m/s. Change km to m (× 1000) and hours or days to seconds first.",
     ["orbital speed", "orbital radius", "time period"])

cols("S63-12", "P8.6", 2, "v = 2πr ÷ T. Choose the correct rearrangement in each column.",
     [("T =", [o("2πr ÷ v", True), o("v ÷ 2πr", why="That is upside down. Multiply both sides by T, then divide by v: T = 2πr ÷ v."),
               o("2πr × v", why="v = 2πr ÷ T, so T = 2πr ÷ v: divide by v, don't multiply."),
               o("v × r ÷ 2π", why="Multiply both sides by T, then divide by v: T = 2πr ÷ v.")]),
      ("r =", [o("v × T ÷ 2π", True), o("2π ÷ (v × T)", why="That is upside down. Multiply both sides by T, then divide by 2π: r = vT ÷ 2π."),
               o("2π × v × T", why="Divide by 2π, don't multiply: r = vT ÷ 2π."),
               o("v ÷ (2π × T)", why="Multiply both sides by T first: vT = 2πr, so r = vT ÷ 2π.")])],
     "From v = 2πr ÷ T: multiply both sides by T to get vT = 2πr. Then T = 2πr ÷ v, or r = vT ÷ 2π.",
     ["rearranging", "orbital speed"])

twotier("S63-13", "P8.6", 2, "Two moons orbit different planets. Each moon takes 2.0 days to complete one orbit. Moon A's orbital radius is twice moon B's.",
        "How does A's orbital speed compare with B's?",
        [o("Twice B's", True),
         o("Half B's", why="Both take the same time, and A goes twice as far, so A is faster: twice as fast."),
         o("The same as B's", why="Equal time periods don't mean equal speeds. A covers twice the distance in the same time."),
         o("Four times B's", why="v = 2πr ÷ T has r, not r², so doubling r with the same T doubles v.")],
        "Why?",
        [o("It travels twice as far in the same time.", True, sup="Twice B's"),
         o("Equal time periods mean equal speeds.", why="Speed is distance ÷ time. With the same time, the moon going further is faster.", sup="The same as B's"),
         o("A bigger radius means a weaker pull, so it moves more slowly.", why="Here the time periods are equal, so the speed just depends on the distance round the orbit.", sup="Half B's"),
         o("The distance round an orbit depends on r², so it is four times as far.", why="The distance round is 2πr, which doubles when r doubles. (π r² is the area.)", sup="Four times B's")],
        "v = 2πr ÷ T. With the same T, v is proportional to r: twice the radius means twice the distance in the same time, so twice the speed.",
        ["orbital speed", "orbital radius", "time period"])

mcq("S63-14", "P8.6", 3, "Data for four planets: Mercury, orbital radius 5.79 × 10¹⁰ m, orbital speed 47.4 km/s. Venus, 1.08 × 10¹¹ m, 35.0 km/s. "
    "The Earth, 1.50 × 10¹¹ m, 29.8 km/s. Mars, 2.28 × 10¹¹ m, 24.1 km/s. What does this data show?",
    [o("The further a planet is from the Sun, the slower it moves.", True),
     o("Orbital speed is directly proportional to orbital radius.", why="Directly proportional means speed goes up as radius goes up. Here the speed goes down."),
     o("Doubling the orbital radius halves the orbital speed.", why="Check: Mars's radius is about 4 times Mercury's, but its speed is about half, not a quarter. Speed falls, but not in inverse proportion."),
     o("The planet with the largest orbit has the shortest time period.", why="Mars has the largest orbit and the lowest speed, so it takes longest to go round: the longest time period.")],
    "Speed falls as orbital radius rises, but not in proportion. The further planets also have further to go, so their time periods are much longer.",
    ["orbital speed", "orbital radius"])

# ---- S63-15 comet distance-time graph: read the time period ----
def _comet(P, t0, e=0.8):
    a = P ** (2.0 / 3.0) * 0.1496   # semi-major axis in billion km (Kepler's third law, years and AU)
    vv = {"P": P}
    for t in range(81):
        M = 2 * math.pi * ((t - t0) / P)
        E = M
        for _ in range(60):
            E = E - (E - e * math.sin(E) - M) / (1 - e * math.cos(E))
        vv["y%d" % t] = round(a * (1 - e * math.cos(E)), 3)
    vv["answer"] = P
    return vv


v = [_comet(20, 5), _comet(25, 10), _comet(30, 10), _comet(35, 5)]
numeric("S63-15", "P8.6", 2, "The graph shows how a comet's distance from the Sun changes over time. What is the time period of the comet's orbit?", "years", v,
        "The time period is the time for one complete orbit: from one closest approach to the Sun (a low point on the graph) to the next. It is not the length of the time axis.",
        ["time period", "comet"], wrong_from=["80", "P/2", "2*P", "P+5"], tol={"abs": 2},
        graph=dict(kind="line", xlabel="time in years", ylabel="distance from the Sun in billion km", xmax=80, ymax=3, xstep=10, ystep=0.5,
                   lines=[dict(pts=[[t, "{y%d}" % t] for t in range(81)])]))

mcq("S63-16", "P8.6", 3, "The Moon's orbital radius is 3.84 × 10⁸ m and its time period is 27.3 days. A student calculates its orbital speed as 8.84 × 10⁷ m/s. What mistake did the student make?",
    [o("Leaving T in days", True),
     o("Using T in hours", why="27.3 days is 655.2 hours, and 2π × 3.84 × 10⁸ ÷ 655.2 = 3.68 × 10⁶ m/s, not 8.84 × 10⁷ m/s."),
     o("Leaving out 2 × π", why="With T in seconds, leaving out 2π gives 3.84 × 10⁸ ÷ 2 358 720 = 163 m/s, not 8.84 × 10⁷ m/s."),
     o("Using r ÷ 2", why="With T in seconds, half the radius gives about 511 m/s, not 8.84 × 10⁷ m/s.")],
    "2π × 3.84 × 10⁸ ÷ 27.3 = 8.84 × 10⁷: the time was left in days. In seconds, T = 27.3 × 86 400 = 2 358 720 s, so v = 1020 m/s (about 1 km/s).",
    ["orbital speed", "time period", "unit conversion"], not_with=["S63-17"])

spot("S63-17", "P8.6", 2, "The Moon's orbital radius is 3.84 × 10⁸ m and its time period is 27.3 days. A student calculates its orbital speed.",
     ["v = 2 × π × r ÷ T", "= 2 × π × 3.84 × 10⁸ ÷ 27.3", "= 8.84 × 10⁷ m/s"], 1,
     [o("= 2 × π × 3.84 × 10⁸ ÷ 2 358 720", True),
      o("= 2 × π × 3.84 × 10⁸ ÷ 98 280", why="27.3 × 3600 = 98 280 treats each day as an hour. One day is 24 × 3600 = 86 400 s."),
      o("= π × 3.84 × 10⁸ ÷ 2 358 720", why="The time in seconds is right, but the distance round the orbit is 2 × π × r."),
      o("= π × 3.84 × 10⁸ ÷ 98 280", why="Two slips: keep 2 × π, and one day is 86 400 s, so 27.3 days = 2 358 720 s.")],
     "T must be in seconds: 27.3 × 86 400 = 2 358 720 s. v = 2 × π × 3.84 × 10⁸ ÷ 2 358 720 = 1020 m/s. Leaving the time in days is a common exam mistake.",
     ["orbital speed", "time period", "unit conversion"], carried=[2], not_with=["S63-16"])

spot("S63-18", "P8.6", 3, "A GPS satellite moves at 3870 m/s and takes 12.0 hours (43 200 s) to orbit the Earth once. The Earth's radius is 6.37 × 10⁶ m. A student calculates the satellite's height above the Earth's surface.",
     ["r = v × T ÷ (2 × π)", "= 3870 × 43 200 ÷ (2 × π)", "= 2.66 × 10⁷ m", "h = r + R", "= 2.66 × 10⁷ + 6.37 × 10⁶", "= 3.30 × 10⁷ m"], 3,
     [o("h = r − R", True),
      o("h = r", why="r is measured from the Earth's centre. To get the height above the surface, take away the Earth's radius."),
      o("h = R − r", why="That would be negative: r is bigger than R. h = r − R."),
      o("h = r − 2R", why="Take away the radius, not the diameter: the surface is one radius from the centre.")],
     "The orbital radius is measured from the Earth's centre. Height above the surface = r − R = 2.66 × 10⁷ − 6.37 × 10⁶ = 2.02 × 10⁷ m (about 20 200 km).",
     ["orbital radius", "rearranging"], carried=[4, 5])

mcq("S63-19", "P8.6", 2, "Satellite A: orbital radius 7.00 × 10⁶ m, time period 97.2 minutes. Satellite B: 2.66 × 10⁷ m, 12.0 hours. "
    "Satellite C: 4.22 × 10⁷ m, 24.0 hours. The Moon: 3.84 × 10⁸ m, 27.3 days. Which has the greatest orbital speed?",
    [o("Satellite A", True),
     o("Satellite B", why="B: 2π × 2.66 × 10⁷ ÷ 43 200 = 3870 m/s. A: 2π × 7.00 × 10⁶ ÷ 5832 = 7540 m/s is faster."),
     o("Satellite C", why="C: 2π × 4.22 × 10⁷ ÷ 86 400 = 3070 m/s. A: 2π × 7.00 × 10⁶ ÷ 5832 = 7540 m/s is faster."),
     o("The Moon", why="The Moon has the biggest orbit, but it takes 27.3 days: 2π × 3.84 × 10⁸ ÷ 2 358 720 = 1020 m/s, the slowest.")],
    "Work out v = 2πr ÷ T for each, with T in seconds: A 7540 m/s, B 3870 m/s, C 3070 m/s, the Moon 1020 m/s. The biggest orbit isn't the fastest.",
    ["orbital speed", "time period"], not_with=["S63-16", "S63-17"])

multi("S63-20", "P8.6", 2, "A moon's orbit is changed. Which of these changes would give it a greater orbital speed? Choose all that apply.",
      [o("Larger radius, same time period", True),
       o("Same radius, shorter time period", True),
       o("Larger radius, shorter time period", True),
       o("Smaller radius, same time period", why="A smaller orbit in the same time means a shorter distance in the same time: a lower speed."),
       o("Same radius, longer time period", why="The same distance in a longer time means a lower speed."),
       o("Smaller radius, longer time period", why="A shorter distance in a longer time: both make the speed lower.")],
      "v = 2πr ÷ T. A bigger radius (further to go) or a shorter time period (less time to do it) each make v bigger.",
      ["orbital speed", "orbital radius", "time period"], not_with=["S63-13"])

# ---- S63 Spot the error practice set ----
spot("S63-61", "P8.6", 1, "A geostationary satellite has an orbital radius of 4.22 × 10⁷ m and a time period of 24.0 hours (86 400 s). A student calculates its orbital speed.",
     ["v = π × r ÷ T", "= π × 4.22 × 10⁷ ÷ 86 400", "= 1530 m/s"], 0,
     [o("v = 2 × π × r ÷ T", True),
      o("v = 2 × π × T ÷ r", why="r and T are the wrong way round: v = 2 × π × r ÷ T."),
      o("v = π × r² ÷ T", why="π × r² is the area of the circle. The distance round it is 2 × π × r."),
      o("v = 2 × r ÷ T", why="2 × r is the diameter. The distance round the orbit is 2 × π × r.")],
     "The distance round a circular orbit is 2 × π × r. v = 2 × π × 4.22 × 10⁷ ÷ 86 400 = 3070 m/s. Leaving out part of 2π is a common exam mistake.",
     ["orbital speed", "orbital radius"], carried=[1, 2], practice=True)

spot("S63-62", "P8.6", 2, "Phobos, a moon of Mars, has an orbital radius of 9380 km and a time period of 7.65 hours. A student calculates its orbital speed in m/s.",
     ["T = 7.65 × 3600", "= 27 540 s", "v = 2 × π × 9380 ÷ 27 540", "= 2.14 m/s"], 2,
     [o("v = 2 × π × 9.38 × 10⁶ ÷ 27 540", True),
      o("v = 2 × π × 9.38 × 10⁵ ÷ 27 540", why="1 km = 1000 m, so 9380 km = 9 380 000 m = 9.38 × 10⁶ m, not 9.38 × 10⁵ m."),
      o("v = π × 9.38 × 10⁶ ÷ 27 540", why="The radius in metres is right, but the distance round the orbit is 2 × π × r."),
      o("v = π × 9.38 × 10⁵ ÷ 27 540", why="Two slips: keep 2 × π, and 9380 km = 9.38 × 10⁶ m.")],
     "Lines 1 and 2 change the time to seconds correctly, but the radius must be in metres too: 9380 km = 9 380 000 m. v = 2 × π × 9.38 × 10⁶ ÷ 27 540 = 2140 m/s.",
     ["orbital speed", "unit conversion"], carried=[3], practice=True)

spot("S63-63", "P8.6", 2, "The Earth's orbital radius is 1.50 × 10¹¹ m and its orbital speed is 29 800 m/s. A student calculates its time period in days.",
     ["v = 2 × π × r ÷ T", "So T = 2 × π × r ÷ v", "= 2 × π × 1.50 × 10¹¹ ÷ 29 800", "= 3.16 × 10⁷ s", "In days, T = 3.16 × 10⁷ ÷ 3600", "= 8790 days"], 4,
     [o("In days, T = 3.16 × 10⁷ ÷ 86 400", True),
      o("In days, T = 3.16 × 10⁷ × 86 400", why="Seconds to days means dividing: there are 86 400 s in a day."),
      o("In days, T = 3.16 × 10⁷ ÷ 1440", why="1440 is the number of minutes in a day. There are 86 400 seconds in a day."),
      o("In days, T = 3.16 × 10⁷ ÷ 60", why="That changes seconds to minutes. There are 86 400 seconds in a day.")],
     "Dividing by 3600 gives hours, not days. One day = 24 × 3600 = 86 400 s, so T = 3.16 × 10⁷ ÷ 86 400 = 366 days. Check: about one year.",
     ["time period", "unit conversion"], carried=[5], practice=True)

spot("S63-64", "P8.6", 2, "The Hubble Space Telescope has an orbital speed of 7590 m/s and a time period of 5730 s. A student calculates its orbital radius.",
     ["v = 2 × π × r ÷ T", "So r = 2 × π ÷ (v × T)", "= 2 × π ÷ (7590 × 5730)", "= 1.44 × 10⁻⁷ m"], 1,
     [o("So r = v × T ÷ (2 × π)", True),
      o("So r = 2 × π × v ÷ T", why="Multiply both sides by T first: v × T = 2 × π × r. Then divide by 2 × π."),
      o("So r = v ÷ (2 × π × T)", why="T should multiply v, not divide it: v × T = 2 × π × r."),
      o("So r = 2 × π × T ÷ v", why="That is upside down. v × T = 2 × π × r, so r = v × T ÷ (2 × π).")],
     "v × T = 2 × π × r, so r = v × T ÷ (2 × π) = 7590 × 5730 ÷ (2 × π) = 6.92 × 10⁶ m. A radius of 10⁻⁷ m is clearly not sensible for an orbit.",
     ["orbital radius", "rearranging"], carried=[2, 3], practice=True)
