"""Star check question pool: Radioactivity (sample: S51 Atoms and isotopes, S55 Activity and half-life).

All questions are original, written for the hub. Misconceptions come from our private exam analysis,
but no Pearson question text is used.

Run:  python3 tools/questions/build_radioactivity.py
Writes data/questions/radioactivity.json and mockups/lightkeeper/questions/radioactivity-data.js
Then: node tools/questions/test-questions.js   (every item is marked against its own test answers)

Text markup: [[A|Z|X]] = stacked nuclide notation (mass number A on top, atomic number Z below).
Templates: {name} in stem/options/lines is filled from the chosen variant.
"""
import json, os
from fractions import Fraction

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

def o(t, ok=False, why=""):
    return {"t": t, "ok": ok, "why": why}

items = []
def add(**k):
    k.setdefault("level", 1)
    k.setdefault("use", ["check", "fix"])
    k.setdefault("source", "original")
    items.append(k)

# Real nuclides used in templates (A, Z, symbol, name)
NUC = [(14, 6, "C", "carbon-14"), (23, 11, "Na", "sodium-23"), (40, 19, "K", "potassium-40"),
       (60, 27, "Co", "cobalt-60"), (90, 38, "Sr", "strontium-90"), (99, 43, "Tc", "technetium-99"),
       (131, 53, "I", "iodine-131"), (137, 55, "Cs", "caesium-137"), (226, 88, "Ra", "radium-226"),
       (235, 92, "U", "uranium-235"), (241, 95, "Am", "americium-241"), (239, 94, "Pu", "plutonium-239")]

# =====================================================================
# S51 Atoms and isotopes  (P7.2 atom structure + nuclear symbols, P7.3 atomic/mass number, isotope)
# =====================================================================
S = "S51"

add(id="S51-01", star=S, spec="P7.2", type="mcq", level=1,
    stem="Which row describes the nucleus of an atom?",
    options=[o("Protons and neutrons. Overall charge: positive", True),
             o("Protons and electrons. Overall charge: zero", why="Electrons are not in the nucleus. They are in shells around it."),
             o("Protons and neutrons. Overall charge: zero", why="Neutrons have no charge but protons are positive, so the nucleus is positive."),
             o("Neutrons and electrons. Overall charge: negative", why="Protons are always in the nucleus; electrons are outside it."),
             o("Protons, neutrons and electrons. Overall charge: zero", why="It is the whole atom that is neutral. The nucleus on its own is positive.")],
    feedback="The nucleus holds the protons (positive) and neutrons (no charge), so it is positive. Electrons are in shells around the nucleus.",
    key_terms=["nucleus", "proton", "neutron", "electron"])

add(id="S51-02", star=S, spec="P7.2", type="multi", pick=2, level=1,
    stem="Choose the two statements that are true about the nucleus of an atom.",
    options=[o("It contains almost all of the atom's mass.", True),
             o("It is tiny compared with the size of the whole atom.", True),
             o("It takes up most of the atom's volume.", why="Most of an atom is empty space. The nucleus is about 100 000 times smaller across than the atom."),
             o("It contains the electrons.", why="Electrons are in shells around the nucleus, not in it."),
             o("It has no overall charge.", why="Protons make the nucleus positive.")],
    feedback="The nucleus is tiny but holds nearly all the mass, because protons and neutrons are each about 2000 times heavier than an electron.",
    key_terms=["nucleus", "mass"])

add(id="S51-03", star=S, spec="P7.2", type="numeric", level=1,
    stem="How many neutrons are in a nucleus of [[{A}|{Z}|{X}]]?",
    unit={"show": "neutrons"},
    variants=[{"A": a, "Z": z, "X": x, "answer": a - z} for a, z, x, _ in NUC],
    feedback="Neutrons = mass number (top) − atomic number (bottom).",
    tests={"wrong_from": ["A+Z", "Z", "A"]},
    key_terms=["mass number", "atomic number"])

add(id="S51-04", star=S, spec="P7.2", type="numeric", level=1,
    stem="An atom of [[{A}|{Z}|{X}]] has no overall charge. How many electrons does it have?",
    unit={"show": "electrons"},
    variants=[{"A": a, "Z": z, "X": x, "answer": z} for a, z, x, _ in NUC],
    feedback="A neutral atom has the same number of electrons as protons. The number of protons is the bottom number (atomic number).",
    tests={"wrong_from": ["A", "A-Z"]},
    key_terms=["atomic number", "electron"])

add(id="S51-05", star=S, spec="P7.2", type="typed", level=1,
    stem="Name the particle in the nucleus that has no electric charge.",
    answer_hint="One word",
    accept=["neutron", "neutrons", "a neutron"],
    reject=["proton", "protons", "electron", "electrons"],
    tests={"right": ["Neutron", "neutrons", "nuetron", "neutron."], "wrong": ["proton", "electron", "nucleus", "neutral"]},
    feedback="Neutrons have no charge. Protons are positive and electrons are negative.",
    key_terms=["neutron"])

