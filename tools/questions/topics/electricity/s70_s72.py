# Electricity, Physics-only stars (4PH1, Paper 2P): S70 Charging by friction (P2.22, P2.23, P2.24),
# S71 Forces between charges (P2.25, P2.26) and S72 Static: dangers and uses (P2.27, P2.28).
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Original questions; misconceptions from the
# examiner reports (/tmp/inputs/t2/misconceptions.md, tags 4PH1:2.22P to 2.28P). Rules: data/questions/README.md.
# Physics kept to the spec: insulators are charged by friction when ELECTRONS move (never positive charge);
# gaining electrons makes an object negative, losing them makes it positive. Set-ups are described in words.
# Where a stem says which charge an object gets, the outcome is given, so no triboelectric list is needed.


# =====================================================================
# S70 Charging by friction
# =====================================================================

# ---------- P2.22 conductors and insulators ----------
WY_MET = "That's a metal. Metals are electrical conductors: charge flows through them easily."
WY_INS = "That's an insulator: charge can't flow through it easily."
multi("S70-01", "P2.22", 1, "Which of these materials are electrical {kind}? Choose all that apply.",
      [o("{k1}", True), o("{k2}", True), o("{k3}", True), o("{w1}", why="{wy}"), o("{w2}", why="{wy}"), o("{w3}", why="{wy}")],
      "Metals (such as copper, aluminium, steel and gold) are electrical conductors: charge flows through them easily. Plastics, glass, rubber, nylon and wool are insulators.",
      ["conductor", "insulator"],
      variants=[{"kind": "insulators", "k1": "Plastic", "k2": "Glass", "k3": "Rubber", "w1": "Copper", "w2": "Steel", "w3": "Aluminium", "wy": WY_MET},
                {"kind": "insulators", "k1": "Polythene", "k2": "Nylon", "k3": "Perspex", "w1": "Brass", "w2": "Iron", "w3": "Silver", "wy": WY_MET},
                {"kind": "conductors", "k1": "Silver", "k2": "Aluminium", "k3": "Iron", "w1": "PVC", "w2": "Glass", "w3": "Nylon", "wy": WY_INS},
                {"kind": "conductors", "k1": "Copper", "k2": "Gold", "k3": "Steel", "w1": "Rubber", "w2": "Wool", "w3": "Polythene", "wy": WY_INS}],
      not_with=["S70-02", "S70-06"])

typed("S70-02", "P2.22", 1, "What name is given to a material that does not let electric charge flow through it easily?", "One word",
      ["insulator", "insulators", "an insulator", "electrical insulator", "electrical insulators", "an electrical insulator", "insulating material",
       "insulating materials", "an insulating material", "non conductor", "nonconductor", "non conductors", "insulation", "insulating",
       "poor conductor", "a poor conductor", "bad conductor", "a bad conductor", "electric insulator"],
      ["conductor", "conductors", "a conductor", "resistor", "semiconductor", "superconductor", "plastic", "rubber", "glass", "metal", "resistance"],
      ["Insulator", "an insulator", "insulater", "insolator", "insulators", "electrical insulator", "non-conductor", "a non-conductor",
       "insulating material", "a poor conductor"],
      ["conductor", "resistor", "plastic", "metal", "semiconductor", "resistance", "good conductor", "a good conductor"],
      "An insulator does not let charge flow through it easily. Plastics, glass and rubber are insulators; metals are conductors.",
      ["insulator", "conductor"],
      rw={"conductor": "A conductor lets charge flow easily: metals are conductors. The answer is insulator.",
          "conductors": "A conductor lets charge flow easily: metals are conductors. The answer is insulator.",
          "a conductor": "A conductor lets charge flow easily: metals are conductors. The answer is insulator.",
          "resistor": "A resistor is a circuit component. A material that doesn't let charge flow is an insulator.",
          "plastic": "Plastic is an example. The name for this kind of material is insulator.",
          "rubber": "Rubber is an example. The name for this kind of material is insulator.",
          "glass": "Glass is an example. The name for this kind of material is insulator.",
          "metal": "Metals let charge flow easily: they are conductors. The answer is insulator.",
          "resistance": "Resistance is a quantity, not a kind of material. The answer is insulator."},
      accept_if=[["insulator"], ["insulating"], ["insulation"]], reject_words=["not", "good", "isnt"],
      not_with=["S70-01", "S70-04", "S70-62"])

mcq("S70-03", "P2.22", 2, "{m} is a metal. Why is it a good electrical conductor?",
    [o("It has electrons that are free to move.", True),
     o("It has protons that are free to move.", why="Protons are held in the nuclei of the atoms and can't move. In a metal, some of the electrons are free to move."),
     o("It has a magnetic field that pulls charge along.", why="Magnetism has nothing to do with it. A metal conducts because some of its electrons are free to move."),
     o("It gets hot, which helps charge to flow through.", why="Being hot doesn't make a material conduct. A metal conducts because some of its electrons are free to move.")],
    "Metals conduct because some of their electrons are free to move through the metal. In an insulator such as plastic, the electrons are held in place.",
    ["conductor", "electron"], not_with=["S70-23"],
    variants=[{"m": "Copper"}, {"m": "Aluminium"}])

mcq("S70-04", "P2.22", 1, "Which materials should be used for the {p} of a {thing}?",
    [o("{A}", True), o("{B}", why="{wb}"), o("{C}", why="{wc}"), o("{D}", why="{wd}")],
    "The parts that carry the current must conduct, so they are made of a metal such as {c}. The parts you touch must be insulators, such as {i}, so charge can't reach you.",
    ["conductor", "insulator"], not_with=["S70-01"],
    variants=[{"p": "pins and the case", "thing": "plug", "c": "brass", "i": "plastic",
               "A": "Brass pins and a plastic case", "B": "Plastic pins and a brass case", "C": "Brass pins and a brass case", "D": "Plastic pins and a plastic case",
               "wb": "That's the wrong way round. Plastic pins couldn't carry the current, and a brass case could give a shock.",
               "wc": "A brass case conducts, so it could pass charge to anyone who touches it. The case must be an insulator.",
               "wd": "Plastic is an insulator, so plastic pins couldn't carry the current. The pins must be a metal."},
              {"p": "wires and the outer covering", "thing": "mains cable", "c": "copper", "i": "PVC",
               "A": "Copper wires and a PVC covering", "B": "PVC wires and a copper covering", "C": "Copper wires and a copper covering", "D": "PVC wires and a PVC covering",
               "wb": "That's the wrong way round. PVC wires couldn't carry the current, and a copper covering could give a shock.",
               "wc": "A copper covering conducts, so it could pass charge to anyone who touches it. The covering must be an insulator.",
               "wd": "PVC is an insulator, so PVC wires couldn't carry the current. The wires must be a metal."},
              {"p": "contacts and the cover", "thing": "light switch", "c": "brass", "i": "plastic",
               "A": "Brass contacts and a plastic cover", "B": "Plastic contacts and a brass cover", "C": "Brass contacts and a brass cover", "D": "Plastic contacts and a plastic cover",
               "wb": "That's the wrong way round. Plastic contacts couldn't carry the current, and a brass cover could give a shock.",
               "wc": "A brass cover conducts, so it could pass charge to anyone who touches it. The cover must be an insulator.",
               "wd": "Plastic is an insulator, so plastic contacts couldn't carry the current. The contacts must be a metal."}])

mcq("S70-05", "P2.22", 3, "A student holds a metal rod in her hand and rubs it with a dry cloth. The rod does not stay charged. Why not?",
    [o("Charge flows between the rod and the ground through her body.", True),
     o("Metal atoms have no electrons, so none can be moved.", why="Metal atoms do have electrons, and some are free to move. That is why charge flows away through the metal and her body."),
     o("Rubbing only charges an object that is already charged.", why="Rubbing charges uncharged insulators. The metal rod loses its charge because charge flows through it and her body."),
     o("Charge flows back into the cloth as soon as rubbing stops.", why="The dry cloth is an insulator, so charge doesn't flow back into it. The charge flows through the metal rod and her body.")],
    "Metals are conductors. Any charge moved onto or off the metal rod flows through it and her body, to or from the ground, so it can't build up. That's why the practical uses insulating rods.",
    ["conductor", "insulator", "earth"])

typed("S70-06", "P2.22", 1, "Name one material that is a good electrical conductor.", "One or two words",
      ["metal", "a metal", "any metal", "metals", "copper", "aluminium", "aluminum", "iron", "steel", "gold", "silver", "brass", "tin", "lead", "zinc",
       "nickel", "graphite", "mercury", "stainless steel", "copper wire", "titanium", "platinum", "bronze", "magnesium", "chromium", "carbon graphite",
       "salt water", "sea water", "seawater"],
      ["plastic", "rubber", "glass", "wood", "polythene", "nylon", "wool", "paper", "air", "insulator", "conductor", "pvc", "perspex", "cotton", "silk", "water"],
      ["Copper", "copper", "coper", "aluminium", "aluminum", "alumininum", "steel", "iron", "gold", "silver", "metal", "any metal", "Brass", "graphite"],
      ["plastic", "rubber", "glass", "wood", "nylon", "insulator", "air", "conductor"],
      "Metals such as copper, aluminium, iron and gold are good electrical conductors. Graphite is a non-metal that conducts too.",
      ["conductor"],
      rw={"plastic": "Plastic is an insulator. Name a metal, such as copper.", "rubber": "Rubber is an insulator. Name a metal, such as copper.",
          "glass": "Glass is an insulator. Name a metal, such as copper.", "wood": "Wood is an insulator. Name a metal, such as copper.",
          "polythene": "Polythene is an insulator. Name a metal, such as copper.", "nylon": "Nylon is an insulator. Name a metal, such as copper.",
          "wool": "Wool is an insulator. Name a metal, such as copper.", "paper": "Paper is an insulator. Name a metal, such as copper.",
          "air": "Air is an insulator. Name a metal, such as copper.", "insulator": "An insulator doesn't let charge flow. Name a conductor, such as copper.",
          "conductor": "Name a material that is a conductor, such as copper.", "pvc": "PVC is an insulator. Name a metal, such as copper.",
          "perspex": "Perspex is an insulator. Name a metal, such as copper.", "cotton": "Cotton is an insulator. Name a metal, such as copper.",
          "silk": "Silk is an insulator. Name a metal, such as copper.", "water": "Pure water conducts very poorly. Name a metal, such as copper."},
      accept_if=[[m] for m in ["metal", "copper", "aluminium", "aluminum", "iron", "steel", "gold", "silver", "brass", "zinc", "nickel", "graphite", "mercury",
                               "titanium", "platinum", "bronze", "magnesium", "tungsten"]],
      reject_words=["not", "non", "plastic", "rubber", "glass", "wood", "insulator", "coated", "covered"],
      not_with=["S70-01", "S70-03", "S70-04"])

# ---------- P2.23 practical: charging insulators by friction ----------
mcq("S70-07", "P2.23", 1, "A student wants to charge {rod} rod by friction. What should she do?",
    [o("Rub it firmly with a dry cloth.", True),
     o("Stroke it firmly with a magnet.", why="Magnets have nothing to do with static charge. Rubbing with a cloth moves electrons between the cloth and the rod."),
     o("Connect it to a battery for a while.", why="The rod is an insulator, so a battery can't drive charge onto it. Rubbing with a cloth charges it."),
     o("Rub it firmly against a brick wall.", why="A wall is not a suitable material, and exams don't credit it. Rub the rod with a dry cloth, such as a woollen duster.")],
    "Charge an insulating rod by rubbing it with a dry cloth (for example a woollen or cotton duster). Friction moves electrons between the cloth and the rod.",
    ["friction", "insulator"],
    variants=[{"rod": "a polythene"}, {"rod": "an acetate"}])

multi("S70-08", "P2.23", 2, "A student rubs {rod} rod with a cloth. Which observations would show that the rod is now charged? Choose all that apply.",
      [o("Small pieces of paper jump up to it.", True),
       o("A thin stream of water bends towards it.", True),
       o("A hanging rod rubbed the same way swings away from it.", True),
       o("A thin stream of water bends away from it.", why="A charged rod attracts a stream of water, whatever its charge. Saying it is repelled is a common exam mistake."),
       o("It feels warm just after being rubbed.", why="Rubbing warms it, but warmth isn't a sign of charge. Look for a force: attraction of paper or water, or repulsion of a like-charged rod."),
       o("A lamp lights when it touches the rod.", why="The charge on a rubbed rod is tiny and can't flow through an insulator, so no lamp could light.")],
      "A charged rod picks up small pieces of paper and bends a thin stream of water towards it. A rod charged the same way is repelled. These forces show the rod is charged.",
      ["friction", "attract", "repel"],
      variants=[{"rod": "a polythene"}, {"rod": "an acetate"}])

mcq("S70-09", "P2.23", 2, "In a practical, a charged rod is hung from a thread in a paper stirrup, and a second charged rod is brought near it. Why is the first rod hung up?",
    [o("So it can turn freely when a small force acts.", True),
     o("So its charge can flow away up the thread.", why="The thread is an insulator, so the charge stays on the rod. Hanging it lets a small force turn it."),
     o("So it is kept well away from the second rod.", why="The second rod is brought close to it. Hanging it up lets even a small force turn it."),
     o("So the force between the rods gets much bigger.", why="Hanging it doesn't change the force. It lets a small force show up as movement.")],
    "The forces between charged rods are small. Hanging one rod so it can turn freely means even a small force makes it move, so you can see attraction or repulsion.",
    ["repel", "attract"])

FB_VAR = "The independent variable is the one you change, the dependent variable is the one you measure, and a control variable is kept the same so the test is fair."
cols("S70-10", "P2.23", 2, "{stem} Choose one answer in each column.",
     [("Independent variable", [o("{iv}", True), o("{dv}", why="That is what she measures: the dependent variable."), o("{cv}", why="That is kept the same: a control variable.")]),
      ("Dependent variable", [o("{dv}", True), o("{iv}", why="That is what she changes: the independent variable."), o("{cv}", why="That is kept the same: a control variable.")]),
      ("Control variable", [o("{cv}", True), o("{iv}", why="That is what she changes: the independent variable."), o("{dv}", why="That is what she measures: the dependent variable.")])],
     FB_VAR, ["independent variable", "dependent variable", "control variable"],
     variants=[{"stem": "A student tests which cloth gives an acetate rod the most charge. She rubs the rod 20 times with each cloth, then measures how far it pushes a hanging charged ball.",
                "iv": "The type of cloth", "dv": "How far the ball moves", "cv": "The number of rubs"},
               {"stem": "A student tests which rod material gets the most charge. She rubs each rod 20 times with a woollen cloth, then reads the charge on a coulombmeter.",
                "iv": "The rod's material", "dv": "The coulombmeter reading", "cv": "The number of rubs"},
               {"stem": "A student tests how the number of rubs affects the charge on a polythene rod. After rubbing, she holds the rod 3 cm from a hanging charged ball and measures how far the ball moves.",
                "iv": "The number of rubs", "dv": "How far the ball moves", "cv": "The rod-to-ball distance"}])

