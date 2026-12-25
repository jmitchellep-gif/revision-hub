# Magnetism: the website-marked question kinds John approved (22-23 Dec 2026), mixed into every Star check.
# Learn holds the activities and worked examples; Check holds the questions, and every kind sits in it together.
# Kinds: Definition (choose the one that scores, or fill the key word), Explain, in two steps, Choose the statements
# that score, Put in order (only where physics fixes the order), Spot the misconception.
# Model: tools/questions/radioactivity_kinds.py and topics/forces, electricity, waves, energy and matter kinds.py.
# use = ["check", "fix"] (add()'s default). Definitions: magnetically hard uses the wording in data/definitions.json;
# magnetically soft and the magnetic field line are defined by the spec itself.
# Levels (23 Dec): extra recall (level 1) items for S78, S48, S49 and S50 (and one each for S47 and S79), written to
# sit together in one check: their not_with lists hold only real giveaways.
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

# =====================================================================
# S45 Magnets and materials
# =====================================================================
mcq("S45-81", "P6.3", 1, "Which definition of a magnetically hard material is correct?",
    [o("Difficult to magnetise and to demagnetise, so it keeps its magnetism", True),
     o("Easy to magnetise and to demagnetise, so it loses its magnetism",
       why="That describes a magnetically soft material, such as iron. A magnetically hard material is difficult to magnetise and difficult to demagnetise."),
     o("Easy to magnetise but difficult to demagnetise, so it keeps its magnetism",
       why="It does keep its magnetism, but it is also difficult to magnetise in the first place. Magnetically hard: difficult to magnetise and difficult to demagnetise."),
     o("Difficult to magnetise but easy to demagnetise, so it loses its magnetism",
       why="Then it wouldn't keep its magnetism. A magnetically hard material is difficult to magnetise and difficult to demagnetise, so it keeps its magnetism.")],
    "A magnetically hard material, such as steel, is difficult to magnetise and difficult to demagnetise, so it keeps its magnetism. That is why permanent magnets are made of steel. A magnetically soft material, such as iron, is easy to magnetise and easy to demagnetise.",
    ["magnetically hard", "magnetise", "demagnetise"])
K(DEF, ["S45-13", "S45-14", "S45-15", "S45-16", "S45-28", "S45-63"])

typed("S45-82", "P6.3", 1,
      "Complete the sentence. A magnetically soft material is easy to magnetise, and it ________ its magnetism easily.",
      "One word",
      ["loses", "lose", "looses", "it loses"],
      ["keeps", "keep", "retains", "holds", "gains", "stores", "increases"],
      ["loses", "Loses.", "looses", "lose", "loeses"],
      ["keeps", "retains", "gains"],
      "A magnetically soft material, such as iron, is easy to magnetise and easy to demagnetise: it loses its magnetism as soon as the magnetising field is taken away. That makes it right for the core of an electromagnet.",
      ["magnetically soft", "demagnetise"],
      rw={"keeps": "Keeping its magnetism is what a magnetically hard material, such as steel, does. A soft material loses its magnetism easily.",
          "keep": "Keeping its magnetism is what a magnetically hard material, such as steel, does. A soft material loses its magnetism easily.",
          "retains": "Keeping its magnetism is what a magnetically hard material, such as steel, does. A soft material loses its magnetism easily.",
          "holds": "Keeping its magnetism is what a magnetically hard material, such as steel, does. A soft material loses its magnetism easily.",
          "gains": "It gains magnetism easily, as the sentence says, but it also loses it easily: it is easy to demagnetise.",
          "stores": "Keeping its magnetism is what a magnetically hard material does. A soft material loses its magnetism easily.",
          "increases": "A soft material is easy to demagnetise: it loses its magnetism easily."},
      model="loses")
K(DEF, ["S45-12", "S45-14", "S45-18", "S45-19", "S45-63", "S45-81"])

misc("S45-83", "P6.3", 2, "A student explains why steel, not iron, is used to make permanent magnets.",
     ["Steel is used for permanent magnets because it is magnetically hard.",
      "Magnetically hard means that it is difficult to scratch or dent.",
      "So the hardest magnetic material makes the best permanent magnet."], 1,
     [o("Magnetically hard doesn't mean hard to scratch: it means hard to magnetise and to demagnetise.", True),
      o("Magnetically hard doesn't mean hard to scratch: it means easy to magnetise and to demagnetise.",
        why="That is what magnetically soft means. A magnetically hard material is difficult to magnetise and difficult to demagnetise, so it keeps its magnetism."),
      o("Magnetically hard doesn't mean hard to scratch: it means easy to magnetise but hard to demagnetise.",
        why="It does keep its magnetism, but it is also difficult to magnetise in the first place."),
      o("Magnetically hard doesn't mean hard to scratch: it means it is strongly attracted to magnets.",
        why="Soft iron is attracted just as strongly. Magnetically hard means difficult to magnetise and difficult to demagnetise.")],
     "'Magnetically hard' is about magnetism, not about how tough the material is. A magnetically hard material such as steel is difficult to magnetise and difficult to demagnetise, so once it is magnetised it keeps its magnetism. That is what makes a good permanent magnet.",
     ["magnetically hard", "permanent magnet"], carried=[2])
K(MISC, ["S45-11", "S45-13", "S45-14", "S45-15", "S45-16", "S45-17", "S45-19", "S45-28", "S45-81", "S45-82"])

multi("S45-84", "P6.5", 2,
      "A magnet is held just above a pile of steel pins. Some pins jump up and stick to the magnet, and more pins hang from those. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("Each pin becomes a magnet while it is in the magnet's field.", True),
       o("The end of each pin nearest the magnet becomes the opposite pole to the magnet's pole.", True),
       o("The pins become charged by the magnet, so they are attracted.",
         why="A magnet doesn't charge the pins. Magnetism is induced in them: each one becomes a magnet itself."),
       o("Only the pins touching the magnet become magnetised.",
         why="The pins jump up before they touch it, and the lower pins hang from the upper ones. Magnetism is induced in every pin in the field."),
       o("Steel conducts electricity, so a magnet attracts it.",
         why="Copper conducts well but isn't attracted. Steel is attracted because it is a magnetic material, and magnetism is induced in it.")],
      "Steel is a magnetic material, so magnetism is induced in each pin in the magnet's field: each pin becomes a magnet. The end nearest the magnet becomes the opposite pole, so the pin is attracted. Each magnetised pin then induces magnetism in the next, so a chain hangs down.",
      ["induced magnetism", "magnetic material"])