add(id="S51-06", star=S, spec="P7.2", type="mcq", level=1,
    stem="Which row is correct for a neutron?",
    options=[o("Relative mass 1, relative charge 0", True),
             o("Relative mass 0, relative charge 0", why="A neutron has about the same mass as a proton: relative mass 1."),
             o("Relative mass 1, relative charge +1", why="That is a proton."),
             o("Relative mass 1/2000, relative charge −1", why="That is an electron."),
             o("Relative mass 1/2000, relative charge 0", why="Neutrons are heavy, about the same mass as a proton.")],
    feedback="Proton: mass 1, charge +1. Neutron: mass 1, charge 0. Electron: mass about 1/2000, charge −1.",
    key_terms=["relative mass", "relative charge"])

add(id="S51-07", star=S, spec="P7.2", type="twotier", level=2,
    stem="A neutral atom loses one electron.",
    tier1={"q": "What is its overall charge now?",
           "options": [o("+1", True), o("−1", why="Losing a negative particle leaves the atom positive."),
                       o("0", why="It was neutral; now there is one more proton than electrons."),
                       o("+2", why="Only one electron was lost, so the charge is +1.")]},
    tier2={"q": "Why?",
           "options": [o("It now has one more proton than electrons.", True),
                       o("It has gained a proton.", why="The nucleus does not change. Only the electron was lost."),
                       o("Its neutrons have become positive.", why="Neutrons always have zero charge."),
                       o("Its nucleus has lost negative charge.", why="The nucleus has no negative charge to lose. The electron came from a shell.")]},
    feedback="Losing an electron leaves more protons than electrons, so the atom becomes a positive ion. The nucleus is unchanged.",
    key_terms=["ion", "electron", "proton"])

# Nuclide symbol pick, with variants. Z = protons, N = neutrons.
SYMV = [(6, 8, "C"), (8, 9, "O"), (11, 13, "Na"), (17, 20, "Cl"), (19, 21, "K"), (26, 30, "Fe")]
add(id="S51-08", star=S, spec="P7.2", type="mcq", level=2,
    stem="A nucleus has {Z} protons and {N} neutrons. Which symbol shows this nucleus?",
    options=[o("[[{A}|{Z}|{X}]]", True),
             o("[[{N}|{Z}|{X}]]", why="The top number is the mass number: protons + neutrons, not just neutrons."),
             o("[[{Z}|{A}|{X}]]", why="The numbers are the wrong way round. Mass number goes on top, atomic number at the bottom."),
             o("[[{A}|{N}|{X}]]", why="The bottom number is the atomic number: the number of protons.")],
    variants=[{"Z": z, "N": n, "A": z + n, "X": x} for z, n, x in SYMV],
    feedback="Top = mass number (protons + neutrons). Bottom = atomic number (protons).",
    key_terms=["mass number", "atomic number", "nuclear symbol"])

add(id="S51-09", star=S, spec="P7.2", type="spot", level=1,
    stem="Spot the error. A student works out the number of neutrons in [[131|53|I]].",
    lines=["The mass number is 131.", "The atomic number is 53.", "Neutrons = 131 + 53", "= 184 neutrons"],
    wrong=2,
    fix={"q": "What should that line say?",
         "options": [o("Neutrons = 131 − 53 = 78", True),
                     o("Neutrons = 131 ÷ 53 = 2.5", why="Neutrons are found by subtracting, not dividing."),
                     o("Neutrons = 53", why="53 is the number of protons."),
                     o("Neutrons = 131", why="131 counts protons and neutrons together.")]},
    feedback="The mass number already includes the protons, so subtract: 131 − 53 = 78 neutrons.",
    key_terms=["mass number", "atomic number"])

add(id="S51-10", star=S, spec="P7.2", type="spot", level=2,
    stem="Spot the error. A student describes an atom of [[37|17|Cl]].",
    lines=["The bottom number is the atomic number, so it has 17 protons.",
           "The top number is the mass number, 37.",
           "So it has 37 − 17 = 20 neutrons.",
           "A neutral atom of it has 37 electrons."],
    wrong=3,
    fix={"q": "What should that line say?",
         "options": [o("A neutral atom of it has 17 electrons, the same as the number of protons.", True),
                     o("A neutral atom of it has 20 electrons, the same as the number of neutrons.", why="Electrons balance the protons' charge, not the neutrons."),
                     o("A neutral atom of it has 54 electrons (37 + 17).", why="There is no reason to add the two numbers."),
                     o("A neutral atom of it has no electrons.", why="Every neutral atom has electrons: one for each proton.")]},
    feedback="In a neutral atom, electrons = protons = atomic number.",
    key_terms=["atomic number", "electron"])

add(id="S51-11", star=S, spec="P7.2", type="typed", level=1,
    stem="Electrons are arranged around the nucleus. What are the regions they occupy called?",
    answer_hint="One or two words",
    accept=["shells", "shell", "electron shells", "energy levels", "energy level", "orbits", "orbitals"],
    reject=["nucleus", "neutrons"],
    tests={"right": ["Shells", "energy levels", "electron shell", "orbits"], "wrong": ["nucleus", "cloud of protons", "space"]},
    feedback="Electrons are in shells (energy levels) around the nucleus.",
    key_terms=["electron shell", "energy level"])

# ---- P7.3
add(id="S51-12", star=S, spec="P7.3", type="mcq", level=1,
    stem="What are isotopes?",
    options=[o("Atoms with the same number of protons but different numbers of neutrons", True),
             o("Atoms with the same number of neutrons but different numbers of protons", why="Changing the number of protons changes the element."),
             o("Atoms with the same number of protons but different numbers of electrons", why="Atoms with different numbers of electrons are ions, not isotopes."),
             o("Atoms with the same mass number but different atomic numbers", why="Different atomic numbers means different elements."),
             o("Atoms of different elements with the same mass", why="Isotopes are always the same element.")],
    feedback="Isotopes: same number of protons (same element), different number of neutrons (different mass number).",
    key_terms=["isotope", "proton", "neutron"])

