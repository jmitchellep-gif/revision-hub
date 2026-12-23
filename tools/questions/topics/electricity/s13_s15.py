# Electricity stars S13 (Charge, current, a.c. and d.c.), S14 (Voltage and energy), S15 (Resistance and V = IR).
# Exec'd by build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions; misconceptions from the private exam analysis (examiner comments). Rules: data/questions/README.md.


def r6(x):
    """Round away float noise so every answer is exact."""
    return round(x, 9)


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


def work(ids, fb, f=None):
    """Worked working after split(): fb sets the steps out one per line; f(v) adds the fields the steps use to each variant."""
    for it in items:
        if it["id"] in ids.split():
            it["feedback"] = fb
            for v in (it["variants"] if f else []):
                v.update(f(v))


# =====================================================================
# S13 Charge, current, a.c. and d.c. (P2.14 current = rate of flow of charge, P2.15 Q = I t,
# P2.16 electrons in metals, P2.6 a.c. and d.c.)
# =====================================================================

# ---------------- P2.14 current is the rate of flow of charge ----------------
mcq("S13-01", "P2.14", 1, "Which of these is the definition of electric current?",
    [o("The rate of flow of charge", True),
     o("The rate of flow of energy", why="Energy transferred each second is power, not current. Current is about charge: the rate of flow of charge."),
     o("The total amount of charge that flows", why="This misses the idea of rate. Current is how much charge flows each second, not the total."),
     o("The total amount of energy that flows", why="Current is about charge, not energy, and it is a rate: charge flowing each second."),
     o("The number of electrons that pass each second", why="Close, but the definition is about charge, not a number of particles. Examiners reject 'electrons per second': say rate of flow of charge.")],
    "Current is the rate of flow of charge: the amount of charge that passes a point each second. 'Rate' is the word most students leave out.",
    ["current", "rate of flow of charge"])

typed("S13-02", "P2.14", 2, "Complete the definition. Current is the ________ of flow of charge.", "One word",
      ["rate", "rate of flow"],
      ["amount", "speed", "direction", "quantity", "size", "total", "flow", "number", "volume", "race", "rat"],
      ["rate", "Rate", "the rate", "rate of flow", "RATE."],
      ["amount", "speed", "flow", "volume", "total", "quantity", "race", "rat"],
      "Current is the rate of flow of charge. This means the amount of charge passing a point each second.",
      ["current", "rate of flow of charge"],
      rw={"amount": "An amount of charge is measured in coulombs. Current is how much flows each second: the rate of flow.",
          "speed": "Speed is how fast the charges move. Current is how much charge passes each second: the rate of flow.",
          "direction": "Direction doesn't tell you how big the current is. Current is how much charge passes each second: the rate of flow.",
          "quantity": "A quantity of charge is measured in coulombs. Current is the quantity passing each second: the rate of flow.",
          "size": "Current is how much charge passes each second: the rate of flow.",
          "total": "A total is not a current. Current is how much charge passes each second: the rate of flow.",
          "flow": "'Flow' is already in the sentence. The missing word says it is per second: rate.",
          "number": "Current is not a number of charges: it is how much charge passes each second, the rate of flow.",
          "volume": "Charge doesn't have a volume. Current is how much charge passes each second: the rate of flow.",
          "race": "Check the spelling: the word is rate, how much charge passes each second.",
          "rat": "Check the spelling: the word is rate, how much charge passes each second."},
      not_with=["S13-01"])

mcq("S13-03", "P2.14", 1, "Which statement describes a current of 1 ampere (1 A)?",
    [o("1 coulomb of charge passes a point each second.", True),
     o("1 joule of energy is transferred by each coulomb.", why="That describes 1 volt (1 J per C). 1 ampere means 1 coulomb of charge passing each second."),
     o("1 joule of energy is transferred each second.", why="That describes 1 watt of power. 1 ampere means 1 coulomb of charge passing each second."),
     o("1 coulomb of charge is used up each second.", why="Charge is never used up: it flows on round the circuit. 1 ampere means 1 coulomb passes a point each second.")],
    "Q = I × t, so a current of 1 A means 1 C passing a point each second. 1 V is 1 J per coulomb and 1 W is 1 J per second.",
    ["ampere", "coulomb", "current"])

mcq("S13-04", "P2.14", 2, "The current in a wire doubles. Which statement must be true?",
    [o("Twice as much charge passes a point each second.", True),
     o("Twice as much energy is carried by each coulomb.", why="Energy per coulomb is the voltage. A bigger current means more charge passing each second."),
     o("Twice as much charge is used up as it flows round.", why="Charge is never used up: it flows on round the circuit. Double the current means double the charge passing each second."),
     o("Twice as much time is needed for a coulomb to pass.", why="That would halve the current. Q = I × t, so double the current means twice the charge in the same time.")],
    "Current is the rate of flow of charge. Double the current means double the charge passing a point every second.",
    ["current", "rate of flow of charge"], not_with=["S13-03"])

twotier("S13-05", "P2.14", 2, "In wire A, 6 C of charge passes a point in 3 s. In wire B, 10 C of charge passes a point in 10 s.",
        "Which wire has the larger current?",
        [o("Wire A", True), o("Wire B", why="More charge passes in wire B altogether, but it takes much longer. Wire A has 2 C each second; wire B has 1 C each second."),
         o("They have the same current", why="Work out the charge each second: wire A carries 2 A (6 ÷ 3) and wire B carries 1 A (10 ÷ 10).")],
        "Why?",
        [o("More charge passes a point each second.", True, sup="Wire A"),
         o("A bigger total of charge flows through it.", why="The total doesn't decide the current. Current is charge per second, and that is bigger in wire A.", sup="Wire B"),
         o("Its charge keeps flowing for a longer time.", why="Flowing for longer doesn't make a current bigger. Current is how much charge passes each second.", sup="Wire B"),
         o("Both wires carry charge the whole time, so the currents match.", why="Current is how much charge passes each second: wire A carries 2 A and wire B carries 1 A.", sup="They have the same current")],
        "Current is the rate of flow of charge.\nWire A: 6 C ÷ 3 s = 2 A.\nWire B: 10 C ÷ 10 s = 1 A.",
        ["current", "rate of flow of charge"])

# ---------------- P2.15 charge = current × time ----------------
v = []
for I, Iu, t, tu, th in [(2, "A", 45, "s", "a motor"), (5, "A", 12, "s", "an electric drill"), (4, "A", 25, "s", "a hairdryer"), (0.5, "A", 40, "s", "a lamp"), (3, "A", 40, "s", "a heater"),
                         (0.5, "A", 2, "minutes", "a lamp"), (1.5, "A", 4, "minutes", "a fan"), (2.4, "A", 5, "minutes", "a motor"), (0.8, "A", 10, "minutes", "a lamp"), (10, "A", 3, "minutes", "a kettle"),
                         (250, "mA", 40, "s", "a torch lamp"), (150, "mA", 2, "minutes", "a small motor"), (20, "mA", 5, "minutes", "an LED"), (2, "A", 1.5, "hours", "a heater"), (0.5, "A", 2, "hours", "a laptop")]:
    amps = I / 1000 if Iu == "mA" else I
    secs = t * {"s": 1, "minutes": 60, "hours": 3600}[tu]
    v.append({"I": I, "Iu": Iu, "t": t, "tu": tu, "thing": th, "answer": r6(amps * secs)})
numeric("S13-06", "P2.15", 1, "A current of {I} {Iu} flows through {thing} for {t} {tu}. How much charge flows?", "C", v,
        "Charge = current × time, with the current in amperes and the time in seconds (minutes × 60, hours × 3600, mA ÷ 1000).",
        ["charge", "coulomb"], wrong_from=["I*t", "I/t", "t/I", "I*t*60"])
split("S13-06", lambda v: 0 if v["tu"] == "s" and v["Iu"] == "A" else 1 if v["tu"] == "minutes" and v["Iu"] == "A" else 2,
      notes=("amperes and seconds", "time in minutes", "milliamperes or hours"))


def _s13_06(v):
    amps = v["I"] / 1000 if v["Iu"] == "mA" else v["I"]
    secs = v["t"] * {"s": 1, "minutes": 60, "hours": 3600}[v["tu"]]
    conv = ([f"{v['I']} mA is {g(amps)} A"] if v["Iu"] == "mA" else []) + ([f"{v['t']} {v['tu']} is {g(secs)} s"] if v["tu"] != "s" else [])
    return {"Ia": g(amps), "ts": g(secs), "ans": g(v["answer"]), "conv": "Use amperes and seconds: " + " and ".join(conv) + "."}


work("S13-06a", "Q = I × t\nQ = {I} × {t}\nQ = {ans} C", _s13_06)
work("S13-06b", "The time must be in seconds.\nt = {t} × 60\nt = {ts} s\nQ = I × t\nQ = {I} × {ts}\nQ = {ans} C", _s13_06)
work("S13-06c", "{conv}\nQ = I × t\nQ = {Ia} × {ts}\nQ = {ans} C", _s13_06)

v = []
for Q, t, tu, th, mA in [(60, 20, "s", "a heater", 0), (50, 25, "s", "a motor", 0), (240, 60, "s", "a kettle", 0), (45, 90, "s", "a lamp", 0), (300, 150, "s", "a fan heater", 0),
                         (360, 2, "minutes", "a motor", 0), (90, 5, "minutes", "a lamp", 0), (1200, 10, "minutes", "a heater", 0), (72, 4, "minutes", "a torch lamp", 0), (540, 3, "minutes", "a hairdryer", 0),
                         (0.6, 4, "s", "an LED", 1), (6, 2, "minutes", "a buzzer", 1), (12, 5, "minutes", "a small motor", 1), (0.09, 3, "s", "an LED", 1), (1.8, 90, "s", "a radio", 1)]:
    secs = t * (60 if tu == "minutes" else 1)
    amps = Q / secs
    v.append({"Q": Q, "t": t, "tu": tu, "thing": th, "gw": " Give your answer in mA." if mA else "", "u": "mA" if mA else "A",
              "answer": r6(amps * 1000 if mA else amps)})
numeric("S13-07", "P2.15", 1, "{Q} C of charge flows through {thing} in {t} {tu}. What is the current?{gw}", "{u}", v,
        "Q = I × t, with the time in seconds: substitute, then divide the charge by the time. There are 1000 mA in 1 A.",
        ["current", "charge"], wrong_from=["Q*t", "t/Q", "Q/t", "Q/t*1000", "Q/(t*60)"])
split("S13-07", lambda v: 2 if v["u"] == "mA" else 0 if v["tu"] == "s" else 1,
      notes=("time in seconds", "time in minutes", "answer in milliamperes"))


def _s13_07(v):
    secs = v["t"] * (60 if v["tu"] == "minutes" else 1)
    return {"Qn": v["Q"], "ts": g(secs), "Ia": g(v["Q"] / secs), "ans": g(v["answer"]),
            "conv": f"The time must be in seconds: {v['t']} minutes is {g(secs)} s." if v["tu"] == "minutes" else ""}


work("S13-07a", "Q = I × t\n{Q} = I × {t}\nI = {Qn} ÷ {ts}\nI = {ans} A", _s13_07)
work("S13-07b", "The time must be in seconds.\nt = {t} × 60\nt = {ts} s\nQ = I × t\n{Q} = I × {ts}\nI = {Q} ÷ {ts}\nI = {ans} A", _s13_07)
work("S13-07c", "{conv}\nQ = I × t\n{Q} = I × {ts}\nI = {Q} ÷ {ts}\nI = {Ia} A\nThere are 1000 mA in 1 A.\nI = {Ia} × 1000\nI = {ans} mA", _s13_07)