K(SCORE, ["S45-20", "S45-21", "S45-22", "S45-23", "S45-25", "S45-26", "S45-27", "S45-62", "S45-64"])

# =====================================================================
# S46 Magnetic field patterns
# =====================================================================
order("S46-81", "P6.6", 1,
      "A student uses a plotting compass to draw one field line of a bar magnet on a sheet of paper. Put the steps in order.",
      [("Place the plotting compass next to the north pole of the magnet.", "Field lines start at the north pole."),
       ("Mark a dot on the paper at the north end of the needle.", "The north end points along the field."),
       ("Move the compass on, so the tail of its needle is over that mark.", "This moves the compass along the field line."),
       ("Repeat until the compass reaches the south pole.", "The field line ends at the south pole."),
       ("Join the marks with a smooth curve, with an arrow from N to S.", "The arrow shows the field's direction.")],
      "Start with the compass next to the north pole and mark the paper at the north end of the needle. Move the compass so the tail of the needle is on that mark, mark again, and repeat until you reach the south pole. Join the marks with a smooth curve and add an arrow pointing from north to south.",
      ["plotting compass", "field line"])
K(ORDER, ["S46-02", "S46-14", "S46-15", "S46-16", "S46-18", "S46-23", "S46-34"])

mcq("S46-82", "P6.4", 1, "Which description of a magnetic field line is correct?",
    [o("A line showing the direction of the force on a north pole", True),
     o("A line showing which way a south pole is pushed",
       why="A south pole is pushed the opposite way to the field line. The line shows the direction of the force on a north pole."),
     o("A line showing the path of the current around a magnet",
       why="No current flows around a magnet. The line shows the direction of the force on a north pole."),
     o("A line showing where the magnet's field is strongest",
       why="Strength is shown by how close together the lines are. The line itself shows the direction of the force on a north pole.")],
    "A magnetic field line shows the direction of the force on a north pole placed on it. That is why the arrows point away from a north pole and towards a south pole, and why the north end of a plotting compass lines up along it.",
    ["magnetic field line", "north pole", "force"])
K(DEF, ["S46-02", "S46-32", "S46-61"])

misc("S46-83", "P6.4", 2, "A student looks at a field diagram of a bar magnet and writes about it.",
     ["The diagram shows curved field lines around the magnet.",
      "Each line has arrows to show the direction of the field.",
      "In the spaces between the lines, there is no magnetic field.",
      "So a plotting compass placed between two lines would feel no force from the magnet."], 2,
     [o("There is a field between the lines too: the lines show its pattern, but the field fills all the space round the magnet.", True),
      o("There is a field between the lines too: the field there points the opposite way to the field along the nearest lines.",
        why="Field lines never cross, so the field between two lines points roughly the same way as they do. The lines show only some of the field, which fills all the space."),
      o("There is a field between the lines too: the field there is stronger than the field along the lines that are drawn.",
        why="The field between two lines is about as strong as along them. The lines show only some of the field, which fills all the space round the magnet."),
      o("There is a field between the lines too: the Earth's field fills the gaps, so a compass feels the same force there.",
        why="Near the magnet, the magnet's own field is there between the lines. The lines show only some of the field, which fills all the space round the magnet.")],
     "A field diagram shows only a few of the field lines. The magnetic field fills all the space around the magnet, including the gaps between the lines drawn, so a compass anywhere near the magnet feels a force. The spacing of the lines shows the strength: closer together means stronger.",
     ["magnetic field", "field line"], carried=[3])
K(MISC, ["S46-12"])

multi("S46-84", "P6.6", 2,
      "Two bar magnets lie in a line with their north poles facing, a short gap apart. A student describes the field pattern in the gap. Which statements would score marks? Choose all that apply.",
      [o("Field lines from each north pole curve away to the sides.", True),
       o("No field lines cross the gap from one magnet to the other.", True),
       o("Field lines run straight across the gap from pole to pole.",
         why="That happens when a north pole faces a south pole. Like poles repel, and the lines from each north pole curve away."),
       o("The field lines cross each other in the middle of the gap.",
         why="Field lines never cross: the field can point only one way at each point. The lines from each pole curve away instead."),
       o("The field is strongest at the point midway between the poles.",
         why="At the midway point the two fields are equal and opposite, so they cancel: the field there is zero.")],
      "With like poles facing, the field lines from each north pole curve away to the sides, and none cross the gap from one magnet to the other. Field lines never cross.",
      ["field pattern", "like poles"])
K(SCORE, ["S46-06", "S46-08", "S46-09", "S46-51"])

# =====================================================================
# S47 Magnetic field of a current
# =====================================================================
multi("S47-81", "P6.8", 2,
      "A plotting compass sits just below a long copper wire. When a current is switched on, the needle turns. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("The current produces a magnetic field around the wire.", True),
       o("The wire's magnetic field exerts a force on the needle.", True),
       o("The current turns the copper wire into a magnet.",
         why="Copper isn't a magnetic material, so it can't be magnetised. The field comes from the current itself."),
       o("Charge flows from the wire into the compass needle.",
         why="The current stays in the wire: the circuit is complete without the compass. The current produces a magnetic field around the wire."),
       o("The current heats the wire, and heat turns the needle.",
         why="Heat doesn't turn a compass needle. The current produces a magnetic field around the wire, and that turns the needle."),
       o("The wire's electric charge attracts one end of the needle.",
         why="A wire carrying a current has no overall charge. The current produces a magnetic field around the wire.")],
      "An electric current in a wire produces a magnetic field around it. This field exerts a force on the compass needle, so it turns away from north. The copper doesn't become a magnet: the field comes from the current, and it disappears when the current stops.",
      ["magnetic field", "current"])
