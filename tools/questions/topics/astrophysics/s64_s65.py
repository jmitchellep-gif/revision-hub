# Astrophysics stars S64 Star colour and temperature (P8.7, P8.8) and S65 Life cycles of stars (P8.9, P8.10).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t8/misconceptions.md):
# red taken as hot and blue as cold; white thought hotter than blue-white or blue; colour linked to mass, size, brightness or
# life-cycle stage instead of surface temperature; "white dwarfs are white and red giants are red" given as a difference;
# gravitational collapse of the nebula left out (fusion only); the core said to expand when hydrogen runs out; a Sun-like
# life cycle given for a massive star (ending as a white dwarf) and supernova, neutron star or black hole added to a Sun-like
# one; red supergiant and the making of heavier elements put in the wrong order; "size" or "weight" given instead of mass;
# neutron star left out; chemical and nuclear stores confused for a protostar.
# Stage names follow the spec: nebula, star (main sequence), red giant, white dwarf; red supergiant, supernova, neutron star,
# black hole. Protostar appears only as the examiners' extra stage between nebula and main sequence.
# Colour classes follow the spec notes: red (coolest), orange, yellow, white, blue (hottest); blue-white only where the
# exam evidence uses it. Named stars carry their usual colour class; temperatures are rounded "about" values in kelvin.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# The page fills {placeholders} in stems and in multiple-choice options only, so "why" and "feedback" texts never use them.

# Named stars by colour class (roles stay fixed in each variant, so every "why" stays true).
_RED = ["Betelgeuse", "Antares", "Proxima Centauri", "Betelgeuse"]
_BLUE = ["Rigel", "Spica", "Bellatrix", "Spica"]

# =====================================================================
# S64 Star colour and temperature
# P8.7 how stars can be classified according to their colour
# =====================================================================

mcq("S64-01", "P8.7", 1, "Stars are classified by colour. Which list gives the colour classes in order, from the coolest stars to the hottest?",
    [o("red, orange, yellow, white, blue", True),
     o("orange, red, yellow, white, blue", why="Red stars are cooler than orange ones, so red comes first: red is the coolest colour of all."),
     o("red, orange, yellow, blue, white", why="Blue stars are hotter than white ones, so blue comes last, not white."),
     o("orange, red, yellow, blue, white", why="Two swaps: red stars are cooler than orange ones, so red comes first, and blue stars are hotter than white ones, so blue comes last.")],
    "From coolest to hottest the colour classes are red, orange, yellow, white, blue. Blue stars have the hottest surfaces and red stars the coolest.",
    ["colour class", "surface temperature"], not_with=["S64-02", "S64-03", "S64-04", "S64-09", "S64-14", "S64-15", "S64-19", "S64-20"])

cols("S64-02", "P8.7", 1, "Stars are classified by colour. What colour are the hottest stars, and what colour are the coolest? Choose one answer in each column.",
     [("Hottest stars", [o("Red", why="Red stars are the coolest stars. A red tap may mean hot water, but for stars red means a cooler surface."),
                         o("Yellow", why="Yellow stars, like the Sun, are in the middle of the range. White and blue stars are hotter."),
                         o("White", why="White stars are hot, but blue stars are hotter still."),
                         o("Blue", True)]),
      ("Coolest stars", [o("Red", True),
                         o("Yellow", why="Yellow stars, like the Sun, are in the middle of the range. Orange and red stars are cooler."),
                         o("White", why="White stars are among the hottest. Only blue stars are hotter."),
                         o("Blue", why="Blue stars are the hottest stars. A blue tap may mean cold water, but for stars blue means a very hot surface.")])],
     "Blue stars have the hottest surfaces and red stars the coolest: the opposite of the colours on a hot and cold tap.",
     ["colour class", "surface temperature"], not_with=["S64-01", "S64-03", "S64-04", "S64-09", "S64-13", "S64-14"])

typed("S64-03", "P8.7", 1, "Stars are classified by colour. What colour are the hottest stars?", "One colour",
      ["blue", "blue stars", "blue star", "bluish", "blue colour", "they are blue", "light blue", "blue coloured", "they are blue stars"],
      ["red", "orange", "yellow", "white", "red stars", "white stars", "yellow stars", "black", "green", "purple", "violet", "white hot", "red hot",
       "blue white", "bluish white", "blueish white", "blue and white", "blue or white", "white or blue", "white and blue", "blue white stars", "white blue"],
      ["Blue", "blue stars", "blu", "bleu", "bluish", "They are blue", "blue colour", "they are blue stars", "light blue", "blue and very hot", "they are blue in colour"],
      ["red", "orange", "yellow", "white", "black", "green", "purple", "white hot", "red hot", "white stars", "not blue",
       "blue-white", "Blue white", "bluish-white", "blue and white", "blue or white", "white or blue", "blue-white stars", "blueish white"],
      "Blue stars have the hottest surfaces. From coolest to hottest the colour classes are red, orange, yellow, white, blue.",
      ["colour class", "surface temperature"],
      rw={"red": "Red stars are the coolest. For stars, red means a cooler surface, not a hotter one.",
          "red stars": "Red stars are the coolest. For stars, red means a cooler surface, not a hotter one.",
          "red hot": "Red stars are the coolest. For stars, red means a cooler surface, not a hotter one.",
          "orange": "Orange stars are cooler than the Sun. The hottest stars are blue.",
          "yellow": "Yellow stars, like the Sun, are in the middle of the range. The hottest stars are blue.",
          "yellow stars": "Yellow stars, like the Sun, are in the middle of the range. The hottest stars are blue.",
          "white": "White stars are hot, but blue stars are hotter still.",
          "white stars": "White stars are hot, but blue stars are hotter still.",
          "white hot": "White stars are hot, but blue stars are hotter still.",
          "black": "A black object gives out no visible light. The hottest stars look blue.",
          "green": "Stars aren't classified as green. The hottest stars are blue.",
          "purple": "Stars aren't classified as purple. The hottest stars are blue.",
          "violet": "Stars aren't classified as violet. The hottest stars are blue.",
          "blue white": "Blue-white stars are very hot, but blue stars are hotter still. The hottest class is blue.",
          "bluish white": "Blue-white stars are very hot, but blue stars are hotter still. The hottest class is blue.",
          "blueish white": "Blue-white stars are very hot, but blue stars are hotter still. The hottest class is blue.",
          "blue white stars": "Blue-white stars are very hot, but blue stars are hotter still. The hottest class is blue.",
          "white blue": "Blue-white stars are very hot, but blue stars are hotter still. The hottest class is blue.",
          "blue and white": "Choose one colour. White stars are hot, but the hottest stars are blue.",
          "blue or white": "Choose one colour. White stars are hot, but the hottest stars are blue.",
          "white or blue": "Choose one colour. White stars are hot, but the hottest stars are blue.",
          "white and blue": "Choose one colour. White stars are hot, but the hottest stars are blue."},
      accept_if=[["blue"], ["bluish"]], reject_words=["not", "red", "orange", "yellow", "green", "cool", "coolest", "cooler", "white"],
      not_with=["S64-01", "S64-02", "S64-04", "S64-09"])

mcq("S64-04", "P8.7", 2, "Star P is a yellow star. Star Q is a blue star. Star R has a surface temperature between those of P and Q. Which colour class is star R most likely to be in?",
    [o("White", True),
     o("Orange", why="Orange stars are cooler than yellow ones, so R would be cooler than P, not between P and Q."),
     o("Red", why="Red stars are the coolest of all, cooler than yellow star P."),
     o("Blue", why="Q is the blue star, and R is cooler than Q, so R is in a cooler class than blue. Between yellow and blue comes white.")],
    "In order from coolest to hottest: red, orange, yellow, white, blue. Between yellow and blue comes white.",
    ["colour class", "surface temperature"], not_with=["S64-01", "S64-02", "S64-03"])

mcq("S64-05", "P8.7", 2, "Astronomers put two stars in the same colour class. What do the two stars have in common?",
    [o("A similar surface temperature", True),
     o("A similar mass", why="Stars of one colour can have very different masses. Colour depends on surface temperature."),
     o("A similar distance from the Earth", why="Distance doesn't change a star's colour. Colour depends on surface temperature."),
     o("A similar size", why="A huge red supergiant and a small red star are both red. Colour depends on surface temperature, not size.")],
    "Each colour class covers a range of surface temperature. Two stars in the same class have similar surface temperatures, even if their mass, size and distance are very different.",
    ["colour class", "surface temperature"], not_with=["S64-10", "S64-11"])

cols("S64-06", "P8.7", 2, "The surface temperatures of three stars are about: star P 22 000 K, star Q 3500 K, star R 5800 K. "
     "One is red, one is yellow and one is blue. Which colour is each star? Choose one answer in each column.",
     [("Star P", [o("Red", why="Red stars are the coolest. P, at about 22 000 K, is the hottest of the three, so it is blue."),
                  o("Yellow", why="P is the hottest of the three, so it has the colour of the hottest stars: blue."),
                  o("Blue", True)]),
      ("Star Q", [o("Red", True),
                  o("Yellow", why="Q, at about 3500 K, is the coolest of the three, and red is the colour of the coolest stars."),
                  o("Blue", why="Blue stars are the hottest. Q, at about 3500 K, is the coolest of the three: red.")]),
      ("Star R", [o("Red", why="R is in the middle of the three, and red is the coolest colour. Yellow comes between red and blue."),
                  o("Yellow", True),
                  o("Blue", why="R is in the middle of the three, not the hottest. Yellow comes between red and blue.")])],
     "From coolest to hottest the colours run red, orange, yellow, white, blue. Q (about 3500 K) is the coolest, so it is red; R (about 5800 K) is in the middle, so it is yellow, like the Sun; P (about 22 000 K) is the hottest, so it is blue.",
     ["colour class", "surface temperature", "kelvin"])

typed("S64-09", "P8.7", 2, "A star is in the orange colour class. Which colour class is the next one hotter than orange?", "One colour",
      ["yellow", "yellow stars", "yellow star", "yellow class", "the yellow class", "yellowish", "yellow colour"],
      ["red", "white", "blue", "orange", "red stars", "white stars", "blue stars", "green", "yellow white", "orange yellow"],
      ["Yellow", "yellow stars", "yelow", "yello", "the yellow class", "yellowish", "Yellow."],
      ["red", "white", "blue", "orange", "green", "white stars", "not yellow", "yellow white"],
      "From coolest to hottest: red, orange, yellow, white, blue. The class next hotter than orange is yellow, the Sun's class.",
      ["colour class", "surface temperature"],
      rw={"red": "Red stars are cooler than orange ones. The next class hotter than orange is yellow.",
          "red stars": "Red stars are cooler than orange ones. The next class hotter than orange is yellow.",
          "white": "White comes after yellow. The class next hotter than orange is yellow.",
          "white stars": "White comes after yellow. The class next hotter than orange is yellow.",
          "blue": "Blue is the hottest class of all, several steps on. The class next hotter than orange is yellow.",
          "blue stars": "Blue is the hottest class of all, several steps on. The class next hotter than orange is yellow.",
          "orange": "That is the star's own class. The next one hotter is yellow.",
          "green": "Stars aren't classified as green. The class next hotter than orange is yellow.",
          "yellow white": "Choose one class. The class next hotter than orange is yellow.",
          "orange yellow": "Choose one class. The class next hotter than orange is yellow."},
      accept_if=[["yellow"]], reject_words=["not", "white", "blue", "red", "cooler"],
      not_with=["S64-01", "S64-02", "S64-03", "S64-26"])

