"""New-number versions of released Solids, liquids and gases calculations, for "Attempt again" (John, 28 Dec 2026: small
changes to the numbers only, nothing that changes the meaning; only questions that are easy to change).
Each version: swap (applied to the part's own text and the blocks it needs), answer, ms, working.
g = 10 N/kg, densities of water and specific heat capacities given by the paper stay as they are; numbers shared with
another part stay unless that part has matching versions. Run tools/exam/check_new_numbers.py after."""
import json, os
from math import log10, floor
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = {}
IN = {}
def add(pid, ver, calc):
    """calc(version) recomputes the answer independently; the check compares it with answer.v[0]."""
    V[pid] = {"versions": ver, "_calc": calc}
def sf(x, n):
    return round(x, -int(floor(log10(abs(x)))) + n - 1)
def K(c):
    return c + 273

# Volume of a ball from mass and density, 2 s.f.
add("IG-PH-1P-1906-R-Q6aii", [
    {"swap": [["mass of the ball is 19 g", "mass of the ball is 21 g"]], "answer": {"v": ["9.1"], "u": "cm³"},
     "ms": ["substitution OR rearrangement (1)", "evaluation (1)", "e.g. V = m / rho OR 2.3 = 21 / V; (V =) 9.1 (cm3)"], "accepted": ["9.13..."],
     "working": ["density = mass ÷ volume", "2.3 = 21 ÷ volume", "volume = 21 ÷ 2.3", "volume = 9.1 cm³"]},
    {"swap": [["mass of the ball is 19 g", "mass of the ball is 17 g"]], "answer": {"v": ["7.4"], "u": "cm³"},
     "ms": ["substitution OR rearrangement (1)", "evaluation (1)", "e.g. V = m / rho OR 2.3 = 17 / V; (V =) 7.4 (cm3)"], "accepted": ["7.39..."],
     "working": ["density = mass ÷ volume", "2.3 = 17 ÷ volume", "volume = 17 ÷ 2.3", "volume = 7.4 cm³"]}],
    lambda s: sf(s["m"] / 2.3, 2))
IN["IG-PH-1P-1906-R-Q6aii"] = [{"m": 21}, {"m": 17}]

# Pressure increase at a depth given in cm
add("IG-PH-1P-1906-R-Q6bii", [
    {"swap": [["depth of 560 cm", "depth of 480 cm"]], "answer": {"v": ["48000"], "u": "Pa"},
     "ms": ["substitution (1)", "evaluation (1)", "e.g. (p =) 4.8 x 1000 x 10; (p =) 48 000 (Pa)", "-1 if POT error in substitution"],
     "accepted": ["g = 9.8(1) m/s2 (gives 47 040 or 47 088, both round to 47 000)"],
     "working": ["pressure difference = height × density × g", "pressure difference = 4.8 × 1000 × 10", "pressure difference = 48 000 Pa"]},
    {"swap": [["depth of 560 cm", "depth of 640 cm"]], "answer": {"v": ["64000"], "u": "Pa"},
     "ms": ["substitution (1)", "evaluation (1)", "e.g. (p =) 6.4 x 1000 x 10; (p =) 64 000 (Pa)", "-1 if POT error in substitution"],
     "accepted": ["g = 9.8(1) m/s2 (gives 62 720 or 62 784, both round to 63 000)"],
     "working": ["pressure difference = height × density × g", "pressure difference = 6.4 × 1000 × 10", "pressure difference = 64 000 Pa"]}],
    lambda s: s["h"] / 100 * 1000 * 10)
IN["IG-PH-1P-1906-R-Q6bii"] = [{"h": 480}, {"h": 640}]

# Manometer: difference in pressure from the difference in levels (cm)
add("IG-PH-1P-1906-Q11a", [
    {"swap": [["levels of the liquid is 3.8 cm", "levels of the liquid is 4.2 cm"]], "answer": {"v": ["5500"], "u": "Pa"},
     "ms": ["conversion of cm to m (4.2 cm = 0.042 m) (1)", "substitution into given formula: 0.042 x 1.3 x 10^4 x 10 (1)", "evaluation: 5500 Pa (1)"],
     "accepted": ["5460 Pa", "5400, 5350, 5356, 5351 for g = 9.8/9.81"],
     "working": ["difference in pressure = height × density × 10", "4.2 cm = 0.042 m", "difference in pressure = 0.042 × 1.3 × 10⁴ × 10", "difference in pressure = 5500 Pa"]},
    {"swap": [["levels of the liquid is 3.8 cm", "levels of the liquid is 2.6 cm"]], "answer": {"v": ["3400"], "u": "Pa"},
     "ms": ["conversion of cm to m (2.6 cm = 0.026 m) (1)", "substitution into given formula: 0.026 x 1.3 x 10^4 x 10 (1)", "evaluation: 3400 Pa (1)"],
     "accepted": ["3380 Pa", "3300, 3310, 3316, 3312 for g = 9.8/9.81"],
     "working": ["difference in pressure = height × density × 10", "2.6 cm = 0.026 m", "difference in pressure = 0.026 × 1.3 × 10⁴ × 10", "difference in pressure = 3400 Pa"]}],
    lambda s: sf(s["h"] / 100 * 1.3e4 * 10, 2))
IN["IG-PH-1P-1906-Q11a"] = [{"h": 4.2}, {"h": 2.6}]

