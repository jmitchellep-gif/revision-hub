# More Star check families for S14 (Voltage and energy: P2.20, P2.21) and S20 (Heating effect, power and energy:
# P2.3, P2.4, P2.5), so the first Star check and both reviews never repeat a family. Exec'd by build_topic.py with the
# qlib helpers. Original questions; misconceptions from the examiner reports. Rules: data/questions/README.md.
# Equations are never recalled (students have the equation sheet): these test choosing, rearranging and using them.


def r6(x):
    """Round away float noise so every answer is exact."""
    return float("%.12g" % x)


def g(x, n=3):
    """A number as text for worked working: n significant figures, no float noise or trailing zeros, 10 000 and up in groups of three."""
    import math
    x = float(x)
    if x == 0:
        return "0"
    d = n - 1 - math.floor(math.log10(abs(x)))
    y = round(x, d)
    s = "%.*f" % (max(d, 0), y)
    if "." in s:
        s = s.rstrip("0").rstrip(".")
    i, _, f = s.partition(".")
    if len(i.lstrip("-")) > 4:
        i = "{:,}".format(int(i)).replace(",", " ")
    return (i + ("." + f if f else "")).replace("-", "−")


# =====================================================================
# S14 Voltage and energy
# =====================================================================

# ---------------- P2.20 voltage is energy per unit charge ----------------
cols("S14-22", "P2.20", 2, "An AA cell and a D cell each supply a steady 1.5 V. The D cell can move four times as much charge before it goes flat. Each lights an identical lamp. Choose one answer in each column.",
     [("Energy given to each coulomb by the D cell", [
         o("1.5 J", True),
         o("More, as the cell is bigger", why="A bigger cell is not a bigger voltage. 1.5 V means 1.5 J for each coulomb, whatever the size of the cell."),
         o("It depends on the lamp", why="The lamp affects how much charge flows each second, not the energy each coulomb gets. 1.5 V means 1.5 J for each coulomb.")]),
      ("Total energy the D cell transfers before it goes flat", [
          o("Four times the AA cell's", True),
          o("The same as the AA cell's", why="The D cell moves four times as much charge at the same voltage, so it transfers four times as much energy."),
          o("It depends on the lamp", why="The lamp affects how fast the charge flows, not the total. The D cell moves four times as much charge at the same voltage, so it transfers four times as much energy.")])],
     "Voltage is energy per coulomb, so it sets the energy for each coulomb, not the total. The total comes from E = Q × V: four times the charge at the same 1.5 V means four times the energy.",
     ["voltage", "energy", "charge"], not_with=["S14-03", "S14-04"])

# ---------------- P2.21 energy = charge × voltage ----------------
v = []
for Vb, Vl, Q in [(12, 4, 20), (9, 3, 15), (6, 2.5, 40), (12, 7.5, 30), (24, 9, 10), (6, 1.5, 50)]:
    v.append({"Vb": Vb, "Vl": Vl, "Q": Q, "Vm": g(Vb - Vl), "answer": r6(Q * (Vb - Vl)), "ans": g(Q * (Vb - Vl))})
numeric("S14-23", "P2.21", 3, "A {Vb} V battery, a lamp and a motor are connected in series. The voltage across the lamp is {Vl} V. {Q} C of charge flows round the circuit. How much energy is transferred in the motor?", "J", v,
        "In series the battery's voltage is shared, so the motor has the battery voltage minus the lamp's.\nV = {Vb} − {Vl}\nV = {Vm} V\nE = Q × V\nE = {Q} × {Vm}\nE = {ans} J",
        ["energy", "charge", "voltage", "series"], wrong_from=["Q*Vb", "Q*Vl", "Q*(Vb+Vl)", "(Vb-Vl)/Q"])

v = []
for X, Y in [(6, 2), (5, 3), (4.8, 1.2), (5.6, 2.4)]:
    for c in ("X", "Y"):
        vc = X if c == "X" else Y
        v.append({"c": c, "ex": r6(10 * X), "ey": r6(10 * Y), "oth": Y if c == "X" else X, "answer": vc, "Er": g(10 * vc), "ans": g(vc)})