v = []
for I, Iu, Q, th, mins in [(4, "A", 120, "a heater", 0), (0.5, "A", 60, "a lamp", 0), (2, "A", 90, "a motor", 0), (5, "A", 200, "a toaster", 0), (0.4, "A", 36, "a lamp", 0),
                           (200, "mA", 6, "a torch lamp", 0), (250, "mA", 15, "a small motor", 0), (30, "mA", 0.9, "an LED", 0), (80, "mA", 12, "a radio", 0), (150, "mA", 4.5, "a buzzer", 0),
                           (2, "A", 720, "a fan", 1), (1.5, "A", 1800, "a lamp", 1), (0.5, "A", 900, "a laptop charger", 1), (4, "A", 3600, "a heater", 1), (0.8, "A", 2400, "a television", 1)]:
    amps = I / 1000 if Iu == "mA" else I
    secs = Q / amps
    v.append({"I": I, "Iu": Iu, "Q": Q, "thing": th, "gw": " Give your answer in minutes." if mins else "", "u": "minutes" if mins else "s",
              "answer": r6(secs / 60 if mins else secs)})
numeric("S13-08", "P2.15", 2, "A current of {I} {Iu} flows through {thing}. How long does it take for {Q} C of charge to flow?{gw}", "{u}", v,
        "Q = I × t, with the current in amperes: substitute, then divide the charge by the current. The answer is in seconds; divide by 60 for minutes.",
        ["charge", "current"], wrong_from=["Q*I", "I/Q", "Q/I", "Q/I*1000", "Q/I*60"])
split("S13-08", lambda v: 2 if v["u"] == "minutes" else 1 if v["Iu"] == "mA" else 0,
      notes=("amperes", "milliamperes", "answer in minutes"), levels=(2, 2, 3))


def _s13_08(v):
    amps = v["I"] / 1000 if v["Iu"] == "mA" else v["I"]
    return {"Ia": g(amps), "Qn": v["Q"], "In": v["I"], "ts": g(v["Q"] / amps), "ans": g(v["answer"])}


work("S13-08a", "Q = I × t\n{Q} = {I} × t\nt = {Qn} ÷ {In}\nt = {ans} s", _s13_08)
work("S13-08b", "Change mA to A first.\nI = {I} ÷ 1000\nI = {Ia} A\nQ = I × t\n{Q} = {Ia} × t\nt = {Q} ÷ {Ia}\nt = {ans} s", _s13_08)
work("S13-08c", "Q = I × t\n{Q} = {I} × t\nt = {Qn} ÷ {In}\nt = {ts} s\nThere are 60 s in 1 minute.\nt = {ts} ÷ 60\nt = {ans} minutes", _s13_08)

numeric("S13-09", "P2.15", 2, "A car's starter motor takes a current of {I} A for {t} s while the engine starts. Calculate the charge that flows through it. Give your answer in coulombs, with the unit.",
        {"ask": True, "accept": ["C", "coulomb", "coulombs"]},
        [{"I": I, "t": t, "answer": r6(I * t), "ans": g(I * t)} for I, t in [(150, 2), (120, 1.5), (200, 3), (180, 2.5), (160, 4), (250, 1.2)]],
        "Q = I × t\nQ = {I} × {t}\nQ = {ans} C\nCharge is measured in coulombs (C), not amperes.",
        ["charge", "coulomb"], wrong_from=["I/t", "t/I"])

spot("S13-10", "P2.15", 2, "A current of 0.4 A flows through a lamp for 5 minutes. A student calculates the charge that flows.",
     ["Q = I × t", "= 0.4 A × 5 s", "= 2 C"], 1,
     [o("= 0.4 A × 300 s", True),
      o("= 0.4 A × 18 000 s", why="That treats 5 as hours (5 × 3600). Five minutes is 5 × 60 = 300 s."),
      o("= 0.4 A ÷ 300 s", why="Charge = current × time, so multiply. The time in seconds is right."),
      o("= 0.4 A ÷ 18 000 s", why="Two slips: charge = current × time, so multiply, and five minutes is 300 s (5 × 60), not 5 × 3600.")],
     "Time must be in seconds.\nt = 5 × 60\nt = 300 s\nQ = I × t\nQ = 0.4 × 300\nQ = 120 C", ["charge", "time"], carried=[2])

spot("S13-11", "P2.15", 2, "A charge of 30 C flows through a lamp. The current is 0.5 A. A student works out how long this takes.",
     ["Q = I × t", "30 = 0.5 × t", "t = 30 × 0.5", "t = 15 s"], 2,
     [o("t = 30 ÷ 0.5", True),
      o("t = 0.5 ÷ 30", why="That is upside down. Divide both sides of 30 = 0.5 × t by 0.5, which gives 30 ÷ 0.5."),
      o("t = 30 − 0.5", why="0.5 × t is a multiplication, so undo it by dividing, not subtracting: t = 30 ÷ 0.5."),
      o("t = 1 ÷ (30 × 0.5)", why="Divide both sides of 30 = 0.5 × t by 0.5, the number multiplying t, which gives 30 ÷ 0.5.")],
     "Put the numbers in first, then rearrange.\nQ = I × t\n30 = 0.5 × t\nt = 30 ÷ 0.5\nt = 60 s\nA sense check: a small current takes a long time to move a lot of charge.",
     ["charge", "current", "rearranging"], carried=[3])

twotier("S13-12", "P2.15", 2, "Two chargers are used in turn to put the same amount of charge into a phone battery. Charger X gives a current of 2 A. Charger Y gives a current of 1 A.",
        "Which charger takes less time?",
        [o("Charger X", True), o("Charger Y", why="Charger Y moves only 1 C each second, so it takes twice as long."),
         o("Both take the same time", why="The total charge is the same, but charger X moves it twice as fast.")],
        "Why?",
        [o("It moves more charge each second, so the same total takes less time.", True, sup="Charger X"),
         o("Its bigger current makes extra charge, so less time is needed.", why="A current doesn't make charge: it moves charge that is already there. X moves more of it each second.", sup="Charger X"),
         o("With a smaller current, less of the charge is used up on the way.", why="Charge is never used up. A smaller current just moves the charge more slowly.", sup="Charger Y"),
         o("The same total charge is needed, so the time must be the same.", why="Q = I × t, so for the same charge a bigger current gives a shorter time.", sup="Both take the same time")],
        "Q = I × t: for the same charge, doubling the current halves the time.", ["charge", "current"])

# ---------------- P2.16 current in metals is a flow of electrons ----------------
typed("S13-13", "P2.16", 1, "Current in a metal wire is a flow of charged particles. What are these particles called?", "One or two words",
      ["electrons", "electron", "free electrons", "free electron", "delocalised electrons", "delocalized electrons", "negative electrons",
       "negatively charged electrons", "electrons free to move", "moving electrons", "conduction electrons", "conduction electron", "delocalised electron", "delocalized electron", "mobile electrons", "mobile electron"],
      ["protons", "proton", "ions", "positive ions", "metal ions", "neutrons", "atoms", "positive charges", "charge", "current", "electricity", "positive electrons", "nuclei"],
      ["Electrons", "electron", "free electrons", "elecrtons", "electons", "negative electrons", "delocalised electrons", "Electrons."],
      ["protons", "ions", "positive ions", "neutrons", "atoms", "charge", "positive electrons"],
      "In a metal, the current is a flow of free electrons, which carry negative charge. The metal ions stay in place.",
      ["electron", "current"],
      rw={"protons": "Protons are in the nuclei of the metal atoms and stay put. The moving particles are electrons.",
          "proton": "Protons are in the nuclei of the metal atoms and stay put. The moving particles are electrons.",
          "ions": "In a metal the ions stay in fixed places. Free electrons move between them.",
          "positive ions": "Positive ions stay in fixed places in a metal. Negative electrons move between them.",
          "metal ions": "The metal ions stay in fixed places. Free electrons move between them.",
          "neutrons": "Neutrons have no charge, so they can't carry a current. The moving particles are electrons.",
          "atoms": "Whole atoms don't move along the wire. Free electrons move between the metal ions.",
          "positive charges": "No positive charge moves in a metal wire. The moving particles are negative electrons.",
          "charge": "Charge is what flows. The question asks which particles carry it: electrons.",
          "current": "The question asks which particles make up the current: electrons.",
          "electricity": "Name the particles that move: electrons.",
          "positive electrons": "Electrons are negative. The moving particles are (negative) electrons.",
          "nuclei": "The nuclei stay in place. Electrons move."},
      not_with=["S13-14", "S13-15", "S13-16", "S13-17"])

cols("S13-14", "P2.16", 1, "Describe the particles that move to make a current in a copper wire. Choose one answer in each column.",
     [("The particles", [o("Electrons", True), o("Protons", why="Protons are held in the nuclei of the copper atoms. Free electrons move."),
                         o("Positive ions", why="The copper ions stay in fixed places. Free electrons move between them."),
                         o("Neutrons", why="Neutrons have no charge and are held in the nuclei.")]),
      ("Their charge", [o("Negative", True), o("Positive", why="Electrons carry negative charge. Examiners reject any answer where positive charge moves in a metal."),
                        o("No charge", why="Uncharged particles couldn't make a current. Electrons are negative.")])],
     "Current in a metal is a flow of negatively charged electrons.", ["electron", "current"], not_with=["S13-15", "S13-16"])

twotier("S13-15", "P2.16", 2, "A wire connects the two terminals of a battery through a lamp.",
        "Which terminal do the electrons in the wire move towards?",
        [o("The positive terminal", True), o("The negative terminal", why="Electrons are negative, so they are pushed away from the negative terminal and pulled towards the positive one."),
         o("Neither: the electrons stay still", why="The electrons do move: their flow is the current.")],
        "Why?",
        [o("Electrons are negative, so they are attracted to the positive terminal.", True, sup="The positive terminal"),
         o("Current goes from positive to negative, and the electrons are the current.", why="The arrow from + to − is the conventional direction. Electrons are negative and move the other way.", sup="The negative terminal"),
         o("The negative terminal is at a lower voltage, so charges flow down to it.", why="Electrons are negative, so they move towards the positive terminal. The direction from + to − is the conventional current, not the electron flow.", sup="The negative terminal"),
         o("Only energy moves round the circuit, not the particles themselves.", why="Charged particles really do move: in a metal the current is a flow of electrons.", sup="Neither: the electrons stay still")],
        "Electrons are negative: they move away from the negative terminal, round the circuit, to the positive terminal.",
        ["electron", "current"])

multi("S13-16", "P2.16", 2, "Which statements about the current in a copper wire are true? Choose all that apply.",
      [o("Electrons move along the wire.", True),
       o("The moving particles carry negative charge.", True),
       o("The moving particles are free to drift between the metal ions.", True),
       o("Positive ions move along the wire.", why="The copper ions stay in fixed places. Only free electrons move."),
       o("The battery creates the electrons that move.", why="The electrons are already in the wire. The battery pushes them round; it doesn't make them."),
       o("Protons move away from the positive terminal.", why="Protons are held in the nuclei. No positive charge moves in a metal wire.")],
      "In a metal, free electrons (negative) drift between fixed positive ions. The electrons are already in the wire; the battery just makes them flow.",
      ["electron", "current"], not_with=["S13-17"])

mcq("S13-17", "P2.16", 2, "Why can a copper wire carry an electric current?",
    [o("It has electrons that are free to move.", True),
     o("It has ions that are free to move.", why="In a solid metal the ions are held in place. The current is carried by electrons that are free to move."),
     o("It has electrons that are held in place.", why="Charges that can't move can't make a current. Metals have electrons that are free to move."),
     o("It has ions that are held in place.", why="The ions are held in place, but they don't carry the current. Free electrons do.")],
    "Metals conduct because some of their electrons are free to move through the metal. Their flow is the current.",
    ["electron", "conductor"])

