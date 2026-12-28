"""New-number versions of released Astrophysics calculations, for "Attempt again" (John, 28 Dec 2026: small changes to
the numbers only, nothing that changes the meaning; only questions that are easy to change).
Each version: swap (applied to the part's own text and the blocks it needs), answer, ms, working.
Real planets, moons, satellites and named galaxies keep their real data, so only generic objects change; the speed of
light stays as given. Run tools/exam/check_new_numbers.py after."""
import json, os
from math import pi, log10, floor
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = {}
IN = {}
def add(pid, ver, calc):
    """calc(version) recomputes the answer independently; the check compares it with answer.v[0]."""
    V[pid] = {"versions": ver, "_calc": calc}
def sf(x, n):
    return round(x, -int(floor(log10(abs(x)))) + n - 1)

# Object X: orbital speed with days converted to seconds
add("IG-PH-1P-2101-R-Q3c", [
    {"swap": [["orbit of the star in 35 days", "orbit of the star in 40 days"]], "answer": {"v": ["270000"], "u": "m/s"},
     "ms": ["substitution into given formula (1)", "conversion of 40 days into seconds (1)", "evaluation (1)", "e.g. v = 2 x pi x 1.5 x 10^11 / (40 x 24 x 60 x 60) = 270 000 m/s (272 707.6...)"],
     "er_comment": "Candidates used the supplied formula well; the only obstacle to a complete solution was converting 40 days into seconds.",
     "accepted": ["2.35... x 10^10 if unit changed to m/day (full credit)", "2.35... x 10^10 for no/incorrect conversion scores 2"],
     "working": ["orbital speed = 2 × π × orbital radius ÷ time period", "time period = 40 × 24 × 60 × 60", "time period = 3 456 000 s", "orbital speed = 2 × π × 1.5 × 10¹¹ ÷ 3 456 000", "orbital speed = 270 000 m/s"]},
    {"swap": [["orbit of the star in 35 days", "orbit of the star in 30 days"]], "answer": {"v": ["360000"], "u": "m/s"},
     "ms": ["substitution into given formula (1)", "conversion of 30 days into seconds (1)", "evaluation (1)", "e.g. v = 2 x pi x 1.5 x 10^11 / (30 x 24 x 60 x 60) = 360 000 m/s (363 610.2...)"],
     "er_comment": "Candidates used the supplied formula well; the only obstacle to a complete solution was converting 30 days into seconds.",
     "accepted": ["3.14... x 10^10 if unit changed to m/day (full credit)", "3.14... x 10^10 for no/incorrect conversion scores 2"],
     "working": ["orbital speed = 2 × π × orbital radius ÷ time period", "time period = 30 × 24 × 60 × 60", "time period = 2 592 000 s", "orbital speed = 2 × π × 1.5 × 10¹¹ ÷ 2 592 000", "orbital speed = 360 000 m/s"]}],
    lambda s: sf(2 * pi * 1.5e11 / (s["d"] * 86400), 2))
IN["IG-PH-1P-2101-R-Q3c"] = [{"d": 40}, {"d": 30}]

# A planet's orbital speed to 2 s.f. (rounding still tested)
add("IG-PH-1P-2411-Q1c", [
    {"swap": [["time of $2.5 \\times 10^{8}$ s", "time of $2.2 \\times 10^{8}$ s"]], "answer": {"v": ["2500"], "u": "m/s"},
     "ms": ["substitution into given formula (allow 3.14, 22/7 for pi) (1)", "correct evaluation; -1 for POT error, e.g. 2 x pi x 8.7e10 / 2.2e8 = 2484.7 m/s (1)", "answer given to 2 s.f.; any final value expressed to 2 s.f. gets this mark, e.g. 2500 m/s or 2.5e3 m/s (1)"],
     "accepted": ["2483.45", "2485.7", "2.5 x 10^3 m/s"],
     "working": ["orbital speed = 2 × π × orbital radius ÷ time period", "orbital speed = 2 × π × 8.7 × 10¹⁰ ÷ (2.2 × 10⁸)", "orbital speed = 2484.7 m/s", "orbital speed = 2500 m/s (2 s.f.)"]},
    {"swap": [["orbit is $8.7 \\times 10^{10}$ m", "orbit is $7.4 \\times 10^{10}$ m"]], "answer": {"v": ["1900"], "u": "m/s"},
     "ms": ["substitution into given formula (allow 3.14, 22/7 for pi) (1)", "correct evaluation; -1 for POT error, e.g. 2 x pi x 7.4e10 / 2.5e8 = 1859.8 m/s (1)", "answer given to 2 s.f.; any final value expressed to 2 s.f. gets this mark, e.g. 1900 m/s or 1.9e3 m/s (1)"],
     "accepted": ["1858.88", "1860.6", "1.9 x 10^3 m/s"],
     "working": ["orbital speed = 2 × π × orbital radius ÷ time period", "orbital speed = 2 × π × 7.4 × 10¹⁰ ÷ (2.5 × 10⁸)", "orbital speed = 1859.8 m/s", "orbital speed = 1900 m/s (2 s.f.)"]}],
    lambda s: sf(2 * pi * s["r"] / s["T"], 2))
