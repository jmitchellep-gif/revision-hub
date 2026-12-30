# More Star check families for S64 Star colour and temperature (P8.7, P8.8) and S65 Life cycles of stars (P8.9, P8.10).
# Added 22 Dec so a 10 + 5 + 5 run of Star checks never repeats a family. Writer a2. Original questions.
# Each family tests a situation the first set (s64_s65.py) doesn't: a double star whose brighter star is the cooler one,
# a table with one wrong row, the Sun's colour change as it becomes a red giant, why colour suits classification,
# the protostar stage, the end of the red giant stage, the white dwarf compared with the Sun, what makes a core collapse.
# Distractors come from /tmp/inputs/t8/misconceptions.md: red read as hot and blue as cold; white thought hotter than
# blue-white; colour linked to mass, size, brightness or stage; red-shift used to explain a star's colour; protostar left
# out; chemical burning for fusion; the core said to expand when hydrogen runs out; size given instead of mass; a white
# dwarf given as the end of a massive star; supernova, neutron star or black hole added to a Sun-like life.
#
# Real star data used (rounded "about" values; colour class as usually given):
#   Albireo A  orange, about 4300 K, apparent magnitude about 3.1 (brighter of the pair)
#   Albireo B  blue,   about 13 000 K, apparent magnitude about 5.1 (fainter)
#   Sun        yellow, about 5800 K        Sirius A   white,  about 9900 K       Vega    white, about 9600 K
#   Altair     white,  about 7700 K        Arcturus   orange, about 4300 K       Pollux  orange, about 4800 K
#   Aldebaran  orange, about 3900 K        Betelgeuse red, about 3600 K           Antares red, about 3600 K
#   Proxima Centauri red, about 3000 K     Spica      blue, about 25 000 K       Bellatrix blue, about 22 000 K
#   Rigel      blue, about 12 000 K
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.

# =====================================================================
# S64 Star colour and temperature
# =====================================================================

twotier("S64-27", "P8.8", 3, "Through a small telescope, the star Albireo is seen as two stars close together in the sky: "
        "a bright orange star and a fainter blue star.",
        "Which of the two has the hotter surface?",
        [o("The blue star", True),
         o("The orange star", why="It looks brighter, but how bright a star looks doesn't show its surface temperature. Its orange colour shows a cooler surface than the blue star's."),
         o("You can't tell", why="You can: colour shows surface temperature, whatever the brightness. Blue is hotter than orange.")],
        "Why?",
        [o("Blue stars have hotter surfaces than orange stars.", True, sup="The blue star"),
         o("The brighter star must have the hotter surface.", why="Brightness depends on size and distance too. A star's colour shows its surface temperature: the blue star is hotter.", sup="The orange star"),
         o("Orange is a warm colour and blue is a cold colour.", why="That is true for paint and taps, not stars. For stars, blue means the hottest surfaces.", sup="The orange star"),
         o("Brightness and colour disagree, so neither shows temperature.", why="Colour shows surface temperature whatever the brightness: blue is hotter than orange.", sup="You can't tell")],
        "A star's colour shows its surface temperature, whatever its brightness. From coolest to hottest: red, orange, yellow, white, blue. Albireo's blue star is far hotter than its orange one, even though the orange one looks brighter.",
        ["surface temperature", "colour"], not_with=["S64-17", "S64-18", "S64-23", "S64-33"])

mcq("S64-28", "P8.8", 2, "In about 5 billion years the Sun will become a red giant, and its colour will change from yellow to red. What does this change of colour show?",
    [o("Its surface temperature will fall.", True),
     o("Its total light output will fall.", why="Colour doesn't show how much light a star gives out. A red giant is so large that it gives out far more light than the Sun does now."),
     o("Its total mass will rise.", why="Colour doesn't show mass, and the Sun gains no mass as a red giant. The change from yellow to red shows its surface cooling."),
     o("Its distance from the Earth will rise.", why="Redder light here is not a sign of moving away: the Sun stays where it is. The change from yellow to red shows its surface cooling.")],
    "Colour shows surface temperature. As the Sun swells into a red giant its outer layers cool, so its colour moves from yellow towards red, the coolest colour.",
    ["surface temperature", "colour", "red giant"], not_with=["S64-22"])