numeric("S14-24", "P2.21", 3, "The graph shows the energy transferred in two components, X and Y, against the charge that passes through each. What is the voltage across component {c}?", "V", v,
        "Read a point on line {c} away from the origin: at 10 C the energy is {Er} J.\nE = Q × V\n{Er} = 10 × V\nV = {Er} ÷ 10\nV = {ans} V\nThe steeper line has the bigger voltage.",
        ["voltage", "energy", "charge"], wrong_from=["oth", "1/answer", "answer*10"],
        graph=dict(kind="line", xlabel="charge in C", ylabel="energy transferred in J", xmax=10, xstep=1, ymax=60, ystep=10,
                   lines=[dict(pts=[[0, 0], [10, "{ex}"]], label="X"), dict(pts=[[0, 0], [10, "{ey}"]], label="Y")]),
        tol=dict(abs=0.2))

spot("S14-25", "P2.21", 2, "A smoke alarm's 9 V battery transfers 72 mJ of energy during a test beep. A student works out the charge that flows.",
     ["72 mJ = 72 000 J", "E = Q × V", "72 000 = Q × 9", "Q = 72 000 ÷ 9", "Q = 8000 C"], 0,
     [o("72 mJ = 0.072 J", True),
      o("72 mJ = 0.72 J", why="Milli means one thousandth, so divide by 1000, not 100."),
      o("72 mJ = 72 000 000 J", why="That treats mJ as MJ (megajoules). Milli means one thousandth: divide by 1000."),
      o("72 mJ = 0.000 072 J", why="That divides by 1 000 000, which is micro. Milli means one thousandth: divide by 1000.")],
     "Milli means one thousandth.\nE = 72 ÷ 1000\nE = 0.072 J\nE = Q × V\n0.072 = Q × 9\nQ = 0.072 ÷ 9\nQ = 0.008 C\n8000 C for one short beep should look far too big.",
     ["energy", "charge", "millijoule"], carried=[2, 3, 4], not_with=["S14-61", "S14-19"])

mcq("S14-26", "P2.21", 2, "Four lamps are each switched on for a short time. Which lamp transfers the most energy?",
    [o("4 C of charge passes through it at 6.5 V", True),
     o("2 C of charge passes through it at 12 V", why="This lamp has the biggest voltage, but energy = charge × voltage gives only 24 J (2 × 12), less than 26 J (4 × 6.5)."),
     o("15 C of charge passes through it at 1.5 V", why="This lamp has the most charge, but energy = charge × voltage gives only 22.5 J (15 × 1.5), less than 26 J (4 × 6.5)."),
     o("3 C of charge passes through it at 8 V", why="Energy = charge × voltage gives 24 J (3 × 8), less than 26 J (4 × 6.5).")],
    "Energy transferred = charge × voltage, so work out each one: 2 × 12 gives 24 J, 3 × 8 gives 24 J, 15 × 1.5 gives 22.5 J and 4 × 6.5 gives 26 J. Neither the biggest voltage nor the most charge on its own decides it.",
    ["energy", "charge", "voltage"])

multi("S14-27", "P2.21", 3, "Some charge passes through a heater and energy is transferred. Which of these would transfer twice as much energy? Choose all that apply.",
      [o("Twice the charge and the same voltage", True),
       o("The same charge and twice the voltage", True),
       o("Half the charge and four times the voltage", True),
       o("Twice the charge and twice the voltage", why="Energy = charge × voltage, so doubling both makes it 4 times as much (2 × 2)."),
       o("Twice the charge and half the voltage", why="Energy = charge × voltage, and 2 × ½ is 1, so the energy stays the same."),
       o("Half the charge and twice the voltage", why="Energy = charge × voltage, and ½ × 2 is 1, so the energy stays the same.")],
      "Energy transferred = charge × voltage. Multiply the two factors: 2 × 1, 1 × 2 and ½ × 4 all give 2, so the energy doubles.",
      ["energy", "charge", "voltage"])

