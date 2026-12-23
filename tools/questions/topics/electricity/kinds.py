# Electricity: the website-marked question kinds John approved (22-23 Dec 2026), mixed into every Star check.
# Learn holds the activities and worked examples; Check holds the questions, and every kind sits in it together.
# Kinds: Definition (choose the one that scores, or fill the key word), Explain, in two steps, Choose the statements
# that score, Put in order (only where physics fixes the order), Spot the misconception.
# Model: tools/questions/radioactivity_kinds.py and topics/forces/kinds.py. use = ["check", "fix"] (add()'s default).
# Definitions use the wording in data/definitions.json ("say"); the bank has only current, d.c. and voltage for this topic.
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
# S13 Charge, current, a.c. and d.c.
# =====================================================================
mcq("S13-81", "P2.6", 1, "Which definition of direct current (d.c.) is correct?",
    [o("A current that passes in one direction only", True),
     o("A current that always has one constant value",
       why="Examiners give no mark for this: a d.c. can change size. What makes it direct is that it passes in one direction only."),
     o("A current that keeps changing its direction",
       why="That describes alternating current (a.c.), like the mains. Direct current passes in one direction only."),
     o("A current that is supplied by the mains",
       why="The mains supplies alternating current. Direct current, from a cell or battery, passes in one direction only.")],
    "Direct current passes in one direction only. Cells and batteries supply d.c.; the mains supplies a.c., which keeps changing direction.",
    ["direct current", "alternating current"])
K(DEF, ["S13-18", "S13-19", "S13-20", "S13-21", "S13-22", "S13-23", "S13-64"])

misc("S13-82", "P2.14", 2, "The current in a lamp is 2 A. A student explains what this means.",
     ["Current is the rate of flow of charge through the lamp.",
      "A current of 1 A means that one electron passes a point each second.",
      "So 2 electrons pass through the lamp each second.",
      "So 120 electrons pass through the lamp each minute."], 1,
     [o("Not one electron: 1 A means 1 coulomb passes each second.", True),
      o("Not one electron: 1 A means 1 joule of energy passes each second.",
        why="1 joule each second is a power of 1 watt. A current of 1 A means 1 coulomb of charge passes each second."),
      o("Not one electron: 1 A means 1 coulomb of charge is used up each second.",
        why="Charge is never used up: it flows on round the circuit. 1 A means 1 coulomb passes a point each second."),
      o("Not one electron: 1 A means 1 coulomb of protons passes each second.",
        why="Protons don't move in a wire: they are held in the nuclei. 1 A means 1 coulomb of charge, carried by electrons, passes each second.")],
     "Current is the rate of flow of charge: 1 A is 1 coulomb each second. One electron carries only a tiny charge, so 2 A is about 12 million million million electrons passing each second.",
     ["current", "charge", "coulomb"], carried=[2, 3])
K(MISC, ["S13-01", "S13-02", "S13-03", "S13-04", "S13-05", "S13-62"])

twotier("S13-83", "P2.15", 2,
        "Charger X gives a current of 2 A for 1 hour. Charger Y gives a current of 1 A for 2 hours.",
        "Which charger moves more charge?",
        [o("The same", True),
         o("Charger X", why="X's current is twice as big, but it runs for half the time, so it moves the same charge."),
         o("Charger Y", why="Y runs for twice as long, but with half the current, so it moves the same charge.")],
        "Why?",
        [o("Charge = current × time, and 2 × 1 is the same as 1 × 2.", True, sup="The same"),
         o("A bigger current always moves more charge, however long it runs.", why="The time counts too. Charge = current × time.", sup="Charger X"),
         o("A longer time always moves more charge, whatever the current.", why="The current counts too. Charge = current × time.", sup="Charger Y"),
         o("Charge = current ÷ time, so the shorter time gives more charge.", why="Charge = current × time, not current ÷ time. Both chargers give 2 × 3600 = 7200 C.", sup="Charger X")],
        "Q = I × t. Charger X: 2 × 3600 = 7200 C. Charger Y: 1 × 7200 = 7200 C. Half the current for twice as long moves the same charge.",
        ["charge", "current", "time"])
K(TWO, ["S13-05", "S13-12"])

multi("S13-84", "P2.6", 2,
      "A student explains how the current from a cell differs from the current from the mains. Which statements would score marks? Choose all that apply.",
      [o("The current from a cell flows in one direction only.", True),
       o("The current from the mains keeps changing direction.", True),
       o("The mains voltage is far higher than a cell's voltage.",
         why="True, but it is about voltage, not about how the currents differ. The marks are for the direction of each current."),
       o("Both currents are a flow of electrons along the wires.",
         why="True, but it is the same for both, so it isn't a difference. The marks are for the direction of each current."),
       o("The current from a cell always has one constant value.",
         why="Examiners give no mark for this: a cell's current can change size. What matters is that it flows one way only."),
       o("The mains current changes size but always flows one way.",
         why="The mains is a.c.: its current keeps changing direction, not just size.")],
      "A cell gives direct current (d.c.), which flows in one direction only. The mains gives alternating current (a.c.), which keeps changing direction, many times each second.",
      ["direct current", "alternating current"])
K(SCORE, ["S13-18", "S13-19", "S13-20", "S13-21", "S13-22", "S13-23", "S13-64", "S13-81"])

# =====================================================================
# S14 Voltage and energy
# =====================================================================
mcq("S14-81", "P2.20", 1, "Which definition of voltage would score the mark?",
    [o("The energy transferred per unit charge passed", True),
     o("The number of joules for every coulomb",
       why="Joules per coulomb is the unit of voltage, so examiners give no mark for it. Say what voltage is: energy transferred per unit charge."),
     o("The current multiplied by the resistance",
       why="V = I × R is a way to work voltage out, not what it is. Examiners give no mark for it. Say energy transferred per unit charge."),
     o("The potential difference across a component",
       why="That is just another name for voltage, so it defines nothing. Say energy transferred per unit charge passed.")],
    "Voltage is the energy transferred per unit charge passed. In one recent paper, fewer than a quarter of students knew this. In another, some gave potential difference or defined it using V = I × R.",
    ["voltage", "energy", "charge"])
K(DEF, ["S14-01", "S14-02", "S14-03", "S14-04", "S14-05", "S14-07", "S14-09", "S14-62"])

misc("S14-82", "P2.20", 2, "A student explains what the label 1.5 V on an AA cell means.",
     ["The label means that the cell stores 1.5 J of energy in total.",
      "So the cell can keep a lamp lit for only a moment.",
      "A bigger D cell, also labelled 1.5 V, stores 1.5 J as well.",
      "So the AA and D cells would light the same lamp for the same time."], 0,
     [o("Not 1.5 J in total: the cell gives 1.5 J to each coulomb of charge.", True),
      o("Not 1.5 J in total: the cell gives 1.5 J out in each second.",
        why="1.5 J each second would be a power of 1.5 W. A volt is a joule per coulomb, so each coulomb gets 1.5 J."),
      o("Not 1.5 J in total: the cell gives 1.5 J to each electron.",
        why="A volt is a joule per coulomb, not per electron. Each coulomb, a huge number of electrons, gets 1.5 J."),
      o("Not 1.5 J in total: the cell gives 1.5 J to each amp of current.",
        why="A volt is a joule per coulomb. Each coulomb of charge that passes through the cell gets 1.5 J.")],
     "Voltage is the energy transferred per unit charge: 1.5 V means 1.5 J for each coulomb. The total energy depends on how much charge the cell can move, so a D cell lasts much longer than an AA cell.",
     ["voltage", "joule per coulomb"], carried=[1, 2, 3])