mcq("S70-11", "P2.23", 2, "A student investigates how {iv} affects how far a charged rod pushes a hanging charged ball. Which of these must she keep the same, because changing it would change how far the ball moves?",
    [o("{key}", True),
     o("{triv}", why="That makes no difference to how far the ball moves, so it isn't a control variable that matters."),
     o("How far the ball moves", why="That is what she measures (the dependent variable), so she can't keep it the same."),
     o("{ivt}", why="That is what she changes on purpose (the independent variable).")],
    "A control variable that matters is one that would change the result if it changed, such as {key2}. Trivial things like using the same ruler don't count.",
    ["control variable"],
    variants=[{"iv": "the material of the rod", "key": "The distance from the rod to the ball", "key2": "the distance from the rod to the ball",
               "triv": "The colour of the ball and the rod", "ivt": "The material of the rod"},
              {"iv": "the distance from the rod to the ball", "key": "The number of times the rod is rubbed", "key2": "the number of times the rod is rubbed",
               "triv": "The colour of the stand holding the ball", "ivt": "The distance from the rod to the ball"}])

mcq("S70-12", "P2.23", 2, "A student measures the charge on {what}. Which graph should she draw, and why?",
    [o("A bar chart, because {x} is a categoric variable.", True),
     o("A line graph, because {x} is a categoric variable.", why="Points joined by a line mean values in between exist. There is nothing between one {y} and the next, so draw a bar chart."),
     o("A line graph, because {x} is a continuous variable.", why="{X} is a category, not a number on a scale, so it isn't continuous. Draw a bar chart."),
     o("A bar chart, because {x} is a continuous variable.", why="A bar chart is right, but {x} is categoric, not continuous: it is a name, not a number on a scale.")],
    "When the independent variable is categoric (named groups such as types of {y}), draw a bar chart. Line graphs are for continuous variables such as distance or time.",
    ["categoric variable", "bar chart"],
    variants=[{"what": "an acetate rod after rubbing it with each of five different cloths", "x": "the type of cloth", "X": "The type of cloth", "y": "cloth"},
              {"what": "five rods made of different materials, each rubbed with the same cloth", "x": "the rod material", "X": "The rod material", "y": "material"}])

FB_MEAN = "Add the readings and divide by how many there are."
FB_ANOM = " Leave out the anomalous result (the one that doesn't fit the pattern) before you work out the mean."
numeric("S70-13a", "P2.23", 1, "A student measures how far a charged rod pushes a hanging charged ball. She does the test three times and gets {r1} cm, {r2} cm and {r3} cm. What is the mean distance?",
        "cm", [{"r1": a, "r2": b, "r3": c, "answer": round((a + b + c) / 3, 6)} for a, b, c in
               [(2.4, 2.6, 2.5), (3.1, 3.3, 3.2), (4.0, 4.4, 4.2), (1.8, 2.0, 2.2), (3.5, 3.9, 3.7)]],
        FB_MEAN, ["mean"], wrong_from=["r1+r2+r3", "(r1+r2+r3)/2"], band="three readings")
numeric("S70-13b", "P2.23", 2, "A student measures how far a charged rod pushes a hanging charged ball. She does the test four times and gets {r1} cm, {r2} cm, {r3} cm and {r4} cm. One result is anomalous. What mean distance should she record?",
        "cm", [{"r1": a, "r2": b, "r3": c, "r4": d, "answer": m} for a, b, c, d, m in
               [(4.2, 4.4, 4.3, 2.1, 4.3), (2.9, 5.6, 3.1, 3.0, 3.0), (6.0, 5.8, 5.9, 8.4, 5.9), (1.6, 1.4, 3.5, 1.5, 1.5), (3.8, 3.6, 3.7, 1.2, 3.7)]],
        FB_MEAN + FB_ANOM, ["mean", "anomalous result"], wrong_from=["(r1+r2+r3+r4)/4", "(r1+r2+r3+r4)/3"], band="leave out an anomaly")
numeric("S70-13c", "P2.23", 3, "A student measures how far a charged rod pushes a hanging charged ball. She does the test four times and gets {r1} mm, {r2} mm, {r3} mm and {r4} mm. One result is anomalous. What mean distance should she record, in cm?",
        "cm", [{"r1": a, "r2": b, "r3": c, "r4": d, "mm": m * 10, "answer": m} for a, b, c, d, m in
               [(34, 36, 35, 61, 3.5), (52, 28, 50, 51, 5.1), (18, 16, 17, 40, 1.7), (63, 62, 64, 39, 6.3)]],
        FB_MEAN + FB_ANOM + " Then change mm to cm: 10 mm = 1 cm.", ["mean", "anomalous result"],
        wrong_from=["(r1+r2+r3+r4)/40", "(r1+r2+r3+r4)/4", "mm", "(r1+r2+r3+r4)/30"], band="anomaly and mm to cm")

mcq("S70-14", "P2.23", 2, "A student repeats a measurement four times. One reading is much bigger than the other three. What should she do with it?",
    [o("Leave it out of the mean, and repeat that test.", True),
     o("Keep it in the mean, so that all the data is used.", why="An anomalous reading would pull the mean away from the true value, so leave it out of the mean."),
     o("Use it on its own, as it is the largest reading.", why="The other three readings agree, so the odd one out is the one most likely to be wrong."),
     o("Add it to the smallest reading, then halve the total.", why="That still lets the anomaly change the result. Leave it out and take the mean of the others.")],
    "An anomalous result doesn't fit the pattern of the others. Leave it out of the mean, and repeat that test if you can.",
    ["anomalous result", "mean"], not_with=["S70-13"])

mcq("S70-17", "P2.23", 3, "A student has two charged rods. She wants to find out whether they have the same type of charge. Which test shows this?",
    [o("Hang one rod up and see if the other rod pushes it away.", True),
     o("Hold each rod near small pieces of paper and see if it picks them up.", why="A charged rod picks up paper whatever its charge, so this can't tell the two types apart."),
     o("Hold each rod near a thin stream of water and see if the stream bends.", why="Water bends towards a charged rod whatever its charge, so this can't tell the two types apart."),
     o("Touch each rod on a gold-leaf electroscope and see if the leaf rises.", why="The leaf rises for either type of charge, so this test can't tell the two types apart.")],
    "Only repulsion proves two charges are alike. Attraction happens between unlike charges, but also between a charged object and an uncharged one.",
    ["repel", "attract"], not_with=["S70-08", "S70-09", "S70-18"])

spot("S70-18", "P2.23", 2, "A student describes what she saw in the practical.",
     ["She hung a polythene rod from a thread in a paper stirrup.", "She rubbed the hanging rod with a woollen cloth.",
      "She rubbed a second polythene rod with the same cloth.", "When she brought it near, the hanging rod swung towards it."], 3,
     [o("When she brought it near, the hanging rod swung away from it.", True),
      o("When she brought it near, the hanging rod stayed still.", why="Both rods are charged, so there is a force between them. They have like charges, so they repel."),
      o("When she brought it near, the two rods stuck together.", why="Sticking together needs attraction. Two rods charged the same way have like charges, which repel."),
      o("When she brought it near, the hanging rod lost its charge.", why="Bringing a rod near doesn't remove charge. The two rods have like charges, so the hanging rod swings away.")],
     "Two polythene rods rubbed with the same cloth get the same type of charge. Like charges repel, so the hanging rod swings away.",
     ["repel", "friction"])

# ---------- P2.24 charging by gaining or losing electrons ----------
NO_P = "Protons can't move: they are held in the nuclei of the atoms. Only electrons are transferred by rubbing."
mcq("S70-20", "P2.24", 2, "{A} is rubbed with {B} and becomes {sign} charged. What happened?",
    [o("The {r} {k1} electrons {k1p} the {c}.", True),
     o("The {r} {k2} electrons {k2p} the {c}.", why="{w2}"),
     o("The {r} gained protons from the {c}.", why=NO_P),
     o("The {r} lost protons to the {c}.", why=NO_P)],
    "When insulators are rubbed together, electrons move from one to the other. Gaining electrons makes an object negative; losing electrons makes it positive. Protons never move.",
    ["electron", "friction"], not_with=["S70-22", "S70-24", "S70-27", "S70-30"],
    variants=[{"A": "A polythene rod", "B": "a woollen cloth", "sign": "negatively", "r": "rod", "c": "cloth", "k1": "gained", "k1p": "from", "k2": "lost", "k2p": "to",
               "w2": "Losing electrons would leave the rod positive, not negative."},
              {"A": "A balloon", "B": "a woollen jumper", "sign": "negatively", "r": "balloon", "c": "jumper", "k1": "gained", "k1p": "from", "k2": "lost", "k2p": "to",
               "w2": "Losing electrons would leave the balloon positive, not negative."},
              {"A": "An ebonite rod", "B": "a piece of fur", "sign": "negatively", "r": "rod", "c": "fur", "k1": "gained", "k1p": "from", "k2": "lost", "k2p": "to",
               "w2": "Losing electrons would leave the rod positive, not negative."},
              {"A": "A PVC rod", "B": "a woollen cloth", "sign": "negatively", "r": "rod", "c": "cloth", "k1": "gained", "k1p": "from", "k2": "lost", "k2p": "to",
               "w2": "Losing electrons would leave the rod positive, not negative."},
              {"A": "An acetate rod", "B": "a cotton cloth", "sign": "positively", "r": "rod", "c": "cloth", "k1": "lost", "k1p": "to", "k2": "gained", "k2p": "from",
               "w2": "Gaining electrons would make the rod negative, not positive."},
              {"A": "A glass rod", "B": "a silk cloth", "sign": "positively", "r": "rod", "c": "silk", "k1": "lost", "k1p": "to", "k2": "gained", "k2p": "from",
               "w2": "Gaining electrons would make the rod negative, not positive."},
              {"A": "Dry hair", "B": "a plastic comb", "sign": "positively", "r": "hair", "c": "comb", "k1": "lost", "k1p": "to", "k2": "gained", "k2p": "from",
               "w2": "Gaining electrons would make the hair negative, not positive."}])

cols("S70-22", "P2.24", 2, "{A} rod is rubbed with {B}. During rubbing, electrons move from the {f} to the {t}. Choose one answer in each column.",
     [("Charge on the rod", [o("{rs}", True), o("{cs}", why="{wr}"), o("Uncharged", why="The rod has {rv} electrons, so it is no longer neutral.")]),
      ("Charge on the cloth", [o("{cs}", True), o("{rs}", why="{wc}"), o("Uncharged", why="The cloth has {cv} electrons, so it is no longer neutral.")])],
     "Electrons are negative. The object that gains electrons becomes negative; the one that loses them is left positive. They end up with equal and opposite charges.",
     ["electron", "friction"], not_with=["S70-20", "S70-23", "S70-24", "S70-25", "S70-30"],
     variants=[{"A": "A polythene", "B": "a woollen cloth", "f": "cloth", "t": "rod", "rs": "Negative", "cs": "Positive", "rv": "gained", "cv": "lost",
                "wr": "The rod gained electrons, which are negative, so it is negative.", "wc": "The cloth lost electrons, so it has more protons than electrons: positive."},
               {"A": "An acetate", "B": "a cotton cloth", "f": "rod", "t": "cloth", "rs": "Positive", "cs": "Negative", "rv": "lost", "cv": "gained",
                "wr": "The rod lost electrons, so it has more protons than electrons: positive.", "wc": "The cloth gained electrons, which are negative, so it is negative."},
               {"A": "A PVC", "B": "a woollen cloth", "f": "cloth", "t": "rod", "rs": "Negative", "cs": "Positive", "rv": "gained", "cv": "lost",
                "wr": "The rod gained electrons, which are negative, so it is negative.", "wc": "The cloth lost electrons, so it has more protons than electrons: positive."},
               {"A": "A glass", "B": "a silk cloth", "f": "rod", "t": "cloth", "rs": "Positive", "cs": "Negative", "rv": "lost", "cv": "gained",
                "wr": "The rod lost electrons, so it has more protons than electrons: positive.", "wc": "The cloth gained electrons, which are negative, so it is negative."}])

typed("S70-23", "P2.24", 1, "An insulating rod is charged by rubbing it with a cloth. Which particles move from one material to the other?", "One word",
      ["electrons", "electron", "the electrons", "negative electrons", "electrons only", "only electrons", "negatively charged electrons", "electrons move",
       "the electrons move", "free electrons", "just electrons", "electrons not protons", "electrons, not protons", "only electrons, not protons"],
      ["protons", "proton", "positive charge", "positive charges", "ions", "neutrons", "atoms", "charge", "charges", "protons and electrons",
       "electrons and protons", "positive electrons", "nuclei", "negative charge", "positive ions", "static"],
      ["Electrons", "electrons", "electons", "elektrons", "the electrons", "electron", "negative electrons", "electrons move from one to the other",
       "electrons are transferred", "only the electrons"],
      ["protons", "positive charge", "electrons and protons", "ions", "charge", "neutrons", "positive electrons", "protons move", "atoms"],
      "Only electrons move when insulators are charged by friction. Protons stay in the nuclei of the atoms.",
      ["electron", "friction"],
      rw={"protons": "Protons are held in the nuclei and can't move. Only electrons move.", "proton": "Protons are held in the nuclei and can't move. Only electrons move.",
          "positive charge": "Positive charge never moves when objects are charged by friction. Only electrons (negative) move.",
          "positive charges": "Positive charge never moves when objects are charged by friction. Only electrons (negative) move.",
          "ions": "Ions don't move in a solid. Only electrons move.", "neutrons": "Neutrons have no charge and stay in the nuclei. Only electrons move.",
          "atoms": "The atoms stay in place. Only electrons move.", "charge": "Name the particle: electrons.", "charges": "Name the particle: electrons.",
          "protons and electrons": "Protons never move. Only electrons move.", "electrons and protons": "Protons never move. Only electrons move.",
          "positive electrons": "Electrons are negative, never positive.", "nuclei": "The nuclei stay in place. Only electrons move.",
          "negative charge": "Name the particle that carries it: electrons.", "positive ions": "Ions don't move in a solid. Only electrons move.",
          "static": "Name the particle: electrons."},
      accept_if=[["electron"]], reject_words=["proton", "protons", "positive", "ion", "ions", "neutron", "neutrons", "nucleus", "nuclei", "atom", "atoms", "not"],
      not_with=["S70-03", "S70-20", "S70-22", "S70-24", "S70-25", "S70-26", "S70-27", "S70-28", "S70-29", "S70-30"])

