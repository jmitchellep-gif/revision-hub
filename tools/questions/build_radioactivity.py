import os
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

def split(item_id, band, notes=("easier numbers", "medium numbers", "harder numbers"), levels=(1, 2, 3)):
    """Replace one templated item with easier (a), medium (b) and harder (c) questions, each with its own number band.
    band(v) returns 0, 1 or 2 for each variant."""
    i = next(k for k, it in enumerate(items) if it["id"] == item_id)
    it = items.pop(i)
    new = []
    for k, suffix in enumerate("abc"):
        vs = [v for v in it["variants"] if band(v) == k]
        assert len(vs) >= 3, (item_id, suffix, len(vs))
        new.append(dict(it, id=item_id + suffix, level=levels[k], band=notes[k], variants=vs))
    items[i:i] = new

def o(t, ok=False, why="", sup=None, cause=None):
    d = {"t": t, "ok": ok, "why": why}
    if sup is not None:
        d["sup"] = sup   # two-part items: which part-1 answer this reason points to (checked for balance)
    if cause is not None:   # why a wrong option loses the mark: knowledge, application or technique (see qlib.o)
        assert cause in ("knowledge", "application", "technique") and not ok, (t, cause)
        d["cause"] = cause
    return d

items = []
def add(**k):
    k.setdefault("level", 1)
    k.setdefault("use", ["check", "fix"])
    k.setdefault("source", "original")
    items.append(k)


import math as _wm
_WSUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def wn(x, p=3):
    """A number for worked working, shown the way the page shows answers: 3 significant figures,
    standard form for very big or very small numbers, a space in numbers of 10 000 and over."""
    x = float("%.12g" % x)
    a = abs(x)
    if a and (a >= 1e6 or a < 1e-3):
        e = _wm.floor(_wm.log10(a))
        m = float("%.*g" % (p, x / 10 ** e))
        if abs(m) >= 10:
            m, e = m / 10, e + 1
        return ("%g" % m).replace("-", "−") + " × 10" + str(e).translate(_WSUP)
    s = str(int(x)) if x == int(x) else "%g" % float("%.*g" % (p, x))
    if "." not in s and len(s.lstrip("-")) > 4:
        s = s[:-3] + " " + s[-3:]
    return s.replace("-", "−")


def wb(x):
    """wn(x), in brackets when it is in standard form, so 1 ÷ (1.25 × 10⁶) reads one way only."""
    s = wn(x)
    return "(" + s + ")" if "×" in s else s


def work(item_id, fb, fields=None):
    """Worked working in a numeric item's feedback. fb: one text, or {"a": .., "b": .., "c": ..} after split().
    fields(v) returns the extra variant fields the working uses (converted units, steps); xA is the answer as shown."""
    its = [i for i in items if i["id"] == item_id or (i["id"][:-1] == item_id and i["id"][-1] in "abc")]
    assert its, item_id
    for it in its:
        for v in it["variants"]:
            v.update(fields(v) if fields else {})
            v.pop("_", None)   # "_": a check run inside fields(), not data
            v["xA"] = wn(v["answer"])
        it["feedback"] = fb[it["id"][-1]] if isinstance(fb, dict) else fb


def halving(a0, n, unit=""):
    """The halvings written out: 800 → 400 → 200 Bq. A long chain goes on to a new line (starting "→ ") so it fits a phone."""
    lines, cur = [], wn(a0)
    for k in range(1, n + 1):
        t = wn(a0 / 2 ** k)
        if len(cur) + 3 + len(t) > 26:
            lines.append(cur); cur = "→ " + t
        else:
            cur += " → " + t
    return "\n".join(lines + [cur]) + (" " + unit if unit else "")

# Real nuclides used in templates (A, Z, symbol, name)
NUC = [(7, 3, "Li", "lithium-7"), (17, 8, "O", "oxygen-17"), (19, 9, "F", "fluorine-19"), (27, 13, "Al", "aluminium-27"),
       (32, 15, "P", "phosphorus-32"), (56, 26, "Fe", "iron-56"), (14, 6, "C", "carbon-14"), (23, 11, "Na", "sodium-23"), (40, 19, "K", "potassium-40"),
       (60, 27, "Co", "cobalt-60"), (90, 38, "Sr", "strontium-90"), (99, 43, "Tc", "technetium-99"),
       (131, 53, "I", "iodine-131"), (137, 55, "Cs", "caesium-137"), (226, 88, "Ra", "radium-226"),
       (235, 92, "U", "uranium-235"), (241, 95, "Am", "americium-241"), (239, 94, "Pu", "plutonium-239")]

# =====================================================================
# S51 Atoms and isotopes  (P7.2 atom structure + nuclear symbols, P7.3 atomic/mass number, isotope)
# =====================================================================
S = "S51"

# S51-01: one idea at three levels (John, 16 Dec): a = what's in it, b = what's in it + charge, c = use it with numbers
add(id="S51-01a", star=S, spec="P7.2", type="multi", pick="all", level=1, band="what it contains",
    stem="Which particles are found in the nucleus of an atom?",
    options=[o("Protons", True), o("Neutrons", True),
             o("Electrons", why="Electrons are in shells around the nucleus, not in it."),
             o("Alpha particles", why="An alpha particle is 2 protons and 2 neutrons given out when a nucleus decays. The nucleus is made of protons and neutrons, not alpha particles."),
             o("Beta particles", why="A beta particle is an electron made when a nucleus decays. It is not sitting inside the nucleus.")],
    feedback="The nucleus contains protons and neutrons (together called nucleons). Electrons are in shells around it.",
    key_terms=["nucleus", "proton", "neutron", "nucleon"])

add(id="S51-01c", star=S, spec="P7.2", type="numeric", level=3, band="use it with numbers",
    stem="An atom or ion has {p} protons, {n} neutrons and {e} electrons. What is the relative charge of its nucleus?",
    unit={"show": ""}, plus=True,
    variants=[{"p": p, "n": n, "e": e, "answer": p} for p, n, e in [(11, 12, 11), (6, 8, 6), (17, 18, 18), (8, 8, 10), (26, 30, 23), (3, 4, 2)]],
    feedback="Only the protons in the nucleus carry charge: +1 each. Neutrons add nothing, and electrons are outside the nucleus.",
    tests={"wrong_from": ["p-e", "p+n", "-e", "p+n-e"]},
    key_terms=["nucleus", "relative charge", "proton"])
work("S51-01c", "Only the protons in the nucleus carry charge: +1 each. Neutrons add nothing, and electrons are outside the nucleus.\n"
     "relative charge = {p} × (+1)\nrelative charge = +{xA}")

add(id="S51-01b", star=S, spec="P7.2", type="columns", level=2, band="contains + charge",
    stem="Describe the nucleus of an atom. Choose one answer in each column.",
    columns=[{"q": "What it contains",
              "options": [o("Protons and neutrons", True),
                          o("Protons and electrons", why="Electrons are not in the nucleus. They are in shells around it."),
                          o("Neutrons and electrons", why="Protons are always in the nucleus; electrons are outside it."),
                          o("Protons, neutrons and electrons", why="Electrons are in shells around the nucleus, not in it.")]},
             {"q": "Its overall charge",
              "options": [o("Positive", True),
                          o("Negative", why="Nothing in the nucleus is negative: protons are positive and neutrons have no charge."),
                          o("Zero", why="It is the whole atom that is neutral. The nucleus on its own is positive.")]}],
    feedback="The nucleus holds the protons (positive) and neutrons (no charge), so it is positive. Electrons are in shells around the nucleus.",
    key_terms=["nucleus", "proton", "neutron", "electron"])

add(id="S51-02", star=S, spec="P7.2", type="multi", pick="all", level=1,
    stem="Which statements about the nucleus of an atom are true?",
    options=[o("It contains almost all of the atom's mass.", True),
             o("It is much smaller than the whole atom.", True),
             o("It contains the atom's electrons.", why="Electrons are in shells around the nucleus, not in it."),
             o("It has no overall charge.", why="Protons make the nucleus positive."),
             o("Its protons and neutrons have opposite charges.", why="Protons are positive; neutrons have no charge at all.")],
    feedback="The nucleus is tiny but holds nearly all the mass, because protons and neutrons are each about 2000 times heavier than an electron.",
    key_terms=["nucleus", "mass"])