K(MISC, ["S14-02", "S14-04", "S14-05", "S14-07", "S14-22", "S14-29", "S14-62", "S14-81"])

twotier("S14-83", "P2.21", 2,
        "10 C of charge passes through a lamp with 12 V across it. 20 C of charge passes through a motor with 6 V across it.",
        "Which transfers more energy?",
        [o("The same", True),
         o("The lamp", why="Each coulomb transfers more in the lamp, but only half as much charge passes through it."),
         o("The motor", why="Twice the charge passes through the motor, but each coulomb transfers only half as much.")],
        "Why?",
        [o("Energy = charge × voltage, and both give 120 J.", True, sup="The same"),
         o("A bigger voltage always transfers more energy, whatever the charge.", why="The charge counts too: energy = charge × voltage.", sup="The lamp"),
         o("More charge always transfers more energy, whatever the voltage.", why="The voltage counts too: energy = charge × voltage.", sup="The motor"),
         o("Energy = charge ÷ voltage, so the motor transfers more.", why="Energy = charge × voltage, not charge ÷ voltage. Both work out at 120 J.", sup="The motor")],
        "E = Q × V. Lamp: 10 × 12 = 120 J. Motor: 20 × 6 = 120 J. Half the charge at twice the voltage transfers the same energy.",
        ["energy", "charge", "voltage"])
K(TWO, ["S14-20", "S14-21", "S14-26", "S14-27", "S14-29"])

multi("S14-84", "P2.21", 2,
      "The same charge flows from a 6 V battery and from a 12 V battery. A student explains why the 12 V battery transfers more energy. Which statements would score marks? Choose all that apply.",
      [o("Each coulomb gets twice as much energy from the 12 V battery.", True),
       o("Energy transferred = charge × voltage, and the charge is the same.", True),
       o("The 12 V battery pushes more charge round the circuit.",
         why="The question says the same charge flows. The extra energy comes from the bigger energy per coulomb."),
       o("Its charge gets used up twice as fast as the 6 V battery's.",
         why="Charge is never used up: it flows on round the circuit. Each coulomb just carries more energy."),
       o("Each electron moves twice as fast round the 12 V circuit.",
         why="Voltage is energy per unit charge, not the speed of the electrons. Each coulomb gets twice the energy."),
       o("A 12 V battery is usually bigger than a 6 V battery.",
         why="Size is not voltage, and it doesn't explain the energy. The marks are for energy = charge × voltage.")],
      "E = Q × V. With the same charge, twice the voltage means each coulomb transfers twice the energy, so the total is twice as big.",
      ["energy", "charge", "voltage"])
K(SCORE, ["S14-04", "S14-06", "S14-20", "S14-27", "S14-29", "S14-82", "S14-83"])

# =====================================================================
# S15 Resistance and V = IR
# =====================================================================
misc("S15-81", "P2.10", 2,
     "A lamp is in series with a battery. A resistor is then added in series, after the lamp. A student predicts what happens.",
     ["The resistor adds to the total resistance of the circuit.",
      "The battery voltage stays the same.",
      "The current reaches the lamp before the resistor, so the current in the lamp doesn't change.",
      "So the lamp is just as bright as before."], 2,
     [o("The current in the lamp falls too: the current is the same all round a series loop.", True),
      o("The current in the lamp falls too: the resistor pushes some current back through it.",
        why="Current doesn't flow backwards. The current is the same at every point of a series loop, so it falls everywhere."),
      o("The current in the lamp falls too: the lamp now shares its current with the resistor.",
        why="Nothing is shared out in series: the same current passes through each component, and it falls everywhere."),
      o("The current in the lamp falls too: the resistor uses up current on its way back.",
        why="Current is never used up. The current is the same at every point of a series loop, so it falls everywhere.")],
     "In a series circuit the current is the same at every point, whatever order the components are in. A bigger total resistance with the same battery voltage gives a smaller current everywhere, so the lamp gets dimmer.",
     ["series circuit", "resistance", "current"], carried=[3])
K(MISC, ["S15-02", "S15-05", "S15-07", "S15-20", "S18-01", "S18-02", "S18-08"])

twotier("S15-82", "P2.13", 2,
        "Resistor P has a current of 2.0 A when the voltage across it is 6.0 V. Resistor Q has a current of 3.0 A when the voltage across it is 12 V.",
        "Which has the bigger resistance?",
        [o("Resistor Q", True),
         o("Resistor P", why="P has 3.0 Ω and Q has 4.0 Ω. Q's current is bigger, but so is its voltage, by more."),
         o("Both the same", why="P has 3.0 Ω and Q has 4.0 Ω. Work out voltage ÷ current for each.")],
        "Why?",
        [o("Voltage ÷ current is bigger for Q than for P.", True, sup="Resistor Q"),
         o("Q has the bigger current, so it must have less resistance.", why="Q also has a bigger voltage across it. Compare voltage ÷ current: 3.0 Ω for P, 4.0 Ω for Q.", sup="Resistor P"),
         o("Resistance = voltage × current, which is bigger for Q.", why="V = I × R, so resistance is voltage ÷ current, not voltage × current.", sup="Resistor Q"),
         o("A smaller current always means a bigger resistance.", why="Only for the same voltage. Here the voltages differ, so compare voltage ÷ current.", sup="Resistor P")],
        "V = I × R for each resistor.\nP: 6.0 = 2.0 × R\nR = 6.0 ÷ 2.0\nR = 3.0 Ω\nQ: 12 = 3.0 × R\nR = 12 ÷ 3.0\nR = 4.0 Ω",
        ["resistance", "voltage", "current"])
K(TWO, ["S15-06", "S15-12", "S15-19", "S16-13"])

multi("S15-83", "P2.10", 2,
      "A lamp, a variable resistor and a battery are in series. Turning the knob up makes the lamp dimmer. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("The total resistance of the circuit goes up.", True),
       o("The same battery voltage drives a smaller current.", True),
       o("The variable resistor uses up some of the current.",
         why="Current is never used up. The current falls because the total resistance goes up."),
       o("The current is smaller after the variable resistor than before it.",
         why="In series the current is the same everywhere. It falls at every point, not just after the variable resistor."),
       o("The battery voltage falls as the resistance goes up.",
         why="The battery voltage stays the same. A bigger resistance means it drives a smaller current."),
       o("The current is smaller at every point in the circuit.", True)],
      "Turning the knob up increases the total resistance. The battery voltage is the same, so the current is smaller at every point in the circuit, and the lamp is dimmer.",
      ["variable resistor", "resistance", "current"])
