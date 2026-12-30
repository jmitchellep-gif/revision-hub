# New question families for the simulation tests (24 Dec): a retake of a star's lab test should be mostly fresh.
# Only kinds the labs can use: mcq, multi, numeric, columns (columns: 2 or 3 short answers each). Each is its own family.
# Exec'd by build_topic.py with the qlib helpers. Rules: data/questions/README.md.


def _g(x):
    return "%g" % x


# ---------------- S15 Resistance and V = IR ----------------
mcq("S15-30", "P2.13", 1, "Which of these is the same as 1 ohm (1 Ω)?",
    [o("1 volt per ampere", True),
     o("1 ampere per volt", why="That is upside down. A 1 Ω resistor has 1 V across it for each 1 A through it.", cause="knowledge"),
     o("1 joule per coulomb", why="That is 1 volt: the energy transferred by each coulomb.", cause="knowledge"),
     o("1 coulomb per second", why="That is 1 ampere: the charge passing each second.", cause="knowledge")],
    "V = I × R. A 1 Ω resistor has 1 V across it for each 1 A through it, so 1 Ω is 1 volt per ampere.",
    ["resistance", "ohm"], not_with=["S15-13"])

v = []
for dV, dI in [("3.0", "0.25"), ("2.0", "0.40"), ("1.5", "0.050"), ("4.0", "0.20"), ("6.0", "0.12"), ("2.4", "0.20")]:
    R = float(dV) / float(dI)
    v.append({"dV": dV, "dI": dI, "dVn": float(dV), "dIn": float(dI), "ans": _g(round(R, 6)), "answer": round(R, 6)})
numeric("S15-31", "P2.13", 3, "The voltage across a resistor increases by {dV} V. The current through it increases by {dI} A. Its resistance stays the same. What is its resistance?", "Ω", v,
        "V = I × R\n{dV} = {dI} × R\nR = {dV} ÷ {dI}\nR = {ans} Ω\nThe rises fit V = I × R because R stays the same.",
        ["resistance", "voltage", "current"], wrong_from=["dVn*dIn", "dIn/dVn", "dVn-dIn"])

mcq("S15-32", "P2.13", 3, "Resistor X has twice the resistance of resistor Y. The current in X is half the current in Y. How does the voltage across X compare with Y?",
    [o("The same as Y's", True),
     o("Twice Y's", why="That would be true with the same current. X's current is only half, so V = I × R is the same.", cause="application"),
     o("Half Y's", why="That would be true with the same resistance. X's resistance is twice Y's, which makes up for the smaller current.", cause="application"),
     o("Four times Y's", why="Twice the resistance raises V, but half the current lowers it. Multiply the factors: 2 × ½ = 1.", cause="application")],
    "V = I × R. For X, the resistance is 2 times bigger and the current is ½ as big, so V changes by 2 × ½ = 1: the voltage is the same.",
    ["voltage", "current", "resistance"])

# ---------------- S19 Parallel circuits and junctions ----------------
cols("S19-30", "P2.17", 3, "Four wires meet at a junction. 0.6 A and 0.4 A flow in along two. 0.3 A flows out along the third. What is the current in the fourth?",
     [("Size", [o("0.7 A", True),
                o("1.3 A", why="That adds every current. The currents in (0.6 + 0.4 = 1.0 A) equal the currents out, so the fourth carries 1.0 − 0.3.", cause="application"),
                o("0.1 A", why="That takes 0.3 A from only one current in (0.4 − 0.3). Add both currents in first: 0.6 + 0.4 = 1.0 A. Then 1.0 − 0.3 = 0.7 A.", cause="application")]),
      ("Direction", [o("Out of the junction", True),
                     o("Into the junction", why="1.0 A flows in but only 0.3 A flows out so far. The other 0.7 A must flow out along the fourth wire.", cause="application")])],
     "No charge is lost or gained at a junction, so the total current in equals the total current out. In: 0.6 + 0.4 = 1.0 A. Out so far: 0.3 A, so 0.7 A flows out along the fourth wire.",
     ["junction", "current", "charge"])

