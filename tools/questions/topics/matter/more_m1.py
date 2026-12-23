# More Star check families for S37 Density (P5.3), S38 Measuring density (P5.4), S40 Pressure in liquids and gases (P5.6, P5.7)
# and S41 Gas molecules and pressure (P5.15), so that a 10-question first check and two 5-question reviews never repeat a family.
# Original questions. Wrong options come from the examiner reports (/tmp/inputs/t5/misconceptions.md): wrong rearrangement; unit
# not matching the number; g/kg and cm³/m³ conversions; accuracy and precision confused; 'scale' readings and zeroing; the density
# bottle method; kPa added to Pa; forgetting atmospheric pressure, or forgetting to take it away; leaving out g; the 'hole lets out
# air pressure' idea; molecules hitting each other rather than the walls; 'hit the walls less' without 'each second'.
# Equations are never recalled (students have the equation sheet): items test choosing, rearranging and using them.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md. On Earth g = 10 N/kg is stated.
import sys as _sys

_PART = "--only" in _sys.argv   # part build: links to families in other files can't be checked, so leave them out


def r6(x):
    return round(x, 6)


def _mine(i):
    s, n = i.split("-")
    n = int(n.rstrip("abc"))
    return (s == "S37" and n >= 22) or (s == "S38" and n >= 24) or (s == "S40" and n >= 23) or (s == "S41" and n >= 25)


def NW(*ids):
    """not_with list; in a part build only the links to this file's own families are kept."""
    return [i for i in ids if _mine(i) or not _PART]


def _split_by(item_id, notes, levels=(1, 2, 3)):
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].startswith(item_id):
            for v in it["variants"]:
                v.pop("_b", None)


def _set(item_id, **kw):
    for it in items:
        if it["id"] == item_id:
            it.update(kw)


def sp(n):
    """Number as printed: a space every three digits from 10 000 up."""
    s = ("%.10f" % n).rstrip("0").rstrip(".")
    whole, _, dec = s.partition(".")
    if len(whole) > 4:
        whole = "{:,}".format(int(whole)).replace(",", " ")
    return whole + ("." + dec if dec else "")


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
# S37 Density (P5.3)
# =====================================================================

v = []
for x, y, ymax, ystep in [(50, 100, 120, 20), (50, 40, 50, 10), (40, 120, 140, 20), (50, 60, 80, 20), (50, 90, 100, 10), (40, 100, 100, 20)]:
    v.append({"x": x, "y": y, "ymax": ymax, "ystep": ystep, "answer": r6(y / x), "ans": fa(y / x)})
numeric("S37-22", "P5.3", 2, "A student measures the mass and the volume of several different-sized pieces of one material. "
        "The graph shows her results. Calculate the density of the material.", "g/cm³", v,
        "Read any point on the line exactly, for example its end: {y} g at {x} cm³. Mass ÷ volume is the gradient of the line, and it is the same for every piece of the material.\n"
        "ρ = m ÷ V\nρ = {y} ÷ {x}\nρ = {ans} g/cm³",
        ["density", "gradient"], wrong_from=["x/y", "y", "x*y", "y/x*1000", "y/x/1000"],
        graph=dict(kind="line", xlabel="volume in cm³", ylabel="mass in g", xmax=50, xstep=10, ymax="{ymax}", ystep="{ystep}",
                   lines=[dict(pts=[[0, 0], ["{x}", "{y}"]])]))

cols("S37-23", "P5.3", 2,
     "A plastic bottle filled to the top with water is put in a freezer. When the water freezes, the ice splits the bottle open because it takes up more space than the water did. "
     "How do the mass and the density of the ice compare with the water? Choose one answer in each column.",
     [("Mass of the ice",
       [o("The same", True),
        o("Greater", why="Freezing adds no water: the same particles are there, just arranged differently, so the mass is the same."),
        o("Smaller", why="No water escapes from the bottle as it freezes, so the mass of the ice is the same as the mass of the water.")]),
      ("Density of the ice",
       [o("Smaller", True),
        o("Greater", why="Being solid doesn't make it denser here. The same mass takes up more volume, so mass ÷ volume is smaller."),
        o("The same", why="The mass is the same but the volume is bigger, so mass ÷ volume is smaller.")])],
     "Freezing doesn't change the mass. The ice takes up more volume, so its density (mass ÷ volume) is less than the water's. That is why ice floats on water.",
     ["density", "mass", "volume"])

v = []
for mat, a, m, b in [("aluminium", 2, "21.6", 4), ("copper", 2, "71.2", 3), ("oak", 5, "87.5", 10), ("iron", 2, "63.2", 6), ("glass", 2, "20", 3), ("wax", 4, "57.6", 2)]:
    v.append({"mat": mat, "a": a, "m": m, "mn": float(m), "b": b, "answer": r6(float(m) * (b / a) ** 3),
              "va": str(a ** 3), "vb": str(b ** 3), "rho": fa(float(m) / a ** 3), "ans": fa(float(m) * (b / a) ** 3)})
numeric("S37-24", "P5.3", 3, "A solid cube of {mat} with sides {a} cm long has a mass of {m} g. A second solid cube of {mat} has sides {b} cm long. Calculate the mass of the second cube.", "g", v,
        "Both cubes are made of {mat}, so they have the same density. Find it from the first cube.\n"
        "V = {a} × {a} × {a}\nV = {va} cm³\nρ = m ÷ V\nρ = {m} ÷ {va}\nρ = {rho} g/cm³\n"
        "Then use it for the second cube.\nV = {b} × {b} × {b}\nV = {vb} cm³\nρ = m ÷ V\n{rho} = m ÷ {vb}\nm = {rho} × {vb}\nm = {ans} g",
        ["density", "volume"], wrong_from=["mn*b/a", "mn*(b/a)**2", "mn", "mn*(a/b)**3", "mn/a**3", "mn*b**3"])

