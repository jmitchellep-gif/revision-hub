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

# ChatGPT check, 30 Dec: a store-name answer with a second, wrong store or "destroyed" added must not score.
_OTHER = ["kinetic", "thermal", "chemical", "gravitational", "elastic", "nuclear", "magnetic", "electrostatic", "electrical", "electric", "sound", "light", "destroyed", "created", "disappeared"]
for _id, _store in [("S30-08", "elastic"), ("S30-15", "thermal"), ("S30-28", "thermal"), ("S31-24", "thermal"), ("S34-14", "thermal"), ("S75-07", "thermal")]:
    tfix(_id, add_rw=[w for w in _OTHER if w != _store and not (_id == "S30-28" and w == "kinetic")], wrong=[_store + " and electrical", _store + " energy is destroyed"])
# ChatGPT check, 30 Dec: "force per kg of fuel" must not score for g; "air resistance as it falls towards the ground" must.
tfix("S35-07", add_rw=["fuel", "friction", "frictional", "drag", "air", "magnetic"], wrong=["force per kg of fuel", "frictional force per unit mass"])
tfix("S35-22", drop_rw=["ground", "floor", "surface"], reject=["friction with the ground", "friction from the ground", "friction with the floor", "friction on the ground"],
     right=["air resistance as it falls towards the ground"], wrong=["friction with the ground"])

# Gemini check 1 Jan: wrong answers scored through broad word groups
tfix("S30-07", add_rw=["magnetic", "magnetically", "electrostatic", "hard"], wrong=["magnetic force", "electrostatic force", "hard work"])
tfix("S30-15", reject=["thermal energy of the gas", "the gas thermal energy", "the gas's thermal energy", "thermal store of the gas burner", "the gas thermal store"], wrong=["thermal energy of the gas", "the gas thermal energy", "the gas's thermal store"])
# Outside Claude check of 18 files, 1 Jan 2027: right answers that were refused, wrong ones that scored.
tfix("S32-15", accept=["the density decreases because the volume increases", "it decreases because the volume increases", "density decreases as the volume increases"])
tfix("S36-02", accept=["total work done divided by time taken", "work done divided by time taken", "energy transferred divided by time taken"],
     reject=["time divided by energy transferred", "time taken divided by work done", "time divided by work done", "time taken divided by energy transferred"])
tfix("S32-02", reject=["there is no contact between the particles", "there is no energy in the particles", "no contact between the particles", "no energy in the particles"])
tfix("S75-22", reject=["once used it cannot be replaced", "once used it cant be replaced", "it cannot be replaced"])
