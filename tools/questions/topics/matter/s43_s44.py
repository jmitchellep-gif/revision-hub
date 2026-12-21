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


# =====================================================================
# S43 Temperature and molecular speed
# =====================================================================

# ---------------- P5.18 higher temperature, faster molecules ----------------
mcq("S43-01", "P5.18", 1, "A sealed {c} of air is {act}. What happens to the average speed of the air molecules inside?",
    [o("It increases", True),
     o("It decreases", why="Warming the air gives its molecules more kinetic energy, so on average they move faster, not slower."),
     o("It stays the same", why="The air is warmer, so its molecules have more kinetic energy on average. Their mass hasn't changed, so they must be moving faster."),
     o("It stays the same, but each molecule gets bigger", why="Molecules don't grow when they are heated. They gain kinetic energy, so on average they move faster.")],
    "Warming a gas transfers energy to the kinetic energy stores of its molecules. The mass of each molecule doesn't change, so they move faster on average.",
    ["kinetic energy", "average speed", "temperature"],
    variants=[{"c": "plastic bottle", "act": "left in hot sunshine"}, {"c": "metal can", "act": "warmed on a radiator"},
              {"c": "glass flask", "act": "stood in a bowl of hot water"}, {"c": "jam jar", "act": "carried from a cold shed into a warm kitchen"}],
    not_with=["S43-03", "S43-05", "S43-06", "S43-09"])