K(SCORE, ["S47-01", "S47-02", "S47-03", "S47-13", "S47-17", "S47-24", "S47-25", "S47-30", "S47-63", "S47-64"])

misc("S47-82", "P6.8", 2,
     "A student predicts what a plotting compass beside a plastic-covered wire will show.",
     ["A long copper wire covered in plastic is connected to a cell and a switch.",
      "Plastic insulation stops a magnetic field getting out of a wire.",
      "When the switch is closed, a current flows in the copper.",
      "So a compass beside the wire will not move, as the field can't reach it."], 1,
     [o("Plastic doesn't stop a magnetic field: the field passes through it, so it still surrounds the wire.", True),
      o("Plastic doesn't stop a magnetic field: the field is made by the copper, which is a magnetic material.",
        why="Copper isn't a magnetic material. The field comes from the current, and it passes through the plastic."),
      o("Plastic doesn't stop a magnetic field: the current flows out through the plastic and makes the field there.",
        why="Plastic is an insulator, so the current stays in the copper. Its field passes through the plastic."),
      o("Plastic doesn't stop a magnetic field: the plastic is magnetised by the current, so it carries the field out.",
        why="Plastic isn't a magnetic material, so it can't be magnetised. The field simply passes through it.")],
     "Plastic insulation stops the current leaving the wire, but it doesn't stop a magnetic field. The current produces a field all around the wire, which passes straight through the plastic, so a compass beside the wire turns when the current flows.",
     ["magnetic field", "current", "insulation"], carried=[3])
K(MISC, ["S47-13", "S47-36"])

twotier("S47-83", "P6.8", 2,
        "A plotting compass sits just below a long copper wire. When a current is switched on, the needle turns. The copper wire is replaced by an aluminium wire of the same size, in the same place, and the current is set to the same value.",
        "When the current is switched on now, what does the needle do?",
        [o("Turns by the same amount", True),
         o("Turns, but by much less", why="The field comes from the current, which is the same, so the needle turns by the same amount."),
         o("Stays pointing north", why="Any wire carrying a current has a magnetic field around it, whatever metal it is made of.")],
        "Why?",
        [o("The field comes from the current, not from the metal.", True, sup="Turns by the same amount"),
         o("Aluminium is a weaker magnetic material than copper.",
           why="Neither aluminium nor copper is a magnetic material. The field comes from the current, which is the same.", sup="Turns, but by much less"),
         o("Only copper wires have a magnetic field around them.",
           why="Any wire carrying a current has a field around it. The field comes from the current, not the metal.", sup="Stays pointing north"),
         o("Aluminium isn't a magnetic material, so it makes no field.",
           why="Copper isn't a magnetic material either. The field comes from the current, which is the same.", sup="Stays pointing north")],
        "The magnetic field around a wire is produced by the current in it, not by the metal. Copper and aluminium are both non-magnetic, and the current is the same, so the field and the turn of the needle are the same.",
        ["magnetic field", "current"])
K(TWO, ["S47-13", "S47-15", "S47-20", "S47-26", "S47-28", "S47-63"])

mcq("S47-84", "P6.8", 1, "A long wire carries a current. Where is its magnetic field?",
    [o("Around the wire, along its whole length", True),
     o("Around the wire, but just near the cell",
       why="The current flows all along the wire, so it produces a field all along the wire, not just near the cell."),
     o("Inside the wire, but not outside it",
       why="The field is produced around the wire, outside it: that is why a compass beside the wire turns."),
     o("Around the wire, but just at its two ends",
       why="The current flows all along the wire, so the field is all along it, not just at the ends.")],
    "A current produces a magnetic field around the wire, all along its length. A compass anywhere beside the wire turns when the current flows, and the field is the same strength all along a long straight wire at the same distance from it.",
    ["magnetic field", "current"])
K(None, ["S47-01", "S47-27", "S47-31", "S47-81"])

# =====================================================================
# S78 Electromagnets and fields (Physics only)
# =====================================================================
order("S78-81", "P6.9", 2,
      "A crane in a scrapyard uses an electromagnet to lift a car and drop it on another pile. Put the statements in order to explain how it works.",
      [("The operator switches on the current in the coil.", "Nothing happens until the current flows."),
       ("The current in the coil produces a magnetic field.", "Any current produces a magnetic field."),
       ("The field magnetises the soft iron core, making the field much stronger.", "Iron is easy to magnetise."),
       ("The electromagnet attracts the steel car and lifts it.", "Steel is a magnetic material."),
       ("The current is switched off, the core loses its magnetism, and the car drops.", "Soft iron is easy to demagnetise.")],
      "When the current is switched on, the current in the coil produces a magnetic field. This magnetises the soft iron core, which makes the field much stronger, so the electromagnet attracts and lifts the steel car. When the current is switched off, the soft iron loses its magnetism at once and the car drops.",
      ["electromagnet", "soft iron core"])
K(ORDER, ["S45-12", "S45-18", "S45-19", "S45-63", "S78-01", "S78-04", "S78-08", "S78-28", "S78-61"])

mcq("S78-82", "P6.10", 1, "A long straight wire carries a current. What shape are the magnetic field lines around it?",
    [o("Circles centred on the wire", True),
     o("Straight lines along the wire",
       why="The field lines go round the wire, not along it. They are circles centred on the wire."),
     o("Straight lines pointing away from the wire",
       why="The field lines go round the wire, not out from it. They are circles centred on the wire."),
     o("Loops from one end of the wire to the other",
       why="That is more like a bar magnet's field. Around a straight wire, the field lines are circles centred on the wire.")],
    "The magnetic field lines around a long straight wire are circles centred on the wire. They get further apart further from the wire, as the field gets weaker. The right-hand grip rule gives their direction.",
    ["magnetic field", "straight wire"])
K(None, ["S78-10", "S78-11", "S78-12", "S78-15", "S78-64"])