v = []
for l, w, m in [(30, 20, "3.24"), (40, 30, "4.86"), (25, 20, "2.70"), (60, 30, "7.29"), (20, 15, "2.43"), (50, 20, "4.05")]:
    v.append({"l": l, "w": w, "m": m, "mn": float(m), "answer": r6(float(m) / 2.7 / (l * w)),
              "vol": fa(float(m) / 2.7), "lw": str(l * w), "ans": fa(float(m) / 2.7 / (l * w))})
numeric("S37-25", "P5.3", 3, "A rectangle of aluminium foil measures {l} cm × {w} cm. Its mass is {m} g. The density of aluminium is 2.7 g/cm³. "
        "Calculate the thickness of the foil in cm.", "cm", v,
        "First find the volume of the foil.\nρ = m ÷ V\n2.7 = {m} ÷ V\nV = {m} ÷ 2.7\nV = {vol} cm³\n"
        "The foil is a very thin box, so its volume = length × width × thickness.\n{vol} = {l} × {w} × t\n{vol} = {lw} × t\nt = {vol} ÷ {lw}\nt = {ans} cm",
        ["density", "volume"], wrong_from=["mn/2.7", "mn*2.7/(l*w)", "mn/2.7/(l+w)", "(l*w)/(mn/2.7)", "mn/2.7/(l*w)*10", "mn/(l*w)"])

spot("S37-26", "P5.3", 2, "A metal block has a mass of 540 g and a volume of 200 cm³. It is cut into two equal halves. A student calculates the density of one half.",
     ["Mass of one half = 540 ÷ 2", "= 270 g", "ρ = m ÷ V", "= 270 ÷ 200", "= 1.35 g/cm³"], 3,
     [o("= 270 ÷ 100", True),
      o("= 540 ÷ 100", why="One half has only half the mass: 270 g, as line 2 says. Use the mass and the volume of the same piece."),
      o("= 100 ÷ 270", why="That is volume ÷ mass, upside down. Density = mass ÷ volume, so it is 270 ÷ 100."),
      o("= 100 ÷ 540", why="Two slips: density = mass ÷ volume, not volume ÷ mass, and one half has a mass of 270 g, not 540 g.")],
     "Lines 1 to 3 are right, but one half also has half the volume: 100 cm³.\nρ = m ÷ V\n= 270 ÷ 100\n= 2.7 g/cm³\n"
     "That is the same as the whole block: 540 ÷ 200 gives 2.7 g/cm³. Cutting a block up doesn't change its density.",
     ["density", "mass", "volume"], carried=[4], not_with=NW("S37-10"))

mcq("S37-27", "P5.3", 3, "Four students each give the density of the same pebble. Three of them are right. Which one is wrong?",
    [o("2600 g/m³", True),
     o("2.6 g/cm³", why="This is right: 2600 kg/m³ ÷ 1000 = 2.6 g/cm³."),
     o("2600 kg/m³", why="This is right: 2.6 g/cm³ × 1000 = 2600 kg/m³."),
     o("0.0026 kg/cm³", why="This looks odd, but it is right: each cm³ has a mass of 2.6 g, which is 0.0026 kg.")],
    "2.6 g/cm³ = 2600 kg/m³: each cm³ has a mass of 2.6 g (0.0026 kg). A cubic metre holds 2600 kg, which is 2 600 000 g, so 2600 g/m³ is 1000 times too small.",
    ["density", "unit conversion"])

v = []
for m1, d1, v1, m2, d2, v2 in [("aluminium", "2.7", 150, "copper", "8.9", 50), ("aluminium", "2.7", 50, "copper", "8.9", 150),
                               ("aluminium", "2.7", 200, "copper", "8.9", 50), ("aluminium", "2.7", 350, "copper", "8.9", 150),
                               ("aluminium", "2.7", 180, "lead", "11.3", 20), ("aluminium", "2.7", 150, "iron", "7.9", 50)]:
    a, b = float(d1), float(d2)
    v.append({"m1": m1, "d1": d1, "v1": v1, "m2": m2, "d2": d2, "v2": v2, "a": a, "b": b, "answer": r6((a * v1 + b * v2) / (v1 + v2)),
              "ma": sp(round(a * v1, 6)), "mb": sp(round(b * v2, 6)), "mt": sp(round(a * v1 + b * v2, 6)), "vt": str(v1 + v2),
              "ans": fa((a * v1 + b * v2) / (v1 + v2))})
numeric("S37-28", "P5.3", 3, "A block is made of {v1} cm³ of {m1} (density {d1} g/cm³) fixed to {v2} cm³ of {m2} (density {d2} g/cm³). Calculate the density of the whole block.", "g/cm³", v,
        "Find the mass of each part and add them, then divide by the total volume. Averaging the two densities only works when the volumes are equal.\n"
        "ρ = m ÷ V\nThe {m1}:\n{d1} = m ÷ {v1}\nm = {d1} × {v1}\nm = {ma} g\nThe {m2}:\n{d2} = m ÷ {v2}\nm = {d2} × {v2}\nm = {mb} g\n"
        "The whole block:\nm = {ma} + {mb}\nm = {mt} g\nV = {v1} + {v2}\nV = {vt} cm³\nρ = {mt} ÷ {vt}\nρ = {ans} g/cm³",
        ["density", "mass", "volume"],
        wrong_from=["(a+b)/2", "a+b", "(a*v1+b*v2)/v1", "(a*v1+b*v2)/v2", "a*v1+b*v2", "(a*v1+b*v2)/(v1*v2)", "(v1+v2)/(a*v1+b*v2)"])

