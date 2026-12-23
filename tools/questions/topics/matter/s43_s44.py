# Solids, liquids and gases stars S43 Temperature and molecular speed (P5.18, P5.19) and S44 Gas laws (P5.20, P5.21, P5.22).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t5/misconceptions.md):
# 'motion decreases' instead of 'move more slowly'; slower molecules not linked to fewer or weaker collisions with the walls;
# collisions between molecules given as the cause of pressure; 'hit the walls less' without 'more often' or 'per second';
# forgetting that the force of each hit is unchanged when only the volume changes; not linking constant temperature to
# constant kinetic energy; temperatures not converted to kelvin (the most common lost mark on p1/T1 = p2/T2);
# converting kelvin back to Celsius by mistake; using p1V1 = p2V2 when the volume is fixed; rearranging errors;
# kPa/Pa power-of-ten errors and standard form; assuming volumes scale like cubes.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# On Earth, g = 10 N/kg is always stated in the stem.
# Average kinetic energy values are real: 3/2 kT = 2.07 × 10⁻²³ J per kelvin, rounded to 2 or 3 s.f.


def r6(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6) if abs(x) >= 1e-3 else float("%.6g" % x)


def _split_by(item_id, notes, levels=(1, 2, 3)):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].startswith(item_id):
            for v in it["variants"]:
                v.pop("_b", None)


def _set(item_id, **k):
    for it in items:
        if it["id"] == item_id:
            it.update(k)


def _n(x):
    """Number as printed: thousands split by a space, minus as a real minus sign."""
    s = ("%d" % x) if float(x).is_integer() else ("%s" % x)
    neg = s.startswith("-")
    s = s.lstrip("-")
    if "." not in s and len(s) > 4:
        s = "{:,}".format(int(s)).replace(",", " ")
    return ("−" if neg else "") + s


_SUP = str.maketrans("-0123456789", "⁻⁰¹²³⁴⁵⁶⁷⁸⁹")


def _sf(m, e):
    """Standard form as printed: _sf('6.0', -21) -> '6.0 × 10⁻²¹'."""
    return "%s × 10%s" % (m, str(e).translate(_SUP))


def fa(x, sf=None):
    """A number as the page shows a numeric answer: whole numbers as they are, otherwise 3 s.f. (or sf), standard form from 1 000 000 or below 0.001."""
    import math
    x = float(x)
    sups = dict(zip("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻"))
    def group(t):
        w = t.split(".")[0].lstrip("-")
        return t if len(w) < 5 else t.replace(w, "{:,}".format(int(w)).replace(",", " "), 1)
    if not sf and x.is_integer() and abs(x) < 1e6:
        return group(str(int(x))).replace("-", "−")
    p = sf or 3
    if x and (abs(x) >= 1e6 or abs(x) < 1e-3):
        e = math.floor(math.log10(abs(x))); m = x / 10 ** e
        if abs(float("%.*e" % (p - 1, m))) >= 10:
            m /= 10; e += 1
        ms = "%.*f" % (p - 1, m)
        if not sf:
            ms = ms.rstrip("0").rstrip(".") if "." in ms else ms
        return ms.replace("-", "−") + " × 10" + "".join(sups[c] for c in str(e))
    t = "%.*g" % (p, x)
    if not sf:
        f = float(t); t = str(int(f)) if f.is_integer() else repr(f)
    return group(t).replace("-", "−")


# =====================================================================
# S43 Temperature and molecular speed
# =====================================================================

# ---------------- P5.18 higher temperature, faster molecules ----------------
mcq("S43-01", "P5.18", 1, "A sealed {c} of air is {act}. What happens to the average speed of the air molecules inside?",
    [o("It increases, as the molecules gain kinetic energy", True),
     o("It increases, as each molecule gets heavier", why="They do move faster, but not because they are heavier: warming doesn't change the mass of a molecule. They gain kinetic energy."),
     o("It stays the same, as the {c} is sealed", why="Sealing keeps the molecules in, but energy still gets in. The warmer molecules have more kinetic energy, so on average they move faster."),
     o("It stays the same, as their kinetic energy is unchanged", why="Warming the air transfers energy to the kinetic energy stores of its molecules, so their kinetic energy rises and on average they move faster.")],
    "Warming a gas transfers energy to the kinetic energy stores of its molecules. The mass of each molecule doesn't change, so they move faster on average.",
    ["kinetic energy", "average speed", "temperature"],
    variants=[{"c": "plastic bottle", "act": "left in hot sunshine"}, {"c": "metal can", "act": "warmed on a radiator"},
              {"c": "glass flask", "act": "stood in a bowl of hot water"}, {"c": "jam jar", "act": "carried from a cold shed into a warm kitchen"}],
    not_with=["S43-03", "S43-04", "S43-05", "S43-06", "S43-09"])

typed("S43-02", "P5.18", 2, "A sealed tin of gas is moved from a warm room into a freezer. Describe how the motion of the gas molecules changes.", "A short phrase",
      ["they move more slowly", "more slowly", "slower", "they move slower", "they slow down", "slow down", "they move less quickly", "less quickly",
       "lower average speed", "average speed decreases", "their average speed decreases", "their speed decreases", "lower speed", "they have a lower speed",
       "they have less kinetic energy", "less kinetic energy", "they lose kinetic energy", "kinetic energy decreases", "less fast", "not as fast",
       "they don't move as fast", "they do not move as fast", "not as quickly", "reduced speed", "speed goes down", "they move more slowly on average",
       "they slow down and have less kinetic energy", "slower on average", "they move at a lower speed",
       "they no longer move as fast", "no longer as fast", "they move slowly", "not as fast as before", "they are not moving as fast", "not moving as fast"],
      ["they move more slowly and vibrate less", "they vibrate less", "vibrate less", "they vibrate more slowly", "motion decreases", "the motion decreases", "they move less", "move less", "less movement", "movement decreases", "less motion", "they stop moving",
       "stop moving", "stop", "they stop", "faster", "they move faster", "speed up", "they speed up", "they get smaller", "they shrink", "they contract",
       "they move closer together", "closer together", "they vibrate", "they freeze", "they become a solid", "less random", "no kinetic energy",
       "they lose all their energy", "they have no kinetic energy", "they lose energy", "they have less energy", "less energy", "they vibrate slower"],
      ["they move more slowly", "More slowly", "they move slower", "they slow down", "slower", "slowly", "they move slower on average", "their average speed goes down",
       "lower speed", "the speed decreases", "less kinetic energy", "they have less kinetic energy", "kinetic energy goes down", "they dont move as fast",
       "they move less fast", "the molecules slow down", "they move more slowley", "they have a lower kinetic energy so move more slowly", "slower speed",
       "the average speed of the molecules decreases", "less KE", "KE decreases", "they move slowly", "they no longer move as fast", "not as fast as before", "they are not moving as fast", "they move slower and slower"],
      ["they move more slowly and vibrate less", "they vibrate less", "motion decreases", "they move less", "less movement", "they stop moving", "they move faster", "they speed up", "they get smaller", "they move closer together",
       "they vibrate more slowly", "they lose energy", "no kinetic energy", "they freeze", "movement decreases", "the motion of the molecules decreases"],
      "Cooling the gas takes energy from the kinetic energy stores of its molecules, so they move more slowly: their average speed falls. Say 'more slowly' or 'lower speed'; 'the motion decreases' is too vague to earn the mark.",
      ["kinetic energy", "average speed"],
      rw={"they move more slowly and vibrate less": "Moving more slowly is right, but gas molecules don't vibrate about fixed positions: they move freely, just more slowly.",
          "they vibrate less": "Gas molecules don't vibrate about fixed positions: they move freely. Cooling makes them move more slowly.",
          "vibrate less": "Gas molecules don't vibrate about fixed positions: they move freely. Cooling makes them move more slowly.",
          "they vibrate more slowly": "Gas molecules don't vibrate about fixed positions: they move freely. Cooling makes them move more slowly.",
          "motion decreases": "Too vague: say how the motion changes. The molecules move more slowly (their average speed falls).",
          "the motion decreases": "Too vague: say how the motion changes. The molecules move more slowly (their average speed falls).",
          "they move less": "Too vague: say how. The molecules move more slowly (their average speed falls).",
          "move less": "Too vague: say how. The molecules move more slowly (their average speed falls).",
          "less movement": "Too vague: say how. The molecules move more slowly (their average speed falls).",
          "movement decreases": "Too vague: say how. The molecules move more slowly (their average speed falls).",
          "less motion": "Too vague: say how. The molecules move more slowly (their average speed falls).",
          "they stop moving": "A freezer is far above absolute zero. The molecules keep moving, just more slowly.",
          "stop moving": "A freezer is far above absolute zero. The molecules keep moving, just more slowly.",
          "stop": "A freezer is far above absolute zero. The molecules keep moving, just more slowly.",
          "they stop": "A freezer is far above absolute zero. The molecules keep moving, just more slowly.",
          "faster": "Cooling takes kinetic energy away, so the molecules move more slowly.",
          "they move faster": "Cooling takes kinetic energy away, so the molecules move more slowly.",
          "speed up": "Cooling takes kinetic energy away, so the molecules slow down.",
          "they speed up": "Cooling takes kinetic energy away, so the molecules slow down.",
          "they get smaller": "Molecules don't change size when cooled. They move more slowly.",
          "they shrink": "Molecules don't change size when cooled. They move more slowly.",
          "they contract": "Molecules don't change size when cooled. They move more slowly.",
          "they move closer together": "The question is about how they move: they move more slowly.",
          "closer together": "The question is about how they move: they move more slowly.",
          "they vibrate": "Vibrating about fixed positions describes a solid. The gas molecules still move freely, but more slowly.",
          "they freeze": "Say how their motion changes: the molecules move more slowly.",
          "they become a solid": "Say how their motion changes: the molecules move more slowly.",
          "less random": "Their motion is still random. What changes is their speed: they move more slowly.",
          "no kinetic energy": "They still have kinetic energy, just less of it, so they move more slowly.",
          "they have no kinetic energy": "They still have kinetic energy, just less of it, so they move more slowly.",
          "they lose all their energy": "They lose some kinetic energy, not all of it, so they move more slowly.",
          "they lose energy": "Say which energy and what it does: they have less kinetic energy, so they move more slowly.",
          "they have less energy": "Say which energy and what it does: they have less kinetic energy, so they move more slowly.",
          "less energy": "Say which energy and what it does: they have less kinetic energy, so they move more slowly.",
          "they vibrate slower": "Vibrating about fixed positions describes a solid. The gas molecules still move freely, but more slowly."},
      accept_if=[["slow"], ["slower"], ["slowly"], ["speed", "less"], ["speed", "lower"], ["speed", "decrease"], ["speed", "reduced"], ["speed", "falls"],
                 ["speed", "drops"], ["speed", "down"], ["kinetic", "down"], ["ke", "less"], ["ke", "lower"], ["ke", "decrease"], ["ke", "down"], ["kinetic", "less"], ["kinetic", "lower"], ["kinetic", "decrease"], ["kinetic", "reduced"], ["less", "fast"], ["less", "quickly"]],
      reject_words=["faster", "quicker", "increase", "increases", "vibrate", "vibrates", "vibrating", "no", "stop", "stops", "zero"],
      not_with=["S43-07"], model="They move more slowly")