mcq("S64-10", "P8.7", 3, "Betelgeuse and Proxima Centauri are both classified as red stars. Betelgeuse is hundreds of times wider than the Sun; Proxima Centauri is much smaller than the Sun. What does their colour class tell you?",
    [o("Both have cool surfaces, because both are red.", True),
     o("Both are at the same stage of life, because both are red.", why="Colour shows surface temperature, not stage of life. Betelgeuse is a red supergiant near the end of its life; Proxima Centauri is a small main sequence star."),
     o("Both are about the same distance away, because both are red.", why="Colour doesn't show distance. Proxima Centauri is the nearest star to the Sun; Betelgeuse is far more distant. Both are red because both have cool surfaces."),
     o("Both have small masses, because both are red.", why="Colour tells you about surface temperature, not mass. Betelgeuse has many times the Sun's mass.")],
    "A colour class groups stars by surface temperature only. A huge red supergiant and a small red star are both red because both have cool surfaces.",
    ["colour class", "surface temperature"], not_with=["S64-05"])

spot("S64-21", "P8.7", 2, "A student puts a red star, a yellow star and a blue star in order of surface temperature.",
     ["A star's colour depends on its surface temperature.", "From coolest to hottest, the classes are blue, white, yellow, orange, red.",
      "So from coolest to hottest the stars are blue, yellow, red."], 1,
     [o("From coolest to hottest, the classes are red, orange, yellow, white, blue.", True),
      o("From coolest to hottest, the classes are orange, red, yellow, white, blue.", why="Red stars are cooler than orange ones, so red comes first: it is the coolest colour of all."),
      o("From coolest to hottest, the classes are red, orange, yellow, blue, white.", why="Blue stars are hotter than white ones, so blue comes last."),
      o("From coolest to hottest, the classes are orange, red, yellow, blue, white.", why="Two swaps: red stars are cooler than orange ones, so red comes first, and blue stars are hotter than white ones, so blue comes last.")],
     "Line 2 has the order backwards: blue is the hottest class and red the coolest. With the right order, the stars from coolest to hottest are red, yellow, blue.",
     ["colour class", "surface temperature"], carried=[2],
     not_with=["S64-01", "S64-02", "S64-03", "S64-04", "S64-09", "S64-14", "S64-15", "S64-16", "S64-19", "S64-20", "S64-22"])

# =====================================================================
# P8.8 a star's colour is related to its surface temperature
# =====================================================================

mcq("S64-11", "P8.8", 1, "What does the colour of a star tell astronomers about it?",
    [o("Its surface temperature", True),
     o("Its mass", why="Stars of the same colour can have very different masses. Colour shows surface temperature."),
     o("Its distance from the Earth", why="A star's colour doesn't change with distance. Colour shows surface temperature."),
     o("How bright it is", why="A red supergiant is red but very bright; a white dwarf is white but dim. Colour shows surface temperature.")],
    "A star's colour is related to its surface temperature: blue stars are the hottest and red stars the coolest.",
    ["surface temperature", "colour"], not_with=["S64-05", "S64-12", "S64-08"])

typed("S64-12", "P8.8", 1, "A star's colour depends on one property of its surface. Which property?", "One or two words",
      ["temperature", "surface temperature", "its temperature", "its surface temperature", "temperature of the surface", "how hot it is",
       "how hot the surface is", "temp", "surface temp", "the temperature of its surface", "hotness", "how hot"],
      ["mass", "size", "distance", "brightness", "age", "heat", "energy", "luminosity", "colour", "radius", "density", "gravity", "composition",
       "the heat", "thermal energy", "light", "amount of light", "its size", "its mass", "volume"],
      ["temperature", "Surface temperature", "temprature", "temperture", "its temperature", "how hot it is", "how hot the surface is",
       "temperature of the surface", "surface temp", "the temperature", "the temperature of its surface"],
      ["mass", "size", "distance", "brightness", "age", "heat", "energy", "luminosity", "radius", "gravity", "its mass", "its size", "light",
       "not temperature", "density"],
      "Colour is related to surface temperature. The hotter the surface, the further the colour is from red towards blue.",
      ["surface temperature", "colour"],
      rw={"mass": "Stars of the same colour can have very different masses. Colour depends on surface temperature.",
          "its mass": "Stars of the same colour can have very different masses. Colour depends on surface temperature.",
          "size": "A huge red supergiant and a small red star are both red. Colour depends on surface temperature, not size.",
          "its size": "A huge red supergiant and a small red star are both red. Colour depends on surface temperature, not size.",
          "radius": "A huge red supergiant and a small red star are both red. Colour depends on surface temperature, not size.",
          "volume": "A huge red supergiant and a small red star are both red. Colour depends on surface temperature, not size.",
          "distance": "Distance doesn't change a star's colour. Colour depends on surface temperature.",
          "brightness": "A red supergiant is red but very bright. Colour depends on surface temperature, not brightness.",
          "luminosity": "A red supergiant is red but very bright. Colour depends on surface temperature, not brightness.",
          "amount of light": "A red supergiant is red but very bright. Colour depends on surface temperature, not brightness.",
          "light": "Colour is a property of the light. Name the property of the surface that decides it: temperature.",
          "age": "Colour depends on the surface temperature at the time, not directly on age.",
          "heat": "Use the physics word: temperature. Heat is energy being transferred.",
          "the heat": "Use the physics word: temperature. Heat is energy being transferred.",
          "energy": "Name the property: the surface temperature.",
          "thermal energy": "Name the property: the surface temperature.",
          "colour": "Colour is what the question asks about. Which property of the surface decides it? Its temperature.",
          "density": "Density doesn't decide colour. Colour depends on surface temperature.",
          "gravity": "Gravity doesn't decide colour. Colour depends on surface temperature.",
          "composition": "Colour classes are about surface temperature, not what the star is made of."},
      accept_if=[["temperature"], ["temp"], ["how", "hot"]], reject_words=["not", "mass", "size", "distance"],
      not_with=["S64-11", "S64-05"])

v = [{"tool": "a steel bar in a furnace"}, {"tool": "an iron poker in a fire"}, {"tool": "the thin wire inside an old-style filament lamp"}]
mcq("S64-07", "P8.8", 2, "As {tool} gets hotter, its glow changes from dull red to orange, then yellow, then white. Stars follow the same pattern, but the hottest stars go one colour further. "
    "Three stars are white, blue and yellow. Which has the hottest surface?",
    [o("The blue star", True),
     o("The white star", why="White-hot metal is very hot, but stars can be hotter still. The hottest stars glow blue, so blue is hotter than white."),
     o("The yellow star", why="Metal glows yellow before it glows white, so yellow is the coolest of these three. Blue is the hottest."),
     o("All three are equally hot", why="The metal's colour changes as its temperature changes, so different colours mean different temperatures.")],
    "Hot objects glow red first, then orange, yellow and white as their temperature rises. Stars go one step further: the hottest stars of all are blue. From coolest to hottest: red, orange, yellow, white, blue.",
    ["surface temperature", "colour"], variants=v)

multi("S64-08", "P8.8", 2, "Star P is red. Star Q is blue. What can you tell from their colours alone? Choose all that apply.",
      [o("Q has a hotter surface than P.", True),
       o("P's surface is cooler than the Sun's.", True),
       o("Q is closer to the Earth than P.", why="Colour doesn't depend on distance, so it tells you nothing about how far away each star is."),
       o("Q has more mass than P.", why="Colour tells you about surface temperature, not mass."),
       o("Q gives out more light than P.", why="Colour alone doesn't show brightness: some red stars, such as red supergiants, give out far more light than many blue stars."),
       o("P is smaller than Q.", why="Colour doesn't show size. Some red stars are hundreds of times wider than the Sun.")],
      "Colour tells you surface temperature: blue stars are the hottest, red stars the coolest, and yellow stars like the Sun are in between. It doesn't tell you mass, size, brightness or distance.",
      ["surface temperature", "colour"], not_with=["S64-11", "S64-13", "S64-26"])

v = [{"r": "Betelgeuse", "b": "Rigel"}, {"r": "Antares", "b": "Spica"}, {"r": "Mu Cephei", "b": "Bellatrix"}, {"r": "Antares", "b": "Bellatrix"}]
mcq("S64-13", "P8.8", 1, "{r} is a red star. {b} is a blue star. Which statement about them is right?",
    [o("{b} has the hotter surface.", True),
     o("{r} is the smaller star.", why="Colour doesn't show size, and this red star is in fact far larger. Colour shows surface temperature: the blue star is hotter."),
     o("Both have the same surface temperature.", why="Different colours mean different surface temperatures. Blue stars are much hotter than red ones."),
     o("Colour tells you nothing about temperature.", why="A star's colour is related to its surface temperature: blue stars are hotter than red ones.")],
    "For stars, blue means the hottest surface and red the coolest: the opposite of a hot and cold tap.",
    ["surface temperature", "colour"], variants=v, not_with=["S64-08", "S64-02", "S64-26"])

v = [{"b": "Rigel", "w": "Sirius", "y": "The Sun", "o": "Arcturus"}, {"b": "Spica", "w": "Vega", "y": "Alpha Centauri A", "o": "Aldebaran"},
     {"b": "Bellatrix", "w": "Altair", "y": "Capella", "o": "Pollux"}, {"b": "Spica", "w": "Sirius", "y": "Alpha Centauri A", "o": "Pollux"}]
mcq("S64-14", "P8.8", 2, "Which of these stars has the hottest surface?",
    [o("{b}, a blue star", True),
     o("{w}, a white star", why="White stars are hot, but blue stars are hotter still. Mixing up the order of the hottest colours is a common exam slip."),
     o("{y}, a yellow star", why="Yellow stars, like the Sun, are in the middle of the range. White and blue stars are hotter."),
     o("{o}, an orange star", why="Orange stars are cooler than the Sun. Only red stars are cooler.")],
    "From coolest to hottest: red, orange, yellow, white, blue. The blue star has the hottest surface.",
    ["surface temperature", "colour"], variants=v, not_with=["S64-02", "S64-15", "S64-16"])