v = []
for V, I, R1 in [(12, 1.5, 12), (6, 0.9, 10), (9, 0.75, 18), (12, 2.0, 24), (6, 1.5, 6), (4.5, 0.75, 9)]:
    I1 = V / R1
    I2 = round(I - I1, 6)
    R2 = round(V / I2, 6)
    v.append({"V": _g(V), "I": _g(I), "R1": _g(R1), "Vn": V, "In": I, "R1n": R1, "I1": _g(round(I1, 6)), "I2": _g(I2), "R2": _g(R2), "answer": R2})
numeric("S19-31", "P2.18", 3, "A {V} V battery supplies a current of {I} A to two resistors in parallel. One resistor is {R1} Ω. What is the resistance of the other?", "Ω", v,
        "V = I × R\nEach branch has the full {V} V across it.\n{V} = I × {R1}\nI = {V} ÷ {R1}\nI = {I1} A\nOther branch = {I} − {I1}\nOther branch = {I2} A\n{V} = {I2} × R\nR = {V} ÷ {I2}\nR = {R2} Ω",
        ["parallel", "voltage", "junction", "resistance"],
        wrong_from=["Vn/In", "Vn/(In+Vn/R1n)", "Vn/In-R1n", "R1n*In", "Vn/(Vn/R1n)"])

# ---------------- S13 Current and charge (24 Dec) ----------------
mcq("S13-33", "P2.15", 2, "The same charge flows through lamp X in 10 s and through lamp Y in 20 s. How does the current in X compare with Y?",
    [o("Twice the current in Y", True),
     o("Half the current in Y", why="X takes less time for the same charge, so more charge passes each second: twice as much.", cause="application"),
     o("The same as in Y", why="Q = I × t. With the same charge in half the time, X has twice the current.", cause="application"),
     o("Four times the current in Y", why="Q = I × t, so for the same charge, half the time means only twice the current.", cause="application")],
    "Q = I × t. The charge is the same and X takes half the time, so the current in X must be twice the current in Y.",
    ["current", "charge", "time"], not_with=["S13-05", "S13-12", "S13-83"])

mcq("S13-34", "P2.15", 2, "60 C flows through a lamp in 2 minutes. A student says the current is 30 A. What went wrong?",
    [o("She used minutes, not seconds", True),
     o("She multiplied instead of dividing", why="60 ÷ 2 gives 30, so she did divide. The time must be in seconds: 2 minutes is 120 s.", cause="technique"),
     o("She should have multiplied 60 by 2", why="Q = I × t, so the current is the charge ÷ the time. Her mistake is the time: 2 minutes is 120 s.", cause="application"),
     o("Nothing: 30 A is right", why="2 minutes is 120 s, so the current is 60 ÷ 120, which is 0.5 A.", cause="technique")],
    "Q = I × t, with t in seconds.\nt = 2 × 60\nt = 120 s\n60 = I × 120\nI = 60 ÷ 120\nI = 0.5 A",
    ["current", "charge", "seconds"], not_with=["S13-07", "S13-10", "S13-61"])

v = []
for I1, t1, I2, t2 in [(3, 20, 1, 40), (2, 30, 4, 15), (0.5, 60, 1.5, 20), (5, 10, 2, 35), (1.2, 50, 0.4, 80), (6, 15, 3, 20)]:
    Q1, Q2 = I1 * t1, I2 * t2
    v.append({"I1": _g(I1), "t1": t1, "I2": _g(I2), "t2": t2, "Q1": _g(round(Q1, 6)), "Q2": _g(round(Q2, 6)), "ans": _g(round(Q1 + Q2, 6)),
              "I1n": I1, "I2n": I2, "answer": round(Q1 + Q2, 6)})
numeric("S13-35", "P2.15", 3, "A current of {I1} A flows through a heater for {t1} s. Then a current of {I2} A flows for {t2} s. How much charge flows in total?", "C", v,
        "Q = I × t\nFirst: Q = {I1} × {t1}\nFirst: Q = {Q1} C\nThen: Q = {I2} × {t2}\nThen: Q = {Q2} C\nTotal = {Q1} + {Q2}\nTotal = {ans} C",
        ["charge", "current", "time"], wrong_from=["(I1n+I2n)*(t1+t2)", "I1n*t1", "I2n*t2", "(I1n+I2n)/2*(t1+t2)"], not_with=["S13-06", "S13-09"])