# ---------------- P2.6 a.c. and d.c. ----------------
cols("S13-18", "P2.6", 1, "Describe the current from each supply. Choose one answer in each column.",
     [("A torch battery", [o("Flows in one direction only", True), o("Keeps changing direction", why="A battery gives direct current (d.c.): it flows one way only."),
                           o("Keeps stopping and starting, always one way", why="A battery gives a steady direct current (d.c.): it flows one way, without stopping and starting.")]),
      ("The mains socket", [o("Keeps changing direction", True), o("Flows in one direction only", why="Mains is alternating current (a.c.): it keeps changing direction."),
                            o("Keeps stopping and starting, always one way", why="A current that always flows one way is d.c. Mains is a.c.: it keeps changing direction.")])],
     "Cells and batteries give direct current (d.c.), which flows one way only. Mains is alternating current (a.c.), which keeps changing direction.",
     ["a.c.", "d.c.", "alternating current", "direct current"])

typed("S13-19", "P2.6", 1, "What type of current does the mains supply in a house provide? Give its name or its abbreviation.", "One to three words",
      ["alternating current", "alternating", "a.c.", "ac", "a.c. current", "ac current", "alternating current (a.c.)", "alternate current", "alternating current ac",
       "ac alternating current", "alternating electric current", "a/c", "230 v a.c.", "230 v ac", "230 v alternating current", "ac mains", "a.c. mains",
       "mains a.c.", "a.c. supply", "ac supply", "alternating current supply", "alternating supply"],
      ["alternative current", "alternative", "direct current", "direct", "d.c.", "dc", "static", "static electricity", "mains", "live", "electricity", "direct current (d.c.)"],
      ["alternating current", "AC", "a.c.", "Alternating", "alternatng current", "a.c", "alternating current (a.c.)", "ac current", "Alternating current.", "a/c", "230 V a.c.", "230 V AC", "AC mains", "a.c. supply"],
      ["alternative current", "direct current", "DC", "d.c.", "static", "mains"],
      "Mains electricity is alternating current (a.c.): it keeps changing direction. Cells and batteries give direct current (d.c.).",
      ["a.c.", "alternating current"],
      rw={"alternative current": "Close, but the name is alternating current: it keeps changing direction.", "direct current": "Direct current (d.c.) comes from cells and batteries. Mains is alternating current (a.c.).",
          "direct": "Direct current (d.c.) comes from cells and batteries. Mains is alternating current (a.c.).",
          "d.c.": "d.c. comes from cells and batteries. Mains is a.c. (alternating current).",
          "dc": "d.c. comes from cells and batteries. Mains is a.c. (alternating current).",
          "direct current (d.c.)": "Direct current (d.c.) comes from cells and batteries. Mains is alternating current (a.c.).",
          "static": "Static electricity is a build-up of electric charge. The mains supplies alternating current (a.c.).",
          "static electricity": "Static electricity is a build-up of electric charge. The mains supplies alternating current (a.c.).",
          "mains": "The question asks what type of current the mains gives: alternating current (a.c.).",
          "live": "Live is one of the wires. The type of current is alternating current (a.c.).",
          "electricity": "Name the type of current: alternating current (a.c.)."},
      not_with=["S13-18"])

multi("S13-20", "P2.6", 1, "Which of these supply direct current (d.c.)? Choose all that apply.",
      [o("A single 1.5 V cell", True), o("A solar cell", True), o("A phone power bank", True),
       o("The mains socket in a classroom wall", why="Mains sockets are connected to the mains, which is alternating current (a.c.)."),
       o("A power station generator", why="Power station generators produce alternating current (a.c.): that is what reaches the mains."),
       o("The mains supply to a kettle", why="Mains is alternating current (a.c.), whatever it powers.")],
      "Cells and batteries, including solar cells and the battery inside a power bank, supply d.c. Mains sockets, and the power station generators that feed the mains, supply a.c.", ["d.c.", "direct current", "a.c."], not_with=["S13-18", "S13-64"])

twotier("S13-21", "P2.6", 2, "A student records how the current from two supplies changes with time. For supply P the graph is a horizontal straight line above the time axis. For supply Q it is a smooth wave that goes above and below the time axis and repeats.",
        "Which supply gives alternating current?",
        [o("Supply Q", True), o("Supply P", why="A steady line on one side of the axis is a current that flows one way all the time: direct current."),
         o("Both supplies", why="P's current never goes below the axis, so it never changes direction."), o("Neither supply", why="Q's current goes below the axis, so it changes direction.")],
        "Which feature of the graph shows this?",
        [o("Its current changes sign, so its direction keeps reversing.", True, sup="Supply Q"),
         o("Its current keeps changing size, so it must be changing direction.", why="A current can change size and still flow one way. The evidence for a.c. is the current changing sign: it reverses.", sup="Supply Q"),
         o("Its current never falls to zero, so it flows all the time.", why="A steady current flowing one way is direct current. Look for a current that changes sign.", sup="Supply P"),
         o("Both currents are above zero at some point, so both are a.c.", why="A positive current alone doesn't show a.c. The current must keep changing sign, and only Q's does.", sup="Both supplies")],
        "On a graph of current against time, a.c. goes above and below the axis (positive then negative): it keeps reversing direction. d.c. stays on one side.",
        ["a.c.", "d.c.", "alternating current"])

mcq("S13-22", "P2.6", 3, "A kettle is switched on and heating water using the mains supply. What happens to the free electrons in its wires?",
    [o("They move back and forth, changing direction many times a second.", True),
     o("They move steadily in one direction, many times faster than in a torch.", why="Flowing one way is direct current. Mains is a.c., so the electrons keep reversing direction."),
     o("They move in one direction, in short bursts many times a second.", why="Mains current changes direction, not just size. The electrons move back and forth."),
     o("They stay still, while the energy alone flows through the wires.", why="The electrons do move: that is the current. With a.c. they move back and forth.")],
    "Mains is alternating current: the electrons in the wires move back and forth, reversing direction many times each second.",
    ["a.c.", "electron", "alternating current"])

spot("S13-23", "P2.6", 2, "A student compares two supplies.",
     ["A battery supplies direct current (d.c.).", "In d.c. the current flows in one direction only.", "The mains supplies alternating current (a.c.).",
      "In mains a.c. the current changes size many times each second, always one way."], 3,
     [o("In mains a.c. the current keeps changing direction, many times each second.", True),
      o("In mains a.c. the current changes direction once every second.", why="Changing direction is right, but mains current reverses many times every second, not once."),
      o("In mains a.c. the current changes size once every second, always one way.", why="A current that always flows one way is d.c., however often its size changes. Alternating current changes direction."),
      o("In mains a.c. the current keeps stopping and starting, many times each second, always one way.", why="A current that stops and starts but always flows one way is still not a.c. Alternating current changes direction.")],
     "Alternating current keeps reversing: it changes direction many times every second. Examiners want 'keeps changing direction' for a.c. and 'one direction only' for d.c.", ["a.c.", "alternating current"],
     not_with=["S13-18", "S13-19", "S13-20", "S13-64"])

# =====================================================================
# S14 Voltage and energy (P2.20 voltage = energy per unit charge, 1 V = 1 J/C; P2.21 E = Q V)
# =====================================================================

# ---------------- P2.20 ----------------
mcq("S14-01", "P2.20", 1, "Which of these is the definition of voltage?",
    [o("Energy transferred per unit charge", True),
     o("Energy transferred per unit time", why="Energy per second is power. Voltage is energy transferred per unit charge (per coulomb)."),
     o("Charge passed per unit time", why="Charge per second is current. Voltage is energy transferred per unit charge."),
     o("Charge passed per unit energy", why="That is upside down. Voltage is energy transferred per unit charge: joules per coulomb.")],
    "Voltage is the energy transferred per unit charge passed. Its unit, the volt, is a joule per coulomb.",
    ["voltage", "energy transferred per unit charge"], not_with=["S14-02", "S14-03", "S14-05", "S14-09", "S14-62"])

typed("S14-02", "P2.20", 1, "Complete the sentence. One volt is one ________ per coulomb.", "One word",
      ["joule", "joules", "J", "joule of energy", "joules of energy", "J of energy"],
      ["watt", "watts", "amp", "amps", "ampere", "coulomb", "ohm", "newton", "volt", "energy", "second"],
      ["joule", "Joules", "J", "jule", "joule of energy"],
      ["watt", "amp", "newton", "coulomb", "energy", "ohm"],
      "1 V = 1 J/C: one joule of energy is transferred by each coulomb of charge.",
      ["volt", "joule", "coulomb"],
      rw={"watt": "A watt is a joule per second (power). A volt is a joule per coulomb.",
          "watts": "A watt is a joule per second (power). A volt is a joule per coulomb.",
          "amp": "An amp is a coulomb per second. A volt is a joule per coulomb.",
          "amps": "An amp is a coulomb per second. A volt is a joule per coulomb.",
          "ampere": "An ampere is a coulomb per second. A volt is a joule per coulomb.",
          "coulomb": "A coulomb per coulomb is just a number. A volt is a joule (of energy) per coulomb.",
          "ohm": "An ohm is a volt per amp. A volt is a joule per coulomb.",
          "newton": "The newton is a unit of force. A volt is a joule per coulomb.",
          "volt": "The question asks what a volt is made from: a joule per coulomb.",
          "energy": "Give the unit of energy: one volt is one joule per coulomb.",
          "second": "Per second would be about time. A volt is a joule per coulomb."},
      not_with=["S14-05", "S14-01", "S14-03", "S14-09", "S14-62"])

typed("S14-03", "P2.20", 2, "Complete the definition. Voltage is the energy transferred per unit ________ passed.", "One word",
      ["charge", "charges", "electric charge", "coulomb", "coulombs", "coulomb of charge", "charge passed", "unit of charge", "quantity of charge",
       "amount of charge", "coulomb (c)", "electric charge passed", "coulombs passed", "coulomb passed"],
      ["time", "second", "current", "electron", "electrons", "resistance", "power", "volt", "joule", "energy", "amp", "ampere"],
      ["charge", "Charge", "coulomb", "chrage", "electric charge", "charge passed", "unit of charge", "quantity of charge", "amount of charge", "coulombs passed", "coulomb passed"],
      ["time", "current", "electron", "electrons", "second", "energy"],
      "Voltage is the energy transferred per unit charge: per coulomb. That is why 1 V = 1 J/C.",
      ["voltage", "energy transferred per unit charge"],
      rw={"time": "Energy per unit time is power. Voltage is energy per unit charge.",
          "second": "Energy per second is power. Voltage is energy per unit charge (per coulomb).",
          "current": "Voltage is per unit of charge (per coulomb), not per amp.",
          "electron": "Voltage is per unit charge, one coulomb, not per electron.",
          "electrons": "Voltage is per unit charge, one coulomb, not per electron.",
          "resistance": "Voltage is energy per unit charge, not per unit resistance.",
          "power": "Voltage is energy per unit charge, not per unit power.",
          "volt": "The volt is the unit of voltage itself. Voltage is energy per unit charge.",
          "joule": "The joule is the unit of energy. Voltage is energy per unit charge.",
          "energy": "Energy is already in the sentence. Voltage is energy per unit charge.",
          "amp": "Voltage is per unit of charge (per coulomb), not per amp.",
          "ampere": "Voltage is per unit of charge (per coulomb), not per ampere."},
      not_with=["S14-01", "S14-62", "S14-02", "S14-05", "S14-09"])