IN["IG-PH-1P-2411-Q1c"] = [{"r": 8.7e10, "T": 2.2e8}, {"r": 7.4e10, "T": 2.5e8}]

# A star orbiting the centre of a galaxy (1 light year about 10^16 m from (b)(i)); only the speed changes
add("IG-PH-1P-2311-Q8bii", [
    {"swap": [["orbital speed of 220 km/s", "orbital speed of 240 km/s"]], "answer": {"v": ["7.6e15"], "u": "s"},
     "ms": ["substitution into given formula (ignore units) (1)", "rearrangement (1)", "evaluation and presentation in standard form (1)", "e.g. 240 000 = 2 x pi x (29 000 x 10^16)/T; T = 7.6 x 10^15 s (allow 7.59...; allow 7.2(9) x 10^15 from 9.6 x 10^15)", "correct answer not in standard form = 2 marks; POT error in standard form = 2 marks; POT error not in standard form = 1 mark"],
     "accepted": [],
     "working": ["orbital speed = 2 × π × orbital radius ÷ time period", "orbital radius = 29 000 × 10¹⁶ m", "240 000 = 2 × π × 29 000 × 10¹⁶ ÷ time period", "time period = 2 × π × 29 000 × 10¹⁶ ÷ 240 000", "time period = 7.6 × 10¹⁵ s"]},
    {"swap": [["orbital speed of 220 km/s", "orbital speed of 200 km/s"]], "answer": {"v": ["9.1e15"], "u": "s"},
     "ms": ["substitution into given formula (ignore units) (1)", "rearrangement (1)", "evaluation and presentation in standard form (1)", "e.g. 200 000 = 2 x pi x (29 000 x 10^16)/T; T = 9.1 x 10^15 s (allow 9.11...; allow 8.7(5) x 10^15 from 9.6 x 10^15)", "correct answer not in standard form = 2 marks; POT error in standard form = 2 marks; POT error not in standard form = 1 mark"],
     "accepted": [],
     "working": ["orbital speed = 2 × π × orbital radius ÷ time period", "orbital radius = 29 000 × 10¹⁶ m", "200 000 = 2 × π × 29 000 × 10¹⁶ ÷ time period", "time period = 2 × π × 29 000 × 10¹⁶ ÷ 200 000", "time period = 9.1 × 10¹⁵ s"]}],
    lambda s: sf(2 * pi * 29000e16 / (s["v"] * 1000), 2))
IN["IG-PH-1P-2311-Q8bii"] = [{"v": 240}, {"v": 200}]