misc("S78-83", "P6.11", 2,
     "In a uniform magnetic field, an electron moves along the field lines and a proton moves at right angles to them. A student explains the forces on them.",
     ["A magnetic field exerts a force on any charged particle that moves through it.",
      "The electron and the proton are both charged, and both are moving.",
      "So the field exerts a force on both of them.",
      "The force on the proton is at right angles to its motion."], 0,
     [o("Not every moving charge feels a force: there is none if it moves parallel to the field lines.", True),
      o("Not every moving charge feels a force: there is none if it moves at right angles to the field lines.",
        why="Moving at right angles to the field gives the biggest force, as the proton shows. There is no force on a charge moving parallel to the field."),
      o("Not every moving charge feels a force: there is none if it has a negative charge, like an electron.",
        why="Negative charges feel a force too, the opposite way to a positive charge. The electron feels none because it moves parallel to the field."),
      o("Not every moving charge feels a force: there is none if it moves slowly through the field lines.",
        why="A slow charge moving across the field still feels a force, just a smaller one. The electron feels none because it moves parallel to the field.")],
     "A magnetic field exerts a force on a charged particle that moves through it, as long as its motion is not parallel to the field. The electron moves along the field lines, so it feels no force and carries straight on. The proton moves at right angles to the field, so it feels a force at right angles to its motion.",
     ["charged particle", "magnetic field", "parallel"], carried=[2])
K(MISC, ["S48-25", "S78-20", "S78-23", "S78-25", "S78-27"])

mcq("S78-84", "P6.11", 1,
    "A proton moves through a uniform magnetic field, at right angles to the field lines. What does the field do?",
    [o("It exerts a force on the proton at right angles to its motion", True),
     o("It exerts a force on the proton along its motion, speeding it up",
       why="The force is at right angles to the motion, so it changes the proton's direction, not its speed."),
     o("It exerts a force on the proton along the field lines",
       why="The force is at right angles to the field lines, and at right angles to the motion too."),
     o("It exerts no force, as a proton is not a magnetic material",
       why="A charged particle moving across a magnetic field feels a force, whether or not it is magnetic.")],
    "A charged particle moving through a magnetic field feels a force, as long as it isn't moving parallel to the field. The force is at right angles to both the field and the motion, so it changes the proton's direction but not its speed.",
    ["charged particle", "magnetic field", "force"])
K(None, ["S78-23", "S78-27", "S78-83"])

twotier("S78-85", "P6.10", 3,
        "A long straight wire runs north to south. A plotting compass sits just below the wire. When a large current is switched on, the north end of the needle turns towards the east. The compass is then moved to just above the wire.",
        "Which way does the north end of the needle turn now?",
        [o("Towards the west", True),
         o("Towards the east", why="Above the wire, the field points the opposite way to below it, so the needle turns the other way."),
         o("It doesn't turn", why="The field is all round the wire, above it as well as below it, so the needle still turns.")],
        "Why?",
        [o("The field lines are circles, so above the wire they point the other way.", True, sup="Towards the west"),
         o("The current flows the same way, so the field points the same way.",
           why="The current is the same, but the field lines are circles round the wire, so above it they point the opposite way to below it.", sup="Towards the east"),
         o("The field is the same on every side of the wire, as the current is the same.",
           why="The strength is the same at the same distance, but the direction isn't: the field lines are circles, so above the wire they point the other way.", sup="Towards the east"),
         o("The wire's field is all below it, on the side the compass started.",
           why="The field lines are circles all round the wire, above it as well as below it.", sup="It doesn't turn")],
        "The magnetic field lines around a straight wire are circles centred on the wire. Below the wire they point one way; above the wire they point the opposite way. So if the needle turns east below the wire, it turns west above it.",
        ["magnetic field", "straight wire"])
K(TWO, ["S78-10", "S78-11", "S78-12", "S78-17", "S78-64", "S78-82"])

mcq("S78-86", "P6.9", 1, "The coil of an electromagnet is wound from insulated wire. Why must the wire be insulated?",
    [o("So the current flows round every turn of the coil", True),
     o("So the wire isn't magnetised by the iron core",
       why="Copper isn't a magnetic material, so it can't be magnetised. Without insulation, the current would cross between touching turns instead of flowing round them."),
     o("So the magnetic field can't escape from the coil",
       why="Insulation doesn't block a magnetic field. It stops the current crossing between touching turns, so it flows round every turn."),
     o("So the coil doesn't heat up while it is on",
       why="Insulation doesn't stop the wire heating. It stops the current crossing between touching turns, so it flows round every turn.")],
    "The turns of the coil touch each other and the core. Insulation stops the current crossing straight from one turn to the next, so it flows round every turn and each turn adds to the magnetic field.",
    ["electromagnet", "coil", "insulated wire"])
K(None, ["S47-82"])

# =====================================================================
# S48 The motor effect
# =====================================================================
order("S48-81", "P6.12", 2,
      "Put the statements in order to explain how a simple d.c. motor keeps turning.",
      [("A current flows along one long side of the coil and back along the other.", "The current goes round the coil."),
       ("The coil's field interacts with the magnet's field, giving a force on each long side.", "This is the motor effect."),
       ("The forces on the two sides act in opposite directions, so the coil turns.", "The currents in the two sides are opposite."),
       ("As the coil passes upright, the split-ring commutator reverses the current in it.", "This happens every half turn."),
       ("So the forces keep the coil turning the same way.", "Without the reversal, the coil would stop upright.")],
      "The current flows along one long side of the coil and back along the other. The field of the current interacts with the magnet's field, so there is a force on each long side, in opposite directions, and the coil turns. Every half turn, as the coil passes upright, the split-ring commutator reverses the current, so the forces keep turning the coil the same way.",
      ["d.c. motor", "commutator", "motor effect"])
K(ORDER, ["S48-02", "S48-03", "S48-04", "S48-05", "S48-06", "S48-11", "S48-12", "S48-63"])