mcq("S37-29", "P5.3", 2, "Which of these blocks has the greatest mass?",
    [o("100 cm³ of copper (density 8.9 g/cm³)", True),
     o("60 cm³ of lead (density 11.3 g/cm³)", why="Lead is the densest, but this block is small: 11.3 × 60 gives 678 g. The copper block is 8.9 × 100, which is 890 g."),
     o("300 cm³ of aluminium (density 2.7 g/cm³)", why="2.7 × 300 gives 810 g. The copper block is 8.9 × 100, which is 890 g."),
     o("1000 cm³ of oak (density 0.70 g/cm³)", why="It is the biggest block, but oak has a low density: 0.70 × 1000 = 700 g. The copper block is 890 g.")],
    "Density = mass ÷ volume, so each mass is the density multiplied by the volume: copper 890 g, lead 678 g, aluminium 810 g, oak 700 g. Neither the densest material nor the biggest block decides it on its own.",
    ["density", "mass"])


# =====================================================================
# S38 Measuring density (P5.4)
# =====================================================================

v = []
for c, r in [(60, 0.8), (80, 1.2), (40, 1.6), (100, 0.9), (60, 1.4), (40, 0.8)]:
    top = r6(c + 100 * r)
    v.append({"c": c, "r": r, "top": top, "answer": r, "tops": sp(top), "ml": sp(round(top - c, 6)), "ans": fa(r)})
numeric("S38-24", "P5.4", 3, "A measuring cylinder stands on a balance. A student pours in a liquid, a little at a time. After each pour she records the volume of liquid "
        "and the balance reading (cylinder and liquid together). The graph shows her results. Calculate the density of the liquid.", "g/cm³", v,
        "Where the line meets the axis (no liquid) is the mass of the empty cylinder, {c} g. At 100 cm³ the reading is {tops} g, so the mass of liquid is the reading minus the cylinder. "
        "This is the gradient of the line.\nm = {tops} − {c}\nm = {ml} g\nρ = m ÷ V\nρ = {ml} ÷ 100\nρ = {ans} g/cm³",
        ["density", "gradient", "mass"], wrong_from=["top/100", "c/100", "100/top", "100/(top-c)", "(top+c)/100", "top"],
        graph=dict(kind="line", xlabel="volume of liquid in cm³", ylabel="balance reading in g", xmax=100, xstep=20, ymax=200, ystep=20,
                   lines=[dict(pts=[[0, "{c}"], [100, "{top}"]])]))

mcq("S38-25", "P5.4", 2, "A student measures the density of a block of pure aluminium five times. Her results, in g/cm³, are 2.92, 2.93, 2.91, 2.92 and 2.93. "
    "The density of aluminium is 2.70 g/cm³. Which describes her results?",
    [o("Precise but not accurate", True),
     o("Accurate but not precise", why="It is the other way round. Results close to each other are precise; results close to the true value are accurate. Hers are all about 0.2 g/cm³ too high."),
     o("Both precise and accurate", why="They are precise (very close to each other), but all about 0.2 g/cm³ above the true value, so they are not accurate."),
     o("Neither precise nor accurate", why="They agree with each other to within 0.02 g/cm³, so they are precise. They are not accurate: all are about 0.2 g/cm³ too high.")],
    "Precise means the repeat results are close to each other. Accurate means close to the true value. Results that are all too high by the same amount point to a systematic error, such as a balance that is not zeroed.",
    ["precise", "accurate", "systematic error"])

twotier("S38-26", "P5.4", 2, "With nothing on its pan, a student's electronic balance reads 0.4 g. She doesn't notice. She measures the mass of a stone on it, and then measures the stone's volume correctly.",
        "How does this affect her value for the density of the stone?",
        [o("It is too high", True),
         o("It is too low", why="The balance adds 0.4 g to every reading, so her mass is too big. A bigger mass over the same volume gives a density that is too high."),
         o("It is not affected", why="Her mass reading includes an extra 0.4 g that isn't the stone. The volume is right, so mass ÷ volume comes out too high.")],
        "Why?",
        [o("Every mass it shows is 0.4 g more than the true mass.", True, sup="It is too high"),
         o("The extra 0.4 g is shared over the volume, so it cancels out.", why="Nothing cancels it: the volume is correct, so the extra 0.4 g makes mass ÷ volume too big.", sup="It is not affected"),
         o("She would need to add 0.4 g to each reading to correct it.", why="It is the other way round: the balance already shows 0.4 g with nothing on it, so she must take 0.4 g off each reading. Her mass is too big.", sup="It is too low"),
         o("Any reading that is too big makes mass ÷ volume smaller.", why="Only a volume that is too big does that. Here the mass is too big, so mass ÷ volume comes out too high.", sup="It is too low")],
        "A balance that doesn't read zero when empty has a zero error: every reading is 0.4 g too high. Zero it before use, or take 0.4 g off each reading.",
        ["zero error", "density", "balance"])

twotier("S38-27", "P5.4", 2,
        "To find the density of a liquid, a student can use either a 50 cm³ measuring cylinder marked every 1 cm³, or a 50 cm³ density bottle. A density bottle has a stopper "
        "with a narrow hole through it: when the full bottle is stoppered, any extra liquid comes out through the hole.",
        "Which measures the volume of liquid more exactly?",
        [o("The density bottle", True),
         o("The measuring cylinder", why="The cylinder's scale can only be read to about 1 cm³. The bottle holds exactly the same volume every time, with nothing to read."),
         o("They are equally exact", why="Both hold about 50 cm³, but the cylinder can only be read to about 1 cm³, while the bottle is filled to exactly the same volume every time.")],
        "Why?",
        [o("It holds the same volume every time, with nothing to read.", True, sup="The density bottle"),
         o("A cylinder can be read at the bottom of the meniscus, at eye level.", why="Reading the meniscus well still only gives the volume to about 1 cm³ on this scale.", sup="The measuring cylinder"),
         o("Liquid lost through the hole makes the bottle's volume uncertain.", why="Only the extra liquid comes out of the hole. What stays in fills the bottle exactly, every time.", sup="The measuring cylinder"),
         o("Both hold 50 cm³, so neither volume is more certain than the other.", why="The same volume doesn't mean the same certainty: the cylinder can only be read to about 1 cm³.", sup="They are equally exact")],
        "A density bottle always holds the same exactly known volume, so there is no scale or meniscus to read. Find the mass of liquid from the full and empty bottle on a balance.",
        ["density bottle", "accurate", "volume"])