mcq("S14-04", "P2.20", 2, "A battery is labelled 12 V. What does this tell you?",
    [o("12 J of energy is given to each coulomb.", True),
     o("12 J of energy is given out in each second.", why="Energy each second is power, which depends on the current too. 12 V means 12 J for each coulomb."),
     o("12 C of charge flows out in each second.", why="Charge each second is current, which depends on the circuit. 12 V means 12 J for each coulomb."),
     o("12 J of energy is given to each electron.", why="An electron carries a tiny charge, much less than a coulomb. 12 V means 12 J for each coulomb."),
     o("12 J of energy is given to each amp.", why="Voltage is energy per coulomb of charge, not per amp of current.")],
    "Voltage is energy transferred per unit charge, so 12 V means 12 J for every coulomb that passes.",
    ["voltage", "joule", "coulomb"], not_with=["S14-01", "S14-02", "S14-03", "S14-05", "S14-09", "S14-06", "S14-07"])

mcq("S14-05", "P2.20", 1, "Which of these is the same as 1 volt?",
    [o("1 joule per coulomb", True),
     o("1 coulomb per joule", why="That is upside down. Voltage is energy per charge: joules per coulomb."),
     o("1 joule per second", why="A joule per second is a watt (power)."),
     o("1 coulomb per second", why="A coulomb per second is an ampere (current).")],
    "1 V = 1 J/C.\nCompare: 1 A is 1 C/s and 1 W is 1 J/s.", ["volt", "joule", "coulomb"], not_with=["S14-01", "S14-02", "S14-03", "S14-09", "S14-62"])

twotier("S14-06", "P2.20", 2, "Lamp A and lamp B are in series with a battery, so the same current passes through each. The voltage across lamp A is 2 V. The voltage across lamp B is 4 V.",
        "Which lamp transfers more energy for each coulomb of charge that passes through it?",
        [o("Lamp B", True), o("Lamp A", why="Lamp A has the smaller voltage, so less energy is transferred per coulomb (2 J)."),
         o("Both transfer the same", why="The current is the same, but the voltages differ, so the energy per coulomb differs.")],
        "Why?",
        [o("Its voltage is bigger, and a volt is a joule per coulomb.", True, sup="Lamp B"),
         o("Its larger voltage pushes more coulombs through it each second.", why="The lamps are in series, so the same charge passes through each every second.", sup="Lamp B"),
         o("Its voltage is smaller, so each coulomb transfers more there.", why="A smaller voltage means less energy per coulomb. Lamp A transfers 2 J per coulomb, lamp B 4 J.", sup="Lamp A"),
         o("The current is the same, so the energy per coulomb is the same.", why="The same current means the same charge each second, but the energy per coulomb is the voltage.", sup="Both transfer the same")],
        "Voltage = energy per coulomb, so each coulomb transfers 4 J in lamp B and 2 J in lamp A.",
        ["voltage", "energy transferred per unit charge"], not_with=["S14-01", "S14-02", "S14-03", "S14-05", "S14-09", "S14-62", "S14-04", "S14-07"])

spot("S14-07", "P2.20", 2, "A student explains what the voltage across a lamp means.",
     ["The lamp is connected to a battery.", "The voltage across the lamp is 6 V.",
      "This means 6 J of energy is transferred in the lamp each second.", "The charge is not used up in the lamp."], 2,
     [o("This means 6 J of energy is transferred in the lamp by each coulomb.", True),
      o("This means 6 C of charge passes through the lamp each second.", why="Charge per second is the current. Voltage is energy per coulomb."),
      o("This means 6 J of energy is transferred in the lamp by each electron.", why="Voltage is per coulomb, not per electron. One electron carries far less than a coulomb."),
      o("This means 6 J of energy is transferred in the lamp by each amp.", why="Voltage is per coulomb of charge, not per amp of current.")],
     "Voltage is energy transferred per unit charge: 6 V means 6 J for each coulomb. Energy per second is power.",
     ["voltage", "energy transferred per unit charge"], not_with=["S14-01", "S14-02", "S14-03", "S14-05", "S14-09", "S14-04", "S14-06"])

mcq("S14-08", "P2.20", 3, "In a working series circuit, a voltmeter is connected across one of the copper connecting wires. It reads almost 0 V. What does this show?",
    [o("Each coulomb transfers very little energy in the wire.", True),
     o("Hardly any charge flows through the wire each second.", why="The wire carries the same current as the rest of the series circuit. 0 V means almost no energy is transferred per coulomb."),
     o("The charges in the wire carry no energy at all.", why="The charges still carry energy on to the other components. They just transfer almost none in the wire."),
     o("The wire has stopped the charge from flowing.", why="The circuit is working, so charge is flowing. 0 V means almost no energy is transferred per coulomb in the wire.")],
    "Voltage is energy transferred per unit charge. A connecting wire has a tiny voltage across it because each coulomb transfers almost no energy there.",
    ["voltage", "energy transferred per unit charge"])

typed("S14-09", "P2.20", 1, "What is the name of the unit equal to one joule per coulomb?", "One word",
      ["volt", "volts", "V", "volt (V)", "volts (V)", "V (volt)", "V (volts)", "the volt"],
      ["watt", "watts", "ampere", "amp", "amps", "ohm", "ohms", "coulomb", "joule", "voltage", "potential difference", "bolt", "bolts"],
      ["volt", "Volts", "V", "vlot", "volt (V)", "volts (V)", "V (volt)"],
      ["watt", "amp", "ohm", "voltage", "joule", "bolt"],
      "One joule per coulomb is one volt (V).", ["volt", "joule", "coulomb"],
      rw={"watt": "A watt is a joule per second.", "watts": "A watt is a joule per second.",
          "ampere": "An ampere is a coulomb per second.", "amp": "An amp is a coulomb per second.", "amps": "An amp is a coulomb per second.",
          "ohm": "An ohm is a volt per amp.", "ohms": "An ohm is a volt per amp.",
          "coulomb": "The coulomb is the unit of charge.", "joule": "The joule is the unit of energy.",
          "voltage": "Voltage is the quantity. The question asks for its unit: the volt.",
          "potential difference": "That is another name for the quantity. Its unit is the volt.",
          "bolt": "Check the spelling: the unit is the volt (V).", "bolts": "Check the spelling: the unit is the volt (V)."},
      not_with=["S14-02", "S14-05", "S14-01", "S14-03", "S14-62"])

cols("S14-10", "P2.20", 2, "Charge flows through a lamp and the lamp lights. Choose one answer in each column.",
     [("The charge", [o("Flows on round the circuit", True), o("Is used up as it passes through the lamp", why="Charge is never used up: the same charge flows on round the circuit."),
                      o("Builds up and is stored in the lamp", why="Charge doesn't build up in the lamp: it flows on round the circuit.")]),
      ("The energy it carries", [o("Is transferred to the surroundings by the lamp", True),
                                 o("Is stored in the lamp until it is switched off", why="The lamp transfers energy to the surroundings while it is on. Only a little goes into warming the lamp itself."),
                                 o("Is used up along with the charge", why="Neither is used up. The charge flows on round the circuit; the energy is transferred to the surroundings as light and heat.")])],
     "Charge flows all the way round and isn't used up. Each coulomb transfers energy in the lamp, which passes it to the surroundings as light and heat: the voltage across the lamp tells you how much per coulomb.",
     ["voltage", "charge", "energy"])

# ---------------- P2.21 energy = charge × voltage ----------------
v = []
for Q, Qu, V, Vu, th, kj in [(5, "C", 12, "V", "a car lamp", 0), (20, "C", 6, "V", "a motor", 0), (15, "C", 9, "V", "a buzzer", 0), (40, "C", 3, "V", "a torch lamp", 0), (8, "C", 230, "V", "a mains lamp", 0),
                             (0.6, "C", 9, "V", "a radio", 0), (0.5, "C", 230, "V", "a mains lamp", 0), (1.8, "C", 4.5, "V", "a toy motor", 0),
                             (20, "C", 230, "V", "a kettle", 1), (150, "C", 12, "V", "a car headlamp", 1), (600, "C", 12, "V", "a car heater", 1), (40, "C", 230, "V", "a hairdryer", 1), (250, "C", 6, "V", "a motor", 1),
                             (300, "mC", 12, "V", "a car headlamp", 0), (250, "mC", 230, "V", "a mains lamp", 0), (0.02, "C", 2, "kV", "a neon sign", 0), (0.004, "C", 5, "kV", "an electric fence", 0), (40, "mC", 9, "V", "a buzzer", 0)]:
    q = Q / 1000 if Qu == "mC" else Q
    vv = V * 1000 if Vu == "kV" else V
    v.append({"Q": Q, "Qu": Qu, "V": V, "Vu": Vu, "thing": th, "gw": " Give your answer in kJ." if kj else "", "u": "kJ" if kj else "J",
              "answer": r6(q * vv / 1000 if kj else q * vv)})
numeric("S14-11", "P2.21", 1, "A charge of {Q} {Qu} passes through {thing}. The voltage across it is {V} {Vu}. How much energy is transferred?{gw}", "{u}", v,
        "Energy transferred = charge × voltage, with charge in coulombs and voltage in volts (1 kV is 1000 V, 1 mC is 0.001 C).",
        ["energy", "charge", "voltage"], wrong_from=["Q/V", "V/Q", "Q*V", "Q*V*1000", "Q*V/1000"])
split("S14-11", lambda v: 2 if v["Qu"] == "mC" or v["Vu"] == "kV" else 1 if v["u"] == "kJ" else 0,
      notes=("charge in C, voltage in V", "answer in kJ", "kV or mC"))


def _s14_11(v):
    q = v["Q"] / 1000 if v["Qu"] == "mC" else v["Q"]
    vv = v["V"] * 1000 if v["Vu"] == "kV" else v["V"]
    conv = ([f"{v['Q']} mC is {g(q)} C"] if v["Qu"] == "mC" else []) + ([f"{v['V']} kV is {g(vv)} V"] if v["Vu"] == "kV" else [])
    return {"Qc": g(q), "Vv": g(vv), "EJ": g(q * vv), "ans": g(v["answer"]), "conv": "Use coulombs and volts: " + " and ".join(conv) + "."}


work("S14-11a", "E = Q × V\nE = {Q} × {V}\nE = {ans} J", _s14_11)
work("S14-11b", "E = Q × V\nE = {Q} × {V}\nE = {EJ} J\nThere are 1000 J in 1 kJ.\nE = {EJ} ÷ 1000\nE = {ans} kJ", _s14_11)
work("S14-11c", "{conv}\nE = Q × V\nE = {Qc} × {Vv}\nE = {ans} J", _s14_11)

v = []
for E, Eu, V, Vu, th in [(60, "J", 12, "V", "a car lamp"), (90, "J", 6, "V", "a motor"), (36, "J", 9, "V", "a buzzer"), (150, "J", 3, "V", "a torch"), (4600, "J", 230, "V", "a mains lamp"),
                         (24, "J", 1.5, "V", "a torch lamp"), (9, "J", 4.5, "V", "a toy motor"), (11.1, "J", 3.7, "V", "a phone speaker"), (18, "J", 1.2, "V", "a bicycle lamp"), (0.9, "J", 1.5, "V", "an LED"),
                         (2.4, "kJ", 12, "V", "a car heater"), (69, "kJ", 230, "V", "a kettle"), (15, "J", 3, "kV", "a neon sign"), (1.5, "kJ", 6, "V", "a motor"), (0.36, "kJ", 9, "V", "a radio")]:
    e = E * 1000 if Eu == "kJ" else E
    vv = V * 1000 if Vu == "kV" else V
    v.append({"E": E, "Eu": Eu, "V": V, "Vu": Vu, "thing": th, "answer": r6(e / vv)})
numeric("S14-12", "P2.21", 2, "When {E} {Eu} of energy is transferred in {thing}, the voltage across it is {V} {Vu}. How much charge passes through it?", "C", v,
        "E = Q × V, with energy in joules and voltage in volts: substitute, then divide the energy by the voltage.",
        ["charge", "energy", "voltage"], wrong_from=["E*V", "V/E", "E/V", "E/V*1000", "E/V/1000"])