mcq("S64-29", "P8.7", 2, "Astronomers classify stars by their colour. Which statement explains why colour works well for this?",
    [o("It shows surface temperature, and it is the same at any distance.", True),
     o("It shows surface temperature, and it stays the same all through a star's life.", why="A star's colour can change during its life: the Sun will turn from yellow to red as it becomes a red giant. What makes colour useful is that it doesn't change with distance."),
     o("It shows mass, and it is the same at any distance.", why="Stars of very different masses can share a colour: Betelgeuse and Proxima Centauri are both red. Colour shows surface temperature."),
     o("It shows mass, and it stays the same all through a star's life.", why="Two slips: colour shows surface temperature, not mass, and a star's colour can change during its life, as the Sun's will when it becomes a red giant.")],
    "A star's colour depends on its surface temperature, so each colour class groups stars with similar surface temperatures. Distance changes how bright a star looks, not its colour, so stars near and far can be classified the same way.",
    ["colour class", "surface temperature"], not_with=["S64-05", "S64-10", "S64-11", "S64-12", "S64-28"])

v = [{"b": "Spica", "r": "Betelgeuse"}, {"b": "Bellatrix", "r": "Antares"}, {"b": "Spica", "r": "Antares"}, {"b": "Bellatrix", "r": "Betelgeuse"}]
cols("S64-30", "P8.8", 2, "{b} is a blue star. {r} is a red star. Which is the most likely surface temperature of each? Choose one answer in each column.",
     [("{b}", [o("About 3500 K", why="About 3500 K is far cooler than the Sun. That is the temperature of a red star; blue stars are the hottest."),
               o("About 5800 K", why="About 5800 K is the Sun's surface temperature, and the Sun is yellow. Blue stars are much hotter."),
               o("About 22 000 K", True)]),
      ("{r}", [o("About 3500 K", True),
               o("About 5800 K", why="About 5800 K is the Sun's surface temperature, and the Sun is yellow. Red stars are cooler than the Sun."),
               o("About 22 000 K", why="On a tap red means hot, but for stars red is the coolest colour. About 22 000 K is the temperature of a blue star.")])],
     "Blue stars are the hottest, well above the 10 000 K of white stars; red stars are the coolest, below about 3700 K. The yellow Sun is in between at about 5800 K.",
     ["surface temperature", "colour", "kelvin"], variants=v, not_with=["S64-06"])

mcq("S64-31", "P8.7", 3, "A student copies a table of four stars, their surface temperatures and their colour classes. "
    "Pollux: about 4800 K, orange. Sirius: about 9900 K, white. Aldebaran: about 3900 K, white. Arcturus: about 4300 K, orange. "
    "One row has a mistake in its colour class. Which row?",
    [o("Aldebaran", True),
     o("Sirius", why="White stars are hotter than orange ones, so the hottest star in the table being white fits. Aldebaran is cooler than both orange stars, so it can't be white."),
     o("Pollux", why="Pollux fits: it is a little hotter than Arcturus, and both are orange. Aldebaran is cooler than both orange stars, so it can't be white."),
     o("Arcturus", why="Arcturus fits: it is a little cooler than Pollux, and both are orange. Aldebaran is cooler than both orange stars, so it can't be white.")],
    "White stars are hotter than orange ones. Aldebaran, at about 3900 K, is cooler than the two orange stars, so it can't be white: it is in fact an orange star too. Sirius, the hottest, is the white one.",
    ["colour class", "surface temperature", "kelvin"], not_with=["S64-25", "S64-35"])

v = [{"o1": "Arcturus", "o2": "Aldebaran", "r": "Betelgeuse", "w1": "Sirius", "w2": "Vega", "b": "Rigel"},
     {"o1": "Pollux", "o2": "Arcturus", "r": "Antares", "w1": "Altair", "w2": "Sirius", "b": "Spica"},
     {"o1": "Aldebaran", "o2": "Pollux", "r": "Proxima Centauri", "w1": "Vega", "w2": "Altair", "b": "Bellatrix"}]
