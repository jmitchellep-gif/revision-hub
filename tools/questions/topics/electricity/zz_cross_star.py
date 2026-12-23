# Whole-pool scan (23 Dec): items whose stem, options or worked answer show another item's answer. Mostly pairs on
# different stars (a whole-topic test mixes stars), plus Spot the error practice items, which now join the Star checks,
# whose worked lines give away an item on the same star. The engine checks both directions, so each pair is listed
# once. Named zz_ so it runs after every other content file.
GIVEAWAY = {
    "S13-13": ["S20-01", "S20-02", "S20-04", "S20-05", "S20-63"],   # "free electrons" in a wire named in the stem or options
    "S13-14": ["S20-01", "S20-02"], "S13-17": ["S20-02"],          # free electrons in a metal
    "S20-02": ["S13-16", "S13-17", "S13-63"],                      # metal ions named
    "S70-06": ["S13-14", "S13-16", "S13-17", "S13-63", "S14-08", "S20-26", "S21-11", "S21-28"],   # copper wire carries the current
    "S14-10": ["S13-62", "S18-01", "S19-01", "S19-05", "S19-63"],   # charge is not used up
    "S15-03": ["S16-06", "S16-07", "S16-08", "S16-09", "S16-10", "S16-63"],   # a variable resistor changes the current
    "S16-27": ["S14-08", "S17-05", "S19-13"],                      # a voltmeter connected across a component
    "S19-13": ["S16-06", "S16-10", "S16-63"],                      # the voltmeter goes in parallel
    "S16-03": ["S18-06", "S18-15"],                                # a diode (or LED) blocks current one way
    "S18-06": ["S16-17", "S16-20", "S16-25", "S16-62"],            # a reversed diode blocks the current
    "S19-17": ["S20-13"], "S19-10": ["S20-13"],                    # parallel lamps have the same voltage
    "S20-06": ["S21-03", "S21-19", "S21-29"],                      # a fuse melts when the current is too high
    "S20-16": ["S21-03", "S21-19", "S21-23"],
    "S21-10": ["S20-12"],                                          # a small appliance takes a 3 A fuse
    "S21-64": ["S20-12", "S20-15", "S20-16", "S20-17", "S20-61"],  # choose the smallest rating above the normal current
    "S21-30": ["S70-01", "S70-03", "S70-04", "S70-51"],            # plastic is an insulator
    "S70-02": ["S21-26", "S21-30", "S21-62"],                      # "insulator" / "insulating" named
    "S70-08": ["S71-01", "S71-02", "S71-14"],                      # rods rubbed the same way push apart
    "S70-18": ["S71-01", "S71-02", "S71-05", "S71-14"],            # like charges repel
    "S70-23": ["S71-14", "S71-20", "S71-27", "S71-61", "S71-63", "S72-02", "S72-07", "S72-61"],   # rubbing moves electrons
    "S70-28": ["S71-14", "S71-20", "S71-61", "S71-63", "S72-02", "S72-07"],
    "S70-30": ["S71-61"],                                          # gaining electrons makes it negative
    "S71-03": ["S72-20", "S72-24", "S72-32", "S72-45"],            # unlike charges attract
    "S71-01": ["S72-20", "S72-45"],
    "S71-13": ["S72-26", "S72-32", "S72-33", "S72-35", "S72-37", "S72-63", "S72-64"],   # "electrostatic" named
    "S72-03": ["S21-04", "S21-12", "S21-22", "S21-32", "S71-21", "S71-22", "S71-62"],   # earthing / connected to earth
    # Spot the error practice items, now in the Star checks: their worked lines show another item's answer
    "S13-61": ["S13-10"],                                          # minutes changed into seconds in Q = I × t
    "S14-64": ["S14-14"],                                          # energy given in joules
    "S17-61": ["S17-01", "S17-12", "S17-14", "S17-18", "S17-19", "S17-25"],   # an LDR's resistance is low in bright light
    "S17-62": ["S17-03", "S17-06", "S17-07", "S17-13", "S17-22", "S17-26"],   # a warmer thermistor has a lower resistance
    "S19-61": ["S19-06", "S19-08"],                                # branch currents add up to the current in
}
_fams = {i["id"][:-1] if i["id"][-1] in "abc" else i["id"] for i in items}
for _f, _nw in GIVEAWAY.items():
    assert _f in _fams and all(n in _fams for n in _nw), (_f, _nw)
for _it in items:
    _f = _it["id"][:-1] if _it["id"][-1] in "abc" else _it["id"]
    if _f in GIVEAWAY:
        _it["not_with"] = sorted(set(_it.get("not_with", []) + GIVEAWAY[_f]))