v = [{"r": "Betelgeuse", "o": "Arcturus", "y": "The Sun", "w": "Sirius"}, {"r": "Antares", "o": "Aldebaran", "y": "Capella", "w": "Vega"},
     {"r": "Proxima Centauri", "o": "Aldebaran", "y": "Alpha Centauri A", "w": "Altair"}, {"r": "Antares", "o": "Pollux", "y": "Capella", "w": "Sirius"}]
mcq("S64-15", "P8.8", 2, "Which of these stars has the coolest surface?",
    [o("{r}, a red star", True),
     o("{o}, an orange star", why="Orange stars are cool, but red stars are cooler still."),
     o("{y}, a yellow star", why="Yellow stars, like the Sun, are in the middle of the range. Orange and red stars are cooler."),
     o("{w}, a white star", why="White stars are among the hottest. Only blue stars are hotter. The coolest stars are red.")],
    "From coolest to hottest: red, orange, yellow, white, blue. The red star has the coolest surface.",
    ["surface temperature", "colour"], variants=v, not_with=["S64-02", "S64-14", "S64-16"])

v = [{"ca": "yellow", "cb": "red", "cc": "white"}, {"ca": "orange", "cb": "red", "cc": "blue"}, {"ca": "yellow", "cb": "orange", "cc": "blue"},
     {"ca": "white", "cb": "orange", "cc": "blue"}, {"ca": "yellow", "cb": "red", "cc": "blue"}]
cols("S64-16", "P8.8", 2, "Three stars are {ca}, {cb} and {cc}. Which has the hottest surface, and which has the coolest? Choose one answer in each column.",
     [("Hottest surface", [o("The {ca} star", why="Its colour is in the middle of these three on the colour scale, so it is neither the hottest nor the coolest."),
                           o("The {cb} star", why="Its colour is the nearest of the three to red, so it is the coolest, not the hottest."),
                           o("The {cc} star", True)]),
      ("Coolest surface", [o("The {ca} star", why="Its colour is in the middle of these three on the colour scale, so it is neither the hottest nor the coolest."),
                           o("The {cb} star", True),
                           o("The {cc} star", why="Its colour is the nearest of the three to blue, so it is the hottest, not the coolest.")])],
     "From coolest to hottest: red, orange, yellow, white, blue. The star nearest the blue end is the hottest; the one nearest the red end is the coolest.",
     ["surface temperature", "colour"], variants=v)

v = [{"r": "Betelgeuse"}, {"r": "Antares"}, {"r": "Proxima Centauri"}, {"r": "Mu Cephei"}]
twotier("S64-17", "P8.8", 2, "The Sun is a yellow star. {r} is a red star.",
        "Which has the hotter surface?",
        [o("The Sun", True),
         o("{r}", why="Red stars are the coolest stars, cooler than yellow stars like the Sun."),
         o("Both the same", why="Different colours mean different surface temperatures.")],
        "Why?",
        [o("Yellow is nearer the hot end of the colour scale than red.", True, sup="The Sun"),
         o("Red is the colour of the hottest stars.", why="On a tap red means hot, but for stars red is the coolest colour.", sup="{r}"),
         o("Bigger stars have hotter surfaces.", why="Size doesn't decide surface temperature. The colour shows the temperature, and red is the coolest colour.", sup="{r}"),
         o("Stars look different colours only because of their distance.", why="Distance doesn't change a star's colour. Different colours show different surface temperatures.", sup="Both the same"),
         o("The Sun looks brightest to us, so its surface is hottest.", why="The Sun looks bright because it is so close to us. Colour shows surface temperature: yellow is hotter than red.", sup="The Sun")],
        "A star's colour shows its surface temperature. From coolest to hottest: red, orange, yellow, white, blue. So the yellow Sun is hotter than any red star.",
        ["surface temperature", "colour"], variants=v)

twotier("S64-18", "P8.8", 3, "A red giant is huge and gives out far more light than the Sun. A white dwarf is tiny and dim.",
        "Which has the hotter surface?",
        [o("The white dwarf", True),
         o("The red giant", why="Being large and bright doesn't mean a hot surface. Its red colour shows a cool surface."),
         o("You can't tell", why="You can: colour shows surface temperature, and white is hotter than red.")],
        "Why?",
        [o("It is white, and white stars are hotter than red ones.", True, sup="The white dwarf"),
         o("It is red, the colour of the hottest stars.", why="On a tap red means hot, but for stars red is the coolest colour. White is hotter than red.", sup="The red giant"),
         o("It gives out more light, so its surface must be hotter.", why="A red giant is bright because it is so large, not because its surface is hot. Its red colour shows a cool surface.", sup="The red giant"),
         o("It is much bigger, so its surface must be hotter.", why="Size doesn't decide surface temperature. The colour shows the temperature: red is the coolest.", sup="The red giant"),
         o("Size and brightness disagree, so colour tells us nothing.", why="Colour shows surface temperature whatever the size or brightness: white is hotter than red.", sup="You can't tell"),
         o("It is tiny, and smaller stars always have hotter surfaces.", why="Size doesn't decide surface temperature: some small stars, such as red dwarfs, are cool. Its white colour shows the hot surface.", sup="The white dwarf")],
        "Colour shows surface temperature, whatever a star's size or brightness. The white dwarf is white, so its surface is hotter than the red giant's.",
        ["surface temperature", "red giant", "white dwarf"])

v = [{"b": "Rigel"}, {"b": "Spica"}, {"b": "Bellatrix"}]
typed("S64-19", "P8.8", 1, "{b} is a blue star. Is its surface hotter or cooler than the surface of the Sun, a yellow star?", "One word",
      ["hotter", "it is hotter", "hotter than the sun", "its hotter", "much hotter", "hotter surface", "warmer", "higher temperature", "it is hotter than the sun",
       "a lot hotter", "far hotter", "much hotter than the sun", "hot", "more hot", "it is more hot", "much more hot",
       "higher", "it is higher", "hotter not cooler", "its hotter not cooler", "it is hotter not cooler", "hotter not colder", "higher temp"],
      ["cooler", "colder", "the same", "same", "lower temperature", "cooler than the sun", "not hotter", "less hot", "equal", "lower", "cold", "cool"],
      ["Hotter", "hoter", "hotter.", "it is hotter", "much hotter", "hotter than the Sun", "warmer", "higher temperature", "far hotter", "its hotter", "more hot", "it is more hot", "it's more hot than the Sun", "higher", "it's hotter, not cooler", "hotter not cooler"],
      ["cooler", "colder", "the same", "lower temperature", "not hotter", "less hot", "cool", "cold"],
      "Blue stars are the hottest stars. Yellow stars, like the Sun, are in the middle of the range, so a blue star's surface is much hotter than the Sun's.",
      ["surface temperature", "colour"],
      rw={"cooler": "For stars, blue means the hottest surface. A blue tap may mean cold, but a blue star is hotter than the Sun.",
          "colder": "For stars, blue means the hottest surface. A blue tap may mean cold, but a blue star is hotter than the Sun.",
          "cool": "For stars, blue means the hottest surface. A blue tap may mean cold, but a blue star is hotter than the Sun.",
          "cold": "For stars, blue means the hottest surface. A blue tap may mean cold, but a blue star is hotter than the Sun.",
          "cooler than the sun": "For stars, blue means the hottest surface. A blue star is hotter than the Sun.",
          "lower temperature": "For stars, blue means the hottest surface. A blue star is hotter than the Sun.",
          "lower": "For stars, blue means the hottest surface. A blue star is hotter than the Sun.",
          "less hot": "For stars, blue means the hottest surface. A blue star is hotter than the Sun.",
          "the same": "Different colours mean different surface temperatures. Blue is hotter than yellow.",
          "same": "Different colours mean different surface temperatures. Blue is hotter than yellow.",
          "equal": "Different colours mean different surface temperatures. Blue is hotter than yellow.",
          "not hotter": "Blue stars are the hottest stars, so this one is hotter than the yellow Sun."},
      accept_if=[["hotter"], ["warmer"], ["higher", "temperature"], ["hottest"], ["more", "hot"]], reject_words=["not", "cooler", "colder", "less", "lower", "same"],
      variants=v, not_with=["S64-02", "S64-03", "S64-14"])