spot("S14-28", "P2.21", 3, "In a simple model of a lightning flash, the voltage between a thundercloud and the ground stays at 2.0 × 10⁸ V. One flash transfers 3.0 × 10⁹ J. A student works out the charge that flows.",
     ["E = Q × V", "3.0 × 10⁹ = Q × (2.0 × 10⁸)", "Q = (3.0 × 10⁹) ÷ (2.0 × 10⁸)", "Q = 1.5 × 10¹⁷ C"], 3,
     [o("Q = 15 C", True),
      o("Q = 0.15 C", why="10⁹ ÷ 10⁸ is 10¹ (subtract the powers: 9 − 8 = 1), not 10⁻¹. So the answer is 1.5 × 10, which is 15 C."),
      o("Q = 1.5 C", why="10⁹ ÷ 10⁸ is 10¹, not 1: subtract the powers, 9 − 8 = 1. So the answer is 1.5 × 10, which is 15 C."),
      o("Q = 0.067 C", why="That is the voltage ÷ the energy, upside down. The line above gives (3.0 × 10⁹) ÷ (2.0 × 10⁸), which is 15 C.")],
     "When dividing in standard form, divide the numbers and subtract the powers.\nQ = (3.0 × 10⁹) ÷ (2.0 × 10⁸)\nQ = 1.5 × 10¹\nQ = 15 C\nAdding the powers is for multiplying.",
     ["charge", "energy", "standard form"], not_with=["S14-19"])

twotier("S14-29", "P2.21", 2, "A 1.5 V cell runs a wall clock for a year. A 9 V battery runs a smoke alarm for one short test beep.",
        "Which transfers more energy?",
        [o("The 1.5 V cell", True),
         o("The 9 V battery", why="The battery gives each coulomb more energy, but very little charge flows in one short beep. Far more flows from the cell over a year, so the cell transfers more."),
         o("They transfer the same", why="Energy = charge × voltage. The voltages differ and so do the charges: far more charge flows from the cell over a year, so it transfers more.")],
        "Why?",
        [o("Far more charge flows from the cell over the year.", True, sup="The 1.5 V cell"),
         o("The energy depends on the voltage, not the charge.", why="Energy = charge × voltage, so the charge matters just as much as the voltage.", sup="The 9 V battery"),
         o("A smaller voltage gives each coulomb more energy.", why="It is the other way round: 1.5 V gives each coulomb 1.5 J, and 9 V gives each coulomb 9 J.", sup="The 1.5 V cell"),
         o("Each coulomb gets the same energy from either one.", why="The voltage is the energy given to each coulomb: 9 J from the battery, 1.5 J from the cell.", sup="They transfer the same")],
        "Energy transferred = charge × voltage. The battery gives each coulomb 9 J and the cell only 1.5 J, but far more coulombs flow from the cell in a year than from the battery in one short beep, so the cell transfers more energy.",
        ["energy", "charge", "voltage"])

# =====================================================================
# S20 Heating effect, power and energy
# =====================================================================

# ---------------- P2.3 heating effect ----------------
mcq("S20-26", "P2.3", 3, "A kettle's heating element gets very hot, but the copper wires in its cable stay cool. Why?",
    [o("The element has a much higher resistance than the copper.", True),
     o("More current passes through the element than the copper.", why="The element and the copper wires are in series, so the same current passes through both. What differs is the resistance: the element's is far higher."),
     o("The current is used up in the element, so less reaches the copper.", why="Current is not used up: the same current flows all the way round, through the copper and the element. Energy is transferred, not current."),
     o("The cable's insulation stops energy being transferred in the copper.", why="Insulation stops charge leaking out, and it would keep heat in, not out. The copper stays cool because its resistance is very low.")],
    "The element and the copper wires are in series, so the same current passes through both. Energy is transferred wherever a current passes through a resistance. The element has a high resistance, so it gets hot. The copper wires have a very low resistance, so very little energy is transferred in them.",
    ["resistance", "heating effect"])