add(id="S51-13", star=S, spec="P7.3", type="multi", pick=2, level=2,
    stem="Choose the two nuclei that are isotopes of the same element.",
    options=[o("[[35|17|Cl]]", True), o("[[37|17|Cl]]", True),
             o("[[37|18|Ar]]", why="Same mass number as chlorine-37, but 18 protons: a different element."),
             o("[[40|19|K]]", why="19 protons: potassium, a different element."),
             o("[[40|20|Ca]]", why="Same mass number as potassium-40, but a different number of protons.")],
    feedback="Isotopes share the bottom number (atomic number). A matching top number does not make isotopes.",
    key_terms=["isotope", "atomic number"])

add(id="S51-14", star=S, spec="P7.3", type="typed", level=1,
    stem="What name is given to the number of protons in a nucleus?",
    answer_hint="Two words",
    accept=["atomic number", "proton number", "atomic no"],
    reject=["mass number", "nucleon number", "neutron number"],
    tests={"right": ["Atomic number", "proton number", "atomic numbr", "the atomic number"], "wrong": ["mass number", "nucleon number", "atomic mass", "neutron number"]},
    feedback="Atomic number (proton number) = number of protons. It is the bottom number in the symbol.",
    key_terms=["atomic number"])

add(id="S51-15", star=S, spec="P7.3", type="typed", level=1,
    stem="What name is given to the total number of protons and neutrons in a nucleus?",
    answer_hint="Two words",
    accept=["mass number", "nucleon number"],
    reject=["atomic number", "proton number", "atomic mass", "relative atomic mass"],
    tests={"right": ["Mass number", "nucleon number", "mass numbr"], "wrong": ["atomic number", "atomic mass", "proton number", "mass"]},
    feedback="Mass number (nucleon number) = protons + neutrons. It is the top number in the symbol.",
    key_terms=["mass number", "nucleon"])

add(id="S51-16", star=S, spec="P7.3", type="numeric", level=1,
    stem="A nucleus has {Z} protons and {N} neutrons. What is its mass number?",
    unit={"show": ""},
    variants=[{"Z": z, "N": a - z, "answer": a} for a, z, _, _ in NUC[:8]],
    feedback="Mass number = protons + neutrons.",
    tests={"wrong_from": ["Z", "N", "N-Z"]},
    key_terms=["mass number"])

add(id="S51-17", star=S, spec="P7.3", type="typed", level=2,
    stem="Carbon-12 and carbon-14 are isotopes. Which type of particle does a carbon-14 nucleus have more of?",
    answer_hint="One word",
    accept=["neutron", "neutrons", "more neutrons", "2 neutrons", "two neutrons", "2 more neutrons", "two more neutrons"],
    reject=["proton", "protons", "electron", "electrons"],
    tests={"right": ["neutrons", "Neutron", "2 more neutrons", "neutrons."], "wrong": ["protons", "electrons", "nucleons", "mass"]},
    feedback="Both are carbon, so both have 6 protons. Carbon-14 has 8 neutrons; carbon-12 has 6.",
    key_terms=["isotope", "neutron"])

PAIRS = [(235, 238, 92, "U"), (12, 14, 6, "C"), (35, 37, 17, "Cl"), (127, 131, 53, "I"), (59, 60, 27, "Co"),
         (39, 40, 19, "K"), (133, 137, 55, "Cs"), (88, 90, 38, "Sr"), (16, 18, 8, "O")]
add(id="S51-18", star=S, spec="P7.3", type="numeric", level=2,
    stem="How many more neutrons does [[{A2}|{Z}|{X}]] have than [[{A1}|{Z}|{X}]]?",
    unit={"show": "more neutrons"},
    variants=[{"A1": a1, "A2": a2, "Z": z, "X": x, "answer": a2 - a1} for a1, a2, z, x in PAIRS],
    feedback="Same element, so same number of protons. The difference in mass number is all neutrons.",
    tests={"wrong_from": ["A2-Z"]},
    key_terms=["isotope", "mass number"])

add(id="S51-19", star=S, spec="P7.3", type="twotier", level=2,
    stem="Look at [[235|92|U]] and [[238|92|U]].",
    tier1={"q": "Are they the same element?",
           "options": [o("Yes", True), o("No", why="The element depends only on the number of protons.")]},
    tier2={"q": "Why?",
           "options": [o("They both have 92 protons.", True),
                       o("They both have the same number of neutrons.", why="235 − 92 = 143 and 238 − 92 = 146: different numbers of neutrons."),
                       o("Their mass numbers are nearly the same.", why="Mass number does not decide the element. Nuclei with the same mass number can be different elements."),
                       o("They are both radioactive.", why="Many different elements are radioactive. That does not make them the same element.")]},
    feedback="Same atomic number (92) = same element. Different mass numbers = different numbers of neutrons. So they are isotopes.",
    key_terms=["isotope", "atomic number"])

