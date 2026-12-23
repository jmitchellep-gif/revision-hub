# Solids, liquids and gases stars S37 Density (P5.3), S38 Measuring density (P5.4), S39 Pressure (P5.5).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t5/misconceptions.md):
# rearranging rho = m / V wrongly; using the mass of the full bottle instead of the liquid; unneeded g/kg and cm3/m3 conversions
# ending in a unit that doesn't match the number; 'scale' or 'meter' for a balance; vague 'avoid parallax' without eye level and
# meniscus; repeats without a mean or an anomaly check; the anomaly left in the mean; cm2 not converted (Pa given for N/cm2);
# one foot instead of both; mass used instead of weight; kPa not converted; 'pressure spreads out' without force and area.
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


def _set(item_id, **kw):
    for it in items:
        if it["id"] == item_id:
            it.update(kw)


def num(s):
    """A value written as students see it ("11 300", "0.020") as a number."""
    return float(str(s).replace(" ", ""))


def sp(n):
    """Number as students write it: a space every three digits from 10 000 up."""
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
# S37 Density (P5.3: know and use density = mass / volume)
# =====================================================================

mcq("S37-01", "P5.3", 1, "Which equation links mass, volume and density?",
    [o("density = mass ÷ volume", True),
     o("density = volume ÷ mass", why="That is upside down. Density is the mass of each unit of volume, so mass goes on top: density = mass ÷ volume."),
     o("volume = density ÷ mass", why="Rearranging density = mass ÷ volume gives volume as mass ÷ density: mass goes on top."),
     o("mass = volume ÷ density", why="Rearranging density = mass ÷ volume gives mass as density × volume, not a divide.")],
    "Density = mass ÷ volume\nρ = m ÷ V\nIt is the mass of each cubic metre (or cubic centimetre) of a material.",
    ["density", "mass", "volume"], not_with=["S37-02", "S37-19", "S37-20", "S37-21"])

typed("S37-02", "P5.3", 1, "Complete the sentence. Density is the ________ of a material per unit volume.", "One word",
      ["mass", "its mass", "amount of mass"],
      ["weight", "volume", "force", "density", "size", "pressure"],
      ["mass", "Mass", "the mass", "its mass", "masss", "amount of mass"],
      ["weight", "volume", "force", "density", "size", "pressure"],
      "Density is the mass per unit volume: ρ = m ÷ V, in kg/m³ or g/cm³.",
      ["density", "mass", "volume"],
      rw={"weight": "Weight is a force, measured in newtons. Density uses the mass, in kg or g.",
          "volume": "Volume per unit volume would always be 1. Density is the mass per unit volume.",
          "force": "Force per unit area is pressure. Density is the mass per unit volume.",
          "density": "That is the word being defined. Density is the mass per unit volume.",
          "size": "Size is the volume itself. Density is the mass per unit volume.",
          "pressure": "Pressure is force per unit area. Density is the mass per unit volume."},
      not_with=["S37-01"])

_U = ["kg/m³", "kg", "m³", "N"]
cols("S37-03", "P5.3", 1, "What is the SI unit of each quantity? Choose one answer in each column.",
     [("Density", [o(_U[0], True), o(_U[1], why="The kilogram is the unit of mass. Density is mass ÷ volume, so its unit is kg/m³."),
                   o(_U[2], why="The cubic metre is the unit of volume. Density is mass ÷ volume, in kg/m³."),
                   o(_U[3], why="The newton is the unit of force. Density is mass ÷ volume, in kg/m³.")]),
      ("Mass", [o(_U[0], why="kg/m³ is the unit of density. Mass is measured in kilograms, kg."), o(_U[1], True),
                o(_U[2], why="The cubic metre is the unit of volume. Mass is in kilograms."),
                o(_U[3], why="The newton is the unit of force, such as weight. Mass is in kilograms.")]),
      ("Volume", [o(_U[0], why="kg/m³ is the unit of density. Volume is in cubic metres, m³."),
                  o(_U[1], why="The kilogram is the unit of mass. Volume is in cubic metres."), o(_U[2], True),
                  o(_U[3], why="The newton is the unit of force. Volume is in cubic metres.")])],
     "Density in kg/m³, mass in kg, volume in m³. With these units, density = mass ÷ volume. In the lab, g/cm³ (g and cm³) is also used.",
     ["density", "kg/m³", "m³"])

# ---- rho = m / V ----
v = []
for th, mg, mu, vg, vu, b in [("A block of aluminium", "54", "kg", "0.020", "m³", 0), ("A concrete slab", "1200", "kg", "0.50", "m³", 0),
                              ("A block of ice", "46", "kg", "0.050", "m³", 0), ("An oak beam", "36", "kg", "0.050", "m³", 0),
                              ("A steel girder", "3900", "kg", "0.50", "m³", 0), ("The seawater in a tank", "2060", "kg", "2.00", "m³", 0),
                              ("A brass key", "34", "g", "4.0", "cm³", 1), ("A glass marble", "5.0", "g", "2.0", "cm³", 1),
                              ("A cork", "3.6", "g", "15", "cm³", 1), ("A lead weight", "113", "g", "10.0", "cm³", 1),
                              ("A gold ring", "3.86", "g", "0.200", "cm³", 1), ("A piece of granite", "81", "g", "30", "cm³", 1),
                              ("A copper block", "0.89", "kg", "100", "cm³", 2), ("An aluminium block", "0.27", "kg", "100", "cm³", 2),
                              ("A steel bolt", "0.39", "kg", "50", "cm³", 2), ("Some olive oil in a jug", "0.46", "kg", "500", "cm³", 2),
                              ("A block of wax", "0.18", "kg", "200", "cm³", 2), ("A titanium bar", "0.90", "kg", "200", "cm³", 2)]:
    m = num(mg) / (1000 if mu == "g" else 1)
    vol = num(vg) / (1e6 if vu == "cm³" else 1)
    gr = num(mg) * (1000 if mu == "kg" else 1)
    v.append({"th": th, "M": "%s %s" % (mg, mu), "Vs": "%s %s" % (vg, vu), "mg": num(mg), "Vg": num(vg), "answer": r6(m / vol), "_b": b,
              "m0": mg, "v0": vg, "mgr": sp(gr), "dg": fa(gr / num(vg)), "ans": fa(m / vol)})
numeric("S37-04", "P5.3", 1, "{th} has a mass of {M} and a volume of {Vs}. Calculate its density in kg/m³.", "kg/m³", v,
        "Density = mass ÷ volume. For kg/m³, use the mass in kg and the volume in m³.\n1 cm³ = 0.000 001 m³\nOr work in g/cm³ and multiply by 1000.\n1 g/cm³ = 1000 kg/m³",
        ["density", "unit conversion"],
        wrong_from=["Vg/mg", "mg*Vg", "mg/Vg", "mg/Vg/1000", "mg/Vg*100", "mg/Vg*1000", "mg/Vg*10000", "mg/Vg*1000000", "Vg/mg*1000"])
_split_by("S37-04", notes=("kg and m³", "g and cm³, answer in kg/m³", "kg and cm³"))
_set("S37-04a", feedback="ρ = m ÷ V\nρ = {m0} ÷ {v0}\nρ = {ans} kg/m³\nWith the mass in kg and the volume in m³, the density is in kg/m³.")
_set("S37-04b", feedback="Grams ÷ cm³ gives the density in g/cm³. Then multiply by 1000 for kg/m³: 1 g/cm³ = 1000 kg/m³.\n"
                         "ρ = m ÷ V\nρ = {m0} ÷ {v0}\nρ = {dg} g/cm³\nρ = {dg} × 1000\nρ = {ans} kg/m³")
_set("S37-04c", feedback="Change the mass to grams (1 kg = 1000 g), so grams ÷ cm³ gives g/cm³. Then multiply by 1000 for kg/m³.\n"
                         "m = {mgr} g\nρ = m ÷ V\nρ = {mgr} ÷ {v0}\nρ = {dg} g/cm³\nρ = {dg} × 1000\nρ = {ans} kg/m³")

# ---- m = rho x V ----
v = []
for th, rg, ru, vg, vu, b in [("The water in a tank", "1000", "kg/m³", "0.60", "m³", 0), ("A concrete slab", "2400", "kg/m³", "0.30", "m³", 0),
                              ("The air in a room", "1.2", "kg/m³", "50", "m³", 0), ("A block of ice", "920", "kg/m³", "0.50", "m³", 0),
                              ("A steel beam", "7800", "kg/m³", "0.050", "m³", 0), ("An aluminium sheet", "2700", "kg/m³", "0.030", "m³", 0),
                              ("An aluminium block", "2.70", "g/cm³", "400", "cm³", 1), ("The water in a jug", "1.00", "g/cm³", "750", "cm³", 1),
                              ("A glass paperweight", "2.50", "g/cm³", "600", "cm³", 1), ("A lead block", "11.3", "g/cm³", "100", "cm³", 1),
                              ("The olive oil in a bottle", "0.920", "g/cm³", "500", "cm³", 1), ("A copper pipe", "8.90", "g/cm³", "200", "cm³", 1),
                              ("The water in a glass", "1000", "kg/m³", "250", "cm³", 2), ("A silver tray", "10 500", "kg/m³", "200", "cm³", 2),
                              ("An iron weight", "7900", "kg/m³", "100", "cm³", 2), ("The olive oil in a jug", "920", "kg/m³", "500", "cm³", 2),
                              ("A sample of mercury", "13 600", "kg/m³", "50", "cm³", 2), ("An aluminium block", "2700", "kg/m³", "300", "cm³", 2)]:
    if ru == "g/cm³":
        ans = num(rg) * num(vg) / 1000
    else:
        ans = num(rg) * num(vg) / (1e6 if vu == "cm³" else 1)
    dgc = num(rg) if ru == "g/cm³" else num(rg) / 1000
    v.append({"th": th, "D": "%s %s" % (rg, ru), "Vs": "%s %s" % (vg, vu), "rho": num(rg), "Vg": num(vg), "answer": r6(ans), "_b": b,
              "r0": rg, "v0": vg, "dgc": fa(dgc), "grams": fa(dgc * num(vg)), "ans": fa(ans)})
numeric("S37-05", "P5.3", 1, "{th} has a volume of {Vs}. Its density is {D}. Calculate its mass in kg.", "kg", v,
        "Put the numbers into ρ = m ÷ V, then rearrange: multiply the density by the volume to find the mass.\nDensity in g/cm³ with volume in cm³ gives grams (÷ 1000 for kg). Density in kg/m³ needs the volume in m³: 1 cm³ = 0.000 001 m³.",
        ["density", "mass", "rearranging"],
        wrong_from=["rho/Vg", "Vg/rho", "rho*Vg", "rho*Vg/1000", "rho*Vg/1000000", "rho*Vg/100", "rho*Vg*1000", "rho*Vg/10000"])
_split_by("S37-05", notes=("kg/m³ and m³", "g/cm³ and cm³, answer in kg", "kg/m³ and cm³"))
_set("S37-05a", feedback="ρ = m ÷ V\n{r0} = m ÷ {v0}\nm = {r0} × {v0}\nm = {ans} kg\nDensity in kg/m³ with volume in m³ gives the mass in kg.")
_set("S37-05b", feedback="Density in g/cm³ with volume in cm³ gives the mass in grams. Divide by 1000 for kg.\n"
                         "ρ = m ÷ V\n{r0} = m ÷ {v0}\nm = {r0} × {v0}\nm = {grams} g\nm = {ans} kg")
_set("S37-05c", feedback="The volume is in cm³, so change the density to g/cm³ first (÷ 1000, since 1 g/cm³ = 1000 kg/m³). The mass then comes out in grams: ÷ 1000 for kg.\n"
                         "ρ = {dgc} g/cm³\nρ = m ÷ V\n{dgc} = m ÷ {v0}\nm = {dgc} × {v0}\nm = {grams} g\nm = {ans} kg")

# ---- V = m / rho ----
v = []
for th, mg, mu, rg, ru, b in [("A tank holds", "500", "kg", "1000", "kg/m³", 0), ("A concrete slab has", "4800", "kg", "2400", "kg/m³", 0),
                              ("A block of ice has", "1840", "kg", "920", "kg/m³", 0), ("A steel beam has", "390", "kg", "7800", "kg/m³", 0),
                              ("The air in a room has", "60", "kg", "1.2", "kg/m³", 0), ("An aluminium sheet has", "81", "kg", "2700", "kg/m³", 0),
                              ("An aluminium block has", "0.54", "kg", "2.7", "g/cm³", 1), ("A copper block has", "0.89", "kg", "8.9", "g/cm³", 1),
                              ("A glass vase has", "0.75", "kg", "2.5", "g/cm³", 1), ("A silver spoon has", "0.21", "kg", "10.5", "g/cm³", 1),
                              ("A cork mat has", "0.048", "kg", "0.24", "g/cm³", 1), ("A bottle holds", "0.46", "kg", "0.92", "g/cm³", 1),
                              ("A gold coin has", "193", "g", "19 300", "kg/m³", 2), ("An iron bolt has", "79", "g", "7900", "kg/m³", 2),
                              ("A lead fishing weight has", "565", "g", "11 300", "kg/m³", 2), ("A glass holds", "158", "g", "790", "kg/m³", 2),
                              ("An aluminium bracket has", "135", "g", "2700", "kg/m³", 2), ("A small flask holds", "68", "g", "13 600", "kg/m³", 2)]:
    what = {"A tank holds": "of water", "A bottle holds": "of olive oil", "A glass holds": "of ethanol", "A small flask holds": "of mercury"}.get(th, "")
    if b == 0:
        ans = num(mg) / num(rg)
    else:
        ans = num(mg) * 1000 / num(rg)
    v.append({"th": th, "M": ("%s %s %s" % (mg, mu, what)).strip(), "D": "%s %s" % (rg, ru), "mg": num(mg), "rho": num(rg),
              "mass_word": "a mass of " if what == "" else "", "its": "Its density" if what == "" else "The density" + what.replace("of", " of the", 1),
              "answer": r6(ans), "_b": b, "m0": mg, "r0": rg, "mgr": sp(num(mg) * 1000), "dgc": fa(num(rg) / 1000), "ans": fa(ans)})
