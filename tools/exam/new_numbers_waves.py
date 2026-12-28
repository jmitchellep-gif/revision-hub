"""New-number versions of released Waves calculations, for "Attempt again" (John, 28 Dec 2026: small changes
to the numbers only, nothing that changes the meaning; only questions that are easy to change).
Each version: swap (applied to the part's own text and the blocks it needs), answer, ms, working.
Real values stay as given (speed of light, speed of sound, water's refractive index); only made-up or generic
quantities change. Run tools/exam/check_new_numbers.py after."""
import json, os, math
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = {}
def add(pid, ver, calc):
    """calc(version) recomputes the answer independently; the check compares it with answer.v[0]."""
    V[pid] = {"versions": ver, "_calc": calc}
def sf(x, n): return float("%.*g" % (n, x))
def half_up(x): return math.floor(x + 0.5)
crit = lambda s: sf(math.degrees(math.asin(1 / s["n"])), 2)

# Critical angle of glass, n = 1.6 -> 39 degrees
add("IG-PH-1P-1906-R-Q9biii", [
    {"swap": [["refractive index of 1.6", "refractive index of 1.5"]], "answer": {"v": ["42"], "u": "degrees"},
     "ms": ["substitution into sin c = 1/n (1)", "rearrangement (1)", "evaluation (1)", "e.g. sin c = 1/1.5; c = sin^-1 (1/1.5); c = 42 degrees"],
     "accepted": ["41.81...", "intermediate rounding (condone)"],
     "working": ["sin c = 1 ÷ n", "sin c = 1 ÷ 1.5", "c = sin⁻¹(1 ÷ 1.5)", "c = 41.8 degrees", "c = 42 degrees"]},
    {"swap": [["refractive index of 1.6", "refractive index of 1.8"]], "answer": {"v": ["34"], "u": "degrees"},
     "ms": ["substitution into sin c = 1/n (1)", "rearrangement (1)", "evaluation (1)", "e.g. sin c = 1/1.8; c = sin^-1 (1/1.8); c = 34 degrees"],
     "accepted": ["33.75...", "intermediate rounding (condone)"],
     "working": ["sin c = 1 ÷ n", "sin c = 1 ÷ 1.8", "c = sin⁻¹(1 ÷ 1.8)", "c = 33.7 degrees", "c = 34 degrees"]}],
    crit)

# Frequency of a water wave from its period, 2.7 s -> 0.37 Hz
add("IG-PH-1P-2001-R-Q1d", [
    {"swap": [["period of the wave is 2.7 s", "period of the wave is 2.4 s"]], "answer": {"v": ["0.42"], "u": "Hz"},
     "ms": ["substitution into given equation f = 1/T (1)", "evaluation: frequency = 1/2.4 = 0.42 Hz; accept any value that rounds to 0.42 Hz (1)"],
     "accepted": ["any value that rounds to 0.42 Hz"],
     "working": ["frequency = 1 ÷ time period", "frequency = 1 ÷ 2.4", "frequency = 0.42 Hz"]},
    {"swap": [["period of the wave is 2.7 s", "period of the wave is 3.4 s"]], "answer": {"v": ["0.29"], "u": "Hz"},
     "ms": ["substitution into given equation f = 1/T (1)", "evaluation: frequency = 1/3.4 = 0.29 Hz; accept any value that rounds to 0.29 Hz (1)"],
     "accepted": ["any value that rounds to 0.29 Hz"],
     "working": ["frequency = 1 ÷ time period", "frequency = 1 ÷ 3.4", "frequency = 0.29 Hz"]}],
    lambda s: sf(1 / s["T"], 2))

# Critical angle of the glass in a prism, n = 1.6 -> 39 degrees (both new angles stay below 45 degrees)
add("IG-PH-1P-2001-Q10aiv", [
    {"swap": [["in this prism is 1.6", "in this prism is 1.5"]], "answer": {"v": ["42"], "u": "°"},
     "ms": ["substitution, sin(c) = 1/1.5 (1)", "rearrangement, (c =) sin-1(0.667) (1)", "evaluation, (c =) 42 (°) (1)"],
     "accepted": ["41.81..."],
     "working": ["sin c = 1 ÷ n", "sin c = 1 ÷ 1.5", "c = sin⁻¹(1 ÷ 1.5)", "c = 41.8°", "c = 42°"]},
    {"swap": [["in this prism is 1.6", "in this prism is 1.8"]], "answer": {"v": ["34"], "u": "°"},
     "ms": ["substitution, sin(c) = 1/1.8 (1)", "rearrangement, (c =) sin-1(0.556) (1)", "evaluation, (c =) 34 (°) (1)"],
     "accepted": ["33.75..."],
     "working": ["sin c = 1 ÷ n", "sin c = 1 ÷ 1.8", "c = sin⁻¹(1 ÷ 1.8)", "c = 33.7°", "c = 34°"]}],
    crit)