typed("S43-02", "P5.18", 2, "A sealed tin of gas is moved from a warm room into a freezer. Describe how the motion of the gas molecules changes.", "A short phrase",
      ["they move more slowly", "more slowly", "slower", "they move slower", "they slow down", "slow down", "they move less quickly", "less quickly",
       "lower average speed", "average speed decreases", "their average speed decreases", "their speed decreases", "lower speed", "they have a lower speed",
       "they have less kinetic energy", "less kinetic energy", "they lose kinetic energy", "kinetic energy decreases", "less fast", "not as fast",
       "they don't move as fast", "they do not move as fast", "not as quickly", "reduced speed", "speed goes down", "they move more slowly on average",
       "they slow down and have less kinetic energy", "slower on average", "they move at a lower speed"],
      ["motion decreases", "the motion decreases", "they move less", "move less", "less movement", "movement decreases", "less motion", "they stop moving",
       "stop moving", "stop", "they stop", "faster", "they move faster", "speed up", "they speed up", "they get smaller", "they shrink", "they contract",
       "they move closer together", "closer together", "they vibrate", "they freeze", "they become a solid", "less random", "no kinetic energy",
       "they lose all their energy", "they have no kinetic energy", "they lose energy", "they have less energy", "less energy", "they vibrate slower"],
      ["they move more slowly", "More slowly", "they move slower", "they slow down", "slower", "slowly", "they move slower on average", "their average speed goes down",
       "lower speed", "the speed decreases", "less kinetic energy", "they have less kinetic energy", "kinetic energy goes down", "they dont move as fast",
       "they move less fast", "the molecules slow down", "they move more slowley", "they have a lower kinetic energy so move more slowly", "slower speed",
       "the average speed of the molecules decreases", "less KE", "KE decreases"],
      ["motion decreases", "they move less", "less movement", "they stop moving", "they move faster", "they speed up", "they get smaller", "they move closer together",
       "they vibrate more slowly", "they lose energy", "no kinetic energy", "they freeze", "movement decreases", "the motion of the molecules decreases"],
      "Cooling the gas takes energy from the kinetic energy stores of its molecules, so they move more slowly: their average speed falls. Say 'more slowly' or 'lower speed'; 'the motion decreases' is too vague to earn the mark.",
      ["kinetic energy", "average speed"],
      rw={"motion decreases": "Too vague: say how the motion changes. The molecules move more slowly (their average speed falls).",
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
      not_with=["S43-07"])

twotier("S43-03", "P5.18", 2, "A heater warms the gas in a sealed flask. The molecules of the gas move faster on average.",
        "Where does most of the energy from the heater go?",
        [o("Into the molecules' kinetic energy stores", True),
         o("Into making each molecule grow bigger", why="Heating doesn't make molecules bigger. The energy goes into their kinetic energy stores."),
         o("Into splitting the molecules into atoms", why="Gentle heating doesn't break molecules apart. The energy goes into their kinetic energy stores.")],
        "Why does this make the molecules move faster?",
        [o("Kinetic energy depends on speed, and the mass of each molecule stays the same.", True, sup="Into the molecules' kinetic energy stores"),
         o("Bigger molecules get pushed harder each time they collide with each other.", why="Molecules don't grow when heated, and collisions between them don't speed the gas up overall.", sup="Into making each molecule grow bigger"),
         o("The pieces are lighter than the whole molecule, so each one moves more freely.", why="Gentle heating doesn't split molecules. They speed up because they gain kinetic energy.", sup="Into splitting the molecules into atoms"),
         o("Heated molecules gain mass, so each one carries more kinetic energy.", why="Heating doesn't change the mass of a molecule. With the same mass, more kinetic energy means more speed.", sup="Into the molecules' kinetic energy stores")],
        "Heating a gas transfers energy to the kinetic energy stores of its molecules. Kinetic energy = ½ × mass × speed², and the mass of each molecule doesn't change, so more kinetic energy means a higher average speed.",
        ["kinetic energy", "average speed"], not_with=["S43-01", "S43-05", "S43-08"])

cols("S43-04", "P5.18", 1, "Two identical sealed cans hold the same amount of the same gas. Can A is at 20 °C and can B is at 80 °C. Choose one answer in each column.",
     [("Faster molecules on average",
       [o("B", True),
        o("A", why="B is hotter, so its molecules have more kinetic energy on average and move faster."),
        o("The same in both", why="B is hotter, so its molecules have more kinetic energy on average and move faster.")]),
      ("Heavier molecules",
       [o("The same in both", True),
        o("B", why="Temperature doesn't change the mass of a molecule. It is the same gas, so the molecules have the same mass."),
        o("A", why="Temperature doesn't change the mass of a molecule. It is the same gas, so the molecules have the same mass.")]),
      ("More molecules",
       [o("The same in both", True),
        o("B", why="The cans hold the same amount of gas. Heating doesn't make more molecules."),
        o("A", why="The cans hold the same amount of gas. Cooling doesn't make more molecules.")])],
     "The hotter gas has molecules with more kinetic energy on average, so they move faster. Temperature doesn't change how many molecules there are or the mass of each one.",
     ["kinetic energy", "average speed", "temperature"], not_with=["S43-09"])

mcq("S43-05", "P5.18", 2, "A gas is heated from 20 °C to 60 °C. Which statement about the speeds of its molecules is true?",
    [o("The average speed is higher, but the speeds still vary.", True),
     o("Every molecule now moves at exactly the same speed.", why="Molecules keep colliding and swapping energy, so at any temperature they have a range of speeds."),
     o("Every molecule speeds up by exactly the same amount.", why="The molecules keep colliding and changing speed. It is the average speed that rises, while the speeds still vary."),
     o("Only the slowest molecules speed up; the rest stay the same.", why="The whole range of speeds shifts upwards. The average speed rises, and the speeds still vary.")],
    "At any temperature the molecules have a range of speeds, because they keep colliding. Heating raises the average speed, but some molecules are still slower than others.",
    ["average speed", "kinetic energy"], not_with=["S43-01", "S43-03"])

spot("S43-06", "P5.18", 2, "A student explains why the molecules of a gas move faster when the gas is heated.",
     ["The gas is heated.", "Energy is transferred to the gas molecules.", "Their average size increases.", "So their average speed increases."], 2,
     [o("Their average kinetic energy increases.", True),
      o("Their potential energy stores fill up.", why="In a gas the energy goes into the molecules' kinetic energy stores. More kinetic energy is what means more speed."),
      o("Each molecule becomes heavier.", why="Heating doesn't change the mass of a molecule. Their kinetic energy increases, so they move faster."),
      o("They spread further apart from each other.", why="That doesn't explain the speed. Their kinetic energy increases, and with the same mass that means a higher speed.")],
     "Heating transfers energy to the kinetic energy stores of the molecules. With the same mass, more kinetic energy means a higher average speed. Molecules don't get bigger when heated.",
     ["kinetic energy", "average speed"], not_with=["S43-01", "S43-03"])

mcq("S43-07", "P5.18", 2, "A student writes: 'When the gas cools, the motion of the molecules decreases.' This is too vague to earn the mark. Which sentence would earn it?",
    [o("The molecules move more slowly.", True),
     o("The molecules move about less.", why="That is still vague. Say what changes: the molecules move more slowly (their average speed falls)."),
     o("The molecules move in fewer directions.", why="Their motion is still random, in every direction. What changes is their speed: they move more slowly."),
     o("The molecules move further apart.", why="Cooling doesn't push the molecules apart. The change in their motion is that they move more slowly.")],
    "Be specific: cooling a gas lowers the average kinetic energy of its molecules, so they move more slowly. 'The motion decreases' doesn't say what has changed.",
    ["average speed", "kinetic energy"], not_with=["S43-02"])

twotier("S43-08", "P5.18", 3, "A sealed tank of gas is heated from 300 K to 600 K.",
        "What happens to the average speed of the molecules?",
        [o("It rises, but by less than double", True),
         o("It doubles, in step with the temperature", why="The average kinetic energy doubles, but kinetic energy depends on speed squared, so the speed rises by less than double."),
         o("It goes up to four times its first value", why="That would need four times the kinetic energy. Doubling the kelvin temperature only doubles the average kinetic energy.")],
        "Why?",
        [o("The average kinetic energy doubles, and kinetic energy depends on speed squared.", True, sup="It rises, but by less than double"),
         o("The average speed is directly proportional to the kelvin temperature.", why="It is the average kinetic energy that is proportional to the kelvin temperature, not the speed.", sup="It doubles, in step with the temperature"),
         o("The average kinetic energy doubles, and kinetic energy is proportional to speed.", why="Kinetic energy = ½ × mass × speed², so it depends on the speed squared, not the speed.", sup="It doubles, in step with the temperature"),
         o("Speed squared is proportional to temperature, so doubling it quadruples the speed.", why="If speed² doubles, the speed goes up by less than double (about 1.4 times), not four times.", sup="It goes up to four times its first value")],
        "The kelvin temperature doubles, so the average kinetic energy of the molecules doubles. Kinetic energy = ½ × mass × speed², so for the same mass, doubling the kinetic energy raises the speed by less than double (about 1.4 times).",
        ["kinetic energy", "average speed", "kelvin"], not_with=["S43-03", "S43-12", "S43-13"])

mcq("S43-09", "P5.18", 2, "A sealed container of gas stands on a bench. Which change would make the average speed of its molecules decrease?",
    [o("Cooling the gas", True),
     o("Letting half the gas out at the same temperature", why="The molecules left behind are at the same temperature, so their average kinetic energy and speed are the same."),
     o("Squeezing it into a smaller volume at the same temperature", why="At the same temperature the average kinetic energy is the same, so the average speed doesn't change."),
     o("Lifting it onto a higher shelf at the same temperature", why="Moving the container doesn't change the temperature of the gas, so the average speed of the molecules stays the same.")],
    "The average speed of the molecules depends on the temperature of the gas. Cooling lowers their average kinetic energy, so they move more slowly. Squeezing, moving or letting out some of the gas at the same temperature doesn't change it.",
    ["average speed", "temperature"], not_with=["S43-01", "S43-04", "S43-15"])

# ---------------- P5.19 kelvin temperature is proportional to average kinetic energy ----------------
v = []
for t1, t2, b in [(150, 300, 0), (200, 600, 0), (250, 500, 0), (100, 400, 0), (300, 450, 0), (240, 600, 0),
                  (27, 327, 1), (-73, 327, 1), (-23, 227, 1), (-173, 127, 1), (127, 327, 1), (-33, 327, 1),
                  (127, 27, 2), (227, 27, 2), (327, -123, 2), (227, 127, 2), (227, -73, 2), (27, -123, 2)]:
    T1, T2 = (t1, t2) if b == 0 else (t1 + 273, t2 + 273)
    u = "K" if b == 0 else "°C"
    v.append({"s1": _n(t1) + " " + u, "s2": _n(t2) + " " + u, "hc": "cooled" if b == 2 else "heated", "T1": T1, "T2": T2,
              "t1": T1 - 273, "t2": T2 - 273, "dec": " Give your answer as a decimal." if b == 2 else "", "answer": r6(T2 / T1), "_b": b})
numeric("S43-10", "P5.19", 1, "A gas is {hc} from {s1} to {s2}. The average kinetic energy of its molecules at the end is how many times its value at the start?{dec}", "times", v,
        "The average kinetic energy of the molecules is proportional to the kelvin temperature, so the ratio of the energies equals the ratio of the kelvin temperatures: T₂ ÷ T₁.",
        ["kinetic energy", "kelvin", "proportional"],
        wrong_from=["t2/t1", "T1/T2", "t1/t2", "(T2-T1)/T1", "T2-T1", "(T2/T1)**2"])
_split_by("S43-10", notes=("kelvin", "Celsius", "cooling, Celsius"))
_set("S43-10a", feedback="The average kinetic energy is proportional to the kelvin temperature, so it changes by the same factor: T₂ ÷ T₁.")
_set("S43-10b", feedback="Change both temperatures to kelvin first (+ 273), then divide: T₂ ÷ T₁. The average kinetic energy is proportional to the kelvin temperature, not the Celsius temperature.")
_set("S43-10c", feedback="Change both temperatures to kelvin (+ 273), then divide: T₂ ÷ T₁. Cooling gives a value less than 1. Dividing the Celsius values gives a wrong, and sometimes negative, answer.")

v = []
for b, t1, E1, t2, E2 in [
        (0, 290, "6.0", 435, None), (0, 400, "8.28", 200, None), (0, 290, "6.0", 145, None),
        (0, 300, "6.2", 450, None), (0, 450, "9.3", 150, None), (0, 200, "4.14", 400, None),
        (1, 17, "6.0", 162, None), (1, 27, "6.2", 177, None), (1, 127, "8.28", -73, None),
        (1, -128, "3.0", 162, None), (1, 27, "6.2", -123, None), (1, 162, "9.0", -128, None),
        (2, 17, "6.0", None, "9.0"), (2, 27, "6.2", None, "3.1"), (2, 27, "6.2", None, "9.3"),
        (2, 17, "6.0", None, "3.0"), (2, 162, "9.0", None, "6.0"), (2, -73, "4.14", None, "8.28")]:
    # energies in units of 10⁻²¹ J (the marking engine can't compare numbers as small as 10⁻²¹ directly)
    T1 = t1 if b == 0 else t1 + 273
    e1 = float(E1)
    if b < 2:
        T2 = t2 if b == 0 else t2 + 273
        e2 = e1 * T2 / T1
        u = "K" if b == 0 else "°C"
        txt = ("The average kinetic energy of the molecules in a gas is %s J at %s %s. The gas is %s to %s %s. Calculate the new average kinetic energy of the molecules."
               % (_sf(E1, -21), _n(t1), u, "heated" if T2 > T1 else "cooled", _n(t2), u))
        ans, unit = e2, "× 10⁻²¹ J"
    else:
        e2 = float(E2)
        T2 = T1 * e2 / e1
        txt = ("The average kinetic energy of the molecules in a gas is %s J at %s °C. The gas is %s until the average kinetic energy is %s J. Calculate the new temperature of the gas in °C."
               % (_sf(E1, -21), _n(t1), "heated" if e2 > e1 else "cooled", _sf(E2, -21)))
        ans, unit = T2 - 273, "°C"
    v.append({"txt": txt, "u": unit, "E1": e1, "E2": e2, "T1": T1, "T2": T2, "t1": T1 - 273, "t2": T2 - 273, "answer": r6(ans), "_b": b})
numeric("S43-11", "P5.19", 2, "{txt}", "{u}", v,
        "The average kinetic energy is proportional to the kelvin temperature, so E₂ ÷ E₁ = T₂ ÷ T₁. Use kelvin temperatures (°C + 273).",
        ["kinetic energy", "kelvin", "proportional"],
        wrong_from=["E1*t2/t1", "E1*T1/T2", "E1*(T2-T1)/T1", "T2", "t1*E2/E1", "T1*E1/E2-273", "E1*T2/T1/1000"])
_split_by("S43-11", notes=("kelvin", "Celsius", "find the temperature"), levels=(2, 2, 3))
_set("S43-11a", feedback="The average kinetic energy is proportional to the kelvin temperature: new energy = old energy × T₂ ÷ T₁.")
_set("S43-11b", feedback="Change both temperatures to kelvin (+ 273) first. Then new energy = old energy × T₂ ÷ T₁. Using the Celsius values gives the wrong answer.")
_set("S43-11c", feedback="Change the starting temperature to kelvin (+ 273). The kelvin temperature changes by the same factor as the energy: T₂ = T₁ × E₂ ÷ E₁. Then subtract 273 to give the answer in °C.")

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
     o("Its volume", why="At the same temperature the molecules have the same average kinetic energy, whatever the volume."),
     o("Its density", why="Squeezing a gas at the same temperature raises its density but not the average kinetic energy of its molecules.")],
    "The kelvin temperature of a gas is proportional to the average kinetic energy of its molecules. The Celsius temperature isn't: 0 °C is 273 K, not zero energy.",
    ["kelvin", "kinetic energy", "proportional"], not_with=["S43-12", "S43-17", "S43-20"])