# Aeroplane: Doppler shift of radio waves (only the emitted wavelength changes)
add("IG-PH-2P-2011-Q5b", [
    {"swap": [["wavelength of 1.2 m", "wavelength of 1.4 m"]], "answer": {"v": ["240"], "u": "m/s"},
     "ms": ["substitution into given equation: 1.1 x 10^-6 / 1.4 = v / 3 x 10^8 (1)", "rearrangement (1)", "evaluation: 240 (m/s) (allow 236; -1 POT error; allow ecf from wrong change in wavelength; condone premature rounding) (1)"],
     "accepted": [],
     "working": ["change of wavelength ÷ wavelength = speed of aeroplane ÷ speed of radio wave", "1.1 × 10⁻⁶ ÷ 1.4 = speed of aeroplane ÷ (3.0 × 10⁸)", "speed of aeroplane = 1.1 × 10⁻⁶ × 3.0 × 10⁸ ÷ 1.4", "speed of aeroplane = 240 m/s"]},
    {"swap": [["wavelength of 1.2 m", "wavelength of 1.3 m"]], "answer": {"v": ["250"], "u": "m/s"},
     "ms": ["substitution into given equation: 1.1 x 10^-6 / 1.3 = v / 3 x 10^8 (1)", "rearrangement (1)", "evaluation: 250 (m/s) (allow 254; -1 POT error; allow ecf from wrong change in wavelength; condone premature rounding) (1)"],
     "accepted": [],
     "working": ["change of wavelength ÷ wavelength = speed of aeroplane ÷ speed of radio wave", "1.1 × 10⁻⁶ ÷ 1.3 = speed of aeroplane ÷ (3.0 × 10⁸)", "speed of aeroplane = 1.1 × 10⁻⁶ × 3.0 × 10⁸ ÷ 1.3", "speed of aeroplane = 250 m/s"]}],
    lambda s: sf(1.1e-6 / s["lam"] * 3.0e8, 2))
IN["IG-PH-2P-2011-Q5b"] = [{"lam": 1.4}, {"lam": 1.3}]

# Distant galaxy: red-shift (laboratory wavelength 605 nm stays)
add("IG-PH-2P-2101-R-Q6b", [
    {"swap": [["measured as 683 nm", "measured as 692 nm"]], "answer": {"v": ["4.3e7"], "u": "m/s"},
     "ms": ["change in wavelength = 87 (nm) (1)", "substitution (1)", "rearrangement (1)", "evaluation: v = 3.0 × 10^8 × 87/605 = 4.3 × 10^7 (m/s) (1)"],
     "accepted": ["4.31 × 10^7", "-1 for power-of-ten error", "incorrect source wavelength gives 3.8 × 10^7 = 3 marks"],
     "er_comment": "Students using the formula from the front page usually scored at least three marks; several used 692 nm as the source wavelength and lost one mark.",
     "working": ["change in wavelength = 692 − 605", "change in wavelength = 87 nm", "change in wavelength ÷ reference wavelength = speed of galaxy ÷ speed of light", "87 ÷ 605 = speed ÷ (3.0 × 10⁸)", "speed = 3.0 × 10⁸ × 87 ÷ 605", "speed = 4.3 × 10⁷ m/s"]},
    {"swap": [["measured as 683 nm", "measured as 664 nm"]], "answer": {"v": ["2.9e7"], "u": "m/s"},
     "ms": ["change in wavelength = 59 (nm) (1)", "substitution (1)", "rearrangement (1)", "evaluation: v = 3.0 × 10^8 × 59/605 = 2.9 × 10^7 (m/s) (1)"],
     "accepted": ["2.93 × 10^7", "-1 for power-of-ten error", "incorrect source wavelength gives 2.7 × 10^7 = 3 marks"],
     "er_comment": "Students using the formula from the front page usually scored at least three marks; several used 664 nm as the source wavelength and lost one mark.",
     "working": ["change in wavelength = 664 − 605", "change in wavelength = 59 nm", "change in wavelength ÷ reference wavelength = speed of galaxy ÷ speed of light", "59 ÷ 605 = speed ÷ (3.0 × 10⁸)", "speed = 3.0 × 10⁸ × 59 ÷ 605", "speed = 2.9 × 10⁷ m/s"]}],
    lambda s: sf(3.0e8 * (s["obs"] - 605) / 605, 2))
IN["IG-PH-2P-2101-R-Q6b"] = [{"obs": 692}, {"obs": 664}]

