"""New-number versions of released Energy calculations, for "Attempt again" (John, 28 Dec 2026: small changes
to the numbers only, nothing that changes the meaning; only questions that are easy to change).
Each version: swap (applied to the part's own text and the blocks it needs), answer, ms, working.
Real data stays as given (named power stations, the 2013 meteor, the electron mass, the alpha particle mass, g = 10 N/kg);
numbers shown in a diagram are never changed. Run tools/exam/check_new_numbers.py after."""
import json, os, math
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = {}
def add(pid, ver, calc):
    """calc(version) recomputes the answer independently; the check compares it with answer.v[0]."""
    V[pid] = {"versions": ver, "_calc": calc}
def sf(x, n): return float("%.*g" % (n, x))
NB = "\u202f"  # narrow no-break space, as the paper's text uses in 590 000

# Energy transferred by a lamp in 45 s at 4.0 V, to 2 s.f. (the row's power is kept equal to V x I)
add("IG-PH-1P-1906-Q6bii", [
    {"swap": [["| 4.0 | 0.90 | 3.6 |", "| 4.0 | 0.85 | 3.4 |"]], "answer": {"v": ["150"], "u": "J"},
     "ms": ["correctly evaluated energy (153 J) (1)", "given to 2 significant figures (150 J) (1)"],
     "working": ["energy = power × time", "energy = 3.4 × 45", "energy = 153 J", "energy = 150 J (2 s.f.)"]},
    {"swap": [["| 4.0 | 0.90 | 3.6 |", "| 4.0 | 0.95 | 3.8 |"]], "answer": {"v": ["170"], "u": "J"},
     "ms": ["correctly evaluated energy (171 J) (1)", "given to 2 significant figures (170 J) (1)"],
     "working": ["energy = power × time", "energy = 3.8 × 45", "energy = 171 J", "energy = 170 J (2 s.f.)"]}],
    lambda s: sf(s["P"] * 45, 2))

# GPE of a ball of dough 92 cm above the floor (92 cm is on the diagram, so only the mass changes)
add("IG-PH-1P-1906-Q12a", [
    {"swap": [["mass 580 g", "mass 620 g"]], "answer": {"v": ["5.7"], "u": "J"},
     "ms": ["substitution into GPE = mass x g x height (1)", "at least one quantity correctly converted to SI units (mass 0.620 kg or height 0.92 m) (1)", "correct evaluation: 5.7 J (1)"],
     "accepted": ["5.6, 5.70, 5.704, 5.59", "g = 9.8 or 9.81"],
     "working": ["GPE = mass × g × height", "GPE = 0.620 × 10 × 0.92", "GPE = 5.704 J", "GPE = 5.7 J"]},
    {"swap": [["mass 580 g", "mass 540 g"]], "answer": {"v": ["5.0"], "u": "J"},
     "ms": ["substitution into GPE = mass x g x height (1)", "at least one quantity correctly converted to SI units (mass 0.540 kg or height 0.92 m) (1)", "correct evaluation: 5.0 J (1)"],
     "accepted": ["4.9, 4.97, 4.968, 4.87", "g = 9.8 or 9.81"],
     "working": ["GPE = mass × g × height", "GPE = 0.540 × 10 × 0.92", "GPE = 4.968 J", "GPE = 5.0 J"]}],
    lambda s: sf(s["m"] * 10 * 0.92, 2))

# Braking distance of a truck: braking force 46 000 N (in the stem), KE changes
add("IG-PH-1P-2001-R-Q3bii", [
    {"swap": [["590" + NB + "000 J", "620" + NB + "000 J"]], "answer": {"v": ["13"], "u": "m"},
     "ms": ["substitution; allow substitute and rearrange in either order (1)", "rearrangement (1)", "evaluation: 620000 = 46000 x distance, d = 620000/46000 = 13 m; allow 13.5, 13.48 (1)"],
     "accepted": ["13.5 m", "13.48 m"],
     "working": ["work done = force × distance", "620 000 = 46 000 × distance", "distance = 620 000 ÷ 46 000", "distance = 13.48 m", "distance = 13 m"]},
    {"swap": [["590" + NB + "000 J", "550" + NB + "000 J"]], "answer": {"v": ["12"], "u": "m"},
     "ms": ["substitution; allow substitute and rearrange in either order (1)", "rearrangement (1)", "evaluation: 550000 = 46000 x distance, d = 550000/46000 = 12 m; allow 12.0, 11.96 (1)"],
     "accepted": ["12.0 m", "11.96 m"],
     "working": ["work done = force × distance", "550 000 = 46 000 × distance", "distance = 550 000 ÷ 46 000", "distance = 11.96 m", "distance = 12 m"]}],
    lambda s: sf(s["E"] / 46000, 2))

# Efficiency of a fan: 12 V, 0.25 A for 12 s, 25 J of KE
add("IG-PH-1P-2201-Q12a", [
    {"swap": [["gains 25 J", "gains 26 J"]], "answer": {"v": ["72"], "u": "%"},
     "ms": ["calculation of energy transferred by battery: 36 J seen (1)", "efficiency formula stated (seen or implied) (1)", "correct substitution (ecf from battery energy) (1)", "evaluation: 72% (1)"],
     "accepted": ["70", "72.2..."],
     "working": ["energy transferred = current × voltage × time", "energy transferred = 0.25 × 12 × 12", "energy transferred = 36 J",
                 "efficiency = (useful energy output ÷ total energy output) × 100%", "efficiency = (26 ÷ 36) × 100%", "efficiency = 72%"]},
    {"swap": [["for 12 seconds", "for 15 seconds"]], "answer": {"v": ["56"], "u": "%"},
     "ms": ["calculation of energy transferred by battery: 45 J seen (1)", "efficiency formula stated (seen or implied) (1)", "correct substitution (ecf from battery energy) (1)", "evaluation: 56% (1)"],
     "accepted": ["60", "55.6..."],
     "working": ["energy transferred = current × voltage × time", "energy transferred = 0.25 × 12 × 15", "energy transferred = 45 J",
                 "efficiency = (useful energy output ÷ total energy output) × 100%", "efficiency = (25 ÷ 45) × 100%", "efficiency = 56%"]}],
    lambda s: round(s["E"] / (0.25 * 12 * s["t"]) * 100))

# Mean accelerating force on a toy car: 45 J over 7.5 m (45 J is used by (c)(i), so only the distance changes)
add("IG-PH-1P-2206-Q8cii", [
    {"swap": [["distance of 7.5 m", "distance of 5.0 m"]], "answer": {"v": ["9.0"], "u": "N"},
     "ms": ["substitution into work done = force × distance: 45 = force × 5.0 (1)", "rearrangement: force = 45 / 5.0 (1)", "evaluation: 9.0 (N) (1)"],
     "accepted": ["9 (N)"],
     "working": ["work done = force × distance", "45 = force × 5.0", "force = 45 ÷ 5.0", "force = 9.0 N"]},
    {"swap": [["distance of 7.5 m", "distance of 9.0 m"]], "answer": {"v": ["5.0"], "u": "N"},
     "ms": ["substitution into work done = force × distance: 45 = force × 9.0 (1)", "rearrangement: force = 45 / 9.0 (1)", "evaluation: 5.0 (N) (1)"],
     "accepted": ["5 (N)"],
     "working": ["work done = force × distance", "45 = force × 9.0", "force = 45 ÷ 9.0", "force = 5.0 N"]}],
    lambda s: 45 / s["d"])

