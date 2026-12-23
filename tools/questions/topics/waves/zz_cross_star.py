# Whole-pool scan (23 Dec): items whose stem, true lines or worked answer show another item's answer. Mostly pairs on
# different stars (a whole-topic test mixes stars), plus Spot the error practice items, which now join the Star checks,
# whose worked lines give away an item on the same star. The engine checks both directions, so each pair is listed
# once. Named zz_ so it runs after every other content file.
GIVEAWAY = {
    # sound is longitudinal, light and ripples are transverse, stated as fact
    "S27-48": ["S22-02", "S22-03", "S22-09", "S22-10"],
    "S22-07": ["S27-01", "S27-40", "S27-46", "S27-63"],
    "S22-62": ["S27-01", "S27-40", "S27-44", "S27-46", "S27-63"],
    "S25-62": ["S22-02", "S22-03", "S22-10", "S27-01", "S27-44", "S27-45", "S27-46", "S25-06"],
    "S27-63": ["S22-02", "S22-03", "S22-10", "S27-01", "S27-02", "S27-03"],
    "S25-61": ["S22-03", "S22-10", "S27-01", "S27-03", "S25-01", "S25-03", "S25-04", "S25-05", "S25-10", "S25-11"],
    # compressions are where the particles are closer together
    "S22-04": ["S27-41"], "S22-05": ["S27-41"], "S27-49": ["S22-04", "S22-05"],
    # waves keep their frequency, and light slows down in glass
    "S23-05": ["S24-22", "S24-23", "S24-28", "S24-29", "S27-21", "S27-22", "S27-26", "S27-32"],
    "S23-23": ["S24-22", "S24-23", "S24-29"],
    "S23-64": ["S24-22", "S24-23", "S24-28", "S24-29", "S27-21", "S27-26"],
    "S24-23": ["S27-21", "S27-22", "S27-26", "S27-32", "S28-01"],
    "S24-28": ["S27-21", "S27-26", "S28-01"],
    "S25-14": ["S27-02", "S27-21", "S27-22", "S27-26", "S27-32", "S28-01"],
    # electromagnetic waves all travel at 3.0 × 10⁸ m/s
    "S23-16": ["S25-01", "S25-03", "S25-05", "S25-10", "S25-15", "S25-31"],
    "S23-17": ["S25-01", "S25-03", "S25-05", "S25-10", "S25-15", "S25-31"],
    "S23-25": ["S25-01", "S25-03", "S25-05", "S25-10", "S25-15", "S25-31"],
    # all waves can be refracted; echoes are reflections
    "S24-64": ["S24-31", "S27-43", "S27-44"],
    "S24-63": ["S24-21", "S24-26", "S24-30", "S27-04", "S27-06", "S27-42", "S27-47", "S27-51", "S27-64"],
    "S23-19": ["S27-42"], "S23-26": ["S27-42", "S73-21"],
    "S73-11": ["S27-42"], "S73-21": ["S27-42"], "S73-29": ["S27-42"], "S73-62": ["S27-42", "S73-11", "S73-14", "S73-19", "S73-21"],
    "S27-64": ["S27-42", "S27-47"],
    # the speed of sound in air given as 340 m/s
    "S23-18": ["S73-10", "S73-11", "S73-17", "S73-28"], "S23-24": ["S73-10", "S73-11", "S73-17", "S73-28"],
    "S23-63": ["S73-10", "S73-11", "S73-17", "S73-28"], "S24-15": ["S73-10", "S73-11", "S73-17", "S73-28"],
    "S73-06": ["S73-10", "S73-11", "S73-17", "S73-28"],
    "S24-61": ["S24-01", "S24-04", "S24-05", "S24-06", "S24-12", "S73-15"],   # speed of sound depends only on the air
    # rays in glass blocks and prisms
    "S28-61": ["S27-21", "S27-22", "S27-24", "S27-25", "S27-31", "S27-32", "S27-34", "S28-01", "S28-02", "S28-04"],
    "S28-64": ["S27-21", "S27-22", "S27-31", "S27-32", "S28-01", "S28-02", "S28-07"],
    "S27-34": ["S28-01", "S28-02", "S28-04"],
    "S29-64": ["S27-23", "S28-03", "S29-01", "S29-06", "S29-08"],
    "S27-62": ["S27-28", "S28-06"],
    "S27-61": ["S27-10", "S27-11", "S28-11"],     # angles measured from the normal: 90° minus the angle to the surface
    "S28-62": ["S27-10", "S27-14", "S28-11"],
    # other giveaways
    "S73-27": ["S74-01"],                          # microphones show traces on an oscilloscope
    "S26-12": ["S29-09"],                          # a bundle of optical fibres named
    # Spot the error practice items, now in the Star checks: their worked lines show another item's answer
    "S22-51": ["S22-25", "S22-63"], "S22-63": ["S22-26", "S22-27"],
    "S24-62": ["S24-01", "S24-02", "S24-04", "S24-05", "S24-06", "S24-11", "S24-12", "S24-14"],
    "S25-63": ["S25-25", "S25-30"],
    "S25-64": ["S25-20", "S25-21", "S25-22", "S25-28", "S25-29", "S25-30", "S25-31", "S25-32"],
    "S26-62": ["S26-02", "S26-03"], "S26-64": ["S26-26", "S26-30", "S26-32"],
    "S28-63": ["S28-20", "S28-21"],
    "S29-61": ["S29-03", "S29-10"],
    "S29-62": ["S29-12", "S29-13", "S29-14", "S29-16", "S29-17"],
    "S73-63": ["S73-01", "S73-02", "S73-07"],
    "S73-64": ["S73-16", "S73-17", "S73-23", "S73-25"],
    "S74-61": ["S74-06", "S74-13"], "S74-62": ["S74-01", "S74-02", "S74-03"], "S74-64": ["S74-13", "S74-14"],
    "S74-63": ["S74-20", "S74-24", "S74-26", "S74-27"],
}
_fams = {i["id"][:-1] if i["id"][-1] in "abc" else i["id"] for i in items}
for _f, _nw in GIVEAWAY.items():
    assert _f in _fams and all(n in _fams for n in _nw), (_f, [n for n in _nw if n not in _fams])
for _it in items:
    _f = _it["id"][:-1] if _it["id"][-1] in "abc" else _it["id"]
    if _f in GIVEAWAY:
        _it["not_with"] = sorted(set(_it.get("not_with", []) + GIVEAWAY[_f]))