# Letters hide the element, so students must use the numbers, not the symbol.
ISOV = [(14, 6), (35, 17), (56, 26), (131, 53), (40, 19), (24, 12)]
add(id="S51-20", star=S, spec="P7.3", type="mcq", level=3,
    stem="Nucleus [[{A}|{Z}|Q]] is shown with a letter instead of its element symbol. Which nucleus is an isotope of Q?",
    options=[o("[[{Ai}|{Z}|R]]", True),
             o("[[{A}|{Z1}|S]]", why="Same mass number, but a different number of protons: a different element."),
             o("[[{A1}|{Z1}|T]]", why="Same number of neutrons as Q, but a different number of protons."),
             o("[[{Am}|{Zm}|W]]", why="Different number of protons, so a different element.")],
    variants=[{"A": a, "Z": z, "Ai": a + 2, "Z1": z + 1, "A1": a + 1, "Am": a - 2, "Zm": z - 1} for a, z in ISOV],
    feedback="An isotope has the same bottom number (atomic number) and a different top number.",
    key_terms=["isotope", "atomic number", "mass number"])

add(id="S51-21", star=S, spec="P7.3", type="spot", level=2,
    stem="Spot the error. A student explains isotopes.",
    lines=["Isotopes are atoms of the same element.",
           "They have different numbers of electrons.",
           "This gives them different mass numbers."],
    wrong=1,
    fix={"q": "What should that line say?",
         "options": [o("They have different numbers of neutrons.", True),
                     o("They have different numbers of protons.", why="Then they would be different elements."),
                     o("They have different charges.", why="Isotopes can be neutral atoms. Charge is about ions."),
                     o("They have different numbers of shells.", why="Same element, same number of electrons in a neutral atom, same shells.")]},
    feedback="Isotopes differ in neutrons. Electrons barely affect the mass, and changing them makes ions, not isotopes.",
    key_terms=["isotope", "neutron"])

add(id="S51-22", star=S, spec="P7.3", type="typed", level=1,
    stem="Atoms of the same element that have different numbers of neutrons are called what?",
    answer_hint="One word",
    accept=["isotopes", "isotope"],
    reject=["ions", "ion", "isomers"],
    tests={"right": ["Isotopes", "isotope", "isotops", "isoptopes"], "wrong": ["ions", "isomers", "elements", "nuclei"]},
    feedback="They are isotopes of that element.",
    key_terms=["isotope"])

# =====================================================================
# S55 Activity and half-life  (P7.11 activity + Bq, P7.12 half-life definition, P7.13 calculations incl. graphs)
# =====================================================================
S = "S55"

add(id="S55-01", star=S, spec="P7.11", type="typed", level=1,
    stem="Activity is measured in which unit? Give the unit's name.",
    answer_hint="One word",
    accept=["becquerel", "becquerels", "Bq"],
    reject=["hertz", "hz", "counts per second", "cps", "gray", "sievert"],
    tests={"right": ["Becquerel", "becquerels", "Bq", "bequerel", "becquerell"], "wrong": ["counts per second", "Hz", "curie", "sievert", "gray"]},
    feedback="Activity is measured in becquerels (Bq). Counts per second is a count rate from a detector, not activity.",
    key_terms=["activity", "becquerel"])

add(id="S55-02", star=S, spec="P7.11", type="mcq", level=1,
    stem="A source has an activity of 1 Bq. What does this mean?",
    options=[o("One unstable nucleus decays each second.", True),
             o("A Geiger-Müller tube records one count each second.", why="That is a count rate. A detector only catches some of the radiation."),
             o("One nucleus decays each minute.", why="1 Bq is one decay per second, not per minute."),
             o("The source has one half-life each second.", why="Half-life is a time. Activity is a rate of decay."),
             o("The radiation travels one metre each second.", why="Activity says nothing about the speed of the radiation.")],
    feedback="Activity = the number of nuclei that decay each second. 1 Bq = 1 decay per second.",
    key_terms=["activity", "becquerel", "decay"])

add(id="S55-03", star=S, spec="P7.11", type="mcq", level=2,
    stem="Why does the activity of a radioactive source go down over time?",
    options=[o("There are fewer unstable nuclei left to decay.", True),
             o("Each nucleus decays more slowly as it gets older.", why="A nucleus does not age. Its chance of decaying each second stays the same."),
             o("The radiation loses energy before it reaches the detector.", why="That would affect the count rate, not the activity, and it does not change over time."),
             o("The source cools down, so the nuclei slow down.", why="Temperature does not change radioactive decay."),
             o("The half-life gets shorter.", why="The half-life of an isotope never changes.")],
    feedback="Every decay uses up an unstable nucleus. Fewer left means fewer decays each second.",
    key_terms=["activity", "unstable nucleus"])

add(id="S55-04", star=S, spec="P7.11", type="mcq", level=2,
    stem="A student measures the count rate from a source every minute. The readings go up and down a little around a smooth curve. What is the best explanation?",
    options=[o("Radioactive decay is random.", True),
             o("The student made reading errors.", why="Even perfect readings scatter, because decay is random."),
             o("The source is getting weaker over time.", why="That explains the curve going down, not the readings going up and down around it."),
             o("The Geiger-Müller tube is warming up.", why="Temperature does not change the readings like this."),
             o("Background radiation is a fixed amount.", why="Background varies too. A fixed amount could not cause scatter.")],
    feedback="Decay is random, so the number of decays in each interval varies. Background radiation is random too.",
    key_terms=["random", "count rate", "background radiation"])

