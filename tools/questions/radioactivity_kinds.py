# Radioactivity: the website-marked question kinds John approved (22-23 Dec 2026), mixed into every Star check.
# Learn holds the activities and worked examples; Check holds the questions, and every kind sits in it together.
# Kinds: Definition (choose the one that scores, or fill the key word), Explain, in two steps, Choose the statements
# that score, Put in order (only where physics fixes the order), Spot the misconception.
# use = ["check", "fix"] (add()'s default). Run by build_radioactivity.py after radioactivity_samples.py (shares its helpers).
# Definitions use the wording in data/definitions.json ("say"); other wordings the schemes credit still mark right.


def K(kind, nw=(), **extra):
    """Label the item just added with its kind and the families it must never share a check with."""
    it = items[-1]
    it["kind"] = kind
    if nw:
        it["not_with"] = sorted(set(it.get("not_with", []) + list(nw)))
    it.update(extra)


def order(id, spec, level, stem, statements, fb, kt, accept=None):
    """statements: (text, why) in the right order. accept: other orders physics also allows (lists of indices)."""
    d = dict(id=id, star=id[:3], spec=spec, type="order", level=level, stem=stem,
             statements=[{"t": t, "why": w} for t, w in statements], feedback=fb, key_terms=kt)
    if accept:
        d["accept"] = accept
    add(**d)