multi("S70-24", "P2.24", 2, "A polythene rod is rubbed with a woollen cloth and becomes negatively charged. Which statements are true? Choose all that apply.",
      [o("The cloth is left positively charged.", True),
       o("The rod now has more electrons than protons.", True),
       o("The cloth lost as many electrons as the rod gained.", True),
       o("Positive charge moved from the rod to the cloth.", why="Positive charge never moves when objects are charged by friction. Electrons moved from the cloth to the rod."),
       o("The rod now has fewer protons than before.", why="The protons are held in the nuclei and don't move. The rod has the same protons and extra electrons."),
       o("Rubbing made new negative charge on the rod.", why="Charge isn't made by rubbing: electrons are moved from the cloth to the rod.")],
      "Electrons moved from the cloth to the rod. The rod now has more electrons than protons (negative), and the cloth has the same number fewer (positive). No charge is made or destroyed.",
      ["electron", "friction"], not_with=["S70-20", "S70-22", "S70-23", "S70-26", "S70-29", "S70-30"])

numeric("S70-25", "P2.24", 2, "A rod and a cloth are both uncharged. When the rod is rubbed with the cloth, {ns} electrons move from the {f} to the {t}. How many more protons than electrons does the {f} now have?",
        "", [{"ns": s, "n": n, "f": f, "t": t, "answer": n} for s, n, f, t in
             [("1.5 × 10⁹", 1.5e9, "cloth", "rod"), ("4.0 × 10¹⁰", 4.0e10, "rod", "cloth"), ("2.5 × 10¹¹", 2.5e11, "cloth", "rod"),
              ("8.0 × 10⁸", 8.0e8, "rod", "cloth"), ("6.2 × 10¹⁰", 6.2e10, "cloth", "rod"), ("3.0 × 10⁹", 3.0e9, "rod", "cloth")]],
        "The {f} started with equal numbers of protons and electrons. It lost {ns} electrons and no protons, so it now has {ns} more protons than electrons: it is positive.",
        ["electron", "proton"], wrong_from=["2*n", "n/2"], not_with=["S70-22", "S70-23"])

twotier("S70-26", "P2.24", 2, "{A} rod is rubbed with {B} and becomes {sign} charged.",
        "What happens to the number of protons in the rod?",
        [o("It stays the same", True),
         o("It gets bigger", why="Protons can't move: they are held in the nuclei. Only the number of electrons changes."),
         o("It gets smaller", why="Protons can't move: they are held in the nuclei. Only the number of electrons changes.")],
        "Why?",
        [o("Protons are held in the nuclei of atoms and can't move.", True, sup="It stays the same"),
         o("Rubbing can move protons in metals, but not in insulators.", why="Protons don't move in metals either. In solids, only electrons are transferred.", sup="It stays the same"),
         o("Rubbing moves protons onto the rod from the cloth.", why="Protons never move when objects are rubbed. Only electrons move.", sup="It gets bigger"),
         o("Rubbing moves protons off the rod onto the cloth.", why="Protons never move when objects are rubbed. Only electrons move.", sup="It gets smaller")],
        "Only electrons move when insulators are charged by friction. The rod became {sign} charged because it {did} electrons; its protons stayed where they were.",
        ["proton", "electron"], not_with=["S70-23", "S70-24"],
        variants=[{"A": "A polythene", "B": "a woollen cloth", "sign": "negatively", "did": "gained"},
                  {"A": "An acetate", "B": "a cotton cloth", "sign": "positively", "did": "lost"},
                  {"A": "A glass", "B": "a silk cloth", "sign": "positively", "did": "lost"},
                  {"A": "An ebonite", "B": "a piece of fur", "sign": "negatively", "did": "gained"}])

spot("S70-27", "P2.24", 2, "A student explains why an acetate rod becomes positively charged when it is rubbed with a cloth.",
     ["The rod and the cloth start uncharged.", "Rubbing moves positive charge from the cloth onto the rod.",
      "So the rod has more positive charge than negative charge.", "So the rod is positively charged."], 1,
     [o("Rubbing moves electrons from the rod onto the cloth.", True),
      o("Rubbing moves electrons from the cloth onto the rod.", why="Gaining electrons would make the rod negative. To become positive, the rod must lose electrons to the cloth."),
      o("Rubbing moves protons from the cloth onto the rod.", why="Protons can't move: they are held in the nuclei. Only electrons move."),
      o("Rubbing moves protons from the rod onto the cloth.", why="Protons can't move, and losing protons would make the rod negative anyway. The rod loses electrons.")],
     "Only electrons move. The rod loses electrons to the cloth, so it has more protons than electrons and is positive. In exams, saying positive charge moved loses the marks.",
     ["electron", "friction"], not_with=["S70-20", "S70-23"])

mcq("S70-28", "P2.24", 1, "Which statement about the particles that are moved when insulators are rubbed is correct?",
    [o("They are electrons, which are negatively charged.", True),
     o("They are electrons, which are positively charged.", why="Electrons are negative. Thinking of 'positive electrons' is a common exam mistake."),
     o("They are protons, which are positively charged.", why="Protons are positive, but they are held in the nuclei and can't move. Electrons move."),
     o("They are protons, which are negatively charged.", why="Protons are positive, and they can't move. The particles that move are electrons, which are negative.")],
    "Rubbing moves electrons, which carry negative charge. Protons (positive) stay in the nuclei.",
    ["electron", "proton"], not_with=["S70-23"])

typed("S70-29", "P2.24", 2, "A glass rod is rubbed with a silk cloth and becomes positively charged. Did the rod gain electrons or lose electrons?", "One or two words",
      ["lost", "lose", "loses", "it lost", "it loses", "lost electrons", "it lost electrons", "lose electrons", "it loses electrons", "lost them", "it lost them",
       "lost some electrons", "lost electrons to the silk", "the rod lost electrons", "loss", "lost electrons to the cloth", "it lost some", "losing"],
      ["gained", "gain", "gained electrons", "gain electrons", "gained protons", "lost protons", "gain protons", "neither", "both", "gains", "it gained electrons"],
      ["Lost", "lose", "lost electrons", "it lost electrons", "lost them", "it loses electrons", "lsot", "lost some electrons to the silk", "losing electrons"],
      ["gained", "gained electrons", "gained protons", "lost protons", "neither", "both", "it gained electrons", "it didn't lose them"],
      "Electrons are negative. A positively charged object has lost electrons, so it has more protons than electrons.",
      ["electron", "friction"],
      rw={"gained": "Gaining negative electrons would make the rod negative. It lost electrons.", "gain": "Gaining negative electrons would make the rod negative. It lost electrons.",
          "gains": "Gaining negative electrons would make the rod negative. It lost electrons.",
          "gained electrons": "Gaining negative electrons would make the rod negative. It lost electrons.",
          "gain electrons": "Gaining negative electrons would make the rod negative. It lost electrons.",
          "it gained electrons": "Gaining negative electrons would make the rod negative. It lost electrons.",
          "gained protons": "Protons can't move. The rod lost electrons.", "gain protons": "Protons can't move. The rod lost electrons.",
          "lost protons": "Protons can't move. The rod lost electrons.", "neither": "Its charge changed, so electrons moved: it lost them.",
          "both": "Only electrons move, and the rod lost them."},
      accept_if=[["lost", "electron"], ["lose", "electron"], ["loses", "electron"], ["loss", "electron"], ["losing", "electron"]],
      reject_words=["gain", "gained", "gains", "not", "didnt", "neither"],
      not_with=["S70-20", "S70-22", "S70-23", "S70-24", "S70-27"])

typed("S70-30", "P2.24", 1, "After it has been rubbed, a balloon has more electrons than protons. What type of charge does it have?", "One word",
      ["negative", "negatively charged", "negative charge", "a negative charge", "it is negative", "its negative", "negatively", "neg", "minus",
       "negative (-)", "it is negatively charged", "it has a negative charge", "an overall negative charge"],
      ["positive", "positively charged", "positive charge", "neutral", "no charge", "uncharged", "static", "both"],
      ["Negative", "negative", "negitive", "negativ", "negatively charged", "a negative charge", "it's negative", "it is negatively charged"],
      ["positive", "positively charged", "neutral", "no charge", "uncharged", "static"],
      "Electrons are negative. An object with more electrons than protons has an overall negative charge.",
      ["electron", "negative charge"],
      rw={"positive": "Electrons are negative, so extra electrons make it negative.", "positively charged": "Electrons are negative, so extra electrons make it negative.",
          "positive charge": "Electrons are negative, so extra electrons make it negative.",
          "neutral": "Neutral means equal numbers of protons and electrons. Extra electrons make it negative.",
          "no charge": "Neutral means equal numbers of protons and electrons. Extra electrons make it negative.",
          "uncharged": "Neutral means equal numbers of protons and electrons. Extra electrons make it negative.",
          "static": "Say which type of charge: negative.", "both": "It has more electrons than protons, so overall it is negative."},
      accept_if=[["negative"], ["negatively"]], reject_words=["positive", "positively", "not", "neutral"],
      not_with=["S70-20", "S70-22", "S70-24", "S70-26", "S70-28"])

# ---------- S70 Spot the error practice ----------
spot("S70-61", "P2.24", 1, "A student explains why a balloon becomes negatively charged when it is rubbed on dry hair.",
     ["Rubbing moves electrons from the balloon onto the hair.", "So the balloon has more electrons than protons.",
      "So the balloon is negatively charged.", "The hair is left positively charged."], 0,
     [o("Rubbing moves electrons from the hair onto the balloon.", True),
      o("Rubbing moves protons from the hair onto the balloon.", why="Protons can't move, and gaining protons would make the balloon positive anyway."),
      o("Rubbing makes new electrons on the balloon.", why="Rubbing doesn't make charge. It moves electrons from the hair to the balloon."),
      o("Rubbing makes new protons on the balloon.", why="Rubbing doesn't make charge, and protons can't move. Electrons move from the hair to the balloon.")],
     "To end up negative, the balloon must gain electrons. They come from the hair, which is left positive.",
     ["electron", "friction"], practice=True)

spot("S70-62", "P2.23", 2, "A student plans how to show that a rubbed rod is charged.",
     ["Rub an acetate rod with a dry cloth.", "Hold the rod just above some small pieces of paper.",
      "If the paper is pushed away, the rod is charged.", "Repeat with other cloths and compare."], 2,
     [o("If the paper is pulled up to it, the rod is charged.", True),
      o("If the paper is pulled up to it, the rod is uncharged.", why="An uncharged rod can't pull the paper. Attracting the paper shows the rod is charged."),
      o("If the paper is pushed away, the rod is positive.", why="The paper is uncharged, so a charged rod of either sign pulls it up rather than pushing it away."),
      o("If the paper is pushed away, the rod is negative.", why="The paper is uncharged, so a charged rod of either sign pulls it up rather than pushing it away.")],
     "A charged rod attracts small pieces of uncharged paper, whatever the sign of its charge, so the paper jumps up to it.",
     ["attract", "friction"], practice=True)

spot("S70-63", "P2.23", 2, "A student measures how far a charged rod pushes a hanging ball four times: 3.4 cm, 3.6 cm, 6.1 cm and 3.5 cm. She works out the mean.",
     ["Readings: 3.4 cm, 3.6 cm, 6.1 cm, 3.5 cm", "Mean = (3.4 + 3.6 + 6.1 + 3.5) ÷ 4", "= 16.6 ÷ 4", "= 4.15 cm"], 1,
     [o("Mean = (3.4 + 3.6 + 3.5) ÷ 3", True),
      o("Mean = (3.4 + 3.6 + 3.5) ÷ 4", why="She left out the anomaly, so only three readings remain: divide by 3."),
      o("Mean = (3.4 + 3.6 + 6.1 + 3.5) ÷ 3", why="6.1 cm is anomalous and must be left out, and then there are three readings."),
      o("Mean = (3.4 + 6.1 + 3.5) ÷ 3", why="That leaves out a good reading (3.6 cm) and keeps the anomaly (6.1 cm).")],
     "6.1 cm doesn't fit the pattern, so it is anomalous. Leave it out: mean = (3.4 + 3.6 + 3.5) ÷ 3 = 3.5 cm.",
     ["mean", "anomalous result"], carried=[2, 3], practice=True)

spot("S70-64", "P2.24", 2, "A student explains why a glass rod becomes positively charged when it is rubbed with silk.",
     ["The rod and the silk start uncharged.", "Rubbing moves electrons from the rod onto the silk.",
      "So the silk now has more electrons than protons.", "So the rod gains positive charge from the silk."], 3,
     [o("So the rod is left with more protons than electrons.", True),
      o("So the rod is left with fewer protons than electrons.", why="That would make the rod negative. It lost electrons, so it has fewer electrons than protons."),
      o("So the rod gains protons from the silk.", why="Protons can't move. The rod is positive because it lost electrons."),
      o("So the rod gains electrons from the silk.", why="Line 2 says the rod lost electrons to the silk. Gaining electrons would make it negative.")],
     "The rod lost electrons, so it has more protons than electrons and is positive. Positive charge never moves.",
     ["electron", "proton"], practice=True)


# =====================================================================
# S71 Forces between charges
# =====================================================================

# ---------- P2.25 like charges repel, unlike charges attract ----------
cols("S71-01", "P2.25", 1, "Two small charged balls hang near each other on threads. What happens in each case? Choose one answer in each column.",
     [("Both positive", [o("They repel", True), o("They attract", why="Like charges repel. Two positive charges push each other apart."),
                         o("No force", why="Both balls are charged, so there is a force: like charges repel.")]),
      ("Both negative", [o("They repel", True), o("They attract", why="Like charges repel. Two negative charges push each other apart."),
                         o("No force", why="Both balls are charged, so there is a force: like charges repel.")]),
      ("One positive, one negative", [o("They attract", True), o("They repel", why="Unlike (opposite) charges attract each other."),
                                      o("No force", why="Both balls are charged, so there is a force: unlike charges attract.")])],
     "Like charges repel; unlike charges attract. It is the type of charge that matters, not whether it is positive or negative.",
     ["like charges", "unlike charges", "repel", "attract"], not_with=["S71-02", "S71-03"])

