# Whole-pool scan (23 Dec): items whose stem, options or lines show another item's answer. Pairs on different stars
# (a whole-topic test mixes stars), plus Spot the error practice items, which now join the Star checks, whose worked
# lines give away an item on the same star. The engine checks both directions, so each pair is listed once.
# Named zz_ so it runs after every other content file.
_RHO = ["S37-26", "S37-61", "S37-62", "S37-63", "S37-64", "S38-20", "S38-61", "S38-64"]       # show density = mass ÷ volume
_P41 = ["S41-04", "S41-06", "S41-18", "S41-19", "S41-22", "S41-61", "S41-63", "S41-64"]       # gas pressure = total force ÷ area
GIVEAWAY = {
    # the density and pressure equations, shown in worked lines and in the gas-pressure items
    "S37-01": _RHO,
    "S37-02": _RHO + ["S37-19", "S37-20", "S37-21"],
    "S39-01": ["S39-61", "S39-62", "S39-63", "S39-64"] + _P41,
    "S39-02": ["S39-20", "S39-21", "S39-22", "S39-61", "S39-62", "S39-63", "S39-64"] + _P41,
    # worked lines that show a method another item asks for
    "S37-61": ["S37-07"],                                          # 1.03 g/cm³ = 1030 kg/m³
    "S37-63": ["S38-20"],                                          # volume of a box = length × width × height
    "S38-61": ["S38-10", "S38-11", "S38-12", "S38-18"],            # eye level, bottom of the meniscus; mass by subtraction
    "S38-62": ["S38-07", "S38-09", "S38-10", "S38-11", "S38-19"],  # lower it on a thread; bottom of the meniscus
    "S38-63": ["S38-08", "S38-09", "S38-22", "S38-23"],            # fill the displacement can until it overflows
    "S38-64": ["S38-07"],                                          # volume = rise in the water level
    "S39-08": ["S39-20", "S39-64"],                                # cm² to m²: divide by 10 000
    "S40-62": ["S40-10", "S40-24"],                                # total pressure = pressure difference + 100 kPa
    "S40-28": ["S40-10"],
    "S40-63": ["S40-11"],                                          # h = p ÷ (ρ × g)
    "S40-64": ["S40-13", "S40-15"],                                # depth between two points = difference of depths
    # gas molecules: random motion, collisions with the walls, force ÷ area
    "S41-61": ["S41-01", "S41-02", "S41-07", "S41-17", "S41-19"],
    "S41-62": ["S41-01", "S41-08", "S41-10", "S41-17"],
    "S41-63": ["S41-01", "S41-02", "S41-07", "S41-17"],
    "S41-64": ["S41-01", "S41-02", "S41-07", "S41-08", "S41-17"],
    "S41-24": ["S40-01", "S40-04"],                                # pressure acts equally in all directions
    "S41-05": ["S76-02", "S76-62"],                                # gas molecules move in all directions
    "S41-17": ["S76-05"],                                          # they move randomly
    "S41-20": ["S76-05"],
    "S41-15": ["S44-03", "S44-04", "S44-07", "S44-63"],            # pressure rises with more hits on each square metre
    "S41-31": ["S44-03"],                                          # each hit is just as hard at the same temperature
    # absolute zero and kelvin
    "S42-61": ["S42-17", "S42-20"],                                # °C to K: add 273
    "S42-62": ["S42-11", "S42-26"],                                # a rise of 50 °C is a rise of 50 K
    "S42-63": ["S42-20"],
    "S42-64": ["S42-01", "S42-02", "S42-03", "S42-06", "S42-09", "S42-19"],   # −273 °C, 0 K, least kinetic energy, lowest temperature
    "S42-20": ["S43-14", "S43-63", "S44-16"],                      # worked lines that add 273
    "S42-17": ["S43-63", "S44-16"],
    "S42-10": ["S43-63", "S44-16"],
    "S42-63": ["S43-14"],                                          # K to °C: take off 273
    "S43-28": ["S42-01", "S42-04"],                                # the °C graph meets the axis at −273
    "S44-14": ["S42-04", "S42-05"],                                # pressure is proportional to kelvin temperature
    # temperature and molecular speed
    "S43-61": ["S43-01", "S43-03", "S43-06", "S43-24"],            # heating transfers energy to the kinetic stores; faster
    "S43-62": ["S43-12", "S43-13", "S43-18"],                      # average kinetic energy is proportional to kelvin temperature
    "S43-63": ["S43-10", "S43-12", "S43-13", "S43-14", "S43-20"],
    "S43-64": ["S43-02", "S43-07", "S43-09"],                      # cooled molecules move more slowly
    "S43-15": ["S44-03", "S44-04", "S44-07", "S44-63"],            # same temperature, same average speed
    "S43-22": ["S44-01", "S44-02", "S44-05", "S44-06", "S44-08"],  # hit the walls less often and less hard
    "S43-01": ["S44-01", "S44-06"],                                # heated molecules move faster
    "S43-24": ["S44-06"],
    "S43-02": ["S44-05"], "S43-07": ["S44-05"], "S43-09": ["S44-05"],   # cooled molecules move more slowly
    "S44-05": ["S43-64"],
    # gas laws
    "S44-61": ["S44-13", "S44-14"],                                # temperatures in kelvin
    "S44-62": ["S44-12", "S44-24"],                                # p₁V₁ = p₂V₂ at constant temperature
    "S44-63": ["S44-03", "S44-04", "S44-07"],
    "S44-64": ["S44-12", "S44-24"],
    # changes of state
    "S43-27": ["S76-13", "S76-15", "S76-18", "S76-63"],            # boiling water stays at 100 °C
    "S76-61": ["S76-03", "S76-09", "S76-14", "S76-25", "S76-29"],  # melting: temperature constant, particles break free
    "S76-62": ["S76-01", "S76-02", "S76-04", "S76-08", "S76-29"],  # particles in each state
    "S76-63": ["S76-11", "S76-13", "S76-15", "S76-17", "S76-18"],  # boiling: bubbles throughout, particles separate
    "S76-64": ["S76-26"],                                          # energy still leaves while it freezes
    # specific heat capacity
    "S77-64": ["S77-17", "S77-20"],                                # mass, joulemeter readings
}
_fams = {i["id"][:-1] if i["id"][-1] in "abc" else i["id"] for i in items}
for _f, _nw in GIVEAWAY.items():
    assert _f in _fams and all(n in _fams for n in _nw), (_f, [n for n in _nw if n not in _fams])
for _it in items:
    _f = _it["id"][:-1] if _it["id"][-1] in "abc" else _it["id"]
    if _f in GIVEAWAY:
        _it["not_with"] = sorted(set(_it.get("not_with", []) + GIVEAWAY[_f]))