numeric("S37-06", "P5.3", 2, "{th} {mass_word}{M}. {its} is {D}. Calculate the volume in m³.", "m³", v,
        "Put the numbers into ρ = m ÷ V, then rearrange: divide the mass by the density to find the volume.",
        ["density", "volume", "rearranging"],
        wrong_from=["rho/mg", "mg*rho", "mg/rho", "mg*1000/rho", "mg/rho/1000", "mg*1000000/rho", "mg*100/rho", "mg*10000/rho"])
_split_by("S37-06", notes=("kg and kg/m³", "kg and g/cm³, answer in cm³", "g and kg/m³, answer in cm³"), levels=(2, 2, 3))
_set("S37-06a", level=1, feedback="ρ = m ÷ V\n{r0} = {m0} ÷ V\nV = {m0} ÷ {r0}\nV = {ans} m³\nMass in kg with density in kg/m³ gives the volume in m³.")
_set("S37-06b", unit={"show": "cm³"}, stem="{th} {mass_word}{M}. {its} is {D}. Calculate the volume in cm³.",
     feedback="With the density in g/cm³, use the mass in grams (kg × 1000): grams ÷ g/cm³ gives cm³.\n"
              "m = {mgr} g\nρ = m ÷ V\n{r0} = {mgr} ÷ V\nV = {mgr} ÷ {r0}\nV = {ans} cm³")
_set("S37-06c", unit={"show": "cm³"}, stem="{th} {mass_word}{M}. {its} is {D}. Calculate the volume in cm³.",
     feedback="Change the density to g/cm³ first: ÷ 1000, since 1 g/cm³ = 1000 kg/m³. Grams ÷ g/cm³ gives cm³.\n"
              "ρ = {dgc} g/cm³\nρ = m ÷ V\n{dgc} = {m0} ÷ V\nV = {m0} ÷ {dgc}\nV = {ans} cm³")

v = []
for mat, d in [("Aluminium", "2.7"), ("Copper", "8.9"), ("Ethanol", "0.79"), ("Mercury", "13.6"), ("Seawater", "1.03"), ("Cork", "0.24")]:
    v.append({"mat": mat, "d": d, "answer": r6(num(d) * 1000), "ans": fa(num(d) * 1000)})
numeric("S37-07", "P5.3", 2, "{mat} has a density of {d} g/cm³. What is its density in kg/m³?", "kg/m³", v,
        "1 g/cm³ = 1000 kg/m³, so multiply by 1000. A cubic metre holds 1 000 000 cm³, and 1 000 000 g is 1000 kg.\nρ = {d} × 1000\nρ = {ans} kg/m³",
        ["density", "unit conversion"], wrong_from=["d/1000", "d*100", "d*1000000", "d*10000", "d"])

v = []
for mat, d in [("Iron", "7900"), ("Seawater", "1030"), ("Ice", "920"), ("Gold", "19 300"), ("Glass", "2500"), ("Air", "1.2")]:
    v.append({"mat": mat, "d": d, "dn": num(d), "answer": r6(num(d) / 1000), "ans": fa(num(d) / 1000)})
numeric("S37-08", "P5.3", 2, "{mat} has a density of {d} kg/m³. What is its density in g/cm³?", "g/cm³", v,
        "1 g/cm³ = 1000 kg/m³, so divide by 1000 to go from kg/m³ to g/cm³.\nρ = {d} ÷ 1000\nρ = {ans} g/cm³",
        ["density", "unit conversion"], wrong_from=["dn*1000", "dn/100", "dn/1000000", "dn/10000", "dn"])

multi("S37-09", "P5.3", 2, "A metal has a density of 2700 kg/m³. Which of these are true? Choose all that apply.",
      [o("1 m³ of the metal has a mass of 2700 kg.", True),
       o("0.5 m³ of the metal has a mass of 1350 kg.", True),
       o("10 cm³ of the metal has a mass of 27 g.", True),
       o("0.1 m³ of the metal has a mass of 27 000 kg.", why="That divides the density by the volume. From 2700 = m ÷ 0.1, multiply: 2700 × 0.1 gives 270 kg."),
       o("200 cm³ of the metal has a mass of 540 kg.", why="That treats 1 m³ as 1000 cm³. 1 m³ = 1 000 000 cm³, so 1 cm³ has a mass of 2.7 g and 200 cm³ has a mass of 540 g."),
       o("2 cm³ of the metal has a mass of 5400 g.", why="That uses 2700 as grams per cm³. 2700 kg/m³ = 2.7 g/cm³, so 2 cm³ has a mass of 5.4 g.")],
      "2700 kg/m³ means each cubic metre has a mass of 2700 kg, so the mass is 2700 × the volume in m³.\n2700 kg/m³ = 2.7 g/cm³, because 1 m³ is 1 000 000 cm³.",
      ["density", "mass", "volume"], not_with=["S37-07", "S37-08"])

twotier("S37-10", "P5.3", 2, "A steel block is cut into two equal halves.",
        "How does the density of one half compare with the density of the whole block?",
        [o("The same", True),
         o("Half as much", why="Each half has half the mass, but also half the volume. Mass ÷ volume stays the same."),
         o("Twice as much", why="Each half has half the volume, but also half the mass. Mass ÷ volume stays the same.")],
        "Why?",
        [o("Its mass and its volume both halve.", True, sup="The same"),
         o("Its mass halves but its volume stays the same.", why="Each half takes up half the space, so its volume halves too.", sup="Half as much"),
         o("Its volume halves but its mass stays the same.", why="Each half has only half of the steel, so its mass halves too.", sup="Twice as much"),
         o("Its mass and its volume both stay the same.", why="Each half has half the steel and takes up half the space: both halve.", sup="The same")],
        "Density depends on the material, not on the size of the piece. Halving the block halves both mass and volume, so mass ÷ volume is unchanged.",
        ["density", "mass", "volume"])

mcq("S37-11", "P5.3", 2,
    "A student has three blocks. Block P: mass 54 g, volume 20 cm³. Block Q: mass 158 g, volume 20 cm³. Block R: mass 162 g, volume 60 cm³. "
    "Which block is made of a different material from the other two?",
    [o("Block Q", True),
     o("Block P", why="P is 54 ÷ 20, which is 2.7 g/cm³, the same as R (162 ÷ 60). Q is 158 ÷ 20, which is 7.9 g/cm³."),
     o("Block R", why="R has the greatest mass, but it is also the biggest: 162 ÷ 60 = 2.7 g/cm³, the same as P. Q is 7.9 g/cm³."),
     o("None: all three are the same material", why="Work out each density: P and R are 2.7 g/cm³, but Q is 158 ÷ 20 = 7.9 g/cm³.")],
    "Compare densities, not masses.\nP: 54 ÷ 20 = 2.7 g/cm³\nQ: 158 ÷ 20 = 7.9 g/cm³\nR: 162 ÷ 60 = 2.7 g/cm³\nQ has a different density, so it is a different material.",
    ["density"])

mcq("S37-12", "P5.3", 2,
    "A metal cylinder has a mass of 178 g and a volume of 20 cm³. Densities: aluminium 2.7 g/cm³, iron 7.9 g/cm³, copper 8.9 g/cm³, lead 11.3 g/cm³. "
    "Which metal is the cylinder made of?",
    [o("Copper", True),
     o("Lead", why="178 ÷ 20 = 8.9 g/cm³. 20 cm³ of lead would have a mass of 226 g."),
     o("Iron", why="178 ÷ 20 = 8.9 g/cm³. 20 cm³ of iron would have a mass of 158 g."),
     o("Aluminium", why="178 ÷ 20 = 8.9 g/cm³. 20 cm³ of aluminium would have a mass of only 54 g.")],
    "Density = mass ÷ volume\n= 178 ÷ 20\n= 8.9 g/cm³\nThis matches copper.",
    ["density"])

v = []
for e, vol, f in [("150", "500", "550"), ("120", "250", "435"), ("95", "200", "253"), ("210", "1000", "1130"), ("180", "100", "1540"), ("64", "50", "124")]:
    v.append({"e": e, "V": vol, "f": f, "answer": r6((num(f) - num(e)) / num(vol)), "ml": sp(num(f) - num(e)), "ans": fa((num(f) - num(e)) / num(vol))})
numeric("S37-13", "P5.3", 2, "An empty bottle has a mass of {e} g. It is filled with {V} cm³ of a liquid. The mass of the bottle and liquid is now {f} g. "
        "Calculate the density of the liquid.", "g/cm³", v,
        "First find the mass of the liquid alone: full mass − empty mass.\nm = {f} − {e}\nm = {ml} g\nρ = m ÷ V\nρ = {ml} ÷ {V}\nρ = {ans} g/cm³",
        ["density", "mass"], wrong_from=["f/V", "e/V", "V/(f-e)", "(f+e)/V", "(f-e)*V"])

# ---- two stages: volume of a box shape, then mass ----
v = []
for txt, l, w, h, rho, b in [
        ("A room measures 5.0 m × 4.0 m × 2.5 m. The density of air is 1.2 kg/m³.", 5.0, 4.0, 2.5, 1.2, 0),
        ("A room measures 4.0 m × 2.5 m × 2.5 m. The density of air is 1.2 kg/m³.", 4.0, 2.5, 2.5, 1.2, 0),
        ("A room measures 5.0 m × 6.0 m × 2.5 m. The density of air is 1.2 kg/m³.", 5.0, 6.0, 2.5, 1.2, 0),
        ("A room measures 4.0 m × 4.0 m × 2.5 m. The density of air is 1.2 kg/m³.", 4.0, 4.0, 2.5, 1.2, 0),
        ("A room measures 4.0 m × 6.0 m × 2.5 m. The density of air is 1.2 kg/m³.", 4.0, 6.0, 2.5, 1.2, 0),
        ("A hall measures 8.0 m × 5.0 m × 2.5 m. The density of air is 1.2 kg/m³.", 8.0, 5.0, 2.5, 1.2, 0),
        ("A fish tank measures 50 cm × 30 cm × 40 cm. It is full of water of density 1000 kg/m³.", 50, 30, 40, 1000, 1),
        ("A fish tank measures 60 cm × 30 cm × 40 cm. It is full of water of density 1000 kg/m³.", 60, 30, 40, 1000, 1),
        ("A water tank measures 80 cm × 40 cm × 50 cm. It is full of water of density 1000 kg/m³.", 80, 40, 50, 1000, 1),
        ("A fish tank measures 40 cm × 25 cm × 30 cm. It is full of water of density 1000 kg/m³.", 40, 25, 30, 1000, 1),
        ("A water tank measures 100 cm × 40 cm × 50 cm. It is full of water of density 1000 kg/m³.", 100, 40, 50, 1000, 1),
        ("A fish tank measures 60 cm × 50 cm × 40 cm. It is full of water of density 1000 kg/m³.", 60, 50, 40, 1000, 1),
        ("A tank measures 50 cm × 25 cm × 20 cm. It is full of olive oil of density 0.92 g/cm³.", 50, 25, 20, 0.92, 2),
        ("A tank measures 40 cm × 25 cm × 30 cm. It is full of paraffin of density 0.80 g/cm³.", 40, 25, 30, 0.80, 2),
        ("A tank measures 50 cm × 40 cm × 30 cm. It is full of water of density 1.0 g/cm³.", 50, 40, 30, 1.0, 2),
        ("A tank measures 100 cm × 50 cm × 40 cm. It is full of seawater of density 1.03 g/cm³.", 100, 50, 40, 1.03, 2),
        ("A tank measures 60 cm × 40 cm × 25 cm. It is full of paraffin of density 0.80 g/cm³.", 60, 40, 25, 0.80, 2),
        ("A tank measures 50 cm × 25 cm × 40 cm. It is full of olive oil of density 0.92 g/cm³.", 50, 25, 40, 0.92, 2)]:
    vol = l * w * h
    ans = vol * rho if b == 0 else vol * rho / 1e6 if b == 1 else vol * rho / 1000
    v.append({"txt": txt, "l": l, "w": w, "h": h, "rho": rho, "answer": r6(ans), "_b": b,
              "ls": ("%.1f" if b == 0 else "%d") % l, "ws": ("%.1f" if b == 0 else "%d") % w, "hs": ("%.1f" if b == 0 else "%d") % h,
              "rs": "%.2f" % rho if b == 2 and rho in (0.92, 1.03) else "%.1f" % rho if b == 0 or rho == 1.0 else "%.2f" % rho if b == 2 else sp(rho),
              "vol": sp(vol), "vm": sp(round(vol / 1e6, 10)), "gr": sp(round(vol * rho, 6)), "ans": fa(ans)})
numeric("S37-14", "P5.3", 2, "{txt} Calculate the mass of the {what} in kg.", "kg", v,
        "Volume of a box shape = length × width × height.\nThen put the numbers into ρ = m ÷ V and multiply the density by the volume to find the mass, with matching units.\nkg/m³ needs m³: 1 m³ = 1 000 000 cm³. g/cm³ × cm³ gives grams (÷ 1000 for kg).",
        ["density", "mass", "volume"],
        wrong_from=["l*w*h*rho", "l*w*h*rho/1000", "l*w*h*rho/1000000", "l*w*h*rho/100", "l*w*h/rho", "(l+w+h)*rho", "l*w*rho", "l*w*h"])
for it in items:
    if it["id"] == "S37-14":
        for vv in it["variants"]:
            vv["what"] = next(w for w in ("seawater", "air", "olive oil", "paraffin", "water") if w in vv["txt"])
_split_by("S37-14", notes=("room in metres", "tank in cm, density in kg/m³", "tank in cm, density in g/cm³"), levels=(2, 3, 3))
_set("S37-14a", feedback="V = length × width × height\nV = {ls} × {ws} × {hs}\nV = {vol} m³\nρ = m ÷ V\n{rs} = m ÷ {vol}\nm = {rs} × {vol}\nm = {ans} kg")
_set("S37-14b", feedback="The density is in kg/m³, so change the volume to m³: 1 m³ = 1 000 000 cm³.\n"
                         "V = length × width × height\nV = {ls} × {ws} × {hs}\nV = {vol} cm³\nV = {vm} m³\nρ = m ÷ V\n{rs} = m ÷ {vm}\nm = {rs} × {vm}\nm = {ans} kg")