K(SCORE, ["S15-03", "S15-07", "S15-08", "S15-63", "S15-81", "S16-07", "S16-09"])

# =====================================================================
# S16 I-V graphs
# =====================================================================
order("S16-81", "P2.9", 2,
      "The voltage across a filament lamp is turned up. Put the statements in order to explain why its I-V graph curves.",
      [("A bigger current passes through the lamp.", "A bigger voltage drives a bigger current."),
       ("The temperature of the filament rises.", "The current heats the thin wire."),
       ("The metal ions vibrate more, so electrons collide with them more.", "Hotter ions get in the way of the electrons more."),
       ("The resistance rises, so each extra volt adds less current.", "So the graph gets less steep as the voltage rises.")],
      "More voltage gives more current, which heats the filament. The hotter ions vibrate more and get in the way of the electrons, so the resistance rises and the current goes up by less for each extra volt.",
      ["filament lamp", "resistance", "temperature"])
K(ORDER, ["S13-13", "S16-02", "S16-04", "S16-05", "S16-21", "S16-24", "S16-26", "S20-01", "S20-02", "S20-04", "S20-05", "S20-63"])

misc("S16-82", "P2.9", 2, "A student plans an investigation of how the current through a fixed resistor depends on the voltage across it.",
     ["Connect the resistor in series with an ammeter, a variable resistor and the supply.",
      "Connect a voltmeter in parallel with the resistor.",
      "For a fair test, keep the current the same for every reading.",
      "So leave the variable resistor at one setting all the way through."], 2,
     [o("Don't keep the current the same: it is what changes with the voltage, and is measured.", True),
      o("Don't keep the current the same: the ammeter can't show the same reading twice.",
        why="An ammeter can show the same reading as often as it likes. The current must change, because it is what you are measuring."),
      o("Don't keep the current the same: the temperature of the resistor is what should be changed each time.",
        why="The temperature should stay the same, so the resistance stays the same. The voltage is changed, and the current is measured."),
      o("Don't keep the current the same: a steady current would melt the resistor.",
        why="A small steady current is safe. The current must change, because it is what you are measuring.")],
     "The voltage is the independent variable and the current is the dependent variable. Use the variable resistor to change the voltage, and measure the current each time. The temperature is kept the same.",
     ["variable resistor", "dependent variable", "I-V graph"], carried=[3])
K(MISC, ["S16-27", "S19-13", "S16-06", "S16-07", "S16-08", "S16-09", "S16-10", "S16-19", "S16-63", "S15-03"])

twotier("S16-83", "P2.9", 2,
        "A fixed resistor is kept at a constant temperature. The voltage across it is doubled.",
        "What happens to the current through it?",
        [o("It doubles", True),
         o("It more than doubles", why="At a constant temperature the resistance stays the same, so the current goes up by the same factor as the voltage."),
         o("It less than doubles", why="That happens in a filament lamp, which gets hotter. This resistor stays at the same temperature, so its resistance is fixed.")],
        "Why?",
        [o("Its resistance stays the same, so the current is proportional to the voltage.", True, sup="It doubles"),
         o("A bigger voltage lowers its resistance, so the current rises faster.", why="The resistance of a fixed resistor at a constant temperature doesn't change with the voltage.", sup="It more than doubles"),
         o("The current goes up with the square of the voltage across the fixed resistor.", why="For a fixed resistor at a constant temperature, the current is directly proportional to the voltage.", sup="It more than doubles"),
         o("A bigger current always makes its resistance rise.", why="Only if it gets hotter. Here the temperature stays the same, so the resistance stays the same.", sup="It less than doubles")],
        "V = I × R. With R fixed, doubling V doubles I. Its I-V graph is a straight line through the origin.",
        ["fixed resistor", "I-V graph", "directly proportional"])
K(TWO, ["S16-01", "S16-02", "S16-16", "S16-18", "S16-22", "S16-31", "S16-64", "S15-16"])

multi("S16-84", "P2.9", 2,
      "A student explains how an I-V graph shows that a component is a diode. Which statements would score marks? Choose all that apply.",
      [o("There is almost no current for any reverse voltage.", True),
       o("The current rises steeply once a small forward voltage is passed.", True),
       o("The line is straight and passes through the origin.",
         why="That is the graph of a fixed resistor. A diode's graph is flat in reverse, then rises steeply."),
       o("The line curves over, getting less steep as the voltage rises.",
         why="That is the graph of a filament lamp. A diode's graph is flat in reverse, then rises steeply."),
       o("The graph is the same shape for both directions of voltage.",
         why="That is true of a resistor or a lamp. A diode lets current through in one direction only."),
       o("So the diode lets current through in one direction only.", True)],
      "A diode's I-V graph lies along the voltage axis for reverse voltages, then rises steeply once a small forward voltage is passed: it lets current through in one direction only.",
      ["diode", "I-V graph"])
K(SCORE, ["S16-02", "S16-03", "S16-12", "S16-17", "S16-20", "S16-25", "S16-62", "S18-06", "S18-14", "S18-15"])

# =====================================================================
# S17 LDRs and thermistors
# =====================================================================
order("S17-81", "P2.11", 2,
      "A thermistor is in series with a battery and an alarm. The alarm sounds when the current rises above a set value. A fire starts nearby. Put the statements in order to explain what happens.",
      [("The air around the thermistor gets hotter.", "The fire heats its surroundings."),
       ("The resistance of the thermistor falls.", "A thermistor's resistance decreases as its temperature rises."),
       ("The total resistance of the circuit falls.", "The thermistor is part of the series circuit."),
       ("A bigger current flows through the alarm.", "The same battery voltage drives a bigger current through less resistance."),
       ("The current passes the set value, so the alarm sounds.", "This is the job the thermistor does.")],
      "Heat lowers the thermistor's resistance. With less total resistance, the same battery voltage drives a bigger current, and once it passes the set value the alarm sounds.",
      ["thermistor", "resistance", "current"])
K(ORDER, ["S17-01", "S17-03", "S17-06", "S17-09", "S17-13", "S17-16", "S17-20", "S17-22", "S17-23", "S17-26", "S17-62", "S17-64"])

misc("S17-82", "P2.11", 2,
     "An LDR is connected in series with a lamp and a battery. A student explains why the lamp gets brighter when a torch shines on the LDR.",
     ["An LDR works like a solar cell: light falling on it makes it give out a voltage.",
      "The torch is bright, so the LDR adds a big voltage to the circuit.",
      "So the total voltage driving the current goes up.",
      "So a bigger current flows, and the lamp gets brighter."], 0,
     [o("An LDR gives out no voltage: light lowers its resistance.", True),
      o("An LDR gives out no voltage: light makes its resistance rise.",
        why="Light lowers an LDR's resistance. A higher resistance would make the lamp dimmer, not brighter."),
      o("An LDR gives out no voltage: light makes it a thermistor.",
        why="An LDR stays an LDR. Light falling on it lowers its resistance, so the battery drives a bigger current."),
      o("An LDR gives out no voltage: light lets it store more charge.",
        why="An LDR doesn't store charge. Light lowers its resistance, so the battery drives a bigger current.")],
     "An LDR is a resistor, not a source of voltage. Brighter light lowers its resistance, so the same battery voltage drives a bigger current, and the lamp gets brighter.",
     ["LDR", "resistance", "light"], carried=[1, 2])