misc("S48-82", "P6.12", 2, "A student explains how a loudspeaker makes a sound.",
     ["The coil is fixed to the paper cone and sits in the field of a permanent magnet.",
      "A current flows in the coil.",
      "The coil's magnetic field interacts with the magnet's field, so there is a force on the coil.",
      "A steady direct current (d.c.) makes this force keep reversing, so the cone vibrates."], 3,
     [o("A steady d.c. wouldn't make it vibrate: the current must alternate, so that the force changes direction again and again.", True),
      o("A steady d.c. wouldn't make it vibrate: the magnet must alternate, so that its north and south poles keep swapping over.",
        why="The magnet is a permanent magnet, so its poles stay put. It is the current that must alternate."),
      o("A steady d.c. wouldn't make it vibrate: the coil must have more turns, so that the force on the coil is much bigger.",
        why="A bigger steady force still pushes only one way. The current must alternate, so that the force changes direction again and again."),
      o("A steady d.c. wouldn't make it vibrate: the cone must be made of iron, so that the magnet can attract the cone itself.",
        why="The force is on the coil, not the cone. The current must alternate, so that the force changes direction again and again.")],
     "A steady direct current gives a steady force on the coil, so the cone moves once and stays there. A loudspeaker needs an alternating current: each time the current reverses, the force on the coil reverses, so the coil and cone vibrate back and forth and make a sound wave.",
     ["loudspeaker", "alternating current", "motor effect"])
K(MISC, ["S48-02", "S48-07", "S48-08", "S48-10", "S48-12"])

mcq("S48-83", "P6.14", 1,
    "A wire carrying a current lies at right angles to a magnetic field, and there is a force on it. Which change would make the force bigger?",
    [o("Increasing the current in the wire", True),
     o("Reversing the current in the wire",
       why="Reversing the current reverses the force, but its size stays the same."),
     o("Turning the wire to lie along the field",
       why="A wire lying along the field lines has no force on it at all."),
     o("Swapping the poles of the magnet round",
       why="Swapping the poles reverses the field, so it reverses the force, but its size stays the same.")],
    "The force on the wire gets bigger with a bigger current or a stronger field. Reversing the current or the field reverses the force without changing its size, and a wire lying along the field has no force on it.",
    ["motor effect", "current", "force"])
K(None, ["S48-19", "S48-21", "S48-22", "S48-62"])

multi("S48-84", "P6.14", 2,
      "A wire carrying a current lies at right angles to the field between the poles of a magnet, and there is a force on it. Which of these changes would reverse the direction of the force? Choose all that apply.",
      [o("Making the current flow the other way", True),
       o("Turning the magnet round so its poles swap", True),
       o("Reversing both the current and the field",
         why="Each change reverses the force, so doing both leaves the force the same way."),
       o("Doubling the size of the current",
         why="A bigger current makes the force bigger, in the same direction."),
       o("Using a weaker magnet in the same place",
         why="A weaker field makes the force smaller, in the same direction."),
       o("Moving the wire closer to the north pole",
         why="The field still points the same way, so the force does too.")],
      "The direction of the force depends on the directions of the current and the field. Reversing either one reverses the force. Reversing both leaves it the same way. Changing the size of the current or field changes only the size of the force.",
      ["motor effect", "left-hand rule", "force"])
K(SCORE, ["S48-19", "S48-20", "S48-26", "S48-62"])

typed("S48-85", "P6.13", 1,
      "Name the rule used to predict the direction of the force on a wire carrying a current in a magnetic field.",
      "The rule's name",
      ["Fleming's left-hand rule", "Flemings left hand rule", "Fleming's left hand rule", "Fleming left hand rule",
       "left-hand rule", "left hand rule", "the left-hand rule", "Fleming's left hand"],
      ["right-hand grip rule", "right hand grip rule", "right-hand rule", "right hand rule", "Fleming's right-hand rule",
       "Flemings right hand rule", "grip rule", "corkscrew rule"],
      ["Fleming's left-hand rule", "left hand rule", "Flemmings left hand rule", "Left-hand rule."],
      ["right hand grip rule", "right hand rule", "Fleming's right-hand rule"],
      "Fleming's left-hand rule: first finger along the field, second finger along the current, and the thumb gives the force (motion). The right-hand grip rule is for the direction of the field around a current, not the force.",
      ["Fleming's left-hand rule", "force"],
      rw={"right-hand grip rule": "The right-hand grip rule gives the direction of the field around a current. For the force on a wire, use Fleming's left-hand rule.",
          "right hand grip rule": "The right-hand grip rule gives the direction of the field around a current. For the force on a wire, use Fleming's left-hand rule.",
          "right-hand rule": "For the force on a current in a field (the motor effect), use your left hand: Fleming's left-hand rule.",
          "right hand rule": "For the force on a current in a field (the motor effect), use your left hand: Fleming's left-hand rule.",
          "Fleming's right-hand rule": "For the force on a current in a field (the motor effect), use your left hand: Fleming's left-hand rule.",
          "Flemings right hand rule": "For the force on a current in a field (the motor effect), use your left hand: Fleming's left-hand rule.",
          "grip rule": "The grip rule gives the direction of the field around a current. For the force on a wire, use Fleming's left-hand rule.",
          "corkscrew rule": "That gives the direction of the field around a current. For the force on a wire, use Fleming's left-hand rule."},
      model="Fleming's left-hand rule")
K(None, ["S48-16", "S48-61", "S78-63"])

twotier("S48-86", "P6.12", 2,
        "A loudspeaker plays a steady note. The size of the alternating current in its coil is increased. Its frequency stays the same.",
        "What happens to the movement of the cone?",
        [o("It moves further each way", True),
         o("It vibrates more times each second", why="The frequency of the current is the same, so the cone vibrates the same number of times each second."),
         o("It stays the same", why="A bigger current gives a bigger force on the coil, so the cone moves further.")],
        "Why?",
        [o("A bigger current gives a bigger force on the coil.", True, sup="It moves further each way"),
         o("A bigger current makes the force reverse more often.",
           why="How often the force reverses depends on the frequency, which is the same.", sup="It vibrates more times each second"),
         o("The force on the coil depends only on the magnet.",
           why="The force depends on the current as well as the field: a bigger current gives a bigger force.", sup="It stays the same"),
         o("A bigger current makes the magnet's field stronger.",
           why="The permanent magnet's field doesn't change. A bigger current gives a bigger force on the coil.", sup="It moves further each way")],
        "The force on the coil depends on the size of the current. A bigger alternating current gives a bigger force, so the coil and cone move further each way and the sound is louder. The frequency is the same, so the cone vibrates the same number of times each second and the pitch is the same.",
        ["loudspeaker", "force", "current"])