twotier("S43-14", "P5.19", 3, "A gas is heated from 50 °C to 100 °C. Its Celsius temperature has doubled.",
        "Has the average kinetic energy of its molecules doubled?",
        [o("No", True),
         o("Yes", why="The kinetic energy is proportional to the kelvin temperature. 50 °C is 323 K and 100 °C is 373 K, which is nowhere near double."),
         o("It has more than doubled", why="50 °C is 323 K and 100 °C is 373 K, so the kelvin temperature, and the kinetic energy, go up by only about 15%.")],
        "Why?",
        [o("The kelvin temperature only rises from 323 K to 373 K.", True, sup="No"),
         o("The kinetic energy is proportional to the temperature in °C.", why="It is proportional to the kelvin temperature. At 0 °C the molecules still have plenty of kinetic energy.", sup="Yes"),
         o("Each 50 °C rise adds the same energy as the starting temperature.", why="The molecules already have the energy of 323 K at 50 °C, so a 50 K rise adds only about 15%.", sup="Yes"),
         o("Each degree Celsius is worth 273 K, so the rise is huge.", why="One degree Celsius is the same size as one kelvin. A rise of 50 °C is a rise of 50 K.", sup="It has more than doubled")],
        "The average kinetic energy is proportional to the kelvin temperature. 50 °C = 323 K and 100 °C = 373 K, so the energy rises by a factor of 373 ÷ 323 = 1.15, far less than double.",
        ["kelvin", "kinetic energy", "proportional"], not_with=["S43-12", "S43-17", "S43-18", "S43-10"])