twotier("S43-03", "P5.18", 2, "A heater gently warms the gas inside a sealed flask.",
        "Which energy stores of the gas molecules does most of the energy go into?",
        [o("Their kinetic energy stores", True),
         o("Their potential energy stores", why="Gas molecules are far apart and hardly pull on each other, so warming a gas doesn't fill their potential energy stores. The energy goes into their kinetic energy stores."),
         o("Their chemical energy stores", why="Gently warming a gas doesn't change its molecules chemically. The energy goes into their kinetic energy stores.")],
        "Why do the molecules move faster when the gas is warmed?",
        [o("Their kinetic energy goes up, while their mass stays the same.", True, sup="Their kinetic energy stores"),
         o("Their potential energy rises, so they move apart faster.", why="Warming a gas doesn't fill the potential energy stores of its molecules. Their kinetic energy rises, and with the same mass that means a higher speed.", sup="Their potential energy stores"),
         o("Energy stored in their bonds is released as they move about.", why="Warming a gas doesn't store energy in its molecules' bonds or release it. The energy goes into their kinetic energy stores.", sup="Their chemical energy stores"),
         o("Each molecule becomes heavier, so it carries more kinetic energy.", why="Heating doesn't change the mass of a molecule. With the same mass, more kinetic energy means more speed.", sup="Their kinetic energy stores")],
        "Heating a gas transfers energy to the kinetic energy stores of its molecules. Kinetic energy = ½ × mass × speed², and the mass of each molecule doesn't change, so more kinetic energy means a higher average speed.",
        ["kinetic energy", "average speed"], not_with=["S43-01", "S43-05", "S43-08"])

cols("S43-04", "P5.18", 1, "Two identical sealed cans hold the same amount of the same gas. One is at 20 °C and the other is at 80 °C. Which can has each of these? Choose one answer in each column.",
     [("Faster molecules on average",
       [o("The 80 °C can", True),
        o("The 20 °C can", why="The 80 °C can is hotter, so its molecules have more kinetic energy on average and move faster."),
        o("The same in both", why="The 80 °C can is hotter, so its molecules have more kinetic energy on average and move faster.")]),
      ("Heavier molecules",
       [o("The same in both", True),
        o("The 80 °C can", why="Temperature doesn't change the mass of a molecule. It is the same gas, so the molecules have the same mass."),
        o("The 20 °C can", why="Temperature doesn't change the mass of a molecule. It is the same gas, so the molecules have the same mass.")]),
      ("More molecules",
       [o("The same in both", True),
        o("The 80 °C can", why="The cans hold the same amount of gas. Heating doesn't make more molecules."),
        o("The 20 °C can", why="The cans hold the same amount of gas. Cooling doesn't make more molecules.")])],
     "The hotter gas has molecules with more kinetic energy on average, so they move faster. Temperature doesn't change how many molecules there are or the mass of each one.",
     ["kinetic energy", "average speed", "temperature"], not_with=["S43-09"])

mcq("S43-05", "P5.18", 2, "A gas is heated from 20 °C to 60 °C. Which statement about the speeds of its molecules is true?",
    [o("The average speed is higher, and the molecules have a range of speeds.", True),
     o("The average speed is higher, and every molecule has the same speed.", why="The average speed is higher, but molecules keep colliding and swapping energy, so at any temperature they have a range of speeds."),
     o("The average speed is unchanged, and the molecules have a range of speeds.", why="They do have a range of speeds, but the hotter gas has more kinetic energy per molecule on average, so the average speed is higher."),
     o("The average speed is unchanged, and every molecule has the same speed.", why="The hotter gas has more kinetic energy per molecule, so the average speed is higher. And the molecules keep colliding, so they always have a range of speeds.")],
    "At any temperature the molecules have a range of speeds, because they keep colliding. Heating raises the average speed, but some molecules are still slower than others.",
    ["average speed", "kinetic energy"], not_with=["S43-01", "S43-03", "S43-04"])

spot("S43-06", "P5.18", 2, "A student explains why the molecules of a gas in a sealed, rigid can move faster when the gas is heated.",
     ["The gas is heated.", "Energy is transferred to the gas molecules.", "Their average size increases.", "So their average speed increases."], 2,
     [o("Their average kinetic energy increases.", True),
      o("Their average potential energy increases.", why="Gas molecules are far apart and hardly pull on each other, so the energy goes into their kinetic energy stores. More kinetic energy is what means more speed."),
      o("Their average mass increases.", why="Heating doesn't change the mass of a molecule. Their kinetic energy increases, so they move faster."),
      o("Their average temperature increases.", why="A single molecule doesn't have a temperature: the gas does. Heating raises the average kinetic energy of the molecules, and that is what makes them faster.")],
     "Heating transfers energy to the kinetic energy stores of the molecules. With the same mass, more kinetic energy means a higher average speed. Molecules don't get bigger when heated.",
     ["kinetic energy", "average speed"], not_with=["S43-01", "S43-03"])

mcq("S43-07", "P5.18", 2, "A student writes: 'When the gas cools, the motion of the molecules decreases.' This is too vague to earn the mark. Which sentence would earn it?",
    [o("The molecules move more slowly.", True),
     o("The molecules move about less.", why="That is still vague. Say what changes: the molecules move more slowly (their average speed falls)."),
     o("The molecules move in fewer directions.", why="Their motion is still random, in every direction. What changes is their speed: they move more slowly."),
     o("The molecules move closer together.", why="The gas still fills its whole container. The change in their motion is that they move more slowly.")],
    "Be specific: cooling a gas lowers the average kinetic energy of its molecules, so they move more slowly. 'The motion decreases' doesn't say what has changed.",
    ["average speed", "kinetic energy"], not_with=["S43-02"])

twotier("S43-08", "P5.18", 3, "A sealed tank of gas is heated from 300 K to 600 K.",
        "On average, how fast do the molecules move now, compared with before?",
        [o("Less than twice as fast", True),
         o("Exactly twice as fast", why="The average kinetic energy doubles, but kinetic energy depends on speed squared, so the speed rises by less than double."),
         o("Four times as fast", why="That would need sixteen times the kinetic energy. Doubling the kelvin temperature only doubles the average kinetic energy, so the speed rises by less than double.")],
        "Why?",
        [o("The average kinetic energy doubles, and kinetic energy depends on speed squared.", True, sup="Less than twice as fast"),
         o("The average speed is directly proportional to the kelvin temperature.", why="It is the average kinetic energy that is proportional to the kelvin temperature, not the speed.", sup="Exactly twice as fast"),
         o("The molecules collide with each other more often, so they slow each other down.", why="Collisions between gas molecules don't lose kinetic energy overall, so they don't slow the gas down. The speed rises by less than double because kinetic energy depends on speed squared.", sup="Less than twice as fast"),
         o("Speed squared is proportional to temperature, so doubling it quadruples the speed.", why="It works the other way: if speed² doubles, the speed goes up by less than double (about 1.4 times), not four times.", sup="Four times as fast")],
        "The kelvin temperature doubles, so the average kinetic energy of the molecules doubles. Kinetic energy = ½ × mass × speed², so for the same mass, doubling the kinetic energy raises the speed by less than double (about 1.4 times).",
        ["kinetic energy", "average speed", "kelvin"], not_with=["S43-03", "S43-12", "S43-13"])

mcq("S43-09", "P5.18", 2, "A sealed container of gas stands on a bench. Which change would make the average speed of its molecules decrease?",
    [o("Cooling it, keeping its volume the same", True),
     o("Squeezing it, keeping its temperature the same", why="At the same temperature the average kinetic energy is the same, so the average speed doesn't change."),
     o("Leaving it for a week, keeping its temperature the same", why="Collisions don't wear the molecules down: no kinetic energy is lost overall. At the same temperature their average speed stays the same."),
     o("Warming it, letting its volume increase", why="The molecules spread out, but warming gives them more kinetic energy, so on average they move faster, not slower.")],
    "The average speed of the molecules depends on the temperature of the gas. Cooling lowers their average kinetic energy, so they move more slowly. Warming raises it, even if the gas expands. Squeezing or leaving the gas at the same temperature doesn't change it.",
    ["average speed", "temperature"], not_with=["S43-01", "S43-04", "S43-15"])

# ---------------- P5.19 kelvin temperature is proportional to average kinetic energy ----------------
v = []
for t1, t2, b in [(150, 300, 0), (200, 600, 0), (250, 500, 0), (100, 400, 0), (300, 450, 0), (240, 600, 0),
                  (27, 327, 1), (-73, 327, 1), (-23, 227, 1), (-173, 127, 1), (127, 327, 1), (-33, 327, 1),
                  (127, 27, 2), (227, 27, 2), (327, -123, 2), (227, 127, 2), (227, -73, 2), (27, -123, 2)]:
    T1, T2 = (t1, t2) if b == 0 else (t1 + 273, t2 + 273)
    u = "K" if b == 0 else "°C"
    v.append({"s1": _n(t1) + " " + u, "s2": _n(t2) + " " + u, "hc": "cooled" if b == 2 else "heated", "T1": T1, "T2": T2,
              "t1": T1 - 273, "t2": T2 - 273, "dec": " Give your answer as a decimal." if b == 2 else "", "answer": r6(T2 / T1), "_b": b,
              "c1": _n(t1), "c2": _n(t2), "ans": fa(T2 / T1)})
numeric("S43-10", "P5.19", 1, "A gas is {hc} from {s1} to {s2}. The average kinetic energy of its molecules at the end is how many times its value at the start?{dec}", "times", v,
        "The average kinetic energy of the molecules is proportional to the kelvin temperature, so the ratio of the energies equals the ratio of the kelvin temperatures: T₂ ÷ T₁.",
        ["kinetic energy", "kelvin", "proportional"],
        wrong_from=["t2/t1", "T1/T2", "t1/t2", "(T2-T1)/T1", "T2-T1", "(T2/T1)**2"])
_split_by("S43-10", notes=("kelvin", "Celsius", "cooling, Celsius"))
_set("S43-10a", feedback="The average kinetic energy is proportional to the kelvin temperature, so it changes by the same factor as the temperature.\n"
                         "E₂ ÷ E₁ = T₂ ÷ T₁\nE₂ ÷ E₁ = {T2} ÷ {T1}\nE₂ ÷ E₁ = {ans}")
_set("S43-10b", feedback="Change both temperatures to kelvin first (+ 273). The average kinetic energy is proportional to the kelvin temperature, not the Celsius temperature.\n"
                         "T₁ = {c1} + 273\nT₁ = {T1} K\nT₂ = {c2} + 273\nT₂ = {T2} K\nE₂ ÷ E₁ = T₂ ÷ T₁\nE₂ ÷ E₁ = {T2} ÷ {T1}\nE₂ ÷ E₁ = {ans}")
_set("S43-10c", feedback="Change both temperatures to kelvin (+ 273). Cooling gives a value less than 1. Dividing the Celsius values gives a wrong, and sometimes negative, answer.\n"
                         "T₁ = {c1} + 273\nT₁ = {T1} K\nT₂ = {c2} + 273\nT₂ = {T2} K\nE₂ ÷ E₁ = T₂ ÷ T₁\nE₂ ÷ E₁ = {T2} ÷ {T1}\nE₂ ÷ E₁ = {ans}")