# Alpha particle KE (mass 6.6 x 10^-27 kg is real; the speed changes). The stem is shared with (c)(ii), versioned to match.
AS = [["$2.1 \\times 10^{7}$ m/s", "$1.8 \\times 10^{7}$ m/s"], ["$2.1 \\times 10^{7}$ m/s", "$1.9 \\times 10^{7}$ m/s"]]
add("IG-PH-1P-2301-R-Q9ci", [
    {"swap": [AS[0]], "answer": {"v": ["1.1e-12"], "u": "J"},
     "ms": ["recall of KE = 1/2 m v^2 (1)", "substitution (1)", "correct evaluation (1); -1 POT error", "correct answer: 1.1 x 10^-12 J; e.g. 1/2 x 6.6e-27 x (1.8e7)^2 = 1.0692e-12 J"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 6.6 × 10⁻²⁷ × (1.8 × 10⁷)²", "kinetic energy = 1.07 × 10⁻¹² J", "kinetic energy = 1.1 × 10⁻¹² J"]},
    {"swap": [AS[1]], "answer": {"v": ["1.2e-12"], "u": "J"},
     "ms": ["recall of KE = 1/2 m v^2 (1)", "substitution (1)", "correct evaluation (1); -1 POT error", "correct answer: 1.2 x 10^-12 J; e.g. 1/2 x 6.6e-27 x (1.9e7)^2 = 1.1913e-12 J"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 6.6 × 10⁻²⁷ × (1.9 × 10⁷)²", "kinetic energy = 1.19 × 10⁻¹² J", "kinetic energy = 1.2 × 10⁻¹² J"]}],
    lambda s: sf(0.5 * 6.6e-27 * s["v"] ** 2, 2))
add("IG-PH-1P-2301-R-Q9cii", [
    {"swap": [AS[0]], "answer": {"v": ["1.1e-12"], "u": "J"},
     "ms": ["candidate's answer for (i) (1); e.g. 1.1 x 10^-12 J"],
     "working": ["work done = kinetic energy lost (final speed = 0 m/s)", "work done = 1.1 × 10⁻¹² J"]},
    {"swap": [AS[1]], "answer": {"v": ["1.2e-12"], "u": "J"},
     "ms": ["candidate's answer for (i) (1); e.g. 1.2 x 10^-12 J"],
     "working": ["work done = kinetic energy lost (final speed = 0 m/s)", "work done = 1.2 × 10⁻¹² J"]}],
    lambda s: sf(0.5 * 6.6e-27 * s["v"] ** 2, 2))

# Force from a winch: 41 kJ of work over 15 m
add("IG-PH-1P-2301-Q3aii", [
    {"swap": [["41 kJ", "44 kJ"]], "answer": {"v": ["2900"], "u": "N"},
     "ms": ["substitution e.g. 44000 = force × 15 (1)", "rearrangement e.g. force = 44000 / 15 (1)", "evaluation: 2900 (N) (1)"],
     "accepted": ["more significant figures e.g. 2933.3…"],
     "working": ["work done = force × distance", "44 000 = force × 15", "force = 44 000 ÷ 15", "force = 2933 N", "force = 2900 N"]},
    {"swap": [["41 kJ", "38 kJ"]], "answer": {"v": ["2500"], "u": "N"},
     "ms": ["substitution e.g. 38000 = force × 15 (1)", "rearrangement e.g. force = 38000 / 15 (1)", "evaluation: 2500 (N) (1)"],
     "accepted": ["more significant figures e.g. 2533.3…"],
     "working": ["work done = force × distance", "38 000 = force × 15", "force = 38 000 ÷ 15", "force = 2533 N", "force = 2500 N"]}],
    lambda s: sf(s["W"] / 15, 2))

# Height a load is lifted: 3.2 J of GPE (shared with (a)(iii)), so only the mass changes
add("IG-PH-1P-2306-R-Q3aii", [
    {"swap": [["mass of 400 g", "mass of 500 g"]], "answer": {"v": ["0.64"], "u": "m"},
     "ms": ["substitution, e.g. 3.2 = 0.50 x 10 x h (1)", "rearrangement, h = 3.2 / (0.50 x 10) (in either order) (1)", "evaluation: 0.64 m (accept 1 sf 0.6; 0.652, 0.653 or 0.65 if g = 9.8(1)) (1)", "-1 for POT error from not converting g to kg, but not if due to a physics error such as missing g"],
     "accepted": ["0.6", "0.652", "0.653", "0.65 if g = 9.8 or 9.81 used"],
     "working": ["GPE = mass × g × height", "3.2 = 0.50 × 10 × height", "height = 3.2 ÷ (0.50 × 10)", "height = 0.64 m"]},
    {"swap": [["mass of 400 g", "mass of 320 g"]], "answer": {"v": ["1.0"], "u": "m"},
     "ms": ["substitution, e.g. 3.2 = 0.32 x 10 x h (1)", "rearrangement, h = 3.2 / (0.32 x 10) (in either order) (1)", "evaluation: 1.0 m (accept 1 sf 1; 1.019, 1.020 or 1.02 if g = 9.8(1)) (1)", "-1 for POT error from not converting g to kg, but not if due to a physics error such as missing g"],
     "accepted": ["1", "1.019", "1.020", "1.02 if g = 9.8 or 9.81 used"],
     "working": ["GPE = mass × g × height", "3.2 = 0.32 × 10 × height", "height = 3.2 ÷ (0.32 × 10)", "height = 1.0 m"]}],
    lambda s: 3.2 / (s["m"] * 10))

# Television on standby for 12 hours
add("IG-PH-1P-2306-Q3a", [
    {"swap": [["is 0.27 W", "is 0.32 W"]], "answer": {"v": ["14000"], "u": "J"},
     "ms": ["substitution into formula (1)", "rearrangement, E = P x t (1)", "correct evaluation, 0.32 x 43 200 = 14 000 J (1)"],
     "accepted": ["13 800, 13 820, 13 824 J", "-1 for not converting or incorrectly converting units", "evidence of 43 200 seen scores 1 if no other mark", "3.84 J, 230.4 J or rounded values score 2"],
     "working": ["power = energy transferred ÷ time", "time = 12 × 60 × 60 = 43 200 s", "0.32 = energy transferred ÷ 43 200", "energy transferred = 0.32 × 43 200", "energy transferred = 13 824 J", "energy transferred = 14 000 J (2 s.f.)"]},
    {"swap": [["is 0.27 W", "is 0.23 W"]], "answer": {"v": ["9900"], "u": "J"},
     "ms": ["substitution into formula (1)", "rearrangement, E = P x t (1)", "correct evaluation, 0.23 x 43 200 = 9900 J (1)"],
     "accepted": ["9940, 9936 J", "-1 for not converting or incorrectly converting units", "evidence of 43 200 seen scores 1 if no other mark", "2.76 J, 165.6 J or rounded values score 2"],
     "working": ["power = energy transferred ÷ time", "time = 12 × 60 × 60 = 43 200 s", "0.23 = energy transferred ÷ 43 200", "energy transferred = 0.23 × 43 200", "energy transferred = 9936 J", "energy transferred = 9900 J (2 s.f.)"]}],
    lambda s: sf(s["P"] * 12 * 3600, 2))

# Energy lost by a marble: GPE at the top minus KE at the bottom
add("IG-PH-1P-2311-Q12bii", [
    {"swap": [["speed of 0.76 m/s", "speed of 0.84 m/s"]], "answer": {"v": ["0.0096"], "u": "J"},
     "ms": ["substitution into GPE formula (allow g = 9.8, 9.81) (1)", "evaluation of GPE (penalise not converting g to kg once only) (1)", "substitution into KE formula (1)", "evaluation of KE (1)", "subtraction to find energy lost (ecf) (1)",
            "e.g. GPE = 0.0055 x 10 x 0.21 = 0.01155 J; KE = 0.5 x 0.0055 x 0.84^2 = 0.0019404 J; energy lost = 0.0096 J (allow 0.00961, 0.0094)", "9.6, 9.61, 9.4 J etc. scores 4"],
     "working": ["GPE = mass × g × height", "GPE = 0.0055 × 10 × 0.21", "GPE = 0.01155 J", "kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 0.0055 × 0.84²", "kinetic energy = 0.00194 J",
                 "energy lost = 0.01155 − 0.00194", "energy lost = 0.0096 J"]},
    {"swap": [["B is 0.21 m", "B is 0.25 m"]], "answer": {"v": ["0.012"], "u": "J"},
     "ms": ["substitution into GPE formula (allow g = 9.8, 9.81) (1)", "evaluation of GPE (penalise not converting g to kg once only) (1)", "substitution into KE formula (1)", "evaluation of KE (1)", "subtraction to find energy lost (ecf) (1)",
            "e.g. GPE = 0.0055 x 10 x 0.25 = 0.01375 J; KE = 0.5 x 0.0055 x 0.76^2 = 0.0015884 J; energy lost = 0.012 J (allow 0.0122, 0.0119)", "12, 12.2, 11.9 J etc. scores 4"],
     "working": ["GPE = mass × g × height", "GPE = 0.0055 × 10 × 0.25", "GPE = 0.01375 J", "kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 0.0055 × 0.76²", "kinetic energy = 0.00159 J",
                 "energy lost = 0.01375 − 0.00159", "energy lost = 0.012 J"]}],
    lambda s: sf(0.0055 * 10 * s["h"] - 0.5 * 0.0055 * s["v"] ** 2, 2))

# Energy wasted heating air in a boiling tube (efficiency 16%, 1800 J useful)
add("IG-PH-1P-2406-R-Q12a", [
    {"swap": [["gains 1800 J", "gains 1500 J"]], "answer": {"v": ["7900"], "u": "J"},
     "ms": ["substitution into given equation efficiency = useful output energy (x 100%) / total output energy (1)", "rearrangement e.g. total output = 1500 / 0.16 (1)", "evaluation of total output energy: 9375 J (-1 POT here) (1)", "evaluation of wasted energy: 9375 - 1500 = 7900 J (allow 7875 J; ecf wrong total output energy) (1)"],
     "accepted": ["7875 J"],
     "working": ["efficiency = useful energy output ÷ total energy output", "0.16 = 1500 ÷ total energy output", "total energy output = 1500 ÷ 0.16", "total energy output = 9375 J", "energy wasted = 9375 − 1500", "energy wasted = 7875 J", "energy wasted = 7900 J"]},
    {"swap": [["efficiency of 16%", "efficiency of 12%"]], "answer": {"v": ["13000"], "u": "J"},
     "ms": ["substitution into given equation efficiency = useful output energy (x 100%) / total output energy (1)", "rearrangement e.g. total output = 1800 / 0.12 (1)", "evaluation of total output energy: 15 000 J (-1 POT here) (1)", "evaluation of wasted energy: 15000 - 1800 = 13 000 J (allow 13 200 J; ecf wrong total output energy) (1)"],
     "accepted": ["13 200 J"],
     "working": ["efficiency = useful energy output ÷ total energy output", "0.12 = 1800 ÷ total energy output", "total energy output = 1800 ÷ 0.12", "total energy output = 15 000 J", "energy wasted = 15 000 − 1800", "energy wasted = 13 200 J", "energy wasted = 13 000 J"]}],
    lambda s: sf(s["U"] / s["e"] - s["U"], 2))

# Athlete's jump: 85 kg at 4.5 m/s. The speed is in the stem shared by (a)(ii), (a)(iii) and (a)(v), so all three change together.
JB = [["upwards velocity of 4.5 m/s", "upwards velocity of 4.2 m/s"], ["upwards velocity of 4.5 m/s", "upwards velocity of 4.8 m/s"]]
add("IG-PH-1P-2411-Q2aii", [
    {"swap": [JB[0], ["at a speed of 4.5 m/s", "at a speed of 4.2 m/s"]], "answer": {"v": ["750"], "u": "J"},
     "ms": ["substitution, e.g. KE = 1/2 x 85 x 4.2^2 (1)", "evaluation, KE = 750 J (allow 749.7) (1)"],
     "accepted": ["749.7"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 85 × 4.2²", "kinetic energy = 749.7 J", "kinetic energy = 750 J"]},
    {"swap": [JB[1], ["at a speed of 4.5 m/s", "at a speed of 4.8 m/s"]], "answer": {"v": ["980"], "u": "J"},
     "ms": ["substitution, e.g. KE = 1/2 x 85 x 4.8^2 (1)", "evaluation, KE = 980 J (allow 979, 979.2) (1)"],
     "accepted": ["979", "979.2"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 85 × 4.8²", "kinetic energy = 979.2 J", "kinetic energy = 980 J"]}],
    lambda s: sf(0.5 * 85 * s["v"] ** 2, 2))
add("IG-PH-1P-2411-Q2aiii", [
    {"swap": [JB[0]], "answer": {"v": ["750"], "u": "J"},
     "ms": ["identical answer to (ii) (expect 750 J; allow ecf from (ii)) (1)"], "accepted": ["ecf from (ii)"],
     "working": ["gain in GPE = kinetic energy lost (speed = 0 m/s at the top)", "gain in GPE = 750 J"]},
    {"swap": [JB[1]], "answer": {"v": ["980"], "u": "J"},
     "ms": ["identical answer to (ii) (expect 980 J; allow ecf from (ii)) (1)"], "accepted": ["ecf from (ii)"],
     "working": ["gain in GPE = kinetic energy lost (speed = 0 m/s at the top)", "gain in GPE = 980 J"]}],
    lambda s: sf(0.5 * 85 * s["v"] ** 2, 2))
add("IG-PH-1P-2411-Q2av", [
    {"swap": [JB[0]], "answer": {"v": ["0.88"], "u": "m"},
     "ms": ["substitution, e.g. 750 = 85 x 10 x h (allow g = 9.8 or 9.81; ecf from (ii) or (iii)) (1)", "rearrangement, h = 750 / 850 (1)", "evaluation, h = 0.88 m (allow 0.9 m if supported; allow 0.88 to 0.90 m) (1)", "allow use of v^2 = u^2 + 2as for full marks"],
     "accepted": ["g = 9.8 or 9.81", "0.9 m if supported by working", "0.88 to 0.90 m", "v^2 = u^2 + 2as"],
     "working": ["GPE = mass × g × height", "750 = 85 × 10 × height", "height = 750 ÷ (85 × 10)", "height = 0.88 m"]},
    {"swap": [JB[1]], "answer": {"v": ["1.2"], "u": "m"},
     "ms": ["substitution, e.g. 980 = 85 x 10 x h (allow g = 9.8 or 9.81; ecf from (ii) or (iii)) (1)", "rearrangement, h = 980 / 850 (1)", "evaluation, h = 1.2 m (allow 1 m if supported; allow 1.15 to 1.18 m) (1)", "allow use of v^2 = u^2 + 2as for full marks"],
     "accepted": ["g = 9.8 or 9.81", "1 m if supported by working", "1.15 to 1.18 m", "v^2 = u^2 + 2as"],
     "working": ["GPE = mass × g × height", "980 = 85 × 10 × height", "height = 980 ÷ (85 × 10)", "height = 1.15 m", "height = 1.2 m"]}],
    lambda s: sf(sf(0.5 * 85 * s["v"] ** 2, 2) / 850, 2))

# KE of a ball at 54.8 m/s, to 3 s.f. (the speed is used by (b)(i), so only the mass changes)
add("IG-PH-1P-2506-R-Q11a", [
    {"swap": [["mass of 159 g", "mass of 157 g"]], "answer": {"v": ["236"], "u": "J"},
     "ms": ["conversion of units from g to kg (allow 0.157 seen anywhere) (1)", "substitution (1)", "evaluation (1)", "evaluation given to 3 s.f. (independent mark) (1)", "e.g. 157 g = 0.157 kg; KE = ½ × 0.157 × 54.8$^2$ = 235.73… = 236 (J)"],
     "working": ["mass = 157 g = 0.157 kg", "kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 0.157 × 54.8²", "kinetic energy = 235.74 J", "kinetic energy = 236 J (3 s.f.)"]},
    {"swap": [["mass of 159 g", "mass of 161 g"]], "answer": {"v": ["242"], "u": "J"},
     "ms": ["conversion of units from g to kg (allow 0.161 seen anywhere) (1)", "substitution (1)", "evaluation (1)", "evaluation given to 3 s.f. (independent mark) (1)", "e.g. 161 g = 0.161 kg; KE = ½ × 0.161 × 54.8$^2$ = 241.74… = 242 (J)"],
     "working": ["mass = 161 g = 0.161 kg", "kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 0.161 × 54.8²", "kinetic energy = 241.74 J", "kinetic energy = 242 J (3 s.f.)"]}],
    lambda s: sf(0.5 * s["m"] * 54.8 ** 2, 3))

# GPE gained running up 24 steps of 19 cm (steps are in the shared stem), so only the student's mass changes
add("IG-PH-1P-2506-Q6bi", [
    {"swap": [["mass of 67 kg", "mass of 64 kg"]], "answer": {"v": ["2918.4"], "u": "J"},
     "ms": ["selection of GPE = mgh (condone omitting factor of 24 for this mark only) (1)", "substitution e.g. 64 x 10 x 24 x 0.19 (allow g = 9.8, 9.81; ignore POT errors) (1)", "evaluation to more than 2 s.f. e.g. 2918.4 (J) (1)"],
     "accepted": ["2918, 2920, 2900, 2860, 2862.9... (J)"],
     "working": ["height = 24 × 0.19 = 4.56 m", "GPE = mass × g × height", "GPE = 64 × 10 × 4.56", "GPE = 2918.4 J, about 3000 J"]},
    {"swap": [["mass of 67 kg", "mass of 69 kg"]], "answer": {"v": ["3146.4"], "u": "J"},
     "ms": ["selection of GPE = mgh (condone omitting factor of 24 for this mark only) (1)", "substitution e.g. 69 x 10 x 24 x 0.19 (allow g = 9.8, 9.81; ignore POT errors) (1)", "evaluation to more than 2 s.f. e.g. 3146.4 (J) (1)"],
     "accepted": ["3146, 3150, 3100, 3083, 3086.6... (J)"],
     "working": ["height = 24 × 0.19 = 4.56 m", "GPE = mass × g × height", "GPE = 69 × 10 × 4.56", "GPE = 3146.4 J, about 3000 J"]}],
    lambda s: s["m"] * 10 * 24 * 0.19)

# Mean of three times, to 3 s.f.
add("IG-PH-1P-2506-Q6bii", [
    {"swap": [["4.28, 4.95, 4.65.", "4.28, 4.95, 4.71."]], "answer": {"v": ["4.65"], "u": "s"},
     "ms": ["evaluation of mean, e.g. (4.28 + 4.95 + 4.71) / 3 = 4.646... (1)", "rounded to 3 s.f. = 4.65 (s) (independent mark) (1)"],
     "working": ["mean = (4.28 + 4.95 + 4.71) ÷ 3", "mean = 13.94 ÷ 3", "mean = 4.6467", "mean = 4.65 s (3 s.f.)"]},
    {"swap": [["4.28, 4.95, 4.65.", "4.28, 4.89, 4.65."]], "answer": {"v": ["4.61"], "u": "s"},
     "ms": ["evaluation of mean, e.g. (4.28 + 4.89 + 4.65) / 3 = 4.606... (1)", "rounded to 3 s.f. = 4.61 (s) (independent mark) (1)"],
     "working": ["mean = (4.28 + 4.89 + 4.65) ÷ 3", "mean = 13.82 ÷ 3", "mean = 4.6067", "mean = 4.61 s (3 s.f.)"]}],
    lambda s: sf(sum(s["vals"]) / 3, 3))

# Speed of an electron from its KE (electron mass is real)
add("IG-PH-1P-2506-Q11aiii", [
    {"swap": [["$1.0 \\times 10^{-16}$ J", "$1.1 \\times 10^{-16}$ J"]], "answer": {"v": ["1.6e7"], "u": "m/s"},
     "ms": ["substitution into KE = 1/2 x m x v^2, e.g. 1.1e-16 = 0.5 x 9.1e-31 x v^2 (1)", "rearrangement for v^2 (1)", "rearrangement for v (1)", "evaluation v = 1.6 x 10^7 (m/s) (allow standard form or decimal) (1)"],
     "accepted": ["1.55e7, 15 548 576.84 (m/s)", "2.4176e14 scores 3 marks"],
     "working": ["kinetic energy = ½ × mass × speed²", "1.1 × 10⁻¹⁶ = 0.5 × 9.1 × 10⁻³¹ × speed²", "speed² = 1.1 × 10⁻¹⁶ ÷ (0.5 × 9.1 × 10⁻³¹)", "speed² = 2.42 × 10¹⁴", "speed = √(2.42 × 10¹⁴)", "speed = 1.6 × 10⁷ m/s"]},
    {"swap": [["$1.0 \\times 10^{-16}$ J", "$1.3 \\times 10^{-16}$ J"]], "answer": {"v": ["1.7e7"], "u": "m/s"},
     "ms": ["substitution into KE = 1/2 x m x v^2, e.g. 1.3e-16 = 0.5 x 9.1e-31 x v^2 (1)", "rearrangement for v^2 (1)", "rearrangement for v (1)", "evaluation v = 1.7 x 10^7 (m/s) (allow standard form or decimal) (1)"],
     "accepted": ["1.69e7, 16 903 085.09 (m/s)", "2.8571e14 scores 3 marks"],
     "working": ["kinetic energy = ½ × mass × speed²", "1.3 × 10⁻¹⁶ = 0.5 × 9.1 × 10⁻³¹ × speed²", "speed² = 1.3 × 10⁻¹⁶ ÷ (0.5 × 9.1 × 10⁻³¹)", "speed² = 2.86 × 10¹⁴", "speed = √(2.86 × 10¹⁴)", "speed = 1.7 × 10⁷ m/s"]}],
    lambda s: sf(math.sqrt(2 * s["E"] / 9.1e-31), 2))

# Mass of a block from its GPE (the 0.82 m height is on the diagram, so only the energy changes)
add("IG-PH-1P-2511-Q4b", [
    {"swap": [["gains 12 J", "gains 14 J"]], "answer": {"v": ["1.7"], "u": "kg"},
     "ms": ["substitution OR rearrangement, e.g. 14 = mass x 10 x 0.82 OR mass = GPE / (g x h) (1)", "evaluation: 1.7 kg (1)"],
     "accepted": ["g = 9.8 or 9.81", "1.74... kg", "1.70... kg", "symbol for g in substitution condoned"],
     "working": ["GPE = mass × g × height", "14 = mass × 10 × 0.82", "mass = 14 ÷ (10 × 0.82)", "mass = 1.7 kg"]},
    {"swap": [["gains 12 J", "gains 11 J"]], "answer": {"v": ["1.3"], "u": "kg"},
     "ms": ["substitution OR rearrangement, e.g. 11 = mass x 10 x 0.82 OR mass = GPE / (g x h) (1)", "evaluation: 1.3 kg (1)"],
     "accepted": ["g = 9.8 or 9.81", "1.36... kg", "1.34... kg", "symbol for g in substitution condoned"],
     "working": ["GPE = mass × g × height", "11 = mass × 10 × 0.82", "mass = 11 ÷ (10 × 0.82)", "mass = 1.3 kg"]}],
    lambda s: sf(s["E"] / 8.2, 2))

# Work done pushing a piston 145 mm with 4.2 N; the stem is shared with (a)(iii), versioned to match
PB = [["distance of 145 mm", "distance of 160 mm"], ["distance of 145 mm", "distance of 130 mm"]]
add("IG-PH-2P-1906-R-Q8aii", [
    {"swap": [PB[0]], "answer": {"v": ["0.67"], "u": "J"},
     "ms": ["substitution: 4.2 × 0.160 (1)", "evaluation: 0.67 (J) (1)"], "accepted": ["0.672"],
     "working": ["work done = force × distance", "work done = 4.2 × 0.160", "work done = 0.672 J", "work done = 0.67 J"]},
    {"swap": [PB[1]], "answer": {"v": ["0.55"], "u": "J"},
     "ms": ["substitution: 4.2 × 0.130 (1)", "evaluation: 0.55 (J) (1)"], "accepted": ["0.546"],
     "working": ["work done = force × distance", "work done = 4.2 × 0.130", "work done = 0.546 J", "work done = 0.55 J"]}],
    lambda s: sf(4.2 * s["d"], 2))
add("IG-PH-2P-1906-R-Q8aiii", [
    {"swap": [PB[0]], "answer": {"v": ["0.67"], "u": "J"},
     "ms": ["same answer as (a)(ii) (1)"],
     "working": ["energy transferred = work done", "energy transferred = 0.67 J"]},
    {"swap": [PB[1]], "answer": {"v": ["0.55"], "u": "J"},
     "ms": ["same answer as (a)(ii) (1)"],
     "working": ["energy transferred = work done", "energy transferred = 0.55 J"]}],
    lambda s: sf(4.2 * s["d"], 2))

# Hammer speed from its KE (mass 1.8 kg is in the shared stem; the KE is in this part's own text)
add("IG-PH-2P-2001-R-Q4bi", [
    {"swap": [["[KE of hammer = 21 J]", "[KE of hammer = 24 J]"]], "answer": {"v": ["5.2"], "u": "m/s"},
     "ms": ["use of KE = 1/2 × mass × speed^2 (1)", "substitution 24 = 0.5 × 1.8 × v^2 (1)", "rearrangement v = sqrt(24/0.9) (1)", "evaluation 5.2 m/s, allow 5.16 (1)"],
     "working": ["kinetic energy = ½ × mass × speed²", "24 = 0.5 × 1.8 × speed²", "speed² = 24 ÷ 0.9", "speed = √(24 ÷ 0.9)", "speed = 5.2 m/s"]},
    {"swap": [["[KE of hammer = 21 J]", "[KE of hammer = 18 J]"]], "answer": {"v": ["4.5"], "u": "m/s"},
     "ms": ["use of KE = 1/2 × mass × speed^2 (1)", "substitution 18 = 0.5 × 1.8 × v^2 (1)", "rearrangement v = sqrt(18/0.9) (1)", "evaluation 4.5 m/s, allow 4.47 (1)"],
     "working": ["kinetic energy = ½ × mass × speed²", "18 = 0.5 × 1.8 × speed²", "speed² = 18 ÷ 0.9", "speed = √(18 ÷ 0.9)", "speed = 4.5 m/s"]}],
    lambda s: sf(math.sqrt(s["E"] / 0.9), 2))

# Solar panels receiving 1000 J per second per m^2 for 2 hours (only the area changes)
add("IG-PH-2P-2011-R-Q5bi", [
    {"swap": [["panels is 15 m$^2$", "panels is 14 m$^2$"]], "answer": {"v": ["100.8"], "u": "MJ"},
     "ms": ["evaluation of total power / conversion of hours to seconds, e.g. power = $1000 \\times 14 = 14\\,000$ OR time = $2 \\times 60 \\times 60 = 7200$ s (1)", "evaluation of energy in J, e.g. $14\\,000 \\times 7200 = 100\\,800\\,000$ J (1)", "evaluation of energy in MJ, e.g. $100\\,800\\,000 \\div 1\\,000\\,000 = 100.8$ MJ (1)"],
     "accepted": ["$\\times 3600$ seen anywhere in working"],
     "working": ["power = 1000 × 14 = 14 000 W", "time = 2 × 60 × 60 = 7200 s", "energy = power × time", "energy = 14 000 × 7200", "energy = 100 800 000 J", "energy = 100.8 MJ, about 100 MJ"]},
    {"swap": [["panels is 15 m$^2$", "panels is 18 m$^2$"], ["about 100 MJ", "about 130 MJ"]], "answer": {"v": ["129.6"], "u": "MJ"},
     "ms": ["evaluation of total power / conversion of hours to seconds, e.g. power = $1000 \\times 18 = 18\\,000$ OR time = $2 \\times 60 \\times 60 = 7200$ s (1)", "evaluation of energy in J, e.g. $18\\,000 \\times 7200 = 129\\,600\\,000$ J (1)", "evaluation of energy in MJ, e.g. $129\\,600\\,000 \\div 1\\,000\\,000 = 129.6$ MJ (1)"],
     "accepted": ["$\\times 3600$ seen anywhere in working"],
     "working": ["power = 1000 × 18 = 18 000 W", "time = 2 × 60 × 60 = 7200 s", "energy = power × time", "energy = 18 000 × 7200", "energy = 129 600 000 J", "energy = 129.6 MJ, about 130 MJ"]}],
    lambda s: s["A"] * 1000 * 7200 / 1e6)

# KE of a charged water droplet, to 2 s.f. (new values still round up, so cutting off is still wrong)
add("IG-PH-2P-2101-R-Q7ci", [
    {"swap": [["speed of 3.8 m/s", "speed of 3.5 m/s"]], "answer": {"v": ["3.8e-8"], "u": "J"},
     "ms": ["use of KE = ½mv² (1)", "substitution (1)", "evaluation: 3.8 × 10^-8 (J) (1)"],
     "accepted": ["3.7 × 10^-8 or 3.79 × 10^-8 = 2 marks", "3.7975 × 10^-8", "-1 for POT error"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 6.2 × 10⁻⁹ × 3.5²", "kinetic energy = 3.7975 × 10⁻⁸ J", "kinetic energy = 3.8 × 10⁻⁸ J"]},
    {"swap": [["speed of 3.8 m/s", "speed of 4.2 m/s"]], "answer": {"v": ["5.5e-8"], "u": "J"},
     "ms": ["use of KE = ½mv² (1)", "substitution (1)", "evaluation: 5.5 × 10^-8 (J) (1)"],
     "accepted": ["5.4 × 10^-8 or 5.46 × 10^-8 = 2 marks", "5.4684 × 10^-8", "-1 for POT error"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 6.2 × 10⁻⁹ × 4.2²", "kinetic energy = 5.4684 × 10⁻⁸ J", "kinetic energy = 5.5 × 10⁻⁸ J"]}],
    lambda s: sf(0.5 * 6.2e-9 * s["v"] ** 2, 2))

# Land area for solar power: the USA total (real 2018 figure) stays; the output per square metre changes
add("IG-PH-2P-2101-Q4cii", [
    {"swap": [["generates 250 W", "generates 230 W"]], "answer": {"v": ["2.07e9"], "u": "m$^2$"},
     "ms": ["correct use of ratio (1)", "evaluation (1)", "e.g. land area = 4.76 x 10^11 / 230 = 2.07 x 10^9 m^2; allow 2.069... x 10^9"],
     "accepted": ["2.070 x 10^9"],
     "working": ["land area = total power ÷ power per square metre", "land area = 4.76 × 10¹¹ ÷ 230", "land area = 2.07 × 10⁹ m²"]},
    {"swap": [["generates 250 W", "generates 270 W"]], "answer": {"v": ["1.76e9"], "u": "m$^2$"},
     "ms": ["correct use of ratio (1)", "evaluation (1)", "e.g. land area = 4.76 x 10^11 / 270 = 1.76 x 10^9 m^2; allow 1.762... x 10^9"],
     "accepted": ["1.763 x 10^9"],
     "working": ["land area = total power ÷ power per square metre", "land area = 4.76 × 10¹¹ ÷ 270", "land area = 1.76 × 10⁹ m²"]}],
    lambda s: sf(4.76e11 / s["p"], 3))

# Racing car motor at 1.2 x 10^5 W: time to transfer the energy
add("IG-PH-2P-2201-R-Q4a", [
    {"swap": [["$4.0 \\times 10^{6}$ J", "$4.4 \\times 10^{6}$ J"]], "answer": {"v": ["37"], "u": "s"},
     "ms": ["substitution into P = E / t (1)", "rearrangement (1)", "evaluation (1)", "e.g. 1.2 x 10^5 = 4.4 x 10^6 / time; time = 37 s"],
     "accepted": ["36.7..."],
     "working": ["power = energy transferred ÷ time", "1.2 × 10⁵ = 4.4 × 10⁶ ÷ time", "time = 4.4 × 10⁶ ÷ (1.2 × 10⁵)", "time = 36.7 s", "time = 37 s"]},
    {"swap": [["$4.0 \\times 10^{6}$ J", "$3.8 \\times 10^{6}$ J"]], "answer": {"v": ["32"], "u": "s"},
     "ms": ["substitution into P = E / t (1)", "rearrangement (1)", "evaluation (1)", "e.g. 1.2 x 10^5 = 3.8 x 10^6 / time; time = 32 s"],
     "accepted": ["31.7..."],
     "working": ["power = energy transferred ÷ time", "1.2 × 10⁵ = 3.8 × 10⁶ ÷ time", "time = 3.8 × 10⁶ ÷ (1.2 × 10⁵)", "time = 31.7 s", "time = 32 s"]}],
    lambda s: sf(s["E"] / 1.2e5, 2))

# GPE of a ball 29 cm up a ramp (29 cm is on the diagram; only one other mass keeps "about 4 x 10^-2 J" clear of a rounding boundary)
add("IG-PH-2P-2201-Q5b", [
    {"swap": [["mass of 14 g", "mass of 13 g"]], "answer": {"v": ["0.0377"], "u": "J"},
     "ms": ["substitution (1)", "conversion of mass to kg and height to m (1)", "correct evaluation to at least 2 sf: 0.013 × 10 × 0.29 = 0.0377 J = 0.038 J (1)"],
     "accepted": ["g = 9.8 or 9.81"],
     "working": ["GPE = mass × g × height", "GPE = 0.013 × 10 × 0.29", "GPE = 0.0377 J, about 4 × 10⁻² J"]}],
    lambda s: s["m"] * 10 * 0.29)

# Speed of the 14 g ball from its KE at the bottom of the ramp
add("IG-PH-2P-2201-Q5c", [
    {"swap": [["$5.1 \\times 10^{-2}$ J", "$4.6 \\times 10^{-2}$ J"]], "answer": {"v": ["2.6"], "u": "m/s"},
     "ms": ["recall of KE = ½mv² (1)", "substitution and rearrangement to v² as subject (1)", "evaluation: 2.6 m/s (1)"],
     "working": ["kinetic energy = ½ × mass × speed²", "4.6 × 10⁻² = 0.5 × 0.014 × speed²", "speed² = 4.6 × 10⁻² ÷ (0.5 × 0.014)", "speed² = 6.57", "speed = √6.57", "speed = 2.6 m/s"]},
    {"swap": [["$5.1 \\times 10^{-2}$ J", "$5.4 \\times 10^{-2}$ J"]], "answer": {"v": ["2.8"], "u": "m/s"},
     "ms": ["recall of KE = ½mv² (1)", "substitution and rearrangement to v² as subject (1)", "evaluation: 2.8 m/s (1)"],
     "working": ["kinetic energy = ½ × mass × speed²", "5.4 × 10⁻² = 0.5 × 0.014 × speed²", "speed² = 5.4 × 10⁻² ÷ (0.5 × 0.014)", "speed² = 7.71", "speed = √7.71", "speed = 2.8 m/s"]}],
    lambda s: sf(math.sqrt(2 * s["E"] / 0.014), 2))

# Kori's real maximum power stays; the energy to transfer changes
add("IG-PH-2P-2301-Q3cii", [
    {"swap": [["$6.47 \\times 10^{14}$ J", "$5.80 \\times 10^{14}$ J"]], "answer": {"v": ["77400"], "u": "s"},
     "ms": ["substitution into $P = W / t$ (1)", "rearrangement (1)", "evaluation (1)", "e.g. $7.49 \\times 10^{9} = 5.80 \\times 10^{14} / t$; $t = 5.80 \\times 10^{14} / 7.49 \\times 10^{9}$; $t = 77\\,400$ s", "-1 for power of ten error"],
     "accepted": ["77000", "77437", "77436.6"],
     "working": ["power = work done ÷ time", "7.49 × 10⁹ = 5.80 × 10¹⁴ ÷ time", "time = 5.80 × 10¹⁴ ÷ (7.49 × 10⁹)", "time = 77 437 s", "time = 77 400 s"]},
    {"swap": [["$6.47 \\times 10^{14}$ J", "$7.20 \\times 10^{14}$ J"]], "answer": {"v": ["96100"], "u": "s"},
     "ms": ["substitution into $P = W / t$ (1)", "rearrangement (1)", "evaluation (1)", "e.g. $7.49 \\times 10^{9} = 7.20 \\times 10^{14} / t$; $t = 7.20 \\times 10^{14} / 7.49 \\times 10^{9}$; $t = 96\\,100$ s", "-1 for power of ten error"],
     "accepted": ["96000", "96128", "96128.2"],
     "working": ["power = work done ÷ time", "7.49 × 10⁹ = 7.20 × 10¹⁴ ÷ time", "time = 7.20 × 10¹⁴ ÷ (7.49 × 10⁹)", "time = 96 128 s", "time = 96 100 s"]}],
    lambda s: sf(s["E"] / 7.49e9, 3))

# Electron speed in an oscilloscope from its KE (electron mass is real)
add("IG-PH-2P-2306-Q3aiii", [
    {"swap": [["$1.3 \\times 10^{-15}$ J", "$1.1 \\times 10^{-15}$ J"]], "answer": {"v": ["4.9e7"], "u": "m/s"},
     "ms": ["substitution in correct formula (1)", "re-arrangement (1)", "correct evaluation: 4.9 x 10^7 m/s (1)"],
     "accepted": ["unrounded 4.917 x 10^7 (49168917 m/s)", "unrooted answer without POT error for 2 marks"],
     "working": ["kinetic energy = ½ × mass × speed²", "1.1 × 10⁻¹⁵ = 0.5 × 9.1 × 10⁻³¹ × speed²", "speed² = 1.1 × 10⁻¹⁵ ÷ (0.5 × 9.1 × 10⁻³¹)", "speed² = 2.42 × 10¹⁵", "speed = √(2.42 × 10¹⁵)", "speed = 4.9 × 10⁷ m/s"]},
    {"swap": [["$1.3 \\times 10^{-15}$ J", "$1.6 \\times 10^{-15}$ J"]], "answer": {"v": ["5.9e7"], "u": "m/s"},
     "ms": ["substitution in correct formula (1)", "re-arrangement (1)", "correct evaluation: 5.9 x 10^7 m/s (1)"],
     "accepted": ["unrounded 5.930 x 10^7 (59299945 m/s)", "unrooted answer without POT error for 2 marks"],
     "working": ["kinetic energy = ½ × mass × speed²", "1.6 × 10⁻¹⁵ = 0.5 × 9.1 × 10⁻³¹ × speed²", "speed² = 1.6 × 10⁻¹⁵ ÷ (0.5 × 9.1 × 10⁻³¹)", "speed² = 3.52 × 10¹⁵", "speed = √(3.52 × 10¹⁵)", "speed = 5.9 × 10⁷ m/s"]}],
    lambda s: sf(math.sqrt(2 * s["E"] / 9.1e-31), 2))

# Energy into a 16 W transformer (16 W is on the diagram, so only the time changes)
add("IG-PH-2P-2311-Q4a", [
    {"swap": [["used for 2.5 hours", "used for 3.5 hours"]], "answer": {"v": ["200000"], "u": "J"},
     "ms": ["Substitution into given formula, e.g. 16 = energy / (3.5 $\\times$ 3600) (1)", "Rearrangement (1)", "Evaluation: 200 000 J (1)"],
     "accepted": ["201 600"],
     "er_comment": "Little challenge using the formula sheet; only error was not converting 3.5 hours to seconds, or missing a factor of 60.",
     "working": ["power = energy transferred ÷ time", "time = 3.5 × 3600 = 12 600 s", "16 = energy transferred ÷ 12 600", "energy transferred = 16 × 12 600", "energy transferred = 201 600 J", "energy transferred = 200 000 J (2 s.f.)"]},
    {"swap": [["used for 2.5 hours", "used for 1.5 hours"]], "answer": {"v": ["86000"], "u": "J"},
     "ms": ["Substitution into given formula, e.g. 16 = energy / (1.5 $\\times$ 3600) (1)", "Rearrangement (1)", "Evaluation: 86 000 J (1)"],
     "accepted": ["86 400"],
     "er_comment": "Little challenge using the formula sheet; only error was not converting 1.5 hours to seconds, or missing a factor of 60.",
     "working": ["power = energy transferred ÷ time", "time = 1.5 × 3600 = 5400 s", "16 = energy transferred ÷ 5400", "energy transferred = 16 × 5400", "energy transferred = 86 400 J", "energy transferred = 86 000 J (2 s.f.)"]}],
    lambda s: sf(16 * s["h"] * 3600, 2))

# Wind turbine efficiency: blades' KE over 1.2 x 10^6 J of wind energy
add("IG-PH-2P-2411-Q7bii", [
    {"swap": [["speed of 7.6 m/s", "speed of 7.2 m/s"]], "answer": {"v": ["35"], "u": "%"},
     "ms": ["KE = 1/2 m v^2 seen (1)", "evaluation of KE of blades: 414 720 J (1)", "substitution of candidate's value for blades' KE and wind energy into efficiency equation (1)", "evaluation of efficiency: (414 720 ÷ 1 200 000) x 100% = 34.6...%; correct answer 35% (1)"],
     "accepted": ["correct decimal expression", "correct % expression with % sign", "ignore fractional final answer"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 16 000 × 7.2²", "kinetic energy = 414 720 J",
                 "efficiency = (useful energy output ÷ total energy output) × 100%", "efficiency = (414 720 ÷ 1 200 000) × 100%", "efficiency = 34.6%", "efficiency = 35%"]},
    {"swap": [["speed of 7.6 m/s", "speed of 8.0 m/s"]], "answer": {"v": ["43"], "u": "%"},
     "ms": ["KE = 1/2 m v^2 seen (1)", "evaluation of KE of blades: 512 000 J (1)", "substitution of candidate's value for blades' KE and wind energy into efficiency equation (1)", "evaluation of efficiency: (512 000 ÷ 1 200 000) x 100% = 42.7...%; correct answer 43% (1)"],
     "accepted": ["correct decimal expression", "correct % expression with % sign", "ignore fractional final answer"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 16 000 × 8.0²", "kinetic energy = 512 000 J",
                 "efficiency = (useful energy output ÷ total energy output) × 100%", "efficiency = (512 000 ÷ 1 200 000) × 100%", "efficiency = 42.7%", "efficiency = 43%"]}],
    lambda s: round(0.5 * 16000 * s["v"] ** 2 / 1.2e6 * 100))

# Transformer efficiency: output voltage 69 V from (a)(ii) is unchanged; only the output current changes
add("IG-PH-2P-2506-Q7aiii", [
    {"swap": [["| Output (secondary) current | 4.0 A |", "| Output (secondary) current | 3.8 A |"]], "answer": {"v": ["88"], "u": "%"},
     "ms": ["use of power = current x voltage (1)", "evaluation of input power: 299 W (1)", "evaluation of output power: 262 W, ECF from (ii) (1)", "substitution into given formula, ECF from incorrect powers (1)", "evaluation of efficiency: 88 % (allow 87.7...) (1)"],
     "working": ["power = current × voltage", "input power = 1.3 × 230 = 299 W", "output power = 3.8 × 69 = 262.2 W",
                 "efficiency = (useful output power ÷ total input power) × 100%", "efficiency = (262.2 ÷ 299) × 100%", "efficiency = 87.7%", "efficiency = 88%"]},
    {"swap": [["| Output (secondary) current | 4.0 A |", "| Output (secondary) current | 4.2 A |"]], "answer": {"v": ["97"], "u": "%"},
     "ms": ["use of power = current x voltage (1)", "evaluation of input power: 299 W (1)", "evaluation of output power: 290 W, ECF from (ii) (1)", "substitution into given formula, ECF from incorrect powers (1)", "evaluation of efficiency: 97 % (allow 96.9...) (1)"],
     "working": ["power = current × voltage", "input power = 1.3 × 230 = 299 W", "output power = 4.2 × 69 = 289.8 W",
                 "efficiency = (useful output power ÷ total input power) × 100%", "efficiency = (289.8 ÷ 299) × 100%", "efficiency = 96.9%", "efficiency = 97%"]}],
    lambda s: round(s["I"] * 230 * 300 / 1000 / (1.3 * 230) * 100))

# Independent recalculation inputs per version (read from the swapped values, not from the answers)
IN = {
    "IG-PH-1P-1906-Q6bii": [{"P": 4.0 * 0.85}, {"P": 4.0 * 0.95}],
    "IG-PH-1P-1906-Q12a": [{"m": 0.620}, {"m": 0.540}],
    "IG-PH-1P-2001-R-Q3bii": [{"E": 620000}, {"E": 550000}],
    "IG-PH-1P-2201-Q12a": [{"E": 26, "t": 12}, {"E": 25, "t": 15}],
    "IG-PH-1P-2206-Q8cii": [{"d": 5.0}, {"d": 9.0}],
    "IG-PH-1P-2301-R-Q9ci": [{"v": 1.8e7}, {"v": 1.9e7}],
    "IG-PH-1P-2301-R-Q9cii": [{"v": 1.8e7}, {"v": 1.9e7}],
    "IG-PH-1P-2301-Q3aii": [{"W": 44000}, {"W": 38000}],
    "IG-PH-1P-2306-R-Q3aii": [{"m": 0.50}, {"m": 0.32}],
    "IG-PH-1P-2306-Q3a": [{"P": 0.32}, {"P": 0.23}],
    "IG-PH-1P-2311-Q12bii": [{"h": 0.21, "v": 0.84}, {"h": 0.25, "v": 0.76}],
    "IG-PH-1P-2406-R-Q12a": [{"U": 1500, "e": 0.16}, {"U": 1800, "e": 0.12}],
    "IG-PH-1P-2411-Q2aii": [{"v": 4.2}, {"v": 4.8}],
    "IG-PH-1P-2411-Q2aiii": [{"v": 4.2}, {"v": 4.8}],
    "IG-PH-1P-2411-Q2av": [{"v": 4.2}, {"v": 4.8}],
    "IG-PH-1P-2506-R-Q11a": [{"m": 0.157}, {"m": 0.161}],
    "IG-PH-1P-2506-Q6bi": [{"m": 64}, {"m": 69}],
    "IG-PH-1P-2506-Q6bii": [{"vals": [4.28, 4.95, 4.71]}, {"vals": [4.28, 4.89, 4.65]}],
    "IG-PH-1P-2506-Q11aiii": [{"E": 1.1e-16}, {"E": 1.3e-16}],
    "IG-PH-1P-2511-Q4b": [{"E": 14}, {"E": 11}],
    "IG-PH-2P-1906-R-Q8aii": [{"d": 0.160}, {"d": 0.130}],
    "IG-PH-2P-1906-R-Q8aiii": [{"d": 0.160}, {"d": 0.130}],
    "IG-PH-2P-2001-R-Q4bi": [{"E": 24}, {"E": 18}],
    "IG-PH-2P-2011-R-Q5bi": [{"A": 14}, {"A": 18}],
    "IG-PH-2P-2101-R-Q7ci": [{"v": 3.5}, {"v": 4.2}],
    "IG-PH-2P-2101-Q4cii": [{"p": 230}, {"p": 270}],
    "IG-PH-2P-2201-R-Q4a": [{"E": 4.4e6}, {"E": 3.8e6}],
    "IG-PH-2P-2201-Q5b": [{"m": 0.013}],
    "IG-PH-2P-2201-Q5c": [{"E": 4.6e-2}, {"E": 5.4e-2}],
    "IG-PH-2P-2301-Q3cii": [{"E": 5.80e14}, {"E": 7.20e14}],
    "IG-PH-2P-2306-Q3aiii": [{"E": 1.1e-15}, {"E": 1.6e-15}],
    "IG-PH-2P-2311-Q4a": [{"h": 3.5}, {"h": 1.5}],
    "IG-PH-2P-2411-Q7bii": [{"v": 7.2}, {"v": 8.0}],
    "IG-PH-2P-2506-Q7aiii": [{"I": 3.8}, {"I": 4.2}],
}
if __name__ == "__main__":
    bad = 0
    for pid, d in V.items():
        for k, ver in enumerate(d["versions"]):
            got = d["_calc"](IN[pid][k]); want = float(ver["answer"]["v"][0])
            if abs(got - want) > abs(want) * 0.005: bad += 1; print("ANSWER", pid, k + 1, got, want)
    out = {pid: {"versions": d["versions"]} for pid, d in V.items()}
    os.makedirs(ROOT + "/data/exam/new-numbers", exist_ok=True)
    json.dump(out, open(ROOT + "/data/exam/new-numbers/energy.json", "w"), ensure_ascii=False, indent=1)
    print(len(out), "parts,", sum(len(d["versions"]) for d in out.values()), "versions,", bad, "answers disagree")