typed("S71-02", "P2.25", 1, "Two balloons both carry negative charge. They hang near each other on threads. What do they do to each other?", "One or two words",
      ["repel", "they repel", "repel each other", "they repel each other", "repels", "repulsion", "push apart", "they push apart", "push each other away",
       "they push each other away", "push away", "move apart", "they move apart", "move away from each other", "they move away from each other",
       "repulse", "repulse each other", "spread apart", "swing apart", "they swing apart", "push each other apart", "repelling", "they are repelled"],
      ["attract", "attract each other", "they attract", "pull together", "stick together", "nothing", "cancel out", "neutralise", "attraction", "they attract each other"],
      ["Repel", "they repel", "repell", "repel eachother", "they push each other away", "push apart", "they swing apart", "they move away from each other",
       "repulsion", "they repel because like charges repel", "they repel each other"],
      ["attract", "they attract", "pull together", "stick together", "nothing", "they attract each other", "they don't repel"],
      "Like charges repel. Two negative balloons push each other apart, so they swing away from each other.",
      ["like charges", "repel"],
      rw={"attract": "Two negative charges are like charges, and like charges repel.", "attract each other": "Two negative charges are like charges, and like charges repel.",
          "they attract": "Two negative charges are like charges, and like charges repel.", "they attract each other": "Two negative charges are like charges, and like charges repel.",
          "attraction": "Two negative charges are like charges, and like charges repel.",
          "pull together": "Two negative charges are like charges, and like charges repel.", "stick together": "Two negative charges are like charges, and like charges repel.",
          "nothing": "Both are charged, so there is a force between them: like charges repel.",
          "cancel out": "The charges don't cancel: they are the same type, so they repel.", "neutralise": "The charges don't cancel: they are the same type, so they repel."},
      accept_if=[["repel"], ["repels"], ["repelled"], ["repelling"], ["repulsion"], ["repulse"], ["push", "apart"], ["push", "away"], ["pushes", "away"],
                 ["move", "apart"], ["move", "away"], ["swing", "apart"], ["swing", "away"], ["spread"]],
      reject_words=["attract", "attracts", "attraction", "together", "not", "dont", "don't", "pull", "towards", "closer"],
      not_with=["S71-01", "S71-04", "S71-12", "S71-14", "S71-09"])

typed("S71-03", "P2.25", 1, "A positively charged rod is held near a negatively charged ball hanging on a thread. What kind of force acts between them?", "One or two words",
      ["attraction", "attract", "attractive", "attractive force", "an attractive force", "they attract", "attract each other", "they attract each other",
       "force of attraction", "a force of attraction", "electrostatic attraction", "pull", "a pull", "pulling force", "pull together", "attracting",
       "attracts", "a pulling force", "attractive electrostatic force"],
      ["repulsion", "repel", "repulsive", "push", "magnetic", "magnetism", "no force", "gravity", "friction", "repulsive force", "magnetic force", "they repel"],
      ["Attraction", "attract", "atraction", "attractive force", "they attract each other", "a pull", "force of attraction", "electrostatic attraction",
       "an attractive electrostatic force", "they pull towards each other"],
      ["repulsion", "repel", "push", "magnetic", "no force", "gravity", "repulsive force", "magnetic attraction", "they repel each other"],
      "Unlike (opposite) charges attract. A positive rod and a negative ball pull towards each other.",
      ["unlike charges", "attract"],
      rw={"repulsion": "Positive and negative are unlike charges, and unlike charges attract.", "repel": "Positive and negative are unlike charges, and unlike charges attract.",
          "repulsive": "Positive and negative are unlike charges, and unlike charges attract.", "push": "Positive and negative are unlike charges, and unlike charges attract.",
          "repulsive force": "Positive and negative are unlike charges, and unlike charges attract.", "they repel": "Positive and negative are unlike charges, and unlike charges attract.",
          "magnetic": "This is an electrostatic force between charges, not a magnetic one.", "magnetism": "This is an electrostatic force between charges, not a magnetic one.",
          "magnetic force": "This is an electrostatic force between charges, not a magnetic one.",
          "no force": "Both are charged, so there is a force: unlike charges attract.", "gravity": "The force here is between the charges: unlike charges attract.",
          "friction": "Friction charged them, but the force between them is attraction."},
      accept_if=[["attract"], ["attracts"], ["attraction"], ["attractive"], ["attracting"], ["attracted"], ["pull"], ["pulls"], ["pulling"], ["towards"]],
      reject_words=["not", "repel", "repels", "repulsion", "repulsive", "push", "away", "magnetic", "magnetism", "apart"],
      not_with=["S71-01", "S71-04", "S71-12", "S71-18", "S71-14"])

mcq("S71-04", "P2.25", 1, "Two balloons hang side by side on threads. Balloon X is {sx} charged and balloon Y is {sy} charged. What happens?",
    [o("{right}", True), o("{wrong}", why="{ww}"),
     o("They both hang straight down.", why="Both balloons are charged, so there is a force between them."),
     o("Only balloon X moves; Y stays still.", why="Each balloon pushes or pulls on the other, so both move.")],
    "Like charges repel; unlike charges attract. The force acts on both objects, so both balloons move.",
    ["like charges", "unlike charges"], not_with=["S71-02", "S71-03"],
    variants=[{"sx": "negatively", "sy": "negatively", "right": "They swing apart.", "wrong": "They swing towards each other.", "ww": "Both are negative: like charges repel, so they push apart."},
              {"sx": "positively", "sy": "positively", "right": "They swing apart.", "wrong": "They swing towards each other.", "ww": "Both are positive: like charges repel, so they push apart."},
              {"sx": "negatively", "sy": "positively", "right": "They swing towards each other.", "wrong": "They swing apart.", "ww": "One is negative and one positive: unlike charges attract."},
              {"sx": "positively", "sy": "negatively", "right": "They swing towards each other.", "wrong": "They swing apart.", "ww": "One is positive and one negative: unlike charges attract."}])

mcq("S71-05", "P2.25", 2, "A {s} charged rod is brought near a small ball hanging on a thread. The ball swings away from the rod. What charge does the ball have?",
    [o("{same}", True), o("{opp}", why="Unlike charges attract, so a {oppl} ball would swing towards the rod."),
     o("No charge", why="An uncharged ball would be pulled towards a charged rod, not pushed away."),
     o("Either positive or negative", why="Only a charge like the rod's is repelled, so the ball must be {samel}.")],
    "Being pushed away (repulsion) only happens between like charges, so the ball has the same charge as the rod: {samel}.",
    ["like charges", "repel"], not_with=["S71-08"],
    variants=[{"s": "negatively", "same": "Negative", "opp": "Positive", "samel": "negative", "oppl": "positive"},
              {"s": "positively", "same": "Positive", "opp": "Negative", "samel": "positive", "oppl": "negative"}])

twotier("S71-06", "P2.25", 3, "A {s} charged rod is brought near a small ball hanging on a thread. The ball is pulled towards the rod.",
        "Does this prove that the ball is charged?",
        [o("No", True), o("Yes", why="A charged rod also pulls uncharged objects towards it, so attraction alone doesn't prove the ball is charged.")],
        "Why?",
        [o("Uncharged objects are pulled by a charged rod too.", True, sup="No"),
         o("The ball would need to touch the rod to be charged.", why="An object can be charged without touching the rod. The point is that uncharged objects are attracted too.", sup="No"),
         o("Only objects with unlike charges can attract.", why="Unlike charges attract, but a charged rod also attracts uncharged objects.", sup="Yes"),
         o("Uncharged objects feel no pull from a charged rod at all.", why="They do: a charged rod attracts small uncharged objects such as paper.", sup="Yes")],
        "Attraction could mean the ball has the opposite charge, or no charge at all. Only repulsion proves an object is charged (with the same charge as the rod).",
        ["attract", "repel"], not_with=["S71-11", "S71-24"],
        variants=[{"s": "negatively"}, {"s": "positively"}])

FB_DIST = "The force between charges gets weaker as they get further apart, and stronger as they get closer. A bigger force moves the ball further."
mcq("S71-07", "P2.25", 2, "A charged rod is held near a hanging charged ball, and the ball swings away. The rod is then moved {dir} the ball. What happens?",
    [o("{k}", True), o("{w1}", why="{y1}"), o("{w2}", why="{y2}"), o("{w3}", why="{y3}")],
    FB_DIST, ["repel", "electrostatic force"],
    variants=[{"dir": "further from", "k": "The force gets weaker, so the ball moves less.",
               "w1": "The force gets stronger, so the ball moves more.", "y1": "Moving the charges apart makes the force weaker, not stronger.",
               "w2": "The force gets weaker, so the ball moves more.", "y2": "A weaker force pushes the ball less far, not further.",
               "w3": "The force gets stronger, so the ball moves less.", "y3": "Moving the charges apart makes the force weaker, and a weaker force moves the ball less."},
              {"dir": "closer to", "k": "The force gets stronger, so the ball moves more.",
               "w1": "The force gets weaker, so the ball moves less.", "y1": "Moving the charges closer makes the force stronger, not weaker.",
               "w2": "The force gets weaker, so the ball moves more.", "y2": "Moving the charges closer makes the force stronger, and a weaker force couldn't move it more.",
               "w3": "The force gets stronger, so the ball moves less.", "y3": "A stronger force pushes the ball further, not less far."}])

mcq("S71-08", "P2.25", 3, "A small charged ball hangs in front of a ruler, resting at the 5.0 cm mark. A {s} charged rod is held to the right of the ball, beyond the 10 cm end of the ruler. The ball moves to the {p} cm mark. What charge is on the ball?",
    [o("{k}", True), o("{w}", why="{ww}"), o("Not enough information to tell", why="{wn}")],
    "The ball moved {way} the rod (from 5.0 cm to {p} cm). {rule}",
    ["like charges", "unlike charges"], not_with=["S71-05"],
    variants=[{"s": "positively", "p": "3.6", "k": "Positive", "w": "Negative", "way": "away from", "ww": "A negative ball would be pulled towards a positive rod, to a mark above 5.0 cm.",
               "wn": "The direction tells you: it moved away from the rod, so it was repelled, and only like charges repel.", "rule": "It was repelled, so it has the same charge as the rod: positive."},
              {"s": "positively", "p": "6.4", "k": "Negative", "w": "Positive", "way": "towards", "ww": "A positive ball would be pushed away from a positive rod, to a mark below 5.0 cm.",
               "wn": "The direction tells you: it moved towards the rod, so it was attracted. A charged ball attracted to a positive rod must be negative.", "rule": "It was attracted, and the ball is charged, so it has the opposite charge to the rod: negative."},
              {"s": "negatively", "p": "3.8", "k": "Negative", "w": "Positive", "way": "away from", "ww": "A positive ball would be pulled towards a negative rod, to a mark above 5.0 cm.",
               "wn": "The direction tells you: it moved away from the rod, so it was repelled, and only like charges repel.", "rule": "It was repelled, so it has the same charge as the rod: negative."},
              {"s": "negatively", "p": "6.2", "k": "Positive", "w": "Negative", "way": "towards", "ww": "A negative ball would be pushed away from a negative rod, to a mark below 5.0 cm.",
               "wn": "The direction tells you: it moved towards the rod, so it was attracted. A charged ball attracted to a negative rod must be positive.", "rule": "It was attracted, and the ball is charged, so it has the opposite charge to the rod: positive."}])

mcq("S71-09", "P2.25", 2, "{ctx} Why do they spread apart?",
    [o("{E} has the same charge, so they repel each other.", True),
     o("{E} has the same charge, so they attract each other.", why="Like charges repel, they don't attract. Attraction would pull them together."),
     o("They have opposite charges, so they repel each other.", why="Opposite charges attract, they don't repel. They all got the same charge from the same source."),
     o("They have opposite charges, so they attract each other.", why="They all got the same charge, and attraction would pull them together, not spread them apart.")],
    "Each one gets the same type of charge, and like charges repel, so they push each other apart. Say both parts: the same charge, and so they repel.",
    ["like charges", "repel"], not_with=["S71-02"],
    variants=[{"ctx": "A girl touches the charged dome of a Van de Graaff generator. Her hairs stand up and spread apart.", "E": "Each hair"},
              {"ctx": "Several thin plastic strips are rubbed with the same cloth and held together at the top. The strips spread apart.", "E": "Each strip"}])

mcq("S71-10", "P2.25", 2, "Extra electrons are put onto {obj}. They spread out over its whole surface. Why?",
    [o("The electrons all have the same charge, so they repel each other.", True),
     o("The electrons all have the same charge, so they attract each other.", why="Like charges repel. If they attracted, they would bunch together instead of spreading out."),
     o("The electrons have a mix of charges, so they repel each other.", why="Every electron has the same, negative, charge. That is why they repel."),
     o("The electrons have a mix of charges, so they attract each other.", why="Every electron has the same, negative, charge, so they repel and spread out.")],
    "All electrons carry the same negative charge. Like charges repel, so extra electrons push each other as far apart as they can: over the whole surface.",
    ["electron", "like charges", "repel"],
    variants=[{"obj": "a metal sphere on an insulating stand"}, {"obj": "the metal dome of a Van de Graaff generator"}])

multi("S71-12", "P2.25", 2, "Which of these statements about charged objects are true? Choose all that apply.",
      [o("{t1}", True), o("{t2}", True), o("{t3}", True), o("{f1}", why="{y1}"), o("{f2}", why="{y2}"), o("{f3}", why="{y3}")],
      "Like charges repel and unlike charges attract. The force acts without touching, and it gets weaker as the charges move further apart.",
      ["like charges", "unlike charges"], not_with=["S71-02", "S71-03", "S71-07"],
      variants=[{"t1": "Two negatively charged objects repel each other.", "t2": "A positive and a negative charge attract each other.",
                 "t3": "The force gets weaker as the charges move apart.",
                 "f1": "Two positively charged objects attract each other.", "y1": "Two positive charges are like charges, so they repel.",
                 "f2": "Charges must touch to exert a force on each other.", "y2": "Charged objects exert forces on each other without touching.",
                 "f3": "The size of the force does not depend on the distance.", "y3": "The force gets weaker as the charges move apart, and stronger as they get closer."},
                {"t1": "Two positive charges repel each other.", "t2": "Charged objects can push or pull without touching.",
                 "t3": "The force gets stronger as the charges get closer.",
                 "f1": "Two negative charges attract each other.", "y1": "Two negative charges are like charges, so they repel.",
                 "f2": "Positive and negative charges repel each other.", "y2": "Positive and negative are unlike charges, so they attract.",
                 "f3": "The force is the same however far apart they are.", "y3": "The force gets weaker as the charges move apart."}])

