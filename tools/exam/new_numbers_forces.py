"""New-number versions of released Forces and motion calculations, for "Attempt again" (John, 28 Dec 2026: small changes
to the numbers only, nothing that changes the meaning; only questions that are easy to change).
Each version: swap (applied to the part's own text and the blocks it needs), answer, ms, working.
g = 10 N/kg stays as given, and so do real constants (masses of particles, field strengths of real moons).
Numbers that are only in a picture or graph are never changed. Run tools/exam/check_new_numbers.py after."""
import json, os, math
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
V = {}
def add(pid, ver, calc):
    """calc(inputs) recomputes the answer independently; the check compares it with answer.v[0]."""
    V[pid] = {"versions": ver, "_calc": calc}
def sf(x, n):
    """x to n significant figures."""
    return 0 if x == 0 else round(x, n - 1 - math.floor(math.log10(abs(x))))

# ---------- Paper 1P ----------

# Van braking: resultant force 14 kN (in the diagram, unchanged); change the mass
add("IG-PH-1P-1906-R-Q10bii", [
    {"swap": [["mass of the van is 1900 kg", "mass of the van is 1800 kg"]], "answer": {"v": ["7.8"], "u": "m/s²"},
     "ms": ["substitution AND rearrangement (1)", "evaluation; -1 for POT error (1)", "unit (1), mark independently", "e.g. (a =) (-)14000 / 1800 = (-)7.8"],
     "accepted": ["7.8, 7.77777...", "m s-2 for m/s2"],
     "working": ["force = mass × acceleration", "14 000 = 1800 × acceleration", "acceleration = 14 000 ÷ 1800", "acceleration = 7.8 m/s²"]},
    {"swap": [["mass of the van is 1900 kg", "mass of the van is 2100 kg"]], "answer": {"v": ["6.7"], "u": "m/s²"},
     "ms": ["substitution AND rearrangement (1)", "evaluation; -1 for POT error (1)", "unit (1), mark independently", "e.g. (a =) (-)14000 / 2100 = (-)6.7"],
     "accepted": ["6.7, 6.66666...", "m s-2 for m/s2"],
     "working": ["force = mass × acceleration", "14 000 = 2100 × acceleration", "acceleration = 14 000 ÷ 2100", "acceleration = 6.7 m/s²"]}],
    lambda s: sf(14000 / s["m"], 2))

# Braking distance using the acceleration from (b)(ii) (7.4 m/s², unchanged); change the initial speed
add("IG-PH-1P-1906-R-Q10biii", [
    {"swap": [["initial speed of 18 m/s", "initial speed of 20 m/s"]], "answer": {"v": ["27"], "u": "m"},
     "ms": ["substitution into v^2 = u^2 + 2as (1), no mark for equation alone as given", "rearrangement (1)", "evaluation; -1 if negative sign given with answer (1)",
            "e.g. 0 = 20^2 + (2 x -7.4 x s); (s =) 400 / (2 x 7.4) = 27 (m)", "allow time to stop of 2.7 s for 1 mark"],
     "accepted": ["ecf from (b)(ii)", "answer in range 27.0-27.2"],
     "er_comment": "Using the given formula led to success. A minority found the stopping time 2.7 s then got stuck; average speed 10 m/s also works. Identify v (0) and u (20).",
     "working": ["v² = u² + 2as", "final speed v = 0, as the van comes to rest", "0² = 20² + (2 × −7.4 × s)", "s = 20² ÷ (2 × 7.4)", "s = 27 m"]},
    {"swap": [["initial speed of 18 m/s", "initial speed of 16 m/s"]], "answer": {"v": ["17"], "u": "m"},
     "ms": ["substitution into v^2 = u^2 + 2as (1), no mark for equation alone as given", "rearrangement (1)", "evaluation; -1 if negative sign given with answer (1)",
            "e.g. 0 = 16^2 + (2 x -7.4 x s); (s =) 256 / (2 x 7.4) = 17 (m)", "allow time to stop of 2.2 s for 1 mark"],
     "accepted": ["ecf from (b)(ii)", "answer in range 17.3-17.4"],
     "er_comment": "Using the given formula led to success. A minority found the stopping time 2.2 s then got stuck; average speed 8 m/s also works. Identify v (0) and u (16).",
     "working": ["v² = u² + 2as", "final speed v = 0, as the van comes to rest", "0² = 16² + (2 × −7.4 × s)", "s = 16² ÷ (2 × 7.4)", "s = 17 m"]}],
    lambda s: sf(s["u"] ** 2 / (2 * 7.4), 2))

# Fully loaded van: change the loaded mass
add("IG-PH-1P-1906-R-Q10c", [
    {"swap": [["increases to 2500 kg", "increases to 2600 kg"]], "answer": {"v": ["3.3"], "u": "s"},
     "ms": ["calculation of new acceleration (5.4) (1), -1 if POT error", "substitution into a = (v - u) / t (1)", "rearrangement (1)", "evaluation (1)",
            "full marks for momentum method: recall of F = (mv - mu)/t; substitution; rearrangement; evaluation", "e.g. a = 5.4; 5.4 = 18 / t; t = 18/5.4 = 3.3 (s)"],
     "accepted": ["3.34...", "ecf from acceleration value", "previously calculated acceleration used", "negative ignored"],
     "working": ["force = mass × acceleration", "14 000 = 2600 × acceleration", "acceleration = 14 000 ÷ 2600", "acceleration = 5.38 m/s²",
                 "acceleration = (final velocity − initial velocity) ÷ time", "final velocity = 0, as the van comes to rest", "5.38 = 18 ÷ time", "time = 18 ÷ 5.38", "time = 3.3 s"]},
    {"swap": [["increases to 2500 kg", "increases to 2200 kg"]], "answer": {"v": ["2.8"], "u": "s"},
     "ms": ["calculation of new acceleration (6.4) (1), -1 if POT error", "substitution into a = (v - u) / t (1)", "rearrangement (1)", "evaluation (1)",
            "full marks for momentum method: recall of F = (mv - mu)/t; substitution; rearrangement; evaluation", "e.g. a = 6.4; 6.4 = 18 / t; t = 18/6.4 = 2.8 (s)"],
     "accepted": ["2.83...", "ecf from acceleration value", "previously calculated acceleration used", "negative ignored"],
     "working": ["force = mass × acceleration", "14 000 = 2200 × acceleration", "acceleration = 14 000 ÷ 2200", "acceleration = 6.36 m/s²",
                 "acceleration = (final velocity − initial velocity) ÷ time", "final velocity = 0, as the van comes to rest", "6.36 = 18 ÷ time", "time = 18 ÷ 6.36", "time = 2.8 s"]}],
    lambda s: sf(18 / (14000 / s["m"]), 2))

# Schiaparelli on Mars: g on Mars as given (3.4); change the height
add("IG-PH-1P-1906-Q8b", [
    {"swap": [["height of 2.0 m", "height of 2.5 m"]], "answer": {"v": ["4.1"], "u": "m/s"},
     "ms": ["attempted use of v^2 = u^2 + 2as (1)", "correct substitution: v^2 = 0.45^2 + (2 x 3.4 x 2.5) (1)", "rearrangement / evaluation of v^2 = 17.2 (1)", "evaluation of v = 4.1 m/s (1)"],
     "accepted": ["4.15, 4.147...", "GPE lost = KE gained approach"],
     "working": ["v² = u² + 2as", "v² = 0.45² + (2 × 3.4 × 2.5)", "v² = 17.2", "v = √17.2", "v = 4.1 m/s"]},
    {"swap": [["height of 2.0 m", "height of 1.5 m"]], "answer": {"v": ["3.2"], "u": "m/s"},
     "ms": ["attempted use of v^2 = u^2 + 2as (1)", "correct substitution: v^2 = 0.45^2 + (2 x 3.4 x 1.5) (1)", "rearrangement / evaluation of v^2 = 10.4 (1)", "evaluation of v = 3.2 m/s (1)"],
     "accepted": ["3.23, 3.225...", "GPE lost = KE gained approach"],
     "working": ["v² = u² + 2as", "v² = 0.45² + (2 × 3.4 × 1.5)", "v² = 10.4", "v = √10.4", "v = 3.2 m/s"]}],
    lambda s: sf(math.sqrt(0.45 ** 2 + 2 * 3.4 * s["h"]), 2))

# Table tennis ball dropped from rest: show that
add("IG-PH-1P-2001-R-Q5a", [
    {"swap": [["falls 13 m", "falls 15 m"], ["about 16 m/s", "about 17 m/s"]], "answer": {"v": ["17.3"], "u": "m/s"},
     "ms": ["substitution into given equation v^2 = u^2 + (2 x a x s); accept mgh = 1/2 mv^2 (1)", "evaluation of v^2: 0 + 2 x 10 x 15 = 300 (1)",
            "evaluation of v to 3 sf or more: 17.3 m/s; accept g = 9.8(1) giving 17.1, 17.15 (1)"],
     "accepted": ["mgh = 1/2 mv^2", "g = 9.8(1) m/s2 giving 17.1 or 17.15"],
     "er_comment": "Most were successful using the supplied formula. Responses assuming average speed 17 m/s, or finding g rather than assuming 10 m/s2, scored zero.",
     "working": ["v² = u² + 2as", "initial speed u = 0, as the ball is dropped from rest", "v² = 0² + (2 × 10 × 15)", "v² = 300", "v = √300", "v = 17.3 m/s"]},
    {"swap": [["falls 13 m", "falls 11 m"], ["about 16 m/s", "about 15 m/s"]], "answer": {"v": ["14.8"], "u": "m/s"},
     "ms": ["substitution into given equation v^2 = u^2 + (2 x a x s); accept mgh = 1/2 mv^2 (1)", "evaluation of v^2: 0 + 2 x 10 x 11 = 220 (1)",
            "evaluation of v to 3 sf or more: 14.8 m/s; accept g = 9.8(1) giving 14.7, 14.69 (1)"],
     "accepted": ["mgh = 1/2 mv^2", "g = 9.8(1) m/s2 giving 14.7 or 14.69"],
     "er_comment": "Most were successful using the supplied formula. Responses assuming average speed 15 m/s, or finding g rather than assuming 10 m/s2, scored zero.",
     "working": ["v² = u² + 2as", "initial speed u = 0, as the ball is dropped from rest", "v² = 0² + (2 × 10 × 11)", "v² = 220", "v = √220", "v = 14.8 m/s"]}],
    lambda s: sf(math.sqrt(20 * s["h"]), 3))

# Wire: mass in the shared stem, so (b)(i) and (b)(ii) change together (version 1: 7.5 g, version 2: 5.5 g)
add("IG-PH-1P-2001-R-Q12bi", [
    {"swap": [["mass of 6.5 g", "mass of 7.5 g"]], "answer": {"v": ["75"], "u": "mN"},
     "ms": ["substitution into W = mg: 0.0075 x 10; ignore POT for this mark (1)", "evaluation: W = 75 mN; accept g = 9.8(1) giving 73.5 or 73.6 mN (1)"],
     "accepted": ["73.5 mN", "73.6 mN"],
     "working": ["weight = mass × gravitational field strength", "weight = 0.0075 × 10", "weight = 0.075 N", "weight = 75 mN"]},
    {"swap": [["mass of 6.5 g", "mass of 5.5 g"]], "answer": {"v": ["55"], "u": "mN"},
     "ms": ["substitution into W = mg: 0.0055 x 10; ignore POT for this mark (1)", "evaluation: W = 55 mN; accept g = 9.8(1) giving 53.9 or 54.0 mN (1)"],
     "accepted": ["53.9 mN", "54.0 mN"],
     "working": ["weight = mass × gravitational field strength", "weight = 0.0055 × 10", "weight = 0.055 N", "weight = 55 mN"]}],
    lambda s: s["m"] * 10)
add("IG-PH-1P-2001-R-Q12bii", [
    {"swap": [["mass of 6.5 g", "mass of 7.5 g"]], "answer": {"v": ["5.5"], "u": "m/s²"},
     "ms": ["resultant force is difference between weight and magnetic force (1)", "resultant force = 41 mN; allow ecf from (b)(i) (1)", "substitution in F = ma (1)", "re-arrangement (1)",
            "evaluation: 41 x 10^-3 = 7.5 x 10^-3 x a, a = 5.5 m/s2; allow 5.46(7); g = 9.81 gives 5.28; POT error 1 mark penalty (1)", "4.5(3) scores 3 max (no evidence of resultant idea)"],
     "accepted": ["5.46(7) m/s2", "5.28 m/s2 if g = 9.81"],
     "working": ["resultant force = 75 − 34", "resultant force = 41 mN = 0.041 N", "force = mass × acceleration", "0.041 = 0.0075 × acceleration", "acceleration = 0.041 ÷ 0.0075", "acceleration = 5.5 m/s²"]},
    {"swap": [["mass of 6.5 g", "mass of 5.5 g"]], "answer": {"v": ["3.8"], "u": "m/s²"},
     "ms": ["resultant force is difference between weight and magnetic force (1)", "resultant force = 21 mN; allow ecf from (b)(i) (1)", "substitution in F = ma (1)", "re-arrangement (1)",
            "evaluation: 21 x 10^-3 = 5.5 x 10^-3 x a, a = 3.8 m/s2; allow 3.81(8); g = 9.81 gives 3.63; POT error 1 mark penalty (1)", "6.1(8) scores 3 max (no evidence of resultant idea)"],
     "accepted": ["3.81(8) m/s2", "3.63 m/s2 if g = 9.81"],
     "working": ["resultant force = 55 − 34", "resultant force = 21 mN = 0.021 N", "force = mass × acceleration", "0.021 = 0.0055 × acceleration", "acceleration = 0.021 ÷ 0.0055", "acceleration = 3.8 m/s²"]}],
    lambda s: sf((s["m"] * 10 - 34) / s["m"], 2))