v = []
for b, t1, E1, t2, E2 in [
        (0, 290, "6.0", 435, None), (0, 400, "8.28", 200, None), (0, 290, "6.0", 145, None),
        (0, 300, "6.2", 450, None), (0, 450, "9.3", 150, None), (0, 200, "4.14", 400, None),
        (1, 7, "5.8", 147, None), (1, 27, "6.2", 177, None), (1, 127, "8.28", -73, None),
        (1, -128, "3.0", 162, None), (1, 27, "6.2", -123, None), (1, 162, "9.0", -128, None),
        (2, 127, "8.28", None, "6.21"), (2, 27, "6.2", None, "3.1"), (2, 27, "6.2", None, "9.3"),
        (2, 17, "6.0", None, "3.0"), (2, 162, "9.0", None, "6.0"), (2, -73, "4.14", None, "8.28")]:
    # energies typed in full, in J, in standard form (the marking engine reads 9.0 × 10^-21, 9.0 × 10⁻²¹ and 9e-21)
    T1 = t1 if b == 0 else t1 + 273
    e1 = float(E1) * 1e-21
    if b < 2:
        T2 = t2 if b == 0 else t2 + 273
        e2 = e1 * T2 / T1
        u = "K" if b == 0 else "°C"
        txt = ("The average kinetic energy of the molecules in a gas is %s J at %s %s. The gas is %s to %s %s. Calculate the new average kinetic energy of the molecules."
               % (_sf(E1, -21), _n(t1), u, "heated" if T2 > T1 else "cooled", _n(t2), u))
        ans, unit = e2, "J"
    else:
        e2 = float(E2) * 1e-21
        T2 = T1 * e2 / e1
        txt = ("The average kinetic energy of the molecules in a gas is %s J at %s °C. The gas is %s until the average kinetic energy is %s J. Calculate the new temperature of the gas in °C."
               % (_sf(E1, -21), _n(t1), "heated" if e2 > e1 else "cooled", _sf(E2, -21)))
        ans, unit = T2 - 273, "°C"
    v.append({"txt": txt, "u": unit, "E1": e1, "E2": e2, "T1": T1, "T2": T2, "t1": T1 - 273, "t2": T2 - 273, "answer": r6(ans), "_b": b,
              "c1": _n(t1), "c2": _n(t2) if t2 is not None else "", "E1s": "(%s)" % _sf(E1, -21), "E1m": E1, "E2m": E2 or "",
              "rat": fa(float(E2) / float(E1)) if E2 else "", "T1s": _n(T1), "T2s": _n(round(T2, 6)), "ans": fa(ans)})
numeric("S43-11", "P5.19", 2, "{txt}", "{u}", v,
        "The average kinetic energy is proportional to the kelvin temperature, so E₂ ÷ E₁ = T₂ ÷ T₁. Use kelvin temperatures (°C + 273).",
        ["kinetic energy", "kelvin", "proportional"],
        wrong_from=["E1*t2/t1", "E1*T1/T2", "E1*(T2-T1)/T1", "T2", "t1*E2/E1", "T1*E1/E2-273", "E1*T2/T1/1000"])
_split_by("S43-11", notes=("kelvin", "Celsius", "find the temperature"), levels=(2, 2, 3))
_set("S43-11a", feedback="The average kinetic energy is proportional to the kelvin temperature.\n"
                         "E₂ ÷ E₁ = T₂ ÷ T₁\nE₂ ÷ {E1s} = {T2s} ÷ {T1s}\nE₂ = {E1s} × {T2s} ÷ {T1s}\nE₂ = {ans} J")
_set("S43-11b", feedback="Change both temperatures to kelvin (+ 273) first. Using the Celsius values gives the wrong answer.\n"
                         "T₁ = {c1} + 273\nT₁ = {T1s} K\nT₂ = {c2} + 273\nT₂ = {T2s} K\nE₂ ÷ E₁ = T₂ ÷ T₁\nE₂ ÷ {E1s} = {T2s} ÷ {T1s}\nE₂ = {E1s} × {T2s} ÷ {T1s}\nE₂ = {ans} J")
_set("S43-11c", feedback="Change the starting temperature to kelvin (+ 273). The kelvin temperature changes by the same factor as the energy; the 10⁻²¹ cancels when you divide the energies. Then subtract 273 to give the answer in °C.\n"
                         "T₁ = {c1} + 273\nT₁ = {T1s} K\nE₂ ÷ E₁ = T₂ ÷ T₁\n{E2m} ÷ {E1m} = T₂ ÷ {T1s}\n{rat} = T₂ ÷ {T1s}\nT₂ = {rat} × {T1s}\nT₂ = {T2s} K\n"
                         "Temperature = {T2s} − 273\nTemperature = {ans} °C")

typed("S43-12", "P5.19", 1, "Complete the sentence. The kelvin temperature of a gas is ______ to the average kinetic energy of its molecules.", "One or two words",
      ["proportional", "in direct proportion", "proportionate", "linked proportionally"],
      ["inversely proportional", "equal", "the same", "related", "linked", "connected", "opposite", "unrelated", "similar",
       "added", "converted", "equivalent", "inverse", "exponential", "squared", "increased"],
      ["proportional", "Proportional", "directly proportional", "directly proportionate", "proportinal", "propotional", "directly porportional", "in direct proportion", "propertional"],
      ["inversely proportional", "indirectly proportional", "equal", "the same", "related", "linked", "connected", "opposite", "unrelated", "not proportional", "squared", "equivalent"],
      "The kelvin temperature of a gas is directly proportional to the average kinetic energy of its molecules: double the kelvin temperature and the average kinetic energy doubles.",
      ["proportional", "kelvin", "kinetic energy"],
      rw={"inversely proportional": "It is the other way: a higher kelvin temperature means more kinetic energy, not less. They are directly proportional.",
          "inverse": "A higher kelvin temperature means more kinetic energy, not less. They are directly proportional.",
          "equal": "A temperature can't equal an energy: they have different units. They are proportional.",
          "the same": "A temperature can't be the same as an energy: they have different units. They are proportional.",
          "equivalent": "Be exact: double one and the other doubles, so they are proportional.",
          "related": "True, but say how: double one and the other doubles, so they are proportional.",
          "linked": "True, but say how: double one and the other doubles, so they are proportional.",
          "connected": "True, but say how: double one and the other doubles, so they are proportional.",
          "similar": "Say how they are linked: double one and the other doubles, so they are proportional.",
          "opposite": "A higher kelvin temperature means more kinetic energy. They are directly proportional.",
          "unrelated": "They are closely linked: double the kelvin temperature and the average kinetic energy doubles.",
          "added": "Nothing is added. Double the kelvin temperature and the average kinetic energy doubles: proportional.",
          "converted": "Nothing is converted. Double the kelvin temperature and the average kinetic energy doubles: proportional.",
          "exponential": "Double the kelvin temperature and the average kinetic energy doubles: directly proportional.",
          "squared": "Double the kelvin temperature and the average kinetic energy doubles, not quadruples: directly proportional.",
          "increased": "Say how they are linked: double one and the other doubles, so they are proportional."},
      accept_if=[["proportional"], ["proportion"]],
      reject_words=["inversely", "inverse", "indirectly", "not", "squared", "square"],
      not_with=["S43-13", "S43-18"])

mcq("S43-13", "P5.19", 1, "Which of these is proportional to the average kinetic energy of the molecules of a gas?",
    [o("Its temperature in kelvin", True),
     o("Its temperature in degrees Celsius", why="At 0 °C the molecules still have plenty of kinetic energy (0 °C is 273 K). It is the kelvin temperature that is proportional to it."),
     o("The average speed of its molecules", why="The average speed rises when the energy rises, but not in proportion: kinetic energy depends on speed squared. It is the kelvin temperature that is proportional to it."),
     o("The square root of its kelvin temperature", why="Doubling the kelvin temperature doubles the average kinetic energy, so the energy is proportional to the kelvin temperature itself, not its square root.")],
    "The kelvin temperature of a gas is proportional to the average kinetic energy of its molecules. The Celsius temperature isn't: 0 °C is 273 K, not zero energy.",
    ["kelvin", "kinetic energy", "proportional"], not_with=["S43-12", "S43-17", "S43-20", "S43-08", "S43-14"])

twotier("S43-14", "P5.19", 3, "A gas is at 17 °C. It is heated until the average kinetic energy of its molecules has doubled.",
        "What is the temperature of the gas now?",
        [o("307 °C", True),
         o("34 °C", why="Doubling the Celsius temperature doesn't double the energy. 17 °C is 290 K; double that is 580 K, which is 580 − 273 = 307 °C."),
         o("580 °C", why="580 is the new kelvin temperature: 580 K. Change it back to °C by taking off 273: 307 °C.")],
        "Why?",
        [o("The kelvin temperature doubles, then 273 is taken off to give °C.", True, sup="307 °C"),
         o("The Celsius temperature doubles, because 0 °C means zero energy.", why="At 0 °C (273 K) the molecules still move fast. Their energy is zero only at absolute zero, 0 K, so it is the kelvin temperature that doubles.", sup="34 °C"),
         o("580 K and 580 °C are the same temperature, because the degrees are the same size.", why="The degrees are the same size, but the two scales start at different zeros: 580 K is 580 − 273 = 307 °C.", sup="580 °C"),
         o("Energy is proportional to temperature, so any temperature scale works.", why="Only a scale that starts at absolute zero works. The energy is proportional to the kelvin temperature, not the Celsius temperature.", sup="34 °C")],
        "The average kinetic energy is proportional to the kelvin temperature, so the kelvin temperature must double.\n17 °C = 290 K\n2 × 290 = 580 K\nChange back to °C.\n580 − 273 = 307 °C",
        ["kelvin", "kinetic energy", "proportional"], not_with=["S43-12", "S43-13", "S43-17", "S43-18", "S43-10", "S43-20"])

twotier("S43-15", "P5.19", 2, "Air in a sealed syringe is pushed slowly to half its volume. Its temperature stays at 20 °C the whole time.",
        "What happens to the average kinetic energy of the air molecules?",
        [o("It stays the same", True),
         o("It becomes twice as big", why="The pressure doubles, but the temperature hasn't changed, so the average kinetic energy of the molecules hasn't either."),
         o("It becomes half as big", why="The volume halves, but less room doesn't slow the molecules down. The temperature is the same, so their average kinetic energy is the same.")],
        "Why?",
        [o("The temperature is the same, so the average kinetic energy is too.", True, sup="It stays the same"),
         o("The pressure has doubled, so each molecule has twice the energy.", why="The pressure doubles because the molecules hit each square metre of wall twice as often, not because they have more energy.", sup="It becomes twice as big"),
         o("The temperature is the same, but the molecules have half the room to move.", why="Less room doesn't slow the molecules down: gas molecules are still far apart. At the same temperature they move just as fast on average.", sup="It becomes half as big"),
         o("The temperature is the same, but squeezing gives each molecule more energy.", why="If the molecules had gained kinetic energy, the temperature would have risen. It stayed at 20 °C, so their average kinetic energy is the same.", sup="It becomes twice as big")],
        "The average kinetic energy of the molecules is proportional to the kelvin temperature. If the temperature stays the same, so does the average kinetic energy, whatever happens to the volume or pressure.",
        ["kinetic energy", "kelvin", "temperature"], not_with=["S43-16", "S43-09"])

cols("S43-16", "P5.19", 2, "Cylinder X holds {g} at {t} and {pa} kPa. Cylinder Y holds the same gas at {t} and {pb} kPa. How do they compare? Choose one answer in each column.",
    [("Average kinetic energy of the molecules",
      [o("The same in both", True),
       o("Greater in X", why="X has the higher pressure because more molecules hit each square metre of its walls each second. At the same temperature the molecules have the same average kinetic energy."),
       o("Greater in Y", why="The pressure doesn't set the energy of each molecule. Both gases are at the same temperature, so the average kinetic energy is the same.")]),
     ("Molecules hitting each square metre of wall each second",
      [o("Greater in X", True),
       o("The same in both", why="The molecules move just as fast in both, so the higher pressure in X must come from more of them hitting each square metre of wall each second."),
       o("Greater in Y", why="X has the higher pressure. At the same temperature each hit is just as hard, so more molecules must hit each square metre of X's walls each second.")])],
    "The average kinetic energy of the molecules depends only on the kelvin temperature. Both cylinders are at the same temperature, so it is the same in both. X has a higher pressure because it has more molecules hitting each square metre of wall each second.",
    ["kinetic energy", "temperature"],
    variants=[{"g": "nitrogen", "t": "300 K", "pa": "400", "pb": "200"}, {"g": "oxygen", "t": "20 °C", "pa": "600", "pb": "300"},
              {"g": "helium", "t": "15 °C", "pa": "1000", "pb": "500"}],
    not_with=["S43-15"])

