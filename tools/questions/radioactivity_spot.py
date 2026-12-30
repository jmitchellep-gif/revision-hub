# Spot the error set for Radioactivity, ids Sxx-61..64.
# John, 23 Dec: Spot the error is not its own section, so these are Star check items too: use=["check", "fix", "practice"]
# ("practice" kept so anything that still reads it keeps working).
# Exec'd by build_radioactivity.py after the other item files (shares o() and add()).
# Rules (John, 16 Dec): ask for the FIRST mistake ("In which line was the error made?"); later knock-on lines go in carried;
# working laid out as students should, equals signs lined up; X for every nucleus in isotope items.

def sp(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None, keep_values=False):
    d = dict(id=id, star=id[:3], spec=spec, type="spot", level=level, use=["check", "fix", "practice"], stem="Spot the error. " + stem, lines=lines,
             wrong=wrong, fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    if keep_values:
        d["keep_values"] = True   # build keeps each correction's "= value" (no later line holds it)
    add(**d)

# ---------------- S51 Atoms and isotopes ----------------
sp("S51-61", "P7.2", 1, "A student works out the particles in [[23|11|X]].",
   ["Protons = 11", "Neutrons = 23", "Electrons in a neutral atom = 11", "Particles in the nucleus = 11 + 23", "= 34"], 1,
   [o("Neutrons = 12", True), o("Neutrons = 11", why="11 is the atomic number: the number of protons. The neutrons are the rest of the mass number: 23 − 11 = 12."),
    o("Neutrons = 34", why="That is 23 + 11. The mass number already includes the 11 protons, so take them away: 23 − 11 = 12."),
    o("Neutrons = 1", why="That is 23 − 11 − 11, taking the electrons away too. Electrons are not in the nucleus, so the mass number doesn't count them: 23 − 11 = 12.")],
   "The mass number (23) counts protons and neutrons.\nneutrons = 23 − 11\nneutrons = 12", ["mass number", "neutron"], carried=[3, 4])
sp("S51-62", "P7.3", 2, "A student explains why [[12|6|X]] and [[14|6|X]] are isotopes.",
   ["Both have atomic number 6.", "Their mass numbers are 12 and 14.", "So the second nucleus has two more protons.", "So they are isotopes of the same element."], 2,
   [o("So the second nucleus has two more neutrons.", True),
    o("So the second nucleus has two more electrons.", why="Electrons are outside the nucleus and are not counted in the mass number. The extra 2 is neutrons."),
    o("So the second nucleus has one more proton and one more neutron.", why="Both have atomic number 6, so both have 6 protons. All of the extra 2 in the mass number is neutrons."),
    o("So the second nucleus has two more charges.", why="Both have 6 protons, so both nuclei have the same charge. The extra mass number is neutrons, which have no charge.")],
   "Same atomic number, so the same number of protons (6). The mass number is 2 more, so the second nucleus has two more neutrons.", ["isotope", "neutron"])
sp("S51-63", "P7.2", 2, "A student describes an atom of carbon-12.",
   ["The nucleus is tiny compared with the whole atom.", "The nucleus contains protons and electrons.", "The nucleus is positively charged.", "Most of the atom's mass is in the nucleus."], 1,
   [o("The nucleus contains protons and neutrons.", True), o("The nucleus contains electrons and neutrons.", why="Electrons are outside the nucleus."),
    o("The nucleus contains only protons.", why="A carbon-12 nucleus has 6 neutrons as well as 6 protons."), o("The nucleus contains only neutrons.", why="Then the nucleus would have no charge.")],
   "Protons and neutrons are in the nucleus; electrons are outside it.", ["nucleus", "proton", "neutron"])
sp("S51-64", "P7.3", 2, "A student compares two atoms, [[39|19|X]] and [[40|19|X]].",
   ["Both have atomic number 19.", "Their mass numbers are 39 and 40.", "So the second has one more proton and the same number of neutrons.", "So the two atoms are different elements."], 2,
   [o("So the second has the same number of protons and one more neutron.", True),
    o("So the second has one more proton and one more neutron.", why="Then the mass number would be 41, not 40. The atomic numbers match, so the protons match too."),
    o("So the second has the same number of protons and one more electron.", why="Electrons are not counted in the mass number. A neutral atom has as many electrons as protons: 19 in both."),
    o("So the second has one more proton and one more electron.", why="Atomic number 19 means 19 protons in both. Electrons aren't counted in the mass number: the extra 1 is a neutron.")],
   "Same atomic number, so the same number of protons (19). The mass number is 1 more, so the second has one more neutron: they are isotopes of the same element.", ["isotope", "mass number"], carried=[3])

# ---------------- S52 Alpha, beta and gamma ----------------
sp("S52-61", "P7.5", 1, "A student compares the three radiations.",
   ["Alpha is stopped by paper.", "Beta is stopped by a few millimetres of aluminium.", "Gamma is the most ionising of the three.", "Gamma needs thick lead or concrete to reduce it greatly."], 2,
   [o("Gamma is the least ionising of the three.", True),
    o("Alpha is the least ionising of the three.", why="Alpha is the most ionising: it ionises so strongly that paper stops it. Gamma is the least ionising of the three."),
    o("Gamma is the least penetrating of the three.", why="Gamma is the most penetrating: it takes thick lead or concrete to reduce it greatly. The mistake in the line is about how ionising it is."),
    o("Beta is the least penetrating of the three.", why="Alpha is the least penetrating: paper stops it. The mistake in the line is about how ionising gamma is.")],
   "The most penetrating radiation is the least ionising: gamma.", ["ionising", "penetrating"])
sp("S52-62", "P7.6", 2, "A student analyses a penetration experiment. Background is 25 counts per minute.",
   ["With no absorber: 525 counts per minute", "With paper: 520 counts per minute, so there is no alpha.",
    "With 5 mm aluminium: 25 counts per minute, so some gamma gets through.", "So the source gives out beta and gamma."], 2,
   [o("With 5 mm aluminium: 25 counts per minute, so nothing from the source gets through.", True),
    o("With 5 mm aluminium: 25 counts per minute, so some beta from the source gets through.", why="25 counts per minute is just the background, so the aluminium has stopped all the beta."),
    o("With 5 mm aluminium: 25 counts per minute, so some alpha from the source gets through.", why="Paper made almost no difference, so there is no alpha. 25 counts per minute is the background."),
    o("With 5 mm aluminium: 25 counts per minute, so the source has stopped giving out radiation.", why="The source is still decaying. The aluminium absorbs all of it, and the 25 is background.")],
   "25 counts per minute is just the background, so 5 mm of aluminium stops everything from the source. Paper didn't, so the source gives out beta only.", ["background", "beta"], carried=[3])
sp("S52-63", "P7.4", 2, "A student explains radioactive decay.",
   ["Some nuclei are unstable.", "They give out radiation at random to become more stable.", "The radiation is ionising: it makes the atoms it hits radioactive.", "This can damage living cells."], 2,
   [o("The radiation is ionising: it knocks electrons out of the atoms it hits.", True),
    o("The radiation is ionising: it knocks neutrons out of the atoms it hits.", why="Ionising radiation removes electrons from atoms. It doesn't change the nucleus."),
    o("The radiation is ionising: it knocks protons out of the atoms it hits.", why="That would change the element. Ionising radiation removes electrons, turning atoms into ions."),
    o("The radiation is ionising: it makes the atoms it hits split in two.", why="Splitting a nucleus is fission. Ionising means knocking electrons out of atoms.")],
   "Ionising means knocking electrons out of atoms, turning them into ions. It does not mean making them radioactive.", ["ionising", "ion"])
sp("S52-64", "P7.5", 2, "A student describes beta particles.",
   ["A beta particle is a fast-moving electron.", "It comes from the electrons around the nucleus.", "It has a charge of −1.", "It is stopped by a few millimetres of aluminium."], 1,
   [o("It comes from the nucleus, when a neutron becomes a proton.", True),
    o("It comes from the nucleus, which holds a few electrons.", why="There are no electrons in the nucleus. The electron is made when a neutron becomes a proton."),
    o("It comes from the outer shell, when an electron is knocked out.", why="Knocking out an electron is ionisation. A beta particle is made in the nucleus."),
    o("It comes from the outer shell, as the atom becomes stable.", why="Decay is a change in the nucleus. The beta electron is made there when a neutron becomes a proton.")],
   "Beta particles come from the nucleus: a neutron turns into a proton and an electron, and the electron leaves at high speed.", ["beta particle", "nucleus"])

# ---------------- S53 Nuclear equations ----------------
sp("S53-61", "P7.8", 2, "A student completes [[238|92|X]] → [[A|Z|Y]] + [[4|2|α]].",
   ["Mass numbers: 238 = A + 4", "A = 234", "Atomic numbers: 92 = Z + 2", "Z = 94"], 3,
   [o("Z = 90", True), o("Z = 92", why="The alpha particle takes 2 protons away, so Z must be 2 less than 92."),
    o("Z = 88", why="Take away the alpha particle's atomic number, 2. The 4 is its mass number."),
    o("Z = 91", why="The alpha particle carries away 2 protons, not 1, so 92 − 2 = 90.")],
   "92 − 2 = 90. Alpha decay lowers the atomic number by 2.", ["atomic number", "alpha"])
sp("S53-62", "P7.7", 2, "A student describes beta decay of [[14|6|X]].",
   ["A neutron changes into a proton and an electron.", "The electron leaves as a beta particle.", "The atomic number decreases by 1, to 5.", "The mass number stays at 14."], 2,
   [o("The atomic number increases by 1, to 7.", True), o("The atomic number stays the same, at 6.", why="A proton is gained, so it goes up."),
    o("The atomic number increases by 2, to 8.", why="One neutron becomes one proton."), o("The atomic number decreases by 2, to 4.", why="That's alpha decay.")],
   "Beta decay: a neutron becomes a proton, so the atomic number increases by 1.", ["beta decay", "atomic number"])
sp("S53-63", "P7.8", 2, "A student works out the mass number A and the atomic number Z of particle P in [[60|27|X]] → [[60|28|Y]] + [[A|Z|P]].",
   ["Mass numbers: 60 = 60 + A", "A = 0", "Atomic numbers: 27 + Z = 28", "Z = 28 − 27", "= +1"], 2,
   [o("Atomic numbers: 27 = 28 + Z", True),
    o("Atomic numbers: 27 = 28 − Z", why="Everything on the right of the arrow is added together: 27 = 28 + Z. Z can be negative."),
    o("Atomic numbers: 60 = 28 + Z", why="60 is the mass number. On the left the atomic number is 27, so 27 = 28 + Z."),
    o("Atomic numbers: 27 + 28 = Z", why="P is on the right, with the new nucleus, so 27 = 28 + Z. That gives Z as 27 − 28, which is −1.")],
   "P is on the right of the arrow with the new nucleus.\n27 = 28 + Z\nZ = 27 − 28\nZ = −1\nMass number 0 and −1 below: a beta particle, [[0|−1|β]].", ["beta particle", "balance"], carried=[3, 4])
sp("S53-64", "P7.7", 1, "A student describes the effect of each radiation on a nucleus.",
   ["Alpha: mass number down 4, atomic number down 2", "Beta: mass number same, atomic number up 1", "Gamma: mass number down 1, atomic number same", "Neutron: mass number down 1, atomic number same"], 2,
   [o("Gamma: mass number same, atomic number same", True),
    o("Gamma: mass number down 4, atomic number same", why="Gamma is a wave: no protons or neutrons leave, so the mass number stays the same."),
    o("Gamma: mass number same, atomic number down 1", why="Gamma has no charge, so the atomic number stays the same."),
    o("Gamma: mass number down 4, atomic number down 2", why="That's alpha. Gamma carries no protons or neutrons away, so neither number changes.")],
   "Gamma is an electromagnetic wave: neither number changes.", ["gamma", "mass number"])

# ---------------- S54 Detection and background ----------------
sp("S54-61", "P7.10", 1, "A student lists sources of background radiation.",
   ["Radon gas from rocks", "Cosmic rays from space", "Radio waves from mobile phones", "Food and drink"], 2,
   [o("X-rays from hospitals", True), o("Microwaves from space", why="The microwave background is not ionising. The ionising radiation from space is cosmic rays."),
    o("Visible light from the Sun", why="Visible light is not ionising."), o("Infrared from radiators", why="Infrared is not ionising.")],
   "Background radiation is ionising radiation. Mobile phone radio waves are not ionising, so they are not part of it. Medical X-rays from hospitals are a man-made part of background.", ["background radiation", "ionising"])
sp("S54-62", "P7.10", 2, "A student corrects a reading for background. The background count is 54 counts in 3 minutes.",
   ["Background count rate = 54 ÷ 3", "= 18 counts per minute", "Reading with the source = 150 counts per minute", "Corrected count rate = 150 + 18", "= 168 counts per minute"], 3,
   [o("Corrected count rate = 150 − 18", True), o("Corrected count rate = 150 − 54", why="54 is the count in 3 minutes. Take off the background count rate, 18 counts per minute."),
    o("Corrected count rate = (150 − 18) ÷ 3", why="150 and 18 are both already per minute, so don't divide by the 3 minutes again."),
    o("Corrected count rate = 150 ÷ 18", why="The background adds counts to the reading, so take it away. Dividing gives a ratio, not a count rate.")],
   "The reading includes the background, so take it away: 150 − 18 = 132 counts per minute.", ["background", "count rate"], carried=[4])
sp("S54-63", "P7.9", 1, "A student describes how ionising radiation is detected.",
   ["Exposed photographic film is darker once developed.", "So workers wear film badges to check their dose.", "A Geiger-Müller detector can only detect gamma rays.", "It is joined to a counter."], 2,
   [o("A Geiger-Müller detector can detect alpha, beta and gamma.", True),
    o("A Geiger-Müller detector can only detect alpha and beta.", why="Gamma is ionising too, so the detector counts it as well: alpha, beta and gamma."),
    o("A Geiger-Müller detector can only detect alpha particles.", why="Beta and gamma also ionise the gas in the tube, so it detects all three: alpha, beta and gamma."),
    o("A Geiger-Müller detector can detect all electromagnetic waves.", why="Only ionising radiation is counted. Radio waves, microwaves and light are not ionising. It detects alpha, beta and gamma.")],
   "A Geiger-Müller detector detects all three ionising radiations: alpha, beta and gamma.", ["Geiger-Müller detector", "ionising"])
sp("S54-64", "P7.10", 2, "A student measures the background count rate in counts per minute.",
   ["Count in 5 minutes = 95", "Background count rate = 95 × 5", "= 475 counts per minute"], 1,
   [o("Background count rate = 95 ÷ 5", True), o("Background count rate = 95 ÷ 300", why="Dividing by 300 seconds gives counts per second. For counts per minute, divide by 5 minutes."),
    o("Background count rate = 95 ÷ 60", why="The count took 5 minutes, not 60 seconds. Divide by the 5 minutes."),
    o("Background count rate = 5 ÷ 95", why="That is upside down. Count rate = count ÷ time: 95 ÷ 5.")],
   "Count rate = count ÷ time\n= 95 ÷ 5\n= 19 counts per minute", ["background", "count rate"], carried=[2])

# ---------------- S55 Activity and half-life ----------------
sp("S55-61", "P7.13", 2, "A source has an activity of 640 Bq and a half-life of 2 hours. A student works out its activity after 6 hours.",
   ["Number of half-lives = 6 ÷ 2", "= 3", "Activity = 640 ÷ (2 × 3)", "= 107 Bq"], 2,
   [o("Activity = 640 ÷ (2 × 2 × 2)", True), o("Activity = 640 ÷ 3", why="Halve once for each half-life. Dividing by the number of half-lives isn't halving."),
    o("Activity = 640 ÷ (2 × 6)", why="6 is the time in hours, not the number of half-lives. 6 hours is 3 half-lives, so halve three times: ÷ (2 × 2 × 2)."),
    o("Activity = 640 ÷ (2 + 2 + 2)", why="That divides by 6. Halving three times divides by 2 × 2 × 2 = 8.")],
   "Halve three times: 640 → 320 → 160 → 80 Bq.", ["half-life", "activity"], carried=[3])
sp("S55-62", "P7.12", 1, "A student defines half-life.",
   ["Half-life is a property of each isotope.", "It is half the time it takes for all the nuclei to decay.", "Different isotopes have different half-lives."], 1,
   [o("It is the time taken for the activity of a sample to halve.", True), o("It is the time taken for the mass of a sample to halve.", why="The mass of the sample hardly changes, because decayed nuclei become daughter nuclei, which are still there. A few mark schemes accept mass, but activity always scores."),
    o("It is the time taken for the energy of the radiation to halve.", why="Half-life is about how many decays happen each second (the activity), not the energy of the radiation."),
    o("It is the time taken for the mass of each nucleus to halve.", why="A nucleus decays all at once, at a random moment. Half-life is about the activity of a large number of nuclei.")],
   "Half-life is the time taken for the activity of a sample to halve.", ["half-life", "activity"])
sp("S55-63", "P7.13", 3, "A student uses a graph of activity against time to find the half-life.",
   ["Activity at the start = 800 Bq", "The curve reaches 200 Bq at 60 s.", "So the half-life = 60 s", "So after 120 s the activity will be 100 Bq."], 2,
   [o("So the half-life = 30 s", True), o("So the half-life = 15 s", why="800 → 400 → 200 is two halvings, not four. Two half-lives take 60 s."),
    o("So the half-life = 20 s", why="800 → 400 → 200 is two halvings, not three. Two half-lives take 60 s."),
    o("So the half-life = 120 s", why="The activity fell to a quarter in 60 s, so one half-life is shorter than 60 s, not longer.")],
   "800 → 400 → 200 Bq is two half-lives, so 60 s is two half-lives: the half-life is 30 s. After 120 s, four half-lives, the activity is 50 Bq.", ["half-life", "graph"], carried=[3])
sp("S55-64", "P7.11", 1, "A student explains activity.",
   ["Activity is the number of decays each second.", "It is measured in hertz.", "Activity falls over time."], 1,
   [o("It is measured in becquerels.", True), o("It is measured in watts.", why="Watts measure power, energy each second. Decays each second are becquerels."),
    o("It is measured in counts per minute.", why="That is a count rate from a detector. Activity is decays per second, in becquerels."),
    o("It is measured in joules.", why="Joules measure energy. Activity is the number of decays each second, in becquerels.")],
   "Activity is measured in becquerels: 1 Bq = 1 decay per second.", ["activity", "becquerel"])

# ---------------- S56 Uses and dangers ----------------
sp("S56-61", "P7.14", 2, "A student chooses a medical tracer.",
   ["The tracer is injected into the patient.", "It must give out gamma, so it can be detected outside the body.", "It should have a long half-life so it lasts.", "Then doctors can follow where it goes."], 2,
   [o("It should have a short half-life so the dose is low.", True),
    o("It should have a long half-life so it is less active.", why="Less active, but for much longer: the patient keeps getting a dose long after the scan."),
    o("It should have a short half-life so it decays before the scan.", why="It must last long enough for the scan. The short half-life is so that the dose after the scan is low."),
    o("It should have a long half-life so its activity is steady.", why="A steady activity isn't needed. What matters is that the patient's dose stays low after the scan.")],
   "A short half-life (a few hours): long enough for the scan, then the activity falls quickly.", ["tracer", "half-life"])
sp("S56-62", "P7.15", 2, "A student compares contamination and irradiation.",
   ["Irradiation: exposed to radiation from a source outside the body.", "An irradiated object becomes radioactive.", "Contamination: radioactive material gets on or into the body.", "Contamination continues until the material is removed or has decayed."], 1,
   [o("An irradiated object does not become radioactive.", True),
    o("An irradiated object becomes contaminated, not radioactive.", why="Contamination needs radioactive material to get on or into it. Irradiation is only exposure to the radiation."),
    o("An irradiated object is radioactive only while exposed.", why="It is exposed only while the source is near, but it never becomes radioactive itself."),
    o("An irradiated object stays radioactive for a short time.", why="It never becomes radioactive in the first place, so there is nothing to wear off.")],
   "Irradiation does not make things radioactive. That is why food and equipment can be sterilised this way.", ["irradiation", "contamination"])
sp("S56-65", "P7.14", 2, "A student explains why gamma rays are used to sterilise surgical instruments.",
   ["The instruments are sealed in plastic bags first.", "Gamma rays are used because they are strongly ionising.",
    "So they kill the bacteria inside the sealed bags.", "The instruments do not become radioactive."], 1,
   [o("Gamma rays are used because they pass through the bags.", True),
    o("Gamma rays are used because the bags stop them.", why="If the bags stopped them, the bacteria inside would not be killed."),
    o("Gamma rays are used because they make bacteria radioactive.", why="Gamma rays kill the bacteria. Nothing becomes radioactive."),
    o("Gamma rays are used because they are harmless to people.", why="Gamma rays are harmful, which is why they are used behind shielding. They are chosen because they get through the packaging.")],
   "Gamma is the most penetrating and the least ionising of the three. It is chosen because it passes through the sealed bags to reach the bacteria.", ["sterilising", "gamma"])
sp("S56-64", "P7.16", 2, "A student explains how nuclear waste is stored.",
   ["Some waste has a half-life of thousands of years.", "So it stays radioactive for only a short time.", "It is sealed in containers.", "It is stored deep underground."], 1,
   [o("So it stays radioactive for a very long time.", True), o("So it stays radioactive for just one half-life.", why="After one half-life, half the unstable nuclei are still there, so it is still radioactive."),
    o("So it stays radioactive until it has cooled down.", why="Temperature doesn't change radioactive decay."),
    o("So it stays radioactive for thousands of years, then stops.", why="It never just stops. Each half-life halves the activity, so it keeps falling slowly for many half-lives.")],
   "Long half-life: activity stays high for a long time, so storage must last.", ["half-life", "radioactive waste"])

# ---------------- S57 Fission ----------------
sp("S57-61", "P7.18", 2, "A student describes fission of uranium-235 in a reactor.",
   ["A U-235 nucleus absorbs a proton.", "The nucleus becomes unstable.", "It splits into two smaller nuclei.", "Energy is released as kinetic energy of the fission products."], 0,
   [o("A U-235 nucleus absorbs a neutron.", True), o("A U-235 nucleus absorbs a beta particle.", why="A beta particle is an electron. Fission of U-235 starts when the nucleus absorbs a neutron."),
    o("A U-235 nucleus absorbs a gamma ray.", why="Gamma rays are given out in fission, but in a reactor it is a neutron that starts it."),
    o("A U-235 nucleus absorbs an alpha particle.", why="An alpha particle is positive, so the nucleus repels it. Fission of U-235 is started by a neutron.")],
   "Fission of U-235 starts when the nucleus absorbs a neutron. It becomes unstable and splits.", ["fission", "neutron"])
sp("S57-62", "P7.19", 2, "A student finds x, the number of neutrons released: [[235|92|U]] + [[1|0|n]] → [[144|56|Ba]] + [[89|36|Kr]] + x [[1|0|n]].",
   ["Total mass number before = 235", "Total mass number of Ba and Kr = 144 + 89", "= 233", "Neutrons released = 235 − 233", "= 2"], 0,
   [o("Total mass number before = 235 + 1", True), o("Total mass number before = 235 + 0", why="0 is the neutron's atomic number. Its mass number is 1."),
    o("Total mass number before = 235 + 92", why="92 is uranium's atomic number. Its protons are already counted in 235."),
    o("Total mass number before = 235 − 92", why="That is the number of neutrons in U-235. You need the total mass number before: 235 + 1.")],
   "Include the neutron that is absorbed.\ntotal before = 235 + 1\n= 236\nneutrons released = 236 − 233\n= 3", ["fission", "mass number"], carried=[3, 4])
sp("S57-63", "P7.18", 2, "A student explains where fission energy goes.",
   ["The U-235 nucleus splits.", "Energy is released.", "It is released as light energy of the fission products.", "This heats the water in the reactor."], 2,
   [o("It is released as kinetic energy of the fission products.", True),
    o("It is released as nuclear energy of the fission products.", why="The energy comes from the nuclear store. It is released as kinetic energy of the fast products."),
    o("It is released as chemical energy of the fission products.", why="Fission changes nuclei. Chemical energy is about how atoms are bonded."),
    o("It is released as electrical energy of the fission products.", why="Electricity is made later, by turbines and generators. At first the products just move fast.")],
   "The products fly apart fast: kinetic energy, which heats the reactor.", ["fission", "kinetic energy"])
sp("S57-64", "P7.19", 1, "A student describes the products of fission.",
   ["Two daughter nuclei are made.", "The daughter nuclei are stable.", "Two or three neutrons are released."], 1,
   [o("The daughter nuclei are radioactive, so used fuel rods are dangerous.", True),
    o("The daughter nuclei are radioactive, but only while they are moving fast.", why="Their speed doesn't matter. The daughter nuclei are unstable, so they stay radioactive and decay later."),
    o("The daughter nuclei are radioactive, but all decay within a second.", why="Some decay quickly, but many have long half-lives. That is why used fuel stays dangerous for many years."),
    o("The daughter nuclei are radioactive, because they are made of uranium.", why="They are new, smaller nuclei of other elements, not uranium. They are radioactive because they are unstable.")],
   "The daughter nuclei are radioactive: they are a main source of radiation from used fuel.", ["daughter nuclei", "radioactive"])

# ---------------- S58 Chain reactions and reactors ----------------
sp("S58-61", "P7.21", 2, "A student explains the parts of a reactor.",
   ["Fuel rods contain U-235.", "The moderator's main job is to absorb neutrons.", "Control rods are made of boron.", "The reaction is kept steady."], 1,
   [o("The moderator's main job is to slow neutrons down.", True), o("The moderator's main job is to reflect neutrons back.", why="Reflecting neutrons isn't its job. It slows them so U-235 nuclei absorb them more easily."),
    o("The moderator's main job is to absorb gamma rays.", why="Absorbing radiation is the shielding's job. The moderator slows neutrons down."),
    o("The moderator's main job is to split U-235 nuclei.", why="Neutrons split U-235 nuclei. The moderator slows those neutrons so they are absorbed.")],
   "Moderator slows neutrons; control rods absorb them.", ["moderator", "control rods"])
sp("S58-62", "P7.21", 2, "A student explains how to slow the reaction down.",
   ["The reactor is too hot, so fewer fissions are needed each second.", "So the control rods are raised out of the core.", "Then they absorb fewer neutrons.", "So more fissions happen each second."], 1,
   [o("So the control rods are lowered into the core.", True), o("So the control rods are left where they are.", why="Then they absorb no more neutrons than before, so the rate doesn't fall."),
    o("So the coolant is pumped round more slowly.", why="Slower coolant carries less heat away, so the core gets hotter. Lowering the control rods is what reduces the fissions."),
    o("So the control rods are pulled out halfway.", why="Raising them at all means they absorb fewer neutrons, so there are more fissions.")],
   "Lower the control rods: they absorb more neutrons, so fewer fissions.", ["control rods"], carried=[2, 3])
sp("S58-63", "P7.20", 2, "A student explains a chain reaction.",
   ["A U-235 nucleus absorbs a neutron and splits.", "The daughter nuclei go on to split other U-235 nuclei.", "Each of those fissions does the same again.", "The reaction keeps going."], 1,
   [o("The neutrons released go on to split other U-235 nuclei.", True),
    o("The electrons released go on to split other U-235 nuclei.", why="It is the neutrons released by fission that carry the chain on, not electrons."),
    o("The protons released go on to split other U-235 nuclei.", why="The protons stay inside the daughter nuclei. Free neutrons carry the chain on."),
    o("The gamma rays released go on to split other U-235 nuclei.", why="Gamma rays are given out, but the chain reaction is kept going by the neutrons released.")],
   "It is the neutrons released that are absorbed by other U-235 nuclei.", ["chain reaction", "neutron"])
sp("S58-64", "P7.22", 1, "A student explains reactor shielding.",
   ["The core is surrounded by thick concrete.", "This absorbs neutrons to keep the fission rate steady.", "It protects the workers."], 1,
   [o("This absorbs radiation that escapes from the core.", True), o("This keeps the heat in to boil the water.", why="The coolant carries the heat away. Shielding is there to absorb radiation."),
    o("This slows the neutrons so fission can happen.", why="Slowing neutrons is the moderator's job."),
    o("This stops the reactor from exploding.", why="Shielding doesn't control the reaction. It absorbs radiation that escapes from the core.")],
   "Shielding absorbs radiation (gamma and neutrons) from the core.", ["shielding"])

# ---------------- S59 Fusion ----------------
sp("S59-61", "P7.24", 2, "A student describes fusion.",
   ["Two small nuclei join to make a larger nucleus.", "This needs a very high temperature.", "The energy released is just the heat that was put in to start it.", "So fusion gives out no more energy than it takes in."], 2,
   [o("The energy released comes from the mass that is lost.", True),
    o("The energy released comes from electrons given out.", why="Fusion doesn't give out electrons. The energy comes from the mass lost when nuclei join."),
    o("The energy released comes from chemical bonds that break.", why="Fusion is a nuclear process, not a chemical one. The energy comes from lost mass."),
    o("The energy released comes from the pressure in the core.", why="Pressure helps nuclei meet. The energy comes from the mass lost when they join.")],
   "The products have slightly less total mass than the nuclei that joined. That mass difference is released as energy.", ["fusion", "mass"], carried=[3])
sp("S59-62", "P7.26", 2, "A student explains why fusion does not happen at low temperatures.",
   ["Nuclei are positively charged, so they repel each other.", "At low temperatures the nuclei move slowly.", "So they can get close enough to fuse more easily."], 2,
   [o("So they are pushed apart before they can fuse.", True), o("So they fuse, but give out less energy.", why="Slow nuclei are pushed apart by the repulsion before they get close enough to fuse."),
    o("So they lose their charge and stop repelling.", why="Charge doesn't depend on temperature. The nuclei always repel."),
    o("So they attract each other instead.", why="Like charges always repel, whatever the temperature.")],
   "Slow nuclei are pushed apart by electrostatic repulsion before they get close enough to fuse.", ["fusion", "repulsion"])
sp("S59-63", "P7.23", 1, "A student compares fission and fusion.",
   ["Fission splits a large nucleus.", "Fusion splits small nuclei apart.", "Both release energy."], 1,
   [o("Fusion joins small nuclei together.", True), o("Fusion splits small nuclei into neutrons.", why="Fusion joins two light nuclei, such as hydrogen, to make a larger one."),
    o("Fusion splits large nuclei apart.", why="That is fission, as in the first line. Fusion joins small nuclei together."),
    o("Fusion joins a nucleus and a neutron.", why="A uranium-235 nucleus absorbing a neutron can start fission. Fusion joins two small nuclei.")],
   "Fission splits a large nucleus; fusion joins small nuclei.", ["fission", "fusion"])
sp("S59-64", "P7.25", 1, "A student explains how the Sun shines.",
   ["The Sun is a star.", "It is powered by nuclear fusion.", "In its core, hydrogen nuclei join to make carbon.", "Some mass is lost and released as energy."], 2,
   [o("In its core, hydrogen nuclei join to make helium.", True),
    o("In its core, hydrogen nuclei join to make oxygen.", why="Two hydrogen nuclei have 2 protons between them, so the Sun's hydrogen makes helium."),
    o("In its core, helium nuclei join to make hydrogen.", why="Hydrogen is the fuel. Joining nuclei makes a bigger one: helium."),
    o("In its core, hydrogen nuclei join to make uranium.", why="Uranium is very heavy. The Sun's hydrogen fuses into helium.")],
   "Stars are powered by fusion: hydrogen nuclei join to make helium.", ["fusion", "star"])