K(TWO, ["S48-07", "S48-08", "S48-10", "S48-19", "S48-22", "S48-82", "S48-83"])

mcq("S48-87", "P6.14", 1,
    "A wire carrying a current lies at right angles to the field of a magnet, and there is a force on it. The current is then switched off. What happens to the force?",
    [o("It disappears", True),
     o("It stays the same", why="The force comes from the current's own magnetic field interacting with the magnet's field. With no current, there is no force."),
     o("It reverses", why="Reversing the current would reverse the force. Switching it off leaves no current, so there is no force."),
     o("It gets bigger", why="The force gets bigger with a bigger current. With no current at all, there is no force.")],
    "The force on the wire comes from the interaction between the field of the current and the field of the magnet. With no current, there is no field around the wire, so the force disappears.",
    ["motor effect", "current", "force"])
K(None, [])

# =====================================================================
# S49 Induced voltage
# =====================================================================
typed("S49-81", "P6.15", 1,
      "A bar magnet is pushed into a coil connected to a voltmeter, then held still inside it. What does the voltmeter read while the magnet is held still?",
      "A number or a word",
      ["0", "zero", "0 V", "0 volts", "zero volts", "nothing", "no reading", "none", "no voltage", "zero voltage", "0.0",
       "0.0 V", "back to zero", "goes back to zero", "returns to zero", "zero reading"],
      ["the same", "same reading", "stays the same", "maximum", "max", "a small reading", "it keeps going up"],
      ["0", "zero", "0 V", "nothing", "Zero."],
      ["the same", "maximum", "a small reading"],
      "A voltage is induced only while the field through the coil is changing, which needs the magnet or the coil to move. While the magnet is held still, the field through the coil doesn't change, so the reading is zero.",
      ["induced voltage", "electromagnetic induction"],
      rw={"the same": "The voltage is induced only while the magnet moves. Once it is still, the reading falls to zero.",
          "same reading": "The voltage is induced only while the magnet moves. Once it is still, the reading falls to zero.",
          "stays the same": "The voltage is induced only while the magnet moves. Once it is still, the reading falls to zero.",
          "maximum": "The magnet isn't moving, so no field lines are cut and the reading is zero.",
          "max": "The magnet isn't moving, so no field lines are cut and the reading is zero.",
          "a small reading": "With the magnet still, nothing is changing, so the reading is zero, not just small.",
          "it keeps going up": "With the magnet still, nothing is changing, so the reading is zero."},
      model="zero")
K(None, ["S49-03", "S49-06", "S49-64"])

mcq("S49-82", "P6.15", 1,
    "A magnet is pushed into a coil connected to a voltmeter. Which of these does **not** affect the size of the induced voltage?",
    [o("Which pole goes in first", True),
     o("How fast it is pushed in",
       why="Pushing it in faster cuts field lines faster, so the induced voltage is bigger."),
     o("How strong the magnet is",
       why="A stronger magnet has more field lines to cut, so the induced voltage is bigger."),
     o("How many turns the coil has",
       why="Each turn adds its own voltage, so more turns give a bigger induced voltage.")],
    "The size of the induced voltage depends on how fast the magnet moves, how strong it is, and how many turns the coil has. Pushing the other pole in first reverses the direction of the voltage but doesn't change its size.",
    ["induced voltage", "electromagnetic induction"])
K(None, ["S49-07", "S49-08", "S49-09", "S49-10", "S49-11", "S49-14", "S49-23", "S49-61", "S49-62"])

misc("S49-83", "P6.15", 2,
     "A wire is moved down between the poles of a magnet. Its two ends are not connected to anything. A student explains what happens.",
     ["The wire moves down through the magnet's field.",
      "As it moves, it cuts across the field lines.",
      "A voltage is induced only when the wire is part of a complete circuit.",
      "So there is no voltage across the ends of this wire."], 2,
     [o("A voltage is induced even with no circuit: cutting field lines induces it; a circuit is only needed for a current.", True),
      o("A voltage is induced even with no circuit: the wire stores up charge as it moves, ready for when it is connected.",
        why="The wire doesn't store up charge to use later: the voltage is there only while it moves. Cutting field lines induces it."),
      o("A voltage is induced even with no circuit: the air around the wire completes a circuit between the two ends.",
        why="Air is an insulator, so it doesn't complete a circuit. Cutting the field lines induces a voltage with no circuit at all."),
      o("A voltage is induced even with no circuit: the magnet acts as the rest of the circuit while the wire moves.",
        why="The magnet isn't connected to the wire. Cutting the field lines induces a voltage with no circuit at all.")],
     "A voltage is induced across a wire whenever it cuts field lines, whether or not its ends are connected. With no complete circuit, no current flows. Join the ends through a lamp or a meter and a current flows while the wire moves.",
     ["induced voltage", "complete circuit"], carried=[3])
K(MISC, ["S49-04", "S49-05"])

twotier("S49-84", "P6.15", 3,
        "A straight wire runs into the page, between a north pole on the left and a south pole on the right. It is connected to a sensitive voltmeter. The wire is moved quickly to the right, towards the south pole.",
        "Is a voltage induced across the wire?",
        [o("No", True),
         o("Yes, as long as it keeps moving", why="Moving isn't enough: the wire must cut field lines, and here it moves along them."),
         o("Yes, and it grows near the pole", why="The wire moves along the field lines, so it cuts none, however strong the field.")],
        "Why?",
        [o("Its motion is parallel to the lines, so none are cut.", True, sup="No"),
         o("It moves through the field, so it cuts the field lines.",
           why="The field points from left to right, and so does the motion, so the wire slides along the lines without cutting them.", sup="Yes, as long as it keeps moving"),
         o("The field is stronger near the pole, so more lines are cut.",
           why="However strong the field, a wire moving along the lines cuts none of them.", sup="Yes, and it grows near the pole"),
         o("A single wire can't have a voltage induced, only a coil.",
           why="A single wire moved across a field does have a voltage induced. This one moves along the field lines, so it cuts none.", sup="No")],
        "The field between the poles points from north to south: to the right. The wire moves to the right too, along the field lines, so it doesn't cut any and no voltage is induced. Moving it up or down the page, across the lines, would induce a voltage.",
        ["induced voltage", "field lines"])
