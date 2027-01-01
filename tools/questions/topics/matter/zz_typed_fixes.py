# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 5-matter-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
tfix("S40-14", add_rw=["magnetic", "electric"], wrong=["the magnetic field strength", "electric field strength"])
# Sealed tin: the volume is fixed, so the molecules do not get closer together.
tfix("S43-02", accept=["they dont move as quickly", "they do not move as quickly", "their kinetic energy falls", "their kinetic energy decreases"],
     add_if=[["dont", "as", "quickly"], ["not", "as", "quickly"], ["kinetic", "falls"], ["kinetic", "decreases"], ["kinetic", "drops"],
             ["speed", "decreases"]],
     add_rw=["closer", "together"], wrong=["they move slower and closer together", "they slow down and get closer together"])
tfix("S76-15", accept=["it breaks the bonds so the temperature stays the same", "it breaks the bonds, so the temperature stays the same"],
     add_rw=["stronger", "strengthens", "decreases", "decrease"],
     wrong=["it makes the bonds stronger", "it decreases their potential energy"])
tfix("S76-25", accept=["it is melting so the temperature does not rise", "it is melting, so the temperature does not rise"],
     reject=["the liquid is turning into a solid", "liquid turning into a solid", "the liquid turns into a solid"])
tfix("S77-24", accept=["so it doesnt let heat escape", "so it does not let heat escape", "so it doesnt let energy escape"],
     reject=["to stop heat going into the block", "to stop energy going into the block", "to take in energy from the surroundings",
             "to take in heat from the surroundings"])
tfix("S41-07", accept=["collisions between the gas molecules and the walls of the container", "collisions between the molecules and the walls",
                       "between the molecules and the walls", "collisions between molecules and the container walls"])
tfix("S77-02", accept=["1.0 kg", "1.0kg", "1.00 kg", "1.0 kilogram"])
# Outside Claude check, 1 Jan 2027.
tfix("S41-07", accept=["collisions between the particles and the walls", "collisions between particles and walls",
                       "collisions between the gas and the walls", "between the gas and the walls",
                       "between air molecules and the walls", "collisions between air molecules and the walls",
                       "the collisions with the walls, not with each other", "collisions with the walls, not with each other"])
tfix("S41-29", accept=["it moves in a straight line", "it travels in a straight line", "it goes in a straight line", "moves in a straight line"])
# S40-14: "free fall" alone doesn't name the quantity; "acceleration of free fall" still scores.
tfix("S40-14", drop_if=[["free", "fall"]], add_if=[["acceleration", "free", "fall"]], reject=["free fall", "freefall"],
     why={"free fall": "Free fall is a kind of motion, not the quantity. Write gravitational field strength."})
# Outside Claude check of 18 files, 1 Jan 2027: right answers that were refused, wrong ones that scored.
tfix("S43-02", accept=["the molecules lose kinetic energy", "the molecules have less kinetic energy", "their kinetic energy decreases"])
tfix("S76-15", accept=["it increases their potential energy, not their kinetic energy", "it increases their potential energy",
                       "it separates them so the temperature stays the same"])
tfix("S42-05", reject=["almost zero", "more than zero", "nearly zero", "close to zero"])
tfix("S76-25", reject=["it is turning from a liquid to a solid", "turning from a liquid to a solid", "liquid to solid", "changing from liquid to solid"])
