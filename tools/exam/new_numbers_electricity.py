"""New-number versions of released Electricity calculations, for "Attempt again" (John, 28 Dec 2026: small changes
to the numbers only, nothing that changes the meaning; only questions that are easy to change).
Each version: swap (applied to the part's own text and the blocks it needs), answer, ms, working.
Mains stays 230 V and the electron charge stays 1.6 x 10^-19 C; numbers shown in a picture are never changed.
IG-PH-2P-2206-Q3ai and Q3bii share the charger label with IG-PH-2P-2206-Q3aii (in magnetism.json): same swaps, same order.
Run tools/exam/check_new_numbers.py after."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = {}
def add(pid, ver, calc):
    """calc(version) recomputes the answer independently; the check compares it with answer.v[0]."""
    V[pid] = {"versions": ver, "_calc": calc}
sf = lambda x, n=2: float("%.*g" % (n, x))

# Voltage across R: current 0.40 A (from the diagram) stays; only the resistance changes
add("IG-PH-1P-2001-Q3ciii", [
    {"swap": [["resistance of 11 Ω", "resistance of 12 Ω"]], "answer": {"v": ["4.8"], "u": "V"},
     "ms": ["voltage = current × resistance (formula seen or implied) (1)", "substitution, (V =) 0.40 × 12 (1)", "evaluation, (V =) 4.8 (V) (1)"],
     "working": ["voltage = current × resistance", "voltage = 0.40 × 12", "voltage = 4.8 V"]},
    {"swap": [["resistance of 11 Ω", "resistance of 14 Ω"]], "answer": {"v": ["5.6"], "u": "V"},
     "ms": ["voltage = current × resistance (formula seen or implied) (1)", "substitution, (V =) 0.40 × 14 (1)", "evaluation, (V =) 5.6 (V) (1)"],
     "working": ["voltage = current × resistance", "voltage = 0.40 × 14", "voltage = 5.6 V"]}],
    lambda s: 0.40 * s["R"])

# Toaster on 230 V mains: total current, then current in each wire (c)(iii) uses (c)(ii)
add("IG-PH-1P-2011-R-Q5bii", [
    {"swap": [["toaster is 2.8 kW", "toaster is 2.5 kW"]], "answer": {"v": ["11"], "u": "A"},
     "ms": ["substitution: 2500 = current x 230 (1)", "rearrangement: current = 2500 / 230 (1) (either order)", "evaluation: 11 (A) (1); -1 for POT error"], "accepted": ["10.87... (A)"],
     "working": ["power = current × voltage", "2500 = current × 230", "current = 2500 ÷ 230", "current = 10.87 A", "current = 11 A (2 s.f.)"]},
    {"swap": [["toaster is 2.8 kW", "toaster is 2.0 kW"]], "answer": {"v": ["8.7"], "u": "A"},
     "ms": ["substitution: 2000 = current x 230 (1)", "rearrangement: current = 2000 / 230 (1) (either order)", "evaluation: 8.7 (A) (1); -1 for POT error"], "accepted": ["8.696... (A)"],
     "working": ["power = current × voltage", "2000 = current × 230", "current = 2000 ÷ 230", "current = 8.696 A", "current = 8.7 A (2 s.f.)"]}],
    lambda s: sf(s["P"] / 230))

add("IG-PH-1P-2011-R-Q5biii", [
    {"swap": [["48 thin metal wires", "46 thin metal wires"]], "answer": {"v": ["0.24"], "u": "A"},
     "er_comment": "Used the idea that the wires are in parallel so the current in each is 1/46th of the total current.",
     "ms": ["(current = 11 / 46 =) 0.24 (A) (1)"], "accepted": ["ecf from (ii)"],
     "working": ["current in each wire = total current ÷ number of wires", "current in each wire = 11 ÷ 46", "current in each wire = 0.24 A"]},
    {"swap": [["48 thin metal wires", "40 thin metal wires"]], "answer": {"v": ["0.22"], "u": "A"},
     "er_comment": "Used the idea that the wires are in parallel so the current in each is 1/40th of the total current.",
     "ms": ["(current = 8.7 / 40 =) 0.22 (A) (1)"], "accepted": ["ecf from (ii)"],
     "working": ["current in each wire = total current ÷ number of wires", "current in each wire = 8.7 ÷ 40", "current in each wire = 0.22 A"]}],
    lambda s: sf(sf(s["P"] / 230) / s["n"]))

# Hair dryer on 230 V mains
add("IG-PH-1P-2101-Q4cii", [
    {"swap": [["current of 9.6 A", "current of 9.3 A"]], "answer": {"v": ["2100"], "u": "W"},
     "ms": ["substitution: P = 9.3 × 230 (1)", "evaluation: P = 2100 (1)", "unit: watts / W (1), marked independently"], "accepted": ["2139, 2140", "J/s", "2.1 kW = full marks"],
     "working": ["power = current × voltage", "power = 9.3 × 230", "power = 2139 W", "power = 2100 W (2 s.f.)"]},
    {"swap": [["current of 9.6 A", "current of 7.8 A"]], "answer": {"v": ["1800"], "u": "W"},
     "ms": ["substitution: P = 7.8 × 230 (1)", "evaluation: P = 1800 (1)", "unit: watts / W (1), marked independently"], "accepted": ["1794, 1790", "J/s", "1.8 kW = full marks"],
     "working": ["power = current × voltage", "power = 7.8 × 230", "power = 1794 W", "power = 1800 W (2 s.f.)"]}],
    lambda s: sf(s["I"] * 230))

# Heater on 230 V mains
add("IG-PH-1P-2111-Q2cii", [
    {"swap": [["power of 1.4 kW", "power of 1.8 kW"]], "answer": {"v": ["7.8"], "u": "A"},
     "ms": ["substitution: 1800 = current $\\times$ 230 (1)", "rearrangement: current = 1800 / 230 (1)", "evaluation: current = 7.8 (A) (1)", "-1 for POT error"], "accepted": ["8", "7.83", "7.826..."],
     "working": ["power = current × voltage", "1800 = current × 230", "current = 1800 ÷ 230", "current = 7.8 A"]},
    {"swap": [["power of 1.4 kW", "power of 1.2 kW"]], "answer": {"v": ["5.2"], "u": "A"},
     "ms": ["substitution: 1200 = current $\\times$ 230 (1)", "rearrangement: current = 1200 / 230 (1)", "evaluation: current = 5.2 (A) (1)", "-1 for POT error"], "accepted": ["5", "5.22", "5.217..."],
     "working": ["power = current × voltage", "1200 = current × 230", "current = 1200 ÷ 230", "current = 5.2 A"]}],
    lambda s: sf(s["P"] / 230))

# Charge through a 4.5 V cell
add("IG-PH-1P-2201-R-Q9cii", [
    {"swap": [["transfers 4.1 J of energy", "transfers 3.7 J of energy"]], "answer": {"v": ["0.82"], "u": "C"},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation (1)", "e.g. 3.7 = charge × 4.5; (charge =) 3.7 / 4.5; (charge =) 0.82 (C)", "allow 0.822… (C)"], "accepted": ["0.822… C"],
     "working": ["energy transferred = charge × voltage", "3.7 = charge × 4.5", "charge = 3.7 ÷ 4.5", "charge = 0.82 C"]},
    {"swap": [["transfers 4.1 J of energy", "transfers 3.2 J of energy"]], "answer": {"v": ["0.71"], "u": "C"},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation (1)", "e.g. 3.2 = charge × 4.5; (charge =) 3.2 / 4.5; (charge =) 0.71 (C)", "allow 0.711… (C)"], "accepted": ["0.711… C"],
     "working": ["energy transferred = charge × voltage", "3.2 = charge × 4.5", "charge = 3.2 ÷ 4.5", "charge = 0.71 C"]}],
    lambda s: sf(s["E"] / 4.5))

# Same stem: (b)(i) changes only the time, (b)(ii) only the energy (the charge is used by both, so it stays)
add("IG-PH-1P-2206-R-Q10bi", [
    {"swap": [["time of 0.78 s", "time of 0.66 s"]], "answer": {"v": ["2.1e-4"], "u": "A"},
     "ms": ["substitution (1)", "re-arrangement (1)", "evaluation: 2.1 x 10^-4 A (2.12 x 10^-4) (1)"],
     "working": ["charge = current × time", "1.4 × 10⁻⁴ = current × 0.66", "current = 1.4 × 10⁻⁴ ÷ 0.66", "current = 2.1 × 10⁻⁴ A"]},
    {"swap": [["time of 0.78 s", "time of 0.92 s"]], "answer": {"v": ["1.5e-4"], "u": "A"},
     "ms": ["substitution (1)", "re-arrangement (1)", "evaluation: 1.5 x 10^-4 A (1.52 x 10^-4) (1)"],
     "working": ["charge = current × time", "1.4 × 10⁻⁴ = current × 0.92", "current = 1.4 × 10⁻⁴ ÷ 0.92", "current = 1.5 × 10⁻⁴ A"]}],
    lambda s: sf(1.4e-4 / s["t"]))

add("IG-PH-1P-2206-R-Q10bii", [
    {"swap": [["$2.3 \\times 10^{-6}$ J", "$2.6 \\times 10^{-6}$ J"]], "answer": {"v": ["1.9e-2"], "u": "V"},
     "ms": ["substitution (1)", "re-arrangement (1)", "evaluation: 1.9 x 10^-2 V (1.86 x 10^-2) (1)"], "accepted": ["standard symbols E = Q x V"],
     "working": ["energy transferred = charge × voltage", "2.6 × 10⁻⁶ = 1.4 × 10⁻⁴ × voltage", "voltage = 2.6 × 10⁻⁶ ÷ (1.4 × 10⁻⁴)", "voltage = 1.9 × 10⁻² V"]},
    {"swap": [["$2.3 \\times 10^{-6}$ J", "$1.9 \\times 10^{-6}$ J"]], "answer": {"v": ["1.4e-2"], "u": "V"},
     "ms": ["substitution (1)", "re-arrangement (1)", "evaluation: 1.4 x 10^-2 V (1.36 x 10^-2) (1)"], "accepted": ["standard symbols E = Q x V"],
     "working": ["energy transferred = charge × voltage", "1.9 × 10⁻⁶ = 1.4 × 10⁻⁴ × voltage", "voltage = 1.9 × 10⁻⁶ ÷ (1.4 × 10⁻⁴)", "voltage = 1.4 × 10⁻² V"]}],
    lambda s: sf(s["E"] / 1.4e-4))

# Small computer at 5.1 V
add("IG-PH-1P-2301-R-Q6cii", [
    {"swap": [["current of 2.9 A", "current of 2.4 A"]], "answer": {"v": ["12"], "u": "W"},
     "ms": ["substitution (1)", "evaluation (1)", "watt or W as the unit (1)", "correct answer: 12 watts; accept 12.2, 12.24 W"], "accepted": ["12.2 W", "12.24 W"],
     "working": ["power = current × voltage", "power = 2.4 × 5.1", "power = 12.24 W", "power = 12 W (2 s.f.)"]},
    {"swap": [["current of 2.9 A", "current of 3.4 A"]], "answer": {"v": ["17"], "u": "W"},
     "ms": ["substitution (1)", "evaluation (1)", "watt or W as the unit (1)", "correct answer: 17 watts; accept 17.3, 17.34 W"], "accepted": ["17.3 W", "17.34 W"],
     "working": ["power = current × voltage", "power = 3.4 × 5.1", "power = 17.34 W", "power = 17 W (2 s.f.)"]}],
    lambda s: sf(s["I"] * 5.1))

# Motor: still "about 12 J", so the Sankey diagram in (c) stays right
add("IG-PH-1P-2306-Q7b", [
    {"swap": [["current in the motor is 3.9 A", "current in the motor is 4.1 A"]], "answer": {"v": ["12.23"], "u": "J"},
     "ms": ["substitution into given formula E = V x I x t (1)", "correct evaluation to at least 3 s.f., 7.1 x 4.1 x 0.42 = 12.2... J (1)"], "accepted": ["use of P = E/t and P = VI"],
     "working": ["work done = voltage × current × time", "work done = 7.1 × 4.1 × 0.42", "work done = 12.2 J"]},
    {"swap": [["voltage across the motor is 7.1 V", "voltage across the motor is 7.3 V"]], "answer": {"v": ["11.96"], "u": "J"},
     "ms": ["substitution into given formula E = V x I x t (1)", "correct evaluation to at least 3 s.f., 7.3 x 3.9 x 0.42 = 11.9... J (1)"], "accepted": ["use of P = E/t and P = VI"],
     "working": ["work done = voltage × current × time", "work done = 7.3 × 3.9 × 0.42", "work done = 11.96 J"]}],
    lambda s: s["V"] * s["I"] * 0.42)

# Filament lamp, three 1.5 V cells, 3.0 minutes
add("IG-PH-1P-2311-Q4di", [
    {"swap": [["transfers 120 J of energy", "transfers 150 J of energy"]], "answer": {"v": ["0.19"], "u": "A"},
     "ms": ["substitution into E = I x V x t (allow if 1.5 V used; allow P = VI and P = E/t) (1)", "rearrangement (1)", "evaluation (1)",
            "e.g. 150 = current x (3 x) 1.5 x 3.0 (x 60); current = 0.19 A (allow 0.185...)", "33.3..., 11.1..., 0.555... = 2 marks"], "accepted": [],
     "er_comment": "Generally answered well; most scored at least 2 marks. Common answer 0.56 A from not appreciating that there were 3 cells.",
     "working": ["voltage of battery = 3 × 1.5 V", "voltage of battery = 4.5 V", "time = 3.0 × 60 s", "time = 180 s",
                 "energy transferred = current × voltage × time", "150 = current × 4.5 × 180", "current = 150 ÷ (4.5 × 180)", "current = 0.19 A"]},
    {"swap": [["transfers 120 J of energy", "transfers 100 J of energy"]], "answer": {"v": ["0.12"], "u": "A"},
     "ms": ["substitution into E = I x V x t (allow if 1.5 V used; allow P = VI and P = E/t) (1)", "rearrangement (1)", "evaluation (1)",
            "e.g. 100 = current x (3 x) 1.5 x 3.0 (x 60); current = 0.12 A (allow 0.123...)", "22.2..., 7.40..., 0.370... = 2 marks"], "accepted": [],
     "er_comment": "Generally answered well; most scored at least 2 marks. Common answer 0.37 A from not appreciating that there were 3 cells.",
     "working": ["voltage of battery = 3 × 1.5 V", "voltage of battery = 4.5 V", "time = 3.0 × 60 s", "time = 180 s",
                 "energy transferred = current × voltage × time", "100 = current × 4.5 × 180", "current = 100 ÷ (4.5 × 180)", "current = 0.12 A"]}],
    lambda s: sf(s["E"] / (3 * 1.5 * 3.0 * 60)))

# Heater on 230 V mains, answer in kW (stays under the 16 A circuit breaker in (c))
add("IG-PH-1P-2406-R-Q2bii", [
    {"swap": [["current of the heater is 11 A", "current of the heater is 9 A"]], "answer": {"v": ["2.1"], "u": "kW"},
     "ms": ["substitution e.g. power = 9 x 230 (1)", "evaluation in W: 2100 W (allow 2070 W if intention clear) (1)", "evaluation in kW: 2.1 kW (allow 2.07) (1)"], "accepted": ["2070 W"],
     "working": ["power = current × voltage", "power = 9 × 230", "power = 2070 W", "power = 2.07 kW", "power = 2.1 kW (2 s.f.)"]},
    {"swap": [["current of the heater is 11 A", "current of the heater is 13 A"]], "answer": {"v": ["3.0"], "u": "kW"},
     "ms": ["substitution e.g. power = 13 x 230 (1)", "evaluation in W: 3000 W (allow 2990 W if intention clear) (1)", "evaluation in kW: 3.0 kW (allow 2.99) (1)"], "accepted": ["2990 W"],
     "working": ["power = current × voltage", "power = 13 × 230", "power = 2990 W", "power = 2.99 kW", "power = 3.0 kW (2 s.f.)"]}],
    lambda s: sf(s["I"] * 230 / 1000))

# Battery at 7.2 V for 8400 s
add("IG-PH-1P-2406-R-Q10c", [
    {"swap": [["gains 14 kJ of energy", "gains 17 kJ of energy"]], "answer": {"v": ["0.28"], "u": "A"},
     "ms": ["substitution into given equation E = IVt e.g. 17 000 = I x 7.2 x 8400 (1)", "rearrangement e.g. current = 17000 / (7.2 x 8400) (1)", "evaluation: current = 0.28 A (allow 0.28...; allow 0.3) (1)", "-1 POT error; treat misconversion of time as POT error"], "accepted": ["0.3 A"],
     "working": ["energy transferred = current × voltage × time", "17 000 = current × 7.2 × 8400", "current = 17 000 ÷ (7.2 × 8400)", "current = 0.28 A"]},
    {"swap": [["gains 14 kJ of energy", "gains 11 kJ of energy"]], "answer": {"v": ["0.18"], "u": "A"},
     "ms": ["substitution into given equation E = IVt e.g. 11 000 = I x 7.2 x 8400 (1)", "rearrangement e.g. current = 11000 / (7.2 x 8400) (1)", "evaluation: current = 0.18 A (allow 0.18...; allow 0.2) (1)", "-1 POT error; treat misconversion of time as POT error"], "accepted": ["0.2 A"],
     "working": ["energy transferred = current × voltage × time", "11 000 = current × 7.2 × 8400", "current = 11 000 ÷ (7.2 × 8400)", "current = 0.18 A"]}],
    lambda s: sf(s["E"] / (7.2 * 8400)))

# Recharging at 2.4 A, answer in minutes
add("IG-PH-1P-2406-Q11bi", [
    {"swap": [["$3.8 \\times 10^{3}$ C", "$4.6 \\times 10^{3}$ C"]], "answer": {"v": ["32"], "u": "minutes"},
     "ms": ["substitution OR rearrangement (1)", "evaluation in seconds: 1900 s (1)", "conversion to minutes: 32 minutes (1)", "e.g. 4.6 x 10^3 = 2.4 x t OR t = Q/I"],
     "accepted": ["1920, 1917 s", "31 to 32 minutes", "last mark independent, ecf"],
     "er_comment": "Most scored 2 or 3 marking points. Weaker candidates could not rearrange and gave the reciprocal, and tended to miss the seconds to minutes conversion.",
     "working": ["charge = current × time", "4.6 × 10³ = 2.4 × time", "time = 4.6 × 10³ ÷ 2.4", "time = 1917 s", "time = 1917 ÷ 60 minutes", "time = 32 minutes"]},
    {"swap": [["$3.8 \\times 10^{3}$ C", "$3.1 \\times 10^{3}$ C"]], "answer": {"v": ["22"], "u": "minutes"},
     "ms": ["substitution OR rearrangement (1)", "evaluation in seconds: 1300 s (1)", "conversion to minutes: 22 minutes (1)", "e.g. 3.1 x 10^3 = 2.4 x t OR t = Q/I"],
     "accepted": ["1290, 1292 s", "21 to 22 minutes", "last mark independent, ecf"],
     "er_comment": "Most scored 2 or 3 marking points. Weaker candidates could not rearrange and gave the reciprocal, and tended to miss the seconds to minutes conversion.",
     "working": ["charge = current × time", "3.1 × 10³ = 2.4 × time", "time = 3.1 × 10³ ÷ 2.4", "time = 1292 s", "time = 1292 ÷ 60 minutes", "time = 22 minutes"]}],
    lambda s: round(s["Q"] / 2.4 / 60))

# Equipment on 230 V mains
add("IG-PH-1P-2411-Q3bii", [
    {"swap": [["power of 350 W", "power of 420 W"]], "answer": {"v": ["1.8"], "u": "A"},
     "ms": ["substitution OR rearrangement, e.g. 420 = current x 230 (1)", "evaluation, current = 1.8 A (allow 1.83...) (1)"], "accepted": ["1.83"],
     "working": ["power = current × voltage", "420 = current × 230", "current = 420 ÷ 230", "current = 1.8 A"]},
    {"swap": [["power of 350 W", "power of 280 W"]], "answer": {"v": ["1.2"], "u": "A"},
     "ms": ["substitution OR rearrangement, e.g. 280 = current x 230 (1)", "evaluation, current = 1.2 A (allow 1.22...) (1)"], "accepted": ["1.22"],
     "working": ["power = current × voltage", "280 = current × 230", "current = 280 ÷ 230", "current = 1.2 A"]}],
    lambda s: sf(s["P"] / 230))

# Electron accelerated between electrodes (show that): energy and the target change together
add("IG-PH-1P-2506-Q11aii", [
    {"swap": [["gains $1.0 \\times 10^{-16}$ J", "gains $1.1 \\times 10^{-16}$ J"], ["about 600 V", "about 700 V"]], "answer": {"v": ["687.5"], "u": "V"},
     "ms": ["substitution into E = Q x V, e.g. 1.1e-16 = 1.6e-19 x V (1)", "rearrangement V = 1.1e-16 / 1.6e-19 (1)", "evaluation to at least 2 s.f., V = 690 (V) (687.5) (1)"],
     "er_comment": "Well answered with occasional power-of-ten errors; weaker candidates mishandled division in standard form. Evaluate to more significant figures than the 700 V given.",
     "working": ["energy transferred = charge × voltage", "1.1 × 10⁻¹⁶ = 1.6 × 10⁻¹⁹ × voltage", "voltage = 1.1 × 10⁻¹⁶ ÷ (1.6 × 10⁻¹⁹)", "voltage = 687.5 V"]},
    {"swap": [["gains $1.0 \\times 10^{-16}$ J", "gains $1.4 \\times 10^{-16}$ J"], ["about 600 V", "about 900 V"]], "answer": {"v": ["875"], "u": "V"},
     "ms": ["substitution into E = Q x V, e.g. 1.4e-16 = 1.6e-19 x V (1)", "rearrangement V = 1.4e-16 / 1.6e-19 (1)", "evaluation to at least 2 s.f., V = 875 (V) (1)"],
     "er_comment": "Well answered with occasional power-of-ten errors; weaker candidates mishandled division in standard form. Evaluate to more significant figures than the 900 V given.",
     "working": ["energy transferred = charge × voltage", "1.4 × 10⁻¹⁶ = 1.6 × 10⁻¹⁹ × voltage", "voltage = 1.4 × 10⁻¹⁶ ÷ (1.6 × 10⁻¹⁹)", "voltage = 875 V"]}],
    lambda s: s["E"] / 1.6e-19)

# Current through R in mA (truncating still gives a different 3 s.f. value, so rounding stays tested)
add("IG-PH-1P-2511-Q7bii", [
    {"swap": [["resistor R is 800 $\\Omega$", "resistor R is 820 $\\Omega$"]], "answer": {"v": ["2.3"], "u": "mA"},
     "ms": ["substitution, e.g. 1.9 = current x 820 OR I = V / R (1)", "rearrangement, e.g. current = 1.9 / 820 (1)", "evaluation in milliamps: 2.3 mA (1; marked independently)", "0.002317, 0.00232, 0.00231, 0.0023 score 2 marks"],
     "accepted": ["2.317, 2.32 mA", "2.31 mA condoned"],
     "working": ["voltage = current × resistance", "1.9 = current × 820", "current = 1.9 ÷ 820", "current = 0.002317 A", "current = 2.3 mA"]},
    {"swap": [["resistor R is 800 $\\Omega$", "resistor R is 720 $\\Omega$"]], "answer": {"v": ["2.6"], "u": "mA"},
     "ms": ["substitution, e.g. 1.9 = current x 720 OR I = V / R (1)", "rearrangement, e.g. current = 1.9 / 720 (1)", "evaluation in milliamps: 2.6 mA (1; marked independently)", "0.002639, 0.00264, 0.00263, 0.0026 score 2 marks"],
     "accepted": ["2.639, 2.64 mA", "2.63 mA condoned"],
     "working": ["voltage = current × resistance", "1.9 = current × 720", "current = 1.9 ÷ 720", "current = 0.002639 A", "current = 2.6 mA"]}],
    lambda s: sf(1.9 / s["R"] * 1000))

# Coulombmeter reading -9.4 x 10^-9 C stays; only the time changes
add("IG-PH-2P-2001-Q4biii", [
    {"swap": [["time of 12 s", "time of 15 s"]], "answer": {"v": ["6.3e-10"], "u": "A"},
     "ms": ["substitution: $(-)9.4 \\times 10^{-9} = I \\times 15$ (1)", "rearrangement: $I = (-)9.4 \\times 10^{-9} / 15$ (1)", "evaluation: $(-)6.3 \\times 10^{-10}$ A (6.26...) (1)", "-1 for POT error"], "accepted": ["sign may be omitted"],
     "working": ["charge = current × time", "9.4 × 10⁻⁹ = current × 15", "current = 9.4 × 10⁻⁹ ÷ 15", "current = 6.3 × 10⁻¹⁰ A"]},
    {"swap": [["time of 12 s", "time of 11 s"]], "answer": {"v": ["8.5e-10"], "u": "A"},
     "ms": ["substitution: $(-)9.4 \\times 10^{-9} = I \\times 11$ (1)", "rearrangement: $I = (-)9.4 \\times 10^{-9} / 11$ (1)", "evaluation: $(-)8.5 \\times 10^{-10}$ A (8.54...) (1)", "-1 for POT error"], "accepted": ["sign may be omitted"],
     "working": ["charge = current × time", "9.4 × 10⁻⁹ = current × 11", "current = 9.4 × 10⁻⁹ ÷ 11", "current = 8.5 × 10⁻¹⁰ A"]}],
    lambda s: sf(9.4e-9 / s["t"]))

# Metal ball between plates: charge stays, time changes
add("IG-PH-2P-2011-Q2cii", [
    {"swap": [["takes 0.45 seconds", "takes 0.38 seconds"]], "answer": {"v": ["1.3e-5"], "u": "A"},
     "ms": ["substitution and rearrangement: current = 5.1 x 10^-6 / 0.38 (1)", "evaluation: 1.3 x 10^-5 (A) (allow 1.3(4) x 10^-5; allow factor of 2 either way; POT error scores -1) (1)"],
     "working": ["charge = current × time", "5.1 × 10⁻⁶ = current × 0.38", "current = 5.1 × 10⁻⁶ ÷ 0.38", "current = 1.3 × 10⁻⁵ A"]},
    {"swap": [["takes 0.45 seconds", "takes 0.55 seconds"]], "answer": {"v": ["9.3e-6"], "u": "A"},
     "ms": ["substitution and rearrangement: current = 5.1 x 10^-6 / 0.55 (1)", "evaluation: 9.3 x 10^-6 (A) (allow 9.27 x 10^-6; allow factor of 2 either way; POT error scores -1) (1)"],
     "working": ["charge = current × time", "5.1 × 10⁻⁶ = current × 0.55", "current = 5.1 × 10⁻⁶ ÷ 0.55", "current = 9.3 × 10⁻⁶ A"]}],
    lambda s: sf(5.1e-6 / s["t"]))

# Charged plastic tube: 4.3 mC stays, energy changes
add("IG-PH-2P-2106-Q3d", [
    {"swap": [["tube is 3.7 J", "tube is 3.2 J"]], "answer": {"v": ["740"], "u": "V"},
     "ms": ["recall of equation energy = charge x voltage (1)", "substitution or re-arrangement (1)", "evaluation (1)", "correct answer = 740 (V); e.g. voltage = 3.2 / 0.0043 = 744.186... (V)"], "accepted": ["standard symbols e.g. E = Q x V"],
     "working": ["energy transferred = charge × voltage", "3.2 = 0.0043 × voltage", "voltage = 3.2 ÷ 0.0043", "voltage = 740 V"]},
    {"swap": [["tube is 3.7 J", "tube is 4.1 J"]], "answer": {"v": ["950"], "u": "V"},
     "ms": ["recall of equation energy = charge x voltage (1)", "substitution or re-arrangement (1)", "evaluation (1)", "correct answer = 950 (V); e.g. voltage = 4.1 / 0.0043 = 953.488... (V)"], "accepted": ["standard symbols e.g. E = Q x V"],
     "working": ["energy transferred = charge × voltage", "4.1 = 0.0043 × voltage", "voltage = 4.1 ÷ 0.0043", "voltage = 950 V"]}],
    lambda s: sf(s["E"] / 4.3e-3))

# Van de Graaff dome: 15 s and 120 kV stay, energy changes (truncating gives a different 2 s.f. value)
add("IG-PH-2P-2201-R-Q8aii", [
    {"swap": [["gains 0.50 J of energy", "gains 0.70 J of energy"]], "answer": {"v": ["3.9e-7"], "u": "A"},
     "ms": ["substitution into E = V x I x t (1)", "rearrangement (1)", "evaluation (1)", "e.g. 0.70 = 120 000 x I x 15; I = 3.9 x 10^-7 A"], "accepted": ["0.000 000 389 A", "3.8 x 10^-7 A condoned"],
     "working": ["energy transferred = current × voltage × time", "0.70 = current × 120 000 × 15", "current = 0.70 ÷ (120 000 × 15)", "current = 3.9 × 10⁻⁷ A"]},
    {"swap": [["gains 0.50 J of energy", "gains 0.55 J of energy"]], "answer": {"v": ["3.1e-7"], "u": "A"},
     "ms": ["substitution into E = V x I x t (1)", "rearrangement (1)", "evaluation (1)", "e.g. 0.55 = 120 000 x I x 15; I = 3.1 x 10^-7 A"], "accepted": ["0.000 000 306 A", "3.0 x 10^-7 A condoned"],
     "working": ["energy transferred = current × voltage × time", "0.55 = current × 120 000 × 15", "current = 0.55 ÷ (120 000 × 15)", "current = 3.1 × 10⁻⁷ A"]}],
    lambda s: sf(s["E"] / (120000 * 15)))

# Charger X label: output current changes (same swaps and order in Q3aii, magnetism.json); charger Y's 2.1 A is still larger
CHARGER = [[["| Output current | 1.2 A |", "| Output current | 1.5 A |"]], [["| Output current | 1.2 A |", "| Output current | 1.3 A |"]]]
add("IG-PH-2P-2206-Q3ai", [
    {"swap": CHARGER[0], "answer": {"v": ["7.5"], "u": "W"},
     "ms": ["substitution (1)", "evaluation (1)", "e.g. P = 1.5 x 5.0 = 7.5 W"], "accepted": [],
     "working": ["power = current × voltage", "power = 1.5 × 5.0", "power = 7.5 W"]},
    {"swap": CHARGER[1], "answer": {"v": ["6.5"], "u": "W"},
     "ms": ["substitution (1)", "evaluation (1)", "e.g. P = 1.3 x 5.0 = 6.5 W"], "accepted": [],
     "working": ["power = current × voltage", "power = 1.3 × 5.0", "power = 6.5 W"]}],
    lambda s: s["I"] * 5.0)

add("IG-PH-2P-2206-Q3bii", [
    {"swap": CHARGER[0], "answer": {"v": ["117"], "u": "minutes"},
     "ms": ["substitution of 1.5 A for current (1)", "correct evaluation in seconds (1)", "evaluation in minutes (1), marked independently", "e.g. 10500 = 1.5 x t; t = 7000 s = 120 minutes (117 or 116.67 allowed; 116 gets 2 marks only)"],
     "accepted": ["117", "116.67", "fractional minutes e.g. 116 2/3", "116:40"],
     "er_comment": "Candidates needed the output current (1.5 A), not the input current; the seconds to minutes conversion was unusual yet most did it correctly.",
     "working": ["charge = current × time", "10 500 = 1.5 × time", "time = 10 500 ÷ 1.5", "time = 7000 s", "time = 7000 ÷ 60 minutes", "time = 117 minutes"]},
    {"swap": CHARGER[1], "answer": {"v": ["135"], "u": "minutes"},
     "ms": ["substitution of 1.3 A for current (1)", "correct evaluation in seconds (1)", "evaluation in minutes (1), marked independently", "e.g. 10500 = 1.3 x t; t = 8077 s = 130 minutes (135 or 134.62 allowed; 134 gets 2 marks only)"],
     "accepted": ["135", "134.62", "fractional minutes e.g. 134 8/13", "134:37"],
     "er_comment": "Candidates needed the output current (1.3 A), not the input current; the seconds to minutes conversion was unusual yet most did it correctly.",
     "working": ["charge = current × time", "10 500 = 1.3 × time", "time = 10 500 ÷ 1.3", "time = 8077 s", "time = 8077 ÷ 60 minutes", "time = 135 minutes"]}],
    lambda s: 10500 / s["I"] / 60)

# Spark between buckets: (c)(ii) changes only the time, (c)(iii) only the voltage
add("IG-PH-2P-2101-R-Q7cii", [
    {"swap": [["$9.2 \\times 10^{-3}$ s", "$8.4 \\times 10^{-3}$ s"]], "answer": {"v": ["1.3e-8"], "u": "A"},
     "ms": ["substitution into Q = It (1)", "rearrangement (1)", "evaluation: I = 1.1 × 10^-10 / 8.4 × 10^-3 = 1.3 × 10^-8 (A) (1)"], "accepted": ["1.309 × 10^-8", "-1 for POT error"],
     "working": ["charge = current × time", "1.1 × 10⁻¹⁰ = current × 8.4 × 10⁻³", "current = 1.1 × 10⁻¹⁰ ÷ (8.4 × 10⁻³)", "current = 1.3 × 10⁻⁸ A"]},
    {"swap": [["$9.2 \\times 10^{-3}$ s", "$7.6 \\times 10^{-3}$ s"]], "answer": {"v": ["1.4e-8"], "u": "A"},
     "ms": ["substitution into Q = It (1)", "rearrangement (1)", "evaluation: I = 1.1 × 10^-10 / 7.6 × 10^-3 = 1.4 × 10^-8 (A) (1)"], "accepted": ["1.447 × 10^-8", "-1 for POT error"],
     "working": ["charge = current × time", "1.1 × 10⁻¹⁰ = current × 7.6 × 10⁻³", "current = 1.1 × 10⁻¹⁰ ÷ (7.6 × 10⁻³)", "current = 1.4 × 10⁻⁸ A"]}],
    lambda s: sf(1.1e-10 / s["t"]))

add("IG-PH-2P-2101-R-Q7ciii", [
    {"swap": [["buckets is 1.7 kV", "buckets is 1.9 kV"]], "answer": {"v": ["2.1e-7"], "u": "J"},
     "ms": ["substitution into E = QV (1)", "conversion of kV to V: 1900 (1)", "evaluation: 2.1 × 10^-7 (J) (1)"], "accepted": ["2.09 × 10^-7", "valid substitution into E = VIt", "-1 for POT error"],
     "working": ["energy transferred = charge × voltage", "energy transferred = 1.1 × 10⁻¹⁰ × 1900", "energy transferred = 2.1 × 10⁻⁷ J"]},
    {"swap": [["buckets is 1.7 kV", "buckets is 1.4 kV"]], "answer": {"v": ["1.5e-7"], "u": "J"},
     "ms": ["substitution into E = QV (1)", "conversion of kV to V: 1400 (1)", "evaluation: 1.5 × 10^-7 (J) (1)"], "accepted": ["1.54 × 10^-7", "valid substitution into E = VIt", "-1 for POT error"],
     "working": ["energy transferred = charge × voltage", "energy transferred = 1.1 × 10⁻¹⁰ × 1400", "energy transferred = 1.5 × 10⁻⁷ J"]}],
    lambda s: sf(1.1e-10 * s["V"]))

# Spark between squares of material: current stays, time changes
add("IG-PH-2P-2301-R-Q3dii", [
    {"swap": [["$2.3 \\times 10^{-3}$ s", "$2.7 \\times 10^{-3}$ s"]], "answer": {"v": ["1.2e-8"], "u": "C"},
     "ms": ["substitution: Q = 4.3 × 10^-6 × 2.7 × 10^-3 (1)", "evaluation: Q = 1.2 × 10^-8 C (1)", "-1 for power of ten error"], "accepted": ["1.16 × 10^-8 C", "prefixes e.g. 12 nC"],
     "working": ["charge = current × time", "charge = 4.3 × 10⁻⁶ × 2.7 × 10⁻³", "charge = 1.2 × 10⁻⁸ C"]},
    {"swap": [["$2.3 \\times 10^{-3}$ s", "$1.8 \\times 10^{-3}$ s"]], "answer": {"v": ["7.7e-9"], "u": "C"},
     "ms": ["substitution: Q = 4.3 × 10^-6 × 1.8 × 10^-3 (1)", "evaluation: Q = 7.7 × 10^-9 C (1)", "-1 for power of ten error"], "accepted": ["7.74 × 10^-9 C", "prefixes e.g. 7.7 nC"],
     "working": ["charge = current × time", "charge = 4.3 × 10⁻⁶ × 1.8 × 10⁻³", "charge = 7.7 × 10⁻⁹ C"]}],
    lambda s: sf(4.3e-6 * s["t"]))

# Sponge pad: 6000 V stays, energy changes
add("IG-PH-2P-2306-R-Q3bi", [
    {"swap": [["stores 5.0 mJ", "stores 4.0 mJ"]], "answer": {"v": ["6.7e-7"], "u": "C"},
     "ms": ["substitution into energy = charge x voltage (1)", "rearrangement (1)", "evaluation: charge = 6.7 x 10^-7 C (allow 7 x 10^-7, 6.66... x 10^-7) (1)",
            "e.g. (0.00)4 = charge x 6000; charge = (0.00)4 / 6000; ignore unit conversions until evaluation; -1 for power of ten error (3)"], "accepted": ["7 x 10^-7", "6.66... x 10^-7"],
     "working": ["energy transferred = charge × voltage", "0.0040 = charge × 6000", "charge = 0.0040 ÷ 6000", "charge = 6.7 × 10⁻⁷ C"]},
    {"swap": [["stores 5.0 mJ", "stores 7.0 mJ"]], "answer": {"v": ["1.2e-6"], "u": "C"},
     "ms": ["substitution into energy = charge x voltage (1)", "rearrangement (1)", "evaluation: charge = 1.2 x 10^-6 C (allow 1 x 10^-6, 1.16... x 10^-6) (1)",
            "e.g. (0.00)7 = charge x 6000; charge = (0.00)7 / 6000; ignore unit conversions until evaluation; -1 for power of ten error (3)"], "accepted": ["1 x 10^-6", "1.16... x 10^-6"],
     "working": ["energy transferred = charge × voltage", "0.0070 = charge × 6000", "charge = 0.0070 ÷ 6000", "charge = 1.2 × 10⁻⁶ C"]}],
    lambda s: sf(s["E"] / 6000))

# Ammeter current stays, time changes
add("IG-PH-2P-2411-Q2biii", [
    {"swap": [["lasts for 3.7 ms", "lasts for 4.2 ms"]], "answer": {"v": ["2.9e-8"], "u": "C"},
     "ms": ["conversion of ms to s (1)", "substitution (1)", "correct evaluation: charge = 6.8 × 10^-6 × 4.2 × 10^-3 = 2.856 × 10^-8 C; correct answer 2.9 × 10^-8 C (1)", "marks independent; ECF from missing or wrong conversion"],
     "accepted": ["answer in decimal or standard form", "any incorrect answer that rounds to 2.9 × 10^n for 2 marks"],
     "working": ["charge = current × time", "charge = 6.8 × 10⁻⁶ × 4.2 × 10⁻³", "charge = 2.856 × 10⁻⁸ C", "charge = 2.9 × 10⁻⁸ C"]},
    {"swap": [["lasts for 3.7 ms", "lasts for 3.3 ms"]], "answer": {"v": ["2.2e-8"], "u": "C"},
     "ms": ["conversion of ms to s (1)", "substitution (1)", "correct evaluation: charge = 6.8 × 10^-6 × 3.3 × 10^-3 = 2.244 × 10^-8 C; correct answer 2.2 × 10^-8 C (1)", "marks independent; ECF from missing or wrong conversion"],
     "accepted": ["answer in decimal or standard form", "any incorrect answer that rounds to 2.2 × 10^n for 2 marks"],
     "working": ["charge = current × time", "charge = 6.8 × 10⁻⁶ × 3.3 × 10⁻³", "charge = 2.244 × 10⁻⁸ C", "charge = 2.2 × 10⁻⁸ C"]}],
    lambda s: sf(6.8e-6 * s["t"]))

# Solar panel: charge stays, current changes (exact answers, as the original)
add("IG-PH-2P-2506-Q3d", [
    {"swap": [["maximum current of 15 A", "maximum current of 12 A"]], "answer": {"v": ["30000"], "u": "s"},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation: 30 000 s (1)", "-1 for power of ten error"],
     "working": ["charge transferred = current × time", "360 000 = 12 × time", "time = 360 000 ÷ 12", "time = 30 000 s"]},
    {"swap": [["maximum current of 15 A", "maximum current of 18 A"]], "answer": {"v": ["20000"], "u": "s"},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation: 20 000 s (1)", "-1 for power of ten error"],
     "working": ["charge transferred = current × time", "360 000 = 18 × time", "time = 360 000 ÷ 18", "time = 20 000 s"]}],
    lambda s: 360000 / s["I"])

# Independent recalculation inputs per version (read from the swapped values, not from the answers)
IN = {
    "IG-PH-1P-2001-Q3ciii": [{"R": 12}, {"R": 14}],
    "IG-PH-1P-2011-R-Q5bii": [{"P": 2500}, {"P": 2000}],
    "IG-PH-1P-2011-R-Q5biii": [{"P": 2500, "n": 46}, {"P": 2000, "n": 40}],
    "IG-PH-1P-2101-Q4cii": [{"I": 9.3}, {"I": 7.8}],
    "IG-PH-1P-2111-Q2cii": [{"P": 1800}, {"P": 1200}],
    "IG-PH-1P-2201-R-Q9cii": [{"E": 3.7}, {"E": 3.2}],
    "IG-PH-1P-2206-R-Q10bi": [{"t": 0.66}, {"t": 0.92}],
    "IG-PH-1P-2206-R-Q10bii": [{"E": 2.6e-6}, {"E": 1.9e-6}],
    "IG-PH-1P-2301-R-Q6cii": [{"I": 2.4}, {"I": 3.4}],
    "IG-PH-1P-2306-Q7b": [{"V": 7.1, "I": 4.1}, {"V": 7.3, "I": 3.9}],
    "IG-PH-1P-2311-Q4di": [{"E": 150}, {"E": 100}],
    "IG-PH-1P-2406-R-Q2bii": [{"I": 9}, {"I": 13}],
    "IG-PH-1P-2406-R-Q10c": [{"E": 17000}, {"E": 11000}],
    "IG-PH-1P-2406-Q11bi": [{"Q": 4.6e3}, {"Q": 3.1e3}],
    "IG-PH-1P-2411-Q3bii": [{"P": 420}, {"P": 280}],
    "IG-PH-1P-2506-Q11aii": [{"E": 1.1e-16}, {"E": 1.4e-16}],
    "IG-PH-1P-2511-Q7bii": [{"R": 820}, {"R": 720}],
    "IG-PH-2P-2001-Q4biii": [{"t": 15}, {"t": 11}],
    "IG-PH-2P-2011-Q2cii": [{"t": 0.38}, {"t": 0.55}],
    "IG-PH-2P-2106-Q3d": [{"E": 3.2}, {"E": 4.1}],
    "IG-PH-2P-2201-R-Q8aii": [{"E": 0.70}, {"E": 0.55}],
    "IG-PH-2P-2206-Q3ai": [{"I": 1.5}, {"I": 1.3}],
    "IG-PH-2P-2206-Q3bii": [{"I": 1.5}, {"I": 1.3}],
    "IG-PH-2P-2101-R-Q7cii": [{"t": 8.4e-3}, {"t": 7.6e-3}],
    "IG-PH-2P-2101-R-Q7ciii": [{"V": 1900}, {"V": 1400}],
    "IG-PH-2P-2301-R-Q3dii": [{"t": 2.7e-3}, {"t": 1.8e-3}],
    "IG-PH-2P-2306-R-Q3bi": [{"E": 4.0e-3}, {"E": 7.0e-3}],
    "IG-PH-2P-2411-Q2biii": [{"t": 4.2e-3}, {"t": 3.3e-3}],
    "IG-PH-2P-2506-Q3d": [{"I": 12}, {"I": 18}],
}
if __name__ == "__main__":
    bad = 0
    for pid, d in V.items():
        for k, ver in enumerate(d["versions"]):
            got = d["_calc"](IN[pid][k]); want = float(ver["answer"]["v"][0])
            if abs(got - want) > abs(want) * 0.005: bad += 1; print("ANSWER", pid, k + 1, got, want)
    out = {pid: {"versions": d["versions"]} for pid, d in V.items()}
    os.makedirs(ROOT + "/data/exam/new-numbers", exist_ok=True)
    json.dump(out, open(ROOT + "/data/exam/new-numbers/electricity.json", "w"), ensure_ascii=False, indent=1)
    print(len(out), "parts,", sum(len(d["versions"]) for d in out.values()), "versions,", bad, "answers disagree")