def misc(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None):
    """Spot the misconception: wrong = the first line with the misconception; carried = later knock-on lines.
    Every fix denies the misconception; they differ only in the reason, and one reason is right."""
    d = dict(id=id, star=id[:3], spec=spec, type="spot", level=level, stem=stem, lines=lines, wrong=wrong,
             fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    add(**d)


DEF, TWO, SCORE, ORDER, MISC = ("Definition", "Explain, in two steps", "Choose the statements that score",
                                "Put in order", "Spot the misconception")

# =====================================================================
# S51 Atoms and isotopes
# =====================================================================
typed("S51-81", "P7.3", 1,
      "Complete the definition. Isotopes are atoms with the same number of ________ but a different number of neutrons.",
      "One word",
      ["protons", "proton", "atomic number", "proton number", "protons (atomic number)"],
      ["electrons", "electron", "neutrons", "neutron", "nucleons", "nucleon", "mass number", "nucleon number", "element", "elements"],
      ["protons", "Protons.", "proton", "atomic number", "protns", "protons (atomic number)"],
      ["electrons", "neutrons", "nucleons", "mass number", "element", "atoms", "protons and electrons"],
      "Isotopes have the same number of protons, so they are the same element, but different numbers of neutrons, so their mass numbers differ.",
      ["isotope", "proton", "neutron"],
      rw={"electrons": "Atoms that differ in electrons are ions. Isotopes have the same number of protons.",
          "electron": "Atoms that differ in electrons are ions. Isotopes have the same number of protons.",
          "neutrons": "The neutrons are what differ. What stays the same is the number of protons.",
          "neutron": "The neutrons are what differ. What stays the same is the number of protons.",
          "nucleons": "Isotopes have different numbers of nucleons. What stays the same is the number of protons.",
          "nucleon": "Isotopes have different numbers of nucleons. What stays the same is the number of protons.",
          "mass number": "Isotopes have different mass numbers. What stays the same is the number of protons.",
          "nucleon number": "Isotopes have different nucleon numbers. What stays the same is the number of protons.",
          "element": "Mark schemes now ignore 'same element'. Say same number of protons.",
          "elements": "Mark schemes now ignore 'same element'. Say same number of protons."},
      model="protons")
K(DEF, ["S51-12", "S51-13", "S51-17", "S51-19", "S51-20", "S51-21", "S51-22", "S51-62", "S51-64", "S51-83"])

mcq("S51-82", "P7.3", 1, "Which definition of mass number would score the mark?",
    [o("The total number of protons and neutrons in a nucleus", True),
     o("The total number of protons and electrons in an atom",
       why="Electrons are not counted. They are outside the nucleus, and the mass number counts only the particles in it."),
     o("The total number of protons in a nucleus",
       why="That is the atomic number. The mass number counts the neutrons as well."),
     o("The total number of protons, neutrons and electrons in an atom",
       why="Electrons are outside the nucleus and are not counted. The mass number is protons + neutrons.")],
    "Mass number (nucleon number) = the number of protons + the number of neutrons. Atomic number is the number of protons alone.",
    ["mass number", "nucleon", "proton", "neutron"])
K(DEF, ["S51-09", "S51-15", "S51-16", "S51-61"])

misc("S51-83", "P7.3", 2, "A student compares atoms of carbon-12 and carbon-14.",
     ["Carbon-12 and carbon-14 are both carbon, so both have 6 protons.",
      "The mass number of carbon-14 is 2 more than that of carbon-12.",
      "So carbon-14 has 2 more electrons than carbon-12.",
      "So carbon-14 atoms have a negative charge."], 2,
     [o("It has no extra electrons, as the mass number counts only protons and neutrons.", True),
      o("It has no extra electrons, as extra electrons would make it a different element.",
        why="The number of protons decides the element. Extra electrons would make an ion. The extra 2 here are neutrons."),
      o("It has no extra electrons, as electrons are held inside the nucleus.",
        why="Electrons are in shells outside the nucleus. That is why the mass number doesn't count them: the extra 2 are neutrons."),
      o("It has no extra electrons, as electrons have the same charge as neutrons.",
        why="Electrons are negative and neutrons have no charge. The extra 2 are neutrons, because the mass number counts only protons and neutrons.")],
     "Both have 6 protons. The mass number counts protons and neutrons, so carbon-14 has 2 more neutrons. Neutral atoms of both have 6 electrons and no overall charge.",
     ["isotope", "mass number", "neutron"], carried=[3])
K(MISC, ["S51-17", "S51-21", "S51-62", "S51-64"])

multi("S51-84", "P7.2", 2,
      "A student explains why an atom has no overall charge. Which statements would score marks? Choose all that apply.",
      [o("It has the same number of electrons as protons.", True),
       o("A proton and an electron have equal and opposite charges.", True),
       o("It has the same number of neutrons as protons.",
         why="Neutrons have no charge, so their number makes no difference. Many atoms have more neutrons than protons."),
       o("Its protons and neutrons have opposite charges.",
         why="Neutrons have no charge at all. The negative charges are the electrons."),
       o("Its electrons are in shells around the nucleus.",
         why="True, but where the electrons are doesn't explain why the charges cancel. The marks are for equal numbers and equal, opposite charges."),
       o("Its nucleus contains almost all of its mass.",
         why="True, but mass has nothing to do with charge. The marks are for equal numbers and equal, opposite charges.")],
      "Each proton is +1 and each electron is −1. An atom has as many electrons as protons, so the charges cancel.",
      ["proton", "electron", "relative charge"])
K(SCORE, ["S51-04", "S51-07", "S51-10", "S51-61"])

# =====================================================================
# S52 Alpha, beta and gamma
# =====================================================================
mcq("S52-81", "P7.4", 1, "Radioactive decay is random. Which statement of what random means would score the mark?",
    [o("It is not possible to know when a nucleus will decay.", True),
     o("It is not possible to know which radiation a nucleus gives out.",
       why="Each isotope decays in its own known way: alpha, beta or gamma. What no one can know is when each nucleus will decay."),
     o("It is not possible to know how fast a sample's activity falls.",
       why="The half-life tells us how fast the activity falls, because a sample has huge numbers of nuclei. Random is about when each one decays."),
     o("It is not possible to know whether a nucleus is unstable.",
       why="We know which isotopes are unstable: they are the radioactive ones. What we can't know is when one will decay.")],
    "Random: it is not possible to know when a nucleus will decay. Nothing we do, such as heating it, changes that.",
    ["random", "decay", "unstable nucleus"])
K(DEF, ["S52-01", "S52-22", "S52-25", "S52-26", "S52-27", "S54-08", "S54-12", "S55-04"])

twotier("S52-82", "P7.5", 2,
        "An alpha source 1 cm from a detector gives a count rate well above background. It is moved to 10 cm away, with only air between.",
        "What does the detector read now?",
        [o("About the background count rate", True),
         o("About a tenth of the first count rate", why="It would not just fall in step with distance: the air absorbs every alpha particle within a few centimetres."),
         o("About the same count rate as before", why="Alpha particles don't get through 10 cm of air, so none reach the detector.")],
        "Why?",
        [o("Alpha particles only travel a few centimetres in air.", True, sup="About the background count rate"),
         o("Alpha particles lose energy only when they hit a solid.", why="Alpha ionises the air all along its path, so it loses its energy within a few centimetres.", sup="About the same count rate as before"),
         o("The count falls in step with the distance, ten times further.", why="Spreading out lowers the count, but here the air absorbs all the alpha: only background is left.", sup="About a tenth of the first count rate"),
         o("The source's activity falls when it is further from the detector.", why="Activity belongs to the source. Moving it doesn't change how many nuclei decay each second.", sup="About a tenth of the first count rate")],
        "Alpha particles ionise strongly, so they lose their energy within a few centimetres of air. At 10 cm the detector picks up only background.",
        ["alpha particle", "penetrating", "background"])
K(TWO, ["S52-14", "S52-32"])

multi("S52-83", "P7.6", 2,
      "A student plans an experiment to find which radiations a source gives out, using paper, aluminium and lead. Which statements would score marks in the method? Choose all that apply.",
      [o("Measure the background count rate with the source removed.", True),
       o("Measure the count rate with each absorber in turn.", True),
       o("Keep the source the same distance from the detector.", True),
       o("Put all three absorbers in front of the source together.",
         why="Then you can't tell which absorber stopped which radiation. Test them one at a time."),
       o("Measure how long the source takes for its count rate to halve.",
         why="That finds the half-life. It doesn't tell you which radiations get through each absorber."),
       o("Move the detector closer each time the count rate falls.",
         why="Changing the distance changes the count rate too, so the test would not be fair.")],
      "Find the background, then the count rate with no absorber and with each absorber in turn, at the same distance. Paper stops alpha, a few mm of aluminium stops beta, and lead reduces gamma.",
      ["background", "absorber", "penetrating"])
K(SCORE, ["S52-15", "S52-17", "S52-39", "S54-15"])

misc("S52-84", "P7.5", 2, "A student explains why a sheet of paper stops alpha particles.",
     ["Alpha particles are too big to pass between the atoms in paper.",
      "So a sheet of paper stops all of them.",
      "Beta particles and gamma rays are smaller, so they get through.",
      "So the smaller the radiation, the further it gets through materials."], 0,
     [o("Size is not the reason: they ionise strongly, so they lose their energy quickly.", True),
      o("Size is not the reason: their positive charge is cancelled by the paper.",
        why="The paper doesn't cancel their charge. Alpha ionises the atoms it passes, losing energy with each one, so it stops within a short distance."),
      o("Size is not the reason: the paper reflects them back towards the source.",
        why="Paper absorbs alpha rather than reflecting it. Each alpha particle ionises many atoms and soon has no energy left."),
      o("Size is not the reason: they have no charge, so the paper absorbs them.",
        why="Alpha particles have a charge of +2. Their charge is why they ionise so strongly and lose their energy so quickly.")],
     "Alpha is the most strongly ionising radiation, so it gives up its energy fastest and is the least penetrating. Beta and gamma ionise less, so they get further.",
     ["alpha particle", "ionising", "penetrating"], carried=[2, 3])
K(MISC, ["S52-08", "S52-14", "S52-21", "S52-29", "S52-36"])

# =====================================================================
# S53 Nuclear equations
# =====================================================================
order("S53-81", "P7.7", 2,
      "A nucleus decays in three steps: alpha, then beta, then beta. Every nucleus is shown as X. Put the four nuclei in order, from the first to the last.",
      [("[[238|92|X]]", "The nucleus that starts the chain."),
       ("[[234|90|X]]", "Alpha: the mass number goes down by 4 and the atomic number by 2."),
       ("[[234|91|X]]", "Beta: the atomic number goes up by 1; the mass number stays the same."),
       ("[[234|92|X]]", "Beta again: the atomic number goes up by 1 more.")],
      "Alpha takes 4 off the mass number and 2 off the atomic number. Each beta adds 1 to the atomic number. After the two betas the atomic number is back to 92: an isotope of the starting element.",
      ["alpha decay", "beta decay", "decay chain"])
K(ORDER, ["S53-01", "S53-02", "S53-05", "S53-08", "S53-18"])

twotier("S53-82", "P7.7", 2, "A nucleus of [[90|38|X]] emits a beta particle.",
        "What happens to its atomic number?",
        [o("It goes up by 1", True),
         o("It goes down by 1", why="The nucleus gains a proton, so the atomic number goes up."),
         o("It stays the same", why="The beta particle comes from the nucleus, where a neutron becomes a proton. That changes the atomic number.")],
        "Why?",
        [o("A neutron in the nucleus changes into a proton.", True, sup="It goes up by 1"),
         o("A proton in the nucleus changes into a neutron.", why="It is the other way round: a neutron becomes a proton and an electron, and the electron leaves.", sup="It goes down by 1"),
         o("An electron stored in the nucleus is thrown out.", why="There are no electrons stored in the nucleus. The electron is made when a neutron changes into a proton, so the atomic number goes up.", sup="It stays the same"),
         o("An electron leaves one of the shells around the nucleus.", why="A beta particle comes from the nucleus, not the shells.", sup="It stays the same")],
        "In beta decay a neutron changes into a proton and an electron, and the electron leaves as the beta particle. The atomic number goes up by 1 and the mass number stays the same.",
        ["beta decay", "atomic number", "neutron"])
K(TWO, ["S52-64", "S53-02", "S53-05", "S53-06", "S53-08", "S53-13", "S53-28", "S53-62"])

misc("S53-83", "P7.8", 2, "A student works out the new nucleus when sodium-24 decays.",
     ["[[24|11|Na]] decays by emitting a beta particle.",
      "A beta particle is a fast electron from the nucleus.",
      "A neutron changes into a proton, so the atomic number goes up to 12.",
      "Losing the electron takes 1 off the mass number, so the new nucleus is [[23|12|Mg]]."], 3,
     [o("The mass number stays 24, as an electron is not a proton or a neutron.", True),
      o("The mass number stays 24, as beta particles have no mass at all.",
        why="An electron does have mass, but very little. The mass number counts only protons and neutrons, and an electron is neither."),
      o("The mass number stays 24, as only alpha decay changes the mass number.",
        why="Neutron emission changes the mass number too. Beta leaves it alone because an electron is not a nucleon."),
      o("The mass number stays 24, as the nucleus takes in another electron to replace it.",
        why="The nucleus takes nothing in. An electron is not a nucleon, so the mass number stays 24.")],
     "A beta particle has mass number 0, so the mass number stays 24 and the atomic number goes up by 1: [[24|11|Na]] → [[24|12|Mg]] + [[0|−1|β]].",
     ["beta decay", "mass number", "nuclear equation"])
K(MISC, ["S52-06", "S52-30", "S52-64", "S53-02", "S53-05", "S53-08", "S53-11", "S53-13", "S53-15", "S53-82"])

multi("S53-84", "P7.8", 2,
      "A student explains whether [[241|95|Am]] → [[237|93|Np]] + [[4|2|α]] is balanced. Which statements would score marks? Choose all that apply.",
      [o("Mass numbers: 241 = 237 + 4", True),
       o("Atomic numbers: 95 = 93 + 2", True),
       o("Atomic numbers: 95 = 93 + 4", why="The alpha particle's atomic number is 2, its bottom number. 4 is its mass number."),
       o("Mass numbers: 241 = 237 + 2", why="The alpha particle's mass number is 4: 2 protons and 2 neutrons."),
       o("Americium-241 is used in smoke alarms.", why="True, but it says nothing about whether the equation balances."),
       o("Neptunium has two more protons than americium.", why="It has two fewer: 93, not 95. The alpha particle carried 2 protons away.")],
      "An equation balances when the mass numbers and the atomic numbers each add up to the same on both sides: 241 = 237 + 4 and 95 = 93 + 2.",
      ["nuclear equation", "mass number", "atomic number"])
K(SCORE, ["S53-01", "S53-08", "S53-12", "S53-14", "S53-17", "S53-24"])

# =====================================================================
# S54 Detection and background radiation
# =====================================================================
mcq("S54-81", "P7.10", 1, "Which definition of background radiation would score both marks?",
    [o("Ionising radiation that is always around us, from sources such as rocks and cosmic rays", True),
     o("Ionising radiation that is always around us, from sources such as phone masts and radio",
       why="Phone and radio signals are not ionising radiation. Background comes from sources such as radon from rocks, cosmic rays and food."),
     o("Ionising radiation that is only found near sources such as power stations and hospitals",
       why="Background is everywhere, all the time, and most of it is natural: radon from rocks, cosmic rays, food."),
     o("Microwave radiation that is always around us, left over from the Big Bang",
       why="That is the cosmic microwave background. It is not ionising, and mark schemes reject it as background radiation.")],
    "Two ideas score: it is always around us, and it comes from sources in the environment, such as radon gas from rocks, cosmic rays and food.",
    ["background radiation", "ionising", "cosmic rays"])
K(DEF, ["S54-05", "S54-14", "S54-24", "S54-28", "S54-61"])

order("S54-82", "P7.10", 2,
      "A student finds the corrected count rate from a source with a Geiger-Müller tube. Put the steps in order.",
      [("Count for 5 minutes with every source far away.", "This count is the background on its own."),
       ("Divide the 5-minute count by 5 to get the background count rate.", "Counts per minute, ready to compare with the reading."),
       ("Measure the count rate with the source near the detector.", "This reading is the source plus background."),
       ("Subtract the background count rate from the reading with the source.", "What is left comes from the source alone.")],
      "Background is always there, so a reading near a source is source + background. Measure the background on its own and subtract it.",
      ["background", "corrected count rate"], accept=[[0, 1, 2, 3], [0, 2, 1, 3], [2, 0, 1, 3]])
K(ORDER, ["S52-16", "S54-06", "S54-10", "S54-15", "S54-16", "S54-21", "S54-62", "S54-64", "S55-81", "S55-85"])

twotier("S54-83", "P7.9", 2,
        "Photographic film is sealed in a light-proof paper packet and left next to a beta source overnight. Then the film is developed.",
        "How does the film look, compared with film kept away from the source?",
        [o("Darker", True),
         o("The same", why="Beta passes through the paper packet, and ionising radiation darkens film."),
         o("Lighter", why="Radiation makes developed film darker, not lighter. The more radiation, the darker it is.")],
        "Why?",
        [o("Beta gets through the packet and darkens the film.", True, sup="Darker"),
         o("The paper packet absorbs all of the ionising radiation.", why="Paper stops alpha, but beta passes through it.", sup="The same"),
         o("Only visible light can change photographic film.", why="Ionising radiation also darkens film. That is how film badges work.", sup="The same"),
         o("Like sunlight on paper, radiation fades the film.", why="Radiation darkens developed film; it doesn't fade it.", sup="Lighter")],
        "Ionising radiation darkens photographic film. The packet keeps light out, so only the radiation can darken it.",
        ["photographic film", "detector", "beta"])
K(TWO, ["S54-02", "S54-03", "S54-18", "S54-30", "S54-31", "S54-63"])

misc("S54-84", "P7.9", 2, "A student predicts what a Geiger-Müller tube will read near a source.",
     ["A source has an activity of 500 Bq.",
      "So 500 of its nuclei decay each second.",
      "A Geiger-Müller tube that works properly is placed right next to it.",
      "So the tube should read 500 counts each second."], 3,
     [o("It will read fewer, as only some of the radiation enters the tube.", True),
      o("It will read fewer, as the tube detects only gamma rays.",
        why="A Geiger-Müller tube detects alpha, beta and gamma. It reads fewer because the radiation goes off in all directions and only some enters it."),
      o("It will read fewer, as the activity drops while it is being counted.",
        why="Over a few seconds the activity hardly changes. It reads fewer because only some of the radiation enters the tube."),
      o("It will read fewer, as the tube takes away the background first.",
        why="The counter shows everything it detects, background included. It reads fewer because only some of the radiation enters the tube.")],
     "Radiation goes off in every direction, and some is absorbed on the way, so a detector counts only a fraction of the decays. Count rate is not the same as activity.",
     ["count rate", "activity", "Geiger-Müller tube"])
K(MISC, ["S54-13", "S54-17", "S54-23", "S55-02"])

multi("S54-85", "P7.10", 2,
      "A student describes how to measure the background count rate in a lab accurately. Which statements would score marks? Choose all that apply.",
      [o("Take all radioactive sources out of the room.", True),
       o("Count for several minutes, not a few seconds.", True),
       o("Repeat the count and find the mean.", True),
       o("Put the detector inside a thick lead box.",
         why="That would block much of the background you are trying to measure."),
       o("Count for 10 seconds and multiply by 6.",
         why="A short count varies a lot, because decay is random. Count for longer."),
       o("Switch off mobile phones and the lights first.",
         why="Phone signals and light are not ionising radiation, so they make no difference to the count.")],
      "Background varies because decay is random, so count for a long time, repeat and take the mean, with no sources nearby.",
      ["background", "count rate", "random"])
K(SCORE, ["S52-44", "S54-12", "S54-15", "S54-82"])

# =====================================================================
# S55 Activity and half-life
# =====================================================================
order("S55-81", "P7.13", 2,
      "A student measures the half-life of a source with a Geiger-Müller tube. Put the steps in order.",
      [("Measure the background count rate with the source taken away.", "Background must be taken off every reading."),
       ("Record the count rate from the source at regular times.", "These readings include background."),
       ("Take the background away from each count rate.", "This gives the corrected count rate from the source alone."),
       ("Plot a graph of corrected count rate against time.", "Draw a smooth curve through the points."),
       ("Find the time taken for the corrected count rate to halve.", "That time is the half-life.")],
      "Correct every reading for background before plotting. The half-life is the time for the corrected count rate to halve, read from the graph.",
      ["half-life", "corrected count rate", "background"], accept=[[0, 1, 2, 3, 4], [1, 0, 2, 3, 4]])
K(ORDER, ["S52-15", "S52-16", "S54-06", "S54-10", "S54-15", "S54-21", "S54-62", "S54-82", "S55-07", "S55-08", "S55-11", "S55-16", "S55-23", "S55-85"])

twotier("S55-82", "P7.13", 2, "The activity of a source falls from 800 Bq to 400 Bq in 3 hours.",
        "What will its activity be 3 hours after that?",
        [o("200 Bq", True),
         o("0 Bq", why="Each half-life halves the activity that is left. It doesn't take away the same amount again."),
         o("100 Bq", why="The activity halves again, from 400 Bq to 200 Bq. It doesn't fall faster as it goes.")],
        "Why?",
        [o("Each half-life halves the activity that is left.", True, sup="200 Bq"),
         o("It loses the same 400 Bq in each 3 hours.", why="It loses half of what is left: 400 Bq in the first 3 hours, then 200 Bq.", sup="0 Bq"),
         o("The other half of the nuclei decay in the next half-life.", why="Half of the nuclei left decay, so a quarter of the original is left after two half-lives.", sup="0 Bq"),
         o("The activity falls faster once fewer nuclei are left.", why="With fewer nuclei it falls more slowly in Bq per hour. Each half-life still halves it.", sup="100 Bq")],
        "The half-life is 3 hours. Halve once for each half-life: 800 → 400 → 200 Bq.",
        ["half-life", "activity"])
K(TWO, ["S55-05", "S55-11", "S55-13", "S55-18", "S55-24"])

misc("S55-83", "P7.12", 2, "A student compares two samples of iodine-131.",
     ["Sample Q has twice as many iodine-131 nuclei as sample P.",
      "So Q takes twice as long for its activity to halve.",
      "P has a half-life of 8 days, so Q has a half-life of 16 days.",
      "So a bigger sample of an isotope always has a longer half-life."], 1,
     [o("Q's activity halves in the same time: each nucleus has the same chance of decaying.", True),
      o("Q's activity halves in the same time: both samples start with the same activity.",
        why="Q has twice as many nuclei, so it starts with twice the activity. It still halves in 8 days, because each nucleus has the same chance of decaying."),
      o("Q's activity halves in the same time: its extra nuclei only start decaying later.",
        why="Every nucleus can decay at any moment. Half of Q's nuclei decay in 8 days, just as half of P's do."),
      o("Q's activity halves in the same time: the extra nuclei shield each other from decay.",
        why="Nothing outside a nucleus changes its chance of decaying. Each one has the same chance, so the same fraction decays in 8 days.")],
     "Half-life belongs to the isotope, not the sample size. Both samples have a half-life of 8 days; Q just has twice the activity.",
     ["half-life", "isotope", "activity"], carried=[2, 3])
K(MISC, ["S52-04", "S55-09"])

multi("S55-84", "P7.11", 2,
      "A student explains why the activity of a source falls over time. Which statements would score marks? Choose all that apply.",
      [o("Each decay leaves one fewer unstable nucleus.", True),
       o("With fewer unstable nuclei, fewer decay each second.", True),
       o("Each decay gives out ionising radiation.", why="True, but it doesn't explain why the activity falls. The marks are for fewer unstable nuclei being left."),
       o("Activity is measured in becquerels.", why="True, but it doesn't explain why the activity falls."),
       o("Each unstable nucleus decays more slowly over time, so fewer decay.", why="Every nucleus keeps the same chance of decaying. There are just fewer of them."),
       o("The half-life of the source gets shorter.", why="The half-life of an isotope stays the same.")],
      "Activity is the number of decays each second. Each decay uses up an unstable nucleus, so there are fewer left to decay and the activity falls.",
      ["activity", "unstable nucleus", "decay"])
K(SCORE, ["S55-03", "S55-05"])

twotier("S55-85", "P7.13", 3,
        "A student records the count rate from a source every 10 minutes to find its half-life. The background count rate is 30 counts per minute.",
        "Which count rates should the student use to find the half-life?",
        [o("The readings with 30 taken away", True),
         o("The readings as they were recorded", why="Each reading includes 30 counts per minute of background, which doesn't halve."),
         o("The readings with 30 added on", why="Background is already in the readings. Take it away; don't add it.")],
        "Why?",
        [o("Only the counts from the source halve in each half-life.", True, sup="The readings with 30 taken away"),
         o("Background halves along with the source's activity.", why="Background comes from all around and stays about the same. Only the source's part halves.", sup="The readings as they were recorded"),
         o("The total reading halves, whatever it is made of.", why="Background stays at about 30, so the total does not halve. Only the source's part does.", sup="The readings as they were recorded"),
         o("Background hides some of the source's counts, so add it back.", why="Background adds counts; it doesn't hide any. Subtract it.", sup="The readings with 30 added on")],
        "Subtract background from each reading to get the corrected count rate, then find the time for that to halve.",
        ["half-life", "corrected count rate", "background"])
K(TWO, ["S52-16", "S54-06", "S54-10", "S54-21", "S54-62", "S54-82", "S55-16", "S55-23", "S55-81"])

# =====================================================================
# S56 Uses and dangers
# =====================================================================
order("S56-81", "P7.14", 2, "Put the statements in order to explain how a smoke alarm detects smoke.",
      [("Alpha particles from the source ionise the air between two plates.", "Alpha is used because it ionises strongly."),
       ("A small current flows across the air gap.", "The ions carry the current."),
       ("Smoke enters the alarm and absorbs the alpha particles.", "Alpha has a very short range, so smoke stops it."),
       ("Fewer ions are made, so the current falls and the alarm sounds.", "The circuit sounds the alarm when the current drops.")],
      "Alpha ionises the air so a current flows; smoke absorbs the alpha, the current falls and the alarm sounds. The source has a long half-life, so the alarm works for years. Alpha cannot get out through the case.",
      ["smoke alarm", "alpha particle", "ionising"])
K(ORDER, ["S56-02", "S56-18", "S56-21", "S56-22", "S56-28"])

twotier("S56-82", "P7.15", 2,
        "A patient is given a tracer injection that gives out gamma rays. A nurse stands beside the patient for a few minutes but does not touch them.",
        "What happens to the nurse?",
        [o("They are irradiated only", True),
         o("They are contaminated only", why="Contamination means radioactive material gets on or into you. None reaches the nurse."),
         o("They are irradiated and contaminated", why="The gamma rays reach the nurse, so they are irradiated, but no radioactive material gets on them.")],
        "Why?",
        [o("No radioactive material gets on or into the nurse.", True, sup="They are irradiated only"),
         o("Gamma rays absorbed by the nurse make the nurse radioactive.", why="Irradiation doesn't make a person radioactive.", sup="They are irradiated and contaminated"),
         o("The gamma rays stay inside the nurse once they enter.", why="Gamma rays are absorbed or pass through. Nothing radioactive stays in the nurse.", sup="They are contaminated only"),
         o("Anyone near a radioactive source picks some of it up.", why="Being near a source irradiates you. Only touching, breathing in or swallowing the material contaminates you.", sup="They are irradiated and contaminated")],
        "Irradiation: radiation from a source outside the body reaches you. It stops when you move away. The patient, with the tracer inside, is contaminated.",
        ["irradiation", "contamination", "tracer"])
K(TWO, ["S56-08", "S56-09", "S56-11", "S56-34", "S56-36", "S56-62"])

multi("S56-83", "P7.16", 2,
      "A student explains why high-level radioactive waste is sealed in containers deep underground. Which statements would score marks? Choose all that apply.",
      [o("It stays radioactive for thousands of years.", True),
       o("Thick rock absorbs the radiation it gives out.", True),
       o("Sealed containers stop it getting into water.", True),
       o("Most of it comes from nuclear power stations.", why="True, but where it comes from doesn't explain how it is stored."),
       o("The deep rock slows down its decay.", why="Nothing slows radioactive decay. The rock only absorbs the radiation."),
       o("Underground, it stops giving out radiation.", why="It keeps decaying wherever it is. The rock absorbs the radiation it gives out.")],
      "Long half-lives keep the waste radioactive for thousands of years. Deep, stable rock absorbs the radiation, and sealed containers keep the waste out of water supplies.",
      ["radioactive waste", "half-life", "storage"])
K(SCORE, ["S56-13", "S56-14", "S56-43", "S56-64"])

misc("S56-84", "P7.16", 2, "A student compares the dangers from sources of alpha and gamma outside the body.",
     ["Alpha is the most strongly ionising of the three radiations.",
      "So an alpha source is the most dangerous, even outside the body.",
      "So alpha sources must be stored behind thick lead.",
      "Gamma ionises less, so a gamma source outside the body does little harm."], 1,
     [o("Outside the body, alpha is the least dangerous: air and dead skin absorb it.", True),
      o("Outside the body, alpha is the least dangerous: it is too weak to ionise cells.",
        why="Alpha ionises cells strongly if it reaches them. That is why it is so dangerous inside the body."),
      o("Outside the body, alpha is the least dangerous: it has no charge to harm cells.",
        why="Alpha particles have a charge of +2. Outside the body they are safe because a few cm of air or the dead outer layer of skin absorbs them."),
      o("Outside the body, alpha is the least dangerous: it passes straight through skin.",
        why="Alpha can't get through the dead outer layer of skin. That is why it does little harm from outside.")],
     "From outside, alpha doesn't reach living cells, so gamma is the most dangerous. Inside the body, alpha is the most dangerous, because it ionises the cells around it strongly.",
     ["alpha particle", "ionising", "dangers of radiation"], carried=[2, 3])
K(MISC, ["S52-09", "S52-20", "S52-21", "S52-28", "S52-31", "S52-36", "S52-61", "S56-10"])

# =====================================================================
# S57 Fission
# =====================================================================
mcq("S57-81", "P7.18", 1, "Which definition of nuclear fission is correct?",
    [o("A large nucleus splits into two smaller nuclei, releasing neutrons and energy.", True),
     o("A large nucleus splits into two smaller nuclei, releasing electrons and energy.",
       why="Fission releases two or three neutrons, not electrons. Those neutrons can go on to split more nuclei."),
     o("Two small nuclei join into one larger nucleus, releasing neutrons and energy.",
       why="Joining small nuclei is fusion. Fission splits a large nucleus."),
     o("Two small nuclei join into one larger nucleus, releasing electrons and energy.",
       why="Joining small nuclei is fusion, and fission releases neutrons, not electrons.")],
    "Fission: a large nucleus (such as uranium-235) splits into two smaller daughter nuclei, releasing two or three neutrons and energy. Say nuclei, not cells: mark schemes reject daughter cells.",
    ["fission", "daughter nuclei", "neutron"])
K(DEF, ["S57-02", "S57-07", "S57-08", "S57-19", "S57-34", "S57-38", "S57-64", "S59-01", "S59-15", "S59-21"])

order("S57-82", "P7.18", 2, "Put the statements in order to show how fission in a reactor heats the fuel.",
      [("A slow neutron is absorbed by a uranium-235 nucleus.", "Uranium-235 absorbs slow neutrons most easily."),
       ("The uranium nucleus becomes unstable and splits.", "This is fission."),
       ("The daughter nuclei move apart with a lot of kinetic energy.", "The energy from the nucleus is released as kinetic energy of the products."),
       ("Collisions with surrounding atoms heat up the fuel.", "The products slow down and pass their energy to the atoms they hit.")],
      "The nuclear store of the uranium becomes kinetic energy of the fission products, then thermal energy of the fuel. The coolant carries it away to boil water.",
      ["fission", "kinetic energy", "uranium-235"])
K(ORDER, ["S57-03", "S57-04", "S57-05", "S57-06", "S57-13", "S57-16", "S57-17", "S57-24", "S57-26", "S57-27", "S57-29",
          "S57-37", "S57-39", "S57-61", "S57-63"])

twotier("S57-83", "P7.18", 2, "A slow-moving proton heads towards a uranium-235 nucleus.",
        "Is it likely to be absorbed, so that the nucleus splits?",
        [o("No", True),
         o("Yes", why="The nucleus and the proton are both positive, so the proton is pushed away before it can get in.")],
        "Why?",
        [o("The positive nucleus repels the positive proton.", True, sup="No"),
         o("The proton is too big to fit into the nucleus.", why="A proton is about the same size as a neutron, and neutrons get in. The proton is repelled by the charge.", sup="No"),
         o("A slow proton is absorbed as easily as a slow neutron.", why="A neutron has no charge, so nothing pushes it away. A proton is repelled by the positive nucleus.", sup="Yes"),
         o("A large nucleus pulls in anything that comes near.", why="A positive nucleus pushes away other positive particles. Only uncharged neutrons get in easily.", sup="Yes")],
        "Fission is started by neutrons because they have no charge, so the positive nucleus does not repel them.",
        ["fission", "neutron", "electrostatic repulsion"])
K(TWO, ["S57-25", "S59-11", "S59-13", "S59-41", "S59-42", "S59-83"])

misc("S57-84", "P7.18", 2, "A student explains how fission starts in a reactor.",
     ["A neutron is fired at a uranium-235 nucleus.",
      "The neutron must be moving very fast to split the nucleus.",
      "Its kinetic energy is what breaks the nucleus apart.",
      "So the reactor is designed to speed its neutrons up."], 1,
     [o("It does not need to be fast: a slow neutron is absorbed more easily.", True),
      o("It does not need to be fast: a slow neutron carries more energy in.",
        why="A slow neutron has less kinetic energy, not more. It works because uranium-235 absorbs slow neutrons more easily."),
      o("It does not need to be fast: the neutron's charge pulls it into the nucleus.",
        why="Neutrons have no charge. Being uncharged lets them reach the nucleus, and slow ones are absorbed more easily."),
      o("It does not need to be fast: the nucleus splits whatever hits it.",
        why="The nucleus must absorb a neutron. Uranium-235 absorbs slow neutrons far more easily than fast ones.")],
     "Uranium-235 absorbs slow neutrons more easily, and that makes it unstable so it splits. The energy released comes from the nucleus, and the moderator slows the neutrons down.",
     ["fission", "neutron", "moderator"], carried=[2, 3])
K(MISC, ["S57-03", "S57-06", "S57-15", "S57-24", "S57-39", "S58-08", "S58-18", "S58-32", "S58-81"])

# =====================================================================
# S58 Chain reactions and reactors
# =====================================================================
typed("S58-81", "P7.20", 2,
      "Complete the definition of a chain reaction. Neutrons released by fission are ________ by other uranium nuclei, which then undergo fission and release more neutrons.",
      "One word",
      ["absorbed", "captured", "absorb", "absorbs", "captures", "capture", "absorbed by", "captured by", "taken in", "taken up", "absorbed or captured"],
      ["released", "emitted", "repelled", "reflected", "split", "slowed", "slowed down", "hit", "struck", "fused", "attracted", "stopped"],
      ["absorbed", "Absorbed.", "captured", "absorbd", "taken in"],
      ["released", "repelled", "hit", "split", "reflected", "emitted", "fused", "slowed down"],
      "A chain reaction: neutrons released by fission are absorbed by other uranium nuclei, which then undergo fission and release more neutrons.",
      ["chain reaction", "fission", "neutron"],
      rw={"released": "The neutrons are released by the first fission. Say what the other nuclei do with them: absorb them.",
          "emitted": "The neutrons are emitted by the first fission. Say what the other nuclei do with them: absorb them.",
          "repelled": "Neutrons have no charge, so nuclei don't repel them. They are absorbed.",
          "reflected": "A neutron that bounces off causes no fission. It must be absorbed.",
          "split": "The nuclei split; the neutrons are absorbed first.",
          "slowed": "The moderator slows neutrons. In the definition, the nuclei absorb them.",
          "slowed down": "The moderator slows neutrons. In the definition, the nuclei absorb them.",
          "hit": "Examiners want absorbed (captured): the neutron goes into the nucleus.",
          "struck": "Examiners want absorbed (captured): the neutron goes into the nucleus.",
          "fused": "Fusion is the joining of small nuclei. Here the neutrons are absorbed.",
          "attracted": "Neutrons have no charge, so they aren't attracted. They are absorbed.",
          "stopped": "Too vague for the mark. Say absorbed."},
      model="absorbed")
K(DEF, ["S57-03", "S57-05", "S57-06", "S57-13", "S57-26", "S57-39", "S57-61", "S57-82", "S57-84", "S58-15", "S58-18", "S58-24", "S58-32"])

order("S58-82", "P7.21", 2, "A reactor core is getting too hot. Put the statements in order to show how the operators cool it.",
      [("The control rods are pushed further into the core.", "The operators lower them."),
       ("More neutrons are absorbed before they reach uranium nuclei.", "Control rods absorb neutrons."),
       ("Fewer fissions happen each second.", "Fewer neutrons go on to cause fission."),
       ("Less energy is released, so the core temperature falls.", "Each fission releases energy, so fewer fissions mean less heating.")],
      "Control rods (boron) absorb neutrons. Pushing them in slows the chain reaction; pulling them out speeds it up.",
      ["control rods", "chain reaction", "neutron"])
K(ORDER, ["S58-05", "S58-07", "S58-10", "S58-13", "S58-14", "S58-19", "S58-26", "S58-29", "S58-33", "S58-34", "S58-40", "S58-62"])

multi("S58-83", "P7.21", 2,
      "A student explains why a reactor needs a moderator. Which statements would score marks? Choose all that apply.",
      [o("Fission releases neutrons that move very fast.", True),
       o("The moderator slows the neutrons down.", True),
       o("Slow neutrons are more likely to be absorbed by uranium-235.", True),
       o("The moderator is often made of graphite.", why="True, but what it is made of doesn't explain why it is needed."),
       o("The moderator absorbs neutrons to control the rate.", why="That is the control rods' job. The moderator slows neutrons down."),
       o("Fast neutrons cannot split uranium-235 at all.", why="They can, but they are much less likely to be absorbed. Slow neutrons cause fission far more often.")],
      "Neutrons from fission are fast. The moderator slows them, so uranium-235 nuclei absorb them more easily and the chain reaction keeps going.",
      ["moderator", "neutron", "chain reaction"])
K(SCORE, ["S57-39", "S57-84", "S58-06", "S58-08", "S58-09", "S58-18", "S58-19", "S58-28", "S58-31", "S58-32", "S58-39", "S58-61"])

misc("S58-84", "P7.20", 2, "A student explains how a reactor keeps a steady chain reaction going.",
     ["A uranium-235 nucleus absorbs a neutron and splits.",
      "It releases 2 or 3 neutrons.",
      "For a steady chain reaction, all of these neutrons must cause new fissions.",
      "So the control rods must never absorb any neutrons."], 2,
     [o("Not all of them must: one from each fission, on average, keeps it steady.", True),
      o("Not all of them must: the daughter nuclei cause the rest of the fissions.",
        why="Daughter nuclei don't cause fission; only neutrons do. On average, one neutron from each fission must cause another."),
      o("Not all of them must: the moderator makes extra neutrons to keep it going.",
        why="The moderator slows neutrons down; it doesn't make them. On average, one neutron from each fission must cause another."),
      o("Not all of them must: once started, fission carries on without neutrons.",
        why="Every fission needs a neutron to start it. On average, one neutron from each fission must cause another.")],
     "If every neutron caused a fission, the number of fissions would grow fast. Control rods absorb the extra neutrons so that, on average, one from each fission causes another.",
     ["chain reaction", "control rods", "neutron"], carried=[3])
K(MISC, ["S57-07", "S57-19", "S57-34", "S57-38", "S58-03", "S58-04", "S58-17", "S58-22", "S58-23", "S58-26"])

# =====================================================================
# S59 Fusion
# =====================================================================
order("S59-81", "P7.26", 2, "Put the statements in order to show how hydrogen fuel is made to fuse.",
      [("The hydrogen fuel is heated to millions of °C.", "Very high temperatures are needed."),
       ("Its nuclei gain kinetic energy and move very fast.", "Hotter means faster-moving nuclei."),
       ("Colliding nuclei get close despite their electrostatic repulsion.", "Both nuclei are positive, so only fast ones get close enough."),
       ("The nuclei join to form a larger nucleus and release energy.", "This is fusion.")],
      "Nuclei are positive and repel each other. Only at very high temperature (and pressure) do they move fast enough, and collide often enough, to fuse.",
      ["fusion", "electrostatic repulsion", "temperature"])
K(ORDER, ["S59-02", "S59-11", "S59-12", "S59-13", "S59-20", "S59-39", "S59-40", "S59-43", "S59-45", "S59-62"])

misc("S59-82", "P7.24", 3, "A student explains where the energy comes from in a fusion reaction.",
     ["[[2|1|H]] + [[3|1|H]] → [[4|2|He]] + [[1|0|n]]",
      "The mass numbers balance: 2 + 3 = 4 + 1.",
      "So no mass is lost in the reaction.",
      "So the energy released must come from the heat used to start it."], 2,
     [o("Some mass is lost: the products' masses add up to slightly less.", True),
      o("Some mass is lost: the neutron carries mass away from the reaction.",
        why="The neutron is one of the products, so its mass is already counted. The products' masses add up to slightly less than the starting nuclei."),
      o("Some mass is lost: the helium nucleus loses its two electrons.",
        why="These are nuclei: there are no electrons in the reaction. The products' masses add up to slightly less."),
      o("Some mass is lost: the mass numbers on the right add up to less.",
        why="They add up to the same, 5. Mass numbers count nucleons; the real masses of the products are slightly less.")],
     "Mass numbers count nucleons, so they always balance. The real masses of the products add up to slightly less, and that lost mass is released as energy.",
     ["fusion", "mass", "energy"], carried=[3])
K(MISC, ["S53-23", "S59-05", "S59-06", "S59-07", "S59-16", "S59-18", "S59-28", "S59-29", "S59-30", "S59-31", "S59-32", "S59-33", "S59-61"])

twotier("S59-83", "P7.26", 3, "A hydrogen nucleus has 1 proton. A carbon nucleus has 6 protons.",
        "Which pair needs the higher temperature to fuse?",
        [o("Two carbon nuclei", True),
         o("Two hydrogen nuclei", why="Hydrogen nuclei have the least charge, so they repel each other least."),
         o("Both need the same", why="Nuclei with more protons repel each other more, so they need more speed to get close.")],
        "Why?",
        [o("Carbon nuclei have more charge, so they repel each other more.", True, sup="Two carbon nuclei"),
         o("Hydrogen nuclei are smaller, so they are harder to bring together.", why="Size isn't what stops them. Charge is, and hydrogen has the least.", sup="Two hydrogen nuclei"),
         o("Hydrogen has no neutrons to help hold the new nucleus together.", why="What makes fusion hard is the repulsion between the positive nuclei, and hydrogen nuclei repel least.", sup="Two hydrogen nuclei"),
         o("Temperature speeds up all nuclei, so charge makes no difference.", why="The more charge, the stronger the repulsion, so faster nuclei are needed.", sup="Both need the same")],
        "Nuclei must get very close to fuse, but they are positive and repel. More protons means stronger repulsion, so a higher temperature is needed.",
        ["fusion", "electrostatic repulsion", "temperature"])
K(TWO, ["S57-83", "S59-41", "S59-42", "S59-44"])

multi("S59-84", "P7.23", 2,
      "A student explains the difference between nuclear fission and nuclear fusion. Which statements would score marks? Choose all that apply.",
      [o("Fission splits a large nucleus into smaller nuclei.", True),
       o("Fusion joins small nuclei to make a larger nucleus.", True),
       o("Both fission and fusion release energy.", why="True, but it is something they share, not a difference."),
       o("Fission happens in stars and fusion in power stations.", why="It is the other way round: stars run on fusion, and today's power stations use fission."),
       o("Fusion starts when a nucleus absorbs a neutron.", why="Fission starts that way. Fusion needs small nuclei moving fast enough to get close."),
       o("Fission uses hydrogen and fusion uses uranium.", why="It is the other way round: fission uses uranium, and fusion uses hydrogen.")],
      "Fission splits one large nucleus into smaller ones; fusion joins small nuclei into a larger one. Both release energy.",
      ["fission", "fusion"])
K(SCORE, ["S57-02", "S57-81", "S59-01", "S59-02", "S59-04", "S59-15", "S59-21", "S59-23", "S59-24", "S59-27", "S59-63"])

# ---------------------------------------------------------------------
# Whole-pool scan (23 Dec): items whose stem or options show another item's answer. Never in one check or test.
# The engine checks both directions, so each pair is listed once.
GIVEAWAY = {
    # across stars (a whole-topic test mixes stars)
    "S51-11": ["S52-01", "S52-03", "S52-06", "S52-24", "S53-06", "S53-19", "S53-82"],   # "electron shells" printed
    "S52-22": ["S54-08", "S54-12", "S55-04"],                                            # "decay is random"
    "S54-01": ["S52-15", "S52-27", "S55-16", "S55-81"],                                  # Geiger-Müller tube or counter named
    "S54-09": ["S56-34", "S56-40"], "S54-28": ["S56-34", "S56-40"],                      # radon gas named
    "S57-02": ["S59-01", "S59-15", "S59-21", "S59-24", "S59-63"],                        # fission = a large nucleus splits
    "S57-21": ["S59-01", "S59-02", "S59-21"],                                            # names the process for "splits" and "join"
    "S57-08": ["S58-12", "S58-63", "S58-84", "S59-03"],                                  # "daughter nuclei"
    "S57-29": ["S59-13", "S59-81"],                                                      # fast nuclei have kinetic energy
    "S57-23": ["S59-25"],                                                                # nuclear power stations use fission
    "S57-33": ["S59-16"],                                                                # fusion makes helium
    "S57-17": ["S58-09"],                                                                # the moderator named as a reactor part
    "S58-81": ["S57-16", "S57-27", "S57-83", "S59-05"],                                  # nucleus "absorbs" a neutron
    "S51-01": ["S59-11", "S59-41", "S59-42"], "S51-63": ["S59-11", "S59-41", "S59-42"],  # the nucleus is positive
    # Spot the error items now in the check (they were practice only): lines or fixes that show a sister's answer
    "S51-62": ["S51-17"],
    "S52-61": ["S52-08", "S52-09", "S52-29", "S52-31", "S52-33"], "S52-63": ["S52-02"], "S52-64": ["S52-06", "S52-30"],
    "S53-61": ["S53-08"], "S53-62": ["S53-02", "S53-06"], "S53-63": ["S53-11", "S53-15"],
    "S53-64": ["S53-01", "S53-02", "S53-03", "S53-04", "S53-05", "S53-07", "S53-18"],
    "S54-61": ["S54-05", "S54-09", "S54-25", "S54-28"], "S54-62": ["S54-06", "S54-10"], "S54-64": ["S54-16"],
    "S54-63": ["S54-02", "S54-03", "S54-04"],
    "S55-62": ["S55-07", "S55-08"], "S55-64": ["S55-01", "S55-02"],
    "S56-61": ["S56-01"], "S56-62": ["S56-08", "S56-11", "S56-36"], "S56-63": ["S56-03", "S56-05", "S56-24"],
    "S56-64": ["S56-13", "S56-14", "S56-43"],
    "S57-61": ["S57-04", "S57-06"], "S57-63": ["S57-04", "S57-29"], "S57-64": ["S57-07", "S57-09", "S57-10", "S57-33"],
    "S58-61": ["S58-06", "S58-09", "S58-27"], "S58-62": ["S58-07", "S58-14", "S58-29"], "S58-63": ["S58-01", "S58-21"],
    "S58-64": ["S58-11", "S58-16"],
    "S59-61": ["S59-05", "S59-07"], "S59-62": ["S59-11", "S59-40", "S59-41", "S59-42"], "S59-63": ["S59-01", "S59-02", "S59-21"],
    "S59-64": ["S59-08", "S59-09", "S59-16", "S59-19"],
}
# Alpha, beta and gamma and Detection became one star (23 Dec): questions that ask the same thing in both halves
for _f, _nw in {"S52-16": ["S54-06", "S54-10", "S54-21", "S54-62"], "S54-21": ["S54-06", "S54-10", "S54-62"], "S52-15": ["S54-15", "S54-22"],
                "S52-27": ["S54-08"], "S52-62": ["S54-10", "S54-62"], "S52-40": ["S54-16"], "S54-06": ["S54-10", "S54-62"]}.items():
    GIVEAWAY[_f] = GIVEAWAY.get(_f, []) + _nw
GIVEAWAY["S51-63"] = GIVEAWAY["S51-63"] + ["S51-01", "S51-02"]
# Second whole-pool scan (23 Dec, with the Electricity kinds): more items on other stars that state the answer
for _f, _nw in {
    "S51-14": ["S53-82", "S53-83"],                                   # a neutron turns into a proton, so the atomic number goes up
    "S51-15": ["S53-64", "S53-83"],                                   # the mass number counts protons and neutrons
    "S52-29": ["S56-63"],                                             # alpha is partly absorbed by paper
    "S52-30": ["S53-06", "S53-62", "S53-83"],                         # beta decay emits an electron
    "S52-31": ["S58-05", "S58-06"],                                   # concrete blocks gamma rays
    "S54-23": ["S52-15", "S52-16", "S52-17", "S52-34", "S52-35", "S52-40", "S52-43", "S52-82", "S52-83",
               "S55-04", "S55-16", "S55-23", "S55-81", "S55-85", "S56-05", "S56-24", "S56-63"],   # "count rate" from a detector
    "S57-06": ["S53-09", "S53-26", "S58-04", "S58-24", "S58-63", "S58-71", "S58-84", "S59-03", "S59-84"],   # U-235 absorbs a neutron
    "S57-19": ["S53-09", "S53-26", "S58-02", "S58-03", "S58-04", "S58-21", "S58-22", "S58-23", "S58-24", "S58-25",
               "S58-63", "S58-71", "S58-81", "S58-83"],               # fission releases neutrons
}.items():
    GIVEAWAY[_f] = GIVEAWAY.get(_f, []) + _nw
_fams = {i["id"][:-1] if i["id"][-1] in "abc" else i["id"] for i in items}
for _it in items:
    _f = _it["id"][:-1] if _it["id"][-1] in "abc" else _it["id"]
    if _f in GIVEAWAY:
        assert all(n in _fams for n in GIVEAWAY[_f]), (_f, GIVEAWAY[_f])
        _it["not_with"] = sorted(set(_it.get("not_with", []) + GIVEAWAY[_f]))