# Block on a string: time period of a circular orbit (6 m/s comes from earlier parts, so only the radius changes)
add("IG-PH-2P-2106-Q7d", [
    {"swap": [["orbit of radius 17.6 cm", "orbit of radius 15.2 cm"]], "answer": {"v": ["0.16"], "u": "s"},
     "ms": ["substitution and re-arrangement of given equation (1)", "conversion of 15.2 cm to 0.152 m (1)", "evaluation (1)", "correct answer = 0.16 (0.159...) (s); e.g. 6 = (2 pi x 0.152) / T, T = 0.1591... (s)"],
     "accepted": ["0.2 (s)", "use of v = 5.84... (m/s)", "0.0795.. (s) for using 15.2 cm as a diameter scores 2 marks"],
     "working": ["orbital speed = 2 × π × orbital radius ÷ time period", "15.2 cm = 0.152 m", "6 = 2 × π × 0.152 ÷ time period", "time period = 2 × π × 0.152 ÷ 6", "time period = 0.16 s"]},
    {"swap": [["orbit of radius 17.6 cm", "orbit of radius 19.5 cm"]], "answer": {"v": ["0.20"], "u": "s"},
     "ms": ["substitution and re-arrangement of given equation (1)", "conversion of 19.5 cm to 0.195 m (1)", "evaluation (1)", "correct answer = 0.20(42...) (s); e.g. 6 = (2 pi x 0.195) / T, T = 0.2042... (s)"],
     "accepted": ["0.2 (s)", "use of v = 5.84... (m/s)", "0.102.. (s) for using 19.5 cm as a diameter scores 2 marks"],
     "working": ["orbital speed = 2 × π × orbital radius ÷ time period", "19.5 cm = 0.195 m", "6 = 2 × π × 0.195 ÷ time period", "time period = 2 × π × 0.195 ÷ 6", "time period = 0.20 s"]}],
    lambda s: sf(2 * pi * s["r"] / 100 / 6, 2))
IN["IG-PH-2P-2106-Q7d"] = [{"r": 15.2}, {"r": 19.5}]

# Galaxy B red-shift from a table (galaxy B stays faster than galaxy A, as (c)(i) needs)
add("IG-PH-2P-2201-R-Q6cii", [
    {"swap": [["| Galaxy B | 657.81 |", "| Galaxy B | 657.62 |"]], "answer": {"v": ["530000"], "u": "m/s"},
     "ms": ["correct evaluation of change in wavelength (1)", "substitution into change in wavelength / wavelength = v / c (1)", "rearrangement (1)", "evaluation (1)", "e.g. change = 657.62 - 656.45 = 1.17 nm; v = 1.17 x 3.0e8 / 656.45 = 530 000 m/s"],
     "accepted": ["ECF from incorrect change in wavelength", "534 694 etc.", "can be in nm or m"],
     "working": ["change in wavelength = 657.62 − 656.45", "change in wavelength = 1.17 nm", "change in wavelength ÷ reference wavelength = speed ÷ speed of light", "1.17 ÷ 656.45 = speed ÷ (3.0 × 10⁸)", "speed = 1.17 × 3.0 × 10⁸ ÷ 656.45", "speed = 530 000 m/s"]},
    {"swap": [["| Galaxy B | 657.81 |", "| Galaxy B | 658.07 |"]], "answer": {"v": ["740000"], "u": "m/s"},
     "ms": ["correct evaluation of change in wavelength (1)", "substitution into change in wavelength / wavelength = v / c (1)", "rearrangement (1)", "evaluation (1)", "e.g. change = 658.07 - 656.45 = 1.62 nm; v = 1.62 x 3.0e8 / 656.45 = 740 000 m/s"],
     "accepted": ["ECF from incorrect change in wavelength", "740 346 etc.", "can be in nm or m"],
     "working": ["change in wavelength = 658.07 − 656.45", "change in wavelength = 1.62 nm", "change in wavelength ÷ reference wavelength = speed ÷ speed of light", "1.62 ÷ 656.45 = speed ÷ (3.0 × 10⁸)", "speed = 1.62 × 3.0 × 10⁸ ÷ 656.45", "speed = 740 000 m/s"]}],
    lambda s: sf((s["B"] - 656.45) * 3.0e8 / 656.45, 2))
IN["IG-PH-2P-2201-R-Q6cii"] = [{"B": 657.62}, {"B": 658.07}]