# ---------------- 24 Dec evening: more retake questions for the lab tests (S72, S14, S13, S15, S18) ----------------
# S72 Static: dangers, earthing and uses
mcq("S72-47", "P2.27", 2, "A tanker lorry is connected to the ground by a metal wire while it unloads fuel. Charge is still transferred as the fuel flows. Why is there no spark?",
    [o("The wire lets the charge flow to the ground", True),
     o("The wire stops the fuel rubbing on the hose", why="The fuel still rubs on the hose, so charge is still transferred. The wire carries that charge away.", cause="knowledge"),
     o("The wire changes the charge into thermal energy", why="Charge is not changed into anything. It flows along the wire to the ground.", cause="knowledge"),
     o("The wire gives the lorry the same charge as the fuel", why="The aim is no charge at all. The wire lets the charge flow away, so no large voltage builds up.", cause="knowledge")],
    "Earthing gives the charge a path to the ground. It flows away as fast as it builds up, so no large voltage builds up and no spark jumps.",
    ["earthing", "spark", "static charge"], not_with=["S72-03", "S72-04", "S72-07"])

cols("S72-48", "P2.27", 2, "In a flour mill, fine flour dust is blown along a plastic pipe. Choose one answer in each column.",
     [("What charges the dust", [o("Friction", True),
                                o("Magnetism", why="Magnetism plays no part. Charge builds up when two materials rub together.", cause="knowledge"),
                                o("Gravity", why="The dust's weight acts down, but it doesn't move charge. Rubbing on the pipe does.", cause="knowledge")]),
      ("A safer pipe", [o("Earthed metal", True),
                        o("Unearthed metal", why="Charge still builds up on a metal pipe if it has no path to the ground. It must be earthed.", cause="application"),
                        o("Thicker plastic", why="Thicker plastic still insulates, so charge still builds up on it.", cause="application")])],
     "Dust rubbing on the pipe transfers charge, and an insulating pipe keeps it. A spark could make the dust explode. An earthed metal pipe lets the charge flow away to the ground.",
     ["static charge", "earthing", "spark"], not_with=["S72-08"])

mcq("S72-49", "P2.28", 3, "In a photocopier, one part of the drum is left with no charge at all. What does that part look like on the copy?",
    [o("White, because no toner sticks there", True),
     o("Black, because toner sticks there most", why="Toner is attracted only to charged parts of the drum. With no charge, nothing pulls the toner on.", cause="application"),
     o("Grey, because toner sticks there weakly", why="With no charge there is no attraction at all, so no toner sticks and the paper stays white.", cause="application"),
     o("Smudged, because the paper is repelled", why="The paper still touches the drum. That part simply carries no toner to it.", cause="application")],
    "Toner is charged, and it is attracted only to charged parts of the drum. A part with no charge picks up no toner, so that part of the copy stays white.",
    ["photocopier", "toner", "attraction"], not_with=["S72-20", "S72-21", "S72-92"])

multi("S72-50", "P2.28", 2, "In an inkjet printer, each ink drop is given a charge before it passes between two charged plates. Which of these does the drop's charge affect? Choose all that apply.",
      [o("How far the drop moves to the side", True),
       o("Which plate the drop moves towards", True),
       o("The colour of the drop", why="The colour comes from the ink. Charge only changes the force from the plates."),
       o("The speed the drop leaves the nozzle", why="The drop leaves the nozzle before the plates act on it. Charge changes the sideways force."),
       o("The mass of the drop", why="Charging moves a few electrons. Their mass is far too small to matter.")],
      "The plates push or pull on a charged drop. A bigger charge means a bigger force, so the drop moves further to the side. The sign of the charge decides which plate it moves towards.",
      ["inkjet printer", "charge", "deflection"], not_with=["S72-29", "S72-27", "S72-28"])

# S14 Voltage, energy and charge
multi("S14-31", "P2.20", 1, "Which of these describe a voltage of 6 V? Choose all that apply.",
      [o("6 joules per coulomb", True),
       o("12 J transferred when 2 C passes", True),
       o("6 coulombs per joule", why="That is upside down. Voltage is energy per charge: joules per coulomb."),
       o("6 J of energy transferred each second", why="Energy each second is power, in watts."),
       o("6 C of charge passing each second", why="Charge each second is current, in amperes.")],
      "Voltage is the energy transferred per unit charge, so 6 V means 6 J for each coulomb, or 12 J for every 2 C.",
      ["voltage", "volt"], not_with=["S14-05", "S14-01", "S14-81", "S14-04"])