add(id="S51-03", star=S, spec="P7.2", type="numeric", level=1,
    stem="How many neutrons are in a nucleus of [[{A}|{Z}|{X}]]?",
    unit={"show": "neutrons"},
    variants=[{"A": a, "Z": z, "X": x, "answer": a - z} for a, z, x, _ in NUC],
    feedback="The number of neutrons is the mass number minus the atomic number.",
    tests={"wrong_from": ["A+Z", "Z", "A"]},
    key_terms=["mass number", "atomic number"])

add(id="S51-04", star=S, spec="P7.2", type="numeric", level=1,
    stem="An atom of [[{A}|{Z}|{X}]] has no overall charge. How many electrons does it have?",
    unit={"show": "electrons"},
    variants=[{"A": a, "Z": z, "X": x, "answer": z} for a, z, x, _ in NUC],
    feedback="A neutral atom has the same number of electrons as protons, and the number of protons is the atomic number.",
    tests={"wrong_from": ["A", "A-Z"]},
    key_terms=["atomic number", "electron"])
work("S51-04", "A neutral atom has the same number of electrons as protons, and the number of protons is the atomic number.\n"
     "electrons = atomic number\nelectrons = {xA}")

add(id="S51-05", star=S, spec="P7.2", type="typed", level=1,
    stem="Name the particle in the nucleus that has no electric charge.",
    answer_hint="One word",
    accept=["neutron", "neutrons", "a neutron"],
    reject=["proton", "protons", "electron", "electrons"],
    tests={"right": ["Neutron", "neutrons", "nuetron", "neutron.", "newtron"], "wrong": ["proton", "electron", "nucleus", "neutral", "neutrino", "neutrinos"], "suggest": {"nootron": "neutron"}},
    feedback="Neutrons have no charge. Protons are positive and electrons are negative.",
    key_terms=["neutron"])

add(id="S51-06", star=S, spec="P7.2", type="columns", level=1,
    stem="Describe a neutron. Choose one answer in each column.",
    columns=[{"q": "Relative mass",
              "options": [o("1", True),
                          o("0", why="A neutron has about the same mass as a proton: relative mass 1."),
                          o("About 1/2000", why="That is the mass of an electron. Neutrons are about 2000 times heavier.")]},
             {"q": "Relative charge",
              "options": [o("0", True), o("+1", why="+1 is the charge of a proton."), o("−1", why="−1 is the charge of an electron.")]}],
    feedback="Proton: mass 1, charge +1. Neutron: mass 1, charge 0. Electron: mass about 1/2000, charge −1.",
    key_terms=["relative mass", "relative charge"])

add(id="S51-07", star=S, spec="P7.2", type="twotier", level=2,
    stem="A neutral atom loses one electron.",
    tier1={"q": "What is its overall charge now?",
           "options": [o("+1", True), o("−1", why="Losing a negative particle leaves the atom positive."),
                       o("0", why="It was neutral; now there is one more proton than electrons.")]},
    tier2={"q": "Why?",
           "options": [o("It now has more protons than electrons.", True, sup="+1"),
                       o("It has gained a proton.", why="The nucleus does not change. Only the electron was lost.", sup="+1"),
                       o("It now has more electrons than protons.", why="It lost an electron, so it now has fewer electrons than protons.", sup="−1"),
                       o("Its protons and electrons still balance.", why="One electron has gone, so they no longer balance.", sup="0")]},
    feedback="Losing an electron leaves more protons than electrons, so the atom becomes a positive ion. The nucleus is unchanged.",
    key_terms=["ion", "electron", "proton"])

# Nuclide symbol pick, with variants. Z = protons, N = neutrons.
SYMV = [(92, 143, "U", "uranium"), (3, 4, "Li", "lithium"), (38, 52, "Sr", "strontium"), (53, 78, "I", "iodine"), (6, 8, "C", "carbon"), (8, 9, "O", "oxygen"), (11, 13, "Na", "sodium"), (17, 20, "Cl", "chlorine"), (19, 21, "K", "potassium"), (26, 30, "Fe", "iron")]
add(id="S51-08", star=S, spec="P7.2", type="nuclide", level=2,
    stem="A nucleus of {name} has {Z} protons and {N} neutrons. Complete its symbol.",
    symbol="{X}",
    variants=[{"Z": z, "N": n, "A": z + n, "X": x, "name": nm, "answer": {"A": z + n, "Z": z}} for z, n, x, nm in SYMV],
    errors={"A=N": "The mass number is protons + neutrons, not just neutrons.",
            "swap": "The numbers are the wrong way round. The mass number goes above the atomic number.",
            "Z=N": "The atomic number is the number of protons."},
    feedback="Mass number (protons + neutrons) goes above. Atomic number (protons) goes below.",
    key_terms=["mass number", "atomic number", "nuclear symbol"])

add(id="S51-09", star=S, spec="P7.2", type="spot", level=1,
    stem="Spot the error. A student works out the number of neutrons in [[59|27|Co]].",
    lines=["Mass number = protons + neutrons", "Neutrons = mass number + atomic number", "= 59 + 27", "= 86 neutrons"],
    wrong=1,
    carried=[2, 3],  # later lines that are wrong only because of the first mistake
    fix={"q": "In that line, what should come after “Neutrons =”?",
         "options": [o("mass number − atomic number", True),
                     o("mass number − 2 × atomic number", why="That takes away the electrons as well as the protons. Electrons are not in the nucleus and are not counted in the mass number, so take away the 27 protons only."),
                     o("mass number", why="The mass number counts protons and neutrons together, so 59 is too many. Take the 27 protons away."),
                     o("mass number ÷ 2", why="Protons and neutrons are not always equal in number. Here there are 27 protons, so take 27 off the mass number.")]},
    feedback="The mass number already includes the protons, so subtract: 59 − 27 = 32 neutrons.",
    key_terms=["mass number", "atomic number"])

add(id="S51-10", star=S, spec="P7.2", type="spot", level=2,
    stem="Spot the error. A student describes an atom of [[37|17|Cl]].",
    lines=["The atomic number is 17, so it has 17 protons.",
           "The mass number is 37.",
           "So it has 37 − 17 = 20 neutrons.",
           "A neutral atom of it has 37 electrons."],
    wrong=3,
    fix={"q": "What should that line say?",
         "options": [o("A neutral atom of it has 17 electrons, the same as its atomic number.", True),
                     o("A neutral atom of it has 20 electrons, the same as its number of neutrons.", why="Electrons balance the protons' charge, not the neutrons."),
                     o("A neutral atom of it has 0 electrons, as it has no overall charge.", why="Neutral means the charges balance, not that there are no charged particles. 17 electrons balance the 17 protons."),
                     o("A neutral atom of it has 54 electrons, its mass number plus its atomic number.", why="Electrons balance only the protons' charge. Adding the mass number counts the protons twice, and the neutrons too.")]},
    feedback="In a neutral atom, the number of electrons equals the number of protons, which is the atomic number.",
    key_terms=["atomic number", "electron"])

add(id="S51-11", star=S, spec="P7.2", type="typed", level=1,
    stem="Complete the sentence. Electrons are found in ________ around the nucleus.",
    answer_hint="One or two words",
    accept=["shells", "shell", "electron shells", "energy levels", "energy level", "orbits", "orbit", "orbitals", "orbital"],
    reject=["nucleus", "neutrons", "space", "empty space"],
    tests={"right": ["Shells", "energy levels", "electron shell", "orbits", "orbitals"], "wrong": ["nucleus", "cloud of protons", "space", "empty space"]},
    feedback="Electrons are in shells (energy levels) around the nucleus.",
    key_terms=["electron shell", "energy level"])

# ---- P7.3
add(id="S51-12", star=S, spec="P7.3", type="mcq", level=1,
    stem="What are isotopes?",
    options=[o("Atoms with the same number of protons but a different number of neutrons", True),
             o("Atoms with the same number of neutrons but different numbers of protons", why="Different numbers of protons means different elements."),
             o("Atoms with the same number of protons but different numbers of electrons", why="Different numbers of electrons make ions, not isotopes."),
             o("Atoms with the same mass number but different numbers of protons", why="Nuclei with different numbers of protons are different elements, even if their mass numbers match.")],
    feedback="Isotopes: same number of protons (same element), different number of neutrons (different mass number).",
    key_terms=["isotope", "proton", "neutron"])