# Mass of the student from her weight
add("IG-PH-1P-2001-Q4aii", [
    {"swap": [["weight of the student is 520 N", "weight of the student is 540 N"]], "answer": {"v": ["54"], "u": "kg"},
     "ms": ["substitution or rearrangement, e.g. 540 = mass × 10 or mass = W / g (1)", "evaluation, (mass =) 54 (kg) (1)"], "accepted": ["g = 9.8, 9.81", "55.1, 55.0, 55"],
     "working": ["weight = mass × gravitational field strength", "540 = mass × 10", "mass = 540 ÷ 10", "mass = 54 kg"]},
    {"swap": [["weight of the student is 520 N", "weight of the student is 480 N"]], "answer": {"v": ["48"], "u": "kg"},
     "ms": ["substitution or rearrangement, e.g. 480 = mass × 10 or mass = W / g (1)", "evaluation, (mass =) 48 (kg) (1)"], "accepted": ["g = 9.8, 9.81", "49.0, 48.9, 49"],
     "working": ["weight = mass × gravitational field strength", "480 = mass × 10", "mass = 480 ÷ 10", "mass = 48 kg"]}],
    lambda s: s["W"] / 10)

# Car accelerating from 26 m/s to 35 m/s
add("IG-PH-1P-2001-Q8aii", [
    {"swap": [["initial velocity of 26 m/s", "initial velocity of 23 m/s"]], "answer": {"v": ["10"], "u": "s"},
     "ms": ["substitution, e.g. 1.2 = (35 - 23) / t (1)", "rearrangement, e.g. t = 12 / 1.2 (1)", "evaluation, (t =) 10 (s) (1)"],
     "working": ["acceleration = change in velocity ÷ time taken", "1.2 = (35 − 23) ÷ time", "time = 12 ÷ 1.2", "time = 10 s"]},
    {"swap": [["$1.2\\ \\text{m/s}^2$", "$1.5\\ \\text{m/s}^2$"]], "answer": {"v": ["6.0"], "u": "s"},
     "ms": ["substitution, e.g. 1.5 = (35 - 26) / t (1)", "rearrangement, e.g. t = 9 / 1.5 (1)", "evaluation, (t =) 6.0 (s) (1)"],
     "working": ["acceleration = change in velocity ÷ time taken", "1.5 = (35 − 26) ÷ time", "time = 9 ÷ 1.5", "time = 6.0 s"]}],
    lambda s: (35 - s["u"]) / s["a"])

# Speed of sound from a meteor explosion (kept to a realistic 330-340 m/s)
add("IG-PH-1P-2011-R-Q3aii", [
    {"swap": [["5.6 s later", "5.5 s later"]], "answer": {"v": ["340"], "u": "m/s"},
     "ms": ["substitution: speed = 1860 / 5.5 (1)", "evaluation: 340 (m/s) (1)"], "accepted": ["338.18... (m/s)"],
     "working": ["speed = distance ÷ time", "speed = 1860 ÷ 5.5", "speed = 338 m/s", "speed = 340 m/s"]},
    {"swap": [["1860 m away", "1900 m away"]], "answer": {"v": ["340"], "u": "m/s"},
     "ms": ["substitution: speed = 1900 / 5.6 (1)", "evaluation: 340 (m/s) (1)"], "accepted": ["339.28... (m/s)"],
     "working": ["speed = distance ÷ time", "speed = 1900 ÷ 5.6", "speed = 339 m/s", "speed = 340 m/s"]}],
    lambda s: sf(s["d"] / s["t"], 2))

# Io: g on Io as given (1.8); change the height of the jet
add("IG-PH-1P-2011-Q7a", [
    {"swap": [["maximum height of 92 km", "maximum height of 85 km"]], "answer": {"v": ["550"], "u": "m/s"},
     "ms": ["substitution into v^2 = u^2 + 2as (1)", "rearrangement (1)", "evaluation (1)", "e.g. 0^2 = u^2 + (2 x -1.8 x 85 000); u = sqrt(3.6 x 85000); initial speed = 550 m/s"],
     "accepted": ["answers in terms of conservation of energy for full marks", "553.(172...) m/s", "ignore units", "condone poor handling of minus signs", "306 000 gains 2 marks",
                  "power-of-ten error on distance gives 17.5 m/s for 2 marks"],
     "working": ["v² = u² + 2as", "final speed v = 0, at the maximum height", "0² = u² + (2 × −1.8 × 85 000)", "u² = 2 × 1.8 × 85 000", "u = √306 000", "u = 550 m/s"]},
    {"swap": [["maximum height of 92 km", "maximum height of 110 km"]], "answer": {"v": ["630"], "u": "m/s"},
     "ms": ["substitution into v^2 = u^2 + 2as (1)", "rearrangement (1)", "evaluation (1)", "e.g. 0^2 = u^2 + (2 x -1.8 x 110 000); u = sqrt(3.6 x 110000); initial speed = 630 m/s"],
     "accepted": ["answers in terms of conservation of energy for full marks", "629.(285...) m/s", "ignore units", "condone poor handling of minus signs", "396 000 gains 2 marks",
                  "power-of-ten error on distance gives 19.9 m/s for 2 marks"],
     "working": ["v² = u² + 2as", "final speed v = 0, at the maximum height", "0² = u² + (2 × −1.8 × 110 000)", "u² = 2 × 1.8 × 110 000", "u = √396 000", "u = 630 m/s"]}],
    lambda s: sf(math.sqrt(3.6 * s["h"]), 2))

# Toy car: acceleration 86 m/s² from (b)(i) (graph, unchanged); change the mass
add("IG-PH-1P-2101-R-Q5biii", [
    {"swap": [["mass of 0.13 kg", "mass of 0.15 kg"]], "answer": {"v": ["13"], "u": "N"},
     "ms": ["substitution (1)", "evaluation (1)", "e.g. F = 0.15 x 86 = 13 N"], "accepted": ["12.9", "ECF from (i)", "ignore sign"],
     "working": ["force = mass × acceleration", "force = 0.15 × 86", "force = 12.9 N", "force = 13 N"]},
    {"swap": [["mass of 0.13 kg", "mass of 0.12 kg"]], "answer": {"v": ["10"], "u": "N"},
     "ms": ["substitution (1)", "evaluation (1)", "e.g. F = 0.12 x 86 = 10 N"], "accepted": ["10.32", "10.3", "ECF from (i)", "ignore sign"],
     "working": ["force = mass × acceleration", "force = 0.12 × 86", "force = 10.32 N", "force = 10 N"]}],
    lambda s: sf(s["m"] * 86, 2))

# Speed camera: photographs 0.25 s apart (stem, shared); change the distance
add("IG-PH-1P-2101-Q2aii", [
    {"swap": [["distance of 6.5 m", "distance of 7.0 m"]], "answer": {"v": ["28"], "u": "m/s"},
     "ms": ["substitution: speed = 7.0 / 0.25 (1)", "evaluation: speed = 28 (m/s) (1)"],
     "er_comment": "The first calculation generally yielded the correct answer of 28 m/s. Very few students got the algebra incorrect.",
     "working": ["average speed = distance moved ÷ time taken", "average speed = 7.0 ÷ 0.25", "average speed = 28 m/s"]},
    {"swap": [["distance of 6.5 m", "distance of 5.5 m"]], "answer": {"v": ["22"], "u": "m/s"},
     "ms": ["substitution: speed = 5.5 / 0.25 (1)", "evaluation: speed = 22 (m/s) (1)"],
     "er_comment": "The first calculation generally yielded the correct answer of 22 m/s. Very few students got the algebra incorrect.",
     "working": ["average speed = distance moved ÷ time taken", "average speed = 5.5 ÷ 0.25", "average speed = 22 m/s"]}],
    lambda s: s["d"] / 0.25)

# Iron ball lifted by a magnet
add("IG-PH-1P-2101-Q7biv", [
    {"swap": [["resultant force acting on the iron ball is 124 mN", "resultant force acting on the iron ball is 128 mN"]], "answer": {"v": ["0.0037"], "u": "kg"},
     "ms": ["calculation of weight: 165 - 128 = 37 mN (1)", "dimensionally correct substitution into weight formula: 0.037 = mass × 10 (1)", "rearrangement: mass = 0.037 / 10 (1)", "evaluation: mass = 0.0037 kg (1)"],
     "accepted": ["g = 9.8, 9.81", "ECF if incorrect weight or 165, 128, 293 used as weight", "-1 for POT error provided 10 N/kg used"],
     "working": ["weight = 165 − 128", "weight = 37 mN = 0.037 N", "weight = mass × gravitational field strength", "0.037 = mass × 10", "mass = 0.037 ÷ 10", "mass = 0.0037 kg"]},
    {"swap": [["magnetic force is 165 mN", "magnetic force is 170 mN"]], "answer": {"v": ["0.0046"], "u": "kg"},
     "ms": ["calculation of weight: 170 - 124 = 46 mN (1)", "dimensionally correct substitution into weight formula: 0.046 = mass × 10 (1)", "rearrangement: mass = 0.046 / 10 (1)", "evaluation: mass = 0.0046 kg (1)"],
     "accepted": ["g = 9.8, 9.81", "ECF if incorrect weight or 170, 124, 294 used as weight", "-1 for POT error provided 10 N/kg used"],
     "working": ["weight = 170 − 124", "weight = 46 mN = 0.046 N", "weight = mass × gravitational field strength", "0.046 = mass × 10", "mass = 0.046 ÷ 10", "mass = 0.0046 kg"]}],
    lambda s: (s["Fm"] - s["R"]) / 1000 / 10)

# Whale falling from rest (heights where g = 9.8 rounds to the same 2 s.f. answer, as in the original)
add("IG-PH-1P-2106-Q9a", [
    {"swap": [["falls 2.2 m", "falls 2.0 m"]], "answer": {"v": ["6.3"], "u": "m/s"},
     "ms": ["use of v2 = u2 + 2as (1)", "substitution, e.g. v2 = (0) + 2 x 10 x 2.0 (1)", "rearrangement, v = sqrt(40) (1)", "evaluation, (v =) 6.3 (m/s) (1)", "final answer of 40 (m/s) is 2 marks only; 6.2 scores 3 marks only"],
     "accepted": ["g = 9.8, 9.81", "alternative method using mgh = 1/2 mv2", "6.32..., 6.26... (m/s)"],
     "working": ["v² = u² + 2as", "initial velocity u = 0, at the top of the jump", "v² = 0² + (2 × 10 × 2.0)", "v² = 40", "v = √40", "v = 6.3 m/s"]},
    {"swap": [["falls 2.2 m", "falls 2.7 m"]], "answer": {"v": ["7.3"], "u": "m/s"},
     "ms": ["use of v2 = u2 + 2as (1)", "substitution, e.g. v2 = (0) + 2 x 10 x 2.7 (1)", "rearrangement, v = sqrt(54) (1)", "evaluation, (v =) 7.3 (m/s) (1)", "final answer of 54 (m/s) is 2 marks only; 7.2 scores 3 marks only"],
     "accepted": ["g = 9.8, 9.81", "alternative method using mgh = 1/2 mv2", "7.34..., 7.27... (m/s)"],
     "working": ["v² = u² + 2as", "initial velocity u = 0, at the top of the jump", "v² = 0² + (2 × 10 × 2.7)", "v² = 54", "v = √54", "v = 7.3 m/s"]}],
    lambda s: sf(math.sqrt(20 * s["h"]), 2))

# Whale slowing in the water
add("IG-PH-1P-2106-Q9bii", [
    {"swap": [["whale is 18 000 N", "whale is 20 000 N"]], "answer": {"v": ["4.9"], "u": "m/s²"},
     "ms": ["substitution into F = ma, e.g. 20 000 = 4100 x a (1)", "rearrangement, a = 20 000 / 4100 (1)", "evaluation, (a =) 4.9 (m/s2) (1)", "-1 for POT error"], "accepted": ["4.87... (m/s2)"],
     "working": ["force = mass × acceleration", "20 000 = 4100 × acceleration", "acceleration = 20 000 ÷ 4100", "acceleration = 4.9 m/s²"]},
    {"swap": [["whale is 18 000 N", "whale is 16 000 N"]], "answer": {"v": ["3.9"], "u": "m/s²"},
     "ms": ["substitution into F = ma, e.g. 16 000 = 4100 x a (1)", "rearrangement, a = 16 000 / 4100 (1)", "evaluation, (a =) 3.9 (m/s2) (1)", "-1 for POT error"], "accepted": ["3.90... (m/s2)"],
     "working": ["force = mass × acceleration", "16 000 = 4100 × acceleration", "acceleration = 16 000 ÷ 4100", "acceleration = 3.9 m/s²"]}],
    lambda s: sf(s["F"] / 4100, 2))