cols("S14-32", "P2.21", 1, "What is the unit of each quantity? Choose one answer in each column.",
     [("Energy", [o("joule (J)", True), o("watt (W)", why="The watt is the unit of power. Energy is in joules.", cause="knowledge"), o("coulomb (C)", why="The coulomb is the unit of charge. Energy is in joules.", cause="knowledge")]),
      ("Charge", [o("coulomb (C)", True), o("ampere (A)", why="The ampere is the unit of current. Charge is in coulombs.", cause="knowledge"), o("joule (J)", why="The joule is the unit of energy. Charge is in coulombs.", cause="knowledge")]),
      ("Voltage", [o("volt (V)", True), o("ohm (Ω)", why="The ohm is the unit of resistance. Voltage is in volts.", cause="knowledge"), o("joule (J)", why="The joule is the unit of energy. Voltage is in volts, joules per coulomb.", cause="knowledge")])],
     "Energy is in joules (J), charge in coulombs (C) and voltage in volts (V). 1 V = 1 J/C.",
     ["energy", "charge", "voltage"])

v = []
for V, E, I in [(12, 720, 2.0), (6, 540, 1.5), (9, 1080, 0.5), (12, 1440, 4.0), (3, 90, 0.25), (6, 1800, 2.5)]:
    Q = E / V
    t = Q / I
    v.append({"V": _g(V), "E": _g(E), "I": _g(I), "Vn": V, "En": E, "In": I, "Qc": _g(round(Q, 6)), "ans": _g(round(t, 6)), "answer": round(t, 6)})
numeric("S14-33", "P2.21", 3, "A {V} V battery transfers {E} J of energy to a lamp. The current in the lamp is {I} A. For how long is the lamp switched on?", "s", v,
        "Find the charge first.\nE = Q × V\n{E} = Q × {V}\nQ = {En} ÷ {Vn}\nQ = {Qc} C\nQ = I × t\n{Qc} = {I} × t\nt = {Qc} ÷ {I}\nt = {ans} s",
        ["energy", "charge", "current"], wrong_from=["En/Vn", "En/In", "En*In/Vn", "Vn*In"])

mcq("S14-34", "P2.20", 2, "Cell X transfers 9 J to every 6 C of charge. Cell Y transfers 3 J to every 2 C of charge. How do their voltages compare?",
    [o("They are the same", True),
     o("X's voltage is three times Y's", why="X moves three times as much charge too. Energy per coulomb: 9 ÷ 6 = 1.5 V and 3 ÷ 2 = 1.5 V.", cause="application"),
     o("Y's voltage is bigger than X's", why="Work out the energy per coulomb for each: 9 ÷ 6 = 1.5 V and 3 ÷ 2 = 1.5 V.", cause="application"),
     o("You need the current to compare them", why="Voltage is energy per coulomb, which these numbers give. The current isn't needed.", cause="knowledge")],
    "Voltage is the energy per coulomb. X: 9 ÷ 6 = 1.5 V. Y: 3 ÷ 2 = 1.5 V. They are the same.",
    ["voltage", "energy", "charge"], not_with=["S14-22"])

# S13 Current and charge
mcq("S13-36", "P2.16", 2, "A lamp is lit by a cell. When the switch is opened, the current stops. What happens to the free electrons in the wires?",
    [o("They stay in the wires but stop drifting round", True),
     o("They leave the wires through the switch", why="The electrons are part of the metal. They stay in the wires, but there is no longer a complete path to drift round.", cause="knowledge"),
     o("They have all been used up by the lamp", why="Electrons are not used up. The same electrons drift round the circuit while the current flows.", cause="knowledge"),
     o("They turn into positive ions in the wire", why="Electrons stay electrons. Opening the switch only breaks the circuit, so they stop drifting.", cause="knowledge")],
    "The free electrons are always in the metal. A current is these electrons drifting round a complete circuit. Opening the switch breaks the circuit, so they stop drifting, but none are lost or used up.",
    ["electrons", "current", "circuit"], not_with=["S13-15", "S13-16"])