split("S14-12", lambda v: 2 if v["Eu"] == "kJ" or v["Vu"] == "kV" else 0 if float(v["E"]).is_integer() and float(v["V"]).is_integer() else 1,
      notes=("whole numbers", "decimals", "kJ or kV"))


def _s14_12(v):
    e = v["E"] * 1000 if v["Eu"] == "kJ" else v["E"]
    vv = v["V"] * 1000 if v["Vu"] == "kV" else v["V"]
    conv = ([f"{v['E']} kJ is {g(e)} J"] if v["Eu"] == "kJ" else []) + ([f"{v['V']} kV is {g(vv)} V"] if v["Vu"] == "kV" else [])
    return {"En": v["E"], "Vn": v["V"], "Ej": g(e), "Vv": g(vv), "ans": g(v["answer"]), "conv": "Use joules and volts: " + " and ".join(conv) + "."}


work("S14-12a S14-12b", "E = Q × V\n{E} = Q × {V}\nQ = {En} ÷ {Vn}\nQ = {ans} C", _s14_12)
work("S14-12c", "{conv}\nE = Q × V\n{Ej} = Q × {Vv}\nQ = {Ej} ÷ {Vv}\nQ = {ans} C", _s14_12)

v = []
for E, Eu, Q, th in [(24, "J", 2, "a car lamp"), (90, "J", 10, "a motor"), (60, "J", 20, "a toy"), (460, "J", 2, "a mains lamp"), (15, "J", 10, "a torch lamp"),
                     (13.5, "J", 1.5, "a radio"), (3, "J", 0.25, "a car lamp"), (0.72, "J", 0.6, "a bicycle lamp"), (18.5, "J", 5, "a phone speaker"), (1.8, "J", 0.4, "a toy motor"),
                     (90, "mJ", 0.01, "a buzzer"), (2.3, "kJ", 10, "a mains heater"), (36, "mJ", 0.003, "a car warning lamp"), (4.5, "mJ", 0.003, "a calculator"), (2.4, "kJ", 200, "a car heater")]:
    e = E * 1000 if Eu == "kJ" else E / 1000 if Eu == "mJ" else E
    v.append({"E": E, "Eu": Eu, "Q": Q, "thing": th, "answer": r6(e / Q)})
numeric("S14-13", "P2.21", 2, "When {Q} C of charge passes through {thing}, {E} {Eu} of energy is transferred. What is the voltage across it?", "V", v,
        "Change the energy to joules first (1 kJ is 1000 J, 1 mJ is 0.001 J). Then E = Q × V: substitute the energy and the charge, and divide the energy by the charge.",
        ["voltage", "energy", "charge"], wrong_from=["Q/E", "E*Q", "E/Q", "E/Q*1000", "E/Q/1000"])
split("S14-13", lambda v: 2 if v["Eu"] != "J" else 0 if float(v["E"]).is_integer() and float(v["Q"]).is_integer() else 1,
      notes=("whole numbers", "decimals", "kJ or mJ"))


def _s14_13(v):
    e = v["E"] * 1000 if v["Eu"] == "kJ" else v["E"] / 1000 if v["Eu"] == "mJ" else v["E"]
    return {"En": v["E"], "Qn": v["Q"], "Ej": g(e), "ans": g(v["answer"])}


work("S14-13a S14-13b", "E = Q × V\n{E} = {Q} × V\nV = {En} ÷ {Qn}\nV = {ans} V", _s14_13)
work("S14-13c", "Change the energy to joules first: {E} {Eu} is {Ej} J.\nE = Q × V\n{Ej} = {Q} × V\nV = {Ej} ÷ {Q}\nV = {ans} V", _s14_13)

numeric("S14-14", "P2.21", 2, "A {V} V battery moves {Q} C of charge round a circuit. Calculate the energy it transfers. Give your answer in joules, with the unit.",
        {"ask": True, "accept": ["J", "joule", "joules"]},
        [{"V": V, "Q": Q, "answer": r6(V * Q), "ans": g(V * Q)} for V, Q in [(9, 30), (12, 45), (6, 150), (1.5, 20), (3.7, 100), (4.5, 8)]],
        "E = Q × V\nE = {Q} × {V}\nE = {ans} J\nEnergy is measured in joules (J).",
        ["energy", "joule"], wrong_from=["Q/V", "V/Q"])

spot("S14-15", "P2.21", 2, "Each pulse from an electric fence moves 0.0005 C of charge at a voltage of 8 kV. A student calculates the energy in each pulse.",
     ["E = Q × V", "= 0.0005 C × 8 V", "= 0.004 J"], 1,
     [o("= 0.0005 C × 8000 V", True),
      o("= 0.0005 C × 800 V", why="1 kV is 1000 V, so 8 kV is 8000 V, not 800 V."),
      o("= 0.0005 C ÷ 8000 V", why="Energy = charge × voltage, so multiply. The voltage in volts is right."),
      o("= 0.0005 C ÷ 800 V", why="Two slips: energy = charge × voltage, so multiply, and 8 kV is 8000 V, not 800 V.")],
     "Change kV to V first.\nV = 8 × 1000\nV = 8000 V\nE = Q × V\nE = 0.0005 × 8000\nE = 4 J", ["energy", "voltage"], carried=[2])

spot("S14-16", "P2.21", 2, "A motor transfers 360 J of energy when 30 C of charge passes through it. A student works out the voltage across it.",
     ["E = Q × V", "360 = 30 × V", "V = 30 ÷ 360", "V = 0.083 V"], 2,
     [o("V = 360 ÷ 30", True),
      o("V = 30 × 360", why="Dividing both sides of 360 = 30 × V by 30 gives 360 ÷ 30, not 30 × 360."),
      o("V = 360 − 30", why="30 × V is a multiplication, so undo it by dividing, not subtracting: V = 360 ÷ 30."),
      o("V = 1 ÷ (360 × 30)", why="Divide both sides of 360 = 30 × V by 30, the number multiplying V, which gives 360 ÷ 30.")],
     "Put the numbers in first, then rearrange.\nE = Q × V\n360 = 30 × V\nV = 360 ÷ 30\nV = 12 V\nCheck: each coulomb transfers 12 J.", ["voltage", "rearranging"], carried=[3])

v = []
for V, I, m in [(12, 2, 5), (6, 0.5, 4), (9, 0.3, 10), (3, 1.5, 2), (4.5, 0.4, 3), (12, 0.25, 8)]:
    v.append({"V": V, "I": I, "m": m, "answer": r6(I * m * 60 * V), "ts": g(m * 60), "Qc": g(I * m * 60), "ans": g(I * m * 60 * V)})
numeric("S14-17", "P2.21", 3, "A {V} V battery drives a current of {I} A through a motor for {m} minutes. Calculate the energy transferred. You can find the charge that flows first.", "J", v,
        "Find the charge first, with the time in seconds.\nt = {m} × 60\nt = {ts} s\nQ = I × t\nQ = {I} × {ts}\nQ = {Qc} C\nE = Q × V\nE = {Qc} × {V}\nE = {ans} J",
        ["energy", "charge"], wrong_from=["V*I*m", "I*m*60", "V*I", "I*m*60/V"])

v = []
for Q, E, Q2 in [(5, 60, 15), (2, 460, 5), (10, 90, 4), (4, 48, 6), (20, 180, 50), (3, 36, 8)]:
    v.append({"Q": Q, "E": E, "Q2": Q2, "answer": r6(E * Q2 / Q), "En": E, "Qn": Q, "Vc": g(E / Q), "ans": g(E * Q2 / Q)})
numeric("S14-18", "P2.21", 2, "When {Q} C of charge passes through a heater, {E} J of energy is transferred. How much energy is transferred when {Q2} C passes through it at the same voltage?", "J", v,
        "Find the voltage first.\nE = Q × V\n{E} = {Q} × V\nV = {En} ÷ {Qn}\nV = {Vc} V\nThe voltage stays the same, so put it in with the new charge.\nE = Q × V\nE = {Q2} × {Vc}\nE = {ans} J",
        ["energy", "charge", "voltage"], wrong_from=["E*Q2", "E/Q", "E+Q2", "E*Q/Q2"])

mcq("S14-19", "P2.21", 1, "A 12 V battery transfers 60 J of energy. A student works out the charge that flows. She writes E = Q × V, then 60 = Q × 12. What should the next line be?",
    [o("Q = 60 ÷ 12", True),
     o("Q = 60 × 12", why="Q is multiplied by 12, so divide both sides of 60 = Q × 12 by 12, which gives 60 ÷ 12."),
     o("Q = 12 ÷ 60", why="That is upside down. Dividing both sides of 60 = Q × 12 by 12 gives 60 ÷ 12."),
     o("Q = 60 − 12", why="Q × 12 is a multiplication, so undo it by dividing, not subtracting: Q = 60 ÷ 12.")],
    "Put the numbers in first, then divide both sides by 12.\nE = Q × V\n60 = Q × 12\nQ = 60 ÷ 12\nQ = 5 C", ["charge", "rearranging"], not_with=["S14-25", "S14-28", "S14-61"])

twotier("S14-20", "P2.21", 3, "A 6 V battery and a 12 V battery each transfer 360 J of energy to the components in their circuits.",
        "Which battery moves more charge round its circuit?",
        [o("The 6 V battery", True), o("The 12 V battery", why="The 12 V battery gives each coulomb 12 J, so only 30 C carry the 360 J."),
         o("Both move the same charge", why="E = Q × V, so the 6 V battery needs 60 C (360 ÷ 6) but the 12 V battery needs only 30 C (360 ÷ 12).")],
        "Why?",
        [o("Each coulomb carries less energy, so more coulombs are needed.", True, sup="The 6 V battery"),
         o("A bigger voltage pushes more charge round the circuit.", why="For the same energy, a bigger voltage needs less charge, because each coulomb carries more energy.", sup="The 12 V battery"),
         o("Its circuit has less resistance to push against, so more charge flows.", why="Nothing tells you the resistances. E = Q × V: for the same energy, a smaller voltage needs more coulombs.", sup="The 6 V battery"),
         o("The energy is the same, so the charge must be the same.", why="Energy = charge × voltage, so with a different voltage the charge is different.", sup="Both move the same charge")],
        "E = Q × V. The 6 V battery gives 6 J to each coulomb, so it needs 60 C to transfer 360 J; the 12 V battery needs only 30 C.",
        ["charge", "voltage", "energy"])

multi("S14-21", "P2.21", 2, "Which of these transfer 60 J of energy? Choose all that apply.",
      [o("5 C passing through a voltage of 12 V", True),
       o("20 C passing through a voltage of 3 V", True),
       o("0.5 C passing through a voltage of 120 V", True),
       o("120 C passing through a voltage of 2 V", why="120 ÷ 2 gives 60, but energy = charge × voltage, so multiply: 120 × 2 gives 240 J."),
       o("50 C passing through a voltage of 10 V", why="50 + 10 gives 60, but energy = charge × voltage, so multiply: 50 × 10 gives 500 J."),
       o("6 C passing through a voltage of 12 V", why="Energy = charge × voltage, so this gives 6 × 12, which is 72 J.")],
      "Energy transferred = charge × voltage. Multiply: 5 × 12, 20 × 3 and 0.5 × 120 all give 60 J.",
      ["energy", "charge", "voltage"])

# =====================================================================
# S15 Resistance and V = IR (P2.10 qualitative effect of resistance on current, P2.13 V = I R)
# =====================================================================