# Refractive index of cold air from a critical angle of 88.500 degrees, to 5 s.f.
add("IG-PH-1P-2011-Q8aii", [
    {"swap": [["88.500$^\\circ$", "88.800$^\\circ$"]], "answer": {"v": ["1.0002"], "u": ""},
     "ms": ["substitution (1)", "rearrangement (1)", "correct evaluation to 5 s.f. (1)", "e.g. sin(88.800) = 1/n; n = 1/sin(88.800); n = 1.0002"],
     "accepted": ["answer of 1.00022... scores 2 marks"],
     "working": ["sin c = 1 ÷ n", "sin 88.800° = 1 ÷ n", "n = 1 ÷ sin 88.800°", "n = 1.000219", "n = 1.0002 (5 s.f.)"]},
    {"swap": [["88.500$^\\circ$", "88.200$^\\circ$"]], "answer": {"v": ["1.0005"], "u": ""},
     "ms": ["substitution (1)", "rearrangement (1)", "correct evaluation to 5 s.f. (1)", "e.g. sin(88.200) = 1/n; n = 1/sin(88.200); n = 1.0005"],
     "accepted": ["answer of 1.00049... scores 2 marks"],
     "working": ["sin c = 1 ÷ n", "sin 88.200° = 1 ÷ n", "n = 1 ÷ sin 88.200°", "n = 1.000494", "n = 1.0005 (5 s.f.)"]}],
    lambda s: round(1 / math.sin(math.radians(s["c"])), 4))