_set("S37-14c", feedback="g/cm³ × cm³ gives the mass in grams: ÷ 1000 for kg.\n"
                         "V = length × width × height\nV = {ls} × {ws} × {hs}\nV = {vol} cm³\nρ = m ÷ V\n{rs} = m ÷ {vol}\nm = {rs} × {vol}\nm = {gr} g\nm = {ans} kg")

mcq("S37-15", "P5.3", 3, "Four liquids have these densities. Which liquid has the greatest density?",
    [o("1.3 g/cm³", True),
     o("1250 kg/m³", why="1250 kg/m³ = 1.25 g/cm³, which is less than 1.3 g/cm³ (1300 kg/m³). Change all four to the same unit before comparing."),
     o("980 kg/m³", why="980 kg/m³ = 0.98 g/cm³, less than 1.3 g/cm³."),
     o("0.95 g/cm³", why="0.95 g/cm³ = 950 kg/m³, less than 1.3 g/cm³ (1300 kg/m³).")],
    "Put them in the same unit (1 g/cm³ = 1000 kg/m³): 1300, 1250, 980 and 950 kg/m³. The biggest number on the page is not always the biggest density.",
    ["density", "unit conversion"], not_with=["S37-07", "S37-08"])

mcq("S37-16", "P5.3", 2, "A gas is sealed in a container. Which change would double the density of the gas?",
    [o("The same mass of gas in half the volume", True),
     o("The same mass of gas in twice the volume", why="Spreading the same mass over twice the volume halves the density: ρ = m ÷ V."),
     o("Twice the mass of gas in twice the volume", why="Both double, so mass ÷ volume stays the same."),
     o("Half the mass of gas in half the volume", why="Both halve, so mass ÷ volume stays the same.")],
    "Density = mass ÷ volume. The same mass squeezed into half the volume has twice the density. Changing mass and volume by the same factor leaves the density the same.",
    ["density", "mass", "volume"])

twotier("S37-17", "P5.3", 2, "Ball X and ball Y have the same mass. Ball X has a larger volume than ball Y.",
        "Which ball is made of the denser material?",
        [o("Ball Y", True),
         o("Ball X", why="X is bigger, but it has the same mass as Y. Its mass is spread over more volume, so its density is lower."),
         o("They have the same density", why="Equal masses don't mean equal densities: the volumes are different, so mass ÷ volume is different.")],
        "Why?",
        [o("The same mass is packed into a smaller volume.", True, sup="Ball Y"),
         o("Its larger volume means it holds more material.", why="Both balls have the same mass, so neither holds more material. X's mass is spread over a larger volume.", sup="Ball X"),
         o("Each cm³ of the bigger ball has more mass.", why="The bigger ball has the same total mass shared over more cm³, so each cm³ has less mass.", sup="Ball X"),
         o("Equal masses mean equal densities.", why="Density is mass ÷ volume. With equal masses, the ball with the smaller volume has the greater density.", sup="They have the same density")],
        "Density = mass ÷ volume. With the same mass, the smaller ball (Y) has the greater density.",
        ["density", "mass", "volume"])

mcq("S37-18", "P5.3", 1, "A student finds the mass of a block in grams and measures its sides in cm. She works out its density without changing any units. What is the unit of her answer?",
    [o("g/cm³", True),
     o("kg/m³", why="kg/m³ needs the mass in kg and the volume in m³. She kept grams and cm, so the unit is g/cm³ (the same density is 1000 times bigger in kg/m³)."),
     o("g/cm²", why="cm² is a unit of area. Density divides by a volume: length × width × height in cm gives cm³, so g/cm³."),
     o("g/cm", why="Dividing by one side gives g/cm. Density divides by the volume: length × width × height in cm gives cm³, so g/cm³.")],
    "The unit follows the calculation: grams ÷ (cm × cm × cm) = g/cm³. There is no need to convert; just give the unit that matches the numbers.",
    ["density", "g/cm³"])

# ---- Spot the error (Star check) ----
spot("S37-19", "P5.3", 2, "A metal block has a mass of 0.54 kg and a volume of 200 cm³. A student calculates its density in kg/m³.",
     ["ρ = m ÷ V", "V = 200 ÷ 1000", "= 0.2 m³", "ρ = 0.54 ÷ 0.2", "= 2.7 kg/m³"], 1,
     [o("V = 200 ÷ 1 000 000", True),
      o("V = 200 × 1 000 000", why="A cubic metre is far bigger than a cubic centimetre, so the number of m³ is smaller: divide by 1 000 000."),
      o("V = 200 ÷ 100", why="1 m = 100 cm, but 1 m³ is 100 × 100 × 100 cm³, which is 1 000 000 cm³. Divide by 1 000 000."),
      o("V = 200 × 100", why="Two slips: m³ is the bigger unit, so divide, and 1 m³ = 1 000 000 cm³, not 100 cm³.")],
     "1 m³ = 100 cm × 100 cm × 100 cm\n= 1 000 000 cm³\nV = 200 ÷ 1 000 000\n= 0.0002 m³\nρ = m ÷ V\n= 0.54 ÷ 0.0002\n= 2700 kg/m³\nCheck: 2.7 kg/m³ is only about twice the density of air, far too low for a metal.",
     ["density", "unit conversion"], carried=[2, 3, 4])

spot("S37-20", "P5.3", 2, "An empty bottle has a mass of 180 g. When it holds 500 cm³ of oil, the mass of bottle and oil is 640 g. A student calculates the density of the oil.",
     ["m = 640 g", "ρ = m ÷ V", "= 640 ÷ 500", "= 1.28 g/cm³"], 0,
     [o("m = 460 g", True),
      o("m = 820 g", why="That adds the bottle's mass. The oil's mass is the full mass minus the empty bottle: 640 − 180 = 460 g."),
      o("m = 180 g", why="180 g is the empty bottle. The oil's mass is 640 − 180 = 460 g."),
      o("m = 140 g", why="That subtracts the volume (500) from the mass. Subtract the empty bottle's mass instead: 640 − 180 = 460 g.")],
     "The mass in ρ = m ÷ V must be the oil alone.\nm = 640 − 180\n= 460 g\nρ = m ÷ V\n= 460 ÷ 500\n= 0.92 g/cm³\nUsing the full bottle's mass is a common exam mistake.",
     ["density", "mass"], carried=[2, 3])

spot("S37-21", "P5.3", 3, "A student pours 50 cm³ of a liquid of mass 40 g into a measuring cylinder. She calculates its density in kg/m³.",
     ["ρ = m ÷ V", "= 40 ÷ 50", "= 0.80 g/cm³", "ρ = 0.80 ÷ 1000", "= 0.000 80 kg/m³"], 3,
     [o("ρ = 0.80 × 1000", True),
      o("ρ = 0.80 × 1 000 000", why="The grams and the cm³ both change: × 1 000 000 for the cm³ but ÷ 1000 for the grams, so overall × 1000."),
      o("ρ = 0.80 ÷ 1 000 000", why="Dividing makes it smaller still. 1 g/cm³ = 1000 kg/m³, so multiply by 1000."),
      o("ρ = 0.80 × 100", why="1 g/cm³ = 1000 kg/m³, not 100 kg/m³.")],
     "1 g/cm³ = 1000 kg/m³\n0.80 g/cm³ = 800 kg/m³\nCheck: 0.000 80 kg/m³ would make the liquid far less dense than air (1.2 kg/m³).",
     ["density", "unit conversion"], carried=[4])

# ---- Spot the error practice set ----
spot("S37-61", "P5.3", 2, "A tank holds 2.0 m³ of seawater of density 1.03 g/cm³. A student calculates the mass of the seawater in kg.",
     ["ρ = m ÷ V", "1.03 = m ÷ 2.0", "m = 1.03 × 2.0", "m = 2.06 kg"], 1,
     [o("1030 = m ÷ 2.0", True),
      o("1030 = m × 2.0", why="1030 kg/m³ is right, but ρ = m ÷ V: the mass is divided by the volume."),
      o("103 = m ÷ 2.0", why="1 g/cm³ = 1000 kg/m³, so 1.03 g/cm³ is 1030 kg/m³, not 103."),
      o("103 = m × 2.0", why="Two slips: 1.03 g/cm³ is 1030 kg/m³, and ρ = m ÷ V divides the mass by the volume.")],
     "With the volume in m³, the density must be in kg/m³.\n1.03 g/cm³ = 1030 kg/m³\nρ = m ÷ V\n1030 = m ÷ 2.0\nm = 1030 × 2.0\nm = 2060 kg\nCheck: 2 m³ of seawater can't have a mass of only 2 kg.",
     ["density", "unit conversion"], carried=[2, 3], practice=True)

spot("S37-62", "P5.3", 2, "An iron weight has a mass of 79 g. Iron has a density of 7.9 g/cm³. A student calculates the volume of the weight.",
     ["ρ = m ÷ V", "7.9 = 79 ÷ V", "V = 7.9 ÷ 79", "V = 0.10 cm³"], 2,
     [o("V = 79 ÷ 7.9", True),
      o("V = 79 × 7.9", why="Line 2 is right: 7.9 = 79 ÷ V. Multiply both sides by V, then divide by 7.9: the mass is divided by the density."),
      o("V = 0.079 ÷ 7.9", why="The density is in g/cm³, so keep the mass in grams: 79 g."),
      o("V = 0.079 × 7.9", why="Two slips: keep the mass in grams to match g/cm³, and from 7.9 = 79 ÷ V the mass is divided by the density.")],
     "Lines 1 and 2 are right, but the rearranging went the wrong way round.\n7.9 = 79 ÷ V\nV = 79 ÷ 7.9\nV = 10 cm³\nGrams ÷ g/cm³ gives cm³, so no conversion is needed.",
     ["density", "rearranging"], carried=[3], practice=True)

spot("S37-63", "P5.3", 2, "A room measures 5.0 m × 4.0 m × 2.5 m. The density of air is 1.2 kg/m³. A student calculates the mass of air in the room.",
     ["V = 5.0 + 4.0 + 2.5", "= 11.5 m³", "ρ = m ÷ V", "1.2 = m ÷ 11.5", "m = 1.2 × 11.5", "m = 13.8 kg"], 0,
     [o("V = 5.0 × 4.0 × 2.5", True),
      o("V = 2 × 5.0 × 4.0 × 2.5", why="The 2 × comes from surface area, where each face appears twice. The volume of a box is just length × width × height = 5.0 × 4.0 × 2.5."),
      o("V = 5.0 × 4.0", why="5.0 × 4.0 is the floor area in m². The volume needs the height too: 5.0 × 4.0 × 2.5."),
      o("V = 2 × (5.0 + 4.0) × 2.5", why="That is the area of the four walls in m², not a volume. Volume = length × width × height: 5.0 × 4.0 × 2.5.")],
     "Volume = length × width × height\n= 5.0 × 4.0 × 2.5\n= 50 m³\nρ = m ÷ V\n1.2 = m ÷ 50\nm = 1.2 × 50\nm = 60 kg",
     ["density", "volume"], carried=[1, 3, 4, 5], practice=True)

spot("S37-64", "P5.3", 3, "A gold bar has a volume of 50 cm³. Gold has a density of 19.3 g/cm³. A student calculates the mass of the bar in kg.",
     ["ρ = m ÷ V", "19.3 = m ÷ 50", "m = 19.3 × 50", "m = 965 g", "m = 965 ÷ 100", "m = 9.65 kg"], 4,
     [o("m = 965 ÷ 1000", True),
      o("m = 965 × 100", why="A kilogram is bigger than a gram, so the number of kg is smaller: divide. And 1 kg = 1000 g, not 100 g."),
      o("m = 965 ÷ 10 000", why="10 000 is the cm² to m² factor. For grams to kilograms, divide by 1000."),
      o("m = 965 ÷ 1 000 000", why="That is the cm³ to m³ factor. For grams to kilograms, divide by 1000.")],
     "Lines 1 to 4 are right. 1 kg is 1000 g, not 100 g.\nm = 965 ÷ 1000\nm = 0.965 kg\nCheck: 965 g is just under 1 kg, so the mass in kg must be just under 1.",
     ["density", "unit conversion"], carried=[5], practice=True)


# =====================================================================
# S38 Measuring density (P5.4: practical, density from direct measurements of mass and volume)
# =====================================================================

typed("S38-01", "P5.4", 1, "Name the instrument a student uses to measure the mass of a stone in the lab.", "One to three words",
      ["balance", "electronic balance", "top pan balance", "digital balance", "mass balance", "weighing balance", "laboratory balance",
       "lab balance", "beam balance", "balances", "electronic scales", "digital scales", "weighing scales", "top pan scales",
       "electronic weighing scales", "digital weighing scales", "an electronic balance", "a top pan balance",
       "set of scales", "a set of scales", "lab scales", "laboratory scales", "mass scales", "balance scale", "balance scales",
       "electronic scale", "digital scale", "weighing scale", "top pan scale"],
      ["newtonmeter", "newton meter", "forcemeter", "force meter", "spring balance", "meter", "ruler", "measuring cylinder", "thermometer",
       "scale", "scales"],
      ["balance", "Balance", "a balance", "electronic balance", "top pan balance", "top-pan balance", "digital balance", "ballance", "balence",
       "electronic scales", "weighing scales", "a top pan balance", "an electronic balance", "a digital balance",
       "a set of scales", "set of scales", "digital scales", "balance scale", "balance scales", "electronic scale"],
      ["meter", "ruler", "newtonmeter", "newton meter", "force meter", "measuring cylinder", "mass", "spring balance", "thermometer",
       "scale", "a scale", "scales", "Scales"],
      "Mass is measured with a balance (top-pan or electronic). In the exam write 'balance': examiners never accept 'a scale' (only the markings on an instrument) or 'meter', and 'scales' on its own is not always credited.",
      ["balance", "mass"],
      rw={"newtonmeter": "A newtonmeter measures a force (weight) in N. Use a balance to measure mass.",
          "newton meter": "A newtonmeter measures a force (weight) in N. Use a balance to measure mass.",
          "forcemeter": "A forcemeter measures a force (weight) in N. Use a balance to measure mass.",
          "force meter": "A force meter measures a force (weight) in N. Use a balance to measure mass.",
          "spring balance": "A spring balance measures weight, a force. In the lab, measure mass on a balance (top-pan or electronic).",
          "meter": "'Meter' doesn't name an instrument. Mass is measured on a balance.",
          "ruler": "A ruler measures length. Mass is measured on a balance.",
          "measuring cylinder": "A measuring cylinder measures volume. Mass is measured on a balance.",
          "thermometer": "A thermometer measures temperature. Mass is measured on a balance.",
          "scale": "A scale is only the markings on an instrument. Name the instrument: a balance.",
          "scales": "'Scales' on its own is not always credited, and 'a scale' never is. Name the instrument: a balance (or electronic scales)."},
      not_with=["S38-02", "S38-12", "S38-13", "S38-16", "S38-18", "S38-19", "S38-20"])

