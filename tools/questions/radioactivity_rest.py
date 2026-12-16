# Radioactivity stars S52-S54 and S56-S59. Run by build_radioactivity.py (shares its add(), o() and split()).
# Original questions; misconceptions from the private exam analysis. Rules: data/questions/README.md.

def mcq(id, spec, level, stem, options, fb, kt, **k):
    add(id=id, star=id[:3], spec=spec, type="mcq", level=level, stem=stem, options=options, feedback=fb, key_terms=kt, **k)

def multi(id, spec, level, stem, options, fb, kt, pick="all"):
    add(id=id, star=id[:3], spec=spec, type="multi", pick=pick, level=level, stem=stem, options=options, feedback=fb, key_terms=kt)

def cols(id, spec, level, stem, columns, fb, kt):
    add(id=id, star=id[:3], spec=spec, type="columns", level=level, stem=stem,
        columns=[{"q": q, "options": opts} for q, opts in columns], feedback=fb, key_terms=kt)

def typed(id, spec, level, stem, hint, accept, reject, right, wrong, fb, kt, rw=None, suggest=None):
    t = {"right": right, "wrong": wrong}
    if suggest:
        t["suggest"] = suggest
    d = dict(id=id, star=id[:3], spec=spec, type="typed", level=level, stem=stem, answer_hint=hint, accept=accept,
             reject=reject, tests=t, feedback=fb, key_terms=kt)
    if rw:
        d["reject_why"] = rw
    add(**d)

def twotier(id, spec, level, stem, q1, opts1, q2, opts2, fb, kt):
    add(id=id, star=id[:3], spec=spec, type="twotier", level=level, stem=stem,
        tier1={"q": q1, "options": opts1}, tier2={"q": q2, "options": opts2}, feedback=fb, key_terms=kt)