multi("S64-32", "P8.8", 2, "The Sun is a yellow star. Which of these stars have a cooler surface than the Sun? Choose all that apply.",
      [o("{o1}, an orange star", True),
       o("{r}, a red star", True),
       o("{o2}, an orange star", True),
       o("{w1}, a white star", why="White stars are hotter than yellow ones, so this star's surface is hotter than the Sun's."),
       o("{b}, a blue star", why="On a tap blue means cold, but for stars blue is the hottest colour. This star is much hotter than the Sun."),
       o("{w2}, a white star", why="White stars are hotter than yellow ones, so this star's surface is hotter than the Sun's.")],
      "From coolest to hottest: red, orange, yellow, white, blue. Red and orange stars are cooler than the yellow Sun; white and blue stars are hotter.",
      ["surface temperature", "colour"], variants=v, not_with=["S64-26", "S64-17"])

twotier("S64-33", "P8.8", 2, "Star P is a white star. Star Q is a yellow star.",
        "Which has the hotter surface?",
        [o("Star P", True),
         o("Star Q", why="Yellow stars, like the Sun, are in the middle of the range. White stars are hotter."),
         o("Both the same", why="Different colours mean different surface temperatures, even for two pale colours.")],
        "Why?",
        [o("Stars get hotter from red through yellow and white to blue.", True, sup="Star P"),
         o("Yellow is a warm colour, but white is cold, like snow.", why="Warm and cold colours are an idea from art. For stars, white is hotter than yellow.", sup="Star Q"),
         o("Yellow stars like the Sun are the hottest stars.", why="The Sun is in the middle of the range. White and blue stars are hotter.", sup="Star Q"),
         o("Both are pale colours, so both are in one colour class.", why="White and yellow are different colour classes, with different surface temperatures.", sup="Both the same"),
         o("White stars are always bigger, so their surfaces are hotter.", why="Size doesn't decide surface temperature, and white dwarfs are tiny. Colour shows the temperature.", sup="Star P")],
        "From coolest to hottest: red, orange, yellow, white, blue. A white star is hotter than a yellow one like the Sun. Hot metal shows the same order: it glows yellow before it glows white.",
        ["surface temperature", "colour"], not_with=["S64-07", "S64-17", "S64-23"])

multi("S64-34", "P8.8", 3, "Betelgeuse is a red supergiant that gives out far more light than the Sun. Proxima Centauri is a small, dim red star on the main sequence, with less mass than the Sun. "
      "Which of these are true of every red star? Choose all that apply.",
      [o("Its surface is cooler than the Sun's.", True),
       o("Any blue star has a hotter surface.", True),
       o("Its surface is hotter than an orange star's.", why="Red is the coolest colour of all, so a red star's surface is cooler than an orange star's, not hotter."),
       o("It is larger than the Sun.", why="Red supergiants such as Betelgeuse are huge, but Proxima Centauri is a small red star, much smaller than the Sun."),
       o("It is near the end of its life.", why="Red giants and red supergiants are late stages, but Proxima Centauri is a main sequence star with a very long life ahead."),
       o("It gives out less light than the Sun.", why="Proxima Centauri is dim, but Betelgeuse, a red supergiant, gives out far more light than the Sun."),
       o("It has less mass than the Sun.", why="Small red stars have less mass than the Sun, but red supergiants such as Betelgeuse have many times the Sun's mass.")],
      "Red tells you only that the surface is cool: cooler than the yellow Sun and than any blue star. Red stars range from small, dim stars to huge, bright supergiants, so colour says nothing certain about size, mass, brightness or stage.",
      ["surface temperature", "colour"], not_with=["S64-08", "S64-10"])