K(MISC, ["S17-01", "S17-02", "S17-10", "S17-12", "S17-14", "S17-18", "S17-19", "S17-25", "S17-61"])

twotier("S17-83", "P2.11", 2,
        "An LDR and a thermistor sit side by side in a dark, cold room. The heating is switched on, but the lights stay off.",
        "Whose resistance changes?",
        [o("The thermistor only", True),
         o("The LDR only", why="The light level hasn't changed, so the LDR's resistance stays the same. The temperature has changed."),
         o("Both of the two", why="The LDR responds to light, and the light level hasn't changed. Only the thermistor responds to the warmth."),
         o("Neither of the two", why="The room warms up, and a thermistor's resistance falls as its temperature rises.")],
        "Why?",
        [o("A thermistor responds to temperature, and an LDR to light.", True, sup="The thermistor only"),
         o("The LDR is the one that changes when the room warms.", why="An LDR responds to light, and the light hasn't changed. A thermistor responds to temperature.", sup="The LDR only"),
         o("Both are resistors, so warmth changes both in the same way.", why="Only the thermistor's resistance changes with temperature. The LDR's changes with light.", sup="Both of the two"),
         o("With no light falling on them, neither can change.", why="A thermistor responds to temperature, light or no light. Its resistance falls as the room warms.", sup="Neither of the two")],
        "A thermistor's resistance falls as its temperature rises; an LDR's resistance falls as the light gets brighter. Here only the temperature changes.",
        ["thermistor", "LDR"])
K(TWO, ["S17-01", "S17-02", "S17-03", "S17-04", "S17-07", "S17-15", "S17-23", "S17-24", "S17-26"])

multi("S17-84", "P2.11", 2,
      "A student explains why a thermistor can be used in a thermometer that shows the temperature as a current. Which statements would score marks? Choose all that apply.",
      [o("Its resistance falls when its temperature rises.", True),
       o("A change in its resistance changes the current through it.", True),
       o("Its resistance changes when the light on it changes.",
         why="That describes an LDR. A thermistor's resistance changes with temperature."),
       o("So each temperature gives its own size of current.", True),
       o("It makes its own voltage when it gets warm.",
         why="A thermistor is a resistor, not a source of voltage. The battery drives the current; the thermistor's resistance sets its size."),
       o("A thermistor is small and cheap to make.",
         why="That may be true, but it doesn't explain how it shows the temperature. The marks are for resistance changing with temperature.")],
      "A thermistor's resistance falls as its temperature rises. In series with a battery, that changes the current, so the current shows the temperature.",
      ["thermistor", "resistance", "temperature"])
K(SCORE, ["S17-01", "S17-03", "S17-06", "S17-07", "S17-13", "S17-20", "S17-22", "S17-26", "S17-62", "S17-81", "S17-83"])

# =====================================================================
# S18 Series circuits
# =====================================================================
misc("S18-81", "P2.8", 2,
     "A battery, ammeter P, a lamp and ammeter Q are connected in series, in that order. A student predicts the two readings.",
     ["Ammeter P reads 0.30 A.",
      "The lamp transfers energy to its surroundings.",
      "So each coulomb has less energy after the lamp than before it.",
      "So ammeter Q reads less than 0.30 A, as the lamp uses up some current."], 3,
     [o("Ammeter Q reads 0.30 A too: no charge is used up, so the current is the same all round.", True),
      o("Ammeter Q reads 0.30 A too: the lamp gives back the current it took as light.",
        why="Light is energy, not current. The lamp never takes any current: no charge is used up, so the current is the same everywhere."),
      o("Ammeter Q reads 0.30 A too: the lamp is far too dim to use up much of the current in the loop.",
        why="Even a bright lamp uses up no current. Charge is never used up, so the current is the same all round a series loop."),
      o("Ammeter Q reads 0.30 A too: the energy is used up, so the current can't change.",
        why="Energy isn't used up either: it is transferred to the surroundings. The current is the same because no charge is used up.")],
     "Charge flows on round the circuit and is never used up, so the current is the same at every point of a series loop. What the lamp takes is energy, which it transfers to the surroundings.",
     ["series circuit", "current", "charge"])
K(MISC, ["S13-62", "S14-08", "S14-10", "S15-07", "S15-81", "S18-01", "S18-03", "S19-05"])

twotier("S18-82", "P2.12", 2, "A lamp is connected in series with a very large resistor and a battery. The lamp does not light.",
        "Does this show there is no current?",
        [o("No", True),
         o("Yes", why="A current can still flow: it may just be too small to heat the filament until it glows.")],
        "Why?",
        [o("A small current may not heat the filament enough to glow.", True, sup="No"),
         o("A lamp lights whenever there is any current at all.", why="A filament glows only once the current heats it enough. A small current can flow without any glow.", sup="Yes"),
         o("A large resistor stops all of the current in a circuit.", why="A large resistor makes the current small, not zero. The circuit is complete, so some current flows.", sup="Yes"),
         o("The resistor takes most of the current, leaving too little for the lamp.", why="Current isn't shared out in series: it is the same all round the loop, just too small to make the filament glow.", sup="No")],
        "A lit lamp shows there is a current, but an unlit lamp doesn't prove there is none. To be sure, use an ammeter, which measures even a small current.",
        ["lamp", "current", "ammeter"])
K(TWO, ["S18-11", "S18-13"])

multi("S18-83", "P2.19", 2,
      "A 6.0 V battery is in series with a 2.0 Ω resistor and a 4.0 Ω resistor. A student works out the current. Which steps would score marks? Choose all that apply.",
      [o("Add the two resistances together: 2.0 + 4.0 = 6.0 Ω.", True),
       o("Use V = I × R with the total resistance.", True),
       o("Put the voltage and the bigger resistance into V = I × R.",
         why="Both resistors are in the loop, so use the total resistance: 2.0 + 4.0 = 6.0 Ω."),
       o("Find the current in each resistor, then add the two together.",
         why="In series the same current passes through both, so it can't be added up. Use the total resistance."),
       o("Use the mean of the two resistances, as the current is shared.",
         why="The current isn't shared: it is the same in both. Add the resistances to get the total."),
       o("Subtract the smaller resistance from the bigger one to find the total resistance.",
         why="In series, resistances add: 2.0 + 4.0 = 6.0 Ω."),
       o("Give the current as 1.0 A.", True)],
      "Total resistance = 2.0 + 4.0\n= 6.0 Ω\nV = I × R\n6.0 = I × 6.0\nI = 6.0 ÷ 6.0\nI = 1.0 A",
      ["series circuit", "total resistance"])