twotier("S43-15", "P5.19", 2, "Air in a sealed syringe is pushed slowly to half its volume. Its temperature stays at 20 °C the whole time.",
        "What happens to the average kinetic energy of the air molecules?",
        [o("It stays the same", True),
         o("It doubles, like the pressure", why="The temperature hasn't changed, so the average kinetic energy of the molecules hasn't either."),
         o("It halves, like the volume", why="Less room doesn't slow the molecules down. The temperature is the same, so their average kinetic energy is the same.")],
        "Why?",
        [o("The kelvin temperature is the same, so the average kinetic energy is too.", True, sup="It stays the same"),
         o("The pressure has doubled, so each molecule has twice the energy.", why="The pressure doubles because the molecules hit each square metre of wall twice as often, not because they have more energy.", sup="It doubles, like the pressure"),
         o("Squeezed closer together, the molecules have less room to move.", why="Gas molecules are still far apart. At the same temperature they move just as fast on average.", sup="It halves, like the volume"),
         o("The molecules hit the walls twice as often, so they gain energy.", why="Bouncing off a still wall doesn't give a molecule energy. At the same temperature the average kinetic energy is the same.", sup="It doubles, like the pressure")],
        "The average kinetic energy of the molecules is proportional to the kelvin temperature. If the temperature stays the same, so does the average kinetic energy, whatever happens to the volume or pressure.",
        ["kinetic energy", "kelvin", "temperature"], not_with=["S43-16", "S43-09"])

mcq("S43-16", "P5.19", 2, "Cylinder A holds {g} at {t} and {pa} kPa. Cylinder B holds the same gas at {t} and {pb} kPa. How does the average kinetic energy of the molecules in A compare with B?",
    [o("The same in both", True),
     o("Twice as large in A", why="A has the higher pressure because more molecules hit each square metre of its walls each second. At the same temperature they have the same average kinetic energy."),
     o("Twice as large in B", why="The pressure doesn't set the energy of each molecule. Both are at the same temperature, so the average kinetic energy is the same."),
     o("Four times as large in A", why="Both gases are at the same temperature, so their molecules have the same average kinetic energy, whatever the pressure.")],
    "The average kinetic energy of the molecules depends only on the kelvin temperature. Both cylinders are at the same temperature, so it is the same in both. A has a higher pressure because it has more molecules hitting each square metre of wall each second.",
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
      "The average kinetic energy is proportional to the kelvin temperature, so it doubles when the kelvin temperature doubles. 27 °C = 300 K and 327 °C = 600 K; −73 °C = 200 K and 127 °C = 400 K.",
      ["kinetic energy", "kelvin", "proportional"], not_with=["S43-10", "S43-14", "S43-13"])

spot("S43-18", "P5.19", 2, "A gas is heated from 27 °C to 87 °C. A student works out how many times greater the average kinetic energy of its molecules becomes.",
     ["Average kinetic energy is proportional to the kelvin temperature", "Ratio = 87 ÷ 27", "= 3.2"], 1,
     [o("Ratio = 360 ÷ 300", True),
      o("Ratio = 300 ÷ 360", why="That is the wrong way up: the energy at the end goes on top, so 360 ÷ 300 = 1.2."),
      o("Ratio = 360 ÷ 27", why="Both temperatures must be in kelvin. 27 °C is 300 K, so 360 ÷ 300 = 1.2."),
      o("Ratio = 27 ÷ 360", why="Both temperatures must be in kelvin, and the energy at the end goes on top: 360 ÷ 300 = 1.2.")],
     "Change both temperatures to kelvin: 27 + 273 = 300 K and 87 + 273 = 360 K. The ratio is 360 ÷ 300 = 1.2. Dividing Celsius values is the classic mistake.",
     ["kelvin", "kinetic energy", "proportional"], carried=[2], not_with=["S43-12", "S43-13", "S43-10", "S43-14"])

v = []
for E in [2, 4, 6, 8, 10, 12]:
    T = E / 0.0207
    v.append({"E": E, "Es": "%.1f" % E, "T": T, "answer": round(T - 273)})
numeric("S43-19", "P5.19", 2, "The graph shows how the average kinetic energy of the molecules of a gas depends on its temperature in kelvin. Use the graph to find the temperature, in °C, at which the average kinetic energy is {Es} × 10⁻²¹ J.", "°C", v,
        "Read across from the energy to the line, then down to the temperature axis: this gives the temperature in kelvin. Subtract 273 to change it to °C.",
        ["kinetic energy", "kelvin"], wrong_from=["T", "T+273"], tol=dict(abs=20),
        graph=dict(kind="line", xlabel="temperature in K", ylabel="average kinetic energy in 10⁻²¹ J", xmax=600, ymax=14, xstep=100, ystep=2,
                   lines=[dict(pts=[[0, 0], [600, 12.42]])]))

