# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 4-energy-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
# S30-28 asks for a store: "the brakes get hot" names none, so the one-word hot/warm/heats sets go.
tfix("S30-28", accept=["it has not disappeared, it is in the thermal store of the brakes", "it is in the thermal store of the brakes",
                       "it has not disappeared it is in the thermal store of the brakes and surroundings"],
     drop_if=[["hot"], ["warm"], ["heats"]], drop_acc=["the brakes get hot"], reject=["it heats the air", "the brakes get warm", "the brakes heat up"],
     why={"the brakes get hot": "True, but the question asks for the store: the thermal store of the brakes and surroundings."})
tfix("S32-02", reject=["the particles have no energy to move", "particles have no energy to move", "the particles have no energy to vibrate",
                       "particles dont have energy", "the particles dont have any energy"])
tfix("S32-12", add_rw=["microwave", "microwaves", "radio", "visible"], wrong=["infrared or microwaves", "infrared and radio waves"])
tfix("S32-15", accept=["it decreases because the volume increases", "it decreases as the volume increases", "it decreases because the air expands",
                       "it decreases as the air expands"],
     reject=["the particles in the air become less dense", "particles in the air become less dense", "the air particles become less dense"])
tfix("S33-03", reject=["it should not be black", "should not be black", "not a dark colour", "it should not be dark", "not black or dark"])
tfix("S33-27", reject=["there is no air", "it has no air", "no gas"], add_rw=["oxygen", "carbon", "dioxide"],
     wrong=["oxygen gas", "carbon dioxide gas"])
tfix("S75-22", accept=["it wont run out however long we use it", "it will not run out however long we use it", "it lasts forever",
                       "it will last forever"],
     reject=["it will run out and cannot be replaced", "it runs out and cannot be replaced", "it cannot be replaced",
             "it doesnt last forever", "it does not last forever"],
     add_if=[["lasts", "forever"], ["last", "forever"]])
tfix("S75-22", reject=["it will not run out quickly", "it wont run out quickly", "it does not run out quickly", "it doesnt run out quickly"])
tfix("S30-15", accept=["thermal store of the water in the pan", "the thermal store of the water in the pan"])
tfix("S31-24", accept=["the thermal store of the surroundings, by heating", "thermal store of the surroundings by heating"])
# S36-02: "work done over time" stays refused, as "energy over time" already is (strict: say "per second" or "divided by time").
tfix("S36-02", accept=["the total energy transferred per second", "total energy transferred per second"])