add(id="S51-13", star=S, spec="P7.3", type="multi", pick="all", level=2,
    stem="Every nucleus is shown as X instead of its element symbol. Which of these nuclei are isotopes of the same element?",
    options=[o("[[35|17|X]]", True), o("[[37|17|X]]", True),
             o("[[35|16|X]]", why="It shares its mass number (35) with another nucleus here, but they have different numbers of protons: different elements."),
             o("[[40|18|X]]", why="It shares its mass number (40) with another nucleus here, but they have different numbers of protons: different elements."),
             o("[[40|19|X]]", why="It shares its mass number (40) with another nucleus here, but they have different numbers of protons: different elements."),
             o("[[14|6|X]]", why="It has the same number of neutrons (8) as another nucleus here, but a different number of protons: a different element."),
             o("[[16|8|X]]", why="It has the same number of neutrons (8) as another nucleus here, but a different number of protons: a different element.")],
    feedback="Isotopes have the same atomic number and different mass numbers. Sharing a mass number does not make nuclei isotopes.",
    key_terms=["isotope", "atomic number"])

add(id="S51-14", star=S, spec="P7.3", type="typed", level=1,
    stem="What name is given to the number of protons in a nucleus?",
    answer_hint="Two words",
    accept=["atomic number", "proton number", "atomic no"],
    reject=["mass number", "nucleon number", "neutron number"],
    tests={"right": ["Atomic number", "proton number", "atomic numbr", "the atomic number"], "wrong": ["mass number", "nucleon number", "atomic mass", "neutron number"]},
    feedback="Atomic number (proton number) = number of protons. It decides which element it is.",
    key_terms=["atomic number"])

add(id="S51-15", star=S, spec="P7.3", type="typed", level=1,
    stem="What name is given to the total number of protons and neutrons in a nucleus?",
    answer_hint="Two words",
    accept=["mass number", "nucleon number"],
    reject=["atomic number", "proton number", "atomic mass", "relative atomic mass"],
    tests={"right": ["Mass number", "nucleon number", "mass numbr"], "wrong": ["atomic number", "atomic mass", "proton number", "mass"]},
    feedback="Mass number (nucleon number) is protons + neutrons.",
    key_terms=["mass number", "nucleon"])

add(id="S51-16", star=S, spec="P7.3", type="numeric", level=1,
    stem="A nucleus has {Z} protons and {N} neutrons. What is its mass number?",
    unit={"show": ""},
    variants=[{"Z": z, "N": a - z, "answer": a} for a, z, _, _ in NUC],
    feedback="Mass number = protons + neutrons.",
    tests={"wrong_from": ["Z", "N", "N-Z"]},
    key_terms=["mass number"])

add(id="S51-17", star=S, spec="P7.3", type="typed", level=2,
    stem="Carbon-12 and carbon-14 are isotopes. Which of these does a carbon-14 atom have more of than a carbon-12 atom: protons, neutrons or electrons?",
    answer_hint="One word",
    accept=["neutron", "neutrons", "more neutrons", "2 neutrons", "two neutrons", "2 more neutrons", "two more neutrons",
            "extra neutrons", "2 extra neutrons", "two extra neutrons", "it has more neutrons", "has more neutrons", "it has 2 more neutrons",
            "it has two more neutrons", "carbon 14 has more neutrons", "carbon 14 has 2 more neutrons"],
    reject=["proton", "protons", "electron", "electrons", "nucleons", "nucleon"],
    tests={"right": ["neutrons", "Neutron", "2 more neutrons", "neutrons.", "2 extra neutrons", "two extra neutrons", "extra neutrons",
                     "it has more neutrons", "has more neutrons", "it has 2 more neutrons", "carbon-14 has more neutrons"],
           "wrong": ["protons", "electrons", "nucleons", "mass", "neutrinos"]},
    feedback="Both are carbon, so both have 6 protons. Carbon-14 has 8 neutrons; carbon-12 has 6.",
    key_terms=["isotope", "neutron"], model="neutrons")

PAIRS = [(235, 238, 92, "U"), (12, 14, 6, "C"), (35, 37, 17, "Cl"), (127, 131, 53, "I"), (59, 60, 27, "Co"),
         (39, 40, 19, "K"), (133, 137, 55, "Cs"), (88, 90, 38, "Sr"), (16, 18, 8, "O")]
add(id="S51-18", star=S, spec="P7.3", type="numeric", level=2,
    stem="How many more neutrons does [[{A2}|{Z}|{X}]] have than [[{A1}|{Z}|{X}]]?",
    unit={"show": "more neutrons"},
    variants=[{"A1": a1, "A2": a2, "Z": z, "X": x, "answer": a2 - a1} for a1, a2, z, x in PAIRS],
    feedback="Same element, so same number of protons. The difference in mass number is all neutrons.",
    tests={"wrong_from": ["A2-Z"]},
    key_terms=["isotope", "mass number"])
work("S51-18", "Same element, so same number of protons. The difference in mass number is all neutrons.\n"
     "extra neutrons = {A2} − {A1}\nextra neutrons = {xA}")

add(id="S51-19", star=S, spec="P7.3", type="twotier", level=2,
    stem="Look at [[235|92|X]] and [[238|92|X]]. Each nucleus is shown as X instead of its element symbol.",
    tier1={"q": "Are they the same element?",
           "options": [o("Yes", True), o("No", why="The element depends only on the number of protons.")]},
    tier2={"q": "Why?",
           "options": [o("Their atomic numbers are the same.", True, sup="Yes"),
                       o("Their mass numbers are nearly the same.", why="Mass number does not decide the element. Nuclei with the same mass number can be different elements.", sup="Yes"),
                       o("They have different mass numbers.", why="Isotopes of one element have different mass numbers. Only the number of protons decides the element.", sup="No"),
                       o("Their nuclei have different charges.", why="Both have 92 protons, so both nuclei have the same charge. Only the number of neutrons is different.", sup="No")]},
    feedback="Same atomic number (92) means the same element. Different mass numbers mean different numbers of neutrons. So they are isotopes.",
    key_terms=["isotope", "atomic number"])

# X hides the element (John, 16 Dec), so students must use the numbers, not the symbol.
# Real nuclides only. Each variant: the nucleus asked about, its two isotopes (keys), then four nuclei of OTHER elements
# in fixed roles, so each wrong option's feedback fits every variant (review 2):
#   3: same mass number as the nucleus asked about   4: another element, mass number matches nothing
#   5: same mass number as one of the keys            6: another element (isotope of 3 or 5, so every option has a look-alike)
ISOV = [((14, 6), (12, 6), (13, 6), (14, 7), (16, 8), (13, 7), (17, 8)),            # C-14: C-12, C-13 | N-14, O-16, N-13, O-17
        ((35, 17), (36, 17), (37, 17), (35, 16), (34, 16), (36, 18), (38, 18)),     # Cl-35: Cl-36, Cl-37 | S-35, S-34, Ar-36, Ar-38
        ((56, 26), (54, 26), (57, 26), (56, 25), (55, 25), (57, 27), (59, 27)),     # Fe-56: Fe-54, Fe-57 | Mn-56, Mn-55, Co-57, Co-59
        ((131, 53), (127, 53), (129, 53), (131, 54), (128, 52), (129, 54), (130, 52)),  # I-131: I-127, I-129 | Xe-131, Te-128, Xe-129, Te-130
        ((40, 19), (39, 19), (41, 19), (40, 18), (36, 18), (41, 20), (42, 20)),     # K-40: K-39, K-41 | Ar-40, Ar-36, Ca-41, Ca-42
        ((24, 12), (25, 12), (26, 12), (24, 11), (23, 11), (26, 13), (27, 13))]     # Mg-24: Mg-25, Mg-26 | Na-24, Na-23, Al-26, Al-27
for s0, k1, k2, m3, o4, m5, o6 in ISOV:
    assert k1[1] == k2[1] == s0[1] and m3[0] == s0[0] and m3[1] != s0[1] and m5[0] in (k1[0], k2[0]) and m5[1] != s0[1]
    assert o4[1] != s0[1] and o6[1] != s0[1] and o4[0] not in (s0[0], k1[0], k2[0]) and o6[1] in (m3[1], m5[1], o4[1])