typed("S71-13", "P2.25", 1, "Charged objects push or pull on each other without touching. What name is given to this kind of force?", "One or two words",
      ["electrostatic", "electrostatic force", "electrostatic forces", "an electrostatic force", "electric force", "electrical force", "electrostatic attraction",
       "electrostatic repulsion", "static force", "static", "static electricity", "electric", "electrical", "electromagnetic", "electromagnetic force",
       "static electric force", "electrostatics", "electric field force", "electrostatic attraction or repulsion", "coulomb force",
       "non contact electrostatic force"],
      ["magnetic", "magnetic force", "magnetism", "gravity", "gravitational", "gravitational force", "friction", "contact force", "nuclear", "strong force",
       "tension", "upthrust", "non contact", "non contact force", "reaction force"],
      ["Electrostatic", "electrostatic force", "electrostatik", "electro static", "electric force", "static", "electrostatic forces", "electrical force",
       "a non-contact electrostatic force"],
      ["magnetic", "gravity", "friction", "contact force", "magnetic force", "tension", "non-contact"],
      "The force between charged objects is the electrostatic force. It is a non-contact force: like charges repel and unlike charges attract.",
      ["electrostatic force"],
      rw={"magnetic": "Magnetic forces act between magnets and magnetic materials. Between charges it is the electrostatic force.",
          "magnetic force": "Magnetic forces act between magnets and magnetic materials. Between charges it is the electrostatic force.",
          "magnetism": "Magnetic forces act between magnets and magnetic materials. Between charges it is the electrostatic force.",
          "gravity": "Gravity acts between masses. Between charges it is the electrostatic force.",
          "gravitational": "Gravity acts between masses. Between charges it is the electrostatic force.",
          "gravitational force": "Gravity acts between masses. Between charges it is the electrostatic force.",
          "friction": "Friction can charge objects, but the force between charges is the electrostatic force.",
          "contact force": "These objects don't touch. The force between charges is the electrostatic force.",
          "non contact": "True, it is non-contact, but name it: the electrostatic force.",
          "non contact force": "True, it is non-contact, but name it: the electrostatic force.",
          "nuclear": "Between charged objects the force is the electrostatic force.", "strong force": "Between charged objects the force is the electrostatic force.",
          "tension": "Between charged objects the force is the electrostatic force.", "upthrust": "Between charged objects the force is the electrostatic force.",
          "reaction force": "Between charged objects the force is the electrostatic force."},
      accept_if=[["electrostatic"], ["electric"], ["electrical"], ["static"]], reject_words=["magnetic", "magnetism", "gravity", "gravitational", "not"])

spot("S71-14", "P2.25", 2, "Two polythene rods are rubbed with the same woollen cloth. One rod hangs from a thread, and the other is brought near it. A student explains what happens.",
     ["Both rods gain electrons from the cloth.", "So both rods are negatively charged.", "Like poles repel each other.", "So the hanging rod swings away."], 2,
     [o("Like charges repel each other.", True),
      o("Like charges attract each other.", why="Like charges repel, which is why the hanging rod swings away."),
      o("Unlike poles repel each other.", why="Charges aren't poles: poles belong to magnets. And unlike poles attract. Like charges repel."),
      o("Unlike charges repel each other.", why="Unlike charges attract. Both rods are negative, so they have like charges, which repel.")],
     "Talk about charges, not poles: poles are for magnets. Both rods are negative, and like charges repel, so the hanging rod swings away.",
     ["like charges", "repel"], not_with=["S71-02", "S71-03"])

mcq("S71-15", "P2.25", 1, "Which pair of particles {verb} each other?",
    [o("{k}", True), o("{w1}", why="{y1}"), o("{w2}", why="{y2}"), o("{w3}", why="{y3}")],
    "Electrons are negative, protons are positive and neutrons have no charge. Like charges repel; unlike charges attract; a neutron feels no electrostatic force.",
    ["like charges", "unlike charges", "electron", "proton"],
    variants=[{"verb": "repel", "k": "Two electrons", "w1": "An electron and a proton", "y1": "An electron and a proton have unlike charges, so they attract.",
               "w2": "An electron and a neutron", "y2": "A neutron has no charge, so there is no electrostatic force on it.",
               "w3": "A proton and a neutron", "y3": "A neutron has no charge, so there is no electrostatic force on it."},
              {"verb": "repel", "k": "Two protons", "w1": "A proton and an electron", "y1": "A proton and an electron have unlike charges, so they attract.",
               "w2": "A proton and a neutron", "y2": "A neutron has no charge, so there is no electrostatic force on it.",
               "w3": "An electron and a neutron", "y3": "A neutron has no charge, so there is no electrostatic force on it."},
              {"verb": "attract", "k": "A proton and an electron", "w1": "Two protons", "y1": "Two protons have like charges, so they repel.",
               "w2": "Two electrons", "y2": "Two electrons have like charges, so they repel.",
               "w3": "A proton and a neutron", "y3": "A neutron has no charge, so there is no electrostatic force on it."}])

mcq("S71-18", "P2.25", 2, "A {s} charged dust particle is between two metal plates. The left plate is positive and the right plate is negative. Which way does the particle move?",
    [o("{k}", True), o("{w1}", why="{y1}"),
     o("Towards the positive plate, because like charges attract.", why="Like charges repel; they never attract."),
     o("Towards the negative plate, because like charges attract.", why="Like charges repel; they never attract.")],
    "The particle is attracted to the plate with the opposite charge and repelled by the plate with the same charge, so the resultant force is towards the {to} plate.",
    ["unlike charges", "attract"], not_with=["S71-03"],
    variants=[{"s": "negatively", "to": "positive", "k": "Towards the positive plate, because unlike charges attract.",
               "w1": "Towards the negative plate, because unlike charges attract.", "y1": "The negative plate has the same charge as the particle, so it repels it."},
              {"s": "positively", "to": "negative", "k": "Towards the negative plate, because unlike charges attract.",
               "w1": "Towards the positive plate, because unlike charges attract.", "y1": "The positive plate has the same charge as the particle, so it repels it."}])

# ---------- P2.26 explaining static in terms of electron movement ----------
twotier("S71-11", "P2.26", 2, "A {s} charged rod is held near a thin, steady stream of water from a tap.",
        "What happens to the stream?",
        [o("It bends towards the rod", True),
         o("It bends away from the rod", why="The stream is attracted, whatever the rod's charge. Saying it is repelled is a common exam mistake."),
         o("It carries on straight down", why="A charged rod attracts the uncharged water, so the stream bends towards it.")],
        "Why?",
        [o("A charged rod attracts uncharged things, whatever its charge.", True, sup="It bends towards the rod"),
         o("Tap water has the opposite charge to the rod.", why="Tap water is uncharged. The rod attracts it anyway, whatever the rod's charge.", sup="It bends towards the rod"),
         o("Tap water has the same charge as the rod.", why="Tap water is uncharged, so it isn't repelled. The rod attracts it.", sup="It bends away from the rod"),
         o("Tap water is uncharged, so the rod exerts no force on it.", why="A charged rod attracts uncharged objects too, such as paper and water.", sup="It carries on straight down")],
        "A charged object attracts small uncharged objects, such as bits of paper or a stream of water, whether the object is positive or negative.",
        ["attract"], not_with=["S71-06", "S71-24"],
        variants=[{"s": "negatively"}, {"s": "positively"}])

mcq("S71-20", "P2.26", 2, "{ctx} and feels a small electric shock. What causes the shock?",
    [o("Electrons flow suddenly between the person and the metal.", True),
     o("Protons flow suddenly between the person and the metal.", why="Protons can't move: they are held in the nuclei. The shock is electrons flowing."),
     o("Electrons are made by friction and stored in the metal.", why="Friction doesn't make electrons; it moves them. The person became charged, and electrons flow when they touch the metal."),
     o("Protons are made by friction and stored in the metal.", why="Friction doesn't make charge, and protons can't move. The shock is electrons flowing between the person and the metal.")],
    "Friction moved electrons onto or off the person, so they became charged. Touching the metal lets electrons flow suddenly between them, which is the shock.",
    ["electron", "friction"], not_with=["S71-30"],
    variants=[{"ctx": "A person walks across a nylon carpet in rubber-soled shoes, then touches a metal door handle"},
              {"ctx": "A passenger slides across a car seat as she gets out, then touches the metal car door"},
              {"ctx": "A child bounces on a trampoline for a while, then touches its metal frame"}])

mcq("S71-21", "P2.26", 2, "A {s} charged metal sphere stands on an insulating base. It is touched with a wire connected to earth, and it becomes uncharged. What happened?",
    [o("{k}", True), o("{w1}", why="{y1}"),
     o("Protons flowed from the sphere to earth.", why="Protons can't move: they are held in the nuclei. Only electrons flow."),
     o("Protons flowed from earth to the sphere.", why="Protons can't move: they are held in the nuclei. Only electrons flow.")],
    "Only electrons flow. A negative object is earthed by electrons flowing off it to earth; a positive object by electrons flowing onto it from earth. Then it is neutral.",
    ["electron", "earth"], not_with=["S71-22"],
    variants=[{"s": "negatively", "k": "Electrons flowed from the sphere to earth.", "w1": "Electrons flowed from earth to the sphere.",
               "y1": "That would add even more negative charge. A negative sphere loses its extra electrons to earth."},
              {"s": "positively", "k": "Electrons flowed from earth to the sphere.", "w1": "Electrons flowed from the sphere to earth.",
               "y1": "Losing electrons would make it even more positive. Electrons flow onto it from earth to make it neutral."}])

mcq("S71-22", "P2.26", 3, "A charged {obj} is connected to earth through a sensitive ammeter. The ammeter shows a current for a moment, then reads zero. Why does the current stop?",
    [o("The {obj} is now uncharged, so electrons stop flowing.", True),
     o("The {obj} is still charged, but electrons stop flowing.", why="If it were still charged, electrons would keep flowing until it was neutral."),
     o("The ammeter has used up the electrons that flowed.", why="An ammeter doesn't use up charge. The flow stops because the {obj} is now neutral."),
     o("The wire's resistance has stopped the electrons.", why="Resistance only limits a current. The flow stops because the {obj} is now neutral.")],
    "Electrons flow to or from earth only while the {obj} is charged. Once it is neutral there is nothing to drive them, so the current falls to zero.",
    ["electron", "earth", "current"], not_with=["S71-21"],
    variants=[{"obj": "metal sphere"}, {"obj": "metal dome"}])

mcq("S71-23", "P2.26", 2, "{ctx} Why?",
    [o("Electrons moved between them, so they have opposite charges, which attract.", True),
     o("Electrons moved between them, so they have like charges, which attract.", why="Like charges repel. Electrons moved from one to the other, leaving them with opposite charges."),
     o("Protons moved between them, so they have opposite charges, which attract.", why="Protons can't move: they are held in the nuclei. Only electrons moved."),
     o("Protons moved between them, so they have like charges, which attract.", why="Protons can't move, and like charges repel. Electrons moved, leaving opposite charges.")],
    "Rubbing moved electrons from one to the other. One gained electrons (negative) and one lost them (positive). Opposite charges attract, so they cling together.",
    ["electron", "friction", "unlike charges"],
    variants=[{"ctx": "A wool sock and a nylon shirt rub together in a tumble dryer. Afterwards they cling together."},
              {"ctx": "A balloon is rubbed on a woollen jumper. Afterwards the balloon clings to that jumper."}])

mcq("S71-24", "P2.26", 3, "{ctx} Which statement explains this?",
    [o("{k}", True), o("{w1}", why="{y1}"), o("{w2}", why="{y2}"), o("{w3}", why="{y3}")],
    "A charged object makes electrons in a nearby uncharged object move a little, so the near side gets the opposite charge. Opposite charges attract.",
    ["electron", "attract"], not_with=["S71-06", "S71-11"],
    variants=[{"ctx": "A negatively charged balloon is held against an uncharged wall, and it sticks.",
               "k": "Electrons in the wall are pushed back, leaving its surface positive.",
               "w1": "Protons in the wall are pulled forward, making its surface positive.", "y1": "Protons can't move: they are held in the nuclei. Electrons move.",
               "w2": "Electrons jump from the balloon, making the wall's surface positive.", "y2": "Gaining electrons would make the wall negative, and like charges repel.",
               "w3": "The wall's surface is always positive, so it attracts the balloon.", "y3": "The wall is uncharged until the balloon comes near."},
              {"ctx": "A positively charged rod is held just above some small pieces of uncharged paper, and they jump up to it.",
               "k": "Electrons in the paper are pulled nearer, making its top negative.",
               "w1": "Protons in the paper are pushed away, making its top negative.", "y1": "Protons can't move: they are held in the nuclei. Electrons move.",
               "w2": "Electrons jump from the rod, making the paper's top negative.", "y2": "The paper jumps up before it touches the rod. Electrons in the paper move towards the rod.",
               "w3": "The paper's top is always negative, so it is attracted to the rod.", "y3": "The paper is uncharged until the rod comes near."}])

multi("S71-26", "P2.26", 2, "Which of these happen because electrons move from one object to another? Choose all that apply.",
      [o("{t1}", True), o("{t2}", True), o("{t3}", True), o("{f1}", why="{y1}"), o("{f2}", why="{y2}"), o("{f3}", why="{y3}")],
      "Static effects (charging by rubbing, shocks, sparks, earthing) all come from electrons moving onto or off objects. Magnets, gravity and light are something else.",
      ["electron"],
      variants=[{"t1": "A balloon becomes charged when rubbed on hair.", "t2": "Someone gets a shock touching a door handle after walking on a carpet.",
                 "t3": "A charged metal sphere loses its charge when touched by an earthed wire.",
                 "f1": "A magnet attracts an iron nail.", "y1": "That is magnetism, not static charge.",
                 "f2": "A dropped ball falls to the ground.", "y2": "That is gravity, not static charge.",
                 "f3": "A pencil looks bent in a glass of water.", "y3": "That is refraction of light, not static charge."},
                {"t1": "Clothes cling together after a tumble dryer.", "t2": "A spark jumps from a charged dome to an earthed sphere.",
                 "t3": "A plastic comb picks up bits of paper after combing hair.",
                 "f1": "A compass needle points north.", "y1": "That is magnetism, not static charge.",
                 "f2": "An apple hangs down on a spring balance.", "y2": "That is gravity, not static charge.",
                 "f3": "A rainbow forms when sunlight passes through rain.", "y3": "That is light being refracted, not static charge."}])

spot("S71-27", "P2.26", 2, "A cotton sock and a polyester shirt cling together after a tumble dryer. A student explains why.",
     ["The sock and the shirt rub together as the dryer turns.", "Electrons move from the sock to the shirt.",
      "So the shirt becomes positively charged.", "Opposite charges attract, so the sock and shirt cling together."], 2,
     [o("So the shirt becomes negatively charged.", True),
      o("So the sock becomes negatively charged.", why="The sock lost electrons, so it becomes positive. The shirt gained them, so it is negative."),
      o("So the shirt and the sock both become negative.", why="Only one of them gained electrons. The other lost them, so they have opposite charges."),
      o("So the shirt and the sock both become positive.", why="Only one of them lost electrons. The shirt gained them, so it is negative.")],
     "The shirt gained electrons, which are negative, so it becomes negative. The sock is left positive. Opposite charges attract.",
     ["electron", "unlike charges"])