mcq("S20-27", "P2.3", 2, "An electric heater is switched on and its heating element gets hotter. Which energy store increases as the element warms up?",
    [o("The thermal store of the element", True),
     o("The kinetic store of the electrons", why="The current stays steady, so the electrons don't keep speeding up. They pass energy on to the element, and its temperature rises."),
     o("The kinetic store of the element", why="The element as a whole doesn't move. Its temperature rises, so it is its thermal store that increases."),
     o("The thermal store of the electrons", why="The electrons pass energy on as they flow. It is the element whose temperature rises, so its thermal store increases.")],
    "Energy is transferred electrically to the element, so its thermal store increases and its temperature rises. The hot element then heats the room.",
    ["heating effect", "thermal store", "temperature"])

# ---------------- P2.4 power = current × voltage ----------------
v = []
for a, b in [(2.07, 0.92), (2.07, 0.69), (1.15, 0.69), (1.61, 0.92), (1.84, 0.46), (1.38, 1.38)]:
    v.append({"a": a, "b": b, "Pk": g(a + b), "Pw": g((a + b) * 1000), "answer": r6((a + b) * 1000 / 230), "ans": g((a + b) * 1000 / 230)})
numeric("S20-28", "P2.4", 3, "A {a} kW kettle and a {b} kW toaster are both plugged into one extension lead on the 230 V mains and switched on. What is the total current in the extension lead's cable?", "A", v,
        "Both appliances take current through the lead, so add their powers and change kW to W.\nP = {a} + {b}\nP = {Pk} kW\n= {Pw} W\nP = I × V\n{Pw} = I × 230\nI = {Pw} ÷ 230\nI = {ans} A\nIf the total is above the lead's current rating, for example 14 A on a 13 A lead, the lead is overloaded and the two must not be used together on it.",
        ["power", "current", "kilowatt"], wrong_from=["(a+b)/230", "a*1000/230", "b*1000/230", "(a+b)*230"])

mcq("S20-29", "P2.4", 2, "Which of these has the greatest power?",
    [o("A laptop taking 3.0 A from 20 V", True),
     o("A mains lamp taking 0.2 A from 230 V", why="It has the biggest voltage, but power = current × voltage gives only 46 W (0.2 × 230), less than 60 W (3.0 × 20)."),
     o("A car headlamp taking 4.5 A from 12 V", why="It has the biggest current, but power = current × voltage gives only 54 W (4.5 × 12), less than 60 W (3.0 × 20)."),
     o("A drill taking 2.5 A from 18 V", why="Power = current × voltage gives 45 W (2.5 × 18), less than 60 W (3.0 × 20).")],
    "Power = current × voltage: laptop 60 W, mains lamp 46 W, car headlamp 54 W and drill 45 W. Neither the biggest voltage nor the biggest current on its own decides it.",
    ["power", "current", "voltage"])

spot("S20-30", "P2.4", 2, "A hair dryer takes a current of 7 A from the 230 V mains. A student works out its power in kilowatts.",
     ["P = I × V", "= 7 × 230", "= 1610 W", "= 16.1 kW"], 3,
     [o("= 1.61 kW", True),
      o("= 161 kW", why="That divides by 10. Kilo means 1000, so 1610 W ÷ 1000 = 1.61 kW."),
      o("= 0.161 kW", why="That divides by 10 000. There are 1000 W in 1 kW, so 1610 W is 1.61 kW."),
      o("= 1 610 000 kW", why="To change W to kW, divide by 1000; don't multiply. 1610 W = 1.61 kW.")],
     "There are 1000 W in 1 kW.\nP = 1610 ÷ 1000\nP = 1.61 kW\nA hair dryer of about 1–2 kW is sensible; 16 kW is not.",
     ["power", "kilowatt"], not_with=["S20-14"])