multi("S38-28", "P5.4", 2, "A student uses an electronic balance to find the mass of a small stone. Which of these help her to get an accurate reading? Choose all that apply.",
      [o("Zero the balance with the pan empty", True),
       o("Stand the balance on a level, firm bench", True),
       o("Shield the balance from draughts", True),
       o("Read the balance the moment the stone lands", why="The reading needs a moment to settle. Wait until the display stops changing before writing it down."),
       o("Read the display at eye level to avoid parallax", why="A digital display has no pointer or scale behind it, so parallax doesn't arise. Eye level matters for a measuring cylinder."),
       o("Pick a balance that reads to the nearest gram", why="A small stone needs a balance with a finer resolution, such as 0.01 g. Reading to the nearest gram makes the mass less accurate.")],
      "An electronic balance should read zero with nothing on it, stand level and firm, and be kept out of draughts, which push on the pan. Choose one that reads to small enough steps for the mass.",
      ["balance", "zero error", "resolution"], not_with=NW("S38-26", "S38-18"))

twotier("S38-29", "P5.4", 2, "A student measures the mass of a dry stone. She then ties it to a thick string and lowers it into a measuring cylinder of water. "
        "A long length of the wet string ends up under the water while she reads the new volume.",
        "How does this affect her value for the density of the stone?",
        [o("It is too low", True),
         o("It is too high", why="The string under water pushes the level up further, so her volume is too big. Mass ÷ a volume that is too big is too low."),
         o("It is not affected", why="A thick string has a volume of its own. With a long length under water, the rise in the water level includes it.")],
        "Why?",
        [o("The reading includes the volume of the string as well.", True, sup="It is too low"),
         o("The string holds the stone up, so less water is pushed aside.", why="The stone is fully under the water, so it pushes aside its full volume, held up or not.", sup="It is too high"),
         o("Water soaks into the string, so the level rises less.", why="A little water soaks in, but the string's own volume under the water raises the level by far more. The volume she reads is too big.", sup="It is too high"),
         o("The string's volume is too small to change the water level.", why="A long length of thick string has a volume large enough to raise the level.", sup="It is not affected")],
        "Use a thin thread so only the stone's volume raises the water level. Extra volume from a thick string makes her volume too big, so mass ÷ volume comes out too low.",
        ["density", "volume", "displacement"])


# =====================================================================
# S40 Pressure in liquids and gases (P5.6, P5.7)
# =====================================================================

v = []
for x, P in [(5, 40), (5, 60), (4, 50), (4, 30), (4, 36)]:
    v.append({"x": x, "P": P, "answer": r6(P * 1000 / (x * 10)), "Pp": sp(P * 1000), "ans": fa(P * 1000 / (x * 10))})
numeric("S40-23", "P5.7", 3, "The graph shows how the pressure difference from the surface changes with depth in a liquid. Calculate the density of the liquid. Take g = 10 N/kg.", "kg/m³", v,
        "Read a point on the line, such as its end: {P} kPa at {x} m. Change the pressure difference to Pa (× 1000).\n"
        "p = {P} kPa\np = {Pp} Pa\np = h × ρ × g\n{Pp} = {x} × ρ × 10\nρ = {Pp} ÷ ({x} × 10)\nρ = {ans} kg/m³",
        ["pressure difference", "density", "rearranging"], wrong_from=["P/(x*10)", "P*1000/x", "P/x", "P*1000*x*10", "x*10/P", "P*100/x"],
        graph=dict(kind="line", xlabel="depth in m", ylabel="pressure difference in kPa", xmax=5, xstep=1, ymax=80, ystep=10,
                   lines=[dict(pts=[[0, 0], ["{x}", "{P}"]])]))

v = []
for pt, rho, liq in [(250, 1000, "lake"), (160, 1000, "lake"), (306, 1030, "sea"), (203, 1030, "sea"), (130, 1000, "lake"), (357.5, 1030, "sea")]:
    v.append({"pt": pt, "pts": sp(pt), "rho": rho, "rhos": sp(rho), "liq": liq, "water": "water" if liq == "lake" else "sea water",
              "answer": r6((pt - 100) * 1000 / (rho * 10)), "dk": sp(pt - 100), "dp": sp((pt - 100) * 1000), "ans": fa((pt - 100) * 1000 / (rho * 10))})
numeric("S40-24", "P5.7", 3, "A diver's gauge shows that the total pressure on her is {pts} kPa. Atmospheric pressure at the surface of the {liq} is 100 kPa. "
        "The density of the {water} is {rhos} kg/m³. How far below the surface is the diver? Take g = 10 N/kg.", "m", v,
        "The gauge shows atmospheric pressure plus the pressure difference due to the water. Take away the 100 kPa and change to Pa (× 1000).\n"
        "p = {pts} − 100\np = {dk} kPa\np = {dp} Pa\np = h × ρ × g\n{dp} = h × {rhos} × 10\nh = {dp} ÷ ({rhos} × 10)\nh = {ans} m",
        ["pressure difference", "atmospheric pressure", "rearranging"],
        wrong_from=["pt*1000/(rho*10)", "(pt+100)*1000/(rho*10)", "(pt-100)/(rho*10)", "(pt-100)*1000/rho", "(pt-100)*1000*rho*10", "pt/(rho*10)"])

