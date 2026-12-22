# More Star check families for S14 (Voltage and energy: P2.20, P2.21) and S20 (Heating effect, power and energy:
# P2.3, P2.4, P2.5), so the first Star check and both reviews never repeat a family. Exec'd by build_topic.py with the
# qlib helpers. Original questions; misconceptions from the examiner reports. Rules: data/questions/README.md.
# Equations are never recalled (students have the equation sheet): these test choosing, rearranging and using them.


def r6(x):
    """Round away float noise so every answer is exact."""
    return float("%.12g" % x)


# =====================================================================
# S14 Voltage and energy
# =====================================================================

# ---------------- P2.20 voltage is energy per unit charge ----------------
cols("S14-22", "P2.20", 2, "An AA cell and a much larger D cell are both labelled 1.5 V. Each is used to light an identical lamp. Choose one answer in each column.",
     [("Energy given to each coulomb of charge", [
         o("The same for both", True),
         o("More from the D cell", why="Both cells are 1.5 V, so each coulomb gets the same energy from either: 1.5 J. A bigger cell does not mean a bigger voltage."),
         o("More from the AA cell", why="Both cells are 1.5 V, so each coulomb gets the same energy from either: 1.5 J.")]),
      ("Total energy before the cell goes flat", [
          o("More from the D cell", True),
          o("The same for both", why="The voltage is the same, but the D cell holds far more chemicals, so it can move many more coulombs before it goes flat."),
          o("More from the AA cell", why="The smaller cell holds less, so it moves fewer coulombs before it goes flat and supplies less energy in total.")])],
     "The voltage tells you the energy given to each coulomb, so two 1.5 V cells give each coulomb the same 1.5 J. The larger cell can move more coulombs before it goes flat, so it supplies more energy in total.",
     ["voltage", "energy", "charge"], not_with=["S14-03", "S14-04"])

# ---------------- P2.21 energy = charge × voltage ----------------
v = []
for Vb, Vl, Q in [(12, 4, 20), (9, 3, 15), (6, 2.5, 40), (12, 7.5, 30), (24, 9, 10), (6, 1.5, 50)]:
    v.append({"Vb": Vb, "Vl": Vl, "Q": Q, "answer": r6(Q * (Vb - Vl))})
numeric("S14-23", "P2.21", 3, "A {Vb} V battery, a lamp and a motor are connected in series. The voltage across the lamp is {Vl} V. {Q} C of charge flows round the circuit. How much energy is transferred in the motor?", "J", v,
        "In series the battery's voltage is shared, so the voltage across the motor is the battery voltage minus the lamp's. Then energy transferred = charge × voltage.",
        ["energy", "charge", "voltage", "series"], wrong_from=["Q*Vb", "Q*Vl", "Q*(Vb+Vl)", "(Vb-Vl)/Q"])

v = []
for X, Y in [(6, 2), (5, 3), (4.8, 1.2), (5.6, 2.4)]:
    for c in ("X", "Y"):
        g = X if c == "X" else Y
        v.append({"c": c, "ex": r6(10 * X), "ey": r6(10 * Y), "oth": Y if c == "X" else X, "answer": g})
numeric("S14-24", "P2.21", 3, "The graph shows the energy transferred in two components, X and Y, against the charge that passes through each. What is the voltage across component {c}?", "V", v,
        "Voltage = energy ÷ charge. Read any point on the line: for example, the energy at 10 C divided by 10 C. The steeper line has the bigger voltage.",
        ["voltage", "energy", "charge"], wrong_from=["oth", "1/answer", "answer*10"],
        graph=dict(kind="line", xlabel="charge in C", ylabel="energy transferred in J", xmax=10, xstep=1, ymax=60, ystep=10,
                   lines=[dict(pts=[[0, 0], [10, "{ex}"]], label="X"), dict(pts=[[0, 0], [10, "{ey}"]], label="Y")]),
        tol=dict(abs=0.2))