K(SCORE, ["S18-20", "S18-21", "S18-27", "S18-29", "S18-61"])

misc("S18-84", "P2.19", 2,
     "A 9.0 V battery is in series with a 2.0 Ω resistor and a 4.0 Ω resistor. A student works out the voltage across the 4.0 Ω resistor.",
     ["The two resistors are in series with the battery.",
      "Resistors in series always share the battery voltage equally.",
      "Voltage across the 4.0 Ω resistor = 9.0 ÷ 2",
      "= 4.5 V"], 1,
     [o("The voltage isn't shared equally: the bigger resistance has the bigger share.", True),
      o("The voltage isn't shared equally: the smaller resistance has the bigger share.",
        why="The same current passes through both, so V = I × R gives the bigger voltage to the bigger resistance."),
      o("The voltage isn't shared equally: the first resistor along has the bigger share.",
        why="The order doesn't matter. The same current passes through both, so the bigger resistance has the bigger voltage."),
      o("The voltage isn't shared equally: the full 9.0 V is across each resistor.",
        why="That is true of components in parallel. In series the two voltages add up to 9.0 V, with the bigger share across the bigger resistance.")],
     "Total resistance = 2.0 + 4.0\n= 6.0 Ω\nV = I × R\n9.0 = I × 6.0\nI = 9.0 ÷ 6.0\nI = 1.5 A\nVoltage across the 4.0 Ω resistor = 1.5 × 4.0\n= 6.0 V",
     ["series circuit", "voltage"], carried=[2, 3])
K(MISC, ["S18-28", "S18-29", "S18-61", "S18-62", "S18-83", "S19-16", "S19-62"])

# =====================================================================
# S19 Parallel circuits and junctions
# =====================================================================
misc("S19-81", "P2.17", 2,
     "A 3.0 Ω lamp and a 6.0 Ω lamp are connected in parallel to a battery. The current from the battery is 1.5 A. A student works out the current in each lamp.",
     ["The current from the battery is 1.5 A.",
      "The current splits at the junction, and none of it is lost.",
      "Both lamps have the same voltage across them.",
      "So each lamp carries half of the current: 0.75 A."], 3,
     [o("They don't carry 0.75 A each: the 3.0 Ω lamp has less resistance, so it carries more.", True),
      o("They don't carry 0.75 A each: the bigger resistance takes the bigger current.",
        why="With the same voltage across each, a bigger resistance means a smaller current. The 3.0 Ω lamp carries more."),
      o("They don't carry 0.75 A each: the lamp nearer the battery takes its share first.",
        why="Where the lamps are makes no difference. With the same voltage, the lamp with less resistance carries more current."),
      o("They don't carry 0.75 A each: some current is used up in the first branch.",
        why="No current is used up. The branch currents add up to 1.5 A, and the lamp with less resistance carries more.")],
     "Each lamp has the same voltage across it, so the 3.0 Ω lamp carries twice the current of the 6.0 Ω lamp: 1.0 A and 0.5 A. These add up to the 1.5 A from the battery.",
     ["parallel circuit", "junction", "current"])
K(MISC, ["S19-01", "S19-06", "S19-08", "S19-14", "S19-61", "S19-63"])

twotier("S19-82", "P2.7", 2, "A car has two headlamps, each made to work at 12 V, run from its 12 V battery.",
        "How should the headlamps be connected?",
        [o("In parallel", True),
         o("In series", why="In series each lamp would get only part of the 12 V, and if one failed the other would go out too.")],
        "Why?",
        [o("Each gets the full 12 V, and one still works if the other fails.", True, sup="In parallel"),
         o("In series each lamp gets the full 12 V from the battery.", why="In series the 12 V is shared between the two lamps, so each gets only part of it.", sup="In series"),
         o("In parallel the battery has to supply a smaller current to the lamps.", why="It is the other way round: each branch takes its own current, so the battery supplies more.", sup="In parallel"),
         o("In series the lamps would each be brighter.", why="In series each lamp gets less voltage and a smaller current, so each is dimmer.", sup="In series")],
        "In parallel, each headlamp is on its own branch across the battery, so it gets the full 12 V, and it keeps working if the other one fails.",
        ["parallel circuit", "series circuit"])
K(TWO, ["S19-20", "S19-21", "S19-22", "S19-23", "S19-24", "S19-26", "S19-64"])

multi("S19-83", "P2.18", 2,
      "A student explains why every lamp in a house gets the full mains voltage. Which statements would score marks? Choose all that apply.",
      [o("Each lamp is on its own branch, connected across the supply.", True),
       o("Components connected in parallel have the same voltage across them.", True),
       o("The current is the same through every lamp in the house.",
         why="That is true of series, not parallel. In parallel each lamp takes its own current, which depends on its resistance."),
       o("The mains voltage is shared out between all the lamps.",
         why="That happens in series. In parallel each lamp gets the full mains voltage."),
       o("Each lamp has its own switch.",
         why="True, but it explains why each can be switched on its own, not the voltage."),
       o("The lamps are connected in parallel with each other.", True)],
      "The lamps in a house are connected in parallel. Each is on its own branch across the supply, and components in parallel have the same voltage across them, so each gets the full mains voltage.",
      ["parallel circuit", "voltage"])
K(SCORE, ["S19-12", "S19-14", "S19-17", "S19-20", "S19-24", "S19-62", "S19-64", "S19-82"])

# =====================================================================
# S20 Heating effect, power and energy
# =====================================================================
order("S20-81", "P2.3", 1,
      "A heater is switched on and a current flows in its metal element. Put the statements in order to explain why the element gets hot.",
      [("Free electrons are pushed through the element.", "The supply voltage drives the current."),
       ("Electrons collide with the metal ions in their path.", "The ions are in fixed places in the metal."),
       ("Energy is transferred from the electrons to the ions.", "The collisions pass on energy."),
       ("The ions vibrate more, so the temperature of the element rises.", "Faster vibrations mean a bigger thermal store.")],
      "A current is a flow of electrons. They collide with the metal ions and transfer energy to them, so the ions vibrate more and the element gets hotter: energy is transferred electrically to its thermal store.",
      ["heating effect", "electrons", "ions"])
K(ORDER, ["S13-13", "S13-17", "S16-81", "S20-01", "S20-02", "S20-04", "S20-05", "S20-27", "S20-63"])