mcq("S71-28", "P2.26", 2, "A {s} charged rod touches the metal cap of an electroscope. The thin metal leaf rises away from the metal stem it hangs on. Why?",
    [o("{k}", True), o("{w1}", why="{y1}"),
     o("Protons moved onto the leaf and stem, so both are positive and repel.", why="Protons can't move, even in metals. Only electrons move."),
     o("Protons moved off the leaf and stem, so both are negative and repel.", why="Protons can't move, even in metals. Only electrons move.")],
    "Only electrons move in metals. The leaf and stem get the same charge, and like charges repel, so the leaf rises.",
    ["electron", "like charges", "repel"],
    variants=[{"s": "negatively", "k": "Electrons moved onto the leaf and stem, so both are negative and repel.",
               "w1": "Electrons moved off the leaf and stem, so both are positive and repel.", "y1": "A negative rod gives electrons to the metal, so the leaf and stem become negative."},
              {"s": "positively", "k": "Electrons moved off the leaf and stem, so both are positive and repel.",
               "w1": "Electrons moved onto the leaf and stem, so both are negative and repel.", "y1": "A positive rod takes electrons from the metal, so the leaf and stem become positive."}])

mcq("S71-29", "P2.26", 3, "A small uncharged metal-coated ball hangs on a thread. A {s} charged rod attracts it. The ball touches the rod, then swings away from it. Why?",
    [o("{k}", True), o("{w1}", why="{y1}"), o("{w2}", why="{y2}"), o("{w3}", why="{y3}")],
    "When they touch, electrons move between the rod and the ball, so the ball gets the same type of charge as the rod. Like charges repel, so it swings away.",
    ["electron", "like charges"],
    variants=[{"s": "negatively", "k": "Electrons moved from the rod onto the ball, so they now have like charges.",
               "w1": "Electrons moved from the ball onto the rod, so they now have like charges.", "y1": "That would make the ball positive, the opposite of the negative rod.",
               "w2": "Electrons moved from the rod onto the ball, so they now have unlike charges.", "y2": "Gaining electrons from a negative rod makes the ball negative too: like charges.",
               "w3": "Electrons moved from the ball onto the rod, so they now have unlike charges.", "y3": "Unlike charges attract, so the ball would stay. It gained electrons, giving like charges."},
              {"s": "positively", "k": "Electrons moved from the ball onto the rod, so they now have like charges.",
               "w1": "Electrons moved from the rod onto the ball, so they now have like charges.", "y1": "That would make the ball negative, the opposite of the positive rod.",
               "w2": "Electrons moved from the ball onto the rod, so they now have unlike charges.", "y2": "Losing electrons to a positive rod makes the ball positive too: like charges.",
               "w3": "Electrons moved from the rod onto the ball, so they now have unlike charges.", "y3": "Unlike charges attract, so the ball would stay. It lost electrons, giving like charges."}])

mcq("S71-30", "P2.26", 2, "{ctx} What is the {what}?",
    [o("A sudden flow of electrons through the air", True),
     o("A sudden flow of protons through the air", why="Protons can't move: they are held in the nuclei. A spark is electrons flowing."),
     o("A burst of heat made by friction in the air", why="Friction charged the objects earlier, but the spark itself is electrons flowing through the air."),
     o("A burst of magnetism made by friction in the air", why="This has nothing to do with magnetism. The spark is electrons flowing through the air.")],
    "When enough charge builds up, electrons flow suddenly through the air between the charged object and the other object. That flow is the spark.",
    ["electron", "spark"], not_with=["S71-20", "S71-26"],
    variants=[{"ctx": "A spark jumps between the charged dome of a Van de Graaff generator and a nearby metal sphere connected to earth.", "what": "spark"},
              {"ctx": "In a thunderstorm, lightning strikes between a charged cloud and the ground.", "what": "lightning"}])

# ---------- S71 Spot the error practice ----------
spot("S71-61", "P2.25", 1, "Two balloons are rubbed on the same jumper and hung side by side. A student explains what happens.",
     ["Both balloons are rubbed on the same jumper.", "Both balloons gain electrons from the jumper.",
      "So both balloons become negatively charged.", "Unlike charges repel, so the balloons push apart."], 3,
     [o("Like charges repel, so the balloons push apart.", True),
      o("Like charges attract, so the balloons pull together.", why="Like charges repel, they don't attract."),
      o("Unlike charges attract, so the balloons pull together.", why="Both balloons are negative, so their charges are like, not unlike, and like charges repel."),
      o("Unlike poles repel, so the balloons push apart.", why="Charges aren't poles: poles belong to magnets. Both balloons are negative, and like charges repel.")],
     "Both balloons are negative, so they have like charges. Like charges repel, so they push apart.",
     ["like charges", "repel"], practice=True)

spot("S71-62", "P2.26", 2, "A negatively charged metal sphere is touched with a wire connected to earth. A student explains what happens.",
     ["The metal sphere is negatively charged.", "It is touched with a wire connected to earth.",
      "Protons flow up the wire from earth onto the sphere.", "So the sphere becomes uncharged."], 2,
     [o("Electrons flow down the wire from the sphere to earth.", True),
      o("Electrons flow up the wire from earth onto the sphere.", why="That would make the sphere more negative. Its extra electrons flow away to earth."),
      o("Protons flow down the wire from the sphere to earth.", why="Protons can't move: they are held in the nuclei. Only electrons flow."),
      o("Neutrons flow up the wire from earth onto the sphere.", why="Neutrons have no charge and stay in the nuclei, so they can't change the sphere's charge. Electrons flow.")],
     "Only electrons move. The sphere has extra electrons, and they flow down the wire to earth until it is neutral.",
     ["electron", "earth"], practice=True)

spot("S71-63", "P2.26", 2, "A driver gets a small shock when she touches the car door after sliding across the seat. A student explains why.",
     ["The driver slides across the car seat.", "Friction moves protons between the driver and the seat.",
      "So the driver becomes charged.", "When she touches the door, charge flows and she feels a shock."], 1,
     [o("Friction moves electrons between the driver and the seat.", True),
      o("Friction moves neutrons between the driver and the seat.", why="Neutrons have no charge and stay in the nuclei. Electrons move."),
      o("Friction makes new electrons on the seat.", why="Friction doesn't make charge. It moves electrons between the driver and the seat."),
      o("Friction makes new neutrons on the seat.", why="Friction doesn't make particles, and neutrons have no charge. Electrons move between the driver and the seat.")],
     "Rubbing moves electrons, never protons. The driver becomes charged, and electrons flow between her and the car door when she touches it.",
     ["electron", "friction"], practice=True)

spot("S71-64", "P2.26", 2, "A girl touches the positively charged dome of a Van de Graaff generator, and her hair stands on end. A student explains why.",
     ["Positive charge flows from the dome onto her hair.", "Each hair is left with the same type of charge.",
      "Like charges repel.", "So the hairs push away from each other."], 0,
     [o("Electrons flow from her hair onto the dome.", True),
      o("Electrons flow from the dome onto her hair.", why="That would make her hair negative. A positive dome takes electrons from her, so her hair becomes positive."),
      o("Protons flow from the dome onto her hair.", why="Protons can't move: they are held in the nuclei. Only electrons flow."),
      o("Protons flow from her hair onto the dome.", why="Protons can't move: they are held in the nuclei. Only electrons flow.")],
     "Positive charge never moves. The positive dome pulls electrons from the girl, so each hair is left positive. Like charges repel, so the hairs spread out.",
     ["electron", "like charges"], practice=True)


# =====================================================================
# S72 Static: dangers and uses
# =====================================================================

# ---------- P2.27 dangers of static charge ----------
mcq("S72-01", "P2.27", 2, "What is the main danger from static charge when {ctx}?",
    [o("Charge builds up and a spark could ignite the fuel vapour.", True),
     o("Charge builds up and could give a worker an electric shock.", why="Exams treat a shock as the wrong answer here. The main danger is a spark igniting the fuel vapour, causing a fire or explosion."),
     o("Charge builds up and could damage the electronic equipment.", why="Exams don't credit damage to electronics here. The main danger is a spark igniting the fuel vapour."),
     o("Friction heats the hose until it is hot enough to start a fire.", why="The rubbing doesn't make enough heat to start a fire. The danger is a spark from the built-up charge igniting the fuel vapour.")],
    "Fuel rubbing on the hose moves electrons, so charge builds up. If it builds up enough, a spark could jump and ignite the fuel vapour, causing an explosion or fire.",
    ["spark", "friction"], not_with=["S72-10", "S72-11"],
    variants=[{"ctx": "an aircraft is being refuelled"}, {"ctx": "a tanker lorry is unloading petrol into a tank"}, {"ctx": "a ship's fuel tanks are being filled"}])

mcq("S72-02", "P2.27", 2, "{ctx} How does it become charged?",
    [o("Friction moves electrons between {a} and {b}.", True),
     o("Friction moves protons between {a} and {b}.", why="Protons can't move: they are held in the nuclei. Friction moves electrons."),
     o("Friction creates new electrons in {a}.", why="Friction doesn't create charge. It moves electrons from one material to the other."),
     o("Friction creates new protons in {a}.", why="Friction doesn't create charge, and protons can't move. Electrons are moved.")],
    "Whenever two materials rub, electrons can move from one to the other. That is how {a} becomes charged.",
    ["friction", "electron"],
    variants=[{"ctx": "Fuel flows quickly through a hose into an aircraft's tank, and the fuel becomes charged.", "a": "the fuel", "b": "the hose"},
              {"ctx": "Petrol flows through a hose from a tanker lorry, and the petrol becomes charged.", "a": "the petrol", "b": "the hose"},
              {"ctx": "An aircraft flies through the air for several hours and becomes charged.", "a": "the aircraft", "b": "the air"},
              {"ctx": "Grain pours down a long chute into a storage silo, and the grain becomes charged.", "a": "the grain", "b": "the chute"}])

typed("S72-03", "P2.27", 1, "Before a tanker lorry unloads fuel, it is connected to the ground by a metal wire, so that charge flows away instead of building up. What is this called?", "One word",
      ["earthing", "earthed", "earth", "earthing it", "earth it", "earthing the lorry", "earthing the tanker", "grounding", "grounded", "ground it",
       "earth wire", "an earth wire", "earth connection", "earthing wire", "earth lead", "connecting to earth", "earth strap", "earthing strap", "bonding",
       "being earthed", "it is earthed", "making it earthed"],
      ["insulating", "insulation", "fuse", "discharging", "neutralising", "insulated", "circuit breaker", "conducting", "static"],
      ["Earthing", "earthing", "erthing", "earthed", "earth wire", "grounding", "earthing it", "it is earthed", "earth"],
      ["insulating", "insulation", "fuse", "discharging", "neutralising", "conducting"],
      "Connecting an object to the ground with a conductor is called earthing. Charge flows to or from the earth, so it can't build up and make a spark.",
      ["earthing", "spark"],
      rw={"insulating": "Insulating would stop the charge flowing away. Connecting to the ground is earthing.",
          "insulation": "Insulating would stop the charge flowing away. Connecting to the ground is earthing.",
          "insulated": "Insulating would stop the charge flowing away. Connecting to the ground is earthing.",
          "fuse": "A fuse protects against too much current in a circuit. Connecting to the ground is earthing.",
          "circuit breaker": "That protects against too much current in a circuit. Connecting to the ground is earthing.",
          "discharging": "That's what it does. The name for connecting it to the ground is earthing.",
          "neutralising": "That's what it does. The name for connecting it to the ground is earthing.",
          "conducting": "The wire conducts, but the name for connecting the lorry to the ground is earthing.",
          "static": "Static is the charge itself. Connecting the lorry to the ground is earthing."},
      accept_if=[["earth"], ["earthed"], ["earthing"], ["ground"], ["grounded"], ["grounding"]], reject_words=["not", "insulate", "insulating", "insulated", "insulation"],
      not_with=["S72-04", "S72-05", "S72-07", "S72-09", "S72-10", "S72-43", "S72-44", "S72-61"])

twotier("S72-04", "P2.27", 2, "Before refuelling starts, a metal wire is connected from the {v} to the ground.",
        "What does the wire do?",
        [o("Lets charge flow to or from the ground", True),
         o("Stops any charge reaching the ground", why="A metal wire is a conductor, so it lets charge flow to or from the ground."),
         o("Stops the fuel rubbing on the hose", why="The fuel still rubs on the hose. The wire lets the charge flow away to the ground.")],
        "Why does this make refuelling safer?",
        [o("Charge flows away before a spark can ignite the fuel.", True, sup="Lets charge flow to or from the ground"),
         o("The wire cools the fuel, so the fuel cannot catch fire.", why="The wire carries charge, not heat. With no charge building up, there is no spark.", sup="Lets charge flow to or from the ground"),
         o("The charge is kept on the outside, so no spark can reach the fuel.", why="The wire lets the charge flow away. Charge kept on the {v} could still make a spark.", sup="Stops any charge reaching the ground"),
         o("No rubbing happens, so no charge can build up at all.", why="The fuel still rubs on the hose. The wire lets the charge flow away before it can build up.", sup="Stops the fuel rubbing on the hose")],
        "Earthing lets electrons flow to or from the ground, so charge can't build up. With no build-up, there can be no spark to ignite the fuel vapour.",
        ["earthing", "spark"], not_with=["S72-03", "S72-07", "S72-10"],
        variants=[{"v": "aircraft"}, {"v": "tanker lorry"}, {"v": "fuel tanker ship"}])

multi("S72-05", "P2.27", 2, "Which of these make refuelling an aircraft safer from static charge? Choose all that apply.",
      [o("Connecting the aircraft to earth with a wire", True),
       o("Using a fuel hose that conducts electricity", True),
       o("Using a fuel hose made of an insulator", why="An insulating hose lets charge build up, because it can't flow away."),
       o("Pumping the fuel through faster", why="Faster flow means more rubbing, so charge builds up more quickly."),
       o("Keeping the aircraft's tyres well insulated", why="Insulating the aircraft from the ground would stop the charge flowing away, so it would build up.")],
      "Anything that lets charge flow away to earth (an earth wire, a conducting hose) stops it building up, so no spark can ignite the fuel.",
      ["earthing", "conductor", "spark"], not_with=["S72-03", "S72-10", "S72-44"])

spot("S72-07", "P2.27", 2, "A student explains how earthing makes it safe for a tanker lorry to unload petrol.",
     ["Petrol flows through the hose into the tank.", "Friction moves electrons between the petrol and the hose.",
      "Charge builds up, and a spark could ignite the petrol.", "The earth wire stops electrons moving, so there is no spark."], 3,
     [o("The earth wire lets electrons flow to or from the ground, so there is no spark.", True),
      o("The earth wire lets protons flow to or from the ground, so there is no spark.", why="Protons can't move: they are held in the nuclei. Electrons flow through the earth wire."),
      o("The earth wire stores the electrons safely, so there is no spark.", why="The wire doesn't store charge. It lets electrons flow to or from the ground so charge can't build up."),
      o("The earth wire stores the protons safely, so there is no spark.", why="Protons can't move, and the wire doesn't store charge. Electrons flow through it to or from the ground.")],
     "An earth wire is a conductor: it lets electrons flow to or from the ground, so charge can't build up enough to make a spark.",
     ["earthing", "electron", "spark"], not_with=["S72-03", "S72-04", "S72-11"])