# Trapped gas warmed at constant volume (kelvin conversion)
add("IG-PH-1P-1906-Q11bii", [
    {"swap": [["temperature increases to 32 °C", "temperature increases to 38 °C"]], "answer": {"v": ["1.1e5"], "u": "Pa"},
     "ms": ["conversion of temperatures to kelvin: T1 = 289 K, T2 = 311 K (1)", "substitution (1)", "rearrangement: p2 = 9.95 x 10^4 x 311 / 289 (1)", "evaluation: 1.1 x 10^5 Pa (1)"],
     "accepted": ["1.07 x 10^5", "107074.39..."],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 16 + 273", "T₁ = 289 K", "T₂ = 38 + 273", "T₂ = 311 K", "9.95 × 10⁴ ÷ 289 = p₂ ÷ 311", "p₂ = 9.95 × 10⁴ × 311 ÷ 289", "p₂ = 1.1 × 10⁵ Pa"]},
    {"swap": [["temperature increases to 32 °C", "temperature increases to 52 °C"]], "answer": {"v": ["1.1e5"], "u": "Pa"},
     "ms": ["conversion of temperatures to kelvin: T1 = 289 K, T2 = 325 K (1)", "substitution (1)", "rearrangement: p2 = 9.95 x 10^4 x 325 / 289 (1)", "evaluation: 1.1 x 10^5 Pa (1)"],
     "accepted": ["1.12 x 10^5", "111894.46..."],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 16 + 273", "T₁ = 289 K", "T₂ = 52 + 273", "T₂ = 325 K", "9.95 × 10⁴ ÷ 289 = p₂ ÷ 325", "p₂ = 9.95 × 10⁴ × 325 ÷ 289", "p₂ = 1.1 × 10⁵ Pa"]}],
    lambda s: sf(9.95e4 * K(s["t2"]) / K(16), 2))
IN["IG-PH-1P-1906-Q11bii"] = [{"t2": 38}, {"t2": 52}]

# Pressure difference due to the oil: total minus atmospheric
add("IG-PH-1P-2001-R-Q2a", [
    {"swap": [["bottom of the can is 110 kPa", "bottom of the can is 113 kPa"]], "answer": {"v": ["12"], "u": "kPa"},
     "ms": ["12 (kPa) (1)"],
     "working": ["pressure difference = total pressure − atmospheric pressure", "pressure difference = 113 − 101", "pressure difference = 12 kPa"]},
    {"swap": [["bottom of the can is 110 kPa", "bottom of the can is 108 kPa"]], "answer": {"v": ["7"], "u": "kPa"},
     "ms": ["7 (kPa) (1)"],
     "working": ["pressure difference = total pressure − atmospheric pressure", "pressure difference = 108 − 101", "pressure difference = 7 kPa"]}],
    lambda s: s["p"] - 101)
IN["IG-PH-1P-2001-R-Q2a"] = [{"p": 113}, {"p": 108}]

# Height of the oil from the 9 kPa found in (a); only the oil's density changes
add("IG-PH-1P-2001-R-Q2c", [
    {"swap": [["density of oil = 960 kg/m", "density of oil = 880 kg/m"]], "answer": {"v": ["1.0"], "u": "m"},
     "ms": ["substitution; allow ecf from (a) (1)", "rearrangement (1)", "evaluation: 9000 = d x 880 x 10, d = 9000/8800 = 1.0 m; allow 1.02(27); allow g = 9.8(1) giving 1.04 m (1)", "POT error penalty of 1 mark, except if formula is incorrect i.e. no g"],
     "accepted": ["1.02(27)", "g = 9.8(1) m/s2 giving 1.04 m"],
     "working": ["pressure difference = height × density × g", "9000 = height × 880 × 10", "height = 9000 ÷ (880 × 10)", "height = 1.0 m"]},
    {"swap": [["density of oil = 960 kg/m", "density of oil = 920 kg/m"]], "answer": {"v": ["0.98"], "u": "m"},
     "ms": ["substitution; allow ecf from (a) (1)", "rearrangement (1)", "evaluation: 9000 = d x 920 x 10, d = 9000/9200 = 0.98 m; allow 0.978(3); allow g = 9.8(1) giving 1.0 m (1)", "POT error penalty of 1 mark, except if formula is incorrect i.e. no g"],
     "accepted": ["0.978(3)", "g = 9.8(1) m/s2 giving 1.0 m"],
     "working": ["pressure difference = height × density × g", "9000 = height × 920 × 10", "height = 9000 ÷ (920 × 10)", "height = 0.98 m"]}],
    lambda s: sf(9000 / (s["rho"] * 10), 2))
IN["IG-PH-1P-2001-R-Q2c"] = [{"rho": 880}, {"rho": 920}]

# Density of rock X to 2 s.f. (kept at 2.7 g/cm3 so that (b)(iii), quartz, still holds)
add("IG-PH-1P-2001-R-Q8bii", [
    {"swap": [["mass of 32 g and a volume of 12 cm", "mass of 35 g and a volume of 13 cm"]], "answer": {"v": ["2.7"], "u": "g/cm³"},
     "ms": ["substitution (1)", "evaluation: 35/13 = 2.69... g/cm3 (1)", "answer to 2 sf: 2.7 g/cm3 (marked independently) (1)"], "accepted": [],
     "working": ["density = mass ÷ volume", "density = 35 ÷ 13", "density = 2.69 g/cm³", "density = 2.7 g/cm³ (2 s.f.)"]},
    {"swap": [["mass of 32 g and a volume of 12 cm", "mass of 43 g and a volume of 16 cm"]], "answer": {"v": ["2.7"], "u": "g/cm³"},
     "ms": ["substitution (1)", "evaluation: 43/16 = 2.68... g/cm3 (1)", "answer to 2 sf: 2.7 g/cm3 (marked independently) (1)"], "accepted": [],
     "working": ["density = mass ÷ volume", "density = 43 ÷ 16", "density = 2.69 g/cm³", "density = 2.7 g/cm³ (2 s.f.)"]}],
    lambda s: sf(s["m"] / s["v"], 2))
IN["IG-PH-1P-2001-R-Q8bii"] = [{"m": 35, "v": 13}, {"m": 43, "v": 16}]

# Breathing model: Boyle's law, volume increases
add("IG-PH-1P-2001-R-Q11b", [
    {"swap": [["from 110 cm$^3$ to 140 cm$^3$", "from 110 cm$^3$ to 150 cm$^3$"]], "answer": {"v": ["74000"], "u": "Pa"},
     "ms": ["substitution into given equation p1 x V1 = p2 x V2 (1)", "rearrangement to give p2 (1)", "evaluation of p2: 101 x 110 = p2 x 150, p2 = 74 000 Pa; allow 74066.7 Pa, 74(.1) kPa, standard form (1)"],
     "accepted": ["74066.7 Pa", "74 kPa", "74.1 kPa", "standard form"],
     "working": ["p₁ × V₁ = p₂ × V₂", "101 × 110 = p₂ × 150", "p₂ = 101 × 110 ÷ 150", "p₂ = 74 kPa", "p₂ = 74 000 Pa"]},
    {"swap": [["from 110 cm$^3$ to 140 cm$^3$", "from 120 cm$^3$ to 140 cm$^3$"]], "answer": {"v": ["87000"], "u": "Pa"},
     "ms": ["substitution into given equation p1 x V1 = p2 x V2 (1)", "rearrangement to give p2 (1)", "evaluation of p2: 101 x 120 = p2 x 140, p2 = 87 000 Pa; allow 86571.4 Pa, 87 kPa, 86.6 kPa, standard form (1)"],
     "accepted": ["86571.4 Pa", "87 kPa", "86.6 kPa", "standard form"],
     "working": ["p₁ × V₁ = p₂ × V₂", "101 × 120 = p₂ × 140", "p₂ = 101 × 120 ÷ 140", "p₂ = 87 kPa", "p₂ = 87 000 Pa"]}],
    lambda s: sf(101e3 * s["v1"] / s["v2"], 2))
IN["IG-PH-1P-2001-R-Q11b"] = [{"v1": 110, "v2": 150}, {"v1": 120, "v2": 140}]

# Ship: pressure at the bottom = surface pressure + h rho g (show that)
add("IG-PH-1P-2001-Q2bii", [
    {"swap": [["ship is 15.8 m below", "ship is 14.6 m below"], ["approximately 260 kPa", "approximately 250 kPa"]], "answer": {"v": ["250.38"], "u": "kPa"},
     "ms": ["substitution, e.g. p = 14.6 × 1030 × 10 (1)", "evaluation of pressure difference in Pa or kPa to at least 3 s.f., e.g. 150380 Pa or 150.38 kPa (1)", "addition of surface pressure (100 kPa) to give answer, e.g. 150.38 + 100 (= 250 kPa) (1)"],
     "accepted": ["g = 9.8, 9.81", "250 380 (Pa)", "final answer in Pa or kPa"],
     "working": ["pressure difference = height × density × g", "pressure difference = 14.6 × 1030 × 10", "pressure difference = 150 380 Pa", "pressure difference = 150.38 kPa", "pressure = 150.38 + 100", "pressure = 250.38 kPa, approximately 250 kPa"]},
    {"swap": [["ship is 15.8 m below", "ship is 17.2 m below"], ["approximately 260 kPa", "approximately 280 kPa"]], "answer": {"v": ["277.16"], "u": "kPa"},
     "ms": ["substitution, e.g. p = 17.2 × 1030 × 10 (1)", "evaluation of pressure difference in Pa or kPa to at least 3 s.f., e.g. 177160 Pa or 177.16 kPa (1)", "addition of surface pressure (100 kPa) to give answer, e.g. 177.16 + 100 (= 280 kPa) (1)"],
     "accepted": ["g = 9.8, 9.81", "277 160 (Pa)", "final answer in Pa or kPa"],
     "working": ["pressure difference = height × density × g", "pressure difference = 17.2 × 1030 × 10", "pressure difference = 177 160 Pa", "pressure difference = 177.16 kPa", "pressure = 177.16 + 100", "pressure = 277.16 kPa, approximately 280 kPa"]}],
    lambda s: s["h"] * 1030 * 10 / 1000 + 100)
IN["IG-PH-1P-2001-Q2bii"] = [{"h": 14.6}, {"h": 17.2}]

# Celsius to kelvin
add("IG-PH-1P-2011-R-Q13ai", [
    {"swap": [["temperature of 85 °C", "temperature of 75 °C"]], "answer": {"v": ["348"], "u": "K"},
     "ms": ["348 (K) (1)"], "working": ["temperature in K = temperature in °C + 273", "temperature = 75 + 273", "temperature = 348 K"]},
    {"swap": [["temperature of 85 °C", "temperature of 95 °C"]], "answer": {"v": ["368"], "u": "K"},
     "ms": ["368 (K) (1)"], "working": ["temperature in K = temperature in °C + 273", "temperature = 95 + 273", "temperature = 368 K"]}],
    lambda s: K(s["t"]))
IN["IG-PH-1P-2011-R-Q13ai"] = [{"t": 75}, {"t": 95}]

# Io chambers: pressure law (Tvashtar stays hotter than Prometheus, as (b)(iv) needs)
add("IG-PH-1P-2011-Q7bii", [
    {"swap": [["Tvashtar chamber is 1600 K", "Tvashtar chamber is 1400 K"]], "answer": {"v": ["9.6"], "u": "kPa"},
     "ms": ["substitution into p1/T1 = p2/T2 (1)", "rearrangement (1)", "evaluation (1)", "e.g. 8.2/1200 = p2/1400; p2 = 1400 x 8.2/1200; p2 = 9.6 kPa"],
     "accepted": ["pressure in kPa or Pa", "9.56... kPa"],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "8.2 ÷ 1200 = p₂ ÷ 1400", "p₂ = 1400 × 8.2 ÷ 1200", "p₂ = 9.6 kPa"]},
    {"swap": [["Tvashtar chamber is 1600 K", "Tvashtar chamber is 1800 K"]], "answer": {"v": ["12"], "u": "kPa"},
     "ms": ["substitution into p1/T1 = p2/T2 (1)", "rearrangement (1)", "evaluation (1)", "e.g. 8.2/1200 = p2/1800; p2 = 1800 x 8.2/1200; p2 = 12 kPa"],
     "accepted": ["pressure in kPa or Pa", "12.3 kPa"],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "8.2 ÷ 1200 = p₂ ÷ 1800", "p₂ = 1800 × 8.2 ÷ 1200", "p₂ = 12 kPa"]}],
    lambda s: sf(8.2 * s["t"] / 1200, 2))
IN["IG-PH-1P-2011-Q7bii"] = [{"t": 1400}, {"t": 1800}]

# Gas heated at constant volume, Celsius to kelvin (340 °C appears twice, both swapped)
add("IG-PH-1P-2101-R-Q4ci", [
    {"swap": [["heated to 340 °C", "heated to 300 °C"], ["temperature is 340 °C", "temperature is 300 °C"]], "answer": {"v": ["210"], "u": "kPa"},
     "ms": ["conversion of both temperatures to kelvin scale (1)", "substitution (1)", "rearrangement (1)", "evaluation (1)", "e.g. 35 °C and 300 °C = 308 K and 573 K; 112/308 = P/573; P = 210 kPa"],
     "accepted": ["208.363...", "960 kPa (no conversion to kelvin) for 2 marks"],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 35 + 273", "T₁ = 308 K", "T₂ = 300 + 273", "T₂ = 573 K", "112 ÷ 308 = p₂ ÷ 573", "p₂ = 112 × 573 ÷ 308", "p₂ = 210 kPa"]},
    {"swap": [["heated to 340 °C", "heated to 380 °C"], ["temperature is 340 °C", "temperature is 380 °C"]], "answer": {"v": ["240"], "u": "kPa"},
     "ms": ["conversion of both temperatures to kelvin scale (1)", "substitution (1)", "rearrangement (1)", "evaluation (1)", "e.g. 35 °C and 380 °C = 308 K and 653 K; 112/308 = P/653; P = 240 kPa"],
     "accepted": ["237.454...", "1216 kPa (no conversion to kelvin) for 2 marks"],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 35 + 273", "T₁ = 308 K", "T₂ = 380 + 273", "T₂ = 653 K", "112 ÷ 308 = p₂ ÷ 653", "p₂ = 112 × 653 ÷ 308", "p₂ = 240 kPa"]}],
    lambda s: sf(112 * K(s["t"]) / K(35), 2))
IN["IG-PH-1P-2101-R-Q4ci"] = [{"t": 300}, {"t": 380}]

# Pressure difference at the bottom of a glass of fizzy water
add("IG-PH-1P-2101-R-Q7aiii", [
    {"swap": [["fizzy water in the glass is 22 cm", "fizzy water in the glass is 26 cm"]], "answer": {"v": ["2800"], "u": "Pa"},
     "ms": ["substitution (1)", "evaluation (1)", "e.g. 0.26 x 10 x 1080 = 2800 Pa"], "accepted": ["g = 9.8(1) N/kg", "2808 Pa"],
     "working": ["pressure difference = height × density × g", "pressure difference = 0.26 × 1080 × 10", "pressure difference = 2800 Pa"]},
    {"swap": [["fizzy water in the glass is 22 cm", "fizzy water in the glass is 18 cm"]], "answer": {"v": ["1900"], "u": "Pa"},
     "ms": ["substitution (1)", "evaluation (1)", "e.g. 0.18 x 10 x 1080 = 1900 Pa"], "accepted": ["g = 9.8(1) N/kg", "1944 Pa"],
     "working": ["pressure difference = height × density × g", "pressure difference = 0.18 × 1080 × 10", "pressure difference = 1900 Pa"]}],
    lambda s: sf(s["h"] / 100 * 1080 * 10, 2))
IN["IG-PH-1P-2101-R-Q7aiii"] = [{"h": 26}, {"h": 18}]

# Volume of water in a bottle, 3 s.f. (empty mass 63.4 g is used again in (b), so only the full mass changes)
add("IG-PH-1P-2101-Q11a", [
    {"swap": [["mass of full bottle and stopper = 112.9 g", "mass of full bottle and stopper = 112.1 g"]], "answer": {"v": ["48.8"], "u": "cm³"},
     "ms": ["determination of mass of water: 48.7 g (1)", "substitution into / rearrangement of density formula: 0.998 = 48.7 / volume OR volume = mass / density (ECF) (1)", "evaluation: volume = 48.798 (1)", "rounding to 3 s.f.: 48.8 cm3, marked independently (1)"], "accepted": [],
     "working": ["mass of water = 112.1 − 63.4", "mass of water = 48.7 g", "density = mass ÷ volume", "0.998 = 48.7 ÷ volume", "volume = 48.7 ÷ 0.998", "volume = 48.798 cm³", "volume = 48.8 cm³ (3 s.f.)"]},
    {"swap": [["mass of full bottle and stopper = 112.9 g", "mass of full bottle and stopper = 110.7 g"]], "answer": {"v": ["47.4"], "u": "cm³"},
     "ms": ["determination of mass of water: 47.3 g (1)", "substitution into / rearrangement of density formula: 0.998 = 47.3 / volume OR volume = mass / density (ECF) (1)", "evaluation: volume = 47.395 (1)", "rounding to 3 s.f.: 47.4 cm3, marked independently (1)"], "accepted": [],
     "working": ["mass of water = 110.7 − 63.4", "mass of water = 47.3 g", "density = mass ÷ volume", "0.998 = 47.3 ÷ volume", "volume = 47.3 ÷ 0.998", "volume = 47.395 cm³", "volume = 47.4 cm³ (3 s.f.)"]}],
    lambda s: sf((s["full"] - 63.4) / 0.998, 3))
IN["IG-PH-1P-2101-Q11a"] = [{"full": 112.1}, {"full": 110.7}]

# Force on the walls of a propane cylinder
add("IG-PH-1P-2111-Q9aii", [
    {"swap": [[r"$1.13\ \text{m}^2$", r"$1.24\ \text{m}^2$"]], "answer": {"v": ["1.28e6"], "u": "N"},
     "ms": ["substitution: $1.03 \\times 10^{6}$ = force / 1.24 (1)", "rearrangement: force = $1.03 \\times 10^{6} \\times 1.24$ (1)", "evaluation: force = $1.28 \\times 10^{6}$ (N) (1)", "-1 for POT error"],
     "accepted": ["$1.3 \\times 10^{6}$", "1277200"],
     "working": ["pressure = force ÷ area", "1.03 × 10⁶ = force ÷ 1.24", "force = 1.03 × 10⁶ × 1.24", "force = 1.28 × 10⁶ N"]},
    {"swap": [[r"$1.13\ \text{m}^2$", r"$0.98\ \text{m}^2$"]], "answer": {"v": ["1.01e6"], "u": "N"},
     "ms": ["substitution: $1.03 \\times 10^{6}$ = force / 0.98 (1)", "rearrangement: force = $1.03 \\times 10^{6} \\times 0.98$ (1)", "evaluation: force = $1.01 \\times 10^{6}$ (N) (1)", "-1 for POT error"],
     "accepted": ["$1.0 \\times 10^{6}$", "1009400"],
     "working": ["pressure = force ÷ area", "1.03 × 10⁶ = force ÷ 0.98", "force = 1.03 × 10⁶ × 0.98", "force = 1.01 × 10⁶ N"]}],
    lambda s: sf(1.03e6 * s["A"], 3))
IN["IG-PH-1P-2111-Q9aii"] = [{"A": 1.24}, {"A": 0.98}]

# Tyre: Boyle's law, standard form (270 kPa is used again in (b)(ii), so only the volume changes)
add("IG-PH-1P-2201-R-Q11a", [
    {"swap": [["volume of 0.0043 m$^3$", "volume of 0.0052 m$^3$"]], "answer": {"v": ["1.9e-3"], "u": "m³"},
     "ms": ["substitution into p1 × V1 = p2 × V2 OR rearrangement (1)", "evaluation of volume (1)", "correctly expressed in standard form (1)", "e.g. 100 × 0.0052 = 270 × V2; V2 = p1V1 / p2; (V2 =) 0.0019 (m³); (V2 =) 1.9 × 10^-3 (m³)", "allow 0.00192… (m³); allow 1.92… × 10^-3 (m³)"],
     "accepted": ["0.00192… m³", "1.92… × 10^-3 m³"],
     "working": ["p₁ × V₁ = p₂ × V₂", "100 × 0.0052 = 270 × V₂", "V₂ = 100 × 0.0052 ÷ 270", "V₂ = 0.0019 m³", "V₂ = 1.9 × 10⁻³ m³"]},
    {"swap": [["volume of 0.0043 m$^3$", "volume of 0.0036 m$^3$"]], "answer": {"v": ["1.3e-3"], "u": "m³"},
     "ms": ["substitution into p1 × V1 = p2 × V2 OR rearrangement (1)", "evaluation of volume (1)", "correctly expressed in standard form (1)", "e.g. 100 × 0.0036 = 270 × V2; V2 = p1V1 / p2; (V2 =) 0.0013 (m³); (V2 =) 1.3 × 10^-3 (m³)", "allow 0.00133… (m³); allow 1.33… × 10^-3 (m³)"],
     "accepted": ["0.00133… m³", "1.33… × 10^-3 m³"],
     "working": ["p₁ × V₁ = p₂ × V₂", "100 × 0.0036 = 270 × V₂", "V₂ = 100 × 0.0036 ÷ 270", "V₂ = 0.0013 m³", "V₂ = 1.3 × 10⁻³ m³"]}],
    lambda s: sf(100 * s["V"] / 270, 2))
IN["IG-PH-1P-2201-R-Q11a"] = [{"V": 0.0052}, {"V": 0.0036}]

# Balloon: Boyle's law (120 kPa and 64 kPa are used again in (b)(ii), so only the volume changes)
add("IG-PH-1P-2201-Q11ai", [
    {"swap": [["volume of 92 m$^{3}$", "volume of 76 m$^{3}$"]], "answer": {"v": ["140"], "u": "m³"},
     "ms": ["rearrangement OR substitution into given formula: $V_2 = p_1 V_1 / p_2$ OR $120 \\times 76 = 64 \\times V_2$ (1)", "evaluation: 140 m³ (1)"],
     "accepted": ["142", "143", "142.5"],
     "working": ["p₁ × V₁ = p₂ × V₂", "120 × 76 = 64 × V₂", "V₂ = 120 × 76 ÷ 64", "V₂ = 140 m³"]},
    {"swap": [["volume of 92 m$^{3}$", "volume of 108 m$^{3}$"]], "answer": {"v": ["200"], "u": "m³"},
     "ms": ["rearrangement OR substitution into given formula: $V_2 = p_1 V_1 / p_2$ OR $120 \\times 108 = 64 \\times V_2$ (1)", "evaluation: 200 m³ (1)"],
     "accepted": ["202", "203", "202.5"],
     "working": ["p₁ × V₁ = p₂ × V₂", "120 × 108 = 64 × V₂", "V₂ = 120 × 108 ÷ 64", "V₂ = 200 m³"]}],
    lambda s: sf(120 * s["V"] / 64, 2))
IN["IG-PH-1P-2201-Q11ai"] = [{"V": 76}, {"V": 108}]

# Balloon: pressure law, kelvin (only the starting temperature changes)
add("IG-PH-1P-2201-Q11bii", [
    {"swap": [["balloon is 290 K", "balloon is 310 K"]], "answer": {"v": ["170"], "u": "K"},
     "ms": ["substitution into given formula: $120/310 = 64/T_2$ (1)", "rearrangement: $T_2 = (64 \\times 310)/120$ (1)", "evaluation: 170 K (1)"],
     "accepted": ["165", "165.3..."],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "120 ÷ 310 = 64 ÷ T₂", "T₂ = 64 × 310 ÷ 120", "T₂ = 170 K"]},
    {"swap": [["balloon is 290 K", "balloon is 265 K"]], "answer": {"v": ["140"], "u": "K"},
     "ms": ["substitution into given formula: $120/265 = 64/T_2$ (1)", "rearrangement: $T_2 = (64 \\times 265)/120$ (1)", "evaluation: 140 K (1)"],
     "accepted": ["141", "141.3..."],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "120 ÷ 265 = 64 ÷ T₂", "T₂ = 64 × 265 ÷ 120", "T₂ = 140 K"]}],
    lambda s: sf(64 * s["T"] / 120, 2))
IN["IG-PH-1P-2201-Q11bii"] = [{"T": 310}, {"T": 265}]

# Ice cube: show that the pressure difference is about 400 Pa (kept about 400 Pa because (b)(iv) uses it)
add("IG-PH-1P-2206-R-Q4bii", [
    {"swap": [["0.041 m below", "0.039 m below"]], "answer": {"v": ["390"], "u": "Pa"},
     "ms": ["substitution (1)", "evaluation: 0.039 x 1000 x 10 = 390 Pa (1)"], "accepted": ["g = 9.8 or 9.81 giving 382.2"],
     "working": ["pressure difference = height × density × g", "pressure difference = 0.039 × 1000 × 10", "pressure difference = 390 Pa, about 400 Pa"]},
    {"swap": [["0.041 m below", "0.042 m below"]], "answer": {"v": ["420"], "u": "Pa"},
     "ms": ["substitution (1)", "evaluation: 0.042 x 1000 x 10 = 420 Pa (1)"], "accepted": ["g = 9.8 or 9.81 giving 411.6"],
     "working": ["pressure difference = height × density × g", "pressure difference = 0.042 × 1000 × 10", "pressure difference = 420 Pa, about 400 Pa"]}],
    lambda s: s["h"] * 1000 * 10)
IN["IG-PH-1P-2206-R-Q4bii"] = [{"h": 0.039}, {"h": 0.042}]

# Upward force from about 400 Pa on the base of the ice cube
add("IG-PH-1P-2206-R-Q4biv", [
    {"swap": [["base of the ice cube is 0.0017 m", "base of the ice cube is 0.0019 m"]], "answer": {"v": ["0.76"], "u": "N"},
     "ms": ["substitution or rearrangement (1)", "evaluation: 400 x 0.0019 = 0.76 N (1)"], "accepted": ["correctly rounded values e.g. 0.779", "use of candidate's unrounded value"],
     "working": ["pressure = force ÷ area", "400 = force ÷ 0.0019", "force = 400 × 0.0019", "force = 0.76 N"]},
    {"swap": [["base of the ice cube is 0.0017 m", "base of the ice cube is 0.0021 m"]], "answer": {"v": ["0.84"], "u": "N"},
     "ms": ["substitution or rearrangement (1)", "evaluation: 400 x 0.0021 = 0.84 N (1)"], "accepted": ["correctly rounded values e.g. 0.861", "use of candidate's unrounded value"],
     "working": ["pressure = force ÷ area", "400 = force ÷ 0.0021", "force = 400 × 0.0021", "force = 0.84 N"]}],
    lambda s: 400 * s["A"])
IN["IG-PH-1P-2206-R-Q4biv"] = [{"A": 0.0019}, {"A": 0.0021}]

# Mean density of a hailstone, with unit
add("IG-PH-1P-2206-R-Q8aii", [
    {"swap": [["mass of a hailstone is 0.94 g", "mass of a hailstone is 0.92 g"]], "answer": {"v": ["0.84"], "u": "g/cm³"},
     "ms": ["substitution into density = mass / volume (1)", "evaluation: 0.84 (0.8363...) (1)", "unit g/cm^3, independently marked (1)"],
     "accepted": ["0.836 or 0.837", "unit matching calculation if mass converted"],
     "working": ["density = mass ÷ volume", "density = 0.92 ÷ 1.1", "density = 0.84 g/cm³"]},
    {"swap": [["mass of a hailstone is 0.94 g", "mass of a hailstone is 0.97 g"]], "answer": {"v": ["0.88"], "u": "g/cm³"},
     "ms": ["substitution into density = mass / volume (1)", "evaluation: 0.88 (0.8818...) (1)", "unit g/cm^3, independently marked (1)"],
     "accepted": ["0.881 or 0.882", "unit matching calculation if mass converted"],
     "working": ["density = mass ÷ volume", "density = 0.97 ÷ 1.1", "density = 0.88 g/cm³"]}],
    lambda s: sf(s["m"] / 1.1, 2))
IN["IG-PH-1P-2206-R-Q8aii"] = [{"m": 0.92}, {"m": 0.97}]

# Depth of water in a bottle, answer in cm
add("IG-PH-1P-2206-Q9aii", [
    {"swap": [["bottom of the bottle is 2300 Pa", "bottom of the bottle is 2700 Pa"]], "answer": {"v": ["27"], "u": "cm"},
     "ms": ["substitution: 2700 = h × 1000 × 10 (1)", "rearrangement: h = 2700 / (1000 × 10) (1)", "evaluation in cm: 27 (cm) (1)", "-1 for POT error; 0.27 (cm) gains 2 marks"],
     "accepted": ["g = 9.81, 9.8", "27.55..., 27.52... (cm)"],
     "working": ["pressure difference = height × density × g", "2700 = height × 1000 × 10", "height = 2700 ÷ (1000 × 10)", "height = 0.27 m", "depth = 27 cm"]},
    {"swap": [["bottom of the bottle is 2300 Pa", "bottom of the bottle is 1900 Pa"]], "answer": {"v": ["19"], "u": "cm"},
     "ms": ["substitution: 1900 = h × 1000 × 10 (1)", "rearrangement: h = 1900 / (1000 × 10) (1)", "evaluation in cm: 19 (cm) (1)", "-1 for POT error; 0.19 (cm) gains 2 marks"],
     "accepted": ["g = 9.81, 9.8", "19.38..., 19.36... (cm)"],
     "working": ["pressure difference = height × density × g", "1900 = height × 1000 × 10", "height = 1900 ÷ (1000 × 10)", "height = 0.19 m", "depth = 19 cm"]}],
    lambda s: s["p"] / (1000 * 10) * 100)
IN["IG-PH-1P-2206-Q9aii"] = [{"p": 2700}, {"p": 1900}]

# Balloon in a deep pool: (b)(ii), (b)(iii) and (b)(iv) all use the depth, so all three change together (same order)
add("IG-PH-1P-2301-R-Q3bii", [
    {"swap": [["depth of 25 m in the water", "depth of 20 m in the water"]], "answer": {"v": ["200000"], "u": "Pa"},
     "ms": ["substitution; accept 9.8(1) for g giving 196 000 Pa (1)", "evaluation: 200 000 Pa (1)", "POT error gives -1 except if no evidence of use of g", "e.g. 20 x 1000 x 10 = 200 000 Pa"],
     "accepted": ["g = 9.8 or 9.81 giving 196 000 Pa"],
     "working": ["pressure difference = height × density × g", "pressure difference = 20 × 1000 × 10", "pressure increase = 200 000 Pa"]},
    {"swap": [["depth of 25 m in the water", "depth of 35 m in the water"]], "answer": {"v": ["350000"], "u": "Pa"},
     "ms": ["substitution; accept 9.8(1) for g giving 343 000 Pa (1)", "evaluation: 350 000 Pa (1)", "POT error gives -1 except if no evidence of use of g", "e.g. 35 x 1000 x 10 = 350 000 Pa"],
     "accepted": ["g = 9.8 or 9.81 giving 343 000 Pa"],
     "working": ["pressure difference = height × density × g", "pressure difference = 35 × 1000 × 10", "pressure increase = 350 000 Pa"]}],
    lambda s: s["h"] * 1000 * 10)
IN["IG-PH-1P-2301-R-Q3bii"] = [{"h": 20}, {"h": 35}]
add("IG-PH-1P-2301-R-Q3biii", [
    {"swap": [["depth of 25 m is $3.5 \\times 10^{5}$ Pa", "depth of 20 m is $3.0 \\times 10^{5}$ Pa"]], "answer": {"v": ["300000"], "u": "Pa"},
     "ms": ["addition of 1.0 x 10^5 to candidate's answer to (ii) (1); accept answer not given in standard form; 3.0 x 10^5 Pa"], "accepted": ["answer not in standard form"],
     "working": ["total pressure = atmospheric pressure + pressure increase", "total pressure = 100 000 + 200 000", "total pressure = 3.0 × 10⁵ Pa"]},
    {"swap": [["depth of 25 m is $3.5 \\times 10^{5}$ Pa", "depth of 35 m is $4.5 \\times 10^{5}$ Pa"]], "answer": {"v": ["450000"], "u": "Pa"},
     "ms": ["addition of 1.0 x 10^5 to candidate's answer to (ii) (1); accept answer not given in standard form; 4.5 x 10^5 Pa"], "accepted": ["answer not in standard form"],
     "working": ["total pressure = atmospheric pressure + pressure increase", "total pressure = 100 000 + 350 000", "total pressure = 4.5 × 10⁵ Pa"]}],
    lambda s: 1.0e5 + s["h"] * 1000 * 10)
IN["IG-PH-1P-2301-R-Q3biii"] = [{"h": 20}, {"h": 35}]
add("IG-PH-1P-2301-R-Q3biv", [
    {"swap": [["at a depth of 25 m.", "at a depth of 20 m."]], "answer": {"v": ["0.15"], "u": "m³"},
     "ms": ["substitution into given equation (p1V1 = p2V2); substitution and rearrangement can be in either order (1)", "rearrangement (1)", "correct evaluation: 0.15(33) m3 (1)", "condone use of 2.0 x 10^5 Pa or 1.96 x 10^5 Pa giving V = 0.23... for 2 marks"], "accepted": [],
     "working": ["p₁ × V₁ = p₂ × V₂", "1.0 × 10⁵ × 0.46 = 3.0 × 10⁵ × V₂", "V₂ = 1.0 × 10⁵ × 0.46 ÷ (3.0 × 10⁵)", "V₂ = 0.15 m³"]},
    {"swap": [["at a depth of 25 m.", "at a depth of 35 m."]], "answer": {"v": ["0.10"], "u": "m³"},
     "ms": ["substitution into given equation (p1V1 = p2V2); substitution and rearrangement can be in either order (1)", "rearrangement (1)", "correct evaluation: 0.10(22) m3 (1)", "condone use of 3.5 x 10^5 Pa or 3.43 x 10^5 Pa giving V = 0.13... for 2 marks"], "accepted": [],
     "working": ["p₁ × V₁ = p₂ × V₂", "1.0 × 10⁵ × 0.46 = 4.5 × 10⁵ × V₂", "V₂ = 1.0 × 10⁵ × 0.46 ÷ (4.5 × 10⁵)", "V₂ = 0.10 m³"]}],
    lambda s: sf(1.0e5 * 0.46 / (1.0e5 + s["h"] * 1e4), 2))
IN["IG-PH-1P-2301-R-Q3biv"] = [{"h": 20}, {"h": 35}]

# Density of air from a foil balloon, 2 s.f. with unit
add("IG-PH-1P-2301-R-Q8b", [
    {"swap": [["| Mass of balloon when full of air in g | 15.61 |", "| Mass of balloon when full of air in g | 15.66 |"]], "answer": {"v": ["0.0013"], "u": "g/cm³"},
     "ms": ["mass of air is 0.66 g (1)", "correct use of formula: density = mass / volume (1)", "correct evaluation to 2 sf (1); -1 POT error", "appropriate unit, i.e. g/cm3 (1)", "correct answer 0.0013 g/cm3; accept standard form 1.3(5) x 10^-3 g/cm3"],
     "accepted": ["standard form 1.3 x 10^-3 g/cm3"],
     "working": ["mass of air = 15.66 − 15.00", "mass of air = 0.66 g", "density = mass ÷ volume", "density = 0.66 ÷ 490", "density = 0.0013 g/cm³ (2 s.f.)"]},
    {"swap": [["| Mass of balloon when full of air in g | 15.61 |", "| Mass of balloon when full of air in g | 15.55 |"]], "answer": {"v": ["0.0011"], "u": "g/cm³"},
     "ms": ["mass of air is 0.55 g (1)", "correct use of formula: density = mass / volume (1)", "correct evaluation to 2 sf (1); -1 POT error", "appropriate unit, i.e. g/cm3 (1)", "correct answer 0.0011 g/cm3; accept standard form 1.1(2) x 10^-3 g/cm3"],
     "accepted": ["standard form 1.1 x 10^-3 g/cm3"],
     "working": ["mass of air = 15.55 − 15.00", "mass of air = 0.55 g", "density = mass ÷ volume", "density = 0.55 ÷ 490", "density = 0.0011 g/cm³ (2 s.f.)"]}],
    lambda s: sf((s["full"] - 15.00) / 490, 2))
IN["IG-PH-1P-2301-R-Q8b"] = [{"full": 15.66}, {"full": 15.55}]

# Magneto-optical trap: kinetic energy of an atom, then the given formula for temperature
add("IG-PH-1P-2301-Q11b", [
    {"swap": [["mean speed of 73 m/s", "mean speed of 78 m/s"]], "answer": {"v": ["0.72"], "u": "K"},
     "ms": ["substitution into KE = ½ × m × v² e.g. 0.5 × 5.0 × 10^-27 × 78² (1)", "evaluation of KE: 1.5 × 10^-23 J (allow 1.521 × 10^-23) (1)", "rearrangement of given formula: T = KE / (2.1 × 10^-23) (1)", "evaluation of kelvin temperature: 0.72 K (allow 0.71 to 0.73; ecf from incorrect KE) (1)"],
     "accepted": ["ecf from incorrect KE"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 5.0 × 10⁻²⁷ × 78²", "kinetic energy = 1.521 × 10⁻²³ J", "1.521 × 10⁻²³ = 2.1 × 10⁻²³ × temperature", "temperature = 1.521 × 10⁻²³ ÷ (2.1 × 10⁻²³)", "temperature = 0.72 K"]},
    {"swap": [["mean speed of 73 m/s", "mean speed of 64 m/s"]], "answer": {"v": ["0.49"], "u": "K"},
     "ms": ["substitution into KE = ½ × m × v² e.g. 0.5 × 5.0 × 10^-27 × 64² (1)", "evaluation of KE: 1.0 × 10^-23 J (allow 1.024 × 10^-23) (1)", "rearrangement of given formula: T = KE / (2.1 × 10^-23) (1)", "evaluation of kelvin temperature: 0.49 K (allow 0.47 to 0.49; ecf from incorrect KE) (1)"],
     "accepted": ["ecf from incorrect KE"],
     "working": ["kinetic energy = ½ × mass × speed²", "kinetic energy = 0.5 × 5.0 × 10⁻²⁷ × 64²", "kinetic energy = 1.024 × 10⁻²³ J", "1.024 × 10⁻²³ = 2.1 × 10⁻²³ × temperature", "temperature = 1.024 × 10⁻²³ ÷ (2.1 × 10⁻²³)", "temperature = 0.49 K"]}],
    lambda s: sf(0.5 * 5.0e-27 * s["v"] ** 2 / 2.1e-23, 2))
IN["IG-PH-1P-2301-Q11b"] = [{"v": 78}, {"v": 64}]

# Reservoir: total pressure at the bottom = atmospheric + h rho g
add("IG-PH-1P-2306-R-Q10aii", [
    {"swap": [["depth of 35 m", "depth of 42 m"]], "answer": {"v": ["520"], "u": "kPa"},
     "ms": ["substitution, 42 x 1000 x 10 (1)", "evaluation of pressure difference in kPa, 420 kPa (allow 412 kPa for g = 9.8) (1)", "evaluation of total pressure by adding 100 kPa: 520 kPa (ECF candidate's water pressure; allow 512 kPa for g = 9.8(1); allow 520 000 Pa with clear intent) (1)", "-1 for POT error but not if due to a physics error; 420 kPa gets 2 marks; unqualified 420 000 gets 1 mark"],
     "accepted": ["412 kPa", "512 kPa with g = 9.8 or 9.81", "520 000 Pa with clear intent"],
     "working": ["pressure difference = height × density × g", "pressure difference = 42 × 1000 × 10", "pressure difference = 420 000 Pa", "pressure difference = 420 kPa", "total pressure = 420 + 100", "total pressure = 520 kPa"]},
    {"swap": [["depth of 35 m", "depth of 32 m"]], "answer": {"v": ["420"], "u": "kPa"},
     "ms": ["substitution, 32 x 1000 x 10 (1)", "evaluation of pressure difference in kPa, 320 kPa (allow 314 kPa for g = 9.8) (1)", "evaluation of total pressure by adding 100 kPa: 420 kPa (ECF candidate's water pressure; allow 414 kPa for g = 9.8(1); allow 420 000 Pa with clear intent) (1)", "-1 for POT error but not if due to a physics error; 320 kPa gets 2 marks; unqualified 320 000 gets 1 mark"],
     "accepted": ["314 kPa", "414 kPa with g = 9.8 or 9.81", "420 000 Pa with clear intent"],
     "working": ["pressure difference = height × density × g", "pressure difference = 32 × 1000 × 10", "pressure difference = 320 000 Pa", "pressure difference = 320 kPa", "total pressure = 320 + 100", "total pressure = 420 kPa"]}],
    lambda s: s["h"] * 1000 * 10 / 1000 + 100)
IN["IG-PH-1P-2306-R-Q10aii"] = [{"h": 42}, {"h": 32}]

# Area of a camera lens from force and pressure, with unit
add("IG-PH-1P-2306-R-Q10bii", [
    {"swap": [["force of 430 N", "force of 380 N"]], "answer": {"v": ["0.0015"], "u": "m²"},
     "ms": ["substitution, 260 000 = 380 / area (condone pressure in Pa or kPa) (1)", "rearrangement, area = 380 / 260 000 (1)", "evaluation, 0.0015 (allow 0.0014615...; accept 1.5 x 10^-3) (1)", "corresponding unit of area: m^2 (allow 15, 14.6... cm^2) (1)", "allow 1.46... m^2 scores 3; allow 1.46... cm^2 scores 2"],
     "accepted": ["0.0014615... m^2", "1.5 x 10^-3 m^2", "15 cm^2"],
     "working": ["pressure = force ÷ area", "260 000 = 380 ÷ area", "area = 380 ÷ 260 000", "area = 0.0015 m²"]},
    {"swap": [["force of 430 N", "force of 470 N"]], "answer": {"v": ["0.0018"], "u": "m²"},
     "ms": ["substitution, 260 000 = 470 / area (condone pressure in Pa or kPa) (1)", "rearrangement, area = 470 / 260 000 (1)", "evaluation, 0.0018 (allow 0.0018076...; accept 1.8 x 10^-3) (1)", "corresponding unit of area: m^2 (allow 18, 18.0... cm^2) (1)", "allow 1.80... m^2 scores 3; allow 1.80... cm^2 scores 2"],
     "accepted": ["0.0018076... m^2", "1.8 x 10^-3 m^2", "18 cm^2"],
     "working": ["pressure = force ÷ area", "260 000 = 470 ÷ area", "area = 470 ÷ 260 000", "area = 0.0018 m²"]}],
    lambda s: sf(s["F"] / 260000, 2))
IN["IG-PH-1P-2306-R-Q10bii"] = [{"F": 380}, {"F": 470}]

# Camel: weight from mass, then pressure in N/cm2
add("IG-PH-1P-2306-Q5b", [
    {"swap": [["mass of the camel is 660 kg", "mass of the camel is 720 kg"]], "answer": {"v": ["5.5"], "u": "N/cm²"},
     "ms": ["weight = 7200 N (720 x 10) (1)", "substitution into p = F / A (1)", "correct evaluation, 5.5 N/cm2 (1)"],
     "accepted": ["g = 9.8 or 9.81 N/kg giving 7056 or 7063.2 N", "6 N/cm2 if supported by working", "5.538...", "condone 5.4", "-1 for power of ten error", "using mass instead of weight (0.55) scores 2 max"],
     "working": ["weight = mass × g", "weight = 720 × 10", "weight = 7200 N", "pressure = force ÷ area", "pressure = 7200 ÷ 1300", "pressure = 5.5 N/cm²"]},
    {"swap": [["mass of the camel is 660 kg", "mass of the camel is 600 kg"]], "answer": {"v": ["4.6"], "u": "N/cm²"},
     "ms": ["weight = 6000 N (600 x 10) (1)", "substitution into p = F / A (1)", "correct evaluation, 4.6 N/cm2 (1)"],
     "accepted": ["g = 9.8 or 9.81 N/kg giving 5880 or 5886 N", "5 N/cm2 if supported by working", "4.615...", "condone 4.5", "-1 for power of ten error", "using mass instead of weight (0.46) scores 2 max"],
     "working": ["weight = mass × g", "weight = 600 × 10", "weight = 6000 N", "pressure = force ÷ area", "pressure = 6000 ÷ 1300", "pressure = 4.6 N/cm²"]}],
    lambda s: sf(s["m"] * 10 / 1300, 2))
IN["IG-PH-1P-2306-Q5b"] = [{"m": 720}, {"m": 600}]

# Density of a patella, 2 s.f.
add("IG-PH-1P-2306-Q6c", [
    {"swap": [["mass of the patella is 17 g", "mass of the patella is 19 g"]], "answer": {"v": ["1.5"], "u": "g/cm³"},
     "ms": ["correct formula selected, seen or implied (1)", "substitution, density = 19 / 13 (1)", "evaluation, 1.46... g/cm3 (1)", "answer given to 2 s.f., marked independently, 1.5 g/cm3 (1)"],
     "accepted": ["-1 for power of ten error"],
     "working": ["density = mass ÷ volume", "density = 19 ÷ 13", "density = 1.46 g/cm³", "density = 1.5 g/cm³ (2 s.f.)"]},
    {"swap": [["mass of the patella is 17 g", "mass of the patella is 18 g"]], "answer": {"v": ["1.4"], "u": "g/cm³"},
     "ms": ["correct formula selected, seen or implied (1)", "substitution, density = 18 / 13 (1)", "evaluation, 1.38... g/cm3 (1)", "answer given to 2 s.f., marked independently, 1.4 g/cm3 (1)"],
     "accepted": ["-1 for power of ten error"],
     "working": ["density = mass ÷ volume", "density = 18 ÷ 13", "density = 1.38 g/cm³", "density = 1.4 g/cm³ (2 s.f.)"]}],
    lambda s: sf(s["m"] / 13, 2))
IN["IG-PH-1P-2306-Q6c"] = [{"m": 19}, {"m": 18}]

# Gas-tap manometer: given formula
add("IG-PH-1P-2306-Q9a", [
    {"swap": [["two surfaces is 0.094 m", "two surfaces is 0.087 m"]], "answer": {"v": ["12000"], "u": "Pa"},
     "ms": ["substitution into given formula, 14 000 x 10 x 0.087 (1)", "evaluation, 12 000 Pa (1)"],
     "accepted": ["g = 9.8 or 9.81 N/kg, giving 11 900 or 11 950 Pa", "answers rounding to 12 000 Pa", "-1 for power of ten error but only if not due to omitting g"],
     "working": ["pressure difference = density × g × height difference", "pressure difference = 14 000 × 10 × 0.087", "pressure difference = 12 000 Pa"]},
    {"swap": [["two surfaces is 0.094 m", "two surfaces is 0.102 m"]], "answer": {"v": ["14000"], "u": "Pa"},
     "ms": ["substitution into given formula, 14 000 x 10 x 0.102 (1)", "evaluation, 14 000 Pa (1)"],
     "accepted": ["g = 9.8 or 9.81 N/kg, giving 14 000 or 14 010 Pa", "answers rounding to 14 000 Pa", "-1 for power of ten error but only if not due to omitting g"],
     "working": ["pressure difference = density × g × height difference", "pressure difference = 14 000 × 10 × 0.102", "pressure difference = 14 000 Pa"]}],
    lambda s: sf(14000 * 10 * s["h"], 2))
IN["IG-PH-1P-2306-Q9a"] = [{"h": 0.087}, {"h": 0.102}]

# Barometer trapped gas warmed at constant volume (12 kPa is used again in (a)(ii), so only the temperatures change)
add("IG-PH-1P-2311-Q11bii", [
    {"swap": [["from 23 $^\\circ$C to 38 $^\\circ$C", "from 23 $^\\circ$C to 45 $^\\circ$C"], ["when its temperature is 38 $^\\circ$C", "when its temperature is 45 $^\\circ$C"]], "answer": {"v": ["13"], "u": "kPa"},
     "ms": ["conversion of both temperatures into kelvin (1)", "substitution into given equation (ecf from incorrect conversion) (1)", "rearrangement (1)", "evaluation (1)", "e.g. T1 = 296 K, T2 = 318 K; 12/296 = p2/318; p2 = 13 kPa (allow 12.9)", "23 kPa, 23.5 kPa scores 3 (no kelvin conversion)"], "accepted": [],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 23 + 273", "T₁ = 296 K", "T₂ = 45 + 273", "T₂ = 318 K", "12 ÷ 296 = p₂ ÷ 318", "p₂ = 12 × 318 ÷ 296", "p₂ = 13 kPa"]},
    {"swap": [["from 23 $^\\circ$C to 38 $^\\circ$C", "from 15 $^\\circ$C to 42 $^\\circ$C"], ["temperature is 23 $^\\circ$C", "temperature is 15 $^\\circ$C"], ["when its temperature is 38 $^\\circ$C", "when its temperature is 42 $^\\circ$C"]], "answer": {"v": ["13"], "u": "kPa"},
     "ms": ["conversion of both temperatures into kelvin (1)", "substitution into given equation (ecf from incorrect conversion) (1)", "rearrangement (1)", "evaluation (1)", "e.g. T1 = 288 K, T2 = 315 K; 12/288 = p2/315; p2 = 13 kPa (allow 13.1)", "34 kPa, 33.6 kPa scores 3 (no kelvin conversion)"], "accepted": [],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 15 + 273", "T₁ = 288 K", "T₂ = 42 + 273", "T₂ = 315 K", "12 ÷ 288 = p₂ ÷ 315", "p₂ = 12 × 315 ÷ 288", "p₂ = 13 kPa"]}],
    lambda s: sf(12 * K(s["t2"]) / K(s["t1"]), 2))
IN["IG-PH-1P-2311-Q11bii"] = [{"t1": 23, "t2": 45}, {"t1": 15, "t2": 42}]

# Submarine: water pressure in kPa at a depth
add("IG-PH-1P-2411-Q7bii", [
    {"swap": [["point 38 m below", "point 45 m below"]], "answer": {"v": ["460"], "u": "kPa"},
     "ms": ["substitution, e.g. 1030 x 10 x 45 (allow g = 9.8, 9.81) (1)", "evaluation in kPa, 460 kPa (allow 463(.5); allow 450, 454, 455) (1)", "463 500 (kPa) scores 1 mark"],
     "accepted": ["g = 9.8 or 9.81", "463.5 kPa", "450, 454, 455 kPa"],
     "working": ["pressure = height × density × g", "pressure = 45 × 1030 × 10", "pressure = 463 500 Pa", "pressure = 460 kPa"]},
    {"swap": [["point 38 m below", "point 32 m below"]], "answer": {"v": ["330"], "u": "kPa"},
     "ms": ["substitution, e.g. 1030 x 10 x 32 (allow g = 9.8, 9.81) (1)", "evaluation in kPa, 330 kPa (allow 329(.6); allow 320, 323) (1)", "329 600 (kPa) scores 1 mark"],
     "accepted": ["g = 9.8 or 9.81", "329.6 kPa", "320, 323 kPa"],
     "working": ["pressure = height × density × g", "pressure = 32 × 1030 × 10", "pressure = 329 600 Pa", "pressure = 330 kPa"]}],
    lambda s: sf(1030 * 10 * s["h"] / 1000, 2))
IN["IG-PH-1P-2411-Q7bii"] = [{"h": 45}, {"h": 32}]

# Submarine storage tank: pressure law with kelvin
add("IG-PH-1P-2411-Q7cii", [
    {"swap": [["from 2.5 °C to 18 °C", "from 2.5 °C to 22 °C"], ["tank at 18 °C", "tank at 22 °C"]], "answer": {"v": ["440"], "u": "kPa"},
     "ms": ["conversion of either temperature to kelvin, T = 275.5 K or 295 K (allow if seen anywhere in working) (1)", "substitution into given formula, 410 / 275.5 = p2 / 295 (allow ecf for incorrect kelvin temperatures; accept constant 410 / 275.5 = 1.488) (1)", "rearrangement, p2 = 410 x 295 / 275.5 (1)", "evaluation, p2 = 440 kPa (allow 439.0); -1 for POT error (1)", "3600 or 3608 kPa (no kelvin conversion) scores 3 marks"],
     "accepted": ["439.0 kPa", "439.02 kPa", "ecf for incorrect kelvin temperatures"],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 2.5 + 273", "T₁ = 275.5 K", "T₂ = 22 + 273", "T₂ = 295 K", "410 ÷ 275.5 = p₂ ÷ 295", "p₂ = 410 × 295 ÷ 275.5", "p₂ = 440 kPa"]},
    {"swap": [["pressure of 410 kPa", "pressure of 380 kPa"]], "answer": {"v": ["400"], "u": "kPa"},
     "ms": ["conversion of either temperature to kelvin, T = 275.5 K or 291 K (allow if seen anywhere in working) (1)", "substitution into given formula, 380 / 275.5 = p2 / 291 (allow ecf for incorrect kelvin temperatures; accept constant 380 / 275.5 = 1.379) (1)", "rearrangement, p2 = 380 x 291 / 275.5 (1)", "evaluation, p2 = 400 kPa (allow 401.4, 401.3); -1 for POT error (1)", "2700 or 2736 kPa (no kelvin conversion) scores 3 marks"],
     "accepted": ["401.4 kPa", "401.3 kPa", "ecf for incorrect kelvin temperatures"],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 2.5 + 273", "T₁ = 275.5 K", "T₂ = 18 + 273", "T₂ = 291 K", "380 ÷ 275.5 = p₂ ÷ 291", "p₂ = 380 × 291 ÷ 275.5", "p₂ = 400 kPa"]}],
    lambda s: sf(s["p"] * K(s["t2"]) / 275.5, 2))
IN["IG-PH-1P-2411-Q7cii"] = [{"p": 410, "t2": 22}, {"p": 380, "t2": 18}]

# Volume of liquid a clay pot holds
add("IG-PH-1P-2511-Q8c", [
    {"swap": [["| Mass of pot filled with liquid in kg | 6.8 |", "| Mass of pot filled with liquid in kg | 7.4 |"]], "answer": {"v": ["0.0067"], "u": "m³"},
     "ms": ["evaluation of mass of liquid, e.g. 7.4 - 1.2 = 6.2 kg (1)", "substitution into formula, e.g. 920 = 6.2 / volume (1; allow ecf from incorrect mass)", "rearrangement, e.g. volume = 6.2 / 920 (1)", "evaluation: 0.0067 m3 (1); -1 for POT error"],
     "accepted": ["0.007", "0.00673... m3"],
     "working": ["mass of liquid = 7.4 − 1.2", "mass of liquid = 6.2 kg", "density = mass ÷ volume", "920 = 6.2 ÷ volume", "volume = 6.2 ÷ 920", "volume = 0.0067 m³"]},
    {"swap": [["| Mass of pot filled with liquid in kg | 6.8 |", "| Mass of pot filled with liquid in kg | 6.1 |"]], "answer": {"v": ["0.0053"], "u": "m³"},
     "ms": ["evaluation of mass of liquid, e.g. 6.1 - 1.2 = 4.9 kg (1)", "substitution into formula, e.g. 920 = 4.9 / volume (1; allow ecf from incorrect mass)", "rearrangement, e.g. volume = 4.9 / 920 (1)", "evaluation: 0.0053 m3 (1); -1 for POT error"],
     "accepted": ["0.005", "0.00532... m3"],
     "working": ["mass of liquid = 6.1 − 1.2", "mass of liquid = 4.9 kg", "density = mass ÷ volume", "920 = 4.9 ÷ volume", "volume = 4.9 ÷ 920", "volume = 0.0053 m³"]}],
    lambda s: sf((s["full"] - 1.2) / 920, 2))
IN["IG-PH-1P-2511-Q8c"] = [{"full": 7.4}, {"full": 6.1}]

# Oil manometer: height difference from pressure difference (rounding to 2 s.f. still tested)
add("IG-PH-1P-2511-Q12bi", [
    {"swap": [["gas supply is 1850 Pa", "gas supply is 1700 Pa"]], "answer": {"v": ["0.21"], "u": "m"},
     "ms": ["substitution, e.g. 1700 = height x 820 x 10 (1)", "rearrangement, e.g. height = 1700 / 8200 (1)", "evaluation: 0.21 m (1)", "0.20 m scores 2 marks only"],
     "accepted": ["g = 9.8, 9.81", "0.211...", "any evaluation that rounds to 0.21", "0.207 condoned"],
     "working": ["pressure difference = height × density × g", "1700 = height × 820 × 10", "height = 1700 ÷ (820 × 10)", "height = 0.21 m"]},
    {"swap": [["gas supply is 1850 Pa", "gas supply is 2100 Pa"]], "answer": {"v": ["0.26"], "u": "m"},
     "ms": ["substitution, e.g. 2100 = height x 820 x 10 (1)", "rearrangement, e.g. height = 2100 / 8200 (1)", "evaluation: 0.26 m (1)", "0.25 m scores 2 marks only"],
     "accepted": ["g = 9.8, 9.81", "0.261...", "any evaluation that rounds to 0.26", "0.256 condoned"],
     "working": ["pressure difference = height × density × g", "2100 = height × 820 × 10", "height = 2100 ÷ (820 × 10)", "height = 0.26 m"]}],
    lambda s: sf(s["p"] / 8200, 2))
IN["IG-PH-1P-2511-Q12bi"] = [{"p": 1700}, {"p": 2100}]

# Pressure law, answer back in Celsius
add("IG-PH-1P-2511-Q12c", [
    {"swap": [["increases to 249 kPa", "increases to 255 kPa"]], "answer": {"v": ["45"], "u": "°C"},
     "ms": ["conversion of initial temperature into kelvin: 16 C = 289 K (1)", "substitution, e.g. 232 / 289 = 255 / T2 (1; allow ECF from incorrectly or non-converted temperature)", "rearrangement, e.g. T2 = 255 x 289 / 232 (1)", "correct evaluation in C: 45 C (T2 = 318 K) (1)", "2 marks for not converting temperature units when supported by working = 17.6 (17.58...) C"],
     "accepted": ["44.6, 44.646... C"],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 16 + 273", "T₁ = 289 K", "232 ÷ 289 = 255 ÷ T₂", "T₂ = 255 × 289 ÷ 232", "T₂ = 317.6 K", "temperature = 317.6 − 273", "temperature = 45 °C"]},
    {"swap": [["increases to 249 kPa", "increases to 244 kPa"]], "answer": {"v": ["31"], "u": "°C"},
     "ms": ["conversion of initial temperature into kelvin: 16 C = 289 K (1)", "substitution, e.g. 232 / 289 = 244 / T2 (1; allow ECF from incorrectly or non-converted temperature)", "rearrangement, e.g. T2 = 244 x 289 / 232 (1)", "correct evaluation in C: 31 C (T2 = 304 K) (1)", "2 marks for not converting temperature units when supported by working = 16.8 (16.82...) C"],
     "accepted": ["30.9, 30.948... C"],
     "working": ["p₁ ÷ T₁ = p₂ ÷ T₂", "T₁ = 16 + 273", "T₁ = 289 K", "232 ÷ 289 = 244 ÷ T₂", "T₂ = 244 × 289 ÷ 232", "T₂ = 303.9 K", "temperature = 303.9 − 273", "temperature = 31 °C"]}],
    lambda s: sf(s["p"] * K(16) / 232 - 273, 2))
IN["IG-PH-1P-2511-Q12c"] = [{"p": 255}, {"p": 244}]

# ---- Paper 2 (physics only) ----

# Ice cube: weight from mass in g, then pressure
add("IG-PH-2P-1906-Q9ai", [
    {"swap": [["mass of the ice cube is 3.7 g", "mass of the ice cube is 4.2 g"]], "answer": {"v": ["160"], "u": "Pa"},
     "ms": ["Selection of P = F/A (1)", "Conversion of g to kg, 0.0042 seen anywhere (1)", "Evaluation of weight, W = 4.2 x 10^-3 x 10 = 4.2 x 10^-2 N (1)", "Evaluation of pressure, P = 4.2 x 10^-2 / 2.6 x 10^-4 = 160 (Pa) (1)"],
     "accepted": ["any value that rounds to 160, e.g. 162, 161.5", "use of 9.8(1) for g, giving 158(.31)"],
     "working": ["weight = mass × g", "weight = 0.0042 × 10", "weight = 0.042 N", "pressure = force ÷ area", "pressure = 0.042 ÷ (2.6 × 10⁻⁴)", "pressure = 160 Pa"]},
    {"swap": [["mass of the ice cube is 3.7 g", "mass of the ice cube is 3.2 g"]], "answer": {"v": ["120"], "u": "Pa"},
     "ms": ["Selection of P = F/A (1)", "Conversion of g to kg, 0.0032 seen anywhere (1)", "Evaluation of weight, W = 3.2 x 10^-3 x 10 = 3.2 x 10^-2 N (1)", "Evaluation of pressure, P = 3.2 x 10^-2 / 2.6 x 10^-4 = 120 (Pa) (1)"],
     "accepted": ["any value that rounds to 120, e.g. 123, 123.1", "use of 9.8(1) for g, giving 120(.62)"],
     "working": ["weight = mass × g", "weight = 0.0032 × 10", "weight = 0.032 N", "pressure = force ÷ area", "pressure = 0.032 ÷ (2.6 × 10⁻⁴)", "pressure = 120 Pa"]}],
    lambda s: sf(s["m"] / 1000 * 10 / 2.6e-4, 2))
IN["IG-PH-2P-1906-Q9ai"] = [{"m": 4.2}, {"m": 3.2}]

# Volume of a brass mass, with unit (3 s.f., rounding still tested)
add("IG-PH-2P-2001-Q2b", [
    {"swap": [["mass of 454 g", "mass of 460 g"]], "answer": {"v": ["54.4"], "u": "cm³"},
     "ms": ["substitution OR rearrangement, e.g. 8.46 = 460 / V or V = m / rho (1)", "evaluation: 54.4 (54.373...) (1)", "unit: cm$^3$ (1)", "-1 for POT error; m$^3$ allowed only if consistent with data; $5.44 \\times 10^{-5}$ m$^3$ gains 3 marks"],
     "accepted": ["m3 only if consistent with data used"],
     "working": ["density = mass ÷ volume", "8.46 = 460 ÷ volume", "volume = 460 ÷ 8.46", "volume = 54.4 cm³"]},
    {"swap": [["mass of 454 g", "mass of 390 g"]], "answer": {"v": ["46.1"], "u": "cm³"},
     "ms": ["substitution OR rearrangement, e.g. 8.46 = 390 / V or V = m / rho (1)", "evaluation: 46.1 (46.099...) (1)", "unit: cm$^3$ (1)", "-1 for POT error; m$^3$ allowed only if consistent with data; $4.61 \\times 10^{-5}$ m$^3$ gains 3 marks"],
     "accepted": ["m3 only if consistent with data used"],
     "working": ["density = mass ÷ volume", "8.46 = 390 ÷ volume", "volume = 390 ÷ 8.46", "volume = 46.1 cm³"]}],
    lambda s: sf(s["m"] / 8.46, 3))
IN["IG-PH-2P-2001-Q2b"] = [{"m": 460}, {"m": 390}]

# Mass of liquid nitrogen by subtraction
add("IG-PH-2P-2011-Q1biii", [
    {"swap": [["| mass of container + liquid nitrogen in g | 149 |", "| mass of container + liquid nitrogen in g | 152 |"]], "answer": {"v": ["77"], "u": "g"},
     "ms": ["77 (g) (1)"], "working": ["mass of liquid nitrogen = 152 − 75", "mass of liquid nitrogen = 77 g"]},
    {"swap": [["| mass of container + liquid nitrogen in g | 149 |", "| mass of container + liquid nitrogen in g | 145 |"]], "answer": {"v": ["70"], "u": "g"},
     "ms": ["70 (g) (1)"], "working": ["mass of liquid nitrogen = 145 − 75", "mass of liquid nitrogen = 70 g"]}],
    lambda s: s["full"] - 75)
IN["IG-PH-2P-2011-Q1biii"] = [{"full": 152}, {"full": 145}]

# Parker Solar Probe cooling water: temperature rise then final temperature
add("IG-PH-2P-2011-Q6b", [
    {"swap": [["increases by 210 kJ", "increases by 245 kJ"]], "answer": {"v": ["48"], "u": "°C"},
     "ms": ["substitution into given equation (energy = m c delta T) (1)", "rearrangement (1)", "evaluation of temperature change: 13 (C) (1)", "evaluation of final temperature: 48 (C) (ecf incorrect temperature change) (1)", "accept 35 (C) for 3 marks if supported with working showing a temperature change of 13 x 10^-3 C"], "accepted": [],
     "working": ["change in thermal energy = mass × specific heat capacity × change in temperature", "245 000 = 4.5 × 4200 × change in temperature", "change in temperature = 245 000 ÷ (4.5 × 4200)", "change in temperature = 13 °C", "final temperature = 35 + 13", "final temperature = 48 °C"]},
    {"swap": [["increases by 210 kJ", "increases by 170 kJ"]], "answer": {"v": ["44"], "u": "°C"},
     "ms": ["substitution into given equation (energy = m c delta T) (1)", "rearrangement (1)", "evaluation of temperature change: 9.0 (C) (1)", "evaluation of final temperature: 44 (C) (ecf incorrect temperature change) (1)", "accept 35 (C) for 3 marks if supported with working showing a temperature change of 9.0 x 10^-3 C"], "accepted": [],
     "working": ["change in thermal energy = mass × specific heat capacity × change in temperature", "170 000 = 4.5 × 4200 × change in temperature", "change in temperature = 170 000 ÷ (4.5 × 4200)", "change in temperature = 9.0 °C", "final temperature = 35 + 9.0", "final temperature = 44 °C"]}],
    lambda s: round(35 + s["E"] / (4.5 * 4200)))
IN["IG-PH-2P-2011-Q6b"] = [{"E": 245000}, {"E": 170000}]

# Energy to warm a substance
add("IG-PH-2P-2101-R-Q1c", [
    {"swap": [["mass of 1.2 kg", "mass of 1.4 kg"]], "answer": {"v": ["32000"], "u": "J"},
     "ms": ["temperature difference = 27 (°C) (1)", "substitution (1)", "evaluation (1)", "e.g. energy = 1.4 × 840 × 27 = 32 000 (J)"],
     "accepted": ["31752", "31750", "31800", "ECF from incorrect temperature difference"],
     "working": ["change in temperature = 37 − 10", "change in temperature = 27 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "energy = 1.4 × 840 × 27", "energy = 32 000 J"]},
    {"swap": [["mass of 1.2 kg", "mass of 0.80 kg"]], "answer": {"v": ["18000"], "u": "J"},
     "ms": ["temperature difference = 27 (°C) (1)", "substitution (1)", "evaluation (1)", "e.g. energy = 0.80 × 840 × 27 = 18 000 (J)"],
     "accepted": ["18144", "18140", "18100", "ECF from incorrect temperature difference"],
     "working": ["change in temperature = 37 − 10", "change in temperature = 27 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "energy = 0.80 × 840 × 27", "energy = 18 000 J"]}],
    lambda s: sf(s["m"] * 840 * 27, 2))
IN["IG-PH-2P-2101-R-Q1c"] = [{"m": 1.4}, {"m": 0.80}]

# Hot nail in water: energy lost by nail = energy gained by water (only the nail's mass changes; (b)(i) uses the water data)
add("IG-PH-2P-2201-Q9bii", [
    {"swap": [["| Mass of nail in g | 4.8 |", "| Mass of nail in g | 5.0 |"]], "answer": {"v": ["1300"], "u": "°C"},
     "ms": ["evidence that energy loss by nail = energy gain by water (1)", "rearrangement to find temperature change of nail (1)", "correct evaluation: 1300 °C (using 2898) or 1300 °C (using 3000) (1)"],
     "accepted": ["1333.3… for 3 marks"],
     "working": ["energy lost by nail = 2898 J (energy gained by water)", "change in thermal energy = mass × specific heat capacity × change in temperature", "2898 = 0.0050 × 450 × change in temperature", "change in temperature = 2898 ÷ (0.0050 × 450)", "change in temperature = 1300 °C"]},
    {"swap": [["| Mass of nail in g | 4.8 |", "| Mass of nail in g | 5.4 |"]], "answer": {"v": ["1200"], "u": "°C"},
     "ms": ["evidence that energy loss by nail = energy gain by water (1)", "rearrangement to find temperature change of nail (1)", "correct evaluation: 1200 °C (using 2898) or 1200 °C (using 3000) (1)"],
     "accepted": ["1234.5… for 3 marks"],
     "working": ["energy lost by nail = 2898 J (energy gained by water)", "change in thermal energy = mass × specific heat capacity × change in temperature", "2898 = 0.0054 × 450 × change in temperature", "change in temperature = 2898 ÷ (0.0054 × 450)", "change in temperature = 1200 °C"]}],
    lambda s: sf(0.138 * 4200 * 5.0 / (s["m"] / 1000 * 450), 2))
IN["IG-PH-2P-2201-Q9bii"] = [{"m": 5.0}, {"m": 5.4}]

# Energy to heat water to 100 °C
add("IG-PH-2P-2206-R-Q4a", [
    {"swap": [["mass of 0.45 kg", "mass of 0.60 kg"]], "answer": {"v": ["210000"], "u": "J"},
     "ms": ["temperature difference calculated e.g. 84 seen or 100 - 16 seen (1)", "substitution into given formula (1)", "correct evaluation (1)", "e.g. ΔT = 100 – 16 = 84; energy = 0.60 × 4200 × 84 = 210 000 J", "211 000 J scores 2 marks only"],
     "accepted": ["212 000 J", "211 680 J", "ECF for incorrect temperature difference in substitution"],
     "working": ["change in temperature = 100 − 16", "change in temperature = 84 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "energy = 0.60 × 4200 × 84", "energy = 210 000 J"]},
    {"swap": [["from 16 °C to 100 °C", "from 18 °C to 100 °C"]], "answer": {"v": ["150000"], "u": "J"},
     "ms": ["temperature difference calculated e.g. 82 seen or 100 - 18 seen (1)", "substitution into given formula (1)", "correct evaluation (1)", "e.g. ΔT = 100 – 18 = 82; energy = 0.45 × 4200 × 82 = 150 000 J", "154 000 J scores 2 marks only"],
     "accepted": ["155 000 J", "154 980 J", "ECF for incorrect temperature difference in substitution"],
     "working": ["change in temperature = 100 − 18", "change in temperature = 82 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "energy = 0.45 × 4200 × 82", "energy = 150 000 J"]}],
    lambda s: sf(s["m"] * 4200 * (100 - s["t"]), 2))
IN["IG-PH-2P-2206-R-Q4a"] = [{"m": 0.60, "t": 16}, {"m": 0.45, "t": 18}]

# Specific heat capacity of water from the student's data (only the energy changes; the table is shared)
add("IG-PH-2P-2206-Q7ciii", [
    {"swap": [["gains 190 000 J", "gains 200 000 J"]], "answer": {"v": ["4800"], "u": "J/kg °C"},
     "ms": ["substitution (1)", "rearrangement of $\\Delta Q = m \\times c \\times \\Delta T$ (1); -1 for POT", "evaluation (1)", "e.g. 200 000 = 2.3 x c x 18; c = 200 000 / (2.3 x 18) = 4800 J/kg C (4830.92, 4830 allowed)"],
     "accepted": ["4830.92", "4830"],
     "working": ["change in thermal energy = mass × specific heat capacity × change in temperature", "200 000 = 2.3 × specific heat capacity × 18", "specific heat capacity = 200 000 ÷ (2.3 × 18)", "specific heat capacity = 4800 J/kg °C"]},
    {"swap": [["gains 190 000 J", "gains 180 000 J"]], "answer": {"v": ["4300"], "u": "J/kg °C"},
     "ms": ["substitution (1)", "rearrangement of $\\Delta Q = m \\times c \\times \\Delta T$ (1); -1 for POT", "evaluation (1)", "e.g. 180 000 = 2.3 x c x 18; c = 180 000 / (2.3 x 18) = 4300 J/kg C (4347.83, 4350 allowed)"],
     "accepted": ["4347.83", "4350"],
     "working": ["change in thermal energy = mass × specific heat capacity × change in temperature", "180 000 = 2.3 × specific heat capacity × 18", "specific heat capacity = 180 000 ÷ (2.3 × 18)", "specific heat capacity = 4300 J/kg °C"]}],
    lambda s: sf(s["E"] / (2.3 * 18), 2))
IN["IG-PH-2P-2206-Q7ciii"] = [{"E": 200000}, {"E": 180000}]

# Central heating: energy to heat a mass of water
add("IG-PH-2P-2301-R-Q6bi", [
    {"swap": [["boiler to 75 kg of water", "boiler to 90 kg of water"]], "answer": {"v": ["19000000"], "u": "J"},
     "ms": ["temperature difference calculated: 65 - 16 = 49 (1)", "substitution: 90 × 4200 × 49 (1)", "evaluation: 19 000 000 J (1)"],
     "accepted": ["19 MJ", "18 522 000 J and other sig fig values", "ecf from clear incorrect temperature difference"],
     "working": ["change in temperature = 65 − 16", "change in temperature = 49 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "energy = 90 × 4200 × 49", "energy = 19 000 000 J"]},
    {"swap": [["boiler to 75 kg of water", "boiler to 60 kg of water"]], "answer": {"v": ["12000000"], "u": "J"},
     "ms": ["temperature difference calculated: 65 - 16 = 49 (1)", "substitution: 60 × 4200 × 49 (1)", "evaluation: 12 000 000 J (1)"],
     "accepted": ["12 MJ", "12 348 000 J and other sig fig values", "ecf from clear incorrect temperature difference"],
     "working": ["change in temperature = 65 − 16", "change in temperature = 49 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "energy = 60 × 4200 × 49", "energy = 12 000 000 J"]}],
    lambda s: sf(s["m"] * 4200 * 49, 2))
IN["IG-PH-2P-2301-R-Q6bi"] = [{"m": 90}, {"m": 60}]

# Melted ice cube: energy to warm the water (mass in g)
add("IG-PH-2P-2301-Q2c", [
    {"swap": [["mass of 16 g", "mass of 18 g"]], "answer": {"v": ["1400"], "u": "J"},
     "ms": ["evaluation of temperature change (1)", "substitution into $\\Delta Q = m \\times c \\times \\Delta T$ (1)", "evaluation (1)", "e.g. $\\Delta T = 21 - 3 = 18$ °C; $\\Delta Q = 0.018 \\times 4200 \\times 18$; $\\Delta Q = 1400$ J", "-1 for power of ten error; allow ecf from incorrect $\\Delta T$ or use of 3, 21 or 24", "230 or 226.8 scores 2; 1600 or 1588 scores 2; 1800 or 1814 scores 2"],
     "accepted": ["1360", "1360.8"],
     "working": ["change in temperature = 21 − 3", "change in temperature = 18 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "energy = 0.018 × 4200 × 18", "energy = 1400 J"]},
    {"swap": [["from 3 °C to 21 °C", "from 3 °C to 25 °C"]], "answer": {"v": ["1500"], "u": "J"},
     "ms": ["evaluation of temperature change (1)", "substitution into $\\Delta Q = m \\times c \\times \\Delta T$ (1)", "evaluation (1)", "e.g. $\\Delta T = 25 - 3 = 22$ °C; $\\Delta Q = 0.016 \\times 4200 \\times 22$; $\\Delta Q = 1500$ J", "-1 for power of ten error; allow ecf from incorrect $\\Delta T$ or use of 3, 25 or 28", "200 or 201.6 scores 2; 1700 or 1680 scores 2; 1900 or 1882 scores 2"],
     "accepted": ["1480", "1478.4", "1478"],
     "working": ["change in temperature = 25 − 3", "change in temperature = 22 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "energy = 0.016 × 4200 × 22", "energy = 1500 J"]}],
    lambda s: sf(s["m"] / 1000 * 4200 * (s["t2"] - 3), 2))
IN["IG-PH-2P-2301-Q2c"] = [{"m": 18, "t2": 21}, {"m": 16, "t2": 25}]

# Stearic acid: show that c is approximately 4 J/g °C (only the energy changes)
add("IG-PH-2P-2306-R-Q5bi", [
    {"swap": [["additional 3500 J", "additional 3600 J"]], "answer": {"v": ["3.88"], "u": "J/g °C"},
     "ms": ["substitution into change in Q = m c change in T (1)", "rearrangement (1)", "correct evaluation to 2 or more s.f. (c = 3.9; allow 3.87...) (1)", "e.g. 3600 = 58 x c x [37 - 21]; c = 3600 / (58 x 16); answer of 3.0, 1.7, 1.1 gets 1 mark for showing rearrangement (3)"],
     "accepted": ["3.87..."],
     "working": ["change in thermal energy = mass × specific heat capacity × change in temperature", "3600 = 58 × specific heat capacity × (37 − 21)", "specific heat capacity = 3600 ÷ (58 × 16)", "specific heat capacity = 3.9 J/g °C, approximately 4 J/g °C"]},
    {"swap": [["additional 3500 J", "additional 3800 J"]], "answer": {"v": ["4.09"], "u": "J/g °C"},
     "ms": ["substitution into change in Q = m c change in T (1)", "rearrangement (1)", "correct evaluation to 2 or more s.f. (c = 4.1; allow 4.09...) (1)", "e.g. 3800 = 58 x c x [37 - 21]; c = 3800 / (58 x 16); answer of 3.1, 1.8, 1.1 gets 1 mark for showing rearrangement (3)"],
     "accepted": ["4.09..."],
     "working": ["change in thermal energy = mass × specific heat capacity × change in temperature", "3800 = 58 × specific heat capacity × (37 − 21)", "specific heat capacity = 3800 ÷ (58 × 16)", "specific heat capacity = 4.1 J/g °C, approximately 4 J/g °C"]}],
    lambda s: sf(s["E"] / (58 * 16), 3))
IN["IG-PH-2P-2306-R-Q5bi"] = [{"E": 3600}, {"E": 3800}]

# Specific heat capacity of water from a table of results
add("IG-PH-2P-2311-Q3bi", [
    {"swap": [["| energy transferred to the thermal store of the water in J | 54 000 |", "| energy transferred to the thermal store of the water in J | 52 000 |"]], "answer": {"v": ["4200"], "u": "J/kg °C"},
     "ms": ["Substitution into given formula, e.g. 52 000 = 0.56 $\\times$ c $\\times$ 22 (1)", "Rearrangement, c = 52 000 / (0.56 $\\times$ 22) (1)", "Evaluation: c = 4200 (J/kg $^\\circ$C) (1)"],
     "accepted": ["4221", "any reasonable rounding"],
     "working": ["change in thermal energy = mass × specific heat capacity × change in temperature", "52 000 = 0.56 × specific heat capacity × 22", "specific heat capacity = 52 000 ÷ (0.56 × 22)", "specific heat capacity = 4200 J/kg °C"]},
    {"swap": [["| temperature change of water in $^\\circ$C | 22 |", "| temperature change of water in $^\\circ$C | 21 |"]], "answer": {"v": ["4600"], "u": "J/kg °C"},
     "ms": ["Substitution into given formula, e.g. 54 000 = 0.56 $\\times$ c $\\times$ 21 (1)", "Rearrangement, c = 54 000 / (0.56 $\\times$ 21) (1)", "Evaluation: c = 4600 (J/kg $^\\circ$C) (1)"],
     "accepted": ["4592", "any reasonable rounding"],
     "working": ["change in thermal energy = mass × specific heat capacity × change in temperature", "54 000 = 0.56 × specific heat capacity × 21", "specific heat capacity = 54 000 ÷ (0.56 × 21)", "specific heat capacity = 4600 J/kg °C"]}],
    lambda s: sf(s["E"] / (0.56 * s["dT"]), 2))
IN["IG-PH-2P-2311-Q3bi"] = [{"E": 52000, "dT": 22}, {"E": 54000, "dT": 21}]

# Metal block heated to its melting point: mass (temperatures match the graph, so only the energy changes)
add("IG-PH-2P-2511-Q7b", [
    {"swap": [["block is 440 000 J", "block is 400 000 J"]], "answer": {"v": ["1.1"], "u": "kg"},
     "ms": ["temperature change of 405 degrees (1)", "substitution into $\\Delta Q = mc\\Delta T$ or rearrangement (1)", "correct evaluation: 1.1 kg (1.09) (1)"],
     "accepted": ["any answer that rounds to 1.1 for 3 marks", "POT error scores 2"],
     "working": ["change in temperature = 450 − 45", "change in temperature = 405 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "400 000 = mass × 910 × 405", "mass = 400 000 ÷ (910 × 405)", "mass = 1.1 kg"]},
    {"swap": [["block is 440 000 J", "block is 480 000 J"]], "answer": {"v": ["1.3"], "u": "kg"},
     "ms": ["temperature change of 405 degrees (1)", "substitution into $\\Delta Q = mc\\Delta T$ or rearrangement (1)", "correct evaluation: 1.3 kg (1.30) (1)"],
     "accepted": ["any answer that rounds to 1.3 for 3 marks", "POT error scores 2"],
     "working": ["change in temperature = 450 − 45", "change in temperature = 405 °C", "change in thermal energy = mass × specific heat capacity × change in temperature", "480 000 = mass × 910 × 405", "mass = 480 000 ÷ (910 × 405)", "mass = 1.3 kg"]}],
    lambda s: sf(s["E"] / (910 * 405), 2))
IN["IG-PH-2P-2511-Q7b"] = [{"E": 400000}, {"E": 480000}]

if __name__ == "__main__":
    bad = 0
    for pid, d in V.items():
        for k, ver in enumerate(d["versions"]):
            got = d["_calc"](IN[pid][k]); want = float(ver["answer"]["v"][0])
            if abs(got - want) > abs(want) * 0.005: bad += 1; print("ANSWER", pid, k + 1, got, want)
    out = {pid: {"versions": d["versions"]} for pid, d in V.items()}
    os.makedirs(ROOT + "/data/exam/new-numbers", exist_ok=True)
    json.dump(out, open(ROOT + "/data/exam/new-numbers/matter.json", "w"), ensure_ascii=False, indent=1)
    print(len(out), "parts,", sum(len(d["versions"]) for d in out.values()), "versions,", bad, "answers disagree")
