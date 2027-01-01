# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 6-magnetism-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
tfix("S45-25", add_rw=["current", "charge", "voltage", "emf"], wrong=["induced current", "induced charge", "induced voltage"])
# S46-03 asks about the field: "the lines are denser" only restates what the diagram shows.
tfix("S46-03",
     reject=["the lines are denser", "a greater number of field lines", "more lines", "the field lines are denser", "the lines are closer together"],
     why={"the lines are denser": "That describes the lines. Say what it shows about the field: it is stronger there."})
tfix("S48-22", accept=["double the current", "double the number of turns", "double the voltage"],
     add_if=[["double", "current"], ["doubling", "current"], ["double", "turns"], ["double", "voltage"]],
     add_rw=["reducing", "halve", "halving", "decreasing", "decreased", "reduced"],
     wrong=["reducing the number of turns", "halve the number of turns"])
tfix("S79-12", accept=["a high voltage increases the risk of electric shock", "high voltage increases the risk of electric shock"],
     reject=["appliances need less power", "appliances use less power", "so appliances need less power"])
tfix("S45-13", accept=["hard to magnetise and keeps its magnetism", "difficult to magnetise and difficult to demagnetise",
                       "hard to magnetise and hard to demagnetise", "it is hard to magnetise and keeps its magnetism"])
tfix("S46-10", accept=["away from the north pole and towards the south pole", "away from north and towards south"])
tfix("S46-35", accept=["constant spacing", "a constant distance apart", "constant distance apart"],
     add_if=[["constant", "spacing"], ["constant", "distance"]])
tfix("S47-02", accept=["a magnetic field caused by the electric current", "a magnetic field caused by the current",
                       "a magnetic field produced by the electric current"])
tfix("S47-18", accept=["it reverses but the strength stays the same", "it reverses, the strength stays the same"])
tfix("S47-30", accept=["it no longer points north", "it stops pointing north"])
tfix("S49-03", accept=["move the magnet so that a current flows", "the field through the coil changes", "the magnetic field through the coil changes"],
     add_if=[["field", "changes"], ["changes", "field"]])
tfix("S49-09", accept=["increase the strength of the magnet", "push it in faster to get a bigger current"],
     add_if=[["increase", "strength"], ["stronger", "magnet"]], wrong=["increase the strength of the current"])
tfix("S49-26", accept=["it is moving faster, so it spends less time in the coil", "it is moving faster so it spends less time in the coil"])
tfix("S49-81", accept=["0 mV", "0 millivolts", "it reads zero", "reads zero", "it reads 0"])
tfix("S50-08", accept=["dont turn the handle so quickly", "do not turn the handle so quickly", "dont turn it so quickly",
                       "dont turn the handle so fast", "do not turn the handle so fast"])
tfix("S50-29", accept=["pedal fast", "cycle fast", "ride faster so there is more current", "pedal faster so there is more current"])
tfix("S78-26", accept=["it has no positive or negative charge", "it has no positive or negative charge so no force"])
tfix("S79-02", accept=["alternating current not dc", "ac not direct current", "alternating current, not dc"])
# Outside Claude check of 18 files, 1 Jan 2027: right answers that were refused, wrong ones that scored.
tfix("S49-09", accept=["increase the velocity of the magnet", "increase the magnet's velocity"])
tfix("S49-81", accept=["it falls to zero", "it drops to zero", "it goes to zero", "it returns to zero"])
tfix("S50-29", accept=["increase velocity", "increase the velocity", "increase his velocity", "increase her velocity"])
tfix("S46-03", reject=["the lines are more dense", "there is a greater number of field lines", "more field lines", "the lines are denser"],
     why={"the lines are more dense": "That describes the diagram. Say what it shows about the field: it is stronger there."})
tfix("S48-22", reject=["change the number of turns", "change the current", "change the turns"])
tfix("S79-12", reject=["appliances need less energy", "appliances need a higher voltage", "appliances need more energy"])