mcq("S43-20", "P5.19", 3, "Gas A is at 0 °C. Gas B, the same gas, is at 273 °C. How does the average kinetic energy of the molecules of B compare with A?",
    [o("B's is twice A's", True),
     o("B's is 273 times A's", why="0 °C isn't zero energy: it is 273 K. 273 °C is 546 K, which is twice 273 K, so B's is twice A's."),
     o("A's is zero, so only B's molecules move", why="At 0 °C (273 K) the molecules are still moving fast. Zero kinetic energy would need absolute zero, −273 °C."),
     o("B's is the same as A's", why="B is hotter: 546 K against 273 K. The average kinetic energy is proportional to the kelvin temperature, so B's is twice A's.")],
    "Change to kelvin: 0 °C = 273 K and 273 °C = 546 K. The kelvin temperature has doubled, so the average kinetic energy doubles. 0 °C isn't zero energy.",
    ["kelvin", "kinetic energy", "proportional"], not_with=["S43-13"])

# ---- S43 Spot the error practice ----
spot("S43-61", "P5.18", 2, "A student explains why heating a gas makes its molecules move faster.",
     ["The gas is heated.", "Energy is transferred to the kinetic energy stores of its molecules.", "The mass of each molecule increases.",
      "So the molecules move faster on average."], 2,
     [o("The mass of each molecule stays the same.", True),
      o("The mass of each molecule decreases.", why="Heating doesn't change the mass of a molecule at all, up or down."),
      o("The size of each molecule increases.", why="Molecules don't grow when heated. The point is that their mass stays the same, so more kinetic energy means more speed."),
      o("The number of molecules increases.", why="Heating doesn't make new molecules. The point is that each one's mass stays the same, so more kinetic energy means more speed.")],
     "Heating doesn't change the mass of a molecule. With the same mass, more kinetic energy means a higher speed, so the molecules move faster on average.",
     ["kinetic energy", "average speed"], practice=True)

spot("S43-62", "P5.19", 2, "A gas is heated from 27 °C to 227 °C. A student works out how many times greater the average kinetic energy of its molecules becomes.",
     ["Average kinetic energy is proportional to the temperature in °C", "Ratio = 227 ÷ 27", "= 8.4"], 0,
     [o("Average kinetic energy is proportional to the temperature in K", True),
      o("Average kinetic energy is proportional to the square of the temperature in °C", why="It is directly proportional to the kelvin temperature: 500 ÷ 300 = 1.67."),
      o("Average speed is proportional to the temperature in °C", why="The rule links the average kinetic energy (not the speed) to the kelvin temperature (not °C)."),
      o("Average speed is proportional to the temperature in K", why="It is the average kinetic energy, not the average speed, that is proportional to the kelvin temperature.")],
     "The average kinetic energy is proportional to the kelvin temperature. 27 °C = 300 K and 227 °C = 500 K, so the ratio is 500 ÷ 300 = 1.67.",
     ["kelvin", "kinetic energy", "proportional"], carried=[1, 2], practice=True)

spot("S43-63", "P5.19", 3, "The average kinetic energy of the molecules in a gas is 6.2 × 10⁻²¹ J at 27 °C. A student calculates it at 327 °C.",
     ["T₁ = 27 + 273", "= 300 K", "T₂ = 327 + 273", "= 600 K", "New average kinetic energy = 6.2 × 10⁻²¹ × 300 ÷ 600", "= 3.1 × 10⁻²¹ J"], 4,
     [o("New average kinetic energy = 6.2 × 10⁻²¹ × 600 ÷ 300", True),
      o("New average kinetic energy = 6.2 × 10⁻²¹ × 327 ÷ 27", why="The temperatures are already in kelvin on the lines above. Use them: 600 ÷ 300."),
      o("New average kinetic energy = 6.2 × 10⁻²¹ + 600 − 300", why="The energy is multiplied by the ratio of the kelvin temperatures, not added to their difference."),
      o("New average kinetic energy = 6.2 × 10⁻²¹ × 300 × 600", why="The energy changes by the factor T₂ ÷ T₁ = 600 ÷ 300 = 2.")],
     "The gas is hotter, so the energy must go up: new energy = 6.2 × 10⁻²¹ × 600 ÷ 300 = 1.24 × 10⁻²⁰ J. An answer smaller than the starting energy for a heated gas should look wrong.",
     ["kinetic energy", "kelvin"], carried=[5], practice=True)

spot("S43-64", "P5.18", 2, "A student explains what happens to the gas in a sealed can when it is put in a freezer.",
     ["The gas in the can is cooled.", "So the motion of its molecules decreases.", "This is because they have less kinetic energy."], 1,
     [o("So its molecules move more slowly on average.", True),
      o("So its molecules stop moving altogether.", why="A freezer is far above absolute zero. The molecules keep moving, just more slowly."),
      o("So its molecules move closer together on average.", why="That doesn't describe their motion. With less kinetic energy, they move more slowly."),
      o("So its molecules move about less on average.", why="Still too vague. Say what changes: the molecules move more slowly.")],
     "'The motion decreases' is too vague. Say the molecules move more slowly: their average speed falls because they have less kinetic energy.",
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
        [o("They reach each square metre of wall more often.", True, sup="It increases"),
         o("The molecules move faster, so each of their hits on the wall is harder.", why="The temperature is the same, so the molecules move just as fast. Each hit is no harder; there are just more of them.", sup="It increases"),
         o("The molecules are squashed smaller, so each of them moves about less.", why="Molecules don't get squashed. They are closer together, so they hit each square metre of wall more often.", sup="It decreases"),
         o("The temperature is the same, so the molecules hit the walls as before.", why="They move as fast as before, but in a smaller space they reach each square metre of wall more often.", sup="It stays the same")],
        "In a smaller volume the same molecules hit each square metre of wall more often each second. At the same temperature each hit has the same force, so the pressure increases.",
        ["pressure", "collisions", "volume"], not_with=["S44-03", "S44-07", "S44-09", "S44-14"])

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
     ["The gas is heated, so its molecules move faster.", "They collide with each other more often.", "Each collision with a wall exerts a larger force.",
      "So the pressure of the gas increases."], 1,
     [o("They collide with the walls more often.", True),
      o("They collide with the walls more gently.", why="Faster molecules hit the walls harder, not more gently, and they reach the walls more often."),
      o("They collide with each other more gently.", why="Collisions between molecules don't push on the walls. The pressure rises because they hit the walls more often."),
      o("They bounce off each other more often.", why="Collisions between molecules don't push on the walls. The pressure rises because they hit the walls more often.")],
     "Gas pressure comes from molecules hitting the walls of the container. Faster molecules hit the walls more often and harder. Writing about collisions between molecules is the most common exam mistake here.",
     ["pressure", "collisions", "temperature"], not_with=["S44-01", "S44-02", "S44-05", "S44-10"])