v = []
for h, A in [(2.0, 1.5), (3.0, 2.0), (1.5, 0.80), (4.0, 2.5), (2.5, 1.6), (3.5, 2.0)]:
    v.append({"h": h, "hs": "%.1f" % h, "A": A, "As": "%.2f" % A if A < 1 else "%.1f" % A, "answer": r6(h * 1000 * 10 * A),
              "pp": sp(h * 1000 * 10), "ans": fa(h * 1000 * 10 * A)})
numeric("S40-25", "P5.7", 3, "A large aquarium has a glass viewing window of area {As} m². The centre of the window is {hs} m below the surface of the water. "
        "The density of the water is 1000 kg/m³. Use the pressure difference at the centre of the window to calculate the force of the water on the window. Take g = 10 N/kg.", "N", v,
        "First the pressure difference, in Pa.\np = h × ρ × g\np = {hs} × 1000 × 10\np = {pp} Pa\n"
        "Then use the pressure and the area.\np = F ÷ A\n{pp} = F ÷ {As}\nF = {pp} × {As}\nF = {ans} N",
        ["pressure difference", "force", "area"],
        wrong_from=["h*1000*10/A", "h*1000*10", "h*1000*A", "A/(h*1000*10)", "h*1000*10*A/1000", "h*10*A"])

mcq("S40-26", "P5.7", 2, "Four open tanks each hold a different liquid. In which tank is the pressure difference between the surface and the bottom greatest?",
    [o("Sea water (1030 kg/m³), 3.0 m deep", True),
     o("Water (1000 kg/m³), 2.8 m deep", why="2.8 × 1000 × 10 gives 28 000 Pa. Sea water 3.0 m deep gives 3.0 × 1030 × 10, which is 30 900 Pa."),
     o("Oil (800 kg/m³), 3.6 m deep", why="It is the deepest, but oil has a low density: 3.6 × 800 × 10 = 28 800 Pa. Sea water gives 30 900 Pa."),
     o("Glycerol (1260 kg/m³), 2.4 m deep", why="It is the densest, but the shallowest: 2.4 × 1260 × 10 = 30 240 Pa, just less than sea water's 30 900 Pa.")],
    "p = h × ρ × g depends on depth and density together: sea water 30 900 Pa, glycerol 30 240 Pa, oil 28 800 Pa, water 28 000 Pa. Neither the deepest nor the densest wins on its own.",
    ["pressure difference", "depth", "density"])

v = []
for place, g, h in [("the Moon", "1.6", 2.0), ("the Moon", "1.6", 1.5), ("Mars", "3.7", 2.0), ("Mars", "3.7", 0.80), ("Mars", "3.7", 1.2), ("the Moon", "1.6", 0.75)]:
    v.append({"place": place, "g": g, "gn": float(g), "h": h, "hs": "%.2f" % h if h < 1 else "%.1f" % h, "answer": r6(h * 1000 * float(g)),
              "ans": fa(h * 1000 * float(g))})
numeric("S40-27", "P5.7", 2, "Astronauts on {place} store water in a tank inside their base. The water is {hs} m deep and its density is 1000 kg/m³. "
        "The gravitational field strength on {place} is {g} N/kg. Calculate the pressure difference between the surface and the bottom of the water.", "Pa", v,
        "Use the gravitational field strength where the tank is, not the 10 N/kg on Earth.\np = h × ρ × g\np = {hs} × 1000 × {g}\np = {ans} Pa",
        ["pressure difference", "gravitational field strength"], wrong_from=["h*1000*10", "h*1000", "h*1000/gn", "h*gn", "h*1000*9.8"])

spot("S40-28", "P5.7", 2, "A pressure sensor on the floor of the deep end of a swimming pool reads 130 kPa. Atmospheric pressure = 100 kPa. "
     "Density of the water = 1000 kg/m³. g = 10 N/kg. A student calculates the depth of the water.",
     ["p = 130 × 1000", "= 130 000 Pa", "p = h × ρ × g", "130 000 = h × 1000 × 10", "h = 130 000 ÷ (1000 × 10)", "h = 13 m"], 0,
     [o("p = (130 − 100) × 1000", True),
      o("p = (130 + 100) × 1000", why="The sensor's 130 kPa already includes the air pressing on the water. Take the 100 kPa away to leave the pressure due to the water."),
      o("p = (130 − 100) × 100", why="Taking away the 100 kPa is right, but 1 kPa = 1000 Pa, not 100 Pa."),
      o("p = (130 + 100) × 100", why="Two slips: the 130 kPa already includes the air's 100 kPa, so take it away, and 1 kPa = 1000 Pa.")],
     "The sensor reads atmospheric pressure plus the pressure due to the water. Only the water's part goes into p = h × ρ × g.\np = 130 − 100\n= 30 kPa\n= 30 000 Pa\n"
     "p = h × ρ × g\n30 000 = h × 1000 × 10\nh = 30 000 ÷ (1000 × 10)\nh = 3.0 m\nCheck: a 13 m deep end is far deeper than any swimming pool.",
     ["atmospheric pressure", "pressure difference", "rearranging"], carried=[1, 3, 4, 5], not_with=NW("S40-24"))

cols("S40-29", "P5.6", 2, "A metal cube is held still under water, with its top face horizontal. Choose one answer in each column.",
     [("How the water pushes on the bottom face",
       [o("Upwards", True),
        o("Downwards", why="Pressure in water acts in all directions. Below the cube, the water pushes up on the bottom face."),
        o("It does not push on it", why="Water touches the bottom face, and pressure in water acts in all directions, so it pushes up on that face.")]),
      ("Pressure on the bottom face compared with the top face",
       [o("Greater", True),
        o("The same", why="Pressure acts equally in all directions at one point, but the bottom face is deeper than the top, so the pressure there is greater."),
        o("Less", why="The bottom face is deeper. Pressure increases with depth (p = h × ρ × g), so it is greater on the bottom.")])],
     "At any point in still water the pressure acts equally in all directions, so the water pushes up on the bottom face. That face is deeper, so the pressure on it is greater than on the top face.",
     ["pressure", "depth", "all directions"], not_with=NW("S40-01", "S40-07"))