# Weight of the mass on piston X (the mass is in this part's own stem only)
add("IG-PH-1P-2106-Q10bi", [
    {"swap": [["A 24 kg mass", "A 30 kg mass"], ["weight of the 24 kg mass", "weight of the 30 kg mass"]], "answer": {"v": ["300"], "u": "N"},
     "ms": ["substitution into W = m x g, e.g. 30 x 10 (1)", "evaluation, (W =) 300 (1)", "correct unit: newtons / N (1), marked independently"], "accepted": ["g = 9.8, 9.81 giving 294, 294.3"],
     "working": ["weight = mass × gravitational field strength", "weight = 30 × 10", "weight = 300 N"]},
    {"swap": [["A 24 kg mass", "A 18 kg mass"], ["weight of the 24 kg mass", "weight of the 18 kg mass"]], "answer": {"v": ["180"], "u": "N"},
     "ms": ["substitution into W = m x g, e.g. 18 x 10 (1)", "evaluation, (W =) 180 (1)", "correct unit: newtons / N (1), marked independently"], "accepted": ["g = 9.8, 9.81 giving 176.4, 176.58"],
     "working": ["weight = mass × gravitational field strength", "weight = 18 × 10", "weight = 180 N"]}],
    lambda s: s["m"] * 10)

# Callisto and the Moon: field strengths as given; change the weight on the Moon
add("IG-PH-1P-2111-Q8cii", [
    {"swap": [["weight of 59 N", "weight of 67 N"]], "answer": {"v": ["50"], "u": "N"},
     "ms": ["use of weight = mass $\\times$ g seen anywhere (1)", "setting up ratio OR evaluation of mass of object (m = 42 kg) (1)", "evaluation of weight on Callisto: 50 (N) (1)", "answer of 89 gets 2 marks"],
     "accepted": ["50.3", "50.25"],
     "working": ["weight = mass × gravitational field strength", "67 = mass × 1.6", "mass = 67 ÷ 1.6", "mass = 41.9 kg", "weight on Callisto = 41.9 × 1.2", "weight on Callisto = 50 N"]},
    {"swap": [["weight of 59 N", "weight of 51 N"]], "answer": {"v": ["38"], "u": "N"},
     "ms": ["use of weight = mass $\\times$ g seen anywhere (1)", "setting up ratio OR evaluation of mass of object (m = 32 kg) (1)", "evaluation of weight on Callisto: 38 (N) (1)", "answer of 68 gets 2 marks"],
     "accepted": ["38.3", "38.25"],
     "working": ["weight = mass × gravitational field strength", "51 = mass × 1.6", "mass = 51 ÷ 1.6", "mass = 31.9 kg", "weight on Callisto = 31.9 × 1.2", "weight on Callisto = 38 N"]}],
    lambda s: sf(s["W"] / 1.6 * 1.2, 2))

# Thinking distance during the reaction time
add("IG-PH-1P-2201-Q5aii", [
    {"swap": [["0.14 seconds", "0.16 seconds"]], "answer": {"v": ["3.4"], "u": "m"},
     "ms": ["substitution OR rearrangement: $21 = \\text{distance}/0.16$ OR $s = v \\times t$ (1)", "evaluation: 3.4 m (1)"], "accepted": ["3", "3.36"],
     "working": ["average speed = distance ÷ time", "21 = distance ÷ 0.16", "distance = 21 × 0.16", "distance = 3.4 m"]},
    {"swap": [["0.14 seconds", "0.18 seconds"]], "answer": {"v": ["3.8"], "u": "m"},
     "ms": ["substitution OR rearrangement: $21 = \\text{distance}/0.18$ OR $s = v \\times t$ (1)", "evaluation: 3.8 m (1)"], "accepted": ["4", "3.78"],
     "working": ["average speed = distance ÷ time", "21 = distance ÷ 0.18", "distance = 21 × 0.18", "distance = 3.8 m"]}],
    lambda s: sf(21 * s["t"], 2))

# Braking: change the braking force
add("IG-PH-1P-2201-Q5bii", [
    {"swap": [["braking force of 7600 N", "braking force of 8200 N"]], "answer": {"v": ["6.8"], "u": "m/s²"},
     "ms": ["substitution OR rearrangement: $8200 = 1200 \\times a$ OR $a = F/m$ (1)", "evaluation: (−)6.8 m/s² (1)"], "accepted": ["6.83..."],
     "working": ["force = mass × acceleration", "8200 = 1200 × acceleration", "acceleration = 8200 ÷ 1200", "acceleration = 6.8 m/s²"]},
    {"swap": [["braking force of 7600 N", "braking force of 7000 N"]], "answer": {"v": ["5.8"], "u": "m/s²"},
     "ms": ["substitution OR rearrangement: $7000 = 1200 \\times a$ OR $a = F/m$ (1)", "evaluation: (−)5.8 m/s² (1)"], "accepted": ["5.83..."],
     "working": ["force = mass × acceleration", "7000 = 1200 × acceleration", "acceleration = 7000 ÷ 1200", "acceleration = 5.8 m/s²"]}],
    lambda s: sf(s["F"] / 1200, 2))

# Braking distance with the acceleration from (b)(ii) (6.3 m/s², unchanged); change the speed
add("IG-PH-1P-2201-Q5biii", [
    {"swap": [["from 21 m / s to", "from 18 m / s to"]], "answer": {"v": ["26"], "u": "m"},
     "ms": ["substitution into $v^2 = u^2 + 2as$ (1)", "rearrangement (1)", "evaluation: 26 m (1)", "ecf answer from (ii)"], "accepted": ["25.6..."],
     "working": ["v² = u² + 2as", "final speed v = 0, as the car stops", "0² = 18² + (2 × −6.3 × s)", "s = 18² ÷ (2 × 6.3)", "s = 26 m"]},
    {"swap": [["from 21 m / s to", "from 23 m / s to"]], "answer": {"v": ["42"], "u": "m"},
     "ms": ["substitution into $v^2 = u^2 + 2as$ (1)", "rearrangement (1)", "evaluation: 42 m (1)", "ecf answer from (ii)"], "accepted": ["41.8..."],
     "working": ["v² = u² + 2as", "final speed v = 0, as the car stops", "0² = 23² + (2 × −6.3 × s)", "s = 23² ÷ (2 × 6.3)", "s = 42 m"]}],
    lambda s: sf(s["u"] ** 2 / (2 * 7600 / 1200), 2))

# Parachutist falling from rest, no air resistance
add("IG-PH-1P-2206-R-Q12a", [
    {"swap": [["distance of 1300 m", "distance of 1500 m"]], "answer": {"v": ["170"], "u": "m/s"},
     "ms": ["use of u = 0 m/s (1)", "correct substitution into v^2 = u^2 + 2aS (1)", "correct evaluation of v^2 (30000) (1)", "correct evaluation of v: 170 m/s (173.2) (1)"],
     "accepted": ["loss of GPE = gain in KE", "171.6, 171.5", "29430, 29400 for v^2"],
     "working": ["v² = u² + 2as", "initial speed u = 0, as the parachutist starts at rest", "v² = 0² + (2 × 10 × 1500)", "v² = 30 000", "v = √30 000", "v = 170 m/s"]},
    {"swap": [["distance of 1300 m", "distance of 1100 m"]], "answer": {"v": ["150"], "u": "m/s"},
     "ms": ["use of u = 0 m/s (1)", "correct substitution into v^2 = u^2 + 2aS (1)", "correct evaluation of v^2 (22000) (1)", "correct evaluation of v: 150 m/s (148.3) (1)"],
     "accepted": ["loss of GPE = gain in KE", "146.9, 146.8", "21582, 21560 for v^2"],
     "working": ["v² = u² + 2as", "initial speed u = 0, as the parachutist starts at rest", "v² = 0² + (2 × 10 × 1100)", "v² = 22 000", "v = √22 000", "v = 150 m/s"]}],
    lambda s: sf(math.sqrt(20 * s["h"]), 2))

# Drop ride released from rest
add("IG-PH-1P-2206-Q10a", [
    {"swap": [["fallen 18 m", "fallen 16 m"]], "answer": {"v": ["18"], "u": "m/s"},
     "ms": ["substitution into v^2 = u^2 + 2as (or mgh = 1/2 mv^2): v^2 = 0 + (2 × 10 × 16) (1)", "rearrangement: v = √320 (1)", "evaluation: 18 (m/s) (1)"],
     "accepted": ["g = 9.8 or 9.81", "17.7, 17.70..., 17.71..., 17.88... (m/s)", "alternative GPE lost = KE gained method"],
     "working": ["v² = u² + 2as", "initial speed u = 0, as the car is released from rest", "v² = 0² + (2 × 10 × 16)", "v² = 320", "v = √320", "v = 18 m/s"]},
    {"swap": [["fallen 18 m", "fallen 22 m"]], "answer": {"v": ["21"], "u": "m/s"},
     "ms": ["substitution into v^2 = u^2 + 2as (or mgh = 1/2 mv^2): v^2 = 0 + (2 × 10 × 22) (1)", "rearrangement: v = √440 (1)", "evaluation: 21 (m/s) (1)"],
     "accepted": ["g = 9.8 or 9.81", "20.8, 20.76..., 20.77..., 20.97... (m/s)", "alternative GPE lost = KE gained method"],
     "working": ["v² = u² + 2as", "initial speed u = 0, as the car is released from rest", "v² = 0² + (2 × 10 × 22)", "v² = 440", "v = √440", "v = 21 m/s"]}],
    lambda s: sf(math.sqrt(20 * s["h"]), 2))

# Firework: resultant force 26.4 N from (a)(i) (diagram, unchanged); change the mass
add("IG-PH-1P-2301-R-Q10aiii", [
    {"swap": [["firework is 160 g", "firework is 150 g"]], "answer": {"v": ["176"], "u": "m/s²"},
     "ms": ["conversion of 150 g to 0.15 kg (1)", "rearrangement or substitution (1) (allow ECF for incorrect resultant force)", "correct evaluation: 176 m/s2; condone rounding to 180 (1)", "e.g. a = 26.4 / 0.15 = 176"],
     "accepted": ["180 m/s2"],
     "working": ["force = mass × acceleration", "26.4 = 0.15 × acceleration", "acceleration = 26.4 ÷ 0.15", "acceleration = 176 m/s²"]},
    {"swap": [["firework is 160 g", "firework is 200 g"]], "answer": {"v": ["132"], "u": "m/s²"},
     "ms": ["conversion of 200 g to 0.20 kg (1)", "rearrangement or substitution (1) (allow ECF for incorrect resultant force)", "correct evaluation: 132 m/s2; condone rounding to 130 (1)", "e.g. a = 26.4 / 0.20 = 132"],
     "accepted": ["130 m/s2"],
     "working": ["force = mass × acceleration", "26.4 = 0.20 × acceleration", "acceleration = 26.4 ÷ 0.20", "acceleration = 132 m/s²"]}],
    lambda s: 26.4 / s["m"])

# Racing car: still "approximately 50 m/s²", so (a)(ii) stays consistent
add("IG-PH-1P-2306-R-Q9ai", [
    {"swap": [["racing car is 830 kg", "racing car is 850 kg"]], "answer": {"v": ["48.2"], "u": "m/s²"},
     "ms": ["recall of (unbalanced) force = mass x acceleration (allow symbols; can be implied from valid substitution) (1)", "substitution and rearrangement, a = 41000 / 850 (1)",
            "evaluation to 2 sf or more: 48 m/s^2 (allow 48.23...) (1)"], "accepted": ["48.23..."],
     "working": ["force = mass × acceleration", "41 000 = 850 × acceleration", "acceleration = 41 000 ÷ 850", "acceleration = 48.2 m/s²"]},
    {"swap": [["braking force is 41 000 N", "braking force is 43 000 N"]], "answer": {"v": ["51.8"], "u": "m/s²"},
     "ms": ["recall of (unbalanced) force = mass x acceleration (allow symbols; can be implied from valid substitution) (1)", "substitution and rearrangement, a = 43000 / 830 (1)",
            "evaluation to 2 sf or more: 52 m/s^2 (allow 51.80...) (1)"], "accepted": ["51.80..."],
     "working": ["force = mass × acceleration", "43 000 = 830 × acceleration", "acceleration = 43 000 ÷ 830", "acceleration = 51.8 m/s²"]}],
    lambda s: s["F"] / s["m"])