spot("S44-07", "P5.20", 3, "A student explains why squeezing a gas into a smaller volume at constant temperature increases its pressure.",
     ["The volume of the gas decreases at constant temperature.", "So the molecules hit each square metre of wall more often.",
      "They also move faster, so each hit on the wall is harder.", "So the pressure of the gas increases."], 2,
     [o("Their speed is unchanged, so each hit is just as hard.", True),
      o("They have less room, so each hit is softer.", why="The temperature is the same, so the molecules move just as fast and hit just as hard."),
      o("They also move more slowly, so each hit is gentler.", why="The temperature is the same, so the average speed of the molecules is the same."),
      o("They also collide with each other more often.", why="Collisions between molecules don't push on the walls, so they don't explain the pressure.")],
     "At constant temperature the molecules move just as fast, so each hit has the same force. The pressure rises only because each square metre of wall is hit more often.",
     ["pressure", "collisions", "volume"], not_with=["S44-03", "S44-04"])

twotier("S44-08", "P5.20", 3, "An empty plastic bottle is sealed with its lid in a warm room. It is then put in a fridge. An hour later its sides have been pushed in.",
        "How does the pressure of the air inside the bottle compare with the air outside it?",
        [o("Lower inside", True),
         o("Higher inside", why="If the pressure inside were higher, the sides would be pushed outwards, not in."),
         o("The same inside and outside", why="Equal pressures would leave the sides as they were. They were pushed in, so the pressure inside is lower.")],
        "Why?",
        [o("The colder molecules inside hit the walls less often and less hard.", True, sup="Lower inside"),
         o("The colder molecules inside shrink and take up less room.", why="Molecules don't shrink when cooled. They move more slowly, so they hit the walls less often and less hard.", sup="Lower inside"),
         o("Cold air is denser, so the air inside presses harder on the walls.", why="The bottle is sealed, so the same molecules are inside. Cooler, slower molecules hit the walls less often and less hard.", sup="Higher inside"),
         o("The lid stops any air getting in or out, so nothing can change.", why="No air escapes, but the air inside cools. Its slower molecules hit the walls less often and less hard.", sup="The same inside and outside")],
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
     o("It halves", why="A hotter gas has faster molecules that hit the walls more often and harder, so the pressure goes up, not down."),
     o("It stays the same", why="The volume is fixed, but the molecules move faster and hit the walls more often and harder, so the pressure goes up."),
     o("It goes up four times", why="At constant volume the pressure is proportional to the kelvin temperature, so doubling the temperature doubles the pressure.")],
    "For a fixed mass of gas at constant volume, the pressure is proportional to the kelvin temperature: p₁ ÷ T₁ = p₂ ÷ T₂. Double the kelvin temperature and the pressure doubles.",
    ["pressure", "kelvin", "proportional"], not_with=["S44-01", "S44-06", "S44-14"])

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
    v.append({"txt": txt, "u": unit, "p1": p1, "P2": P2, "T1": T1, "T2": T2, "t1": T1 - 273, "t2": T2 - 273, "answer": r6(ans), "_b": b})
numeric("S44-11", "P5.21", 1, "{txt}", "{u}", v,
        "Use p₁ ÷ T₁ = p₂ ÷ T₂ with the temperatures in kelvin (°C + 273). Rearranged: p₂ = p₁ × T₂ ÷ T₁, or T₂ = T₁ × p₂ ÷ p₁.",
        ["pressure", "kelvin"],
        wrong_from=["p1*t2/t1", "p1*T1/T2", "T2", "t1*P2/p1", "T1*p1/P2-273", "p1*(T2-T1)", "p1+T2-T1"])
_split_by("S44-11", notes=("kelvin", "Celsius", "find the temperature"))
_set("S44-11a", feedback="Use p₁ ÷ T₁ = p₂ ÷ T₂, rearranged to p₂ = p₁ × T₂ ÷ T₁. A hotter gas has a higher pressure, a cooler one a lower pressure.")
_set("S44-11b", feedback="Change both temperatures to kelvin first (°C + 273), then p₂ = p₁ × T₂ ÷ T₁. Not converting to kelvin is the most common way marks are lost on this calculation.")
_set("S44-11c", feedback="Change the starting temperature to kelvin (°C + 273). Rearrange p₁ ÷ T₁ = p₂ ÷ T₂ to T₂ = T₁ × p₂ ÷ p₁, then subtract 273 to give the answer in °C.")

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
     "Constant volume, changing temperature: p₁ ÷ T₁ = p₂ ÷ T₂ (kelvin). Constant temperature, changing volume: p₁V₁ = p₂V₂. Both need a fixed mass of gas.",
     ["pressure", "volume", "kelvin"], not_with=["S44-15", "S44-17", "S44-22"])