mcq("S40-30", "P5.6", 3, "A plastic bottle nearly full of water has a small hole in its side near the bottom, and its cap is screwed on tightly. A little water dribbles out of the hole, then it stops. "
    "When the cap is loosened, water squirts out of the hole again. Why?",
    [o("Air gets in at the top, so the air pressure on the water surface rises again", True),
     o("Trapped air at high pressure gets out, so it stops holding the water back", why="The trapped air is at low pressure, not high: as water dribbled out, the air above it spread out and its pressure fell. Loosening the cap lets air in, not out."),
     o("The cap stops squeezing the bottle, so the water can push out of the hole", why="The cap doesn't squeeze the water. With it tight, no air can get in to replace the water that leaves, so the pressure above the water falls."),
     o("The tight cap was sucking the water upwards, and loosening it ends the suction", why="A cap can't pull on the water. With the cap tight, the air above the water spreads out as water leaves, so its pressure falls; loosening the cap lets air in and the pressure rises again.")],
    "With the cap tight, water leaving makes the air above it spread out, so its pressure falls until the water stops. Loosening the cap lets air in, so atmospheric pressure acts on the water surface again, and the pressure at the hole is greater than outside.",
    ["pressure", "atmospheric pressure"])

v = []
for H, t, d in [(25, 5, 300), (30, 2, 500), (18, 3, 200), (22, 4, 400), (40, 10, 800), (28, 6, 350)]:
    v.append({"H": H, "t": t, "d": d, "answer": r6((H - t) * 1000 * 10), "dh": str(H - t), "ans": fa((H - t) * 1000 * 10)})
numeric("S40-31", "P5.7", 2, "The water surface in a tank on a tower is {H} m above the ground. A pipe {d} m long carries the water to a closed tap {t} m above the ground. "
        "The density of water is 1000 kg/m³. Calculate the pressure difference between the water surface in the tank and the closed tap. Take g = 10 N/kg.", "Pa", v,
        "In p = h × ρ × g, h is the vertical height of the water surface above the tap. The length of the pipe doesn't matter.\n"
        "h = {H} − {t}\nh = {dh} m\np = h × ρ × g\np = {dh} × 1000 × 10\np = {ans} Pa",
        ["pressure difference", "depth"],
        wrong_from=["H*1000*10", "t*1000*10", "d*1000*10", "(H+t)*1000*10", "(H-t)*1000", "(d-t)*1000*10", "(H-t)*10"])


# =====================================================================
# S41 Gas molecules and pressure (P5.15)
# =====================================================================

# Gas inside and outside a lid or hatch: both push, so the resultant force comes from the difference in pressure.
v = []
for pis, pin, pos, pout, As, A, b in [("60 000 Pa", 60000, "100 000 Pa", 100000, "0.0050 m²", 0.005, 0),
                                ("70 000 Pa", 70000, "100 000 Pa", 100000, "0.0040 m²", 0.004, 0),
                                ("80 000 Pa", 80000, "100 000 Pa", 100000, "0.0060 m²", 0.006, 0),
                                ("65 000 Pa", 65000, "100 000 Pa", 100000, "0.0080 m²", 0.008, 0),
                                ("75 000 Pa", 75000, "100 000 Pa", 100000, "0.0020 m²", 0.002, 0),
                                ("90 000 Pa", 90000, "100 000 Pa", 100000, "0.010 m²", 0.01, 0),
                                ("160 kPa", 160000, "100 kPa", 100000, "0.0050 m²", 0.005, 1),
                                ("250 kPa", 250000, "100 kPa", 100000, "0.0020 m²", 0.002, 1),
                                ("180 kPa", 180000, "100 kPa", 100000, "0.0040 m²", 0.004, 1),
                                ("140 kPa", 140000, "100 kPa", 100000, "0.010 m²", 0.01, 1),
                                ("300 kPa", 300000, "100 kPa", 100000, "0.0030 m²", 0.003, 1),
                                ("220 kPa", 220000, "100 kPa", 100000, "0.0080 m²", 0.008, 1),
                                ("70 kPa", 70000, "100 kPa", 100000, "50 cm²", 0.005, 2),
                                ("80 kPa", 80000, "100 kPa", 100000, "40 cm²", 0.004, 2),
                                ("60 kPa", 60000, "100 kPa", 100000, "30 cm²", 0.003, 2),
                                ("75 kPa", 75000, "100 kPa", 100000, "60 cm²", 0.006, 2),
                                ("85 kPa", 85000, "100 kPa", 100000, "80 cm²", 0.008, 2),
                                ("65 kPa", 65000, "100 kPa", 100000, "20 cm²", 0.002, 2)]:
    d = abs(pout - pin)
    hi, lo = (pis, pos) if pin > pout else (pos, pis)
    v.append({"pis": pis, "pin": pin, "pos": pos, "pout": pout, "As": As, "A": A, "d": d, "answer": r6(d * A), "_b": b,
              "hi": hi.rsplit(" ", 1)[0], "lo": lo.rsplit(" ", 1)[0], "dk": sp(d / 1000), "dP": sp(d), "A0": As.rsplit(" ", 1)[0], "Am": sp(A), "ans": fa(d * A)})