multi("S43-17", "P5.19", 3, "A gas is heated. Which of these changes double the average kinetic energy of its molecules? Choose all that apply.",
      [o("From 150 K to 300 K", True),
       o("From 27 °C to 327 °C", True),
       o("From −73 °C to 127 °C", True),
       o("From 20 °C to 40 °C", why="In kelvin that is 293 K to 313 K, a rise of only about 7%."),
       o("From 300 K to 600 °C", why="600 °C is 873 K, so the kelvin temperature has nearly tripled, not doubled."),
       o("From 100 K to 200 °C", why="200 °C is 473 K, so the kelvin temperature has gone up nearly five times, not doubled.")],
      "The average kinetic energy is proportional to the kelvin temperature, so it doubles when the kelvin temperature doubles.\n27 °C = 300 K\n327 °C = 600 K\n−73 °C = 200 K\n127 °C = 400 K",
      ["kinetic energy", "kelvin", "proportional"], not_with=["S43-10", "S43-14", "S43-13"])

spot("S43-18", "P5.19", 2, "A gas is heated from 27 °C to 87 °C. A student works out how many times greater the average kinetic energy of its molecules becomes.",
     ["Average kinetic energy is proportional to the kelvin temperature.", "Ratio = 87 ÷ 27", "= 3.2"], 1,
     [o("Ratio = 360 ÷ 300", True),
      o("Ratio = 300 ÷ 360", why="That is the wrong way up: the energy at the end goes on top, so 360 ÷ 300 = 1.2."),
      o("Ratio = 360 ÷ 27", why="Both temperatures must be in kelvin. 27 °C is 300 K, so 360 ÷ 300 = 1.2."),
      o("Ratio = 27 ÷ 360", why="Both temperatures must be in kelvin, and the energy at the end goes on top: 360 ÷ 300 = 1.2.")],
     "Change both temperatures to kelvin.\nT₁ = 27 + 273\n= 300 K\nT₂ = 87 + 273\n= 360 K\nRatio = 360 ÷ 300\n= 1.2\nDividing Celsius values is the classic mistake.",
     ["kelvin", "kinetic energy", "proportional"], carried=[2], not_with=["S43-12", "S43-13", "S43-10", "S43-14"])

v = []
for E in [2, 4, 6, 8, 10, 12]:
    T = E / 0.0207
    v.append({"E": E, "Es": "%.1f" % E, "T": T, "answer": round(T - 273), "Tr": "%d" % round(T), "ans": _n(round(T) - 273)})
numeric("S43-19", "P5.19", 2, "The graph shows how the average kinetic energy of the molecules of a gas depends on its temperature in kelvin. Use the graph to find the temperature, in °C, at which the average kinetic energy is {Es} × 10⁻²¹ J.", "°C", v,
        "Read across from the energy to the line, then down to the temperature axis: this gives the temperature in kelvin, about {Tr} K. Subtract 273 to change it to °C.\n"
        "T = {Tr} − 273\nT = {ans} °C",
        ["kinetic energy", "kelvin"], wrong_from=["T", "T+273"], tol=dict(abs=20),
        graph=dict(kind="line", xlabel="temperature in K", ylabel="average kinetic energy in 10⁻²¹ J", xmax=600, ymax=14, xstep=100, ystep=2,
                   lines=[dict(pts=[[0, 0], [600, 12.42]])]))

mcq("S43-20", "P5.19", 3, "A gas is heated from 0 °C to 273 °C. What happens to the average kinetic energy of its molecules?",
    [o("It doubles", True),
     o("It becomes 273 times as big", why="0 °C isn't zero energy: it is 273 K. 273 °C is 546 K, which is twice 273 K, so it doubles."),
     o("It starts from zero, as molecules at 0 °C don't move", why="At 0 °C (273 K) the molecules are still moving fast. Zero kinetic energy would need absolute zero, −273 °C."),
     o("It stays the same, as it is the same gas", why="The gas is hotter: 546 K against 273 K. The average kinetic energy is proportional to the kelvin temperature, so it doubles.")],
    "Change to kelvin.\n0 °C = 273 K\n273 °C = 546 K\nThe kelvin temperature has doubled, so the average kinetic energy doubles. 0 °C isn't zero energy.",
    ["kelvin", "kinetic energy", "proportional"], not_with=["S43-13"])

# ---- S43 Spot the error practice ----
spot("S43-61", "P5.18", 2, "A student explains why heating the gas in a sealed, rigid can makes its molecules move faster.",
     ["A heater warms the can.", "Collisions between the molecules transfer energy to their kinetic energy stores.", "Their average kinetic energy increases.",
      "So the molecules move faster on average."], 1,
     [o("The heater transfers energy to their kinetic energy stores.", True),
      o("The heater transfers energy to their potential energy stores.", why="Gas molecules are far apart and hardly pull on each other, so the energy doesn't go into potential energy stores. It goes into their kinetic energy stores."),
      o("Collisions between the molecules transfer energy to their potential energy stores.", why="Two slips: the energy comes from the heater, not from collisions between molecules, and it goes into their kinetic energy stores."),
      o("Collisions between the molecules transfer energy to their chemical energy stores.", why="Two slips: collisions between molecules only share energy out, and warming a gas doesn't change its molecules chemically. The heater fills their kinetic energy stores.")],
     "Collisions between molecules only share energy out between them: they don't add any overall. The extra kinetic energy comes from the heater, so the molecules move faster on average.",
     ["kinetic energy", "average speed"], practice=True)

spot("S43-62", "P5.19", 2, "A gas is heated from 27 °C to 227 °C. A student works out how many times greater the average kinetic energy of its molecules becomes.",
     ["Average kinetic energy is proportional to the temperature in °C.", "Ratio = 227 ÷ 27", "= 8.4"], 0,
     [o("Average kinetic energy is proportional to the temperature in K.", True),
      o("Average kinetic energy is proportional to the square of the temperature in °C.", why="It is directly proportional to the kelvin temperature: 500 ÷ 300 = 1.67."),
      o("Average speed is proportional to the temperature in °C.", why="The rule links the average kinetic energy (not the speed) to the kelvin temperature (not °C)."),
      o("Average speed is proportional to the temperature in K.", why="It is the average kinetic energy, not the average speed, that is proportional to the kelvin temperature.")],
     "The average kinetic energy is proportional to the kelvin temperature.\n27 °C = 300 K\n227 °C = 500 K\nRatio = 500 ÷ 300\n= 1.67",
     ["kelvin", "kinetic energy", "proportional"], carried=[1, 2], practice=True)

spot("S43-63", "P5.19", 3, "The average kinetic energy of the molecules in a gas is 6.2 × 10⁻²¹ J at 27 °C. A student calculates it at 327 °C.",
     ["T₁ = 27 + 273", "= 300 K", "T₂ = 327 + 273", "= 600 K", "New average kinetic energy = 6.2 × 10⁻²¹ × 300 ÷ 600", "= 3.1 × 10⁻²¹ J"], 4,
     [o("New average kinetic energy = 6.2 × 10⁻²¹ × 600 ÷ 300", True),
      o("New average kinetic energy = 6.2 × 10⁻²¹ × 327 ÷ 27", why="The temperatures are already in kelvin on the lines above. Use them: 600 ÷ 300."),
      o("New average kinetic energy = 6.2 × 10⁻²¹ × (600 − 300)", why="The energy is proportional to the kelvin temperature, so multiply by the ratio 600 ÷ 300, not by the rise in temperature."),
      o("New average kinetic energy = 6.2 × 10⁻²¹ × 300 × 600", why="The energy changes by the factor T₂ ÷ T₁, which is 600 ÷ 300 = 2.")],
     "The gas is hotter, so the energy must go up.\nNew energy = 6.2 × 10⁻²¹ × 600 ÷ 300\n= 1.24 × 10⁻²⁰ J\nAn answer smaller than the starting energy for a heated gas should look wrong.",
     ["kinetic energy", "kelvin"], carried=[5], practice=True)

spot("S43-64", "P5.18", 2, "A student explains what happens to the air in a sealed can when it is put in a freezer.",
     ["The air in the can is cooled.", "Energy is transferred away from the kinetic energy stores of its molecules.", "So they stop moving.",
      "So the pressure of the air in the can falls."], 2,
     [o("So they move more slowly on average.", True),
      o("So they vibrate about fixed positions.", why="Air stays a gas at freezer temperatures. Its molecules still move freely about the can, just more slowly."),
      o("So they gradually slow down, then stop.", why="A freezer is far above absolute zero. The molecules slow down as the air cools, but they keep moving."),
      o("So they shrink and move closer together.", why="Molecules don't shrink when cooled, and the air still fills the can. With less kinetic energy, they move more slowly.")],
     "Cooling takes energy from the kinetic energy stores of the molecules, so they move more slowly. They don't stop: that would need absolute zero, −273 °C. Slower molecules hit the walls less often and less hard, so the pressure falls.",
     ["average speed", "kinetic energy"], practice=True)


# =====================================================================
# S44 Gas laws
# =====================================================================

# ---------------- P5.20 explaining pressure changes with volume and temperature ----------------
twotier("S44-01", "P5.20", 2, "A sealed, rigid steel tank of gas is left in hot sunshine and warms up. Its volume doesn't change.",
        "What happens to the pressure of the gas?",
        [o("It increases", True),
         o("It decreases", why="Warmer molecules move faster, so they hit the walls more often and harder. The pressure goes up."),
         o("It stays the same", why="The volume is fixed, but the molecules move faster, so they hit the walls more often and harder. The pressure goes up.")],
        "Why?",
        [o("Faster molecules hit the walls more often and with more force.", True, sup="It increases"),
         o("The molecules expand, so they press harder on the walls of the tank.", why="Molecules don't expand when heated. They move faster, so they hit the walls more often and harder.", sup="It increases"),
         o("The tank can't get any bigger, so the gas has nowhere to push.", why="The gas still pushes on the walls, and harder: its faster molecules hit them more often and harder.", sup="It stays the same"),
         o("The molecules spread out more evenly, so the gas gets thinner.", why="The same molecules fill the same tank. They move faster, so they hit the walls more often and harder.", sup="It decreases")],
        "At a higher temperature the molecules have more kinetic energy and move faster. They hit the walls more often and with more force, so the force on each square metre, the pressure, increases.",
        ["pressure", "collisions", "temperature"], not_with=["S44-02", "S44-05", "S44-06", "S44-09", "S44-10"])

