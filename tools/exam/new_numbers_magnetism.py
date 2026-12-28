"""New-number versions of released Magnetism (transformer) calculations, for "Attempt again" (John, 28 Dec 2026: small
changes to the numbers only, nothing that changes the meaning; only questions that are easy to change).
Each version: swap (applied to the part's own text and the blocks it needs), answer, ms, working.
Mains stays 230 V and phone chargers stay 5.0 V; numbers shown only in a picture are never changed.
IG-PH-2P-2206-Q3aii shares the charger label with IG-PH-2P-2206-Q3ai and Q3bii (in electricity.json): same swaps, same order.
Run tools/exam/check_new_numbers.py after."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = {}
def add(pid, ver, calc):
    """calc(version) recomputes the answer independently; the check compares it with answer.v[0]."""
    V[pid] = {"versions": ver, "_calc": calc}
sf = lambda x, n=2: float("%.*g" % (n, x))

# Results table stays (every row gives Np x Vs = about 396); only the input voltage changes
add("IG-PH-2P-1906-Q2bii", [
    {"swap": [["transformer is 6.8 V", "transformer is 7.4 V"]], "answer": {"v": ["53.5"], "u": ""},
     "ms": ["Substitution of values for Np, Vp and Vs, e.g. 40 / Ns = 7.4/9.9 (1)", "Evaluation of Ns = 53(.5...) (1)"],
     "accepted": ["any row of data from table or co-ordinates for a point on the line", "answer in range 52-55", "non-integer number of turns"],
     "working": ["input voltage ÷ output voltage = turns on primary ÷ turns on secondary", "7.4 ÷ 9.9 = 40 ÷ turns on secondary", "turns on secondary = 40 × 9.9 ÷ 7.4", "turns on secondary = 53.5"]},
    {"swap": [["transformer is 6.8 V", "transformer is 6.2 V"]], "answer": {"v": ["63.9"], "u": ""},
     "ms": ["Substitution of values for Np, Vp and Vs, e.g. 40 / Ns = 6.2/9.9 (1)", "Evaluation of Ns = 63(.8...) (1)"],
     "accepted": ["any row of data from table or co-ordinates for a point on the line", "answer in range 62-66", "non-integer number of turns"],
     "working": ["input voltage ÷ output voltage = turns on primary ÷ turns on secondary", "6.2 ÷ 9.9 = 40 ÷ turns on secondary", "turns on secondary = 40 × 9.9 ÷ 6.2", "turns on secondary = 63.9"]}],
    lambda s: 40 * 9.9 / s["Vp"])

# Step-up transformer table: only the primary turns change
add("IG-PH-2P-2001-R-Q6aii", [
    {"swap": [["| number of turns in primary coil | 2600 |", "| number of turns in primary coil | 2400 |"]], "answer": {"v": ["52800"], "u": ""},
     "ms": ["substitution e.g. 15/330 = 2400/Ns (1)", "rearrangement Ns = 2400 × 330 / 15 (1)", "evaluation 53 000, allow 52 800 (1)", "allow kV or V for voltages; -1 for POT error"],
     "er_comment": "A small number had difficulty rearranging (typically 109 turns), but over three quarters went on to achieve full marks.",
     "working": ["input voltage ÷ output voltage = turns on primary ÷ turns on secondary", "15 ÷ 330 = 2400 ÷ turns on secondary", "turns on secondary = 2400 × 330 ÷ 15", "turns on secondary = 52 800"]},
    {"swap": [["| number of turns in primary coil | 2600 |", "| number of turns in primary coil | 2800 |"]], "answer": {"v": ["61600"], "u": ""},
     "ms": ["substitution e.g. 15/330 = 2800/Ns (1)", "rearrangement Ns = 2800 × 330 / 15 (1)", "evaluation 62 000, allow 61 600 (1)", "allow kV or V for voltages; -1 for POT error"],
     "er_comment": "A small number had difficulty rearranging (typically 127 turns), but over three quarters went on to achieve full marks.",
     "working": ["input voltage ÷ output voltage = turns on primary ÷ turns on secondary", "15 ÷ 330 = 2800 ÷ turns on secondary", "turns on secondary = 2800 × 330 ÷ 15", "turns on secondary = 61 600"]}],
    lambda s: s["Np"] * 330 / 15)

# Turns change; 230 V and the 11 A input current stay (the fuse choice in (c)(ii) uses 11 A)
add("IG-PH-2P-2011-Q8ci", [
    {"swap": [["| number of turns on input coil | 16 |", "| number of turns on input coil | 20 |"]], "answer": {"v": ["55"], "u": "A"},
     "ms": ["substitution into correct turns ratio equation (1)", "rearrangement to find Vs (1)", "substitution into VpIp = VsIs (ecf from incorrect Vs) (1)", "rearrangement to give Is (1)", "evaluation: 55 (A) (1)",
            "e.g. 230 / Vs = 20 / 4; Vs = 46 V; 230 x 11 = 46 x Is"], "accepted": [],
     "er_comment": "Another challenging multi-stage calculation. A large fraction obtained Vs = 46 V but could go no further; the power equation was required and an incorrect Vs could still earn credit.",
     "working": ["input voltage ÷ output voltage = turns on input coil ÷ turns on output coil", "230 ÷ output voltage = 20 ÷ 4", "output voltage = 230 × 4 ÷ 20", "output voltage = 46 V",
                 "input voltage × input current = output voltage × output current", "230 × 11 = 46 × output current", "output current = 230 × 11 ÷ 46", "output current = 55 A"]},
    {"swap": [["| number of turns on output coil | 4 |", "| number of turns on output coil | 8 |"]], "answer": {"v": ["22"], "u": "A"},
     "ms": ["substitution into correct turns ratio equation (1)", "rearrangement to find Vs (1)", "substitution into VpIp = VsIs (ecf from incorrect Vs) (1)", "rearrangement to give Is (1)", "evaluation: 22 (A) (1)",
            "e.g. 230 / Vs = 16 / 8; Vs = 115 V; 230 x 11 = 115 x Is"], "accepted": [],
     "er_comment": "Another challenging multi-stage calculation. A large fraction obtained Vs = 115 V but could go no further; the power equation was required and an incorrect Vs could still earn credit.",
     "working": ["input voltage ÷ output voltage = turns on input coil ÷ turns on output coil", "230 ÷ output voltage = 16 ÷ 8", "output voltage = 230 × 8 ÷ 16", "output voltage = 115 V",
                 "input voltage × input current = output voltage × output current", "230 × 11 = 115 × output current", "output current = 230 × 11 ÷ 115", "output current = 22 A"]}],
    lambda s: 230 * 11 / (230 * s["Ns"] / s["Np"]))

# Step-down transformer, 275 kV to 230 V: only the output current changes
add("IG-PH-2P-2101-Q5aiii", [
    {"swap": [["output current of 95 A", "output current of 80 A"]], "answer": {"v": ["0.067"], "u": "A"},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation (1) [-1 for POT error]", "e.g. 275 000 x Ip = 230 x 80; Ip = 230 x 80 / 275 000 = 0.067 A; allow 0.06690...", "66.90... A scores 2 marks"], "accepted": ["0.06690"],
     "working": ["input voltage × input current = output voltage × output current", "275 000 × input current = 230 × 80", "input current = 230 × 80 ÷ 275 000", "input current = 0.067 A"]},
    {"swap": [["output current of 95 A", "output current of 105 A"]], "answer": {"v": ["0.088"], "u": "A"},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation (1) [-1 for POT error]", "e.g. 275 000 x Ip = 230 x 105; Ip = 230 x 105 / 275 000 = 0.088 A; allow 0.08781...", "87.81... A scores 2 marks"], "accepted": ["0.08781"],
     "working": ["input voltage × input current = output voltage × output current", "275 000 × input current = 230 × 105", "input current = 230 × 105 ÷ 275 000", "input current = 0.088 A"]}],
    lambda s: sf(230 * s["Is"] / 275000))

# Step-up 15 kV to 340 kV: only the primary turns change
add("IG-PH-2P-2206-R-Q5bii", [
    {"swap": [["has 3300 turns", "has 2900 turns"]], "answer": {"v": ["66000"], "u": ""},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation (1)", "-1 for POT error", "e.g. 2900/Ns = 15/340; Ns = (2900 × 340) ÷ 15 = 66 000"], "accepted": ["65 700"],
     "working": ["input voltage ÷ output voltage = turns on primary ÷ turns on secondary", "15 ÷ 340 = 2900 ÷ turns on secondary", "turns on secondary = 2900 × 340 ÷ 15", "turns on secondary = 65 700", "turns on secondary = 66 000 (2 s.f.)"]},
    {"swap": [["has 3300 turns", "has 3600 turns"]], "answer": {"v": ["82000"], "u": ""},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation (1)", "-1 for POT error", "e.g. 3600/Ns = 15/340; Ns = (3600 × 340) ÷ 15 = 82 000"], "accepted": ["81 600"],
     "working": ["input voltage ÷ output voltage = turns on primary ÷ turns on secondary", "15 ÷ 340 = 3600 ÷ turns on secondary", "turns on secondary = 3600 × 340 ÷ 15", "turns on secondary = 81 600", "turns on secondary = 82 000 (2 s.f.)"]}],
    lambda s: sf(s["Np"] * 340 / 15))

# Charger X label: output current changes (same swaps and order as Q3ai and Q3bii in electricity.json)
CHARGER = [[["| Output current | 1.2 A |", "| Output current | 1.5 A |"]], [["| Output current | 1.2 A |", "| Output current | 1.3 A |"]]]
add("IG-PH-2P-2206-Q3aii", [
    {"swap": CHARGER[0], "answer": {"v": ["0.033"], "u": "A"},
     "ms": ["substitution using same power as (a)(i) (1)", "rearrangement (1)", "evaluation (1)", "e.g. 7.5 = I x 230; I = 7.5 / 230 = 0.033 A (0.03 allowed)"], "accepted": ["0.03"],
     "working": ["input power = output power", "input power = 7.5 W", "power = current × voltage", "7.5 = current × 230", "current = 7.5 ÷ 230", "current = 0.033 A"]},
    {"swap": CHARGER[1], "answer": {"v": ["0.028"], "u": "A"},
     "ms": ["substitution using same power as (a)(i) (1)", "rearrangement (1)", "evaluation (1)", "e.g. 6.5 = I x 230; I = 6.5 / 230 = 0.028 A (0.03 allowed)"], "accepted": ["0.03"],
     "working": ["input power = output power", "input power = 6.5 W", "power = current × voltage", "6.5 = current × 230", "current = 6.5 ÷ 230", "current = 0.028 A"]}],
    lambda s: sf(s["I"] * 5.0 / 230))

# Phone transformer label: both currents change together so it stays about 100% efficient; output current still larger
add("IG-PH-2P-2301-R-Q5b", [
    {"swap": [["| input current: 0.067 A |", "| input current: 0.052 A |"], ["| output current: 3.1 A |", "| output current: 2.4 A |"]], "answer": {"v": ["100"], "u": "%"},
     "ms": ["any attempt to calculate a power (product of voltage and current) (1)", "correct calculation of input or output power: 230 × 0.052 = 11.96 W; 5.0 × 2.4 = 12.0 W (1)", "indication that input and output power are approximately equal, or efficiency approximately 100% (1)"],
     "accepted": ["calculating an efficiency percentage and showing approximately 100%"],
     "working": ["power = current × voltage", "input power = 0.052 × 230", "input power = 11.96 W", "output power = 2.4 × 5.0", "output power = 12.0 W", "input power ≈ output power, so efficiency ≈ 100%"]},
    {"swap": [["| input current: 0.067 A |", "| input current: 0.087 A |"], ["| output current: 3.1 A |", "| output current: 4.0 A |"]], "answer": {"v": ["100"], "u": "%"},
     "ms": ["any attempt to calculate a power (product of voltage and current) (1)", "correct calculation of input or output power: 230 × 0.087 = 20.01 W; 5.0 × 4.0 = 20.0 W (1)", "indication that input and output power are approximately equal, or efficiency approximately 100% (1)"],
     "accepted": ["calculating an efficiency percentage and showing approximately 100%"],
     "working": ["power = current × voltage", "input power = 0.087 × 230", "input power = 20.01 W", "output power = 4.0 × 5.0", "output power = 20.0 W", "input power ≈ output power, so efficiency ≈ 100%"]}],
    lambda s: 5.0 * s["Is"] / (230 * s["Ip"]) * 100)

# Same label, 230 V to 5.0 V: only the primary turns change (truncating gives a different whole number)
add("IG-PH-2P-2301-R-Q5cii", [
    {"swap": [["has 1500 turns", "has 1700 turns"]], "answer": {"v": ["37"], "u": ""},
     "ms": ["substitution: 1700/Ns = 230/5.0 (1)", "rearrangement: Ns = 1700/(230/5.0) (1)", "evaluation to 2 s.f. or more: 37 (1)", "36 scores 2 marks only"], "accepted": ["37.0", "36.956..."],
     "working": ["input voltage ÷ output voltage = turns on primary ÷ turns on secondary", "230 ÷ 5.0 = 1700 ÷ turns on secondary", "turns on secondary = 1700 × 5.0 ÷ 230", "turns on secondary = 36.96", "turns on secondary = 37"]},
    {"swap": [["has 1500 turns", "has 1600 turns"]], "answer": {"v": ["35"], "u": ""},
     "ms": ["substitution: 1600/Ns = 230/5.0 (1)", "rearrangement: Ns = 1600/(230/5.0) (1)", "evaluation to 2 s.f. or more: 35 (1)", "34 scores 2 marks only"], "accepted": ["34.8", "34.782..."],
     "working": ["input voltage ÷ output voltage = turns on primary ÷ turns on secondary", "230 ÷ 5.0 = 1600 ÷ turns on secondary", "turns on secondary = 1600 × 5.0 ÷ 230", "turns on secondary = 34.78", "turns on secondary = 35"]}],
    lambda s: round(s["Np"] * 5.0 / 230))

# Electromagnet: one reading in the 600 g row changes, to 3 s.f.
add("IG-PH-2P-2306-R-Q6bii", [
    {"swap": [["| 600 | 1.79 | 1.84 | 1.87 | |", "| 600 | 1.80 | 1.84 | 1.87 | |"]], "answer": {"v": ["1.84"], "u": "A"},
     "ms": ["correct calculation of mean: 1.836... A (1)", "answer given to 3 significant figures: 1.84 A (independent mark) (1)"],
     "working": ["mean = (1.80 + 1.84 + 1.87) ÷ 3", "mean = 5.51 ÷ 3", "mean = 1.8367", "mean = 1.84 A (3 s.f.)"]},
    {"swap": [["| 600 | 1.79 | 1.84 | 1.87 | |", "| 600 | 1.76 | 1.84 | 1.87 | |"]], "answer": {"v": ["1.82"], "u": "A"},
     "ms": ["correct calculation of mean: 1.823... A (1)", "answer given to 3 significant figures: 1.82 A (independent mark) (1)"],
     "working": ["mean = (1.76 + 1.84 + 1.87) ÷ 3", "mean = 5.47 ÷ 3", "mean = 1.8233", "mean = 1.82 A (3 s.f.)"]}],
    lambda s: sf(sum(s["vals"]) / 3, 3))

# Step-up transformer, 230 V and 4.5 A in: only the output current changes
add("IG-PH-2P-2506-R-Q4bii", [
    {"swap": [["transformer is 0.21 A", "transformer is 0.19 A"]], "answer": {"v": ["5400"], "u": "V"},
     "ms": ["substitution: 230 × 4.5 = V × 0.19 (1)", "rearrangement: V = 230 × 4.5 / 0.19 (1)", "evaluation: V = 5400 (V) (1)"],
     "accepted": ["5000, 5450, 5447, 5447.4, 5447.37 V", "condone 5447.3 V"],
     "working": ["input power = output power", "230 × 4.5 = output voltage × 0.19", "output voltage = 230 × 4.5 ÷ 0.19", "output voltage = 5447 V", "output voltage = 5400 V (2 s.f.)"]},
    {"swap": [["transformer is 0.21 A", "transformer is 0.29 A"]], "answer": {"v": ["3600"], "u": "V"},
     "ms": ["substitution: 230 × 4.5 = V × 0.29 (1)", "rearrangement: V = 230 × 4.5 / 0.29 (1)", "evaluation: V = 3600 (V) (1)"],
     "accepted": ["4000, 3570, 3569, 3569.0, 3568.97 V", "condone 3568, 3568.9 V"],
     "working": ["input power = output power", "230 × 4.5 = output voltage × 0.29", "output voltage = 230 × 4.5 ÷ 0.29", "output voltage = 3569 V", "output voltage = 3600 V (2 s.f.)"]}],
    lambda s: sf(230 * 4.5 / s["Is"]))

# Independent recalculation inputs per version (read from the swapped values, not from the answers)
IN = {
    "IG-PH-2P-1906-Q2bii": [{"Vp": 7.4}, {"Vp": 6.2}],
    "IG-PH-2P-2001-R-Q6aii": [{"Np": 2400}, {"Np": 2800}],
    "IG-PH-2P-2011-Q8ci": [{"Np": 20, "Ns": 4}, {"Np": 16, "Ns": 8}],
    "IG-PH-2P-2101-Q5aiii": [{"Is": 80}, {"Is": 105}],
    "IG-PH-2P-2206-R-Q5bii": [{"Np": 2900}, {"Np": 3600}],
    "IG-PH-2P-2206-Q3aii": [{"I": 1.5}, {"I": 1.3}],
    "IG-PH-2P-2301-R-Q5b": [{"Ip": 0.052, "Is": 2.4}, {"Ip": 0.087, "Is": 4.0}],
    "IG-PH-2P-2301-R-Q5cii": [{"Np": 1700}, {"Np": 1600}],
    "IG-PH-2P-2306-R-Q6bii": [{"vals": [1.80, 1.84, 1.87]}, {"vals": [1.76, 1.84, 1.87]}],
    "IG-PH-2P-2506-R-Q4bii": [{"Is": 0.19}, {"Is": 0.29}],
}
if __name__ == "__main__":
    bad = 0
    for pid, d in V.items():
        for k, ver in enumerate(d["versions"]):
            got = d["_calc"](IN[pid][k]); want = float(ver["answer"]["v"][0])
            if abs(got - want) > abs(want) * 0.005: bad += 1; print("ANSWER", pid, k + 1, got, want)
    out = {pid: {"versions": d["versions"]} for pid, d in V.items()}
    os.makedirs(ROOT + "/data/exam/new-numbers", exist_ok=True)
    json.dump(out, open(ROOT + "/data/exam/new-numbers/magnetism.json", "w"), ensure_ascii=False, indent=1)
    print(len(out), "parts,", sum(len(d["versions"]) for d in out.values()), "versions,", bad, "answers disagree")