mcq("S72-08", "P2.27", 2, "In a {place}, fine {dust} is blown through metal pipes, and charge builds up as it rubs against them. Why is this dangerous?",
    [o("A spark could ignite the {dust} in the air and cause an explosion.", True),
     o("The charge could heat the {dust} until it catches fire on its own.", why="The charge doesn't heat the dust. The danger is a spark igniting the fine dust in the air."),
     o("The charge could stop the machines' electronics from working.", why="That isn't the danger here. A spark could ignite the fine dust in the air, causing an explosion."),
     o("A spark could give out radiation that harms the workers.", why="A spark doesn't give out harmful radiation. The danger is that it ignites the fine dust in the air.")],
    "Fine dust in the air burns very easily. If charge builds up, a spark could ignite it and cause an explosion, so the pipes and machines are earthed.",
    ["spark", "friction"],
    variants=[{"place": "flour mill", "dust": "flour"}, {"place": "grain store", "dust": "grain dust"}, {"place": "sawmill", "dust": "sawdust"}])

mcq("S72-09", "P2.27", 2, "{ctx} How does this protect it from lightning?",
    [o("Charge flows safely through the strip to the ground.", True),
     o("The strip stores the charge so it can't reach the ground.", why="The strip is a conductor connected to the ground: it carries the charge away, not stores it."),
     o("The strip insulates it, so no charge can get in.", why="Copper is a conductor, not an insulator. It gives the charge an easy path to the ground."),
     o("The strip repels lightning, so it strikes somewhere else.", why="The strip doesn't push lightning away. It carries the charge safely to the ground.")],
    "A thick copper strip connected to the ground gives charge an easy, low-resistance path to earth, so it doesn't pass through the building or structure.",
    ["earthing", "conductor"],
    variants=[{"ctx": "A tall building has a thick copper strip running from a metal spike on its roof down into the ground."},
              {"ctx": "A tall radio mast has a thick copper strip running from its top down into the ground."},
              {"ctx": "A church spire has a thick copper strip running from its tip down into the ground."}])

cols("S72-10", "P2.27", 2, "An aircraft is about to be refuelled. Choose one answer in each column.",
     [("Main danger from static", [o("A spark ignites the fuel vapour", True),
                                   o("The pilot gets an electric shock", why="Exams treat a shock as the wrong answer here. The danger is a spark igniting the fuel vapour."),
                                   o("Friction makes the fuel boil", why="Rubbing doesn't heat the fuel that much. The danger is a spark igniting the fuel vapour.")]),
      ("How it is made safer", [o("Connect the aircraft to earth", True),
                                o("Use an insulating fuel hose", why="An insulating hose lets charge build up. The hose should conduct, and the aircraft should be earthed."),
                                o("Pump the fuel in faster", why="Faster flow means more rubbing and more charge.")])],
     "Fuel rubbing on the hose builds up charge, which could make a spark and ignite the fuel vapour. Earthing the aircraft lets the charge flow away.",
     ["spark", "earthing"], not_with=["S72-01", "S72-03", "S72-04", "S72-05", "S72-11"])

typed("S72-11", "P2.27", 2, "While an aircraft is being refuelled, charge builds up and a spark jumps. What could the spark set alight?", "One or two words",
      ["fuel", "the fuel", "fuel vapour", "the fuel vapour", "fuel vapor", "vapour", "fuel fumes", "fumes", "petrol", "petrol vapour", "kerosene", "paraffin",
       "jet fuel", "aviation fuel", "the fuel vapour in the air", "fuel and air", "the fuel fumes", "vapour from the fuel", "fuel gas"],
      ["the pilot", "pilot", "electronics", "the hose", "hose", "air", "the air", "oxygen", "the wire", "the engine", "the tyres", "nothing"],
      ["Fuel", "fuel vapour", "the fuel", "fule", "fuel vapor", "fumes", "the fuel fumes", "jet fuel", "the fuel vapour in the air", "kerosine"],
      ["the pilot", "electronics", "the hose", "air", "oxygen", "the wire", "nothing"],
      "A spark could ignite the fuel vapour, causing an explosion or fire. That is why aircraft are earthed before refuelling.",
      ["spark"],
      rw={"the pilot": "A spark is a danger because of what it could ignite: the fuel vapour.", "pilot": "A spark is a danger because of what it could ignite: the fuel vapour.",
          "electronics": "The danger is a spark igniting the fuel vapour.", "the hose": "The danger is a spark igniting the fuel vapour.",
          "hose": "The danger is a spark igniting the fuel vapour.", "air": "Air doesn't burn on its own. The spark could ignite the fuel vapour in it.",
          "the air": "Air doesn't burn on its own. The spark could ignite the fuel vapour in it.",
          "oxygen": "Oxygen helps things burn, but what the spark would ignite is the fuel vapour.",
          "the wire": "The danger is a spark igniting the fuel vapour.", "the engine": "The danger is a spark igniting the fuel vapour.",
          "the tyres": "The danger is a spark igniting the fuel vapour.", "nothing": "A spark near fuel vapour could ignite it."},
      accept_if=[["fuel"], ["vapour"], ["vapor"], ["fumes"], ["petrol"], ["kerosene"], ["paraffin"]], reject_words=["not", "nothing", "pilot"],
      not_with=["S72-01", "S72-07", "S72-10", "S72-04", "S72-61"])

mcq("S72-43", "P2.27", 2, "Why is the earth wire connected to an aircraft before any fuel starts to flow, not afterwards?",
    [o("Charge starts building up as soon as fuel flows.", True),
     o("Charge only builds up after all the fuel is in.", why="Charge builds up while the fuel is flowing and rubbing on the hose, from the very start."),
     o("The wire stops conducting once fuel vapour is near.", why="Fuel vapour doesn't stop a metal wire conducting. The wire goes on first because charge builds up from the start."),
     o("The aircraft must be empty for the wire to work.", why="The wire works whatever is in the tanks. It goes on first because charge builds up as soon as fuel flows.")],
    "Charge builds up as soon as fuel rubs on the hose, so the aircraft must already be earthed when the fuel starts to flow.",
    ["earthing", "friction"], not_with=["S72-03"])

mcq("S72-44", "P2.27", 2, "The hoses used to {job} are made to conduct electricity. Why?",
    [o("So any charge flows along it to earth and cannot build up.", True),
     o("So the fuel flows along the hose more quickly than usual.", why="Conducting electricity doesn't change how fast fuel flows. It lets charge flow away to earth."),
     o("So the charge warms the fuel in the hose before it goes in.", why="Conducting electricity isn't about heating. It lets charge flow away to earth."),
     o("So charge builds up on the hose instead of on the {v}.", why="Charge building up anywhere could make a spark. A conducting hose lets the charge flow away to earth.")],
    "A conducting hose lets charge flow away to earth as fast as it is made, so it can't build up and make a spark near the fuel.",
    ["conductor", "earthing"], not_with=["S72-03", "S72-05"],
    variants=[{"job": "refuel aircraft", "v": "aircraft"}, {"job": "unload petrol from tanker lorries", "v": "lorry"}])

# ---------- P2.28 uses of static charge ----------
mcq("S72-20", "P2.28", 2, "In a photocopier, the drum is given a {d} charge, then light falls on parts of it. The toner powder is {t} charged. Where does the toner stick?",
    [o("To the parts still charged, because unlike charges attract.", True),
     o("To the parts light fell on, because unlike charges attract.", why="Where light fell, the drum lost its charge, so there is nothing there to attract the toner."),
     o("To the parts still charged, because like charges attract.", why="Like charges repel, they don't attract. The toner and drum have unlike charges."),
     o("To the parts light fell on, because like charges attract.", why="Like charges repel. And where light fell, the drum lost its charge.")],
    "Light removes the charge from parts of the drum. The toner has the opposite charge to the drum, so it is attracted only to the parts that are still charged.",
    ["unlike charges", "attract"], not_with=["S72-21", "S72-23", "S72-34", "S72-62"],
    variants=[{"d": "positive", "t": "negatively"}, {"d": "negative", "t": "positively"}])

mcq("S72-21", "P2.28", 2, "In a photocopier, the charged drum is lit by light reflected from the white parts of the page being copied. What does the light do to the drum?",
    [o("Where light falls, the drum loses its charge.", True),
     o("Where light falls, the drum gains more charge.", why="Light takes the charge away from the drum where it falls, so toner won't stick there."),
     o("Where light falls, the drum loses its toner.", why="There is no toner on the drum yet. The light removes the charge, so toner won't stick there later."),
     o("Where light falls, the drum gains more toner.", why="The light removes the charge there, so toner will not stick to those parts.")],
    "Light from the white parts of the page removes the charge from the drum there. Only the dark parts' image stays charged, so toner sticks only there.",
    ["photocopier"], not_with=["S72-20", "S72-23", "S72-62"])

spot("S72-23", "P2.28", 2, "A student explains how a photocopier makes a copy.",
     ["The drum is given a positive charge all over.", "Light from the white parts of the page falls on the drum.",
      "Those parts of the drum gain extra charge.", "Negative toner sticks to the parts that are still charged."], 2,
     [o("Those parts of the drum lose their charge.", True),
      o("Those parts of the drum lose their toner.", why="There is no toner on the drum yet. The light removes the charge, so toner won't stick there later."),
      o("Those parts of the drum gain a negative charge.", why="Negative parts would repel negative toner, but the light simply removes the charge."),
      o("Those parts of the drum gain their toner.", why="The light removes the charge, so toner will not stick to those parts.")],
     "Light removes the charge where it falls. The parts still charged match the dark parts of the page, and the oppositely charged toner sticks there.",
     ["photocopier", "attract"], not_with=["S72-20", "S72-21"])

mcq("S72-24", "P2.28", 2, "In a photocopier, the paper is given a strong charge, opposite to the toner's, just before it touches the drum. Why?",
    [o("So it attracts the toner off the drum and onto the paper.", True),
     o("So it repels the toner off the drum and onto the paper.", why="The paper's charge is opposite to the toner's, so it attracts it. Repelling would push the toner away from the paper."),
     o("So it attracts the toner off the paper and onto the drum.", why="The toner is on the drum, and it has to end up on the paper. The paper attracts it across."),
     o("So it repels the toner off the paper and onto the drum.", why="The paper's charge is opposite to the toner's, so it attracts the toner onto the paper.")],
    "Unlike charges attract. The paper's strong charge, opposite to the toner's, pulls the toner off the drum onto the paper. Heat then fixes it in place.",
    ["unlike charges", "photocopier"])

mcq("S72-26", "P2.28", 1, "How does an inkjet printer steer each drop of ink to the right place on the paper?",
    [o("Each drop is given a charge and deflected by charged plates.", True),
     o("Each drop is given a charge and steered by a strong magnet.", why="Magnets don't steer charged ink drops here. Charged plates attract or repel the charged drops."),
     o("Each drop is left uncharged and deflected by charged plates.", why="An uncharged drop would not be pushed up or down by the plates in a controlled way. Each drop is given a charge."),
     o("Each drop is left uncharged and steered by a strong magnet.", why="The drops are given a charge, and charged plates steer them.")],
    "Each ink drop is given a charge. It passes between charged plates, which attract or repel it, and changing the charge on the plates steers each drop to the right place.",
    ["inkjet printer", "attract", "repel"], not_with=["S72-63", "S72-45"])

mcq("S72-27", "P2.28", 2, "In an inkjet printer, a {s} charged ink drop passes between two plates. The top plate is {tp} and the bottom plate is {bp}. Which way is the drop deflected?",
    [o("{k}", True), o("{w}", why="{ww}"), o("It goes straight on", why="The drop is charged, so the charged plates exert a force on it and it is deflected.")],
    "A charged drop is attracted to the plate with the opposite charge and repelled by the plate with the same charge.",
    ["inkjet printer", "attract", "repel"], not_with=["S72-28"],
    variants=[{"s": "negatively", "tp": "positive", "bp": "negative", "k": "Upwards", "w": "Downwards", "ww": "The negative drop is repelled by the negative bottom plate and attracted to the positive top plate, so it goes up."},
              {"s": "negatively", "tp": "negative", "bp": "positive", "k": "Downwards", "w": "Upwards", "ww": "The negative drop is repelled by the negative top plate and attracted to the positive bottom plate, so it goes down."},
              {"s": "positively", "tp": "positive", "bp": "negative", "k": "Downwards", "w": "Upwards", "ww": "The positive drop is repelled by the positive top plate and attracted to the negative bottom plate, so it goes down."},
              {"s": "positively", "tp": "negative", "bp": "positive", "k": "Upwards", "w": "Downwards", "ww": "The positive drop is repelled by the positive bottom plate and attracted to the negative top plate, so it goes up."}])

mcq("S72-28", "P2.28", 3, "In an inkjet printer, a {s} charged ink drop moves horizontally into the gap between two charged plates. The top plate is positive and the bottom plate is negative. What path does the drop follow between the plates?",
    [o("{k}", True), o("{w1}", why="{y1}"),
     o("A straight line sloping upwards", why="The force acts all the time the drop is between the plates, so its direction keeps changing: the path is a curve."),
     o("A straight line sloping downwards", why="The force acts all the time the drop is between the plates, so its direction keeps changing: the path is a curve.")],
    "Between the plates there is a steady force on the drop, towards the oppositely charged plate. Its sideways speed keeps increasing, so it follows a curved path.",
    ["inkjet printer", "attract"], not_with=["S72-27"],
    variants=[{"s": "negatively", "k": "A curve bending upwards", "w1": "A curve bending downwards", "y1": "A negative drop is attracted to the positive top plate, so it curves upwards."},
              {"s": "positively", "k": "A curve bending downwards", "w1": "A curve bending upwards", "y1": "A positive drop is attracted to the negative bottom plate, so it curves downwards."}])

multi("S72-29", "P2.28", 3, "In an inkjet printer, charged ink drops are deflected as they pass between charged plates. Which changes would make a drop be deflected more? Choose all that apply.",
      [o("Giving the drop a bigger charge", True),
       o("Making the voltage between the plates bigger", True),
       o("Making each drop smaller, with less mass", True),
       o("Giving the drop no charge at all", why="An uncharged drop isn't steered by the plates."),
       o("Making the drop travel through faster", why="A faster drop spends less time between the plates, so it is deflected less."),
       o("Making each drop bigger, with more mass", why="The same force gives a bigger mass a smaller acceleration, so it is deflected less.")],
      "A bigger charge on the drop or a bigger voltage on the plates gives a bigger force. A smaller mass is accelerated more by the same force. Both give more deflection.",
      ["inkjet printer"], not_with=["S72-30"])