cols("S44-02", "P5.20", 2, "The gas in a sealed, rigid {c} is heated. Its volume doesn't change. Choose one answer in each column.",
     [("How often the molecules hit each square metre of wall",
       [o("Increases", True),
        o("Decreases", why="Hotter molecules move faster, so they reach the walls more often."),
        o("Stays the same", why="Hotter molecules move faster, so they reach the walls more often.")]),
      ("The average force of each hit on the wall",
       [o("Increases", True),
        o("Decreases", why="Faster molecules hit the walls harder, so each hit exerts more force."),
        o("Stays the same", why="Faster molecules hit the walls harder, so each hit exerts more force.")]),
      ("The number of molecules inside",
       [o("Stays the same", True),
        o("Increases", why="The {c} is sealed, so no gas gets in or out. Heating doesn't make more molecules."),
        o("Decreases", why="The {c} is sealed, so no gas gets in or out.")])],
     "Heating makes the molecules move faster. They hit the walls more often and harder, so the pressure rises. The {c} is sealed, so the number of molecules doesn't change.",
     ["pressure", "collisions", "temperature"], variants=[{"c": "can"}, {"c": "tank"}, {"c": "flask"}], not_with=["S44-01", "S44-05", "S44-06"])

cols("S44-03", "P5.20", 2, "A fixed mass of gas expands into a larger volume. Its temperature stays the same. Choose one answer in each column.",
     [("How often the molecules hit each square metre of wall",
       [o("Decreases", True),
        o("Increases", why="The same molecules are spread through a bigger space, so each square metre of wall is hit less often."),
        o("Stays the same", why="The same molecules are spread through a bigger space, so each square metre of wall is hit less often.")]),
      ("The average force of each hit on the wall",
       [o("Stays the same", True),
        o("Decreases", why="The temperature is the same, so the molecules move just as fast and each hit is just as hard."),
        o("Increases", why="The temperature is the same, so the molecules move just as fast and each hit is just as hard.")]),
      ("The pressure of the gas",
       [o("Decreases", True),
        o("Stays the same", why="Each square metre of wall is hit less often, with the same force each time, so the pressure falls."),
        o("Increases", why="Each square metre of wall is hit less often, with the same force each time, so the pressure falls.")])],
     "In a larger volume the molecules hit each square metre of wall less often. At the same temperature each hit has the same force, so the pressure decreases.",
     ["pressure", "collisions", "volume"], not_with=["S44-04", "S44-07", "S44-09", "S44-14"])

twotier("S44-04", "P5.20", 2, "Air is trapped in a sealed syringe. The plunger is pushed in slowly, so the volume of air decreases and its temperature stays the same.",
        "What happens to the pressure of the air?",
        [o("It increases", True),
         o("It decreases", why="The same molecules are in a smaller space, so they hit each square metre of wall more often. The pressure goes up."),
         o("It stays the same", why="The temperature is the same, but the molecules hit each square metre of wall more often, so the pressure goes up.")],
        "Why?",
        [o("The molecules hit each square metre of wall more often, but no harder.", True, sup="It increases"),
         o("The molecules move faster, so each of their hits on the wall is harder.", why="The temperature is the same, so the molecules move just as fast. Each hit is no harder; there are just more of them.", sup="It increases"),
         o("The molecules are squashed smaller, so they move about more slowly.", why="Molecules don't get squashed, and at the same temperature they move just as fast. Being closer together, they hit each square metre of wall more often.", sup="It decreases"),
         o("The temperature is the same, so the molecules move as before and hit as often.", why="They move as fast as before, but in a smaller space they reach each square metre of wall more often.", sup="It stays the same")],
        "In a smaller volume the same molecules hit each square metre of wall more often each second. At the same temperature each hit has the same force, so the pressure increases.",
        ["pressure", "collisions", "volume"], not_with=["S44-03", "S44-07", "S44-09", "S44-14", "S44-22"])

typed("S44-05", "P5.20", 2, "A sealed metal can of gas is cooled. Its volume doesn't change. Complete the sentence. The molecules move more slowly, so they hit the walls less ______ and with less force.", "One word",
      ["often", "frequently", "frequent", "often per second", "often each second", "times per second", "times each second", "often than before",
       "frequently than before", "frequently each second", "frequently per second", "times a second", "often every second"],
      ["hard", "hardly", "fast", "quickly", "much", "force", "forcefully", "strongly", "energy", "pressure", "far", "speed", "powerfully", "harder", "violently",
       "randomly", "slowly", "regularly"],
      ["often", "Often", "frequently", "ofen", "frequntly", "often per second", "often each second", "frequently each second", "times per second", "frequent",
       "less often"],
      ["hard", "fast", "much", "quickly", "force", "strongly", "energy", "pressure", "speed", "harder", "slowly", "regularly", "more often"],
      "Slower molecules hit the walls less often and with less force, so the pressure falls. The sentence already gives the force, so the missing idea is how often: less frequently.",
      ["pressure", "collisions", "temperature"],
      rw={"hard": "That is the force, which the sentence already gives. The other change is how often: the molecules hit the walls less often.",
          "hardly": "The molecules still hit the walls, just less often.",
          "harder": "Slower molecules hit less hard, which the sentence already says. The missing idea is how often: less often.",
          "fast": "That repeats 'more slowly'. The missing idea is how often they hit the walls: less often.",
          "quickly": "That repeats 'more slowly'. The missing idea is how often they hit the walls: less often.",
          "speed": "That repeats 'more slowly'. The missing idea is how often they hit the walls: less often.",
          "slowly": "That repeats 'more slowly'. The missing idea is how often they hit the walls: less often.",
          "much": "Too vague. Say how often: the molecules hit the walls less often (less frequently).",
          "far": "Too vague. Say how often: the molecules hit the walls less often (less frequently).",
          "force": "The sentence already gives the force. The other change is how often: less often.",
          "forcefully": "The sentence already gives the force. The other change is how often: less often.",
          "strongly": "That is the force, which the sentence already gives. The other change is how often: less often.",
          "powerfully": "That is the force, which the sentence already gives. The other change is how often: less often.",
          "violently": "That is the force, which the sentence already gives. The other change is how often: less often.",
          "energy": "The missing idea is how often the molecules hit the walls: less often.",
          "pressure": "The lower pressure is the result. The missing idea is how often the molecules hit the walls: less often.",
          "randomly": "The molecules still move randomly. The change is how often they hit the walls: less often.",
          "regularly": "'Less regularly' suggests the hits become uneven. Say less often (less frequently)."},
      accept_if=[["often"], ["frequently"], ["frequent"], ["times", "second"]],
      reject_words=["more", "not", "hard", "harder"],
      not_with=["S44-08"])

spot("S44-06", "P5.20", 2, "A student explains why the pressure of a gas in a sealed, rigid can increases when the gas is heated.",
     ["The gas is heated, so its molecules move faster.", "They hit the walls of the can more often.", "Their collisions with the walls are just as hard as before.",
      "So the pressure of the gas increases."], 2,
     [o("Their collisions with the walls are harder than before.", True),
      o("Their collisions with the walls are more frequent than before.", why="Line 2 already says that. Line 3 is about how hard each hit is, and faster molecules hit the walls harder, not just as hard."),
      o("Their collisions with each other are harder than before.", why="That may be so, but collisions between molecules don't push on the walls. The line must say how the hits on the walls change: they are harder."),
      o("Their collisions with each other are more frequent than before.", why="Collisions between molecules don't push on the walls. Line 3 must say how the hits on the walls change: they are harder.")],
     "Faster molecules hit the walls more often and harder, so the force on each square metre of wall, the pressure, increases. Forgetting that each hit is harder, or writing about collisions between molecules, are common exam mistakes.",
     ["pressure", "collisions", "temperature"], not_with=["S44-01", "S44-02", "S44-05", "S44-07", "S44-10"])

spot("S44-07", "P5.20", 3, "A student explains why squeezing a gas into a smaller volume at constant temperature increases its pressure.",
     ["The volume of the gas decreases at constant temperature.", "So the molecules hit each square metre of wall more often.",
      "They move faster, and each hit on the wall is harder.", "So the pressure of the gas increases."], 2,
     [o("They move at the same speed, and each hit is just as hard.", True),
      o("They move at the same speed, but each hit is gentler.", why="With the same speed, each molecule hits the wall just as hard. The pressure rises only because the hits are more frequent."),
      o("They move more slowly, and each hit is gentler.", why="The temperature is constant, so the average speed of the molecules doesn't change, and nor does the force of each hit."),
      o("They move more slowly, but each hit is just as hard.", why="At constant temperature the average speed doesn't change. A slower molecule would hit the wall more gently, not just as hard.")],
     "At constant temperature the molecules move just as fast, so each hit has the same force. The pressure rises only because each square metre of wall is hit more often.",
     ["pressure", "collisions", "volume"], not_with=["S44-03", "S44-04", "S44-06"])

twotier("S44-08", "P5.20", 3, "An empty plastic bottle is sealed with its lid in a warm room. It is then put in a fridge. An hour later its sides have been pushed in.",
        "How does the pressure of the air inside the bottle compare with the air outside it?",
        [o("Lower inside", True),
         o("Higher inside", why="If the pressure inside were higher, the sides would be pushed outwards, not in."),
         o("The same inside and outside", why="Equal pressures would leave the sides as they were. They were pushed in, so the pressure inside is lower.")],
        "Why?",
        [o("The colder molecules inside hit the walls less often and less hard.", True, sup="Lower inside"),
         o("The colder molecules inside shrink and take up less room.", why="Molecules don't shrink when cooled. They move more slowly, so they hit the walls less often and less hard.", sup="Lower inside"),
         o("Cold air is denser, so the air inside presses harder on the walls.", why="The bottle is sealed, so the same molecules are inside. Cooler, slower molecules hit the walls less often and less hard.", sup="Higher inside"),
         o("The same amount of air is sealed inside, so its pressure stays the same.", why="The amount of air stays the same, but it cools. Its slower molecules hit the walls less often and less hard, so the pressure falls.", sup="The same inside and outside")],
        "Cooling slows the air molecules inside, so they hit the walls less often and less hard and the pressure inside falls. The air outside is at a higher pressure, so there is an overall force inwards that pushes the sides in.",
        ["pressure", "collisions", "temperature"], not_with=["S44-05"])

multi("S44-09", "P5.20", 2, "A fixed mass of gas is in a container. Which of these would increase its pressure? Choose all that apply.",
      [o("Warming it up at constant volume", True),
       o("Pushing in a piston to squash it, at a steady temperature", True),
       o("Heating it and squashing it at the same time", True),
       o("Cooling it in a sealed, rigid box", why="Cooler molecules move more slowly, so they hit the walls less often and less hard. The pressure falls."),
       o("Pulling out a piston to let it expand, at a steady temperature", why="In a larger volume each square metre of wall is hit less often, so the pressure falls."),
       o("Lifting it onto a higher shelf, with nothing else changed", why="Moving the container changes neither the speed of the molecules nor how often they hit each square metre of wall.")],
      "Pressure rises when the molecules hit each square metre of wall more often or harder: heating (faster molecules) or a smaller volume (more hits per square metre), or both.",
      ["pressure", "volume", "temperature"], not_with=["S44-01", "S44-03", "S44-04"])

mcq("S44-10", "P5.20", 1, "A fixed mass of gas is kept at constant volume. Its temperature in kelvin is doubled. What happens to its pressure?",
    [o("It doubles", True),
     o("It rises, but by less than double", why="That is true of the average speed of the molecules. But faster molecules hit the walls both more often and harder, and the pressure is proportional to the kelvin temperature, so it doubles."),
     o("It stays the same", why="The volume is fixed, but the molecules move faster and hit the walls more often and harder, so the pressure goes up."),
     o("It becomes four times as large", why="At constant volume the pressure is proportional to the kelvin temperature, so doubling the temperature doubles the pressure.")],
    "For a fixed mass of gas at constant volume, the pressure is proportional to the kelvin temperature: p₁ ÷ T₁ = p₂ ÷ T₂. Double the kelvin temperature and the pressure doubles.",
    ["pressure", "kelvin", "proportional"], not_with=["S44-01", "S44-06", "S44-14", "S44-17"])

