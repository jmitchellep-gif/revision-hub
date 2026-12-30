# Radioactivity stars S52-S54 and S56-S59. Run by build_radioactivity.py (shares its add(), o() and split()).
# Original questions; misconceptions from the private exam analysis. Rules: data/questions/README.md.

def mcq(id, spec, level, stem, options, fb, kt, **k):
    add(id=id, star=id[:3], spec=spec, type="mcq", level=level, stem=stem, options=options, feedback=fb, key_terms=kt, **k)

def multi(id, spec, level, stem, options, fb, kt, pick="all"):
    add(id=id, star=id[:3], spec=spec, type="multi", pick=pick, level=level, stem=stem, options=options, feedback=fb, key_terms=kt)

def cols(id, spec, level, stem, columns, fb, kt):
    add(id=id, star=id[:3], spec=spec, type="columns", level=level, stem=stem,
        columns=[{"q": q, "options": opts} for q, opts in columns], feedback=fb, key_terms=kt)

def typed(id, spec, level, stem, hint, accept, reject, right, wrong, fb, kt, rw=None, suggest=None, model=None):
    """model: the answer shown to students after marking, when accept[0] is not the clean, usual wording (it must mark right)."""
    t = {"right": right, "wrong": wrong}
    if suggest:
        t["suggest"] = suggest
    d = dict(id=id, star=id[:3], spec=spec, type="typed", level=level, stem=stem, answer_hint=hint, accept=accept,
             reject=reject, tests=t, feedback=fb, key_terms=kt)
    if rw:
        d["reject_why"] = rw
    if model:
        d["model"] = model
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
    [o("It removes electrons from atoms.", True),
     o("It splits atoms into smaller atoms.", why="Splitting happens to nuclei, in fission. Ionising radiation removes electrons from atoms."),
     o("It makes stable nuclei become radioactive.", why="Ionising does not mean making things radioactive. It means removing electrons from atoms."),
     o("It adds electrons to atoms.", why="An older mark scheme allowed this, but the current one rejects it: ionising radiation removes electrons from atoms.")],
    "Ionising radiation removes electrons from atoms, turning them into ions.", ["ionising", "ion", "electron"])

multi("S52-03", "P7.4", 1, "Which of these can be emitted by an unstable nucleus in radioactive decay? Choose all that apply.",
      [o("Alpha particles", True), o("Beta particles", True), o("Gamma rays", True),
       o("Neutrons", True),
       o("Visible light", why="Visible light is not one of the radiations from decay."),
       o("Electrons from the outer shell", why="A beta particle is an electron made in the nucleus, not one from the outer shell.")],
      "Unstable nuclei can emit alpha particles, beta particles, gamma rays and neutrons.", ["alpha", "beta", "gamma", "neutron"])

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

cols("S52-08", "P7.5", 1, "What is the thinnest absorber here that is enough for each type of radiation? Choose one answer in each column.",
     [("Stops alpha", [o("A sheet of paper", True), o("A few mm of aluminium", why="This would stop alpha too, but a sheet of paper is already enough."),
                       o("Several cm of lead", why="This would stop alpha too, but a sheet of paper is already enough.")]),
      ("Stops beta", [o("A few mm of aluminium", True), o("A sheet of paper", why="Beta passes through paper."),
                      o("Several cm of lead", why="This would stop beta too, but a few mm of aluminium is already enough.")]),
      ("Greatly reduces gamma", [o("Several cm of lead", True), o("A sheet of paper", why="Gamma passes straight through paper."),
                               o("A few mm of aluminium", why="Gamma passes through aluminium. Thick lead or concrete reduces it.")])],
     "Paper stops alpha. A few mm of aluminium stops beta. Thick lead or concrete greatly reduces gamma.", ["penetrating", "absorb"])

cols("S52-09", "P7.5", 2, "How strongly does each type of radiation ionise? Choose one answer in each column.",
     [("Alpha", [o("Strongly", True), o("Moderately", why="Alpha is the most strongly ionising."), o("Weakly", why="Alpha is the most strongly ionising.")]),
      ("Beta", [o("Moderately", True), o("Strongly", why="Alpha is more ionising than beta."), o("Weakly", why="Gamma is less ionising than beta.")]),
      ("Gamma", [o("Weakly", True), o("Strongly", why="Gamma is the least ionising."), o("Moderately", why="Gamma is the least ionising.")])],
     "The more strongly a radiation ionises, the less penetrating it is: alpha most ionising, gamma least.", ["ionising"])

mcq("S52-10", "P7.5", 3,
    "A detector near a source reads: no absorber 240, paper 238, 5 mm aluminium 28, 2 cm lead 28 counts per minute. Background is 28 counts per minute. What does the source emit?",
    [o("Beta only", True),
     o("Alpha only", why="Paper made almost no difference, so there is no alpha."),
     o("Gamma only", why="With aluminium the count fell to background, so there is no gamma."),
     o("Alpha and gamma", why="Paper made almost no difference (no alpha) and aluminium brought the count to background (no gamma)."),
     o("Beta and gamma", why="Aluminium already brought the count down to background (28), and lead made no further difference, so there is no gamma.")],
    "Work through each absorber: paper made almost no difference (no alpha); aluminium stopped almost everything (beta); with aluminium and with lead the count was just background (no gamma).",
    ["penetrating", "background radiation"])

typed("S52-11", "P7.5", 1, "An alpha particle is the same as the nucleus of which element?", "One word",
      ["helium", "he", "helium nucleus", "a helium nucleus", "helium 4", "helium four", "he 4", "4he", "helium 4 nucleus", "helium four nucleus"], ["hydrogen", "helium atom", "lithium"],
      ["Helium", "helium nucleus", "helim", "heluim", "helium-4", "He-4", "helium-4 nucleus"], ["hydrogen", "helium atom", "uranium", "carbon", "helium-3"],
      "An alpha particle is a helium nucleus: 2 protons and 2 neutrons, with no electrons.", ["alpha particle", "helium nucleus"],
      rw={"helium atom": "Close, but an atom has electrons. An alpha particle is a helium nucleus.", "hydrogen": "A hydrogen nucleus has one proton. Alpha has 2 protons and 2 neutrons."})

typed("S52-12", "P7.5", 1, "Which of alpha, beta and gamma is an electromagnetic wave?", "One word",
      ["gamma", "gamma rays", "gamma ray", "gamma radiation", "γ"], ["alpha", "beta"],
      ["Gamma", "gamma rays", "gama", "gamma radiation"], ["alpha", "beta", "x-ray", "light"],
      "Gamma rays are high-frequency electromagnetic waves.", ["gamma", "electromagnetic wave"],
      rw={"alpha": "Alpha is a particle (2 protons and 2 neutrons).", "beta": "Beta is a particle (a fast electron)."})

spot("S52-13", "P7.5", 2, "A student describes alpha particles.",
     ["Alpha particles are helium atoms.", "They have a charge of +2.", "They are strongly ionising.", "So they are stopped by a sheet of paper."], 0,
     [o("Alpha particles are helium nuclei.", True),
      o("Alpha particles are helium ions with one electron.", why="An alpha particle has no electrons at all. It is a helium nucleus, with charge +2."),
      o("Alpha particles are hydrogen nuclei.", why="A hydrogen nucleus has one proton. Alpha has 2 protons and 2 neutrons, like a helium nucleus."),
      o("Alpha particles are pairs of hydrogen nuclei.", why="An alpha particle is one helium nucleus, 2 protons and 2 neutrons held together, not two separate hydrogen nuclei.")],
     "Alpha particles are helium nuclei: no electrons. 'Helium atom' doesn't get the mark.", ["alpha particle", "helium nucleus"])

mcq("S52-14", "P7.5", 2, "Alpha particles travel only a few centimetres in air. Why?",
    [o("They ionise strongly, so they lose energy quickly.", True),
     o("They are large, so they bounce off air molecules.", why="Alpha is stopped because it ionises strongly and loses energy, not by bouncing."),
     o("They are uncharged, so air molecules absorb them.", why="Alpha is charged (+2). That's why it ionises so strongly."),
     o("They are waves, so they spread out in the air.", why="Alpha is a particle, not a wave.")],
    "Alpha ionises strongly, so it loses its energy over a short distance and is stopped quickly.", ["ionising", "penetrating"])

mcq("S52-15", "P7.6", 1, "In the penetration practical, why is the count rate measured with no source present first?",
    [o("To find the background count, so it can be subtracted", True),
     o("To warm up the Geiger-Müller tube, so it reads correctly", why="The reading with no source is the background count."),
     o("To find the half-life, so the source can be named", why="Half-life is not measured in this practical."),
     o("To check the absorbers, so the test is fair", why="No absorber or source is used for this reading: it is background.")],
    "Measure background first, with the source far away, then subtract it from every reading.", ["background radiation", "count rate"])

numeric("S52-16", "P7.6", 1, "With {mat} between a source and the detector, the count rate is {R} counts per minute. Background is {B} counts per minute. What is the corrected count rate?",
        "counts per minute",
        [{"mat": m, "R": r, "B": b, "answer": r - b} for m, r, b in [("a sheet of paper", 180, 20), ("3 mm of aluminium", 95, 25), ("a sheet of paper", 312, 18), ("2 cm of lead", 41, 23), ("1 mm of aluminium", 260, 30), ("a sheet of paper", 150, 22)]],
        "Corrected count rate = reading − background.", ["background radiation", "count rate"], wrong_from=["R+B", "B-R"])
work("S52-16", "Take the background away from the reading.\ncorrected count rate = {R} − {B}\ncorrected count rate = {xA} counts per minute")

cols("S52-17", "P7.6", 2, "A student puts sheets of different materials, all the same thickness, between a source and a detector and records the count rate each time. Choose one answer in each column.",
     [("Independent variable", [o("Absorber material", True), o("Count rate", why="The count rate is measured: it is the dependent variable."),
                                o("Distance from source to detector", why="Distance is kept the same: it is a control variable.")]),
      ("Dependent variable", [o("Count rate", True), o("Absorber material", why="The absorber is what the student changes."),
                              o("Distance from source to detector", why="Distance is kept the same.")]),
      ("Control variable", [o("Distance from source to detector", True), o("Count rate", why="The count rate is what is measured."),
                            o("Absorber material", why="The absorber is what is changed.")])],
     "Change the absorber (independent), measure the count rate (dependent), keep the distance and the absorber thickness the same (control).",
     ["independent variable", "dependent variable", "control variable"])

mcq("S52-18", "P7.6", 1, "Which is a sensible way to handle a radioactive source in the practical?",
    [o("Use tongs, and keep it at arm's length.", True),
     o("Hold it in gloved hands, and only briefly.", why="Gloves don't stop beta or gamma, and your hands would be very close to it. Use tongs, at arm's length."),
     o("Wear a lab coat, then hold it by hand.", why="A lab coat doesn't block the radiation. Use tongs."),
     o("Use short tongs, and hold it close to read its label.", why="Holding it close to your face raises the dose. Use tongs, keep it at arm's length and point it away from you.")],
    "Tongs, distance and short handling time keep the dose low. Return the source to its box straight away.", ["safety", "distance"])

spot("S52-19", "P7.6", 2, "A student interprets their results. Background is 30 counts per minute.",
     ["With 5 mm aluminium: 31 counts per minute.", "With 2 cm lead: 30 counts per minute.",
      "No reading was taken with paper, so alpha can't be ruled out.", "Lead made no difference, so the source emits gamma."], 3,
     [o("Both readings are background, so there is no gamma.", True),
      o("Aluminium let nothing through, so there is no beta.", why="Aluminium stops beta, so nothing getting through is just what you'd see if the source did emit beta."),
      o("Lead lowered the count by 1, so there is a little gamma.", why="A change of 1 count per minute is just random variation. Both readings are background, so there is no gamma."),
      o("Lead made no difference, so the source emits only beta.", why="These readings only show that nothing gets through aluminium. Without a reading with paper you can't rule out alpha.")],
     "With aluminium the count is already at background, so nothing gets through: there is no gamma. Lead can't lower it any further.", ["penetrating", "gamma", "background radiation"])

cols("S52-20", "P7.5", 2, "Put alpha, beta and gamma in order of how penetrating they are. Choose one answer in each column.",
     [("Most penetrating", [o("Gamma", True), o("Beta", why="Beta is stopped by a few mm of aluminium. Gamma gets through, and it takes thick lead to reduce it greatly."),
                            o("Alpha", why="Alpha is the least penetrating: paper stops it.")]),
      ("In between", [o("Beta", True), o("Gamma", why="Gamma is the most penetrating: it gets through aluminium."),
                      o("Alpha", why="Alpha is the least penetrating: paper stops it.")]),
      ("Least penetrating", [o("Alpha", True), o("Beta", why="Beta gets through paper. Alpha doesn't."),
                             o("Gamma", why="Gamma is the most penetrating, not the least.")])],
     "Most penetrating: gamma, then beta, then alpha. Ionising power runs the opposite way.", ["penetrating"])

twotier("S52-21", "P7.5", 2, "Beta particles are more penetrating than alpha particles.",
        "Which ionises more strongly?",
        [o("Alpha", True), o("Beta", why="Alpha ionises more strongly; that's why it is stopped so quickly.")],
        "Why?",
        [o("A strong ioniser loses its energy quickly, so it doesn't get far.", True, sup="Alpha"),
         o("Alpha moves faster, so it meets more atoms each second.", why="Alpha is slower than beta. It ionises strongly because of its +2 charge, so it loses its energy quickly.", sup="Alpha"),
         o("The more penetrating radiation must ionise more on its way through.", why="It's the other way round: weak ionisers keep their energy and go further.", sup="Beta"),
         o("Beta is faster, so it knocks off more electrons.", why="Speed alone doesn't make it ionise more. Alpha ionises far more strongly.", sup="Beta")],
        "Strong ionisers lose energy fast, so they don't penetrate far. Alpha: most ionising, least penetrating.", ["ionising", "penetrating"])