# Racing car slowing at 50 m/s² (from (a)(i)); change the final speed
add("IG-PH-1P-2306-R-Q9aii", [
    {"swap": [["to 26 m/s", "to 22 m/s"]], "answer": {"v": ["47"], "u": "m"},
     "ms": ["substitution into $v^2 = u^2 + 2as$ (allow ecf from (i)) (1)", "rearrangement, distance = (5184 - 484) / 100 (1)", "evaluation: 47 m (expect 47-48; accept 48 if unqualified) (1)", "reject 72 - 22 = 50 (wrong physics)"],
     "accepted": ["48 if unqualified", "ecf from (i)"],
     "working": ["v² = u² + 2as", "22² = 72² + (2 × −50 × s)", "s = (72² − 22²) ÷ (2 × 50)", "s = 4700 ÷ 100", "s = 47 m"]},
    {"swap": [["to 26 m/s", "to 30 m/s"]], "answer": {"v": ["43"], "u": "m"},
     "ms": ["substitution into $v^2 = u^2 + 2as$ (allow ecf from (i)) (1)", "rearrangement, distance = (5184 - 900) / 100 (1)", "evaluation: 43 m (expect 43; accept 43 if unqualified) (1)", "reject 72 - 30 = 42 (wrong physics)"],
     "accepted": ["43 if unqualified", "ecf from (i)"],
     "working": ["v² = u² + 2as", "30² = 72² + (2 × −50 × s)", "s = (72² − 30²) ÷ (2 × 50)", "s = 4284 ÷ 100", "s = 43 m"]}],
    lambda s: sf((72 ** 2 - s["v"] ** 2) / 100, 2))

# Rubber band fired upwards, height to 2 s.f. (both new answers round up, as the original did)
add("IG-PH-1P-2406-R-Q9ci", [
    {"swap": [["initial speed of 13 m/s", "initial speed of 16 m/s"]], "answer": {"v": ["13"], "u": "m"},
     "ms": ["substitution into given equation v^2 = u^2 + 2as, e.g. 0^2 = 16^2 + (2 x -10 x s) (ignore sign; accept mgh = 1/2 mv^2) (1)", "re-arrangement e.g. height = 256 / 20 (1)",
            "evaluation: height = 12.8 m (1)", "answer to 2 sig figs: 13 m (independent mark) (1)"],
     "accepted": ["mgh = 1/2 m v^2"],
     "er_comment": "This calculation can prove challenging. Common errors: changing the final speed from 0 to 16, and subtracting 20 from 256. A clear substitution helps.",
     "working": ["v² = u² + 2as", "final speed v = 0, at the maximum height", "0² = 16² + (2 × −10 × s)", "s = 16² ÷ 20", "s = 12.8 m", "maximum height = 13 m (2 s.f.)"]},
    {"swap": [["initial speed of 13 m/s", "initial speed of 14.5 m/s"]], "answer": {"v": ["11"], "u": "m"},
     "ms": ["substitution into given equation v^2 = u^2 + 2as, e.g. 0^2 = 14.5^2 + (2 x -10 x s) (ignore sign; accept mgh = 1/2 mv^2) (1)", "re-arrangement e.g. height = 210.25 / 20 (1)",
            "evaluation: height = 10.5 m (1)", "answer to 2 sig figs: 11 m (independent mark) (1)"],
     "accepted": ["mgh = 1/2 m v^2"],
     "er_comment": "This calculation can prove challenging. Common errors: changing the final speed from 0 to 14.5, and subtracting 20 from 210.25. A clear substitution helps.",
     "working": ["v² = u² + 2as", "final speed v = 0, at the maximum height", "0² = 14.5² + (2 × −10 × s)", "s = 14.5² ÷ 20", "s = 10.5 m", "maximum height = 11 m (2 s.f.)"]}],
    lambda s: sf(s["u"] ** 2 / 20, 2))

# Weight of the load
add("IG-PH-1P-2406-Q10a", [
    {"swap": [["mass of 250 g", "mass of 300 g"]], "answer": {"v": ["3.0"], "u": "N"},
     "ms": ["substitution into formula (1)", "evaluation: 3.0 N (1)", "e.g. weight = 300 (/1000) x 10", "-1 for clear POT error in units of mass"], "accepted": ["g = 9.8 or 9.81", "2.94, 2.943 N"],
     "working": ["weight = mass × gravitational field strength", "weight = 0.300 × 10", "weight = 3.0 N"]},
    {"swap": [["mass of 250 g", "mass of 150 g"]], "answer": {"v": ["1.5"], "u": "N"},
     "ms": ["substitution into formula (1)", "evaluation: 1.5 N (1)", "e.g. weight = 150 (/1000) x 10", "-1 for clear POT error in units of mass"], "accepted": ["g = 9.8 or 9.81", "1.47, 1.4715 N"],
     "working": ["weight = mass × gravitational field strength", "weight = 0.150 × 10", "weight = 1.5 N"]}],
    lambda s: s["m"] / 1000 * 10)

# Stopping distance = thinking + braking
add("IG-PH-1P-2506-R-Q1bi", [
    {"swap": [["thinking distance of the driver is 7 m", "thinking distance of the driver is 9 m"]], "answer": {"v": ["29"], "u": "m"},
     "ms": ["stopping distance = 9 + 20 = 29 (m) (1)"],
     "working": ["stopping distance = thinking distance + braking distance", "stopping distance = 9 + 20", "stopping distance = 29 m"]},
    {"swap": [["braking distance of the truck is 20 m", "braking distance of the truck is 24 m"]], "answer": {"v": ["31"], "u": "m"},
     "ms": ["stopping distance = 7 + 24 = 31 (m) (1)"],
     "working": ["stopping distance = thinking distance + braking distance", "stopping distance = 7 + 24", "stopping distance = 31 m"]}],
    lambda s: s["t"] + s["b"])

# Rocket: table typed out in the stem, shared by (a) and (b), so they change together (version 1: 11 m/s², version 2: 15 m/s²)
add("IG-PH-1P-2506-R-Q6a", [
    {"swap": [["| Acceleration | 13 m/s$^2$ |", "| Acceleration | 11 m/s$^2$ |"]], "answer": {"v": ["55"], "u": "m/s"},
     "ms": ["substitution into a = (v - u)/t (1)", "rearrangement (1)", "evaluation (1)", "e.g. 11 = (v - 0)/5.0; v = 11 × 5.0 = 55 (m/s)", "correct answer without working scores all marks; -1 for POT error"],
     "working": ["acceleration = (final velocity − initial velocity) ÷ time", "initial velocity = 0, as the rocket starts at rest", "11 = (v − 0) ÷ 5.0", "v = 11 × 5.0", "v = 55 m/s"]},
    {"swap": [["| Acceleration | 13 m/s$^2$ |", "| Acceleration | 15 m/s$^2$ |"]], "answer": {"v": ["75"], "u": "m/s"},
     "ms": ["substitution into a = (v - u)/t (1)", "rearrangement (1)", "evaluation (1)", "e.g. 15 = (v - 0)/5.0; v = 15 × 5.0 = 75 (m/s)", "correct answer without working scores all marks; -1 for POT error"],
     "working": ["acceleration = (final velocity − initial velocity) ÷ time", "initial velocity = 0, as the rocket starts at rest", "15 = (v − 0) ÷ 5.0", "v = 15 × 5.0", "v = 75 m/s"]}],
    lambda s: s["a"] * 5.0)
add("IG-PH-1P-2506-R-Q6b", [
    {"swap": [["| Acceleration | 13 m/s$^2$ |", "| Acceleration | 11 m/s$^2$ |"]], "answer": {"v": ["140"], "u": "m"},
     "ms": ["substitution into $v^2 = u^2 + 2as$ (allow ecf from (a); allow s = ½vt) (1)", "rearrangement (1)", "evaluation (1)", "e.g. $55^2 = 0^2 + 2 \\times 11 \\times s$; $s = 55^2/22 = 140$ (m)"],
     "accepted": ["137, 138, 137.5 (m)"],
     "working": ["v² = u² + 2as", "55² = 0² + (2 × 11 × s)", "s = 55² ÷ 22", "s = 137.5 m", "s = 140 m"]},
    {"swap": [["| Acceleration | 13 m/s$^2$ |", "| Acceleration | 15 m/s$^2$ |"]], "answer": {"v": ["190"], "u": "m"},
     "ms": ["substitution into $v^2 = u^2 + 2as$ (allow ecf from (a); allow s = ½vt) (1)", "rearrangement (1)", "evaluation (1)", "e.g. $75^2 = 0^2 + 2 \\times 15 \\times s$; $s = 75^2/30 = 190$ (m)"],
     "accepted": ["187, 188, 187.5 (m)"],
     "working": ["v² = u² + 2as", "75² = 0² + (2 × 15 × s)", "s = 75² ÷ 30", "s = 187.5 m", "s = 190 m"]}],
    lambda s: sf((s["a"] * 5.0) ** 2 / (2 * s["a"]), 2))

# Ice-hockey puck at constant speed
add("IG-PH-1P-2506-Q1aii", [
    {"swap": [["time of 3.5 s", "time of 4.5 s"]], "answer": {"v": ["12.6"], "u": "m"},
     "ms": ["substitution e.g. 2.8 = distance / 4.5 (1)", "rearrangement: distance = 2.8 x 4.5 or distance = speed x time (1)", "(distance =) 12.6 (m) (1)"],
     "working": ["speed = distance ÷ time", "2.8 = distance ÷ 4.5", "distance = 2.8 × 4.5", "distance = 12.6 m"]},
    {"swap": [["speed of 2.8 m/s", "speed of 3.2 m/s"]], "answer": {"v": ["11.2"], "u": "m"},
     "ms": ["substitution e.g. 3.2 = distance / 3.5 (1)", "rearrangement: distance = 3.2 x 3.5 or distance = speed x time (1)", "(distance =) 11.2 (m) (1)"],
     "working": ["speed = distance ÷ time", "3.2 = distance ÷ 3.5", "distance = 3.2 × 3.5", "distance = 11.2 m"]}],
    lambda s: s["v"] * s["t"])

# Balance readings: change the second reading
add("IG-PH-1P-2506-Q10b", [
    {"swap": [["193.80 g", "193.62 g"]], "answer": {"v": ["0.0133"], "u": "N"},
     "ms": ["evaluation of change in mass, 194.95 - 193.62 = 1.33 (g) (1)", "conversion of g to kg, 0.00133 (kg) (1)",
            "substitution into W = mg, e.g. 0.00133 x 10 (allow g = 9.8, 9.81; ecf from incorrect/no conversion) (1)", "(force =) 0.0133 (N) (1)"],
     "accepted": ["0.01303, 0.0130473 (N)", "ignore minus signs"],
     "working": ["change in mass = 194.95 − 193.62", "change in mass = 1.33 g = 0.00133 kg", "force = mass × gravitational field strength", "force = 0.00133 × 10", "force = 0.0133 N"]},
    {"swap": [["193.80 g", "194.02 g"]], "answer": {"v": ["0.0093"], "u": "N"},
     "ms": ["evaluation of change in mass, 194.95 - 194.02 = 0.93 (g) (1)", "conversion of g to kg, 0.00093 (kg) (1)",
            "substitution into W = mg, e.g. 0.00093 x 10 (allow g = 9.8, 9.81; ecf from incorrect/no conversion) (1)", "(force =) 0.0093 (N) (1)"],
     "accepted": ["0.009114, 0.0091233 (N)", "ignore minus signs"],
     "working": ["change in mass = 194.95 − 194.02", "change in mass = 0.93 g = 0.00093 kg", "force = mass × gravitational field strength", "force = 0.00093 × 10", "force = 0.0093 N"]}],
    lambda s: (194.95 - s["r"]) / 1000 * 10)

# Car at constant speed
add("IG-PH-1P-2511-Q2a", [
    {"swap": [["constant speed of 14 m/s", "constant speed of 16 m/s"]], "answer": {"v": ["480"], "u": "m"},
     "ms": ["substitution: distance = 16 x 30 (1)", "evaluation: 480 m (1)"],
     "working": ["distance travelled = average speed × time taken", "distance travelled = 16 × 30", "distance travelled = 480 m"]},
    {"swap": [["time of 30 seconds", "time of 40 seconds"]], "answer": {"v": ["560"], "u": "m"},
     "ms": ["substitution: distance = 14 x 40 (1)", "evaluation: 560 m (1)"],
     "working": ["distance travelled = average speed × time taken", "distance travelled = 14 × 40", "distance travelled = 560 m"]}],
    lambda s: s["v"] * s["t"])

# ---------- Paper 2P ----------

# Alpha particle: real mass kept; change the force
add("IG-PH-2P-1906-Q4c", [
    {"swap": [["resultant force of 3.6 N", "resultant force of 4.2 N"]], "answer": {"v": ["6.4e26"], "u": "m/s²"},
     "ms": ["Selection of F = ma (1)", "Substitution or re-arrangement (1)", "Evaluation, e.g. a = 4.2 / 6.6 x 10^-27 = 6.4 x 10^26 m/s^2 (1)"],
     "accepted": ["6.36 x 10^26, 6.364 x 10^26 etc", "condone 6.3 x 10^26", "selection can be implied from working"],
     "working": ["force = mass × acceleration", "4.2 = 6.6 × 10⁻²⁷ × acceleration", "acceleration = 4.2 ÷ (6.6 × 10⁻²⁷)", "acceleration = 6.4 × 10²⁶ m/s²"]},
    {"swap": [["resultant force of 3.6 N", "resultant force of 2.9 N"]], "answer": {"v": ["4.4e26"], "u": "m/s²"},
     "ms": ["Selection of F = ma (1)", "Substitution or re-arrangement (1)", "Evaluation, e.g. a = 2.9 / 6.6 x 10^-27 = 4.4 x 10^26 m/s^2 (1)"],
     "accepted": ["4.39 x 10^26, 4.394 x 10^26 etc", "condone 4.3 x 10^26", "selection can be implied from working"],
     "working": ["force = mass × acceleration", "2.9 = 6.6 × 10⁻²⁷ × acceleration", "acceleration = 2.9 ÷ (6.6 × 10⁻²⁷)", "acceleration = 4.4 × 10²⁶ m/s²"]}],
    lambda s: sf(s["F"] / 6.6e-27, 2))