K(TWO, ["S49-15", "S49-63"])

mcq("S49-85", "P6.15", 1,
    "A magnet is pushed into a coil connected to a centre-zero voltmeter, and the needle moves to the right. The magnet is then pulled out at the same speed. What does the needle do?",
    [o("It moves to the left", True),
     o("It moves to the right again",
       why="Pulling the magnet out moves it the opposite way, so the induced voltage is in the opposite direction."),
     o("It stays at zero",
       why="The magnet is moving, so field lines are cut and a voltage is induced, in the opposite direction to before."),
     o("It moves further to the right",
       why="The speed is the same, so the size is the same. Pulling out reverses the direction, so the needle moves to the left.")],
    "Reversing the movement reverses the induced voltage. Pulling the magnet out at the same speed gives a voltage of the same size in the opposite direction, so the needle moves the other way, to the left.",
    ["induced voltage", "direction"])
K(None, ["S49-10", "S49-11", "S49-13", "S49-22", "S49-29", "S49-61"])

# =====================================================================
# S50 Generators
# =====================================================================
order("S50-81", "P6.16", 1,
      "A simple generator has a coil between the poles of a magnet, with a lamp connected to the coil. Put the statements in order to explain how the lamp lights.",
      [("A turbine or a handle turns the coil between the poles.", "The generator has to be turned by something outside it."),
       ("The sides of the coil cut the magnet's field lines.", "They move across the field as the coil turns."),
       ("A voltage is induced across the coil.", "Cutting field lines induces a voltage."),
       ("A current flows round the circuit, so the lamp lights.", "The lamp completes the circuit.")],
      "Something outside, such as a turbine or a handle, turns the coil. As it turns, its sides cut the magnet's field lines, which induces a voltage across the coil. The lamp completes the circuit, so a current flows and the lamp lights.",
      ["generator", "induced voltage"])
K(ORDER, ["S50-01", "S50-02", "S50-15", "S50-64"])

misc("S50-82", "P6.16", 2,
     "In a power station generator, a large magnet turns inside fixed coils. A student explains where the voltage is induced.",
     ["The turbine turns the magnet inside the fixed coils.",
      "A voltage can only be induced in a wire that moves through a field.",
      "The coils don't move, so no voltage is induced in them.",
      "So the voltage must be induced in the turning magnet instead."], 1,
     [o("A coil doesn't have to move: a changing field through a fixed coil also induces a voltage.", True),
      o("A coil doesn't have to move: the turning magnet drags the coils round a little with it.",
        why="The coils are fixed and don't turn. A changing field through a fixed coil induces a voltage."),
      o("A coil doesn't have to move: the coils carry a current from the grid that makes the voltage.",
        why="The generator supplies the grid, not the other way round. A changing field through a fixed coil induces a voltage."),
      o("A coil doesn't have to move: the fixed coils induce a voltage in the magnet, which passes it on.",
        why="The voltage is induced in the coils, not the magnet. A changing field through a fixed coil induces a voltage.")],
     "A voltage is induced in a coil when the magnetic field through it changes, as well as when the coil moves through a field. As the magnet turns, its field through the fixed coils keeps changing, so the voltage is induced in the coils. Fixed coils are easier to connect to the cables.",
     ["generator", "induced voltage", "changing field"], carried=[2, 3])
K(MISC, ["S49-12", "S49-19", "S49-30", "S49-64", "S50-01", "S50-10", "S50-17", "S50-26"])

mcq("S50-83", "P6.16", 3,
    "A generator's coil makes 50 complete turns each second. What is the frequency of the alternating voltage it induces?",
    [o("50 Hz", True),
     o("25 Hz", why="Each complete turn gives one complete cycle of the voltage, so 50 turns each second give 50 Hz."),
     o("100 Hz", why="The voltage reverses twice in each turn, but that makes one complete cycle. 50 turns each second give 50 Hz."),
     o("3000 Hz", why="3000 is the number of turns in a minute. Frequency is cycles each second: 50 Hz.")],
    "Each complete turn of the coil gives one complete cycle of the alternating voltage. The coil makes 50 turns each second, so the frequency is 50 Hz.",
    ["generator", "frequency"])
K(None, ["S50-21", "S50-23", "S50-24", "S50-27", "S50-61"])

twotier("S50-84", "P6.16", 3,
        "A simple generator's coil turns 10 times each second. Its magnet is replaced by a stronger one, and the coil is turned at the same rate as before.",
        "How does the frequency of its output change?",
        [o("It stays the same", True),
         o("It becomes higher", why="The frequency depends only on how many turns the coil makes each second, which hasn't changed."),
         o("It becomes lower", why="The coil turns at the same rate, so each cycle takes the same time.")],
        "Why?",
        [o("The coil still makes the same number of turns each second.", True, sup="It stays the same"),
         o("A stronger field makes the voltage reverse more often.",
           why="The voltage reverses as the sides of the coil change direction, twice each turn, whatever the field.", sup="It becomes higher"),
         o("The peak voltage rises, so the frequency rises with it.",
           why="The peak voltage does rise, but the frequency depends only on the rate of turning.", sup="It becomes higher"),
         o("Each cycle takes longer to reach the bigger peak voltage.",
           why="Each cycle takes one turn of the coil, which takes the same time as before.", sup="It becomes lower")],
        "A stronger magnet makes the peak voltage bigger, but the frequency depends only on how many turns the coil makes each second. One turn gives one cycle, so 10 turns each second still give 10 Hz.",
        ["generator", "frequency", "peak voltage"])
K(TWO, ["S50-04", "S50-05", "S50-19", "S50-21", "S50-23", "S50-24", "S50-61", "S50-63", "S50-83"])