# ---------------- P5.21 p1/T1 = p2/T2 ----------------
CANS = ["A sealed, rigid metal can", "A sealed glass flask", "A gas cylinder", "A sealed steel tank", "A sealed metal box", "A sealed glass jar"]
v = []
for i, (b, t1, t2, p1, p2) in enumerate([
        (0, 300, 450, 100, None), (0, 250, 400, 120, None), (0, 280, 350, 200, None), (0, 320, 400, 96, None), (0, 400, 300, 160, None), (0, 360, 240, 150, None),
        (1, 7, 27, 210, None), (1, 27, 87, 150, None), (1, 27, 127, 240, None), (1, 47, -33, 160, None), (1, -23, 27, 100, None), (1, 127, -73, 300, None),
        (2, 27, None, 100, 120), (2, 27, None, 200, 250), (2, -23, None, 150, 180), (2, 127, None, 240, 150), (2, 7, None, 90, 135), (2, 77, None, 300, 240)]):
    thing = CANS[i % 6]
    if b == 0:
        T1, T2 = t1, t2
    elif b == 1:
        T1, T2 = t1 + 273, t2 + 273
    else:
        T1 = t1 + 273
        T2 = T1 * p2 / p1
    u = "K" if b == 0 else "°C"
    hc = "heated" if T2 > T1 else "cooled"
    if b < 2:
        txt = "%s holds gas at a pressure of %s kPa and a temperature of %s %s. The gas is %s to %s %s. Its volume doesn't change. Calculate the new pressure of the gas." % (thing, p1, _n(t1), u, hc, _n(t2), u)
        ans, unit, P2 = T2 * p1 / T1, "kPa", T2 * p1 / T1
    else:
        txt = "%s holds gas at a pressure of %s kPa and a temperature of %s °C. The gas is %s at constant volume until its pressure is %s kPa. Calculate the new temperature of the gas in °C." % (thing, p1, _n(t1), hc, p2)
        ans, unit, P2 = T2 - 273, "°C", p2
    v.append({"txt": txt, "u": unit, "p1": p1, "P2": P2, "T1": T1, "T2": T2, "t1": T1 - 273, "t2": T2 - 273, "answer": r6(ans), "_b": b,
              "c1": _n(t1), "c2": _n(t2) if t2 is not None else "", "q2": str(p2), "T2s": _n(round(T2, 6)), "ans": fa(ans)})
numeric("S44-11", "P5.21", 1, "{txt}", "{u}", v,
        "Put the numbers into p₁ ÷ T₁ = p₂ ÷ T₂, with the temperatures in kelvin (°C + 273), then rearrange to find the unknown.",
        ["pressure", "kelvin"],
        wrong_from=["p1*t2/t1", "p1*T1/T2", "T2", "t1*P2/p1", "T1*p1/P2-273", "p1*(T2-T1)", "p1+T2-T1"])
_split_by("S44-11", notes=("kelvin", "Celsius", "find the temperature"))
_set("S44-11a", feedback="p₁ ÷ T₁ = p₂ ÷ T₂\n{p1} ÷ {T1} = p₂ ÷ {T2}\np₂ = {p1} × {T2} ÷ {T1}\np₂ = {ans} kPa\nA hotter gas has a higher pressure, a cooler one a lower pressure.")
_set("S44-11b", feedback="Change both temperatures to kelvin first (°C + 273). Not converting to kelvin is the most common way marks are lost on this calculation.\n"
                         "T₁ = {c1} + 273\nT₁ = {T1} K\nT₂ = {c2} + 273\nT₂ = {T2} K\np₁ ÷ T₁ = p₂ ÷ T₂\n{p1} ÷ {T1} = p₂ ÷ {T2}\np₂ = {p1} × {T2} ÷ {T1}\np₂ = {ans} kPa")
_set("S44-11c", feedback="Change the starting temperature to kelvin (°C + 273). Then subtract 273 at the end to give the answer in °C.\n"
                         "T₁ = {c1} + 273\nT₁ = {T1} K\np₁ ÷ T₁ = p₂ ÷ T₂\n{p1} ÷ {T1} = {q2} ÷ T₂\nT₂ = {q2} × {T1} ÷ {p1}\nT₂ = {T2s} K\n"
                         "Temperature = {T2s} − 273\nTemperature = {ans} °C")

cols("S44-12", "P5.21", 1, "Which equation should be used for each situation? Choose one answer in each column.",
     [("A sealed, rigid can of gas is heated",
       [o("p₁ ÷ T₁ = p₂ ÷ T₂", True),
        o("p₁V₁ = p₂V₂", why="The can is rigid, so the volume stays the same while the temperature changes. Use p₁ ÷ T₁ = p₂ ÷ T₂."),
        o("p₁T₁ = p₂T₂", why="At constant volume the pressure is proportional to the kelvin temperature, so it is p ÷ T that stays constant, not p × T."),
        o("p₁ ÷ V₁ = p₂ ÷ V₂", why="The volume of a rigid can doesn't change. Pressure and kelvin temperature are linked by p₁ ÷ T₁ = p₂ ÷ T₂.")]),
      ("Air in a sealed syringe is squeezed slowly at constant temperature",
       [o("p₁V₁ = p₂V₂", True),
        o("p₁ ÷ T₁ = p₂ ÷ T₂", why="The temperature stays the same while the volume changes. Use p₁V₁ = p₂V₂."),
        o("p₁T₁ = p₂T₂", why="The temperature stays the same while the volume changes. Use p₁V₁ = p₂V₂."),
        o("p₁ ÷ V₁ = p₂ ÷ V₂", why="A smaller volume gives a larger pressure, so p × V stays constant, not p ÷ V.")])],
     "Constant volume, changing temperature: p₁ ÷ T₁ = p₂ ÷ T₂ (kelvin).\nConstant temperature, changing volume: p₁V₁ = p₂V₂. Both need a fixed mass of gas.",
     ["pressure", "volume", "kelvin"], not_with=["S44-15", "S44-17", "S44-22"])

typed("S44-13", "P5.21", 1, "Before you use p₁ ÷ T₁ = p₂ ÷ T₂, which unit must the temperatures be in?", "One word",
      ["kelvin", "kelvins", "K", "the kelvin scale", "kelvin scale", "degrees kelvin", "degrees K", "degree kelvin", "kelvin (K)", "in kelvin", "kelvin not celsius", "kelvin, not °C",
       "kelvin not degrees celsius", "absolute temperature", "K (kelvin)", "in K", "absolute scale", "the absolute temperature scale"],
      ["celsius", "degrees celsius", "degrees C", "°C", "C", "degrees", "fahrenheit", "joules", "J", "pascals", "Pa", "kPa", "centigrade", "degrees centigrade", "metres", "kg", "absolute"],
      ["kelvin", "Kelvin", "K", "kelvins", "kelvn", "kelvim", "the absolute temperature scale", "the Kelvin scale", "in kelvin", "kelvin (K)", "kelvin, not celsius", "degrees kelvin", "degrees K", "kelivn", "absolute scale", "absolute temperature"],
      ["celsius", "Celsius", "°C", "degrees", "degrees celsius", "degrees C", "fahrenheit", "joules", "pascals", "kPa", "centigrade", "absolute"],
      "Temperatures in p₁ ÷ T₁ = p₂ ÷ T₂ must be in kelvin (°C + 273), because pressure is proportional to the kelvin temperature. Using °C is the most common way marks are lost.",
      ["kelvin"],
      rw={"celsius": "Pressure is proportional to the kelvin temperature, not the Celsius temperature. Convert to kelvin: + 273.",
          "degrees celsius": "Pressure is proportional to the kelvin temperature, not the Celsius temperature. Convert to kelvin: + 273.",
          "degrees C": "Pressure is proportional to the kelvin temperature, not the Celsius temperature. Convert to kelvin: + 273.",
          "°C": "Pressure is proportional to the kelvin temperature, not the Celsius temperature. Convert to kelvin: + 273.",
          "C": "Pressure is proportional to the kelvin temperature, not the Celsius temperature. Convert to kelvin: + 273.",
          "centigrade": "Centigrade is the old name for Celsius. The temperatures must be in kelvin.",
          "degrees centigrade": "Centigrade is the old name for Celsius. The temperatures must be in kelvin.",
          "degrees": "Which degrees? The temperatures must be in kelvin.",
          "fahrenheit": "The temperatures must be in kelvin.",
          "joules": "Joules are for energy. The temperatures must be in kelvin.",
          "J": "Joules are for energy. The temperatures must be in kelvin.",
          "pascals": "Pascals are for pressure. The temperatures must be in kelvin.",
          "Pa": "Pascals are for pressure. The temperatures must be in kelvin.",
          "kPa": "kPa is for pressure. The temperatures must be in kelvin.",
          "metres": "The temperatures must be in kelvin.",
          "absolute": "Name the unit: kelvin (K), the absolute temperature scale.",
          "kg": "The temperatures must be in kelvin."},
      accept_if=[["kelvin"], ["kelvins"]],
      reject_words=["celsius", "centigrade", "fahrenheit"],
      not_with=["S44-14", "S44-15", "S44-16", "S44-17"])

mcq("S44-14", "P5.21", 2, "A student uses p₁ ÷ T₁ = p₂ ÷ T₂ with the temperatures in °C, and gets the wrong answer. Why must they be in kelvin?",
    [o("Pressure is proportional to kelvin temperature.", True),
     o("The equation is only true for temperatures above 0 °C.", why="It works at any temperature, above or below 0 °C, as long as the temperatures are in kelvin."),
     o("A kelvin is a different size from a degree Celsius.", why="One kelvin is the same size as one degree Celsius. The scales differ in where zero is."),
     o("The pressures must be in pascals whenever °C is used.", why="Any pressure unit works if both pressures use it. The temperatures must be in kelvin because pressure is proportional to the kelvin temperature.")],
    "At constant volume the pressure of a gas is proportional to its kelvin temperature: zero pressure at 0 K. At 0 °C the pressure isn't zero, so the Celsius temperature isn't proportional to it.",
    ["kelvin", "pressure", "proportional"], not_with=["S44-13", "S44-16", "S44-10"])

multi("S44-15", "P5.21", 2, "Which of these must be true for p₁ ÷ T₁ = p₂ ÷ T₂ to give the right answer? Choose all that apply.",
      [o("The mass of gas is fixed.", True),
       o("The gas is kept at constant volume.", True),
       o("Temperatures are in kelvin.", True),
       o("The gas is kept at constant temperature.", why="The equation is for a temperature change. It is the volume that must stay the same."),
       o("Pressures are in pascals.", why="Any pressure unit works, as long as both pressures are in the same unit."),
       o("Volumes are in cubic metres.", why="The volume doesn't appear in this equation. It just has to stay the same.")],
      "p₁ ÷ T₁ = p₂ ÷ T₂ is for a fixed mass of gas at constant volume, with the temperatures in kelvin. The pressures can be in any unit, as long as both are the same.",
      ["pressure", "kelvin", "volume"], not_with=["S44-12", "S44-13", "S44-23"])