spot("S14-25", "P2.21", 2, "A smoke alarm's 9 V battery transfers 72 mJ of energy during a test beep. A student works out the charge that flows.",
     ["72 mJ = 72 000 J", "Q = E ÷ V", "= 72 000 ÷ 9", "= 8000 C"], 0,
     [o("72 mJ = 0.072 J", True),
      o("72 mJ = 0.72 J", why="Milli means one thousandth, so divide by 1000, not 100."),
      o("72 mJ = 72 000 000 J", why="That treats mJ as MJ (megajoules). Milli means one thousandth: divide by 1000."),
      o("72 mJ = 0.000 072 J", why="That divides by 1 000 000, which is micro. Milli means one thousandth: divide by 1000.")],
     "Milli means one thousandth: 72 mJ = 0.072 J. Then Q = 0.072 ÷ 9 = 0.008 C. 8000 C for one short beep should look far too big.",
     ["energy", "charge", "millijoule"], carried=[2, 3])

mcq("S14-26", "P2.21", 2, "Four lamps are each switched on for a short time. Which lamp transfers the most energy?",
    [o("5 C of charge passes through it at 5 V", True),
     o("2 C of charge passes through it at 12 V", why="This lamp has the biggest voltage, but energy = charge × voltage = 2 × 12 = 24 J, less than 5 × 5 = 25 J."),
     o("15 C of charge passes through it at 1.5 V", why="This lamp has the most charge, but energy = charge × voltage = 15 × 1.5 = 22.5 J, less than 5 × 5 = 25 J."),
     o("3 C of charge passes through it at 8 V", why="Energy = charge × voltage = 3 × 8 = 24 J, less than 5 × 5 = 25 J.")],
    "Energy transferred = charge × voltage, so work out each one: 24 J, 22.5 J, 25 J and 24 J. Neither the biggest voltage nor the most charge on its own decides it.",
    ["energy", "charge", "voltage"])

multi("S14-27", "P2.21", 3, "A charge passes through a heater at a steady voltage. Which of these changes would double the energy transferred? Choose all that apply.",
      [o("Twice the charge and the same voltage", True),
       o("The same charge and twice the voltage", True),
       o("Half the charge and four times the voltage", True),
       o("Twice the charge and twice the voltage", why="Energy = charge × voltage, so doubling both makes it 2 × 2 = 4 times as much."),
       o("Twice the charge and half the voltage", why="Energy = charge × voltage: 2 × ½ = 1, so the energy stays the same."),
       o("Half the charge and twice the voltage", why="Energy = charge × voltage: ½ × 2 = 1, so the energy stays the same.")],
      "Energy transferred = charge × voltage. Multiply the two factors: 2 × 1, 1 × 2 and ½ × 4 all give 2, so the energy doubles.",
      ["energy", "charge", "voltage"])

spot("S14-28", "P2.21", 3, "The voltage between a thundercloud and the ground is 2.0 × 10⁸ V. One lightning flash transfers 3.0 × 10⁹ J. A student works out the charge that flows.",
     ["Q = E ÷ V", "= (3.0 × 10⁹) ÷ (2.0 × 10⁸)", "= 1.5 × 10¹⁷ C"], 2,
     [o("= 15 C", True),
      o("= 0.15 C", why="10⁹ ÷ 10⁸ = 10¹ (subtract the powers: 9 − 8 = 1), not 10⁻¹. So 1.5 × 10 = 15 C."),
      o("= 6.7 C", why="3.0 ÷ 2.0 = 1.5, not 0.67: the energy goes on top. 1.5 × 10¹ = 15 C."),
      o("= 0.067 C", why="That is V ÷ E. Q = E ÷ V = (3.0 × 10⁹) ÷ (2.0 × 10⁸) = 15 C.")],
     "When dividing in standard form, divide the numbers and subtract the powers: 3.0 ÷ 2.0 = 1.5 and 10⁹ ÷ 10⁸ = 10¹, so Q = 15 C. Adding the powers is for multiplying.",
     ["charge", "energy", "standard form"])