v = [{"r": "Betelgeuse"}, {"r": "Antares"}, {"r": "Proxima Centauri"}, {"r": "Mu Cephei"}]
typed("S64-20", "P8.8", 2, "{r} is a red star. What does its colour tell you about how hot its surface is? Answer in a few words.", "A short phrase",
      ["it is cool", "cool", "cooler", "relatively cool", "it has a cool surface", "low temperature", "low surface temperature", "it is cooler",
       "it is one of the coolest stars", "its surface is cool", "cooler than other stars", "lower temperature", "coolest", "colder",
       "it is relatively cool", "it is cooler than the sun", "not very hot", "cool surface", "the surface is cool", "the surface is not very hot", "its surface is not very hot", "it is not as hot as other stars", "not as hot as other stars",
       "not as hot", "less hot", "it is less hot", "it is not very hot", "less hot than other stars",
       "not hot", "it is not hot", "its not hot", "it isnt hot", "it isnt very hot", "its not very hot", "the surface is not hot", "its surface is not hot",
       "not that hot", "it is not that hot", "not as hot as yellow stars", "it is not as hot as yellow stars", "not as hot as the sun", "it is not as hot as the sun", "its not as hot as the sun", "its not as hot", "it isnt as hot", "not hot at all", "it is not hot at all",
       "not as hot as blue stars", "it is not as hot as blue stars", "its not as hot as blue stars", "not as hot as white stars", "it is not as hot as white stars",
       "its not as hot as white stars", "it is not as hot as hotter stars", "not so hot", "it is not so hot", "its not so hot", "its surface is not as hot as other stars",
       "its surface is cooler than hotter stars", "cooler than hotter stars", "it is cooler than hotter stars", "colder than hotter stars",
       "its surface is not as hot as blue stars", "the surface is not as hot as other stars", "its not as hot as other stars", "it isnt as hot as other stars",
       "it is cool not hot", "cool not hot", "it is cooler not hotter"],
      ["hot", "it is hot", "very hot", "hottest", "it is very hot", "hotter", "it is the hottest", "high temperature", "it is big", "it is large",
       "it is old", "it is far away", "it is dim", "it is massive", "it is close", "not cool", "it is bright", "it is a giant"],
      ["it is cool", "Cool", "coolest", "cooler", "it's cooler than the Sun", "it has a low surface temperature", "low temperature", "its surface is quite cool",
       "it is cold compared with other stars", "colder than most stars", "relatively low temperature", "the surface is not very hot",
       "it is one of the coolest", "cool surface temperature", "lower temp than a blue star", "cooler than a yellow star",
       "its not hot", "it isn't very hot", "not hot", "it is not as hot as yellow stars", "it is cool, not hot", "it is not as hot as the Sun", "it's not as hot as the Sun", "not that hot",
       "it's not as hot as blue stars", "its surface is cooler than hotter stars", "not as hot as white stars", "it is not so hot"],
      ["hot", "it is hot", "very hot", "hottest", "hotter", "high temperature", "it is big", "it is old", "it is far away", "it is massive",
       "not cool", "it is bright", "it is hotter than the Sun", "it is a giant", "it is very hot so it glows red"],
      "Red is the colour of the coolest stars, so a red star has a cool surface compared with other stars. Blue stars are the hottest.",
      ["surface temperature", "colour"],
      rw={"hot": "Red is the colour of the coolest stars. On a tap red means hot, but a red star has a cool surface.",
          "it is hot": "Red is the colour of the coolest stars. On a tap red means hot, but a red star has a cool surface.",
          "very hot": "Red is the colour of the coolest stars. On a tap red means hot, but a red star has a cool surface.",
          "it is very hot": "Red is the colour of the coolest stars. On a tap red means hot, but a red star has a cool surface.",
          "hottest": "Red is the colour of the coolest stars, not the hottest.",
          "it is the hottest": "Red is the colour of the coolest stars, not the hottest.",
          "hotter": "Red is the colour of the coolest stars. A red star is cooler than other stars, not hotter.",
          "high temperature": "Red is the colour of the coolest stars, so its surface temperature is low.",
          "it is big": "Colour doesn't show size. It shows surface temperature: red means cool.",
          "it is large": "Colour doesn't show size. It shows surface temperature: red means cool.",
          "it is a giant": "Colour doesn't show size. It shows surface temperature: red means cool.",
          "it is old": "Colour shows surface temperature, not age: red means cool.",
          "it is far away": "Colour doesn't show distance. It shows surface temperature: red means cool.",
          "it is close": "Colour doesn't show distance. It shows surface temperature: red means cool.",
          "it is dim": "Colour doesn't show brightness. It shows surface temperature: red means cool.",
          "it is bright": "Colour doesn't show brightness. It shows surface temperature: red means cool.",
          "it is massive": "Colour doesn't show mass. It shows surface temperature: red means cool.",
          "not cool": "Red is the colour of the coolest stars, so its surface is cool."},
      accept_if=[["cool"], ["cooler"], ["coolest"], ["colder"], ["low", "temperature"], ["lower", "temperature"], ["low", "temp"], ["lower", "temp"],
                 ["not", "very", "hot"], ["cold"]],
      reject_words=["hot", "hotter", "hottest", "high", "higher", "big", "bright"],
      variants=v, not_with=["S64-02", "S64-13", "S64-26", "S64-11", "S64-12"], model="It is cool")

mcq("S64-22", "P8.8", 2, "The Sun, a yellow star, has a surface temperature of about 5800 K. The surface of another star cools from about 6000 K to about 3500 K. How does its colour change?",
    [o("From yellow to red", True),
     o("From yellow to white", why="White stars are hotter than yellow ones. A cooling star moves towards red, not white."),
     o("From blue to red", why="About 6000 K is close to the Sun's surface temperature, and the Sun is yellow, not blue. Blue stars are far hotter."),
     o("From blue to white", why="About 6000 K is close to the Sun's temperature (yellow), and cooling moves a star's colour towards red, not white.")],
    "About 6000 K is close to the Sun's surface temperature, so the star starts yellow. As its surface cools, its colour moves towards red.",
    ["surface temperature", "colour", "kelvin"], not_with=["S64-06"])

twotier("S64-23", "P8.8", 3, "Star P is a white star. Star Q is a blue-white star.",
        "Which has the hotter surface?",
        [o("Star Q", True),
         o("Star P", why="White stars are hot, but blue-white stars are hotter: they are nearer the blue, hottest, end of the scale."),
         o("Both the same", why="Different colours mean different surface temperatures, even when the colours are close.")],
        "Why?",
        [o("Its colour is nearer the blue, hottest end of the colour scale.", True, sup="Star Q"),
         o("White light contains every colour, so white stars are the hottest.", why="White light does contain every colour, but blue stars are still hotter than white stars.", sup="Star P"),
         o("White is the colour of the very hottest objects.", why="White-hot metal is very hot, but stars go on to blue at even higher temperatures.", sup="Star P"),
         o("Both look mostly white, so they are in one colour class.", why="Blue-white and white are different colours, and blue-white is nearer the hot end.", sup="Both the same")],
        "From coolest to hottest: red, orange, yellow, white, blue-white, blue. Thinking white stars are hotter than blue-white ones is a common exam mistake.",
        ["surface temperature", "colour"], not_with=["S64-02", "S64-03"])

v = [{"o": "Arcturus"}, {"o": "Aldebaran"}, {"o": "Pollux"}]
mcq("S64-26", "P8.8", 2, "{o} is an orange star. How does its surface temperature compare with other stars?",
    [o("Cooler than the Sun's, and hotter than a red star's", True),
     o("Hotter than the Sun's, and hotter than a red star's", why="The Sun is yellow, and yellow stars are hotter than orange ones. Orange is cooler than the Sun."),
     o("Cooler than the Sun's, and cooler than a red star's", why="Red stars are the coolest of all, so an orange star is hotter than a red one."),
     o("Hotter than the Sun's, and cooler than a red star's", why="Both are the wrong way round: orange stars are cooler than the yellow Sun and hotter than red stars.")],
    "From coolest to hottest: red, orange, yellow, white, blue. Orange sits between red and yellow, so it is cooler than the Sun but hotter than a red star.",
    ["surface temperature", "colour"], variants=v, not_with=["S64-09", "S64-08", "S64-13", "S64-20"])

spot("S64-24", "P8.8", 2, "Star P is red and star Q is blue. A student compares their surface temperatures.",
     ["A star's colour depends on its surface temperature.", "Star P is red and star Q is blue.", "Red is the colour of the hottest stars.",
      "So star P has the hotter surface."], 2,
     [o("Red is the colour of the coolest stars.", True),
      o("Blue is the colour of the coolest stars.", why="On a tap blue means cold, but for stars blue is the hottest colour. Red is the colour of the coolest stars."),
      o("Orange is the colour of the coolest stars.", why="Orange stars are cool, but red stars are cooler still: red is the coolest colour of all."),
      o("Orange is the colour of stars like the Sun.", why="The Sun is yellow. Orange stars are cooler than the Sun, and red stars are the coolest of all.")],
     "Line 3 mixes stars up with taps: for stars, red is the coolest colour and blue the hottest. So star Q has the hotter surface, not star P.",
     ["surface temperature", "colour"], carried=[3], not_with=["S64-02", "S64-13", "S64-03", "S64-17", "S64-20", "S64-15"])

spot("S64-25", "P8.8", 3, "Star X is white and star Y is orange. A student writes what their colours show.",
     ["A star's colour depends on its surface temperature.", "Star X is white and star Y is orange.",
      "White stars are hotter than orange stars.", "So star X must have more mass than star Y."], 3,
     [o("So star X must have a hotter surface than star Y.", True),
      o("So star X must be larger than star Y.", why="Colour doesn't show size. It shows surface temperature, so X has the hotter surface."),
      o("So star X must give out more light than star Y.", why="Colour alone doesn't show brightness: a large orange star can outshine a small white one. It shows surface temperature."),
      o("So star Y must have more mass than star X.", why="Colour doesn't show mass either way. It shows surface temperature, so X has the hotter surface.")],
     "The first three lines are right. Colour shows surface temperature only, so the conclusion is that X has the hotter surface. Linking colour to mass is a common exam mistake.",
     ["surface temperature", "colour"])

# ---- S64 Spot the error practice set ----
spot("S64-61", "P8.8", 2, "Star P is blue and star Q is orange. A student compares the two stars.",
     ["A star's colour depends on its mass.", "Star P is blue and star Q is orange.", "Blue stars have hotter surfaces than orange stars.",
      "So star P has the hotter surface."], 0,
     [o("A star's colour depends on its surface temperature.", True),
      o("A star's colour depends on its distance from the Earth.", why="Distance doesn't change a star's colour. Colour depends on surface temperature."),
      o("A star's colour depends on its size.", why="Huge and tiny stars can share a colour. Colour depends on surface temperature."),
      o("A star's colour depends on its brightness.", why="A red supergiant is red but very bright; a white dwarf is white but dim. Colour depends on surface temperature.")],
     "Colour is related to surface temperature, not mass. The rest of the reasoning uses temperature, and P (blue) has the hotter surface.",
     ["surface temperature", "colour"], practice=True)

spot("S64-62", "P8.8", 2, "The Sun is a yellow star and Arcturus is an orange star. A student compares their surface temperatures.",
     ["The Sun is a yellow star.", "Arcturus is an orange star.", "Orange stars are hotter than yellow stars.",
      "So Arcturus has a hotter surface than the Sun."], 2,
     [o("Orange stars are cooler than yellow stars.", True),
      o("Orange stars are cooler than red stars.", why="Red stars are the coolest of all, so orange stars are hotter than red ones. They are cooler than yellow ones."),
      o("Orange stars are as hot as yellow stars.", why="Different colours mean different surface temperatures. Orange is nearer the cool, red end, so orange stars are cooler than yellow ones."),
      o("Orange stars are as hot as red stars.", why="Different colours mean different surface temperatures: red stars are the coolest of all, and orange stars are a little hotter. Orange stars are cooler than yellow ones.")],
     "From coolest to hottest: red, orange, yellow, white, blue. Orange stars are cooler than yellow ones, so Arcturus has a cooler surface than the Sun.",
     ["surface temperature", "colour"], carried=[3], practice=True)

spot("S64-63", "P8.7", 2, "The Sun, a yellow star, has a surface temperature of about 5800 K. White stars have surface temperatures of about 10 000 K. A student classifies two stars by their surface temperatures.",
     ["Star X has a surface temperature of about 25 000 K.", "This is very hot, so star X is a white star.",
      "Star Y has a surface temperature of about 3000 K.", "This is cool, so star Y is a red star."], 1,
     [o("This is very hot, so star X is a blue star.", True),
      o("This is very hot, so star X is a yellow star.", why="The Sun is yellow at about 5800 K. About 25 000 K is far hotter: blue."),
      o("This is very hot, so star X is a red star.", why="Red is the colour of the coolest stars, like star Y."),
      o("This is very hot, so star X is an orange star.", why="Orange stars are cooler than the Sun. About 25 000 K is very hot: blue.")],
     "The hottest stars are blue. White stars are about 10 000 K, so at about 25 000 K star X is hotter than a white star: it is in the blue class. Line 4 is right: about 3000 K is much cooler than the Sun, so star Y is a cool, red star.",
     ["colour class", "surface temperature", "kelvin"], practice=True)