# FM radio wave, 93 MHz -> 3.2 m (both new frequencies are in the FM band)
add("IG-PH-1P-2011-Q9bii", [
    {"swap": [["frequency 93 MHz", "frequency 97 MHz"]], "answer": {"v": ["3.1"], "u": "m"},
     "ms": ["substitution, ignore units until evaluation (1)", "rearrangement (1)", "evaluation (1)", "e.g. 3.0 x 10^8 = 97 x 10^6 x wavelength; wavelength = 3.1 m", "1 mark may be awarded in the absence of any others for correctly converting MHz to Hz"],
     "accepted": ["3.0928... m", "power-of-ten error scores 2 marks max"],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = 97 × 10⁶ × wavelength", "wavelength = 3.0 × 10⁸ ÷ (97 × 10⁶)", "wavelength = 3.1 m"]},
    {"swap": [["frequency 93 MHz", "frequency 88 MHz"]], "answer": {"v": ["3.4"], "u": "m"},
     "ms": ["substitution, ignore units until evaluation (1)", "rearrangement (1)", "evaluation (1)", "e.g. 3.0 x 10^8 = 88 x 10^6 x wavelength; wavelength = 3.4 m", "1 mark may be awarded in the absence of any others for correctly converting MHz to Hz"],
     "accepted": ["3.4090... m", "power-of-ten error scores 2 marks max"],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = 88 × 10⁶ × wavelength", "wavelength = 3.0 × 10⁸ ÷ (88 × 10⁶)", "wavelength = 3.4 m"]}],
    lambda s: sf(3.0e8 / (s["f"] * 1e6), 2))

# Gamma ray wavelength, 2.8 x 10^19 Hz -> 1.1 x 10^-11 m
add("IG-PH-1P-2201-R-Q2cii", [
    {"swap": [["$2.8 \\times 10^{19}$ Hz", "$3.6 \\times 10^{19}$ Hz"]], "answer": {"v": ["8.3e-12"], "u": "m"},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation (1)", "-1 for POT error", "e.g. 3.0 × 10^8 = 3.6 × 10^19 × wavelength; wavelength = speed / frequency; wavelength = 8.3 × 10^-12 (m)", "allow 8.33… × 10^-12 (m)"],
     "accepted": ["8.33… × 10^-12 m"],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = 3.6 × 10¹⁹ × wavelength", "wavelength = 3.0 × 10⁸ ÷ (3.6 × 10¹⁹)", "wavelength = 8.3 × 10⁻¹² m"]},
    {"swap": [["$2.8 \\times 10^{19}$ Hz", "$2.2 \\times 10^{19}$ Hz"]], "answer": {"v": ["1.4e-11"], "u": "m"},
     "ms": ["substitution (1)", "rearrangement (1)", "evaluation (1)", "-1 for POT error", "e.g. 3.0 × 10^8 = 2.2 × 10^19 × wavelength; wavelength = speed / frequency; wavelength = 1.4 × 10^-11 (m)", "allow 1.36… × 10^-11 (m)"],
     "accepted": ["1.36… × 10^-11 m"],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = 2.2 × 10¹⁹ × wavelength", "wavelength = 3.0 × 10⁸ ÷ (2.2 × 10¹⁹)", "wavelength = 1.4 × 10⁻¹¹ m"]}],
    lambda s: sf(3.0e8 / s["f"], 2))

# Echo sounding for fish: 1500 m/s, 43 ms there and back -> 32 m (new times give .75 and .25, so rounding is still tested)
add("IG-PH-1P-2201-R-Q8aii", [
    {"swap": [["| 43 ms |", "| 41 ms |"]], "answer": {"v": ["31"], "u": "m"},
     "ms": ["substitution into speed = distance / time (1)", "rearrangement (1)", "evaluation of correct total distance (1)", "halved to find distance to fish (1)",
            "e.g. 1500 = distance / 0.041; distance = speed × time; 61.5; 61.5 ÷ 2 = 31 (m)", "ignore units; condone incorrect conversion of time from 41 ms", "accept halving wherever applied",
            "61.5, 62 = 3 marks (no halving)", "30750 etc = 3 marks (POT)", "61500 etc = 2 marks (POT and no halving)"],
     "accepted": ["halving applied to time or distance"],
     "working": ["speed = distance ÷ time", "1500 = distance ÷ 0.041", "distance = 1500 × 0.041", "distance = 61.5 m (there and back)", "distance to fish = 61.5 ÷ 2", "distance to fish = 31 m"]},
    {"swap": [["| 43 ms |", "| 47 ms |"]], "answer": {"v": ["35"], "u": "m"},
     "ms": ["substitution into speed = distance / time (1)", "rearrangement (1)", "evaluation of correct total distance (1)", "halved to find distance to fish (1)",
            "e.g. 1500 = distance / 0.047; distance = speed × time; 70.5; 70.5 ÷ 2 = 35 (m)", "ignore units; condone incorrect conversion of time from 47 ms", "accept halving wherever applied",
            "70.5, 71 = 3 marks (no halving)", "35250 etc = 3 marks (POT)", "70500 etc = 2 marks (POT and no halving)"],
     "accepted": ["halving applied to time or distance"],
     "working": ["speed = distance ÷ time", "1500 = distance ÷ 0.047", "distance = 1500 × 0.047", "distance = 70.5 m (there and back)", "distance to fish = 70.5 ÷ 2", "distance to fish = 35 m"]}],
    lambda s: sf(1500 * s["t"] / 2, 2))

# Wi-Fi wavelength, 5.2 GHz -> 0.058 m (5.5 and 5.8 GHz are also in the 5 GHz Wi-Fi band)
add("IG-PH-1P-2201-Q3bii", [
    {"swap": [["$5.2 \\times 10^{9}$ Hz", "$5.8 \\times 10^{9}$ Hz"]], "answer": {"v": ["0.052"], "u": "m"},
     "ms": ["substitution OR rearrangement: $3.0 \\times 10^{8} = 5.8 \\times 10^{9} \\times \\lambda$ OR $\\lambda = v/f$ (1)", "evaluation: 0.052 m (1)", "-1 for power of ten error"],
     "accepted": ["0.05", "0.0517..."],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = 5.8 × 10⁹ × wavelength", "wavelength = 3.0 × 10⁸ ÷ (5.8 × 10⁹)", "wavelength = 0.052 m"]},
    {"swap": [["$5.2 \\times 10^{9}$ Hz", "$5.5 \\times 10^{9}$ Hz"]], "answer": {"v": ["0.055"], "u": "m"},
     "ms": ["substitution OR rearrangement: $3.0 \\times 10^{8} = 5.5 \\times 10^{9} \\times \\lambda$ OR $\\lambda = v/f$ (1)", "evaluation: 0.055 m (1)", "-1 for power of ten error"],
     "accepted": ["0.05", "0.0545..."],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = 5.5 × 10⁹ × wavelength", "wavelength = 3.0 × 10⁸ ÷ (5.5 × 10⁹)", "wavelength = 0.055 m"]}],
    lambda s: sf(3.0e8 / s["f"], 2))

# Ultrasonic echo to a wall 2.35 m away at 345 m/s (345 m/s is shared with (b)(ii), so only the distance changes)
add("IG-PH-1P-2206-Q3biii", [
    {"swap": [["wall is 2.35 m", "wall is 2.60 m"]], "answer": {"v": ["0.0151"], "u": "s"},
     "ms": ["use of speed = distance/time seen or implied (1)", "factor of 2 seen (distance should be doubled) (1)", "substitution: 345 = 5.20 ÷ time (1)", "evaluation: time = 0.0151 (s) (1)", "0.008, 0.0075... scores 3 marks (no factor of 2 used)"],
     "accepted": ["any rearrangement or symbols; d, s, x for distance; v for speed", "0.02, 0.015, 0.01507... (s)"],
     "working": ["speed = distance ÷ time", "distance = 2 × 2.60 = 5.20 m (there and back)", "345 = 5.20 ÷ time", "time = 5.20 ÷ 345", "time = 0.0151 s"]},
    {"swap": [["wall is 2.35 m", "wall is 2.15 m"]], "answer": {"v": ["0.0125"], "u": "s"},
     "ms": ["use of speed = distance/time seen or implied (1)", "factor of 2 seen (distance should be doubled) (1)", "substitution: 345 = 4.30 ÷ time (1)", "evaluation: time = 0.0125 (s) (1)", "0.006, 0.0062... scores 3 marks (no factor of 2 used)"],
     "accepted": ["any rearrangement or symbols; d, s, x for distance; v for speed", "0.01, 0.012, 0.01246... (s)"],
     "working": ["speed = distance ÷ time", "distance = 2 × 2.15 = 4.30 m (there and back)", "345 = 4.30 ÷ time", "time = 4.30 ÷ 345", "time = 0.0125 s"]}],
    lambda s: sf(2 * s["d"] / 345, 3))

# Critical angle of a block, n = 1.52 -> 41 degrees
add("IG-PH-1P-2301-R-Q7bi", [
    {"swap": [["block is 1.52", "block is 1.48"]], "answer": {"v": ["43"], "u": "degrees"},
     "ms": ["use of formula sin c = 1/n (1)", "substitution (1)", "correct evaluation: 43 degrees (1)", "e.g. sin c = 1/1.48; c = 42.5 degrees"],
     "working": ["sin c = 1 ÷ n", "sin c = 1 ÷ 1.48", "c = sin⁻¹(1 ÷ 1.48)", "c = 42.5 degrees", "c = 43 degrees"]},
    {"swap": [["block is 1.52", "block is 1.58"]], "answer": {"v": ["39"], "u": "degrees"},
     "ms": ["use of formula sin c = 1/n (1)", "substitution (1)", "correct evaluation: 39 degrees (1)", "e.g. sin c = 1/1.58; c = 39.3 degrees"],
     "working": ["sin c = 1 ÷ n", "sin c = 1 ÷ 1.58", "c = sin⁻¹(1 ÷ 1.58)", "c = 39.3 degrees", "c = 39 degrees"]}],
    crit)

# Microwave frequency from a wavelength of 2.7 cm
add("IG-PH-1P-2301-Q9bii", [
    {"swap": [["wavelength of 2.7 cm", "wavelength of 3.3 cm"]], "answer": {"v": ["9.1e9"], "u": "Hz"},
     "ms": ["substitution e.g. $3.0 \\times 10^{8} = f \\times 0.033$ (wavelength in cm or m allowed) (1)", "rearrangement e.g. $f = 3.0 \\times 10^{8} / 0.033$ (1)", "evaluation: $9.1 \\times 10^{9}$ Hz (allow $9.09… \\times 10^{9}$) (1)"],
     "accepted": ["-1 if power-of-ten error"],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = frequency × 0.033", "frequency = 3.0 × 10⁸ ÷ 0.033", "frequency = 9.1 × 10⁹ Hz"]},
    {"swap": [["wavelength of 2.7 cm", "wavelength of 2.2 cm"]], "answer": {"v": ["1.4e10"], "u": "Hz"},
     "ms": ["substitution e.g. $3.0 \\times 10^{8} = f \\times 0.022$ (wavelength in cm or m allowed) (1)", "rearrangement e.g. $f = 3.0 \\times 10^{8} / 0.022$ (1)", "evaluation: $1.4 \\times 10^{10}$ Hz (allow $1.36… \\times 10^{10}$) (1)"],
     "accepted": ["-1 if power-of-ten error"],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = frequency × 0.022", "frequency = 3.0 × 10⁸ ÷ 0.022", "frequency = 1.4 × 10¹⁰ Hz"]}],
    lambda s: sf(3.0e8 / s["l"], 2))

# Ground-penetrating radar wavelength, 170 MHz -> 1.8 m
add("IG-PH-1P-2306-Q4aii", [
    {"swap": [["frequency of 170 MHz", "frequency of 140 MHz"]], "answer": {"v": ["2.1"], "u": "m"},
     "ms": ["substitution, 3.0 x 10^8 = 140 (x 10^6) x wavelength (1)", "rearrangement, wavelength = v/f (1)", "evaluation, wavelength = 2.1 m (1)"],
     "accepted": ["2.14(3...) m", "-1 for power of ten error from not converting units or converting incorrectly"],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = 140 × 10⁶ × wavelength", "wavelength = 3.0 × 10⁸ ÷ (140 × 10⁶)", "wavelength = 2.1 m"]},
    {"swap": [["frequency of 170 MHz", "frequency of 190 MHz"]], "answer": {"v": ["1.6"], "u": "m"},
     "ms": ["substitution, 3.0 x 10^8 = 190 (x 10^6) x wavelength (1)", "rearrangement, wavelength = v/f (1)", "evaluation, wavelength = 1.6 m (1)"],
     "accepted": ["1.57(9...) m", "-1 for power of ten error from not converting units or converting incorrectly"],
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = 190 × 10⁶ × wavelength", "wavelength = 3.0 × 10⁸ ÷ (190 × 10⁶)", "wavelength = 1.6 m"]}],
    lambda s: sf(3.0e8 / (s["f"] * 1e6), 2))

# Infrared lamps 1.5 m from the car
add("IG-PH-1P-2406-Q3c", [
    {"swap": [["placed 1.5 m from", "placed 1.2 m from"]], "answer": {"v": ["4.0e-9"], "u": "s"},
     "ms": ["substitution into speed = distance / time (1)", "rearrangement (1)", "evaluation: 4.0 x 10^-9 s (1)", "e.g. 3.0 x 10^8 = 1.2 / time; time = 1.2 / 3.0 x 10^8"],
     "accepted": ["4 x 10^-9 s", "0.000 000 004 s"],
     "working": ["speed = distance ÷ time", "3.0 × 10⁸ = 1.2 ÷ time", "time = 1.2 ÷ (3.0 × 10⁸)", "time = 4.0 × 10⁻⁹ s"]},
    {"swap": [["placed 1.5 m from", "placed 1.8 m from"]], "answer": {"v": ["6.0e-9"], "u": "s"},
     "ms": ["substitution into speed = distance / time (1)", "rearrangement (1)", "evaluation: 6.0 x 10^-9 s (1)", "e.g. 3.0 x 10^8 = 1.8 / time; time = 1.8 / 3.0 x 10^8"],
     "accepted": ["6 x 10^-9 s", "0.000 000 006 s"],
     "working": ["speed = distance ÷ time", "3.0 × 10⁸ = 1.8 ÷ time", "time = 1.8 ÷ (3.0 × 10⁸)", "time = 6.0 × 10⁻⁹ s"]}],
    lambda s: s["d"] / 3.0e8)

# Frequency of visible light, 5.4 x 10^-7 m -> 5.6 x 10^14 Hz (new values still round up, so cutting off is still wrong)
add("IG-PH-1P-2411-Q8c", [
    {"swap": [["$5.4 \\times 10^{-7}$ m", "$6.4 \\times 10^{-7}$ m"]], "answer": {"v": ["4.7e14"], "u": "Hz"},
     "ms": ["substitution into speed = frequency x wavelength, e.g. 3.0e8 = frequency x 6.4e-7 (1)", "rearrangement, frequency = 3.0e8 / 6.4e-7 (1)", "evaluation, 4.7e14 Hz (allow 5e14, 4.68...e14; reject 4.6e14); -1 for POT error (1)", "if no other marks scored, allow selection of correct formula for 1 mark"],
     "accepted": ["5 x 10^14 Hz", "4.68 x 10^14 Hz"],
     "er_comment": "Answered to a high standard; more than half scored full marks. Marks lost for rounding to 4.6e14 or power of ten errors from using the calculator incorrectly with standard form.",
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = frequency × 6.4 × 10⁻⁷", "frequency = 3.0 × 10⁸ ÷ (6.4 × 10⁻⁷)", "frequency = 4.7 × 10¹⁴ Hz"]},
    {"swap": [["$5.4 \\times 10^{-7}$ m", "$5.1 \\times 10^{-7}$ m"]], "answer": {"v": ["5.9e14"], "u": "Hz"},
     "ms": ["substitution into speed = frequency x wavelength, e.g. 3.0e8 = frequency x 5.1e-7 (1)", "rearrangement, frequency = 3.0e8 / 5.1e-7 (1)", "evaluation, 5.9e14 Hz (allow 6e14, 5.88...e14; reject 5.8e14); -1 for POT error (1)", "if no other marks scored, allow selection of correct formula for 1 mark"],
     "accepted": ["6 x 10^14 Hz", "5.88 x 10^14 Hz"],
     "er_comment": "Answered to a high standard; more than half scored full marks. Marks lost for rounding to 5.8e14 or power of ten errors from using the calculator incorrectly with standard form.",
     "working": ["wave speed = frequency × wavelength", "3.0 × 10⁸ = frequency × 5.1 × 10⁻⁷", "frequency = 3.0 × 10⁸ ÷ (5.1 × 10⁻⁷)", "frequency = 5.9 × 10¹⁴ Hz"]}],
    lambda s: sf(3.0e8 / s["l"], 2))

# Buzzer at 1400 Hz, sound at 340 m/s (only the buzzer frequency changes; the other parts do not use it)
add("IG-PH-2P-1906-R-Q2cii", [
    {"swap": [["buzzer is 1400 Hz", "buzzer is 1500 Hz"]], "answer": {"v": ["0.23"], "u": "m"},
     "ms": ["substitution OR rearrangement: 340 = 1500 × λ or λ = v / f (1)", "(λ =) 0.23 (m) (1)"],
     "accepted": ["0.227", "0.226667", "0.226"],
     "working": ["wave speed = frequency × wavelength", "340 = 1500 × wavelength", "wavelength = 340 ÷ 1500", "wavelength = 0.23 m"]},
    {"swap": [["buzzer is 1400 Hz", "buzzer is 1800 Hz"]], "answer": {"v": ["0.19"], "u": "m"},
     "ms": ["substitution OR rearrangement: 340 = 1800 × λ or λ = v / f (1)", "(λ =) 0.19 (m) (1)"],
     "accepted": ["0.189", "0.188889", "0.188"],
     "working": ["wave speed = frequency × wavelength", "340 = 1800 × wavelength", "wavelength = 340 ÷ 1800", "wavelength = 0.19 m"]}],
    lambda s: sf(340 / s["f"], 2))

# Mean frequency for the 60 cm string, to the nearest whole number
add("IG-PH-2P-2001-Q5bii", [
    {"swap": [["| 60 | 36 | 32 | 35 | |", "| 60 | 37 | 33 | 36 | |"]], "answer": {"v": ["35"], "u": "Hz"},
     "ms": ["correctly calculated mean: 35.3... (1)", "given to nearest whole number: 35 (1)", "marks independent"],
     "working": ["mean = (37 + 33 + 36) ÷ 3", "mean = 106 ÷ 3", "mean = 35.33", "mean = 35 Hz"]},
    {"swap": [["| 60 | 36 | 32 | 35 | |", "| 60 | 34 | 36 | 37 | |"]], "answer": {"v": ["36"], "u": "Hz"},
     "ms": ["correctly calculated mean: 35.6... (1)", "given to nearest whole number: 36 (1)", "marks independent"],
     "working": ["mean = (34 + 36 + 37) ÷ 3", "mean = 107 ÷ 3", "mean = 35.67", "mean = 36 Hz"]}],
    lambda s: half_up(sum(s["vals"]) / 3))

# X-rays at 1.25 x 10^18 Hz: the frequency is in the stem shared by (a) and (b), so both change together
XF = [["$1.25 \\times 10^{18}$ Hz", "$1.50 \\times 10^{18}$ Hz"], ["$1.25 \\times 10^{18}$ Hz", "$1.20 \\times 10^{18}$ Hz"]]
add("IG-PH-2P-2011-R-Q2a", [
    {"swap": [XF[0]], "answer": {"v": ["6.67e-19"], "u": "s"},
     "ms": ["substitution OR rearrangement, e.g. $1.50 \\times 10^{18} = 1/T$ or $T = 1/f$ (1)", "evaluation: $T = 6.67 \\times 10^{-19}$ s (1)"],
     "accepted": ["$6.7 \\times 10^{-19}$ s"],
     "working": ["frequency = 1 ÷ time period", "1.50 × 10¹⁸ = 1 ÷ time period", "time period = 1 ÷ (1.50 × 10¹⁸)", "time period = 6.67 × 10⁻¹⁹ s"]},
    {"swap": [XF[1]], "answer": {"v": ["8.33e-19"], "u": "s"},
     "ms": ["substitution OR rearrangement, e.g. $1.20 \\times 10^{18} = 1/T$ or $T = 1/f$ (1)", "evaluation: $T = 8.33 \\times 10^{-19}$ s (1)"],
     "accepted": ["$8.3 \\times 10^{-19}$ s"],
     "working": ["frequency = 1 ÷ time period", "1.20 × 10¹⁸ = 1 ÷ time period", "time period = 1 ÷ (1.20 × 10¹⁸)", "time period = 8.33 × 10⁻¹⁹ s"]}],
    lambda s: sf(1 / s["f"], 3))
add("IG-PH-2P-2011-R-Q2b", [
    {"swap": [XF[0]], "answer": {"v": ["2.00e-10"], "u": "m"},
     "ms": ["use of $v = f \\times \\lambda$, seen as formula or implied by working (1)", "substitution OR rearrangement, e.g. $3.00 \\times 10^{8} = 1.50 \\times 10^{18} \\times \\lambda$ (1)", "evaluation: $\\lambda = 2.00 \\times 10^{-10}$ m (1)"],
     "accepted": ["v, c, s for speed", "$\\lambda$ for wavelength", "$2.0 \\times 10^{-10}$ m"],
     "working": ["wave speed = frequency × wavelength", "3.00 × 10⁸ = 1.50 × 10¹⁸ × wavelength", "wavelength = 3.00 × 10⁸ ÷ (1.50 × 10¹⁸)", "wavelength = 2.00 × 10⁻¹⁰ m"]},
    {"swap": [XF[1]], "answer": {"v": ["2.50e-10"], "u": "m"},
     "ms": ["use of $v = f \\times \\lambda$, seen as formula or implied by working (1)", "substitution OR rearrangement, e.g. $3.00 \\times 10^{8} = 1.20 \\times 10^{18} \\times \\lambda$ (1)", "evaluation: $\\lambda = 2.50 \\times 10^{-10}$ m (1)"],
     "accepted": ["v, c, s for speed", "$\\lambda$ for wavelength", "$2.5 \\times 10^{-10}$ m"],
     "working": ["wave speed = frequency × wavelength", "3.00 × 10⁸ = 1.20 × 10¹⁸ × wavelength", "wavelength = 3.00 × 10⁸ ÷ (1.20 × 10¹⁸)", "wavelength = 2.50 × 10⁻¹⁰ m"]}],
    lambda s: sf(3.00e8 / s["f"], 3))

# Mean of three temperature sensors for the last row, to 1 decimal place (new means still need rounding)
add("IG-PH-2P-2011-R-Q4bii", [
    {"swap": [["| 59.8 | 61.5 | 58.6 |", "| 59.8 | 61.5 | 58.9 |"]], "answer": {"v": ["60.1"], "u": "°C"},
     "ms": ["correctly calculate average (1)", "given to 1 decimal place (1)"],
     "accepted": ["60.07 = 1 mark; 60.06, 60 allowed for the first mark; 60.1 = 2 marks; 60.0 scores 1 mark"],
     "working": ["mean = (59.8 + 61.5 + 58.9) ÷ 3", "mean = 180.2 ÷ 3", "mean = 60.07", "mean = 60.1 °C"]},
    {"swap": [["| 59.8 | 61.5 | 58.6 |", "| 59.8 | 61.2 | 58.6 |"]], "answer": {"v": ["59.9"], "u": "°C"},
     "ms": ["correctly calculate average (1)", "given to 1 decimal place (1)"],
     "accepted": ["59.87 = 1 mark; 59.86, 60 allowed for the first mark; 59.9 = 2 marks; 59.8 scores 1 mark"],
     "working": ["mean = (59.8 + 61.2 + 58.6) ÷ 3", "mean = 179.6 ÷ 3", "mean = 59.87", "mean = 59.9 °C"]}],
    lambda s: round(sum(s["vals"]) / 3, 1))

# Radar echo from an aeroplane, 1.9 ms there and back -> 285 km, "approximately 300 km"
add("IG-PH-2P-2011-Q5a", [
    {"swap": [["is 1.9 milliseconds", "is 2.1 milliseconds"]], "answer": {"v": ["315"], "u": "km"},
     "ms": ["use / substitution of distance = average speed x time (1)", "total distance travelled = 2 x distance to plane (allow idea that time required is half of total time) (1)", "evaluation of distance to at least 2 s.f. (1)", "e.g. 2.1 x 10^-3 x 3.0 x 10^5 = 630 km; 630 / 2 = 315 km"],
     "working": ["distance = average speed × time", "distance = 3.0 × 10⁵ × 2.1 × 10⁻³", "distance = 630 km (there and back)", "distance to aeroplane = 630 ÷ 2", "distance to aeroplane = 315 km"]},
    {"swap": [["is 1.9 milliseconds", "is 2.3 milliseconds"], ["approximately 300 km", "approximately 350 km"]], "answer": {"v": ["345"], "u": "km"},
     "ms": ["use / substitution of distance = average speed x time (1)", "total distance travelled = 2 x distance to plane (allow idea that time required is half of total time) (1)", "evaluation of distance to at least 2 s.f. (1)", "e.g. 2.3 x 10^-3 x 3.0 x 10^5 = 690 km; 690 / 2 = 345 km"],
     "working": ["distance = average speed × time", "distance = 3.0 × 10⁵ × 2.3 × 10⁻³", "distance = 690 km (there and back)", "distance to aeroplane = 690 ÷ 2", "distance to aeroplane = 345 km"]}],
    lambda s: 3.0e5 * s["t"] / 2)

# Mean of five echo times, to 2 s.f.
add("IG-PH-2P-2106-Q2b", [
    {"swap": [["| 0.50 | 0.62 | 0.52 | 0.58 | 0.55 |", "| 0.50 | 0.62 | 0.52 | 0.58 | 0.57 |"]], "answer": {"v": ["0.56"], "u": "s"},
     "ms": ["0.558 (1)", "any answer given to 2 sf (1) (mark independently)"],
     "accepted": ["correct answer = 0.56 (s)"],
     "working": ["mean = (0.50 + 0.62 + 0.52 + 0.58 + 0.57) ÷ 5", "mean = 2.79 ÷ 5", "mean = 0.558", "mean = 0.56 s (2 s.f.)"]},
    {"swap": [["| 0.50 | 0.62 | 0.52 | 0.58 | 0.55 |", "| 0.50 | 0.60 | 0.52 | 0.58 | 0.53 |"]], "answer": {"v": ["0.55"], "u": "s"},
     "ms": ["0.546 (1)", "any answer given to 2 sf (1) (mark independently)"],
     "accepted": ["correct answer = 0.55 (s)"],
     "working": ["mean = (0.50 + 0.60 + 0.52 + 0.58 + 0.53) ÷ 5", "mean = 2.73 ÷ 5", "mean = 0.546", "mean = 0.55 s (2 s.f.)"]}],
    lambda s: sf(sum(s["vals"]) / 5, 2))

# Mean angle of refraction leaving out the anomaly
add("IG-PH-2P-2206-R-Q6aii", [
    {"swap": [["| 22 | 23 | 67 |", "| 21 | 22 | 67 |"]], "answer": {"v": ["22"], "u": "degrees"},
     "ms": ["recognising 67 (degrees) as anomalous (1)", "evaluation of a mean (1)", "e.g. mean angle = (21 + 22) / 2 = 22 degrees"],
     "accepted": ["21", "21.5 degrees", "1 mark if anomalous result included e.g. 37, 36.7… degrees"],
     "working": ["anomaly = 67°, left out", "mean = (21 + 22) ÷ 2", "mean = 21.5", "mean = 22 degrees"]},
    {"swap": [["| 22 | 23 | 67 |", "| 23 | 24 | 66 |"]], "answer": {"v": ["24"], "u": "degrees"},
     "ms": ["recognising 66 (degrees) as anomalous (1)", "evaluation of a mean (1)", "e.g. mean angle = (23 + 24) / 2 = 24 degrees"],
     "accepted": ["23", "23.5 degrees", "1 mark if anomalous result included e.g. 38, 37.7… degrees"],
     "working": ["anomaly = 66°, left out", "mean = (23 + 24) ÷ 2", "mean = 23.5", "mean = 24 degrees"]}],
    lambda s: half_up(sum(s["vals"]) / 2))

# Critical angle of "a different material", n = 1.7 -> 36 degrees
add("IG-PH-2P-2206-R-Q6biii", [
    {"swap": [["material is 1.7", "material is 1.6"]], "answer": {"v": ["39"], "u": "degrees"},
     "ms": ["substitution and rearrangement (1)", "evaluation (1)", "e.g. c = sin^-1(1/1.6) = sin^-1(0.625); critical angle = 39 degrees"],
     "accepted": ["38.68… degrees"],
     "working": ["sin c = 1 ÷ n", "sin c = 1 ÷ 1.6", "c = sin⁻¹(1 ÷ 1.6)", "c = 38.7 degrees", "c = 39 degrees"]},
    {"swap": [["material is 1.7", "material is 1.8"]], "answer": {"v": ["34"], "u": "degrees"},
     "ms": ["substitution and rearrangement (1)", "evaluation (1)", "e.g. c = sin^-1(1/1.8) = sin^-1(0.556…); critical angle = 34 degrees"],
     "accepted": ["33.75… degrees"],
     "working": ["sin c = 1 ÷ n", "sin c = 1 ÷ 1.8", "c = sin⁻¹(1 ÷ 1.8)", "c = 33.7 degrees", "c = 34 degrees"]}],
    crit)

# Radio wave frequency from a 15 m wavelength
add("IG-PH-2P-2301-R-Q2cii", [
    {"swap": [["wavelength of 15 m", "wavelength of 12 m"]], "answer": {"v": ["25000000"], "u": "Hz"},
     "ms": ["substitution OR rearrangement e.g. 300 000 000 = f × 12 OR f = v/λ (1)", "evaluation: f = 25 000 000 Hz (1)", "-1 for power of ten error"],
     "accepted": ["25 MHz", "25 million Hz", "25 × 10^6 Hz", "2.5 × 10^7 Hz"],
     "working": ["wave speed = frequency × wavelength", "300 000 000 = frequency × 12", "frequency = 300 000 000 ÷ 12", "frequency = 25 000 000 Hz"]},
    {"swap": [["wavelength of 15 m", "wavelength of 20 m"]], "answer": {"v": ["15000000"], "u": "Hz"},
     "ms": ["substitution OR rearrangement e.g. 300 000 000 = f × 20 OR f = v/λ (1)", "evaluation: f = 15 000 000 Hz (1)", "-1 for power of ten error"],
     "accepted": ["15 MHz", "15 million Hz", "15 × 10^6 Hz", "1.5 × 10^7 Hz"],
     "working": ["wave speed = frequency × wavelength", "300 000 000 = frequency × 20", "frequency = 300 000 000 ÷ 20", "frequency = 15 000 000 Hz"]}],
    lambda s: 3.0e8 / s["l"])

# Speed of sound from an echo off a wall 65 m away (only the time changes)
add("IG-PH-2P-2411-Q8b", [
    {"swap": [["time of 0.35 seconds", "time of 0.38 seconds"]], "answer": {"v": ["340"], "u": "m/s"},
     "ms": ["use of average speed = distance ÷ time taken (1)", "substitution (1)", "evaluation: speed = 130 ÷ 0.38 = 342.1... ; 340 m/s (1)", "first two marks scored for the calculation without doubling"],
     "accepted": ["answer rounding to 170 m/s for 2 marks (use of 65 m)", "answer rounding to 340 m/s for 3 marks"],
     "working": ["average speed = distance moved ÷ time taken", "distance moved = 2 × 65 = 130 m (there and back)", "average speed = 130 ÷ 0.38", "average speed = 342.1 m/s", "speed of sound = 340 m/s"]},
    {"swap": [["time of 0.35 seconds", "time of 0.37 seconds"]], "answer": {"v": ["350"], "u": "m/s"},
     "ms": ["use of average speed = distance ÷ time taken (1)", "substitution (1)", "evaluation: speed = 130 ÷ 0.37 = 351.4... ; 350 m/s (1)", "first two marks scored for the calculation without doubling"],
     "accepted": ["answer rounding to 180 m/s for 2 marks (use of 65 m)", "answer rounding to 350 m/s for 3 marks"],
     "working": ["average speed = distance moved ÷ time taken", "distance moved = 2 × 65 = 130 m (there and back)", "average speed = 130 ÷ 0.37", "average speed = 351.4 m/s", "speed of sound = 350 m/s"]}],
    lambda s: sf(130 / s["t"], 2))

# Independent recalculation inputs per version (read from the swapped values, not from the answers)
IN = {
    "IG-PH-1P-1906-R-Q9biii": [{"n": 1.5}, {"n": 1.8}],
    "IG-PH-1P-2001-R-Q1d": [{"T": 2.4}, {"T": 3.4}],
    "IG-PH-1P-2001-Q10aiv": [{"n": 1.5}, {"n": 1.8}],
    "IG-PH-1P-2011-Q8aii": [{"c": 88.8}, {"c": 88.2}],
    "IG-PH-1P-2011-Q9bii": [{"f": 97}, {"f": 88}],
    "IG-PH-1P-2201-R-Q2cii": [{"f": 3.6e19}, {"f": 2.2e19}],
    "IG-PH-1P-2201-R-Q8aii": [{"t": 0.041}, {"t": 0.047}],
    "IG-PH-1P-2201-Q3bii": [{"f": 5.8e9}, {"f": 5.5e9}],
    "IG-PH-1P-2206-Q3biii": [{"d": 2.60}, {"d": 2.15}],
    "IG-PH-1P-2301-R-Q7bi": [{"n": 1.48}, {"n": 1.58}],
    "IG-PH-1P-2301-Q9bii": [{"l": 0.033}, {"l": 0.022}],
    "IG-PH-1P-2306-Q4aii": [{"f": 140}, {"f": 190}],
    "IG-PH-1P-2406-Q3c": [{"d": 1.2}, {"d": 1.8}],
    "IG-PH-1P-2411-Q8c": [{"l": 6.4e-7}, {"l": 5.1e-7}],
    "IG-PH-2P-1906-R-Q2cii": [{"f": 1500}, {"f": 1800}],
    "IG-PH-2P-2001-Q5bii": [{"vals": [37, 33, 36]}, {"vals": [34, 36, 37]}],
    "IG-PH-2P-2011-R-Q2a": [{"f": 1.50e18}, {"f": 1.20e18}],
    "IG-PH-2P-2011-R-Q2b": [{"f": 1.50e18}, {"f": 1.20e18}],
    "IG-PH-2P-2011-R-Q4bii": [{"vals": [59.8, 61.5, 58.9]}, {"vals": [59.8, 61.2, 58.6]}],
    "IG-PH-2P-2011-Q5a": [{"t": 2.1e-3}, {"t": 2.3e-3}],
    "IG-PH-2P-2106-Q2b": [{"vals": [0.50, 0.62, 0.52, 0.58, 0.57]}, {"vals": [0.50, 0.60, 0.52, 0.58, 0.53]}],
    "IG-PH-2P-2206-R-Q6aii": [{"vals": [21, 22]}, {"vals": [23, 24]}],
    "IG-PH-2P-2206-R-Q6biii": [{"n": 1.6}, {"n": 1.8}],
    "IG-PH-2P-2301-R-Q2cii": [{"l": 12}, {"l": 20}],
    "IG-PH-2P-2411-Q8b": [{"t": 0.38}, {"t": 0.37}],
}
if __name__ == "__main__":
    bad = 0
    for pid, d in V.items():
        for k, ver in enumerate(d["versions"]):
            got = d["_calc"](IN[pid][k]); want = float(ver["answer"]["v"][0])
            if abs(got - want) > abs(want) * 0.005: bad += 1; print("ANSWER", pid, k + 1, got, want)
    out = {pid: {"versions": d["versions"]} for pid, d in V.items()}
    os.makedirs(ROOT + "/data/exam/new-numbers", exist_ok=True)
    json.dump(out, open(ROOT + "/data/exam/new-numbers/waves.json", "w"), ensure_ascii=False, indent=1)
    print(len(out), "parts,", sum(len(d["versions"]) for d in out.values()), "versions,", bad, "answers disagree")