numeric("S41-25", "P5.15", 2, "Gas molecules hit both sides of the lid of a sealed container. The gas inside is at a pressure of {pis}; the air outside is at {pos}. "
        "The lid has an area of {As}. Calculate the size of the resultant force of the gases on the lid.", "N", v,
        "Molecules hit the lid from inside and from outside, so each side gets a force of pressure × area, in opposite directions.\n"
        "The resultant force = (difference in pressure) × area, with the pressure in Pa and the area in m².\n1 kPa = 1000 Pa\n1 m² = 10 000 cm²",
        ["pressure", "force", "collisions"],
        wrong_from=["pin*A", "pout*A", "(pin+pout)*A", "d/A", "d*A/1000", "d*A*100", "d*A/100"])
_split_by("S41-25", notes=("Pa and m²", "kPa and m²", "kPa and cm²"))
_set("S41-25a", feedback="Molecules hit the lid from inside and from outside, so the two forces act in opposite directions. The resultant force comes from the difference in pressure.\n"
                         "p = {hi} − {lo}\np = {dP} Pa\np = F ÷ A\n{dP} = F ÷ {A0}\nF = {dP} × {A0}\nF = {ans} N")
_set("S41-25b", feedback="Molecules hit the lid from inside and from outside, so the two forces act in opposite directions. The resultant force comes from the difference in pressure, in Pa (1 kPa = 1000 Pa).\n"
                         "p = {hi} − {lo}\np = {dk} kPa\np = {dP} Pa\np = F ÷ A\n{dP} = F ÷ {A0}\nF = {dP} × {A0}\nF = {ans} N")
_set("S41-25c", feedback="Molecules hit the lid from inside and from outside, so the two forces act in opposite directions. The resultant force comes from the difference in pressure, in Pa, with the area in m² (1 m² = 10 000 cm²).\n"
                         "p = {hi} − {lo}\np = {dk} kPa\np = {dP} Pa\nA = {A0} ÷ 10 000\nA = {Am} m²\np = F ÷ A\n{dP} = F ÷ {Am}\nF = {dP} × {Am}\nF = {ans} N")

spot("S41-26", "P5.15", 3, "A sealed box of gas has a small end of area 0.020 m² and a large side of area 0.060 m². The gas exerts a force of 3000 N on the small end. "
     "A student calculates the force of the gas on the large side.",
     ["p = F ÷ A", "= 3000 ÷ 0.020", "= 150 000 Pa", "Force on large side = 3000 N"], 3,
     [o("Force on large side = 150 000 × 0.060", True),
      o("Force on large side = 150 000 ÷ 0.060", why="From p = F ÷ A, multiply the pressure by the area: 150 000 × 0.060."),
      o("Force on large side = 3000 × 0.060", why="3000 N is the force, not the pressure. Multiply the pressure, 150 000 Pa, by the area."),
      o("Force on large side = 3000 ÷ 0.060", why="That works out a pressure, not a force, and it uses the small end's force. Multiply the pressure, 150 000 Pa, by the area.")],
     "Lines 1 to 3 are right. The molecules move randomly, so they hit every part of every wall equally often and equally hard: the pressure is the same, 150 000 Pa, on every face. "
     "The large side has three times the area, so the force on it is three times as big: 150 000 × 0.060 = 9000 N.",
     ["pressure", "force", "random motion"], not_with=NW("S41-13"))

twotier("S41-27", "P5.15", 2, "Most of the air is pumped out of a sealed metal can through a valve. The can is crushed inwards.",
        "What crushes the can?",
        [o("The air outside the can", True),
         o("The pump, pulling on the walls", why="The pump only removes air from inside. Nothing pulls the walls in: the air outside pushes them in."),
         o("The empty space, pulling on the walls", why="Empty space can't pull. With fewer molecules inside, the push of the air outside is no longer balanced.")],
        "Why?",
        [o("More molecules hit the outside each second than the inside.", True, sup="The air outside the can"),
         o("The pump's suction pulls on the walls as the air is taken out.", why="Suction is not a pull: it removes molecules from inside, so fewer push outwards on the walls.", sup="The pump, pulling on the walls"),
         o("Empty space pulls inwards on the walls of whatever holds it.", why="A vacuum exerts no force. The force comes from molecules outside hitting the walls.", sup="The empty space, pulling on the walls"),
         o("Pumping air out makes the molecules outside move faster.", why="The air outside is at the same temperature, so its molecules move just as fast as before. Its push was always there; now the push from inside is much smaller.", sup="The air outside the can")],
        "Air molecules outside keep hitting the can, exerting a force on each part of it. Before pumping, molecules inside balanced this. With most of them gone, the outward force is far smaller, so the can is pushed in.",
        ["pressure", "collisions", "force"])

mcq("S41-28", "P5.15", 2, "At one moment, how do the speeds of the molecules in a sealed flask of gas compare?",
    [o("A range of speeds, some fast and some slow", True),
     o("One speed, set by the temperature of the gas", why="The temperature sets the average speed, not the speed of every molecule. Collisions keep changing each molecule's speed, so at any moment some are fast and some slow."),
     o("Fastest near the walls, where they bounce off", why="Bouncing off a wall doesn't speed a molecule up. Fast and slow molecules are spread all through the gas."),
     o("Slowest near the base, because of gravity", why="Gravity has almost no effect on gas molecules in a flask. Fast and slow molecules are spread all through the gas.")],
    "Gas molecules move randomly: in all directions, and with a range of speeds. Collisions keep changing each molecule's speed and direction. The temperature sets their average speed.",
    ["random motion", "molecules"], not_with=NW("S41-17", "S41-29", "S43-05"))