# =====================================================================
# S53 Nuclear equations (P7.7 effect of each decay, P7.8 balancing)
# =====================================================================
cols("S53-01", "P7.7", 1, "How does alpha decay change a nucleus? Choose one answer in each column.",
     [("Mass number", [o("Decreases by 4", True), o("Decreases by 2", why="An alpha particle has 4 nucleons."), o("Increases by 1", why="A nucleus loses particles in alpha decay."), o("Stays the same", why="It loses 4 nucleons.")]),
      ("Atomic number", [o("Decreases by 2", True), o("Decreases by 4", why="Alpha has 2 protons, so the atomic number falls by 2."), o("Increases by 1", why="That happens in beta decay."), o("Stays the same", why="It loses 2 protons.")])],
     "Alpha decay: mass number − 4; atomic number − 2.", ["alpha decay", "mass number", "atomic number"])

cols("S53-02", "P7.7", 1, "How does beta decay change a nucleus? Choose one answer in each column.",
     [("Mass number", [o("Stays the same", True), o("Decreases by 4", why="That's alpha decay."), o("Increases by 1", why="The number of nucleons doesn't change in beta decay."), o("Decreases by 1", why="That's neutron emission.")]),
      ("Atomic number", [o("Increases by 1", True), o("Decreases by 2", why="That's alpha decay."), o("Stays the same", why="A neutron becomes a proton, so the atomic number increases."), o("Decreases by 1", why="A neutron changes into a proton: one more proton.")])],
     "Beta decay: a neutron becomes a proton. Mass number unchanged, atomic number + 1.", ["beta decay", "atomic number"])

cols("S53-03", "P7.7", 1, "How does gamma emission change a nucleus? Choose one answer in each column.",
     [("Mass number", [o("Stays the same", True), o("Decreases by 4", why="A gamma ray carries away energy, not protons or neutrons."), o("Increases by 1", why="A gamma ray carries away energy, not protons or neutrons."), o("Decreases by 1", why="A gamma ray carries away energy, not protons or neutrons.")]),
      ("Atomic number", [o("Stays the same", True), o("Decreases by 2", why="Gamma has no charge."), o("Increases by 1", why="Gamma has no charge."), o("Decreases by 1", why="Gamma has no charge.")])],
     "Gamma is energy given out as a wave: no change to mass number or atomic number.", ["gamma"])

cols("S53-04", "P7.7", 2, "How does neutron emission change a nucleus? Choose one answer in each column.",
     [("Mass number", [o("Decreases by 1", True), o("Decreases by 4", why="Only one nucleon leaves."), o("Stays the same", why="A neutron is a nucleon, so the mass number falls by 1."), o("Increases by 4", why="The nucleus loses a neutron.")]),
      ("Atomic number", [o("Stays the same", True), o("Decreases by 1", why="A neutron is not a proton."), o("Increases by 1", why="No proton is added."), o("Decreases by 2", why="No protons leave.")])],
     "Neutron emission: mass number − 1, atomic number unchanged.", ["neutron", "mass number"])

mcq("S53-05", "P7.7", 2, "A nucleus decays. Its atomic number increases by 1 and its mass number stays the same. What did it emit?",
    [o("A beta particle", True), o("An alpha particle", why="Alpha lowers the mass number by 4."),
     o("A gamma ray", why="Gamma changes neither number."), o("A neutron", why="Neutron emission lowers the mass number by 1.")],
    "Atomic number + 1 with no change in mass number: beta decay.", ["beta decay"])

mcq("S53-06", "P7.7", 3, "What happens inside a nucleus in beta decay?",
    [o("A neutron changes into a proton, and an electron is emitted.", True),
     o("A proton changes into a neutron, and an electron is emitted.", why="Then the atomic number would fall. In beta decay it rises by 1."),
     o("A neutron changes into a proton, and a shell electron is lost.", why="The beta particle is made in the nucleus, not taken from a shell."),
     o("A proton changes into a neutron, and a shell electron is lost.", why="A neutron becomes a proton, and the electron comes from the nucleus.")],
    "In beta decay a neutron turns into a proton and a fast electron (the beta particle) leaves the nucleus.", ["beta decay", "neutron", "proton"])

typed("S53-07", "P7.7", 1, "Which type of radiation from a nucleus leaves both the mass number and the atomic number unchanged?", "One word",
      ["gamma", "gamma rays", "gamma ray", "gamma radiation", "gamma emission", "γ"], ["alpha", "beta", "neutron"],
      ["Gamma", "gamma ray", "gama"], ["alpha", "beta", "neutron", "x-ray"],
      "Gamma has no mass and no charge, so neither number changes.", ["gamma"],
      rw={"alpha": "Alpha lowers both numbers.", "beta": "Beta raises the atomic number by 1.", "neutron": "Neutron emission lowers the mass number by 1."})

ALPHA = [(238, 92, "U", "Th"), (226, 88, "Ra", "Rn"), (210, 84, "Po", "Pb"), (241, 95, "Am", "Np"), (230, 90, "Th", "Ra"), (239, 94, "Pu", "U")]
BETA = [(14, 6, "C", "N"), (90, 38, "Sr", "Y"), (131, 53, "I", "Xe"), (137, 55, "Cs", "Ba"), (60, 27, "Co", "Ni"), (40, 19, "K", "Ca")]
AB = [(238, 92, "U", "Pa"), (232, 90, "Th", "Ac"), (237, 93, "Np", "U"), (235, 92, "U", "Pa")]   # real chains: Th-234, Ra-228, Pa-233, Th-231 are beta emitters
add(id="S53-08a", star="S53", spec="P7.8", type="nuclide", errors={"swap": "The numbers are the wrong way round: the mass number goes on top and the atomic number below."}, level=1, band="alpha decay",
    stem="[[{A}|{Z}|{X}]] → ? + [[4|2|α]]. Complete the symbol for the new nucleus.", symbol="{Y}",
    variants=[{"A": a, "Z": z, "X": x, "Y": y, "answer": {"A": a - 4, "Z": z - 2},
               "common": [{"A": a - 2, "Z": z - 4, "why": "The 4 comes off the mass number and the 2 off the atomic number."},
                          {"A": a - 4, "Z": z, "why": "Alpha takes 2 protons, so the atomic number falls by 2 as well."},
                          {"A": a + 4, "Z": z + 2, "why": "The nucleus loses the alpha particle, so both numbers decrease."}]} for a, z, x, y in ALPHA],
    feedback="Mass numbers must add up on both sides, and so must atomic numbers: A − 4 and Z − 2.", key_terms=["nuclear equation", "alpha decay"])
add(id="S53-08b", star="S53", spec="P7.8", type="nuclide", errors={"swap": "The numbers are the wrong way round: the mass number goes on top and the atomic number below."}, level=2, band="beta decay",
    stem="[[{A}|{Z}|{X}]] → ? + [[0|−1|β]]. Complete the symbol for the new nucleus.", symbol="{Y}",
    variants=[{"A": a, "Z": z, "X": x, "Y": y, "answer": {"A": a, "Z": z + 1},
               "common": [{"A": a, "Z": z - 1, "why": "The atomic numbers must balance: old atomic number = new atomic number + (−1), so the new one is 1 more. Beta raises the atomic number by 1."},
                          {"A": a - 1, "Z": z + 1, "why": "A beta particle has mass number 0, so the mass number doesn't change."}]} for a, z, x, y in BETA],
    feedback="The beta particle is [[0|−1|β]]. To balance the atomic numbers the new nucleus has one more proton.", key_terms=["nuclear equation", "beta decay"])
add(id="S53-08c", star="S53", spec="P7.8", type="nuclide", errors={"swap": "The numbers are the wrong way round: the mass number goes on top and the atomic number below."}, level=3, band="alpha then beta",
    stem="[[{A}|{Z}|{X}]] emits an alpha particle, then the new nucleus emits a beta particle. Complete the symbol for the final nucleus.", symbol="{Y}",
    variants=[{"A": a, "Z": z, "X": x, "Y": y, "answer": {"A": a - 4, "Z": z - 1},
               "common": [{"A": a - 4, "Z": z - 2, "why": "That is after the alpha only. The beta then adds 1 to the atomic number."},
                          {"A": a - 4, "Z": z - 3, "why": "Beta decay adds 1 to the atomic number; it doesn't take 1 away."}]} for a, z, x, y in AB],
    feedback="Alpha: A − 4, Z − 2. Then beta: A same, Z + 1. Overall A − 4, Z − 1.", key_terms=["nuclear equation"])

FISS = [(141, 56, "Ba", 92, 36, "Kr"), (140, 54, "Xe", 94, 38, "Sr"), (137, 55, "Cs", 96, 37, "Rb"), (144, 56, "Ba", 89, 36, "Kr")]
numeric("S53-09", "P7.8", 3, "A uranium-235 nucleus absorbs a neutron and splits: [[235|92|U]] + [[1|0|n]] → [[{A1}|{Z1}|{X1}]] + [[{A2}|{Z2}|{X2}]] + x [[1|0|n]]. How many neutrons are released?", "neutrons",
        [{"A1": a1, "Z1": z1, "X1": x1, "A2": a2, "Z2": z2, "X2": x2, "answer": 236 - a1 - a2} for a1, z1, x1, a2, z2, x2 in FISS],
        "Mass numbers on the left: 235 + 1 = 236. Take off the two nuclei; what's left is the number of neutrons. Don't forget the neutron on the left.",
        ["nuclear equation", "fission"], wrong_from=["235-A1-A2"])
work("S53-09", "Mass numbers balance. Don't forget the neutron on the left; what's left after the two nuclei is the number of neutrons.\n"
     "mass number on left = 235 + 1\nmass number on left = 236\nneutrons = 236 − {A1} − {A2}\nneutrons = {xA}")