spot("S44-16", "P5.21", 3, "A sealed, rigid can holds gas at 100 kPa and 17 °C. A student calculates the temperature at which its pressure would be 150 kPa.",
     ["T₁ = 17 + 273", "= 290 K", "p₁ ÷ T₁ = p₂ ÷ T₂", "100 ÷ 290 = 150 ÷ T₂", "T₂ = 100 × 290 ÷ 150", "T₂ = 193 K"], 4,
     [o("T₂ = 150 × 290 ÷ 100", True),
      o("T₂ = 100 × 150 ÷ 290", why="Check the units: kPa × kPa ÷ K is not a temperature. From 100 ÷ 290 = 150 ÷ T₂, multiply 150 by 290, then divide by 100."),
      o("T₂ = 290 ÷ (100 × 150)", why="Multiply both sides of 100 ÷ 290 = 150 ÷ T₂ by T₂ and by 290, then divide by 100."),
      o("T₂ = 150 ÷ (100 × 290)", why="That divides 150 by both numbers. The 290 K starts underneath, so it ends up multiplying.")],
     "Lines 1 to 4 are right.\n100 ÷ 290 = 150 ÷ T₂\nT₂ = 150 × 290 ÷ 100\nT₂ = 435 K\nA higher pressure needs a higher temperature, so 193 K should have looked wrong.",
     ["pressure", "kelvin"], carried=[5], not_with=["S44-13", "S44-14"])

v = []
for t in [27, -73, 77, -23, 7, 107]:
    v.append({"t": t, "ts": _n(t), "T": t + 273, "answer": r6(0.4 * (t + 273)), "ans": fa(0.4 * (t + 273))})
numeric("S44-17", "P5.21", 2, "The graph shows how the pressure of a fixed mass of gas at constant volume depends on its temperature in kelvin. Use the graph to find the pressure of the gas at {ts} °C.", "kPa", v,
        "The graph uses kelvin, so change the temperature first.\nT = {ts} + 273\nT = {T} K\nRead up from {T} K to the line, then across to the pressure axis.\np = {ans} kPa",
        ["pressure", "kelvin"], wrong_from=["0.4*t", "T"], tol=dict(abs=4),
        graph=dict(kind="line", xlabel="temperature in K", ylabel="pressure in kPa", xmax=400, ymax=180, xstep=50, ystep=20,
                   lines=[dict(pts=[[0, 0], [400, 160]])]))

# ---------------- P5.22 p1V1 = p2V2 ----------------
v = []
for b, gas, p1, V1, p2, V2, vu in [
        (0, "Air in a sealed syringe", 100, "30", None, "10", "cm³"), (0, "Air trapped in a sealed bicycle pump", 120, "50", None, "20", "cm³"),
        (0, "Gas in a large cylinder fitted with a piston", 200, "0.60", None, "1.5", "m³"), (0, "A fixed mass of gas", 150, "40", None, "60", "cm³"),
        (0, "Air trapped in a sealed plastic bottle", 90, "200", None, "150", "cm³"), (0, "Gas in a steel cylinder fitted with a piston", 250, "0.020", None, "0.050", "m³"),
        (1, "Air in a sealed syringe", 100, "60", 150, None, "cm³"), (1, "Gas in a sealed cylinder with a sliding piston", 200, "0.30", 50, None, "m³"),
        (1, "Air trapped in a sealed bicycle pump", 120, "25", 300, None, "cm³"), (1, "A fixed mass of gas", 100, "4.5", 90, None, "m³"),
        (1, "Air trapped under a sliding piston", 80, "150", 240, None, "cm³"), (1, "Gas in a cylinder fitted with a piston", 300, "0.012", 100, None, "m³"),
        (2, "Gas in a cylinder fitted with a piston", ("1.0", 5), ("6.0", -3), 400, None, "m³"), (2, "Air in a large syringe", ("1.2", 5), ("2.0", -3), 480, None, "m³"),
        (2, "A fixed mass of gas", ("2.5", 5), ("4.0", -3), 100, None, "m³"), (2, "Gas in a cylinder fitted with a piston", ("1.5", 5), ("2.4", -3), 400, None, "m³"),
        (2, "A fixed mass of gas", ("3.0", 5), ("1.2", -3), 80, None, "m³"), (2, "Air trapped in a sealed container with a piston", ("1.0", 5), ("2.0", -3), 800, None, "m³")]:
    if b == 0:
        ans = p1 * float(V1) / float(V2)
        txt = "%s has a volume of %s %s at a pressure of %s kPa. Its volume is changed to %s %s at constant temperature. Calculate its new pressure." % (gas, V1, vu, p1, V2, vu)
        unit, P2, VV1, VV2 = "kPa", ans, float(V1), float(V2)
    elif b == 1:
        ans = p1 * float(V1) / p2
        txt = "%s has a volume of %s %s at a pressure of %s kPa. Its pressure is changed to %s kPa at constant temperature. Calculate its new volume." % (gas, V1, vu, p1, p2)
        unit, P2, VV1, VV2 = vu, p2, float(V1), ans
    else:
        v_p1 = p1
        P1, VV1 = float(p1[0]) * 10 ** p1[1], float(V1[0]) * 10 ** V1[1]
        ans = P1 * VV1 / (p2 * 1000)
        txt = "%s has a volume of %s m³ at a pressure of %s Pa. Its pressure is changed to %s kPa at constant temperature. Calculate its new volume in m³." % (gas, _sf(*V1), _sf(*p1), p2)
        p1, unit, P2, VV2 = P1, "m³", p2, ans
    ex = {}
    if b < 2:
        ex = {"P1s": str(p1), "V1s": V1, "P2s": _n(P2) if b == 1 else "", "V2s": V2 or ""}
    else:
        ex = {"P1s": "(%s)" % _sf(*v_p1), "V1s": "(%s)" % _sf(*V1), "P2s": str(P2), "p2P": _n(P2 * 1000), "pv": fa(P1 * VV1)}
    v.append({"txt": txt, "u": unit, "p1": p1, "V1": VV1, "p2": P2, "V2": VV2, "answer": r6(ans), "_b": b, "ans": fa(ans), **ex})
numeric("S44-18", "P5.22", 1, "{txt}", "{u}", v,
        "Put the numbers into p₁V₁ = p₂V₂, then divide both sides to find the unknown. Both pressures must be in the same unit, and both volumes in the same unit.",
        ["pressure", "volume"],
        wrong_from=["p1*V2/V1", "p2*V1/p1", "p1*V1/p2", "V1*V2/p1", "p1*V1*p2", "p1*V1/(p2*1000000)"])
_split_by("S44-18", notes=("find the pressure", "find the volume", "standard form, Pa and kPa"))
_set("S44-18a", feedback="p₁V₁ = p₂V₂\n{P1s} × {V1s} = p₂ × {V2s}\np₂ = {P1s} × {V1s} ÷ {V2s}\np₂ = {ans} kPa\nA smaller volume gives a larger pressure.")
_set("S44-18b", feedback="p₁V₁ = p₂V₂\n{P1s} × {V1s} = {P2s} × V₂\nV₂ = {P1s} × {V1s} ÷ {P2s}\nV₂ = {ans} {u}\nA larger pressure gives a smaller volume; check your answer does that.")
_set("S44-18c", feedback="Put both pressures in the same unit first: 1 kPa is 1000 Pa. Mixing Pa and kPa gives an answer 1000 times too big. Work out p₁V₁ first.\n"
                         "p₂ = {P2s} kPa\np₂ = {p2P} Pa\np₁V₁ = {P1s} × {V1s}\np₁V₁ = {pv}\np₁V₁ = p₂V₂\n{pv} = {p2P} × V₂\nV₂ = {pv} ÷ {p2P}\nV₂ = {ans} m³")

v = []
for L1, p1, L2 in [(20, 100, 8), (24, 100, 16), (15, 120, 9), (40, 90, 30), (30, 110, 22), (28, 100, 35)]:
    v.append({"L1": L1, "p1": p1, "L2": L2, "act": "squeezed" if L2 < L1 else "allowed to expand", "answer": r6(p1 * L1 / L2), "ans": fa(p1 * L1 / L2)})
numeric("S44-19", "P5.22", 3, "A narrow tube, the same width all along, is sealed at one end. It traps a column of air {L1} cm long at {p1} kPa. At constant temperature, the air is {act} until the column is {L2} cm long. Calculate the new pressure of the air.", "kPa", v,
        "The tube is the same width all along, so the volume of air is proportional to the length of the column. So the lengths can stand in for the volumes in p₁V₁ = p₂V₂.\n"
        "p₁ × L₁ = p₂ × L₂\n{p1} × {L1} = p₂ × {L2}\np₂ = {p1} × {L1} ÷ {L2}\np₂ = {ans} kPa",
        ["pressure", "volume"], wrong_from=["p1*L2/L1", "p1*(L1/L2)**3", "p1*(L1/L2)**2", "p1*(L1-L2)"])

v = []
for h, V1 in [(10, 2.0), (20, 1.5), (30, 0.80), (15, 4.0), (5.0, 6.0), (40, 0.50)]:
    p1 = 100 + h * 1000 * 10 / 1000
    v.append({"h": h, "hs": "%d" % h if h >= 10 else "%.1f" % h, "V1": V1, "V1s": "%.2f" % V1 if V1 < 1 else "%.1f" % V1, "p1": p1, "answer": r6(V1 * p1 / 100),
              "pP": _n(round(h * 1000 * 10)), "pk": _n(round(h * 10)), "P1": _n(round(p1)), "ans": fa(V1 * p1 / 100)})
numeric("S44-20", "P5.22", 3, "A diver {hs} m below the surface of a lake breathes out a bubble of air with a volume of {V1s} cm³. Atmospheric pressure is 100 kPa, the density of the water is 1000 kg/m³ and g = 10 N/kg. The water is at the same temperature at every depth. Calculate the volume of the bubble as it reaches the surface.", "cm³", v,
        "First find the total pressure on the bubble at the depth: atmospheric pressure plus the pressure difference due to the water. At the surface the pressure is 100 kPa.\n"
        "p = h × ρ × g\np = {hs} × 1000 × 10\np = {pP} Pa\np = {pk} kPa\np₁ = 100 + {pk}\np₁ = {P1} kPa\np₁V₁ = p₂V₂\n{P1} × {V1s} = 100 × V₂\nV₂ = {P1} × {V1s} ÷ 100\nV₂ = {ans} cm³",
        ["pressure", "volume", "atmospheric pressure"], wrong_from=["V1*h*10/100", "V1*100/p1", "V1*h*10000/100", "V1*p1", "V1*h*10"])

v = []
for p, act in [(400, "squeezed"), (500, "squeezed"), (600, "squeezed"), (750, "squeezed"), (40, "allowed to expand"), (30, "allowed to expand")]:
    v.append({"p": p, "act": act, "answer": r6(6000 / p), "ans": fa(6000 / p)})
numeric("S44-21", "P5.22", 3, "The graph shows how the pressure of a fixed mass of gas changes with its volume at constant temperature. The gas is then {act} at the same temperature until its pressure is {p} kPa. Use the graph to calculate its new volume.", "cm³", v,
        "Read any pair of values from the graph, for example 200 kPa at 30 cm³: p × V is the same for every point.\n"
        "p₁V₁ = p₂V₂\n200 × 30 = {p} × V₂\nV₂ = 200 × 30 ÷ {p}\nV₂ = {ans} cm³",
        ["pressure", "volume"], wrong_from=["p*20/300", "p*30/200", "p/6000", "300*120/p", "6000*p/1000"],
        graph=dict(kind="line", xlabel="volume in cm³", ylabel="pressure in kPa", xmax=120, ymax=300, xstep=20, ystep=50,
                   lines=[dict(pts=[[20, 300], [24, 250], [30, 200], [40, 150], [50, 120], [60, 100], [75, 80], [100, 60], [120, 50]])]))