# ---------------- P2.10 ----------------
twotier("S15-01", "P2.10", 1, "A circuit has a battery and a resistor in series. The resistor is replaced with one of smaller resistance. The battery is not changed.",
        "What happens to the current?",
        [o("It increases", True), o("It decreases", why="A smaller resistance lets more charge through each second, so the current goes up."),
         o("It stays the same", why="The current depends on the resistance. With less resistance, the same voltage drives a bigger current.")],
        "Why?",
        [o("The same voltage drives more charge each second through a smaller resistance.", True, sup="It increases"),
         o("A smaller resistance uses up less of the current, so more is left.", why="Current is never used up. It is bigger because the whole circuit has less resistance.", sup="It increases"),
         o("The current is the same everywhere in a series circuit, so it can't change.", why="It is the same at every point, but its size depends on the total resistance. Less resistance, bigger current everywhere.", sup="It stays the same"),
         o("Current is directly proportional to resistance, so it gets smaller.", why="At a fixed voltage, current is inversely proportional to resistance: less resistance, more current.", sup="It decreases")],
        "For the same voltage, less resistance means more current. More resistance means less current.",
        ["resistance", "current"])

mcq("S15-02", "P2.10", 2, "A fixed resistor is connected to a constant-voltage supply with short leads. The leads are swapped for longer ones with a higher resistance. Why does less charge now pass through the resistor each second?",
    [o("The total resistance is higher, so the current is smaller.", True),
     o("The electrons have further to go, so they take longer to arrive.", why="Examiners reject this. The charge is already all round the circuit; the higher resistance makes the current smaller."),
     o("The longer leads use up more of the current before the resistor.", why="Current is never used up. The higher resistance makes the current smaller everywhere in the circuit."),
     o("The resistor's own resistance has gone up.", why="The resistor hasn't changed. The longer leads add resistance, so the total resistance is higher.")],
    "At a constant supply voltage, increasing the total resistance reduces the current everywhere in the series circuit.",
    ["resistance", "current"])

typed("S15-03", "P2.10", 1, "A student uses a battery and wants to change a lamp's brightness smoothly by turning a knob. Which component should be connected in series with the lamp?", "One or two words",
      ["variable resistor", "variable resistors", "rheostat", "potentiometer", "variable resistance", "a variable resistor", "adjustable resistor"],
      ["resistor", "fixed resistor", "thermistor", "ldr", "light dependent resistor", "ammeter", "voltmeter", "switch", "fuse", "diode", "battery", "cell", "lamp"],
      ["variable resistor", "Variable resistor", "rheostat", "varible resistor", "variable resister", "potentiometer", "adjustable resistor"],
      ["resistor", "fixed resistor", "thermistor", "LDR", "ammeter", "switch"],
      "A variable resistor (rheostat) lets you change the resistance of a circuit, and so change the current.",
      ["variable resistor", "resistance", "current"],
      rw={"resistor": "A fixed resistor has no knob or slider for adjusting its resistance. A variable resistor does.",
          "fixed resistor": "A fixed resistor has no knob or slider for adjusting its resistance. A variable resistor does.",
          "thermistor": "A thermistor's resistance changes with temperature, not with a knob or slider. You need a variable resistor.",
          "ldr": "An LDR's resistance changes with light, not with a knob or slider. You need a variable resistor.",
          "light dependent resistor": "An LDR's resistance changes with light, not with a knob or slider. You need a variable resistor.",
          "ammeter": "An ammeter measures the current; it doesn't change it.",
          "voltmeter": "A voltmeter measures voltage and goes in parallel, not in series.",
          "switch": "A switch only turns the current on or off. A variable resistor changes its size.",
          "fuse": "A fuse melts if the current is too big. It doesn't let you set the current.",
          "diode": "A diode lets current flow one way only. A variable resistor changes its size.",
          "battery": "The battery is already there. A variable resistor in series lets you adjust the current.",
          "cell": "The battery is already there. A variable resistor in series lets you adjust the current.",
          "lamp": "A lamp shows a current is flowing. A variable resistor lets you change its size."})

cols("S15-04", "P2.10", 1, "A 6 V battery is connected to each of these resistors in turn: 3 Ω, 12 Ω, 30 Ω and 60 Ω. Choose one answer in each column.",
     [("Gives the largest current", [o("3 Ω", True), o("12 Ω", why="3 Ω has less resistance, so it lets a bigger current through."),
                                     o("30 Ω", why="Bigger resistance means smaller current. 3 Ω gives the largest."),
                                     o("60 Ω", why="60 Ω has the most resistance, so it gives the smallest current.")]),
      ("Gives the smallest current", [o("60 Ω", True), o("3 Ω", why="3 Ω has the least resistance, so it gives the largest current."),
                                      o("12 Ω", why="Bigger resistance means smaller current. 60 Ω gives the smallest."),
                                      o("30 Ω", why="60 Ω has more resistance, so its current is smaller still.")])],
     "With the same voltage, the bigger the resistance, the smaller the current (V = I × R: 2 A for 3 Ω, 0.1 A for 60 Ω).",
     ["resistance", "current"])

multi("S15-05", "P2.10", 2, "A cell and a resistor are connected in series. Which changes would make the current bigger? Choose all that apply.",
      [o("Replace the resistor with one of lower resistance", True),
       o("Replace the cell with one of higher voltage", True),
       o("Put another identical cell in series, facing the same way", True),
       o("Add a second resistor in series with the first", why="Resistors in series add up, so the total resistance goes up and the current goes down."),
       o("Swap the positions of the cell and the resistor", why="The voltage and the total resistance are unchanged, so the current is the same."),
       o("Turn the cell round so it faces the other way", why="The current flows the other way round the circuit, but its size is the same.")],
      "Current goes up if the voltage goes up or the total resistance goes down. Adding resistors in series increases the resistance.",
      ["resistance", "current", "voltage"])

mcq("S15-06", "P2.10", 2, "A student puts the same voltage across four components in turn and measures the current. P: 0.20 A. Q: 0.50 A. R: 0.05 A. S: 1.20 A. Which component has the highest resistance?",
    [o("R", True),
     o("S", why="S lets the biggest current through, so it has the lowest resistance."),
     o("Q", why="Q's current is bigger than R's, so Q has less resistance."),
     o("P", why="P's current (0.20 A) is bigger than R's (0.05 A), so P has less resistance.")],
    "With the same voltage, the component with the smallest current has the highest resistance. Don't link lower resistance with lower current.",
    ["resistance", "current"])

spot("S15-07", "P2.10", 2, "A circuit has a battery and a lamp in series. A student explains what happens when a resistor is added in series with the lamp.",
     ["The resistor adds to the total resistance of the circuit.", "The battery voltage has not changed.",
      "In a series circuit the current is the same everywhere, so it does not change.", "So the lamp is just as bright as before."], 2,
     [o("So the current is smaller at every point in the circuit.", True),
      o("So the current is smaller after the resistor than before it.", why="Current isn't used up: it is the same at every point in a series circuit. It is smaller everywhere."),
      o("So the current is smaller in the resistor than in the lamp.", why="Components in series carry the same current. The resistor makes the current smaller everywhere, in the lamp too."),
      o("So the current is smaller for a moment, then goes back up.", why="The battery gives the same voltage, not the same current. With more resistance the current stays smaller.")],
     "The current is the same at every point in a series circuit, but its size depends on the total resistance. Add a resistor and the current falls everywhere, so the lamp is dimmer.",
     ["resistance", "current", "series"], carried=[3], not_with=["S15-08", "S15-63"])

cols("S15-08", "P2.10", 1, "A lamp, a variable resistor and a battery are connected in series. The resistance of the variable resistor is increased. Choose one answer in each column.",
     [("The current", [o("Decreases", True), o("Increases", why="More resistance with the same voltage gives a smaller current."),
                       o("Stays the same", why="The current depends on the total resistance, which has gone up.")]),
      ("The lamp", [o("Gets dimmer", True), o("Gets brighter", why="A smaller current through the lamp makes it dimmer."),
                    o("Stays as bright", why="The current through the lamp is smaller, so it is dimmer.")])],
     "More resistance, same voltage: smaller current, so the lamp is dimmer.", ["resistance", "current", "variable resistor"], not_with=["S15-07", "S15-63"])

mcq("S15-09", "P2.10", 2, "A resistor is connected in series with an LED. What is the resistor for?",
    [o("To keep the current small enough not to damage the LED", True),
     o("To keep the LED current constant if the battery voltage changes", why="A resistor limits the current, but the current can still change with the supply voltage."),
     o("To make the current flow through the LED in one direction only", why="That is what a diode does. The resistor limits the size of the current."),
     o("To make the current leaving the LED smaller than the current entering", why="The same current enters and leaves the LED. The resistor makes that current smaller.")],
    "Adding resistance makes the current smaller. A series resistor keeps the current through an LED low enough not to damage it.",
    ["resistance", "current"])

twotier("S15-20", "P2.10", 3, "Two identical lamps are connected in series with a battery. One lamp is taken out and the gap is joined with a short piece of wire.",
        "What happens to the brightness of the lamp that is left?",
        [o("It gets brighter", True), o("It gets dimmer", why="The circuit now has less resistance, so the current through the lamp is bigger."),
         o("It stays the same", why="The total resistance has fallen, so the current, and the brightness, change.")],
        "Why?",
        [o("The circuit has less resistance, so more charge flows each second.", True, sup="It gets brighter"),
         o("It no longer has to share the current with the other lamp.", why="In series the current isn't shared: it all went through both lamps. It is bigger now because the total resistance is smaller.", sup="It gets brighter"),
         o("The wire has less resistance, so it takes most of the current.", why="The wire and the lamp are in series, so they carry the same current. Nothing is taken away from the lamp.", sup="It gets dimmer"),
         o("The current is the same everywhere in a series circuit.", why="It is the same at every point, but its size depends on the total resistance, which has fallen.", sup="It stays the same")],
        "Replacing one lamp with a short connecting wire reduces the total resistance. The battery drives a bigger current through the remaining lamp, so it gets brighter.",
        ["resistance", "current", "series"])

# ---------------- P2.13 voltage = current × resistance ----------------
v = []
for I, Iu, R, Ru in [(2, "A", 6, "Ω"), (0.5, "A", 16, "Ω"), (0.25, "A", 24, "Ω"), (1.5, "A", 3, "Ω"), (0.4, "A", 15, "Ω"),
                     (20, "mA", 150, "Ω"), (250, "mA", 24, "Ω"), (15, "mA", 400, "Ω"), (60, "mA", 50, "Ω"), (75, "mA", 120, "Ω"),
                     (0.002, "A", 4.7, "kΩ"), (0.0005, "A", 10, "kΩ"), (0.0012, "A", 2.5, "kΩ"), (0.003, "A", 1.5, "kΩ"), (0.004, "A", 2.2, "kΩ")]:
    a = I / 1000 if Iu == "mA" else I
    r = R * 1000 if Ru == "kΩ" else R
    v.append({"I": I, "Iu": Iu, "R": R, "Ru": Ru, "answer": r6(a * r)})
numeric("S15-10", "P2.13", 1, "A current of {I} {Iu} flows through a {R} {Ru} resistor. What is the voltage across it?", "V", v,
        "Voltage = current × resistance, with current in amperes and resistance in ohms (1 mA is 0.001 A, 1 kΩ is 1000 Ω).",
        ["voltage", "current", "resistance"], wrong_from=["I*R", "R/I", "I/R", "I*R*1000"])
split("S15-10", lambda v: 1 if v["Iu"] == "mA" else 2 if v["Ru"] == "kΩ" else 0,
      notes=("amperes and ohms", "current in mA", "resistance in kΩ"))


def _s15_10(v):
    a = v["I"] / 1000 if v["Iu"] == "mA" else v["I"]
    r = v["R"] * 1000 if v["Ru"] == "kΩ" else v["R"]
    return {"Ia": g(a), "Ro": g(r), "ans": g(v["answer"])}