twotier("S72-30", "P2.28", 2, "Two ink drops with the same mass and speed pass between the same charged plates. Drop A has a bigger charge than drop B, of the same type.",
        "Which drop is deflected more?",
        [o("Drop A", True), o("Drop B", why="The drop with the bigger charge feels the bigger force, so it is deflected more."),
         o("Both the same", why="The force depends on the drop's charge too, so the drop with more charge is deflected more.")],
        "Why?",
        [o("A bigger charge feels a bigger force from the plates.", True, sup="Drop A"),
         o("A bigger charge makes a drop heavier, so it moves less.", why="Charge doesn't make a drop noticeably heavier. A bigger charge means a bigger force.", sup="Drop B"),
         o("The force depends only on the plates, not on the drop.", why="The force depends on the drop's charge as well as on the plates.", sup="Both the same"),
         o("A drop with less charge is held more firmly by the nozzle.", why="The nozzle doesn't hold drops. A bigger charge means a bigger force from the plates.", sup="Drop B")],
        "The force on a charged drop between the plates gets bigger when its charge is bigger. With the same mass and speed, the drop with more charge is deflected more.",
        ["inkjet printer"], not_with=["S72-29"])

mcq("S72-31", "P2.28", 2, "{ctx} Why does giving every drop the same charge help?",
    [o("The drops repel each other, so they spread out into a fine, even spray.", True),
     o("The drops attract each other, so they spread out into a fine, even spray.", why="Drops with the same charge repel each other, they don't attract. Attraction would pull them together."),
     o("The drops repel each other, so they join up into a few bigger drops.", why="Repelling drops push apart. They can't join up into bigger drops."),
     o("The drops attract each other, so they join up into a few bigger drops.", why="Drops with the same charge repel, so they spread out instead of joining up.")],
    "Drops with the same charge repel each other, so they spread out into a fine, even spray. Say both parts: the same charge, so they repel.",
    ["like charges", "repel"], not_with=["S72-37", "S72-46"],
    variants=[{"ctx": "In electrostatic spray painting, the spray gun gives every paint drop a positive charge."},
              {"ctx": "A crop sprayer gives every drop of pesticide a negative charge as it leaves the nozzle."},
              {"ctx": "A bicycle frame is spray painted with a gun that gives every paint drop a negative charge."}])

mcq("S72-32", "P2.28", 2, "In electrostatic spray painting, the {obj} is given the opposite charge to the paint drops. Why?",
    [o("The drops are attracted to it, so even hidden parts get painted.", True),
     o("The drops are attracted to it, so only the front gets painted.", why="The attraction pulls drops round onto the back and hidden parts too, not just the front."),
     o("The drops are repelled by it, so even hidden parts get painted.", why="Opposite charges attract. Repelled drops would not land on it at all."),
     o("The drops are repelled by it, so only the front gets painted.", why="Opposite charges attract, so the drops are pulled onto every part of it.")],
    "Unlike charges attract, so the paint drops are pulled onto the {obj}, even round the back and into hidden parts. Less paint is wasted and the coat is even.",
    ["unlike charges", "attract"], not_with=["S72-37", "S72-38", "S72-64"],
    variants=[{"obj": "car door"}, {"obj": "bicycle frame"}])

twotier("S72-33", "P2.28", 3, "In electrostatic spray painting, the charged paint drops land on a metal panel. The panel is connected to earth while it is sprayed.",
        "What does the earth connection do?",
        [o("Lets charge flow away, so the panel stays neutral", True),
         o("Gives the panel the same charge as the paint", why="Earthing does the opposite: charge flows to or from the ground so the panel can't build up a charge."),
         o("Stops any charge reaching the panel at all", why="Charge arrives with every drop. The earth connection lets it flow away so the panel stays neutral.")],
        "Why does this help the painting?",
        [o("The panel can't build up a charge that would repel the paint.", True, sup="Lets charge flow away, so the panel stays neutral"),
         o("It is mainly there to stop the painter getting an electric shock.", why="Exams don't treat earthing here as a safety measure. It stops the panel charging up and repelling the paint.", sup="Lets charge flow away, so the panel stays neutral"),
         o("A panel charged like the paint pulls more of the paint onto it.", why="Like charges repel, so a panel charged like the paint would push paint away.", sup="Gives the panel the same charge as the paint"),
         o("The paint lands evenly because no charge is involved.", why="The paint drops are charged, and they are still attracted to the earthed panel.", sup="Stops any charge reaching the panel at all")],
        "Earthing lets electrons flow up or down the earth wire, so the panel stays neutral. If the panel charged up like the paint, it would start repelling the drops.",
        ["earthing", "like charges"], not_with=["S72-37", "S72-64"])

typed("S72-34", "P2.28", 1, "In a photocopier, what is the name of the fine powder that sticks to the charged parts of the drum?", "One word",
      ["toner", "toner powder", "the toner", "toner ink", "dry ink", "powdered toner", "toner dust", "toner particles", "ink powder", "powdered ink"],
      ["ink", "carbon", "graphite", "dust", "powder", "paint", "chalk", "pigment"],
      ["Toner", "toner", "tonner", "tonor", "toner powder", "the toner", "dry ink"],
      ["ink", "dust", "powder", "carbon", "paint"],
      "The powder is called toner. It is charged so that it is attracted to the charged parts of the drum, then to the paper, and heat fixes it in place.",
      ["photocopier"],
      rw={"ink": "Inkjet printers use liquid ink. The powder in a photocopier is called toner.", "carbon": "Name the powder: toner.",
          "graphite": "Name the powder: toner.", "dust": "Name the powder: toner.", "powder": "Name the powder: toner.",
          "paint": "Paint is sprayed. The powder in a photocopier is called toner.", "chalk": "Name the powder: toner.", "pigment": "Name the powder: toner."},
      accept_if=[["toner"]], reject_words=["not"],
      not_with=["S72-20", "S72-21", "S72-23", "S72-24", "S72-62"])

multi("S72-35", "P2.28", 1, "Which of these use static (electrostatic) charge to work? Choose all that apply.",
      [o("A photocopier", True), o("An inkjet printer", True),
       o("{w1}", why="{y1}"), o("{w2}", why="{y2}"), o("{w3}", why="{y3}"), o("{w4}", why="{y4}")],
      "Photocopiers and inkjet printers both use static charge: charged toner sticks to charged parts of a drum, and charged ink drops are steered by charged plates.",
      ["photocopier", "inkjet printer"],
      variants=[{"w1": "A loudspeaker", "y1": "A loudspeaker uses a magnet and a current, not static charge.",
                 "w2": "An electric kettle", "y2": "A kettle uses the heating effect of a current, not static charge.",
                 "w3": "A compass", "y3": "A compass uses magnetism, not static charge.",
                 "w4": "A microwave oven", "y4": "A microwave oven heats food with microwaves, not static charge."},
                {"w1": "A hair dryer", "y1": "A hair dryer uses the heating effect of a current and a motor, not static charge.",
                 "w2": "An electric motor", "y2": "A motor uses the force on a current in a magnetic field, not static charge.",
                 "w3": "A transformer", "y3": "A transformer uses electromagnetic induction, not static charge.",
                 "w4": "A torch", "y4": "A torch uses a current from a battery to light a lamp, not static charge."}])

cols("S72-37", "P2.28", 2, "A metal panel is being painted with an electrostatic spray gun. Choose one answer in each column.",
     [("The paint drops are", [o("All given the same charge", True),
                               o("Given a mix of charges", why="A mix of charges would make drops attract each other and clump. All the drops get the same charge, so they spread out."),
                               o("Left uncharged", why="Uncharged drops wouldn't spread out or be attracted to the panel.")]),
      ("The metal panel is", [o("Given the opposite charge", True),
                              o("Given the same charge as the paint", why="Like charges repel, so the panel would push the paint away."),
                              o("Insulated from everything", why="An insulated panel would soon charge up like the paint and repel it. It is given the opposite charge.")])],
     "The drops all get the same charge, so they repel each other and spread out. The panel gets the opposite charge, so it attracts the paint, even into hidden parts.",
     ["like charges", "unlike charges"], not_with=["S72-31", "S72-32", "S72-33", "S72-46", "S72-64"])

mcq("S72-38", "P2.28", 3, "A crop sprayer gives every pesticide drop the same charge. The drops coat the undersides of the leaves as well as the tops. Why?",
    [o("The drops are attracted to the plants, so they curve round onto hidden surfaces.", True),
     o("The drops bounce off the tops of the leaves and land underneath.", why="Drops don't bounce up under leaves. The charged drops are attracted to the plants and curve round onto them."),
     o("The drops attract each other, so they clump into heavy drops that roll underneath.", why="Drops with the same charge repel each other; they don't clump."),
     o("The drops lose their charge in the air, so gravity alone carries them underneath.", why="Gravity pulls drops down onto the tops of leaves, not up onto the undersides. Attraction to the plant does that.")],
    "The charged drops are attracted to the plants, so they are pulled round onto every surface, including the undersides of leaves. Less pesticide is wasted.",
    ["attract"], not_with=["S72-32"])

spot("S72-45", "P2.28", 2, "A student explains how an inkjet printer places its ink.",
     ["Each ink drop is given a negative charge.", "It then passes between two uncharged plates.",
      "The drop is pulled towards the positive plate.", "So it lands in the right place on the paper."], 1,
     [o("It then passes between two charged plates.", True),
      o("It then passes between two strong magnets.", why="The drops are steered by charged plates, not magnets."),
      o("It then passes between two hot plates.", why="Heat doesn't steer the drops. Charged plates do."),
      o("It then passes between two earthed plates.", why="Earthed plates would be uncharged, so there would be no positive plate to pull the drop.")],
     "The plates must be charged: the charged drop is attracted to one and repelled by the other, which steers it to the right place.",
     ["inkjet printer"], not_with=["S72-26"])

spot("S72-46", "P2.28", 2, "A student explains how a car is spray painted using static charge.",
     ["The spray gun gives the paint drops a mix of positive and negative charges.", "So the drops repel each other and spread out.",
      "The car body is given the opposite charge to the paint.", "So the drops are attracted to all parts of the car."], 0,
     [o("The spray gun gives every paint drop the same charge.", True),
      o("The spray gun gives every paint drop zero charge.", why="Uncharged drops wouldn't repel each other or be attracted to the car."),
      o("The spray gun gives every paint drop a tiny magnet.", why="Static painting uses charge, not magnetism. Every drop gets the same charge."),
      o("The spray gun heats every paint drop.", why="Heating doesn't make the drops spread out or stick to the car. Every drop needs the same charge.")],
     "Only drops with the same charge repel each other and spread out. A mix of charges would make them attract and clump.",
     ["like charges", "repel"], not_with=["S72-31", "S72-37"])

# ---------- S72 Spot the error practice ----------
spot("S72-61", "P2.27", 2, "A student explains why an aircraft is earthed before it is refuelled.",
     ["Fuel flowing through the hose rubs against it.", "Electrons are transferred, so charge builds up.",
      "The charge could give the pilot an electric shock.", "So an earth wire is connected before refuelling."], 2,
     [o("The charge could make a spark that ignites the fuel.", True),
      o("The charge could make the fuel hot enough to burn.", why="The charge doesn't heat the fuel. The danger is a spark igniting the fuel vapour."),
      o("The charge could damage the aircraft's electronics.", why="Exams don't credit this. The danger is a spark igniting the fuel vapour."),
      o("The charge could make the fuel flow back out.", why="Charge doesn't push the fuel back. The danger is a spark igniting the fuel vapour.")],
     "The main danger is a spark igniting the fuel vapour, causing an explosion or fire. Earthing lets the charge flow away so no spark can form.",
     ["spark", "earthing"], practice=True)

spot("S72-62", "P2.28", 2, "A student explains how a photocopier puts toner in the right places.",
     ["The drum is given a charge all over.", "Light from the white parts of the page falls on the drum.",
      "Where light falls, the drum loses its charge.", "Toner is attracted to the parts of the drum that light has hit."], 3,
     [o("Toner is attracted to the parts of the drum that are still charged.", True),
      o("Toner is repelled by the parts of the drum that are still charged.", why="The toner has the opposite charge to the drum, so it is attracted, not repelled."),
      o("Toner is repelled by the parts of the drum that light has hit.", why="Those parts have no charge left, so they don't push or pull the toner."),
      o("Toner is pushed off the parts of the drum that light has hit.", why="Those parts have no charge left, so they don't push the toner. Toner sticks to the parts still charged.")],
     "Light removes charge from the parts matching the white areas. Toner, charged opposite to the drum, sticks only to the parts still charged: the dark areas.",
     ["photocopier", "attract"], practice=True)

spot("S72-63", "P2.28", 1, "A student explains how an inkjet printer works.",
     ["Each ink drop leaves the nozzle uncharged.", "The drops pass between two charged plates.",
      "The force from the plates moves each drop up or down.", "So the drops land in the right places on the paper."], 0,
     [o("Each ink drop is given a charge as it leaves the nozzle.", True),
      o("Each ink drop is magnetised as it leaves the nozzle.", why="The drops are steered by charged plates, so they need a charge, not magnetism."),
      o("Each ink drop is heated as it leaves the nozzle.", why="Heat doesn't let the plates steer the drops. Each drop must be charged."),
      o("Each ink drop is earthed as it leaves the nozzle.", why="Earthing would leave the drop uncharged, so the plates couldn't steer it.")],
     "Each ink drop must be given a charge, so that the charged plates can attract or repel it and steer it.",
     ["inkjet printer"], practice=True)

spot("S72-64", "P2.28", 2, "A student explains how a bicycle frame is painted with an electrostatic spray gun.",
     ["Each paint drop is given a negative charge.", "The bicycle frame is given a negative charge too.",
      "So the paint drops are attracted to the frame.", "So the frame gets an even coat, even in hidden parts."], 1,
     [o("The bicycle frame is given a positive charge.", True),
      o("The bicycle frame is covered in plastic.", why="An insulating cover would stop the frame being charged or earthed. The frame needs the opposite charge."),
      o("The paint drops are given a positive charge too.", why="Line 1 is right: the drops are negative. The frame needs the opposite charge."),
      o("The paint drops are given no charge at all.", why="Line 1 is right: the drops are negative. The frame needs the opposite charge.")],
     "The frame must have the opposite charge to the paint, because unlike charges attract. A negative frame would repel negative paint.",
     ["unlike charges", "attract"], practice=True)