mcq("S50-85", "P6.16", 1, "A simple generator is used to light a lamp. Which of these does the generator **not** need?",
    [o("A cell or battery", True),
     o("A magnet", why="The voltage is induced as the coil and the magnet's field move past each other, so a magnet is needed."),
     o("A coil of wire", why="The voltage is induced in the coil of wire as it cuts the field lines, so a coil is needed."),
     o("Something to turn it", why="A voltage is induced only while one part moves past the other, so something must turn it.")],
    "A generator needs a magnet, a coil of wire and something to turn one past the other, such as a turbine or a handle. It needs no cell: the voltage is induced by the movement.",
    ["generator", "induced voltage"])
K(None, ["S50-28"])

# =====================================================================
# S79 Transformers (Physics only)
# =====================================================================
order("S79-81", "P6.17", 2,
      "Put the statements in order to explain how a transformer produces a voltage across its secondary coil.",
      [("An alternating current flows in the primary coil.", "A transformer needs a.c."),
       ("This sets up a magnetic field in the iron core that keeps changing.", "The field reverses each time the current does."),
       ("The core carries this field through the secondary coil.", "No wire joins the two coils."),
       ("So an alternating voltage is induced across the secondary coil.", "A changing field induces a voltage.")],
      "The alternating current in the primary coil sets up a magnetic field in the iron core that keeps changing. The core carries this changing field through the secondary coil, and a changing field through a coil induces a voltage across it. So an alternating voltage appears across the secondary coil.",
      ["transformer", "primary coil", "secondary coil"])
K(ORDER, ["S49-12", "S49-19", "S49-30", "S79-01", "S79-02", "S79-03", "S79-04", "S79-05", "S79-09"])

misc("S79-82", "P6.20", 3,
     "A 100% efficient transformer has 100 turns on its primary coil and 1000 turns on its secondary coil. A student explains what it does.",
     ["The secondary coil has 10 times as many turns as the primary coil.",
      "So the output voltage is 10 times the input voltage.",
      "The transformer wastes no energy as heat.",
      "So the output current is 10 times the input current too."], 3,
     [o("The output current is a tenth of the input: power out equals power in, so a higher voltage means a smaller current.", True),
      o("The output current is a tenth of the input: the secondary coil has more turns, so its wire has more resistance.",
        why="Even with no resistance at all, the current would fall. Power out equals power in, so 10 times the voltage means a tenth of the current."),
      o("The output current is a tenth of the input: the iron core takes in some of the current before it reaches the secondary.",
        why="No current flows through the core: it carries only the magnetic field. Power out equals power in, so the current falls as the voltage rises."),
      o("The output current is a tenth of the input: a higher voltage always makes a smaller current flow, in any circuit.",
        why="In a resistor, a higher voltage makes a bigger current. Here the current falls because power out equals power in.")],
     "A 100% efficient transformer gives out the same power as it takes in: Vp × Ip = Vs × Is. The output voltage is 10 times the input voltage, so the output current must be a tenth of the input current. A transformer can't give out more energy than it takes in.",
     ["transformer", "power", "current"])
K(MISC, ["S79-06", "S79-11", "S79-14", "S79-34", "S79-35", "S79-64"])

multi("S79-83", "P6.17", 2,
      "A student describes the structure of a transformer. Which statements would score marks? Choose all that apply.",
      [o("Two coils of insulated wire are wound on an iron core.", True),
       o("The primary and secondary coils are not joined by any wire.", True),
       o("One coil is the primary and the other is the secondary.", True),
       o("The core is copper, so current can pass between the coils.",
         why="No current passes between the coils. The core is iron, which carries the changing magnetic field from one coil to the other."),
       o("The core is steel, so that it stays magnetised.",
         why="The field in the core must keep changing, so the core is soft iron, which is easy to magnetise and demagnetise."),
       o("The primary coil is connected to a steady d.c. supply.",
         why="A steady d.c. gives a steady field, which induces no voltage. The primary coil needs an alternating supply.")],
      "A transformer has two coils of insulated wire, the primary and the secondary, wound on a soft iron core. No wire joins them: the core links them by its changing magnetic field. A step-up or step-down transformer has different numbers of turns on its two coils.",
      ["transformer", "iron core", "turns"])
K(SCORE, ["S79-01", "S79-02", "S79-03", "S79-04", "S79-05", "S79-08", "S79-81"])

mcq("S79-84", "P6.18", 1, "In the National Grid, where are step-down transformers used?",
    [o("Between the transmission cables and homes", True),
     o("Between the power station and the cables",
       why="That is where a step-up transformer raises the voltage. Step-down transformers lower it before it reaches homes."),
     o("Inside the power station's generators",
       why="The generators induce the voltage. Step-down transformers lower it between the cables and homes."),
     o("Halfway along the cables, to cut losses",
       why="A lower voltage along the cables would mean a bigger current and more energy wasted. The voltage is lowered only near homes.")],
    "A step-up transformer at the power station raises the voltage for the transmission cables, so the current is small and little energy is wasted. Step-down transformers between the cables and homes lower the voltage to a safer level.",
    ["step-down transformer", "National Grid"])
K(None, ["S79-10", "S79-11", "S79-12", "S79-14", "S79-15", "S79-64"])

mcq("S79-85", "P6.17", 1,
    "A transformer has more turns on its secondary coil than on its primary coil. What does it do to an alternating voltage?",
    [o("It increases the voltage", True),
     o("It decreases the voltage", why="Fewer turns on the secondary coil would decrease it. More turns on the secondary coil give a bigger output voltage."),
     o("It keeps the voltage the same", why="The voltage stays the same only when both coils have the same number of turns."),
     o("It makes the voltage direct (d.c.)", why="A transformer's output is alternating, just like its input.")],
    "A transformer with more turns on its secondary coil than its primary coil is a step-up transformer: the output voltage is bigger than the input voltage, in the same ratio as the turns.",
    ["step-up transformer", "turns"])
K(None, ["S79-06", "S79-07", "S79-24", "S79-82"])
