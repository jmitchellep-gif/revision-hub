# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 1-forces-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
# Each fix adds the checker's own examples to the item's tests, so test-questions.js keeps them true.
_byid = {i["id"]: i for i in items}
def tfix(id, accept=(), reject=(), add_if=(), add_rw=(), drop_rw=(), drop_if=(), right=(), wrong=()):
    it = _byid[id]; assert it["type"] == "typed", id
    it["accept"] = it["accept"] + [a for a in accept if a not in it["accept"]]
    it["reject"] = it["reject"] + [r for r in reject if r not in it["reject"]]
    if add_if or drop_if:
        it["accept_if"] = [s for s in it.get("accept_if", []) if s not in [list(x) for x in drop_if]] + [list(s) for s in add_if]
    if add_rw or drop_rw:
        rw = [w for w in it.get("reject_words", []) if w not in drop_rw]
        it["reject_words"] = rw + [w for w in add_rw if w not in rw]
    t = it.setdefault("tests", {"right": [], "wrong": []})
    t["right"] = t["right"] + list(right) + [a for a in accept if a not in t["right"]]
    t["wrong"] = t["wrong"] + list(wrong) + [r for r in reject if r not in t["wrong"]]

tfix("S1-10", accept=["depth", "width", "radius", "diameter", "amplitude"],
     add_if=[["depth"], ["width"], ["radius"], ["diameter"], ["amplitude"]], add_rw=["water", "fluid"],
     right=["the depth"], wrong=["water resistance", "fluid resistance"])
tfix("S1-23", accept=["to the earth"], add_if=[["to", "earth"]], add_rw=["opposite", "against", "perpendicular"],
     wrong=["in the opposite direction to gravity", "against the direction of gravity", "perpendicular to the ground"])
tfix("S1-02", accept=["direction not just size", "direction not only size", "vectors have direction but scalars do not",
                      "vectors have direction but scalars dont", "vectors have direction and scalars do not", "a vector has direction but a scalar does not"])
tfix("S1-09", accept=["impulse"], add_if=[["impulse"]])
tfix("S3-12", accept=["no change in distance", "there is no change in distance", "motionless", "static", "not in motion", "it is not in motion"],
     reject=["no change in speed", "it has no change in speed", "it is moving but its speed is not changing"],
     add_if=[["no", "change", "distance"], ["motionless"], ["static"], ["not", "motion"]], add_rw=["acceleration", "but"],
     wrong=["it has no acceleration, constant speed", "zero acceleration, constant speed"])
tfix("S3-13", accept=["the object's speed is going up", "speed goes up", "its speed goes up", "its speed is going up"],
     add_if=[["speed", "going", "up"], ["speed", "goes", "up"]])
tfix("S4-11", accept=["slowing down at a constant rate", "it is slowing down at a constant rate", "slows down at a constant rate",
                      "decelerating at a constant rate", "it is decelerating at a constant rate"],
     add_rw=["acceleration"], wrong=["its acceleration is decreasing"])
tfix("S5-10", accept=["acceleration in metres per second squared"],
     reject=["rate of change of acceleration", "the rate of change of acceleration", "change in acceleration"],
     add_rw=["multiplied", "times"], drop_rw=["squared"], wrong=["change in velocity multiplied by time"])
tfix("S5-17", accept=["change in displacement"], reject=["distance over time", "change in distance over time"], add_rw=["over"])
tfix("S6-05", add_if=[[w] for w in ["stretching", "stretches", "squashing", "squashes", "bending", "bends", "twisting", "twists",
                                     "compressing", "compresses", "compression", "deforming"]],
     right=["stretching it", "squashing", "bending it", "compression"])
tfix("S6-19", reject=["up thrust", "the up thrust", "up thrust force"])
tfix("S6-20", add_if=[["air", "resistance"], ["wind", "resistance"], ["drag"], ["air", "friction"]],
     add_rw=["not", "upthrust", "thrust", "weight", "lift"],
     right=["air resistance force", "the drag", "force of air resistance", "friction with the air"], wrong=["not air resistance"])
tfix("S7-17", accept=["no resultant force acts on it", "there isnt a resultant force", "there is not a resultant force",
                      "zero because the forwards and backwards forces are equal", "zero because the forward and backward forces are equal",
                      "the forwards and backwards forces are equal", "the forward and backward forces are equal"],
     wrong=["zero because no forces act on it"])   # "act" stays a refused word: "no forces act" is wrong physics
tfix("S7-26", add_if=[["opposite", "movement"], ["against", "movement"]], right=["opposite to its movement", "against its movement"])
tfix("S8-18", accept=["x 3", "× 3", "it is x 3"],
     add_rw=["slower", "slow", "lower", "reduces", "reduced", "decreased", "decreasing", "divide", "doesnt", "isnt"],
     wrong=["3 times slower", "reduces by a factor of 3", "decreased 3 times", "3 times lower"])
tfix("S9-06", add_rw=["magnetic", "electric", "electrostatic"], wrong=["magnetic field strength", "electric field strength"])
tfix("S11-15", accept=["there is less friction between the tyres and the road surface", "decreased friction", "friction decreases", "decreased grip"],
     reject=["no ice on the road", "no rain", "faster braking", "heavy braking", "less mass", "less speed", "less weight", "less load",
             "less worn tyres", "less worn brakes", "less worn"],
     drop_rw=["less"], add_rw=["no", "braking"], drop_if=[["faster"], ["heavy"], ["fast"]],
     add_if=[["faster", "car"], ["car", "faster"], ["driving", "faster"], ["going", "faster"], ["travelling", "faster"], ["faster", "speed"],
             ["heavy", "load"], ["heavy", "car"], ["heavy", "vehicle"], ["decreased", "friction"], ["decreases", "friction"], ["decrease", "friction"],
             ["reduces", "friction"], ["friction", "decreases"], ["decreased", "grip"], ["decreases", "grip"], ["reduces", "grip"], ["less", "grip"]],
     right=["the car is going faster", "a heavy load in the boot", "less friction between the tyres and the road surface"])
tfix("S66-07", accept=["momentum has both size and direction", "same speeds but opposite directions",
                       "equal masses and speeds but different directions"])
tfix("S67-15", reject=["bigger force as less time", "a bigger force as less time", "bigger force because less time", "more force as less time"],
     right=["decreases as the time increases"])
tfix("S68-18", add_if=[["same", "force", "opposite"], ["same", "amount", "opposite"]],
     right=["the same force in the opposite direction", "the same amount of force but opposite"])
tfix("S68-22", drop_rw=["towards"], reject=["towards the alpha", "towards the alpha particle", "towards the nucleus", "towards the gold nucleus"],
     right=["it pushes it towards the right", "towards the right side"])
tfix("S69-07", accept=["com", "c of m"])

# Gemini check 31 Dec: right contrasts that were refused
tfix("S1-02", accept=["vectors have direction scalars dont", "vectors have direction scalars do not", "vectors have direction and scalars dont",
                      "a vector has direction a scalar does not", "a vector has direction a scalar doesnt", "direction not just magnitude", "direction not only magnitude",
                      "direction as well as size", "direction as well as magnitude"],
     right=["vectors have direction, scalars dont", "vectors have direction, scalars don't", "direction, not just magnitude", "Direction as well as size."])
