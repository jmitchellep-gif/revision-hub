# Solids, liquids and gases stars S40 Pressure in liquids and gases (P5.6, P5.7), S41 Gas molecules and pressure (P5.15)
# and S42 Absolute zero and the Kelvin scale (P5.16, P5.17).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t5/misconceptions.md):
# not converting cm to m or kPa to Pa; leaving out g; writing 'gravity' for g; forgetting (or wrongly adding) atmospheric pressure;
# using the wrong depth (height above the bottom, or one depth instead of the difference); thinking density changes with depth;
# expecting holes at the same depth to give different jets; molecules colliding with each other as the cause of gas pressure;
# collisions not linked to force and then to pressure; thinking absolute zero is where everything turns solid; subtracting 273
# instead of adding; giving −273 °C without the idea of extrapolating to zero pressure.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# On Earth, g = 10 N/kg is always stated in the stem.


def r6(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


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
# S40 Pressure in liquids and gases
# =====================================================================

# ---------------- P5.6 pressure at a point acts equally in all directions ----------------
mcq("S40-01", "P5.6", 1, "At one point in {fluid}, in which directions does the pressure act?",
    [o("The same in every direction, upwards too", True),
     o("Strongest downwards, but upwards too", why="Pressure is greater deeper down, but at any one point it doesn't favour a direction: it pushes upwards and sideways as hard as it pushes down."),
     o("The same downwards and sideways, not upwards", why="It pushes upwards too, and just as hard: at a point in a fluid at rest the pressure is the same in every direction."),
     o("Strongest downwards, and not upwards", why="At a point in a fluid at rest the pressure is the same in every direction. It pushes upwards and sideways as hard as it pushes down.")],
    "At any point in a liquid or gas at rest, the pressure acts equally in all directions: up, down and sideways.",
    ["pressure", "fluid"],
    variants=[{"fluid": "water at rest in a tank"}, {"fluid": "the still air in a closed room"}, {"fluid": "oil at rest in a drum"}],
    not_with=["S40-02", "S40-03", "S40-04", "S40-05", "S40-06", "S40-07", "S40-08"])

twotier("S40-02", "P5.6", 2,
        "A tall plastic bottle is full of water. It has three small holes. Holes Q and R are both 10 cm above the base, on opposite sides of the bottle. Hole P is directly above hole Q, near the top. Water squirts out of all three holes.",
        "How do the jets from holes Q and R compare?",
        [o("They are the same", True),
         o("The jet from R is stronger", why="Hole P doesn't take pressure away from Q. Q and R are at the same depth, so the pressure pushing water out of each is the same."),
         o("The jet from Q is stronger", why="Hole P doesn't add to the push at Q. Q and R are at the same depth, so the pressure at each is the same.")],
        "Why?",
        [o("Q and R are at the same depth, and hole P doesn't change that.", True, sup="They are the same"),
         o("Hole P lets some of the pressure escape before it can reach Q.", why="Pressure at a point depends on the depth of water above it, not on other holes. Q and R are at the same depth.", sup="The jet from R is stronger"),
         o("Water leaving through P pushes down on the water at Q, adding to it.", why="The pressure at Q comes from the depth of water above it, the same as at R. A hole higher up doesn't add to it.", sup="The jet from Q is stronger"),
         o("Hole P is right above Q, so Q has a taller column of water over it.", why="Depth is measured down from the water surface, which is the same height above Q and R. Hole P doesn't change it, so the pressure at Q and R is the same.", sup="The jet from Q is stronger")],
        "Q and R are at the same depth, so the pressure is the same at both. Pressure at a point acts equally in all directions, so the water is pushed out sideways equally hard on both sides. Expecting the jets to differ because of the hole above Q is a common exam mistake.",
        ["pressure", "depth"], not_with=["S40-01", "S40-03", "S40-04", "S40-06", "S40-19"])

v = []
for fluid, p, d in [("water at rest in a tank", 12, "sideways"), ("a still lake", 35, "downwards"), ("oil at rest in a drum", 8.5, "sideways"),
                    ("the still air in a sealed room", 101, "downwards"), ("sea water at rest in an aquarium", 48, "sideways"), ("still water in a reservoir", 150, "downwards")]:
    v.append({"fluid": fluid, "p": p, "dir": d, "answer": p})
numeric("S40-03", "P5.6", 2, "A small pressure sensor is held still at one point in {fluid}. Facing upwards, it reads {p} kPa. It is then turned to face {dir} at the same point. What does it read now?", "kPa", v,
        "At a point in a liquid or gas at rest, the pressure acts equally in all directions. Turning the sensor at the same point doesn't change the reading.",
        ["pressure", "fluid"], wrong_from=["0", "p/2", "2*p", "p+10"], not_with=["S40-01", "S40-07", "S40-02"])

typed("S40-04", "P5.6", 1, "Complete the sentence. At any point in a liquid or a gas at rest, the pressure acts ______ in all directions.", "One word or a short phrase",
      ["equally", "the same", "evenly", "equal", "uniformly", "with the same size", "the same amount", "just as much", "with equal strength", "equally strongly",
       "with the same strength", "the same in every direction", "equal amounts", "with equal force", "the same way"],
      ["downwards", "outwards", "upwards", "more", "differently", "randomly", "unequally", "mostly downwards", "only downwards", "less", "inwards", "sideways", "down", "strongly"],
      ["equally", "Equally", "equaly", "the same", "evenly", "equal", "the same amount", "just as much", "with equal strength", "equally strongly", "uniformly"],
      ["downwards", "outwards", "upwards", "more", "differently", "randomly", "unequally", "mostly downwards", "only downwards", "not equally", "down", "strongly", "sideways"],
      "At a point in a liquid or gas at rest, the pressure acts equally in all directions: it pushes just as hard upwards and sideways as downwards.",
      ["pressure", "fluid"],
      rw={"downwards": "It doesn't only push down: at one point the pressure pushes equally hard in every direction.",
          "down": "It doesn't only push down: at one point the pressure pushes equally hard in every direction.",
          "mostly downwards": "At one point the pressure is the same in every direction. It is greater deeper down, but not greater in one direction.",
          "only downwards": "Water squirts sideways out of a hole, so pressure pushes sideways too. At a point it acts equally in every direction.",
          "outwards": "Outwards from what? At a point in a fluid the pressure pushes equally hard in every direction.",
          "inwards": "Inwards towards what? At a point in a fluid the pressure pushes equally hard in every direction.",
          "upwards": "It pushes upwards, but just as hard in every other direction too: equally.",
          "sideways": "It pushes sideways, but just as hard in every other direction too: equally.",
          "more": "More than what? At one point the pressure is the same in every direction.",
          "less": "Less than what? At one point the pressure is the same in every direction.",
          "differently": "At one point the pressure is the same in every direction, not different.",
          "unequally": "At one point the pressure is the same in every direction.",
          "randomly": "The molecules move randomly, but the pressure at a point isn't random: it is the same in every direction.",
          "strongly": "The word needed says how the directions compare: the pressure is the same in each, so equally."},
      accept_if=[["equal"], ["equally"], ["same"], ["evenly"], ["uniformly"], ["uniform"]],
      reject_words=["not", "unequally", "unequal", "different", "differently", "more", "less", "only", "mostly"],
      not_with=["S40-01", "S40-02", "S40-05", "S40-06", "S40-07", "S40-08"])

twotier("S40-05", "P5.6", 3,
        "A sheet of A4 paper is held flat and still in the air. Air pressure is about 100 kPa, so the air pushes down on its top surface with a force of about 6000 N.",
        "What is the overall force from the air on the paper?",
        [o("About zero", True),
         o("About 6000 N downwards", why="The air also pushes up on the underside of the paper, just as hard, so the two forces cancel."),
         o("About 6000 N upwards", why="The air below pushes up with about 6000 N, but the air above pushes down just as hard, so the forces cancel.")],
        "Why?",
        [o("The air below the paper pushes up on it with the same force.", True, sup="About zero"),
         o("Air pressure acts in all directions, but it pushes down hardest from above.", why="At a point in a gas at rest the pressure is the same in every direction, so the air below pushes up as hard as the air above pushes down.", sup="About 6000 N downwards"),
         o("The air under the paper is lower down, so it pushes up on it far harder.", why="The paper is so thin that the air above and below is at almost the same height. The pushes are practically equal.", sup="About 6000 N upwards"),
         o("The weight of the paper balances the push of the air on its top surface.", why="Paper weighs far less than 1 N, so it can't balance 6000 N. The air below pushes up just as hard as the air above pushes down.", sup="About zero")],
        "Pressure at a point in a gas at rest acts equally in all directions. The air pushes up on the underside of the paper as hard as it pushes down on the top, so the forces cancel.",
        ["pressure", "atmospheric pressure"], not_with=["S40-04", "S40-07"])

spot("S40-06", "P5.6", 2, "A student explains why water squirts sideways out of a small hole in the side of a bucket of water.",
     ["The water in the bucket is at rest.", "There is water above the level of the hole.", "The pressure in the water acts only downwards, onto the base of the bucket.",
      "So the water is pushed out through the hole."], 2,
     [o("The pressure at a point in the water acts equally in all directions.", True),
      o("The pressure at a point in the water acts most strongly downwards.", why="At a point in water at rest the pressure is the same in every direction, so it pushes sideways as hard as it pushes down."),
      o("The pressure at a point in the water acts outwards, away from the centre.", why="Pressure doesn't push away from a centre. At a point it acts equally in all directions: up, down and sideways."),
      o("The pressure at a point in the water acts only towards the hole.", why="The water doesn't 'know' where the hole is. At a point the pressure acts equally in all directions, so some of it pushes towards the hole.")],
     "At a point in water at rest the pressure acts equally in all directions, so it pushes sideways as hard as it pushes down. At the hole there is nothing to push back, so the water squirts out sideways.",
     ["pressure", "fluid"], not_with=["S40-01", "S40-02", "S40-04", "S40-05", "S40-07", "S40-08"])

multi("S40-07", "P5.6", 2, "Which of these are true for the pressure at one point in a tank of still water? Choose all that apply.",
      [o("It pushes upwards as hard as it pushes downwards.", True),
       o("It pushes sideways as hard as it pushes downwards.", True),
       o("It is greater than at a point higher up in the tank.", True),
       o("It pushes downwards only, not upwards or sideways.", why="Pressure at a point in a fluid acts in every direction, not just down. Water squirts sideways out of a hole in the side of a tank."),
       o("It pushes downwards harder than it pushes upwards or sideways.", why="At one point the pressure is the same in every direction. It is greater deeper down, but not greater in one direction."),
       o("It depends on the shape of the tank.", why="The shape doesn't matter. The pressure at a point depends on the depth of water above it, its density and g: p = h × ρ × g.")],
      "At one point in a fluid at rest the pressure acts equally in all directions. It increases with depth, because there is more liquid above a deeper point.",
      ["pressure", "depth"], not_with=["S40-01", "S40-03", "S40-04", "S40-05", "S40-16"])

twotier("S40-08", "P5.6", 2,
        "A small hollow ball has tiny holes all over it. It is fixed to the end of a syringe full of water. The plunger is pushed slowly forwards, towards the ball, and water squirts out of the holes.",
        "How do the jets compare as they leave the ball?",
        [o("The same from the holes on every side", True),
         o("Strongest from the holes facing forwards", why="The plunger pushes forwards, but the pressure it gives the water acts equally in all directions. Water squirts out sideways and backwards just as hard as forwards."),
         o("Strongest from the holes nearest the syringe", why="The pressure doesn't fade through the water in the ball. It is the same at every hole and acts equally in all directions, so the far holes squirt as hard as the near ones.")],
        "Why?",
        [o("At any point in the water, the push is equally hard in every direction.", True, sup="The same from the holes on every side"),
         o("The plunger pushes forwards, so the pressure acts mostly that way.", why="Pushing the plunger raises the pressure in the water, and at any point that pressure acts equally in all directions, not just the way the plunger moves.", sup="Strongest from the holes facing forwards"),
         o("The pressure fades as it spreads through the water from the plunger.", why="The pressure doesn't fade with distance from the plunger. The ball is small, and the pressure is the same at every hole.", sup="Strongest from the holes nearest the syringe"),
         o("Water moving forwards reaches the front of the ball before the sides.", why="The water hardly moves until it leaves the holes. What pushes it out is the pressure, which acts equally in all directions.", sup="Strongest from the holes facing forwards")],
        "Pushing the plunger raises the pressure in the water. At any point the pressure acts equally in all directions, so water squirts out of every hole about equally hard: sideways and backwards as well as forwards.",
        ["pressure", "fluid"], not_with=["S40-01", "S40-04", "S40-06", "S40-07"])

# ---------------- P5.7 pressure difference = height × density × g ----------------
v = []
for txt, h, hm, rho, b in [
        ("A diver is 4.0 m below the surface of a lake. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface and the diver.", 4.0, 4.0, 1000, 0),
        ("A tank of oil is 2.5 m deep. The density of the oil is 800 kg/m³. Calculate the pressure difference between the surface of the oil and the bottom of the tank.", 2.5, 2.5, 800, 0),
        ("A swimming pool is 1.8 m deep. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface and the bottom of the pool.", 1.8, 1.8, 1000, 0),
        ("A crab is on the sea bed, 6.0 m below the surface. The density of sea water is 1030 kg/m³. Calculate the pressure difference between the surface and the crab.", 6.0, 6.0, 1030, 0),
        ("A water tower holds water 12 m deep. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface of the water and the bottom of the tower.", 12, 12, 1000, 0),
        ("A barrel holds glycerol 0.50 m deep. The density of glycerol is 1260 kg/m³. Calculate the pressure difference between the surface and the bottom of the barrel.", 0.5, 0.5, 1260, 0),
        ("A fish tank holds water 45 cm deep. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface and the bottom of the tank.", 45, 0.45, 1000, 1),
        ("A measuring cylinder holds oil 30 cm deep. The density of the oil is 900 kg/m³. Calculate the pressure difference between the surface and the bottom of the oil.", 30, 0.30, 900, 1),
        ("A glass holds water 12 cm deep. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface and the bottom of the glass.", 12, 0.12, 1000, 1),
        ("A bucket holds sea water 35 cm deep. The density of sea water is 1030 kg/m³. Calculate the pressure difference between the surface and the bottom of the bucket.", 35, 0.35, 1030, 1),
        ("A tube holds mercury 50 cm deep. The density of mercury is 13 600 kg/m³. Calculate the pressure difference between the surface and the bottom of the mercury.", 50, 0.50, 13600, 1),
        ("A bath holds water 40 cm deep. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface and the bottom of the bath.", 40, 0.40, 1000, 1),
        ("A submarine is 120 m below the surface of the sea. The density of sea water is 1030 kg/m³. Calculate the pressure difference between the surface and the submarine. Give your answer in kPa.", 120, 120, 1030, 2),
        ("A diver is 25 m below the surface of a lake. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface and the diver. Give your answer in kPa.", 25, 25, 1000, 2),
        ("A storage tank holds petrol 4.0 m deep. The density of petrol is 750 kg/m³. Calculate the pressure difference between the surface and the bottom of the tank. Give your answer in kPa.", 4.0, 4.0, 750, 2),
        ("Water in a reservoir is 32 m deep. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface and the bottom of the reservoir. Give your answer in kPa.", 32, 32, 1000, 2),
        ("An oil tank is 6.0 m deep. The density of the oil is 850 kg/m³. Calculate the pressure difference between the surface and the bottom of the tank. Give your answer in kPa.", 6.0, 6.0, 850, 2),
        ("A diver is 14 m below the surface of a lake. The density of the water is 1000 kg/m³. Calculate the pressure difference between the surface and the diver. Give your answer in kPa.", 14, 14, 1000, 2)]:
    k = 1000 if b == 2 else 1
    import re as _re
    v.append({"txt": txt, "h": h, "hm": hm, "rho": rho, "k": k, "u": "kPa" if b == 2 else "Pa", "answer": r6(hm * rho * 10 / k), "_b": b,
              "h0": _re.search(r"([\d.]+) c?m (?:deep|below)", txt).group(1), "hms": "%.2f" % hm, "rhos": _n(rho),
              "pP": _n(r6(hm * rho * 10)), "ans": fa(hm * rho * 10 / k)})
numeric("S40-09", "P5.7", 1, "{txt} Take g = 10 N/kg.", "{u}", v,
        "Pressure difference = height × density × gravitational field strength, p = h × ρ × g. The height is the depth below the surface in metres (100 cm = 1 m). The answer comes out in pascals (1 kPa = 1000 Pa).",
        ["pressure difference", "density", "gravitational field strength"],
        wrong_from=["hm*rho/k", "h*rho*10/k", "hm*rho*10", "hm*rho/10/k", "h/10*rho*10/k", "h/1000*rho*10/k", "hm*rho*10/k/100"],
        not_with=["S40-21"])
_split_by("S40-09", notes=("depth in m", "depth in cm", "answer in kPa"))
_set("S40-09a", feedback="Pressure difference = height × density × gravitational field strength. Use the depth in metres. The answer comes out in pascals (Pa).\n"
                         "p = h × ρ × g\np = {h0} × {rhos} × 10\np = {ans} Pa")
_set("S40-09b", feedback="Use the depth in metres: divide centimetres by 100. Leaving the depth in cm is the most common way marks are lost here.\n"
                         "h = {h0} ÷ 100\nh = {hms} m\np = h × ρ × g\np = {hms} × {rhos} × 10\np = {ans} Pa")
_set("S40-09c", feedback="p = h × ρ × g gives the answer in pascals. There are 1000 Pa in 1 kPa, so divide by 1000 to give the answer in kPa.\n"
                         "p = h × ρ × g\np = {h0} × {rhos} × 10\np = {pP} Pa\np = {pP} ÷ 1000\np = {ans} kPa")

v = []
for txt, who, h, rho in [("A diver is 8.0 m below the surface of a lake. The density of the water is 1000 kg/m³.", "the diver", 8.0, 1000),
                         ("A diver is 20 m below the surface of a lake. The density of the water is 1000 kg/m³.", "the diver", 20, 1000),
                         ("A swimmer is at the bottom of a pool 3.0 m deep. The density of the water is 1000 kg/m³.", "the swimmer", 3.0, 1000),
                         ("A sensor is 40 m below the surface of a reservoir. The density of the water is 1000 kg/m³.", "the sensor", 40, 1000),
                         ("A diver is 30 m below the surface of the sea. The density of sea water is 1030 kg/m³.", "the diver", 30, 1030),
                         ("A valve is at the bottom of an open oil tank 5.0 m deep. The density of the oil is 800 kg/m³.", "the valve", 5.0, 800)]:
    import re as _re
    v.append({"txt": txt, "who": who, "h": h, "rho": rho, "answer": r6(100 + h * rho * 10 / 1000),
              "h0": _re.search(r"([\d.]+) m (?:deep|below)", txt).group(1), "rhos": _n(rho), "pP": _n(r6(h * rho * 10)), "pk": fa(h * rho * 10 / 1000),
              "ans": fa(100 + h * rho * 10 / 1000)})
numeric("S40-10", "P5.7", 3, "{txt} Atmospheric pressure at the surface is 100 kPa. Calculate the total pressure on {who}. Take g = 10 N/kg.", "kPa", v,
        "First find the pressure difference due to the liquid, in Pa. Change it to kPa (÷ 1000), then add the 100 kPa of atmospheric pressure pushing on the surface.\n"
        "p = h × ρ × g\np = {h0} × {rhos} × 10\np = {pP} Pa\np = {pk} kPa\nTotal pressure = 100 + {pk}\nTotal pressure = {ans} kPa",
        ["pressure difference", "atmospheric pressure"],
        wrong_from=["h*rho*10/1000", "h*rho*10+100", "100+h*rho/1000", "h*rho*10/1000-100", "100+h*rho*10/100", "100+h*rho*10"])

v = []
for liq, rho, p, pu, P, b in [("water", 1000, "30 000", "Pa", 30000, 0), ("sea water", 1030, "51 500", "Pa", 51500, 0), ("oil", 800, "12 000", "Pa", 12000, 0),
                              ("water", 1000, "90 000", "Pa", 90000, 0), ("glycerol", 1260, "3780", "Pa", 3780, 0), ("oil", 800, "24 000", "Pa", 24000, 0),
                              ("water", 1000, "45", "kPa", 45000, 1), ("sea water", 1030, "206", "kPa", 206000, 1), ("oil", 800, "12", "kPa", 12000, 1),
                              ("mercury", 13600, "102", "kPa", 102000, 1), ("water", 1000, "350", "kPa", 350000, 1), ("paraffin", 850, "17", "kPa", 17000, 1),
                              ("water", 1000, "2400", "Pa", 2400, 2), ("oil", 800, "1600", "Pa", 1600, 2), ("mercury", 13600, "6800", "Pa", 6800, 2),
                              ("glycerol", 1260, "3150", "Pa", 3150, 2), ("sea water", 1030, "4120", "Pa", 4120, 2), ("water", 1000, "900", "Pa", 900, 2)]:
    k = 0.01 if b == 2 else 1
    v.append({"liq": liq, "rho": rho, "rhos": _n(rho), "ps": p, "pu": pu, "p": float(p.replace(" ", "")), "P": P, "k": k,
              "inx": ", in centimetres" if b == 2 else "", "u": "cm" if b == 2 else "m", "answer": r6(P / (rho * 10) / k), "_b": b,
              "pP": _n(P), "hm": fa(P / (rho * 10)), "ans": fa(P / (rho * 10) / k)})
numeric("S40-11", "P5.7", 2, "A pressure sensor is lowered into {liq} of density {rhos} kg/m³. It measures a pressure difference of {ps} {pu} between the surface and the sensor. How far below the surface is the sensor{inx}? Take g = 10 N/kg.", "{u}", v,
        "Put the numbers into p = h × ρ × g, with the pressure in pascals (1 kPa = 1000 Pa), then rearrange: divide the pressure by ρ × g to find h. The answer is in metres; × 100 for centimetres.",
        ["pressure difference", "depth"],
        wrong_from=["P*rho*10", "P/rho", "p/(rho*10)", "P*10/rho", "rho*10/P", "P/(rho*10)", "P/(rho*10)*1000", "P/(rho*10)/k/10"])
_split_by("S40-11", notes=("pressure in Pa", "pressure in kPa", "answer in cm"), levels=(2, 2, 3))
_set("S40-11a", feedback="p = h × ρ × g\n{ps} = h × {rhos} × 10\nh = {ps} ÷ ({rhos} × 10)\nh = {ans} m")
_set("S40-11b", feedback="Change kPa to Pa first (× 1000). Not converting kPa to Pa is a common exam mistake.\n"
                         "p = {pP} Pa\np = h × ρ × g\n{pP} = h × {rhos} × 10\nh = {pP} ÷ ({rhos} × 10)\nh = {ans} m")
_set("S40-11c", feedback="The equation gives the depth in metres. There are 100 cm in 1 m, so multiply by 100 to give it in centimetres.\n"
                         "p = h × ρ × g\n{ps} = h × {rhos} × 10\nh = {ps} ÷ ({rhos} × 10)\nh = {hm} m\nh = {hm} × 100\nh = {ans} cm")

v = []
for h, hu, hm, p in [(2.0, "m", 2.0, 16), (1.5, "m", 1.5, 18.9), (0.40, "m", 0.40, 54.4), (3.0, "m", 3.0, 30.9), (50, "cm", 0.50, 4.5), (25, "cm", 0.25, 2.0)]:
    v.append({"h": h, "hs": ("%.2f" % h) if h < 1 else ("%.1f" % h if hu == "m" else "%d" % h), "hu": hu, "hm": hm, "p": p, "P": p * 1000, "answer": r6(p * 1000 / (hm * 10)),
              "pP": _n(r6(p * 1000)), "hms": ("%.2f" % hm) if hm < 1 else "%.1f" % hm, "ans": fa(p * 1000 / (hm * 10))})
numeric("S40-12", "P5.7", 3, "A tank is filled with a liquid. A sensor {hs} {hu} below the surface measures a pressure difference of {p} kPa between the surface and the sensor. Calculate the density of the liquid. Take g = 10 N/kg.", "kg/m³", v,
        "Change the pressure to pascals (1 kPa = 1000 Pa) and the depth to metres (100 cm = 1 m) first.\n"
        "p = {pP} Pa\nh = {hms} m\np = h × ρ × g\n{pP} = {hms} × ρ × 10\nρ = {pP} ÷ ({hms} × 10)\nρ = {ans} kg/m³",
        ["pressure difference", "density"],
        wrong_from=["p/(hm*10)", "P/hm", "P/(h*10)", "P*hm*10", "P*10/hm", "hm*10/P", "P/(hm*10)/1000"])

v = []
for liq, rho, h1, h2 in [("water in a lake", 1000, 2.0, 5.0), ("water in a swimming pool", 1000, 1.5, 4.0), ("sea water in a harbour", 1030, 3.0, 8.0), ("oil in a tank", 800, 0.50, 2.5),
                         ("water in a reservoir", 1000, 10, 25), ("water in a tank", 1000, 1.2, 3.2)]:
    v.append({"liq": liq, "rho": rho, "h1": h1, "h2": h2, "h1s": ("%.2f" % h1) if h1 < 1 else ("%d" % h1 if h1 >= 10 else "%.1f" % h1),
              "h2s": "%d" % h2 if h2 >= 10 else "%.1f" % h2, "answer": r6((h2 - h1) * rho * 10),
              "dh": ("%d" % (h2 - h1)) if h2 >= 10 else "%.1f" % (h2 - h1), "ans": fa((h2 - h1) * rho * 10)})
numeric("S40-13", "P5.7", 2, "The {liq} has a density of {rho} kg/m³. Point A is {h1s} m below the surface and point B is {h2s} m below the surface. Calculate the pressure difference between A and B. Take g = 10 N/kg.", "Pa", v,
        "The pressure difference between two points depends on the difference in their depths. Subtract the depths first.\n"
        "h = {h2s} − {h1s}\nh = {dh} m\np = h × ρ × g\np = {dh} × {rho} × 10\np = {ans} Pa",
        ["pressure difference", "depth"],
        wrong_from=["h2*rho*10", "h1*rho*10", "(h1+h2)*rho*10", "(h2-h1)*rho", "(h2-h1)*rho/10", "h2/h1*rho*10"])

typed("S40-14", "P5.7", 1, "In the equation p = h × ρ × g, what is the name of the quantity g?", "A few words",
      ["gravitational field strength", "the gravitational field strength", "gfs", "g.f.s.", "gravitational field strength 10 N/kg",
       "gravitational field strength (10 N/kg)", "acceleration due to gravity", "acceleration of free fall", "free fall acceleration", "gravitational field strength in N/kg",
       "strength of the gravitational field", "earth's gravitational field strength", "gravitational acceleration", "g.f.s", "gravitational field strength of earth",
       "gravitational force per kilogram", "gravitational force per kg", "gravitational force on each kilogram", "gravitational force per unit mass"],
      ["gravitational field", "the gravitational field", "earth's gravitational field", "gravity field", "gravity", "gravitational force", "force of gravity", "gravity force", "gravitational pull", "weight", "gravitational potential energy", "gpe", "grams", "gas",
       "gravitational energy", "pull of gravity", "gravitational constant", "g force", "height", "ground", "10",
       "field strength", "strength of the field", "magnetic field strength", "electric field strength", "force per kg", "force per kilogram"],
      ["gravitational field strength", "Gravitational field strength", "gravitational feild strength", "gravitaional field strength", "the gravitational field strength (10 N/kg)",
       "g = gravitational field strength", "gravitational field strength, 10 N/kg", "GFS", "g.f.s", "acceleration due to gravity",
       "acceleration of free fall", "earth's gravitational field strength", "gravitational force per kilogram", "gravitational force per kg"],
      ["gravity", "Gravity", "gravitational force", "force of gravity", "weight", "gravitational potential energy", "pull of gravity", "gravitational pull", "grams", "10", "10 N/kg",
       "gravitational constant", "height", "gravitational field", "the gravitational field", "Earth's gravitational field", "gravity field",
       "field strength", "the field strength", "magnetic field strength", "force per kg"],
      "g is the gravitational field strength: 10 N/kg on Earth. That is the name Edexcel uses (g.f.s. for short); on Earth it equals the acceleration of free fall. Examiners don't accept 'gravity' on its own for g.",
      ["gravitational field strength"],
      rw={"gravity": "Examiners don't accept 'gravity' on its own. Write gravitational field strength.",
          "gravitational field": "That names the field. g is its strength: the gravitational field strength.",
          "the gravitational field": "That names the field. g is its strength: the gravitational field strength.",
          "earth's gravitational field": "That names the field. g is its strength: the gravitational field strength.",
          "gravity field": "That names the field. g is its strength: the gravitational field strength.",
          "gravitational force": "That is a force (the weight), in newtons. g is the gravitational field strength, in N/kg.",
          "force of gravity": "That is a force (the weight), in newtons. g is the gravitational field strength, in N/kg.",
          "gravity force": "That is a force (the weight), in newtons. g is the gravitational field strength, in N/kg.",
          "gravitational pull": "Name the quantity: g is the gravitational field strength, the force on each kilogram.",
          "pull of gravity": "Name the quantity: g is the gravitational field strength, the force on each kilogram.",
          "g force": "Name the quantity: g is the gravitational field strength, the force on each kilogram.",
          "weight": "Weight is a force, in newtons. g is the gravitational field strength, in N/kg.",
          "gravitational potential energy": "That is an energy store. g is the gravitational field strength.",
          "gpe": "That is an energy store. g is the gravitational field strength.",
          "gravitational energy": "That is an energy store. g is the gravitational field strength.",
          "gravitational constant": "That is a different quantity. g is the gravitational field strength, 10 N/kg on Earth.",
          "grams": "g here is not the unit gram. It is the gravitational field strength.",
          "gas": "g is not 'gas'. It is the gravitational field strength.",
          "height": "h is the height (depth). g is the gravitational field strength.",
          "ground": "g is the gravitational field strength.",
          "10": "That is its value on Earth. Its name is gravitational field strength.",
          "field strength": "Which field? Say gravitational field strength.",
          "strength of the field": "Which field? Say gravitational field strength.",
          "magnetic field strength": "g is about gravity, not magnetism: gravitational field strength.",
          "electric field strength": "g is about gravity, not electricity: gravitational field strength.",
          "force per kg": "Which force? Its name is gravitational field strength: the gravitational force on each kilogram.",
          "force per kilogram": "Which force? Its name is gravitational field strength: the gravitational force on each kilogram."},
      accept_if=[["gravitational", "field", "strength"], ["field", "strength"], ["free", "fall"], ["acceleration", "gravity"], ["gravitational", "acceleration"]],
      reject_words=["force", "pull", "energy", "potential", "weight", "constant"])

mcq("S40-15", "P5.7", 2, "A tank holds water 1.20 m deep. A small air bubble is stuck to a stone 0.30 m above the bottom of the tank. Which value of h should go into p = h × ρ × g to find the pressure difference between the surface and the bubble?",
    [o("0.90 m", True),
     o("1.20 m", why="1.20 m is the depth of the bottom of the tank. The bubble is higher up, so there is less water above it."),
     o("0.30 m", why="0.30 m is the bubble's height above the bottom. h is the depth of water above the bubble: 1.20 − 0.30 = 0.90 m."),
     o("1.50 m", why="Adding the two heights gives a depth greater than the tank. h is the depth of water above the bubble: 1.20 − 0.30 = 0.90 m.")],
    "In p = h × ρ × g, h is the depth of liquid above the point: the vertical distance from the surface down to it. Here that is 1.20 − 0.30, which is 0.90 m.",
    ["pressure difference", "depth"])

mcq("S40-16", "P5.7", 2, "Three open containers stand on a table: a narrow tube, a wide tank, and a vase that is wider at the top than at the bottom. Each holds water to a depth of 20 cm. How do the pressure differences between the surface and the bottom compare?",
    [o("Equal in all three", True),
     o("Greatest in the tank", why="The tank holds the most water, but the extra water is spread over a bigger base. Pressure difference = h × ρ × g depends only on depth, density and g."),
     o("Equal in the tank and vase, least in the tube", why="The tube holds the least water, but the amount doesn't matter. Pressure difference = h × ρ × g depends only on depth, density and g, which are the same in all three."),
     o("Greatest in the vase", why="The vase holds extra water above its sloping sides, but those sides also push back on the water. Only the depth, the density and g decide the pressure difference.")],
    "Pressure difference = h × ρ × g. The depth (20 cm), the density (water) and g are the same for all three, so the pressure difference at the bottom is the same. The shape and amount of water don't matter.",
    ["pressure difference", "depth"], not_with=["S40-07"])

twotier("S40-17", "P5.7", 2,
        "The wall of a dam holds back a deep lake.",
        "Where on the dam wall is the pressure of the water greatest?",
        [o("At the bottom", True),
         o("At the top", why="The pressure is least at the top, where there is little water above. It increases with depth."),
         o("The same at every height", why="At one point the pressure is the same in every direction, but it increases with depth: p = h × ρ × g.")],
        "Why?",
        [o("The depth of water above that point is greatest there.", True, sup="At the bottom"),
         o("The water at the bottom is much denser than at the top.", why="Water's density is almost the same at every depth. The pressure is greater lower down because there is more water above.", sup="At the bottom"),
         o("Waves at the surface hit the top of the wall hardest.", why="Waves add little. In still water the pressure increases steadily with depth, so it is greatest at the bottom.", sup="At the top"),
         o("Water pressure depends only on direction, not on depth.", why="At a point the pressure is the same in every direction, and it increases with depth: p = h × ρ × g.", sup="The same at every height")],
        "Pressure difference = h × ρ × g, so the water pressure increases with depth. The bottom of the dam has the greatest depth of water above it, so it needs the thickest wall. Thinking the water's density changes with depth is a common exam mistake.",
        ["pressure difference", "depth"], not_with=["S40-07"])

cols("S40-18", "P5.7", 2, "At a depth of 3.0 m in water, the pressure difference from the surface is 30 kPa. Choose one answer in each column.",
     [("Pressure difference at a depth of 6.0 m in water",
       [o("60 kPa", True),
        o("30 kPa", why="Pressure difference = h × ρ × g, so it increases with depth. Twice the depth gives twice the pressure difference."),
        o("15 kPa", why="Going deeper increases the pressure. Twice the depth gives twice the pressure difference.")]),
      ("Pressure difference at a depth of 3.0 m in oil of density 800 kg/m³",
       [o("24 kPa", True),
        o("30 kPa", why="The density is part of p = h × ρ × g. Oil is less dense than water (800 not 1000 kg/m³), so the pressure difference is less."),
        o("37.5 kPa", why="That divides by the density ratio instead of multiplying. Oil is less dense than water, so the pressure difference is less: 30 × 800 ÷ 1000 = 24 kPa.")])],
     "Pressure difference = h × ρ × g is proportional to the depth and to the density. Double the depth doubles it; 800 kg/m³ is 0.8 of 1000 kg/m³, so it is 0.8 × 30 kPa, which is 24 kPa.",
     ["pressure difference", "density", "depth"])

twotier("S40-19", "P5.7", 2,
        "A tall bottle full of water has three small holes, one above the other: X near the top, Y in the middle and Z near the bottom.",
        "From which hole does the water come out fastest?",
        [o("Z", True),
         o("X", why="X has the least water above it, so the pressure there is least. The water comes out most slowly."),
         o("They are all the same", why="Pressure increases with depth, so the holes lower down have more pressure behind them.")],
        "Why?",
        [o("Z has the greatest depth of water above it, so the pressure there is greatest.", True, sup="Z"),
         o("X is highest, so the water there has the most gravitational potential energy.", why="What pushes water out is the pressure, which increases with the depth of water above the hole. X has the least.", sup="X"),
         o("Pressure is the same at every point in water that is at rest.", why="At one point it is the same in every direction, but it increases with depth: p = h × ρ × g.", sup="They are all the same"),
         o("X has the least water above it pushing down, so its water escapes most easily.", why="Less water above means less pressure pushing the water out, so X is the slowest.", sup="X")],
        "Pressure difference = h × ρ × g, so the pressure is greatest at the hole with the most water above it. Water squirts out of Z fastest.",
        ["pressure difference", "depth"], not_with=["S40-02"])

multi("S40-20", "P5.7", 2, "The bottom of a swimming pool is 2.0 m below the surface. Which of these would increase the pressure difference between the surface and the bottom? Choose all that apply.",
      [o("Raising the level so it is 3.0 m deep", True),
       o("Using salt water, which is denser", True),
       o("Making the pool longer and wider, at the same depth", why="Pressure difference = h × ρ × g. The length and width of the pool aren't in it; only depth, density and g are."),
       o("Waiting for a day when the air pressure is higher", why="Higher air pressure raises the pressure at the surface and at the bottom by the same amount, so the difference between them doesn't change.")],
      "Pressure difference = h × ρ × g. Only a greater depth, a denser liquid or a stronger gravitational field increase it. The size of the pool and the air pressure above it make no difference to the pressure difference.",
      ["pressure difference", "density", "depth"], not_with=["S40-16"])

spot("S40-21", "P5.7", 2, "A student calculates the pressure difference between the surface and the bottom of a fish tank. The water is 45 cm deep. Density of water = 1000 kg/m³. g = 10 N/kg.",
     ["p = h × ρ × g", "= 45 × 1000 × 10", "= 450 000 Pa"], 1,
     [o("= 0.45 × 1000 × 10", True),
      o("= 4.5 × 1000 × 10", why="That divides by 10. There are 100 cm in 1 m, so 45 cm = 0.45 m."),
      o("= 0.45 × 1000", why="The depth is now in metres, but g has been left out. p = h × ρ × g needs all three."),
      o("= 4.5 × 1000", why="Two slips: 45 cm is 0.45 m (÷ 100), and g = 10 N/kg must be multiplied in.")],
     "The depth must be in metres.\n45 cm = 0.45 m\np = h × ρ × g\n= 0.45 × 1000 × 10\n= 4500 Pa\nNot converting cm to m is the most common way marks are lost here.",
     ["pressure difference", "unit conversion"], carried=[2], not_with=["S40-09"])

spot("S40-22", "P5.7", 3, "A sensor in sea water measures a pressure difference of 61.8 kPa from the surface. Density of sea water = 1030 kg/m³. g = 10 N/kg. A student calculates how deep the sensor is.",
     ["p = 61.8 kPa", "p = h × ρ × g", "61.8 = h × 1030 × 10", "h = 61.8 ÷ (1030 × 10)", "h = 0.0060 m"], 2,
     [o("61 800 = h × 1030 × 10", True),
      o("6180 = h × 1030 × 10", why="That multiplies by 100. There are 1000 Pa in 1 kPa, so 61.8 kPa = 61 800 Pa."),
      o("61 800 = h ÷ (1030 × 10)", why="The pressure is now in Pa, but p = h × ρ × g: h is multiplied by ρ and g, not divided."),
      o("6180 = h ÷ (1030 × 10)", why="Two slips: 61.8 kPa is 61 800 Pa, and p = h × ρ × g multiplies h by ρ and g.")],
     "Change kPa to Pa before you substitute.\n61.8 kPa = 61 800 Pa\np = h × ρ × g\n61 800 = h × 1030 × 10\nh = 61 800 ÷ (1030 × 10)\nh = 6.0 m\nA depth of 6 mm for a reading of 61.8 kPa should look wrong.",
     ["pressure difference", "unit conversion"], carried=[3, 4], not_with=["S40-11"])

# ---- S40 Spot the error practice ----
spot("S40-61", "P5.7", 2, "A tank holds oil 3.0 m deep. Density of oil = 800 kg/m³. g = 10 N/kg. A student calculates the pressure difference between the surface and the bottom.",
     ["p = h × ρ", "= 3.0 × 800", "= 2400 Pa"], 0,
     [o("p = h × ρ × g", True),
      o("p = h × m × g", why="That mixes in the gravitational potential energy equation. Pressure difference uses density ρ, not mass m."),
      o("p = h × ρ ÷ g", why="g multiplies: pressure difference = height × density × gravitational field strength."),
      o("p = h × m ÷ g", why="Two slips: it is density ρ, not mass, and g multiplies.")],
     "Pressure difference = height × density × gravitational field strength\np = h × ρ × g\n= 3.0 × 800 × 10\n= 24 000 Pa\nLeaving out g usually scores no marks.",
     ["pressure difference", "gravitational field strength"], carried=[1, 2], practice=True)

spot("S40-62", "P5.7", 3, "A diver is 15 m below the surface of the sea. Density of sea water = 1030 kg/m³. Atmospheric pressure = 100 kPa. g = 10 N/kg. A student calculates the total pressure on the diver.",
     ["p = h × ρ × g", "= 15 × 1030 × 10", "= 154 500 Pa", "Total pressure = 154 500 + 100", "= 154 600 kPa"], 3,
     [o("Total pressure = 154.5 + 100", True),
      o("Total pressure = 154.5 − 100", why="Atmospheric pressure pushes on the surface as well, so it adds to the pressure from the water."),
      o("Total pressure = 154 500 − 100", why="Two slips: the 100 is in kPa while 154 500 is in Pa, and atmospheric pressure adds on."),
      o("Total pressure = 1545 + 100", why="That divides by 100. There are 1000 Pa in 1 kPa, so 154 500 Pa = 154.5 kPa.")],
     "154 500 Pa = 154.5 kPa\nTotal pressure = 154.5 + 100\n= 254.5 kPa\nCheck that both pressures are in the same unit before you add them.",
     ["pressure difference", "atmospheric pressure", "unit conversion"], carried=[4], practice=True)

spot("S40-63", "P5.7", 2, "A sensor in water measures a pressure difference of 25 000 Pa from the surface. Density of water = 1000 kg/m³. g = 10 N/kg. A student calculates how deep the sensor is.",
     ["p = h × ρ × g", "25 000 = h × 1000 × 10", "h = (1000 × 10) ÷ 25 000", "h = 0.40 m"], 2,
     [o("h = 25 000 ÷ (1000 × 10)", True),
      o("h = 25 000 × 1000 × 10", why="To get h on its own, divide both sides by 1000 × 10, don't multiply."),
      o("h = (25 000 × 10) ÷ 1000", why="Both 1000 and 10 multiply h, so divide 25 000 by both of them."),
      o("h = (25 000 × 1000) ÷ 10", why="h is multiplied by 1000 as well as by 10, so divide 25 000 by 1000 × 10.")],
     "Lines 1 and 2 are right. Divide both sides by 1000 × 10.\nh = 25 000 ÷ (1000 × 10)\nh = 2.5 m\nCheck a rearrangement by putting the numbers back in.",
     ["pressure difference", "depth"], carried=[3], practice=True)

spot("S40-64", "P5.7", 2, "In a lake, point A is 1.4 m below the surface and point B is 3.6 m below the surface. Density of water = 1000 kg/m³. g = 10 N/kg. A student calculates the pressure difference between A and B.",
     ["h = 3.6 + 1.4", "= 5.0 m", "p = h × ρ × g", "= 5.0 × 1000 × 10", "= 50 000 Pa"], 0,
     [o("h = 3.6 − 1.4", True),
      o("h = 1.4", why="1.4 m is A's depth below the surface. The pressure difference between A and B depends on how much deeper B is than A: 3.6 − 1.4 = 2.2 m."),
      o("h = (3.6 + 1.4) ÷ 2", why="That is the average depth of A and B. The pressure difference between them depends on how much deeper B is than A: 3.6 − 1.4 = 2.2 m."),
      o("h = 3.6", why="3.6 m is B's depth below the surface. A is already 1.4 m down, so the difference in depth is 3.6 − 1.4 = 2.2 m.")],
     "The pressure difference between A and B depends on the difference in their depths.\nh = 3.6 − 1.4\n= 2.2 m\np = h × ρ × g\n= 2.2 × 1000 × 10\n= 22 000 Pa",
     ["pressure difference", "depth"], carried=[1, 3, 4], practice=True)


# =====================================================================
# S41 Gas molecules and pressure
# =====================================================================

mcq("S41-01", "P5.15", 1, "A {c} is full of gas. What causes the pressure that the gas exerts on its walls?",
    [o("Molecules colliding with the walls", True),
     o("Molecules colliding with each other", why="Collisions between molecules don't push on the {c}. The pressure comes from molecules hitting its walls and bouncing off."),
     o("Molecules pulled towards each other", why="Gas molecules are far apart and hardly pull on each other at all. The pressure comes from molecules hitting the walls and bouncing off."),
     o("Molecules pulled towards the walls", why="Molecules aren't pulled to the walls. They move randomly, hit the walls and bounce off, pushing on them.")],
    "Gas molecules move randomly. When they collide with the walls of the container they exert a force on them. The total force on each unit of area is the pressure. Collisions between molecules don't cause it.",
    ["gas pressure", "molecules", "collisions"],
    variants=[{"c": "sealed metal can"}, {"c": "balloon"}, {"c": "car tyre"}, {"c": "gas cylinder"}],
    not_with=["S41-07", "S41-04", "S41-19", "S41-06", "S41-10"])

typed("S41-02", "P5.15", 1, "Complete the sentence. Each time a gas molecule bounces off the wall of a {c}, it exerts a ______ on the wall.", "One word",
      ["force", "forces", "push", "small force", "tiny force", "force outwards", "outward force", "pushing force", "force on it", "small push", "an outwards force", "outwards push"],
      ["pressure", "energy", "heat", "momentum", "weight", "charge", "current", "friction", "temperature", "sound", "pull", "work", "power", "kinetic energy", "speed"],
      ["force", "Force", "forse", "a force", "a small force", "forces", "push", "a push", "a tiny force", "an outward force", "foce"],
      ["pressure", "energy", "heat", "momentum", "pull", "weight", "friction", "temperature", "kinetic energy", "speed", "work"],
      "Each collision with the wall exerts a force on it. Millions of collisions each second add up to a total force, and the total force on each unit of area is the pressure.",
      ["force", "collisions", "gas pressure"],
      rw={"pressure": "One collision exerts a force. Pressure is the total force from many collisions divided by the area of the wall.",
          "energy": "The molecule bounces off with its energy. What it exerts on the wall is a force (a push).",
          "kinetic energy": "The molecule bounces off with its kinetic energy. What it exerts on the wall is a force (a push).",
          "heat": "The collision exerts a force (a push) on the wall, which is what causes the pressure.",
          "temperature": "Temperature isn't exerted. Each collision exerts a force (a push) on the wall.",
          "momentum": "The molecule's momentum changes as it bounces back; that is why it exerts a force on the wall. The word needed is force.",
          "weight": "Weight is the pull of gravity. The molecule exerts a push on the wall: a force.",
          "pull": "The molecule pushes on the wall as it bounces off; it doesn't pull it.",
          "friction": "Friction acts along a surface. The molecule pushes on the wall: a force.",
          "speed": "The molecule has speed; what it exerts on the wall is a force.",
          "work": "The word needed is force: each collision pushes on the wall.",
          "power": "The word needed is force: each collision pushes on the wall.",
          "charge": "Molecules don't exert charge. Each collision exerts a force (a push).",
          "current": "Molecules don't exert a current. Each collision exerts a force (a push).",
          "sound": "Each collision exerts a force (a push) on the wall."},
      accept_if=[["force"], ["push"]],
      reject_words=["pressure", "pull", "not", "energy", "heat"],
      variants=[{"c": "sealed box"}, {"c": "gas cylinder"}, {"c": "sealed can"}],
      not_with=["S41-04", "S41-06", "S41-12", "S41-13", "S41-18", "S41-19", "S41-21", "S41-22", "S41-23"])

twotier("S41-03", "P5.15", 2,
        "A sealed {c} of gas stands on a bench. All its walls have the same area.",
        "Which wall do the gas molecules hit most often each second?",
        [o("Every wall equally often", True),
         o("The base, more often than the rest", why="Gas molecules move so fast that gravity makes almost no difference in a small container. They move randomly, so no direction is more likely than any other."),
         o("The top, more often than the rest", why="The gas is all at the same temperature, and the molecules move randomly in every direction, so the top is hit no more than the others.")],
        "Why?",
        [o("They move randomly, so no direction is more likely than any other.", True, sup="Every wall equally often"),
         o("Gravity pulls on each molecule, so more of them head for the base.", why="Gravity has almost no effect on fast-moving gas molecules in a small container. Their motion is random, so every direction is equally likely.", sup="The base, more often than the rest"),
         o("Warm molecules rise, so most of them end up moving towards the top.", why="All the gas is at the same temperature, and the molecules move randomly in all directions.", sup="The top, more often than the rest"),
         o("Molecules lose energy each time they hit, so they settle at the base.", why="On average a molecule bounces off a wall with as much energy as it had, so the molecules never settle. They keep moving randomly in all directions.", sup="The base, more often than the rest")],
        "Gas molecules move randomly, so a molecule is equally likely to move in any direction. Each wall is hit about equally often, so the pressure is the same on every wall.",
        ["random motion", "gas pressure"],
        variants=[{"c": "box"}, {"c": "metal tin"}, {"c": "glass tank"}],
        not_with=["S41-16", "S41-17", "S41-14"])

cols("S41-04", "P5.15", 2, "How does a gas cause a pressure on the walls of its container? Choose one answer in each column.",
     [("What the molecules do",
       [o("Move randomly and hit the walls", True),
        o("Move randomly and hit each other", why="Collisions between molecules don't push on the walls. The pressure comes from molecules hitting the walls."),
        o("Move in one direction and hit the walls", why="Gas molecules move randomly, in all directions. That is why they hit every wall."),
        o("Move in one direction and hit each other", why="Gas molecules move randomly, in all directions, and the pressure comes from molecules hitting the walls.")]),
      ("What each collision does",
       [o("Exerts a force on the wall", True),
        o("Gives the wall some of its heat", why="On average the molecules bounce off with the energy they arrived with. Pressure comes from the force each hit exerts, not from heat."),
        o("Pulls the wall inwards", why="A molecule bouncing off the wall pushes it outwards, not inwards.")]),
      ("How this gives a pressure",
       [o("Total force ÷ area of wall", True),
        o("Total force × area of wall", why="Pressure = force ÷ area, not force × area."),
        o("Total hits ÷ area of wall", why="A count of hits isn't a force. Pressure = total force ÷ area.")])],
     "Molecules move randomly and collide with the walls. Each collision exerts a force on the wall. The total force divided by the area of the wall is the pressure.",
     ["gas pressure", "collisions", "force"],
     not_with=["S41-01", "S41-02", "S41-07", "S41-17", "S41-18", "S41-19", "S41-06", "S41-22"])

multi("S41-05", "P5.15", 2, "Which of these describe how the molecules in a gas move? Choose all that apply.",
      [o("They move in all directions.", True),
       o("They change direction when they collide.", True),
       o("They move in straight lines between collisions.", True),
       o("They all move in the same direction.", why="Gas molecules move randomly: at any moment they are moving in all sorts of directions."),
       o("They vibrate about fixed positions.", why="That describes the particles in a solid. Gas molecules move freely through the whole container."),
       o("They move only while the gas is heated.", why="Gas molecules are always moving, whether or not the gas is being heated.")],
      "Gas molecules move randomly: in all directions, in straight lines between collisions, changing direction each time they hit each other or the walls.",
      ["random motion", "molecules"], not_with=["S41-14", "S41-17", "S41-20"])

spot("S41-06", "P5.15", 2, "A student explains how a gas exerts a pressure on the walls of its container.",
     ["The molecules of the gas move about randomly.", "Their collisions with each other push outwards on the walls.", "Each of these collisions exerts a force on the wall.",
      "The total force on the wall divided by its area is the pressure."], 1,
     [o("Their collisions with the walls push outwards on the walls.", True),
      o("Their collisions with the walls pull inwards on the walls.", why="A molecule bouncing back off a wall pushes the wall outwards, away from the gas. It doesn't pull it."),
      o("Their collisions with each other and the walls push outwards on the walls.", why="Collisions between molecules don't push on the walls. Only collisions with the walls do."),
      o("Their collisions with each other and the walls pull inwards on the walls.", why="Collisions between molecules don't touch the walls, and a molecule bouncing off a wall pushes it outwards, not inwards.")],
     "Gas pressure comes from molecules colliding with the walls of the container: each one bouncing off pushes the wall outwards. Collisions between molecules don't push on the walls. Describing particles colliding with each other is the most common mistake in exam answers.",
     ["gas pressure", "collisions"], carried=[2], not_with=["S41-01", "S41-07", "S41-04", "S41-02", "S41-17"])

typed("S41-07", "P5.15", 2, "The molecules of a gas in a sealed container are always colliding. Which of their collisions cause the pressure of the gas?", "A short phrase",
      ["collisions with the walls", "with the walls", "the walls", "the ones with the walls", "the collisions with the walls", "molecules hitting the walls",
       "collisions with the container", "with the container", "molecules colliding with the walls", "between molecules and the walls", "the wall ones",
       "collisions with the walls of the container", "hitting the walls", "the molecules hitting the walls", "only the ones with the walls", "only with the walls",
       "the collisions with the container walls", "collisions with the sides", "with the walls not each other", "the walls not each other",
       "with the walls not with each other", "the walls not the other molecules", "with the walls, not between molecules", "collisions with all the walls",
       "collisions between the molecules and the walls", "collisions between molecules and the walls", "collisions between molecules and the container", "collisions between gas molecules and the walls",
       "between the molecules and the walls", "between molecules and the container walls", "between gas molecules and the container walls", "with the walls, not with one another", "the walls not one another",
       "between molecules and walls", "collisions between molecules and walls", "between the molecules and walls", "collisions between the molecules and walls",
       "between gas molecules and walls", "collisions between gas molecules and walls", "between molecules and the sides", "between particles and the walls",
       "between the particles and the walls", "collisions between particles and the walls", "between particles and walls", "molecules and the walls", "molecules and walls",
       "molecules with the walls", "collisions of molecules with the walls", "between the molecules and the container", "between molecules and container walls",
       "with all the walls", "hitting all the walls", "molecules hitting all the walls", "collisions with all walls", "with all walls"],
      ["with each other", "each other", "both", "collisions between molecules", "molecules hitting each other", "all of them", "neither", "between the molecules",
       "the ones with each other", "molecules colliding with each other", "both kinds", "both of them", "all collisions", "all of the collisions", "all the collisions", "all",
       "between molecules", "one another", "with one another", "molecules colliding with molecules", "collisions between molecules in the container",
       "collisions in the container", "collisions inside the container", "elastic collisions", "random collisions", "the fast ones", "fast collisions",
       "collisions with each other", "with each other and the walls", "each other and the walls", "collisions with each other and the walls",
       "the ones between molecules near the wall", "between the molecules in the container"],
      ["the ones with the walls", "Collisions with the walls", "With the walls.", "molecules colliding with the walls of the container", "the collisions with the wall",
       "when they hit the walls", "hitting the walls", "the molecules bouncing off the walls", "the walls", "only the collisions with the walls", "collisions between molecules and the walls", "with the wall, not each other",
       "with the container walls", "hitting the sides of the container", "colisions with the walls", "collisions between the molecules and the walls",
       "between gas molecules and the container walls", "with the walls, not with one another", "between molecules and walls", "collisions between molecules and walls",
       "between the molecules and walls", "collisions between the molecules and walls", "between particles and the walls", "molecules with the walls"],
      ["with each other", "both", "molecules hitting each other", "all of them", "collisions between molecules", "both of them", "with each other and the walls",
       "each other and the walls", "neither", "with themselves", "collisions between molecules in the container", "the ones between molecules near the wall",
       "with one another", "molecules colliding with molecules", "between the molecules", "collisions between molecules near the walls", "molecules hitting one another in the container",
       "collisions in the container", "elastic collisions", "the fast ones", "all collisions in the container"],
      "Only collisions with the walls push on the walls. Collisions between molecules don't exert a force on the wall, so they don't cause the pressure. Saying they do is a common exam mistake.",
      ["gas pressure", "collisions"],
      rw={"with each other": "When molecules hit each other, neither of them pushes on the wall. The pressure comes from collisions with the walls.",
          "each other": "When molecules hit each other, neither of them pushes on the wall. The pressure comes from collisions with the walls.",
          "the ones with each other": "When molecules hit each other, neither of them pushes on the wall. The pressure comes from collisions with the walls.",
          "molecules colliding with each other": "When molecules hit each other, neither of them pushes on the wall. The pressure comes from collisions with the walls.",
          "collisions between molecules": "Those don't push on the wall. The pressure comes from collisions with the walls.",
          "between the molecules": "Those don't push on the wall. The pressure comes from collisions with the walls.",
          "molecules hitting each other": "Those don't push on the wall. The pressure comes from collisions with the walls.",
          "both": "Only one kind pushes on the walls: collisions with the walls. Collisions between molecules don't.",
          "both kinds": "Only one kind pushes on the walls: collisions with the walls. Collisions between molecules don't.",
          "both of them": "Only one kind pushes on the walls: collisions with the walls. Collisions between molecules don't.",
          "all of them": "Only collisions with the walls push on the walls. Collisions between molecules don't.",
          "all collisions": "Only collisions with the walls push on the walls. Collisions between molecules don't.",
          "all of the collisions": "Only collisions with the walls push on the walls. Collisions between molecules don't.",
          "all the collisions": "Only collisions with the walls push on the walls. Collisions between molecules don't.",
          "all": "Only collisions with the walls push on the walls. Collisions between molecules don't.",
          "neither": "Collisions with the walls do cause the pressure: each one exerts a force on the wall.",
          "between molecules": "Those don't push on the wall. The pressure comes from collisions with the walls.",
          "one another": "When molecules hit one another, neither of them pushes on the wall. The pressure comes from collisions with the walls.",
          "with one another": "When molecules hit one another, neither of them pushes on the wall. The pressure comes from collisions with the walls.",
          "molecules colliding with molecules": "Those don't push on the wall. The pressure comes from collisions with the walls.",
          "collisions between molecules in the container": "Those don't push on the wall, wherever they happen. The pressure comes from molecules hitting the walls.",
          "the ones between molecules near the wall": "Two molecules hitting each other don't push on the wall, even near it. The pressure comes from molecules hitting the walls.",
          "between the molecules in the container": "Those don't push on the wall, wherever they happen. The pressure comes from molecules hitting the walls.",
          "collisions in the container": "Which ones? Only collisions with the walls push on the walls.",
          "collisions inside the container": "Which ones? Only collisions with the walls push on the walls.",
          "elastic collisions": "Say what the molecules collide with: only collisions with the walls cause the pressure.",
          "random collisions": "Say what the molecules collide with: only collisions with the walls cause the pressure.",
          "the fast ones": "Every collision with a wall pushes on it, fast or slow. The pressure comes from collisions with the walls.",
          "fast collisions": "Every collision with a wall pushes on it, fast or slow. The pressure comes from collisions with the walls.",
          "collisions with each other": "When molecules hit each other, neither of them pushes on the wall. The pressure comes from collisions with the walls.",
          "with each other and the walls": "Only the collisions with the walls push on the walls. Collisions between molecules don't add to the pressure.",
          "each other and the walls": "Only the collisions with the walls push on the walls. Collisions between molecules don't add to the pressure.",
          "collisions with each other and the walls": "Only the collisions with the walls push on the walls. Collisions between molecules don't add to the pressure."},
      accept_if=[["wall"], ["walls"], ["sides"], ["side"], ["with", "container"], ["hit", "container"], ["hitting", "container"], ["against", "container"]],
      reject_words=["other", "themselves", "both", "neither", "not", "between", "another", "all"],
      not_with=["S41-01", "S41-02", "S41-04", "S41-06", "S41-08", "S41-09", "S41-10", "S41-11", "S41-12", "S41-16", "S41-19", "S41-22", "S41-23"])

mcq("S41-08", "P5.15", 2, "A gas molecule hits the inside of a wall of a {c} and bounces back. In which direction does it push on the wall?",
    [o("Outwards, away from the gas", True),
     o("No push, as it keeps all its energy", why="Keeping its energy doesn't stop it pushing. Bouncing back is a change of direction, which needs a force: the wall pushes the molecule inwards, so the molecule pushes the wall outwards."),
     o("Along the wall, parallel to it", why="The molecule is turned back by the wall, so it pushes into the wall: outwards, away from the gas."),
     o("Downwards, in the direction of gravity", why="Gravity has almost no effect on a fast gas molecule. It pushes into whichever wall it hits: outwards, away from the gas, so a gas pushes on every wall.")],
    "When a molecule bounces back off a wall, the wall pushes the molecule inwards and the molecule pushes the wall outwards. So a gas pushes outwards on every wall of its container.",
    ["gas pressure", "force"],
    variants=[{"c": "sealed box"}, {"c": "gas cylinder"}, {"c": "sealed bottle"}],
    not_with=["S41-04", "S41-06", "S41-10"])

twotier("S41-09", "P5.15", 3,
        "A sealed tank of air is carried on a spacecraft far out in space, where the air in the tank has no weight.",
        "Does the air exert a pressure on the walls of the tank?",
        [o("Yes, on every wall", True),
         o("No, because the air has no weight", why="Gas pressure doesn't come from the weight of the gas. It comes from molecules hitting the walls, which still happens."),
         o("Yes, but only on one wall", why="With no weight, nothing makes the molecules move one way more than another. They move randomly and hit every wall.")],
        "Why?",
        [o("Its molecules still move randomly and collide with the walls.", True, sup="Yes, on every wall"),
         o("Gas pressure is caused by the weight of the gas pressing down.", why="Gas pressure comes from molecules colliding with the walls. It acts on the top and sides too, so it isn't the weight.", sup="No, because the air has no weight"),
         o("With no weight, the molecules stop moving and float still.", why="Gas molecules move because of their kinetic energy, not because of gravity. They keep moving randomly.", sup="No, because the air has no weight"),
         o("With no weight, the molecules drift together at one wall.", why="Gas molecules move fast and randomly in all directions. Nothing makes them gather at one wall, so they hit every wall.", sup="Yes, but only on one wall")],
        "Gas pressure comes from molecules moving randomly and colliding with the walls, not from the weight of the gas. With no weight, the molecules still move and still hit every wall, so the pressure is still there.",
        ["gas pressure", "random motion"], not_with=["S41-24"])

mcq("S41-10", "P5.15", 2, "Why does a blown-up {c} stay blown up?",
    [o("Air molecules inside keep hitting the rubber, pushing it outwards.", True),
     o("Air molecules inside are packed so tightly that they hold the rubber out.", why="Gas molecules are far apart, with lots of space between them. It is their hits on the inside of the rubber that push it outwards."),
     o("Air molecules inside are larger than those outside, needing more room.", why="Molecules don't change size. The molecules inside push outwards on the rubber as they hit it."),
     o("Air molecules inside stay still, filling the space like a solid.", why="Gas molecules never stay still. They move randomly and keep hitting the rubber, pushing it outwards.")],
    "The air molecules inside move randomly and keep colliding with the inside of the rubber. Each collision pushes the rubber outwards, so the air inside exerts a pressure that keeps it blown up.",
    ["gas pressure", "collisions"],
    variants=[{"c": "party balloon"}, {"c": "rubber dinghy"}, {"c": "rubber glove, sealed at the cuff,"}],
    not_with=["S41-01", "S41-07"])

twotier("S41-11", "P5.15", 2,
        "{who} pumps more air into a {thing}. The volume and the temperature of the air inside stay the same.",
        "What happens to the pressure of the air inside?",
        [o("It increases", True),
         o("It decreases", why="More molecules in the same space means more of them hitting the inside surface each second, so the pressure goes up."),
         o("It stays the same", why="Same temperature means each hit is the same on average, but there are more molecules, so there are more hits each second.")],
        "Why?",
        [o("More molecules hit each part of the surface every second.", True, sup="It increases"),
         o("Each molecule hits the inside surface harder than before.", why="At the same temperature the molecules move at the same speeds on average, so each hit is no harder. There are just more hits.", sup="It increases"),
         o("The molecules are packed closer, so they can't move as freely.", why="Gas molecules are still far apart and move freely. More of them means more hits on the surface each second.", sup="It decreases"),
         o("The temperature is the same, so the pressure can't change.", why="Pressure also depends on how many molecules there are. More molecules means more hits each second.", sup="It stays the same")],
        "Adding air puts more molecules into the same space. More molecules collide with each square metre of the inside surface every second, so the total force on it, and the pressure, increase.",
        ["gas pressure", "collisions"],
        variants=[{"who": "A cyclist", "thing": "bicycle tyre"}, {"who": "A coach", "thing": "football"}, {"who": "A driver", "thing": "car tyre"}, {"who": "A player", "thing": "basketball"}],
        not_with=["S41-15"])

v = []
for F, A in [(1500, "0.015"), (2400, "0.12"), (450, "0.0030"), (6000, "0.050"), (36, "0.00040"), (840, "0.0060"), (180, "0.0012"), (25000, "0.25")]:
    v.append({"F": F, "Fs": _n(F), "A": float(A), "As": A, "answer": r6(F / float(A)), "ans": fa(F / float(A))})
numeric("S41-12", "P5.15", 2, "Gas molecules collide with one face of a sealed box. The area of the face is {As} m². The total force on the face from all the collisions is {Fs} N. Calculate the pressure of the gas on this face.", "Pa", v,
        "The collisions add up to a total force on the face. Newtons ÷ m² gives pascals (N/m²).\np = F ÷ A\np = {Fs} ÷ {As}\np = {ans} Pa",
        ["gas pressure", "force", "area"], wrong_from=["F*A", "A/F", "F/A/1000", "F/A*1000"],
        not_with=["S41-02", "S41-07", "S41-18", "S41-13"])

cols("S41-13", "P5.15", 3, "A sealed {c} of gas has one large face and one small face. Choose one answer in each column.",
     [("The total force from the gas on each face",
       [o("Greater on the large face", True),
        o("Greater on the small face", why="The large face has more area, so more molecules hit it each second. The total force on it is greater."),
        o("The same on both faces", why="The pressure is the same, but the large face has more area, so it is hit by more molecules and the total force is greater.")]),
      ("The pressure of the gas on each face",
       [o("The same on both faces", True),
        o("Greater on the large face", why="The large face gets more force, but it has more area too. Force ÷ area is the same on both faces."),
        o("Greater on the small face", why="Each square metre of each face is hit equally often, because the molecules move randomly. The pressure is the same.")])],
     "Molecules move randomly, so each square metre of wall is hit equally often. The large face gets more hits in total, so a greater force, but force ÷ area, the pressure, is the same on both.",
     ["gas pressure", "force", "area"], variants=[{"c": "box"}, {"c": "tank"}], not_with=["S41-02", "S41-12", "S41-18"])

mcq("S41-14", "P5.15", 2, "What does it mean to say that the molecules in a gas move randomly?",
    [o("Each moves in a direction no one can predict.", True),
     o("Each moves in the same direction as the others.", why="Random motion means the directions are all different and keep changing, not all the same."),
     o("Each vibrates to and fro about one fixed place.", why="That describes the particles in a solid. Gas molecules move freely through the container."),
     o("Each moves round in a circle at a steady speed.", why="Gas molecules move in straight lines between collisions, and change direction unpredictably when they collide.")],
    "Random motion means each molecule moves in an unpredictable direction, changing direction whenever it collides with another molecule or a wall.",
    ["random motion", "molecules"], not_with=["S41-05", "S41-17", "S41-03", "S41-16"])

mcq("S41-15", "P5.15", 3, "Which change would increase the pressure of a gas on the walls of its container, if the temperature stays the same?",
    [o("More hits on each square metre of wall every second", True),
     o("Molecules colliding with each other more often each second", why="Collisions between molecules don't push on the walls. Only collisions with the walls cause the pressure."),
     o("The same number of molecules hitting a larger area of wall each second", why="The same total force on a larger area gives a smaller pressure, not a larger one."),
     o("Molecules moving in fewer directions, so fewer of them hit each wall", why="Ordered motion doesn't add hits on the walls. Pressure goes up when more molecules hit each square metre each second.")],
    "Pressure is the total force on each square metre of wall. More hits on each square metre every second means more force on it, so a greater pressure.",
    ["gas pressure", "collisions"], not_with=["S41-11"])

spot("S41-16", "P5.15", 3, "A student explains why the pressure of a gas is greatest on the base of its container.",
     ["The molecules of the gas move about randomly.", "They collide with the walls and with each other.", "Gravity makes more of the molecules move down than up.",
      "So the base is hit most often, and has the greatest pressure."], 2,
     [o("Moving up is just as likely as moving down or sideways.", True),
      o("Moving up is as likely as moving down, sideways less so.", why="Random motion has no favourite direction: moving sideways is just as likely as moving up or down."),
      o("Gravity pulls on them, so moving down is the most likely.", why="Gravity has almost no effect on fast gas molecules in a container. Their motion is random, so no direction is more likely than another."),
      o("Moving sideways is more likely than moving up or down.", why="Random motion has no favourite direction. Moving sideways is no more likely than moving up or down.")],
     "Gravity has almost no effect on fast gas molecules in a container. Because they move randomly, they are equally likely to move in any direction, so every wall is hit equally often and the pressure is the same on all of them.",
     ["random motion", "gas pressure"], carried=[3], not_with=["S41-03", "S41-07", "S41-14"])

typed("S41-17", "P5.15", 1, "Gas molecules move in all directions at different speeds, and their paths have no pattern. Which word describes this kind of motion?", "One word",
      ["random", "randomly", "random motion", "random movement", "irregular", "haphazard", "chaotic", "unpredictable", "random directions", "random and fast",
       "fast and random", "random in all directions", "random motion in all directions", "erratic"],
      ["fast", "vibrating", "vibration", "vibrate", "brownian", "brownian motion", "straight", "straight lines", "constant", "diffusion", "convection", "kinetic", "linear",
       "circular", "ordered", "uniform", "free", "moving"],
      ["random", "Random", "randon", "randomly", "random motion", "random movement", "irregular", "haphazard", "chaotic", "unpredictable", "random and fast", "randum"],
      ["fast", "vibrating", "brownian", "brownian motion", "straight lines", "constant", "diffusion", "convection", "kinetic", "ordered", "uniform", "not random"],
      "Gas molecules move randomly: each one's direction is unpredictable and changes whenever it collides.",
      ["random motion"],
      rw={"fast": "They do move fast, but the word for no pattern in direction is random.",
          "free": "They do move freely, but the word for no pattern in direction is random.",
          "moving": "Describe the kind of motion: with no pattern in direction, it is random.",
          "vibrating": "Vibrating about fixed positions describes particles in a solid. Gas molecules move randomly.",
          "vibration": "Vibrating about fixed positions describes particles in a solid. Gas molecules move randomly.",
          "vibrate": "Vibrating about fixed positions describes particles in a solid. Gas molecules move randomly.",
          "brownian": "Brownian motion is the jiggling of larger particles, such as smoke, as molecules hit them. The molecules' own motion is described as random.",
          "brownian motion": "Brownian motion is the jiggling of larger particles, such as smoke, as molecules hit them. The molecules' own motion is described as random.",
          "straight": "They move in straight lines between collisions, but their directions have no pattern: random.",
          "straight lines": "They move in straight lines between collisions, but their directions have no pattern: random.",
          "linear": "They move in straight lines between collisions, but their directions have no pattern: random.",
          "constant": "Their speeds and directions keep changing. The word is random.",
          "uniform": "Their speeds and directions keep changing. The word is random.",
          "ordered": "No pattern is the opposite of ordered: random.",
          "circular": "Gas molecules don't move in circles. Their directions have no pattern: random.",
          "diffusion": "Diffusion is the spreading of a gas, which random motion causes. The motion itself is random.",
          "convection": "Convection is a fluid flowing because of differences in density. The molecules' motion is random.",
          "kinetic": "Gas molecules have kinetic energy, but the word for motion with no pattern is random."},
      accept_if=[["random"], ["randomly"], ["irregular"], ["haphazard"], ["chaotic"], ["unpredictable"]],
      reject_words=["not", "vibrate", "vibrating", "brownian", "ordered", "non"],
      not_with=["S41-03", "S41-04", "S41-05", "S41-06", "S41-14", "S41-16", "S41-20", "S41-22", "S41-09"])

typed("S41-18", "P5.15", 2, "Complete the sentence. The pressure of a gas on a wall is the total force from the molecules hitting the wall divided by the ______ of the wall.", "One or two words",
      ["area", "surface area", "its area", "area of the wall", "the area", "area of the surface", "area in m²", "area in m2", "total area", "the area of the surface", "area of its surface"],
      ["volume", "mass", "size", "length", "weight", "time", "density", "height", "width", "thickness", "number of molecules", "temperature", "number of collisions",
       "perimeter", "speed", "surface", "the surface", "its surface"],
      ["area", "Area", "aera", "surface area", "the area", "its area", "area of the wall", "area in m²", "total area", "the surface area"],
      ["volume", "mass", "size", "length", "time", "density", "height", "width", "thickness", "number of molecules", "temperature", "number of collisions", "volume of the container", "surface"],
      "Pressure = force ÷ area. The total force from all the collisions, divided by the area of the wall, gives the gas pressure on it.",
      ["gas pressure", "force", "area"],
      rw={"volume": "Pressure is force ÷ area, not force ÷ volume. The wall is a surface: use its area.",
          "mass": "Pressure is force ÷ area. Mass doesn't come into it.",
          "size": "Say which size: pressure = force ÷ area.",
          "length": "Pressure = force ÷ area: a length alone isn't enough.",
          "width": "Pressure = force ÷ area: a width alone isn't enough.",
          "height": "Pressure = force ÷ area: a height alone isn't enough.",
          "perimeter": "Pressure = force ÷ area, not ÷ perimeter.",
          "thickness": "The wall's thickness doesn't matter. Pressure = force ÷ area.",
          "weight": "Pressure = force ÷ area. The weight of the wall doesn't come into it.",
          "time": "Pressure = force ÷ area. Dividing by time doesn't give a pressure.",
          "density": "Pressure = force ÷ area.",
          "temperature": "Pressure = force ÷ area.",
          "speed": "Pressure = force ÷ area.",
          "number of molecules": "Pressure = force ÷ area. Divide by the area of the wall.",
          "number of collisions": "Pressure = force ÷ area. Divide by the area of the wall.",
          "surface": "Divide by the area of the surface: pressure = force ÷ area.",
          "the surface": "Divide by the area of the surface: pressure = force ÷ area.",
          "its surface": "Divide by the area of the surface: pressure = force ÷ area."},
      accept_if=[["area"]], reject_words=["volume", "not", "mass", "length"],
      not_with=["S41-04", "S41-12", "S41-13", "S41-19", "S41-22", "S41-15"])

mcq("S41-19", "P5.15", 2, "A student writes: 'A gas exerts a pressure because its molecules collide with the walls of the container.' What else should she write to explain the pressure fully?",
    [o("Each collision exerts a force, and force ÷ area is the pressure.", True),
     o("The molecules also hit each other, and these hits add to the pressure.", why="Collisions between molecules don't push on the walls, so they add nothing to the pressure. Link the wall collisions to force, then to pressure."),
     o("The gas has weight, and this presses down on the base of the container.", why="Gas pressure isn't caused by the weight of the gas: it acts on every wall. Link the collisions to force, then to pressure."),
     o("The molecules lose kinetic energy at each hit, and this heats the walls.", why="On average they bounce off without losing energy, and heating doesn't explain pressure. Each collision exerts a force, and force ÷ area is the pressure.")],
    "A full answer links three steps: molecules collide with the walls; each collision exerts a force on the wall; the total force divided by the area is the pressure. Stopping at the collisions loses marks.",
    ["gas pressure", "force", "collisions"], not_with=["S41-01", "S41-02", "S41-04", "S41-07", "S41-18", "S41-22"])

mcq("S41-20", "P5.15", 2, "A small amount of {g} is let into an empty sealed container. Very soon the gas fills the whole container. Why?",
    [o("Its molecules move randomly in every direction, out to the walls.", True),
     o("Its molecules repel each other, pushing every molecule to the walls.", why="Gas molecules don't push each other apart from a distance. They spread out because they move randomly in every direction."),
     o("Its molecules grow larger until they fill up all of the space.", why="Molecules don't change size. The gas spreads out because its molecules move randomly in every direction."),
     o("Its molecules are sucked towards the walls by the empty space.", why="An empty space doesn't pull on anything. The molecules spread out because they move randomly in every direction.")],
    "Gas molecules move fast and randomly in every direction, so they spread through the whole container until they hit its walls.",
    ["random motion", "molecules"], variants=[{"g": "air"}, {"g": "helium"}, {"g": "carbon dioxide"}], not_with=["S41-05", "S41-17"])

multi("S41-21", "P5.15", 2, "Which of these are true for the gas in a sealed container? Choose all that apply.",
      [o("Its molecules exert a force on a wall each time they hit it.", True),
       o("Its pressure acts on every wall of the container.", True),
       o("Its pressure is caused by molecules hitting each other in the container.", why="Collisions between molecules don't push on the walls. The pressure comes from molecules hitting the walls."),
       o("Its molecules are at rest between collisions.", why="Gas molecules are always moving. They travel in straight lines between collisions."),
       o("Its pressure is caused by the weight of the gas pressing down.", why="Gas pressure acts on the top and sides as well as the base, so it isn't the weight of the gas. It comes from molecules hitting the walls.")],
      "Gas molecules move randomly and hit every wall. Each hit exerts a force on the wall, so the gas exerts a pressure on every wall. Collisions between molecules don't cause the pressure.",
      ["gas pressure", "collisions"], not_with=["S41-02", "S41-24", "S41-07"])

spot("S41-22", "P5.15", 2, "A student explains how the air in a car tyre exerts a pressure on the tyre.",
     ["The air molecules in the tyre move about randomly.", "They hit the inside of the tyre and bounce off.", "Each hit exerts a small force on the tyre.",
      "The pressure is the total force multiplied by the area."], 3,
     [o("The pressure is the total force divided by the area.", True),
      o("The pressure is the area divided by the total force.", why="That is upside down. Pressure = force ÷ area."),
      o("The pressure is the number of hits divided by the area.", why="A count of hits isn't a force. Pressure = total force ÷ area."),
      o("The pressure is the number of hits multiplied by the area.", why="Pressure = total force ÷ area: use the force, and divide.")],
     "Pressure = force ÷ area. The total force from all the hits on the inside of the tyre, divided by the area it acts on, is the pressure.",
     ["gas pressure", "force", "area"], not_with=["S41-04", "S41-18", "S41-19", "S41-02", "S41-07", "S41-17"])

mcq("S41-23", "P5.15", 3, "Each gas molecule that hits a wall of a {c} gives it only a tiny push. Why does the gas push on the wall with a steady force?",
    [o("Huge numbers hit each second, so the pushes add up evenly.", True),
     o("All the molecules hit the wall at exactly the same moment.", why="The molecules move randomly, so they don't arrive together. Huge numbers of hits every second add up to a steady force."),
     o("The molecules stick to the wall and keep pressing on it.", why="Gas molecules bounce off the wall. It is the huge number of hits every second that gives a steady force."),
     o("Only one molecule hits at a time, but it pushes very hard.", why="Huge numbers of molecules hit each second, each with a tiny push. Together they give a steady force.")],
    "There are huge numbers of molecules: far more than a million million million hit each square centimetre of wall every second. Their tiny pushes add up to a steady total force, and so a steady pressure.",
    ["gas pressure", "collisions", "force"], variants=[{"c": "gas cylinder"}, {"c": "sealed box"}, {"c": "car tyre"}], not_with=["S41-02"])

mcq("S41-24", "P5.15", 1, "A {c} is filled with gas and sealed. How does the gas pressure on its inside surfaces compare?",
    [o("Equal on the base, the lid and the sides", True),
     o("Greatest on the base, less on the lid and sides", why="Gas pressure isn't the weight of the gas. The molecules move randomly and hit every surface equally often, so the pressure on the base is no greater."),
     o("Greatest on the lid, less on the base and sides", why="Warm gas doesn't gather at the top of a sealed container. The molecules move randomly and hit every surface equally often."),
     o("Least on the sides, more on the base and lid", why="The molecules move randomly in all directions, so they hit the sides as often as the base and the lid.")],
    "The molecules move randomly in all directions, so they hit every inside surface of the container equally often. The gas pressure is the same on all of them.",
    ["gas pressure", "random motion"],
    variants=[{"c": "metal can"}, {"c": "glass jar"}, {"c": "plastic box"}],
    not_with=["S41-09", "S41-03", "S41-16", "S41-13"])

# ---- S41 Spot the error practice ----
spot("S41-61", "P5.15", 2, "A student explains how the gas in a sealed container exerts a pressure.",
     ["Gas molecules are at rest until the gas is heated.", "The molecules hit the walls of the container and bounce off.", "Each hit exerts a force on the wall.",
      "The total force divided by the area of the wall is the pressure."], 0,
     [o("Gas molecules are always in random motion.", True),
      o("Gas molecules all move in the same direction.", why="Gas molecules move randomly, in all directions, at any temperature. That is why they hit every wall."),
      o("Gas molecules keep moving until cooled to 0 °C.", why="0 °C is only the freezing point of water. Gas molecules keep moving far below it, slowing down all the way to absolute zero."),
      o("Gas molecules vibrate about fixed positions.", why="That describes the particles in a solid. Gas molecules move about freely and randomly.")],
     "Gas molecules are always moving randomly. That is why they keep hitting the walls, exerting a force and so a pressure.",
     ["random motion", "gas pressure"], practice=True)

spot("S41-62", "P5.15", 2, "A student explains why a balloon stays blown up.",
     ["The air molecules in the balloon move randomly.", "They hit the inside of the rubber and bounce off.", "Each hit pulls the rubber inwards.",
      "This pressure keeps the balloon blown up."], 2,
     [o("Each hit pushes the rubber outwards.", True),
      o("Each hit pushes the rubber inwards.", why="The molecules are inside, so as they bounce back they push the rubber away from them: outwards."),
      o("Only the fastest hits push the rubber outwards.", why="Every hit pushes on the rubber, not just the fastest ones."),
      o("Only the fastest hits push the rubber inwards.", why="Every hit pushes on the rubber, and the push is outwards, away from the molecules inside.")],
     "A molecule bouncing back off the inside of the rubber pushes the rubber outwards. Huge numbers of these pushes give a pressure that keeps the balloon blown up.",
     ["gas pressure", "force"], practice=True)

spot("S41-63", "P5.15", 3, "A student explains what gas pressure is.",
     ["Molecules in a gas move randomly.", "They collide with the walls and exert forces on them.", "There are many collisions on each square metre of wall every second.",
      "The pressure is the number of collisions each second."], 3,
     [o("The pressure is the total force on each square metre of wall.", True),
      o("The pressure is the total force on the whole wall.", why="That is the force, not the pressure. Pressure is the force on each square metre: force ÷ area."),
      o("The pressure is the number of collisions on each square metre of wall.", why="A count of collisions isn't a force. Pressure is the total force on each square metre."),
      o("The pressure is the number of collisions on the whole wall.", why="A count of collisions isn't a force, and pressure is per square metre: total force ÷ area.")],
     "Pressure = force ÷ area: the total force from the collisions on each square metre of wall. Counting collisions isn't enough; each one exerts a force.",
     ["gas pressure", "force", "area"], practice=True)

spot("S41-64", "P5.15", 2, "A student explains how the gas in a sealed tank pushes on the walls.",
     ["Gas molecules in the tank move randomly at high speed.", "When a molecule hits a wall, it stops and sticks to the wall.", "The wall is pushed outwards by each hit.",
      "The total force divided by the area of the wall is the pressure."], 1,
     [o("When a molecule hits a wall, it bounces back off it.", True),
      o("When a molecule hits a wall, it slides along the wall.", why="A molecule hitting a wall is turned back by it. Bouncing back is what pushes the wall outwards."),
      o("When a molecule hits a wall, it gives the wall all its energy.", why="On average it bounces off with as much energy as it had. If molecules lost all their energy at the walls, the gas would quickly cool and its pressure fall."),
      o("When a molecule hits a wall, it pulls the wall inwards.", why="A molecule bouncing back pushes the wall outwards. It doesn't pull it.")],
     "Gas molecules bounce back off the walls. If they stuck, the molecules would build up on the walls and the gas would soon be gone. Each bounce pushes the wall outwards.",
     ["gas pressure", "collisions"], practice=True)


# =====================================================================
# S42 Absolute zero and the Kelvin scale
# =====================================================================

# ---------------- P5.16 absolute zero ----------------
numeric("S42-01", "P5.16", 1, "What is absolute zero on the Celsius scale?", "°C",
        [{"answer": -273}],
        "Absolute zero is −273 °C (0 K): the lowest possible temperature, where particles have the least possible kinetic energy.",
        ["absolute zero"], wrong_from=["273", "0", "-100"], tol=dict(abs=0.5),
        not_with=["S42-04", "S42-06", "S42-07", "S42-13"])

mcq("S42-02", "P5.16", 1, "What is absolute zero?",
    [o("The temperature at which particles have the least kinetic energy", True),
     o("The temperature at which every substance has turned into a solid", why="Different substances freeze at different temperatures, most of them far above absolute zero. Absolute zero is where the particles have the least possible kinetic energy."),
     o("The temperature at which pure water freezes", why="Water freezes at 0 °C (273 K). Absolute zero is far colder: −273 °C."),
     o("The temperature of empty space, far from any star", why="Space far from stars is very cold, about −270 °C, but still a little above absolute zero. Absolute zero is where the particles have the least possible kinetic energy.")],
    "Absolute zero, −273 °C, is the lowest possible temperature. The particles have the least possible kinetic energy, so nothing can be colder. Thinking it is the temperature at which everything turns solid is a common exam mistake.",
    ["absolute zero", "kinetic energy"], not_with=["S42-06", "S42-07", "S42-03"])

twotier("S42-03", "P5.16", 2, "A scientist says she will cool a gas to −300 °C.",
        "Is this possible?",
        [o("No", True),
         o("Yes", why="No amount of cooling can go below −273 °C. The particles would need less than the least possible kinetic energy."),
         o("Only in space", why="Space is very cold, about −270 °C, but still above absolute zero. Nowhere can be colder than −273 °C.")],
        "Why?",
        [o("At −273 °C the particles already have the least possible kinetic energy.", True, sup="No"),
         o("Temperatures have no lower limit; it just gets harder to remove the energy.", why="There is a lower limit, absolute zero (−273 °C), where the particles have the least possible kinetic energy.", sup="Yes"),
         o("Below −273 °C every substance is a solid, so it can no longer be a gas.", why="Absolute zero isn't about freezing: substances turn solid at many different temperatures. Nothing can be colder than −273 °C because the particles can't have less than the least possible kinetic energy.", sup="No"),
         o("Space is colder than −273 °C, so a gas can be cooled that far out there.", why="Space is very cold, about −270 °C, but still above absolute zero. Nothing can be colder than −273 °C.", sup="Only in space")],
        "−273 °C is absolute zero. There the particles have the least possible kinetic energy; they can't lose any more, so nothing can be colder. A kinetic energy below that would be impossible.",
        ["absolute zero", "kinetic energy"], not_with=["S42-01", "S42-06", "S42-07", "S42-09"])

cols("S42-04", "P5.16", 3,
     "A student measures the pressure of a fixed volume of gas at several temperatures between 0 °C and 100 °C. She plots pressure against temperature in °C and gets a straight line. She then extends the line back to lower temperatures until it reaches the temperature axis. Choose one answer in each column.",
     [("Where the extended line meets the temperature axis",
       [o("At about −273 °C", True),
        o("At 0 °C", why="At 0 °C the gas still has a large pressure; the line only meets the axis much further back, at about −273 °C."),
        o("At about −100 °C", why="The line has to be extended much further than that: it meets the temperature axis at about −273 °C.")]),
      ("What the gas pressure would be at that temperature",
       [o("Zero", True),
        o("Atmospheric pressure", why="Where the line meets the temperature axis, the pressure axis reads zero."),
        o("Its greatest value", why="Pressure falls as the gas cools, so it is least, zero, where the line meets the temperature axis.")])],
     "Extending the pressure-temperature line back to zero pressure meets the temperature axis at about −273 °C. That is absolute zero: the molecules would have the least possible kinetic energy, so they would exert no pressure.",
     ["absolute zero", "extrapolate", "pressure"], not_with=["S42-01", "S42-05", "S42-06", "S42-13"])

typed("S42-05", "P5.16", 2, "In theory, what would the pressure of a gas be at absolute zero?", "A word or a value",
      ["zero", "0", "0 Pa", "0 kPa", "nothing", "none", "no pressure", "zero pressure", "it would be zero", "nil", "0 pascals", "zero pascals", "0 N/m²", "0 N/m2",
       "there would be no pressure", "it would have no pressure", "it would be 0"],
      ["-273", "maximum", "very high", "infinite", "100 kPa", "atmospheric pressure", "atmospheric", "negative", "273", "very low", "low", "the same", "high", "minimum",
       "0 K", "zero K", "zero kelvin", "0 kelvin", "-273 °C", "0 °C", "zero degrees", "no change", "no change in pressure", "nothing changes", "it stays the same", "unchanged"],
      ["zero", "Zero", "0", "0 Pa", "nothing", "no pressure", "zero pressure", "it would be zero", "it would be 0", "pressure would be zero", "there would be no pressure", "zeroo", "pressure would be 0", "0 pascals",
       "the pressure would be 0 Pa", "zero pascals", "it would have zero pressure"],
      ["-273", "maximum", "very high", "infinite", "100 kPa", "atmospheric pressure", "negative", "273", "very low", "not zero", "the same", "high",
       "0 K", "zero kelvin", "no change in pressure", "nothing changes", "no change", "zero K", "0 kelvin", "the pressure would not change", "nothing would change",
       "0 °C", "0 degrees C", "zero degrees celsius"],
      "Extending a pressure-temperature graph back to zero pressure gives −273 °C. At absolute zero the molecules would have the least possible kinetic energy, so in theory they would exert no pressure.",
      ["absolute zero", "pressure"],
      rw={"-273": "−273 °C is the temperature of absolute zero. The question asks for the pressure there: zero.",
          "273": "The question asks for the pressure at absolute zero, not a temperature. In theory it is zero.",
          "maximum": "Pressure falls as a gas cools. At absolute zero it would be zero.",
          "very high": "Pressure falls as a gas cools. At absolute zero it would be zero.",
          "high": "Pressure falls as a gas cools. At absolute zero it would be zero.",
          "infinite": "Pressure falls as a gas cools. At absolute zero it would be zero.",
          "100 kPa": "That is about atmospheric pressure. A gas's pressure falls as it cools, to zero at absolute zero.",
          "atmospheric pressure": "A gas's pressure falls as it cools, to zero at absolute zero.",
          "atmospheric": "A gas's pressure falls as it cools, to zero at absolute zero.",
          "negative": "A pressure can't be negative. At absolute zero it would be zero.",
          "very low": "Say how low: in theory it falls all the way to zero.",
          "low": "Say how low: in theory it falls all the way to zero.",
          "minimum": "Give the value: in theory the pressure would be zero.",
          "the same": "A gas's pressure falls as it cools, to zero at absolute zero.",
          "0 K": "That is the temperature of absolute zero. The question asks for the pressure there: zero.",
          "zero kelvin": "That is the temperature of absolute zero. The question asks for the pressure there: zero.",
          "zero K": "That is the temperature of absolute zero. The question asks for the pressure there: zero.",
          "0 °C": "0 °C is a temperature, and absolute zero is −273 °C, not 0 °C. The question asks for the pressure at absolute zero: zero.",
          "zero degrees": "That is a temperature. The question asks for the pressure at absolute zero: zero.",
          "0 kelvin": "That is the temperature of absolute zero. The question asks for the pressure there: zero.",
          "-273 °C": "That is the temperature of absolute zero. The question asks for the pressure there: zero.",
          "no change": "A gas's pressure falls as it cools, all the way to zero at absolute zero.",
          "no change in pressure": "A gas's pressure falls as it cools, all the way to zero at absolute zero.",
          "nothing changes": "A gas's pressure falls as it cools, all the way to zero at absolute zero.",
          "it stays the same": "A gas's pressure falls as it cools, all the way to zero at absolute zero.",
          "unchanged": "A gas's pressure falls as it cools, all the way to zero at absolute zero."},
      accept_if=[["zero"], ["nothing"], ["no", "pressure"], ["none"], ["0"]],
      reject_words=["not", "negative", "minus", "never", "change", "changes", "changed", "kelvin", "k", "same", "°c", "c", "degrees", "celsius"],
      not_with=["S42-04"])

multi("S42-06", "P5.16", 2, "Which of these are true for absolute zero? Choose all that apply.",
      [o("It is −273 °C.", True),
       o("It is 0 K.", True),
       o("Nothing can be colder.", True),
       o("It is 273 K.", why="273 K is 0 °C, the freezing point of water. Absolute zero is 0 K."),
       o("Water freezes there.", why="Water freezes at 0 °C (273 K), far above absolute zero."),
       o("Particles move fastest there.", why="It is the other way round: at absolute zero the particles have the least possible kinetic energy.")],
      "Absolute zero is −273 °C, which is 0 K. The particles have the least possible kinetic energy, so nothing can be colder.",
      ["absolute zero", "kelvin"], not_with=["S42-01", "S42-02", "S42-04", "S42-13", "S42-07"])

spot("S42-07", "P5.16", 2, "A student explains what absolute zero is.",
     ["As a gas is cooled, its particles move more slowly.", "So they have less kinetic energy.", "At −273 °C the particles move as fast as they can.",
      "No temperature can be lower than this: it is absolute zero."], 2,
     [o("At −273 °C the particles have the least kinetic energy possible.", True),
      o("At 0 °C the particles have the least kinetic energy possible.", why="0 °C is the freezing point of water. Particles still have plenty of kinetic energy there; the least possible is at −273 °C."),
      o("At −273 °C the particles have all turned into a solid.", why="Absolute zero isn't defined by freezing: different substances freeze at different temperatures. It is where the particles have the least kinetic energy possible."),
      o("At 0 °C the particles have all turned into a solid.", why="0 °C is where water freezes, but other substances freeze at other temperatures. Absolute zero is −273 °C, where particles have the least kinetic energy possible.")],
     "Cooling a gas slows its particles down. At −273 °C, absolute zero, they have the least kinetic energy possible, so nothing can be colder.",
     ["absolute zero", "kinetic energy"], not_with=["S42-01", "S42-02", "S42-06"])

mcq("S42-08", "P5.16", 1, "A gas is cooled towards absolute zero. What happens to its molecules?",
    [o("They move more and more slowly.", True),
     o("They stop moving once they reach 0 °C.", why="0 °C is only the freezing point of water. Gas molecules keep moving well below 0 °C, slowing down all the way to absolute zero."),
     o("They get smaller and smaller.", why="Molecules don't change size when cooled. They move more slowly."),
     o("They break up into atoms.", why="Cooling doesn't break molecules apart. They just move more slowly.")],
    "Cooling a gas lowers the kinetic energy of its molecules, so they move more slowly. At absolute zero they have the least possible kinetic energy.",
    ["absolute zero", "kinetic energy"], not_with=["S42-07"])

mcq("S42-09", "P5.16", 2, "Which of these temperatures is impossible?",
    [o("{imp}", True),
     o("{a}", why="{a} is {aw}, which is above absolute zero, so it is possible."),
     o("{b}", why="{b} is {bw}, which is above absolute zero, so it is possible."),
     o("{c}", why="{c} is {cw}, which is above absolute zero, so it is possible.")],
    "Nothing can be colder than absolute zero, −273 °C or 0 K. {imp} is {iw}, so it is impossible.",
    ["absolute zero"],
    variants=[{"imp": "−5 K", "iw": "below 0 K", "a": "−270 °C", "aw": "3 K", "b": "8 K", "bw": "−265 °C", "c": "−200 °C", "cw": "73 K"},
              {"imp": "−280 °C", "iw": "7 degrees below −273 °C", "a": "−260 °C", "aw": "13 K", "b": "2 K", "bw": "−271 °C", "c": "−150 °C", "cw": "123 K"},
              {"imp": "−20 K", "iw": "below 0 K", "a": "−250 °C", "aw": "23 K", "b": "10 K", "bw": "−263 °C", "c": "−100 °C", "cw": "173 K"},
              {"imp": "−10 K", "iw": "below 0 K", "a": "−260 °C", "aw": "13 K", "b": "250 K", "bw": "−23 °C", "c": "−73 °C", "cw": "200 K"}],
    not_with=["S42-03"])

# ---------------- P5.17 the Kelvin scale ----------------
v = []
for txt, x, b in [("Room temperature is 20 °C.", 20, 0), ("Normal body temperature is 37 °C.", 37, 0), ("Water boils at 100 °C at normal atmospheric pressure.", 100, 0),
                  ("A cup of tea is at 80 °C.", 80, 0), ("An oven is set to 220 °C.", 220, 0), ("The sand on a hot beach is at 45 °C.", 45, 0),
                  ("A gas in a sealed flask is at 300 K.", 300, 1), ("The air in a room is at 295 K.", 295, 1), ("Cooking oil in a pan is at 450 K.", 450, 1),
                  ("Water in a kettle is at 360 K.", 360, 1), ("A gas in a cylinder is at 400 K.", 400, 1), ("The water in a bath is at 313 K.", 313, 1),
                  ("Liquid nitrogen boils at about −196 °C.", -196, 2), ("A freezer is kept at −18 °C.", -18, 2), ("Solid carbon dioxide turns into a gas at about −78 °C.", -78, 2),
                  ("Liquid oxygen boils at about 90 K.", 90, 2), ("Liquid helium boils at about 4 K.", 4, 2), ("A gas is cooled to 200 K.", 200, 2)]:
    toK = txt.rstrip(".").endswith("°C") or "°C at" in txt
    v.append({"txt": txt, "x": x, "q": "What is this temperature in kelvin?" if toK else "What is this temperature in °C?", "u": "K" if toK else "°C",
              "answer": x + 273 if toK else x - 273, "_b": b, "xs": _n(x), "op": "+" if toK else "−", "ans": _n(x + 273 if toK else x - 273)})
numeric("S42-10", "P5.17", 1, "{txt} {q}", "{u}", v,
        "Temperature in K = temperature in °C + 273\nTemperature in °C = temperature in K − 273\nA kelvin temperature is never negative.",
        ["kelvin", "Celsius"], wrong_from=["x-273", "x+273", "x", "273-x", "-(x+273)"], tol=dict(abs=0.5), not_with=["S42-13", "S42-21"])
_split_by("S42-10", notes=("°C to K", "K to °C", "below 0 °C"), levels=(1, 1, 2))
_set("S42-10a", feedback="Temperature in K = temperature in °C + 273. Subtracting 273 instead of adding is the most common mistake: a kelvin temperature is never negative.\n"
                         "T = {xs} + 273\nT = {ans} K")
_set("S42-10b", feedback="Temperature in °C = temperature in K − 273.\nT = {xs} − 273\nT = {ans} °C")
_set("S42-10c", feedback="Temperature in K = temperature in °C + 273, and temperature in °C = temperature in K − 273. A kelvin temperature is never negative.\n"
                         "T = {xs} {op} 273\nT = {ans} {u}")

v = []
for th, t1, t2 in [("Water in a kettle", 20, 80), ("A block of metal", 15, 45), ("A gas", -10, 30), ("A pan of water", 25, 100), ("The air in a greenhouse", -20, 5), ("A cup of milk", 18, 62)]:
    v.append({"th": th, "t1": t1, "t2": t2, "s1": _n(t1), "s2": _n(t2), "answer": t2 - t1, "s1b": _n(t1) if t1 >= 0 else "(%s)" % _n(t1), "ans": _n(t2 - t1)})
numeric("S42-11", "P5.17", 3, "{th} warms from {s1} °C to {s2} °C. By how many kelvin does its temperature rise?", "K", v,
        "One kelvin is the same size as one degree Celsius, so a rise in °C is the same number of kelvin. Converting both temperatures to kelvin and subtracting gives the same answer.\n"
        "ΔT = {s2} − {s1b}\nΔT = {ans} K",
        ["kelvin", "temperature change"], wrong_from=["t2-t1+273", "t2+273", "t2-t1-273", "t2+t1", "t2", "(t2+273)/(t1+273)"],
        not_with=["S42-13", "S42-15"])

v = []
for x in [27, -73, 127, 77, -123, 7]:
    v.append({"x": x, "xs": _n(x), "answer": 2 * x + 273, "k1": _n(x + 273), "k2": _n(2 * (x + 273)), "ans": _n(2 * x + 273)})
numeric("S42-12", "P5.17", 3, "A gas is at {xs} °C. It is heated until its temperature in kelvin has doubled. What is its new temperature in °C?", "°C", v,
        "Change to kelvin first (+ 273), double that, then change back to °C (− 273). Doubling the Celsius value is a different, wrong answer.\n"
        "T = {xs} + 273\nT = {k1} K\nT = 2 × {k1}\nT = {k2} K\nT = {k2} − 273\nT = {ans} °C",
        ["kelvin", "Celsius"], wrong_from=["2*x", "2*(x+273)", "x+273", "2*x+546", "2*x-273"], tol=dict(abs=0.5), not_with=["S42-15"])

cols("S42-13", "P5.17", 1, "Write each temperature in kelvin. Choose one answer in each column.",
     [("0 °C", [o("273 K", True),
                o("373 K", why="373 K is 100 °C. Add 273 to 0 °C: 273 K."),
                o("0 K", why="0 K is absolute zero, −273 °C. 0 °C is 0 + 273 = 273 K.")]),
      ("100 °C", [o("373 K", True),
                  o("273 K", why="273 K is 0 °C. Add 273 to 100 °C: 373 K."),
                  o("0 K", why="0 K is absolute zero. 100 °C is 100 + 273 = 373 K.")]),
      ("−273 °C", [o("0 K", True),
                   o("273 K", why="273 K is 0 °C. −273 + 273 = 0 K, absolute zero."),
                   o("373 K", why="373 K is 100 °C. −273 + 273 = 0 K.")])],
     "Temperature in K = temperature in °C + 273\n0 °C = 273 K\n100 °C = 373 K\n−273 °C = 0 K\nThat is absolute zero.",
     ["kelvin", "Celsius", "absolute zero"], not_with=["S42-01", "S42-04", "S42-06", "S42-11"])

mcq("S42-14", "P5.17", 2, "Which of these temperatures is the {hl}?",
    [o("{k}", True),
     o("{d1}", why="{d1w}"),
     o("{d2}", why="{d2w}"),
     o("{d3}", why="{d3w}")],
    "Change them all to one scale before comparing (K = °C + 273). {kw}",
    ["kelvin", "Celsius"],
    variants=[{"hl": "highest", "k": "30 °C", "d1": "300 K", "d2": "290 K", "d3": "20 °C", "d1w": "300 K is 27 °C, lower than 30 °C.", "d2w": "290 K is 17 °C, lower than 30 °C.",
               "d3w": "20 °C is lower than 30 °C (303 K).", "kw": "30 °C is 303 K, the highest."},
              {"hl": "lowest", "k": "290 K", "d1": "20 °C", "d2": "300 K", "d3": "25 °C", "d1w": "20 °C is 293 K, higher than 290 K.", "d2w": "300 K is higher than 290 K (17 °C).",
               "d3w": "25 °C is 298 K, higher than 290 K.", "kw": "290 K is 17 °C, the lowest."},
              {"hl": "highest", "k": "−10 °C", "d1": "250 K", "d2": "−30 °C", "d3": "260 K", "d1w": "250 K is −23 °C, lower than −10 °C.", "d2w": "−30 °C is lower than −10 °C.",
               "d3w": "260 K is −13 °C, lower than −10 °C.", "kw": "−10 °C is 263 K, the highest."},
              {"hl": "lowest", "k": "380 K", "d1": "110 °C", "d2": "390 K", "d3": "120 °C", "d1w": "110 °C is 383 K, higher than 380 K.", "d2w": "390 K is higher than 380 K (107 °C).",
               "d3w": "120 °C is 393 K, higher than 380 K.", "kw": "380 K is 107 °C, the lowest."}])

twotier("S42-15", "P5.17", 3, "A gas is heated from 20 °C to 40 °C. Its Celsius temperature has doubled.",
        "Has its kelvin temperature doubled?",
        [o("No", True),
         o("Yes", why="20 °C is 293 K and 40 °C is 313 K. 313 K is nowhere near double 293 K."),
         o("It has more than doubled", why="20 °C is 293 K and 40 °C is 313 K: only a small increase.")],
        "Why?",
        [o("It rises from 293 K to 313 K, far less than double.", True, sup="No"),
         o("Doubling a Celsius temperature always doubles it in kelvin.", why="Kelvin values are the Celsius values plus 273, so doubling one doesn't double the other.", sup="Yes"),
         o("It rose by 20 degrees, the same as its starting value of 20 °C.", why="On the Kelvin scale the starting value is 293 K, and a rise of 20 K on 293 K is small.", sup="Yes"),
         o("Each degree Celsius is worth 273 K, so 20 more degrees adds 5460 K.", why="One degree Celsius is the same size as one kelvin. A rise of 20 °C is a rise of 20 K.", sup="It has more than doubled")],
        "Change to kelvin.\n20 °C = 293 K\n40 °C = 313 K\nThe kelvin temperature has gone up by only 20 K, far less than double. Doubling a Celsius temperature doesn't double the kelvin temperature.",
        ["kelvin", "Celsius"], not_with=["S42-12", "S42-11"])

multi("S42-16", "P5.17", 2, "Which of these pairs are the same temperature? Choose all that apply.",
      [o("57 °C and 330 K", True),
       o("−23 °C and 250 K", True),
       o("227 °C and 500 K", True),
       o("−40 °C and 313 K", why="313 K is +40 °C. −40 °C is −40 + 273 = 233 K."),
       o("390 K and 663 °C", why="That adds 273 to a kelvin value. 390 K is 390 − 273 = 117 °C."),
       o("60 °C and 213 K", why="That subtracts 273 from a Celsius value. 60 °C is 60 + 273 = 333 K.")],
      "Temperature in K = temperature in °C + 273\nTemperature in °C = temperature in K − 273\nCheck each pair by converting one side.",
      ["kelvin", "Celsius"])

spot("S42-17", "P5.17", 2, "A student converts 25 °C to kelvin.",
     ["Temperature in K = temperature in °C − 273", "= 25 − 273", "= −248 K"], 0,
     [o("Temperature in K = temperature in °C + 273", True),
      o("Temperature in K = 273 − temperature in °C", why="That gives 273 − 25, which is 248 K, below 0 °C. Add 273: 25 + 273 = 298 K."),
      o("Temperature in °C = temperature in K + 273", why="That is a rule for changing K to °C, and even then you subtract 273. To change °C to K, add 273."),
      o("Temperature in °C = 273 − temperature in K", why="That gives a Celsius temperature, and subtracting from 273 isn't the rule either way. To change °C to K, add 273: 25 + 273 = 298 K.")],
     "To change °C to kelvin, add 273: 25 + 273 = 298 K. A negative kelvin temperature is impossible, so −248 K should have looked wrong. Subtracting 273 instead of adding is the most common mistake.",
     ["kelvin", "Celsius"], carried=[1, 2], not_with=["S42-20", "S42-63"])

spot("S42-18", "P5.17", 2, "A student converts 80 K to °C.",
     ["Temperature in °C = temperature in K − 273", "= 80 − 273", "= 193 °C"], 2,
     [o("= −193 °C", True),
      o("= −193 K", why="The answer is in °C, not kelvin. A kelvin temperature can never be negative."),
      o("= 193 K", why="80 − 273 is negative, and the answer is in °C: −193 °C."),
      o("= 353 °C", why="That adds 273. The line above says 80 − 273, which is −193.")],
     "80 − 273 = −193, so 80 K is −193 °C. A gas at 80 K is far colder than 0 °C, so a positive Celsius answer should look wrong.",
     ["kelvin", "Celsius"], not_with=["S42-20"])

mcq("S42-19", "P5.17", 2, "Why are there no negative temperatures on the Kelvin scale?",
    [o("Its zero is absolute zero, the lowest temperature possible.", True),
     o("Its zero is where water freezes, and water can't be colder than that.", why="0 K isn't where water freezes; that is 273 K (0 °C). Ice can be much colder than 0 °C."),
     o("Its zero is the temperature at which all gases turn to liquid.", why="Gases turn to liquid at many different temperatures, all above 0 K. 0 K is absolute zero, the lowest temperature possible, so no kelvin temperature is negative."),
     o("Its degrees are larger than Celsius degrees, so values stay positive.", why="One kelvin is the same size as one degree Celsius. The scale is positive because it starts at absolute zero.")],
    "The Kelvin scale starts at absolute zero (0 K = −273 °C). Nothing can be colder, so no kelvin temperature is negative.",
    ["kelvin", "absolute zero"], not_with=["S42-06", "S42-07"])

cols("S42-20", "P5.17", 1, "How do you convert between the two temperature scales? Choose one answer in each column.",
     [("To change °C to K", [o("Add 273", True),
                              o("Subtract 273", why="Kelvin values are bigger than Celsius values (0 °C = 273 K), so add 273."),
                              o("Multiply by 273", why="The scales differ by 273, so add or subtract it. To go from °C to K, add 273.")]),
      ("To change K to °C", [o("Subtract 273", True),
                              o("Add 273", why="Celsius values are smaller than kelvin values (273 K = 0 °C), so subtract 273."),
                              o("Multiply by 273", why="The scales differ by 273, so add or subtract it. To go from K to °C, subtract 273.")])],
     "Temperature in K = temperature in °C + 273\nTemperature in °C = temperature in K − 273\nOne kelvin is the same size as one degree Celsius.",
     ["kelvin", "Celsius"], not_with=["S42-17", "S42-18"])

mcq("S42-21", "P5.17", 3, "Liquid nitrogen boils at 77 K. Liquid oxygen boils at −183 °C. Which boils at the lower temperature, and by how much?",
    [o("Nitrogen, by 13 K", True),
     o("Oxygen, by 13 K", why="−183 °C is 90 K, which is higher than 77 K. So nitrogen boils at the lower temperature."),
     o("Nitrogen, by 260 K", why="Nitrogen is right, but 260 compares numbers on two different scales. −183 °C = 90 K, and 90 − 77 gives 13 K."),
     o("Oxygen, by 260 K", why="That compares −183 with 77 as if they were on the same scale. −183 °C = 90 K, which is higher than 77 K.")],
    "Put both on one scale.\nTemperature in K = temperature in °C + 273\n= −183 + 273\n= 90 K\n77 K is lower than 90 K by 13 K, so nitrogen boils at the lower temperature.",
    ["kelvin", "Celsius"], not_with=["S42-10", "S42-16"])

# ---- S42 Spot the error practice ----
spot("S42-61", "P5.17", 2, "A student converts −40 °C to kelvin.",
     ["Temperature in K = temperature in °C + 273", "= 40 + 273", "= 313 K"], 1,
     [o("= −40 + 273", True),
      o("= −40 − 273", why="The minus sign belongs to the temperature, and you still add 273: −40 + 273 = 233 K."),
      o("= 40 − 273", why="That gives −233, a negative kelvin value, which is impossible. Substitute −40 and add 273."),
      o("= −(40 + 273)", why="That gives −313 K, which is impossible. Substitute −40 and add 273.")],
     "The temperature is −40 °C, so substitute −40: −40 + 273 = 233 K. Dropping the minus sign gives 313 K, which is +40 °C.",
     ["kelvin", "Celsius"], carried=[2], practice=True)

spot("S42-62", "P5.17", 3, "Water is heated from 15 °C to 65 °C. A student works out the rise in temperature in kelvin.",
     ["Rise in temperature = 65 − 15", "= 50 °C", "A rise of 1 °C is a rise of 273 K", "So the rise = 50 × 273", "= 13 650 K"], 2,
     [o("A rise of 50 °C is a rise of 50 K", True),
      o("A rise of 50 °C is a rise of 323 K", why="That adds 273 to a change in temperature. 273 is added only when converting a temperature. One kelvin is the same size as one degree Celsius, so a rise of 50 °C is a rise of 50 K."),
      o("A rise of 50 °C is a rise of 338 K", why="338 K is the final temperature, 65 °C, not the rise. One kelvin is the same size as one degree Celsius, so a rise of 50 °C is a rise of 50 K."),
      o("A rise of 1 °C is a rise of 274 K", why="274 K is the temperature 1 °C, not the size of a 1 °C rise. One degree Celsius is the same size as one kelvin.")],
     "One kelvin is the same size as one degree Celsius, so a rise of 50 °C is a rise of 50 K. The 273 is only added when converting a temperature, not a change in temperature.",
     ["kelvin", "temperature change"], carried=[3, 4], practice=True)

spot("S42-63", "P5.17", 2, "A student converts 250 K to °C.",
     ["Temperature in °C = temperature in K + 273", "= 250 + 273", "= 523 °C"], 0,
     [o("Temperature in °C = temperature in K − 273", True),
      o("Temperature in °C = 273 − temperature in K", why="That gives 273 − 250 = +23 °C, but 250 K is below 0 °C (273 K). Subtract 273 from the kelvin value."),
      o("Temperature in K = temperature in °C − 273", why="That rule is the wrong way round: it would make kelvin values smaller than Celsius ones. To change K to °C, subtract 273: 250 − 273 = −23 °C."),
      o("Temperature in K = 273 − temperature in °C", why="That isn't the rule either way, and it gives a kelvin value when you need °C. To change K to °C, subtract 273: 250 − 273 = −23 °C.")],
     "To change kelvin to °C, subtract 273: 250 − 273 = −23 °C. 250 K is below 273 K, so it must be below 0 °C.",
     ["kelvin", "Celsius"], carried=[1, 2], practice=True, not_with=["S42-17"])

spot("S42-64", "P5.16", 2, "A student writes about absolute zero.",
     ["Absolute zero is −273 °C.", "It is the temperature at which water freezes.", "At this temperature the particles have the least kinetic energy possible.",
      "So it is the lowest temperature there can be."], 1,
     [o("It is 0 K on the Kelvin scale.", True),
      o("It is 273 K, which is 0 °C.", why="273 K is 0 °C, where water freezes. Absolute zero is 0 K, which is −273 °C."),
      o("It is the temperature at which all gases freeze.", why="Different substances freeze at different temperatures, mostly well above absolute zero."),
      o("It is the temperature at which air turns liquid.", why="Air turns liquid at around −190 °C, well above absolute zero.")],
     "Water freezes at 0 °C (273 K), far above absolute zero. Absolute zero is −273 °C, or 0 K: the particles have the least kinetic energy possible.",
     ["absolute zero", "kelvin"], practice=True)
