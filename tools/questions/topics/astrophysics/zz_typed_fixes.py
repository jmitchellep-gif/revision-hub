# Typed-answer marking fixes from the fresh blind check of 29 Dec 2026 (replies "claude-fresh 8-astrophysics-*").
# Strict on wording (John, 28 Dec), but a clearly right answer scores and wrong physics never does.
# S60-17: "NGC" on its own is a catalogue, and NGC 1976 is the Orion Nebula, so the one-word NGC set goes.
tfix("S60-17", accept=["M51", "M101", "Messier 51", "Messier 101", "M104", "Messier 104"],
     drop_if=[["ngc"]], reject=["ngc", "ngc 1976"], add_if=[["m51"], ["m101"], ["m104"]])
tfix("S61-23", accept=["its mass is higher but its radius is larger", "its mass is bigger but its radius is larger"],
     reject=["it has a larger mass and a smaller radius", "larger mass and smaller radius", "more mass and a smaller radius"])
tfix("S62-01", add_rw=["acceleration", "sun", "suns"], wrong=["acceleration due to gravity", "the suns gravity"])
tfix("S62-09", add_rw=["neptune", "uranus", "uranuss", "mercury", "venus", "pluto", "neptunes"],
     wrong=["a moon of neptune", "uranuss moon"])
tfix("S64-09", reject=["yellow orange", "yellowy orange", "yellow or orange"])
tfix("S64-12", add_rw=["brightness", "luminosity", "age", "composition"], wrong=["temperature and brightness", "temperature and age"])
tfix("S64-20", accept=["less hot than the sun", "it is less hot than the sun", "less hot than other stars"],
     reject=["it is not cold", "not cool at all", "not cold", "it is not cool", "it is not cool at all"])
tfix("S65-19", add_rw=["temperature", "age", "colour", "brightness", "luminosity"], wrong=["mass and temperature", "mass and age"])
tfix("S81-03", accept=["it decreases and the frequency increases", "shorter, so the frequency increases", "shorter so the frequency increases",
                       "it goes down", "lower", "it gets lower", "it is lower"],
     add_if=[["goes", "down"], ["lower"]], add_rw=["doesnt", "dont"], wrong=["it doesnt get shorter", "it does not get shorter"])
tfix("S81-27", add_rw=["closer", "approaching", "nearer"], wrong=["it is getting closer faster", "it is approaching faster"])
tfix("S82-31", reject=["the galaxies were smaller", "galaxies were smaller", "the galaxies themselves were smaller"])
tfix("S64-85", accept=["orange colour", "orange colour class"])
tfix("S65-02", accept=["it will become a red giant", "it becomes a red giant", "it will turn into a red giant"])
tfix("S65-12", accept=["it is called a nebula", "its called a nebula"])
tfix("S65-25", accept=["it becomes a red supergiant", "it will become a red supergiant", "it turns into a red supergiant"])
tfix("S81-82", accept=["observed wavelength", "the observed wavelength"])
tfix("S82-03", accept=["it has been cooling", "it is falling", "decreasing", "it has been decreasing"],
     add_if=[["cooling"], ["falling"], ["decreasing"]])
tfix("S82-20", accept=["moving away from each other, not just from us", "moving away from each other not just from us"])
tfix("S82-36", accept=["not as dense", "it is not as dense", "it has been decreasing", "decreasing"], add_if=[["decreasing"]])
tfix("S82-84", accept=["background radiation"])
# Outside Claude check of 18 files, 1 Jan 2027: right answers that were refused, wrong ones that scored.
tfix("S81-03", accept=["the wavelength decreases and the frequency increases", "it decreases and the frequency increases"],
     reject=["lower frequency", "the frequency decreases", "frequency decreases"])
tfix("S61-23", reject=["it has a bigger mass and a smaller radius", "smaller radius", "it has a smaller radius"])
tfix("S64-12", reject=["core temperature", "the core temperature", "temperature of the core"], add_rw=["core"])
tfix("S64-20", reject=["the surface is not cool", "it is not cool", "not cool"])
tfix("S80-02", reject=["1 parsec", "100 parsecs", "one parsec", "a parsec"])
tfix("S81-27", reject=["galaxy y is moving faster", "y is moving faster", "galaxy y moves faster"])
tfix("S82-31", reject=["the galaxies were much smaller", "the galaxies were smaller", "galaxies were smaller"])