add(id="S51-20", star=S, spec="P7.3", type="multi", pick="all", level=2,
    stem="Every nucleus here is shown as X instead of its element symbol. Which of these nuclei are isotopes of [[{A}|{Z}|X]]? Choose all that apply.",
    not_with=["S51-13"],
    options=[o("[[{A1}|{Z1}|X]]", True), o("[[{A2}|{Z2}|X]]", True),
             o("[[{A3}|{Z3}|X]]", why="It has the same mass number as the nucleus in the question, but a different atomic number, so it is a different element. Isotopes share the atomic number, not the mass number."),
             o("[[{A4}|{Z4}|X]]", why="Its atomic number is not the same as the nucleus in the question. A different number of protons means a different element."),
             o("[[{A5}|{Z5}|X]]", why="It has the same mass number as one of the isotopes here, but its atomic number is different from the nucleus in the question, so it is a different element."),
             o("[[{A6}|{Z6}|X]]", why="Only the atomic number decides the element. This one's atomic number is different from the nucleus in the question.")],
    variants=[dict({"A": s0[0], "Z": s0[1]}, **{k: v for i, (a, z) in enumerate(rest, 1) for k, v in (("A%d" % i, a), ("Z%d" % i, z))})
              for s0, *rest in ISOV],
    feedback="Isotopes have the same atomic number and different mass numbers. The other nuclei here are other elements, even where a mass number matches.",
    key_terms=["isotope", "atomic number", "mass number"])

add(id="S51-21", star=S, spec="P7.3", type="spot", level=2,
    stem="Spot the error. A student explains isotopes.",
    lines=["Isotopes are atoms of the same element.",
           "They have different numbers of electrons.",
           "This gives them different mass numbers."],
    wrong=1,
    carried=[2],  # later lines that are wrong only because of the first mistake
    fix={"q": "What should that line say?",
         "options": [o("They have different numbers of neutrons.", True),
                     o("They have different numbers of protons.", why="Then they would be different elements."),
                     o("They have different numbers of shells.", why="Same element, same number of electrons in a neutral atom, so the same shells."),
                     o("They have different numbers of electrons in the nucleus.", why="Electrons are not in the nucleus, and they are not counted in the mass number.")]},
    feedback="Isotopes differ in neutrons. Electrons are not counted in the mass number, and changing them makes ions, not isotopes.",
    key_terms=["isotope", "neutron"])

add(id="S51-22", star=S, spec="P7.3", type="typed", level=1,
    stem="Atoms of the same element that have different numbers of neutrons are called what?",
    answer_hint="One word",
    accept=["isotopes", "isotope"],
    reject=["ions", "ion", "isomers"],
    not_with=["S51-12"],
    tests={"right": ["Isotopes", "isotope", "isotops", "isoptopes", "isitopes"], "wrong": ["ions", "isomers", "elements", "nuclei", "isotones"], "suggest": {"isotoop": "isotope"}},
    feedback="They are isotopes of that element.",
    key_terms=["isotope"])

# =====================================================================
# S55 Activity and half-life  (P7.11 activity + Bq, P7.12 half-life definition, P7.13 calculations incl. graphs)
# =====================================================================
S = "S55"

add(id="S55-01", star=S, spec="P7.11", type="typed", level=1,
    stem="What is the SI unit of activity? Give its name or symbol.",
    answer_hint="One word",
    accept=["becquerel", "becquerels", "Bq", "kilobecquerel", "kilobecquerels", "kBq", "becquerel Bq", "becquerels Bq", "Bq becquerel"],
    reject=["hertz", "hz", "counts per second", "cps", "gray", "sievert"],
    tests={"right": ["Becquerel", "becquerels", "Bq", "bequerel", "becquerell", "beckerel", "kBq", "kilobecquerels", "becquerel (Bq)", "Becquerels (Bq)"], "wrong": ["counts per second", "Hz", "sievert", "gray"], "suggest": {"bekerel": "becquerel"}},
    feedback="Activity is measured in becquerels (Bq); 1 kBq = 1000 Bq. Counts per second is a count rate from a detector, not activity.",
    key_terms=["activity", "becquerel"])

add(id="S55-02", star=S, spec="P7.11", type="mcq", level=1,
    stem="A source has an activity of 1 Bq. What does this mean?",
    options=[o("One unstable nucleus decays each second.", True),
             o("One unstable nucleus decays each minute.", why="1 Bq is one decay per second, not per minute."),
             o("A detector records one count each second.", why="That is a count rate. A detector only catches some of the radiation, so activity is not the same as count rate."),
             o("A detector records one count each minute.", why="That is a count rate, and per minute, not per second.")],
    feedback="Activity is the number of nuclei that decay each second. 1 Bq = 1 decay per second, on average.",
    key_terms=["activity", "becquerel", "decay"])

add(id="S55-03", star=S, spec="P7.11", type="mcq", level=2,
    stem="Why does the activity of a radioactive source decrease over time?",
    options=[o("There are fewer unstable nuclei left to decay.", True),
             o("Each nucleus decays more slowly as it gets older.", why="However long a nucleus has existed, its chance of decaying in the next second stays the same."),
             o("The radiation loses energy before it reaches the detector.", why="That would affect the count rate, not the activity, and it does not change over time."),
             o("The source cools down, so the nuclei slow down.", why="Temperature does not change radioactive decay."),
             o("The half-life gets shorter.", why="The half-life of an isotope never changes.")],
    feedback="Every decay uses up an unstable nucleus. Fewer left means fewer decays each second.",
    key_terms=["activity", "unstable nucleus"])

add(id="S55-04", star=S, spec="P7.11", type="mcq", level=2,
    stem="A student measures the count rate from a source every minute. The readings vary a little above and below a smooth curve. What is the best explanation?",
    options=[o("Radioactive decay is a random process.", True),
             o("The student made errors reading the counter.", why="Even perfect readings scatter, because decay is random. Blaming human error does not earn the mark."),
             o("The source is getting weaker over time.", why="That explains the curve decreasing, not the readings scattering above and below it."),
             o("The half-life changes from minute to minute.", why="The half-life of an isotope never changes. The number of decays in each minute varies at random."),
             o("The source warms up and cools down.", why="Temperature does not change radioactive decay. The scatter comes from random decay.")],
    feedback="Decay is random, so the number of decays in each interval varies. Background radiation is random too.",
    key_terms=["random", "count rate", "background radiation"])

add(id="S55-05", star=S, spec="P7.11", type="multi", pick="all", level=2,
    stem="Which statements are true as time passes for a radioactive source? Choose all that apply.",
    options=[o("The number of undecayed nuclei decreases.", True),
             o("Its half-life stays the same.", True),
             o("Its mass halves every half-life.", why="The mass hardly changes: each nucleus that decays becomes a daughter nucleus, which is still in the source."),
             o("Its activity stays the same.", why="Fewer undecayed nuclei are left, so the activity falls."),
             o("Its activity falls by the same amount every hour.", why="It falls by the same fraction in each half-life, so the drop decreases over time."),
             o("The number of undecayed nuclei reaches zero after two half-lives.", why="After two half-lives a quarter are left.")],
    feedback="The number of undecayed nuclei and the activity both fall, halving every half-life. The half-life itself never changes.",
    key_terms=["activity", "half-life"])

add(id="S55-06", star=S, spec="P7.11", type="numeric", level=1,
    stem="A source has an activity of {k} kBq. What is its activity in Bq?",
    unit={"show": "Bq"},
    variants=[{"k": k, "answer": round(float(k) * 1000)} for k in ["2", "5", "12", "40", "3.2", "1.5", "0.8", "0.45", "7.25", "0.06", "12.5"]],
    feedback="1 kBq = 1000 Bq, so multiply by 1000.",
    tests={"wrong_from": ["k/1000", "k*100"]},
    key_terms=["becquerel"])

# ---- P7.12
add(id="S55-07", star=S, spec="P7.12", type="mcq", level=1,
    stem="Which is the best definition of half-life?",
    options=[o("The time taken for the activity of a sample to halve", True),
             o("The time taken for the activity of a sample to fall to zero", why="After one half-life, half the activity is left, not none."),
             o("Half the time taken for all the nuclei in a sample to decay", why="No one can predict when the last nucleus will decay. Half-life is the time for half the undecayed nuclei to decay."),
             o("Half the time taken for one nucleus in a sample to decay", why="We cannot predict when one nucleus will decay. Half-life is about a large number of nuclei.")],
    feedback="Half-life: the time for the activity (or the number of undecayed nuclei) to halve.",
    key_terms=["half-life", "activity"])