spot("S64-64", "P8.8", 3, "A student compares a red giant with the Sun.",
     ["A red giant is very large.", "It gives out much more light than the Sun.", "Its surface is red.",
      "So its surface is hotter than the Sun's."], 3,
     [o("So its surface is cooler than the Sun's.", True),
      o("So it gives out less light than the Sun.", why="Line 2 is right: it gives out much more light. The error is the last step: red means a surface cooler than the yellow Sun's."),
      o("So its surface is hotter than a white star's.", why="White stars are hotter than red ones. Being large and bright doesn't mean a hot surface: red means cool."),
      o("So its surface temperature can't be found from this.", why="Its colour shows its surface temperature, whatever its size or brightness: red means cooler than the yellow Sun.")],
     "A red giant is bright because it is so large, not because it is hot. Its red colour shows its surface is cooler than the yellow Sun's.",
     ["surface temperature", "red giant"], practice=True, not_with=["S64-18"])


# =====================================================================
# S65 Life cycles of stars
# P8.9 evolution of stars of similar mass to the Sun: nebula, star (main sequence), red giant, white dwarf
# =====================================================================

_SUNLIKE = [{"s": "the Sun"}, {"s": "Alpha Centauri A, a star with about the same mass as the Sun"},
            {"s": "Alpha Centauri B, a star with about the same mass as the Sun"}, {"s": "18 Scorpii, a star with about the same mass as the Sun"}]

mcq("S65-01", "P8.9", 1, "Which shows the main stages in the life of {s}, in order?",
    [o("nebula, main sequence star, red giant, white dwarf", True),
     o("nebula, red giant, main sequence star, white dwarf", why="The star spends most of its life on the main sequence first. It only swells into a red giant when the hydrogen in its core runs out."),
     o("nebula, main sequence star, white dwarf, red giant", why="The white dwarf is the last stage: the hot core left behind after the red giant's outer layers drift away."),
     o("nebula, white dwarf, main sequence star, red giant", why="Stars don't start small and grow. The white dwarf is the last stage: the hot core left after the red giant's outer layers drift away.")],
    "A star like the Sun forms from a nebula, spends most of its life as a main sequence star, swells into a red giant, then leaves a white dwarf.",
    ["nebula", "main sequence", "red giant", "white dwarf"], variants=_SUNLIKE,
    not_with=["S65-02", "S65-03", "S65-12", "S65-13", "S65-22", "S65-28"])

_SUNLIKE_CAP = [{"s": "The Sun"}, {"s": "Alpha Centauri A, a star with about the same mass as the Sun,"},
                {"s": "Alpha Centauri B, a star with about the same mass as the Sun,"}, {"s": "18 Scorpii, a star with about the same mass as the Sun,"}]

typed("S65-02", "P8.9", 1, "{s} is now a main sequence star. What will it become when the hydrogen in its core runs out?", "Two words",
      ["red giant", "a red giant", "red giant star", "a red giant star", "giant red star", "red giant phase", "red giant stage"],
      ["red supergiant", "supergiant", "red super giant", "white dwarf", "supernova", "neutron star", "black hole", "giant", "red dwarf", "nebula", "protostar",
       "blue giant", "white giant", "red star"],
      ["Red giant", "red gaint", "red giants", "a red giant", "red gient", "Red Giant star", "red-giant", "red giant stage"],
      ["red supergiant", "supergiant", "white dwarf", "supernova", "neutron star", "black hole", "giant", "red dwarf", "nebula", "protostar", "red star"],
      "When the hydrogen in its core runs out, a star like the Sun swells into a red giant. Only stars much more massive than the Sun become red supergiants.",
      ["red giant", "main sequence"],
      rw={"red supergiant": "Red supergiants come from stars much more massive than the Sun. A star like the Sun becomes a red giant.",
          "supergiant": "Supergiants come from stars much more massive than the Sun. A star like the Sun becomes a red giant.",
          "red super giant": "Red supergiants come from stars much more massive than the Sun. A star like the Sun becomes a red giant.",
          "white dwarf": "The white dwarf comes later: it is what is left after the red giant stage.",
          "supernova": "Only stars much more massive than the Sun explode as supernovae. A star like the Sun becomes a red giant.",
          "neutron star": "Neutron stars are left by supernovae of very massive stars. A star like the Sun becomes a red giant.",
          "black hole": "Black holes are left by supernovae of the most massive stars. A star like the Sun becomes a red giant.",
          "giant": "Give the full stage name: red giant.",
          "red star": "Give the full stage name: red giant.",
          "red dwarf": "A red dwarf is a small star, not a stage after the main sequence. A star like the Sun swells into a red giant.",
          "nebula": "The nebula is where the star began. Next it becomes a red giant.",
          "protostar": "The protostar stage comes before the main sequence. Next it becomes a red giant.",
          "blue giant": "As it swells, its surface cools, so it becomes a red giant, not a blue one.",
          "white giant": "As it swells, its surface cools, so it becomes a red giant."},
      variants=_SUNLIKE_CAP, not_with=["S65-01", "S65-13", "S65-11", "S65-10", "S65-15", "S65-28"])

typed("S65-03", "P8.9", 1, "{s} will one day be a red giant. Its outer layers will drift away into space. What will the core left behind be called?", "Two words",
      ["white dwarf", "a white dwarf", "white dwarf star", "a white dwarf star", "white drawf", "white dwarve", "white dwarfs"],
      ["black dwarf", "neutron star", "black hole", "red giant", "supernova", "planetary nebula", "nebula", "red dwarf", "brown dwarf", "dwarf", "white giant",
       "dwarf star", "red supergiant", "white star"],
      ["White dwarf", "white dwarfs", "white dwarff", "whit dwarf", "white dwarf star", "a white dwarf", "white-dwarf", "white dwrf", "white drawf", "white dwarve"],
      ["black dwarf", "neutron star", "black hole", "red giant", "supernova", "planetary nebula", "nebula", "red dwarf", "brown dwarf", "dwarf", "white star"],
      "The core left behind by a star like the Sun is a white dwarf: small, very dense and hot. Neutron stars and black holes come only from stars much more massive than the Sun.",
      ["white dwarf", "red giant"],
      rw={"black dwarf": "Over a very long time a white dwarf cools, but the stage the core becomes is a white dwarf.",
          "neutron star": "Neutron stars are left by supernovae of stars much more massive than the Sun. This core becomes a white dwarf.",
          "black hole": "Black holes are left by supernovae of the most massive stars. This core becomes a white dwarf.",
          "red giant": "It is already a red giant. The core left behind becomes a white dwarf.",
          "supernova": "Only stars much more massive than the Sun explode as supernovae. This core becomes a white dwarf.",
          "planetary nebula": "That name is for the outer layers that drift away. The core left behind is a white dwarf.",
          "nebula": "A nebula is a cloud of dust and gas. The core left behind is a white dwarf.",
          "red dwarf": "A red dwarf is a small, cool star still on the main sequence. The core left behind is a white dwarf.",
          "brown dwarf": "Give the stage in the life cycle: the core becomes a white dwarf.",
          "dwarf": "Give the full name: white dwarf.",
          "white star": "Give the full name: white dwarf.",
          "white giant": "The core is tiny, not a giant: a white dwarf.",
          "dwarf star": "Give the full name: white dwarf.",
          "red supergiant": "Red supergiants come from stars much more massive than the Sun. This core becomes a white dwarf."},
      variants=_SUNLIKE_CAP, not_with=["S65-01", "S65-13", "S65-22", "S65-10", "S65-15", "S65-28"])

mcq("S65-04", "P8.9", 1, "What is a nebula?",
    [o("A cloud of dust and gas in space", True),
     o("A small, hot, dense star left at the end", why="That describes a white dwarf, the last stage for a star like the Sun. A nebula is where stars form."),
     o("A huge explosion at the end of a star's life", why="That is a supernova. A nebula is the cloud of dust and gas that stars form from."),
     o("A group of billions of stars held together", why="That is a galaxy. A nebula is a cloud of dust and gas.")],
    "A nebula is a cloud of dust and gas in space. Stars form when gravity pulls parts of it together.",
    ["nebula"], not_with=["S65-12", "S65-14", "S65-01"])

mcq("S65-05", "P8.9", 2, "Stars form in a nebula. What first pulls the dust and gas together?",
    [o("Gravitational attraction between the particles", True),
     o("Nuclear fusion between the particles", why="Fusion starts much later, when the gas is hot and dense enough. Gravity pulls the gas together first."),
     o("Electrostatic attraction between the particles", why="Dust and gas particles in a nebula are not pulled together by charge. Gravity pulls them together."),
     o("Magnetic attraction between the particles", why="Dust and gas in a nebula are not pulled together by magnetism. Gravity pulls them together.")],
    "Gravity pulls the dust and gas in a nebula together. As the gas is squeezed it heats up, forming a protostar; fusion starts only when it is hot enough. Leaving out this gravitational collapse is a common exam mistake.",
    ["nebula", "gravity"], not_with=["S65-14", "S65-06", "S65-07"])

cols("S65-06", "P8.9", 3, "Gravity pulls gas in a nebula together to form a protostar. As the gas falls inwards, before any fusion starts, what happens to the energy in each store of the gas? Choose one answer in each column.",
     [("Gravitational store", [o("Increases", why="The gas falls inwards, closer together, so its gravitational store decreases, like a ball falling."),
                               o("Stays the same", why="The gas moves closer together, so its gravitational store changes: it decreases."),
                               o("Decreases", True)]),
      ("Thermal store", [o("Increases", True),
                         o("Stays the same", why="The falling gas speeds up and its particles collide, so it gets hotter: its thermal store increases."),
                         o("Decreases", why="Energy from the gravitational store goes to the thermal store: the gas gets hotter.")]),
      ("Nuclear store", [o("Increases", why="Nothing adds to the nuclear store. No nuclei are joining yet."),
                         o("Stays the same", True),
                         o("Decreases", why="The nuclear store only decreases when fusion releases energy, and fusion hasn't started yet.")])],
     "As the gas falls together, energy moves from its gravitational store to its thermal store, so the protostar heats up. No fusion has started, so its nuclear store doesn't change. Mixing up the nuclear and chemical stores here is a common exam mistake.",
     ["protostar", "gravitational store", "thermal store", "nuclear store"], not_with=["S65-05", "S65-14"], scale=True)