cols("S44-22", "P5.22", 2, "A fixed mass of gas is kept at constant temperature. What happens to its pressure in each case? Choose one answer in each column.",
     [("Volume halved",
       [o("× 2", True), o("÷ 2", why="A smaller volume means more hits on each square metre of wall, so the pressure goes up: p₁V₁ = p₂V₂ gives × 2."),
        o("× 3", why="p₁V₁ = p₂V₂: halving the volume doubles the pressure."), o("÷ 3", why="p₁V₁ = p₂V₂: halving the volume doubles the pressure.")]),
      ("Volume tripled",
       [o("÷ 3", True), o("× 3", why="A larger volume means fewer hits on each square metre of wall, so the pressure goes down: ÷ 3."),
        o("× 2", why="p₁V₁ = p₂V₂: tripling the volume divides the pressure by 3."), o("÷ 2", why="p₁V₁ = p₂V₂: tripling the volume divides the pressure by 3.")]),
      ("Volume divided by 3",
       [o("× 3", True), o("÷ 3", why="A smaller volume means more hits on each square metre of wall, so the pressure goes up: × 3."),
        o("× 2", why="p₁V₁ = p₂V₂: dividing the volume by 3 multiplies the pressure by 3."), o("÷ 2", why="p₁V₁ = p₂V₂: dividing the volume by 3 multiplies the pressure by 3.")])],
     "At constant temperature p × V stays the same for a fixed mass of gas. Divide the volume by a number and the pressure is multiplied by it; multiply the volume and the pressure is divided.",
     ["pressure", "volume"], not_with=["S44-12"])

mcq("S44-23", "P5.22", 2, "p₁V₁ = p₂V₂ only works for a fixed mass of gas. Why must the mass of gas stay the same?",
    [o("So the number of molecules stays the same", True),
     o("So the molecules keep the same speed", why="That needs a constant temperature, which is a separate condition. A fixed mass means the number of molecules doesn't change."),
     o("So each molecule keeps the same size", why="Molecules don't change size. A fixed mass means no molecules get in or out, so their number stays the same."),
     o("So the gas keeps the same density", why="Squeezing the gas changes its density even when the mass is fixed. A fixed mass means the number of molecules stays the same.")],
    "If gas leaked in or out, the number of molecules hitting the walls would change, and so would the pressure. A fixed mass keeps the number of molecules the same.",
    ["pressure", "volume"], not_with=["S44-15"])

typed("S44-24", "P5.22", 1, "A fixed mass of gas obeys p₁V₁ = p₂V₂ only if one other quantity stays the same. Name this quantity.", "One or two words",
      ["temperature", "the temperature", "temp", "constant temperature", "its temperature", "the temperature of the gas", "kelvin temperature",
       "the kelvin temperature", "average kinetic energy of the molecules", "the average kinetic energy of the molecules", "average kinetic energy",
       "how hot it is"],
      ["volume", "pressure", "mass", "density", "speed", "kinetic energy", "energy", "amount", "size", "weight", "number of molecules", "force", "area", "time",
       "the volume", "the pressure", "the mass", "moles", "heat"],
      ["temperature", "Temperature", "temprature", "tempreture", "temp", "the temperature", "constant temperature", "kelvin temperature", "the temperature of the gas",
       "average kinetic energy of the molecules", "temperture"],
      ["volume", "pressure", "mass", "density", "speed", "energy", "weight", "number of molecules", "force", "the volume", "the mass"],
      "p₁V₁ = p₂V₂ works only at constant temperature. If the gas warmed up as it was squeezed, its molecules would also hit harder and the pressure would rise even more.",
      ["temperature", "pressure", "volume"],
      rw={"volume": "The volume is one of the quantities that changes in p₁V₁ = p₂V₂. The temperature must stay the same.",
          "the volume": "The volume is one of the quantities that changes in p₁V₁ = p₂V₂. The temperature must stay the same.",
          "pressure": "The pressure is one of the quantities that changes in p₁V₁ = p₂V₂. The temperature must stay the same.",
          "the pressure": "The pressure is one of the quantities that changes in p₁V₁ = p₂V₂. The temperature must stay the same.",
          "mass": "The question already says the mass is fixed. The other quantity is the temperature.",
          "the mass": "The question already says the mass is fixed. The other quantity is the temperature.",
          "amount": "The question already says the mass is fixed. The other quantity is the temperature.",
          "moles": "The question already says the mass is fixed. The other quantity is the temperature.",
          "number of molecules": "A fixed mass already keeps the number of molecules the same. The other quantity is the temperature.",
          "density": "The density changes when the volume changes. The temperature must stay the same.",
          "speed": "Close: the molecules' average speed is set by the temperature. Name the temperature.",
          "kinetic energy": "Close: say the average kinetic energy of the molecules, or name the temperature.",
          "energy": "Name the quantity: the temperature.",
          "size": "Name the quantity: the temperature.",
          "weight": "The question already says the mass is fixed. The other quantity is the temperature.",
          "force": "Name the quantity: the temperature.",
          "area": "Name the quantity: the temperature.",
          "time": "Name the quantity: the temperature.",
          "heat": "Heat is energy being transferred. The quantity that must stay the same is the temperature."},
      accept_if=[["temperature"], ["temp"], ["average", "kinetic"]],
      reject_words=["not", "volume", "pressure"],
      not_with=["S44-12", "S44-15"])

spot("S44-25", "P5.22", 2, "Gas in a cylinder has a volume of 300 cm³ at a pressure of 2.0 × 10⁵ Pa. A student calculates its volume when the pressure is changed to 150 kPa at constant temperature.",
     ["p₁V₁ = p₂V₂", "200 000 × 300 = 150 × V₂", "V₂ = 200 000 × 300 ÷ 150", "V₂ = 400 000 cm³"], 1,
     [o("200 000 × 300 = 150 000 × V₂", True),
      o("150 000 × 300 = 200 000 × V₂", why="The units now match, but 200 000 Pa is the starting pressure, so it goes with the starting volume, 300 cm³."),
      o("200 × 300 = 150 000 × V₂", why="Both pressures must be in the same unit: 200 kPa with 150 kPa, or 200 000 Pa with 150 000 Pa."),
      o("150 × 300 = 200 × V₂", why="Both pressures are in kPa now, but the starting pressure, 200 kPa, goes with the starting volume.")],
     "Both pressures must be in the same unit.\n150 kPa = 150 000 Pa\np₁V₁ = p₂V₂\n200 000 × 300 = 150 000 × V₂\nV₂ = 200 000 × 300 ÷ 150 000\nV₂ = 400 cm³\nA volume 1000 times bigger should have looked wrong.",
     ["pressure", "volume", "unit conversion"], carried=[2, 3], not_with=["S44-18"])

# ---- S44 Spot the error practice ----
spot("S44-61", "P5.21", 2, "A sealed, rigid can holds gas at 150 kPa and 27 °C. A student calculates the pressure when the gas is heated to 87 °C.",
     ["p₁ ÷ T₁ = p₂ ÷ T₂", "150 ÷ 27 = p₂ ÷ 87", "p₂ = 150 × 87 ÷ 27", "p₂ = 483 kPa"], 1,
     [o("150 ÷ 300 = p₂ ÷ 360", True),
      o("150 ÷ 360 = p₂ ÷ 300", why="The temperatures are now in kelvin, but the starting pressure, 150 kPa, goes with the starting temperature, 300 K."),
      o("150 ÷ 27 = p₂ ÷ 360", why="Both temperatures must be in kelvin: 27 °C is 300 K."),
      o("150 ÷ 360 = p₂ ÷ 27", why="Both temperatures must be in kelvin (27 °C is 300 K), and 150 kPa goes with the starting temperature.")],
     "Change both temperatures to kelvin: 300 K and 360 K.\np₁ ÷ T₁ = p₂ ÷ T₂\n150 ÷ 300 = p₂ ÷ 360\np₂ = 150 × 360 ÷ 300\np₂ = 180 kPa\nUsing °C is the most common way marks are lost on this calculation.",
     ["pressure", "kelvin"], carried=[2, 3], practice=True)

spot("S44-62", "P5.22", 2, "Air in a syringe has a volume of 6.0 × 10⁻⁵ m³ at 100 kPa. A student calculates its pressure, in Pa, when it is squeezed to 2.0 × 10⁻⁵ m³ at constant temperature.",
     ["p₁ = 100 kPa", "= 100 000 Pa", "p₁V₁ = p₂V₂", "100 000 × 6.0 × 10⁻⁵ = p₂ × 2.0 × 10⁻⁵", "p₂ = 100 000 × 6.0 × 10⁻⁵ ÷ (2.0 × 10⁻⁵)", "p₂ = 3.0 × 10³ Pa"], 5,
     [o("p₂ = 3.0 × 10⁵ Pa", True),
      o("p₂ = 3.0 × 10⁻⁵ Pa", why="Check the size: squeezing the air to a third of its volume should triple 100 000 Pa, giving 300 000 Pa."),
      o("p₂ = 3.3 × 10⁴ Pa", why="That divides by 3. Squeezing the air makes the pressure go up: 3.0 × 10⁵ Pa."),
      o("p₂ = 3.0 × 10² Pa", why="That is the answer in kPa labelled as Pa. In pascals it is 3.0 × 10⁵ Pa.")],
     "The volume falls to a third, so the pressure triples.\np₂ = 3 × 100 000\n= 300 000 Pa\n= 3.0 × 10⁵ Pa\nPowers of ten are an easy place to lose the mark; check the size of your answer.",
     ["pressure", "volume"], practice=True)

spot("S44-63", "P5.20", 2, "A student explains why the pressure of a gas falls when it expands into a larger volume at constant temperature.",
     ["The volume of the gas increases at constant temperature.", "The molecules keep the same average speed.", "So they hit each square metre of wall less hard.",
      "So the pressure of the gas decreases."], 2,
     [o("So they hit each square metre of wall less often.", True),
      o("So they hit each other less often.", why="Collisions between molecules don't push on the walls. The molecules hit each square metre of wall less often."),
      o("So they hit each other more slowly.", why="Collisions between molecules don't push on the walls, and the line above says the speed hasn't changed."),
      o("So they hit each square metre of wall more slowly.", why="The average speed is the same, as the line above says. What changes is how often they hit each square metre.")],
     "At the same temperature each hit has the same force. In a larger volume the molecules hit each square metre of wall less often, so the pressure decreases.",
     ["pressure", "collisions", "volume"], practice=True)

spot("S44-64", "P5.22", 2, "A gas has a volume of 40 cm³ at 100 kPa. A student calculates its volume when the pressure is increased to 250 kPa at constant temperature.",
     ["p₁ ÷ V₁ = p₂ ÷ V₂", "100 ÷ 40 = 250 ÷ V₂", "V₂ = 250 × 40 ÷ 100", "V₂ = 100 cm³"], 0,
     [o("p₁V₁ = p₂V₂", True),
      o("p₁ ÷ T₁ = p₂ ÷ T₂", why="That is for a change in temperature at constant volume. Here the temperature is constant and the volume changes."),
      o("p₁V₂ = p₂V₁", why="That rearranges to p₁ ÷ V₁ = p₂ ÷ V₂, the same mistake: it says the volume rises with the pressure.\nUse p₁V₁ = p₂V₂."),
      o("p₁ + V₁ = p₂ + V₂", why="Pressure and volume are multiplied, not added: at constant temperature p × V stays the same, so p₁V₁ = p₂V₂.")],
     "At constant temperature p × V stays the same.\np₁V₁ = p₂V₂\n100 × 40 = 250 × V₂\nV₂ = 100 × 40 ÷ 250\nV₂ = 16 cm³\nRaising the pressure must make the volume smaller, so 100 cm³ should have looked wrong.",
     ["pressure", "volume"], carried=[1, 2, 3], practice=True)