# Half-life gap (S55-08 here, S55-71 in radioactivity_samples.py): one shared accept/reject behaviour.
# We teach and show the activity; the schemes also credit the number of (undecayed) nuclei or atoms (John, 23 Dec).
HL_ACCEPT = ["activity", "count rate", "radioactivity", "decay rate", "rate of decay", "corrected count rate",
             "number of decays per second", "decays per second", "number of unstable nuclei", "number of undecayed nuclei",
             "number of radioactive nuclei", "number of undecayed atoms", "number of radioactive atoms", "number of unstable atoms",
             "undecayed nuclei", "unstable nuclei", "radioactive nuclei", "undecayed atoms", "unstable atoms", "radioactive atoms",
             "number of parent nuclei", "parent nuclei", "number of parent atoms", "parent atoms",
             "amount of radioactive nuclei", "amount of undecayed nuclei", "amount of unstable nuclei",
             "amount of radioactive atoms", "amount of undecayed atoms", "amount of unstable atoms",
             "number of unstable nucleus", "number of undecayed nucleus", "number of radioactive nucleus",
             "quantity of undecayed nuclei", "quantity of radioactive nuclei", "quantity of unstable nuclei",
             "number of nuclei", "number of atoms"]
HL_REJECT = ["mass", "amount", "substance", "size", "half life", "energy", "radiation", "nuclei", "atoms", "number of decayed nuclei",
             "reactivity", "actively"]
HL_RW = {"mass": "The mass of the sample hardly changes: each nucleus that decays becomes a new nucleus of nearly the same mass. Say the activity.",
         "amount": "Too vague for the mark. Say the activity.",
         "substance": "Too vague for the mark. Say the activity.",
         "size": "Too vague for the mark. Say the activity.",
         "half life": "Half-life is the time itself. Say what halves in that time: the activity.",
         "energy": "Energy isn't what is measured. The activity, the number of decays each second, halves in each half-life.",
         "radiation": "Too vague for the mark. Say the activity: the number of decays each second.",
         "nuclei": "Say what about the nuclei halves: the activity, or the number of nuclei.",
         "atoms": "Say what about the atoms halves: the activity, or the number of atoms.",
         "number of decayed nuclei": "The number of decayed nuclei increases, not decreases. Say the activity.",
         "reactivity": "Reactivity is about chemical reactions. Here it is the activity: the number of decays each second.",
         "actively": "The word needed is the activity: the number of decays each second."}
# any phrasing with these key words (undecayed, unstable or radioactive nuclei or atoms; decays or counts each second)
HL_ACCEPT_IF = [["undecayed", "nuclei"], ["undecayed", "atoms"], ["unstable", "nuclei"], ["unstable", "atoms"],
                ["radioactive", "nuclei"], ["radioactive", "atoms"], ["activity"], ["radioactivity"], ["count", "rate"],
                ["decay", "rate"], ["decays", "second"], ["counts", "second"]]
HL_REJECT_WORDS = ["decayed", "stable", "mass", "energy", "not", "substance", "material", "sample", "particles"]
HL_RIGHT = ["activity", "Activity.", "count rate", "radioactivity", "number of undecayed nuclei", "activty", "number of radioactive nuclei",
            "radioactive atoms", "unstable atoms", "number of parent nuclei", "parent nuclei", "amount of radioactive nuclei",
            "number of unstable nucleus", "amount of undecayed nuclei", "number of nuclei", "number of atoms", "number of decays per second",
            "the number of unstable nuclei left", "rate of decay"]
HL_WRONG = ["mass", "amount", "substance", "radiation", "energy", "time", "nuclei", "number of decayed nuclei", "reactivity",
            "radioactive substance", "radioactive material", "radioactive sample", "radioactive decay", "radioactive", "unstable",
            "number of radioactive particles", "undecayed"]

add(id="S55-08", star=S, spec="P7.12", type="typed", level=2,
    stem="Complete the definition. Half-life is the time taken for the ________ of a sample to halve.",
    answer_hint="One to four words",
    accept=list(HL_ACCEPT), reject=list(HL_REJECT), reject_why=dict(HL_RW),
    accept_if=HL_ACCEPT_IF, reject_words=HL_REJECT_WORDS,
    tests={"right": list(HL_RIGHT), "wrong": list(HL_WRONG)},
    feedback="Half-life is the time taken for the activity of a sample to halve. Avoid 'mass' or 'amount': the mass of a sample hardly changes, and only a few mark schemes accept it.",
    model="activity",
    key_terms=["half-life", "activity", "undecayed nuclei"])

# Numeric, not choice (review 16 Dec): half / same / twice / four times left "the same" as the middle guess.
add(id="S55-09", star=S, spec="P7.12", type="numeric", level=2,
    stem="A sample of a radioactive isotope has a half-life of {T} {u}. A second sample of the same isotope has {m} the mass. What is the half-life of the second sample?",
    unit={"show": "{u}"},
    variants=[{"T": T, "u": u, "m": m, "answer": T} for T, u, m in
              [(8, "hours", "twice"), (6, "minutes", "three times"), (20, "seconds", "half"), (5, "days", "four times"), (12, "hours", "half"), (30, "years", "twice")]],
    feedback="Half-life is fixed for each isotope. More (or less) of it changes the activity, not the half-life.",
    tests={"wrong_from": ["T*2", "T/2", "T*3", "T*4"]},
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
    stem="A sample's activity falls from 600 Bq to 300 Bq in 8 hours. What name is given to this 8-hour time?",
    answer_hint="One word or two",
    accept=["half life", "half-life", "halflife", "the half life"],
    reject=["half time", "decay time", "activity"],
    tests={"right": ["Half-life", "half life", "halflife", "half lfe"], "wrong": ["half time", "decay", "activity", "lifetime"]},
    feedback="Half-life.",
    key_terms=["half-life"], model="half-life")