cols("S13-38", "P2.14", 1, "What is the unit of each quantity? Choose one answer in each column.",
     [("Current", [o("ampere (A)", True), o("coulomb (C)", why="The coulomb is the unit of charge.", cause="knowledge"), o("volt (V)", why="The volt is the unit of voltage.", cause="knowledge")]),
      ("Charge", [o("coulomb (C)", True), o("ampere (A)", why="The ampere is the unit of current.", cause="knowledge"), o("joule (J)", why="The joule is the unit of energy.", cause="knowledge")])],
     "Current is measured in amperes (A) and charge in coulombs (C). 1 A is 1 C of charge passing each second.",
     ["current", "charge", "ampere", "coulomb"], not_with=["S13-03"])

# S15 Resistance
mcq("S15-34", "P2.13", 3, "A 10 Ω resistor and a 20 Ω resistor each have 6 V across them. How does the current in the 10 Ω resistor compare with the current in the 20 Ω resistor?",
    [o("Twice as big", True),
     o("Half as big", why="A bigger resistance lets less current through for the same voltage, so the 10 Ω resistor has more. It has 0.6 A and the 20 Ω resistor has 0.3 A.", cause="application"),
     o("The same", why="The voltages are the same, but the resistances differ. The 10 Ω resistor has 0.6 A and the 20 Ω resistor has 0.3 A.", cause="application"),
     o("Four times as big", why="Half the resistance gives twice the current, not four times. The 10 Ω resistor has 0.6 A and the 20 Ω resistor has 0.3 A.", cause="application")],
    "For the 10 Ω resistor:\nV = I × R\n6 = I × 10\nI = 6 ÷ 10\nI = 0.6 A\nFor the 20 Ω resistor:\nV = I × R\n6 = I × 20\nI = 6 ÷ 20\nI = 0.3 A\nThe current in the 10 Ω resistor is twice as big.",
    ["resistance", "current", "voltage"], not_with=["S15-32", "S15-06", "S15-01"])

# S18 Series circuits
mcq("S18-31", "P2.19", 1, "Three identical lamps are connected in series with a 6 V battery. What is the voltage across each lamp?",
    [o("2 V", True),
     o("6 V", why="In series, the battery's voltage is shared between the lamps. Each identical lamp gets a third of 6 V.", cause="knowledge"),
     o("3 V", why="That shares 6 V between two lamps. There are three, so each gets 6 ÷ 3 = 2 V.", cause="application"),
     o("18 V", why="The voltages across the lamps add up to the battery's 6 V. They can't be bigger than it.", cause="knowledge")],
    "In series, the voltages across the components add up to the supply voltage. Three identical lamps share it equally: 6 ÷ 3 = 2 V each.",
    ["series", "voltage"], not_with=["S18-28", "S18-29"])

multi("S18-32", "P2.19", 2, "A 10 Ω resistor and a 30 Ω resistor are in series with an 8 V battery. Which of these are true? Choose all that apply.",
      [o("The current is 0.2 A", True),
       o("The voltage across the 30 Ω resistor is 6 V", True),
       o("Each resistor has 4 V across it", why="The voltage is shared in proportion to the resistance, so the 30 Ω resistor has three times as much."),
       o("The current is bigger in the 10 Ω resistor", why="In series, the current is the same everywhere."),
       o("The total resistance is 20 Ω", why="In series, resistances add: 10 + 30 = 40 Ω.")],
      "R = 10 + 30\nR = 40 Ω\nV = I × R\n8 = I × 40\nI = 8 ÷ 40\nI = 0.2 A\nFor the 30 Ω resistor:\nV = I × R\nV = 0.2 × 30\nV = 6 V",
      ["series", "resistance", "current", "voltage"], not_with=["S18-21", "S18-22", "S18-83", "S18-84"])

cols("S18-33", "P2.8", 3, "A lamp and a resistor are in series with a 6 V battery. The lamp's filament breaks. An ammeter is in the circuit, and a voltmeter is across the broken lamp. What does each meter read now? Choose one answer in each column.",
     [("Ammeter", [o("0 A", True),
                   o("Same as before", why="A broken filament leaves a gap in the only path, so no current can flow anywhere.", cause="application"),
                   o("More than before", why="A gap stops all current in a series circuit.", cause="application")]),
      ("Voltmeter", [o("6 V", True),
                     o("0 V", why="With no current, the resistor has no voltage across it, so all 6 V appears across the gap.", cause="application"),
                     o("3 V", why="With no current, nothing is shared. All 6 V of the battery appears across the gap.", cause="application")])],
     "The gap stops the current everywhere in the series circuit, so the ammeter reads 0 A. With no current, the resistor has no voltage across it, so the full 6 V of the battery appears across the gap in the lamp.",
     ["series", "current", "voltage"])