mcq("S65-07", "P8.9", 2, "For billions of years a main sequence star stays about the same size. Why?",
    [o("Gravity pulling inwards is balanced by outward pressure from energy released by fusion.", True),
     o("Gravity pulling inwards is balanced by outward pressure from energy released by burning.", why="Stars don't burn fuel in a chemical reaction. The energy is released by nuclear fusion in the core."),
     o("Magnetism pulling inwards is balanced by outward pressure from energy released by fusion.", why="The inward pull that would squash the star is gravity, not magnetism."),
     o("Magnetism pulling inwards is balanced by outward pressure from energy released by burning.", why="The inward pull is gravity, and the energy comes from nuclear fusion, not burning.")],
    "In a main sequence star, gravity pulls inwards and the pressure from the energy released by fusion pushes outwards. The two are balanced, so the star stays stable.",
    ["main sequence", "gravity", "fusion"], not_with=["S65-05", "S65-08"])

mcq("S65-08", "P8.9", 2, "What happens in the core of a main sequence star?",
    [o("Hydrogen nuclei fuse to make helium.", True),
     o("Hydrogen nuclei split to make helium.", why="Splitting nuclei is fission. In a star's core small nuclei join together: that is fusion."),
     o("Helium nuclei fuse to make hydrogen.", why="It is the other way round: hydrogen, the lighter element, fuses to make helium."),
     o("Helium nuclei split to make hydrogen.", why="Stars don't split nuclei. Hydrogen nuclei join (fuse) to make helium.")],
    "A main sequence star is powered by fusion in its core: hydrogen nuclei join to make helium, releasing energy.",
    ["main sequence", "fusion", "hydrogen"], not_with=["S65-07", "S65-14"])

mcq("S65-09", "P8.9", 2, "A star like the Sun runs out of hydrogen in its core. What happens next?",
    [o("The core contracts, and the outer layers expand and cool.", True),
     o("The core expands, and the outer layers expand and cool.", why="The core contracts (gets smaller and hotter). Thinking the core expands is a common exam mistake."),
     o("The core contracts, and the outer layers shrink and heat up.", why="The outer layers swell out and cool, so the star becomes a large red giant."),
     o("The core expands, and the outer layers shrink and heat up.", why="It is the other way round for both: the core contracts, and the outer layers swell out and cool.")],
    "When the hydrogen in the core runs out, the core contracts and heats up, while the outer layers expand and cool. The star becomes a red giant.",
    ["red giant", "core"], not_with=["S65-02", "S65-11"])

multi("S65-10", "P8.9", 2, "A red giant and a white dwarf are two stages in the life of a star like the Sun. Compared with the white dwarf, which of these are true of the red giant? Choose all that apply.",
      [o("It is much larger.", True),
       o("It gives out more light.", True),
       o("It has a cooler surface.", True),
       o("It is much denser.", why="A white dwarf packs about the Sun's mass into a ball the size of the Earth, so it is far denser than a red giant."),
       o("It comes later in the star's life.", why="The red giant comes first. The white dwarf is the core left after the red giant's outer layers drift away."),
       o("It has stopped all fusion.", why="A red giant still has fusion going on. In a white dwarf, fusion has stopped.")],
      "A red giant is huge, bright and has a cool, red surface. A white dwarf is small, dim, very dense and has a hot surface. Just saying one is red and the other white earned no marks in the exam: compare size, brightness or temperature.",
      ["red giant", "white dwarf", "surface temperature"], not_with=["S65-02", "S65-03", "S65-11"])

cols("S65-11", "P8.9", 2, "When the Sun becomes a red giant, how will its surface temperature and its brightness change? Choose one answer in each column.",
     [("Surface temperature", [o("Increases", why="The outer layers expand and cool, so the surface gets cooler and looks red."),
                               o("Stays the same", why="The outer layers expand and cool, so the surface temperature decreases."),
                               o("Decreases", True)]),
      ("Brightness", [o("Increases", True),
                      o("Stays the same", why="The star becomes hugely larger, so it gives out far more light."),
                      o("Decreases", why="The surface is cooler, but it is so much larger that the star gives out far more light.")])],
     "As a red giant the Sun will be much larger, with a cooler surface. Its huge size means it will give out far more light. In the exam, many students knew only one of these two changes.",
     ["red giant", "surface temperature"], not_with=["S65-09", "S65-10", "S65-02"], scale=True)

typed("S65-12", "P8.9", 1, "Stars form in clouds of dust and gas in space. What is the name for one of these clouds?", "One word",
      ["nebula", "a nebula", "nebulae", "stellar nebula", "nebular cloud", "a stellar nebula", "nebula cloud"],
      ["galaxy", "protostar", "supernova", "solar system", "universe", "black hole", "milky way", "cloud", "star", "comet", "asteroid", "nova",
       "cloud of dust and gas", "dust cloud", "gas cloud", "planet", "star cluster", "constellation"],
      ["Nebula", "nebulae", "nebular", "nebulla", "a nebula", "stellar nebula", "nebulas", "nebla"],
      ["galaxy", "protostar", "supernova", "solar system", "universe", "black hole", "milky way", "cloud", "star", "nova", "comet",
       "constellation", "dust cloud"],
      "A nebula is a cloud of dust and gas. Gravity pulls parts of it together to form new stars.",
      ["nebula"],
      rw={"galaxy": "A galaxy is a collection of billions of stars. A cloud of dust and gas is a nebula.",
          "protostar": "A protostar forms when gravity pulls part of the cloud together. The cloud itself is a nebula.",
          "supernova": "A supernova is an exploding star. The cloud of dust and gas is a nebula.",
          "solar system": "A solar system is a star with its planets. The cloud of dust and gas is a nebula.",
          "universe": "The universe contains everything. The cloud of dust and gas is a nebula.",
          "black hole": "A black hole can be left by a supernova. The cloud of dust and gas is a nebula.",
          "milky way": "The Milky Way is our galaxy. The cloud of dust and gas is a nebula.",
          "cloud": "Give its name: a nebula.",
          "cloud of dust and gas": "That is the description in the question. Give its name: a nebula.",
          "dust cloud": "Give its name: a nebula.",
          "gas cloud": "Give its name: a nebula.",
          "star": "Stars form from it. The cloud of dust and gas is a nebula.",
          "comet": "A comet is a lump of ice and rock orbiting the Sun. The cloud of dust and gas is a nebula.",
          "asteroid": "An asteroid is a rocky body orbiting the Sun. The cloud of dust and gas is a nebula.",
          "nova": "A nova is a sudden brightening of a star. The cloud of dust and gas is a nebula.",
          "planet": "Planets orbit stars. The cloud of dust and gas is a nebula.",
          "star cluster": "A star cluster is a group of stars. The cloud of dust and gas is a nebula.",
          "constellation": "A constellation is a pattern of stars in the sky. The cloud of dust and gas is a nebula."},
      not_with=["S65-04", "S65-14", "S65-01"])

v = [{"s": "Alpha Centauri A"}, {"s": "Alpha Centauri B"}, {"s": "18 Scorpii"}]
cols("S65-13", "P8.9", 2, "{s} is a main sequence star with about the same mass as the Sun. What will be its next stage, and its final stage? Choose one answer in each column.",
     [("Next stage", [o("Red giant", True),
                      o("Red supergiant", why="Red supergiants come from stars much more massive than the Sun. A star like the Sun becomes a red giant."),
                      o("White dwarf", why="The white dwarf is the final stage, after the red giant."),
                      o("Supernova", why="Only stars much more massive than the Sun explode as supernovae.")]),
      ("Final stage", [o("White dwarf", True),
                       o("Neutron star", why="Neutron stars are left by supernovae of stars much more massive than the Sun."),
                       o("Black hole", why="Black holes are left by supernovae of the most massive stars, not stars like the Sun."),
                       o("Red giant", why="The red giant comes before the end. Its outer layers drift away, leaving a white dwarf.")])],
     "A star with about the Sun's mass: main sequence star, then red giant, then white dwarf. Giving the stages of a much more massive star instead is a common exam mistake.",
     ["red giant", "white dwarf"], variants=v, not_with=["S65-01", "S65-02", "S65-03", "S65-22", "S65-15"])

spot("S65-14", "P8.9", 2, "A student describes how a star forms.",
     ["A nebula is a cloud of dust and gas.", "Nuclear fusion pulls the dust and gas together.", "As the gas is squeezed together, it heats up.",
      "When it is hot enough, hydrogen nuclei fuse and a main sequence star forms."], 1,
     [o("Gravity pulls the dust and gas together.", True),
      o("Gravity pushes the dust and gas apart.", why="Gravity is always an attraction. It pulls the dust and gas together."),
      o("Magnetism pulls the dust and gas together.", why="The force that pulls the dust and gas together is gravity, not magnetism."),
      o("Magnetism pushes the dust and gas apart.", why="The force involved is gravity, and it pulls the dust and gas together.")],
     "Gravity pulls the dust and gas together; fusion only starts at the end, once the gas is hot and dense enough. Describing only fusion and leaving out the gravitational collapse is a common exam mistake.",
     ["nebula", "gravity", "fusion"], not_with=["S65-04", "S65-05", "S65-06", "S65-08", "S65-12"])

spot("S65-15", "P8.9", 3, "A student describes the end of the life of a star with about the same mass as the Sun.",
     ["The star runs out of hydrogen in its core.", "It swells to become a red giant.", "Its outer layers drift away into space.",
      "Its core is left behind as a neutron star."], 3,
     [o("Its core is left behind as a white dwarf.", True),
      o("Its core is left behind as a black hole.", why="Black holes are left only by supernovae of the most massive stars."),
      o("Its core explodes as a supernova.", why="Only stars much more massive than the Sun explode as supernovae."),
      o("Its core is left behind as a red supergiant.", why="A red supergiant is a stage in the life of a much more massive star, not a core left behind.")],
     "A star like the Sun ends as a white dwarf: the hot core left behind when the red giant's outer layers drift away. Neutron stars come only from stars much more massive than the Sun.",
     ["red giant", "white dwarf"], not_with=["S65-02", "S65-03", "S65-13", "S65-10"])

mcq("S65-28", "P8.9", 2, "A student lists the stages in the life of the Sun: nebula, main sequence star, red giant, supernova, white dwarf. What is wrong with the list?",
    [o("Take out the supernova.", True),
     o("Take out the red giant.", why="The Sun will swell into a red giant when the hydrogen in its core runs out, so that stage belongs in the list."),
     o("Take out the white dwarf.", why="The Sun's core will be left as a white dwarf: that is its final stage."),
     o("Take out the nebula.", why="The Sun formed from a nebula, a cloud of dust and gas, so that stage belongs at the start.")],
    "The Sun is not massive enough to explode. Its stages are nebula, main sequence star, red giant, white dwarf. Adding supernova, neutron star or black hole cost candidates marks.",
    ["red giant", "white dwarf", "supernova"], not_with=["S65-01", "S65-02", "S65-03"])