# Snooker ball: velocity 5.2 m/s in the diagram (unchanged); change the mass
add("IG-PH-2P-1906-R-Q7aii", [
    {"swap": [["mass of 170 g", "mass of 180 g"]], "answer": {"v": ["0.94"], "u": "kg m/s"},
     "ms": ["substitution: 0.180 × 5.2 (1)", "evaluation: 0.94 (kg m/s) (1)"], "accepted": ["0.936"],
     "er_comment": "Most gained full marks; weaker candidates did not convert 180 g to kg and lost a mark.",
     "working": ["momentum = mass × velocity", "momentum = 0.180 × 5.2", "momentum = 0.94 kg m/s"]},
    {"swap": [["mass of 170 g", "mass of 150 g"]], "answer": {"v": ["0.78"], "u": "kg m/s"},
     "ms": ["substitution: 0.150 × 5.2 (1)", "evaluation: 0.78 (kg m/s) (1)"], "accepted": ["0.780"],
     "er_comment": "Most gained full marks; weaker candidates did not convert 150 g to kg and lost a mark.",
     "working": ["momentum = mass × velocity", "momentum = 0.150 × 5.2", "momentum = 0.78 kg m/s"]}],
    lambda s: sf(s["m"] / 1000 * 5.2, 2))

# Folding table: distance 0.84 m in the diagram (unchanged); change the moment
add("IG-PH-2P-2001-R-Q2c", [
    {"swap": [["hinge is 92 N m", "hinge is 80 N m"]], "answer": {"v": ["95"], "u": "N"},
     "ms": ["substitution e.g. 80 = Fs × 0.84 (1)", "rearrangement Fs = 80 / 0.84 (1)", "evaluation Fs = 95 N (1)", "-1 for POT error; 2 marks max if incorrect distance used e.g. 0.42 m giving 190 N"],
     "accepted": ["95.2", "95.23..."],
     "er_comment": "95.2 N was the most popular correct answer but many rounded incorrectly; using 190 N lost one mark.",
     "working": ["moment = force × perpendicular distance from the pivot", "80 = force S × 0.84", "force S = 80 ÷ 0.84", "force S = 95 N"]},
    {"swap": [["hinge is 92 N m", "hinge is 75 N m"]], "answer": {"v": ["89"], "u": "N"},
     "ms": ["substitution e.g. 75 = Fs × 0.84 (1)", "rearrangement Fs = 75 / 0.84 (1)", "evaluation Fs = 89 N (1)", "-1 for POT error; 2 marks max if incorrect distance used e.g. 0.42 m giving 179 N"],
     "accepted": ["89.3", "89.28..."],
     "er_comment": "89.3 N was the most popular correct answer but many rounded incorrectly; using 179 N lost one mark.",
     "working": ["moment = force × perpendicular distance from the pivot", "75 = force S × 0.84", "force S = 75 ÷ 0.84", "force S = 89 N"]}],
    lambda s: sf(s["M"] / 0.84, 2))

# Hammer: velocity 4.8 m/s from (b)(i) (unchanged); change the stopping time
add("IG-PH-2P-2001-R-Q4bii", [
    {"swap": [["time of 0.12 s", "time of 0.15 s"]], "answer": {"v": ["58"], "u": "N"},
     "ms": ["substitution into F = (mv - mu)/t e.g. 1.8 × 4.8 / 0.15 (1)", "evaluation 58 N, allow 57.6, 57.96 (1)", "allow ecf from (b)(i); allow a = (v-u)/t and F = ma"],
     "working": ["force = (mv − mu) ÷ t", "final velocity v = 0, as the hammer comes to rest", "force = (1.8 × 4.8 − 1.8 × 0) ÷ 0.15", "force = 8.64 ÷ 0.15", "force = 58 N"]},
    {"swap": [["time of 0.12 s", "time of 0.14 s"]], "answer": {"v": ["62"], "u": "N"},
     "ms": ["substitution into F = (mv - mu)/t e.g. 1.8 × 4.8 / 0.14 (1)", "evaluation 62 N, allow 61.7, 62.1 (1)", "allow ecf from (b)(i); allow a = (v-u)/t and F = ma"],
     "working": ["force = (mv − mu) ÷ t", "final velocity v = 0, as the hammer comes to rest", "force = (1.8 × 4.8 − 1.8 × 0) ÷ 0.14", "force = 8.64 ÷ 0.14", "force = 62 N"]}],
    lambda s: sf(1.8 * 4.8 / s["t"], 2))

# Weight of the stone block
add("IG-PH-2P-2011-R-Q3aiii", [
    {"swap": [["stone block is 130 kg", "stone block is 140 kg"]], "answer": {"v": ["1400"], "u": "N"},
     "ms": ["substitution, e.g. $140 \\times 10$ (1)", "evaluation: 1400 N (1)"], "accepted": ["g = 9.8, 9.81", "1372, 1373.4"],
     "working": ["weight = mass × gravitational field strength", "weight = 140 × 10", "weight = 1400 N"]},
    {"swap": [["stone block is 130 kg", "stone block is 120 kg"]], "answer": {"v": ["1200"], "u": "N"},
     "ms": ["substitution, e.g. $120 \\times 10$ (1)", "evaluation: 1200 N (1)"], "accepted": ["g = 9.8, 9.81", "1176, 1177.2"],
     "working": ["weight = mass × gravitational field strength", "weight = 120 × 10", "weight = 1200 N"]}],
    lambda s: s["m"] * 10)

# Metal block: distances in the diagram (unchanged); change the weight; still a "show that"
add("IG-PH-2P-2101-R-Q2bii", [
    {"swap": [["metal block is 0.68 N", "metal block is 0.74 N"], ["approximately 2.9 N cm", "approximately 3.2 N cm"]], "answer": {"v": ["3.182"], "u": "N cm"},
     "ms": ["substitution: e.g. 0.74 × 4.3 (= 3.182 N cm) (1)"],
     "working": ["moment = force × perpendicular distance from the pivot", "moment = 0.74 × 4.3", "moment = 3.182 N cm"]},
    {"swap": [["metal block is 0.68 N", "metal block is 0.62 N"], ["approximately 2.9 N cm", "approximately 2.7 N cm"]], "answer": {"v": ["2.666"], "u": "N cm"},
     "ms": ["substitution: e.g. 0.62 × 4.3 (= 2.666 N cm) (1)"],
     "working": ["moment = force × perpendicular distance from the pivot", "moment = 0.62 × 4.3", "moment = 2.666 N cm"]}],
    lambda s: s["W"] * 4.3)

# Air-track gliders: glider A's momentum before (0.045, diagram) unchanged; change A's momentum after
add("IG-PH-2P-2101-R-Q3bii", [
    {"swap": [["0.021 kg m/s to the left", "0.017 kg m/s to the left"]], "answer": {"v": ["0.062"], "u": "kg m/s"},
     "ms": ["momentum of B after = 0.045 - (-0.017) (1)", "evaluation: 0.062 (kg m/s) (1)"], "accepted": ["0.045 + 0.017", "0.028 for 1 mark"],
     "er_comment": "The majority gave 0.028 or 0.17 rather than 0.062, not considering the vector nature of momentum.",
     "working": ["total momentum before = total momentum after", "0.045 = −0.017 + momentum of B", "momentum of B = 0.045 + 0.017", "momentum of B = 0.062 kg m/s"]},
    {"swap": [["0.021 kg m/s to the left", "0.025 kg m/s to the left"]], "answer": {"v": ["0.070"], "u": "kg m/s"},
     "ms": ["momentum of B after = 0.045 - (-0.025) (1)", "evaluation: 0.070 (kg m/s) (1)"], "accepted": ["0.045 + 0.025", "0.020 for 1 mark"],
     "er_comment": "The majority gave 0.020 or 0.25 rather than 0.070, not considering the vector nature of momentum.",
     "working": ["total momentum before = total momentum after", "0.045 = −0.025 + momentum of B", "momentum of B = 0.045 + 0.025", "momentum of B = 0.070 kg m/s"]}],
    lambda s: 0.045 + s["pA"])

# Glider B: momentum 0.066 from (ii) (unchanged); change the time
add("IG-PH-2P-2101-R-Q3biii", [
    {"swap": [["0.19 seconds", "0.17 seconds"]], "answer": {"v": ["0.39"], "u": "N"},
     "ms": ["substitution into F = change in momentum / time taken (1)", "evaluation: F = 0.066 / 0.17 = 0.39 (N) (1)"], "accepted": ["0.388", "ECF from (ii); 0.024 gives 0.141 N"],
     "working": ["force = change in momentum ÷ time taken", "force = 0.066 ÷ 0.17", "force = 0.39 N"]},
    {"swap": [["0.19 seconds", "0.21 seconds"]], "answer": {"v": ["0.31"], "u": "N"},
     "ms": ["substitution into F = change in momentum / time taken (1)", "evaluation: F = 0.066 / 0.21 = 0.31 (N) (1)"], "accepted": ["0.314", "ECF from (ii); 0.024 gives 0.114 N"],
     "working": ["force = change in momentum ÷ time taken", "force = 0.066 ÷ 0.21", "force = 0.31 N"]}],
    lambda s: sf(0.066 / s["t"], 2))

# Aircraft on a runway from rest
add("IG-PH-2P-2101-R-Q5a", [
    {"swap": [["acceleration of 4.1 m/s$^2$", "acceleration of 3.8 m/s$^2$"]], "answer": {"v": ["740"], "u": "m"},
     "ms": ["substitution into v² = u² + 2as (1)", "rearrangement (1)", "evaluation: s = 5625 / 7.6 = 740 (m) (1)"], "accepted": ["740", "740.1316", "1480 = 2 marks"],
     "working": ["v² = u² + 2as", "initial speed u = 0, as the aircraft starts from rest", "75² = 0² + (2 × 3.8 × s)", "s = 75² ÷ (2 × 3.8)", "s = 5625 ÷ 7.6", "s = 740 m"]},
    {"swap": [["take-off speed of 75 m/s", "take-off speed of 80 m/s"]], "answer": {"v": ["780"], "u": "m"},
     "ms": ["substitution into v² = u² + 2as (1)", "rearrangement (1)", "evaluation: s = 6400 / 8.2 = 780 (m) (1)"], "accepted": ["780", "780.4878", "1561 = 2 marks"],
     "er_comment": "Given formula used correctly and most completed it; common mistake was forgetting to square 80; the time route without average speed scored only 2.",
     "working": ["v² = u² + 2as", "initial speed u = 0, as the aircraft starts from rest", "80² = 0² + (2 × 4.1 × s)", "s = 80² ÷ (2 × 4.1)", "s = 6400 ÷ 8.2", "s = 780 m"]}],
    lambda s: sf(s["v"] ** 2 / (2 * s["a"]), 2))

# Steel ball toy: ball mass 4.1 g in the shared stem (unchanged); change the velocity
add("IG-PH-2P-2101-Q7a", [
    {"swap": [["initial velocity of 0.15 m/s", "initial velocity of 0.18 m/s"]], "answer": {"v": ["0.00074"], "u": "kg m/s"},
     "ms": ["substitution into momentum = mass x velocity (1)", "evaluation (1) [-1 for POT error]", "e.g. p = 0.0041 x 0.18 = 0.00074 kg m/s; allow decimal or standard form; allow 0.000738"],
     "accepted": ["0.000738", "7.4 x 10^-4"],
     "working": ["momentum = mass × velocity", "momentum = 0.0041 × 0.18", "momentum = 0.00074 kg m/s"]},
    {"swap": [["initial velocity of 0.15 m/s", "initial velocity of 0.12 m/s"]], "answer": {"v": ["0.00049"], "u": "kg m/s"},
     "ms": ["substitution into momentum = mass x velocity (1)", "evaluation (1) [-1 for POT error]", "e.g. p = 0.0041 x 0.12 = 0.00049 kg m/s; allow decimal or standard form; allow 0.000492"],
     "accepted": ["0.000492", "4.9 x 10^-4"],
     "working": ["momentum = mass × velocity", "momentum = 0.0041 × 0.12", "momentum = 0.00049 kg m/s"]}],
    lambda s: sf(0.0041 * s["v"], 2))