typed("S44-13", "P5.21", 1, "Before you use p₁ ÷ T₁ = p₂ ÷ T₂, which unit must the temperatures be in?", "One word",
      ["kelvin", "kelvins", "K", "the kelvin scale", "kelvin scale", "degrees kelvin", "kelvin (K)", "in kelvin", "kelvin not celsius", "kelvin, not °C",
       "kelvin not degrees celsius", "absolute temperature", "K (kelvin)", "in K"],
      ["celsius", "degrees celsius", "°C", "C", "degrees", "fahrenheit", "joules", "J", "pascals", "Pa", "kPa", "centigrade", "degrees centigrade", "metres", "kg"],
      ["kelvin", "Kelvin", "K", "kelvins", "kelvn", "kelvim", "the Kelvin scale", "in kelvin", "kelvin (K)", "kelvin, not celsius", "degrees kelvin", "kelivn"],
      ["celsius", "Celsius", "°C", "degrees", "degrees celsius", "fahrenheit", "joules", "pascals", "kPa", "centigrade"],
      "Temperatures in p₁ ÷ T₁ = p₂ ÷ T₂ must be in kelvin (°C + 273), because pressure is proportional to the kelvin temperature. Using °C is the most common way marks are lost.",
      ["kelvin"],
      rw={"celsius": "Pressure is proportional to the kelvin temperature, not the Celsius temperature. Convert to kelvin: + 273.",
          "degrees celsius": "Pressure is proportional to the kelvin temperature, not the Celsius temperature. Convert to kelvin: + 273.",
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
     ["T₁ = 17 + 273", "= 290 K", "p₁ ÷ T₁ = p₂ ÷ T₂", "T₂ = p₁ × T₁ ÷ p₂", "= 100 × 290 ÷ 150", "= 193 K"], 3,
     [o("T₂ = p₂ × T₁ ÷ p₁", True),
      o("T₂ = p₁ × p₂ ÷ T₁", why="Check by substituting: 100 × 150 ÷ 290 is not a temperature. Rearranged, T₂ = p₂ × T₁ ÷ p₁."),
      o("T₂ = T₁ ÷ (p₁ × p₂)", why="Rearranging p₁ ÷ T₁ = p₂ ÷ T₂ gives T₂ = p₂ × T₁ ÷ p₁."),
      o("T₂ = p₂ ÷ (p₁ × T₁)", why="Rearranging p₁ ÷ T₁ = p₂ ÷ T₂ gives T₂ = p₂ × T₁ ÷ p₁.")],
     "p₁ ÷ T₁ = p₂ ÷ T₂ rearranges to T₂ = p₂ × T₁ ÷ p₁ = 150 × 290 ÷ 100 = 435 K. A higher pressure needs a higher temperature, so 193 K should have looked wrong.",
     ["pressure", "kelvin"], carried=[4, 5], not_with=["S44-13", "S44-14"])

v = []
for t in [27, -73, 77, -23, 7, 107]:
    v.append({"t": t, "ts": _n(t), "T": t + 273, "answer": r6(0.4 * (t + 273))})
numeric("S44-17", "P5.21", 2, "The graph shows how the pressure of a fixed mass of gas at constant volume depends on its temperature in kelvin. Use the graph to find the pressure of the gas at {ts} °C.", "kPa", v,
        "The graph uses kelvin, so change the temperature first: K = °C + 273. Then read up to the line and across to the pressure axis.",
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
        P1, VV1 = float(p1[0]) * 10 ** p1[1], float(V1[0]) * 10 ** V1[1]
        ans = P1 * VV1 / (p2 * 1000)
        txt = "%s has a volume of %s m³ at a pressure of %s Pa. Its pressure is changed to %s kPa at constant temperature. Calculate its new volume in m³." % (gas, _sf(*V1), _sf(*p1), p2)
        p1, unit, P2, VV2 = P1, "m³", p2, ans
    v.append({"txt": txt, "u": unit, "p1": p1, "V1": VV1, "p2": P2, "V2": VV2, "answer": r6(ans), "_b": b})
numeric("S44-18", "P5.22", 1, "{txt}", "{u}", v,
        "Use p₁V₁ = p₂V₂. Rearranged: p₂ = p₁V₁ ÷ V₂, or V₂ = p₁V₁ ÷ p₂. Both pressures must be in the same unit, and both volumes in the same unit.",
        ["pressure", "volume"],
        wrong_from=["p1*V2/V1", "p2*V1/p1", "p1*V1/p2", "V1*V2/p1", "p1*V1*p2", "p1*V1/(p2*1000000)"])
_split_by("S44-18", notes=("find the pressure", "find the volume", "standard form, Pa and kPa"))
_set("S44-18a", feedback="Use p₁V₁ = p₂V₂, rearranged to p₂ = p₁V₁ ÷ V₂. A smaller volume gives a larger pressure.")
_set("S44-18b", feedback="Rearrange p₁V₁ = p₂V₂ to V₂ = p₁V₁ ÷ p₂. A larger pressure gives a smaller volume; check your answer does that.")
_set("S44-18c", feedback="Put both pressures in the same unit first (1 kPa = 1000 Pa), then V₂ = p₁V₁ ÷ p₂. Mixing Pa and kPa gives an answer 1000 times too big.")

v = []
for L1, p1, L2 in [(20, 100, 8), (24, 100, 16), (15, 120, 9), (40, 90, 30), (30, 110, 22), (28, 100, 35)]:
    v.append({"L1": L1, "p1": p1, "L2": L2, "act": "squeezed" if L2 < L1 else "allowed to expand", "answer": r6(p1 * L1 / L2)})
numeric("S44-19", "P5.22", 3, "A narrow glass tube of the same width all the way along is sealed at one end. A column of air {L1} cm long is trapped in it at a pressure of {p1} kPa. The air is {act} at constant temperature until the column is {L2} cm long. Calculate the new pressure of the air.", "kPa", v,
        "The tube is the same width all along, so the volume of air is proportional to the length of the column. So p₁ × L₁ = p₂ × L₂, and p₂ = p₁ × L₁ ÷ L₂.",
        ["pressure", "volume"], wrong_from=["p1*L2/L1", "p1*(L1/L2)**3", "p1*(L1/L2)**2", "p1*(L1-L2)"])

v = []
for h, V1 in [(10, 2.0), (20, 1.5), (30, 0.80), (15, 4.0), (5.0, 6.0), (40, 0.50)]:
    p1 = 100 + h * 1000 * 10 / 1000
    v.append({"h": h, "hs": "%d" % h if h >= 10 else "%.1f" % h, "V1": V1, "V1s": "%.2f" % V1 if V1 < 1 else "%.1f" % V1, "p1": p1, "answer": r6(V1 * p1 / 100)})
numeric("S44-20", "P5.22", 3, "A diver {hs} m below the surface of a lake breathes out a bubble of air with a volume of {V1s} cm³. Atmospheric pressure is 100 kPa, the density of the water is 1000 kg/m³ and g = 10 N/kg. The water is at the same temperature at every depth. Calculate the volume of the bubble as it reaches the surface.", "cm³", v,
        "First find the total pressure on the bubble at the depth: 100 kPa + h × ρ × g. At the surface the pressure is 100 kPa. Then V₂ = p₁V₁ ÷ p₂.",
        ["pressure", "volume", "atmospheric pressure"], wrong_from=["V1*h*10/100", "V1*100/p1", "V1*h*10000/100", "V1*p1", "V1*h*10"])

v = []
for p, act in [(400, "squeezed"), (500, "squeezed"), (600, "squeezed"), (750, "squeezed"), (40, "allowed to expand"), (30, "allowed to expand")]:
    v.append({"p": p, "act": act, "answer": r6(6000 / p)})
numeric("S44-21", "P5.22", 3, "The graph shows how the pressure of a fixed mass of gas changes with its volume at constant temperature. The gas is then {act} at the same temperature until its pressure is {p} kPa. Use the graph to calculate its new volume.", "cm³", v,
        "Read any pair of values from the graph, for example 200 kPa at 30 cm³. p × V is the same for every point (6000 here). Then V₂ = p₁V₁ ÷ p₂.",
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
     ["p₁V₁ = p₂V₂", "V₂ = p₁V₁ ÷ p₂", "= 200 000 × 300 ÷ 150", "= 400 000 cm³"], 2,
     [o("= 200 000 × 300 ÷ 150 000", True),
      o("= 150 000 × 300 ÷ 200 000", why="The units now match, but V₂ = p₁V₁ ÷ p₂, so 200 000 goes on top."),
      o("= 200 × 300 ÷ 150 000", why="Both pressures must be in the same unit: 200 kPa with 150 kPa, or 200 000 Pa with 150 000 Pa."),
      o("= 150 × 300 ÷ 200", why="Both pressures are in kPa now, but V₂ = p₁V₁ ÷ p₂, so the starting pressure goes on top.")],
     "Both pressures must be in the same unit: 150 kPa = 150 000 Pa. V₂ = 200 000 × 300 ÷ 150 000 = 400 cm³. A volume 1000 times bigger should have looked wrong.",
     ["pressure", "volume", "unit conversion"], carried=[3], not_with=["S44-18"])

# ---- S44 Spot the error practice ----
spot("S44-61", "P5.21", 2, "A sealed, rigid can holds gas at 150 kPa and 27 °C. A student calculates the pressure when the gas is heated to 87 °C.",
     ["p₂ = p₁ × T₂ ÷ T₁", "= 150 × 87 ÷ 27", "= 483 kPa"], 1,
     [o("= 150 × 360 ÷ 300", True),
      o("= 150 × 300 ÷ 360", why="The temperatures are now in kelvin, but T₂ goes on top: p₂ = p₁ × T₂ ÷ T₁."),
      o("= 150 × 360 ÷ 27", why="Both temperatures must be in kelvin: 27 °C is 300 K."),
      o("= 150 × 27 ÷ 360", why="Both temperatures must be in kelvin (27 °C is 300 K), and T₂ goes on top: p₂ = p₁ × T₂ ÷ T₁.")],
     "Change both temperatures to kelvin: 300 K and 360 K. p₂ = 150 × 360 ÷ 300 = 180 kPa. Using °C is the most common way marks are lost on this calculation.",
     ["pressure", "kelvin"], carried=[2], practice=True)

spot("S44-62", "P5.22", 2, "Air in a syringe has a volume of 6.0 × 10⁻⁵ m³ at 100 kPa. A student calculates its pressure, in Pa, when it is squeezed to 2.0 × 10⁻⁵ m³ at constant temperature.",
     ["p₁ = 100 kPa", "= 100 000 Pa", "p₂ = p₁V₁ ÷ V₂", "= 100 000 × 6.0 × 10⁻⁵ ÷ (2.0 × 10⁻⁵)", "= 3.0 × 10³ Pa"], 4,
     [o("= 3.0 × 10⁵ Pa", True),
      o("= 3.0 × 10⁻⁵ Pa", why="Check the size: squeezing the air to a third of its volume should triple 100 000 Pa, giving 300 000 Pa."),
      o("= 3.3 × 10⁴ Pa", why="That divides by 3. Squeezing the air makes the pressure go up: 3.0 × 10⁵ Pa."),
      o("= 3.0 × 10² Pa", why="That is the answer in kPa labelled as Pa. In pascals it is 3.0 × 10⁵ Pa.")],
     "The volume falls to a third, so the pressure triples: 3 × 100 000 = 300 000 Pa = 3.0 × 10⁵ Pa. Powers of ten are an easy place to lose the mark; check the size of your answer.",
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
     ["p₁ ÷ V₁ = p₂ ÷ V₂", "V₂ = p₂ × V₁ ÷ p₁", "= 250 × 40 ÷ 100", "= 100 cm³"], 0,
     [o("p₁V₁ = p₂V₂", True),
      o("p₁ ÷ T₁ = p₂ ÷ T₂", why="That is for a change in temperature at constant volume. Here the temperature is constant and the volume changes."),
      o("p₁T₁ = p₂T₂", why="Here the temperature is constant and the volume changes, so use p₁V₁ = p₂V₂."),
      o("V₁ ÷ p₁ = V₂ ÷ p₂", why="That says the volume rises with pressure. A larger pressure squeezes the gas smaller: p₁V₁ = p₂V₂.")],
     "At constant temperature p × V stays the same: V₂ = 100 × 40 ÷ 250 = 16 cm³. Raising the pressure must make the volume smaller, so 100 cm³ should have looked wrong.",
     ["pressure", "volume"], carried=[1, 2, 3], practice=True)