# =====================================================================
# P8.10 evolution of stars with a mass larger than the Sun
# =====================================================================

_BIG = [{"m": "a star about 15 times the mass of the Sun"}, {"m": "a star about 20 times the mass of the Sun"},
        {"m": "a star about 25 times the mass of the Sun"}]
mcq("S65-16", "P8.10", 1, "Which shows the stages in the life of {m}, from the main sequence onwards, in order?",
    [o("main sequence star, red supergiant, supernova, neutron star or black hole", True),
     o("main sequence star, supernova, red supergiant, neutron star or black hole", why="The star swells into a red supergiant first. The supernova is the explosion when its core finally collapses."),
     o("main sequence star, red supergiant, neutron star or black hole, supernova", why="The neutron star or black hole is what is left after the supernova, so it comes last."),
     o("main sequence star, neutron star or black hole, red supergiant, supernova", why="The neutron star or black hole is the collapsed core left after the supernova, at the very end.")],
    "A star much more massive than the Sun: main sequence star, red supergiant, supernova, then a neutron star or, for the most massive stars, a black hole.",
    ["red supergiant", "supernova", "neutron star"], variants=_BIG, not_with=["S65-17", "S65-21", "S65-25", "S65-18"])

_RSG = [{"m": "Betelgeuse"}, {"m": "Antares"}, {"m": "Mu Cephei"}]
typed("S65-17", "P8.10", 1, "{m} is a red supergiant, many times the mass of the Sun. One day its core will collapse and the star will explode. What is this explosion called?",
      "One word",
      ["supernova", "a supernova", "supernovae", "super nova", "supernova explosion", "a supernova explosion"],
      ["nova", "big bang", "red supergiant", "explosion", "neutron star", "black hole", "solar flare", "white dwarf", "red giant", "nebula"],
      ["Supernova", "super nova", "supanova", "supernova explosion", "supernovae", "supernover", "a supernova", "supernovea"],
      ["nova", "big bang", "explosion", "neutron star", "black hole", "white dwarf", "red giant", "nebula", "solar flare"],
      "When the core of a star much more massive than the Sun collapses, the star explodes as a supernova. A neutron star or a black hole is left behind.",
      ["supernova", "red supergiant"],
      rw={"nova": "A nova is a smaller event. The explosion of a massive star is a supernova.",
          "big bang": "The Big Bang was the start of the universe. The explosion of a massive star is a supernova.",
          "red supergiant": "It is already a red supergiant. The explosion is a supernova.",
          "explosion": "Give its name: a supernova.",
          "neutron star": "A neutron star is what may be left after the explosion. The explosion is a supernova.",
          "black hole": "A black hole is what may be left after the explosion. The explosion is a supernova.",
          "solar flare": "A solar flare is a burst on a star's surface. The explosion of a massive star is a supernova.",
          "white dwarf": "A white dwarf is the end of a star like the Sun; nothing explodes. A massive star explodes as a supernova.",
          "red giant": "A red giant is a stage of a star like the Sun. A massive star explodes as a supernova.",
          "nebula": "A nebula is a cloud of dust and gas. The explosion is a supernova."},
      variants=_RSG, not_with=["S65-16", "S65-21", "S65-26", "S65-27", "S65-18", "S65-20", "S65-23"])

_SN = [{"m": "Betelgeuse"}, {"m": "Antares"}, {"m": "Rigel"}]
multi("S65-18", "P8.10", 2, "{m} is a star many times the mass of the Sun. One day it will explode as a supernova. What could be left behind? Choose all that apply.",
      [o("A neutron star", True),
       o("A black hole", True),
       o("A white dwarf", why="White dwarfs are left by stars like the Sun, which don't explode. Ending a massive star as a white dwarf is a common exam mistake."),
       o("A red giant", why="A red giant is a stage in the life of a star like the Sun, before its white dwarf stage."),
       o("A red supergiant", why="The red supergiant comes before the supernova, not after it."),
       o("A protostar", why="A protostar forms from a nebula at the start of a star's life, not at the end.")],
      "After a supernova the collapsed core is left as a neutron star or, for the most massive stars, a black hole. Leaving out the neutron star lost marks in the exam.",
      ["supernova", "neutron star", "black hole"], variants=_SN, not_with=["S65-16", "S65-22", "S65-26", "S65-27"])

typed("S65-19", "P8.10", 2, "Some stars end as white dwarfs. Others end in a supernova, leaving a neutron star or a black hole. Which property of a star decides which way it ends?",
      "One word",
      ["mass", "its mass", "the mass of the star", "mass of the star", "how much mass it has", "mass compared with the sun", "mass compared to the sun",
       "how massive it is", "its mass compared with the sun", "the star's mass", "its starting mass", "initial mass", "mass of star",
       "how much matter it has", "amount of matter", "the amount of matter in it",
       "mass not size", "its mass not its size", "mass not its size", "the mass not the size", "mass not weight", "its mass not size"],
      ["size", "weight", "volume", "diameter", "radius", "colour", "temperature", "surface temperature", "brightness", "age", "density", "how big it is",
       "gravity", "its size", "luminosity", "distance", "its weight", "fuel", "hydrogen", "energy"],
      ["Mass", "its mass", "mass of the star", "the star's mass", "how much mass it has", "mass compared with the Sun", "how massive it is",
       "mas", "the mass compared to the Sun", "its mass relative to the sun", "mass, compared with the Sun", "mass not size", "mass, not size", "its mass, not its size"],
      ["size", "weight", "volume", "colour", "temperature", "brightness", "age", "how big it is", "its size", "luminosity", "density", "not mass",
       "its weight", "hydrogen", "fuel"],
      "Mass decides how a star ends. A star with about the Sun's mass ends as a white dwarf; a star with a much larger mass than the Sun ends in a supernova. Giving 'size' instead of mass is the most common exam mistake.",
      ["mass", "supernova", "white dwarf"],
      rw={"size": "Size is the most common wrong answer. What decides the ending is the star's mass, compared with the Sun's.",
          "its size": "Size is the most common wrong answer. What decides the ending is the star's mass, compared with the Sun's.",
          "how big it is": "Size is the most common wrong answer. What decides the ending is the star's mass, compared with the Sun's.",
          "volume": "Volume is about size. What decides the ending is the star's mass.",
          "diameter": "Diameter is about size. What decides the ending is the star's mass.",
          "radius": "Radius is about size. What decides the ending is the star's mass.",
          "weight": "Weight is a force, and it depends on where you are. The property is the star's mass.",
          "its weight": "Weight is a force, and it depends on where you are. The property is the star's mass.",
          "colour": "Colour shows surface temperature. What decides the ending is the star's mass.",
          "temperature": "What decides the ending is the star's mass, not its temperature.",
          "surface temperature": "What decides the ending is the star's mass, not its temperature.",
          "brightness": "What decides the ending is the star's mass, not how bright it is.",
          "luminosity": "What decides the ending is the star's mass, not how bright it is.",
          "age": "Every star ages. What decides how it ends is its mass.",
          "density": "What decides the ending is the star's mass.",
          "gravity": "Gravity depends on mass. Name the property: mass.",
          "distance": "Distance from the Earth doesn't change how a star ends. Its mass decides.",
          "fuel": "Name the property: the star's mass.",
          "hydrogen": "All stars start with mostly hydrogen. What decides how a star ends is its mass.",
          "energy": "Name the property: the star's mass."},
      accept_if=[["mass"], ["massive"]], reject_words=["not", "size", "weight", "big", "bigger", "number", "atomic"],
      not_with=["S65-20"])

v = [{"k": "15"}, {"k": "20"}, {"k": "25"}]
twotier("S65-20", "P8.10", 2, "Star X has about the same mass as the Sun. Star Y has about {k} times the mass of the Sun.",
        "Which star will end its life in a supernova?",
        [o("Star Y", True),
         o("Star X", why="A star with about the Sun's mass doesn't explode. It ends as a white dwarf."),
         o("Both stars", why="Only stars with a much larger mass than the Sun explode as supernovae. Star X ends as a white dwarf."),
         o("Neither star", why="Star Y has a much larger mass than the Sun, so it will explode as a supernova.")],
        "Why?",
        [o("It has a much larger mass than the Sun.", True, sup="Star Y"),
         o("Stars that are larger in size than the Sun explode.", why="It is mass, not size, that decides. Giving size instead of mass is a common exam mistake.", sup="Star Y"),
         o("Every star ends its life in a supernova.", why="Stars like the Sun don't explode: they end as white dwarfs.", sup="Both stars"),
         o("Stars with less mass collapse more easily.", why="Stars with less mass end gently as white dwarfs. Only much more massive stars collapse and explode.", sup="Star X")],
        "A star's mass decides how it ends. A star with a mass much larger than the Sun's becomes a red supergiant, then explodes as a supernova. A star like the Sun ends as a white dwarf.",
        ["mass", "supernova"], variants=v, not_with=["S65-19", "S65-17"])

mcq("S65-21", "P8.10", 2, "{m} is a red supergiant, many times the mass of the Sun. What is the next stage in its life?",
    [o("Supernova", True),
     o("White dwarf", why="White dwarfs come from stars like the Sun. A massive star ends with a supernova."),
     o("Red giant", why="A red giant is a stage of a star like the Sun, not the next stage of a red supergiant."),
     o("Neutron star", why="A neutron star is left after the supernova, so the supernova comes first.")],
    "When the core of a red supergiant collapses, the star explodes as a supernova. Only then is a neutron star or black hole left.",
    ["red supergiant", "supernova"], variants=_RSG, not_with=["S65-16", "S65-17", "S65-26", "S65-27", "S65-23"])