add("IG-PH-2P-2101-Q7c", [
    {"swap": [["force of 1.3 N", "force of 1.5 N"]], "answer": {"v": ["0.91"], "u": "m/s"},
     "ms": ["substitution into F = (mv - mu) / t (1)", "rearrangement (1)", "evaluation (1) [-1 for POT error]", "e.g. 1.5 = 0.0041 x v (- 0) / 0.0025; v = 1.5 x 0.0025 / 0.0041 = 0.91 m/s; allow 0.91463..."],
     "accepted": ["0.91463"],
     "working": ["force = (mv − mu) ÷ t", "initial velocity u = 0, as ball C starts at rest", "1.5 = (0.0041 × v − 0) ÷ 0.0025", "v = 1.5 × 0.0025 ÷ 0.0041", "change in velocity = 0.91 m/s"]},
    {"swap": [["time of 0.0025 s", "time of 0.0020 s"]], "answer": {"v": ["0.63"], "u": "m/s"},
     "ms": ["substitution into F = (mv - mu) / t (1)", "rearrangement (1)", "evaluation (1) [-1 for POT error]", "e.g. 1.3 = 0.0041 x v (- 0) / 0.0020; v = 1.3 x 0.0020 / 0.0041 = 0.63 m/s; allow 0.63414..."],
     "accepted": ["0.63414"],
     "working": ["force = (mv − mu) ÷ t", "initial velocity u = 0, as ball C starts at rest", "1.3 = (0.0041 × v − 0) ÷ 0.0020", "v = 1.3 × 0.0020 ÷ 0.0041", "change in velocity = 0.63 m/s"]}],
    lambda s: sf(s["F"] * s["t"] / 0.0041, 2))

# Ink drop between charged plates
add("IG-PH-2P-2101-Q8ci", [
    {"swap": [["$8.5 \\times 10^{-7}$ N", "$9.2 \\times 10^{-7}$ N"]], "answer": {"v": ["8400"], "u": "m/s²"},
     "ms": ["substitution into force = mass x acceleration (1)", "rearrangement (1)", "evaluation (1) [-1 for POT error]",
            "e.g. 9.2 x 10^-7 = 1.1 x 10^-10 x a; a = 9.2 x 10^-7 / 1.1 x 10^-10 = 8400 m/s^2; allow 8363.63..."],
     "accepted": ["8363.64"],
     "working": ["force = mass × acceleration", "9.2 × 10⁻⁷ = 1.1 × 10⁻¹⁰ × acceleration", "acceleration = 9.2 × 10⁻⁷ ÷ (1.1 × 10⁻¹⁰)", "acceleration = 8400 m/s²"]},
    {"swap": [["$8.5 \\times 10^{-7}$ N", "$7.4 \\times 10^{-7}$ N"]], "answer": {"v": ["6700"], "u": "m/s²"},
     "ms": ["substitution into force = mass x acceleration (1)", "rearrangement (1)", "evaluation (1) [-1 for POT error]",
            "e.g. 7.4 x 10^-7 = 1.1 x 10^-10 x a; a = 7.4 x 10^-7 / 1.1 x 10^-10 = 6700 m/s^2; allow 6727.27..."],
     "accepted": ["6727.27"],
     "working": ["force = mass × acceleration", "7.4 × 10⁻⁷ = 1.1 × 10⁻¹⁰ × acceleration", "acceleration = 7.4 × 10⁻⁷ ÷ (1.1 × 10⁻¹⁰)", "acceleration = 6700 m/s²"]}],
    lambda s: sf(s["F"] / 1.1e-10, 2))
# Ink drop: acceleration 7700 m/s² from (i) (unchanged); change the final velocity
add("IG-PH-2P-2101-Q8cii", [
    {"swap": [["ink drop is 3.9 m/s", "ink drop is 3.6 m/s"]], "answer": {"v": ["0.84"], "u": "mm"},
     "ms": ["use of v^2 = u^2 + (2 x a x s) (1) [can be implied from substitution]", "substitution OR rearrangement (1) [allow ECF from (i)]", "evaluation in metres (1)", "conversion to mm (1) [independent mark]",
            "e.g. 3.6^2 = 0 + (2 x 7700 x s); s = 8.4 x 10^-4 m; s = 0.84 mm"],
     "accepted": ["0.84 mm"],
     "working": ["v² = u² + 2as", "initial velocity u = 0, no horizontal velocity at first", "3.6² = 0² + (2 × 7700 × s)", "s = 3.6² ÷ (2 × 7700)", "s = 8.4 × 10⁻⁴ m", "s = 0.84 mm"]},
    {"swap": [["ink drop is 3.9 m/s", "ink drop is 3.4 m/s"]], "answer": {"v": ["0.75"], "u": "mm"},
     "ms": ["use of v^2 = u^2 + (2 x a x s) (1) [can be implied from substitution]", "substitution OR rearrangement (1) [allow ECF from (i)]", "evaluation in metres (1)", "conversion to mm (1) [independent mark]",
            "e.g. 3.4^2 = 0 + (2 x 7700 x s); s = 7.5 x 10^-4 m; s = 0.75 mm"],
     "accepted": ["0.75 mm"],
     "working": ["v² = u² + 2as", "initial velocity u = 0, no horizontal velocity at first", "3.4² = 0² + (2 × 7700 × s)", "s = 3.4² ÷ (2 × 7700)", "s = 7.5 × 10⁻⁴ m", "s = 0.75 mm"]}],
    lambda s: sf(s["v"] ** 2 / (2 * 7700) * 1000, 2))

# Blocks pushed apart by a spring: small block 17 g (diagram, unchanged); change the time
add("IG-PH-2P-2106-Q7c", [
    {"swap": [["takes 0.11 s", "takes 0.13 s"]], "answer": {"v": ["0.78"], "u": "N"},
     "ms": ["substitution into given equation (1)", "idea of initial momentum = 0 (1)", "evaluation (1)", "correct answer = 0.78 (N); e.g. force = ((0.017 x 6) - 0) / 0.13 = 0.7846... (N)"],
     "accepted": ["use of initial velocity = 0"],
     "working": ["force = (mv − mu) ÷ t", "initial velocity u = 0, as the block starts at rest", "force = (0.017 × 6 − 0) ÷ 0.13", "force = 0.78 N"]},
    {"swap": [["takes 0.11 s", "takes 0.09 s"]], "answer": {"v": ["1.1"], "u": "N"},
     "ms": ["substitution into given equation (1)", "idea of initial momentum = 0 (1)", "evaluation (1)", "correct answer = 1.1 (N); e.g. force = ((0.017 x 6) - 0) / 0.09 = 1.133... (N)"],
     "accepted": ["use of initial velocity = 0"],
     "working": ["force = (mv − mu) ÷ t", "initial velocity u = 0, as the block starts at rest", "force = (0.017 × 6 − 0) ÷ 0.09", "force = 1.1 N"]}],
    lambda s: sf(0.017 * 6 / s["t"], 2))

# Person in a car crash: show that (still about 900, or about 1000)
add("IG-PH-2P-2201-Q1bii", [
    {"swap": [["mass of 72 kg", "mass of 68 kg"]], "answer": {"v": ["884"], "u": "kg m/s"},
     "ms": ["68 × 13 = 884 (1)"],
     "working": ["momentum = mass × velocity", "momentum = 68 × 13", "momentum = 884 kg m/s"]},
    {"swap": [["velocity of 13 m/s", "velocity of 14 m/s"], ["about 900 kg m/s", "about 1000 kg m/s"]], "answer": {"v": ["1008"], "u": "kg m/s"},
     "ms": ["72 × 14 = 1008 (1)"],
     "working": ["momentum = mass × velocity", "momentum = 72 × 14", "momentum = 1008 kg m/s"]}],
    lambda s: s["m"] * s["v"])
# Momentum 936 from (ii) (unchanged); change the stopping time
add("IG-PH-2P-2201-Q1biii", [
    {"swap": [["rest in 0.29 s", "rest in 0.27 s"]], "answer": {"v": ["3500"], "u": "N"},
     "ms": ["substitution into given equation: force = change in momentum ÷ time taken = 936 ÷ 0.27 (1)", "correct evaluation: 3500 N (1)"],
     "accepted": ["use of p of 900, 936 or 940", "expect values 3333, 3467, 3481"],
     "working": ["force = change in momentum ÷ time taken", "final momentum = 0, as the person comes to rest", "force = 936 ÷ 0.27", "force = 3500 N"]},
    {"swap": [["rest in 0.29 s", "rest in 0.33 s"]], "answer": {"v": ["2800"], "u": "N"},
     "ms": ["substitution into given equation: force = change in momentum ÷ time taken = 936 ÷ 0.33 (1)", "correct evaluation: 2800 N (1)"],
     "accepted": ["use of p of 900, 936 or 940", "expect values 2727, 2836, 2848"],
     "working": ["force = change in momentum ÷ time taken", "final momentum = 0, as the person comes to rest", "force = 936 ÷ 0.33", "force = 2800 N"]}],
    lambda s: sf(936 / s["t"], 2))

# Cricket bat and ball
add("IG-PH-2P-2201-R-Q2ai", [
    {"swap": [["ball for 0.012 s", "ball for 0.014 s"]], "answer": {"v": ["780"], "u": "N"},
     "ms": ["substitution into F = (mv - mu)/t (1)", "evaluation (1)", "correct direction, independent mark (1)", "e.g. F = (6.7 - -4.2)/0.014 = 780 N, direction right"],
     "accepted": ["778.5... N", "right or forwards"],
     "working": ["force = (mv − mu) ÷ t", "force = (6.7 − (−4.2)) ÷ 0.014", "force = 10.9 ÷ 0.014", "force = 780 N, to the right"]},
    {"swap": [["momentum of 6.7 kg m/s", "momentum of 5.9 kg m/s"]], "answer": {"v": ["840"], "u": "N"},
     "ms": ["substitution into F = (mv - mu)/t (1)", "evaluation (1)", "correct direction, independent mark (1)", "e.g. F = (5.9 - -4.2)/0.012 = 840 N, direction right"],
     "accepted": ["841.6... N", "right or forwards"],
     "working": ["force = (mv − mu) ÷ t", "force = (5.9 − (−4.2)) ÷ 0.012", "force = 10.1 ÷ 0.012", "force = 840 N, to the right"]}],
    lambda s: sf((s["p"] + 4.2) / s["t"], 2))

# Plank on two supports: distances in the diagram (unchanged); weight of the block (stem used only in words by (a)(iii))
add("IG-PH-2P-2301-Q5aii", [
    {"swap": [["weight of the block is 260 N", "weight of the block is 300 N"]], "answer": {"v": ["94"], "u": "N"},
     "ms": ["correct calculation of or substitution for moment of block's weight (1)", "use of principle of moments; stated or implied (1)", "evaluation of force F (1)",
            "e.g. moment of weight = 300 x 0.25 = 75 Nm (allow 7500 N cm); 75 = F x 0.80; F = 94 N (allow 93.75 N)", "136(.4) N scores 2", "POT -1"],
     "accepted": ["93.75", "7500 N cm"],
     "working": ["moment = force × perpendicular distance from the pivot", "moment of weight = 300 × 0.25", "moment of weight = 75 N m", "75 = F × 0.80", "F = 75 ÷ 0.80", "F = 94 N"]},
    {"swap": [["weight of the block is 260 N", "weight of the block is 230 N"]], "answer": {"v": ["72"], "u": "N"},
     "ms": ["correct calculation of or substitution for moment of block's weight (1)", "use of principle of moments; stated or implied (1)", "evaluation of force F (1)",
            "e.g. moment of weight = 230 x 0.25 = 57.5 Nm (allow 5750 N cm); 57.5 = F x 0.80; F = 72 N (allow 71.875 N)", "104(.5) N scores 2", "POT -1"],
     "accepted": ["71.875", "5750 N cm"],
     "working": ["moment = force × perpendicular distance from the pivot", "moment of weight = 230 × 0.25", "moment of weight = 57.5 N m", "57.5 = F × 0.80", "F = 57.5 ÷ 0.80", "F = 72 N"]}],
    lambda s: sf(s["W"] * 0.25 / 0.80, 2))

# Model cars: results table typed in the shared stem (unchanged); change the mass of each car (new times round up at 2 s.f. and 1 s.f., as the original did)
add("IG-PH-2P-2301-R-Q7a", [
    {"swap": [["each car is 0.074 kg", "each car is 0.064 kg"]], "answer": {"v": ["0.077"], "u": "s"},
     "ms": ["substitution into F = (mv - mu)/t: 2.5 = [0.064 × 3.0 (- 0.064 × 0.0)]/time (1)", "rearrangement: time = (0.064 × 3.0)/2.5 (1)", "evaluation: 0.077 s (1)", "0.07 scores 2 marks if supported by valid working"],
     "accepted": ["0.08, 0.0768 s", "0.076 s (condone)", "alternative method using F = ma and a = (v - u)/t"],
     "working": ["force = (mv − mu) ÷ t", "final velocity v = 0, as the car comes to rest", "2.5 = (0.064 × 3.0 − 0.064 × 0) ÷ time", "time = (0.064 × 3.0) ÷ 2.5", "time = 0.077 s"]},
    {"swap": [["each car is 0.074 kg", "each car is 0.058 kg"]], "answer": {"v": ["0.070"], "u": "s"},
     "ms": ["substitution into F = (mv - mu)/t: 2.5 = [0.058 × 3.0 (- 0.058 × 0.0)]/time (1)", "rearrangement: time = (0.058 × 3.0)/2.5 (1)", "evaluation: 0.070 s (1)", "0.06 scores 2 marks if supported by valid working"],
     "accepted": ["0.07, 0.0696 s", "0.069 s (condone)", "alternative method using F = ma and a = (v - u)/t"],
     "working": ["force = (mv − mu) ÷ t", "final velocity v = 0, as the car comes to rest", "2.5 = (0.058 × 3.0 − 0.058 × 0) ÷ time", "time = (0.058 × 3.0) ÷ 2.5", "time = 0.070 s"]}],
    lambda s: sf(s["m"] * 3.0 / 2.5, 2))

