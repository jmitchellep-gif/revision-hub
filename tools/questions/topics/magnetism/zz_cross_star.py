# Whole-pool scan (23 Dec): items whose stem, options or lines show another item's answer. Pairs on different stars
# (a whole-topic test mixes stars), plus Spot the error practice items, which now join the Star checks, whose worked
# lines give away an item on the same star. The engine checks both directions, so each pair is listed once.
# Named zz_ so it runs after every other content file.
_CUR = ["S48-02", "S48-11", "S48-81", "S78-10", "S78-11", "S78-12", "S78-13", "S78-15", "S78-62", "S78-64",
        "S78-82", "S78-85"]                                          # say or show that a current makes a magnetic field
_REV = ["S78-05", "S78-15", "S78-61"]                                # reversing the current reverses the field
_CORE = ["S78-02", "S78-04", "S78-28", "S78-61", "S78-81"]           # an electromagnet's core is soft iron
_NS = ["S48-61", "S48-64"]                                           # worked lines: the field goes from north to south
_TR = ["S79-02", "S79-03", "S79-04", "S79-09", "S79-81"]             # a transformer needs a changing field (a.c.)
GIVEAWAY = {
    # Spot the error practice items on the same star
    "S45-62": ["S45-02", "S45-03"],                                  # iron and steel are attracted, copper isn't
    "S45-63": ["S45-11", "S45-19"],                                  # iron: easy to magnetise, loses it quickly
    "S45-64": ["S45-22", "S45-25", "S45-26"],                        # becomes a magnet by induction
    "S46-61": ["S46-03", "S46-04", "S46-05"],                        # closer lines, stronger field, strongest at the poles
    "S46-62": ["S46-04"],
    "S46-64": ["S46-26", "S46-27", "S46-31", "S46-35", "S46-36"],    # straight, parallel, equally spaced: uniform
    "S47-61": ["S47-06"],                                            # reversing the current reverses the needle
    "S47-62": ["S47-01", "S47-02", "S47-07", "S47-19", "S47-24"],    # current, so a field; closer, stronger
    "S47-63": ["S47-01", "S47-02", "S47-13", "S47-24", "S47-25", "S47-29"],
    "S47-64": ["S47-01", "S47-02", "S47-13", "S47-25", "S47-26", "S47-30"],
    "S48-61": ["S48-16"],                                            # first finger field, second finger current
    "S48-62": ["S48-23"],                                            # stronger magnet, more turns
    "S48-63": ["S48-04", "S48-06"],                                  # the split ring reverses the current every half turn
    "S48-64": ["S48-03"],                                            # forces on the two sides are opposite
    "S49-62": ["S49-14"],                                            # move the magnet faster
    "S49-63": ["S49-17", "S49-18", "S49-20"],                        # cutting field lines induces a voltage
    "S49-64": ["S49-06", "S49-19", "S49-30"],                        # a steady field induces nothing
    "S50-61": ["S50-27"],                                            # frequency = rotations each second
    "S50-62": ["S50-03", "S50-13", "S50-16"],                        # each side moves up, then down: it reverses
    "S50-63": ["S50-04", "S50-07", "S50-08", "S50-29"],              # faster turning, bigger voltage
    "S50-64": ["S50-02", "S50-08", "S50-26"],                        # the coil's wires cut field lines
    "S78-61": ["S78-01", "S78-02", "S78-04", "S78-05"],              # coil on a soft iron core; more turns or current
    "S78-62": ["S78-13"],                                            # solenoid: bar-magnet field outside, uniform inside
    "S78-63": ["S78-21", "S48-16"],                                  # left-hand rule worked for a moving charge
    "S79-64": ["S79-10", "S79-14", "S79-24"],                        # step-up at the power station, smaller current
    # a current makes a magnetic field (S47) is shown by the motor and electromagnet items
    "S47-01": _CUR, "S47-02": _CUR, "S47-17": _CUR, "S47-24": _CUR, "S47-25": _CUR,
    "S47-81": _CUR, "S47-84": ["S78-10", "S78-11", "S78-15", "S78-82", "S78-85"],
    "S47-05": _REV, "S47-06": _REV, "S47-18": _REV,
    "S47-08": ["S78-11"], "S47-62": ["S78-11"],                      # weaker further from the wire
    # electromagnet cores: soft iron (S45 materials and S78 electromagnets)
    "S45-12": _CORE + ["S78-08"], "S45-18": _CORE + ["S78-08"], "S45-19": _CORE, "S45-63": ["S78-04", "S78-28", "S78-81"],
    "S79-08": ["S45-11", "S45-14", "S78-04"],                        # iron is easily magnetised and demagnetised
    # field direction from north to south, shown in left-hand rule working
    "S46-01": _NS, "S46-10": _NS, "S46-21": _NS, "S46-28": _NS, "S46-61": _NS,
    # the motor effect and induction
    "S48-01": ["S49-17"],                                            # S49-17's lines name the motor effect
    "S48-02": ["S49-18", "S50-15"],                                  # the field of the current interacts with the magnet's
    "S48-25": ["S78-20", "S78-25"],                                  # no force along the field
    # a changing field induces a voltage (S49) and transformers (S79)
    "S49-30": _TR, "S49-19": _TR, "S49-12": ["S79-04", "S79-09", "S79-81"], "S49-64": ["S79-04", "S79-09"],
    "S49-06": ["S79-09"],
}
_fams = {i["id"][:-1] if i["id"][-1] in "abc" else i["id"] for i in items}
for _f, _nw in GIVEAWAY.items():
    assert _f in _fams and all(n in _fams for n in _nw), (_f, [n for n in _nw if n not in _fams])
for _it in items:
    _f = _it["id"][:-1] if _it["id"][-1] in "abc" else _it["id"]
    if _f in GIVEAWAY:
        _it["not_with"] = sorted(set(_it.get("not_with", []) + GIVEAWAY[_f]))