add(id="S55-12", star=S, spec="P7.12", type="mcq", level=2,
    stem="Technetium-99m has a half-life of 6 hours. Hospitals make it on site or nearby rather than shipping it from a supplier a day away. Why?",
    options=[o("Most of it would decay before it arrived.", True),
             o("It would be too dangerous to transport.", why="Radioactive sources are transported safely every day. The problem is how fast it decays."),
             o("Its half-life would change on the journey.", why="Half-life never changes, wherever the source is."),
             o("It would stop being radioactive on the journey.", why="It never stops all at once. Its activity halves every 6 hours, so too little would be left by the time it arrived.")],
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
for A0, T, u, n in [(800, 10, "min", 2), (1200, 6, "h", 2), (1600, 3, "h", 4), (800, 5, "d", 3), (2400, 8, "d", 2), (6400, 20, "min", 4), (3200, 6, "h", 3),
                    (4800, 12, "y", 2), (9600, 15, "min", 3), (1200, 2, "h", 4), (640, 30, "s", 3), (2000, 4, "d", 2)]:
    v.append({"A0": A0, "T": T, "u": UNITS[u], "t": n * T, "answer": A0 / 2 ** n})
add(id="S55-13", star=S, spec="P7.13", type="numeric", level=1,
    stem="A source has an activity of {A0} Bq. Its half-life is {T} {u}. What is its activity after {t} {u}?",
    unit={"show": "Bq"}, variants=v,
    feedback="Number of half-lives = time ÷ half-life. Then halve the activity that many times.",
    tests={"wrong_from": ["A0/(t/T)", "A0/2"]},
    key_terms=["half-life", "activity"])

v = []
for A0, T, u, n in [(4800, 15, "min", 4), (800, 5, "h", 2), (800, 4, "h", 3), (1200, 10, "min", 2), (6400, 3, "d", 4), (2400, 25, "y", 3), (960, 6, "s", 4),
                    (5000, 7, "d", 2), (3600, 45, "min", 2), (4000, 8, "h", 3)]:
    v.append({"A0": A0, "A1": A0 // 2 ** n, "t": n * T, "u": UNITS[u], "ukey": u, "answer": T})
add(id="S55-14", star=S, spec="P7.13", type="numeric", level=2,
    stem="The activity of a sample falls from {A0} Bq to {A1} Bq in {t} {u}. What is the half-life? Give your answer in {u}, with the unit.",
    unit={"ask": True, "accept_from": "ukey", "accept_map": UNIT_ACCEPT},
    variants=v,
    feedback="Count the halvings to get the number of half-lives, then half-life = time ÷ number of half-lives.",
    tests={"wrong_from": ["t", "A1"]},
    key_terms=["half-life"])

v = []
for T, u, frac, n in [(4, "h", "one-eighth", 3), (20, "s", "one-sixteenth", 4), (10, "min", "one-quarter", 2), (8, "d", "one-eighth", 3), (6, "h", "one-quarter", 2), (5, "min", "one-sixteenth", 4),
                      (30, "y", "one-eighth", 3), (12, "s", "one-quarter", 2), (2, "d", "one-sixteenth", 4)]:
    v.append({"T": T, "u": UNITS[u], "frac": frac, "answer": n * T})
add(id="S55-15", star=S, spec="P7.13", type="numeric", level=2,
    stem="A sample has a half-life of {T} {u}. How long does it take for its activity to fall to {frac} of its starting value?",
    unit={"show": "{u}"}, variants=v,
    feedback="1/2 → 1/4 → 1/8 → 1/16: count the halvings. One-eighth is 3 half-lives, not 8.",
    tests={"wrong_from": ["T*8", "T/8"]},
    key_terms=["half-life"])

v = []
for R0, B, T, n in [(340, 20, 2, 1), (500, 20, 3, 2), (980, 20, 5, 3), (430, 30, 4, 2), (1625, 25, 2, 4), (680, 40, 6, 3)]:
    v.append({"R0": R0, "B": B, "T": T, "t": n * T, "answer": (R0 - B) / 2 ** n + B})
add(id="S55-16", star=S, spec="P7.13", type="numeric", level=3,
    stem="A Geiger-Müller counter near a source reads {R0} counts per minute. The background count rate is {B} counts per minute. The source has a half-life of {T} hours. What will the counter read after {t} hours?",
    unit={"show": "counts per minute"}, variants=v,
    feedback="Take off the background first, halve what is left once for each half-life, then add the background back on: the counter still picks up background.",
    tests={"wrong_from": ["R0/2**(t/T)", "(R0-B)/2**(t/T)"]},
    key_terms=["background radiation", "count rate", "half-life"])
work("S55-16", "Take off the background first, halve what is left once for each half-life, then add the background back on: the counter still picks up background.\n"
     "from the source = {R0} − {B}\nfrom the source = {xC} counts per minute\nnumber of half-lives = {t} ÷ {T}\nnumber of half-lives = {xn}\n"
     "Halve once for each half-life: {chain}.\nreading = {xCn} + {B}\nreading = {xA} counts per minute",
     lambda v: (lambda n: {"xC": wn(v["R0"] - v["B"]), "xn": n, "chain": halving(v["R0"] - v["B"], n, "counts per minute"),
                           "xCn": wn((v["R0"] - v["B"]) / 2 ** n)})(v["t"] // v["T"]))

v = []
for A0, n in [(900, 2), (1600, 3), (4000, 2), (3200, 4), (720, 3)]:
    v.append({"A0": A0, "t": 138 * n, "answer": A0 / 2 ** n})
add(id="S55-17", star=S, spec="P7.13", type="numeric", level=2,
    stem="Polonium-210 has a half-life of 138 days. A sample has an activity of {A0} Bq. What is its activity after {t} days?",
    unit={"show": "Bq"}, variants=v,
    feedback="The 210 in polonium-210 is its mass number. It plays no part in a half-life calculation.",
    tests={"wrong_from": ["A0/2**(t/210)"]},
    key_terms=["half-life", "mass number"])
work("S55-17", "The 210 in polonium-210 is its mass number. It plays no part in a half-life calculation.\n"
     "number of half-lives = {t} ÷ 138\nnumber of half-lives = {xn}\nHalve once for each half-life: {chain}.\nactivity = {xA} Bq",
     lambda v: {"xn": v["t"] // 138, "chain": halving(v["A0"], v["t"] // 138, "Bq")})

v = []
for A0, A1 in [(2000, 500), (800, 200), (1200, 300), (600, 75), (9600, 300), (6400, 400), (3200, 400), (4800, 300), (1600, 100), (2000, 250), (9600, 600)]:
    n = 0; a = A0
    while a > A1:
        a //= 2; n += 1
    v.append({"A0": A0, "A1": A1, "answer": n})
add(id="S55-18", star=S, spec="P7.13", type="numeric", level=1,
    stem="The activity of a source falls from {A0} Bq to {A1} Bq. How many half-lives have passed?",
    unit={"show": "half-lives"}, variants=v,
    feedback="Start at {A0} Bq and keep halving until you reach {A1} Bq. Each halving is one half-life.",
    tests={"wrong_from": ["A0/A1", "A0/A1/2"]},
    key_terms=["half-life"])

v = []
for A0, T, u, tmax in [(800, 20, "min", 100), (1200, 6, "h", 30), (600, 15, "s", 75), (1000, 4, "d", 20), (900, 25, "min", 100)]:
    v.append({"A0": A0, "T": T, "u": UNITS[u], "tmax": tmax, "answer": T})
add(id="S55-19", star=S, spec="P7.13", type="numeric", level=2,
    stem="The graph shows how the activity of a sample changes with time. Use the graph to find the half-life.",
    graph={"kind": "decay", "A0": "{A0}", "T": "{T}", "tmax": "{tmax}", "xlabel": "Time ({u})", "ylabel": "Activity (Bq)"},
    unit={"show": "{u}"}, variants=v,
    tol={"abs_from_tmax": 50},
    feedback="Read the starting activity, halve it, read across to the curve and down to the time axis. Draw your lines on the graph.",
    tests={"wrong_from": ["A0/2", "T*2"]},
    key_terms=["half-life", "graph"])

# ---- Spot the error (fix activities; can also sit in a Star check)
add(id="S55-20", star=S, spec="P7.13", type="spot", level=2,
    stem="Spot the error. A source has an activity of 2400 Bq and a half-life of 5 hours. A student works out its activity after 20 hours.",
    lines=["Number of half-lives = 20 ÷ 5", "= 4", "Activity = 2400 ÷ 4", "= 600 Bq"],
    wrong=2,
    carried=[3],  # later lines that are wrong only because of the first mistake
    fix={"q": "What should that line say?",
         "options": [o("Activity = 2400 ÷ 16 = 150 Bq", True),
                     o("Activity = 2400 ÷ 8 = 300 Bq", why="4 half-lives means halving 4 times: divide by 2⁴, which is 16, not by 2 × 4, which is 8."),
                     o("Activity = 2400 ÷ 20 = 120 Bq", why="Divide by 2 for each half-life, not by the time."),
                     o("Activity = 2400 ÷ 5 = 480 Bq", why="Divide by 2 for each half-life, not by the half-life itself.")]},
    feedback="Halve once for each half-life, so after 4 half-lives divide by 2⁴.\nActivity = 2400 ÷ 2⁴\n= 2400 ÷ 16\n= 150 Bq",
    key_terms=["half-life"])

add(id="S55-21", star=S, spec="P7.13", type="spot", level=2,
    stem="Spot the error. A student uses a graph of activity against time to find a half-life.",
    lines=["At the start, the activity is 800 Bq.", "Half of 800 Bq is 400 Bq.",
           "The graph shows 400 Bq at 15 minutes and 200 Bq at 30 minutes.", "So the half-life is 400 Bq."],
    wrong=3,
    fix={"q": "What should that line say?",
         "options": [o("So the half-life is 15 minutes.", True),
                     o("So the half-life is 7.5 minutes.", why="15 minutes is the time to halve once. Do not halve it again."),
                     o("So the half-life is 400 minutes.", why="400 is the activity, read from the other axis."),
                     o("So the half-life is 30 minutes.", why="By 30 minutes the activity has halved twice (800 to 200). One half-life is the time to halve once: 15 minutes.")]},
    feedback="Half-life is a time. Read it off the time axis, not the activity axis.",
    key_terms=["half-life"])

add(id="S55-22", star=S, spec="P7.13", type="spot", level=3,
    stem="Spot the error. A student reads two points from a decay graph.",
    lines=["At 10 minutes, the activity is 600 Bq.", "At 40 minutes, the activity is 300 Bq.",
           "The activity has halved.", "So the half-life is 40 minutes."],
    wrong=3,
    fix={"q": "What should that line say?",
         "options": [o("So the half-life is 30 minutes.", True),
                     o("So the half-life is 15 minutes.", why="The activity halved once between the two readings, so the whole 30 minutes is one half-life. Don't halve it again."),
                     o("So the half-life is 20 minutes.", why="40 ÷ 2 halves the end time. Take the start time away instead: 40 − 10 = 30."),
                     o("So the half-life is 25 minutes.", why="25 minutes is halfway between the two times. The half-life is the time between them: 40 − 10 = 30.")]},
    feedback="If you start reading partway along, subtract the start time: 40 − 10 = 30 minutes.",
    key_terms=["half-life", "graph"])

# fix only (review 2): S55-16 tests the same background-then-halve skill in the Star check.
add(id="S55-23", star=S, spec="P7.13", type="spot", level=3, use=["fix"],
    stem="Spot the error. A counter reads 460 counts per minute near a source. The background count rate is 30 counts per minute. The half-life is 2 hours. A student predicts the reading after 2 hours.",
    lines=["One half-life passes in 2 hours.", "Reading after 2 hours = 460 ÷ 2", "= 230 counts per minute"],
    wrong=1,
    carried=[2],  # later lines that are wrong only because of the first mistake
    fix={"q": "What should that line say?",
         "options": [o("Reading after 2 hours = ((460 − 30) ÷ 2) + 30", True),
                     o("Reading after 2 hours = (460 ÷ 2) − 30 + 30", why="Taking 30 off and adding it straight back changes nothing: this still halves the background. Take the 30 off before halving, then add it back."),
                     o("Reading after 2 hours = (460 − 30) ÷ 2", why="That is the source's part only (215). The counter still picks up the background, so add the 30 back on."),
                     o("Reading after 2 hours = (460 ÷ 2) − 30", why="That halves the background as well, then takes it off. Take the 30 off before halving, then add it back: ((460 − 30) ÷ 2) + 30 = 245.")]},
    feedback="Only the source's part halves. The average background stays the same.",
    key_terms=["background radiation", "count rate"])

add(id="S55-24", star=S, spec="P7.12", type="spot", level=2,
    stem="Spot the error. A student explains half-life.",
    lines=["After one half-life, half of the unstable nuclei have decayed.",
           "After two half-lives, the other half have decayed too.",
           "So the activity has decreased."],
    wrong=1,
    fix={"q": "What should that line say?",
         "options": [o("After two half-lives, a quarter of them are left.", True),
                     o("After two half-lives, none of them are left.", why="Each half-life halves what is left: after two, a quarter remain."),
                     o("After two half-lives, three-quarters of them are left.", why="Three-quarters have decayed. Halve, then halve again: 1/2 × 1/2 = 1/4 are left."),
                     o("After two half-lives, an eighth of them are left.", why="An eighth is left after three half-lives, not two.")]},
    feedback="Each half-life halves what is left, on average: 1 → 1/2 → 1/4 → 1/8.",
    key_terms=["half-life", "undecayed nuclei"])


exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "radioactivity_rest.py"), encoding="utf-8").read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "radioactivity_more.py"), encoding="utf-8").read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "radioactivity_more2.py"), encoding="utf-8").read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "radioactivity_spot.py"), encoding="utf-8").read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "radioactivity_samples.py"), encoding="utf-8").read())
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "radioactivity_kinds.py"), encoding="utf-8").read())