# Crash-test dummy: momentum 1100 in the shared stem (unchanged); change the force
add("IG-PH-2P-2306-R-Q4b", [
    {"swap": [["mean force of 15 kN", "mean force of 12 kN"]], "answer": {"v": ["0.092"], "u": "s"},
     "ms": ["substitution into F = change in p / t (ignore not converting kN to N; allow change in p = 80 x 14 = 1120) (1)", "rearrangement (1)",
            "evaluation: t = 0.092 s (allow 0.09, 0.0916..., 0.093, 0.0933...); -1 for power of ten error (1)", "e.g. 12 000 = 1100 / t; t = 1100 / 12 000 (3)"],
     "accepted": ["0.09", "0.0916...", "0.093", "0.0933..."],
     "working": ["force = change in momentum ÷ time taken", "final momentum = 0, as the dummy comes to rest", "12 000 = 1100 ÷ time", "time = 1100 ÷ 12 000", "time = 0.092 s"]},
    {"swap": [["mean force of 15 kN", "mean force of 18 kN"]], "answer": {"v": ["0.061"], "u": "s"},
     "ms": ["substitution into F = change in p / t (ignore not converting kN to N; allow change in p = 80 x 14 = 1120) (1)", "rearrangement (1)",
            "evaluation: t = 0.061 s (allow 0.06, 0.0611..., 0.062, 0.0622...); -1 for power of ten error (1)", "e.g. 18 000 = 1100 / t; t = 1100 / 18 000 (3)"],
     "accepted": ["0.06", "0.0611...", "0.062", "0.0622..."],
     "working": ["force = change in momentum ÷ time taken", "final momentum = 0, as the dummy comes to rest", "18 000 = 1100 ÷ time", "time = 1100 ÷ 18 000", "time = 0.061 s"]}],
    lambda s: sf(1100 / s["F"], 2))

# Birds: bird X's momentum 5.33 from (a) (diagram, unchanged); change bird Y's momentum
add("IG-PH-2P-2306-Q4b", [
    {"swap": [["caught is 0.15 kg m/s", "caught is 0.21 kg m/s"]], "answer": {"v": ["5.54"], "u": "kg m/s"},
     "ms": ["5.21 / 5.51 / 5.54 / 5.5 kg m/s, ECF from (a) (1)"],
     "working": ["total momentum = momentum of X + momentum of Y", "total momentum = 5.33 + 0.21", "total momentum = 5.54 kg m/s"]},
    {"swap": [["caught is 0.15 kg m/s", "caught is 0.13 kg m/s"]], "answer": {"v": ["5.46"], "u": "kg m/s"},
     "ms": ["5.13 / 5.43 / 5.46 / 5.5 kg m/s, ECF from (a) (1)"],
     "working": ["total momentum = momentum of X + momentum of Y", "total momentum = 5.33 + 0.13", "total momentum = 5.46 kg m/s"]}],
    lambda s: 0.41 * 13 + s["pY"])
# Birds: total momentum 5.48 from (c) (unchanged); change bird Y's mass
add("IG-PH-2P-2306-Q4d", [
    {"swap": [["mass of 0.17 kg", "mass of 0.19 kg"]], "answer": {"v": ["9.1"], "u": "m/s"},
     "ms": ["total mass = 0.60 kg (1)", "substitution of candidate's answer to part (c) (1)", "re-arrangement and correct evaluation: 9.1 m/s (1)"],
     "accepted": ["recalculation of total momentum from first principles", "velocity values 8.58, 9.08, 9.13 or 9.17 acceptable"],
     "working": ["total mass = 0.41 + 0.19 = 0.60 kg", "momentum = mass × velocity", "5.48 = 0.60 × velocity", "velocity = 5.48 ÷ 0.60", "velocity = 9.1 m/s"]},
    {"swap": [["mass of 0.17 kg", "mass of 0.21 kg"]], "answer": {"v": ["8.8"], "u": "m/s"},
     "ms": ["total mass = 0.62 kg (1)", "substitution of candidate's answer to part (c) (1)", "re-arrangement and correct evaluation: 8.8 m/s (1)"],
     "accepted": ["recalculation of total momentum from first principles", "velocity values 8.31, 8.79, 8.84 or 8.87 acceptable"],
     "working": ["total mass = 0.41 + 0.21 = 0.62 kg", "momentum = mass × velocity", "5.48 = 0.62 × velocity", "velocity = 5.48 ÷ 0.62", "velocity = 8.8 m/s"]}],
    lambda s: sf(5.48 / (0.41 + s["m"]), 2))

# Raised lower leg: distance 0.55 m in the diagram (unchanged); change the moment
add("IG-PH-2P-2311-Q2ai", [
    {"swap": [["pivot is 19 N m", "pivot is 21 N m"]], "answer": {"v": ["38"], "u": "N"},
     "ms": ["Substitution or rearrangement, e.g. 21 = force $\\times$ 0.55 or force = moment / distance (1)", "Evaluation: force = 38 (N) (1)"], "accepted": ["38.2", "38.18"],
     "working": ["moment = force × perpendicular distance from pivot", "21 = force × 0.55", "force = 21 ÷ 0.55", "force = 38 N"]},
    {"swap": [["pivot is 19 N m", "pivot is 17 N m"]], "answer": {"v": ["31"], "u": "N"},
     "ms": ["Substitution or rearrangement, e.g. 17 = force $\\times$ 0.55 or force = moment / distance (1)", "Evaluation: force = 31 (N) (1)"], "accepted": ["30.9", "30.91"],
     "working": ["moment = force × perpendicular distance from pivot", "17 = force × 0.55", "force = 17 ÷ 0.55", "force = 31 N"]}],
    lambda s: sf(s["M"] / 0.55, 2))

# Xenon ion engine
add("IG-PH-2P-2311-Q6bii", [
    {"swap": [["$2.6 \\times 10^{-8}$ kg", "$3.1 \\times 10^{-8}$ kg"]], "answer": {"v": ["8.1e-4"], "u": "kg m/s"},
     "ms": ["Recall momentum = mass $\\times$ velocity (1)", "Substitution: $3.1 \\times 10^{-8} \\times 26\\,000$ (1)", "Evaluation: $8.1 \\times 10^{-4}$ kg m/s (1)"], "accepted": ["8.06 x 10^-4"],
     "working": ["momentum = mass × velocity", "momentum = 3.1 × 10⁻⁸ × 26 000", "momentum = 8.1 × 10⁻⁴ kg m/s"]},
    {"swap": [["mean speed of 26 km/s", "mean speed of 22 km/s"]], "answer": {"v": ["5.7e-4"], "u": "kg m/s"},
     "ms": ["Recall momentum = mass $\\times$ velocity (1)", "Substitution: $2.6 \\times 10^{-8} \\times 22\\,000$ (1)", "Evaluation: $5.7 \\times 10^{-4}$ kg m/s (1)"], "accepted": ["5.72 x 10^-4"],
     "working": ["momentum = mass × velocity", "momentum = 2.6 × 10⁻⁸ × 22 000", "momentum = 5.7 × 10⁻⁴ kg m/s"]}],
    lambda s: sf(s["m"] * s["v"], 2))
# Engine acceleration to 2 s.f. (both new answers round up, as the original did)
add("IG-PH-2P-2311-Q6biv", [
    {"swap": [["force of 2.6 mN", "force of 3.2 mN"]], "answer": {"v": ["2.7e-3"], "u": "m/s²"},
     "ms": ["Substitution into F = ma, e.g. $3.2\\times10^{-3} = 1.2 \\times$ acceleration (1)", "Rearrangement (1)", "Evaluation: $2.66... \\times 10^{-3}$ m/s$^2$ (1)",
            "Answer given to 2 s.f.: $2.7 \\times 10^{-3}$ m/s$^2$ (independent) (1)"],
     "working": ["force = mass × acceleration", "3.2 × 10⁻³ = 1.2 × acceleration", "acceleration = 3.2 × 10⁻³ ÷ 1.2", "acceleration = 2.67 × 10⁻³ m/s²", "acceleration = 2.7 × 10⁻³ m/s² (2 s.f.)"]},
    {"swap": [["mass of 1.2 kg", "mass of 1.4 kg"]], "answer": {"v": ["1.9e-3"], "u": "m/s²"},
     "ms": ["Substitution into F = ma, e.g. $2.6\\times10^{-3} = 1.4 \\times$ acceleration (1)", "Rearrangement (1)", "Evaluation: $1.85... \\times 10^{-3}$ m/s$^2$ (1)",
            "Answer given to 2 s.f.: $1.9 \\times 10^{-3}$ m/s$^2$ (independent) (1)"],
     "working": ["force = mass × acceleration", "2.6 × 10⁻³ = 1.4 × acceleration", "acceleration = 2.6 × 10⁻³ ÷ 1.4", "acceleration = 1.86 × 10⁻³ m/s²", "acceleration = 1.9 × 10⁻³ m/s² (2 s.f.)"]}],
    lambda s: sf(s["F"] / s["m"], 2))

# Proton accelerating from rest: still "about 7 × 10⁻⁷ s"
add("IG-PH-2P-2406-R-Q8aii", [
    {"swap": [["$1.38 \\times 10^{5}$", "$1.30 \\times 10^{5}$"]], "answer": {"v": ["6.84e-7"], "u": "s"},
     "ms": ["substitution into a = (v - u)/t (1)", "rearrangement (1)", "evaluation to 2 s.f. or more (1)", "e.g. t = 1.30 × 10^5 / 1.90 × 10^11 = 6.84 × 10^-7 s", "allow 6.8 × 10^-7 s"],
     "working": ["acceleration = (final velocity − initial velocity) ÷ time", "initial velocity = 0, as the proton starts from rest", "1.90 × 10¹¹ = (1.30 × 10⁵ − 0) ÷ time",
                 "time = 1.30 × 10⁵ ÷ (1.90 × 10¹¹)", "time = 6.84 × 10⁻⁷ s"]},
    {"swap": [["$1.90 \\times 10^{11}$", "$2.10 \\times 10^{11}$"]], "answer": {"v": ["6.57e-7"], "u": "s"},
     "ms": ["substitution into a = (v - u)/t (1)", "rearrangement (1)", "evaluation to 2 s.f. or more (1)", "e.g. t = 1.38 × 10^5 / 2.10 × 10^11 = 6.57 × 10^-7 s", "allow 6.6 or 6.5 × 10^-7 s"],
     "working": ["acceleration = (final velocity − initial velocity) ÷ time", "initial velocity = 0, as the proton starts from rest", "2.10 × 10¹¹ = (1.38 × 10⁵ − 0) ÷ time",
                 "time = 1.38 × 10⁵ ÷ (2.10 × 10¹¹)", "time = 6.57 × 10⁻⁷ s"]}],
    lambda s: s["v"] / s["a"])

# Objects A and B: momentum 39 in the shared stem (unchanged); change A's mass, then the collision time
add("IG-PH-2P-2411-Q3biii", [
    {"swap": [["object A is 8.1 kg", "object A is 7.6 kg"]], "answer": {"v": ["5.1"], "u": "m/s"},
     "ms": ["substitution or rearrangement (1)", "correct evaluation: 39 = 7.6 × speed; speed = 5.131... ; correct answer 5.1 m/s (1)"], "accepted": ["any answer that rounds to 5.1", "5 m/s"],
     "working": ["momentum = mass × velocity", "39 = 7.6 × velocity", "velocity = 39 ÷ 7.6", "velocity = 5.1 m/s"]},
    {"swap": [["object A is 8.1 kg", "object A is 8.6 kg"]], "answer": {"v": ["4.5"], "u": "m/s"},
     "ms": ["substitution or rearrangement (1)", "correct evaluation: 39 = 8.6 × speed; speed = 4.534... ; correct answer 4.5 m/s (1)"], "accepted": ["any answer that rounds to 4.5", "5 m/s"],
     "working": ["momentum = mass × velocity", "39 = 8.6 × velocity", "velocity = 39 ÷ 8.6", "velocity = 4.5 m/s"]}],
    lambda s: sf(39 / s["m"], 2))