# Galaxy moving away: change in wavelength
add("IG-PH-2P-2201-Q8ai", [
    {"swap": [["speed of $3.9 \\times 10^{4}$ km/s", "speed of $4.4 \\times 10^{4}$ km/s"]], "answer": {"v": ["9.1e-8"], "u": "m"},
     "ms": ["substitution into given equation (1)", "rearrangement (1)", "correct evaluation of wavelength change: 9.1 × 10^-8 m (1)"],
     "accepted": ["9.09 × 10^-8 to 3 sf", "condone 1 sf"],
     "working": ["change in wavelength ÷ reference wavelength = speed of galaxy ÷ speed of light", "change in wavelength ÷ (6.2 × 10⁻⁷) = 4.4 × 10⁴ ÷ (3.0 × 10⁵)", "change in wavelength = 6.2 × 10⁻⁷ × 4.4 × 10⁴ ÷ (3.0 × 10⁵)", "change in wavelength = 9.1 × 10⁻⁸ m"]},
    {"swap": [["speed of $3.9 \\times 10^{4}$ km/s", "speed of $3.4 \\times 10^{4}$ km/s"]], "answer": {"v": ["7.0e-8"], "u": "m"},
     "ms": ["substitution into given equation (1)", "rearrangement (1)", "correct evaluation of wavelength change: 7.0 × 10^-8 m (1)"],
     "accepted": ["7.03 × 10^-8 to 3 sf", "condone 1 sf"],
     "working": ["change in wavelength ÷ reference wavelength = speed of galaxy ÷ speed of light", "change in wavelength ÷ (6.2 × 10⁻⁷) = 3.4 × 10⁴ ÷ (3.0 × 10⁵)", "change in wavelength = 6.2 × 10⁻⁷ × 3.4 × 10⁴ ÷ (3.0 × 10⁵)", "change in wavelength = 7.0 × 10⁻⁸ m"]}],
    lambda s: sf(6.2e-7 * s["v"] / 3.0e5, 2))
IN["IG-PH-2P-2201-Q8ai"] = [{"v": 4.4e4}, {"v": 3.4e4}]

# Supernova red-shift (emitted wavelength stays; detected wavelength changes)
add("IG-PH-2P-2306-R-Q8ci", [
    {"swap": [["wavelength of $7.780 \\times 10^{-7}$ m", "wavelength of $7.783 \\times 10^{-7}$ m"]], "answer": {"v": ["3.473e5"], "u": "m/s"},
     "ms": ["evaluation of change of wavelength: 9 x 10^-10 m (1)", "substitution into change in wavelength / reference wavelength = v / c (-1 if 7.783 x 10^-7 used as the reference wavelength) (1)", "rearrangement (1)", "evaluation of speed: v = 3.473 x 10^5 m/s (allow 3.5 x 10^5) (1)", "3.469 x 10^5 m/s gets 3 marks only (4)"],
     "accepted": ["3.5 x 10^5 m/s"],
     "working": ["change in wavelength = 7.783 × 10⁻⁷ − 7.774 × 10⁻⁷", "change in wavelength = 9 × 10⁻¹⁰ m", "change in wavelength ÷ reference wavelength = speed ÷ speed of light", "9 × 10⁻¹⁰ ÷ (7.774 × 10⁻⁷) = speed ÷ (3.0 × 10⁸)", "speed = 9 × 10⁻¹⁰ × 3.0 × 10⁸ ÷ (7.774 × 10⁻⁷)", "speed = 3.473 × 10⁵ m/s"]},
    {"swap": [["wavelength of $7.780 \\times 10^{-7}$ m", "wavelength of $7.778 \\times 10^{-7}$ m"]], "answer": {"v": ["1.544e5"], "u": "m/s"},
     "ms": ["evaluation of change of wavelength: 4 x 10^-10 m (1)", "substitution into change in wavelength / reference wavelength = v / c (-1 if 7.778 x 10^-7 used as the reference wavelength) (1)", "rearrangement (1)", "evaluation of speed: v = 1.544 x 10^5 m/s (allow 1.5 x 10^5) (1)", "1.543 x 10^5 m/s gets 3 marks only (4)"],
     "accepted": ["1.5 x 10^5 m/s"],
     "working": ["change in wavelength = 7.778 × 10⁻⁷ − 7.774 × 10⁻⁷", "change in wavelength = 4 × 10⁻¹⁰ m", "change in wavelength ÷ reference wavelength = speed ÷ speed of light", "4 × 10⁻¹⁰ ÷ (7.774 × 10⁻⁷) = speed ÷ (3.0 × 10⁸)", "speed = 4 × 10⁻¹⁰ × 3.0 × 10⁸ ÷ (7.774 × 10⁻⁷)", "speed = 1.544 × 10⁵ m/s"]}],
    lambda s: sf((s["obs"] - 7.774e-7) / 7.774e-7 * 3.0e8, 4))