_I = ["Balance", "Measuring cylinder", "Ruler", "Newtonmeter"]
cols("S38-02", "P5.4", 1, "Which instrument should a student use for each measurement? Choose one answer in each column.",
     [("Mass of a stone", [o(_I[0], True), o(_I[1], why="A measuring cylinder measures volume, not mass."),
                           o(_I[2], why="A ruler measures length, not mass."),
                           o(_I[3], why="A newtonmeter measures weight, a force in N. Mass is measured on a balance.")]),
      ("Volume of a stone", [o(_I[0], why="A balance measures mass. Find the volume from the rise in water level in a measuring cylinder."), o(_I[1], True),
                             o(_I[2], why="A stone has an irregular shape, so its sides can't be measured and multiplied. Use water in a measuring cylinder."),
                             o(_I[3], why="A newtonmeter measures force. Find the volume from the rise in water level in a measuring cylinder.")]),
      ("Side of a metal cube", [o(_I[0], why="A balance measures mass. Measure the length of a side with a ruler."),
                                o(_I[1], why="A measuring cylinder measures volume. A cube's side is a length: use a ruler."), o(_I[2], True),
                                o(_I[3], why="A newtonmeter measures force. A cube's side is a length: use a ruler.")])],
     "Mass: balance. Volume of an irregular solid or a liquid: measuring cylinder. Lengths of a regular solid: ruler, then volume = length × width × height.",
     ["balance", "measuring cylinder", "ruler"], not_with=["S38-01"])

# ---- regular solid: measure the sides, then density ----
v = []
for th, d, unit, m, b in [("block of aluminium", ("2.0", "3.0", "5.0"), "cm", "81", 0), ("block of copper", ("4.0", "2.5", "2.0"), "cm", "178", 0),
                          ("block of iron", ("5.0", "5.0", "2.0"), "cm", "395", 0), ("block of wax", ("10", "4.0", "2.0"), "cm", "72", 0),
                          ("cube of aluminium", ("3.0", "3.0", "3.0"), "cm", "72.9", 0), ("block of glass", ("6.0", "5.0", "2.0"), "cm", "150", 0),
                          ("block of aluminium", ("2.0", "4.0", "5.0"), "cm", "108", 1), ("block of copper", ("5.0", "4.0", "2.0"), "cm", "356", 1),
                          ("block of iron", ("10", "5.0", "2.0"), "cm", "790", 1), ("cube of glass", ("4.0", "4.0", "4.0"), "cm", "160", 1),
                          ("block of ice", ("8.0", "5.0", "2.5"), "cm", "92", 1), ("block of lead", ("5.0", "2.0", "1.0"), "cm", "113", 1),
                          ("block of copper", ("20", "10", "10"), "mm", "17.8", 2), ("block of aluminium", ("30", "20", "10"), "mm", "16.2", 2),
                          ("block of iron", ("50", "20", "10"), "mm", "79", 2), ("block of lead", ("25", "20", "10"), "mm", "56.5", 2),
                          ("block of glass", ("40", "20", "10"), "mm", "20", 2), ("cube of copper", ("20", "20", "20"), "mm", "71.2", 2)]:
    a1, a2, a3 = (num(x) for x in d)
    vol_cm3 = a1 * a2 * a3 / (1000 if unit == "mm" else 1)
    g_cm3 = num(m) / vol_cm3
    cs = list(d) if unit == "cm" else ["%.1f" % (num(x) / 10) for x in d]
    v.append({"th": th, "dims": " × ".join("%s %s" % (x, unit) for x in d), "m": m, "a1": a1, "a2": a2, "a3": a3,
              "answer": r6(g_cm3 * 1000 if b == 1 else g_cm3), "_b": b,
              "c1": cs[0], "c2": cs[1], "c3": cs[2], "vol": sp(round(vol_cm3, 6)), "dg": fa(g_cm3), "ans": fa(g_cm3 * 1000 if b == 1 else g_cm3)})
numeric("S38-03", "P5.4", 1, "A student measures a {th} with a ruler: {dims}. Its mass is {m} g. Calculate its density in g/cm³.", "g/cm³", v,
        "V = length × width × height\nV = {c1} × {c2} × {c3}\nV = {vol} cm³\nρ = m ÷ V\nρ = {m} ÷ {vol}\nρ = {ans} g/cm³",
        ["density", "volume", "regular solid"],
        wrong_from=["(a1*a2*a3)/m", "m*a1*a2*a3", "m/(a1+a2+a3)", "m/(a1*a2)", "m/(a1*a2*a3)", "m/(a1*a2*a3)*1000",
                    "m/(a1*a2*a3)*100", "m/(a1*a2*a3)*1000000", "m/(a1*a2*a3)/1000"])
_split_by("S38-03", notes=("sides in cm, answer in g/cm³", "sides in cm, answer in kg/m³", "sides in mm, answer in g/cm³"))
_set("S38-03b", unit={"show": "kg/m³"}, stem="A student measures a {th} with a ruler: {dims}. Its mass is {m} g. Calculate its density in kg/m³.",
     feedback="Grams ÷ cm³ gives g/cm³; multiply by 1000 for kg/m³, since 1 g/cm³ = 1000 kg/m³.\n"
              "V = length × width × height\nV = {c1} × {c2} × {c3}\nV = {vol} cm³\nρ = m ÷ V\nρ = {m} ÷ {vol}\nρ = {dg} g/cm³\nρ = {dg} × 1000\nρ = {ans} kg/m³")
_set("S38-03c", feedback="Change the sides to cm first (10 mm = 1 cm), so the volume comes out in cm³.\n"
                         "V = length × width × height\nV = {c1} × {c2} × {c3}\nV = {vol} cm³\nρ = m ÷ V\nρ = {m} ÷ {vol}\nρ = {ans} g/cm³")

# ---- irregular solid by displacement ----
v = []
for m, v1, v2, b in [("36", 0, 15, 0), ("81", 0, 30, 0), ("26", 0, 10, 0), ("135", 0, 50, 0), ("56", 0, 20, 0), ("75", 0, 25, 0),
                     ("30", 50, 62, 1), ("54", 40, 60, 1), ("81", 60, 90, 1), ("26", 35, 45, 1), ("56", 70, 90, 1), ("39", 25, 40, 1),
                     ("0.135", 50, 100, 2), ("0.078", 40, 70, 2), ("0.112", 60, 100, 2), ("0.050", 30, 50, 2), ("0.24", 100, 180, 2), ("0.162", 40, 100, 2)]:
    if b == 0:
        txt = "A stone of mass %s g is lowered on a thread into a full displacement can. The water that overflows is collected in a measuring cylinder: its volume is %d cm³." % (m, v2)
        ans = num(m) / v2
    elif b == 1:
        txt = "A stone of mass %s g is lowered on a thread into water in a measuring cylinder. The water level rises from %d cm³ to %d cm³." % (m, v1, v2)
        ans = num(m) / (v2 - v1)
    else:
        txt = "A stone of mass %s kg is lowered on a thread into water in a measuring cylinder. The water level rises from %d cm³ to %d cm³." % (m, v1, v2)
        ans = num(m) / ((v2 - v1) / 1e6)
    gr = num(m) * (1000 if b == 2 else 1)
    v.append({"txt": txt, "m": num(m), "v1": v1, "v2": v2, "answer": r6(ans), "_b": b,
              "m0": m, "mgr": sp(gr), "s1": str(v1), "s2": str(v2), "dv": str(v2 - v1), "dg": fa(gr / (v2 - v1)), "ans": fa(ans)})
numeric("S38-04", "P5.4", 1, "{txt} Calculate the density of the stone.", "g/cm³", v,
        "The volume of the stone is the volume of water it pushes aside (the rise in level, or the overflow). Density = mass ÷ volume.",
        ["density", "displacement", "measuring cylinder"],
        wrong_from=["m/v2", "m/(v1+v2)", "(v2-v1)/m", "m*(v2-v1)", "m/(v2-v1)", "m/(v2-v1)*1000", "m/(v2-v1)*1000000", "m/(v2-v1)*100"])
_split_by("S38-04", notes=("overflow volume given", "measuring cylinder readings", "readings, mass in kg, answer in kg/m³"), levels=(1, 2, 3))
_set("S38-04a", feedback="The water that overflows has the same volume as the stone.\nρ = m ÷ V\nρ = {m0} ÷ {s2}\nρ = {ans} g/cm³")
_set("S38-04b", feedback="The volume of the stone is the rise in the water level.\nV = {s2} − {s1}\nV = {dv} cm³\nρ = m ÷ V\nρ = {m0} ÷ {dv}\nρ = {ans} g/cm³")
_set("S38-04c", unit={"show": "kg/m³"}, stem="{txt} Calculate the density of the stone in kg/m³.",
     feedback="The volume of the stone is the rise in the water level. Change the mass to grams (× 1000): grams ÷ cm³ gives g/cm³, then × 1000 for kg/m³.\n"
              "V = {s2} − {s1}\nV = {dv} cm³\nm = {mgr} g\nρ = m ÷ V\nρ = {mgr} ÷ {dv}\nρ = {dg} g/cm³\nρ = {dg} × 1000\nρ = {ans} kg/m³")

v = []
for rs, anomaly in [(("2.68", "2.71", "2.69", "3.10", "2.72"), 3), (("7.86", "7.92", "7.24", "7.90", "7.88"), 2), (("8.93", "8.87", "8.91", "8.89", "9.65"), 4),
                    (("1.02", "1.05", "1.31", "1.04", "1.01"), 2), (("0.92", "0.79", "0.94", "0.91", "0.95"), 1), (("11.28", "11.34", "11.31", "11.35", "10.62"), 4)]:
    s4 = sum(num(x) for i, x in enumerate(rs) if i != anomaly)
    d = {"r%d" % (i + 1): x for i, x in enumerate(rs)}
    d.update({"s4": r6(s4), "answer": r6(s4 / 4), "sum4": " + ".join(x for i, x in enumerate(rs) if i != anomaly), "tot": "%.2f" % s4, "mean": "%.2f" % (s4 / 4)})
    v.append(d)
numeric("S38-05", "P5.4", 2, "A student finds the density of a metal five times. Her results, in g/cm³, are {r1}, {r2}, {r3}, {r4} and {r5}. "
        "Calculate the mean density, leaving out the anomalous result.", "g/cm³", v,
        "An anomalous result doesn't fit the pattern of the others. Leave it out, add the other four and divide by 4. Give the mean to the same number of decimal places as the data.\n"
        "Total = {sum4}\nTotal = {tot}\nMean = {tot} ÷ 4\nMean = {mean} g/cm³",
        ["anomalous result", "mean", "density"],
        wrong_from=["(r1+r2+r3+r4+r5)/5", "(r1+r2+r3+r4+r5)/4", "s4/5", "s4"])

mcq("S38-06", "P5.4", 2, "A student's five results for the density of a metal, in g/cm³, are 7.91, 7.88, 7.64, 7.90 and 7.93. Which result is anomalous?",
    [o("7.64 g/cm³", True),
     o("7.93 g/cm³", why="7.93 is the largest, but it is only 0.02 above 7.91: it agrees with the others. 7.64 is about 0.25 below the rest."),
     o("7.88 g/cm³", why="7.88 is close to 7.90 and 7.91. 7.64 is the one that doesn't fit."),
     o("7.91 g/cm³", why="7.91 sits right among 7.88, 7.90 and 7.93. 7.64 is the one far from the rest.")],
    "An anomalous result is one that doesn't fit the pattern of the others, not simply the largest. Four results lie between 7.88 and 7.93; 7.64 is well away from them.",
    ["anomalous result"], not_with=["S38-05"])

mcq("S38-07", "P5.4", 1, "How can a student find the volume of a small stone with an irregular shape?",
    [o("Lower it into water in a measuring cylinder and find the rise in the water level", True),
     o("Lower it into water in a measuring cylinder and read the final water level", why="The final level includes the water that was there first. The stone's volume is the rise: final level − starting level."),
     o("Measure its length, width and height with a ruler and multiply them", why="That only works for a regular shape such as a cuboid. An irregular stone's volume is found by displacing water."),
     o("Measure its length, width and height with a ruler and add them", why="Adding lengths gives a length, not a volume, and an irregular stone has no single length, width or height. Use water in a measuring cylinder.")],
    "An irregular solid pushes aside its own volume of water. Read the measuring cylinder before and after lowering the stone in: volume = final level − starting level.",
    ["displacement", "measuring cylinder", "volume"])

mcq("S38-08", "P5.4", 2, "A stone is too wide to fit into a measuring cylinder. How can a student find its volume?",
    [o("Lower it into a full displacement can and measure the volume of water that overflows", True),
     o("Lower it into a half-full displacement can and measure the volume of water that overflows", why="In a half-full can the water just rises: nothing overflows until it reaches the spout. Fill the can until water runs out of the spout first."),
     o("Lower it into a full displacement can and measure the volume of water left in the can", why="The water left in the can isn't the stone's volume. Collect the water that overflows and measure its volume."),
     o("Lower it into a half-full displacement can and measure the volume of water left in the can", why="Two slips: the can must be full to the spout, and it is the water that overflows that equals the stone's volume.")],
    "Fill a displacement (eureka) can until water runs out of the spout. Lower the stone in: the water that overflows has the same volume as the stone. Collect it in a measuring cylinder.",
    ["displacement can", "volume"], not_with=["S38-22"])