add(id="S55-05", star=S, spec="P7.11", type="multi", pick=2, level=2,
    stem="Choose the two statements that are true as time passes for a radioactive source.",
    options=[o("Its activity decreases.", True),
             o("The number of undecayed nuclei decreases.", True),
             o("Its half-life decreases.", why="The half-life of an isotope is fixed."),
             o("Its activity falls by the same amount every hour.", why="It falls by the same fraction in each half-life, so the drop gets smaller over time."),
             o("Its activity reaches zero after two half-lives.", why="After two half-lives a quarter of the activity is left.")],
    feedback="Activity and the number of undecayed nuclei both fall, halving every half-life. The half-life stays the same.",
    key_terms=["activity", "half-life"])

add(id="S55-06", star=S, spec="P7.11", type="numeric", level=1,
    stem="A source has an activity of {k} kBq. What is its activity in Bq?",
    unit={"show": "Bq"},
    variants=[{"k": k, "answer": round(float(k) * 1000)} for k in ["3.2", "0.45", "12", "1.5", "7.25", "0.8"]],
    feedback="1 kBq = 1000 Bq, so multiply by 1000.",
    tests={"wrong_from": ["k/1000", "k*100"]},
    key_terms=["becquerel"])

# ---- P7.12
add(id="S55-07", star=S, spec="P7.12", type="mcq", level=1,
    stem="Which is the best definition of half-life?",
    options=[o("The time taken for the activity of a sample to halve", True),
             o("Half the time it takes for all the nuclei in a sample to decay", why="A sample never fully decays, so this time does not exist."),
             o("The time taken for one nucleus to decay", why="We cannot predict when one nucleus will decay. Half-life is about a large number of nuclei."),
             o("The time taken for the activity to fall to zero", why="Activity halves each half-life; it never quite reaches zero."),
             o("Half of the time the source has been radioactive", why="Half-life is a fixed time for each isotope.")],
    feedback="Half-life: the time for the activity (or the number of undecayed nuclei) to halve.",
    key_terms=["half-life", "activity"])

add(id="S55-08", star=S, spec="P7.12", type="typed", level=2,
    stem="Complete the definition. Half-life is the time taken for the ________ of a sample to halve.",
    answer_hint="One to four words",
    accept=["activity", "count rate", "number of nuclei", "number of unstable nuclei", "number of undecayed nuclei",
            "number of radioactive nuclei", "number of undecayed atoms", "number of radioactive atoms", "number of unstable atoms",
            "undecayed nuclei", "unstable nuclei", "radioactive nuclei", "radioactivity"],
    reject=["mass", "amount", "substance", "size", "half life", "energy", "radiation"],
    tests={"right": ["activity", "Activity.", "count rate", "number of undecayed nuclei", "activty", "number of radioactive nuclei"],
           "wrong": ["mass", "amount", "substance", "radiation", "energy", "time"]},
    feedback="Say what halves: the activity, or the number of undecayed nuclei. 'Mass' or 'amount' is not precise enough to earn the mark.",
    key_terms=["half-life", "activity", "undecayed nuclei"])

add(id="S55-09", star=S, spec="P7.12", type="mcq", level=2,
    stem="Sample A of an isotope has twice the mass of sample B of the same isotope. How does the half-life of A compare with B?",
    options=[o("The same", True),
             o("Twice as long", why="More nuclei means a higher activity, but it still halves in the same time."),
             o("Half as long", why="Half-life depends only on the isotope, not how much there is."),
             o("Four times as long", why="Half-life does not depend on the amount of the isotope.")],
    feedback="Half-life is fixed for each isotope. The amount changes the activity, not the half-life.",
    key_terms=["half-life", "isotope"])

add(id="S55-10", star=S, spec="P7.12", type="mcq", level=3,
    stem="Isotope P has a half-life of 6 hours. Isotope Q has a half-life of 5 years. Two samples start with the same activity. Which has the higher activity 1 day later?",
    options=[o("Q", True),
             o("P", why="P goes through 4 half-lives in a day, so its activity falls to 1/16. Q hardly changes."),
             o("They are the same", why="They started the same, but P halves much faster."),
             o("It cannot be worked out", why="Compare how many half-lives each has gone through in one day.")],
    feedback="Different isotopes have different half-lives. A short half-life means the activity falls quickly.",
    key_terms=["half-life", "isotope"])

add(id="S55-11", star=S, spec="P7.12", type="typed", level=1,
    stem="What name is given to the time taken for the activity of a radioactive sample to halve?",
    answer_hint="One word or two",
    accept=["half life", "half-life", "halflife", "the half life"],
    reject=["half time", "decay time", "activity"],
    tests={"right": ["Half-life", "half life", "halflife", "half lfe"], "wrong": ["half time", "decay", "activity", "lifetime"]},
    feedback="Half-life.",
    key_terms=["half-life"])

