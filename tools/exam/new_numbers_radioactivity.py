"""New-number versions of released Radioactivity calculations, for "Attempt again" (John, 28 Dec 2026: small changes
to the numbers only, nothing that changes the meaning; only questions that are easy to change).
Each version: swap (applied to the part's own text and the blocks it needs), answer, ms, working.
Real isotopes keep their real half-lives; only amounts and times change. Run tools/exam/check_new_numbers.py after."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = {}
def add(pid, ver, calc):
    """calc(version) recomputes the answer independently; the check compares it with answer.v[0]."""
    V[pid] = {"versions": ver, "_calc": calc}

# Lead-210: half-life 22 years (real), three half-lives
add("IG-PH-1P-1906-R-Q3ci", [
    {"swap": [["240 Bq", "320 Bq"], ["30 Bq", "40 Bq"]], "answer": {"v": ["22"], "u": "years"},
     "ms": ["evidence of 3 half-lives (1)", "correct evaluation (1)", "e.g. 320 / 2^3 = 40; 66 / 3 = 22 (years)"],
     "working": ["320 → 160 → 80 → 40 Bq: 3 half-lives", "half-life = 66 ÷ 3", "half-life = 22 years"]},
    {"swap": [["240 Bq", "400 Bq"], ["30 Bq", "50 Bq"]], "answer": {"v": ["22"], "u": "years"},
     "ms": ["evidence of 3 half-lives (1)", "correct evaluation (1)", "e.g. 400 / 2^3 = 50; 66 / 3 = 22 (years)"],
     "working": ["400 → 200 → 100 → 50 Bq: 3 half-lives", "half-life = 66 ÷ 3", "half-life = 22 years"]}],
    lambda s: 66 / 3)

# Polonium-210: half-life 140 days (as the paper), 420 days = 3 half-lives
add("IG-PH-1P-2001-R-Q9bii", [
    {"swap": [["70 kBq", "80 kBq"]], "answer": {"v": ["10"], "u": "kBq"},
     "ms": ["evidence of halving of 80 (1)", "420 days means 3 half-lives, however presented e.g. 80 -> 40 -> 20 -> 10 (1)", "evaluation of 10 kBq (1)"], "accepted": [],
     "working": ["number of half-lives = 420 ÷ 140", "number of half-lives = 3", "80 → 40 → 20 → 10 kBq", "activity = 10 kBq"]},
    {"swap": [["70 kBq", "60 kBq"]], "answer": {"v": ["7.5"], "u": "kBq"},
     "ms": ["evidence of halving of 60 (1)", "420 days means 3 half-lives, however presented e.g. 60 -> 30 -> 15 -> 7.5 (1)", "evaluation of 7.5 kBq; allow 8 kBq (1)"], "accepted": ["8 kBq"],
     "working": ["number of half-lives = 420 ÷ 140", "number of half-lives = 3", "60 → 30 → 15 → 7.5 kBq", "activity = 7.5 kBq"]}],
    lambda s: s["start"] / 2 ** 3)

# Iodine-129: half-life 15 million years (paper's value), show about 60 million years
add("IG-PH-1P-2101-R-Q10c", [
    {"swap": [["72 kBq", "80 kBq"], ["less than 5 kBq", "less than 6 kBq"]], "answer": {"v": ["60"], "u": "million years"},
     "ms": ["evidence of halving of 80 kBq (1)", "evidence of four half-lives required, e.g. activity after 4 half-lives is 5 kBq (1)", "evidence that four half-lives is equivalent to 60 million years (1)"],
     "working": ["80 → 40 → 20 → 10 → 5 kBq", "after 4 half-lives: 5 kBq < 6 kBq", "time = 4 × 15 million years", "time = 60 million years"]},
    {"swap": [["72 kBq", "64 kBq"]], "answer": {"v": ["60"], "u": "million years"},
     "ms": ["evidence of halving of 64 kBq (1)", "evidence of four half-lives required, e.g. activity after 4 half-lives is 4 kBq (1)", "evidence that four half-lives is equivalent to 60 million years (1)"],
     "working": ["64 → 32 → 16 → 8 → 4 kBq", "after 4 half-lives: 4 kBq < 5 kBq", "time = 4 × 15 million years", "time = 60 million years"]}],
    lambda s: 15 * s["n"])

# Uranium-235 to thorium-231: half-life 700 million years (paper), show seven times more thorium
add("IG-PH-1P-2106-Q7biii", [
    {"swap": [["6400 million uranium-235 nuclei", "4800 million uranium-235 nuclei"]], "answer": {"v": ["7"], "u": ""},
     "ms": ["any indication that 2100 million years is 3 half-lives (1)", "evaluation of number of uranium nuclei after 1 half-life, 2400 (million) (1)",
            "(after 2100 million years) there are 600 million uranium nuclei (1)", "(after 2100 million years) there are 4200 million thorium nuclei (1)", "4200 (million) / 600 (million) = 7 (1)"], "accepted": ["total number of nuclei is constant", "7 x 600 = 4200"],
     "working": ["number of half-lives = 2100 ÷ 700", "number of half-lives = 3", "uranium: 4800 → 2400 → 1200 → 600 million", "thorium = 4800 − 600", "thorium = 4200 million", "4200 ÷ 600 = 7"]},
    {"swap": [["6400 million uranium-235 nuclei", "8000 million uranium-235 nuclei"]], "answer": {"v": ["7"], "u": ""},
     "ms": ["any indication that 2100 million years is 3 half-lives (1)", "evaluation of number of uranium nuclei after 1 half-life, 4000 (million) (1)",
            "(after 2100 million years) there are 1000 million uranium nuclei (1)", "(after 2100 million years) there are 7000 million thorium nuclei (1)", "7000 (million) / 1000 (million) = 7 (1)"], "accepted": ["total number of nuclei is constant", "7 x 1000 = 7000"],
     "working": ["number of half-lives = 2100 ÷ 700", "number of half-lives = 3", "uranium: 8000 → 4000 → 2000 → 1000 million", "thorium = 8000 − 1000", "thorium = 7000 million", "7000 ÷ 1000 = 7"]}],
    lambda s: (s["start"] - s["start"] / 8) / (s["start"] / 8))

# Isotope with a 12-year half-life (as the paper): change only the starting activity
add("IG-PH-1P-2301-R-Q5c", [
    {"swap": [["120 kBq", "160 kBq"]], "answer": {"v": ["10"], "u": "kBq"},
     "ms": ["evidence of activity halved (1)", "evidence of activity halved four times only; allow reference to 4 half-lives incl. 48/12 = 4 (1)", "correct evaluation: 10 kBq (1)"],
     "working": ["number of half-lives = 48 ÷ 12", "number of half-lives = 4", "160 → 80 → 40 → 20 → 10 kBq", "activity = 10 kBq"]},
    {"swap": [["120 kBq", "96 kBq"]], "answer": {"v": ["6"], "u": "kBq"},
     "ms": ["evidence of activity halved (1)", "evidence of activity halved four times only; allow reference to 4 half-lives incl. 48/12 = 4 (1)", "correct evaluation: 6 kBq (1)"],
     "working": ["number of half-lives = 48 ÷ 12", "number of half-lives = 4", "96 → 48 → 24 → 12 → 6 kBq", "activity = 6 kBq"]}],
    lambda s: s["start"] / 16)

# Mean of three trials at 6.0 mm, to 0 decimal places
add("IG-PH-1P-2301-Q4bi", [
    {"swap": [["| 6.0 | 141 | 154 | 148 | |", "| 6.0 | 142 | 151 | 147 | |"]], "answer": {"v": ["147"], "u": "Bq"},
     "ms": ["correctly calculated mean e.g. 146.666… (1)", "correctly rounded to 0 decimal places: 147 (1)"], "accepted": ["answer of 146 gains 1 mark"],
     "working": ["mean = (142 + 151 + 147) ÷ 3", "mean = 440 ÷ 3", "mean = 146.67", "mean = 147 Bq"]},
    {"swap": [["| 6.0 | 141 | 154 | 148 | |", "| 6.0 | 144 | 157 | 151 | |"]], "answer": {"v": ["151"], "u": "Bq"},
     "ms": ["correctly calculated mean e.g. 150.666… (1)", "correctly rounded to 0 decimal places: 151 (1)"], "accepted": ["answer of 150 gains 1 mark"],
     "working": ["mean = (144 + 157 + 151) ÷ 3", "mean = 452 ÷ 3", "mean = 150.67", "mean = 151 Bq"]}],
    lambda s: round(sum(s["vals"]) / 3))

# Protactinium-234m: half-life 70 s (real); 140 s = 2 half-lives
add("IG-PH-1P-2506-Q9ci", [
    {"swap": [["840 counts per second", "920 counts per second"]], "answer": {"v": ["230"], "u": "counts per second"},
     "ms": ["recognition that 140 s is 2 half-lives (1)", "correct final evaluation 920 / 2 / 2 = 230 (counts per second) (1)"],
     "working": ["number of half-lives = 140 ÷ 70", "number of half-lives = 2", "920 → 460 → 230", "count rate = 230 counts per second"]},
    {"swap": [["840 counts per second", "760 counts per second"]], "answer": {"v": ["190"], "u": "counts per second"},
     "ms": ["recognition that 140 s is 2 half-lives (1)", "correct final evaluation 760 / 2 / 2 = 190 (counts per second) (1)"],
     "working": ["number of half-lives = 140 ÷ 70", "number of half-lives = 2", "760 → 380 → 190", "count rate = 190 counts per second"]}],
    lambda s: s["start"] / 4)

# 5% of the radiation is detected
add("IG-PH-1P-2506-Q9cii", [
    {"swap": [["count rate is 840 counts per second", "count rate is 920 counts per second"]], "answer": {"v": ["18400"], "u": "Bq"},
     "ms": ["correct use of 5%, e.g. activity = 920 / 0.05 (1)", "evaluation 18 400 (1840 or 184 scores this mark as a POT error) (1)", "unit becquerels (allow Bq; condone bq, BQ) (independent mark) (1)"],
     "er_comment": "Many calculated 5% of 920, suggesting the question was not understood. Others used counts per second instead of becquerels.",
     "working": ["activity = 920 ÷ 0.05", "activity = 18 400 Bq"]},
    {"swap": [["count rate is 840 counts per second", "count rate is 760 counts per second"]], "answer": {"v": ["15200"], "u": "Bq"},
     "ms": ["correct use of 5%, e.g. activity = 760 / 0.05 (1)", "evaluation 15 200 (1520 or 152 scores this mark as a POT error) (1)", "unit becquerels (allow Bq; condone bq, BQ) (independent mark) (1)"],
     "er_comment": "Many calculated 5% of 760, suggesting the question was not understood. Others used counts per second instead of becquerels.",
     "working": ["activity = 760 ÷ 0.05", "activity = 15 200 Bq"]}],
    lambda s: s["start"] / 0.05)

# Mean count rate leaving out the anomaly, to 2 s.f. (means end in .75, so rounding is still tested)
add("IG-PH-1P-2511-Q5ciii", [
    {"swap": [["| 54 |\n| 58 |\n| 52 |\n| 35 |\n| 55 |", "| 59 |\n| 53 |\n| 57 |\n| 36 |\n| 54 |"]], "answer": {"v": ["56"], "u": "counts per minute"},
     "ms": ["ignoring anomaly (36) (1)", "mean correctly calculated, e.g. (59 + 53 + 57 + 54) / 4 = 55.75 (1)", "evaluation to 2 s.f.: 56 (independent mark) (1)", "55.8, 55.7, 55.75, 52 score 2 marks; 51.8 scores 1 mark"],
     "accepted": ["ecf if anomaly included or if 59 also considered anomalous"],
     "working": ["anomaly = 36, left out", "mean = (59 + 53 + 57 + 54) ÷ 4", "mean = 223 ÷ 4", "mean = 55.75", "mean = 56 counts per minute (2 s.f.)"]},
    {"swap": [["| 54 |\n| 58 |\n| 52 |\n| 35 |\n| 55 |", "| 51 |\n| 57 |\n| 49 |\n| 33 |\n| 54 |"]], "answer": {"v": ["53"], "u": "counts per minute"},
     "ms": ["ignoring anomaly (33) (1)", "mean correctly calculated, e.g. (51 + 57 + 49 + 54) / 4 = 52.75 (1)", "evaluation to 2 s.f.: 53 (independent mark) (1)", "52.8, 52.7, 52.75, 49 score 2 marks; 48.8 scores 1 mark"],
     "accepted": ["ecf if anomaly included or if 57 also considered anomalous"],
     "working": ["anomaly = 33, left out", "mean = (51 + 57 + 49 + 54) ÷ 4", "mean = 211 ÷ 4", "mean = 52.75", "mean = 53 counts per minute (2 s.f.)"]}],
    lambda s: round(sum(s["vals"]) / 4 + 1e-9))

# Number of uranium-238 atoms in a glass plate
add("IG-PH-2P-2001-Q7bi", [
    {"swap": [["| mass of plate | 1.1 kg |", "| mass of plate | 1.3 kg |"]], "answer": {"v": ["1.46e25"], "u": ""},
     "ms": ["evaluation of mass of U-238 in plate: $1.3 \\times 0.045 = 0.0585$ kg (58.5 g) (1)", "evaluation of number of atoms: $0.0585 / 4.0 \\times 10^{-27} = 1.5 \\times 10^{25}$ (1.4625 x 10^25) (1)"], "accepted": ["58.5 g, 0.0585 kg or correct standard form"],
     "working": ["mass of uranium-238 = 1.3 × 0.045", "mass of uranium-238 = 0.0585 kg", "number of atoms = 0.0585 ÷ (4.0 × 10⁻²⁷)", "number of atoms = 1.46 × 10²⁵"]},
    {"swap": [["| mass of plate | 1.1 kg |", "| mass of plate | 0.90 kg |"]], "answer": {"v": ["1.01e25"], "u": ""},
     "ms": ["evaluation of mass of U-238 in plate: $0.90 \\times 0.045 = 0.0405$ kg (40.5 g) (1)", "evaluation of number of atoms: $0.0405 / 4.0 \\times 10^{-27} = 1.0 \\times 10^{25}$ (1.0125 x 10^25) (1)"], "accepted": ["40.5 g, 0.0405 kg or correct standard form"],
     "working": ["mass of uranium-238 = 0.90 × 0.045", "mass of uranium-238 = 0.0405 kg", "number of atoms = 0.0405 ÷ (4.0 × 10⁻²⁷)", "number of atoms = 1.01 × 10²⁵"]}],
    lambda s: s["m"] * 0.045 / 4.0e-27)

# Fusion: reactions needed for 1 J, to 1 s.f.
add("IG-PH-2P-2201-R-Q5aii", [
    {"swap": [["$3 \\times 10^{-12}$ J", "$2.8 \\times 10^{-12}$ J"]], "answer": {"v": ["4e11"], "u": ""},
     "ms": ["correct evaluation (1)", "given to 1 s.f., independent mark (1)", "e.g. 3.57 x 10^11 -> 4 x 10^11"],
     "working": ["number of reactions = 1 ÷ (2.8 × 10⁻¹²)", "number of reactions = 3.57 × 10¹¹", "number of reactions = 4 × 10¹¹ (1 s.f.)"]},
    {"swap": [["$3 \\times 10^{-12}$ J", "$2.9 \\times 10^{-12}$ J"]], "answer": {"v": ["3e11"], "u": ""},
     "ms": ["correct evaluation (1)", "given to 1 s.f., independent mark (1)", "e.g. 3.45 x 10^11 -> 3 x 10^11"],
     "working": ["number of reactions = 1 ÷ (2.9 × 10⁻¹²)", "number of reactions = 3.45 × 10¹¹", "number of reactions = 3 × 10¹¹ (1 s.f.)"]}],
    lambda s: float("%.1g" % (1 / s["E"])))

# Uranium-239: half-life 23 minutes (real); 46 minutes = 2 half-lives
add("IG-PH-2P-2506-R-Q2ci", [
    {"swap": [["initial mass of 60 g", "initial mass of 80 g"]], "answer": {"v": ["20"], "u": "g"},
     "ms": ["recognition that 46 minutes is 2 half-lives, e.g. 46 ÷ 23 = 2 or 80 × ½ × ½ (1)", "correct final evaluation: mass = 20 (g) (1)"], "accepted": ["attempt to halve twice in calculation", "2 half-lives seen explicitly in working"],
     "working": ["number of half-lives = 46 ÷ 23", "number of half-lives = 2", "80 → 40 → 20 g", "mass = 20 g"]},
    {"swap": [["initial mass of 60 g", "initial mass of 48 g"]], "answer": {"v": ["12"], "u": "g"},
     "ms": ["recognition that 46 minutes is 2 half-lives, e.g. 46 ÷ 23 = 2 or 48 × ½ × ½ (1)", "correct final evaluation: mass = 12 (g) (1)"], "accepted": ["attempt to halve twice in calculation", "2 half-lives seen explicitly in working"],
     "working": ["number of half-lives = 46 ÷ 23", "number of half-lives = 2", "48 → 24 → 12 g", "mass = 12 g"]}],
    lambda s: s["start"] / 4)

# Hydrogen-3: half-life 12 years (paper); 60 years = 5 half-lives
add("IG-PH-2P-2511-Q8eii", [
    {"swap": [["72 kBq", "64 kBq"]], "answer": {"v": ["2"], "u": "kBq"},
     "ms": ["original activity halved at least once (1)", "60 years corresponds to 5 half-lives (1)", "correct evaluation: 2 kBq (1)"], "accepted": ["32 kBq scores 1", "correct activity for another incorrect number of halvings scores 2"],
     "working": ["number of half-lives = 60 ÷ 12", "number of half-lives = 5", "64 → 32 → 16 → 8 → 4 → 2 kBq", "activity = 2 kBq"]},
    {"swap": [["72 kBq", "80 kBq"]], "answer": {"v": ["2.5"], "u": "kBq"},
     "ms": ["original activity halved at least once (1)", "60 years corresponds to 5 half-lives (1)", "correct evaluation: 2.5 kBq (1)"], "accepted": ["40 kBq scores 1", "correct activity for another incorrect number of halvings scores 2"],
     "working": ["number of half-lives = 60 ÷ 12", "number of half-lives = 5", "80 → 40 → 20 → 10 → 5 → 2.5 kBq", "activity = 2.5 kBq"]}],
    lambda s: s["start"] / 32)

# Independent recalculation inputs per version (read from the swapped values, not from the answers)
IN = {
    "IG-PH-1P-1906-R-Q3ci": [{}, {}],
    "IG-PH-1P-2001-R-Q9bii": [{"start": 80}, {"start": 60}],
    "IG-PH-1P-2101-R-Q10c": [{"n": next(k for k in range(1, 9) if 80 / 2 ** k < 6)}, {"n": next(k for k in range(1, 9) if 64 / 2 ** k < 5)}],
    "IG-PH-1P-2106-Q7biii": [{"start": 4800}, {"start": 8000}],
    "IG-PH-1P-2301-R-Q5c": [{"start": 160}, {"start": 96}],
    "IG-PH-1P-2301-Q4bi": [{"vals": [142, 151, 147]}, {"vals": [144, 157, 151]}],
    "IG-PH-1P-2506-Q9ci": [{"start": 920}, {"start": 760}],
    "IG-PH-1P-2506-Q9cii": [{"start": 920}, {"start": 760}],
    "IG-PH-1P-2511-Q5ciii": [{"vals": [59, 53, 57, 54]}, {"vals": [51, 57, 49, 54]}],
    "IG-PH-2P-2001-Q7bi": [{"m": 1.3}, {"m": 0.90}],
    "IG-PH-2P-2201-R-Q5aii": [{"E": 2.8e-12}, {"E": 2.9e-12}],
    "IG-PH-2P-2506-R-Q2ci": [{"start": 80}, {"start": 48}],
    "IG-PH-2P-2511-Q8eii": [{"start": 64}, {"start": 80}],
}
if __name__ == "__main__":
    import math
    bad = 0
    for pid, d in V.items():
        for k, ver in enumerate(d["versions"]):
            got = d["_calc"](IN[pid][k]); want = float(ver["answer"]["v"][0])
            if abs(got - want) > abs(want) * 0.005: bad += 1; print("ANSWER", pid, k + 1, got, want)
    out = {pid: {"versions": d["versions"]} for pid, d in V.items()}
    os.makedirs(ROOT + "/data/exam/new-numbers", exist_ok=True)
    json.dump(out, open(ROOT + "/data/exam/new-numbers/radioactivity.json", "w"), ensure_ascii=False, indent=1)
    print(len(out), "parts,", sum(len(d["versions"]) for d in out.values()), "versions,", bad, "answers disagree")