# ---------------- P2.5 energy = current × voltage × time ----------------
v = []
for n, cv, I, m in [(3, 1.5, 0.3, 10), (2, 1.5, 0.5, 5), (4, 1.5, 0.25, 8), (3, 1.5, 0.4, 5), (4, 1.2, 0.5, 6), (2, 1.5, 0.2, 15)]:
    v.append({"n": n, "cv": cv, "I": I, "m": m, "Vt": g(n * cv), "ts": g(m * 60), "answer": r6(n * cv * I * m * 60), "ans": g(n * cv * I * m * 60, 6)})
numeric("S20-31", "P2.5", 3, "A torch has {n} cells in series, each of {cv} V. Its lamp takes a current of {I} A. How much energy is transferred in the lamp in {m} minutes?", "J", v,
        "Cells in series add up, so the voltage is the number of cells × the voltage of each.\nV = {n} × {cv}\nV = {Vt} V\nChange minutes to seconds.\nt = {m} × 60\nt = {ts} s\nE = I × V × t\nE = {I} × {Vt} × {ts}\nE = {ans} J",
        ["energy", "current", "voltage", "time"], wrong_from=["cv*I*m*60", "n*cv*I*m", "n*cv*I*m*3600", "cv*I*m"])

v = []
# tmax holds the tolerance: one small square (1 kJ) read at 10 minutes, i.e. 1000 ÷ (V × 600) A.
for V, I, dev in [(12, 5, "car seat heater"), (12, 2.5, "car seat heater"), (6, 5, "heated jacket"), (24, 2.5, "lorry seat heater"), (24, 1.25, "lorry mirror heater")]:
    v.append({"V": V, "dev": dev, "E": r6(V * I * 600 / 1000), "tmax": {6: 0.28, 12: 0.14, 24: 0.07}[V], "answer": I, "Ek": g(V * I * 0.6), "EJ": g(V * I * 600, 6), "ans": g(I)})
numeric("S20-32", "P2.5", 3, "The graph shows the energy transferred by a {dev} against time. It works on a {V} V supply. What current does it take?", "A", v,
        "Read a point on the line: at 10 minutes the energy is {Ek} kJ. Use joules and seconds.\nE = {Ek} × 1000\nE = {EJ} J\nt = 10 × 60\nt = 600 s\nE = I × V × t\n{EJ} = I × {V} × 600\nI = {EJ} ÷ ({V} × 600)\nI = {ans} A",
        ["energy", "current", "time", "kilojoule"], wrong_from=["E*1000/(V*10)", "E/(V*600)", "E*1000/600", "E/(V*10)"],
        graph=dict(kind="line", xlabel="time in minutes", ylabel="energy transferred in kJ", xmax=10, xstep=1, ymax=40, ystep=5,
                   lines=[dict(pts=[[0, 0], [10, "{E}"]])]),
        tol=dict(abs_from_tmax=1))

spot("S20-33", "P2.5", 2, "A neon sign takes a current of 0.03 A at 2 kV. It is switched on for 10 minutes. A student works out the energy transferred.",
     ["E = I × V × t", "2 kV = 200 V", "E = 0.03 × 200 × 600", "= 3600 J"], 1,
     [o("2 kV = 2000 V", True),
      o("2 kV = 0.002 V", why="To change kV to V, multiply by 1000; don't divide."),
      o("2 kV = 2 000 000 V", why="That is 2 MV (megavolts). Kilo means 1000: 2 kV = 2000 V."),
      o("2 kV = 20 000 V", why="Kilo means 1000, not 10 000: 2 kV = 2000 V.")],
     "Kilo means 1000.\nV = 2 × 1000\nV = 2000 V\nE = I × V × t\nE = 0.03 × 2000 × 600\nE = 36 000 J",
     ["energy", "voltage", "kilovolt"], carried=[2, 3])