# Items whose text shows another's answer (outside review, 22 Dec): never in one check. Both directions are checked by the engine.
EXTRA_NOT_WITH = {
    "S52-36": ["S52-11"], "S52-13": ["S52-11"],      # "helium nuclei" in options or lines
    "S52-06": ["S52-30"],                            # "a fast electron"
    "S52-07": ["S52-12"], "S52-38": ["S52-12"],      # "electromagnetic waves"
    "S52-08": ["S52-29", "S52-31"],                  # paper stops alpha; thick lead reduces gamma
    "S52-21": ["S52-14"],                            # "a strong ioniser loses its energy quickly"
    "S53-01": ["S53-18"], "S53-02": ["S53-05"],      # one stem prints the other's answer (alpha -4/-2; beta +1)
    "S53-03": ["S53-07", "S53-19"],                  # gamma changes neither number
    "S53-08a": ["S53-12", "S53-24"],                 # alpha equations worked in the stem
    "S54-01": ["S54-02", "S54-23"], "S54-18": ["S54-03", "S54-23"],   # GM tube named; count rate; film darkens
    "S54-05": ["S54-09", "S54-28"], "S54-25": ["S54-09", "S54-28"],   # radon from rocks shown
    "S54-11": ["S54-27"],                            # radon is the largest part
    "S56-08": ["S56-11", "S56-36"],                  # the two definitions are printed as options
    "S56-50": ["S56-49"], "S56-41": ["S56-49"],      # "cancer" shown
    "S56-13": ["S56-43"],                            # deep underground shown
    "S57-33": ["S57-10"], "S57-26": ["S57-03"], "S57-38": ["S57-07"],   # near-duplicates
    "S57-15": ["S57-36"], "S57-13": ["S57-27"],      # one shows the other's answer
    "S56-85": ["S56-01"], "S56-86": ["S56-01", "S56-61"],   # tracer: gamma, half-life of hours
    "S56-87": ["S56-16", "S56-32", "S56-73"],        # irradiated fruit keeps longer, never radioactive
}
# Key-word marking added after the outside review (any named cancer counts)
EXTRA_FIELDS = {
    "S56-49": {"accept_if": [["cancer"], ["cancers"], ["leukaemia"], ["leukemia"], ["tumour"], ["tumor"]], "reject_words": ["not"]},
}
for it in items:
    it.update(EXTRA_FIELDS.get(it["id"], {}))
# S56-89 asks for the word "tracer": never in one check with a question whose text shows it.
_tr = next(i for i in items if i["id"] == "S56-89")
_tr["not_with"] = sorted(set(_tr.get("not_with", []) + [i["id"].rstrip("abc") for i in items
                     if i["id"] != "S56-89" and "check" in i.get("use", []) and "tracer" in json.dumps(i).lower()]))
for it in items:
    if it["id"] in EXTRA_NOT_WITH:
        it["not_with"] = sorted(set(it.get("not_with", []) + EXTRA_NOT_WITH[it["id"]]))

# Feedback for specific wrong typed answers (John, 16 Dec: say why a listed wrong answer is wrong)
REJECT_WHY = {
    "S51-05": {"proton": "Protons are in the nucleus, but they are positive.", "electron": "Electrons are negative, and they are outside the nucleus."},
    "S51-11": {"nucleus": "The nucleus is the centre of the atom. Electrons are in shells around it.",
               "space": "True, the atom is mostly empty space, but name where the electrons are: in shells.",
               "empty space": "True, the atom is mostly empty space, but name where the electrons are: in shells."},
    "S51-14": {"mass number": "Mass number counts protons and neutrons together.", "nucleon number": "Nucleon number counts protons and neutrons together.",
               "neutron number": "The number of protons is what we want here: the atomic number."},
    "S51-15": {"atomic number": "Atomic number counts only the protons.", "proton number": "Proton number counts only the protons.",
               "atomic mass": "For one nucleus, use mass number (protons + neutrons)."},
    "S51-17": {"protons": "Both are carbon, so both have 6 protons.", "electrons": "Neutral atoms of both have 6 electrons. The difference is in the nucleus.",
               "nucleons": "True, but choose from protons, neutrons or electrons: the 2 extra nucleons are neutrons.",
               "nucleon": "True, but choose from protons, neutrons or electrons: the 2 extra nucleons are neutrons."},
    "S51-22": {"ions": "An ion is an atom that has gained or lost electrons. Isotopes differ in neutrons.", "isomers": "Isomers are something else. Atoms of one element with different numbers of neutrons are isotopes."},
    "S55-01": {"counts per second": "Counts per second is a count rate from a detector. Activity is decays per second, in becquerels.",
               "hertz": "Hertz is the unit of frequency.", "sievert": "The sievert measures radiation dose, not activity.", "gray": "The gray measures absorbed dose, not activity."},
    "S55-11": {"half time": "The name is half-life."},
}
for it in items:
    if it["id"] in REJECT_WHY:
        for k in REJECT_WHY[it["id"]]:
            assert k in it["reject"], (it["id"], k)
        it["reject_why"] = {**REJECT_WHY[it["id"]], **it.get("reject_why", {})}   # an item's own reject_why wins