# ---------------- 24 Dec night: easier S72 and harder S18 questions for the lab tests ----------------
mcq("S72-52", "P2.27", 1, "What is earthing?",
    [o("Joining an object to the ground with a conductor", True),
     o("Covering an object with a thick layer of rubber to keep its charge in", why="Rubber is an insulator, so it would keep the charge on. Earthing lets the charge flow away.", cause="knowledge"),
     o("Giving an object a positive charge", why="Earthing removes charge. It gives the charge a path to the ground.", cause="knowledge"),
     o("Keeping an object off the ground", why="That is the opposite. Earthing connects the object to the ground through a conductor.", cause="knowledge")],
    "Earthing joins an object to the ground with a conductor, such as a metal wire. Charge flows away to the ground, so it can't build up and cause a spark.",
    ["earthing", "conductor"], not_with=["S72-03", "S72-04", "S72-47"])

mcq("S72-53", "P2.27", 1, "Charge builds up on an object until it jumps across the air gap to a nearby conductor. What is seen as the charge jumps?",
    [o("A spark across the gap", True),
     o("A magnet forming nearby", why="The charge jumps across the gap in a moment, as a spark.", cause="knowledge"),
     o("A steady glow from the object", why="The charge crosses in a moment, as a sudden spark, not a steady glow.", cause="knowledge"),
     o("A steady current for hours", why="The charge jumps across in a moment, not as a steady current.", cause="knowledge")],
    "When enough charge builds up, it can jump across a gap to a conductor as a spark. Near fuel or fine dust, a spark can start a fire or an explosion.",
    ["spark", "static charge"], not_with=["S72-01", "S72-11"])

v = []
for V, R1, VR in [(12, 20, 5), (9, 30, 6), (6, 10, 4), (12, 40, 6), (9, 15, 6), (6, 50, 5)]:
    I = VR / R1
    VL = V - VR
    RL = VL / I
    v.append({"V": _g(V), "R1": _g(R1), "VR": _g(VR), "Vn": V, "R1n": R1, "VRn": VR, "I": _g(round(I, 6)), "VL": _g(VL), "ans": _g(round(RL, 6)), "answer": round(RL, 6)})
numeric("S18-34", "P2.19", 3, "A {V} V battery is in series with a {R1} Ω resistor and a lamp. The voltage across the resistor is {VR} V. What is the resistance of the lamp?", "Ω", v,
        "Find the current from the resistor first.\nV = I × R\n{VR} = I × {R1}\nI = {VRn} ÷ {R1n}\nI = {I} A\nThe voltage across the lamp:\nIn series, the voltages add up to the battery voltage.\n{V} = {VR} + lamp voltage\nLamp voltage = {V} − {VR}\nLamp voltage = {VL} V\nV = I × R\n{VL} = {I} × R\nR = {VL} ÷ {I}\nR = {ans} Ω",
        ["series", "voltage", "current", "resistance"], wrong_from=["Vn/(VRn/R1n)", "VRn/(VRn/R1n)", "R1n*(Vn-VRn)", "(Vn-VRn)/R1n"], not_with=["S18-24", "S18-23", "S18-22"])

mcq("S18-35", "P2.19", 3, "Resistor X has three times the resistance of resistor Y. They are in series with a 12 V battery. What is the voltage across X?",
    [o("9 V", True),
     o("3 V", why="That is the voltage across Y. The larger resistance takes the larger share of the voltage.", cause="application"),
     o("6 V", why="That shares the voltage equally. X has three times Y's resistance, so it takes three times Y's voltage.", cause="application"),
     o("4 V", why="That is 12 ÷ 3. The voltage splits into 4 equal parts: 3 for X and 1 for Y.", cause="application")],
    "The current is the same in both, so V = I × R means each voltage is in proportion to the resistance. X has 3 parts and Y has 1 part.\nTotal parts = 3 + 1\nTotal parts = 4\nVoltage per part = 12 ÷ 4\nVoltage per part = 3 V\nVoltage across X = 3 × 3\nVoltage across X = 9 V",
    ["series", "voltage", "resistance"], not_with=["S18-28", "S18-31", "S18-32"])