twotier("S14-29", "P2.21", 2, "A student says: 'A 9 V battery always transfers more energy than a 1.5 V cell.'",
        "Is the student right?",
        [o("No, not always", True),
         o("Yes, always", why="A 9 V battery gives each coulomb more energy, but if far more charge flows from the 1.5 V cell, the cell can transfer more energy in total."),
         o("No, the cell always transfers more", why="Each coulomb gets 9 J from the battery but only 1.5 J from the cell. The cell transfers more only if much more charge flows from it.")],
        "Why?",
        [o("The energy also depends on how much charge flows.", True, sup="No, not always"),
         o("A bigger voltage always drives more charge round.", why="How much charge flows depends on the circuit and how long it runs, not only on the voltage.", sup="Yes, always"),
         o("The energy depends only on the voltage, not the charge.", why="Energy = charge × voltage, so the charge matters just as much as the voltage.", sup="Yes, always"),
         o("A smaller voltage gives each coulomb more energy.", why="It is the other way round: 1.5 V gives each coulomb 1.5 J, and 9 V gives each coulomb 9 J.", sup="No, the cell always transfers more")],
        "Energy = charge × voltage. If 10 C flows from the 1.5 V cell (15 J) but only 1 C from the 9 V battery (9 J), the cell transfers more.",
        ["energy", "charge", "voltage"])

# =====================================================================
# S20 Heating effect, power and energy
# =====================================================================

# ---------------- P2.3 heating effect ----------------
mcq("S20-26", "P2.3", 3, "A kettle's heating element gets very hot, but the copper wires in its cable stay cool. The same current passes through both. Why?",
    [o("The element's wire has much more resistance than the copper.", True),
     o("The element's wire carries a bigger current than the copper.", why="The same current passes through both, because they are in series. What differs is the resistance: the element's is far higher."),
     o("The cable's insulation stops energy being transferred in the copper.", why="Insulation stops charge leaking out, and it would keep heat in, not out. The copper stays cool because its resistance is very low."),
     o("The copper wires pass their heat along the cable to the element.", why="Heat isn't carried along the cable into the element. Energy is transferred where the resistance is: in the element itself.")],
    "Energy is transferred wherever a current passes through a resistance. The element has a high resistance, so it gets hot. The copper wires have a very low resistance, so very little energy is transferred in them.",
    ["resistance", "heating effect"])

mcq("S20-27", "P2.3", 2, "A current passes through the heating element of an electric heater. Which store of energy increases?",
    [o("The thermal store of the element", True),
     o("The kinetic store of the electrons", why="The current stays steady, so the electrons don't keep speeding up. They pass energy on to the element, and its temperature rises."),
     o("The kinetic store of the element", why="The element as a whole doesn't move. Its temperature rises, so it is its thermal store that increases."),
     o("The thermal store of the electrons", why="The electrons pass energy on as they flow. It is the element whose temperature rises, so its thermal store increases.")],
    "Energy is transferred electrically to the element, so its thermal store increases and its temperature rises. The hot element then heats the room.",
    ["heating effect", "thermal store", "temperature"])

# ---------------- P2.4 power = current × voltage ----------------
v = []
for a, b in [(2.3, 0.92), (2.07, 0.69), (1.15, 0.69), (2.3, 1.15), (1.84, 0.46), (1.38, 1.38)]:
    v.append({"a": a, "b": b, "answer": r6((a + b) * 1000 / 230)})
numeric("S20-28", "P2.4", 3, "A {a} kW kettle and a {b} kW toaster are both plugged into one extension lead on the 230 V mains and switched on. What is the total current in the extension lead's cable?", "A", v,
        "Both appliances take current through the lead, so add their powers (or their currents). Current = power ÷ voltage, with the power in watts: 1 kW = 1000 W.",
        ["power", "current", "kilowatt"], wrong_from=["(a+b)/230", "a*1000/230", "b*1000/230", "(a+b)*230"])

mcq("S20-29", "P2.4", 2, "Which of these has the greatest power?",
    [o("A laptop taking 3.0 A from 20 V", True),
     o("A mains lamp taking 0.2 A from 230 V", why="It has the biggest voltage, but power = current × voltage = 0.2 × 230 = 46 W, less than 3.0 × 20 = 60 W."),
     o("A car headlamp taking 4.5 A from 12 V", why="It has the biggest current, but power = current × voltage = 4.5 × 12 = 54 W, less than 3.0 × 20 = 60 W."),
     o("A drill taking 2.5 A from 18 V", why="Power = current × voltage = 2.5 × 18 = 45 W, less than 3.0 × 20 = 60 W.")],
    "Power = current × voltage: 46 W, 54 W, 60 W and 45 W. Neither the biggest voltage nor the biggest current on its own decides it.",
    ["power", "current", "voltage"])

