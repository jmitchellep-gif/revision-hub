# Whole-pool scan (23 Dec): items whose stem, options or lines show another item's answer.
# Part 1: items on different stars (a whole-topic test mixes stars). Part 2: the Spot the error practice items, which
# now join the Star checks (qlib.py), against items on their own star. The engine checks both directions, so each
# pair is listed once. Named zz_ so it runs after every other content file.
GIVEAWAY = [   # (family, families it gives away or that give it away); a family may appear more than once
    # --- Part 1: across stars ---
    ("S63-21", ["S60-03", "S60-08", "S60-15", "S60-81"]),            # "The Sun orbits the centre of the Milky Way"
    ("S82-19", ["S60-03", "S60-08"]),                                # "moving away from us. So the Milky Way must be at the centre"
    ("S81-03", ["S60-09", "S60-16", "S60-17", "S60-23", "S60-30", "S60-64", "S60-84"]),   # "The Andromeda galaxy is moving towards the Milky Way"
    ("S82-10", ["S60-09", "S60-17", "S60-30", "S60-64", "S81-03"]),  # option: "Blue-shift of light from the Andromeda galaxy"
    ("S60-34", ["S64-10", "S64-13", "S64-14", "S64-15", "S64-17", "S64-20", "S64-30", "S64-31", "S64-32", "S64-34", "S64-82",
               "S64-83", "S65-17", "S65-18", "S65-21", "S65-22", "S65-37", "S65-63", "S80-03", "S80-05", "S80-29", "S80-82"]),   # Sirius, Betelgeuse, Rigel named as stars
    ("S60-61", ["S62-03", "S62-04", "S62-09", "S62-28"]),            # "The Moon orbits the Earth. The Earth orbits the Sun."
    ("S61-12", ["S62-04", "S62-09"]),                                # "The International Space Station orbits ... above the Earth's surface"
    ("S63-01", ["S62-03", "S62-04", "S62-05", "S62-09", "S62-17", "S62-28"]),   # "The Moon orbits the Earth", "Mars orbits the Sun", "Io, a moon of Jupiter"
    ("S62-09", ["S63-07", "S63-08", "S63-18", "S63-27", "S63-31", "S63-32", "S63-81"]),   # a satellite that orbits the Earth
    ("S62-04", ["S63-08", "S63-27", "S63-31", "S63-32", "S63-81"]),
    ("S62-03", ["S61-06", "S61-19", "S61-22", "S63-03", "S63-13", "S63-25", "S63-62", "S63-84"]),   # "X, a moon of Y" / "Two moons orbit different planets"
    ("S62-17", ["S61-06", "S61-19", "S61-22", "S63-03", "S63-13", "S63-25", "S63-62", "S63-84"]),
    ("S64-18", ["S65-10", "S65-32", "S80-16", "S80-17", "S80-18", "S80-27", "S80-30", "S80-63", "S80-84"]),   # red giant cool and bright, white dwarf hot and dim
    ("S64-64", ["S65-10", "S65-11", "S65-36", "S80-17", "S80-26", "S80-30", "S80-63", "S80-84"]),   # a red giant's surface is cooler than the Sun's
    ("S64-28", ["S65-01", "S65-02", "S65-11", "S65-13", "S65-62", "S80-17", "S80-26", "S80-63", "S80-84"]),   # the Sun will become a red giant; its surface cools
    ("S80-26", ["S65-01", "S65-02", "S65-11", "S65-13", "S65-62"]),  # "Later in its life, the Sun will become a red giant"
    ("S80-23", ["S64-20", "S64-30"]),                                # a red main sequence star at about 3000 K
    ("S80-30", ["S65-10", "S65-11"]),                                # top right: cool but very bright (a red giant)
    ("S80-18", ["S65-32"]),                                          # a white dwarf is hotter than the Sun
    ("S80-28", ["S65-02", "S65-13", "S65-62"]),                      # the Sun is a main sequence star
    ("S80-84", ["S80-28"]),                                          # statement: "near the middle of the main sequence"
    ("S81-04", ["S82-20", "S82-23", "S82-24", "S82-30", "S82-64"]),  # red-shift: the galaxy is moving away
    ("S81-09", ["S82-20", "S82-23", "S82-24", "S82-30", "S82-64"]),
    ("S81-21", ["S82-20", "S82-23", "S82-24", "S82-25", "S82-31", "S82-37", "S82-64"]),   # more distant galaxies: larger red-shift, faster
    ("S81-22", ["S82-20", "S82-23", "S82-24", "S82-25", "S82-31", "S82-37", "S82-64"]),
    ("S81-23", ["S82-20", "S82-23", "S82-24", "S82-25", "S82-31", "S82-37", "S82-64"]),
    ("S81-27", ["S82-20", "S82-23", "S82-24", "S82-25", "S82-31", "S82-37", "S82-64"]),
    ("S81-28", ["S82-20", "S82-23", "S82-24", "S82-25", "S82-31", "S82-37", "S82-64"]),
    # --- Part 2: Spot the error practice items against their own star ---
    ("S60-61", ["S60-02", "S60-03", "S60-05", "S60-08", "S60-10", "S60-11", "S60-12", "S60-14", "S60-15", "S60-24", "S60-29"]),
    ("S60-62", ["S60-03", "S60-06", "S60-08", "S60-10", "S60-11", "S60-13", "S60-14", "S60-15", "S60-22", "S60-24"]),
    ("S60-63", ["S60-01", "S60-02", "S60-03", "S60-04", "S60-05", "S60-08", "S60-10", "S60-12", "S60-14", "S60-15", "S60-23",
               "S60-29", "S60-31"]),
    ("S60-64", ["S60-01", "S60-05", "S60-09", "S60-14", "S60-16", "S60-17", "S60-23", "S60-30"]),
    ("S61-61", ["S61-03", "S61-24", "S61-27"]),
    ("S61-62", ["S61-05", "S61-13"]),
    ("S61-63", ["S61-02", "S61-08", "S61-09", "S61-10", "S61-18", "S61-21", "S61-23", "S61-30"]),
    ("S61-64", ["S61-01", "S61-10", "S61-19", "S61-24", "S61-27", "S61-30"]),
    ("S62-61", ["S62-01", "S62-02", "S62-04", "S62-06", "S62-08", "S62-09", "S62-10", "S62-26", "S62-31", "S62-32"]),
    ("S62-62", ["S62-03", "S62-05", "S62-12", "S62-15", "S62-16", "S62-17", "S62-21", "S62-24", "S62-28"]),
    ("S62-63", ["S62-02", "S62-03", "S62-05", "S62-10", "S62-12", "S62-15", "S62-16", "S62-17", "S62-19", "S62-23"]),
    ("S62-64", ["S62-13", "S62-14", "S62-19", "S62-20", "S62-21", "S62-30"]),
    ("S63-61", ["S63-01", "S63-02", "S63-03", "S63-10"]),
    ("S63-62", ["S63-01", "S63-03", "S63-06", "S63-26", "S63-30"]),
    ("S63-63", ["S63-01", "S63-02", "S63-03", "S63-28"]),
    ("S63-64", ["S63-01", "S63-02", "S63-03", "S63-08", "S63-09"]),
    ("S64-61", ["S64-05", "S64-10", "S64-11", "S64-12", "S64-25", "S64-29"]),
    ("S64-62", ["S64-09", "S64-26", "S64-32"]),
    ("S64-63", ["S64-02", "S64-03", "S64-06", "S64-22", "S64-30"]),
    ("S64-64", ["S64-08", "S64-17", "S64-20", "S64-28", "S64-34"]),
    ("S65-61", ["S65-04", "S65-05", "S65-08", "S65-12", "S65-14", "S65-29", "S65-30"]),
    ("S65-62", ["S65-01", "S65-02", "S65-03", "S65-13", "S65-15", "S65-22", "S65-28", "S65-31"]),
    ("S65-63", ["S65-16", "S65-17", "S65-18", "S65-21", "S65-22", "S65-23", "S65-24", "S65-25", "S65-26", "S65-27", "S65-37", "S65-38"]),
    ("S65-64", ["S65-16", "S65-18", "S65-19", "S65-20", "S65-22", "S65-25", "S65-26", "S65-27", "S65-34", "S65-35"]),
    ("S80-61", ["S80-01", "S80-02", "S80-03", "S80-05", "S80-11", "S80-12"]),
    ("S80-62", ["S80-13", "S80-14", "S80-25"]),
    ("S80-63", ["S80-14", "S80-15", "S80-16", "S80-17", "S80-18", "S80-24", "S80-26", "S80-27", "S80-28", "S80-30"]),
    ("S80-64", ["S80-03", "S80-04", "S80-05", "S80-11", "S80-12", "S80-29"]),
    ("S81-63", ["S81-01", "S81-08", "S81-09"]),
    ("S81-64", ["S81-12"]),
    ("S82-61", ["S82-01", "S82-02", "S82-03", "S82-04", "S82-06", "S82-08"]),
    ("S82-62", ["S82-02", "S82-03", "S82-05", "S82-06", "S82-36", "S82-85"]),
    ("S82-63", ["S82-09", "S82-11", "S82-12", "S82-13", "S82-14", "S82-16", "S82-17", "S82-27", "S82-28", "S82-29", "S82-32"]),
    ("S82-64", ["S82-15", "S82-18", "S82-20", "S82-21", "S82-23", "S82-24", "S82-25", "S82-31", "S82-37"]),
]
_fams = {i["id"][:-1] if i["id"][-1] in "abc" else i["id"] for i in items}
for _f, _nw in GIVEAWAY:
    assert _f in _fams and all(n in _fams for n in _nw), (_f, [n for n in _nw if n not in _fams])
for _it in items:
    _f = _it["id"][:-1] if _it["id"][-1] in "abc" else _it["id"]
    _add = [n for f, nw in GIVEAWAY if f == _f for n in nw]
    if _add:
        _it["not_with"] = sorted(set(_it.get("not_with", []) + _add))