misc("S20-82", "P2.4", 2,
     "A food mixer takes a current of 3.3 A from the mains. Fuses of 3 A, 5 A and 13 A are available. A student chooses a fuse.",
     ["The mixer normally takes 3.3 A.",
      "The best fuse is the one with the rating closest to 3.3 A.",
      "3 A is closer to 3.3 A than 5 A is.",
      "So the 3 A fuse is the best choice."], 1,
     [o("Choose the lowest rating above 3.3 A, so the normal current doesn't melt it.", True),
      o("Choose the lowest rating above 3.3 A, so the mixer gets more power.",
        why="The fuse doesn't change the mixer's power. It must be above 3.3 A so that the normal current doesn't melt it."),
      o("Choose the lowest rating above 3.3 A, so the fuse sends the extra to earth.",
        why="A fuse never sends current to earth: it melts and breaks the circuit. It must be above 3.3 A so the normal current doesn't melt it."),
      o("Choose the lowest rating above 3.3 A, so the voltage stays at 230 V.",
        why="The fuse doesn't set the voltage. It must be above 3.3 A so that the normal current doesn't melt it.")],
     "A 3 A fuse would melt with the normal 3.3 A current. Choose the lowest rating above the normal current: 5 A. That still melts quickly if a fault makes the current much bigger.",
     ["fuse", "rating", "current"], carried=[3])
K(MISC, ["S20-12", "S20-15", "S20-16", "S20-17", "S20-61", "S21-10", "S21-23", "S21-64"])

twotier("S20-83", "P2.4", 2, "A 12 V car lamp and a 230 V mains lamp each take a current of 0.5 A.",
        "Which has the greater power?",
        [o("The mains lamp", True),
         o("The car lamp", why="Both take the same current, and the mains lamp has the far bigger voltage, so its power is bigger."),
         o("Both the same", why="The same current doesn't mean the same power. Power = current × voltage, and the voltages differ.")],
        "Why?",
        [o("Power = current × voltage, and its voltage is bigger.", True, sup="The mains lamp"),
         o("The same current always means the same power.", why="Power = current × voltage, so the voltage counts too.", sup="Both the same"),
         o("A smaller voltage gives each coulomb more energy.", why="It is the other way round: a bigger voltage gives each coulomb more energy.", sup="The car lamp"),
         o("Power = current ÷ voltage, so the smaller voltage wins.", why="Power = current × voltage, not current ÷ voltage.", sup="The car lamp")],
        "P = I × V. Car lamp: 0.5 × 12 = 6 W. Mains lamp: 0.5 × 230 = 115 W.",
        ["power", "current", "voltage"])
K(TWO, ["S20-13", "S20-29"])

multi("S20-84", "P2.5", 2,
      "A heater takes 2.0 A from the 230 V mains for 3 minutes. A student works out the energy transferred. Which steps would score marks? Choose all that apply.",
      [o("Change the 3 minutes into 180 s.", True),
       o("Work out 2.0 × 230 × 180 for the energy.", True),
       o("Give the energy in joules, J.", True),
       o("Use E = I × V × t, with the time as 3.",
         why="The time must be in seconds: 3 minutes is 3 × 60, which is 180 s."),
       o("Change the time by working out 3 ÷ 60.",
         why="That gives hours, not seconds. Multiply: 3 × 60 = 180 s."),
       o("Give the energy in watts, W.",
         why="The watt is the unit of power. Energy is in joules.")],
      "E = I × V × t, with the time in seconds.\n3 minutes = 3 × 60\n= 180 s\nE = 2.0 × 230 × 180\n= 82 800 J",
      ["energy transferred", "time"])
K(SCORE, ["S13-10", "S20-23", "S20-24", "S20-25", "S20-33", "S20-62"])

# =====================================================================
# S21 Mains safety
# =====================================================================
order("S21-81", "P2.2", 2,
      "A kettle has an earthed metal case and a fuse in its plug. Inside, a fault develops. Put the statements in order to explain how the user is kept safe.",
      [("A loose live wire touches the metal case.", "This is the fault."),
       ("A large current flows through the case to earth.", "The earth wire has a very low resistance."),
       ("The fuse wire heats up quickly and melts.", "The current is far bigger than the fuse rating."),
       ("The live wire's connection to the supply is broken.", "The fuse is in the live wire."),
       ("The case is no longer at a high voltage.", "So touching it is safe.")],
      "The earth wire gives the fault current an easy, low-resistance path, so a large current flows. That melts the fuse in the live wire, which cuts the kettle off from the supply, so its case can't stay live.",
      ["earth wire", "fuse", "live wire"])
K(ORDER, ["S21-01", "S21-02", "S21-03", "S21-04", "S21-05", "S21-12", "S21-13", "S21-17", "S21-19", "S21-22", "S21-29", "S21-31", "S21-61"])

misc("S21-82", "P2.2", 2, "A student explains why a toaster with a metal case has an earth wire.",
     ["The toaster needs the earth wire to complete its circuit in normal use.",
      "So the earth wire carries a current all the time the toaster is on.",
      "So if the earth wire breaks, the toaster stops working.",
      "The earth wire is joined to the toaster's metal case."], 0,
     [o("The earth wire isn't part of the normal circuit: it carries current only if a fault makes the case live.", True),
      o("The earth wire isn't part of the normal circuit: it carries current only when switched off.",
        why="Switched off, nothing flows at all. The earth wire carries current only if a fault makes the case live."),
      o("The earth wire isn't part of the normal circuit: it carries current only once the fuse melts.",
        why="Once the fuse melts, no current flows at all. The earth wire carries the fault current that melts the fuse."),
      o("The earth wire isn't part of the normal circuit: it carries current only when the voltage rises.",
        why="The mains voltage doesn't rise in a fault. The earth wire carries current only if a fault makes the case live.")],
     "In normal use the current flows in the live and neutral wires; the earth wire carries none. It is joined to the metal case, so if a fault makes the case live, a large current flows to earth and melts the fuse. A toaster with a broken earth wire still works, which is why that fault is dangerous.",
     ["earth wire", "fault"], carried=[1, 2])
K(MISC, ["S21-05", "S21-14", "S21-16", "S21-17", "S21-22", "S21-24", "S21-25"])

twotier("S21-83", "P2.2", 2, "A lamp's switch has been wired into the neutral wire by mistake. The lamp is switched off.",
        "Is it safe to touch the wires inside the lamp?",
        [o("No", True),
         o("Yes", why="The switch is in the neutral wire, so the lamp is still joined to the live wire, at a high voltage.")],
        "Why?",
        [o("Switching off the neutral leaves the lamp joined to the live.", True, sup="No"),
         o("No current flows, so nothing in the lamp is at a high voltage.", why="A wire can be at a high voltage with no current in it. The lamp is still joined to the live wire.", sup="Yes"),
         o("The neutral wire is the one that is at a high voltage.", why="The neutral wire is at about 0 V. It is the live wire that is at a high voltage.", sup="No"),
         o("The fuse cuts off the live wire whenever the lamp is off.", why="A fuse melts only when the current is too high. It doesn't act as a switch.", sup="Yes")],
        "Switches go in the live wire, so that switching off cuts the appliance off from the high voltage. A switch in the neutral wire stops the current, but leaves the lamp joined to the live wire.",
        ["live wire", "neutral wire", "switch"])
K(TWO, ["S21-21", "S21-24"])