v = [{"a": "51 Pegasi", "b": "Betelgeuse"}, {"a": "18 Scorpii", "b": "Antares"}, {"a": "18 Scorpii", "b": "Rigel"}]
_END = ["A white dwarf", "A neutron star or a black hole", "A red giant", "A red supergiant"]
cols("S65-22", "P8.10", 2, "{a} has about the same mass as the Sun. {b} has many times the mass of the Sun. "
     "What will each star be at the very end of its life? Choose one answer in each column.",
     [("{a}", [o(_END[0], True),
                  o(_END[1], why="These are left by supernovae of stars much more massive than the Sun. {a} has about the Sun's mass."),
                  o(_END[2], why="A red giant is the stage before the end. Its outer layers drift away, leaving a white dwarf."),
                  o(_END[3], why="Red supergiants come from stars much more massive than the Sun, and they are not the end.")]),
      ("{b}", [o(_END[0], why="White dwarfs come from stars like the Sun. Ending a massive star as a white dwarf is a common exam mistake."),
                  o(_END[1], True),
                  o(_END[2], why="Red giants come from stars like the Sun, and they are not the end."),
                  o(_END[3], why="A red supergiant comes before the supernova, so it is not the end.")])],
     "Mass decides the ending. About the Sun's mass: red giant, then white dwarf. Much more massive: red supergiant, supernova, then a neutron star or a black hole.",
     ["white dwarf", "neutron star", "black hole"], variants=v, not_with=["S65-01", "S65-03", "S65-13", "S65-18"])

mcq("S65-23", "P8.10", 3, "These events happen near the end of the life of a star much more massive than the Sun. "
    "P: the star explodes as a supernova. Q: hydrogen in the core runs out. R: the core collapses. S: heavier elements are made by fusion in a red supergiant. "
    "Which is the right order?",
    [o("Q, S, R, P", True),
     o("S, Q, P, R", why="The star becomes a red supergiant only after the hydrogen in its core runs out, so Q comes before S. The core collapse (R) sets off the supernova (P), so R comes before P."),
     o("Q, R, P, S", why="The red supergiant stage, where heavier elements are made, comes before the core collapses. The supernova is the last of these events."),
     o("R, Q, S, P", why="The core collapses near the very end, just before the supernova. First the hydrogen runs out (Q) and the star becomes a red supergiant (S).")],
    "Hydrogen in the core runs out (Q), the star swells into a red supergiant where heavier elements are made (S), the core collapses (R), and the star explodes as a supernova (P). Muddling the order of these events is a common exam mistake.",
    ["red supergiant", "supernova"], not_with=["S65-17", "S65-21", "S65-26", "S65-27"])

mcq("S65-24", "P8.10", 2, "After a supernova, what is left by the most massive stars of all?",
    [o("A black hole", True),
     o("A neutron star", why="Neutron stars are left by massive stars, but the most massive stars of all leave black holes."),
     o("A white dwarf", why="White dwarfs come from stars like the Sun, which don't explode as supernovae."),
     o("A red supergiant", why="The red supergiant comes before the supernova, not after it.")],
    "After a supernova, the collapsed core becomes a neutron star. If the star was massive enough, the core collapses further into a black hole.",
    ["supernova", "black hole", "neutron star"])

typed("S65-25", "P8.10", 1, "A star much more massive than the Sun runs out of hydrogen in its core and leaves the main sequence. What does it become?", "Two words",
      ["red supergiant", "a red supergiant", "supergiant", "red super giant", "super red giant", "red supergiant star", "super giant", "a supergiant",
       "red supergiant stage"],
      ["red giant", "white dwarf", "supernova", "neutron star", "black hole", "giant", "blue supergiant", "red dwarf", "nebula", "protostar", "red star"],
      ["Red supergiant", "red super giant", "red supergaint", "supergiant", "super red giant", "a red supergiant", "red supergiant star", "red-supergiant"],
      ["red giant", "white dwarf", "supernova", "neutron star", "black hole", "giant", "red dwarf", "nebula", "red star"],
      "A star much more massive than the Sun swells into a red supergiant when the hydrogen in its core runs out. A star like the Sun becomes a red giant instead.",
      ["red supergiant"],
      rw={"red giant": "Red giants come from stars like the Sun. A much more massive star becomes a red supergiant.",
          "giant": "Give the full stage name: red supergiant.",
          "red star": "Give the full stage name: red supergiant.",
          "white dwarf": "White dwarfs are the end of stars like the Sun. A massive star becomes a red supergiant.",
          "supernova": "The supernova comes later, when the red supergiant's core collapses.",
          "neutron star": "A neutron star is left at the very end, after the supernova. First it becomes a red supergiant.",
          "black hole": "A black hole can be left at the very end, after the supernova. First it becomes a red supergiant.",
          "blue supergiant": "As it swells, its surface cools, so it becomes a red supergiant.",
          "red dwarf": "A red dwarf is a small star. A massive star swells into a red supergiant.",
          "nebula": "The nebula is where the star began. Next it becomes a red supergiant.",
          "protostar": "The protostar stage comes before the main sequence. Next it becomes a red supergiant."},
      not_with=["S65-16", "S65-26", "S65-23", "S65-21", "S65-17", "S65-27"])

spot("S65-26", "P8.10", 2, "A student describes the life of a star much more massive than the Sun, after the main sequence.",
     ["When hydrogen in its core runs out, the star becomes a red giant.", "Heavier elements are made by fusion in its core.",
      "Then the core collapses and the star explodes as a supernova.", "A neutron star or a black hole is left behind."], 0,
     [o("When hydrogen in its core runs out, the star becomes a red supergiant.", True),
      o("When helium in its core runs out, the star becomes a red supergiant.", why="The star leaves the main sequence when the hydrogen in its core runs out, not the helium."),
      o("When hydrogen in its core runs out, the star becomes a white dwarf.", why="White dwarfs are the end of stars like the Sun. A massive star becomes a red supergiant."),
      o("When helium in its core runs out, the star becomes a white dwarf.", why="It is the hydrogen running out that ends the main sequence, and a massive star becomes a red supergiant, not a white dwarf.")],
     "Lines 2 to 4 are right for a massive star. The stage after the main sequence is a red supergiant; a red giant is the stage for a star like the Sun.",
     ["red supergiant", "supernova"], not_with=["S65-25", "S65-27", "S65-17", "S65-21", "S65-23", "S65-18"])

spot("S65-27", "P8.10", 3, "A student describes the end of the life of a star much more massive than the Sun.",
     ["Hydrogen in the core runs out.", "The star swells into a red supergiant.", "The core expands and the star explodes as a supernova.",
      "A neutron star or a black hole is left behind."], 2,
     [o("The core collapses and the star explodes as a supernova.", True),
      o("The core collapses and the star becomes a white dwarf.", why="White dwarfs are the end of stars like the Sun. A massive star's collapsing core sets off a supernova."),
      o("The outer layers drift away and the star explodes as a supernova.", why="The explosion is set off by the core collapsing. Outer layers drifting away is how a star like the Sun ends."),
      o("The outer layers drift away and the star becomes a white dwarf.", why="That is the end of a star like the Sun. A massive star's core collapses and the star explodes.")],
     "At the end of a red supergiant's life its core collapses, setting off a supernova explosion. Thinking the core expands is the most common exam mistake here.",
     ["red supergiant", "supernova"], not_with=["S65-26", "S65-17", "S65-21", "S65-23", "S65-18", "S65-25"])

# ---- S65 Spot the error practice set ----
spot("S65-61", "P8.9", 2, "A student describes how a main sequence star forms from a nebula.",
     ["Gravity pulls the dust and gas in the nebula together.", "The gas heats up and becomes a protostar.",
      "When it is hot enough, hydrogen in its core burns in a chemical reaction.", "This releases energy, and a main sequence star is formed."], 2,
     [o("When it is hot enough, hydrogen nuclei in its core fuse to make helium.", True),
      o("When it is hot enough, helium nuclei in its core fuse to make hydrogen.", why="It is the other way round: hydrogen, the lighter element, fuses to make helium."),
      o("When it is hot enough, hydrogen nuclei in its core split to make helium.", why="Splitting nuclei is fission. In a star, small nuclei join: fusion."),
      o("When it is hot enough, helium nuclei in its core split to make hydrogen.", why="Stars don't split nuclei. Hydrogen nuclei fuse to make helium.")],
     "Stars don't burn fuel chemically. When the protostar is hot and dense enough, hydrogen nuclei fuse to make helium, releasing energy: a main sequence star.",
     ["protostar", "fusion", "main sequence"], practice=True)

spot("S65-62", "P8.9", 2, "A student describes what will happen to the Sun.",
     ["The Sun is now a main sequence star.", "When its core runs out of hydrogen, it will become a red supergiant.",
      "Its outer layers will drift away into space.", "Its core will be left behind as a white dwarf."], 1,
     [o("When its core runs out of hydrogen, it will become a red giant.", True),
      o("When its core runs out of helium, it will become a red giant.", why="The Sun leaves the main sequence when the hydrogen in its core runs out, not the helium."),
      o("When its core runs out of hydrogen, it will explode as a supernova.", why="The Sun is not massive enough to explode as a supernova."),
      o("When its core runs out of helium, it will explode as a supernova.", why="It is hydrogen running out that ends the main sequence, and the Sun is not massive enough to explode.")],
     "Red supergiants come from stars much more massive than the Sun. The Sun will become a red giant, then leave a white dwarf.",
     ["red giant", "white dwarf"], practice=True)

spot("S65-63", "P8.10", 2, "A student describes the future of Betelgeuse, a red supergiant many times the mass of the Sun.",
     ["Betelgeuse is a red supergiant.", "One day its core will collapse.", "It will explode as a supernova.",
      "Its core will be left behind as a white dwarf."], 3,
     [o("Its core will become a neutron star or a black hole.", True),
      o("Its core will become a red giant and then a white dwarf.", why="That is the end of a star like the Sun. After a supernova, the core is a neutron star or a black hole."),
      o("Its core will become a protostar and then a new star.", why="A protostar forms from a nebula at the start of a star's life, not from a collapsed core."),
      o("Its core will become a main sequence star again.", why="The main sequence comes early in a star's life. After a supernova, the core is a neutron star or a black hole.")],
     "After a supernova the collapsed core becomes a neutron star or a black hole. White dwarfs are the end of stars like the Sun.",
     ["supernova", "neutron star", "black hole"], practice=True)

spot("S65-64", "P8.10", 3, "A student explains which stars end in a supernova.",
     ["A star much larger in size than the Sun will end in a supernova.", "First it becomes a red supergiant.",
      "Then its core collapses and it explodes.", "A neutron star or a black hole is left behind."], 0,
     [o("A star with a much greater mass than the Sun will end in a supernova.", True),
      o("A star with a much higher surface temperature than the Sun will end in a supernova.", why="Surface temperature doesn't decide how a star ends. Its mass does."),
      o("A star with a much greater brightness than the Sun will end in a supernova.", why="Brightness doesn't decide how a star ends. Its mass does."),
      o("A star with a much greater age than the Sun will end in a supernova.", why="Age doesn't decide how a star ends. Its mass does.")],
     "Mass, not size, decides how a star ends: a star much more massive than the Sun ends in a supernova. Giving size instead of mass is a common exam mistake; the Sun itself will be far larger as a red giant, but it won't explode.",
     ["mass", "supernova"], practice=True)