CHAIN = [(230, 90, "Th", 222, 86, "Rn"), (226, 88, "Ra", 218, 84, "Po"), (234, 92, "U", 226, 88, "Ra"), (234, 92, "U", 222, 86, "Rn")]
numeric("S53-10", "P7.8", 3, "[[{A}|{Z}|{X}]] decays to [[{B}|{W}|{Y}]] by emitting alpha particles only. How many alpha particles are emitted?", "alpha particles",
        [{"A": a, "Z": z, "X": x, "B": b, "W": w, "Y": y, "answer": (a - b) // 4} for a, z, x, b, w, y in CHAIN],
        "Each alpha takes 4 off the mass number: (difference in mass number) ÷ 4. Check: the atomic number falls by 2 each time.",
        ["alpha decay", "nuclear equation"], wrong_from=["A-B", "(Z-W)"])
work("S53-10", "Each alpha takes 4 off the mass number. Check: the atomic number falls by 2 each time.\n"
     "alpha particles = ({A} − {B}) ÷ 4\nalpha particles = {xd} ÷ 4\nalpha particles = {xA}", lambda v: {"xd": v["A"] - v["B"]})

mcq("S53-11", "P7.8", 2, "[[{A}|{Z}|{X}]] → [[{A}|{Z1}|{Y}]] + particle P. What are the mass number and atomic number of particle P?",
    [o("Mass number 0, atomic number −1", True),
     o("Mass number 0, atomic number +1", why="The atomic numbers must balance. The new nucleus has 1 more, so P must have −1."),
     o("Mass number −1, atomic number 0", why="The mass numbers already balance, so P has mass number 0. The −1 is its atomic number."),
     o("Mass number 1, atomic number 0", why="That is a neutron. The mass number didn't change, so P has mass number 0.")],
    "Balance each row. Mass numbers: nothing is lost, so P has mass number 0. Atomic numbers: the new nucleus has 1 more, so P has atomic number −1. P is a beta particle, [[0|−1|β]].", ["nuclear equation", "beta decay"],
    variants=[{"A": a, "Z": z, "X": x, "Z1": z + 1, "Y": y} for a, z, x, y in BETA],
    not_with=["S53-08", "S53-13"])   # S53-08b's stem and S53-13's options show [[0|−1|β]]

spot("S53-12", "P7.8", 2, "A student checks that this equation balances: [[226|88|Ra]] → [[222|86|Rn]] + [[4|2|α]].",
     ["Mass numbers: 226 = 222 + 4", "Atomic numbers: 88 = 86 + 4", "So the equation does not balance."], 1,
     [o("Atomic numbers: 88 = 86 + 2", True),
      o("Atomic numbers: 88 = 84 + 4", why="The alpha's atomic number is 2, not 4 (4 is its mass number). Radon's 86 was right."),
      o("Atomic numbers: 88 = 90 − 2", why="Both products are on the right, so the alpha's 2 is added to radon's 86, not taken away."),
      o("Atomic numbers: 88 = 90 − 4", why="Radon is 86, as given, and the alpha's atomic number (2) is added to it.")],
     "An alpha particle is [[4|2|α]]: mass number 4, atomic number 2. Both the mass numbers and the atomic numbers balance.", ["nuclear equation", "alpha particle"], carried=[2])

spot("S53-13", "P7.8", 2, "A student writes the equation for the beta decay of strontium-90.",
     ["Strontium-90 decays by beta emission.", "[[90|38|Sr]] → [[90|39|Y]] + [[0|1|β]]", "Mass numbers: 90 = 90 + 0, so they balance."], 1,
     [o("[[90|38|Sr]] → [[90|39|Y]] + [[0|−1|β]]", True),
      o("[[90|38|Sr]] → [[90|39|Y]] + [[−1|0|β]]", why="The mass number goes on top: a beta particle has mass number 0 and atomic number −1."),
      o("[[90|38|Sr]] → [[90|37|Y]] + [[0|−1|β]]", why="Beta decay raises the atomic number by 1: 38 = 39 + (−1), so yttrium is 39."),
      o("[[90|38|Sr]] → [[90|37|Y]] + [[−1|0|β]]", why="Yttrium is 39 (beta raises the atomic number), and a beta particle has mass number 0 and atomic number −1.")],
     "The beta particle is [[0|−1|β]]. Without the minus sign the lower numbers don't balance: 39 + 1 = 40, not 38.", ["nuclear equation", "beta particle"])

add(id="S53-14", star="S53", spec="P7.8", type="nuclide", level=1, stem="Complete the symbol for an alpha particle.", symbol="α",
    not_with=["S53-08", "S53-12", "S53-18"],   # their text shows the alpha particle's numbers
    variants=[{"answer": {"A": 4, "Z": 2}, "common": [{"A": 2, "Z": 4, "why": "Mass number (4) on top, atomic number (2) below it."}, {"A": 4, "Z": 4, "why": "Alpha has 2 protons, so the atomic number is 2."}]}],
    feedback="Alpha particle: [[4|2|α]] (2 protons + 2 neutrons).", key_terms=["alpha particle"])
add(id="S53-15", star="S53", spec="P7.8", type="nuclide", level=2, stem="Complete the symbol for a beta particle.", symbol="β",
    not_with=["S53-08", "S53-11", "S53-13"],   # their text shows [[0|−1|β]]
    variants=[{"answer": {"A": 0, "Z": -1}, "common": [{"A": 0, "Z": 1, "why": "A beta particle is an electron. Its charge is −1, so the lower number is −1, with the minus sign."}, {"A": 1, "Z": -1, "why": "An electron is not a proton or a neutron, so its mass number is 0."}]}],
    feedback="Beta particle: [[0|−1|β]]. The minus sign matters.", key_terms=["beta particle"])
add(id="S53-16", star="S53", spec="P7.8", type="nuclide", level=1, stem="Complete the symbol for a neutron.", symbol="n",
    not_with=["S53-09", "S53-20"],   # their stems show [[1|0|n]]
    variants=[{"answer": {"A": 1, "Z": 0}, "common": [{"A": 0, "Z": 1, "why": "Mass number 1 on top; a neutron has no charge, so its atomic number is 0."}, {"A": 1, "Z": 1, "why": "That's a proton. A neutron has no charge: atomic number 0."}]}],
    feedback="Neutron: [[1|0|n]].", key_terms=["neutron"])

multi("S53-17", "P7.8", 2, "Which totals are the same on both sides of every balanced nuclear equation? Choose all that apply.",
      [o("Total mass number", True), o("Total atomic number", True),
       o("Total neutron number", why="In beta decay a neutron turns into a proton, so the number of neutrons falls by 1."),
       o("Total number of protons", why="In beta decay a neutron turns into a proton, so there is one more proton after. The atomic numbers still balance because the beta particle counts as −1."),
       o("Total number of particles", why="In alpha decay one nucleus becomes two particles, so the number of particles increases.")],
      "The mass numbers balance and the atomic numbers balance. The beta particle's −1 is what makes the atomic numbers balance in beta decay.", ["nuclear equation"])

typed("S53-18", "P7.7", 2, "A nucleus emits a particle. Its mass number decreases by 4 and its atomic number decreases by 2. Name the particle.", "One or two words",
      ["alpha", "alpha particle", "alpha particles", "α", "helium nucleus", "alfa", "alfa particle", "helium 4 nucleus", "helium four nucleus", "4he nucleus"], ["beta", "beta particle", "neutron", "gamma"],
      ["alpha", "Alpha particle", "alfa", "helium-4 nucleus"], ["beta", "gamma", "neutron", "proton", "helium-3 nucleus"],
      "Losing 4 nucleons and 2 protons: an alpha particle.", ["alpha decay"],
      rw={"beta": "Beta leaves the mass number the same.", "beta particle": "Beta leaves the mass number the same.", "neutron": "A neutron would lower the mass number by 1 only.", "gamma": "Gamma changes neither number."}, model="alpha particle")

# =====================================================================
# S54 Detection and background radiation (P7.9 detectors, P7.10 background sources)
# =====================================================================
typed("S54-01", "P7.9", 1, "Name a detector that measures the count rate from a radioactive source.", "Up to five words",
      ["geiger muller tube", "geiger-muller tube", "geiger-müller tube", "gm tube", "geiger counter", "geiger tube", "geiger muller counter", "gm counter", "geiger",
       "geiger muller tube and counter", "gm tube and counter", "geiger muller counter and tube", "geiger muller detector", "gm detector", "geiger tube and counter",
       "geiger muller", "gm", "geiger muller tube with a counter", "geiger muller tube and a counter", "gm tube with a counter", "gm tube and a counter",
       "geiger muller tube and ratemeter", "geiger muller tube and a ratemeter", "geiger muller tube with a ratemeter", "geiger muller tube with ratemeter",
       "gm tube and ratemeter", "gm tube and a ratemeter", "gm tube with a ratemeter", "gm tube with ratemeter",
       "geiger muller tube and rate meter", "geiger muller tube with a rate meter", "gm tube and rate meter", "gm tube with a rate meter", "geiger counter and tube", "scintillation counter", "scintillation detector", "scintillator"],
      ["radiation detector", "photographic film", "film"],
      ["Geiger-Müller tube", "GM tube", "geiger counter", "giger counter", "Geiger Muller tube", "Geiger-Müller tube and counter", "GM detector", "Geiger-Müller detector",
       "Geiger muller", "Geiger-Müller", "GM", "Geiger-Muller tube with a ratemeter", "GM tube and ratemeter", "Geiger-Müller tube with a counter"], ["radiation detector", "film", "thermometer", "ammeter"],
      "A Geiger-Müller (GM) tube connected to a counter gives a count rate.", ["Geiger-Müller tube", "count rate"],
      rw={"radiation detector": "Name the detector: a Geiger-Müller tube.", "photographic film": "Film detects radiation but doesn't give a count rate.", "film": "Film detects radiation but doesn't give a count rate."}, model="Geiger-Müller tube")

typed("S54-02", "P7.9", 1, "Apart from a Geiger-Müller tube, name one other way of detecting ionising radiation.", "One or two words",
      ["photographic film", "film", "photographic plate", "photographic plates", "photographic paper", "x-ray film", "film badge", "film badges",
       "cloud chamber", "spark counter", "spark chamber", "scintillator", "scintillation counter", "scintillation detector",
       "ionisation chamber", "ionization chamber", "bubble chamber", "electroscope", "gold leaf electroscope"],
      ["geiger counter", "gm tube", "geiger muller tube", "thermometer"],
      ["photographic film", "Film", "photographic flim", "film badge", "cloud chamber", "spark counter", "scintillator", "scintillation counter",
       "photographic paper", "photographic plates"], ["geiger counter", "Geiger-Müller tube", "thermometer", "camera", "microscope"],
      "Photographic film darkens when ionising radiation hits it. This is the one the course names; a cloud chamber, spark counter, scintillator or ionisation chamber also detects it.", ["photographic film"],
      rw={"geiger counter": "That is a Geiger-Müller tube. The other detector in the course is photographic film.", "gm tube": "That is a Geiger-Müller tube. The other detector in the course is photographic film.",
          "geiger muller tube": "The question asks for a way other than a Geiger-Müller tube. The other detector in the course is photographic film."})

mcq("S54-03", "P7.9", 1, "How does photographic film show that it has been exposed to ionising radiation?",
    [o("It goes darker.", True), o("It goes lighter.", why="Exposed film goes darker, not lighter, once it is developed."), o("It starts to glow.", why="Film darkens; it doesn't glow."), o("It goes see-through.", why="Exposed film goes darker once it is developed.")],
    "The more radiation reaches photographic film, the darker it gets once developed.", ["photographic film"])

mcq("S54-04", "P7.9", 2, "People who work with radiation wear a film badge. What is it for?",
    [o("To record the dose each worker receives", True), o("To block radiation before it can reach the body", why="The badge detects radiation; it doesn't block it."),
     o("To measure the activity of the sources they use", why="It records the dose reaching the worker, not the activity of a source."),
     o("To show the dose rate at each moment", why="A film badge records the total dose built up over time. It cannot show when it was received.")],
    "The film darkens with exposure, so it records the dose each worker has received over time.", ["photographic film", "dose"])

multi("S54-05", "P7.10", 1, "Which of these are sources of background radiation? Choose all that apply.",
      [o("Radon gas from rocks", True), o("Cosmic rays", True), o("Food and drink", True), o("Medical X-rays", True),
       o("Mobile phone signals from masts", why="Radio waves are not ionising radiation."),
       o("The cosmic microwave background", why="Microwaves aren't ionising. Cosmic rays are the space source."),
       o("Visible light from the Sun", why="Visible light is not ionising.")],
      "Background radiation: radon from rocks, cosmic rays, food and drink, buildings and medical uses.", ["background radiation", "radon", "cosmic rays"])

FB54 = "Corrected count rate = reading − background. Both must be in counts per minute."
numeric("S54-06a", "P7.10", 1, "A detector reads {R} counts per minute near a source. The background count rate is {B} counts per minute. What is the corrected count rate?",
        "counts per minute", [{"R": r, "B": b, "answer": r - b} for r, b in [(150, 20), (96, 24), (230, 30), (184, 17)]],
        FB54, ["background radiation", "count rate"], wrong_from=["R + B"])
numeric("S54-06b", "P7.10", 2, "A detector reads {R} counts per minute near a source. With the source removed, it records {Bn} counts in 5 minutes. What is the corrected count rate?",
        "counts per minute", [{"R": r, "Bn": bn, "answer": r - bn / 5} for r, bn in [(150, 120), (86, 100), (310, 150), (212, 110)]],
        FB54 + "\nBackground rate = counts ÷ time in minutes.", ["background radiation", "count rate"], wrong_from=["R - Bn"])
numeric("S54-06c", "P7.10", 3, "A detector reads {R} counts per minute near a source. The background count rate is {Bs} counts per second. What is the corrected count rate in counts per minute?",
        "counts per minute", [{"R": r, "Bs": bs, "answer": round(r - float(bs) * 60, 6)} for r, bs in [(600, "0.5"), (275, "0.4"), (420, "0.6"), (350, "0.25")]],
        FB54 + " Counts per second × 60 gives counts per minute.", ["background radiation", "count rate"], wrong_from=["R - Bs"])
work("S54-06a", FB54 + "\ncorrected count rate = {R} − {B}\ncorrected count rate = {xA} counts per minute")
work("S54-06b", FB54 + " First find the background rate: counts ÷ time in minutes.\nbackground = {Bn} ÷ 5\nbackground = {xB} counts per minute\n" + "corrected count rate = {R} − {xB}\ncorrected count rate = {xA} counts per minute",
     lambda v: {"xB": wn(v["Bn"] / 5)})
work("S54-06c", FB54 + " Counts per second × 60 gives counts per minute.\nbackground = {Bs} × 60\nbackground = {xB} counts per minute\n" + "corrected count rate = {R} − {xB}\ncorrected count rate = {xA} counts per minute",
     lambda v: {"xB": wn(float(v["Bs"]) * 60)})

mcq("S54-07", "P7.10", 2, "Why does a worker in a deep underground mine receive more background radiation than most people?",
    [o("Radon gas from the rocks builds up in the air.", True),
     o("Cosmic rays get stronger the deeper you go.", why="The rock above blocks most cosmic rays. The extra dose is from radon gas seeping out of the rocks."),
     o("The digging machines give out ionising radiation.", why="The machines aren't radioactive. Radon gas from the rocks collects in the mine."),
     o("Heat from the deep rock is a kind of ionising radiation.", why="Heat (infrared) isn't ionising. The extra dose is from radon gas seeping out of the rocks.")],
    "Rocks contain uranium, and its decay produces radon gas. Underground the radon collects in the air, so miners breathe in more of it. The rock above actually blocks most cosmic rays.", ["radon", "background radiation"])

twotier("S54-08", "P7.10", 2, "A student uses a counter with an automatic timer to measure background in the lab on two days: 22 and 27 counts per minute.",
        "Do these readings show that the detector is faulty?",
        [o("No", True), o("Yes", why="Background varies, so a small difference is expected.")],
        "Why?",
        [o("Background varies because decay is random.", True, sup="No"),
         o("The difference is due to the student's reaction time.", why="The timer starts and stops automatically; the variation is from random decay.", sup="No"),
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
    [o("Natural sources, mainly radon gas", True), o("Natural sources, mainly cosmic rays", why="Cosmic rays are natural, but radon gas from rocks gives a bigger share."),
     o("Natural sources, mainly food and drink", why="Food and drink add a little. Radon gas from rocks gives a bigger share."),
     o("Man-made sources, mainly nuclear power", why="Nuclear power adds only a tiny amount. Most background is natural.")],
    "Most background radiation is natural, mainly radon gas from rocks.", ["background radiation", "radon"])

mcq("S54-12", "P7.10", 2, "Why should background be measured over several minutes rather than for 10 seconds?",
    [o("Decay is random, so a longer count gives a better average.", True),
     o("The detector needs several minutes to warm up before counting.", why="A longer count averages out random variation."),
     o("Radon gathers round the detector over a few minutes.", why="Radon does not collect round the detector. Counting for longer averages out random variation."),
     o("A longer count raises the background, so it is easier to measure.", why="Background stays the same on average. Counting for longer averages out the random variation.")],
    "Because decay is random, counting for longer smooths out the variation.", ["random", "background radiation"])

twotier("S54-13", "P7.9", 2, "A Geiger-Müller tube is placed near a source.",
        "Does the count rate equal the activity of the source?",
        [o("No", True), o("Yes", why="The tube only catches some of the radiation, so the count rate is lower than the activity.")],
        "Why?",
        [o("Only some of the radiation enters the tube.", True, sup="No"),
         o("The tube counts each decay twice, so it reads high.", why="The tube does not count anything twice. The count rate is lower because most of the radiation misses the tube.", sup="No"),
         o("Every decay produces one count in the tube.", why="Most of the radiation never reaches the tube.", sup="Yes"),
         o("Count rate and activity are both measured in Bq.", why="Count rate is counts per second, not Bq. They are different things.", sup="Yes")],
        "Activity is decays per second (Bq). A detector only records the radiation that reaches it, so its count rate is lower.", ["activity", "count rate"])

mcq("S54-14", "P7.10", 1, "What is background radiation?",
    [o("Ionising radiation that is around us all the time", True), o("Ionising radiation from the source being tested", why="That's the reading you correct; background is everything else."),
     o("Ionising radiation given off only by man-made sources", why="Most background is natural: radon from rocks, cosmic rays, food."), o("Ionising radiation that reaches us from space", why="Cosmic rays are only one part. Background also comes from rocks, food and medical uses.")],
    "Background radiation is ionising radiation that is around us all the time, from sources in the environment such as rocks, radon gas and cosmic rays, and from man-made sources.", ["background radiation"])

spot("S54-15", "P7.9", 2, "A student plans how to measure background.",
     ["Set up the Geiger-Müller tube and counter.", "Put the source 5 cm from the tube.", "Count for 5 minutes.", "Divide by 5 to get the background count rate in counts per minute."], 1,
     [o("Remove the source from the room.", True), o("Put the source 50 cm from the tube.", why="It still adds counts. Background is measured with the source removed."),
      o("Put a sheet of paper over the source.", why="Paper stops only alpha. Any beta or gamma from the source still gets through. Remove the source."), o("Put the tube and source in a lead box.", why="Lead would block the background as well. Remove the source and leave the tube in the open.")],
     "Background must be measured with the source removed, not just moved.", ["background radiation"])

numeric("S54-16", "P7.10", 2, "A detector records {n} counts in {m} minutes with no source present. What is the background count rate?", "counts per minute",
        [{"n": n, "m": m, "answer": n / m} for n, m in [(100, 5), (180, 10), (66, 3), (250, 10), (84, 4), (135, 5)]],
        "Count rate = counts ÷ time.", ["background radiation", "count rate"], wrong_from=["n*m"])
work("S54-16", "Count rate = counts ÷ time.\ncount rate = {n} ÷ {m}\ncount rate = {xA} counts per minute")

# =====================================================================
# S56 Uses and dangers (P7.14 uses, P7.15 contamination/irradiation, P7.16 dangers + waste)
# =====================================================================
HL = lambda ok_i, whys: [o(t, i == ok_i, "" if i == ok_i else whys[i]) for i, t in enumerate(["Under a minute", "A few hours", "Many years"])]
cols("S56-01", "P7.14", 2, "A radioactive tracer is injected into a patient and detected from outside the body. Choose one answer in each column.",
     [("Radiation", [o("Gamma", True), o("Alpha", why="Alpha can't get out of the body, and is very harmful inside it."), o("Beta", why="Beta is absorbed by the body and is more ionising.")]),
      ("Half-life", HL(1, ["It would decay before the scan could be done.", "", "Any tracer left in the body would keep giving a dose for far longer than needed."]))],
     "Medical tracer: gamma (gets out of the body, weakly ionising) with a half-life of hours (long enough for the scan, short enough to fade).",
     ["tracer", "half-life", "gamma"])

cols("S56-02", "P7.14", 2, "A smoke detector contains a radioactive source. Choose one answer in each column.",
     [("Radiation", [o("Alpha", True), o("Beta", why="Beta ionises the air much less than alpha and passes through smoke, so smoke would barely change the current."), o("Gamma", why="Gamma passes through smoke, and would escape the detector.")]),
      ("Half-life", HL(2, ["The detector would stop working almost at once.", "It would need a new source every day.", ""]))],
     "Smoke detector: alpha ionises the air strongly and is stopped by smoke. A long half-life means it lasts for years.", ["smoke detector", "alpha", "half-life"])

cols("S56-03", "P7.14", 2, "A source is used to check the thickness of paper in a factory. Choose one answer in each column.",
     [("Radiation", [o("Beta", True), o("Alpha", why="Alpha would be stopped by the paper, so the count would not change with thickness."), o("Gamma", why="Gamma passes through paper almost unchanged.")]),
      ("Half-life", HL(2, ["The count rate would drop too fast to compare readings.", "The count rate would change during a shift.", ""]))],
     "Thickness gauge for paper: beta is partly absorbed, so the count rate shows the thickness. A long half-life keeps readings steady.", ["thickness gauge", "beta"])

cols("S56-04", "P7.14", 2, "Medical equipment sealed in plastic bags is treated with gamma rays. Choose one answer in each column.",
     [("Why gamma?", [o("It is very penetrating", True), o("It is strongly ionising", why="Gamma is weakly ionising. It is chosen because it gets through the packaging."),
                      o("It is not harmful to people", why="Gamma is harmful, so it is used behind thick shielding. It is chosen because it gets through the packaging.")]),
      ("What it does", [o("Kills the bacteria on it", True), o("Makes the bacteria radioactive", why="The gamma rays used kill the bacteria without making anything radioactive."),
                        o("Removes the bacteria without killing them", why="The bacteria stay in the sealed bag. The gamma rays kill them.")])],
     "Gamma passes through the sealed bag and kills bacteria, so the equipment stays sterile until opened.", ["sterilising", "gamma"])

mcq("S56-06", "P7.14", 2, "Carbon dating finds the age of something that was once alive by measuring…",
    [o("the activity of its carbon-14", True), o("the activity of its carbon-12", why="Carbon-12 is stable, so it has no activity. It is the decay of carbon-14 that tells the age."),
     o("the mass of its carbon-12", why="Carbon-12 is stable, so its amount doesn't change after death. Carbon-14 decays, which tells the age."),
     o("the half-life of its carbon-14", why="Carbon-14 has the same half-life however old the sample is, so it can't tell the age. The activity left does.")],
    "Living things take in carbon-14. After death it decays with a 5730-year half-life, so the activity left gives the age.", ["carbon dating", "half-life"])

mcq("S56-07", "P7.14", 3, "A deep tumour is treated with radiation from a source outside the body. Why is gamma used rather than beta?",
    [o("Beta would be stopped before it got deep enough.", True),
     o("Beta is too weakly ionising to kill cancer cells.", why="Beta is more ionising than gamma. The problem is that a few mm of tissue absorbs it."),
     o("Gamma is more strongly ionising than beta.", why="Gamma is less ionising than beta. It is chosen because it penetrates deep into the body."),
     o("Gamma does no harm to the healthy tissue.", why="Gamma harms healthy cells too, so beams from several directions are aimed to meet at the tumour.")],
    "Beta is absorbed by a few mm of tissue, so it can't reach a deep tumour. Gamma penetrates far enough; beams from several directions meet at the tumour so healthy tissue gets less.", ["radiotherapy", "gamma", "penetrating"])

cols("S56-08", "P7.15", 2, "Match each word to its meaning. Choose one answer in each column.",
     [("Contamination", [o("Radioactive material gets on or into the body", True), o("Radiation from a source outside the body reaches it", why="That is irradiation."),
                         o("The body is made radioactive by radiation", why="Radiation from outside doesn't make you radioactive.")]),
      ("Irradiation", [o("Radiation from a source outside the body reaches it", True), o("Radioactive material gets on or into the body", why="That is contamination."),
                       o("The body is made radioactive by radiation", why="Irradiation doesn't make you radioactive.")])],
     "Contamination: the source is on or in you, so exposure continues. Irradiation: exposed from outside; it stops when you move away.", ["contamination", "irradiation"])

twotier("S56-09", "P7.15", 2, "A worker is irradiated by a gamma source, then leaves the room where the source is kept.",
        "Do they carry on receiving a dose from that source wherever they go?",
        [o("No", True), o("Yes", why="Irradiation only goes on near the source. Nothing radioactive leaves with the worker.")],
        "Why?",
        [o("No radioactive material goes with them.", True, sup="No"),
         o("The gamma source has stopped decaying.", why="The source keeps decaying. It stays behind in the room, and none of it is on or in the worker.", sup="No"),
         o("They have become radioactive themselves.", why="Irradiation doesn't make a person radioactive.", sup="Yes"),
         o("The radiation stays trapped inside their body.", why="Radiation isn't stored in the body.", sup="Yes")],
        "Irradiation: exposure only while near the source. Contamination: the material comes with you.", ["irradiation", "contamination"])

cols("S56-10", "P7.15", 3, "Compare the danger from an alpha source outside the body and inside it. Choose one answer in each column.",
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

mcq("S56-12", "P7.16", 1, "How can alpha, beta and gamma radiation harm the body?",
    [o("It ionises atoms and can damage DNA.", True), o("It heats cells until they burst.", why="The harm comes from ionisation, not heating."),
     o("It makes the cells radioactive.", why="Radiation doesn't make cells radioactive. It ionises atoms in them."), o("It knocks protons out of nuclei.", why="It knocks out electrons, not protons.")],
    "Ionisation damages cells and DNA; this can kill cells or cause mutations and cancer.", ["ionising", "mutation", "cancer"])

multi("S56-13", "P7.16", 2, "Which of these reduce the risk from radioactive waste? Choose all that apply.",
      [o("Sealing it in strong containers", True), o("Storing it deep underground in stable rock", True), o("Keeping it away from water supplies", True),
       o("Diluting it in a river", why="This spreads radioactive material into the environment."),
       o("Releasing it into the air", why="This spreads contamination."), o("Storing it in thin plastic bags", why="Thin bags tear easily and give little shielding.")],
      "Waste is sealed, shielded and stored safely, often underground, until its activity has fallen.", ["radioactive waste"])

mcq("S56-14", "P7.16", 2, "Why must some radioactive waste be stored safely for thousands of years?",
    [o("It has a very long half-life.", True), o("It gets more radioactive over time.", why="The activity of the waste falls over time."),
     o("Its radiation is very penetrating.", why="Shielding deals with penetration. How long it is stored depends on how slowly the activity falls."), o("Its half-life gets longer in storage.", why="Half-life never changes.")],
    "Long half-life means the activity takes a very long time to fall to a safe level.", ["half-life", "radioactive waste"])

mcq("S56-15", "P7.16", 2, "A hospital worker uses a gamma source every day. Which of these reduces their dose?",
    [o("Handling it with long tongs and spending less time near it", True),
     o("Wearing a film badge every time they handle it", why="A film badge measures the dose received. It doesn't reduce it."),
     o("Wearing rubber gloves and a plastic apron while handling it", why="These stop the source getting onto skin or clothes, but gamma passes straight through them."),
     o("Keeping the source wrapped in paper while it is used", why="Paper stops alpha only. Gamma passes straight through it.")],
    "Less time, more distance (and shielding) all reduce the dose.", ["dose", "safety"])

spot("S56-16", "P7.15", 2, "A student explains food irradiation.",
     ["Food is irradiated with gamma rays to kill bacteria.", "The food never touches the source.", "So the food becomes radioactive.", "So it must not be eaten."], 2,
     [o("So nothing in the food becomes radioactive.", True),
      o("So only the bacteria become radioactive.", why="Nothing becomes radioactive, bacteria included. Gamma kills them by ionising their cells."),
      o("So the bacteria absorb all the gamma.", why="The food absorbs some gamma too. Absorbing gamma doesn't make anything radioactive."),
      o("So it becomes contaminated.", why="It never touched the source, so nothing radioactive got onto or into it: it isn't contaminated.")],
     "Gamma irradiation does not make the food radioactive. The food is safe to eat.", ["irradiation"], carried=[3])

mcq("S56-17", "P7.16", 3, "A doctor gives a patient a gamma tracer and stays with them during the scan. During this one scan, who receives the larger dose, and why?",
    [o("The patient, because the source is inside their body", True), o("The doctor, because they get no benefit from the scan", why="Benefit doesn't change the dose. The patient has the source inside them, so they receive far more."),
     o("The patient, because gamma is strongly ionising", why="Gamma is weakly ionising; the issue is the source being inside the patient."),
     o("The doctor, because gamma passes through the patient", why="Some does, but the patient receives far more.")],
    "In one scan the patient carries the source inside them, so their dose is much greater. The doctor limits time and keeps their distance. Over many scans a doctor's dose adds up, which is why they still take care.", ["contamination", "irradiation", "dose"])

# Smoke alarms are never examined (John, 29 Dec): S56-02 and S56-81 keep them; this replaces S56-18.
typed("S56-89", "P7.14", 2, "A doctor injects a small amount of a gamma source into a patient, then uses a detector outside the body to follow where it goes. What is this kind of source called?", "One or two words",
      ["tracer", "a tracer", "medical tracer", "radioactive tracer", "a radioactive tracer", "a medical tracer", "tracers", "radiotracer", "gamma tracer",
       "tracer source", "a tracer source", "radioactive tracer source", "radio tracer", "radioactive tracers", "tracer isotope"],
      ["isotope", "radioisotope", "contrast", "dye", "x ray", "scan", "probe", "marker"],
      ["Tracer", "a medical tracer", "radioactive tracer", "tracer.", "trcer"], ["isotope", "x-ray", "dye", "scan"],
      "A radioactive tracer is followed from outside the body by the gamma rays it gives out.", ["tracer"],
      rw={"isotope": "It is an isotope, but the name for its job is a tracer.", "radioisotope": "It is a radioisotope, but the name for its job is a tracer.",
          "dye": "A dye is seen by eye or light. This source is followed by its gamma rays: a tracer.", "x ray": "X-rays come from a machine outside the body. A source inside the body is a tracer.",
          "contrast": "A contrast agent shows up on an X-ray. A gamma source followed through the body is a tracer.",
          "scan": "The scan is what the detector does. The source itself is called a tracer.",
          "probe": "The detector could be called a probe. The source inside the body is a tracer.",
          "marker": "Close, but the name examiners use is a tracer."})

# =====================================================================
# S57 Fission (P7.17 nuclear energy sources, P7.18 how U-235 splits, P7.19 products)
# =====================================================================
multi("S57-01", "P7.17", 1, "Which of these release energy from the nucleus? Choose all that apply.",
      [o("Nuclear fission", True), o("Nuclear fusion", True), o("Radioactive decay", True),
       o("Burning coal", why="Burning releases energy from a chemical store, not the nucleus."),
       o("Electrons moving to a lower energy level", why="That releases energy from the electrons in an atom, not from the nucleus."), o("Ionisation", why="Ionisation removes electrons. It needs energy rather than releasing nuclear energy.")],
      "Fission, fusion and radioactive decay all release energy from nuclei.", ["fission", "fusion", "nuclear energy"])

typed("S57-02", "P7.18", 1, "What name is given to the splitting of a large nucleus into two smaller nuclei?", "One word",
      ["fission", "nuclear fission"], ["fusion", "nuclear fusion", "decay"],
      ["Fission", "nuclear fission", "fisson"], ["fusion", "decay", "splitting", "ionisation"],
      "Fission is splitting a large nucleus.", ["fission"],
      rw={"fusion": "Fusion is joining small nuclei. Splitting is fission.", "nuclear fusion": "Fusion is joining small nuclei. Splitting is fission.", "decay": "Decay is emitting radiation. Splitting a nucleus is fission."})

cols("S57-03", "P7.18", 1, "How does fission of uranium-235 start? Choose one answer in each column.",
     [("What hits the nucleus", [o("A neutron", True), o("An electron", why="Fission is started by a neutron."), o("A proton", why="A proton would be repelled; fission is started by a neutron."), o("A gamma ray", why="Fission of U-235 is started by absorbing a neutron.")]),
      ("What happens next", [o("It is absorbed and the nucleus splits", True), o("It bounces off and the nucleus splits", why="The neutron is absorbed first."),
                             o("It is absorbed and the nucleus stays whole", why="The nucleus absorbs the neutron, becomes unstable and splits."), o("It bounces off and the nucleus is unchanged", why="It is absorbed, and the nucleus splits.")])],
     "U-235 absorbs a neutron, becomes unstable and splits into two smaller nuclei.", ["fission", "neutron"])

mcq("S57-04", "P7.18", 2, "In what form is most of the energy from a fission released at first?",
    [o("As kinetic energy of the fission products", True), o("As chemical energy of the fission products", why="It's nuclear, not chemical, and it appears as movement (kinetic)."),
     o("As electrical energy of the fission products", why="Electricity comes later, from turbines and generators."), o("As nuclear energy of the fission products", why="It's released from the nuclear store as kinetic energy of the products.")],
    "The fission products fly apart fast: kinetic energy, which then heats the reactor.", ["fission", "kinetic energy"])

spot("S57-05", "P7.18", 2, "A student describes fission.",
     ["A neutron is absorbed by the electrons around a uranium-235 nucleus.", "The nucleus becomes unstable.", "It splits into two smaller nuclei."], 0,
     [o("A neutron is absorbed by a uranium-235 nucleus.", True),
      o("A proton is absorbed by a uranium-235 nucleus.", why="A proton is repelled by the positive nucleus. Fission is started by a neutron."),
      o("A neutron is absorbed by a uranium-238 nucleus.", why="Reactors split uranium-235. It is a uranium-235 nucleus that absorbs the slow neutron and splits."),
      o("A proton is absorbed by a uranium-238 nucleus.", why="A proton is repelled by the nucleus, and reactors split uranium-235. A neutron is absorbed by a uranium-235 nucleus.")],
     "The nucleus absorbs the neutron, becomes unstable and splits. The electrons play no part.", ["fission", "nucleus"])

typed("S57-06", "P7.18", 2, "Which particle does a uranium-235 nucleus absorb before it splits in a nuclear reactor?", "One word",
      ["neutron", "neutrons", "a slow neutron", "slow neutron", "thermal neutron"], ["proton", "electron", "alpha"],
      ["neutron", "Neutrons", "nuetron", "slow neutron"], ["proton", "electron", "photon", "alpha", "neutrino", "neutrinos"],
      "A U-235 nucleus absorbs a neutron, becomes unstable and splits.", ["fission", "neutron"],
      rw={"proton": "A proton is repelled by the nucleus. It is a neutron.", "electron": "Electrons don't cause fission. It is a neutron."})

cols("S57-07", "P7.19", 1, "What does a typical fission of uranium-235 produce? Choose one answer in each column.",
     [("Nuclei", [o("Two radioactive nuclei", True),
                  o("One larger nucleus", why="That's fusion. Fission splits the nucleus in two."), o("Two uranium-238 nuclei", why="Uranium is the fuel, not a product. The daughter nuclei are smaller elements."),
                  o("One stable nucleus", why="Fission splits the nucleus in two, and the daughter nuclei are radioactive.")]),
      ("Neutrons", [o("2 or 3", True), o("0 or 1", why="The number varies, but a typical fission releases 2 or 3 neutrons, which is what allows a chain reaction."),
                    o("5 or 6", why="The number varies, but a typical fission releases 2 or 3 neutrons."), o("10 or more", why="The number varies, but a typical fission releases 2 or 3 neutrons.")])],
     "A typical fission of U-235: two radioactive daughter nuclei and 2 or 3 neutrons, plus energy.", ["fission", "daughter nuclei"])

typed("S57-08", "P7.19", 2, "What name is given to the two smaller nuclei produced in fission?", "Two words",
      ["daughter nuclei", "daughter nucleus", "fission products", "fission fragments", "daughter products"], ["daughter cells", "uranium"],
      ["daughter nuclei", "Fission products", "dauhgter nuclei"], ["daughter cells", "uranium", "neutrons", "isotopes"],
      "They are the daughter nuclei (fission products), and they are radioactive.", ["daughter nuclei"],
      rw={"daughter cells": "Cells are in living things. In fission they are daughter nuclei.", "uranium": "Uranium is the fuel that splits, not a product."})

twotier("S57-09", "P7.19", 2, "A uranium-235 nucleus splits into two daughter nuclei.",
        "Are they radioactive?",
        [o("Yes", True), o("No", why="The daughter nuclei are radioactive; that's why spent fuel is dangerous.")],
        "Why?",
        [o("They are unstable nuclei.", True, sup="Yes"),
         o("They are still made of uranium.", why="They are different, smaller elements.", sup="Yes"),
         o("Fission uses up all the radioactivity.", why="Fission makes new radioactive nuclei.", sup="No"),
         o("Smaller nuclei are always stable.", why="Many small nuclei are radioactive, like carbon-14.", sup="No")],
        "Fission products are unstable, so they decay: this is why spent fuel is dangerous.", ["daughter nuclei", "radioactive"])

mcq("S57-10", "P7.19", 2, "Why is used fuel from a fission reactor dangerous?",
    [o("It contains radioactive daughter nuclei.", True), o("It contains neutrons that leak out for years.", why="Free neutrons don't stay in the fuel for years. The daughter nuclei are the hazard."),
     o("It contains chemicals from burning uranium.", why="Uranium isn't burned. Fission makes radioactive products."), o("It contains uranium that will explode.", why="The danger is radiation from the daughter nuclei.")],
    "Spent fuel is full of radioactive fission products, some with long half-lives.", ["daughter nuclei", "radioactive waste"])

mcq("S57-11", "P7.17", 1, "Which of these releases energy from a nuclear store?",
    [o("Hydrogen in the Sun", True), o("Coal in a power station", why="Burning coal releases energy from a chemical store."),
     o("Glucose in your muscles", why="Respiration releases energy from a chemical store."), o("Chemicals in a battery", why="A battery releases energy from a chemical store.")],
    "Of these, only the Sun's hydrogen releases energy from a nuclear store: its nuclei join by fusion. Coal, glucose and battery chemicals are all chemical stores.", ["nuclear energy", "fusion"])

numeric("S57-12", "P7.19", 2, "Suppose each fission of uranium-235 releases {k} neutrons. How many neutrons are released by {n} fissions?", "neutrons",
        [{"k": k, "n": n, "answer": k * n} for k, n in [(2, 5), (3, 4), (3, 7), (2, 12), (3, 20), (2, 25)]],
        "Multiply the neutrons per fission by the number of fissions.", ["fission", "neutron"], wrong_from=["k+n"])
work("S57-12", "Multiply the neutrons per fission by the number of fissions.\nneutrons = {k} × {n}\nneutrons = {xA}")

mcq("S57-13", "P7.18", 2, "What makes a U-235 nucleus split after it absorbs a neutron?",
    [o("It becomes unstable.", True), o("It becomes too hot.", why="It splits because the extra neutron makes it unstable."),
     o("It loses its electrons.", why="Electrons are not involved: the nucleus becomes unstable."), o("It gains a charge.", why="A neutron has no charge.")],
    "Absorbing a neutron makes U-235 into an unstable nucleus, which splits.", ["fission", "unstable nucleus"])

# =====================================================================
# S58 Chain reactions and reactors (P7.20 chain reaction, P7.21 control rods + moderator, P7.22 shielding)
# =====================================================================
mcq("S58-01", "P7.20", 1, "What causes a chain reaction in uranium-235?",
    [o("Neutrons from one fission split more U-235 nuclei.", True), o("Electrons from one fission split more U-235 nuclei.", why="Fission releases neutrons, and it's neutrons that cause more fission."),
     o("The daughter nuclei from one fission split more U-235 nuclei.", why="The daughter nuclei don't cause fission. It's the released neutrons."), o("Gamma rays from one fission split more U-235 nuclei.", why="Neutrons, not gamma rays, are absorbed and cause fission.")],
    "Each fission usually releases 2 or 3 neutrons. If these split more U-235 nuclei, the reaction keeps itself going.", ["chain reaction", "neutron"])

v = []
for k, g in [(2, 3), (2, 7), (3, 7), (2, 6), (3, 4), (2, 5), (3, 5), (2, 8), (3, 6)]:   # (2, 4) and (3, 3) dropped: k × g gave the right answer
    v.append({"k": k, "g": g, "answer": k ** (g - 1)})
add(id="S58-02", star="S58", spec="P7.20", type="numeric", level=2,
    stem="Each fission releases {k} neutrons, and every neutron causes one new fission. The first fission is generation 1. How many fissions happen in generation {g}?",
    unit={"show": "fissions"}, variants=v,
    feedback="Each generation multiplies by the number of neutrons: generation g has k^(g−1) fissions.", key_terms=["chain reaction"],
    tests={"wrong_from": ["k*g", "k**g"]})
work("S58-02", "Generation 1 has 1 fission, and each generation multiplies by the number of neutrons, {k}. Generation {g} is {xg} multiplications after generation 1.\n"
     "fissions = {k}{xp}\nfissions = {xA}",
     lambda v: {"xg": v["g"] - 1, "xp": str(v["g"] - 1).translate(_WSUP)})

twotier("S58-03", "P7.20", 2, "In a small lump of uranium-235, each fission releases 3 neutrons. On average, 80% of them escape without hitting another nucleus.",
        "Will a chain reaction keep going?",
        [o("No", True), o("Yes", why="Too few neutrons cause new fissions, so it dies out.")],
        "Why?",
        [o("Too few neutrons go on to cause new fissions.", True, sup="No"),
         o("The escaping neutrons take the uranium with them.", why="The uranium stays. It's that too few neutrons cause fission.", sup="No"),
         o("Each fission releases 3 neutrons, which is always enough.", why="Only if at least one of them, on average, is absorbed by a U-235 nucleus.", sup="Yes"),
         o("Fission doesn't need neutrons once it has started.", why="Each fission in the chain starts when a U-235 nucleus absorbs a neutron.", sup="Yes")],
        "A chain reaction keeps going only if, on average, at least one neutron from each fission causes another fission. Here fewer than one does, so it dies out.", ["chain reaction", "neutron"])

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

cols("S58-07", "P7.21", 2, "Operators want to reduce the rate of fission. Choose one answer in each column.",
     [("What they do", [o("Push the control rods further in", True), o("Pull the control rods further out", why="Then the rods absorb fewer neutrons, so more cause fission and the rate rises."),
                        o("Leave the control rods where they are", why="Then the rods absorb no more neutrons than before, so the rate doesn't fall.")]),
      ("So the rods", [o("Absorb more neutrons", True), o("Give out fewer neutrons", why="Control rods don't give out neutrons at all. They absorb them."),
                       o("Slow neutrons down", why="Slowing neutrons is the moderator's job, and it makes fission more likely, not less.")])],
     "Control rods in further: more neutrons absorbed, so fewer go on to cause fission.", ["control rods"])

mcq("S58-08", "P7.21", 3, "Why are neutrons slowed down in a uranium-235 reactor?",
    [o("Slow neutrons are more likely to cause fission.", True), o("Fast neutrons would melt the fuel rods.", why="The neutrons' speed doesn't melt the fuel; the heat comes from the fission products. Neutrons are slowed so that U-235 nuclei absorb them."),
     o("Slow neutrons release more energy each.", why="The energy comes from the fission, not the neutron's speed."), o("Fast neutrons cannot split U-235 nuclei at all.", why="Fast neutrons can cause fission, but slow neutrons are much more likely to be absorbed by U-235.")],
    "The moderator slows neutrons so U-235 nuclei can absorb them and split.", ["moderator", "fission"])

typed("S58-09", "P7.21", 1, "What is the name of the part of a reactor that slows neutrons down?", "One word",
      ["moderator", "moderators", "the moderator", "graphite moderator", "water moderator", "heavy water moderator", "moderator graphite", "moderator water"],
      ["control rods", "control rod", "shielding", "coolant", "graphite", "water", "modulator", "modulators"],
      ["Moderator", "moderater", "modarator", "moderators", "water moderator", "heavy water moderator", "moderator (graphite)"], ["control rods", "shielding", "coolant", "reactor", "graphite", "water", "modulator", "modulators", "modulater"],
      "The moderator slows neutrons down.", ["moderator"],
      rw={"control rods": "Control rods absorb neutrons; the moderator slows them.", "control rod": "Control rods absorb neutrons; the moderator slows them.", "shielding": "Shielding stops radiation escaping.",
          "graphite": "That's what it is made of. Name the part: the moderator.", "water": "That's what it is made of. Name the part: the moderator.",
          "modulator": "A modulator is something else. The part that slows neutrons is the moderator.", "modulators": "A modulator is something else. The part that slows neutrons is the moderator."})

typed("S58-10", "P7.21", 1, "Which part of a reactor absorbs neutrons to control the rate of fission?", "One or two words",
      ["control rods", "control rod", "boron rods", "boron control rods", "cadmium rods", "cadmium control rods", "boron steel rods", "boron rod", "cadmium rod",
       "control rods boron", "control rods cadmium", "control rods of boron", "control rods made of boron"], ["moderator", "fuel rods", "shielding", "boron", "cadmium"],
      ["Control rods", "control rod", "controll rods", "cadmium rods", "cadmium control rods", "boron steel rods", "control rods (boron)"], ["moderator", "fuel rods", "shielding", "coolant", "boron", "cadmium"],
      "Control rods absorb neutrons.", ["control rods"],
      rw={"moderator": "The moderator slows neutrons; control rods absorb them.", "fuel rods": "Fuel rods hold the uranium.", "shielding": "Shielding stops radiation escaping.",
          "boron": "That's the material. Name the part: the control rods.", "cadmium": "That's the material. Name the part: the control rods."})

mcq("S58-11", "P7.22", 1, "What is the job of the thick concrete shielding around a reactor?",
    [o("It absorbs most of the radiation from the core.", True), o("It slows neutrons down so fission can happen.", why="That's the moderator."),
     o("It absorbs neutrons to control the rate of fission.", why="That's the control rods."), o("It keeps the reactor core warm.", why="It is there to reduce the radiation reaching people outside.")],
    "Thick concrete and steel absorb most of the radiation from the core, so little reaches people outside.", ["shielding"])

mcq("S58-12", "P7.22", 2, "A reactor is shut down with its control rods fully in. Why is its thick shielding still needed?",
    [o("The daughter nuclei in the fuel are still decaying.", True),
     o("The chain reaction carries on at the same rate.", why="With the rods fully in, the chain reaction stops. But the daughter nuclei in the fuel are radioactive and keep decaying."),
     o("Fission keeps going without any more neutrons.", why="The chain reaction stops once the control rods absorb enough neutrons. The radiation now comes from the radioactive daughter nuclei."),
     o("The control rods now give out the radiation.", why="Control rods absorb neutrons. The main source of radiation is the radioactive daughter nuclei in the fuel.")],
    "Shutting down stops the chain reaction, but the used fuel is full of radioactive daughter nuclei that keep decaying and giving out gamma rays. The shielding is still needed to absorb that radiation.", ["shielding", "daughter nuclei"])

spot("S58-13", "P7.21", 2, "A student describes how a reactor is controlled.",
     ["The moderator slows neutrons down.", "This makes fission of U-235 more likely.", "The control rods release extra neutrons.", "Moving the control rods changes the rate of fission."], 2,
     [o("The control rods absorb neutrons.", True), o("The control rods slow neutrons down.", why="That's the moderator."),
      o("The control rods split U-235 nuclei.", why="Neutrons split U-235; control rods absorb neutrons."), o("The control rods reflect neutrons back.", why="They absorb neutrons.")],
     "Moderator slows neutrons; control rods absorb them.", ["control rods", "moderator"])

twotier("S58-14", "P7.21", 2, "The control rods in a reactor are pulled further out.",
        "What happens to the rate of fission?",
        [o("It increases", True), o("It decreases", why="Fewer neutrons are absorbed, so more go on to cause fission."),
         o("It stays the same", why="Moving the rods changes how many neutrons are absorbed, so the rate changes.")],
        "Why?",
        [o("The rods absorb fewer neutrons, so more cause fission.", True, sup="It increases"),
         o("The rods give out more neutrons, so the rate increases.", why="Control rods never give out neutrons. They absorb them.", sup="It increases"),
         o("The rods slow down fewer neutrons, so the rate falls.", why="Slowing neutrons is the moderator's job. Control rods absorb neutrons.", sup="It decreases"),
         o("The rods only shield the core, so nothing changes.", why="Control rods absorb neutrons inside the core, so moving them changes the rate.", sup="It stays the same")],
        "Rods out: fewer neutrons absorbed, so more neutrons cause fission and the rate rises.", ["control rods"])

typed("S58-15", "P7.20", 1, "What name is given to a series of fissions where neutrons from each fission cause more fissions?", "Two words",
      ["chain reaction", "a chain reaction", "nuclear chain reaction"], ["fusion", "fission"],
      ["chain reaction", "Chain Reaction", "chain reacton"], ["fusion", "fission", "decay", "reaction"],
      "A chain reaction.", ["chain reaction"])

mcq("S58-16", "P7.22", 1, "Which material is used for the main shielding around a reactor?",
    [o("Thick concrete", True), o("Graphite blocks", why="Graphite is used as a moderator, to slow neutrons."),
     o("Boron rods", why="Boron is used in control rods, to absorb neutrons."), o("Uranium metal", why="Uranium is the fuel.")],
    "Thick concrete (and steel) reduces the gamma rays and neutrons reaching people outside the reactor.", ["shielding"])

# =====================================================================
# S59 Fusion (P7.23 fission vs fusion, P7.24 mass to energy, P7.25 stars, P7.26 conditions)
# =====================================================================
cols("S59-01", "P7.23", 1, "Compare fission and fusion. Choose one answer in each column.",
     [("Fission", [o("A large nucleus splits", True), o("Small nuclei join", why="That's fusion."), o("A nucleus emits an electron", why="That's beta decay.")]),
      ("Fusion", [o("Small nuclei join", True), o("A large nucleus splits", why="That's fission."), o("A nucleus emits an electron", why="That's beta decay.")])],
     "Fission splits a large nucleus. Fusion joins small nuclei.", ["fission", "fusion"])

typed("S59-02", "P7.23", 1, "What is the name for the joining of two small nuclei to make a larger nucleus?", "One word",
      ["fusion", "nuclear fusion", "fusing", "nuclear fusing", "fusion reaction", "fusion reactions", "nuclear fusion reaction", "nuclear fusion reactions", "it is fusion"],
      ["fission", "nuclear fission", "fission reaction", "nuclear fission reaction"],
      ["Fusion", "nuclear fusion", "fuson", "fusing", "nuclear fusing", "fusion reaction", "fusion reactions", "nuclear fusion reaction", "it is fusion"], ["fission", "decay", "joining", "bonding", "fussion"],
      "Fusion: small nuclei join.", ["fusion"],
      rw={"fission": "Fission is splitting. Joining is fusion, spelt with one s.", "nuclear fission": "Fission is splitting. Joining is fusion, spelt with one s.",
          "fission reaction": "Fission is splitting. Joining is fusion, spelt with one s.", "nuclear fission reaction": "Fission is splitting. Joining is fusion, spelt with one s."})

multi("S59-03", "P7.23", 2, "Which statements are true for nuclear fusion in the Sun? Choose all that apply.",
      [o("Small nuclei join to make a larger nucleus.", True), o("It releases energy.", True), o("It needs very high temperature and pressure.", True),
       o("It starts when a nucleus absorbs a neutron.", why="That's fission: absorbing a neutron can make a heavy nucleus split."),
       o("It splits uranium into daughter nuclei.", why="That's fission."), o("It powers today's nuclear power stations.", why="Power stations use fission.")],
      "Fusion joins small nuclei and releases energy. In the Sun's core the temperature and pressure are very high. In a reactor, absorbing a neutron makes uranium-235 split.", ["fusion", "fission"])

spot("S59-04", "P7.23", 2, "A student describes fusion.",
     ["In fusion, two small atoms join together.", "This makes a heavier element.", "Some mass is lost, and energy is released."], 0,
     [o("In fusion, two small nuclei join together.", True),
      o("In fusion, two small molecules join together.", why="Molecules join by chemical bonds. In fusion it is the nuclei that join."),
      o("In fusion, two small electrons join together.", why="Electrons play no part in fusion, and they repel each other. In fusion it is the nuclei that join."),
      o("In fusion, two small elements join together.", why="An element is a substance, not a particle. In fusion it is the nuclei that join.")],
     "Nuclei fuse, not atoms: say 'nuclei' to get the mark.", ["fusion", "nucleus"])

mcq("S59-05", "P7.24", 2, "What happens in fusion so that energy is released?",
    [o("A small amount of mass is lost.", True), o("Chemical bonds between nuclei break.", why="Fusion is nuclear, not chemical, and nuclei have no chemical bonds."),
     o("Electrons drop to lower energy levels.", why="Fusion involves nuclei, not electrons."), o("Neutrons are absorbed and give out heat.", why="That isn't how fusion releases energy. The products have less mass, and that mass is released as energy.")],
    "The products have slightly less total mass than the nuclei that fused. That mass difference is released as energy.", ["fusion", "mass"])

twotier("S59-06", "P7.24", 2, "Two small nuclei fuse to make a larger nucleus.",
        "How does the total mass of all the products compare with the total mass of the two nuclei that fused?",
        [o("Slightly less", True), o("Slightly more", why="Some mass is released as energy."), o("Exactly the same", why="A little mass is released as energy.")],
        "Why?",
        [o("Some of the mass is released as energy.", True, sup="Slightly less"),
         o("The new nucleus is bigger, so it has more mass.", why="The new nucleus is bigger than either one, but the products together have slightly less mass.", sup="Slightly more"),
         o("Energy is taken in and stored as mass.", why="Fusion releases energy; it doesn't take it in.", sup="Slightly more"),
         o("Mass is always exactly conserved in any reaction.", why="In nuclear reactions a little mass is released as energy.", sup="Exactly the same")],
        "In fusion, the products have slightly less total mass than the nuclei that fused. That mass difference is released as energy.", ["fusion", "mass"])

typed("S59-07", "P7.24", 2, "In fusion, the products have slightly less total mass than the nuclei that fused. What does this mass difference become?", "One or two words",
      ["energy", "kinetic energy", "a lot of energy", "lots of energy", "large amount of energy", "a large amount of energy", "huge amount of energy",
       "lots of kinetic energy", "nuclear energy", "some energy",
       "energy released", "energy is released", "energy was released", "energy given out", "energy is given out", "a lot of energy is released",
       "heat energy", "thermal energy", "light and heat energy", "heat and light energy"],
      ["neutrons", "electrons", "mass", "heat", "light", "heat and light", "light and heat"],
      ["energy", "Energy", "enrgy", "kinetic energy", "a lot of energy", "lots of energy", "large amount of energy", "nuclear energy",
       "energy released", "energy is released", "heat energy", "thermal energy", "light and heat energy"], ["electrons", "mass", "atoms", "carbon dioxide", "heat", "neutrons"],
      "The mass difference becomes energy.", ["fusion", "energy"],
      rw={"heat": "Say energy. The mass difference becomes energy, which can later heat the surroundings.", "heat and light": "Say energy. Heat and light are only where some of it ends up.", "light and heat": "Say energy. Heat and light are only where some of it ends up.",
          "light": "Say energy. Light is only one form some of it takes.",
          "neutrons": "Some fusion reactions do release a neutron, but the mass difference becomes energy.",
          "electrons": "No electrons are released. The 'lost' mass becomes energy.", "mass": "The mass is what is 'lost'. It is released as energy."})

typed("S59-08", "P7.25", 1, "Which nuclear process is the energy source of stars?", "One word",
      ["fusion", "nuclear fusion", "hydrogen fusion", "fusion of hydrogen", "fusion of hydrogen nuclei", "nuclear fusion of hydrogen", "fusion of hydrogen into helium",
       "fusion reaction", "fusion reactions", "nuclear fusion reaction", "nuclear fusion reactions", "it is fusion"],
      ["fission", "burning", "combustion", "fission reaction", "nuclear fission"],
      ["Fusion", "nuclear fusion", "fuson", "fusion of hydrogen", "fusion of hydrogen nuclei", "fusion reaction", "fusion reactions", "nuclear fusion reactions", "it is fusion"], ["fission", "burning", "combustion", "gravity", "fussion"],
      "Stars are powered by fusion.", ["fusion", "star"],
      rw={"fission": "Fission splits heavy nuclei. Stars join light ones: fusion, spelt with one s.",
          "fission reaction": "Fission splits heavy nuclei. Stars join light ones: fusion, spelt with one s.",
          "nuclear fission": "Fission splits heavy nuclei. Stars join light ones: fusion, spelt with one s.", "burning": "Burning is chemical. Stars are powered by nuclear fusion.", "combustion": "Combustion is chemical. Stars are powered by nuclear fusion."})

cols("S59-09", "P7.25", 2, "In a star like the Sun, fusion joins one kind of nucleus to make another. Choose one answer in each column.",
     [("Joins nuclei of", [o("Hydrogen", True), o("Uranium", why="Uranium nuclei split in fission."), o("Iron", why="Iron can't be fused to release energy."), o("Oxygen", why="The Sun fuses hydrogen.")]),
      ("To make", [o("Helium", True), o("Hydrogen", why="Hydrogen is the fuel."), o("Uranium", why="Fusion in the Sun makes helium."), o("Iron", why="The Sun makes helium.")])],
     "The Sun fuses hydrogen nuclei into helium.", ["fusion", "hydrogen", "helium"])

mcq("S59-10", "P7.25", 2, "Why is it hard to generate electricity from fusion on Earth?",
    [o("Keeping the fuel hot and dense for long enough is hard.", True), o("Fusion only happens inside stars, never on Earth.", why="Fusion has been done on Earth in experiments. The problem is keeping the fuel hot and dense for long enough."),
     o("The hydrogen fuel it needs cannot be found on Earth.", why="Hydrogen isotopes are found in water."), o("It needs uranium, and uranium is too rare on Earth.", why="Fusion uses light nuclei, not uranium.")],
    "Fusion has been achieved in experiments. Making useful electricity needs fusion to keep going, and to give out more energy than the equipment uses.", ["fusion"])

cols("S59-11", "P7.26", 2, "Why does fusion need a very high temperature? Choose one answer in each column.",
     [("Nuclei are", [o("Positively charged", True), o("Negatively charged", why="Nuclei contain protons, so they are positive."), o("Uncharged", why="Nuclei contain protons, so they are positive.")]),
      ("A high temperature helps because", [o("They move fast enough to get close", True), o("They lose their positive charge", why="Nuclei stay positive at any temperature. Heat makes them move faster."), o("Their repulsion turns to attraction", why="Like charges always repel. Fast nuclei get close despite the repulsion.")])],
     "Nuclei are positive and repel. High temperature gives them enough kinetic energy to get close enough to fuse.", ["fusion", "repulsion"])

mcq("S59-12", "P7.26", 3, "How does a very high temperature help positive nuclei get close enough to fuse?",
    [o("It makes nuclei move fast enough to get close.", True), o("It removes the positive charge from the nuclei.", why="Nuclei stay positive. They need enough energy to get close anyway."),
     o("It breaks the chemical bonds between the atoms.", why="Heating does break chemical bonds, but that doesn't help nuclei get close despite their repulsion."), o("It makes the positive nuclei attract each other.", why="They still repel; they just move fast enough to get close.")],
    "Hot nuclei move fast enough to get close despite the electrostatic repulsion between them.", ["fusion", "kinetic energy"])

spot("S59-13", "P7.26", 2, "A student explains why fusion is difficult.",
     ["Hydrogen nuclei are positively charged.", "Like charges attract each other.", "So nuclei need a lot of kinetic energy to get close enough to fuse."], 1,
     [o("Like charges push each other apart.", True),
      o("Opposite charges repel each other.", why="Opposite charges attract. It is like charges (both positive here) that repel each other."),
      o("Like charges only repel when they are hot.", why="Like charges repel at any temperature. Heating just gives the nuclei enough energy to get close despite the repulsion."),
      o("Like charges cancel each other out.", why="Two positive charges don't cancel. They push each other apart.")],
     "Positive nuclei repel, so they need high kinetic energy (high temperature) to get close.", ["repulsion", "fusion"])

mcq("S59-14", "P7.26", 2, "Why does squeezing the fuel to a high pressure help fusion?",
    [o("It makes nuclei collide more often.", True), o("It gives nuclei an electric charge.", why="Nuclei are already charged. Pressure packs them closer together."),
     o("It cools nuclei so they can join.", why="Pressure doesn't cool them. It packs them closer, so they meet more often."),
     o("It makes the nuclei much larger.", why="Pressure doesn't change the size of a nucleus. It packs nuclei closer together.")],
    "Squeezing packs more nuclei into each unit of volume, so they collide more often.", ["fusion", "pressure"])

mcq("S59-15", "P7.23", 2, "Which is true of fission but not of fusion?",
    [o("It splits a heavy nucleus.", True), o("It releases a lot of energy.", why="Both release energy."),
     o("It changes nuclei into others.", why="Both change nuclei."), o("It powers the Sun and stars.", why="The Sun is powered by fusion.")],
    "Fission splits a heavy nucleus. Fusion joins light nuclei. Both release energy.", ["fission", "fusion"])

typed("S59-16", "P7.25", 2, "Which element is made when hydrogen nuclei fuse in the Sun?", "One word",
      ["helium", "he", "helium 4", "helium 3", "he 4", "he 3", "4he", "3he"], ["hydrogen", "uranium", "carbon"],
      ["Helium", "helim", "heluim", "helium-4", "helium4", "Helium-3", "He-4"], ["hydrogen", "uranium", "carbon", "oxygen"],
      "Hydrogen fuses into helium.", ["fusion", "helium"])

# =====================================================================
# Extra questions so each star has about 20 different questions (John, 16 Dec: 10-question first check, fresh retries)
# =====================================================================
mcq("S53-19", "P7.7", 2, "A nucleus emits a gamma ray. Which statement is true?",
    [o("It is the same isotope, with less energy.", True),
     o("It becomes a nucleus of a different element.", why="Gamma changes neither number, so the element stays the same."),
     o("Its mass number decreases by one.", why="A gamma ray carries away energy, not protons or neutrons, so the mass number stays the same."),
     o("It loses one electron from its shells.", why="Gamma comes from the nucleus. It carries away energy only.")],
    "Gamma emission changes neither number: the nucleus just loses energy.", ["gamma", "nucleus"])

numeric("S53-20", "P7.8", 1, "A nucleus emits a neutron: [[{A}|{Z}|X]] → [[?|{Z}|X]] + [[1|0|n]]. What is the missing mass number?", "",
        [{"A": a, "Z": z, "answer": a - 1} for a, z in [(5, 2), (7, 2), (10, 3), (13, 4), (25, 8), (28, 9)]],
        "Mass numbers balance: {A} = ? + 1, so the mass number decreases by 1.", ["nuclear equation", "neutron"], wrong_from=["A", "A-4"])
work("S53-20", "Mass numbers balance: the neutron has mass number 1, so the mass number decreases by 1.\n{A} = ? + 1\n? = {A} − 1\n? = {xA}")

twotier("S54-17", "P7.9", 1, "A Geiger-Müller tube is moved closer to a radioactive source.",
        "What happens to the count rate?",
        [o("It increases", True), o("It decreases", why="Closer to the source, more of the radiation enters the tube."),
         o("It stays the same", why="The source gives out the same radiation, but more of it reaches the tube when it is closer.")],
        "Why?",
        [o("More of the radiation spreading out from the source enters the tube.", True, sup="It increases"),
         o("The source's activity rises when the tube is near it.", why="Activity depends only on the source. The tube just catches more of the radiation.", sup="It increases"),
         o("The tube shields the source, so less radiation is given out.", why="The tube doesn't change what the source gives out. Closer, more radiation enters it.", sup="It decreases"),
         o("The source gives out the same radiation, so the count rate can't change.", why="The activity is the same, but more of the radiation reaches the tube when it is closer.", sup="It stays the same")],
        "Radiation spreads out from the source. Closer to it, more of the radiation enters the tube, so the count rate rises. The activity doesn't change.", ["count rate", "Geiger-Müller tube"])

cols("S54-18", "P7.9", 2, "How do these detectors show ionising radiation? Choose one answer in each column.",
     [("Photographic film", [o("It darkens more with more exposure", True), o("It shows a count rate at each moment", why="Film builds up a record over time; it gives no live count."),
                             o("It glows while radiation hits it", why="Film doesn't glow. It darkens where radiation has hit it.")]),
      ("Geiger-Müller tube and counter", [o("It shows a count rate at each moment", True), o("It darkens more with more exposure", why="That is photographic film. The tube and counter give a count rate."),
                              o("It glows while radiation hits it", why="The tube doesn't glow. Radiation detected by the tube makes a pulse, which the counter counts.")])],
     "Film darkens to record total exposure. A Geiger-Müller tube with a counter gives the count rate now.", ["photographic film", "Geiger-Müller tube"])

mcq("S54-19", "P7.10", 2, "Which of these is a man-made source of background radiation?",
    [o("Medical X-rays", True), o("Radon gas", why="Radon comes naturally from rocks."),
     o("Cosmic rays", why="Cosmic rays come naturally from space."), o("Carbon-14 in food", why="Carbon-14 is made naturally in the atmosphere.")],
    "Most background is natural. Man-made sources include medical uses, nuclear waste and fallout.", ["background radiation"])

mcq("S54-20", "P7.10", 2, "Background radiation is higher in some areas built on granite. Why?",
    [o("Granite gives off more radon gas.", True), o("Granite contains more carbon-14.", why="Carbon-14 is not what makes granite areas higher. Granite contains uranium, and its decay produces radon gas."),
     o("Granite blocks cosmic rays less well.", why="Rock under your feet doesn't shield you from cosmic rays coming from above. Granite gives off radon."),
     o("Granite stores up the Sun's radiation.", why="Rock doesn't store radiation from the Sun. Granite contains uranium, and its decay produces radon gas.")],
    "Granite contains uranium, and its decay produces radon gas. Radon is the biggest natural source.", ["radon", "background radiation"])

mcq("S56-19", "P7.14", 2, "A gamma tracer is added to water in an underground pipe to find a leak. Why gamma?",
    [o("It penetrates far enough to be detected.", True), o("It is the most ionising, so it is easy to find.", why="Gamma is the least ionising. It's used because it penetrates soil."),
     o("It has the longest half-life, so it lasts.", why="Half-life belongs to an isotope, not to a type of radiation."), o("It is absorbed by the water in the pipe.", why="It must get out of the pipe and through the soil.")],
    "The radiation has to get through the soil to a detector above, so gamma is used. The tracer needs a short half-life.", ["tracer", "gamma"])

# Pipe-leak tracers are never examined: S56-19 keeps them; this replaces S56-20.
mcq("S56-52", "P7.14", 2, "Plastic syringes are sealed in packs, then sterilised with gamma rays instead of being boiled. Why is gamma a good choice?",
    [o("It gets through the sealed pack without heating it", True),
     o("It makes the syringes radioactive, so bacteria can't grow", why="Gamma kills the bacteria. The syringes never become radioactive."),
     o("It is weakly penetrating, so it only reaches the surface", why="Gamma is the most penetrating. That is why it gets through the sealed pack."),
     o("It is strongly ionising, so it is safe to handle", why="Gamma is weakly ionising, and it is harmful: the source is used behind thick shielding.")],
    "Gamma passes through the sealed pack and kills the bacteria without heating, so plastic that could soften or melt if boiled can be sterilised.", ["sterilising", "gamma"])

typed("S57-14", "P7.17", 2, "Fission and fusion release energy from nuclei. Name one other nuclear process that releases energy.", "One or two words",
      ["radioactive decay", "decay", "nuclear decay", "alpha decay", "beta decay", "gamma emission", "radioactivity", "gamma decay", "alpha emission", "beta emission",
       "alpha particle emission", "beta particle emission", "gamma ray emission", "neutron emission"], ["fusion", "fission", "ionisation"],
      ["radioactive decay", "Decay", "alpha decay"], ["fusion", "fission", "burning", "ionisation"],
      "Fission, fusion and radioactive decay all release energy from the nucleus.", ["radioactive decay", "fission", "fusion"],
      rw={"fusion": "Fusion is already named in the question.", "fission": "Fission is already named in the question.", "ionisation": "Ionisation happens in atoms the radiation hits. It's not a nuclear process."})

mcq("S57-15", "P7.17", 2, "A neutron makes a uranium-235 nucleus split. Where does the energy released come from?",
    [o("The nuclear store of the uranium", True),
     o("The nuclear store of the neutron", why="The neutron only starts the split. The energy comes from the uranium nucleus as it splits."),
     o("The kinetic store of the uranium", why="The uranium nucleus is barely moving before it splits. The energy comes from its nuclear store."),
     o("The kinetic store of the neutron", why="The neutron starts the fission, but the energy comes from the uranium nucleus.")],
    "Fission transfers energy from the nuclear store of the uranium, mostly into the kinetic store of the products.", ["fission", "energy store"])

spot("S57-16", "P7.18", 2, "A student describes what happens to the energy from fission.",
     ["A uranium-235 nucleus absorbs a neutron and splits.", "The fission products fly apart with a lot of kinetic energy.", "They soon slow down inside the fuel rod.", "So their kinetic energy is used up and gone."], 3,
     [o("So their energy goes to the atoms they hit, heating the fuel.", True),
      o("So their energy goes back into the nuclear store of the uranium.", why="Energy isn't put back into the uranium. The products pass it to the atoms they hit, so the fuel heats up."),
      o("So their energy goes to the control rods, which absorb and store it.", why="Control rods absorb neutrons, not the products' energy. The atoms the products hit gain the energy, so the fuel heats up."),
      o("So their energy goes into making the 2 or 3 new neutrons.", why="The neutrons are made in the split itself. The products' kinetic energy goes to the atoms they hit, heating the fuel.")],
     "Energy is never used up. The fast fission products collide with atoms around them and pass on their kinetic energy, so the fuel and the reactor core get hot.", ["fission", "kinetic energy"])

mcq("S57-17", "P7.18", 2, "Why does fission make the reactor core hot?",
    [o("The fast products collide with atoms around them.", True), o("The uranium fuel burns, like coal in a furnace.", why="Nothing burns. Fission is a nuclear change."),
     o("The moderator speeds up the fission products.", why="The moderator slows neutrons down. The fast fission products heat the core as they collide with atoms."), o("Gamma rays are a kind of heat that spreads out.", why="Gamma rays are electromagnetic waves, not heat, and carry only a small part of the energy.")],
    "The fission products move fast. As they collide with nearby atoms, their kinetic energy becomes thermal energy.", ["fission", "kinetic energy"])

# Different splits from S53-09's, so one doesn't hand a student the other's numbers (each balances: mass 236, atomic 92)
FISS2 = [(90, 38, "Sr", 143, 54, "Xe"), (146, 57, "La", 87, 35, "Br"), (100, 40, "Zr", 134, 52, "Te"), (95, 39, "Y", 139, 53, "I")]
numeric("S57-18", "P7.19", 3, "[[235|92|U]] absorbs a neutron and splits into [[{A1}|{Z1}|{X1}]], one other nucleus and {k} neutrons. What is the mass number of the other nucleus?", "",
        [{"A1": a1, "Z1": z1, "X1": x1, "k": 236 - a1 - a2, "answer": a2} for a1, z1, x1, a2, z2, x2 in FISS2],
        "Mass numbers: 235 + 1 = 236. Take off the first nucleus and the neutrons: what's left is the other nucleus.", ["fission", "daughter nuclei"],
        wrong_from=["235-A1-k", "236-A1"])
work("S57-18", "Mass numbers balance. Take off the first nucleus and the neutrons: what's left is the other nucleus.\n"
     "mass number on left = 235 + 1\nmass number on left = 236\nother nucleus = 236 − {A1} − {k}\nother nucleus = {xA}")

typed("S57-19", "P7.19", 1, "When uranium-235 splits, two daughter nuclei are made. Which particles are also released that can cause more fissions?", "One word",
      ["neutrons", "neutron", "2 or 3 neutrons", "two or three neutrons", "free neutrons", "2 neutrons", "3 neutrons", "two neutrons", "three neutrons",
       "2 3 neutrons", "fast neutrons", "neutrons and gamma rays", "neutrons and gamma",
       "neutrons released", "neutrons are released", "more neutrons", "extra neutrons", "some neutrons", "a few neutrons"],
      ["protons", "proton", "electrons", "electron", "alpha particles", "gamma", "gamma rays", "photons"],
      ["neutrons", "Neutrons", "2 or 3 neutrons", "nuetrons", "2 neutrons", "three neutrons", "two neutrons", "3 neutrons", "2-3 neutrons",
       "neutrons released", "neutrons are released", "more neutrons", "extra neutrons"],
      ["protons", "electrons", "alpha particles", "photons", "gamma", "gamma rays", "neutrinos"],
      "Fission releases 2 or 3 neutrons, which can cause more fissions.", ["fission", "neutron"],
      rw={"protons": "The protons stay in the daughter nuclei. Fission releases neutrons.", "electrons": "Electrons are not released by fission. Neutrons are.",
          "gamma": "Gamma rays are given out too, but they can't cause more fissions. The 2 or 3 neutrons can.",
          "gamma rays": "Gamma rays are given out too, but they can't cause more fissions. The 2 or 3 neutrons can.",
          "photons": "Gamma rays are given out too, but they can't cause more fissions. The 2 or 3 neutrons can."})

twotier("S57-20", "P7.17", 2, "Uranium decays slowly in rocks, without splitting.",
        "Does this radioactive decay release energy?",
        [o("Yes", True), o("No", why="Decay releases energy: the radiation carries it away.")],
        "Why?",
        [o("The radiation carries energy away from the nucleus.", True, sup="Yes"),
         o("The rock around it gives the radiation its energy.", why="The energy comes from the nucleus. The radiation carries it away into the rock.", sup="Yes"),
         o("Only fission and fusion release nuclear energy.", why="Radioactive decay is also a source of nuclear energy.", sup="No"),
         o("The nucleus does not split, so no energy changes.", why="The nucleus doesn't need to split. Emitting radiation releases energy.", sup="No")],
        "Radioactive decay releases energy from the nucleus, carried by the radiation. It is one reason the Earth's interior stays hot.", ["radioactive decay", "energy"])

mcq("S58-17", "P7.20", 3, "A reactor runs at a steady rate. On average, how many of the neutrons from each fission go on to cause another fission?",
    [o("One", True),
     o("None", why="Then the chain reaction would stop."),
     o("Two", why="Then the number of fissions would double in every generation, out of control."),
     o("Three", why="Then the number of fissions would grow even faster, out of control.")],
    "Steady rate: on average one neutron from each fission causes one more fission. The rest escape or are absorbed without causing fission, many of them by the control rods.", ["chain reaction", "control rods"])

twotier("S58-18", "P7.21", 3, "The graphite moderator is removed from a reactor. The control rods are not moved and the cooling keeps working.",
        "What happens to the rate of fission?",
        [o("It falls", True), o("It rises", why="Fast neutrons are less likely to be absorbed by U-235, so there are fewer fissions."),
         o("It stays the same", why="The moderator's job is to slow neutrons so that they cause fission.")],
        "Why?",
        [o("Fast neutrons are less likely to be absorbed by U-235.", True, sup="It falls"),
         o("The moderator absorbs neutrons, so removing it frees more.", why="The moderator absorbs very few neutrons. Its job is to slow them down.", sup="It rises"),
         o("Faster neutrons hit nuclei harder, so they cause more fissions.", why="U-235 absorbs slow neutrons more easily, not fast ones.", sup="It rises"),
         o("The moderator only cools the core, so nothing changes.", why="The moderator slows neutrons so they can cause fission.", sup="It stays the same")],
        "Without the moderator, neutrons stay fast and are less likely to be absorbed by U-235, so fewer fissions happen.", ["moderator", "fission"])

cols("S58-19", "P7.21", 2, "Match each part of a reactor to its main job. Choose one answer in each column.",
     [("Control rods", [o("Absorb neutrons", True), o("Slow neutrons down", why="That's the moderator."), o("Reduce radiation outside", why="That's the shielding.")]),
      ("Moderator", [o("Slow neutrons down", True), o("Absorb neutrons", why="That's the control rods."), o("Reduce radiation outside", why="That's the shielding.")]),
      ("Shielding", [o("Reduce radiation outside", True), o("Slow neutrons down", why="That's the moderator."),
                     o("Keep heat in the core", why="Heat is carried away from the core to make steam. The shielding is there to absorb radiation.")])],
     "Control rods absorb neutrons, the moderator slows them, and the shielding absorbs most of the radiation (gamma and neutrons) escaping from the core.", ["control rods", "moderator", "shielding"])

typed("S58-20", "P7.22", 2, "Name one type of radiation from a reactor core that the thick shielding must absorb.", "One or two words",
      ["gamma", "gamma rays", "gamma radiation", "neutrons", "neutron", "γ", "neutron radiation", "gamma photon", "gamma photons", "gamma ray", "γ rays", "γ radiation"], ["alpha", "beta", "alpha particles", "beta particles"],
      ["gamma", "Neutrons", "gamma rays", "gama"], ["alpha", "beta", "x-rays", "heat"],
      "Gamma rays and neutrons get through a lot of material, so the shielding must be thick concrete and steel.", ["shielding", "gamma", "neutron"],
      rw={"alpha": "Alpha is stopped by paper, so it doesn't need thick shielding.", "beta": "Beta is stopped by a few mm of aluminium.",
          "alpha particles": "Alpha is stopped by paper, so it doesn't need thick shielding.", "beta particles": "Beta is stopped by a few mm of aluminium."})

mcq("S59-17", "P7.24", 2, "Which of these is a fusion reaction?",
    [o("[[12|6|C]] + [[4|2|He]] → [[16|8|O]] + γ", True),
     o("[[235|92|U]] + [[1|0|n]] → [[141|56|Ba]] + [[92|36|Kr]] + 3 [[1|0|n]]", why="A large nucleus splits: that's fission."),
     o("[[226|88|Ra]] → [[222|86|Rn]] + [[4|2|α]]", why="One nucleus emits an alpha particle: that's radioactive decay."),
     o("[[14|6|C]] → [[14|7|N]] + [[0|−1|β]]", why="One nucleus emits a beta particle: that's radioactive decay.")],
    "Fusion: two small nuclei join to make a larger one. Here carbon and helium nuclei join to make oxygen, as happens inside older stars.", ["fusion", "nuclear equation"])

twotier("S59-18", "P7.24", 3, "Deuterium and tritium nuclei fuse: [[2|1|H]] + [[3|1|H]] → [[4|2|He]] + [[1|0|n]]. Before: total mass 8.351 × 10⁻²⁷ kg. After: total mass 8.320 × 10⁻²⁷ kg.",
        "Does this reaction release energy?",
        [o("Yes", True), o("No", why="The total mass after is less than before. That missing mass is released as energy.")],
        "Why?",
        [o("Mass is lost, and it is released as energy.", True, sup="Yes"),
         o("There are fewer particles after, so energy is released.", why="There are two particles before and two after. Energy is released because the mass after is less.", sup="Yes"),
         o("The mass after is less, so energy must have been taken in.", why="Taking in energy would add mass. Less mass after means energy has been released.", sup="No"),
         o("Both totals have the same power of ten, so nothing has changed.", why="The numbers in front differ: the mass falls by 0.031 × 10⁻²⁷ kg, and that mass is released as energy.", sup="No")],
        "The products have less mass than the nuclei that fused (8.320 < 8.351, in units of 10⁻²⁷ kg). The missing mass is released as energy, mostly as kinetic energy of the helium nucleus and the neutron.", ["fusion", "mass"])

mcq("S59-19", "P7.25", 1, "Where does a star get the energy it gives out?",
    [o("Fusion of nuclei in its core", True), o("Fission of uranium in its core", why="Stars are powered by fusion of light nuclei."),
     o("Burning of gases at its surface", why="Stars don't burn like a fire. Fusion powers them."), o("Radioactive decay in its core", why="Some decay happens, but stars are powered by fusion.")],
    "Stars are powered by nuclear fusion, mainly hydrogen into helium.", ["fusion", "star"])

typed("S59-20", "P7.26", 2, "Two hydrogen nuclei approach each other. What type of force pushes them apart and makes fusion hard?", "Two words",
      ["electrostatic repulsion", "electrostatic force", "electric repulsion", "electrostatic forces", "electrical repulsion", "like charges repel", "charge repulsion", "electric force", "electric forces", "electrical force", "electrostatic", "coulomb repulsion", "electrostatic repulsive force", "electrostatic forces of repulsion", "electrostatic force of repulsion", "electrostatic repulsion of protons", "electrostatic repulsion between protons", "electrostatic repulsion between nuclei", "electrostatic repulsion between the nuclei", "electrostatic repulsion of the protons", "electrostatic repulsion of nuclei", "coulomb force", "coulomb forces", "protons repel", "the protons repel", "repulsion of positive charges", "repulsion between positive charges", "positive charges repel", "positive charges repelling", "repulsion between protons", "repulsion of protons", "positive charges", "their positive charges", "like charges", "both positive", "they are both positive", "positive charge", "electrostatic repulsion of positive charges"],
      ["gravity", "attraction", "strong force", "magnetism", "electrostatic attraction", "nuclear force", "repulsion", "repulsive force", "they repel", "repelling", "force of repulsion"],
      ["electrostatic repulsion", "electrostatic force", "electrostatic repulshun", "electric force", "electrostatic",
       "electrostatic forces of repulsion", "electrostatic repulsion of protons", "Coulomb force", "protons repel", "positive charges",
       "repulsion of positive charges", "positive charges repel"],
      ["gravity", "attraction", "strong force", "magnetism", "electrostatic attraction", "nuclear force", "repulsion", "they repel"],
      "Both nuclei are positive, so electrostatic repulsion pushes them apart. They need a high temperature to get close enough.", ["electrostatic repulsion", "fusion"],
      rw={"repulsion": "Say what kind of force: it is electrostatic repulsion, because both nuclei are positive.", "repulsive force": "Say what kind of force: it is electrostatic repulsion, because both nuclei are positive.", "they repel": "Say what kind of force: it is electrostatic repulsion, because both nuclei are positive.", "repelling": "Say what kind of force: it is electrostatic repulsion, because both nuclei are positive.", "force of repulsion": "Say what kind of force: it is electrostatic repulsion, because both nuclei are positive.",
          "gravity": "Gravity pulls things together. The push apart is electrostatic repulsion.", "attraction": "Both nuclei are positive, so they repel.",
          "magnetism": "It's an electric force: like charges repel.",
          "electrostatic attraction": "Both nuclei are positive, so the electrostatic force between them is repulsion, not attraction.",
          "strong force": "What pushes them apart is electrostatic repulsion: both nuclei are positive.",
          "nuclear force": "What pushes them apart is electrostatic repulsion: both nuclei are positive."})