add(id="S55-12", star=S, spec="P7.12", type="mcq", level=2,
    stem="Technetium-99m has a half-life of 6 hours. Hospitals make it on site or nearby rather than shipping it from far away. Why?",
    options=[o("Much of it would decay before it arrived.", True),
             o("It is too dangerous to transport.", why="Radioactive sources are transported safely every day. The problem is how fast it decays."),
             o("Its half-life gets longer if it is moved.", why="Half-life never changes."),
             o("It is only radioactive when it is made.", why="It stays radioactive; its activity just falls quickly."),
             o("Its mass increases while it travels.", why="Mass does not increase. Its activity decreases.")],
    feedback="A short half-life means the activity falls quickly: after a day, only 1/16 is left.",
    key_terms=["half-life", "activity"])

# ---- P7.13 calculations
UNITS = {"h": "hours", "d": "days", "min": "minutes", "y": "years", "s": "seconds"}
UNIT_ACCEPT = {
    "h": ["h", "hr", "hrs", "hour", "hours"],
    "d": ["d", "day", "days"],
    "min": ["min", "mins", "minute", "minutes"],
    "y": ["y", "yr", "yrs", "year", "years"],
    "s": ["s", "sec", "secs", "second", "seconds"]}

v = []
for A0, T, u, n in [(1600, 3, "h", 4), (800, 5, "d", 3), (2400, 8, "d", 2), (6400, 20, "min", 4), (3200, 6, "h", 3),
                    (4800, 12, "y", 2), (9600, 15, "min", 3), (1200, 2, "h", 4), (640, 30, "s", 3), (2000, 4, "d", 2)]:
    v.append({"A0": A0, "T": T, "u": UNITS[u], "t": n * T, "answer": A0 / 2 ** n})
add(id="S55-13", star=S, spec="P7.13", type="numeric", level=1,
    stem="A source has an activity of {A0} Bq. Its half-life is {T} {u}. What is its activity after {t} {u}?",
    unit={"show": "Bq"}, variants=v,
    feedback="Number of half-lives = time ÷ half-life. Then halve the activity that many times.",
    tests={"wrong_from": ["A0/(t/T)", "A0/2"]},
    key_terms=["half-life", "activity"])