IN["IG-PH-2P-2306-R-Q8ci"] = [{"obs": 7.783e-7}, {"obs": 7.778e-7}]

# Galaxy A: (b)(i) and (b)(ii) both use the measured wavelength, so both change together (same order)
add("IG-PH-2P-2306-Q7bi", [
    {"swap": [["wavelength is 645 nm", "wavelength is 648 nm"]], "answer": {"v": ["18"], "u": "nm"},
     "ms": ["18 nm (1)"], "working": ["difference in wavelength = 648 − 630", "difference in wavelength = 18 nm"]},
    {"swap": [["wavelength is 645 nm", "wavelength is 641 nm"]], "answer": {"v": ["11"], "u": "nm"},
     "ms": ["11 nm (1)"], "working": ["difference in wavelength = 641 − 630", "difference in wavelength = 11 nm"]}],
    lambda s: s["obs"] - 630)
IN["IG-PH-2P-2306-Q7bi"] = [{"obs": 648}, {"obs": 641}]
add("IG-PH-2P-2306-Q7bii", [
    {"swap": [["wavelength is 645 nm", "wavelength is 648 nm"]], "answer": {"v": ["8600000"], "u": "m/s"},
     "ms": ["substitution into given formula (1)", "re-arrangement (1)", "correct evaluation: 8 600 000 m/s (1)"],
     "accepted": ["allow full credit for correct answer with no working"],
     "working": ["change in wavelength ÷ reference wavelength = speed of galaxy ÷ speed of light", "18 ÷ 630 = speed ÷ (3.0 × 10⁸)", "speed = 18 × 3.0 × 10⁸ ÷ 630", "speed = 8 600 000 m/s"]},
    {"swap": [["wavelength is 645 nm", "wavelength is 641 nm"]], "answer": {"v": ["5200000"], "u": "m/s"},
     "ms": ["substitution into given formula (1)", "re-arrangement (1)", "correct evaluation: 5 200 000 m/s (1)"],
     "accepted": ["allow full credit for correct answer with no working"],
     "working": ["change in wavelength ÷ reference wavelength = speed of galaxy ÷ speed of light", "11 ÷ 630 = speed ÷ (3.0 × 10⁸)", "speed = 11 × 3.0 × 10⁸ ÷ 630", "speed = 5 200 000 m/s"]}],
    lambda s: sf((s["obs"] - 630) / 630 * 3.0e8, 2))
IN["IG-PH-2P-2306-Q7bii"] = [{"obs": 648}, {"obs": 641}]

