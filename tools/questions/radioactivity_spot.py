# Spot the error PRACTICE set for Radioactivity (separate from the Star check pool).
# use=["practice"]: buildCheck only draws items whose use includes "check", so these never appear in a Star check.
# Exec'd by build_radioactivity.py after the other item files (shares o() and add()).
# Rules (John, 16 Dec): ask for the FIRST mistake ("In which line was the error made?"); later knock-on lines go in carried;
# working laid out as students should, equals signs lined up; X for every nucleus in isotope items.

def sp(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None):
    d = dict(id=id, star=id[:3], spec=spec, type="spot", level=level, use=["practice"], stem="Spot the error. " + stem, lines=lines,
             wrong=wrong, fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    add(**d)

# ---------------- S51 Atoms and isotopes ----------------
sp("S51-61", "P7.2", 1, "A student works out the particles in [[23|11|X]].",
   ["Protons = 11", "Neutrons = 23 − 11 = 12", "Electrons in a neutral atom = 12"], 2,
   [o("Electrons in a neutral atom = 11", True), o("Electrons in a neutral atom = 23", why="23 is protons plus neutrons."),
    o("Electrons in a neutral atom = 34", why="There is no reason to add the two numbers."), o("Electrons in a neutral atom = 0", why="A neutral atom has electrons to balance the protons.")],
   "Electrons balance the protons' charge: electrons = atomic number.", ["atomic number", "electron"])
sp("S51-62", "P7.3", 2, "A student explains why [[12|6|X]] and [[14|6|X]] are isotopes.",
   ["Both have atomic number 6.", "So both nuclei have 6 protons.", "They have different numbers of protons in the nucleus.", "So they are isotopes of the same element."], 2,
   [o("They have different numbers of neutrons in the nucleus.", True), o("They have different numbers of electrons around the nucleus.", why="Neutral isotopes have the same number of electrons."),
    o("They have different charges on the nucleus.", why="Same protons means the same charge on the nucleus."), o("They have different numbers of nuclei in each atom.", why="Every atom has one nucleus.")],
   "Isotopes: same number of protons, different number of neutrons.", ["isotope", "neutron"])
sp("S51-63", "P7.2", 2, "A student describes the atom.",
   ["The nucleus is tiny compared with the whole atom.", "It contains protons and electrons.", "The nucleus is positively charged.", "Most of the atom's mass is in the nucleus."], 1,
   [o("It contains protons and neutrons.", True), o("It contains electrons and neutrons.", why="Electrons are outside the nucleus."),
    o("It contains only protons.", why="Neutrons are in the nucleus too (except in hydrogen-1)."), o("It contains only neutrons.", why="Then the nucleus would have no charge.")],
   "Protons and neutrons are in the nucleus; electrons are outside it.", ["nucleus", "proton", "neutron"])
sp("S51-64", "P7.3", 2, "A student compares two nuclei, [[39|19|X]] and [[40|19|X]].",
   ["Atomic number of both = 19", "Neutrons in the first = 39 − 19 = 20", "Neutrons in the second = 40 − 19 = 22", "So the second has 2 more neutrons."], 2,
   [o("Neutrons in the second = 40 − 19 = 21", True), o("Neutrons in the second = 40 + 19 = 59", why="Neutrons = mass number − atomic number."),
    o("Neutrons in the second = 40 − 21 = 19", why="Take away the atomic number, 19."), o("Neutrons in the second = 40 − 19 − 1 = 20", why="Just take the atomic number from the mass number.")],
   "40 − 19 = 21, so the second nucleus has just 1 more neutron.", ["mass number", "neutron"], carried=[3])

# ---------------- S52 Alpha, beta and gamma ----------------
sp("S52-61", "P7.5", 1, "A student compares the three radiations.",
   ["Alpha is stopped by paper.", "Beta is stopped by a few millimetres of aluminium.", "Gamma is the most ionising of the three.", "Gamma is only reduced by thick lead or concrete."], 2,
   [o("Gamma is the least ionising of the three.", True), o("Gamma is just as ionising as alpha is.", why="Alpha is far more ionising than gamma."),
    o("Gamma is a little more ionising than beta.", why="Beta is more ionising than gamma."), o("Gamma does not ionise any atoms at all.", why="Gamma is an ionising radiation, just weakly.")],
   "The most penetrating radiation is the least ionising: gamma.", ["ionising", "penetrating"])
sp("S52-62", "P7.6", 2, "A student analyses a penetration experiment. Background is 25 counts per minute.",
   ["With no absorber: 525 counts per minute", "With paper: 520 counts per minute", "So the source gives out alpha radiation.", "With 5 mm aluminium: 25 counts per minute"], 2,
   [o("So the source does not give out alpha radiation.", True), o("So the source gives out gamma radiation.", why="Aluminium stops it completely, so it isn't gamma."),
    o("So the source gives out alpha and gamma radiation.", why="Paper made almost no change, so there is no alpha."), o("So the source gives out only background radiation.", why="525 is far above the background of 25.")],
   "Paper made almost no difference, so there is no alpha. Aluminium then stops it all: beta.", ["background", "alpha"])
sp("S52-63", "P7.4", 2, "A student explains radioactive decay.",
   ["Some nuclei are unstable.", "They give out radiation to become more stable.", "We can predict which nucleus will decay next.", "The radiation can ionise atoms it hits."], 2,
   [o("We cannot predict which nucleus will decay next.", True), o("We can predict it if we know the half-life.", why="Half-life describes a large number of nuclei, not one."),
    o("We can predict it if the sample is heated.", why="Heating does not change radioactive decay."), o("We can predict it from the mass number.", why="Decay of one nucleus is random.")],
   "Decay is random: no one can predict when a particular nucleus will decay.", ["random", "unstable"])
sp("S52-64", "P7.5", 2, "A student describes beta particles.",
   ["A beta particle is a fast-moving electron.", "It comes from the electrons around the nucleus.", "It has a charge of −1.", "It is stopped by a few millimetres of aluminium."], 1,
   [o("It comes from the nucleus, when a neutron changes.", True), o("It comes from the outer electron shell of the atom.", why="Beta comes from the nucleus."),
    o("It comes from a proton that splits into two parts.", why="A neutron changes into a proton and an electron."), o("It comes from the air molecules around the source.", why="Beta comes from the nucleus.")],
   "Beta particles come from the nucleus: a neutron turns into a proton and an electron.", ["beta particle", "nucleus"])

# ---------------- S53 Nuclear equations ----------------
sp("S53-61", "P7.8", 2, "A student completes [[238|92|X]] → [[A|Z|Y]] + [[4|2|α]].",
   ["Top: 238 = A + 4", "A = 234", "Bottom: 92 = Z + 2", "Z = 94"], 3,
   [o("Z = 90", True), o("Z = 92", why="The bottom numbers must add to 92."), o("Z = 88", why="Only 2 is taken away, not 4."), o("Z = 46", why="Subtract 2; don't divide by 2.")],
   "92 − 2 = 90. Alpha decay lowers the atomic number by 2.", ["atomic number", "alpha"])
sp("S53-62", "P7.7", 2, "A student describes beta decay of [[14|6|X]].",
   ["A neutron changes into a proton and an electron.", "The electron leaves as a beta particle.", "The atomic number goes down by 1, to 5.", "The mass number stays at 14."], 2,
   [o("The atomic number goes up by 1, to 7.", True), o("The atomic number stays the same, at 6.", why="A proton is gained, so it goes up."),
    o("The atomic number goes up by 2, to 8.", why="One neutron becomes one proton."), o("The atomic number goes down by 2, to 4.", why="That's alpha decay.")],
   "Beta decay: a neutron becomes a proton, so the atomic number goes up by 1.", ["beta decay", "atomic number"])
sp("S53-63", "P7.8", 2, "A student completes [[60|27|X]] → [[60|28|Y]] + ?.",
   ["Top: 60 = 60 + ?, so the top number is 0", "Bottom: 27 = 28 + ?, so the bottom number is +1", "So the particle is a beta particle."], 1,
   [o("Bottom: 27 = 28 + ?, so the bottom number is −1", True), o("Bottom: 27 = 28 + ?, so the bottom number is 0", why="27 − 28 = −1."),
    o("Bottom: 27 = 28 + ?, so the bottom number is +2", why="27 − 28 = −1."), o("Bottom: 27 = 28 + ?, so the bottom number is +55", why="Take away, don't add.")],
   "27 − 28 = −1: a beta particle, [[0|−1|β]].", ["beta particle", "balance"])
sp("S53-64", "P7.7", 1, "A student describes the effect of each radiation on a nucleus.",
   ["Alpha: mass number −4, atomic number −2", "Beta: mass number unchanged, atomic number +1", "Gamma: mass number −1, atomic number unchanged", "Neutron: mass number −1, atomic number unchanged"], 2,
   [o("Gamma: mass number unchanged, atomic number unchanged", True), o("Gamma: mass number down by 4, atomic number unchanged", why="Gamma is a wave: no particles leave."),
    o("Gamma: mass number unchanged, atomic number down by 1", why="Gamma has no charge."), o("Gamma: mass number up by 1, atomic number up by 1", why="Nothing is gained in gamma emission.")],
   "Gamma is an electromagnetic wave: neither number changes.", ["gamma", "mass number"])

# ---------------- S54 Detection and background ----------------
sp("S54-61", "P7.10", 1, "A student lists sources of background radiation.",
   ["Radon gas from rocks", "Cosmic rays from space", "Radio waves from mobile phones", "Food and drink"], 2,
   [o("Medical X-rays and scans", True), o("Visible light from the Sun", why="Visible light is not ionising."),
    o("Microwaves from ovens", why="Microwaves are not ionising."), o("Heat from radiators", why="Infrared is not ionising.")],
   "Background radiation is ionising. Mobile phone radio waves are not.", ["background radiation", "ionising"])
sp("S54-62", "P7.10", 2, "A student corrects a reading for background. Background is 18 counts per minute.",
   ["Reading with the source = 150 counts per minute", "Corrected count rate = 150 + 18", "Corrected count rate = 168 counts per minute"], 1,
   [o("Corrected count rate = 150 − 18", True), o("Corrected count rate = 150 × 18", why="Background is taken away."),
    o("Corrected count rate = 150 ÷ 18", why="Background is taken away."), o("Corrected count rate = 18 − 150", why="Take the background from the reading, not the other way.")],
   "Take background away: 150 − 18 = 132 counts per minute.", ["background", "count rate"], carried=[2])
sp("S54-63", "P7.9", 1, "A student describes how to detect radiation.",
   ["A Geiger-Müller tube detects radiation.", "It is joined to a counter.", "Photographic film glows when radiation hits it.", "Workers wear film badges."], 2,
   [o("Photographic film darkens when radiation hits it.", True), o("Photographic film melts when radiation hits it.", why="It darkens."),
    o("Photographic film clicks when radiation hits it.", why="That's the Geiger-Müller counter."), o("Photographic film fades when radiation hits it.", why="It darkens.")],
   "Film darkens (is exposed) when ionising radiation hits it.", ["photographic film", "Geiger-Müller tube"])
sp("S54-64", "P7.10", 2, "A student measures background in counts per minute.",
   ["Count in 5 minutes = 95", "Background = 95 × 5", "Background = 475 counts per minute"], 1,
   [o("Background = 95 ÷ 5", True), o("Background = 95 − 5", why="Divide the count by the time."), o("Background = 5 ÷ 95", why="Count ÷ time, not time ÷ count."), o("Background = 95 + 5", why="Divide the count by the time.")],
   "95 ÷ 5 = 19 counts per minute.", ["background", "count rate"], carried=[2])

# ---------------- S55 Activity and half-life ----------------
sp("S55-61", "P7.13", 2, "A source has activity 640 Bq and half-life 2 hours. Find the activity after 6 hours.",
   ["Number of half-lives = 6 ÷ 2 = 3", "Activity = 640 ÷ 3", "Activity = 213 Bq"], 1,
   [o("Activity = 640 ÷ 2 ÷ 2 ÷ 2", True), o("Activity = 640 × 2 × 2 × 2", why="Activity falls over time."), o("Activity = 640 − 2 − 2 − 2", why="Halve for each half-life."), o("Activity = 640 ÷ 6 ÷ 2", why="Halve once per half-life.")],
   "Halve three times: 640 → 320 → 160 → 80 Bq.", ["half-life", "activity"], carried=[2])
sp("S55-62", "P7.12", 1, "A student defines half-life.",
   ["Half-life is a property of each isotope.", "It is half the time it takes for all the nuclei to decay.", "Different isotopes have different half-lives."], 1,
   [o("It is the time for half the unstable nuclei to decay.", True), o("It is the time for half the mass of the source to vanish.", why="The mass hardly changes."),
    o("It is the time for the source to give out half its energy.", why="Half-life is about nuclei (or activity)."), o("It is half the time for the activity to reach zero.", why="Decay is random: activity never neatly reaches zero.")],
   "Half-life: the time for half the unstable nuclei (or the activity) to halve.", ["half-life"])
sp("S55-63", "P7.13", 2, "A student finds the half-life from a graph. The activity starts at 800 Bq.",
   ["Half of 800 Bq = 400 Bq", "Read across from 400 Bq to the curve", "Read down: the curve is at 400 Bq at 30 s", "Then read across from 200 Bq: 60 s, so the half-life is 60 s"], 3,
   [o("Then read across from 200 Bq: 60 s, so the half-life is 30 s", True), o("Then read across from 200 Bq: 45 s, so the half-life is 15 s", why="Each half-life on the same curve is the same length."),
    o("Then read across from 200 Bq: 90 s, so the half-life is 90 s", why="Read the graph again: 200 Bq is reached at 60 s."), o("Then read across from 200 Bq: 60 s, so the half-life is 120 s", why="Half-life is the time to halve once.")],
   "Half-life is the same each time: 800 → 400 at 30 s, 400 → 200 at 60 s, so 30 s.", ["half-life", "graph"])
sp("S55-64", "P7.11", 1, "A student explains activity.",
   ["Activity is the number of decays each second.", "It is measured in hertz.", "Activity falls over time."], 1,
   [o("It is measured in becquerels.", True), o("It is measured in joules.", why="Joules measure energy."), o("It is measured in counts per hour.", why="Activity is decays per second: becquerels."), o("It is measured in kilograms.", why="Activity is measured in becquerels.")],
   "1 Bq = 1 decay per second.", ["activity", "becquerel"])

# ---------------- S56 Uses and dangers ----------------
sp("S56-61", "P7.14", 2, "A student chooses a medical tracer.",
   ["The tracer is injected into the patient.", "It must give out gamma, so it can be detected outside the body.", "It should have a long half-life so it lasts.", "Then doctors can follow where it goes."], 2,
   [o("It should have a short half-life so the dose is low.", True), o("It should have no half-life so it never decays.", why="Then it would give out no radiation."),
    o("It should have a long half-life so it is cheap.", why="Cost is not the reason: the patient's dose is."), o("It should have a half-life of many years.", why="That would irradiate the patient for years.")],
   "A short half-life: long enough for the scan, then the activity falls quickly.", ["tracer", "half-life"])
sp("S56-62", "P7.15", 2, "A student compares contamination and irradiation.",
   ["Irradiation: exposed to radiation from a source outside the body.", "An irradiated object becomes radioactive.", "Contamination: radioactive material gets on or into the body.", "Contamination continues until the material is removed."], 1,
   [o("An irradiated object does not become radioactive.", True), o("An irradiated object becomes radioactive only for a day.", why="It doesn't become radioactive at all."),
    o("An irradiated object becomes radioactive if it is metal.", why="Irradiation never makes things radioactive."), o("An irradiated object becomes contaminated as well.", why="Contamination needs the source itself to get on or in it.")],
   "Irradiation does not make things radioactive. That is why food and equipment can be sterilised this way.", ["irradiation", "contamination"])
sp("S56-63", "P7.14", 2, "A student explains a thickness gauge for paper.",
   ["A source is placed on one side of the paper, a detector on the other.", "Alpha is used because it is partly absorbed by paper.", "If the paper gets thicker, the count rate falls.", "The rollers then press harder."], 1,
   [o("Beta is used because it is partly absorbed by paper.", True), o("Gamma is used because it is partly absorbed by paper.", why="Gamma passes through paper almost unchanged."),
    o("Alpha is used because it passes straight through paper.", why="Alpha is stopped by paper."), o("Gamma is used because it is fully absorbed by paper.", why="Gamma is hardly absorbed by paper.")],
   "Beta: paper absorbs some of it, so the count changes with thickness.", ["beta", "thickness gauge"])
sp("S56-64", "P7.16", 2, "A student explains how nuclear waste is stored.",
   ["Some waste has a very long half-life.", "So it stays radioactive for a short time.", "It is sealed in containers.", "It is stored deep underground."], 1,
   [o("So it stays radioactive for a very long time.", True), o("So it stops being radioactive straight away.", why="Long half-life means slow decay."),
    o("So it becomes more radioactive over time.", why="Activity falls, just slowly."), o("So it is radioactive only when it is hot.", why="Temperature doesn't change decay.")],
   "Long half-life: activity stays high for a long time, so storage must last.", ["half-life", "radioactive waste"])

# ---------------- S57 Fission ----------------
sp("S57-61", "P7.18", 2, "A student describes fission of uranium-235.",
   ["A neutron is absorbed by a U-235 nucleus.", "The atom splits into two smaller atoms.", "Two or three neutrons are released.", "Energy is released."], 1,
   [o("The nucleus splits into two smaller nuclei.", True), o("The nucleus splits into many separate protons.", why="It splits into two daughter nuclei."),
    o("The nucleus splits into electrons and gamma rays.", why="It splits into two daughter nuclei."), o("The nucleus joins with another uranium nucleus.", why="That's fusion.")],
   "Say nucleus, not atom: the nucleus splits into two daughter nuclei.", ["fission", "nucleus"])
sp("S57-62", "P7.19", 2, "A student finds how many neutrons are released: [[235|92|U]] + [[1|0|n]] → [[144|56|Ba]] + [[89|36|Kr]] + neutrons.",
   ["Top numbers before = 235 + 1 = 236", "Top numbers after = 144 + 89 = 233", "Neutrons = 236 − 233 = 2"], 2,
   [o("Neutrons = 236 − 233 = 3", True), o("Neutrons = 236 + 233 = 469", why="Take away to find what's left over."), o("Neutrons = 235 − 233 = 2", why="Include the neutron absorbed (236)."), o("Neutrons = 236 − 233 − 1 = 2", why="The absorbed neutron is already counted in 236.")],
   "236 − 233 = 3 neutrons.", ["fission", "neutron"])
sp("S57-63", "P7.18", 2, "A student explains where fission energy goes.",
   ["The U-235 nucleus splits.", "Energy is released.", "It is released as light energy of the fission products.", "This heats the water in the reactor."], 2,
   [o("It is released as kinetic energy of the fission products.", True), o("It is released as chemical energy of the fission products.", why="Fission is a nuclear process."),
    o("It is released as sound energy of the fission products.", why="The products move fast: kinetic energy."), o("It is released as gravitational energy of the products.", why="The products move fast: kinetic energy.")],
   "The products fly apart fast: kinetic energy, which heats the reactor.", ["fission", "kinetic energy"])
sp("S57-64", "P7.19", 1, "A student describes the products of fission.",
   ["Two daughter nuclei are made.", "The daughter nuclei are stable.", "Two or three neutrons are released."], 1,
   [o("The daughter nuclei are radioactive.", True), o("The daughter nuclei are electrons.", why="They are nuclei."), o("The daughter nuclei are uranium.", why="They are smaller nuclei, such as barium and krypton."), o("The daughter nuclei are neutrons.", why="Neutrons are released as well, but the daughters are nuclei.")],
   "The daughter nuclei are radioactive: they are the source of nuclear waste.", ["daughter nuclei", "radioactive"])

# ---------------- S58 Chain reactions and reactors ----------------
sp("S58-61", "P7.21", 2, "A student explains the parts of a reactor.",
   ["Fuel rods contain U-235.", "The moderator absorbs neutrons.", "Control rods are made of boron.", "The reaction is kept steady."], 1,
   [o("The moderator slows neutrons down.", True), o("The moderator speeds neutrons up.", why="It slows them so U-235 absorbs them more easily."),
    o("The moderator splits neutrons up.", why="It slows them down."), o("The moderator makes extra neutrons.", why="It slows them down.")],
   "Moderator slows neutrons; control rods absorb them.", ["moderator", "control rods"])
sp("S58-62", "P7.21", 2, "A student explains how to slow the reaction down.",
   ["The reactor is too hot.", "The control rods are raised out of the core.", "So they absorb more neutrons.", "Fewer fissions happen each second."], 1,
   [o("The control rods are lowered into the core.", True), o("The control rods are taken out completely.", why="That would speed the reaction up."),
    o("The control rods are replaced by a moderator.", why="More moderator means more fissions."), o("The control rods are heated to a high temperature.", why="Lower them so they absorb more neutrons.")],
   "Lower the control rods: they absorb more neutrons, so fewer fissions.", ["control rods"])
sp("S58-63", "P7.20", 2, "A student explains a chain reaction.",
   ["A U-235 nucleus absorbs a neutron and splits.", "The daughter nuclei go on to split other U-235 nuclei.", "Each of those splits releases more neutrons.", "The reaction keeps going."], 1,
   [o("The neutrons released go on to split other U-235 nuclei.", True), o("The electrons released go on to split other U-235 nuclei.", why="Neutrons carry the chain on."),
    o("The protons released go on to split other U-235 nuclei.", why="Neutrons carry the chain on."), o("The gamma rays released go on to split other U-235 nuclei.", why="Neutrons carry the chain on.")],
   "It is the neutrons released that are absorbed by other U-235 nuclei.", ["chain reaction", "neutron"])
sp("S58-64", "P7.22", 1, "A student explains reactor shielding.",
   ["The core is surrounded by thick concrete.", "This stops the reactor exploding.", "It protects the workers."], 1,
   [o("This absorbs ionising radiation from the core.", True), o("This keeps all the heat inside the reactor core.", why="Shielding is for radiation, not heat."),
    o("This makes the fission reactions go much faster.", why="Shielding doesn't change the reaction."), o("This holds the control rods firmly in their place.", why="Shielding is for radiation.")],
   "Shielding absorbs radiation (gamma and neutrons) from the core.", ["shielding"])

# ---------------- S59 Fusion ----------------
sp("S59-61", "P7.24", 2, "A student describes fusion.",
   ["Two small nuclei join.", "They form a larger nucleus.", "The new nucleus has more mass than the two nuclei had.", "Energy is released."], 2,
   [o("The new nucleus has less mass than the two nuclei had.", True), o("The new nucleus keeps exactly the original total mass.", why="Some mass is lost: that is the energy."),
    o("The new nucleus has double the mass of the two nuclei.", why="Mass is lost, not gained."), o("The new nucleus has no mass at all.", why="It has slightly less mass.")],
   "A little mass is lost, and that lost mass is released as energy.", ["fusion", "mass"])
sp("S59-62", "P7.26", 2, "A student explains why fusion needs a high temperature.",
   ["Nuclei are positively charged.", "So they attract each other.", "They must move very fast to get close enough.", "High temperature makes them move faster."], 1,
   [o("So they repel each other.", True), o("So they ignore each other.", why="Like charges repel."), o("So they cancel each other out.", why="Like charges repel."), o("So they lose their charge.", why="Like charges repel.")],
   "Positive nuclei repel each other (electrostatic repulsion).", ["fusion", "repulsion"])
sp("S59-63", "P7.23", 1, "A student compares fission and fusion.",
   ["Fission splits a large nucleus.", "Fusion splits small nuclei apart.", "Both release energy."], 1,
   [o("Fusion joins small nuclei together.", True), o("Fusion splits large nuclei apart.", why="That's fission."), o("Fusion makes nuclei lose their protons.", why="Fusion joins small nuclei."), o("Fusion turns nuclei into atoms.", why="Fusion joins small nuclei.")],
   "Fission splits a large nucleus; fusion joins small nuclei.", ["fission", "fusion"])
sp("S59-64", "P7.25", 1, "A student explains how the Sun shines.",
   ["The Sun is a star.", "It is powered by nuclear fission.", "Hydrogen nuclei join to make helium."], 1,
   [o("It is powered by nuclear fusion.", True), o("It is powered by burning hydrogen gas.", why="It's a nuclear process, not burning."),
    o("It is powered by radioactive decay.", why="Stars are powered by fusion."), o("It is powered by chemical reactions.", why="Stars are powered by fusion.")],
   "Stars are powered by fusion: hydrogen nuclei join to make helium.", ["fusion", "star"])