spot("S64-35", "P8.7", 2, "Red stars have surface temperatures below about 3700 K. A student uses surface temperatures to classify star X.",
     ["The Sun is a yellow star with a surface temperature of about 5800 K.", "Star X has a surface temperature of about 4300 K.",
      "So star X has a cooler surface than the Sun.", "So star X is most likely a white star."], 3,
     [o("So star X is most likely an orange star.", True),
      o("So star X is most likely a yellow star, like the Sun.", why="About 4300 K is well below the Sun's 5800 K, so star X is in a cooler class than yellow."),
      o("So star X is most likely a red star.", why="Red stars are cooler than about 3700 K. Star X, at about 4300 K, is too hot to be red: it is in the class between red and yellow."),
      o("So star X is most likely a blue star.", why="On a tap blue means cold, but for stars blue is the hottest colour. A star cooler than the Sun is nearer the red end.")],
     "Lines 1 to 3 are right. White stars are hotter than yellow ones, so a star cooler than the Sun can't be white. Star X is cooler than the yellow Sun but hotter than a red star, so it is in the class between them: orange.",
     ["colour class", "surface temperature", "kelvin"], not_with=["S64-26", "S64-31"])

# =====================================================================
# S65 Life cycles of stars
# =====================================================================

mcq("S65-29", "P8.9", 2, "A protostar forms as gravity pulls the gas in a nebula together. What must happen for it to become a main sequence star?",
    [o("Hydrogen nuclei in its core must start to fuse.", True),
     o("Hydrogen nuclei in its core must start to burn.", why="Stars don't burn fuel in a chemical reaction. Hydrogen nuclei fuse: a nuclear reaction."),
     o("Helium nuclei in its core must start to fuse.", why="A main sequence star fuses hydrogen into helium. Helium fuses only later, after the hydrogen in the core runs out."),
     o("Helium nuclei in its core must start to burn.", why="Stars don't burn fuel in a chemical reaction, and the main sequence starts when hydrogen nuclei fuse, not helium.")],
    "As gravity squeezes the protostar, its core heats up. When it is hot and dense enough, hydrogen nuclei fuse to make helium, and it becomes a main sequence star.",
    ["protostar", "fusion", "main sequence"], not_with=["S65-08", "S65-14", "S65-30"])

typed("S65-30", "P8.9", 1, "Gravity pulls the gas and dust in a nebula together. The gas heats up and starts to glow, but nuclear fusion has not yet started. What is the name of this stage?", "One word",
      ["protostar", "a protostar", "proto star", "proto-star", "protostars", "a proto star", "protostar stage", "the protostar stage", "a protostar star"],
      ["main sequence", "main sequence star", "nebula", "red giant", "white dwarf", "star", "young star", "baby star", "red dwarf", "neutron star", "supernova", "new star", "dwarf star", "brown dwarf"],
      ["Protostar", "protostar", "a protostar", "proto star", "proto-star", "protstar", "protosar", "protostars", "the protostar stage"],
      ["main sequence", "main sequence star", "nebula", "red giant", "white dwarf", "star", "young star", "baby star", "red dwarf", "neutron star", "new star", "brown dwarf"],
      "Between the nebula and the main sequence comes the protostar: gas pulled together by gravity, hot and glowing, but not yet fusing hydrogen. Leaving out the protostar is the most common gap in exam answers on star life cycles.",
      ["protostar", "nebula"],
      rw={"main sequence": "A main sequence star is fusing hydrogen. Before fusion starts, the young star is a protostar.",
          "main sequence star": "A main sequence star is fusing hydrogen. Before fusion starts, the young star is a protostar.",
          "nebula": "The nebula is the cloud the gas came from. Once it has pulled together and started to glow, it is a protostar.",
          "red giant": "A red giant comes near the end of a star's life. This young star is a protostar.",
          "white dwarf": "A white dwarf is the core left at the end of a star's life. This young star is a protostar.",
          "star": "Give the name of this stage: protostar.",
          "young star": "Give the name of this stage: protostar.",
          "baby star": "Give the name of this stage: protostar.",
          "new star": "Give the name of this stage: protostar.",
          "red dwarf": "A red dwarf is a small main sequence star, which is already fusing hydrogen. Before fusion starts, it is a protostar.",
          "neutron star": "A neutron star is left after a supernova, at the end of a massive star's life. This young star is a protostar.",
          "supernova": "A supernova is the explosion at the end of a massive star's life. This young star is a protostar.",
          "dwarf star": "Give the name of this stage: protostar.",
          "brown dwarf": "A brown dwarf never gets hot enough to fuse hydrogen at all. The stage before a star joins the main sequence is called a protostar."},
      not_with=["S65-06", "S65-29"])