multi("S38-09", "P5.4", 2, "A student uses a displacement can and a measuring cylinder to find the volume of an object. Which of these are good practice? Choose all that apply.",
      [o("Fill the can until it overflows, then wait for the dripping to stop", True),
       o("Lower the object slowly into the can on a thread", True),
       o("Read the cylinder with your eye level with the bottom of the meniscus", True),
       o("Fill the can only up to the bottom of the spout, so none is spilt", why="Then the object must first raise the water up to the spout, so less water overflows than its volume. Fill the can until water runs out of the spout, and wait for the dripping to stop."),
       o("Collect the overflow in a beaker and read the scale on its side", why="The marks on a beaker are far apart and only rough. Collect the water in a measuring cylinder and read that."),
       o("Collect the overflow in a large measuring cylinder so none is lost", why="A large cylinder has big gaps between its marks, so a small volume is read less precisely. Use the smallest cylinder that holds the water.")],
      "Fill the can until it overflows and stops dripping, lower the object slowly on a thread so nothing splashes, collect the water in a small measuring cylinder and read it at eye level at the bottom of the meniscus.",
      ["displacement can", "meniscus"], not_with=["S38-22", "S38-10", "S38-11", "S38-23", "S38-15"])

cols("S38-10", "P5.4", 1, "How should a student read the volume of water in a measuring cylinder? Choose one answer in each column.",
     [("Where should her eye be?", [o("Level with the water surface", True),
                                    o("Level with the top of the cylinder", why="From there you look down at the water at an angle, which makes the reading wrong (a parallax error). Put your eye level with the water surface."),
                                    o("Above the water surface, looking down", why="Looking down at an angle makes the reading wrong (a parallax error). Put your eye level with the surface."),
                                    o("Above the top of the cylinder, looking down", why="Looking down into the cylinder you see the surface at a steep angle, a parallax error. Put your eye level with the water surface.")]),
      ("Which part of the surface should she read?", [o("The bottom of the meniscus", True),
                                                      o("The top of the meniscus", why="Water curves up where it touches the glass, so the top of the meniscus is at the edges. Read the lowest point, in the centre: the bottom of the meniscus."),
                                                      o("The middle of the meniscus", why="There is no fixed middle point to read. Read the lowest point of the curve, in the centre: the bottom of the meniscus."),
                                                      o("The edge, where the water touches the glass", why="Water curves up at the glass. Read the flat centre of the curve: the bottom of the meniscus.")])],
     "Eye level with the surface, reading the bottom of the meniscus. Just writing 'avoid parallax' isn't enough: say how.",
     ["meniscus", "parallax"], not_with=["S38-09", "S38-19"])

typed("S38-11", "P5.4", 1, "What is the name of the curved surface of the water in a measuring cylinder?", "One word",
      ["meniscus", "menisci", "concave meniscus", "meniscus curve", "a meniscus"],
      ["parallax", "surface tension", "curve", "surface", "bubble"],
      ["meniscus", "Meniscus", "the meniscus", "menicus", "meniscous", "miniscus", "menisci", "concave meniscus", "the bottom of the meniscus", "a curved meniscus"],
      ["parallax", "curve", "surface tension", "surface", "bubble"],
      "The curved surface is the meniscus. For water, read the volume at the bottom of the meniscus, with your eye level with it.",
      ["meniscus"],
      rw={"parallax": "Parallax is the error from reading the scale at an angle. The curved surface is the meniscus.",
          "surface tension": "Surface tension helps cause the curve, but the curved surface itself is called the meniscus.",
          "curve": "Give its name: the meniscus.",
          "surface": "Give the name of the curved surface: the meniscus.",
          "bubble": "A bubble is trapped air. The curved surface of the water is the meniscus."},
      accept_if=[["meniscus"]], reject_words=["not"],
      not_with=["S38-09", "S38-10", "S38-19"])

mcq("S38-12", "P5.4", 1, "How can a student find the mass of 50 cm³ of a liquid using a measuring cylinder and a balance?",
    [o("Measure the mass of the cylinder empty and then with the liquid in, and subtract the readings", True),
     o("Measure the mass of the cylinder empty and then with the liquid in, and add the readings", why="Adding counts the cylinder twice. The liquid's mass is (cylinder with liquid) − (empty cylinder)."),
     o("Measure the mass of the cylinder empty and then with the liquid in, and use the larger reading", why="The larger reading includes the cylinder's own mass. Subtract the mass of the empty cylinder."),
     o("Measure the mass of the cylinder empty and then with the liquid in, and take the mean reading", why="The mean of the two readings still includes the cylinder's mass. The liquid's mass is the difference between them.")],
    "Mass of liquid = mass of cylinder with liquid − mass of empty cylinder. (Or zero the balance with the empty cylinder on it.)",
    ["mass", "balance"], not_with=["S38-18"])

twotier("S38-13", "P5.4", 2,
        "A student lowers a stone into a measuring cylinder of water to find its volume. She then takes it out and, while it is still wet, measures its mass on a balance.",
        "How does this affect her value for the density of the stone?",
        [o("It is too high", True),
         o("It is too low", why="Water on the stone adds to the mass reading, and the volume reading isn't affected. A larger mass gives a larger density."),
         o("It is not affected", why="The water clinging to the stone is weighed too, so the mass reading is too large.")],
        "Why?",
        [o("The balance also weighs the water on the stone.", True, sup="It is too high"),
         o("Water on the stone adds to the volume reading.", why="The volume was read while the stone was under the water. Taking it out afterwards doesn't change that reading.", sup="It is too low"),
         o("Taking the stone out lowers the volume reading.", why="The volume was read before the stone came out, so this doesn't affect it.", sup="It is too high"),
         o("A wet stone gives the same balance reading as a dry one.", why="The balance weighs the water on the stone as well, so the reading is too big.", sup="It is not affected")],
        "Measure the mass of the dry stone first, then its volume. Weighing it wet adds the water's mass, so mass ÷ volume comes out too high.",
        ["density", "mass", "balance"], not_with=["S38-21"])

twotier("S38-14", "P5.4", 2, "An air bubble stays stuck to the underside of a stone in a measuring cylinder of water while the student reads the volume.",
        "How does this affect her value for the density of the stone?",
        [o("It is too low", True),
         o("It is too high", why="The bubble pushes water up as well, so the volume reading is too big. A bigger volume gives a smaller density."),
         o("It is not affected", why="The mass isn't affected, but the bubble raises the water level, so the volume is too big.")],
        "Why?",
        [o("The rise in water level includes the bubble's volume.", True, sup="It is too low"),
         o("The air in the bubble adds to the mass of the stone.", why="The mass is measured on the balance, without the bubble. Air has very little mass anyway.", sup="It is too high"),
         o("The bubble pushes water out of the cylinder.", why="No water leaves the cylinder. The bubble pushes the level up, adding to the volume reading.", sup="It is too high"),
         o("Air has almost no mass, so nothing changes.", why="The mass hardly changes, but the bubble takes up space, so the volume reads too big.", sup="It is not affected")],
        "The bubble takes up space, so the water rises by more than the stone's volume. Volume too big, so mass ÷ volume is too small. Shake or tap the stone to free bubbles.",
        ["density", "displacement"], not_with=["S38-21"])

mcq("S38-15", "P5.4", 2, "A student finds the volume of a small stone in a 250 cm³ measuring cylinder marked every 2 cm³. The water rises by only 6 cm³. Which change would most improve her volume measurement?",
    [o("Use a 25 cm³ measuring cylinder marked every 0.5 cm³", True),
     o("Use a 500 cm³ measuring cylinder marked every 5 cm³", why="Bigger gaps between marks make the reading less precise. Use a narrower cylinder with smaller divisions."),
     o("Use more water in the same measuring cylinder", why="The amount of water doesn't change the size of the divisions. The reading is still to the nearest 2 cm³ or so."),
     o("Use less water in the same measuring cylinder", why="The amount of water doesn't change the size of the divisions, and the stone must still be fully covered.")],
    "For a small volume, use a narrow measuring cylinder with small divisions: a 6 cm³ rise read to ±0.5 cm³ is far better than to ±2 cm³.",
    ["measuring cylinder", "precise"])

mcq("S38-16", "P5.4", 2, "A student repeats her density measurement several times and calculates a mean. Why is this good practice?",
    [o("To reduce the effect of random errors", True),
     o("To remove a zero error on the balance", why="A zero error is the same in every reading, so repeating doesn't remove it. Zero the balance before you start."),
     o("To make sure it is a fair test", why="A fair test means changing only one variable and keeping the others the same. Repeating doesn't do that."),
     o("To make each reading more precise", why="Each reading is still limited by the instrument's divisions. Repeating and taking a mean reduces the effect of random errors.")],
    "Repeat, leave out any anomalous results, then calculate a mean. This reduces the effect of random errors, not an error that is the same each time.",
    ["mean", "anomalous result", "random error"], not_with=["S38-05"])

mcq("S38-17", "P5.4", 3, "A cork floats on water. How can a student use a measuring cylinder of water to find the cork's volume?",
    [o("Tie on a sinker; subtract the sinker's own rise from the total rise", True),
     o("Tie on a sinker; use the total rise with both the cork and the sinker", why="That rise includes the sinker's volume too. Subtract the rise with the sinker alone."),
     o("Let it float; use the rise in the water level while it floats", why="A floating cork is only partly under the water, so the rise is less than its volume."),
     o("Let it float; double the rise in the water level while it floats", why="You can't know that exactly half the cork is under the water. Hold it fully under with a sinker instead.")],
    "The sinker holds the cork fully under the water. Rise with cork and sinker − rise with sinker alone = volume of the cork.",
    ["displacement", "volume"])

mcq("S38-18", "P5.4", 1, "A student puts an empty beaker on a balance and presses the zero (tare) button. She then pours 100 cm³ of oil into the beaker. What does the balance now show?",
    [o("The mass of the oil only", True),
     o("The mass of the beaker and the oil", why="Zeroing with the beaker on takes away its mass, so only the oil's mass is shown."),
     o("The mass of the beaker only", why="The beaker's mass was set to zero. The reading now is the oil that was added."),
     o("The weight of the oil in newtons", why="A balance reads mass, in g or kg. Weight is measured in newtons with a newtonmeter.")],
    "Zeroing (taring) a balance with the empty container on it means the reading is the mass of whatever is added: here, the oil.",
    ["balance", "mass"], not_with=["S38-12"])

# ---- Spot the error (Star check) ----
spot("S38-19", "P5.4", 2, "A student describes how she finds the volume of a stone.",
     ["Measure the mass of the dry stone on a balance.",
      "Half fill a measuring cylinder with water and read the volume.",
      "Lower the stone into the water on a thread.",
      "Read the new volume, looking down from above, at the top of the meniscus.",
      "Subtract the first volume from the new volume."], 3,
     [o("Read the new volume with your eye level, at the bottom of the meniscus.", True),
      o("Read the new volume with your eye level, at the top of the meniscus.", why="Eye level is right, but read the bottom of the meniscus, not the edge where the water climbs the glass."),
      o("Read the new volume, looking up from below, at the bottom of the meniscus.", why="The bottom of the meniscus is right, but looking up at an angle gives a parallax error. Put your eye level with the surface."),
      o("Read the new volume, looking up from below, at the top of the meniscus.", why="Two slips: looking up at an angle gives a parallax error, and the reading is taken at the bottom of the meniscus.")],
     "Read a measuring cylinder with your eye level with the surface, at the bottom of the meniscus. Examiners give no credit for just 'avoid parallax'.",
     ["meniscus", "parallax"], not_with=["S38-10", "S38-11"])

spot("S38-20", "P5.4", 2, "A student describes how she finds the density of a metal cube.",
     ["Measure the mass of the cube on a balance.",
      "Measure the length of one side with a ruler.",
      "Volume = side × 3",
      "Density = mass ÷ volume"], 2,
     [o("Volume = side × side × side", True),
      o("Volume = side × side × 3", why="side × side is the area of one face; multiplying it by 3 doesn't give a volume. Volume = side × side × side."),
      o("Volume = side × side", why="That is the area of one face. A cube's volume is side × side × side."),
      o("Volume = 6 × side × side", why="That is the total area of the six faces, not the volume. Volume = side × side × side.")],
     "A cube's volume is side cubed: side × side × side (for a cuboid, length × width × height), not side × 3.",
     ["volume", "regular solid"])

# ---- more practical knowledge ----
multi("S38-21", "P5.4", 3, "A student finds the density of a stone by measuring its mass, then lowering it into a measuring cylinder of water. Which of these would make her value for the density too low? Choose all that apply.",
      [o("An air bubble trapped under the stone", True),
       o("Reading the starting water level too low", True),
       o("Reading the final water level too low", why="A final reading that is too low makes the rise too small: the volume is too small, so the density is too high."),
       o("Water splashing out as the stone goes in", why="Lost water makes the rise too small: the volume is too small, so the density comes out too high."),
       o("Measuring the mass while the stone is wet", why="Water on the stone makes the mass too big, so the density comes out too high.")],
      "Density = mass ÷ volume. It comes out too low if the volume is too big (a bubble, or a starting level read too low) or the mass too small.",
      ["density", "displacement"], not_with=["S38-13", "S38-14"])

typed("S38-22", "P5.4", 1, "Name the can with a spout near the top, used to find the volume of an object from the water that overflows.", "One or two words",
      ["displacement can", "eureka can", "overflow can", "displacement vessel", "eureka vessel", "overflow vessel", "eureka", "displacement cans",
       "eureka cans", "overflow cans", "displacement container", "overflow container", "eureka container", "eureka jar", "displacement jar"],
      ["measuring cylinder", "beaker", "burette", "pipette", "flask", "conical flask", "measuring jug", "can", "jug"],
      ["displacement can", "Displacement can", "eureka can", "Eureka can", "overflow can", "a displacement can", "displacment can", "eureka", "eurika can",
       "displacement vessel", "the eureka can"],
      ["measuring cylinder", "beaker", "burette", "can", "jug", "pipette"],
      "A displacement can (also called a eureka can or overflow can) is filled until water runs from the spout. An object lowered in pushes out its own volume of water.",
      ["displacement can"],
      rw={"measuring cylinder": "A measuring cylinder measures the overflow, but the can with the spout is the displacement (eureka) can.",
          "beaker": "A beaker has no spout near the top. The can is a displacement (eureka) can.",
          "burette": "A burette measures liquid let out through a tap. The can with a spout is a displacement (eureka) can.",
          "pipette": "A pipette measures out a fixed volume of liquid. The can with a spout is a displacement (eureka) can.",
          "flask": "Give its name: a displacement (eureka) can.",
          "conical flask": "A conical flask has no spout. The can with a spout is a displacement (eureka) can.",
          "measuring jug": "Give its name: a displacement (eureka) can.",
          "can": "Say which can: a displacement (eureka) can.",
          "jug": "Give its name: a displacement (eureka) can."},
      not_with=["S38-08", "S38-09", "S38-23"])

