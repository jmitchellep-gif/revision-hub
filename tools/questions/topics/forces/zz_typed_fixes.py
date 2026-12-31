# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 1-forces-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
# Each fix adds the checker's own examples to the item's tests, so test-questions.js keeps them true.
_byid = {i["id"]: i for i in items}
# tfix comes from qlib (shared by every topic since 29 Dec).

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

# Gemini check 31 Dec, files 02 and 03 (strict marking; anything Pearson credits still scores)
tfix("S1-10", accept=["surface area", "air temperature", "temperature of the air", "density of water", "speed of sound", "speed of sound in air"])
tfix("S1-81", drop_acc=["amount", "value"], why={"amount": "Write magnitude or size: those are the words that score.", "value": "Write magnitude or size: those are the words that score."})
tfix("S4-11", drop_rw=["constant"], accept=["its speed decreases at a constant rate", "it decelerates at a constant rate", "decelerates at a constant rate", "constant deceleration"],
     wrong=["constant speed", "it stays constant", "constant"])
tfix("S6-05", drop_acc=["form", "its form"], why={w: "Write shape: a force can change an object's shape (stretch, squash, bend or twist it)." for w in ["form", "its form"]})
tfix("S6-08", drop_acc=["w", "gravity force"], why={"w": "W is the symbol. The question asks for the name: weight.", "gravity force": "Call it weight. That is the word that scores."})
tfix("S6-11", drop_acc=["normal", "contact force"], drop_if=[["normal"], ["contact", "force"]], add_if=[["normal", "force"], ["normal", "contact"]],
     why={"normal": "Say normal contact force, or reaction.", "contact force": "Friction is a contact force too. Say normal contact force, or reaction."})
tfix("S6-20", drop_acc=["resistance"], why={"resistance": "Say air resistance, or drag."})
tfix("S6-23", drop_acc=["backward", "backwards"], why={"backward": "Friction acts in the opposite direction to the motion, whichever way it moves.", "backwards": "Friction acts in the opposite direction to the motion, whichever way it moves."})
tfix("S7-17", drop_rw=["forward", "forwards", "backwards"],
     accept=["0 N because the forward and backward forces are equal", "0 N, no net force acts", "zero because the forward and backward forces are equal"],
     wrong=["forwards", "it acts forwards", "backwards", "forward", "greater than zero", "it is not zero"])
tfix("S9-06", drop_acc=["field strength"], drop_if=[["field", "strength"]], add_if=[["gravitational", "field", "strength"], ["gravity", "field", "strength"], ["grav", "field", "strength"]],
     why={"field strength": "Say gravitational field strength. Magnetic and electric fields have a strength too."})
tfix("S10-07", drop_acc=["terminal v"])
tfix("S11-15", drop_rw=["braking", "dry"],
     accept=["a wet road increases braking distance", "worn tyres increase braking distance", "wet road instead of a dry road", "no tread on the tyres",
             "less braking force", "weaker braking force", "a smaller braking force", "the tyres lose grip"],
     add_if=[["less", "braking", "force"], ["weaker", "braking"], ["smaller", "braking", "force"], ["lose", "grip"], ["less", "grip"], ["less", "friction"]],
     reject=["less snow", "less oil", "less gravel", "fewer leaves", "less wet", "less ice", "no snow", "no oil", "no gravel", "no leaves", "no ice", "no rain"],
     wrong=["a dry road", "new tyres", "a lighter car", "no worn tyres", "less ice"])
tfix("S12-07", accept=["original", "natural", "unstretched", "unloaded"])
tfix("S66-07", drop_rw=["masses"],
     accept=["their speeds are the same but they move in opposite directions", "same speeds and masses, opposite directions",
             "momentum is a vector quantity, not a scalar", "their directions are not the same", "momentum is a vector, not a scalar"],
     wrong=["different speeds", "different masses", "momentum is a scalar"])