mcq("S65-31", "P8.9", 2, "At the end of its red giant stage, a star like the Sun loses its outer layers. What happens to them?",
    [o("They drift away into space as a cloud of gas.", True),
     o("They are blown apart in a supernova explosion.", why="Only stars much more massive than the Sun explode as supernovae. A star like the Sun sheds its outer layers gently."),
     o("They fall back onto the core to make a white dwarf.", why="The white dwarf is the hot core left behind. The outer layers don't fall back; they drift away."),
     o("They are pulled into the core and fused into heavier elements.", why="Fusion happens in the core, not in layers that are leaving. The outer layers drift away into space.")],
    "A red giant's outer layers drift away into space as a cloud of gas, leaving the hot core behind as a white dwarf. A star like the Sun never explodes.",
    ["red giant", "white dwarf"], not_with=["S65-03", "S65-15"])

cols("S65-32", "P8.9", 2, "One day the Sun will end its life as a white dwarf. When the white dwarf first forms, how will it compare with the Sun today? Choose one answer in each column.",
     [("Size", [o("Much smaller", True),
                o("About the same", why="A white dwarf is only the core left behind: about the size of the Earth, far smaller than the Sun is now."),
                o("Much larger", why="The red giant stage is much larger. The white dwarf left after it is only the core: about the size of the Earth.")]),
      ("Surface temperature", [o("Cooler", why="A white dwarf has no fusion, but it is the very hot core of the old star. It starts much hotter than the Sun's surface is now, which is why it looks white."),
                               o("About the same", why="The Sun is yellow now. A new white dwarf is white, the colour of a hotter surface."),
                               o("Hotter", True)])],
     "A white dwarf is the hot core left behind: about the size of the Earth, with a surface far hotter than the Sun's today. It has no fusion, so it slowly cools over billions of years.",
     ["white dwarf"], scale=True)

mcq("S65-33", "P8.9", 3, "A white dwarf glows for billions of years. Where does the energy it gives out come from?",
    [o("Its hot core, which is slowly cooling", True),
     o("Hydrogen nuclei still fusing in its core", why="The hydrogen in the core ran out long before. A white dwarf has no fusion: it is a hot core slowly cooling."),
     o("Gravity still squeezing and heating its core", why="That is how a protostar heats up. A white dwarf has stopped shrinking: it glows because it is still very hot, and it slowly cools."),
     o("Light from nearby stars reflected off its surface", why="Planets and moons shine by reflected light, but a white dwarf gives out its own light, because it is so hot.")],
    "A white dwarf has no fusion. It is the hot core left behind by a star like the Sun, and it glows as energy in its thermal store is radiated away, so it slowly cools and fades.",
    ["white dwarf", "fusion"])

multi("S65-34", "P8.10", 3, "Which of these happen in the life of a star much more massive than the Sun, but not in the life of the Sun? Choose all that apply.",
      [o("It becomes a red supergiant.", True),
       o("It explodes as a supernova.", True),
       o("It leaves a neutron star or a black hole.", True),
       o("It forms in a nebula.", why="Every star forms in a nebula, the Sun included."),
       o("Hydrogen nuclei fuse in its core.", why="Every main sequence star fuses hydrogen in its core, the Sun included."),
       o("Its outer layers swell and cool.", why="Both swell and cool when the hydrogen in the core runs out: the Sun into a red giant, a massive star into a red supergiant."),
       o("It leaves a white dwarf.", why="A white dwarf is the end of a star like the Sun. A much more massive star leaves a neutron star or a black hole.")],
      "Both kinds of star form in a nebula, fuse hydrogen on the main sequence, and swell and cool when the hydrogen in the core runs out. Only the massive star becomes a red supergiant, explodes as a supernova and leaves a neutron star or a black hole; the Sun becomes a red giant and leaves a white dwarf.",
      ["red supergiant", "supernova", "neutron star", "black hole"], not_with=["S65-22"])