twotier("S38-23", "P5.4", 2, "A student fills a displacement can only up to just below the spout. She then lowers a stone into the can and collects the water that overflows.",
        "How does the volume of water collected compare with the volume of the stone?",
        [o("It is smaller", True),
         o("It is larger", why="The stone can only push out water equal to its own volume, and some of that just raised the level to the spout."),
         o("It is the same", why="That is only true if the can starts full to the spout. Here part of the stone's volume first raises the water to the spout.")],
        "Why?",
        [o("Part of the stone's volume first raises the water up to the spout.", True, sup="It is smaller"),
         o("The stone pushes out extra water as well as its own volume.", why="An object can only push aside its own volume of water.", sup="It is larger"),
         o("The stone always pushes out its own volume of water from the spout.", why="It always pushes aside its own volume, but only the part above the spout level runs out.", sup="It is the same")],
        "Fill a displacement can until water runs out of the spout and stops dripping. Only then does the overflow equal the object's volume.",
        ["displacement can", "volume"], not_with=["S38-09", "S38-22"])

# ---- Spot the error practice set ----
spot("S38-61", "P5.4", 2, "A student describes how she finds the density of a liquid.",
     ["Put an empty measuring cylinder on a balance and record its mass.",
      "Pour in some liquid and read its volume at eye level, at the bottom of the meniscus.",
      "Record the new mass shown on the balance.",
      "Density = new mass ÷ volume of liquid"], 3,
     [o("Density = (new mass − empty mass) ÷ volume of liquid", True),
      o("Density = (new mass + empty mass) ÷ volume of liquid", why="Adding counts the cylinder twice. The liquid's mass is the new mass − the empty mass."),
      o("Density = volume of liquid ÷ (new mass − empty mass)", why="The liquid's mass is right, but density = mass ÷ volume, not volume ÷ mass."),
      o("Density = volume of liquid ÷ (new mass + empty mass)", why="Two slips: subtract the empty mass, and put the mass on top.")],
     "The new mass includes the cylinder.\nMass of liquid = new mass − empty mass\nDensity = mass of liquid ÷ volume\nUsing the full mass is a common exam mistake.",
     ["density", "mass"], practice=True)

spot("S38-62", "P5.4", 2, "A student describes how she finds the volume of a stone.",
     ["Measure the mass of the dry stone on a balance.",
      "Half fill a measuring cylinder with water and read the level.",
      "Drop the stone into the cylinder from the top.",
      "Read the new level at eye level, at the bottom of the meniscus.",
      "Volume of stone = new level − first level"], 2,
     [o("Lower the stone on a thread until it is fully under the water.", True),
      o("Lower the stone on a thread until it is half under the water.", why="Only the part under the water pushes water aside. The stone must be fully under."),
      o("Drop the stone in from the top so that it is fully under the water.", why="Dropping it can splash water out (and crack the glass), so the rise is too small. Lower it gently."),
      o("Drop the stone in from the top so that it is half under the water.", why="Two slips: dropping splashes water out, and the stone must be fully under the water.")],
     "Lower the stone gently on a thread so no water splashes out, and make sure it is fully under the water before reading the level.",
     ["displacement", "measuring cylinder"], practice=True)

spot("S38-63", "P5.4", 2, "A student describes how she finds the volume of a large object.",
     ["Fill a displacement can with water up to just below the spout.",
      "Place an empty measuring cylinder under the spout.",
      "Lower the object into the can on a thread.",
      "Read the volume of water collected in the measuring cylinder."], 0,
     [o("Fill a displacement can until water runs out of the spout, then wait until it stops dripping.", True),
      o("Fill a displacement can until water runs out of the spout, then put the cylinder under it at once.", why="Filling to the spout is right, but the last drips would land in the cylinder and add to the volume. Wait for the dripping to stop."),
      o("Fill a displacement can halfway, then wait until the water is still.", why="Nothing overflows until the water reaches the spout, so the collected volume would be too small. Fill it until it overflows."),
      o("Fill a displacement can halfway, then put the cylinder under it at once.", why="The can must be full to the spout, or part of the object's volume just raises the water level.")],
     "Fill the can until water runs out of the spout and wait for the dripping to stop. Then every cm³ of the object pushes out a cm³ of water into the cylinder.",
     ["displacement can", "volume"], practice=True)

spot("S38-64", "P5.4", 2, "A stone of mass 52 g is lowered into a measuring cylinder. The water level rises from 48 cm³ to 68 cm³. A student calculates its density.",
     ["m = 52 g", "V = 68 − 48", "= 20 cm³", "ρ = m ÷ V", "= 20 ÷ 52", "= 0.38 g/cm³"], 4,
     [o("= 52 ÷ 20", True),
      o("= 52 ÷ 68", why="68 cm³ is the final level, which includes the water. The stone's volume is the rise: 20 cm³."),
      o("= 68 ÷ 52", why="That divides the final level by the mass. The volume is 20 cm³, so ρ = 52 ÷ 20."),
      o("= 52 × 20", why="Density = mass ÷ volume: divide.")],
     "Line 4 is right, but the numbers were substituted the wrong way round.\nρ = m ÷ V\n= 52 ÷ 20\n= 2.6 g/cm³\nCheck: a stone is denser than water (1 g/cm³), so 0.38 g/cm³ can't be right.",
     ["density"], carried=[5], practice=True)


# =====================================================================
# S39 Pressure (P5.5: know and use pressure = force / area)
# =====================================================================

mcq("S39-01", "P5.5", 1, "Which equation links area, force and pressure?",
    [o("pressure = force ÷ area", True),
     o("pressure = area ÷ force", why="That is upside down. Pressure is the force on each unit of area: force ÷ area."),
     o("area = pressure ÷ force", why="Rearranging pressure = force ÷ area gives area as force ÷ pressure: force goes on top."),
     o("force = area ÷ pressure", why="Rearranging pressure = force ÷ area gives force as pressure × area, not a divide.")],
    "Pressure = force ÷ area\np = F ÷ A\nIt is the force acting on each square metre.",
    ["pressure", "force", "area"], not_with=["S39-02", "S39-20", "S39-21", "S39-22"])

typed("S39-02", "P5.5", 1, "Complete the sentence. Pressure is the force acting per unit ________.", "One word",
      ["area", "surface area", "unit area", "areas", "per unit area", "cross-sectional area",
       "cross sectional area", "contact area", "area of contact", "surface area in contact"],
      ["volume", "mass", "length", "distance", "time", "weight", "surface", "depth", "height",
       "square metre", "square metres", "metre squared", "metres squared", "m2", "m²", "m^2", "cm2", "cm²", "square meter"],
      ["area", "Area", "the area", "unit area", "surface area", "aera", "areas", "per unit area", "cross-sectional area", "contact area"],
      ["volume", "mass", "length", "time", "weight", "distance", "square metre", "metres squared", "m2", "m²"],
      "Pressure is the force per unit area: p = F ÷ A, in N/m² (pascals).",
      ["pressure", "area"],
      rw={"volume": "Mass per unit volume is density. Pressure is force per unit area.",
          "mass": "Pressure is force per unit area, not per unit mass.",
          "length": "Force per unit length isn't pressure. Pressure is force per unit area, in N/m².",
          "distance": "Force × distance is work done. Pressure is force per unit area.",
          "time": "Pressure is force per unit area, not per unit time.",
          "weight": "Weight is itself a force. Pressure is force per unit area.",
          "surface": "Say what is measured: the area the force acts on.",
          "depth": "Pressure in a liquid depends on depth, but pressure is defined as force per unit area.",
          "height": "Pressure is defined as force per unit area.",
          "square metre": "That is a unit of area. The word that fits is the quantity: area.",
          "square metres": "That is a unit of area. The word that fits is the quantity: area.",
          "metre squared": "That is a unit of area. The word that fits is the quantity: area.",
          "metres squared": "That is a unit of area. The word that fits is the quantity: area.",
          "square meter": "That is a unit of area. The word that fits is the quantity: area.",
          "m2": "That is a unit of area. The word that fits is the quantity: area.",
          "m²": "That is a unit of area. The word that fits is the quantity: area.",
          "m^2": "That is a unit of area. The word that fits is the quantity: area.",
          "cm2": "That is a unit of area. The word that fits is the quantity: area.",
          "cm²": "That is a unit of area. The word that fits is the quantity: area."},
      not_with=["S39-01"])

typed("S39-03", "P5.5", 1, "What is the name of the unit of pressure?", "One word",
      ["pascal", "pascals", "pa", "pascal (pa)", "pascals (pa)", "newton per square metre", "newtons per square metre", "newton per metre squared",
       "newtons per metre squared", "newtons per square meter", "newtons per meter squared", "n/m2", "n m-2", "n/m²", "n/m^2"],
      ["newton", "newtons", "n", "joule", "joules", "watt", "watts", "pressure", "newton metre", "kilogram", "atmosphere",
       "kpa", "kilopascal", "kilopascals"],
      ["pascal", "Pascal", "pascals", "Pa", "pa", "pascel", "paskal", "newtons per square metre", "N/m2", "pascal (Pa)", "N/m²", "N/m^2"],
      ["newton", "N", "joule", "watt", "pressure", "newton metre", "Nm", "kilogram", "kPa", "kilopascal"],
      "Pressure is measured in pascals (Pa). 1 Pa = 1 N/m²: a force of 1 N on each square metre.",
      ["pascal", "pressure"],
      rw={"newton": "The newton is the unit of force. Pressure is force ÷ area, in pascals (N/m²).",
          "newtons": "The newton is the unit of force. Pressure is force ÷ area, in pascals (N/m²).",
          "n": "N is the unit of force. Pressure is in pascals, Pa.",
          "joule": "The joule is the unit of energy. Pressure is in pascals.",
          "joules": "The joule is the unit of energy. Pressure is in pascals.",
          "watt": "The watt is the unit of power. Pressure is in pascals.",
          "watts": "The watt is the unit of power. Pressure is in pascals.",
          "pressure": "That is the quantity. Its unit is the pascal (Pa).",
          "newton metre": "Newton × metre is a unit of work or moment. Pressure is newtons ÷ square metres: the pascal.",
          "kilogram": "The kilogram is the unit of mass. Pressure is in pascals.",
          "atmosphere": "The SI unit of pressure is the pascal (Pa).",
          "kpa": "A kilopascal is 1000 Pa. The unit itself is the pascal (Pa).",
          "kilopascal": "A kilopascal is 1000 Pa. The unit itself is the pascal (Pa).",
          "kilopascals": "A kilopascal is 1000 Pa. The unit itself is the pascal (Pa)."},
      not_with=["S39-04", "S39-14"])

_U = ["pascal (Pa)", "newton (N)", "square metre (m²)", "joule (J)"]
cols("S39-04", "P5.5", 1, "What is the SI unit of each quantity? Choose one answer in each column.",
     [("Pressure", [o(_U[0], True), o(_U[1], why="The newton is the unit of force. Pressure is force ÷ area, in pascals."),
                    o(_U[2], why="The square metre is the unit of area. Pressure is in pascals (N/m²)."),
                    o(_U[3], why="The joule is the unit of energy. Pressure is in pascals.")]),
      ("Force", [o(_U[0], why="The pascal is the unit of pressure. Force is in newtons."), o(_U[1], True),
                 o(_U[2], why="The square metre is the unit of area. Force is in newtons."),
                 o(_U[3], why="The joule is the unit of energy. Force is in newtons.")]),
      ("Area", [o(_U[0], why="The pascal is the unit of pressure. Area is in square metres."),
                o(_U[1], why="The newton is the unit of force. Area is in square metres."), o(_U[2], True),
                o(_U[3], why="The joule is the unit of energy. Area is in square metres.")])],
     "Pressure in pascals (Pa), force in newtons (N), area in square metres (m²). 1 Pa = 1 N/m².",
     ["pascal", "pressure"], not_with=["S39-03"])

# ---- p = F / A ----
v = []
for txt, Fg, Ag, unitA, b in [
        ("A crate of weight 600 N rests on an area of 0.30 m².", 600, 0.30, "m²", 0),
        ("A wardrobe of weight 1200 N stands on legs with a total area of 0.040 m².", 1200, 0.040, "m²", 0),
        ("A box of weight 50 N rests on an area of 0.020 m².", 50, 0.020, "m²", 0),
        ("A car of weight 12 000 N rests on tyres with a total area of 0.060 m² in contact with the road.", 12000, 0.060, "m²", 0),
        ("A student of weight 540 N stands on an area of 0.036 m².", 540, 0.036, "m²", 0),
        ("A table of weight 240 N stands on legs with a total area of 0.0060 m².", 240, 0.0060, "m²", 0),
        ("A box of weight 60 N rests on an area of 300 cm².", 60, 300, "cm²", 1),
        ("A book of weight 12 N lies on an area of 400 cm².", 12, 400, "cm²", 1),
        ("A suitcase of weight 150 N rests on an area of 500 cm².", 150, 500, "cm²", 1),
        ("A chair of weight 80 N stands on legs with a total area of 16 cm².", 80, 16, "cm²", 1),
        ("A student of weight 600 N stands on an area of 400 cm².", 600, 400, "cm²", 1),
        ("A can of drink of weight 4.0 N stands on an area of 40 cm².", 4.0, 40, "cm²", 1),
        ("A crate of mass 50 kg rests on an area of 250 cm². Take g = 10 N/kg.", 50, 250, "cm²", 2),
        ("A box of mass 12 kg rests on an area of 400 cm². Take g = 10 N/kg.", 12, 400, "cm²", 2),
        ("A piano of mass 270 kg stands on wheels with a total area of 36 cm². Take g = 10 N/kg.", 270, 36, "cm²", 2),
        ("A suitcase of mass 18 kg rests on an area of 720 cm². Take g = 10 N/kg.", 18, 720, "cm²", 2),
        ("A statue of mass 450 kg stands on a base of area 1500 cm². Take g = 10 N/kg.", 450, 1500, "cm²", 2),
        ("A washing machine of mass 72 kg stands on feet with a total area of 160 cm². Take g = 10 N/kg.", 72, 160, "cm²", 2)]:
    F = Fg * 10 if b == 2 else Fg
    A = Ag / 10000 if unitA == "cm²" else Ag
    import re as _re
    f0 = _re.search(r"(?:weight|mass) ([\d .]+?) (?:N|kg)", txt).group(1)
    a0 = _re.search(r"area (?:of )?([\d.]+) ", txt).group(1)
    v.append({"txt": txt, "Fg": Fg, "Ag": Ag, "answer": r6(F / A), "_b": b,
              "f0": f0, "a0": a0, "F": sp(F), "Am": sp(round(A, 10)), "ans": fa(F / A)})