add("IG-PH-2P-2411-Q3biv", [
    {"swap": [["collision is 0.56 s", "collision is 0.48 s"]], "answer": {"v": ["81"], "u": "N"},
     "ms": ["substitution of time and change in momentum into given formula (1)", "correct evaluation: force = 39 ÷ 0.48 = 81.25 ; correct answer 81 N (1)"],
     "accepted": ["use of F = ma and a = (v-u) ÷ t with ECF from (iii)", "any answer that rounds to 81 N", "ignore sign"],
     "working": ["force = change in momentum ÷ time taken", "final momentum = 0, as the objects stop moving", "force = 39 ÷ 0.48", "force = 81 N"]},
    {"swap": [["collision is 0.56 s", "collision is 0.62 s"]], "answer": {"v": ["63"], "u": "N"},
     "ms": ["substitution of time and change in momentum into given formula (1)", "correct evaluation: force = 39 ÷ 0.62 = 62.9... ; correct answer 63 N (1)"],
     "accepted": ["use of F = ma and a = (v-u) ÷ t with ECF from (iii)", "any answer that rounds to 63 N", "ignore sign"],
     "working": ["force = change in momentum ÷ time taken", "final momentum = 0, as the objects stop moving", "force = 39 ÷ 0.62", "force = 63 N"]}],
    lambda s: sf(39 / s["t"], 2))

# Tennis ball: change in momentum 0.25 from (i) (unchanged); change the contact time
add("IG-PH-2P-2506-R-Q5bii", [
    {"swap": [["time of 6.0 ms", "time of 7.0 ms"]], "answer": {"v": ["36"], "u": "N"},
     "ms": ["substitution into given formula: force = 0.25 / 0.0070 (1)", "evaluation: force = 36 (N) (1)", "direction of force = upwards (1)"],
     "accepted": ["ecf from (i)", "35-36 N", "upwards arrow"],
     "working": ["force = change in momentum ÷ time taken", "force = 0.25 ÷ 0.0070", "force = 36 N, upwards"]},
    {"swap": [["time of 6.0 ms", "time of 5.5 ms"]], "answer": {"v": ["45"], "u": "N"},
     "ms": ["substitution into given formula: force = 0.25 / 0.0055 (1)", "evaluation: force = 45 (N) (1)", "direction of force = upwards (1)"],
     "accepted": ["ecf from (i)", "45-46 N", "upwards arrow"],
     "working": ["force = change in momentum ÷ time taken", "force = 0.25 ÷ 0.0055", "force = 45 N, upwards"]}],
    lambda s: sf(0.25 / s["t"], 2))

# Turbine: momentum 120 000 in the shared stem (unchanged); change the mass
add("IG-PH-2P-2511-Q3aii", [
    {"swap": [["A mass of 14 000 kg", "A mass of 13 000 kg"]], "answer": {"v": ["9.2"], "u": "m/s"},
     "ms": ["substitution: 120 000 = 13 000 x v (1)", "correct evaluation: 9.2 m/s (9.23) (1)"], "accepted": ["any answer that rounds to 9.2"],
     "working": ["momentum = mass × velocity", "120 000 = 13 000 × velocity", "velocity = 120 000 ÷ 13 000", "velocity = 9.2 m/s"]},
    {"swap": [["A mass of 14 000 kg", "A mass of 17 000 kg"]], "answer": {"v": ["7.1"], "u": "m/s"},
     "ms": ["substitution: 120 000 = 17 000 x v (1)", "correct evaluation: 7.1 m/s (7.06) (1)"], "accepted": ["any answer that rounds to 7.1"],
     "working": ["momentum = mass × velocity", "120 000 = 17 000 × velocity", "velocity = 120 000 ÷ 17 000", "velocity = 7.1 m/s"]}],
    lambda s: sf(120000 / s["m"], 2))
add("IG-PH-2P-2511-Q3aiii", [
    {"swap": [["momentum of 63 000 kg m/s", "momentum of 66 000 kg m/s"]], "answer": {"v": ["8.9"], "u": "s"},
     "ms": ["initial momentum - final momentum (1)", "substitution into F = change in momentum / time (1)", "correct evaluation: 8.9 s (1)"],
     "accepted": ["any answer that rounds to 8.9", "20 (1 mark)", "11 (1 mark)"],
     "er_comment": "About a third got muddled over what the change in momentum was, most of them using 120 000 kg m/s or 66 000 kg m/s.",
     "working": ["change in momentum = 120 000 − 66 000", "change in momentum = 54 000 kg m/s", "force = change in momentum ÷ time", "6100 = 54 000 ÷ time", "time = 54 000 ÷ 6100", "time = 8.9 s"]},
    {"swap": [["force of 6100 N", "force of 5800 N"]], "answer": {"v": ["9.8"], "u": "s"},
     "ms": ["initial momentum - final momentum (1)", "substitution into F = change in momentum / time (1)", "correct evaluation: 9.8 s (1)"],
     "accepted": ["any answer that rounds to 9.8", "21 (1 mark)", "11 (1 mark)"],
     "working": ["change in momentum = 120 000 − 63 000", "change in momentum = 57 000 kg m/s", "force = change in momentum ÷ time", "5800 = 57 000 ÷ time", "time = 57 000 ÷ 5800", "time = 9.8 s"]}],
    lambda s: sf((120000 - s["p"]) / s["F"], 2))

# Independent recalculation inputs per version (read from the swapped values, not from the answers)
IN = {
    "IG-PH-1P-1906-R-Q10bii": [{"m": 1800}, {"m": 2100}],
    "IG-PH-1P-1906-R-Q10biii": [{"u": 20}, {"u": 16}],
    "IG-PH-1P-1906-R-Q10c": [{"m": 2600}, {"m": 2200}],
    "IG-PH-1P-1906-Q8b": [{"h": 2.5}, {"h": 1.5}],
    "IG-PH-1P-2001-R-Q5a": [{"h": 15}, {"h": 11}],
    "IG-PH-1P-2001-R-Q12bi": [{"m": 7.5}, {"m": 5.5}],
    "IG-PH-1P-2001-R-Q12bii": [{"m": 7.5}, {"m": 5.5}],
    "IG-PH-1P-2001-Q4aii": [{"W": 540}, {"W": 480}],
    "IG-PH-1P-2001-Q8aii": [{"u": 23, "a": 1.2}, {"u": 26, "a": 1.5}],
    "IG-PH-1P-2011-R-Q3aii": [{"d": 1860, "t": 5.5}, {"d": 1900, "t": 5.6}],
    "IG-PH-1P-2011-Q7a": [{"h": 85000}, {"h": 110000}],
    "IG-PH-1P-2101-R-Q5biii": [{"m": 0.15}, {"m": 0.12}],
    "IG-PH-1P-2101-Q2aii": [{"d": 7.0}, {"d": 5.5}],
    "IG-PH-1P-2101-Q7biv": [{"R": 128, "Fm": 165}, {"R": 124, "Fm": 170}],
    "IG-PH-1P-2106-Q9a": [{"h": 2.0}, {"h": 2.7}],
    "IG-PH-1P-2106-Q9bii": [{"F": 20000}, {"F": 16000}],
    "IG-PH-1P-2106-Q10bi": [{"m": 30}, {"m": 18}],
    "IG-PH-1P-2111-Q8cii": [{"W": 67}, {"W": 51}],
    "IG-PH-1P-2201-Q5aii": [{"t": 0.16}, {"t": 0.18}],
    "IG-PH-1P-2201-Q5bii": [{"F": 8200}, {"F": 7000}],
    "IG-PH-1P-2201-Q5biii": [{"u": 18}, {"u": 23}],
    "IG-PH-1P-2206-R-Q12a": [{"h": 1500}, {"h": 1100}],
    "IG-PH-1P-2206-Q10a": [{"h": 16}, {"h": 22}],
    "IG-PH-1P-2301-R-Q10aiii": [{"m": 0.15}, {"m": 0.20}],
    "IG-PH-1P-2306-R-Q9ai": [{"F": 41000, "m": 850}, {"F": 43000, "m": 830}],
    "IG-PH-1P-2306-R-Q9aii": [{"v": 22}, {"v": 30}],
    "IG-PH-1P-2406-R-Q9ci": [{"u": 16}, {"u": 14.5}],
    "IG-PH-1P-2406-Q10a": [{"m": 300}, {"m": 150}],
    "IG-PH-1P-2506-R-Q1bi": [{"t": 9, "b": 20}, {"t": 7, "b": 24}],
    "IG-PH-1P-2506-R-Q6a": [{"a": 11}, {"a": 15}],
    "IG-PH-1P-2506-R-Q6b": [{"a": 11}, {"a": 15}],
    "IG-PH-1P-2506-Q1aii": [{"v": 2.8, "t": 4.5}, {"v": 3.2, "t": 3.5}],
    "IG-PH-1P-2506-Q10b": [{"r": 193.62}, {"r": 194.02}],
    "IG-PH-1P-2511-Q2a": [{"v": 16, "t": 30}, {"v": 14, "t": 40}],
    "IG-PH-2P-1906-Q4c": [{"F": 4.2}, {"F": 2.9}],
    "IG-PH-2P-1906-R-Q7aii": [{"m": 180}, {"m": 150}],
    "IG-PH-2P-2001-R-Q2c": [{"M": 80}, {"M": 75}],
    "IG-PH-2P-2001-R-Q4bii": [{"t": 0.15}, {"t": 0.14}],
    "IG-PH-2P-2011-R-Q3aiii": [{"m": 140}, {"m": 120}],
    "IG-PH-2P-2101-R-Q2bii": [{"W": 0.74}, {"W": 0.62}],
    "IG-PH-2P-2101-R-Q3bii": [{"pA": 0.017}, {"pA": 0.025}],
    "IG-PH-2P-2101-R-Q3biii": [{"t": 0.17}, {"t": 0.21}],
    "IG-PH-2P-2101-R-Q5a": [{"v": 75, "a": 3.8}, {"v": 80, "a": 4.1}],
    "IG-PH-2P-2101-Q7a": [{"v": 0.18}, {"v": 0.12}],
    "IG-PH-2P-2101-Q7c": [{"F": 1.5, "t": 0.0025}, {"F": 1.3, "t": 0.0020}],
    "IG-PH-2P-2101-Q8ci": [{"F": 9.2e-7}, {"F": 7.4e-7}],
    "IG-PH-2P-2101-Q8cii": [{"v": 3.6}, {"v": 3.4}],
    "IG-PH-2P-2106-Q7c": [{"t": 0.13}, {"t": 0.09}],
    "IG-PH-2P-2201-Q1bii": [{"m": 68, "v": 13}, {"m": 72, "v": 14}],
    "IG-PH-2P-2201-Q1biii": [{"t": 0.27}, {"t": 0.33}],
    "IG-PH-2P-2201-R-Q2ai": [{"p": 6.7, "t": 0.014}, {"p": 5.9, "t": 0.012}],
    "IG-PH-2P-2301-Q5aii": [{"W": 300}, {"W": 230}],
    "IG-PH-2P-2301-R-Q7a": [{"m": 0.064}, {"m": 0.058}],
    "IG-PH-2P-2306-R-Q4b": [{"F": 12000}, {"F": 18000}],
    "IG-PH-2P-2306-Q4b": [{"pY": 0.21}, {"pY": 0.13}],
    "IG-PH-2P-2306-Q4d": [{"m": 0.19}, {"m": 0.21}],
    "IG-PH-2P-2311-Q2ai": [{"M": 21}, {"M": 17}],
    "IG-PH-2P-2311-Q6bii": [{"m": 3.1e-8, "v": 26000}, {"m": 2.6e-8, "v": 22000}],
    "IG-PH-2P-2311-Q6biv": [{"F": 3.2e-3, "m": 1.2}, {"F": 2.6e-3, "m": 1.4}],
    "IG-PH-2P-2406-R-Q8aii": [{"v": 1.30e5, "a": 1.90e11}, {"v": 1.38e5, "a": 2.10e11}],
    "IG-PH-2P-2411-Q3biii": [{"m": 7.6}, {"m": 8.6}],
    "IG-PH-2P-2411-Q3biv": [{"t": 0.48}, {"t": 0.62}],
    "IG-PH-2P-2506-R-Q5bii": [{"t": 0.0070}, {"t": 0.0055}],
    "IG-PH-2P-2511-Q3aii": [{"m": 13000}, {"m": 17000}],
    "IG-PH-2P-2511-Q3aiii": [{"p": 66000, "F": 6100}, {"p": 63000, "F": 5800}],
}
if __name__ == "__main__":
    bad = 0
    for pid, d in V.items():
        for k, ver in enumerate(d["versions"]):
            got = d["_calc"](IN[pid][k]); want = float(ver["answer"]["v"][0])
            if abs(got - want) > abs(want) * 0.005: bad += 1; print("ANSWER", pid, k + 1, got, want)
    out = {pid: {"versions": d["versions"]} for pid, d in V.items()}
    os.makedirs(ROOT + "/data/exam/new-numbers", exist_ok=True)
    json.dump(out, open(ROOT + "/data/exam/new-numbers/forces.json", "w"), ensure_ascii=False, indent=1)
    print(len(out), "parts,", sum(len(d["versions"]) for d in out.values()), "versions,", bad, "answers disagree")