mcq("S65-35", "P8.10", 2, "A star is on the main sequence. Which one piece of information would let you predict how its life will end?",
    [o("Its mass compared with the Sun's", True),
     o("Its size compared with the Sun's", why="Size isn't what decides it: the Sun will be enormous as a red giant but will never explode. Mass decides how a star ends."),
     o("Its age compared with the Sun's", why="Age tells you how far through its life a star is, not how that life ends. How a star ends depends on its mass."),
     o("How bright it looks from the Earth", why="How bright a star looks depends on its distance as well. How a star ends depends on its mass.")],
    "Mass decides how a star ends: a star with about the Sun's mass ends as a white dwarf; a star with much more mass than the Sun ends in a supernova, leaving a neutron star or a black hole. Say mass, not size, and compare it with the Sun.",
    ["mass"], not_with=["S65-19", "S65-20"])

mcq("S65-36", "P8.9", 2, "When the Sun becomes a red giant, it will look red instead of yellow. Why?",
    [o("Its outer layers expand and cool, so its surface looks red.", True),
     o("Its outer layers expand and heat up, so they glow red-hot.", why="The outer layers do swell, but they cool as they do. For stars, red means a cooler surface, not a hotter one."),
     o("Its core runs out of hydrogen and cools, so it glows red.", why="We see the surface, not the core. The core in fact contracts and heats up; it is the swollen outer layers that cool."),
     o("Its core contracts and heats up, so it glows red-hot.", why="The core does contract and heat up, but we see the surface, not the core. The swollen outer layers cool, and a cooler surface looks red.")],
    "When the hydrogen in its core runs out, the core contracts and the outer layers expand and cool. A cooler surface looks redder, so the Sun becomes a red giant.",
    ["red giant", "surface temperature"], not_with=["S65-09", "S65-11", "S64-28"])

v = [{"m": "Betelgeuse"}, {"m": "Antares"}, {"m": "Mu Cephei"}]
mcq("S65-37", "P8.10", 2, "{m} is a red supergiant, many times the mass of the Sun. The hydrogen in its core has run out. What is happening in its core now?",
    [o("Heavier elements are being made by nuclear fusion.", True),
     o("Hydrogen nuclei are still fusing to make helium.", why="The hydrogen in the core has run out; that is why the star left the main sequence. Now heavier elements are made by fusion."),
     o("No nuclear reactions happen, so the core cools.", why="Fusion goes on in a red supergiant's core, making heavier elements. Fusion stops only near the end, when the core collapses."),
     o("Heavy nuclei split into lighter ones by fission.", why="Stars release energy by fusion, joining nuclei. A red supergiant's core makes heavier elements by fusion.")],
    "In a red supergiant, fusion carries on in the core, making heavier and heavier elements. When fusion can no longer release energy, the core collapses and the star explodes as a supernova.",
    ["red supergiant", "fusion"], variants=v, not_with=["S65-23", "S65-25", "S65-26"])

mcq("S65-38", "P8.10", 3, "Near the end of a red supergiant's life, fusion in its core stops releasing energy, and the core collapses. Why does the core collapse?",
    [o("The outward pressure from fusion is lost, so gravity is no longer balanced.", True),
     o("Gravity gets stronger as the core runs out of fuel, so it pulls harder.", why="The core's mass doesn't increase, so its gravity doesn't suddenly get stronger. What changes is that the outward pressure from fusion is lost."),
     o("The supernova explosion blasts outwards and pushes the core inwards.", why="The order is the other way round: the core collapses first, and that sets off the supernova. It collapses because nothing now balances gravity."),
     o("The core expands as its fuel runs out, then falls back under gravity.", why="The core doesn't expand first. When fusion stops releasing energy, the outward pressure is lost and gravity pulls the core straight in.")],
    "For most of a star's life, gravity pulling inwards is balanced by outward pressure from the energy released by fusion. When fusion in a red supergiant's core stops releasing energy, gravity wins: the core collapses and the star explodes as a supernova.",
    ["red supergiant", "supernova", "gravity"], not_with=["S65-07", "S65-27"])