v = []
for A0, T, u, n in [(800, 4, "h", 3), (1200, 10, "min", 2), (6400, 3, "d", 4), (2400, 25, "y", 3), (960, 6, "s", 4),
                    (5000, 7, "d", 2), (3600, 45, "min", 2), (4000, 8, "h", 3)]:
    v.append({"A0": A0, "A1": A0 // 2 ** n, "t": n * T, "u": UNITS[u], "ukey": u, "answer": T})
add(id="S55-14", star=S, spec="P7.13", type="numeric", level=2,
    stem="The activity of a sample falls from {A0} Bq to {A1} Bq in {t} {u}. What is the half-life? Give the unit.",
    unit={"ask": True, "accept_from": "ukey", "accept_map": UNIT_ACCEPT},
    variants=v,
    feedback="Count the halvings to get the number of half-lives, then half-life = time ÷ number of half-lives.",
    tests={"wrong_from": ["t", "t/2", "A1"]},
    key_terms=["half-life"])

v = []
for T, u, frac, n in [(8, "d", "one-eighth", 3), (6, "h", "one-quarter", 2), (5, "min", "one-sixteenth", 4),
                      (30, "y", "one-eighth", 3), (12, "s", "one-quarter", 2), (2, "d", "one-sixteenth", 4)]:
    v.append({"T": T, "u": UNITS[u], "frac": frac, "answer": n * T})
add(id="S55-15", star=S, spec="P7.13", type="numeric", level=2,
    stem="A sample has a half-life of {T} {u}. How long does it take for its activity to fall to {frac} of its starting value?",
    unit={"show": "{u}"}, variants=v,
    feedback="1/2 → 1/4 → 1/8 → 1/16: count the halvings. One-eighth is 3 half-lives, not 8.",
    tests={"wrong_from": ["T*8", "T/8"]},
    key_terms=["half-life"])

v = []
for R0, B, T, n in [(340, 20, 2, 1), (500, 20, 3, 2), (980, 20, 5, 3), (430, 30, 4, 2), (1625, 25, 1, 4), (680, 40, 6, 3)]:
    v.append({"R0": R0, "B": B, "T": T, "t": n * T, "answer": (R0 - B) / 2 ** n + B})
add(id="S55-16", star=S, spec="P7.13", type="numeric", level=3,
    stem="A Geiger-Müller counter near a source reads {R0} counts per minute. The background count is {B} counts per minute. The source has a half-life of {T} hours. What will the counter read after {t} hours?",
    unit={"show": "counts per minute"}, variants=v,
    feedback="Take off the background first, halve what is left, then add the background back on: the counter still picks up background.",
    tests={"wrong_from": ["R0/2**(t/T)", "(R0-B)/2**(t/T)"]},
    key_terms=["background radiation", "count rate", "half-life"])

v = []
for A0, n in [(900, 2), (1600, 3), (4000, 2), (3200, 4), (720, 3)]:
    v.append({"A0": A0, "t": 138 * n, "answer": A0 / 2 ** n})
add(id="S55-17", star=S, spec="P7.13", type="numeric", level=2,
    stem="Polonium-210 has a half-life of 138 days. A sample has an activity of {A0} Bq. What is its activity after {t} days?",
    unit={"show": "Bq"}, variants=v,
    feedback="The 210 in polonium-210 is its mass number. It plays no part in a half-life calculation.",
    tests={"wrong_from": ["A0/2**(t/210)"]},
    key_terms=["half-life", "mass number"])

v = []
for A0, A1 in [(6400, 400), (3200, 400), (4800, 300), (1600, 100), (2000, 250), (9600, 600)]:
    n = 0; a = A0
    while a > A1:
        a //= 2; n += 1
    v.append({"A0": A0, "A1": A1, "answer": n})
add(id="S55-18", star=S, spec="P7.13", type="numeric", level=1,
    stem="The activity of a source falls from {A0} Bq to {A1} Bq. How many half-lives have passed?",
    unit={"show": "half-lives"}, variants=v,
    feedback="Keep halving and count: for example 6400 → 3200 → 1600 → 800 → 400 is 4 half-lives.",
    tests={"wrong_from": ["A0/A1", "A0/A1/2"]},
    key_terms=["half-life"])

v = []
for A0, T, u, tmax in [(800, 20, "min", 100), (1200, 6, "h", 30), (600, 15, "s", 75), (1000, 4, "d", 20), (900, 25, "min", 100)]:
    v.append({"A0": A0, "T": T, "u": UNITS[u], "tmax": tmax, "answer": T})
add(id="S55-19", star=S, spec="P7.13", type="numeric", level=2,
    stem="The graph shows how the activity of a sample changes with time. Use the graph to find the half-life.",
    graph={"kind": "decay", "A0": "{A0}", "T": "{T}", "tmax": "{tmax}", "xlabel": "Time / {u}", "ylabel": "Activity / Bq"},
    unit={"show": "{u}"}, variants=v,
    tol={"abs_from_tmax": 50},
    feedback="Read the starting activity, halve it, read across to the curve and down to the time axis. Draw your lines on the graph.",
    tests={"wrong_from": ["A0/2", "T*2"]},
    key_terms=["half-life", "graph"])

# ---- Spot the error (fix activities; can also sit in a Star check)
add(id="S55-20", star=S, spec="P7.13", type="spot", level=2,
    stem="Spot the error. A source has an activity of 1600 Bq and a half-life of 3 hours. A student works out its activity after 12 hours.",
    lines=["Number of half-lives = 12 ÷ 3 = 4", "Activity = 1600 ÷ 4", "= 400 Bq"],
    wrong=1,
    fix={"q": "What should that line say?",
         "options": [o("Activity = 1600 ÷ 2 ÷ 2 ÷ 2 ÷ 2 = 100 Bq", True),
                     o("Activity = 1600 ÷ 8 = 200 Bq", why="4 half-lives means halving 4 times: ÷ 16, not ÷ 8."),
                     o("Activity = 1600 ÷ 12 = 133 Bq", why="Divide by 2 for each half-life, not by the time."),
                     o("Activity = 1600 − 4 = 1596 Bq", why="Activity halves each half-life; it does not drop by a fixed number.")]},
    feedback="Halve once for each half-life. 4 half-lives = ÷ 2⁴ = ÷ 16.",
    key_terms=["half-life"])

add(id="S55-21", star=S, spec="P7.13", type="spot", level=2,
    stem="Spot the error. A student uses a graph of activity against time to find a half-life.",
    lines=["At the start, the activity is 800 Bq.", "Half of 800 Bq is 400 Bq.",
           "The graph shows 400 Bq at a time of 15 minutes.", "So the half-life is 400 Bq."],
    wrong=3,
    fix={"q": "What should that line say?",
         "options": [o("So the half-life is 15 minutes.", True),
                     o("So the half-life is 7.5 minutes.", why="15 minutes is the time to halve once. Do not halve it again."),
                     o("So the half-life is 400 minutes.", why="400 is the activity, read from the other axis."),
                     o("So the half-life is 800 Bq.", why="Half-life is a time, so its unit is a unit of time.")]},
    feedback="Half-life is a time. Read it off the time axis, not the activity axis.",
    key_terms=["half-life"])

add(id="S55-22", star=S, spec="P7.13", type="spot", level=3,
    stem="Spot the error. A student reads two points from a decay graph.",
    lines=["At 10 minutes, the activity is 600 Bq.", "At 40 minutes, the activity is 300 Bq.",
           "The activity has halved.", "So the half-life is 40 minutes."],
    wrong=3,
    fix={"q": "What should that line say?",
         "options": [o("So the half-life is 30 minutes.", True),
                     o("So the half-life is 20 minutes.", why="Subtract the start time: 40 − 10 = 30."),
                     o("So the half-life is 50 minutes.", why="Subtract the start time, don't add it."),
                     o("So the half-life is 300 minutes.", why="300 is an activity, not a time.")]},
    feedback="If you start reading partway along, subtract the start time: 40 − 10 = 30 minutes.",
    key_terms=["half-life", "graph"])

add(id="S55-23", star=S, spec="P7.13", type="spot", level=3,
    stem="Spot the error. A counter reads 340 counts per minute near a source. Background is 20 counts per minute. The half-life is 2 hours. A student predicts the reading after 2 hours.",
    lines=["One half-life passes in 2 hours.", "After 2 hours the reading = 340 ÷ 2", "= 170 counts per minute"],
    wrong=1,
    fix={"q": "What should that line say?",
         "options": [o("After 2 hours the reading = (340 − 20) ÷ 2 + 20 = 180", True),
                     o("After 2 hours the reading = 340 ÷ 2 − 20 = 150", why="Take off the background before halving, then add it back."),
                     o("After 2 hours the reading = (340 − 20) ÷ 2 = 160", why="160 is the source's part only. The counter still picks up the background, so add the 20 back."),
                     o("After 2 hours the reading = 340 − 20 = 320", why="One half-life has passed, so the source's part halves.")]},
    feedback="Only the source's part halves. The background stays the same.",
    key_terms=["background radiation", "count rate"])

add(id="S55-24", star=S, spec="P7.12", type="spot", level=2,
    stem="Spot the error. A student explains half-life.",
    lines=["After one half-life, half of the unstable nuclei have decayed.",
           "After two half-lives, the other half have decayed too.",
           "So the activity has gone down."],
    wrong=1,
    fix={"q": "What should that line say?",
         "options": [o("After two half-lives, half of the rest have decayed, so a quarter are left.", True),
                     o("After two half-lives, none have decayed.", why="Nuclei keep decaying all the time."),
                     o("After two half-lives, a third are left.", why="Halve, then halve again: 1/2 × 1/2 = 1/4."),
                     o("After two half-lives, the half-life is shorter.", why="The half-life never changes.")]},
    feedback="Each half-life halves what is left: 1 → 1/2 → 1/4 → 1/8. It never reaches zero.",
    key_terms=["half-life", "undecayed nuclei"])

# ---------------------------------------------------------------------
# Small sanity checks
for it in items:
    if it["type"] in ("mcq", "multi"):
        n_ok = sum(1 for x in it["options"] if x["ok"])
        assert n_ok == (it.get("pick", 1)), it["id"]
        for x in it["options"]:
            assert x["ok"] or x["why"], (it["id"], x["t"])
    if it["type"] == "twotier":
        for tier in ("tier1", "tier2"):
            assert sum(1 for x in it[tier]["options"] if x["ok"]) == 1, it["id"]
    if it["type"] == "spot":
        assert sum(1 for x in it["fix"]["options"] if x["ok"]) == 1, it["id"]
        assert 0 <= it["wrong"] < len(it["lines"])
    if it["type"] == "numeric":
        for vv in it["variants"]:
            a = vv["answer"]
            if isinstance(a, float) and a.is_integer():
                vv["answer"] = int(a)

ids = [i["id"] for i in items]
assert len(ids) == len(set(ids))

STARS = {
    "S51": {"name": "Atoms and isotopes", "spec": ["P7.2", "P7.3"]},
    "S52": {"name": "Alpha, beta and gamma", "spec": ["P7.4", "P7.5", "P7.6"]},
    "S53": {"name": "Nuclear equations", "spec": ["P7.7", "P7.8"]},
    "S54": {"name": "Detection and background radiation", "spec": ["P7.9", "P7.10"]},
    "S55": {"name": "Activity and half-life", "spec": ["P7.11", "P7.12", "P7.13"]},
    "S56": {"name": "Uses and dangers", "spec": ["P7.14", "P7.15", "P7.16"]},
    "S57": {"name": "Fission", "spec": ["P7.17", "P7.18", "P7.19"]},
    "S58": {"name": "Chain reactions and reactors", "spec": ["P7.20", "P7.21", "P7.22"]},
    "S59": {"name": "Fusion", "spec": ["P7.23", "P7.24", "P7.25", "P7.26"]},
}

import csv
SPEC = {}
with open(os.path.join(ROOT, "data/master-spec-points.csv"), encoding="utf-8-sig") as f:
    for r in csv.DictReader(f):
        if r["Hub ID"].startswith("P7."):
            SPEC[r["Hub ID"]] = {"key_idea": r["Key idea"], "official": r["Official statement"]}

out = {
    "topic": "Radioactivity",
    "spec": SPEC,
    "version": "sample-1",
    "status": "SAMPLE for John's review: S51 and S55 only",
    "rules": {
        "check_length": "one question per spec point, 4 to 6 in all (stars with 2 points ask 2 per point)",
        "early_stop": "stop after 2 wrong of the first 2",
        "fresh": "no item seen in the last 14 days; numeric items pick a new variant",
        "equations": "never recalled: students have Pearson's equation sheet",
        "sig_figs": "numbers marked right within 0.5% (3 s.f.) unless an item sets sf",
        "units": "unit shown after the box unless the item asks for it; then number and unit must both be right",
        "typed": "case, spaces, punctuation and 'the/a/an' ignored; 1 letter slip allowed in words of 4-7 letters, 2 in 8+; reject list checked first",
        "mcq": "options shuffled each time; 'choose two' needs exactly both; two-tier needs both tiers right"
    },
    "stars": STARS,
    "items": items,
}
os.makedirs(os.path.join(ROOT, "data/questions"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "mockups/lightkeeper/questions"), exist_ok=True)
with open(os.path.join(ROOT, "data/questions/radioactivity.json"), "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
with open(os.path.join(ROOT, "mockups/lightkeeper/questions/radioactivity-data.js"), "w", encoding="utf-8") as f:
    f.write("/* generated by tools/questions/build_radioactivity.py: do not edit by hand */\n")
    f.write("window.LK_QUESTIONS=window.LK_QUESTIONS||{};window.LK_QUESTIONS.radioactivity=")
    json.dump(out, f, ensure_ascii=False)
    f.write(";\n")
from collections import Counter
print(len(items), "items", Counter((i["star"], i["spec"]) for i in items), Counter(i["type"] for i in items))