def spot(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None):
    d = dict(id=id, star=id[:3], spec=spec, type="spot", level=level, stem="Spot the error. " + stem, lines=lines, wrong=wrong,
             fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    add(**d)

def numeric(id, spec, level, stem, unit, variants, fb, kt, wrong_from=(), **k):
    add(id=id, star=id[:3], spec=spec, type="numeric", level=level, stem=stem, unit={"show": unit}, variants=variants,
        feedback=fb, key_terms=kt, tests={"wrong_from": list(wrong_from)}, **k)

# =====================================================================
# S52 Alpha, beta and gamma (P7.4 random decay + ionising, P7.5 nature/penetration/ionisation, P7.6 practical)
# =====================================================================
mcq("S52-01", "P7.4", 1, "Which statement describes radioactive decay?",
    [o("Unstable nuclei give out radiation at random times.", True),
     o("Unstable nuclei give out radiation at regular times.", why="Decay is random: you cannot predict when a nucleus will decay."),
     o("Electron shells give out radiation at random times.", why="Alpha, beta and gamma come from the nucleus, not the electron shells."),
     o("Electron shells give out radiation at regular times.", why="The radiation comes from the nucleus, and decay is random.")],
    "Radioactive decay: unstable nuclei emit radiation at random. We can't say when any one nucleus will decay.", ["random", "unstable nucleus"])

mcq("S52-02", "P7.4", 1, "Alpha, beta and gamma are ionising radiations. What does ionising mean?",
    [o("It knocks electrons out of atoms, forming ions.", True),
     o("It splits nuclei into two smaller nuclei.", why="That is fission. Ionising radiation knocks electrons out of atoms."),
     o("It makes stable nuclei become radioactive.", why="Alpha, beta and gamma don't make things radioactive. They knock electrons out of atoms."),
     o("It adds neutrons to nuclei, forming isotopes.", why="The nucleus is not changed. Electrons are knocked out.")],
    "Ionising radiation knocks electrons out of atoms, turning them into ions.", ["ionising", "ion", "electron"])

multi("S52-03", "P7.4", 1, "Which of these can be emitted by an unstable nucleus in radioactive decay? Choose all that apply.",
      [o("Alpha particles", True), o("Beta particles", True), o("Gamma rays", True),
       o("Microwaves", why="Microwaves are not produced by radioactive decay."),
       o("Visible light", why="Visible light is not one of the radiations from decay."),
       o("Electrons from the outer shell", why="A beta particle is an electron made in the nucleus, not one from the outer shell.")],
      "Unstable nuclei can emit alpha particles, beta particles and gamma rays (and neutrons).", ["alpha", "beta", "gamma"])

twotier("S52-04", "P7.4", 3, "A nucleus of an unstable isotope has existed for 1000 years without decaying. A nucleus of the same isotope was made yesterday.",
        "Compared with the new nucleus, how likely is the old one to decay in the next second?",
        [o("The same", True), o("More likely", why="Nuclei don't age. Each one has the same chance every second."),
         o("Less likely", why="Surviving a long time doesn't make a nucleus more stable.")],
        "Why?",
        [o("Each nucleus has the same chance of decaying each second.", True, sup="The same"),
         o("Older nuclei are closer to the end of their life.", why="Nuclei don't wear out. The chance stays the same.", sup="More likely"),
         o("It has waited a long time, so it is due to decay soon.", why="Decay isn't 'due'. Each second is a fresh chance.", sup="More likely"),
         o("It has shown it is stable by lasting so long.", why="It is still unstable. It has just not decayed yet, by chance.", sup="Less likely")],
        "Decay is random. A nucleus has the same chance of decaying each second however long it has existed.", ["random", "unstable nucleus"])

cols("S52-05", "P7.5", 1, "Describe an alpha particle. Choose one answer in each column.",
     [("What it is", [o("2 protons and 2 neutrons", True), o("A fast electron", why="That is a beta particle."),
                      o("An electromagnetic wave", why="That is gamma radiation."),
                      o("A helium atom", why="It is a helium nucleus: it has no electrons.")]),
      ("Its charge", [o("+2", True), o("−1", why="−1 is the charge of a beta particle."), o("0", why="Gamma has no charge. Alpha has 2 protons."),
                      o("+1", why="It has 2 protons, so +2.")])],
     "An alpha particle is 2 protons + 2 neutrons (a helium nucleus), charge +2.", ["alpha particle", "helium nucleus"])

cols("S52-06", "P7.5", 1, "Describe a beta particle. Choose one answer in each column.",
     [("What it is", [o("A fast electron from the nucleus", True), o("2 protons and 2 neutrons", why="That is an alpha particle."),
                      o("An electromagnetic wave", why="That is gamma radiation."), o("An electron from the outer shell", why="It is an electron, but it is made in the nucleus, not taken from a shell.")]),
      ("Its charge", [o("−1", True), o("+2", why="+2 is the charge of an alpha particle."), o("0", why="Gamma has no charge. A beta particle is an electron."),
                      o("+1", why="A beta particle is an electron, so −1.")])],
     "A beta particle is a fast electron emitted from the nucleus, charge −1.", ["beta particle", "electron"])

cols("S52-07", "P7.5", 1, "Describe gamma radiation. Choose one answer in each column.",
     [("What it is", [o("An electromagnetic wave", True), o("A fast electron from the nucleus", why="That is a beta particle."),
                      o("2 protons and 2 neutrons", why="That is an alpha particle."), o("A fast neutron", why="Gamma is a wave, not a particle with mass.")]),
      ("Its charge", [o("0", True), o("−1", why="Gamma has no charge."), o("+2", why="Gamma has no charge."), o("+1", why="Gamma has no charge.")])],
     "Gamma is a high-frequency electromagnetic wave. It has no mass and no charge.", ["gamma", "electromagnetic wave"])

cols("S52-08", "P7.5", 1, "What absorbs each type of radiation? Choose one answer in each column.",
     [("Alpha is stopped by", [o("A sheet of paper", True), o("A few mm of aluminium", why="Alpha is stopped long before that, by paper or a few cm of air."),
                               o("Several cm of lead", why="Alpha is the least penetrating. Paper stops it.")]),
      ("Beta is stopped by", [o("A few mm of aluminium", True), o("A sheet of paper", why="Beta passes through paper."),
                              o("Several cm of lead", why="A few mm of aluminium is enough for beta.")]),
      ("Gamma is reduced by", [o("Several cm of lead", True), o("A sheet of paper", why="Gamma passes straight through paper."),
                               o("A few mm of aluminium", why="Gamma passes through aluminium. Thick lead or concrete reduces it.")])],
     "Paper stops alpha. A few mm of aluminium stops beta. Thick lead or concrete reduces gamma.", ["penetrating", "absorb"])

cols("S52-09", "P7.5", 2, "How strongly does each type of radiation ionise? Choose one answer in each column.",
     [("Alpha", [o("Strongly", True), o("Moderately", why="Alpha is the most strongly ionising."), o("Weakly", why="Alpha is the most strongly ionising.")]),
      ("Beta", [o("Moderately", True), o("Strongly", why="Alpha is more ionising than beta."), o("Weakly", why="Gamma is less ionising than beta.")]),
      ("Gamma", [o("Weakly", True), o("Strongly", why="Gamma is the least ionising."), o("Moderately", why="Gamma is the least ionising.")])],
     "The more strongly a radiation ionises, the less penetrating it is: alpha most ionising, gamma least.", ["ionising"])

mcq("S52-10", "P7.5", 3,
    "A detector near a source reads: no absorber 240, paper 238, 5 mm aluminium 30, 2 cm lead 28 counts per minute. Background is 28 counts per minute. What does the source emit?",
    [o("Beta only", True),
     o("Alpha only", why="Paper made almost no difference, so there is no alpha."),
     o("Gamma only", why="With aluminium the count fell to about background, so there is no gamma."),
     o("Alpha and gamma", why="Paper changed nothing (no alpha) and aluminium brought the count to background (no gamma)."),
     o("Beta and gamma", why="The aluminium count (30) is background (28) within random variation, so there is no gamma.")],
    "Work through each absorber: paper made no difference (no alpha); aluminium stopped almost everything (beta); what got through was just background (no gamma).",
    ["penetrating", "background radiation"])

typed("S52-11", "P7.5", 1, "An alpha particle is the same as the nucleus of which element?", "One word",
      ["helium", "he", "helium nucleus", "a helium nucleus"], ["hydrogen", "helium atom", "lithium"],
      ["Helium", "helium nucleus", "helim", "heluim"], ["hydrogen", "helium atom", "uranium", "carbon"],
      "An alpha particle is a helium nucleus: 2 protons and 2 neutrons, with no electrons.", ["alpha particle", "helium nucleus"],
      rw={"helium atom": "Close, but an atom has electrons. An alpha particle is a helium nucleus.", "hydrogen": "A hydrogen nucleus is one proton. Alpha has 2 protons and 2 neutrons."})

typed("S52-12", "P7.5", 1, "Which of alpha, beta and gamma is an electromagnetic wave?", "One word",
      ["gamma", "gamma rays", "gamma ray", "gamma radiation", "γ"], ["alpha", "beta"],
      ["Gamma", "gamma rays", "gama", "gamma radiation"], ["alpha", "beta", "x-ray", "light"],
      "Gamma rays are high-frequency electromagnetic waves.", ["gamma", "electromagnetic wave"],
      rw={"alpha": "Alpha is a particle (2 protons and 2 neutrons).", "beta": "Beta is a particle (a fast electron)."})

spot("S52-13", "P7.5", 2, "A student describes alpha particles.",
     ["Alpha particles are helium atoms.", "They have a charge of +2.", "They are strongly ionising.", "So they are stopped by a sheet of paper."], 0,
     [o("Alpha particles are helium nuclei.", True), o("Alpha particles are hydrogen nuclei.", why="Alpha has 2 protons, like helium."),
      o("Alpha particles are fast electrons.", why="That is beta."), o("Alpha particles are lithium nuclei.", why="Alpha has 2 protons, so it is helium.")],
     "Alpha particles are helium NUCLEI: no electrons. 'Helium atom' doesn't get the mark.", ["alpha particle", "helium nucleus"])

mcq("S52-14", "P7.5", 2, "Alpha particles travel only a few centimetres in air. Why?",
    [o("They ionise strongly, so they lose energy quickly.", True),
     o("They are large, so they bounce off air molecules.", why="Alpha is stopped because it ionises strongly and loses energy, not by bouncing."),
     o("They are uncharged, so air molecules absorb them.", why="Alpha is charged (+2). That's why it ionises so strongly."),
     o("They are waves, so they spread out in the air.", why="Alpha is a particle, not a wave.")],
    "Alpha ionises strongly: it gives up energy in every collision, so it is stopped quickly.", ["ionising", "penetrating"])

mcq("S52-15", "P7.6", 1, "In the penetration practical, why is the count rate measured with no source present first?",
    [o("To find the background count, so it can be subtracted", True),
     o("To warm up the Geiger-Müller tube, so it reads correctly", why="The reading with no source is the background count."),
     o("To find the half-life, so the source can be named", why="Half-life is not measured in this practical."),
     o("To check the absorbers, so the test is fair", why="No absorber or source is used for this reading: it is background.")],
    "Measure background first, with the source far away, then subtract it from every reading.", ["background radiation", "count rate"])

numeric("S52-16", "P7.6", 1, "With a sheet of {mat} between a source and the detector, the count rate is {R} counts per minute. Background is {B} counts per minute. What is the corrected count rate?",
        "counts per minute",
        [{"mat": m, "R": r, "B": b, "answer": r - b} for m, r, b in [("paper", 180, 20), ("aluminium", 95, 25), ("paper", 312, 18), ("lead", 41, 23), ("aluminium", 260, 30), ("paper", 150, 22)]],
        "Corrected count rate = reading − background.", ["background radiation", "count rate"], wrong_from=["R+B", "B-R"])

cols("S52-17", "P7.6", 2, "A student puts different absorbers between a source and a detector and records the count rate each time. Choose one answer in each column.",
     [("Independent variable", [o("Absorber material", True), o("Count rate", why="The count rate is measured: it is the dependent variable."),
                                o("Distance from source to detector", why="Distance is kept the same: it is a control variable.")]),
      ("Dependent variable", [o("Count rate", True), o("Absorber material", why="The absorber is what the student changes."),
                              o("Distance from source to detector", why="Distance is kept the same.")]),
      ("Control variable", [o("Distance from source to detector", True), o("Count rate", why="The count rate is what is measured."),
                            o("Absorber material", why="The absorber is what is changed.")])],
     "Change the absorber (independent), measure the count rate (dependent), keep the distance and the absorber thickness the same (control).",
     ["independent variable", "dependent variable", "control variable"])

mcq("S52-18", "P7.6", 1, "Which is a sensible way to handle a radioactive source in the practical?",
    [o("Hold it with tongs, away from your body.", True),
     o("Hold it in gloved hands, close to your body.", why="Gloves don't stop gamma or beta. Use tongs and keep it at a distance."),
     o("Wear a lab coat, then hold it by hand.", why="A lab coat doesn't block the radiation. Use tongs."),
     o("Keep it in your pocket between readings.", why="Keep it in its lead-lined box, away from people, between readings.")],
    "Tongs, distance and short handling time keep the dose low. Return the source to its box straight away.", ["safety", "distance"])

spot("S52-19", "P7.6", 2, "A student interprets their results.",
     ["With no absorber: 180 counts per minute.", "With paper: 178 counts per minute.",
      "Paper made no difference, so the source emits alpha."], 2,
     [o("Paper made no difference, so the source does not emit alpha.", True),
      o("Paper made no difference, so the source emits only alpha.", why="Paper stops alpha: no change means there was no alpha."),
      o("Paper made no difference, so the paper was too thin.", why="Any sheet of paper stops alpha. No change means no alpha."),
      o("Paper made no difference, so the source emits alpha and beta.", why="Paper stops alpha, so no change means no alpha.")],
     "Paper stops alpha. If adding paper doesn't lower the count, there was no alpha.", ["penetrating", "alpha"])

mcq("S52-20", "P7.5", 2, "Which list puts the radiations in order from most to least penetrating?",
    [o("Gamma, beta, alpha", True), o("Alpha, beta, gamma", why="That is the order of ionising power. Penetration is the reverse."),
     o("Beta, gamma, alpha", why="Gamma penetrates further than beta."), o("Gamma, alpha, beta", why="Alpha is the least penetrating.")],
    "Most penetrating: gamma, then beta, then alpha. Ionising power runs the opposite way.", ["penetrating"])

twotier("S52-21", "P7.5", 2, "Beta particles are more penetrating than alpha particles.",
        "Which ionises more strongly?",
        [o("Alpha", True), o("Beta", why="Alpha ionises more strongly; that's why it is stopped so quickly.")],
        "Why?",
        [o("A strong ioniser loses its energy quickly, so it doesn't get far.", True, sup="Alpha"),
         o("Alpha has a bigger charge and mass, so it hits more atoms.", why="Partly true, but the link to penetration is the point: strong ionisers stop quickly.", sup="Alpha"),
         o("The more penetrating radiation must ionise more on its way through.", why="It's the other way round: weak ionisers keep their energy and go further.", sup="Beta"),
         o("Beta is faster, so it knocks off more electrons.", why="Speed alone doesn't make it ionise more. Alpha ionises far more strongly.", sup="Beta")],
        "Strong ionisers lose energy fast, so they don't penetrate far. Alpha: most ionising, least penetrating.", ["ionising", "penetrating"])

# =====================================================================
# S53 Nuclear equations (P7.7 effect of each decay, P7.8 balancing)
# =====================================================================
cols("S53-01", "P7.7", 1, "How does alpha decay change a nucleus? Choose one answer in each column.",
     [("Mass number", [o("Goes down by 4", True), o("Goes down by 2", why="An alpha particle has 4 nucleons."), o("Goes up by 1", why="A nucleus loses particles in alpha decay."), o("Stays the same", why="It loses 4 nucleons.")]),
      ("Atomic number", [o("Goes down by 2", True), o("Goes down by 4", why="Alpha has 2 protons, so the atomic number falls by 2."), o("Goes up by 1", why="That happens in beta decay."), o("Stays the same", why="It loses 2 protons.")])],
     "Alpha decay: mass number − 4, atomic number − 2.", ["alpha decay", "mass number", "atomic number"])

cols("S53-02", "P7.7", 1, "How does beta decay change a nucleus? Choose one answer in each column.",
     [("Mass number", [o("Stays the same", True), o("Goes down by 4", why="That's alpha decay."), o("Goes up by 1", why="The number of nucleons doesn't change in beta decay."), o("Goes down by 1", why="That's neutron emission.")]),
      ("Atomic number", [o("Goes up by 1", True), o("Goes down by 2", why="That's alpha decay."), o("Stays the same", why="A neutron becomes a proton, so the atomic number goes up."), o("Goes down by 1", why="A neutron changes into a proton: one MORE proton.")])],
     "Beta decay: a neutron becomes a proton. Mass number unchanged, atomic number + 1.", ["beta decay", "atomic number"])

cols("S53-03", "P7.7", 1, "How does gamma emission change a nucleus? Choose one answer in each column.",
     [("Mass number", [o("Stays the same", True), o("Goes down by 4", why="Gamma has no mass."), o("Goes up by 1", why="Gamma has no mass."), o("Goes down by 1", why="Gamma has no mass.")]),
      ("Atomic number", [o("Stays the same", True), o("Goes down by 2", why="Gamma has no charge."), o("Goes up by 1", why="Gamma has no charge."), o("Goes down by 1", why="Gamma has no charge.")])],
     "Gamma is energy given out as a wave: no change to mass number or atomic number.", ["gamma"])

cols("S53-04", "P7.7", 2, "How does neutron emission change a nucleus? Choose one answer in each column.",
     [("Mass number", [o("Goes down by 1", True), o("Goes down by 4", why="Only one nucleon leaves."), o("Stays the same", why="A neutron is a nucleon, so the mass number falls by 1."), o("Goes up by 4", why="The nucleus loses a neutron.")]),
      ("Atomic number", [o("Stays the same", True), o("Goes down by 1", why="A neutron is not a proton."), o("Goes up by 1", why="No proton is added."), o("Goes down by 2", why="No protons leave.")])],
     "Neutron emission: mass number − 1, atomic number unchanged.", ["neutron", "mass number"])

mcq("S53-05", "P7.7", 2, "A nucleus decays. Its atomic number goes up by 1 and its mass number stays the same. What did it emit?",
    [o("A beta particle", True), o("An alpha particle", why="Alpha lowers the mass number by 4."),
     o("A gamma ray", why="Gamma changes neither number."), o("A neutron", why="Neutron emission lowers the mass number by 1.")],
    "Atomic number + 1 with no change in mass number: beta decay.", ["beta decay"])

mcq("S53-06", "P7.7", 3, "What happens inside a nucleus in beta decay?",
    [o("A neutron changes into a proton, and an electron is emitted.", True),
     o("A proton changes into a neutron, and an electron is emitted.", why="Then the atomic number would fall. In beta decay it rises by 1."),
     o("A neutron changes into a proton, and a shell electron is lost.", why="The beta particle is made in the nucleus, not taken from a shell."),
     o("A proton changes into a neutron, and a shell electron is lost.", why="A neutron becomes a proton, and the electron comes from the nucleus.")],
    "In beta decay a neutron turns into a proton and a fast electron (the beta particle) leaves the nucleus.", ["beta decay", "neutron", "proton"])

typed("S53-07", "P7.7", 1, "Which type of radiation leaves both the mass number and the atomic number unchanged?", "One word",
      ["gamma", "gamma rays", "gamma ray", "gamma radiation", "gamma emission", "γ"], ["alpha", "beta", "neutron"],
      ["Gamma", "gamma ray", "gama"], ["alpha", "beta", "neutron", "x-ray"],
      "Gamma has no mass and no charge, so neither number changes.", ["gamma"],
      rw={"alpha": "Alpha lowers both numbers.", "beta": "Beta raises the atomic number by 1.", "neutron": "Neutron emission lowers the mass number by 1."})

ALPHA = [(238, 92, "U", "Th"), (226, 88, "Ra", "Rn"), (210, 84, "Po", "Pb"), (241, 95, "Am", "Np"), (230, 90, "Th", "Ra"), (239, 94, "Pu", "U")]
BETA = [(14, 6, "C", "N"), (90, 38, "Sr", "Y"), (131, 53, "I", "Xe"), (137, 55, "Cs", "Ba"), (60, 27, "Co", "Ni"), (40, 19, "K", "Ca")]
AB = [(238, 92, "U", "Pa"), (226, 88, "Ra", "Fr"), (232, 90, "Th", "Ac"), (222, 86, "Rn", "At")]
add(id="S53-08a", star="S53", spec="P7.8", type="nuclide", level=1, band="alpha decay",
    stem="[[{A}|{Z}|{X}]] → ? + [[4|2|α]]. Complete the symbol for the new nucleus.", symbol="{Y}",
    variants=[{"A": a, "Z": z, "X": x, "Y": y, "answer": {"A": a - 4, "Z": z - 2},
               "common": [{"A": a - 2, "Z": z - 4, "why": "The 4 comes off the top (mass) and the 2 off the bottom (atomic)."},
                          {"A": a - 4, "Z": z, "why": "Alpha takes 2 protons, so the bottom number falls by 2 as well."},
                          {"A": a + 4, "Z": z + 2, "why": "The nucleus loses the alpha particle, so both numbers go down."}]} for a, z, x, y in ALPHA],
    feedback="Top numbers must add up on both sides, and so must bottom numbers: A − 4 and Z − 2.", key_terms=["nuclear equation", "alpha decay"])
add(id="S53-08b", star="S53", spec="P7.8", type="nuclide", level=2, band="beta decay",
    stem="[[{A}|{Z}|{X}]] → ? + [[0|−1|β]]. Complete the symbol for the new nucleus.", symbol="{Y}",
    variants=[{"A": a, "Z": z, "X": x, "Y": y, "answer": {"A": a, "Z": z + 1},
               "common": [{"A": a, "Z": z - 1, "why": "The beta particle's −1 must be balanced: Z = new atomic number − 1, so the new one is one MORE."},
                          {"A": a - 1, "Z": z + 1, "why": "A beta particle has mass number 0, so the top number doesn't change."}]} for a, z, x, y in BETA],
    feedback="The beta particle is [[0|−1|β]]. To balance the bottom numbers the new nucleus has one more proton.", key_terms=["nuclear equation", "beta decay"])
add(id="S53-08c", star="S53", spec="P7.8", type="nuclide", level=3, band="alpha then beta",
    stem="[[{A}|{Z}|{X}]] emits an alpha particle, then the new nucleus emits a beta particle. Complete the symbol for the final nucleus.", symbol="{Y}",
    variants=[{"A": a, "Z": z, "X": x, "Y": y, "answer": {"A": a - 4, "Z": z - 1},
               "common": [{"A": a - 4, "Z": z - 2, "why": "That is after the alpha only. The beta then adds 1 to the atomic number."},
                          {"A": a - 4, "Z": z - 3, "why": "Beta decay adds 1 to the atomic number; it doesn't take 1 away."}]} for a, z, x, y in AB],
    feedback="Alpha: A − 4, Z − 2. Then beta: A same, Z + 1. Overall A − 4, Z − 1.", key_terms=["nuclear equation"])

FISS = [(141, 56, "Ba", 92, 36, "Kr"), (140, 54, "Xe", 94, 38, "Sr"), (137, 55, "Cs", 96, 37, "Rb"), (144, 56, "Ba", 89, 36, "Kr")]
numeric("S53-09", "P7.8", 3, "A uranium-235 nucleus absorbs a neutron and splits: [[235|92|U]] + [[1|0|n]] → [[{A1}|{Z1}|{X1}]] + [[{A2}|{Z2}|{X2}]] + some neutrons. How many neutrons are released?", "neutrons",
        [{"A1": a1, "Z1": z1, "X1": x1, "A2": a2, "Z2": z2, "X2": x2, "answer": 236 - a1 - a2} for a1, z1, x1, a2, z2, x2 in FISS],
        "Top numbers on the left: 235 + 1 = 236. Take off the two nuclei; what's left is the number of neutrons. Don't forget the neutron on the left.",
        ["nuclear equation", "fission"], wrong_from=["235-A1-A2"])

CHAIN = [(230, 90, "Th", 222, 86, "Rn"), (226, 88, "Ra", 218, 84, "Po"), (234, 92, "U", 226, 88, "Ra"), (234, 92, "U", 222, 86, "Rn")]
numeric("S53-10", "P7.8", 3, "[[{A}|{Z}|{X}]] decays to [[{B}|{W}|{Y}]] by emitting alpha particles only. How many alpha particles are emitted?", "alpha particles",
        [{"A": a, "Z": z, "X": x, "B": b, "W": w, "Y": y, "answer": (a - b) // 4} for a, z, x, b, w, y in CHAIN],
        "Each alpha takes 4 off the mass number: (difference in mass number) ÷ 4. Check: the atomic number falls by 2 each time.",
        ["alpha decay", "nuclear equation"], wrong_from=["A-B", "(Z-W)"])

mcq("S53-11", "P7.8", 2, "[[{A}|{Z}|{X}]] → [[{A}|{Z1}|{Y}]] + particle P. What is particle P?",
    [o("[[0|−1|β]]", True), o("[[4|2|α]]", why="The mass number didn't change, so it can't be alpha."),
     o("[[1|0|n]]", why="A neutron would lower the mass number by 1."), o("[[0|1|β]]", why="The bottom numbers must balance: Z = (Z + 1) + (−1). The beta particle is −1.")],
    "Balance the bottom numbers: the particle must have mass number 0 and atomic number −1, a beta particle.", ["nuclear equation", "beta decay"],
    variants=[{"A": a, "Z": z, "X": x, "Z1": z + 1, "Y": y} for a, z, x, y in BETA])

spot("S53-12", "P7.8", 2, "A student checks whether [[226|88|Ra]] → [[222|86|Rn]] + [[4|2|α]] balances.",
     ["Top numbers: 226 = 222 + 4", "Bottom numbers: 88 = 86 + 4", "So the equation does not balance."], 1,
     [o("Bottom numbers: 88 = 86 + 2", True), o("Bottom numbers: 88 = 86 − 2", why="Add the alpha's atomic number, 2. Don't take it away."),
      o("Bottom numbers: 88 = 84 + 4", why="The radon number is 86, as given."), o("Bottom numbers: 88 = 90 − 2", why="The radon number is 86, and the alpha's 2 is added.")],
     "An alpha particle is [[4|2|α]]: 4 on top, 2 at the bottom. Both rows balance.", ["nuclear equation", "alpha particle"], carried=[2])

spot("S53-13", "P7.8", 2, "A student writes the equation for the beta decay of strontium-90.",
     ["Strontium-90 decays by beta emission.", "[[90|38|Sr]] → [[90|39|Y]] + [[0|1|β]]", "Bottom numbers: 38 = 39 + 1"], 1,
     [o("[[90|38|Sr]] → [[90|39|Y]] + [[0|−1|β]]", True), o("[[90|38|Sr]] → [[90|37|Y]] + [[0|1|β]]", why="Beta decay raises the atomic number, and the beta particle is −1."),
      o("[[90|38|Sr]] → [[86|36|Kr]] + [[4|2|α]]", why="The line above says beta emission, so the particle must be a beta particle."), o("[[90|38|Sr]] → [[90|38|Y]] + [[0|0|β]]", why="A beta particle is an electron, charge −1.")],
     "The beta particle is [[0|−1|β]]. Without the minus sign the equation can't balance, and it loses the marks.", ["nuclear equation", "beta particle"], carried=[2])

add(id="S53-14", star="S53", spec="P7.8", type="nuclide", level=1, stem="Complete the symbol for an alpha particle.", symbol="α",
    variants=[{"answer": {"A": 4, "Z": 2}, "common": [{"A": 2, "Z": 4, "why": "Mass number (4) on top, atomic number (2) at the bottom."}, {"A": 4, "Z": 4, "why": "Alpha has 2 protons, so the bottom number is 2."}]}],
    feedback="Alpha particle: [[4|2|α]] (2 protons + 2 neutrons).", key_terms=["alpha particle"])
add(id="S53-15", star="S53", spec="P7.8", type="nuclide", level=2, stem="Complete the symbol for a beta particle.", symbol="β",
    variants=[{"answer": {"A": 0, "Z": -1}, "common": [{"A": 0, "Z": 1, "why": "A beta particle is an electron: its bottom number is −1, with the minus sign."}, {"A": 1, "Z": -1, "why": "An electron has almost no mass, so its top number is 0."}]}],
    feedback="Beta particle: [[0|−1|β]]. The minus sign matters.", key_terms=["beta particle"])
add(id="S53-16", star="S53", spec="P7.8", type="nuclide", level=1, stem="Complete the symbol for a neutron.", symbol="n",
    variants=[{"answer": {"A": 1, "Z": 0}, "common": [{"A": 0, "Z": 1, "why": "Mass number 1 on top; a neutron has no charge, so 0 at the bottom."}, {"A": 1, "Z": 1, "why": "That's a proton. A neutron has no charge: 0 at the bottom."}]}],
    feedback="Neutron: [[1|0|n]].", key_terms=["neutron"])

cols("S53-17", "P7.8", 1, "In a balanced nuclear equation, which numbers must add up to the same total on both sides? Choose one answer in each column.",
     [("Mass numbers (top)", [o("Must balance", True), o("Need not balance", why="Nucleons are not created or destroyed, so the top numbers balance.")]),
      ("Atomic numbers (bottom)", [o("Must balance", True), o("Need not balance", why="Charge is conserved, so the bottom numbers balance too.")])],
     "Top numbers (mass) balance, and bottom numbers (atomic, i.e. charge) balance.", ["nuclear equation"])

typed("S53-18", "P7.7", 2, "A nucleus emits a particle. Its mass number goes down by 4 and its atomic number goes down by 2. Name the particle.", "One or two words",
      ["alpha", "alpha particle", "alpha particles", "α", "helium nucleus", "alfa", "alfa particle"], ["beta", "beta particle", "neutron", "gamma"],
      ["alpha", "Alpha particle", "alfa"], ["beta", "gamma", "neutron", "proton"],
      "Losing 4 nucleons and 2 protons: an alpha particle.", ["alpha decay"],
      rw={"beta": "Beta leaves the mass number the same.", "beta particle": "Beta leaves the mass number the same.", "neutron": "A neutron would lower the mass number by 1 only.", "gamma": "Gamma changes neither number."})

# =====================================================================
# S54 Detection and background radiation (P7.9 detectors, P7.10 background sources)
# =====================================================================
typed("S54-01", "P7.9", 1, "Name a detector that measures the count rate from a radioactive source.", "Up to three words",
      ["geiger muller tube", "geiger-muller tube", "geiger-müller tube", "gm tube", "geiger counter", "geiger tube", "geiger muller counter", "gm counter", "geiger"],
      ["radiation detector", "photographic film", "film"],
      ["Geiger-Müller tube", "GM tube", "geiger counter", "giger counter", "Geiger Muller tube"], ["radiation detector", "film", "thermometer", "ammeter"],
      "A Geiger-Müller (GM) tube connected to a counter gives a count rate.", ["Geiger-Müller tube", "count rate"],
      rw={"radiation detector": "Name the detector: a Geiger-Müller tube.", "photographic film": "Film detects radiation but doesn't give a count rate.", "film": "Film detects radiation but doesn't give a count rate."})

typed("S54-02", "P7.9", 1, "Apart from a Geiger-Müller tube, name one other way of detecting ionising radiation.", "One or two words",
      ["photographic film", "film", "photographic plate", "x-ray film", "film badge"], ["geiger counter", "gm tube", "thermometer"],
      ["photographic film", "Film", "photographic flim", "film badge"], ["geiger counter", "thermometer", "camera", "microscope"],
      "Photographic film darkens when ionising radiation hits it.", ["photographic film"],
      rw={"geiger counter": "That is a Geiger-Müller tube. The other detector in the course is photographic film.", "gm tube": "That is a Geiger-Müller tube. The other detector in the course is photographic film."})

mcq("S54-03", "P7.9", 1, "How does photographic film show that it has been exposed to ionising radiation?",
    [o("It goes darker.", True), o("It goes lighter.", why="Radiation darkens the film."), o("It starts to glow.", why="Film darkens; it doesn't glow."), o("It gets warmer.", why="The change you see is the film darkening.")],
    "The more radiation reaches photographic film, the darker it gets once developed.", ["photographic film"])

mcq("S54-04", "P7.9", 2, "People who work with radiation wear a film badge. What is it for?",
    [o("To record the dose of radiation each worker receives", True), o("To block radiation before it can reach the body", why="The badge detects radiation; it doesn't block it."),
     o("To stop radioactive dust getting on their clothes", why="The badge measures exposure. It doesn't prevent contamination."),
     o("To show which sources in the lab are leaking", why="It records the worker's dose, not where it came from.")],
    "The film darkens with exposure, so it records each worker's dose over time.", ["photographic film", "dose"])

multi("S54-05", "P7.10", 1, "Which of these are sources of background radiation? Choose all that apply.",
      [o("Radon gas from rocks", True), o("Cosmic rays", True), o("Food and drink", True), o("Medical X-rays", True),
       o("Mobile phone signals from masts", why="Radio waves are not ionising radiation."),
       o("The cosmic microwave background", why="Microwaves aren't ionising. Cosmic RAYS are the space source."),
       o("Visible light from the Sun", why="Visible light is not ionising.")],
      "Background radiation: radon from rocks, cosmic rays, food and drink, buildings and medical uses.", ["background radiation", "radon", "cosmic rays"])

FB54 = "Corrected count rate = reading − background, with both in counts per minute."
numeric("S54-06a", "P7.10", 1, "A detector reads {R} counts per minute near a source. The background count rate is {B} counts per minute. What is the corrected count rate?",
        "counts per minute", [{"R": r, "B": b, "answer": r - b} for r, b in [(150, 20), (96, 24), (230, 30), (184, 17)]],
        FB54, ["background radiation", "count rate"], wrong_from=["R + B"])
numeric("S54-06b", "P7.10", 2, "A detector reads {R} counts per minute near a source. With the source removed, it counts {Bn} counts in 5 minutes. What is the corrected count rate?",
        "counts per minute", [{"R": r, "Bn": bn, "answer": r - bn / 5} for r, bn in [(150, 120), (86, 100), (310, 150), (212, 110)]],
        FB54 + " Background rate = counts ÷ time in minutes.", ["background radiation", "count rate"], wrong_from=["R - Bn"])
numeric("S54-06c", "P7.10", 3, "A detector reads {R} counts per minute near a source. The background count rate is {Bs} counts per second. What is the corrected count rate in counts per minute?",
        "counts per minute", [{"R": r, "Bs": bs, "answer": round(r - float(bs) * 60, 6)} for r, bs in [(600, "0.5"), (275, "0.4"), (420, "0.6"), (350, "0.25")]],
        FB54 + " Counts per second × 60 = counts per minute.", ["background radiation", "count rate"], wrong_from=["R - Bs"])

mcq("S54-07", "P7.10", 2, "Why does an airline pilot receive more background radiation than someone on the ground?",
    [o("There is less atmosphere above to absorb cosmic rays.", True), o("There is more radon gas high in the air.", why="Radon comes from rocks and stays near the ground."),
     o("The plane's engines give out ionising radiation.", why="Jet engines aren't radioactive."), o("The plane's radio gives out ionising radiation.", why="Radio waves are not ionising.")],
    "Higher up, less air shields you from cosmic rays.", ["cosmic rays", "background radiation"])

twotier("S54-08", "P7.10", 2, "A student measures background in the lab on two days: 22 and 27 counts per minute.",
        "Is the detector faulty?",
        [o("No", True), o("Yes", why="Background varies, so a small difference is expected.")],
        "Why?",
        [o("Background varies because decay is random.", True, sup="No"),
         o("The difference is due to the student's reaction time.", why="The counter counts automatically; the variation is from random decay.", sup="No"),
         o("Background should be exactly the same every time.", why="Decay is random, so background varies.", sup="Yes"),
         o("A difference of 5 counts means the tube is broken.", why="Small differences are normal: background is random.", sup="Yes")],
        "Background radiation is random, so repeated readings differ. Take an average over a longer time.", ["background radiation", "random"])

typed("S54-09", "P7.10", 1, "Name the radioactive gas from rocks that is a major source of background radiation.", "One word",
      ["radon", "radon gas", "radon 222", "rn"], ["radium", "uranium", "helium"],
      ["Radon", "radon gas", "raydon", "radn"], ["radium", "uranium", "helium", "carbon dioxide"],
      "Radon gas seeps out of rocks such as granite.", ["radon", "background radiation"],
      rw={"radium": "Radium is in rocks, but the gas it produces is radon.", "uranium": "Uranium is in rocks, but the gas that escapes is radon."})

spot("S54-10", "P7.10", 1, "A student corrects a reading for background.",
     ["Count rate with source = 85 counts per minute", "Background = 15 counts per minute", "Corrected count rate = 15 − 85", "= −70 counts per minute"], 2,
     [o("Corrected count rate = 85 − 15", True), o("Corrected count rate = 85 + 15", why="Background is removed, so subtract it."),
      o("Corrected count rate = 85 ÷ 15", why="Subtract the background; don't divide."), o("Corrected count rate = 15 ÷ 85", why="Subtract the background from the reading.")],
     "Corrected = reading − background. A negative count rate is a sign something has gone wrong.", ["background radiation"], carried=[3])

mcq("S54-11", "P7.10", 2, "Where does most of the background radiation that people receive come from?",
    [o("Natural sources, mainly radon gas", True), o("Nuclear power stations and their waste", why="Their contribution is tiny."),
     o("Fallout from past nuclear weapons tests", why="Fallout adds only a very small amount today."), o("Mobile phone masts and Wi-Fi routers", why="These are not ionising.")],
    "Most background radiation is natural, mainly radon gas from rocks.", ["background radiation", "radon"])

mcq("S54-12", "P7.10", 2, "Why should background be measured over several minutes rather than for 10 seconds?",
    [o("Decay is random, so a longer count gives a better average.", True),
     o("The detector needs several minutes to warm up before counting.", why="A longer count averages out random variation."),
     o("Background radiation only starts after a few minutes.", why="Background is always there, but it varies randomly."),
     o("A short count would also include the source's radiation.", why="The source is removed for this reading. The point is averaging random counts.")],
    "Because decay is random, counting for longer smooths out the variation.", ["random", "background radiation"])

twotier("S54-13", "P7.9", 2, "A Geiger-Müller tube is used to compare two sources.",
        "Does the count rate equal the activity of each source?",
        [o("No", True), o("Yes", why="The tube only catches some of the radiation, so the count rate is lower than the activity.")],
        "Why?",
        [o("Radiation spreads out, so only some enters the tube.", True, sup="No"),
         o("The tube adds background to the reading.", why="True, but the main reason is that most radiation misses the tube.", sup="No"),
         o("Every decay produces one count in the tube.", why="Most of the radiation never reaches the tube.", sup="Yes"),
         o("Count rate and activity are both measured in Bq.", why="Count rate is counts per second, not Bq. They are different things.", sup="Yes")],
        "Activity is decays per second (Bq). A detector only records the radiation that reaches it, so its count rate is lower.", ["activity", "count rate"])

mcq("S54-14", "P7.10", 1, "What is background radiation?",
    [o("Ionising radiation that is around us all the time", True), o("Radiation from the source being tested", why="That's the reading you correct; background is everything else."),
     o("Radiation that only exists near nuclear power stations", why="It is everywhere, mostly from natural sources."), o("Radiation left over from earlier experiments", why="It comes mainly from natural sources like rocks and space.")],
    "Background radiation is the low level of ionising radiation always present, from natural and man-made sources.", ["background radiation"])

spot("S54-15", "P7.9", 2, "A student plans how to measure background.",
     ["Set up the Geiger-Müller tube and counter.", "Put the source 5 cm from the tube.", "Count for 5 minutes.", "Divide by 5 to get the background count per minute."], 1,
     [o("Remove the source from the room.", True), o("Put the source 50 cm from the tube.", why="It still adds counts. Background is measured with the source removed."),
      o("Put a sheet of paper over the source.", why="Beta and gamma still get through. Remove the source."), o("Put the source behind the tube.", why="Radiation goes in all directions. Remove the source.")],
     "Background must be measured with the source removed, not just moved.", ["background radiation"])

numeric("S54-16", "P7.10", 2, "A detector records {n} counts in {m} minutes with no source present. What is the background count rate?", "counts per minute",
        [{"n": n, "m": m, "answer": n / m} for n, m in [(100, 5), (180, 10), (66, 3), (250, 10), (84, 4), (135, 5)]],
        "Count rate = counts ÷ time.", ["background radiation", "count rate"], wrong_from=["n*m"])

# =====================================================================
# S56 Uses and dangers (P7.14 uses, P7.15 contamination/irradiation, P7.16 dangers + waste)
# =====================================================================
HL = lambda ok_i, whys: [o(t, i == ok_i, "" if i == ok_i else whys[i]) for i, t in enumerate(["A few seconds", "A few hours", "Many years"])]
cols("S56-01", "P7.14", 2, "A radioactive tracer is injected into a patient and detected from outside the body. Choose one answer in each column.",
     [("Radiation", [o("Gamma", True), o("Alpha", why="Alpha can't get out of the body, and is very harmful inside it."), o("Beta", why="Beta is absorbed by the body and is more ionising.")]),
      ("Half-life", HL(1, ["It would decay before the scan could be done.", "", "The patient would stay radioactive for years."]))],
     "Medical tracer: gamma (gets out of the body, weakly ionising) with a half-life of hours (long enough for the scan, short enough to fade).",
     ["tracer", "half-life", "gamma"])

cols("S56-02", "P7.14", 2, "A smoke detector contains a radioactive source. Choose one answer in each column.",
     [("Radiation", [o("Alpha", True), o("Beta", why="Smoke must be able to stop the radiation: alpha is stopped easily and ionises the air strongly."), o("Gamma", why="Gamma passes through smoke, and would escape the detector.")]),
      ("Half-life", HL(2, ["The detector would stop working almost at once.", "It would need a new source every day.", ""]))],
     "Smoke detector: alpha ionises the air strongly and is stopped by smoke. A long half-life means it lasts for years.", ["smoke detector", "alpha", "half-life"])

cols("S56-03", "P7.14", 2, "A source is used to check the thickness of paper in a factory. Choose one answer in each column.",
     [("Radiation", [o("Beta", True), o("Alpha", why="Alpha would be stopped by any paper, whatever its thickness."), o("Gamma", why="Gamma passes through paper almost unchanged.")]),
      ("Half-life", HL(2, ["The count rate would drop too fast to compare readings.", "The count rate would change during a shift.", ""]))],
     "Thickness gauge for paper: beta is partly absorbed, so the count rate shows the thickness. A long half-life keeps readings steady.", ["thickness gauge", "beta"])

cols("S56-04", "P7.14", 2, "Gamma rays are used to sterilise medical equipment sealed in plastic bags. Choose one answer in each column.",
     [("Why gamma?", [o("It passes through the packaging", True), o("It is strongly ionising", why="Gamma is weakly ionising. It is chosen because it gets through the packaging."),
                      o("It makes the equipment radioactive", why="Irradiation doesn't make things radioactive.")]),
      ("What it does", [o("Kills bacteria", True), o("Removes dirt", why="It kills microbes; it doesn't clean."), o("Melts the plastic", why="It passes through without melting it.")])],
     "Gamma passes through the sealed bag and kills bacteria, so the equipment stays sterile until opened.", ["sterilising", "gamma"])

mcq("S56-05", "P7.14", 2, "In a paper-thickness gauge using beta radiation, the count rate suddenly rises. What has happened to the paper?",
    [o("It has become thinner.", True), o("It has become thicker.", why="Thicker paper absorbs more, so the count rate would fall."),
     o("It has stayed the same thickness.", why="The count rate only rises if less beta is absorbed."), o("It has stopped moving.", why="Speed doesn't change how much beta is absorbed.")],
    "Thinner paper absorbs less beta, so more reaches the detector.", ["thickness gauge", "beta"])

mcq("S56-06", "P7.14", 2, "Carbon dating finds the age of something that was once alive by measuring…",
    [o("the activity of its carbon-14", True), o("the mass of its carbon-12", why="Carbon-12 is stable. It is the decay of carbon-14 that tells the age."),
     o("the carbon-14 it has gained since death", why="After death it gains no more carbon-14; it only decays."), o("the change in its carbon-14 half-life", why="The half-life never changes.")],
    "Living things take in carbon-14. After death it decays with a 5730-year half-life, so the activity left gives the age.", ["carbon dating", "half-life"])

mcq("S56-07", "P7.14", 3, "Gamma rays from outside the body are used to treat a deep tumour. Why gamma?",
    [o("It can pass through the body to reach the tumour.", True), o("It is the most strongly ionising radiation.", why="Gamma is the least ionising; it is chosen because it penetrates."),
     o("It has the longest half-life of the three radiations.", why="Half-life belongs to an isotope, not to a type of radiation."), o("It does no harm to healthy tissue.", why="It can harm healthy cells too, so beams are aimed carefully.")],
    "Gamma penetrates far enough to reach a deep tumour. Beams from several directions meet at the tumour.", ["radiotherapy", "gamma"])

cols("S56-08", "P7.15", 2, "Match each word to its meaning. Choose one answer in each column.",
     [("Contamination", [o("Radioactive material gets on or into the body", True), o("Radiation from a source outside the body reaches it", why="That is irradiation."),
                         o("The body is made radioactive by radiation", why="Radiation from outside doesn't make you radioactive.")]),
      ("Irradiation", [o("Radiation from a source outside the body reaches it", True), o("Radioactive material gets on or into the body", why="That is contamination."),
                       o("The body is made radioactive by radiation", why="Irradiation doesn't make you radioactive.")])],
     "Contamination: the source is on or in you, so exposure continues. Irradiation: exposed from outside; it stops when you move away.", ["contamination", "irradiation"])

twotier("S56-09", "P7.15", 2, "A worker is irradiated by a gamma source, then walks well away from it.",
        "Do they keep receiving a dose from it?",
        [o("No", True), o("Yes", why="Irradiation stops once you are away from the source.")],
        "Why?",
        [o("The exposure stops once the source is out of range.", True, sup="No"),
         o("Gamma rays only last a few seconds after they're emitted.", why="Gamma travels away at the speed of light; it's leaving the source that matters.", sup="No"),
         o("They have become radioactive themselves.", why="Irradiation doesn't make a person radioactive.", sup="Yes"),
         o("The radiation stays trapped inside their body.", why="Radiation isn't stored in the body.", sup="Yes")],
        "Irradiation: exposure only while near the source. Contamination: the material comes with you.", ["irradiation", "contamination"])

cols("S56-10", "P7.15", 3, "Alpha sources are the least dangerous outside the body and the most dangerous inside it. Choose one answer in each column.",
     [("Outside the body", [o("Dead skin stops it", True), o("It passes straight through", why="Alpha can't even get through skin or paper."),
                            o("It is absorbed by clothing only", why="Even bare skin stops alpha.")]),
      ("Inside the body", [o("It strongly ionises nearby cells", True), o("It passes out of the body quickly", why="Alpha can't get out; it dumps its energy in nearby cells."),
                           o("It is too weak to harm living cells", why="Alpha is the most strongly ionising radiation.")])],
     "Outside, alpha is stopped by dead skin. Inside (contamination), it ionises living cells strongly.", ["alpha", "contamination", "ionising"])

typed("S56-11", "P7.15", 1, "What word describes radioactive material getting onto or into a person's body?", "One word",
      ["contamination", "contaminated", "radioactive contamination"], ["irradiation", "irradiated"],
      ["Contamination", "contaminated", "contamenation"], ["irradiation", "radiation", "infection", "ionisation"],
      "Contamination: the radioactive material is on or in the body.", ["contamination"],
      rw={"irradiation": "Irradiation is exposure from a source outside the body.", "irradiated": "Irradiation is exposure from a source outside the body."})

mcq("S56-12", "P7.16", 1, "How can ionising radiation harm the body?",
    [o("It ionises atoms in cells and can damage DNA.", True), o("It heats cells up until they burst and die.", why="The harm comes from ionisation, not heating."),
     o("It makes the cells in the body radioactive.", why="Radiation doesn't make cells radioactive. It ionises them."), o("It knocks protons out of nuclei in cells.", why="It knocks out electrons, not protons.")],
    "Ionisation damages cells and DNA; this can kill cells or cause mutations and cancer.", ["ionising", "mutation", "cancer"])

multi("S56-13", "P7.16", 2, "Which of these reduce the risk from radioactive waste? Choose all that apply.",
      [o("Sealing it in strong containers", True), o("Storing it deep underground in stable rock", True), o("Keeping it away from water supplies", True),
       o("Diluting it in a river", why="This spreads radioactive material into the environment."),
       o("Releasing it into the air", why="This spreads contamination."), o("Painting the containers white", why="Paint doesn't block radiation.")],
      "Waste is sealed, shielded and stored safely, often underground, until its activity has fallen.", ["radioactive waste"])

mcq("S56-14", "P7.16", 2, "Why must some radioactive waste be stored safely for thousands of years?",
    [o("It has a very long half-life.", True), o("It gets more radioactive over time.", why="Activity only falls with time."),
     o("It is too heavy to move.", why="The reason is how long it stays radioactive."), o("Its half-life gets longer in storage.", why="Half-life never changes.")],
    "Long half-life means the activity takes a very long time to fall to a safe level.", ["half-life", "radioactive waste"])

mcq("S56-15", "P7.16", 2, "A hospital worker uses a gamma source every day. What reduces their dose the most?",
    [o("Standing further away and spending less time near it", True), o("Standing further away but spending more time near it", why="More time means more dose."),
     o("Standing closer but spending less time near it", why="Closer means a higher dose rate."), o("Standing closer and spending more time near it", why="Both increase the dose.")],
    "Less time, more distance (and shielding) all reduce the dose.", ["dose", "safety"])

spot("S56-16", "P7.15", 2, "A student explains food irradiation.",
     ["Food is irradiated with gamma rays to kill bacteria.", "The food never touches the source.", "So the food becomes radioactive.", "So it must not be eaten."], 2,
     [o("So the food does not become radioactive.", True), o("So the food becomes contaminated.", why="It never touched the source, so it isn't contaminated."),
      o("So the food becomes slightly radioactive.", why="Gamma irradiation doesn't make food radioactive at all."), o("So the food absorbs the source.", why="The source stays separate from the food.")],
     "Irradiation doesn't make things radioactive. The food is safe to eat.", ["irradiation"], carried=[3])

mcq("S56-17", "P7.16", 3, "A doctor gives a patient a tracer, and stays with them during the scan. Who is at greater risk, and why?",
    [o("The patient, because the source is inside their body", True), o("The doctor, because they are near many patients", why="The doctor is only irradiated briefly from outside; the patient is contaminated."),
     o("The patient, because gamma is strongly ionising", why="Gamma is weakly ionising; the issue is the source being inside the patient."),
     o("The doctor, because gamma passes through the patient", why="Some does, but the patient receives far more.")],
    "Risk depends on dose. The patient carries the source inside, so their exposure is much greater. The doctor limits time and keeps distance.", ["contamination", "irradiation", "dose"])

typed("S56-18", "P7.14", 2, "Which type of radiation is used in a smoke detector?", "One word",
      ["alpha", "alpha particles", "alpha radiation", "α", "alfa"], ["beta", "gamma"],
      ["Alpha", "alpha particles", "alfa"], ["beta", "gamma", "x-ray", "neutron"],
      "Alpha ionises the air strongly and is stopped by smoke particles.", ["smoke detector", "alpha"],
      rw={"beta": "Beta would pass through smoke.", "gamma": "Gamma passes through smoke and would escape the detector."})

# =====================================================================
# S57 Fission (P7.17 nuclear energy sources, P7.18 how U-235 splits, P7.19 products)
# =====================================================================
multi("S57-01", "P7.17", 1, "Which of these release energy from the nucleus? Choose all that apply.",
      [o("Nuclear fission", True), o("Nuclear fusion", True), o("Radioactive decay", True),
       o("Burning coal", why="Burning releases energy from a chemical store, not the nucleus."),
       o("Melting ice", why="Melting takes energy in; nothing happens to nuclei."), o("Ionisation", why="Ionisation removes electrons. It needs energy rather than releasing nuclear energy.")],
      "Fission, fusion and radioactive decay all release energy from nuclei.", ["fission", "fusion", "nuclear energy"])

typed("S57-02", "P7.18", 1, "What name is given to the splitting of a large nucleus into two smaller nuclei?", "One word",
      ["fission", "nuclear fission"], ["fusion", "nuclear fusion", "decay"],
      ["Fission", "nuclear fission", "fisson"], ["fusion", "decay", "splitting", "ionisation"],
      "Fission is splitting a large nucleus.", ["fission"],
      rw={"fusion": "Fusion is joining small nuclei. Splitting is fission.", "nuclear fusion": "Fusion is joining small nuclei. Splitting is fission.", "decay": "Decay is emitting radiation. Splitting a nucleus is fission."})

cols("S57-03", "P7.18", 1, "How does fission of uranium-235 start? Choose one answer in each column.",
     [("What hits the nucleus", [o("A neutron", True), o("An electron", why="Fission is started by a neutron."), o("A proton", why="A proton would be repelled; fission is started by a neutron."), o("A gamma ray", why="Fission of U-235 is started by absorbing a neutron.")]),
      ("What happens next", [o("It is absorbed and the nucleus splits", True), o("It bounces off and the nucleus splits", why="The neutron is absorbed first."),
                             o("It is absorbed and the nucleus grows", why="The nucleus becomes unstable and splits."), o("It bounces off and the nucleus is unchanged", why="It is absorbed, and the nucleus splits.")])],
     "U-235 absorbs a neutron, becomes unstable and splits into two smaller nuclei.", ["fission", "neutron"])

mcq("S57-04", "P7.18", 2, "In what form is most of the energy from a fission released at first?",
    [o("As kinetic energy of the fission products", True), o("As chemical energy of the fission products", why="It's nuclear, not chemical, and it appears as movement (kinetic)."),
     o("As electrical energy of the fission products", why="Electricity comes later, from turbines and generators."), o("As nuclear energy of the fission products", why="It's released FROM the nuclear store as kinetic energy of the products.")],
    "The fission products fly apart fast: kinetic energy, which then heats the reactor.", ["fission", "kinetic energy"])

spot("S57-05", "P7.18", 2, "A student describes fission.",
     ["A neutron is absorbed by a uranium-235 atom.", "The nucleus becomes unstable.", "It splits into two smaller nuclei."], 0,
     [o("A neutron is absorbed by a uranium-235 nucleus.", True), o("A neutron is absorbed by a uranium-235 molecule.", why="Fission happens to a nucleus."),
      o("A neutron is absorbed by a uranium-235 electron.", why="The neutron goes into the nucleus."), o("A neutron is absorbed by a uranium-235 cell.", why="Fission happens to a nucleus.")],
     "Use 'nucleus', not 'atom': it is the nucleus that absorbs the neutron and splits.", ["fission", "nucleus"])

typed("S57-06", "P7.18", 2, "Which particle must a uranium-235 nucleus absorb before it splits?", "One word",
      ["neutron", "neutrons", "a slow neutron", "slow neutron", "thermal neutron"], ["proton", "electron", "alpha"],
      ["neutron", "Neutrons", "nuetron", "slow neutron"], ["proton", "electron", "photon", "alpha"],
      "A U-235 nucleus absorbs a neutron, becomes unstable and splits.", ["fission", "neutron"],
      rw={"proton": "A proton is repelled by the nucleus. It is a neutron.", "electron": "Electrons don't cause fission. It is a neutron."})

cols("S57-07", "P7.19", 1, "What does fission of uranium-235 produce? Choose one answer in each column.",
     [("Nuclei", [o("Two radioactive nuclei", True), o("Two stable nuclei", why="The daughter nuclei are radioactive."),
                  o("One larger nucleus", why="That's fusion."), o("Two uranium-238 nuclei", why="Uranium is the fuel, not a product."),
                  o("One stable nucleus", why="Fission splits the nucleus in two, and the daughters are radioactive.")]),
      ("Neutrons", [o("2 or 3", True), o("None", why="Fission releases 2 or 3 neutrons, which allows a chain reaction."), o("Exactly 1", why="Usually 2 or 3."), o("About 50", why="Only 2 or 3.")])],
     "Fission of U-235: two radioactive daughter nuclei and 2 or 3 neutrons, plus energy.", ["fission", "daughter nuclei"])

typed("S57-08", "P7.19", 2, "What name is given to the two smaller nuclei produced in fission?", "Two words",
      ["daughter nuclei", "daughter nucleus", "fission products", "fission fragments", "daughter products"], ["daughter cells", "uranium"],
      ["daughter nuclei", "Fission products", "dauhgter nuclei"], ["daughter cells", "uranium", "neutrons", "isotopes"],
      "They are the daughter nuclei (fission products), and they are radioactive.", ["daughter nuclei"],
      rw={"daughter cells": "Cells are biology! They are daughter NUCLEI.", "uranium": "Uranium is the fuel that splits, not a product."})

twotier("S57-09", "P7.19", 2, "Look at the daughter nuclei from the fission of uranium-235.",
        "Are they radioactive?",
        [o("Yes", True), o("No", why="The daughter nuclei are radioactive; that's why spent fuel is dangerous.")],
        "Why?",
        [o("Their neutron to proton ratio is too high.", True, sup="Yes"),
         o("They are still made of uranium.", why="They are different, smaller elements.", sup="Yes"),
         o("Fission uses up all the radioactivity.", why="Fission makes new radioactive nuclei.", sup="No"),
         o("Smaller nuclei are always stable.", why="Many small nuclei are radioactive, like carbon-14.", sup="No")],
        "The daughter nuclei have too many neutrons, so they are unstable and radioactive.", ["daughter nuclei", "radioactive"])

mcq("S57-10", "P7.19", 2, "Why is used fuel from a fission reactor dangerous?",
    [o("It contains radioactive daughter nuclei.", True), o("It contains neutrons that leak out for years.", why="Free neutrons don't stay in the fuel for years. The daughter nuclei are the hazard."),
     o("It contains chemicals from burning uranium.", why="Uranium isn't burned. Fission makes radioactive products."), o("It contains uranium that will explode.", why="The danger is radiation from the daughter nuclei.")],
    "Spent fuel is full of radioactive fission products, some with long half-lives.", ["daughter nuclei", "radioactive waste"])

mcq("S57-11", "P7.17", 1, "Which power station releases energy from a nuclear store?",
    [o("A uranium power station", True), o("A coal power station", why="Coal releases energy from a chemical store."),
     o("A gas power station", why="Gas releases energy from a chemical store."), o("An oil power station", why="Oil releases energy from a chemical store.")],
    "Nuclear power stations use fission of uranium (or plutonium).", ["nuclear energy", "fission"])

numeric("S57-12", "P7.19", 3, "One fission of uranium-235 releases {k} neutrons. How many neutrons are released by {n} fissions?", "neutrons",
        [{"k": k, "n": n, "answer": k * n} for k, n in [(2, 5), (3, 4), (3, 7), (2, 12), (3, 20), (2, 25)]],
        "Neutrons released = neutrons per fission × number of fissions.", ["fission", "neutron"], wrong_from=["k+n"])

mcq("S57-13", "P7.18", 2, "What makes a U-235 nucleus split after it absorbs a neutron?",
    [o("It becomes unstable.", True), o("It becomes too hot.", why="It splits because the extra neutron makes it unstable."),
     o("It loses its electrons.", why="Electrons are not involved: the nucleus becomes unstable."), o("It gains a charge.", why="A neutron has no charge.")],
    "Absorbing a neutron makes U-235 into an unstable nucleus, which splits.", ["fission", "unstable nucleus"])

# =====================================================================
# S58 Chain reactions and reactors (P7.20 chain reaction, P7.21 control rods + moderator, P7.22 shielding)
# =====================================================================
mcq("S58-01", "P7.20", 1, "What causes a chain reaction in uranium-235?",
    [o("Neutrons from one fission split more U-235 nuclei.", True), o("Electrons from one fission split more U-235 nuclei.", why="Fission releases neutrons, and it's neutrons that cause more fission."),
     o("Heat from one fission melts more U-235 nuclei.", why="It's the released neutrons that cause more fissions."), o("Gamma rays from one fission split more U-235 nuclei.", why="Neutrons, not gamma rays, are absorbed and cause fission.")],
    "Each fission releases 2 or 3 neutrons; if these split more U-235 nuclei, the reaction keeps itself going.", ["chain reaction", "neutron"])

v = []
for k, g in [(2, 3), (2, 4), (3, 3), (2, 6), (3, 4), (2, 5), (3, 5), (2, 8), (3, 6)]:
    v.append({"k": k, "g": g, "answer": k ** (g - 1)})
add(id="S58-02", star="S58", spec="P7.20", type="numeric", level=2,
    stem="Each fission releases {k} neutrons, and every neutron causes one new fission. The first fission is generation 1. How many fissions happen in generation {g}?",
    unit={"show": "fissions"}, variants=v,
    feedback="Each generation multiplies by the number of neutrons: generation g has k^(g−1) fissions.", key_terms=["chain reaction"],
    tests={"wrong_from": ["k*g", "k**g"]})

twotier("S58-03", "P7.20", 2, "In a small lump of uranium-235, most neutrons escape without hitting another nucleus.",
        "Will a chain reaction keep going?",
        [o("No", True), o("Yes", why="Too few neutrons cause new fissions, so it dies out.")],
        "Why?",
        [o("Too few neutrons go on to cause new fissions.", True, sup="No"),
         o("The escaping neutrons take the uranium with them.", why="The uranium stays. It's that too few neutrons cause fission.", sup="No"),
         o("Each fission releases 2 or 3 neutrons, which is always enough.", why="Only if those neutrons are absorbed by U-235 nuclei.", sup="Yes"),
         o("Fission doesn't need neutrons once it has started.", why="Every fission needs a neutron to be absorbed.", sup="Yes")],
        "A chain reaction needs at least one neutron from each fission to cause another.", ["chain reaction", "neutron"])

spot("S58-04", "P7.20", 2, "A student explains a chain reaction.",
     ["A uranium-235 nucleus absorbs a neutron and splits.", "It releases 2 or 3 electrons.", "These go on to split more uranium-235 nuclei.", "This is a chain reaction."], 1,
     [o("It releases 2 or 3 neutrons.", True), o("It releases 2 or 3 more uranium nuclei.", why="Fission releases neutrons, and the daughters are smaller nuclei."),
      o("It releases 2 or 3 alpha particles.", why="Fission releases neutrons."), o("It releases 2 or 3 gamma rays.", why="Gamma may be released, but neutrons cause the chain reaction.")],
     "Fission releases neutrons, and neutrons cause the next fissions.", ["chain reaction", "neutron"], carried=[2])

cols("S58-05", "P7.21", 1, "Describe the control rods in a reactor. Choose one answer in each column.",
     [("Made of", [o("Boron", True), o("Graphite", why="Graphite is a moderator."), o("Uranium", why="Uranium is the fuel."), o("Concrete", why="Concrete is used for shielding.")]),
      ("Their job", [o("Absorb neutrons", True), o("Slow neutrons down", why="That's the moderator."), o("Speed up fission", why="Control rods absorb neutrons, which slows fission down."),
                     o("Block gamma rays", why="That's the shielding.")])],
     "Control rods (boron) absorb neutrons, controlling the rate of fission.", ["control rods", "neutron"])

cols("S58-06", "P7.21", 1, "Describe the moderator in a reactor. Choose one answer in each column.",
     [("Made of", [o("Graphite", True), o("Boron", why="Boron is used in control rods."), o("Uranium", why="Uranium is the fuel."), o("Concrete", why="Concrete is used for shielding.")]),
      ("Its job", [o("Slow neutrons down", True), o("Absorb neutrons", why="That's the control rods."), o("Release neutrons", why="Fission releases neutrons; the moderator slows them."),
                   o("Absorb gamma rays", why="That's the shielding.")])],
     "The moderator (graphite or water) slows neutrons so U-235 nuclei can absorb them.", ["moderator", "neutron"])

mcq("S58-07", "P7.21", 2, "Operators want to reduce the rate of fission. What should they do?",
    [o("Push the control rods in, so they absorb more neutrons.", True), o("Pull the control rods out, so they absorb more neutrons.", why="Pulling them out means fewer neutrons are absorbed."),
     o("Push the control rods in, so they absorb fewer neutrons.", why="Pushing them in makes them absorb more."), o("Pull the control rods out, so they absorb fewer neutrons.", why="That would speed the reaction up.")],
    "Control rods in further: more neutrons absorbed, fewer fissions.", ["control rods"])

mcq("S58-08", "P7.21", 3, "Why do neutrons need to be slowed down in a reactor?",
    [o("U-235 absorbs slow neutrons more easily.", True), o("Fast neutrons would melt the fuel rods.", why="Speed matters because slow neutrons are absorbed more easily."),
     o("Slow neutrons release more energy each.", why="The energy comes from the fission, not the neutron's speed."), o("Fast neutrons would get past the control rods.", why="The point is that slow neutrons cause fission more easily.")],
    "The moderator slows neutrons so U-235 nuclei can absorb them and split.", ["moderator", "fission"])

typed("S58-09", "P7.21", 1, "What is the name of the part of a reactor that slows neutrons down?", "One word",
      ["moderator", "the moderator", "graphite moderator"], ["control rods", "control rod", "shielding", "coolant"],
      ["Moderator", "moderater", "modarator"], ["control rods", "shielding", "coolant", "reactor"],
      "The moderator slows neutrons down.", ["moderator"],
      rw={"control rods": "Control rods absorb neutrons; the moderator slows them.", "control rod": "Control rods absorb neutrons; the moderator slows them.", "shielding": "Shielding stops radiation escaping."})

typed("S58-10", "P7.21", 1, "Which part of a reactor absorbs neutrons to control the rate of fission?", "One or two words",
      ["control rods", "control rod", "boron rods", "boron control rods"], ["moderator", "fuel rods", "shielding"],
      ["Control rods", "control rod", "controll rods"], ["moderator", "fuel rods", "shielding", "coolant"],
      "Control rods absorb neutrons.", ["control rods"],
      rw={"moderator": "The moderator slows neutrons; control rods absorb them.", "fuel rods": "Fuel rods hold the uranium.", "shielding": "Shielding stops radiation escaping."})

mcq("S58-11", "P7.22", 1, "What is the job of the thick concrete shielding around a reactor?",
    [o("It absorbs radiation so it can't escape.", True), o("It slows neutrons down so fission can happen.", why="That's the moderator."),
     o("It absorbs neutrons to control the rate of fission.", why="That's the control rods."), o("It keeps the reactor core warm.", why="It is there to stop radiation escaping.")],
    "Thick concrete and steel absorb radiation, so it doesn't escape.", ["shielding"])

mcq("S58-12", "P7.22", 2, "Why is the concrete shielding around a reactor several metres thick?",
    [o("Gamma rays and neutrons can travel through a lot of material.", True), o("Alpha particles from the fuel can travel through a lot of material.", why="Alpha is stopped by paper."),
     o("Beta particles from the fuel can travel through a lot of material.", why="Beta is stopped by a few mm of aluminium."), o("Heat from the core could crack thinner concrete walls.", why="The shielding is there to absorb radiation.")],
    "Gamma and neutrons get through a lot of material, so the shielding must be thick.", ["shielding", "gamma"])

spot("S58-13", "P7.21", 2, "A student describes how a reactor is controlled.",
     ["The moderator slows neutrons down.", "This makes fission of U-235 more likely.", "The control rods release extra neutrons.", "Moving the control rods changes the rate of fission."], 2,
     [o("The control rods absorb neutrons.", True), o("The control rods slow neutrons down.", why="That's the moderator."),
      o("The control rods split U-235 nuclei.", why="Neutrons split U-235; control rods absorb neutrons."), o("The control rods reflect neutrons back.", why="They absorb neutrons.")],
     "Moderator slows neutrons; control rods absorb them.", ["control rods", "moderator"])

mcq("S58-14", "P7.21", 2, "What happens to the rate of fission if the control rods are pulled further out?",
    [o("It increases.", True), o("It decreases.", why="Fewer neutrons are absorbed, so more cause fission."),
     o("It stays the same.", why="Fewer neutrons are absorbed, so the rate rises."), o("It stops.", why="It speeds up.")],
    "Rods out: fewer neutrons absorbed, more fissions.", ["control rods"])

typed("S58-15", "P7.20", 1, "What name is given to a series of fissions where neutrons from each fission cause more fissions?", "Two words",
      ["chain reaction", "a chain reaction", "nuclear chain reaction"], ["fusion", "fission"],
      ["chain reaction", "Chain Reaction", "chain reacton"], ["fusion", "fission", "decay", "reaction"],
      "A chain reaction.", ["chain reaction"])

mcq("S58-16", "P7.22", 2, "Which material is used for the main shielding around a reactor?",
    [o("Thick concrete", True), o("Thin aluminium", why="Aluminium only stops beta."), o("Paper", why="Paper only stops alpha."), o("Glass", why="Glass doesn't stop gamma or neutrons well.")],
    "Thick concrete (and steel) shielding.", ["shielding"])

# =====================================================================
# S59 Fusion (P7.23 fission vs fusion, P7.24 mass to energy, P7.25 stars, P7.26 conditions)
# =====================================================================
cols("S59-01", "P7.23", 1, "Compare fission and fusion. Choose one answer in each column.",
     [("Fission", [o("A large nucleus splits", True), o("Small nuclei join", why="That's fusion."), o("A nucleus emits an electron", why="That's beta decay.")]),
      ("Fusion", [o("Small nuclei join", True), o("A large nucleus splits", why="That's fission."), o("A nucleus emits an electron", why="That's beta decay.")])],
     "Fission splits a large nucleus. Fusion joins small nuclei.", ["fission", "fusion"])

typed("S59-02", "P7.23", 1, "What is the name for the joining of two small nuclei to make a larger nucleus?", "One word",
      ["fusion", "nuclear fusion"], ["fission", "nuclear fission"],
      ["Fusion", "nuclear fusion", "fuson"], ["fission", "decay", "joining", "bonding"],
      "Fusion: small nuclei join.", ["fusion"],
      rw={"fission": "Fission is splitting. Joining is fusion.", "nuclear fission": "Fission is splitting. Joining is fusion."})

multi("S59-03", "P7.23", 2, "Which statements are true for nuclear fusion? Choose all that apply.",
      [o("Small nuclei join to make a larger nucleus.", True), o("It releases energy.", True), o("It needs very high temperature and pressure.", True),
       o("It starts when a nucleus absorbs a neutron.", why="That's fission."),
       o("It splits uranium into daughter nuclei.", why="That's fission."), o("It powers today's nuclear power stations.", why="Power stations use fission.")],
      "Fusion joins small nuclei, releases energy and needs extreme conditions. Fission starts with a neutron.", ["fusion", "fission"])

spot("S59-04", "P7.23", 2, "A student describes fusion.",
     ["In fusion, two small atoms join together.", "They make one larger nucleus.", "Some mass is lost, and energy is released."], 0,
     [o("In fusion, two small nuclei join together.", True), o("In fusion, two small molecules join together.", why="It's nuclei that fuse."),
      o("In fusion, two small electrons join together.", why="It's nuclei that fuse."), o("In fusion, two small cells join together.", why="It's nuclei that fuse.")],
     "Nuclei fuse, not atoms: say 'nuclei' to get the mark.", ["fusion", "nucleus"])

mcq("S59-05", "P7.24", 2, "Where does the energy released in fusion come from?",
    [o("Some mass is lost and is released as energy.", True), o("Chemical bonds between the nuclei are broken.", why="Fusion is nuclear, not chemical."),
     o("Electrons drop to lower energy levels.", why="Fusion involves nuclei, not electrons."), o("Neutrons are absorbed and release heat.", why="That isn't how fusion releases energy.")],
    "The new nucleus has slightly less mass than the nuclei that fused; that mass is released as energy.", ["fusion", "mass"])

twotier("S59-06", "P7.24", 2, "Two small nuclei fuse to make a larger nucleus.",
        "How does the mass of the new nucleus compare with the total mass of the two that fused?",
        [o("Slightly less", True), o("Slightly more", why="Some mass is released as energy."), o("Exactly the same", why="A little mass is released as energy.")],
        "Why?",
        [o("Some of the mass is released as energy.", True, sup="Slightly less"),
         o("The new nucleus is bigger, so it has more mass.", why="Bigger, but slightly less than the two together.", sup="Slightly more"),
         o("Energy is taken in and stored as mass.", why="Fusion releases energy; it doesn't take it in.", sup="Slightly more"),
         o("Mass is always exactly conserved in any reaction.", why="In nuclear reactions a little mass is released as energy.", sup="Exactly the same")],
        "Fusion: the products have a little less mass; the 'lost' mass is released as energy.", ["fusion", "mass"])

typed("S59-07", "P7.24", 2, "In fusion, the products have slightly less mass than the nuclei that fused. What is released?", "One or two words",
      ["energy", "kinetic energy", "heat", "thermal energy", "heat energy"], ["neutrons", "electrons", "mass"],
      ["energy", "Energy", "enrgy", "kinetic energy"], ["electrons", "mass", "atoms", "carbon dioxide"],
      "The 'lost' mass is released as energy.", ["fusion", "energy"])

typed("S59-08", "P7.25", 1, "Which nuclear process is the energy source of stars?", "One word",
      ["fusion", "nuclear fusion", "hydrogen fusion"], ["fission", "burning", "combustion"],
      ["Fusion", "nuclear fusion", "fuson"], ["fission", "burning", "combustion", "gravity"],
      "Stars are powered by fusion.", ["fusion", "star"],
      rw={"fission": "Fission splits heavy nuclei. Stars fuse light ones.", "burning": "Burning is chemical. Stars are powered by nuclear fusion.", "combustion": "Combustion is chemical. Stars are powered by nuclear fusion."})

cols("S59-09", "P7.25", 2, "In a star like the Sun, fusion joins one kind of nucleus to make another. Choose one answer in each column.",
     [("Joins nuclei of", [o("Hydrogen", True), o("Uranium", why="Uranium nuclei split in fission."), o("Iron", why="Iron can't be fused to release energy."), o("Oxygen", why="The Sun fuses hydrogen.")]),
      ("To make", [o("Helium", True), o("Hydrogen", why="Hydrogen is the fuel."), o("Uranium", why="Fusion in the Sun makes helium."), o("Iron", why="The Sun makes helium.")])],
     "The Sun fuses hydrogen nuclei into helium.", ["fusion", "hydrogen", "helium"])

mcq("S59-10", "P7.25", 2, "Why is fusion not yet used to generate electricity on Earth?",
    [o("The temperature and pressure needed are very hard to reach.", True), o("Fusion releases less energy than it takes to make the fuel.", why="Fusion releases a lot of energy."),
     o("The hydrogen fuel it needs cannot be found on Earth.", why="Hydrogen isotopes are found in water."), o("It needs uranium, and uranium is too rare on Earth.", why="Fusion uses light nuclei, not uranium.")],
    "Fusion needs extreme temperatures and pressures that are very hard to reach and contain.", ["fusion"])

cols("S59-11", "P7.26", 2, "Why does fusion need a very high temperature? Choose one answer in each column.",
     [("Nuclei are", [o("Positively charged", True), o("Negatively charged", why="Nuclei contain protons, so they are positive."), o("Uncharged", why="Nuclei contain protons, so they are positive.")]),
      ("So they", [o("Repel each other", True), o("Attract each other", why="Like charges repel."), o("Don't affect each other", why="Like charges repel.")])],
     "Nuclei are positive and repel. High temperature gives them enough kinetic energy to get close enough to fuse.", ["fusion", "repulsion"])

mcq("S59-12", "P7.26", 3, "What does a very high temperature do in fusion?",
    [o("Nuclei move fast enough to overcome their repulsion.", True), o("It removes the positive charge from the nuclei.", why="Nuclei stay positive. They need enough energy to get close anyway."),
     o("It breaks the chemical bonds between the atoms.", why="Fusion is nuclear, not chemical."), o("It makes the positive nuclei attract each other.", why="They still repel; they just move fast enough to get close.")],
    "Hot nuclei move fast enough to get close despite the electrostatic repulsion between them.", ["fusion", "kinetic energy"])

spot("S59-13", "P7.26", 2, "A student explains why fusion is difficult.",
     ["Hydrogen nuclei are positively charged.", "Like charges attract each other.", "So nuclei need a lot of kinetic energy to get close enough to fuse."], 1,
     [o("Like charges repel each other.", True), o("Positive and negative charges attract.", why="True, but both nuclei are positive. Like charges repel."),
      o("Neutral nuclei attract each other.", why="The nuclei are positive, not neutral, and like charges repel."), o("Positive charges cancel out.", why="Charges don't cancel; like charges repel.")],
     "Positive nuclei repel, so they need high kinetic energy (high temperature) to get close.", ["repulsion", "fusion"])

mcq("S59-14", "P7.26", 2, "Why does fusion need high pressure as well as high temperature?",
    [o("Nuclei are packed closely, so they collide more often.", True), o("It gives each of the nuclei an electric charge.", why="Nuclei are already charged."),
     o("It cools the nuclei down so they can join.", why="Pressure is about how close and how often they meet."), o("It stops the nuclei from moving away.", why="They must move fast to fuse; pressure packs them close.")],
    "High pressure packs nuclei closely, so collisions that can lead to fusion are more frequent.", ["fusion", "pressure"])

mcq("S59-15", "P7.23", 2, "Which is true of fission but not of fusion?",
    [o("It leaves radioactive products.", True), o("It releases a lot of energy.", why="Both release energy."),
     o("It changes nuclei into others.", why="Both change nuclei."), o("It powers the Sun and stars.", why="The Sun is powered by fusion.")],
    "Fission of uranium makes radioactive daughter nuclei; fusion of hydrogen makes helium.", ["fission", "fusion"])

typed("S59-16", "P7.25", 2, "Which element is made when hydrogen nuclei fuse in the Sun?", "One word",
      ["helium", "he"], ["hydrogen", "uranium", "carbon"],
      ["Helium", "helim", "heluim"], ["hydrogen", "uranium", "carbon", "oxygen"],
      "Hydrogen fuses into helium.", ["fusion", "helium"])

# =====================================================================
# Extra questions so each star has about 20 different questions (John, 16 Dec: 10-question first check, fresh retries)
# =====================================================================
mcq("S53-19", "P7.7", 2, "A nucleus emits a gamma ray. Which statement is true?",
    [o("It is the same isotope, with less energy.", True),
     o("It becomes a nucleus of a different element.", why="Gamma changes neither number, so the element stays the same."),
     o("Its mass number goes down by one.", why="A gamma ray has no mass, so the mass number stays the same."),
     o("It loses one electron from its shells.", why="Gamma comes from the nucleus. It carries away energy only.")],
    "Gamma emission changes neither number: the nucleus just loses energy.", ["gamma", "nucleus"])

numeric("S53-20", "P7.8", 1, "A nucleus emits a neutron: [[{A}|{Z}|X]] → [[?|{Z}|X]] + [[1|0|n]]. What is the missing mass number?", "",
        [{"A": a, "Z": z, "answer": a - 1} for a, z in [(14, 6), (17, 7), (88, 36), (137, 53), (5, 2), (138, 54)]],
        "Top numbers balance: {A} = ? + 1, so the mass number goes down by 1.", ["nuclear equation", "neutron"], wrong_from=["A", "A-4"])

mcq("S54-17", "P7.9", 1, "A Geiger-Müller tube is moved closer to a radioactive source. What happens to the count rate?",
    [o("It goes up.", True), o("It goes down.", why="Closer to the source, more radiation enters the tube."),
     o("It stays the same.", why="More radiation reaches the tube when it is closer."), o("It drops to zero.", why="It rises: more radiation reaches the tube.")],
    "Closer to the source, more radiation enters the tube, so the count rate rises.", ["count rate", "Geiger-Müller tube"])

cols("S54-18", "P7.9", 2, "How do these detectors show ionising radiation? Choose one answer in each column.",
     [("Photographic film", [o("It darkens more with more exposure", True), o("It shows a count rate at each moment", why="Film builds up a record over time; it gives no live count.")]),
      ("Geiger-Müller tube", [o("It shows a count rate at each moment", True), o("It darkens more with more exposure", why="That is photographic film. The tube and counter give a count rate.")])],
     "Film darkens to record total exposure. A Geiger-Müller tube with a counter gives the count rate now.", ["photographic film", "Geiger-Müller tube"])

mcq("S54-19", "P7.10", 2, "Which of these is a man-made source of background radiation?",
    [o("Medical X-rays and scans", True), o("Radon gas from rocks", why="Radon is natural."),
     o("Cosmic rays from space", why="Cosmic rays are natural."), o("Carbon-14 in our food", why="Carbon-14 is made naturally in the atmosphere.")],
    "Most background is natural. Man-made sources include medical uses, nuclear waste and fallout.", ["background radiation"])

mcq("S54-20", "P7.10", 2, "Background radiation is higher in some areas built on granite. Why?",
    [o("Granite gives off more radon gas.", True), o("Granite reflects cosmic rays.", why="Rock doesn't reflect cosmic rays. Granite contains uranium, which decays to radon."),
     o("Granite absorbs less sunlight.", why="Sunlight is not ionising radiation."), o("Granite areas have more X-rays.", why="X-rays come from medical uses, not rock.")],
    "Granite contains uranium, which decays to radon gas. Radon is the biggest natural source.", ["radon", "background radiation"])

mcq("S56-19", "P7.14", 2, "A gamma tracer is added to water in an underground pipe to find a leak. Why gamma?",
    [o("It can pass through soil to a detector.", True), o("It is the most ionising, so it is easy to find.", why="Gamma is the least ionising. It's used because it penetrates soil."),
     o("It has the longest half-life, so it lasts.", why="Half-life belongs to an isotope, not to a type of radiation."), o("It is absorbed by the water in the pipe.", why="It must get out of the pipe and through the soil.")],
    "The radiation has to get through the soil to a detector above, so gamma is used. The tracer needs a short half-life.", ["tracer", "gamma"])

mcq("S56-20", "P7.16", 2, "A tracer is put inside a patient's body. What half-life should it have?",
    [o("A few hours", True), o("A few seconds", why="It would decay before it could be detected."),
     o("Many years", why="It would keep irradiating the patient for years."), o("Millions of years", why="Its activity would be too low to detect, and it would stay in the body.")],
    "Long enough to do the scan, short enough that the patient isn't exposed for long: hours.", ["tracer", "half-life"])

typed("S57-14", "P7.17", 2, "Fission and fusion release energy from nuclei. Name one other nuclear process that releases energy.", "One or two words",
      ["radioactive decay", "decay", "nuclear decay", "alpha decay", "beta decay", "gamma emission", "radioactivity"], ["fusion", "fission", "ionisation"],
      ["radioactive decay", "Decay", "alpha decay"], ["fusion", "fission", "burning", "ionisation"],
      "Fission, fusion and radioactive decay all release energy from the nucleus.", ["radioactive decay", "fission", "fusion"],
      rw={"fusion": "Fusion is already named in the question.", "fission": "Fission is already named in the question.", "ionisation": "Ionisation happens in atoms the radiation hits. It's not a nuclear process."})

mcq("S57-15", "P7.17", 2, "Where does the energy released in fission come from?",
    [o("The nuclear store of the nucleus", True), o("The chemical store of the fuel", why="Chemical energy comes from bonds between atoms. Fission is nuclear."),
     o("The kinetic store of the neutron", why="The neutron starts the fission, but the energy comes from the nucleus."), o("The thermal store of the reactor", why="The reactor gets hot because of fission, not the other way round.")],
    "Fission transfers energy from the nuclear store of the nucleus, mostly into the kinetic store of the products.", ["fission", "energy store"])

spot("S57-16", "P7.18", 2, "A student describes where the energy from fission goes.",
     ["A uranium-235 nucleus absorbs a neutron.", "It splits into two daughter nuclei and some neutrons.", "Most of the energy is released as gamma radiation.", "The fast-moving products heat the reactor core."], 2,
     [o("Most of the energy is kinetic energy of the products.", True), o("Chemical energy is stored in the new nuclei.", why="Fission is nuclear, not chemical. The energy goes to the kinetic store of the products."),
      o("Most of the energy is light given out by the products.", why="The energy goes mainly to the kinetic store of the fission products."), o("Most of the energy is mass taken in by the products.", why="Energy is released as kinetic energy of the products.")],
     "Most of the energy from fission is the kinetic energy of the daughter nuclei and neutrons. They then heat the core.", ["fission", "kinetic energy"])

mcq("S57-17", "P7.18", 2, "Why does fission make the reactor core hot?",
    [o("The fast products collide with atoms around them.", True), o("The uranium fuel burns, like coal in a furnace.", why="Nothing burns. Fission is a nuclear change."),
     o("The control rods rub against the fuel rods.", why="Heat comes from the fast fission products slowing down."), o("Gamma rays are a kind of heat that spreads out.", why="Most of the energy is the kinetic energy of the products.")],
    "The fission products move fast. As they collide with nearby atoms, their kinetic energy becomes thermal energy.", ["fission", "kinetic energy"])

numeric("S57-18", "P7.19", 3, "[[235|92|U]] absorbs a neutron and splits into [[{A1}|{Z1}|{X1}]], one other nucleus and {k} neutrons. What is the mass number of the other nucleus?", "",
        [{"A1": a1, "Z1": z1, "X1": x1, "k": 236 - a1 - a2, "answer": a2} for a1, z1, x1, a2, z2, x2 in FISS],
        "Top numbers: 235 + 1 = 236. Take off the first nucleus and the neutrons: what's left is the other nucleus.", ["fission", "daughter nuclei"],
        wrong_from=["235-A1-k", "236-A1"])

typed("S57-19", "P7.19", 1, "When uranium-235 splits, two daughter nuclei are made. Which particles are also released?", "One word",
      ["neutrons", "neutron", "2 or 3 neutrons", "two or three neutrons", "free neutrons"], ["protons", "proton", "electrons", "electron", "alpha particles"],
      ["neutrons", "Neutrons", "2 or 3 neutrons", "nuetrons"], ["protons", "electrons", "alpha particles", "photons"],
      "Fission releases 2 or 3 neutrons, which can cause more fissions.", ["fission", "neutron"],
      rw={"protons": "The protons stay in the daughter nuclei. Fission releases neutrons.", "electrons": "Electrons are not released by fission. Neutrons are."})

twotier("S57-20", "P7.17", 2, "Uranium decays slowly in rocks, without splitting.",
        "Does this radioactive decay release energy?",
        [o("Yes", True), o("No", why="Decay releases energy: the radiation carries it away.")],
        "Why?",
        [o("The radiation carries energy away from the nucleus.", True, sup="Yes"),
         o("Decay is random, so it releases energy at random.", why="Randomness isn't the reason. The radiation carries energy from the nucleus.", sup="Yes"),
         o("Only fission and fusion release nuclear energy.", why="Radioactive decay is also a source of nuclear energy.", sup="No"),
         o("The nucleus does not split, so no energy changes.", why="The nucleus doesn't need to split. Emitting radiation releases energy.", sup="No")],
        "Radioactive decay releases energy from the nucleus, carried by the radiation. It is how the Earth's interior stays hot.", ["radioactive decay", "energy"])

mcq("S58-17", "P7.20", 3, "A reactor runs at a steady rate. What is true about the neutrons from each fission?",
    [o("On average, one causes one more fission.", True),
     o("They all go on to cause more fissions.", why="Then the rate would grow quickly, out of control."),
     o("None of them cause another fission.", why="Then the chain reaction would stop."),
     o("They are all absorbed by the moderator.", why="The moderator slows neutrons; control rods absorb the extras.")],
    "Steady rate: on average one neutron from each fission causes one more fission. Control rods absorb the rest.", ["chain reaction", "control rods"])

twotier("S58-18", "P7.21", 3, "The moderator is removed from a reactor. The control rods are not moved.",
        "What happens to the rate of fission?",
        [o("It falls", True), o("It rises", why="Fast neutrons are less likely to be absorbed by U-235, so there are fewer fissions."),
         o("It stays the same", why="The moderator's job is to slow neutrons so that they cause fission.")],
        "Why?",
        [o("Fast neutrons are less likely to be absorbed by U-235.", True, sup="It falls"),
         o("The moderator absorbs neutrons, so removing it frees more.", why="That's the control rods. The moderator slows neutrons down.", sup="It rises"),
         o("Faster neutrons hit nuclei harder, so they cause more fissions.", why="U-235 absorbs slow neutrons more easily, not fast ones.", sup="It rises"),
         o("The moderator only cools the core, so nothing changes.", why="The moderator slows neutrons so they can cause fission.", sup="It stays the same")],
        "Without the moderator, neutrons stay fast and are less likely to be absorbed by U-235, so fewer fissions happen.", ["moderator", "fission"])

cols("S58-19", "P7.21", 2, "Match each part of a reactor to its job. Choose one answer in each column.",
     [("Control rods", [o("Absorb neutrons", True), o("Slow neutrons down", why="That's the moderator."), o("Absorb escaping radiation", why="That's the shielding.")]),
      ("Moderator", [o("Slow neutrons down", True), o("Absorb neutrons", why="That's the control rods."), o("Absorb escaping radiation", why="That's the shielding.")]),
      ("Shielding", [o("Absorb escaping radiation", True), o("Absorb neutrons", why="Control rods absorb neutrons inside the core."), o("Slow neutrons down", why="That's the moderator.")])],
     "Control rods absorb neutrons, the moderator slows them, the shielding absorbs radiation that escapes the core.", ["control rods", "moderator", "shielding"])

typed("S58-20", "P7.22", 2, "Name one type of radiation from a reactor core that the thick shielding must absorb.", "One or two words",
      ["gamma", "gamma rays", "gamma radiation", "neutrons", "neutron", "γ"], ["alpha", "beta", "alpha particles", "beta particles"],
      ["gamma", "Neutrons", "gamma rays", "gama"], ["alpha", "beta", "x-rays", "heat"],
      "Gamma rays and neutrons get through a lot of material, so the shielding must be thick concrete and steel.", ["shielding", "gamma", "neutron"],
      rw={"alpha": "Alpha is stopped by paper, so it doesn't need thick shielding.", "beta": "Beta is stopped by a few mm of aluminium.",
          "alpha particles": "Alpha is stopped by paper, so it doesn't need thick shielding.", "beta particles": "Beta is stopped by a few mm of aluminium."})

mcq("S59-17", "P7.24", 2, "Which of these is a fusion reaction?",
    [o("[[1|1|H]] + [[2|1|H]] → [[3|2|He]]", True),
     o("[[235|92|U]] + [[1|0|n]] → [[141|56|Ba]] + [[92|36|Kr]] + 3 [[1|0|n]]", why="A large nucleus splits: that's fission."),
     o("[[226|88|Ra]] → [[222|86|Rn]] + [[4|2|α]]", why="One nucleus emits an alpha particle: that's radioactive decay."),
     o("[[14|6|C]] → [[14|7|N]] + [[0|−1|β]]", why="One nucleus emits a beta particle: that's radioactive decay.")],
    "Fusion: two small nuclei join to make a larger one.", ["fusion", "nuclear equation"])

twotier("S59-18", "P7.24", 3, "Two small nuclei fuse to make one larger nucleus.",
        "Compare the mass of the new nucleus with the total mass of the two small nuclei.",
        [o("Less", True), o("More", why="Some mass is lost, and the energy released comes from it."), o("The same", why="In fusion a little mass is lost as energy is released.")],
        "Why?",
        [o("The missing mass is released as energy.", True, sup="Less"),
         o("Nothing is ever lost or gained in a reaction.", why="In nuclear reactions a little mass is lost, and energy is released.", sup="The same"),
         o("Joining them takes in energy from outside.", why="Fusion releases energy; it doesn't take it in.", sup="More"),
         o("A larger nucleus must be heavier than two.", why="It is larger than each one, but lighter than the two together.", sup="More")],
        "Fusion makes a larger nucleus with slightly less mass than the nuclei that joined. The lost mass is released as energy.", ["fusion", "mass"])

mcq("S59-19", "P7.25", 1, "Where does a star get the energy it gives out?",
    [o("Fusion of nuclei in its core", True), o("Fission of uranium in its core", why="Stars are powered by fusion of light nuclei."),
     o("Burning of gases at its surface", why="Stars don't burn like a fire. Fusion powers them."), o("Decay of radioactive rocks", why="Stars are powered by fusion.")],
    "Stars are powered by nuclear fusion, mainly hydrogen into helium.", ["fusion", "star"])

typed("S59-20", "P7.26", 2, "Two hydrogen nuclei approach each other. What pushes them apart and makes fusion hard?", "Two words",
      ["electrostatic repulsion", "repulsion", "electrostatic force", "electric repulsion", "electrostatic forces", "electrical repulsion", "like charges repel", "charge repulsion"],
      ["gravity", "attraction", "strong force", "magnetism"],
      ["electrostatic repulsion", "repulsion", "electrostatic force", "electrostatic repulshun"], ["gravity", "attraction", "strong force", "magnetism"],
      "Both nuclei are positive, so electrostatic repulsion pushes them apart. They need a high temperature to get close enough.", ["electrostatic repulsion", "fusion"],
      rw={"gravity": "Gravity pulls things together. The push apart is electrostatic repulsion.", "attraction": "Both nuclei are positive, so they repel.",
          "magnetism": "It's an electric force: like charges repel."})