work("S15-10a", "V = I × R\nV = {I} × {R}\nV = {ans} V", _s15_10)
work("S15-10b", "Change mA to A first.\nI = {I} ÷ 1000\nI = {Ia} A\nV = I × R\nV = {Ia} × {R}\nV = {ans} V", _s15_10)
work("S15-10c", "Change kΩ to Ω first.\nR = {R} × 1000\nR = {Ro} Ω\nV = I × R\nV = {I} × {Ro}\nV = {ans} V", _s15_10)

v = []
for V, R, Ru, mA in [(12, 4, "Ω", 0), (6, 12, "Ω", 0), (9, 36, "Ω", 0), (230, 46, "Ω", 0), (1.5, 5, "Ω", 0),
                     (12, 2, "kΩ", 0), (9, 4.5, "kΩ", 0), (6, 1.2, "kΩ", 0), (230, 23, "kΩ", 0), (4.5, 1.5, "kΩ", 0),
                     (6, 300, "Ω", 1), (9, 360, "Ω", 1), (4.5, 90, "Ω", 1), (12, 400, "Ω", 1), (1.5, 100, "Ω", 1)]:
    r = R * 1000 if Ru == "kΩ" else R
    a = V / r
    v.append({"V": V, "R": R, "Ru": Ru, "gw": " Give your answer in mA." if mA else "", "u": "mA" if mA else "A", "answer": r6(a * 1000 if mA else a)})
numeric("S15-11", "P2.13", 1, "There is a voltage of {V} V across a {R} {Ru} resistor. What is the current through it?{gw}", "{u}", v,
        "V = I × R, with resistance in ohms: substitute, then divide the voltage by the resistance. There are 1000 mA in 1 A.",
        ["current", "voltage", "resistance"], wrong_from=["V*R", "R/V", "V/R", "V/R*1000"])
split("S15-11", lambda v: 2 if v["u"] == "mA" else 1 if v["Ru"] == "kΩ" else 0,
      notes=("ohms", "resistance in kΩ", "answer in mA"))


def _s15_11(v):
    r = v["R"] * 1000 if v["Ru"] == "kΩ" else v["R"]
    return {"Vn": v["V"], "Rn": v["R"], "Ro": g(r), "Ia": g(v["V"] / r), "ans": g(v["answer"])}


work("S15-11a", "V = I × R\n{V} = I × {R}\nI = {Vn} ÷ {Rn}\nI = {ans} A", _s15_11)
work("S15-11b", "Change kΩ to Ω first.\nR = {R} × 1000\nR = {Ro} Ω\nV = I × R\n{V} = I × {Ro}\nI = {V} ÷ {Ro}\nI = {ans} A", _s15_11)
work("S15-11c", "V = I × R\n{V} = I × {R}\nI = {Vn} ÷ {Rn}\nI = {Ia} A\nThere are 1000 mA in 1 A.\nI = {Ia} × 1000\nI = {ans} mA", _s15_11)

v = []
for V, I, Iu, k in [(12, 3, "A", 0), (6, 0.5, "A", 0), (230, 10, "A", 0), (9, 0.3, "A", 0), (1.5, 0.25, "A", 0),
                    (6, 20, "mA", 0), (12, 24, "mA", 0), (9, 15, "mA", 0), (3, 250, "mA", 0), (4.5, 30, "mA", 0),
                    (9, 0.002, "A", 1), (6, 0.0005, "A", 1), (12, 0.004, "A", 1), (3, 0.0002, "A", 1), (230, 0.046, "A", 1)]:
    a = I / 1000 if Iu == "mA" else I
    r = V / a
    v.append({"V": V, "I": I, "Iu": Iu, "gw": " Give your answer in kΩ." if k else "", "u": "kΩ" if k else "Ω", "answer": r6(r / 1000 if k else r)})
numeric("S15-12", "P2.13", 2, "The voltage across a resistor is {V} V and the current through it is {I} {Iu}. What is its resistance?{gw}", "{u}", v,
        "V = I × R, with current in amperes: substitute, then divide the voltage by the current. There are 1000 Ω in 1 kΩ.",
        ["resistance", "voltage", "current"], wrong_from=["I/V", "V*I", "V/I", "V/I/1000", "V/I*1000"])
split("S15-12", lambda v: 2 if v["u"] == "kΩ" else 1 if v["Iu"] == "mA" else 0,
      notes=("amperes", "current in mA", "answer in kΩ"), levels=(1, 2, 3))


def _s15_12(v):
    a = v["I"] / 1000 if v["Iu"] == "mA" else v["I"]
    return {"Vn": v["V"], "In": v["I"], "Ia": g(a), "Ro": g(v["V"] / a), "ans": g(v["answer"])}


work("S15-12a", "V = I × R\n{V} = {I} × R\nR = {Vn} ÷ {In}\nR = {ans} Ω", _s15_12)
work("S15-12b", "Change mA to A first.\nI = {I} ÷ 1000\nI = {Ia} A\nV = I × R\n{V} = {Ia} × R\nR = {V} ÷ {Ia}\nR = {ans} Ω", _s15_12)
work("S15-12c", "V = I × R\n{V} = {I} × R\nR = {Vn} ÷ {In}\nR = {Ro} Ω\nThere are 1000 Ω in 1 kΩ.\nR = {Ro} ÷ 1000\nR = {ans} kΩ", _s15_12)

numeric("S15-13", "P2.13", 2, "The current through {thing} is {I} A when the voltage across it is {V} V. Calculate its resistance. Give the unit.",
        {"ask": True, "accept": ["Ω", "ohm", "ohms", "ohm (Ω)"]},
        [{"thing": th, "I": I, "V": V, "answer": r6(V / I)} for th, I, V in [("a filament lamp", 0.4, 6), ("a heater", 2, 230), ("a car headlamp", 0.25, 12),
                                                                            ("a torch lamp", 0.15, 4.5), ("a kettle element", 10, 230), ("a heating element", 0.8, 12)]],
        "V = I × R\n{V} = {I} × R\nR = {Vn} ÷ {In}\nR = {ans} Ω\nResistance is measured in ohms (Ω).",
        ["resistance", "ohm"], wrong_from=["I/V", "V*I"])
work("S15-13", items[-1]["feedback"], lambda v: {"Vn": v["V"], "In": v["I"], "ans": g(v["answer"])})

spot("S15-14", "P2.13", 2, "The current through a resistor is 40 mA when the voltage across it is 6 V. A student calculates its resistance.",
     ["V = I × R", "6 = 40 × R", "R = 6 ÷ 40", "R = 0.15 Ω"], 1,
     [o("6 = 0.04 × R", True),
      o("6 = 0.4 × R", why="40 mA is 0.04 A (40 ÷ 1000), not 0.4 A."),
      o("0.04 = 6 × R", why="That swaps the current and the voltage. In V = I × R the voltage, 6, is on its own. The current in amperes is right."),
      o("0.4 = 6 × R", why="Two slips: the voltage, 6, goes on its own in V = I × R, and 40 mA is 0.04 A, not 0.4 A.")],
     "Change mA to A first.\nI = 40 ÷ 1000\nI = 0.04 A\nV = I × R\n6 = 0.04 × R\nR = 6 ÷ 0.04\nR = 150 Ω", ["resistance", "current"], carried=[2, 3])

spot("S15-15", "P2.13", 2, "A filament lamp has a current of 0.25 A through it when the voltage across it is 12 V. A student calculates its resistance.",
     ["V = I × R", "12 = 0.25 × R", "R = 0.25 ÷ 12", "R = 0.021 Ω"], 2,
     [o("R = 12 ÷ 0.25", True),
      o("R = 0.25 × 12", why="Dividing both sides of 12 = 0.25 × R by 0.25 gives 12 ÷ 0.25, not 0.25 × 12."),
      o("R = 12 − 0.25", why="0.25 × R is a multiplication, so undo it by dividing, not subtracting: R = 12 ÷ 0.25."),
      o("R = 1 ÷ (12 × 0.25)", why="Divide both sides of 12 = 0.25 × R by 0.25, which gives 12 ÷ 0.25.")],
     "Put the numbers in first, then rearrange.\nV = I × R\n12 = 0.25 × R\nR = 12 ÷ 0.25\nR = 48 Ω", ["resistance", "rearranging"], carried=[3])

v = []
for V1, I1, V2 in [(6, 0.3, 9), (4, 0.2, 10), (12, 0.6, 3), (3, 0.15, 7.5), (2, 0.5, 5), (9, 0.45, 6)]:
    v.append({"V1": V1, "I1": I1, "V2": V2, "answer": r6(V2 / (V1 / I1)), "Rc": g(V1 / I1), "ans": g(V2 / (V1 / I1))})
numeric("S15-16", "P2.13", 3, "The current through a resistor is {I1} A when the voltage across it is {V1} V. Its resistance does not change. What is the current when the voltage is {V2} V?", "A", v,
        "Find the resistance first.\nV = I × R\n{V1} = {I1} × R\nR = {V1} ÷ {I1}\nR = {Rc} Ω\nThen put the new voltage and that resistance into the same equation.\nV = I × R\n{V2} = I × {Rc}\nI = {V2} ÷ {Rc}\nI = {ans} A\nFor a fixed resistance, the current is proportional to the voltage.",
        ["resistance", "current", "voltage"], wrong_from=["I1*V1/V2", "I1", "V2*I1", "V2/(V1*I1)"])

mcq("S15-17", "P2.13", 1, "There is a voltage of 6.0 V across a 30 Ω resistor. A student works out the current. He writes V = I × R, then 6.0 = I × 30. What should the next line be?",
    [o("I = 6.0 ÷ 30", True),
     o("I = 30 ÷ 6.0", why="That is upside down. Dividing both sides of 6.0 = I × 30 by 30 gives 6.0 ÷ 30."),
     o("I = 6.0 × 30", why="I is multiplied by 30, so divide both sides of 6.0 = I × 30 by 30, which gives 6.0 ÷ 30."),
     o("I = 6.0 − 30", why="I × 30 is a multiplication, so undo it by dividing, not subtracting: I = 6.0 ÷ 30.")],
    "Put the numbers in first, then divide both sides by 30.\nV = I × R\n6.0 = I × 30\nI = 6.0 ÷ 30\nI = 0.20 A", ["current", "rearranging"])

v = []
for T, R, V in [(50, 80, 9.6), (20, 150, 6), (30, 120, 3), (60, 40, 2), (80, 25, 1.5), (10, 300, 12)]:
    v.append({"T": T, "R": R, "V": V, "answer": r6(V / R), "Vn": V, "Rn": R, "ans": g(V / R)})
numeric("S15-18", "P2.13", 2, "At {T} °C, a thermistor has a resistance of {R} Ω. The voltage across it is {V} V. What is the current through it?", "A", v,
        "The temperature tells you which resistance to use; it doesn't go into the equation.\nV = I × R\n{V} = I × {R}\nI = {Vn} ÷ {Rn}\nI = {ans} A",
        ["current", "resistance"], wrong_from=["V/T", "V*R", "R/V", "T/V"], not_with=["S15-62"])

mcq("S15-19", "P2.13", 2, "A student measures a voltage of 3.0 V and a current of 0.15 A for a resistor. Which calculation gives its resistance?",
    [o("3.0 ÷ 0.15 = 20 Ω", True),
     o("0.15 ÷ 3.0 = 0.05 Ω", why="That is current ÷ voltage, upside down. From 3.0 = 0.15 × R, R is 3.0 ÷ 0.15."),
     o("3.0 × 0.15 = 0.45 Ω", why="Voltage × current gives the power, not the resistance. From 3.0 = 0.15 × R, divide 3.0 by 0.15."),
     o("3.0 ÷ 150 = 0.020 Ω", why="That uses the current in mA. Keep it in amperes: R = 3.0 ÷ 0.15.")],
    "V = I × R\n3.0 = 0.15 × R\nR = 3.0 ÷ 0.15\nR = 20 Ω\nCheck your answer is sensible: a resistor with 3 V across it and only 0.15 A through it can't have a tiny resistance.",
    ["resistance", "rearranging"])