numeric("S39-05", "P5.5", 1, "{txt} Calculate the pressure exerted.", "Pa", v,
        "Pressure = force ÷ area, with the force in N and the area in m².\n1 cm² = 0.0001 m², so divide cm² by 10 000.\nThe force from a mass is its weight: W = m × g.",
        ["pressure", "unit conversion"],
        wrong_from=["Fg/Ag", "Ag/Fg", "Fg*Ag", "Fg/(Ag/100)", "Fg/(Ag/10000)", "Fg*10/Ag", "Fg*10/(Ag/100)", "Fg*10/(Ag/10000)", "Fg/Ag/10000", "Fg/(Ag/1000)"])
_split_by("S39-05", notes=("newtons and m²", "area in cm²", "mass and cm²"))
_set("S39-05a", feedback="p = F ÷ A\np = {f0} ÷ {a0}\np = {ans} Pa\nWith the force in N and the area in m², the pressure is in Pa (N/m²).")
_set("S39-05b", feedback="Change the area to m² first: 1 m² = 10 000 cm².\nA = {a0} ÷ 10 000\nA = {Am} m²\np = F ÷ A\np = {f0} ÷ {Am}\np = {ans} Pa")
_set("S39-05c", feedback="The force is the weight, and the area must be in m² (1 m² = 10 000 cm²).\nW = m × g\nW = {f0} × 10\nW = {F} N\nA = {a0} ÷ 10 000\nA = {Am} m²\n"
                         "p = F ÷ A\np = {F} ÷ {Am}\np = {ans} Pa")

# ---- F = p x A ----
v = []
for ps, pu, As, au, b in [("2500", "Pa", "0.40", "m²", 0), ("20 000", "Pa", "0.040", "m²", 0), ("100 000", "Pa", "0.0020", "m²", 0),
                          ("800", "Pa", "1.5", "m²", 0), ("15 000", "Pa", "0.020", "m²", 0), ("40 000", "Pa", "0.0050", "m²", 0),
                          ("12", "kPa", "0.050", "m²", 1), ("250", "kPa", "0.0040", "m²", 1), ("3.5", "kPa", "2.0", "m²", 1),
                          ("100", "kPa", "0.25", "m²", 1), ("40", "kPa", "0.015", "m²", 1), ("8.0", "kPa", "0.60", "m²", 1),
                          ("20 000", "Pa", "150", "cm²", 2), ("100 000", "Pa", "2.0", "cm²", 2), ("50 000", "Pa", "40", "cm²", 2),
                          ("300 000", "Pa", "5.0", "cm²", 2), ("15 000", "Pa", "200", "cm²", 2), ("250 000", "Pa", "8.0", "cm²", 2)]:
    pg, Ag = num(ps), num(As)
    p = pg * (1000 if pu == "kPa" else 1)
    A = Ag / (10000 if au == "cm²" else 1)
    v.append({"p": "%s %s" % (ps, pu), "A": "%s %s" % (As, au), "pg": pg, "Ag": Ag, "answer": r6(p * A), "_b": b,
              "p0": ps, "a0": As, "pP": sp(p), "Am": sp(round(A, 10)), "ans": fa(p * A)})
numeric("S39-06", "P5.5", 1, "A pressure of {p} acts on an area of {A}. Calculate the force on this area.", "N", v,
        "Change to Pa and m² first.\n1 kPa = 1000 Pa\n1 cm² = 0.0001 m²\nPut the numbers into p = F ÷ A, then rearrange: multiply the pressure by the area to find the force.",
        ["pressure", "force", "rearranging"],
        wrong_from=["pg*Ag", "pg/Ag", "Ag/pg", "pg*1000*Ag", "pg*Ag/10000", "pg*Ag/100", "pg*100*Ag", "pg*Ag*10000", "pg/(Ag/10000)", "pg*1000/Ag"])
_split_by("S39-06", notes=("Pa and m²", "kPa to convert", "area in cm²"))
_set("S39-06a", feedback="p = F ÷ A\n{p0} = F ÷ {a0}\nF = {p0} × {a0}\nF = {ans} N\nPa × m² gives N.")
_set("S39-06b", feedback="Change the pressure to Pa first: 1 kPa = 1000 Pa.\np = {pP} Pa\np = F ÷ A\n{pP} = F ÷ {a0}\nF = {pP} × {a0}\nF = {ans} N")
_set("S39-06c", feedback="Change the area to m² first: 1 m² = 10 000 cm².\nA = {a0} ÷ 10 000\nA = {Am} m²\np = F ÷ A\n{p0} = F ÷ {Am}\nF = {p0} × {Am}\nF = {ans} N")

# ---- A = F / p ----
v = []
for Fg, pg, pu, b in [(600, 20000, "Pa", 0), (900, 3000, "Pa", 0), (75, 2500, "Pa", 0), (1200, 400, "Pa", 0), (4500, 15000, "Pa", 0), (80, 40000, "Pa", 0),
                      (600, 30, "kPa", 1), (2400, 1.2, "kPa", 1), (500, 250, "kPa", 1), (7200, 24, "kPa", 1), (18000, 150, "kPa", 1), (90, 4.5, "kPa", 1),
                      (600, 40000, "Pa", 2), (50, 100000, "Pa", 2), (240, 30000, "Pa", 2), (2000, 250000, "Pa", 2), (45, 15000, "Pa", 2), (700, 35000, "Pa", 2)]:
    p = pg * (1000 if pu == "kPa" else 1)
    A = Fg / p * (10000 if b == 2 else 1)
    ps = ("%g" % pg) if isinstance(pg, float) else sp(pg)
    v.append({"F": sp(Fg), "p": "%s %s" % (ps, pu), "Fg": Fg, "pg": pg, "answer": r6(A), "_b": b,
              "p0": ps, "pP": sp(p), "Am": fa(Fg / p), "ans": fa(A)})
numeric("S39-07", "P5.5", 2, "A force of {F} N produces a pressure of {p}. Calculate the area the force acts on, in m².", "m²", v,
        "Change the pressure to Pa first: 1 kPa = 1000 Pa.\nPut the numbers into p = F ÷ A, with the force in N, then rearrange: divide the force by the pressure to find the area.",
        ["pressure", "area", "rearranging"],
        wrong_from=["Fg/pg", "pg/Fg", "Fg*pg", "Fg/(pg*1000)", "Fg/pg*10000", "Fg/pg*100", "Fg/pg/10000", "Fg/pg*1000", "Fg/(pg*1000)*10000"])
_split_by("S39-07", notes=("N and Pa", "kPa to convert", "answer in cm²"), levels=(2, 2, 3))
_set("S39-07a", level=1, feedback="p = F ÷ A\n{p0} = {F} ÷ A\nA = {F} ÷ {p0}\nA = {ans} m²")
_set("S39-07b", feedback="Change the pressure to Pa first: 1 kPa = 1000 Pa.\np = {pP} Pa\np = F ÷ A\n{pP} = {F} ÷ A\nA = {F} ÷ {pP}\nA = {ans} m²")
_set("S39-07c", unit={"show": "cm²"}, stem="A force of {F} N produces a pressure of {p}. Calculate the area the force acts on, in cm².",
     feedback="Newtons ÷ pascals gives the area in m². Then 1 m² = 10 000 cm², so multiply by 10 000 for cm².\n"
              "p = F ÷ A\n{p0} = {F} ÷ A\nA = {F} ÷ {p0}\nA = {Am} m²\nA = {Am} × 10 000\nA = {ans} cm²")

v = []
for A in ["250", "40", "1500", "6.0", "80 000", "0.50"]:
    v.append({"A": A, "Ag": num(A), "answer": r6(num(A) / 10000), "ans": fa(num(A) / 10000)})
numeric("S39-08", "P5.5", 2, "An area is {A} cm². What is this area in m²?", "m²", v,
        "There are 100 cm in 1 m, so:\n1 m² = 100 cm × 100 cm\n= 10 000 cm²\nDivide cm² by 10 000 to get m².\nA = {A} ÷ 10 000\nA = {ans} m²",
        ["area", "unit conversion"], wrong_from=["Ag/100", "Ag/1000", "Ag*10000", "Ag/1000000", "Ag*100"])

v = []
for m, a in [(66, 150), (60, 200), (80, 250), (75, 150), (56, 140), (63, 175)]:
    v.append({"m": m, "a": a, "answer": r6(m * 10 / (2 * a / 10000)), "W": str(m * 10), "a2": str(2 * a), "Am": sp(2 * a / 10000), "ans": fa(m * 10 / (2 * a / 10000))})
numeric("S39-09", "P5.5", 3, "A student of mass {m} kg stands still on both feet. Each foot has an area of {a} cm² in contact with the floor. Take g = 10 N/kg. "
        "Calculate the pressure on the floor.", "Pa", v,
        "The force is the weight. The area is both feet, changed to m² (÷ 10 000).\nW = m × g\nW = {m} × 10\nW = {W} N\nA = 2 × {a}\nA = {a2} cm²\nA = {a2} ÷ 10 000\nA = {Am} m²\n"
        "p = F ÷ A\np = {W} ÷ {Am}\np = {ans} Pa",
        ["pressure", "weight", "unit conversion"],
        wrong_from=["m*10/(a/10000)", "m/(2*a/10000)", "m*10/(2*a)", "m*10/(2*a/100)", "m/(a/10000)", "m*10/a", "(2*a/10000)/(m*10)"])

v = []
for th, Fg, Ag in [("An elephant of weight 48 000 N stands on four feet with a total area of 4800 cm².", 48000, 4800),
                   ("A horse of weight 6000 N stands on four hooves with a total area of 500 cm².", 6000, 500),
                   ("A student of weight 540 N stands on shoes with a total area of 270 cm².", 540, 270),
                   ("A car of weight 14 000 N rests on four tyres with a total area of 700 cm² in contact with the road.", 14000, 700),
                   ("A table of weight 900 N stands on legs with a total area of 450 cm².", 900, 450),
                   ("A camel of weight 6000 N stands on four feet with a total area of 1200 cm².", 6000, 1200)]:
    v.append({"txt": th, "Fg": Fg, "Ag": Ag, "answer": r6(Fg / Ag), "F": sp(Fg), "ans": fa(Fg / Ag)})
numeric("S39-10", "P5.5", 2, "{txt} Calculate the pressure on the ground in N/cm².", "N/cm²", v,
        "Newtons ÷ cm² gives N/cm²: no conversion is needed.\np = F ÷ A\np = {F} ÷ {Ag}\np = {ans} N/cm²\n(In Pa it would be 10 000 times bigger, since 1 N/cm² = 10 000 Pa.)",
        ["pressure", "unit conversion"], wrong_from=["Ag/Fg", "Fg*Ag", "Fg/(Ag/10000)", "Fg/Ag/10000", "Fg/Ag/4", "Fg/(Ag/100)"])

twotier("S39-11", "P5.5", 2, "A walker sinks into deep snow. She puts on snowshoes, which are much wider than her boots.",
        "What happens to the pressure on the snow?",
        [o("It decreases", True),
         o("It increases", why="The snowshoes add only a little weight, but they spread it over a much larger area, so the pressure falls."),
         o("It stays the same", why="Her weight is the same, but the area is larger. Pressure = force ÷ area, so it falls.")],
        "Why?",
        [o("The same force is spread over a bigger area.", True, sup="It decreases"),
         o("A larger area always gives a larger pressure.", why="Pressure = force ÷ area: for the same force, a larger area gives a smaller pressure.", sup="It increases"),
         o("Her weight hasn't changed, so the pressure can't change.", why="Pressure depends on the area too: p = F ÷ A. A larger area gives a smaller pressure.", sup="It stays the same"),
         o("The snowshoes reduce her weight on the snow.", why="Her weight (the force) is the same. It is the larger area that lowers the pressure.", sup="It decreases")],
        "Pressure = force ÷ area. The force (her weight) stays the same; the area gets larger, so the pressure gets smaller. A full answer states the formula, that the force is unchanged, and what happens to the area.",
        ["pressure", "force", "area"])

mcq("S39-12", "P5.5", 2, "A sharp knife and a blunt knife are pushed onto some bread with the same force. Why does the sharp knife cut more easily?",
    [o("The force acts on a smaller area, so the pressure is greater.", True),
     o("The force acts on a larger area, so the pressure is greater.", why="A sharp edge is thinner, so the area is smaller. And a larger area would give a smaller pressure."),
     o("The force acts on a smaller area, so the pressure is smaller.", why="The smaller area is right, but pressure = force ÷ area, so a smaller area gives a greater pressure."),
     o("The force acts on a larger area, so the pressure is smaller.", why="A sharp edge has a smaller area than a blunt one, which gives a greater pressure.")],
    "Same force on a smaller area gives a greater pressure (p = F ÷ A), which is enough to cut the bread.",
    ["pressure", "area"])

mcq("S39-13", "P5.5", 2, "Which of these would double the pressure on a surface?",
    [o("The same force on half the area", True),
     o("The same force on twice the area", why="Spreading the same force over twice the area halves the pressure."),
     o("Twice the force on twice the area", why="Both double, so force ÷ area stays the same."),
     o("Half the force on half the area", why="Both halve, so force ÷ area stays the same.")],
    "Pressure = force ÷ area. Halving the area for the same force doubles the pressure. Changing force and area by the same factor leaves the pressure the same.",
    ["pressure", "force", "area"])

