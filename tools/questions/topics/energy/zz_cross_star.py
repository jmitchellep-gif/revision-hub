# Whole-pool scan (23 Dec): items whose stem, true lines or worked answer show another item's answer. Mostly pairs on
# different stars (a whole-topic test mixes stars), plus Spot the error practice items, which now join the Star checks,
# whose worked lines give away an item on the same star. The engine checks both directions, so each pair is listed
# once. Named zz_ so it runs after every other content file.
_IR33 = ["S33-01", "S33-02", "S33-03", "S33-05", "S33-06", "S33-07", "S33-09", "S33-10", "S33-11", "S33-14", "S33-15",
         "S33-17", "S33-18", "S33-20", "S33-24", "S33-30", "S33-61", "S33-62", "S33-84"]   # "infrared" in the stem, options or lines
GIVEAWAY = {
    # thermal radiation is infrared: named in almost every S33 question, and in these S32 ones
    "S32-12": _IR33 + ["S32-32", "S32-33", "S32-83"],
    "S33-12": [x for x in _IR33 if x != "S33-03"] + ["S32-03", "S32-08", "S32-32", "S32-33", "S32-61", "S32-83"],
    # a vacuum has no particles, so it stops conduction and convection
    "S33-17": ["S32-02"], "S33-26": ["S32-01", "S32-02"],
    # hotter objects give out more infrared
    "S33-07": ["S32-08"], "S33-62": ["S32-08"],
    # the same question asked on two stars
    "S30-28": ["S34-14"], "S30-03": ["S34-14"],                    # braking: the brakes' thermal store increases
    "S31-24": ["S75-13"],                                          # wasted energy ends in the thermal store of the surroundings
    "S75-12": ["S30-09", "S30-15"],                                # sunlight reaches a panel by radiation; heated water's thermal store
    # worked lines that show a formula or method another item asks for
    "S36-22": ["S34-20"], "S36-63": ["S34-20"],                    # work done lifting = m × g × h
    "S36-61": ["S35-13", "S36-14"],                                # KE = ½ × m × v², power to a car's kinetic store
    # Spot the error practice items, now in the Star checks: their worked lines show another item's answer
    "S30-61": ["S30-15", "S31-26"],                                # a kettle heats water: its thermal store increases
    "S30-62": ["S30-02"],                                          # a steady speed: the kinetic store stays the same
    "S30-64": ["S30-20", "S30-21", "S30-25", "S30-26", "S30-27", "S30-28", "S31-24"],   # energy can't be destroyed; dissipated to thermal stores
    "S31-63": ["S31-20"],                                          # arrow width shows the energy
    "S31-64": ["S31-24"],                                          # wasted energy heats the motor and the air
    "S32-61": ["S32-01", "S32-02", "S32-08"],                      # radiation needs no particles, crosses the vacuum of space
    "S32-62": ["S32-14", "S32-15"],                                # heated air expands and becomes less dense
    "S32-63": ["S32-24"],                                          # the pin that falls first shows the best conductor
    "S32-64": ["S32-27", "S32-28"],                                # the purple colour rises above the flame, sinks on the far side
    "S33-61": ["S33-08", "S33-09", "S33-10", "S33-11", "S33-24", "S33-29"],   # shiny silver is a poor emitter, matt black a good one
    "S33-62": ["S33-30"],                                          # the hotter can gives out infrared faster
    "S33-63": ["S33-14", "S33-15", "S33-23", "S33-27"],            # trapped air can't form convection currents
    "S35-63": ["S35-18"],                                          # ball thrown up: KE becomes GPE
    "S35-64": ["S35-16"],                                          # KE gained = GPE lost
    "S75-61": ["S75-02", "S75-08", "S75-09", "S75-10"],            # wind's kinetic store; generator transfers energy electrically
    "S75-62": ["S75-02", "S75-03", "S75-08", "S75-10", "S75-11"],  # nuclear store, heating the water, turbine's kinetic store
    "S75-64": ["S75-20", "S75-21", "S75-25", "S75-26"],            # gas starts quickly, solar gives none at night, gas is non-renewable
}
_fams = {i["id"][:-1] if i["id"][-1] in "abc" else i["id"] for i in items}
for _f, _nw in GIVEAWAY.items():
    assert _f in _fams and all(n in _fams for n in _nw), (_f, [n for n in _nw if n not in _fams])
for _it in items:
    _f = _it["id"][:-1] if _it["id"][-1] in "abc" else _it["id"]
    if _f in GIVEAWAY:
        _it["not_with"] = sorted(set(_it.get("not_with", []) + GIVEAWAY[_f]))