multi("S21-84", "P2.2", 2,
      "A student explains why a double-insulated hair dryer with a plastic case needs no earth wire. Which statements would score marks? Choose all that apply.",
      [o("Its case is made of an electrical insulator.", True),
       o("Its case can't become live, even if a wire comes loose.", True),
       o("Its fuse sends any fault current safely to earth.",
         why="A fuse never sends current to earth: it melts and breaks the circuit. The case can't become live because it is an insulator."),
       o("It takes too small a current to be dangerous.",
         why="A mains hair dryer takes a large current. It needs no earth wire because its case can't become live."),
       o("The socket it is plugged into is already earthed.",
         why="The socket's earth connects only to an earth wire, and this dryer has none. Its case is an insulator, so it can't become live."),
       o("A plastic case is lighter than a metal one.",
         why="True, but weight has nothing to do with safety. The marks are for an insulating case that can't become live.")],
      "Double insulation: the live parts are insulated, and so is the plastic case. The case can't become live, so there is nothing for an earth wire to protect.",
      ["double insulation", "insulator", "earth wire"])
K(SCORE, ["S21-06", "S21-07", "S21-15", "S21-26", "S21-30", "S21-32", "S21-62", "S70-02"])

# =====================================================================
# S70 Charging by friction
# =====================================================================
order("S70-81", "P2.24", 1,
      "A polythene rod is rubbed with a woollen cloth. Put the statements in order to explain how the rod becomes negatively charged.",
      [("The rod and the cloth start with equal numbers of protons and electrons.", "Both are uncharged."),
       ("Friction moves electrons from the cloth onto the rod.", "Only electrons can move; protons are held in the nuclei."),
       ("The rod now has more electrons than protons.", "It has gained extra negative charges."),
       ("So the rod has an overall negative charge.", "The cloth, which lost electrons, is left positive.")],
      "Rubbing moves electrons from one material to the other. The polythene rod gains electrons, so it has more electrons than protons and is negatively charged. The cloth loses the same number and is left positively charged.",
      ["charging by friction", "electrons"])
K(ORDER, ["S70-20", "S70-22", "S70-23", "S70-24", "S70-26", "S70-27", "S70-28", "S70-30", "S70-61", "S71-14", "S71-61", "S72-02"])

misc("S70-82", "P2.24", 2,
     "A balloon is rubbed on a woollen jumper and becomes negatively charged. A student explains why.",
     ["The balloon and the jumper start uncharged.",
      "After the rubbing, the balloon has a negative charge.",
      "The rubbing has made new electrons on the balloon's surface.",
      "So the jumper stays uncharged, as it has given nothing away."], 2,
     [o("No new electrons are made: they move from the jumper onto the balloon.", True),
      o("No new electrons are made: they move from the balloon onto the jumper.",
        why="Losing electrons would make the balloon positive. It is negative, so it gained electrons from the jumper."),
      o("No new electrons are made: protons move from the balloon onto the jumper.",
        why="Protons are held in the nuclei and can't move. Electrons move from the jumper onto the balloon."),
      o("No new electrons are made: the balloon's own electrons move to its surface.",
        why="That wouldn't give the balloon an overall charge. It is negative because it gained electrons from the jumper.")],
     "Charge is never made by rubbing: electrons move from one material to the other. The balloon gains electrons and becomes negative; the jumper loses the same number and is left positive.",
     ["charging by friction", "electrons"], carried=[3])
K(MISC, ["S70-20", "S70-22", "S70-23", "S70-24", "S70-28", "S70-30", "S70-61", "S70-81", "S71-20", "S71-61", "S71-63", "S72-02"])

multi("S70-83", "P2.22", 2,
      "A plastic rod held in the hand can be charged by rubbing, but a metal rod held in the hand can't. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("Metal is a conductor, so charge flows away through the hand.", True),
       o("Plastic is an insulator, so the charge stays where it is.", True),
       o("Metal has no electrons that are free to move.",
         why="It is the other way round: metals have free electrons, so charge flows away through them."),
       o("Plastic makes new electrons when it is rubbed.",
         why="Rubbing never makes charge: it moves electrons from one material to the other."),
       o("Metal rods are heavier than plastic rods.",
         why="Mass has nothing to do with it. The metal conducts the charge away; the plastic holds on to it."),
       o("Rubbing makes the plastic rod feel warm.",
         why="That may happen, but it doesn't explain the charge. The marks are for conductor and insulator.")],
      "In an insulator such as plastic, the electrons can't move freely, so the charge stays where it was rubbed. A metal is a conductor, so any charge flows away through it and the person holding it.",
      ["conductor", "insulator"])
K(SCORE, ["S70-02", "S70-03", "S70-05", "S70-06", "S70-51", "S13-17", "S21-26", "S21-30"])

twotier("S70-84", "P2.24", 2, "An uncharged acetate rod is rubbed with a cloth and becomes positively charged.",
        "What has happened to the rod?",
        [o("It has lost electrons", True),
         o("It has gained electrons", why="Gaining electrons would make the rod negative. It is positive, so it has lost electrons."),
         o("It has gained protons", why="Protons are held in the nuclei and can't move. The rod has lost electrons.")],
        "Why?",
        [o("Only electrons move, and losing them leaves more protons than electrons.", True, sup="It has lost electrons"),
         o("Gaining electrons gives an object a positive charge.", why="Electrons are negative, so gaining them gives a negative charge.", sup="It has gained electrons"),
         o("Protons move from the cloth onto the rod, so it has more protons than electrons.", why="Protons are held in the nuclei and can't move. Only electrons move when things are rubbed.", sup="It has gained protons"),
         o("Rubbing destroys some of the rod's electrons, so it has more protons than electrons.", why="Charge is never destroyed by rubbing: electrons move from the rod onto the cloth.", sup="It has lost electrons")],
        "The rod loses electrons to the cloth, so it has more protons than electrons and is positive. The cloth gains the same number and is negative.",
        ["electrons", "charging by friction"])
K(TWO, ["S70-20", "S70-22", "S70-24", "S70-26", "S70-27", "S70-28", "S70-29", "S70-64"])

# =====================================================================
# S71 Forces between charges
# =====================================================================
order("S71-81", "P2.26", 2,
      "A passenger slides across a car seat, then touches the metal door and feels a small shock. Put the statements in order to explain why.",
      [("Friction between her clothes and the seat moves electrons.", "Rubbing transfers electrons between two materials."),
       ("Charge builds up on her, as her shoes and the seat are insulators.", "The charge can't flow away."),
       ("Her hand comes very close to the metal door.", "The metal of the car is a conductor."),
       ("Electrons flow suddenly between her and the door.", "This sudden flow of charge is the shock.")],
      "Friction moves electrons, so the passenger becomes charged. Insulators stop the charge flowing away. When she nearly touches the metal door, electrons flow suddenly between her and the car, and she feels a shock.",
      ["static electricity", "electrons", "discharge"])
K(ORDER, ["S70-23", "S70-28", "S71-20", "S71-26", "S71-63", "S72-02"])