multi("S39-14", "P5.5", 2, "Which of these is a pressure of 1 Pa? Choose all that apply.",
      [o("1 N/m²", True),
       o("A force of 2 N on an area of 2 m²", True),
       o("A force of 0.01 N on an area of 100 cm²", True),
       o("1 kg/m²", why="The kilogram is a unit of mass. Pressure uses a force in newtons: 1 Pa = 1 N/m²."),
       o("A force of 1 N on an area of 0.5 m²", why="1 ÷ 0.5 = 2 Pa. A smaller area than 1 m² gives a pressure bigger than 1 Pa."),
       o("A force of 100 N on an area of 100 cm²", why="100 cm² = 0.01 m², so 100 ÷ 0.01 gives 10 000 Pa. Change cm² to m² before dividing.")],
      "1 Pa = 1 N/m²: any force in N ÷ area in m² that comes to 1.\n100 cm² = 0.01 m², so 0.01 N on 100 cm² is 1 Pa, but 100 N on 100 cm² is 10 000 Pa.",
      ["pascal", "pressure"], not_with=["S39-03", "S39-04"])

twotier("S39-15", "P5.5", 2, "A brick measures 20 cm × 10 cm × 5 cm. It can rest on a table on any of its faces.",
        "Which face down gives the greatest pressure on the table?",
        [o("The 10 cm × 5 cm face", True),
         o("The 20 cm × 10 cm face", why="That is the largest face. The same weight on a larger area gives the smallest pressure."),
         o("The 20 cm × 5 cm face", why="That face is 100 cm². The 10 cm × 5 cm face is only 50 cm², so it gives a greater pressure."),
         o("Every face gives the same pressure", why="The force is the same, but the areas differ, so the pressures differ.")],
        "Why?",
        [o("The weight is the same, and this face has the smallest area.", True, sup="The 10 cm × 5 cm face"),
         o("This face has the largest area, so it pushes on more of the table.", why="Pushing on more area spreads the force out, giving a smaller pressure.", sup="The 20 cm × 10 cm face"),
         o("The same weight on any face gives the same pressure.", why="The weight is the same, but pressure also depends on the area: p = F ÷ A.", sup="Every face gives the same pressure"),
         o("Standing on this face, the brick's weight is greatest.", why="The brick's weight is the same whichever face is down. Only the area changes.", sup="The 10 cm × 5 cm face")],
        "The force (the brick's weight) is the same on every face. Pressure = force ÷ area, so the smallest face, 10 cm × 5 cm (50 cm²), gives the greatest pressure.",
        ["pressure", "area"], not_with=["S39-16"])

v = []
for W, d1, d2, d3 in [(24, 20, 10, 6), (30, 25, 10, 5), (36, 24, 12, 6), (45, 30, 15, 5), (15, 20, 10, 5), (32, 20, 10, 8)]:
    small = sorted([d1, d2, d3])
    a_small = small[0] * small[1]
    a_big = small[1] * small[2]
    v.append({"W": W, "d1": d1, "d2": d2, "d3": d3, "asm": a_small, "ab": a_big, "answer": r6(W / (a_small / 10000)),
              "s0": small[0], "s1": small[1], "Am": sp(a_small / 10000), "ans": fa(W / (a_small / 10000))})
numeric("S39-16", "P5.5", 3, "A brick of weight {W} N measures {d1} cm × {d2} cm × {d3} cm. It rests on the table on its smallest face. "
        "Calculate the pressure it exerts on the table.", "Pa", v,
        "The smallest face has the two shortest sides. Change its area to m² (÷ 10 000).\nA = {s0} × {s1}\nA = {asm} cm²\nA = {asm} ÷ 10 000\nA = {Am} m²\n"
        "p = F ÷ A\np = {W} ÷ {Am}\np = {ans} Pa",
        ["pressure", "area", "unit conversion"],
        wrong_from=["W/(ab/10000)", "W/asm", "W/(asm/100)", "W/(d1*d2*d3/10000)", "W*(asm/10000)", "W/(asm/1000)"])

twotier("S39-17", "P5.5", 3, "A person lies on a bed of nails. The bed is replaced by one with twice as many of the same nails, spread over the same area.",
        "What happens to the pressure on the person's skin?",
        [o("It decreases", True),
         o("It increases", why="Their weight is the same, but more nails share it, so the total area touching the skin is larger."),
         o("It stays the same", why="The nails are the same, but there are twice as many touching the skin, so the total area doubles.")],
        "Why?",
        [o("The same weight acts on a larger total area.", True, sup="It decreases"),
         o("More nails push up on them, so the upward force is larger.", why="The total upward force still balances their weight, which hasn't changed.", sup="It increases"),
         o("Each nail still pushes with the same force as before.", why="The weight is now shared between twice as many nails, so each pushes with half the force. The total area doubles.", sup="It stays the same"),
         o("Each nail point now has a smaller area.", why="The nails are the same, so each point has the same area. It is the number of nails that changes.", sup="It decreases")],
        "Pressure = force ÷ area. The force is the person's weight, which doesn't change. Twice as many nails gives twice the total area, so the pressure halves. Don't mix the two ideas: keep the force fixed and change the area.",
        ["pressure", "force", "area"])

mcq("S39-18", "P5.5", 3, "Four boxes rest on the floor. Which box exerts the greatest pressure?",
    [o("Box Q: 30 N on 50 cm²", True),
     o("Box P: 200 N on 0.050 m²", why="200 ÷ 0.050 gives 4000 Pa. Q is 30 ÷ 0.0050, which is 6000 Pa."),
     o("Box R: 900 N on 0.30 m²", why="R has the greatest force, but on a large area: 900 ÷ 0.30 = 3000 Pa. Q is 6000 Pa."),
     o("Box S: 10 N on 20 cm²", why="20 cm² = 0.0020 m², so 10 ÷ 0.0020 gives 5000 Pa. Q is 6000 Pa.")],
    "Put every area in m²: 1 cm² = 0.0001 m².\nThen pressure = force ÷ area: P 4000 Pa, Q 6000 Pa, R 3000 Pa, S 5000 Pa. The greatest force doesn't always give the greatest pressure.",
    ["pressure", "unit conversion"])

mcq("S39-19", "P5.5", 2, "A student measures the weight of a box in newtons and the sides of its base in cm. She works out the pressure under the box without changing any units. What is the unit of her answer?",
    [o("N/cm²", True),
     o("N/cm³", why="cm³ is a unit of volume. Pressure divides by an area: cm × cm = cm², so the unit is N/cm²."),
     o("N/m²", why="N/m² (the pascal) needs the area in m². She left the sides in cm, so the area is in cm² and the unit is N/cm²."),
     o("N/cm", why="Dividing by one side gives N/cm. Pressure divides by an area: cm × cm = cm², so the unit is N/cm².")],
    "The unit follows the numbers: N ÷ (cm × cm) = N/cm². Giving Pa for an answer worked out with cm² is a common exam mistake.",
    ["pressure", "unit conversion"], not_with=["S39-10"])

# ---- Spot the error (Star check) ----
spot("S39-20", "P5.5", 2, "A box of weight 90 N rests on a face of area 300 cm². A student calculates the pressure on the floor.",
     ["p = F ÷ A", "A = 300 ÷ 100", "= 3.0 m²", "p = 90 ÷ 3.0", "= 30 Pa"], 1,
     [o("A = 300 ÷ 10 000", True),
      o("A = 300 × 10 000", why="A square metre is much bigger than a square centimetre, so the number of m² is smaller: divide."),
      o("A = 300 ÷ 1000", why="1 m² is 100 cm × 100 cm, which is 10 000 cm², not 1000 cm²."),
      o("A = 300 × 1000", why="Two slips: divide to go to the bigger unit, and 1 m² = 10 000 cm².")],
     "1 m² = 100 cm × 100 cm\n= 10 000 cm²\nA = 300 ÷ 10 000\n= 0.030 m²\np = F ÷ A\n= 90 ÷ 0.030\n= 3000 Pa\nDividing cm² by 100 is a classic slip.",
     ["pressure", "unit conversion"], carried=[2, 3, 4])

spot("S39-21", "P5.5", 2, "A crate of mass 40 kg rests on an area of 0.20 m². Take g = 10 N/kg. A student calculates the pressure on the floor.",
     ["F = 40 N", "p = F ÷ A", "= 40 ÷ 0.20", "= 200 Pa"], 0,
     [o("F = 400 N", True),
      o("F = 400 kg", why="400 is right, but the weight is a force, measured in newtons."),
      o("F = 4.0 N", why="Weight = mass × g, so multiply by 10, don't divide."),
      o("F = 4.0 kg", why="Two slips: multiply by g, and weight is in newtons.")],
     "The force is the crate's weight.\nW = m × g\n= 40 × 10\n= 400 N\np = F ÷ A\n= 400 ÷ 0.20\n= 2000 Pa\nUsing the mass as the force is a common exam mistake.",
     ["pressure", "weight"], carried=[2, 3])

spot("S39-22", "P5.5", 3, "A pressure of 25 kPa acts on an area of 0.040 m². A student calculates the force.",
     ["p = 25 000 Pa", "p = F ÷ A", "25 000 = F ÷ 0.040", "F = 25 000 ÷ 0.040", "F = 625 000 N"], 3,
     [o("F = 25 000 × 0.040", True),
      o("F = 25 × 0.040", why="Multiplying is right, but the pressure must be in Pa: 25 kPa = 25 000 Pa."),
      o("F = 25 ÷ 0.040", why="Two slips: 25 000 = F ÷ 0.040 needs a multiply, and 25 kPa is 25 000 Pa."),
      o("F = 0.040 ÷ 25 000", why="Line 3 says 25 000 = F ÷ 0.040: multiply both sides by 0.040.")],
     "Lines 1 to 3 are right. Multiply both sides by 0.040.\n25 000 = F ÷ 0.040\nF = 25 000 × 0.040\nF = 1000 N\nThe student divided instead.",
     ["pressure", "rearranging"], carried=[4])

# ---- Spot the error practice set ----
spot("S39-61", "P5.5", 2, "A force of 50 N produces a pressure of 20 kPa. A student calculates the area, in cm².",
     ["p = 20 000 Pa", "p = F ÷ A", "20 000 = 50 ÷ A", "A = 20 000 ÷ 50", "A = 400 m²", "A = 4 000 000 cm²"], 3,
     [o("A = 50 ÷ 20 000", True),
      o("A = 50 ÷ 20", why="Force on top is right, but the pressure must be in Pa: 20 kPa = 20 000 Pa."),
      o("A = 20 ÷ 50", why="Two slips: from 20 000 = 50 ÷ A the force goes on top, and 20 kPa is 20 000 Pa."),
      o("A = 50 × 20 000", why="From 20 000 = 50 ÷ A, multiply both sides by A, then divide both sides by 20 000.")],
     "Lines 1 to 3 are right.\n20 000 = 50 ÷ A\nA = 50 ÷ 20 000\nA = 0.0025 m²\nA = 25 cm²\nThe student swapped the numbers: check that a 50 N force can't need 400 m².",
     ["pressure", "rearranging"], carried=[4, 5], practice=True)

spot("S39-62", "P5.5", 2, "A stool of weight 60 N stands on four legs. Each leg has an area of 2.5 cm² touching the floor. A student calculates the pressure on the floor in Pa.",
     ["A = 4 × 2.5", "= 10 cm²", "p = F ÷ A", "= 60 ÷ 10", "= 6 Pa"], 3,
     [o("= 60 ÷ 0.0010", True),
      o("= 60 ÷ 0.10", why="That changes 10 cm² to m² by dividing by 100. 1 m² is 10 000 cm², so 10 cm² = 0.0010 m²."),
      o("= 60 ÷ 0.010", why="That divides by 1000. 1 m² is 10 000 cm², so 10 cm² = 0.0010 m²."),
      o("= 60 ÷ 0.00025", why="0.00025 m² is one leg only. The weight is shared by all four legs, so use the total area: 10 cm² = 0.0010 m².")],
     "Lines 1 to 3 are right: four legs, 4 × 2.5 gives 10 cm². For pascals the area must be in m².\nA = 10 ÷ 10 000\n= 0.0010 m²\np = F ÷ A\n= 60 ÷ 0.0010\n= 60 000 Pa\n60 ÷ 10 gives 6 N/cm², not 6 Pa.",
     ["pressure", "unit conversion"], carried=[4], practice=True)

spot("S39-63", "P5.5", 2, "A pressure of 40 kPa acts on an area of 0.050 m². A student calculates the force.",
     ["p = F ÷ A", "40 = F ÷ 0.050", "F = 40 × 0.050", "F = 2.0 N"], 1,
     [o("40 000 = F ÷ 0.050", True),
      o("40 000 = F × 0.050", why="40 000 Pa is right, but p = F ÷ A: the force is divided by the area."),
      o("4000 = F ÷ 0.050", why="1 kPa is 1000 Pa, so 40 kPa = 40 000 Pa."),
      o("4000 = F × 0.050", why="Two slips: 40 kPa is 40 000 Pa, and p = F ÷ A divides the force by the area.")],
     "The pressure must be in Pa.\n40 kPa = 40 000 Pa\np = F ÷ A\n40 000 = F ÷ 0.050\nF = 40 000 × 0.050\nF = 2000 N",
     ["pressure", "unit conversion"], carried=[2, 3], practice=True)

spot("S39-64", "P5.5", 3, "A car of mass 1200 kg rests on four tyres. Each tyre has 150 cm² in contact with the road. Take g = 10 N/kg. A student calculates the pressure on the road.",
     ["A = 150 ÷ 10 000", "= 0.015 m²", "W = m × g", "= 1200 × 10", "= 12 000 N", "p = F ÷ A", "= 12 000 ÷ 0.015", "= 800 000 Pa"], 0,
     [o("A = 4 × 150 ÷ 10 000", True),
      o("A = 4 × 150 ÷ 100", why="Four tyres is right, but 1 m² is 10 000 cm², so divide by 10 000."),
      o("A = 150 ÷ 4 ÷ 10 000", why="The weight is shared by four tyres, so the total area is four times one tyre's area, not a quarter of it."),
      o("A = 150 ÷ 4 ÷ 100", why="Two slips: the total area is four times one tyre's area, and 1 m² = 10 000 cm², not 100 cm².")],
     "The weight is spread over all four tyres.\nA = 4 × 150 ÷ 10 000\n= 0.060 m²\np = F ÷ A\n= 12 000 ÷ 0.060\n= 200 000 Pa\nUsing one tyre (or one foot) is a common exam mistake.",
     ["pressure", "area"], carried=[1, 6, 7], practice=True)