# =====================================================================
# Spot the error PRACTICE sets (never in a Star check)
# =====================================================================
# S13
spot("S13-61", "P2.15", 2, "A current of 250 mA flows through a torch lamp for 2 minutes. A student calculates the charge.",
     ["Q = I × t", "= 250 A × 120 s", "= 30 000 C"], 1,
     [o("= 0.25 A × 120 s", True),
      o("= 0.25 A × 2 s", why="The current is right now, but the time must be in seconds: 2 minutes = 120 s."),
      o("= 2.5 A × 2 s", why="Two slips: 250 mA is 0.25 A (250 ÷ 1000), not 2.5 A, and 2 minutes is 120 s."),
      o("= 2.5 A × 120 s", why="250 mA ÷ 1000 = 0.25 A, not 2.5 A.")],
     "Change the current to A and the time to s first.\nI = 250 ÷ 1000\nI = 0.25 A\nt = 2 × 60\nt = 120 s\nQ = I × t\nQ = 0.25 × 120\nQ = 30 C", ["charge", "current"], carried=[2], practice=True)

spot("S13-62", "P2.14", 1, "A student explains what a current of 3 A means.",
     ["Current is the rate of flow of charge.", "Charge is measured in coulombs.",
      "So 3 A means that 3 C of charge passes a point in the circuit altogether.", "This charge is not used up: it flows on round the circuit."], 2,
     [o("So 3 A means that 3 C of charge passes a point in the circuit each second.", True),
      o("So 3 A means that 3 J of energy passes a point in the circuit each second.", why="Current is about charge, not energy: 3 coulombs each second."),
      o("So 3 A means that 3 C of charge is used up in the circuit each second.", why="Charge is never used up, as the last line says. 3 C passes a point each second."),
      o("So 3 A means that 3 J of energy is used up in the circuit each second.", why="Current is about charge, not energy, and energy is never used up. 3 A means 3 C passes a point each second.")],
     "Current is a rate: 3 A means 3 C of charge passes a point every second.", ["current", "rate of flow of charge"], practice=True, not_with=["S13-01", "S13-02", "S13-03", "S13-04"])

spot("S13-63", "P2.16", 1, "A student describes the current in a copper wire.",
     ["The current is a flow of charge.", "In a copper wire, the moving charges are electrons.",
      "Each electron carries a positive charge.", "The electrons are free to move between the copper ions."], 2,
     [o("Each electron carries a negative charge.", True),
      o("Each ion carries a negative charge.", why="Copper ions are positive, and they don't move along the wire. The moving electrons are negative."),
      o("Each electron carries no charge.", why="Uncharged particles couldn't make a current. Electrons are negative."),
      o("Each ion carries no charge.", why="Copper ions are positive (atoms that have lost electrons), and they stay in place. The moving electrons are negative.")],
     "Current in a metal is a flow of negatively charged electrons. Examiners reject any answer with positive electrons.", ["electron", "current"], practice=True, not_with=["S13-13", "S13-14", "S13-15", "S13-16", "S13-17"])

spot("S13-64", "P2.6", 1, "A student compares a car battery with the mains.",
     ["A car battery supplies d.c.", "So the current from it flows in one direction only.",
      "The mains supply in a house is also d.c.", "So the current from the mains also flows in one direction only."], 2,
     [o("The mains supply in a house is a.c., which keeps changing direction.", True),
      o("The mains supply in a house is d.c., which keeps changing direction.", why="A current that keeps changing direction is a.c., not d.c. Mains is a.c."),
      o("The mains supply in a house is a.c., which changes size but never direction.", why="A current that only changes size, never direction, is d.c. Mains is a.c.: it keeps changing direction."),
      o("The mains supply in a house is d.c., which changes size but never direction.", why="A current that changes size but never direction is d.c., but mains isn't d.c. Mains is a.c.: it keeps changing direction.")],
     "Cells and batteries supply d.c. (one direction only). Mains is a.c. (keeps changing direction).", ["a.c.", "d.c."], carried=[3], practice=True,
     not_with=["S13-23", "S13-20", "S13-18", "S13-19"])

# S14
spot("S14-61", "P2.21", 2, "A spark transfers 6 mJ of energy at a voltage of 3000 V. A student works out the charge that flows.",
     ["E = Q × V", "6 = Q × 3000", "Q = 6 ÷ 3000", "Q = 0.002 C"], 1,
     [o("0.006 = Q × 3000", True),
      o("0.006 = Q ÷ 3000", why="E = Q × V, so the charge is multiplied by the voltage. The energy in joules is right."),
      o("6000 = Q × 3000", why="That multiplies by 1000 instead of dividing. The m (milli) means ÷ 1000: 6 mJ = 0.006 J."),
      o("6000 = Q ÷ 3000", why="Two slips: E = Q × V, so multiply, and 6 mJ is 0.006 J (6 ÷ 1000), not 6000 J.")],
     "Change mJ to J first.\nE = 6 ÷ 1000\nE = 0.006 J\nE = Q × V\n0.006 = Q × 3000\nQ = 0.006 ÷ 3000\nQ = 0.000 002 C (2 × 10⁻⁶ C)", ["charge", "energy"], carried=[2, 3], practice=True, not_with=["S14-19", "S14-25"])

spot("S14-62", "P2.20", 1, "A student writes about voltage.",
     ["A voltmeter measures the voltage across a component.", "The unit of voltage is the volt.",
      "One volt is one joule per ampere.", "A 9 V battery has six times the voltage of a 1.5 V cell."], 2,
     [o("One volt is one joule per coulomb.", True),
      o("One volt is one coulomb per joule.", why="That is upside down: voltage is energy per charge, so joules per coulomb."),
      o("One volt is one joule per second.", why="A joule per second is a watt (power). A volt is a joule per coulomb."),
      o("One volt is one coulomb per second.", why="A coulomb per second is an ampere (current). A volt is a joule per coulomb.")],
     "1 V = 1 J/C: voltage is energy per unit charge, not per unit current. (1 J/s is a watt; 1 C/s is an ampere.)", ["volt", "joule", "coulomb"], practice=True,
     not_with=["S14-01", "S14-02", "S14-03", "S14-05", "S14-06", "S14-09"])

spot("S14-63", "P2.21", 1, "A charge of 40 C passes through a 12 V car lamp. A student calculates the energy transferred.",
     ["E = Q ÷ V", "= 40 ÷ 12", "= 3.3 J"], 0,
     [o("E = Q × V", True),
      o("E = V ÷ Q", why="Energy = charge × voltage: multiply, don't divide."),
      o("E = I × V", why="I × V gives the power, and there is no current here. Energy is charge × voltage: E = Q × V."),
      o("E = Q − V", why="Energy = charge × voltage: multiply, don't subtract.")],
     "E = Q × V\nE = 40 × 12\nE = 480 J\nRead the equation sheet carefully.", ["energy", "charge", "voltage"], carried=[1, 2], practice=True)

spot("S14-64", "P2.21", 1, "A 1.5 V cell moves 15 C of charge round a circuit. A student calculates the energy transferred.",
     ["E = Q × V", "= 15 × 1.5", "= 22.5 C"], 2,
     [o("= 22.5 J", True),
      o("= 22.5 V", why="Volts measure voltage. Energy is in joules."),
      o("= 22.5 W", why="Watts measure power. Energy is in joules."),
      o("= 22.5 A", why="Amperes measure current. Energy is in joules.")],
     "Energy is measured in joules: E = 22.5 J.", ["energy", "joule"], practice=True)

# S15
spot("S15-61", "P2.13", 2, "The voltage across a resistor is 6 V and the current is 2 mA. A student gives the resistance in kΩ.",
     ["2 mA = 0.002 A", "V = I × R", "6 = 0.002 × R", "R = 6 ÷ 0.002", "R = 3000 Ω", "R = 3000 kΩ"], 5,
     [o("R = 3 kΩ", True),
      o("R = 0.3 kΩ", why="0.3 kΩ is 300 Ω. There are 1000 Ω in 1 kΩ, so 3000 Ω is 3 kΩ."),
      o("R = 0.003 kΩ", why="0.003 kΩ is 3 Ω. There are 1000 Ω in 1 kΩ, so 3000 Ω is 3 kΩ."),
      o("R = 30 kΩ", why="3000 ÷ 1000 = 3, not 30.")],
     "There are 1000 Ω in 1 kΩ, so 3000 Ω = 3 kΩ.", ["resistance", "kilohm"], practice=True)

spot("S15-62", "P2.13", 2, "At 40 °C a thermistor has a resistance of 60 Ω. The voltage across it is 4.8 V. A student calculates the current.",
     ["V = I × R", "4.8 = I × 40", "I = 4.8 ÷ 40", "I = 0.12 A"], 1,
     [o("4.8 = I × 60", True),
      o("4.8 = I ÷ 60", why="V = I × R, so the current is multiplied by the resistance. The resistance is right."),
      o("40 = I × 4.8", why="40 is the temperature, and the voltage, 4.8, goes on its own. Use the resistance: 4.8 = I × 60."),
      o("60 = I × 4.8", why="The resistance is right, but it has swapped places with the voltage. In V = I × R the voltage, 4.8, goes on its own.")],
     "The temperature (40 °C) only tells you the resistance.\nV = I × R\n4.8 = I × 60\nI = 4.8 ÷ 60\nI = 0.08 A", ["current", "resistance"], carried=[2, 3], practice=True, not_with=["S15-18"])

spot("S15-63", "P2.10", 1, "A lamp, a variable resistor and a battery are in series. A student explains what happens when the variable resistor's resistance is increased.",
     ["The total resistance of the circuit is larger.", "The battery voltage is the same, so the current is larger.", "So the lamp is brighter."], 1,
     [o("The battery voltage is the same, so the current is smaller.", True),
      o("The battery voltage is smaller, so the current is smaller.", why="The battery hasn't changed, so its voltage is the same. The current is smaller because the resistance is larger."),
      o("The battery voltage is smaller, so the current is the same.", why="The battery hasn't changed, so its voltage is the same. With more resistance, the current is smaller."),
      o("The battery voltage is the same, so the current is the same.", why="In a series circuit the current is the same everywhere, but its size falls when the resistance rises.")],
     "More resistance with the same voltage means less current, so the lamp gets dimmer.", ["resistance", "current"], carried=[2], practice=True, not_with=["S15-07", "S15-08"])

spot("S15-64", "P2.13", 2, "There is a voltage of 9 V across a 4.7 kΩ resistor. A student calculates the current.",
     ["V = I × R", "9 = I × 4.7", "I = 9 ÷ 4.7", "I = 1.9 A"], 1,
     [o("9 = I × 4700", True),
      o("9 = I × 470", why="1 kΩ is 1000 Ω, so 4.7 kΩ is 4700 Ω, not 470 Ω."),
      o("9 = I ÷ 4700", why="V = I × R, so the current is multiplied by the resistance. The resistance in ohms is right."),
      o("9 = I ÷ 470", why="Two slips: V = I × R, so multiply, and 4.7 kΩ is 4700 Ω, not 470 Ω.")],
     "Change kΩ to Ω first.\nR = 4.7 × 1000\nR = 4700 Ω\nV = I × R\n9 = I × 4700\nI = 9 ÷ 4700\nI = 0.0019 A (1.9 mA)", ["current", "resistance"], carried=[2, 3], practice=True)