# Distant galaxy: velocity from the longest wavelength received (lamp wavelength 550 nm stays)
add("IG-PH-2P-2311-Q8b", [
    {"swap": [["from the galaxy is 561 nm", "from the galaxy is 563 nm"]], "answer": {"v": ["7.1e6"], "u": "m/s"},
     "ms": ["Difference in wavelength: 13 nm (1)", "All substitutions correct in formula, 13/550 = v / ($3.0\\times10^{8}$) (1)", "Rearrangement (1)", "Evaluation: $7.1 \\times 10^{6}$ m/s (1)"],
     "accepted": ["ecf from clear incorrect change in wavelength"],
     "er_comment": "Very good attempts using the formula on page 2. Common misconception: using 563 nm instead of the reference wavelength 550 nm.",
     "working": ["change in wavelength = 563 − 550", "change in wavelength = 13 nm", "change in wavelength ÷ reference wavelength = velocity ÷ speed of light", "13 ÷ 550 = velocity ÷ (3.0 × 10⁸)", "velocity = 13 × 3.0 × 10⁸ ÷ 550", "velocity = 7.1 × 10⁶ m/s"]},
    {"swap": [["from the galaxy is 561 nm", "from the galaxy is 558 nm"]], "answer": {"v": ["4.4e6"], "u": "m/s"},
     "ms": ["Difference in wavelength: 8 nm (1)", "All substitutions correct in formula, 8/550 = v / ($3.0\\times10^{8}$) (1)", "Rearrangement (1)", "Evaluation: $4.4 \\times 10^{6}$ m/s (1)"],
     "accepted": ["ecf from clear incorrect change in wavelength"],
     "er_comment": "Very good attempts using the formula on page 2. Common misconception: using 558 nm instead of the reference wavelength 550 nm.",
     "working": ["change in wavelength = 558 − 550", "change in wavelength = 8 nm", "change in wavelength ÷ reference wavelength = velocity ÷ speed of light", "8 ÷ 550 = velocity ÷ (3.0 × 10⁸)", "velocity = 8 × 3.0 × 10⁸ ÷ 550", "velocity = 4.4 × 10⁶ m/s"]}],
    lambda s: sf((s["obs"] - 550) / 550 * 3.0e8, 2))
IN["IG-PH-2P-2311-Q8b"] = [{"obs": 563}, {"obs": 558}]

# Galaxy A: observed wavelength from the reference wavelength (galaxy A's velocity is in the stem, so it stays)
add("IG-PH-2P-2511-Q6a", [
    {"swap": [["galaxy A is 506 nm", "galaxy A is 520 nm"]], "answer": {"v": ["550"], "u": "nm"},
     "ms": ["substitution into given equation (1)", "rearrangement to find wavelength (1)", "correct evaluation: 550 nm (549.5) (1)"],
     "accepted": ["29 nm change in wavelength for 2 marks", "490 nm for 2 marks"],
     "working": ["change in wavelength ÷ reference wavelength = velocity ÷ speed of light", "change in wavelength ÷ 520 = 1.7 × 10⁴ ÷ (3.0 × 10⁵)", "change in wavelength = 520 × 1.7 × 10⁴ ÷ (3.0 × 10⁵)", "change in wavelength = 29.5 nm", "observed wavelength = 520 + 29.5", "observed wavelength = 550 nm"]},
    {"swap": [["galaxy A is 506 nm", "galaxy A is 488 nm"]], "answer": {"v": ["520"], "u": "nm"},
     "ms": ["substitution into given equation (1)", "rearrangement to find wavelength (1)", "correct evaluation: 520 nm (515.7) (1)"],
     "accepted": ["28 nm change in wavelength for 2 marks", "460 nm for 2 marks"],
     "working": ["change in wavelength ÷ reference wavelength = velocity ÷ speed of light", "change in wavelength ÷ 488 = 1.7 × 10⁴ ÷ (3.0 × 10⁵)", "change in wavelength = 488 × 1.7 × 10⁴ ÷ (3.0 × 10⁵)", "change in wavelength = 27.7 nm", "observed wavelength = 488 + 27.7", "observed wavelength = 520 nm"]}],
    lambda s: sf(s["ref"] * (1 + 1.7e4 / 3.0e5), 2))
IN["IG-PH-2P-2511-Q6a"] = [{"ref": 520}, {"ref": 488}]

if __name__ == "__main__":
    bad = 0
    for pid, d in V.items():
        for k, ver in enumerate(d["versions"]):
            got = d["_calc"](IN[pid][k]); want = float(ver["answer"]["v"][0])
            if abs(got - want) > abs(want) * 0.005: bad += 1; print("ANSWER", pid, k + 1, got, want)
    out = {pid: {"versions": d["versions"]} for pid, d in V.items()}
    os.makedirs(ROOT + "/data/exam/new-numbers", exist_ok=True)
    json.dump(out, open(ROOT + "/data/exam/new-numbers/astrophysics.json", "w"), ensure_ascii=False, indent=1)
    print(len(out), "parts,", sum(len(d["versions"]) for d in out.values()), "versions,", bad, "answers disagree")
