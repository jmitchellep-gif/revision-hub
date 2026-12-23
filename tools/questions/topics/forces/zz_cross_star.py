# Whole-pool scan (23 Dec): items on different stars whose stem or options show each other's answer.
# A whole-topic test mixes stars, so these must never share a check or test. The engine checks both
# directions, so each pair is listed once. Named zz_ so it runs after every other content file.
GIVEAWAY = {
    "S6-17": ["S10-01", "S10-02", "S10-03"],                       # weight and air resistance named as the forces on a skydiver
    "S10-01": ["S1-23", "S6-08", "S6-14", "S6-20", "S9-13"],      # downward force = weight, force from the air = air resistance
    "S6-14": ["S1-23"], "S9-13": ["S1-23"], "S68-64": ["S1-23"],   # weight acts downwards
    "S68-04": ["S1-23", "S6-08", "S6-14", "S9-13", "S10-03"],     # "the Earth pulls it downwards with a gravitational force (its weight)"
    "S7-29": ["S1-23", "S6-10", "S6-14", "S6-29"],                # tension in a cable; downward arrow labelled weight
    "S7-23": ["S6-10", "S6-29"], "S7-30": ["S6-10"], "S8-27": ["S6-10"], "S9-17": ["S6-10"],   # tension in a cable or rope
    "S9-20": ["S6-09", "S6-64"], "S7-11": ["S6-09", "S6-64", "S9-20"], "S7-24": ["S6-09", "S6-64"],   # upthrust on a floating object
    "S7-16": ["S6-11", "S6-15"], "S7-62": ["S6-11", "S6-15"], "S68-05": ["S6-11", "S6-15"], "S68-07": ["S6-11", "S6-15"],   # normal reaction
    "S8-13": ["S6-19"], "S7-07": ["S6-19"],                        # a rocket's engine thrust
    "S10-17": ["S7-17"], "S10-08": ["S7-17"], "S7-03": ["S10-08", "S10-17"],   # steady velocity means zero resultant force
    "S8-29": ["S10-02", "S10-05", "S10-06"],                       # air resistance grows as a falling ball speeds up
    "S1-12": ["S66-07"],                                           # same speed, opposite directions: different velocities
    "S6-04": ["S1-11", "S1-62"],                                   # going round a bend at a steady speed: direction changes
    "S1-24": ["S9-12"],                                            # weight given in N
}
_fams = {i["id"][:-1] if i["id"][-1] in "abc" else i["id"] for i in items}
for _f, _nw in GIVEAWAY.items():
    assert _f in _fams and all(n in _fams for n in _nw), (_f, _nw)
for _it in items:
    _f = _it["id"][:-1] if _it["id"][-1] in "abc" else _it["id"]
    if _f in GIVEAWAY:
        _it["not_with"] = sorted(set(_it.get("not_with", []) + GIVEAWAY[_f]))