spot("S20-30", "P2.4", 2, "A hair dryer takes a current of 7 A from the 230 V mains. A student works out its power in kilowatts.",
     ["P = I × V", "= 7 × 230", "= 1610 W", "= 16.1 kW"], 3,
     [o("= 1.61 kW", True),
      o("= 161 kW", why="That divides by 10. Kilo means 1000, so 1610 W ÷ 1000 = 1.61 kW."),
      o("= 0.161 kW", why="That divides by 10 000. 1 kW = 1000 W, so 1610 W = 1.61 kW."),
      o("= 1 610 000 kW", why="To change W to kW, divide by 1000; don't multiply. 1610 W = 1.61 kW.")],
     "1 kW = 1000 W, so 1610 W ÷ 1000 = 1.61 kW. A hair dryer of about 1–2 kW is sensible; 16 kW is not.",
     ["power", "kilowatt"])

# ---------------- P2.5 energy = current × voltage × time ----------------
v = []
for n, cv, I, m in [(3, 1.5, 0.3, 10), (2, 1.5, 0.5, 5), (4, 1.5, 0.25, 8), (3, 1.5, 0.4, 5), (4, 1.2, 0.5, 6), (2, 1.5, 0.2, 15)]:
    v.append({"n": n, "cv": cv, "I": I, "m": m, "answer": r6(n * cv * I * m * 60)})
numeric("S20-31", "P2.5", 3, "A torch has {n} cells in series, each of {cv} V. Its lamp takes a current of {I} A. How much energy is transferred in the lamp in {m} minutes?", "J", v,
        "Cells in series add up, so the voltage is the number of cells × the voltage of each. Then energy transferred = current × voltage × time, with the time in seconds (minutes × 60).",
        ["energy", "current", "voltage", "time"], wrong_from=["cv*I*m*60", "n*cv*I*m", "n*cv*I*m*3600", "cv*I*m"])

v = []
for V, I, dev in [(12, 5, "car seat heater"), (12, 2.5, "car seat heater"), (6, 5, "heated jacket"), (24, 2.5, "lorry seat heater"), (6, 10, "plate warmer")]:
    v.append({"V": V, "dev": dev, "E": r6(V * I * 600 / 1000), "answer": I})
numeric("S20-32", "P2.5", 3, "The graph shows the energy transferred by a {dev} against time. It works on a {V} V supply. What current does it take?", "A", v,
        "Read a point on the line, then current = energy ÷ (voltage × time), with the energy in joules (1 kJ = 1000 J) and the time in seconds (minutes × 60).",
        ["energy", "current", "time", "kilojoule"], wrong_from=["E*1000/(V*10)", "E/(V*600)", "E*1000/600", "E/(V*10)"],
        graph=dict(kind="line", xlabel="time in minutes", ylabel="energy transferred in kJ", xmax=10, xstep=1, ymax=40, ystep=5,
                   lines=[dict(pts=[[0, 0], [10, "{E}"]])]),
        tol=dict(abs=0.1))

spot("S20-33", "P2.5", 2, "A neon sign takes a current of 0.03 A at 2 kV. It is switched on for 10 minutes. A student works out the energy transferred.",
     ["E = I × V × t", "2 kV = 200 V", "E = 0.03 × 200 × 600", "= 3600 J"], 1,
     [o("2 kV = 2000 V", True),
      o("2 kV = 0.002 V", why="To change kV to V, multiply by 1000; don't divide."),
      o("2 kV = 2 000 000 V", why="That is 2 MV (megavolts). Kilo means 1000: 2 kV = 2000 V."),
      o("2 kV = 20 000 V", why="Kilo means 1000, not 10 000: 2 kV = 2000 V.")],
     "Kilo means 1000, so 2 kV = 2000 V. Then E = 0.03 × 2000 × 600 = 36 000 J.",
     ["energy", "voltage", "kilovolt"], carried=[2, 3])