typed("S41-29", "P5.15", 2, "A gas molecule moves about randomly in a container. What shape is its path between one collision and the next?", "One or two words",
      ["straight line", "straight lines", "straight", "in a straight line", "in straight lines", "straight path", "a straight line path", "linear"],
      ["line", "a line", "lines", "curved", "curve", "zigzag", "zig zag", "random", "circle", "circular", "spiral", "wavy", "random path", "irregular"],
      ["straight line", "Straight lines", "in a straight line", "straigt line", "a straight path", "straight"],
      ["curved", "zigzag", "zig-zag", "random", "circular", "wavy line", "line", "a line", "lines"],
      "Between collisions a gas molecule travels in a straight line. Each collision changes its direction, so its whole path is a random zigzag of straight lines.",
      ["random motion", "collisions"],
      rw={"line": "What kind of line? Say its shape.", "a line": "What kind of line? Say its shape.", "lines": "What kind of line? Say its shape.",
          "curved": "Nothing pushes on a molecule between collisions, so it doesn't curve: it goes in a straight line.",
          "curve": "Nothing pushes on a molecule between collisions, so it doesn't curve: it goes in a straight line.",
          "zigzag": "That is its whole path over many collisions. Between one collision and the next, it is a straight line.",
          "zig zag": "That is its whole path over many collisions. Between one collision and the next, it is a straight line.",
          "random": "Its direction after each collision is random, but between collisions it doesn't change: a straight line.",
          "random path": "Its direction after each collision is random, but between collisions it doesn't change: a straight line.",
          "irregular": "Its whole path is irregular, but between one collision and the next it is a straight line.",
          "circle": "Nothing makes a gas molecule go round. Between collisions it goes in a straight line.",
          "circular": "Nothing makes a gas molecule go round. Between collisions it goes in a straight line.",
          "spiral": "Nothing makes a gas molecule go round. Between collisions it goes in a straight line.",
          "wavy": "Nothing pushes it from side to side between collisions, so it goes in a straight line."},
      not_with=NW("S41-05"))

multi("S41-30", "P5.15", 2, "A steel cylinder holds air. A small hollow rubber ball, sealed with its own air inside, lies in the cylinder. "
      "On which of these surfaces does the air in the cylinder exert a pressure? Choose all that apply.",
      [o("The inside surface of the cylinder's top", True),
       o("The inside surface of the cylinder's base", True),
       o("The outside surface of the rubber ball", True),
       o("The outside surface of the steel cylinder", why="The cylinder's air never touches the outside of the cylinder. Only the room's air hits that surface."),
       o("The inside surface of the rubber ball", why="The ball is sealed, so the cylinder's air can't reach inside it. Only the ball's own air hits that surface.")],
      "The air molecules move randomly in all directions and hit every surface they can reach, including the top of the cylinder and any object inside it. Each hit exerts a force, so there is a pressure on every one of those surfaces.",
      ["pressure", "collisions", "random motion"])

cols("S41-31", "P5.15", 3, "Flasks A and B are identical and at the same temperature. Flask A holds twice as many gas molecules as flask B. "
     "Compare flask A with flask B. Choose one answer in each column.",
     [("Number of hits on each wall per second",
       [o("Greater in A", True),
        o("The same", why="With twice as many molecules moving at the same speeds, twice as many hit each wall every second."),
        o("Smaller in A", why="More molecules in the same space means more of them hit each wall every second, not fewer.")]),
      ("Average force of each hit",
       [o("The same", True),
        o("Greater in A", why="Each hit depends on how fast a molecule moves, which depends on the temperature. The temperature is the same."),
        o("Smaller in A", why="Being more crowded doesn't make the molecules slower. At the same temperature, each hit is just as hard.")]),
      ("Pressure on the walls",
       [o("Greater in A", True),
        o("The same", why="Each hit is just as hard, but there are more hits each second, so the total force on each wall, and so the pressure, is greater."),
        o("Smaller in A", why="More hits each second with the same force each gives a bigger total force on each m² of wall.")])],
     "At the same temperature each hit gives the same force on average. Twice as many molecules make more hits on each wall per second, so the total force on each m² (the pressure) is greater.",
     ["pressure", "collisions", "force"], not_with=NW("S41-11", "S41-15"))

mcq("S41-32", "P5.15", 2, "A partly blown-up balloon is tied shut and put inside a sealed glass jar. Air is pumped out of the jar, and the balloon gets bigger. Why?",
    [o("Fewer air molecules hit the outside of the balloon each second", True),
     o("Air molecules inside the balloon grow larger as the jar empties", why="Molecules don't change size. With fewer molecules hitting it from outside, the push from inside is no longer balanced."),
     o("The pump pulls on the rubber of the balloon and stretches it", why="The pump only removes air from the jar. It doesn't touch the balloon or pull on it."),
     o("Air molecules inside the balloon start to move a lot faster", why="The temperature inside the balloon stays about the same, so its molecules move as fast as before.")],
    "The air inside the balloon keeps pushing out on the rubber. Pumping air out of the jar means fewer molecules hit the outside of the balloon each second, so the outward push wins and the balloon gets bigger.",
    ["pressure", "collisions"], not_with=NW("S41-27"))

mcq("S41-33", "P5.15", 2, "A small pressure sensor is fixed in the middle of a sealed box of gas, well away from the walls. How does its reading compare with the pressure of the gas on the walls?",
    [o("The same, because molecules hit the sensor as they hit the walls", True),
     o("Zero, because a gas only exerts a pressure on its container", why="Gas molecules hit any surface they reach, not just the container. They hit the sensor and exert a force on it."),
     o("Lower, because out there molecules hit each other, not a surface", why="Molecules hit each other everywhere in the gas, but they also keep hitting the sensor, just as they hit the walls."),
     o("Higher, because the molecules crowd into the middle of the box", why="Random motion spreads the molecules evenly through the box, so they don't crowd into the middle.")],
    "The molecules move randomly and spread evenly through the box. They hit the sensor just as often and as hard as they hit each part of the walls, so it reads the same pressure.",
    ["pressure", "random motion", "collisions"])