misc("S71-82", "P2.25", 2,
     "A negatively charged rod is brought near a small ball hanging on a thread. The ball swings towards the rod. A student explains what this shows.",
     ["The ball moves, so there is a force on it.",
      "The force pulls the ball towards the rod, so it is an attraction.",
      "Only opposite charges attract, so the ball must be positively charged.",
      "So the ball must have lost electrons before the test."], 2,
     [o("The ball need not be positive: a charged rod also attracts uncharged objects.", True),
      o("The ball need not be positive: like charges attract as well.",
        why="Like charges repel, so a negative ball would swing away. But a charged rod attracts uncharged objects as well as opposite charges."),
      o("The ball need not be positive: the thread's charge pulls the ball too.",
        why="The thread plays no part. A charged rod attracts uncharged objects as well as opposite charges."),
      o("The ball need not be positive: gravity pulls the ball towards the rod.",
        why="Gravity pulls the ball down, not sideways to the rod. A charged rod attracts uncharged objects as well as opposite charges.")],
     "Attraction shows the ball is either positive or uncharged: a charged rod attracts uncharged objects too. Only repulsion proves the ball has a charge, and that it has the same charge as the rod.",
     ["attraction", "repulsion", "charge"], carried=[3])
K(MISC, ["S70-08", "S70-17", "S70-62", "S71-05", "S71-06", "S71-07", "S71-11", "S71-24", "S71-29"])

twotier("S71-83", "P2.26", 2,
        "A positively charged metal sphere on an insulating stand touches an identical, uncharged metal sphere, also on an insulating stand.",
        "What charge does the second sphere get?",
        [o("Positive", True),
         o("Negative", why="Electrons leave the second sphere for the first, so it is left with more protons than electrons: positive."),
         o("None", why="Metal conducts, so charge moves between the spheres when they touch.")],
        "Why?",
        [o("Electrons move off it, onto the positive sphere.", True, sup="Positive"),
         o("Two touching objects always get opposite charges.", why="That is true of rubbing two insulators. Touching metals share the charge, so both end up with the same sign.", sup="Negative"),
         o("Metal spheres can't pass charge to each other.", why="Metals are conductors: electrons move freely between the spheres when they touch.", sup="None"),
         o("Protons move across to share the positive charge.", why="Protons can't move; they are held in the nuclei. Electrons move from the second sphere to the first.", sup="Positive")],
        "The positive sphere attracts electrons, so some move onto it from the uncharged sphere. The second sphere is left short of electrons, so it is positive too: the charge is shared between them.",
        ["electrons", "conductor", "charge"])
K(TWO, ["S71-21", "S71-28", "S71-29"])

multi("S71-84", "P2.25", 2,
      "Two balloons are rubbed on the same woollen jumper and hung side by side. They push apart. A student explains why. Which statements would score marks? Choose all that apply.",
      [o("Both balloons gain electrons from the jumper.", True),
       o("Both balloons have the same type of charge.", True),
       o("Like charges repel each other.", True),
       o("Both balloons gain protons from the jumper.",
         why="Protons can't move: they are held in the nuclei. The balloons gain electrons."),
       o("The balloons have opposite charges, which repel.",
         why="Opposite charges attract. Both balloons were rubbed on the same jumper, so they have the same charge."),
       o("Rubbing makes each of the balloons warmer.",
         why="That doesn't explain the force. The marks are for the same charge, and like charges repelling.")],
      "Both balloons gain electrons from the jumper, so both are negatively charged. Like charges repel, so they push apart.",
      ["like charges", "repulsion", "electrons"])
K(SCORE, ["S70-24", "S70-61", "S71-01", "S71-02", "S71-04", "S71-09", "S71-10", "S71-12", "S71-14", "S71-61"])

# =====================================================================
# S72 Static: dangers and uses
# =====================================================================
order("S72-81", "P2.28", 2, "Put the statements in order to show how a photocopier makes a copy.",
      [("The drum is given an electric charge all over.", "It is charged before any light reaches it."),
       ("Light reflected from the white parts of the page falls on the drum.", "The dark parts of the page reflect no light."),
       ("Where light falls, the drum loses its charge.", "A charged pattern of the dark parts is left."),
       ("Oppositely charged toner sticks to the parts still charged.", "Unlike charges attract."),
       ("The toner is passed onto paper and heated, so it sticks.", "The copy is fixed.")],
      "The drum is charged, then lit by light from the white parts of the page, which discharges it there. Oppositely charged toner is attracted to the charged parts, then moved onto paper and fixed by heating.",
      ["photocopier", "toner", "charge"])
K(ORDER, ["S71-03", "S72-20", "S72-21", "S72-23", "S72-24", "S72-34", "S72-62"])

misc("S72-82", "P2.27", 2, "A student explains how to make refuelling an aircraft safe from static charge.",
     ["Fuel rubbing on the hose moves electrons, so charge builds up.",
      "A spark could then ignite the fuel vapour.",
      "So an earth wire is joined to the aircraft before the fuel flows.",
      "And the hose is made of a material that doesn't conduct, so that charge can't flow along it."], 3,
     [o("The hose should conduct, not insulate: then electrons can move between it and earth.", True),
      o("The hose should conduct, not insulate: then the fuel flows faster and rubs less.",
        why="A conducting hose doesn't change how fast the fuel flows. It lets charge flow to earth instead of building up."),
      o("The hose should conduct, not insulate: then charge stays on the hose, away from the fuel.",
        why="Charge staying anywhere is the danger. A conducting hose lets it flow to earth instead of building up."),
      o("The hose should conduct, not insulate: then the hose can't get warm.",
        why="Warmth isn't the danger. A conducting hose lets charge flow to earth instead of building up into a spark.")],
     "An insulating hose would let charge build up on it until a spark jumped. The hose conducts and is earthed, like the aircraft, so charge flows away to earth as it is made.",
     ["earthing", "conductor", "spark"])
K(MISC, ["S70-23", "S72-01", "S72-03", "S72-04", "S72-05", "S72-07", "S72-10", "S72-11", "S72-43", "S72-44", "S72-61"])

multi("S72-83", "P2.28", 2,
      "A student explains why spraying a car body with charged paint wastes less paint. Which statements would score marks? Choose all that apply.",
      [o("Every paint drop is given the same charge.", True),
       o("The car body is given the opposite charge.", True),
       o("The drops are attracted to the car, even round the back.", True),
       o("The drops attract each other and join up.",
         why="Drops with the same charge repel each other, so they spread out into a fine spray."),
       o("The car body is given the same charge as the paint.",
         why="Then it would repel the paint. The car is given the opposite charge, so it attracts the drops."),
       o("The paint is sprayed out faster than by hand.",
         why="Speed isn't what saves paint. The drops are attracted to the oppositely charged car, so few miss it.")],
      "Every drop gets the same charge, so they repel each other into a fine, even spray. The car body has the opposite charge, so it attracts the drops, even onto hidden parts, and little paint misses.",
      ["electrostatic spray painting", "attraction", "repulsion"])
K(SCORE, ["S71-03", "S72-31", "S72-32", "S72-33", "S72-37", "S72-38", "S72-46", "S72-64"])