# ---------------------------------------------------------------------
# Easier and harder versions of the templated questions (John, 16 Dec: separate questions, one level each)
nb = lambda n: 0 if n <= 40 else 1 if n < 100 else 2          # mass number bands
split("S51-03", lambda v: nb(v["A"]))
split("S51-08", lambda v: 0 if v["Z"] <= 11 else 1 if v["Z"] <= 26 else 2)
split("S51-16", lambda v: nb(v["answer"]))
split("S55-06", lambda v: 0 if "." not in v["k"] else 1 if len(v["k"].split(".")[1]) == 1 and v["k"] != "12.5" else 2,
      notes=("whole numbers", "one decimal place", "awkward decimals"))
hl = ("2 half-lives", "3 half-lives", "4 or more half-lives")
split("S55-13", lambda v: v["t"] // v["T"] - 2, notes=hl)
split("S55-14", lambda v: {4: 0, 8: 1, 16: 2}[v["A0"] // v["A1"]], notes=hl)
split("S55-15", lambda v: ["one-quarter", "one-eighth", "one-sixteenth"].index(v["frac"]), notes=("one-quarter", "one-eighth", "one-sixteenth"))
split("S55-18", lambda v: min(v["answer"] - 2, 2), notes=hl)

# Per-version fixes after the split (review 16 Dec)
byid = {it["id"]: it for it in items}
# S55-06c: the harder version goes the other way, Bq to kBq (dividing gives the awkward decimals).
c = byid["S55-06c"]
c.update(band="Bq to kBq", stem="A source has an activity of {b} Bq. What is its activity in kBq?", unit={"show": "kBq"},
         variants=[{"b": round(float(vv["k"]) * 1000), "answer": float(vv["k"])} for vv in c["variants"]],
         feedback="1 kBq = 1000 Bq, so divide by 1000.", tests={"wrong_from": ["b*1000", "b/100"]})
# S55-15: feedback and common errors that fit each fraction
for sfx, n, d in (("a", 2, 4), ("b", 3, 8), ("c", 4, 16)):
    it = byid["S55-15" + sfx]
    steps = " → ".join(["1"] + ["1/%d" % 2 ** k for k in range(1, n + 1)])
    it["feedback"] = "Count the halvings: %s. So 1/%d takes %d half-lives, not %d.\ntime = %d × {T}\ntime = {xA} {u}" % (steps, d, n, d, n)
    it["tests"] = {"wrong_from": ["T*%d" % d, "T/%d" % d]}
    for vv in it["variants"]:
        vv["xA"] = wn(vv["answer"])

# Worked working for the split items (the numbers come from each variant)
work("S51-03", "The number of neutrons is the mass number minus the atomic number.\nneutrons = {A} − {Z}\nneutrons = {xA}")
work("S51-16", "Mass number = protons + neutrons.\nmass number = {Z} + {N}\nmass number = {xA}")
work("S55-06", {"a": "1 kBq = 1000 Bq, so multiply by 1000.\nactivity = {k} × 1000\nactivity = {xA} Bq",
                "b": "1 kBq = 1000 Bq, so multiply by 1000.\nactivity = {k} × 1000\nactivity = {xA} Bq",
                "c": "1 kBq = 1000 Bq, so divide by 1000.\nactivity = {xb} ÷ 1000\nactivity = {xA} kBq"},
     lambda v: {"xb": wn(v["b"])} if "b" in v else {})
work("S55-13", "Find the number of half-lives, then halve the activity that many times.\n"
     "number of half-lives = {t} ÷ {T}\nnumber of half-lives = {xn}\nHalve once for each half-life: {chain}.\nactivity = {xA} Bq",
     lambda v: {"xn": v["t"] // v["T"], "chain": halving(v["A0"], v["t"] // v["T"], "Bq")})
work("S55-14", "Count the halvings: {chain} is {xn} halvings, so {xn} half-lives in {t} {u}.\n"
     "half-life = {t} ÷ {xn}\nhalf-life = {xA} {u}",
     lambda v: (lambda n: {"xn": n, "chain": halving(v["A0"], n, "Bq")})(v["t"] // v["answer"]))
work("S55-18", "Start at {A0} Bq and keep halving until you reach {A1} Bq. Each halving is one half-life.\n"
     "Halve: {chain}.\nnumber of half-lives = {xA}",
     lambda v: {"chain": halving(v["A0"], v["answer"], "Bq")})

# ---------------------------------------------------------------------
# Small sanity checks
for it in items:
    if it["type"] in ("mcq", "multi"):
        n_ok = sum(1 for x in it["options"] if x["ok"])
        assert n_ok == it.get("pick", 1) or it.get("pick") == "all", it["id"]
        for x in it["options"]:
            assert x["ok"] or x["why"], (it["id"], x["t"])
    if it["type"] == "twotier":
        for tier in ("tier1", "tier2"):
            assert sum(1 for x in it[tier]["options"] if x["ok"]) == 1, it["id"]
        # Part 2 must not give part 1 away (John, 16 Dec): reasons point to different part-1 answers,
        # and no more than half point to the right one. Part 2 is shown only after part 1 is locked.
        sups = [x.get("sup") for x in it["tier2"]["options"]]
        key1 = next(x["t"] for x in it["tier1"]["options"] if x["ok"])
        assert all(sups), (it["id"], "every reason needs sup")
        assert sups.count(key1) * 2 <= len(sups), (it["id"], "most reasons point to the right part-1 answer")
        assert len(set(sups)) >= 2, (it["id"], "all reasons point the same way")
    if it["type"] == "columns":
        for col in it["columns"]:
            assert sum(1 for x in col["options"] if x["ok"]) == 1, it["id"]
    if it["type"] == "spot":
        assert sum(1 for x in it["fix"]["options"] if x["ok"]) == 1, it["id"]
        assert 0 <= it["wrong"] < len(it["lines"])
        assert all(c > it["wrong"] for c in it.get("carried", [])), it["id"]   # the marked line is the FIRST mistake
        keep = it.pop("keep_values", False)   # set when no later line holds this line's value (e.g. S57-62's total)
        if it.get("carried") and not keep:
            # The next line already holds "= answer", so a correction replaces only this line: drop its final "= value".
            for x in it["fix"]["options"]:
                if x["t"].count("=") >= 2:
                    x["t"] = x["t"].rsplit(" = ", 1)[0]
    if it["type"] == "numeric":
        for vv in it["variants"]:
            a = vv["answer"]
            if isinstance(a, float) and a.is_integer():
                vv["answer"] = int(a)

# Typed-answer fixes from the fresh blind check (29 Dec): last, so they see every other change.
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "radioactivity_typed_fixes.py"), encoding="utf-8").read())

# S54 (Detection and background radiation) joined S52 (John, 23 Dec). Its questions keep their S54- ids, because students' saved results use them.
for it in items:
    if it["star"] == "S54":
        it["star"] = "S52"
items.sort(key=lambda i: (i["star"], int(i["spec"].split(".")[1]), i["id"]))
ids = [i["id"] for i in items]
assert len(ids) == len(set(ids))

STARS = {
    "S51": {"name": "Atoms and isotopes", "spec": ["P7.2", "P7.3"]},
    "S52": {"name": "Alpha, beta, gamma and detection", "spec": ["P7.4", "P7.5", "P7.6", "P7.9", "P7.10"]},
    "S53": {"name": "Nuclear equations", "spec": ["P7.7", "P7.8"]},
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
        "typed": "case, spaces, punctuation and 'the/a/an' ignored; 1 letter slip allowed in words of 4-7 letters, 2 in 8+; reject list checked first; a spelling that sounds like an accepted answer (and not like a rejected or other physics word) prompts 'Did you mean ...?', and Yes marks it right",
        "mcq": "options shuffled each time; 'choose two' needs exactly both; two-tier and two-column items need every part right",
        "nuclide": "student types the top and bottom numbers of the symbol; both must be exact"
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
