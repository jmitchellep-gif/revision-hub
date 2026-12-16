# Radioactivity: extra questions so every star has 50+ versions (John, 16 Dec: banks also feed end-of-topic tests).
# Run by build_radioactivity.py after radioactivity_rest.py (shares its helpers).

# =====================================================================
# S59 Fusion
# =====================================================================
cols("S59-21", "P7.23", 1, "What does each process start with? Choose one answer in each column.",
     [("Fission starts with", [o("One large nucleus", True), o("Two small nuclei", why="Fission splits one large nucleus."), o("One small nucleus", why="Fission splits a large nucleus, like uranium-235.")]),
      ("Fusion starts with", [o("Two small nuclei", True), o("One large nucleus", why="Fusion joins small nuclei together."), o("One small nucleus", why="Fusion needs two nuclei to join.")])],
     "Fission splits one large nucleus. Fusion joins two small nuclei.", ["fission", "fusion"])

mcq("S59-22", "P7.23", 1, "Which process joins two nuclei together?",
    [o("Fusion", True), o("Fission", why="Fission splits a nucleus."), o("Radioactive decay", why="Decay is one nucleus giving out radiation."), o("Ionisation", why="Ionisation removes electrons from atoms.")],
    "Fusion joins (fuses) small nuclei. Fission splits a large one.", ["fusion"])

twotier("S59-23", "P7.23", 2, "A student says that fission and fusion both release energy.",
        "Is the student right?",
        [o("Yes", True), o("No", why="Both release energy from the nucleus.")],
        "Why?",
        [o("In both, the products have less mass than the start.", True, sup="Yes"),
         o("Both of them happen only inside stars.", why="Fission happens in power stations on Earth; that's not the reason anyway.", sup="Yes"),
         o("Only fission releases energy; fusion takes it in.", why="Fusion releases energy too: it powers the stars.", sup="No"),
         o("Only fusion releases energy; fission takes it in.", why="Fission releases energy: it is used in power stations.", sup="No")],
        "Fission and fusion both release energy. In both, the products have slightly less mass than what went in.", ["fission", "fusion"])

spot("S59-24", "P7.23", 2, "A student compares fission and fusion.",
     ["Fission splits a large nucleus into two smaller nuclei.", "Fusion joins two small nuclei to make a larger nucleus.", "Fission happens naturally in the Sun.", "Both processes release energy."], 2,
     [o("Fusion happens naturally in the Sun.", True), o("The Sun is powered by burning gas.", why="Nothing burns in the Sun. Fusion powers it."),
      o("Fission happens in the Sun's outer layers.", why="The Sun is powered by fusion in its core."), o("Both happen equally in the Sun.", why="The Sun is powered by fusion.")],
     "Stars, including the Sun, are powered by fusion. Fission is used in nuclear power stations.", ["fusion", "fission"])

typed("S59-25", "P7.23", 1, "Which nuclear process do today's nuclear power stations use?", "One word",
      ["fission", "nuclear fission"], ["fusion", "nuclear fusion"],
      ["fission", "Nuclear fission", "fisson"], ["fusion", "decay", "burning"],
      "Power stations use fission of uranium-235. Fusion power is still being developed.", ["fission"],
      rw={"fusion": "Fusion power stations are still being developed. Today's use fission.", "nuclear fusion": "Fusion power stations are still being developed. Today's use fission."})

mcq("S59-26", "P7.23", 2, "Which nuclei are used as fuel for fusion?",
    [o("Isotopes of hydrogen", True), o("Isotopes of uranium", why="Uranium is fission fuel. Fusion joins light nuclei."),
     o("Isotopes of carbon", why="Fusion reactors use the lightest nuclei: hydrogen."), o("Isotopes of iron", why="Fusion uses light nuclei such as hydrogen.")],
    "Fusion joins light nuclei, mainly isotopes of hydrogen. Fission uses heavy nuclei such as uranium-235.", ["fusion"])

multi("S59-27", "P7.23", 2, "Which statements are true for BOTH fission and fusion? Choose all that apply.",
      [o("Energy is released", True), o("Nuclei change into different nuclei", True),
       o("A large nucleus splits in two", why="Only fission splits a nucleus."), o("Small nuclei join together", why="Only fusion joins nuclei."),
       o("It powers the Sun", why="Only fusion powers the Sun.")],
      "Both release energy and change nuclei into other nuclei. Fission splits; fusion joins.", ["fission", "fusion"])

mcq("S59-28", "P7.24", 1, "Which nucleus can be made when two hydrogen nuclei fuse?",
    [o("Helium", True), o("Uranium", why="Uranium is a very heavy nucleus. Fusing hydrogen makes helium."),
     o("Oxygen", why="Two hydrogen nuclei give a nucleus with 2 protons: helium."), o("Iron", why="Two hydrogen nuclei give a nucleus with 2 protons: helium.")],
    "Hydrogen nuclei fuse to make helium.", ["fusion", "helium"])

FUSE = [(2, 2, 1, "H", " + [[1|0|n]]", 3), (2, 3, 1, "H", " + [[1|0|n]]", 4), (1, 2, 1, "H", "", 3), (2, 3, 2, "He", " + [[1|1|H]]", 4)]
numeric("S59-29", "P7.24", 2, "Complete the fusion equation: [[{a}|1|H]] + [[{b}|{zb}|{Xb}]] → [[?|2|He]]{rest}. What is the missing mass number?", "",
        [{"a": a, "b": b, "zb": zb, "Xb": xb, "rest": r, "answer": ans} for a, b, zb, xb, r, ans in FUSE],
        "Top numbers balance: add the two mass numbers on the left, then take off anything else on the right.", ["fusion", "nuclear equation"], wrong_from=["a+b"])

cols("S59-30", "P7.24", 2, "Two small nuclei fuse. Choose one answer in each column.",
     [("The new nucleus is", [o("Larger", True), o("Smaller", why="Fusion joins nuclei, so the new one is larger."), o("The same size", why="Two nuclei join into one larger nucleus.")]),
      ("Total mass after", [o("Slightly less", True), o("Slightly more", why="A little mass is lost and released as energy."), o("Exactly the same", why="A little mass is lost as energy is released.")])],
     "Fusion makes a larger nucleus, with slightly less mass than the nuclei that joined. The lost mass is released as energy.", ["fusion", "mass"])

mcq("S59-31", "P7.24", 2, "In fusion, a little mass seems to go missing. What happens to it?",
    [o("It is released as energy.", True), o("It escapes as electrons.", why="No electrons are given out. The mass is released as energy."),
     o("It is destroyed and gone.", why="It isn't simply gone: it is released as energy."), o("It is stored in the nucleus.", why="The new nucleus has less mass. The difference is released as energy.")],
    "The mass lost in fusion is released as energy.", ["fusion", "mass", "energy"])

spot("S59-32", "P7.24", 2, "A student describes fusion in the Sun.",
     ["Two hydrogen nuclei collide at very high speed.", "They join to make a helium nucleus.", "The helium nucleus has more mass than the two hydrogen nuclei.", "So energy is released."], 2,
     [o("The helium nucleus has less mass than the two nuclei.", True), o("The helium nucleus has the same mass as the two nuclei.", why="A little mass is lost as energy is released."),
      o("The helium nucleus has twice the mass of the two nuclei.", why="Fusion loses a little mass; it doesn't double it."), o("The helium nucleus has no mass, as it is all energy.", why="Only a tiny fraction of the mass is released as energy.")],
     "In fusion the new nucleus has slightly less mass than the nuclei that joined. The lost mass is released as energy.", ["fusion", "mass"])

twotier("S59-33", "P7.24", 2, "Two hydrogen nuclei fuse to make a new nucleus.",
        "Is the new nucleus a different element?",
        [o("Yes", True), o("No", why="The new nucleus has 2 protons, so it is helium.")],
        "Why?",
        [o("It has a different number of protons.", True, sup="Yes"),
         o("It is larger, so it must be a new element.", why="Size doesn't decide the element. The number of protons does.", sup="Yes"),
         o("Its proton number is the same as hydrogen's.", why="1 + 1 = 2 protons, which is helium.", sup="No"),
         o("Fusion only changes the number of neutrons.", why="The protons add together too.", sup="No")],
        "The element depends on the number of protons. Two hydrogen nuclei (1 proton each) make helium (2 protons).", ["fusion", "atomic number"])

twotier("S59-34", "P7.25", 2, "The Sun has shone for about 4.6 billion years.",
        "Will the Sun keep shining in the same way forever?",
        [o("No", True), o("Yes", why="Its hydrogen fuel for fusion will eventually run low.")],
        "Why?",
        [o("Its fuel will eventually run out.", True, sup="No"),
         o("It burns gas, and the gas will burn out.", why="The Sun doesn't burn. It is powered by fusion, and its hydrogen will run low.", sup="No"),
         o("Fusion makes new hydrogen as it goes.", why="Fusion uses hydrogen up, making helium.", sup="Yes"),
         o("Light never runs out once it is made.", why="The light comes from fusion, which uses up hydrogen.", sup="Yes")],
        "Stars are powered by fusion of hydrogen. When the hydrogen in the core runs low, the star changes.", ["fusion", "star"])

mcq("S59-35", "P7.26", 2, "Why can fusion happen in the core of the Sun?",
    [o("The core is extremely hot and dense.", True), o("The core is made of uranium.", why="The Sun's core is mostly hydrogen and helium."),
     o("The core is cold enough for nuclei to stick.", why="Fusion needs very high temperatures, not cold."), o("The core has no charged particles.", why="Nuclei are positive. The heat lets them overcome their repulsion.")],
    "The core's very high temperature and pressure let nuclei get close enough to fuse.", ["fusion", "temperature", "pressure"])

spot("S59-36", "P7.25", 1, "A student explains where the Sun's energy comes from.",
     ["The Sun gives out a huge amount of energy.", "This energy comes from burning hydrogen gas.", "Hydrogen nuclei join to form helium."], 1,
     [o("This energy comes from nuclear fusion.", True), o("This energy comes from splitting uranium.", why="That is fission. The Sun joins light nuclei: fusion."),
      o("This energy comes from chemical reactions.", why="Burning is chemical. The Sun's energy is nuclear: fusion."), o("This energy comes from radioactive decay.", why="The Sun is powered by fusion.")],
     "The Sun is powered by nuclear fusion of hydrogen into helium, not by burning.", ["fusion", "star"])

mcq("S59-37", "P7.25", 1, "Which statement about stars is correct?",
    [o("Stars release energy by fusing light nuclei.", True), o("Stars release energy by splitting heavy nuclei.", why="That's fission. Stars are powered by fusion."),
     o("Stars release energy by burning in oxygen.", why="There is no burning. Stars are powered by fusion."), o("Stars release energy from radioactive rocks.", why="Stars are powered by fusion in their cores.")],
    "Stars are powered by fusion of light nuclei, mainly hydrogen into helium.", ["fusion", "star"])

mcq("S59-38", "P7.25", 2, "Sunlight reaches the Earth. Where did its energy first come from?",
    [o("Nuclei fusing in the Sun's core", True), o("Hydrogen burning at the Sun's surface", why="Nothing burns. The energy comes from fusion in the core."),
     o("Uranium splitting inside the Sun", why="The Sun is powered by fusion, not fission."), o("Light reflected from other stars", why="The Sun makes its own energy by fusion.")],
    "The Sun's energy comes from nuclear fusion in its core.", ["fusion", "star"])

cols("S59-39", "P7.26", 1, "What conditions does fusion need? Choose one answer in each column.",
     [("Temperature", [o("Very high", True), o("Low", why="At low temperatures nuclei move too slowly to overcome their repulsion."), o("Room temperature", why="Nuclei would move far too slowly.")]),
      ("Pressure", [o("Very high", True), o("Low", why="High pressure packs nuclei together so they meet more often."), o("Normal air pressure", why="Fusion needs very high pressure.")])],
     "Fusion needs very high temperature and very high pressure.", ["fusion", "temperature", "pressure"])

twotier("S59-40", "P7.26", 2, "A balloon is filled with hydrogen gas at room temperature.",
        "Do the hydrogen nuclei fuse?",
        [o("No", True), o("Yes", why="At room temperature nuclei move far too slowly to get close.")],
        "Why?",
        [o("They move too slowly to overcome their repulsion.", True, sup="No"),
         o("Hydrogen nuclei have no charge, so can't join.", why="They are positive. That's why they repel.", sup="No"),
         o("Nuclei fuse whenever they meet each other.", why="Positive nuclei repel. They only fuse if they move very fast.", sup="Yes"),
         o("Hydrogen is the fuel used for fusion.", why="It is, but only at very high temperature and pressure.", sup="Yes")],
        "At low temperature nuclei move slowly, so electrostatic repulsion keeps them apart.", ["fusion", "electrostatic repulsion"])

mcq("S59-41", "P7.26", 1, "Why do two nuclei repel each other?",
    [o("Both are positively charged.", True), o("Both are negatively charged.", why="Nuclei contain protons, so they are positive."),
     o("One is positive and one negative.", why="Opposite charges attract. Both nuclei are positive."), o("Neither of them has any charge.", why="Uncharged objects wouldn't repel. Nuclei are positive.")],
    "All nuclei are positive (they contain protons), and like charges repel.", ["electrostatic repulsion", "nucleus"])

typed("S59-42", "P7.26", 1, "Fusion is difficult because nuclei repel each other. What type of charge does every nucleus have?", "One word",
      ["positive", "positive charge", "positively charged", "plus"], ["negative", "neutral", "no charge", "negative charge"],
      ["positive", "Positive", "positively charged", "postive"], ["negative", "neutral", "no charge"],
      "Every nucleus contains protons, so it is positive. Like charges repel.", ["nucleus", "electrostatic repulsion"],
      rw={"negative": "Electrons are negative. The nucleus contains protons, so it is positive.", "neutral": "The nucleus contains protons, so it is positive.",
          "no charge": "The nucleus contains protons, so it is positive."})

spot("S59-43", "P7.26", 2, "A student explains why fusion needs a high temperature.",
     ["Fusion needs a very high temperature.", "At high temperature the nuclei move more slowly.", "So they can get close enough to fuse."], 1,
     [o("At high temperature the nuclei move very fast.", True), o("At high temperature the nuclei lose their charge.", why="Nuclei stay positive. Speed lets them get close."),
      o("At high temperature the nuclei start to attract.", why="They still repel. Moving fast lets them get close anyway."), o("At high temperature the nuclei get much larger.", why="Their size doesn't change. They move faster.")],
     "Hot nuclei move very fast, so they can get close despite their electrostatic repulsion.", ["fusion", "kinetic energy"])

mcq("S59-44", "P7.26", 3, "Nuclei with fewer protons fuse more easily. Why?",
    [o("They repel each other less.", True), o("They attract each other more.", why="Nuclei always repel. Smaller charges mean weaker repulsion."),
     o("They move more slowly.", why="Slower nuclei are less likely to fuse."), o("They have more neutrons.", why="It's the charge (protons) that causes the repulsion.")],
    "Fewer protons means a smaller positive charge, so less electrostatic repulsion to overcome.", ["electrostatic repulsion", "fusion"])

multi("S59-45", "P7.26", 2, "Which of these help nuclei to fuse? Choose all that apply.",
      [o("A very high temperature", True), o("A very high pressure", True),
       o("A low temperature", why="Slow nuclei can't overcome their repulsion."), o("A low pressure", why="Nuclei would rarely meet."),
       o("Adding control rods", why="Control rods absorb neutrons in fission reactors.")],
      "High temperature (fast nuclei) and high pressure (nuclei close together) both help fusion.", ["fusion", "temperature", "pressure"])

mcq("S59-46", "P7.23", 2, "Why is fusion often called a cleaner energy source than fission?",
    [o("Its main product, helium, isn't radioactive.", True), o("It releases no energy at all as heat.", why="Fusion releases a lot of energy, much of it as heat."),
     o("It does not need any fuel to keep going.", why="It needs hydrogen isotopes as fuel."), o("It gives out no radiation of any kind.", why="Fusion reactors still give out neutrons and need shielding.")],
    "Fission makes radioactive daughter nuclei. Fusion's main product, helium, is not radioactive.", ["fusion", "fission"])

cols("S59-47", "P7.23", 1, "What fuel does each process use? Choose one answer in each column.",
     [("Fission", [o("Uranium", True), o("Hydrogen", why="Hydrogen is fusion fuel."), o("Helium", why="Helium is a product of fusion.")]),
      ("Fusion", [o("Hydrogen", True), o("Uranium", why="Uranium is fission fuel."), o("Helium", why="Helium is what hydrogen fusion makes.")])],
     "Fission splits uranium-235. Fusion joins hydrogen nuclei.", ["fission", "fusion"])

# =====================================================================
# S56 Uses and dangers
# =====================================================================
mcq("S56-21", "P7.14", 2, "Why does a smoke detector use an alpha source and not gamma?",
    [o("Alpha ionises the air strongly.", True), o("Alpha is the most penetrating.", why="Alpha is the least penetrating. It's chosen because it ionises the air strongly."),
     o("Alpha has the longest half-life.", why="Half-life belongs to an isotope, not a type of radiation."), o("Alpha passes easily through smoke.", why="Smoke absorbs alpha. That's how the detector works.")],
    "Alpha ionises the air strongly, so a current flows. Smoke absorbs the alpha, the current falls and the alarm sounds.", ["smoke detector", "alpha", "ionising"])

mcq("S56-22", "P7.14", 2, "In a smoke detector, what happens when smoke enters?",
    [o("Smoke absorbs the alpha, so the current falls.", True), o("Smoke gives out alpha, so the current rises.", why="Smoke isn't radioactive. It absorbs the alpha."),
     o("Smoke reflects gamma back to a sensor.", why="The detector uses alpha, which smoke absorbs."), o("Smoke makes the source decay faster.", why="Nothing changes the rate of decay. Smoke absorbs the alpha.")],
    "Smoke absorbs the alpha particles, so less air is ionised, the current falls, and the alarm sounds.", ["smoke detector", "alpha"])

cols("S56-23", "P7.14", 2, "A factory checks the thickness of paper with a radioactive source. Choose one answer in each column.",
     [("Radiation used", [o("Beta", True), o("Alpha", why="Alpha would be stopped completely by paper."), o("Gamma", why="Gamma would pass through almost unchanged, whatever the thickness.")]),
      ("Why", [o("Paper partly absorbs it", True), o("Paper stops it completely", why="Then the count would be zero whatever the thickness."), o("It passes through unchanged", why="Then the count wouldn't change with thickness.")])],
     "Beta is partly absorbed by paper, so the count rate changes when the thickness changes.", ["beta", "thickness gauge"])

twotier("S56-24", "P7.14", 2, "A beta source and detector check paper thickness. The paper comes out thicker.",
        "What happens to the count rate?",
        [o("It falls", True), o("It rises", why="Thicker paper absorbs more beta."), o("It stays the same", why="Beta is partly absorbed, so thickness changes the count.")],
        "Why?",
        [o("Thicker paper absorbs more of the beta.", True, sup="It falls"),
         o("Thicker paper makes the source decay slower.", why="Nothing changes the rate of decay. More beta is absorbed.", sup="It falls"),
         o("Thicker paper gives out more radiation.", why="Paper isn't radioactive.", sup="It rises"),
         o("Beta passes through paper of any thickness.", why="Beta is partly absorbed by paper.", sup="It stays the same")],
        "Thicker paper absorbs more beta, so fewer particles reach the detector and the count rate falls.", ["beta", "thickness gauge"])

typed("S56-25", "P7.14", 1, "Which isotope is used to date things that were once alive?", "Name and mass number",
      ["carbon 14", "c 14", "carbon14", "c14", "radiocarbon", "14c"], ["carbon 12", "c 12", "carbon 13", "uranium 238"],
      ["carbon-14", "C-14", "Carbon 14", "carbon14"], ["carbon-12", "uranium-238", "carbon"],
      "Carbon dating uses carbon-14, which living things take in until they die.", ["carbon dating"],
      rw={"carbon 12": "Carbon-12 is stable, so it doesn't decay. Carbon-14 is used.", "c 12": "Carbon-12 is stable, so it doesn't decay. Carbon-14 is used."})

CDATE = [("half", 5730), ("a quarter", 11460), ("an eighth", 17190), ("a sixteenth", 22920)]
numeric("S56-26", "P7.14", 2, "The carbon-14 activity of an ancient bone is {frac} of the activity in living bone. The half-life of carbon-14 is 5730 years. How old is the bone?", "years",
        [{"frac": f, "answer": a} for f, a in CDATE],
        "Count the half-lives: half = 1, a quarter = 2, an eighth = 3, a sixteenth = 4. Age = number of half-lives × 5730 years.", ["carbon dating", "half-life"])

mcq("S56-27", "P7.14", 2, "Why can carbon dating only date things that were once alive?",
    [o("Only living things take in carbon-14.", True), o("Only living things contain carbon-12.", why="Carbon-12 is everywhere. Living things take in carbon-14 until they die."),
     o("Rocks have no radioactive isotopes.", why="Many rocks are radioactive, but they never took in carbon-14 from the air."), o("Carbon-14 decays faster in rocks.", why="Decay rate doesn't depend on surroundings.")],
    "Living things take in carbon-14 until they die. After death it decays, so its activity tells us when they died.", ["carbon dating"])

cols("S56-28", "P7.14", 1, "Which radiation is used for each job? Choose one answer in each column.",
     [("Smoke detector", [o("Alpha", True), o("Beta", why="Beta is used for thickness gauges."), o("Gamma", why="Gamma would pass straight through smoke.")]),
      ("Paper thickness", [o("Beta", True), o("Alpha", why="Alpha would be stopped by any paper."), o("Gamma", why="Gamma would pass through any paper almost unchanged.")]),
      ("Sterilising equipment", [o("Gamma", True), o("Alpha", why="Alpha can't get through the packaging."), o("Beta", why="Gamma is used: it passes right through packaging and equipment.")])],
     "Smoke detector: alpha. Thickness gauge for paper: beta. Sterilising: gamma.", ["smoke detector", "sterilising", "thickness gauge"])

mcq("S56-29", "P7.14", 3, "In radiotherapy, gamma beams come from several directions and meet at the tumour. Why?",
    [o("The tumour gets a high dose, healthy tissue a low one.", True), o("Gamma from one direction would not reach the tumour.", why="Gamma reaches it easily. Several beams spread the dose to healthy tissue."),
     o("The beams cancel out in healthy tissue.", why="They don't cancel. Each beam alone gives healthy tissue only a low dose."), o("Each beam on its own is too weak to detect.", why="The point is to protect healthy tissue while the tumour gets a high dose.")],
    "Only the tumour gets all the beams, so it gets a high dose. Healthy tissue on each path gets only a small dose.", ["radiotherapy", "gamma"])

twotier("S56-30", "P7.14", 2, "A hospital sterilises surgical instruments that are sealed in plastic bags.",
        "Should it use an alpha source?",
        [o("No", True), o("Yes", why="Alpha can't get through the plastic. Gamma is used.")],
        "Why?",
        [o("Alpha can't pass through the plastic bags.", True, sup="No"),
         o("Alpha would make the instruments radioactive.", why="Irradiation doesn't make things radioactive. Alpha just can't get through.", sup="No"),
         o("Alpha kills bacteria best because it ionises most.", why="It would, if it could reach them. It is stopped by the plastic.", sup="Yes"),
         o("Alpha is the safest, so it is used for everything.", why="Each job needs a radiation that can reach the target.", sup="Yes")],
        "Gamma is used: it passes through the packaging and kills bacteria on the instruments inside.", ["sterilising", "gamma"])

typed("S56-31", "P7.14", 1, "In radiotherapy, what is the radiation used to kill?", "One or two words",
      ["cancer cells", "cancer", "tumour", "tumour cells", "tumor", "tumor cells", "tumours", "cancerous cells", "cancer cell"], ["bacteria", "healthy cells", "germs"],
      ["cancer cells", "Tumour", "the cancer", "cancr cells"], ["bacteria", "healthy cells", "germs"],
      "Radiotherapy uses ionising radiation to kill cancer cells.", ["radiotherapy"],
      rw={"bacteria": "Killing bacteria is sterilising. Radiotherapy kills cancer cells.", "germs": "Killing bacteria is sterilising. Radiotherapy kills cancer cells."})

mcq("S56-32", "P7.14", 1, "Fruit is irradiated with gamma rays. What does this do?",
    [o("It kills bacteria, so it keeps for longer.", True), o("It makes the fruit radioactive, so it keeps.", why="Irradiated food does not become radioactive."),
     o("It cooks the fruit inside its packaging.", why="The dose kills bacteria without cooking the food."), o("It adds extra vitamins to the fruit.", why="It kills bacteria; it doesn't add anything.")],
    "Gamma kills bacteria in food, so it lasts longer. The food does not become radioactive.", ["irradiation", "gamma"])

mcq("S56-33", "P7.15", 1, "Which of these is an example of contamination?",
    [o("Breathing in radioactive dust", True), o("Having an X-ray at the dentist", why="The source is outside you: that's irradiation."),
     o("Standing near a gamma source", why="The source is outside you: that's irradiation."), o("Flying high in an aeroplane", why="Cosmic rays come from outside: that's irradiation.")],
    "Contamination: radioactive material gets on or into you. Irradiation: you are exposed to radiation from outside.", ["contamination", "irradiation"])

mcq("S56-34", "P7.15", 1, "Which of these is an example of irradiation?",
    [o("Standing near a gamma source", True), o("Breathing in radioactive dust", why="The material is now inside you: that's contamination."),
     o("Drinking radioactive water", why="The material is now inside you: that's contamination."), o("Getting radioactive mud on your skin", why="The material is on you: that's contamination.")],
    "Irradiation: radiation reaches you from a source outside your body. You don't become radioactive.", ["irradiation", "contamination"])

twotier("S56-35", "P7.15", 2, "A worker gets radioactive dust on their hands, then leaves the lab.",
        "Does their exposure stop when they leave?",
        [o("No", True), o("Yes", why="The dust is on them, so it goes with them.")],
        "Why?",
        [o("The source is on them, so exposure continues.", True, sup="No"),
         o("The radiation stays in the air of the lab.", why="That isn't the reason. The dust is on their hands, so it goes with them.", sup="No"),
         o("Moving away from a source always ends the risk.", why="Not when the source is on you: that's contamination.", sup="Yes"),
         o("Dust only gives out radiation inside a lab.", why="Radioactive material gives out radiation wherever it is.", sup="Yes")],
        "This is contamination: the source is on the worker, so they are exposed until it is washed off or decays.", ["contamination"])

typed("S56-36", "P7.15", 1, "What word means being exposed to radiation from a source outside the body?", "One word",
      ["irradiation", "irradiated", "being irradiated", "irradiate"], ["contamination", "contaminated"],
      ["irradiation", "Irradiation", "irradiated", "iradiation"], ["contamination", "ionisation", "decay"],
      "Irradiation: exposure to radiation from outside. Contamination: radioactive material gets on or into you.", ["irradiation", "contamination"],
      rw={"contamination": "Contamination is when the radioactive material gets on or into you.", "contaminated": "Contamination is when the radioactive material gets on or into you."})

spot("S56-37", "P7.15", 2, "A student describes a medical tracer.",
     ["A patient swallows a tracer.", "The tracer is now inside the body.", "This is an example of irradiation.", "The patient is exposed until the tracer decays or leaves the body."], 2,
     [o("This is an example of contamination.", True), o("This is an example of fission.", why="Nothing is splitting. The material is inside the body."),
      o("This is an example of background radiation.", why="The tracer was given on purpose. Material inside the body is contamination."), o("This is an example of ionisation.", why="The question is about where the source is: inside the body means contamination.")],
     "Radioactive material inside the body is contamination.", ["contamination", "tracer"])

mcq("S56-38", "P7.15", 2, "Why is contamination usually more dangerous than irradiation?",
    [o("You can't move away from the source.", True), o("Contamination uses stronger radiation.", why="The radiation can be the same. The source just goes wherever you go."),
     o("Irradiation never causes any harm.", why="Irradiation can harm you too, but it stops when you move away."), o("It makes the body radioactive forever.", why="Contamination lasts until it is removed or decays.")],
    "With contamination the source is on or in you, so you keep being exposed until it is removed or decays.", ["contamination", "irradiation"])

multi("S56-39", "P7.15", 2, "Which of these reduce the risk of contamination when handling sources? Choose all that apply.",
      [o("Wearing gloves", True), o("Using tongs", True), o("Washing hands afterwards", True),
       o("Wearing a film badge", why="A badge records your dose. It doesn't stop contamination."),
       o("Using a more active source", why="That would increase the risk."), o("Eating in the lab", why="That risks swallowing radioactive material.")],
      "Gloves, tongs and washing hands stop radioactive material getting on or into you.", ["contamination"])

mcq("S56-40", "P7.15", 3, "Radon gas is breathed in and decays inside the lungs. Why is this especially dangerous?",
    [o("Its alpha particles ionise lung cells.", True), o("It gives out gamma that leaves the body.", why="Radon is an alpha emitter. Inside the lungs, alpha does a lot of damage."),
     o("It makes the lungs radioactive forever.", why="It decays away. The danger is alpha ionising nearby cells."), o("It stops the lungs taking in oxygen.", why="The harm is from ionising radiation, not lack of oxygen.")],
    "Radon emits alpha. Inside the body (contamination) alpha ionises nearby cells strongly.", ["radon", "contamination", "alpha"])

cols("S56-41", "P7.16", 2, "How can ionising radiation affect living cells? Choose one answer in each column.",
     [("Low dose", [o("Damages DNA and can cause cancer", True), o("Cannot do any harm", why="Even low doses can damage DNA."), o("Kills cells straight away", why="That happens at high doses.")]),
      ("High dose", [o("Kills cells straight away", True), o("Damages DNA and can cause cancer", why="At high doses, cells are killed outright (radiation burns, radiation sickness)."), o("Cannot do any harm", why="High doses are very harmful.")])],
     "Low doses can damage DNA, causing mutations and cancer. High doses kill cells.", ["mutation", "cancer"])

typed("S56-42", "P7.16", 1, "Ionising radiation can damage the DNA in a cell. What is a change in a cell's DNA called?", "One word",
      ["mutation", "mutations", "a mutation", "genetic mutation", "gene mutation"], ["ionisation", "cancer", "decay"],
      ["mutation", "Mutations", "mutaton"], ["ionisation", "cancer", "fission"],
      "A change in DNA is a mutation. Mutations can lead to cancer.", ["mutation", "DNA"],
      rw={"cancer": "Cancer can follow, but the change in DNA itself is a mutation.", "ionisation": "Ionisation causes the damage. The change in DNA is a mutation."})

mcq("S56-43", "P7.16", 1, "Which is the safest way to store high-level radioactive waste?",
    [o("Sealed in containers deep underground", True), o("Buried in shallow pits near towns", why="It must be kept well away from people for a very long time."),
     o("Dumped in the sea in barrels", why="Barrels can leak and contaminate the sea."), o("Burnt in a furnace to destroy it", why="Burning doesn't change nuclei, so it stays radioactive.")],
    "High-level waste is sealed in containers and stored deep underground, away from people and water.", ["radioactive waste"])

mcq("S56-44", "P7.16", 2, "Why can't radioactive waste be made safe by burning it?",
    [o("Burning doesn't change the nuclei.", True), o("Burning makes it more radioactive.", why="Burning is chemical. It doesn't change radioactivity either way."),
     o("Burning makes its half-life longer.", why="Nothing changes half-life. Burning just doesn't affect nuclei."), o("Burning only works on liquids.", why="Burning is chemical: it can't change the nuclei.")],
    "Burning is a chemical change. Radioactivity comes from the nucleus, so the waste stays radioactive.", ["radioactive waste"])

twotier("S56-45", "P7.16", 3, "Two waste samples have the same activity now. Sample A has a half-life of 10 years. Sample B has a half-life of 10 000 years.",
        "Which needs to be stored safely for longer?",
        [o("B", True), o("A", why="A's activity halves every 10 years, so it falls quickly.")],
        "Why?",
        [o("Its activity stays high for much longer.", True, sup="B"),
         o("A longer half-life gives more dangerous radiation.", why="The type of radiation doesn't depend on half-life. Its activity just lasts longer.", sup="B"),
         o("A shorter half-life means it decays more slowly.", why="A shorter half-life means it decays faster.", sup="A"),
         o("Its activity is higher, so it lasts longer.", why="They start with the same activity.", sup="A")],
        "A long half-life means the activity falls slowly, so the waste stays dangerous for longer.", ["half-life", "radioactive waste"])

mcq("S56-46", "P7.16", 1, "Why are radioactive sources handled with long tongs?",
    [o("So the hand is kept further away", True), o("To stop the source decaying so fast", why="Nothing stops decay. Tongs keep the source away from you."),
     o("To make the source a lot less active", why="Tongs don't change the source. They keep it further away."), o("To absorb the radiation coming from it", why="Tongs don't absorb much. Distance reduces the dose.")],
    "Distance reduces your dose, and tongs stop the source touching your skin.", ["safety", "dose"])

spot("S56-47", "P7.16", 2, "A student explains the dangers of radiation.",
     ["Radiation can damage the DNA in cells.", "This can cause mutations.", "Mutations can lead to cancer.", "So any exposure to radiation will cause cancer."], 3,
     [o("So exposure increases the risk of cancer.", True), o("So exposure can never lead to cancer at all.", why="It can: the risk goes up with the dose."),
      o("So exposure always cures cancer cells.", why="Radiotherapy uses high targeted doses; exposure in general raises the risk."), o("So exposure only harms the outside of the skin.", why="Penetrating radiation can damage cells deep inside the body.")],
     "Radiation increases the risk of cancer. It doesn't mean every exposure causes it: we all receive background radiation.", ["cancer", "risk"])

mcq("S56-48", "P7.16", 1, "Why should the time spent near a source be kept short?",
    [o("The dose increases with time.", True), o("The source gets stronger over time.", why="Activity falls over time. Your dose builds up the longer you stay."),
     o("Radiation only harms after a few minutes.", why="There is no safe start period. Dose builds up with time."), o("The half-life gets shorter over time.", why="Half-life never changes.")],
    "The longer you are near a source, the bigger your dose.", ["dose", "safety"])

typed("S56-49", "P7.16", 1, "Name one disease that damage to DNA from ionising radiation can cause.", "One word",
      ["cancer", "cancers", "leukaemia", "leukemia", "skin cancer", "tumour", "tumor", "tumours", "lung cancer", "thyroid cancer"], ["flu", "diabetes"],
      ["cancer", "Leukaemia", "cancr", "skin cancer"], ["flu", "diabetes", "asthma"],
      "DNA damage can cause mutations, which can lead to cancer (including leukaemia).", ["cancer", "mutation"])

multi("S56-50", "P7.16", 2, "Which of these are dangers of ionising radiation? Choose all that apply.",
      [o("Damage to DNA", True), o("Mutations", True), o("Cancer", True), o("Death of cells", True),
       o("Becoming magnetic", why="Radiation doesn't make anything magnetic."), o("Becoming radioactive after irradiation", why="Irradiation doesn't make you radioactive."),
       o("Lower body temperature", why="The harm is from ionisation, not cooling.")],
      "Ionising radiation can kill cells or damage DNA, causing mutations and cancer.", ["mutation", "cancer"])

# =====================================================================
# S57 Fission
# =====================================================================
cols("S57-21", "P7.17", 1, "Name each nuclear process. Choose one answer in each column.",
     [("A large nucleus splits", [o("Fission", True), o("Fusion", why="Fusion joins nuclei."), o("Radioactive decay", why="Decay is a nucleus emitting radiation.")]),
      ("Two small nuclei join", [o("Fusion", True), o("Fission", why="Fission splits a nucleus."), o("Radioactive decay", why="Decay is a nucleus emitting radiation.")]),
      ("A nucleus emits alpha", [o("Radioactive decay", True), o("Fission", why="Fission splits a nucleus in two."), o("Fusion", why="Fusion joins nuclei.")])],
     "Fission splits, fusion joins, decay emits radiation. All three release energy from the nucleus.", ["fission", "fusion", "radioactive decay"])

mcq("S57-22", "P7.17", 1, "Which of these does NOT release energy from the nucleus?",
    [o("Burning coal", True), o("Fission of uranium", why="Fission releases energy from the nucleus."),
     o("Fusion of hydrogen", why="Fusion releases energy from the nucleus."), o("Alpha decay of radium", why="Radioactive decay releases energy from the nucleus.")],
    "Burning is a chemical reaction. Fission, fusion and radioactive decay are nuclear.", ["fission", "fusion", "radioactive decay"])

mcq("S57-23", "P7.17", 2, "Nuclear and coal power stations both boil water to drive a turbine. What is different?",
    [o("The energy comes from nuclei, not chemical bonds.", True), o("The nuclear station does not need to boil water.", why="Both boil water to make steam."),
     o("The coal station gets its energy from fission.", why="Coal is burned: a chemical reaction."), o("The nuclear station burns its uranium in air.", why="Uranium isn't burned. Its nuclei split.")],
    "A nuclear station gets thermal energy from fission of nuclei. A coal station gets it from burning (chemical).", ["fission", "energy store"])

typed("S57-24", "P7.18", 1, "Which isotope of uranium is split in nuclear reactors?", "Name and mass number",
      ["uranium 235", "u 235", "u235", "uranium235", "235"], ["uranium 238", "u 238", "u238"],
      ["uranium-235", "U-235", "U235", "uranium 235"], ["uranium-238", "U-238", "plutonium"],
      "Reactors split uranium-235.", ["uranium-235", "fission"],
      rw={"uranium 238": "Uranium-238 is the common isotope, but it's uranium-235 that splits.", "u 238": "Uranium-238 is the common isotope, but it's uranium-235 that splits."})

mcq("S57-25", "P7.18", 3, "Why can a neutron get into a nucleus easily, when a proton cannot?",
    [o("It has no charge, so it isn't repelled.", True), o("It is much smaller than a proton.", why="Neutrons and protons are about the same size."),
     o("It moves much faster than a proton.", why="Speed isn't the reason. Protons are repelled by the positive nucleus."), o("It is attracted by the electrons.", why="A neutron has no charge, so electrons don't attract it.")],
    "A neutron is uncharged, so the positive nucleus doesn't repel it.", ["neutron", "fission"])

cols("S57-26", "P7.18", 1, "What happens in fission of uranium-235? Choose one answer in each column.",
     [("First", [o("It absorbs a neutron", True), o("It emits an alpha particle", why="That is alpha decay."), o("It absorbs an electron", why="Fission starts when the nucleus absorbs a neutron.")]),
      ("Then", [o("It splits in two", True), o("It joins another nucleus", why="That is fusion."), o("It becomes stable", why="It becomes unstable and splits.")])],
     "U-235 absorbs a neutron, becomes unstable and splits into two daughter nuclei.", ["fission", "neutron"])

spot("S57-27", "P7.18", 2, "A student describes fission.",
     ["A slow neutron is absorbed by a uranium-235 nucleus.", "This makes the nucleus stable.", "It splits into two daughter nuclei.", "Energy is released."], 1,
     [o("This makes the nucleus unstable.", True), o("This makes the nucleus lose its charge.", why="Its charge doesn't change: a neutron has none."),
      o("This makes the nucleus give out light.", why="The extra neutron makes it unstable, so it splits."), o("This makes the nucleus much smaller.", why="It gains a neutron, so it gets slightly larger, then splits.")],
     "Absorbing a neutron makes U-235 unstable, so it splits.", ["fission", "unstable nucleus"])

mcq("S57-28", "P7.18", 3, "Which shows the energy transfers in a nuclear power station?",
    [o("nuclear → kinetic → thermal → electrical", True), o("chemical → thermal → kinetic → electrical", why="The fuel's energy is nuclear, not chemical."),
     o("nuclear → electrical → thermal → kinetic", why="Electricity comes last, from the generator."), o("thermal → nuclear → kinetic → electrical", why="It starts in the nuclear store of the fuel.")],
    "Nuclear store → kinetic store of fission products → thermal store of the core and water → kinetic (turbine) → electrical.", ["fission", "energy store"])

typed("S57-29", "P7.18", 1, "The products of fission fly apart very fast. Which energy store do they have?", "One word",
      ["kinetic", "kinetic energy", "kinetic store", "ke", "movement", "kinetic energy store"], ["thermal", "chemical", "potential", "nuclear"],
      ["kinetic", "Kinetic energy", "kinetic store", "kinetc"], ["thermal", "chemical", "potential", "light"],
      "Most of the energy from fission is the kinetic energy of the products. They then heat the core.", ["kinetic energy", "fission"],
      rw={"thermal": "The core heats up later, when the fast products collide with atoms. First it is kinetic.", "chemical": "Fission is nuclear, not chemical.",
          "nuclear": "The energy came from the nuclear store. The fast products now have it in their kinetic store."})

numeric("S57-30", "P7.19", 2, "A uranium-235 nucleus absorbs a neutron and splits: [[235|92|U]] + [[1|0|n]] → [[{A1}|{Z1}|{X1}]] + [[{A2}|?|{X2}]] + {k} [[1|0|n]]. What is the missing atomic number?", "",
        [{"A1": a1, "Z1": z1, "X1": x1, "A2": a2, "X2": x2, "k": 236 - a1 - a2, "answer": 92 - z1} for a1, z1, x1, a2, z2, x2 in FISS],
        "Bottom numbers balance: 92 + 0 = {Z1} + ? + 0. Neutrons have atomic number 0.", ["fission", "nuclear equation"], wrong_from=["93-Z1", "236-A1"])

mcq("S57-31", "P7.19", 3, "Which could be the two daughter nuclei when [[235|92|U]] absorbs a neutron and splits?",
    [o("[[141|56|Ba]] and [[92|36|Kr]]", True), o("[[140|54|Xe]] and [[94|40|Zr]]", why="The atomic numbers must add up to 92: 54 + 40 = 94."),
     o("[[231|90|Th]] and [[4|2|He]]", why="That is alpha decay, not splitting into two medium nuclei."), o("[[235|92|U]] and [[1|0|n]]", why="Those are what fission starts with.")],
    "The daughter atomic numbers must add up to 92. Ba (56) + Kr (36) = 92.", ["fission", "daughter nuclei"])

typed("S57-32", "P7.19", 3, "Daughter nuclei from fission are radioactive. They have too many of which particle?", "One word",
      ["neutrons", "neutron"], ["protons", "proton", "electrons", "electron"],
      ["neutrons", "Neutrons", "nuetrons"], ["protons", "electrons", "alpha particles"],
      "Daughter nuclei have too many neutrons for their size, so they are unstable.", ["daughter nuclei", "neutron"],
      rw={"protons": "They have too many neutrons, not protons, for their size.", "electrons": "Electrons aren't in the nucleus. The nuclei have too many neutrons."})

mcq("S57-33", "P7.19", 3, "Daughter nuclei from fission have too many neutrons. Which radiation do they usually give out?",
    [o("Beta", True), o("Alpha", why="Alpha comes mostly from very heavy nuclei. Neutron-rich nuclei decay by beta."),
     o("Protons", why="Neutron-rich nuclei turn a neutron into a proton: beta decay."), o("None at all", why="They are radioactive, so they do decay.")],
    "In beta decay a neutron turns into a proton, which suits nuclei with too many neutrons.", ["daughter nuclei", "beta decay"])

spot("S57-34", "P7.19", 2, "A student describes the products of fission.",
     ["Uranium-235 absorbs a neutron.", "It splits into two daughter nuclei.", "It also releases 2 or 3 protons.", "These can go on to cause more fissions."], 2,
     [o("It also releases 2 or 3 neutrons.", True), o("It also releases 2 or 3 beta particles.", why="Fission releases neutrons. Beta comes later, when the daughters decay."),
      o("It also releases 2 or 3 alpha particles.", why="Fission releases neutrons."), o("It also releases 2 or 3 uranium nuclei.", why="Fission releases neutrons; the uranium has split.")],
     "Fission of U-235 releases two daughter nuclei and 2 or 3 neutrons, which can cause more fissions.", ["fission", "neutron"], carried=[3])

mcq("S57-35", "P7.17", 1, "Which of these is the fuel in a nuclear power station?",
    [o("Uranium", True), o("Coal", why="Coal is burned in a coal power station."), o("Natural gas", why="Gas is burned in a gas power station."), o("Hydrogen", why="Hydrogen is a fusion fuel, still being developed.")],
    "Nuclear power stations use uranium. Its nuclei split by fission.", ["uranium-235", "fission"])

typed("S57-36", "P7.17", 1, "What is the name of the energy store in a nucleus?", "One or two words",
      ["nuclear", "nuclear store", "nuclear energy", "nuclear energy store"], ["chemical", "chemical store", "thermal", "kinetic"],
      ["nuclear", "Nuclear store", "nuclear energy", "nucleur"], ["chemical", "thermal", "kinetic"],
      "Energy in a nucleus is in its nuclear store. Fission, fusion and decay transfer it.", ["energy store"],
      rw={"chemical": "Chemical energy is in bonds between atoms. The nucleus has a nuclear store.", "chemical store": "Chemical energy is in bonds between atoms. The nucleus has a nuclear store."})

mcq("S57-37", "P7.18", 2, "A fast fission product collides with atoms in the fuel. What happens?",
    [o("It slows down and the fuel heats up.", True), o("It speeds up and the fuel cools down.", why="It gives energy to the atoms, so it slows and they heat up."),
     o("It stops and the fuel becomes stable.", why="The fuel is heated; it doesn't become stable."), o("It splits and the fuel loses mass.", why="It transfers kinetic energy to the atoms, heating the fuel.")],
    "Fast products share their kinetic energy with nearby atoms, so the fuel heats up.", ["kinetic energy", "fission"])

multi("S57-38", "P7.19", 1, "Which TWO are produced when uranium-235 splits? Choose two.",
      [o("Two daughter nuclei", True), o("2 or 3 neutrons", True),
       o("A helium nucleus", why="That would be alpha decay."), o("A larger nucleus", why="That would be fusion."), o("An electron", why="That would be beta decay.")],
      "Fission of U-235 produces two radioactive daughter nuclei and 2 or 3 neutrons.", ["fission", "daughter nuclei"], pick=2)

twotier("S57-39", "P7.18", 2, "A slow neutron and a fast neutron each head towards a uranium-235 nucleus.",
        "Which is more likely to cause fission?",
        [o("The slow one", True), o("The fast one", why="U-235 absorbs slow neutrons much more easily."), o("Both equally", why="Speed matters: slow neutrons are absorbed more easily.")],
        "Why?",
        [o("U-235 absorbs slow neutrons more easily.", True, sup="The slow one"),
         o("Slow neutrons carry more energy to split it.", why="Fast neutrons have more energy. Slow ones are just absorbed more easily.", sup="The slow one"),
         o("Fast neutrons hit harder, so they split it more.", why="Fast neutrons tend to pass by without being absorbed.", sup="The fast one"),
         o("Speed makes no difference to absorption.", why="It does: slow neutrons are absorbed more easily.", sup="Both equally")],
        "Slow (thermal) neutrons are much more likely to be absorbed by U-235, so reactors use a moderator to slow them.", ["fission", "neutron"])

# =====================================================================
# S58 Chain reactions and reactors
# =====================================================================
mcq("S58-21", "P7.20", 1, "In a chain reaction, what do the neutrons released by one fission do?",
    [o("Go on to split more U-235 nuclei", True), o("Join together to form new nuclei", why="They are absorbed by other U-235 nuclei, which then split."),
     o("Turn into protons straight away", why="They go on to cause more fissions."), o("Get absorbed by the electrons", why="Electrons don't absorb neutrons. U-235 nuclei do.")],
    "Neutrons from one fission are absorbed by other U-235 nuclei, which split and release more neutrons.", ["chain reaction", "neutron"])

twotier("S58-22", "P7.20", 2, "In an uncontrolled chain reaction, the neutrons from each fission cause two more fissions.",
        "What happens to the number of fissions at each step?",
        [o("It doubles", True), o("It stays the same", why="Each fission causes two more, so the number doubles."), o("It halves", why="Each fission causes two more, so the number grows.")],
        "Why?",
        [o("Twice as many neutrons go on to split nuclei.", True, sup="It doubles"),
         o("Each fission causes exactly one more fission.", why="Here each fission causes two.", sup="It stays the same"),
         o("The neutrons are used up, so it slows down.", why="Each fission releases new neutrons.", sup="It halves"),
         o("Neutrons cancel each other out in pairs.", why="Neutrons don't cancel. They cause more fissions.", sup="It halves")],
        "If each fission causes two more, the number of fissions doubles each step: 1, 2, 4, 8, ...", ["chain reaction"])

numeric("S58-23", "P7.20", 3, "A reactor runs at a steady rate with {n} fissions each second. Each fission releases {k} neutrons. Only one neutron from each fission causes another fission. How many neutrons each second are absorbed or escape?", "neutrons per second",
        [{"n": n, "k": k, "answer": n * (k - 1)} for n, k in [(500, 3), (1200, 2), (4000, 3), (25000, 3), (800, 2)]],
        "Neutrons released = fissions × neutrons each. One per fission keeps the chain going; the rest are absorbed (control rods) or escape.", ["chain reaction", "control rods"],
        wrong_from=["n*k"])

typed("S58-24", "P7.20", 1, "What must the neutrons released by fission hit to cause another fission?", "A few words",
      ["uranium 235", "u 235", "u235", "uranium 235 nuclei", "uranium 235 nucleus", "u 235 nuclei", "uranium nuclei", "uranium nucleus", "uranium", "nuclei of uranium 235", "another uranium 235 nucleus", "other uranium nuclei"],
      ["electrons", "protons", "control rods", "moderator"],
      ["uranium-235 nuclei", "U-235", "uranium nuclei"], ["electrons", "protons", "control rods"],
      "Neutrons cause more fissions when they are absorbed by other U-235 nuclei.", ["chain reaction", "uranium-235"],
      rw={"control rods": "Control rods absorb neutrons to stop more fissions.", "moderator": "The moderator slows neutrons; they must then hit U-235 nuclei."})

spot("S58-25", "P7.20", 2, "A student counts fissions in a chain reaction where each fission releases 3 neutrons and every neutron causes a fission.",
     ["Generation 1: 1 fission releases 3 neutrons", "Generation 2: 3 fissions release 6 neutrons", "Generation 3: 6 fissions"], 1,
     [o("Generation 2: 3 fissions release 9 neutrons", True), o("Generation 2: 3 fissions release 3 neutrons", why="Each fission releases 3: 3 × 3 = 9."),
      o("Generation 2: 3 fissions release 27 neutrons", why="3 fissions × 3 neutrons each = 9."), o("Generation 2: 3 fissions release 12 neutrons", why="3 × 3 = 9.")],
     "Multiply: fissions × neutrons per fission. 1 → 3 → 9 → 27.", ["chain reaction"], carried=[2])

mcq("S58-26", "P7.20", 2, "Why doesn't the chain reaction in a power station run out of control?",
    [o("Control rods absorb the extra neutrons.", True), o("The uranium is burned slowly in air.", why="Nothing is burned. Control rods absorb spare neutrons."),
     o("The moderator stops the neutrons dead.", why="The moderator slows neutrons; that makes fission more likely."), o("The neutrons there have a positive charge.", why="Neutrons are always uncharged.")],
    "Control rods absorb spare neutrons so that, on average, each fission causes just one more.", ["control rods", "chain reaction"])

typed("S58-27", "P7.21", 1, "Name a material used to make control rods.", "One word",
      ["boron", "cadmium", "boron steel", "hafnium", "boron carbide"], ["graphite", "uranium", "lead", "concrete"],
      ["boron", "Cadmium", "boron steel", "borron"], ["graphite", "uranium", "lead", "water"],
      "Control rods are made of boron (or cadmium), which absorbs neutrons well.", ["control rods"],
      rw={"graphite": "Graphite is a moderator: it slows neutrons.", "uranium": "Uranium is the fuel.", "lead": "Lead is used to absorb gamma rays, not in control rods.", "concrete": "Concrete is for shielding."})

typed("S58-28", "P7.21", 1, "Name a material used as a moderator.", "One or two words",
      ["graphite", "water", "heavy water", "carbon", "light water"], ["boron", "cadmium", "lead", "uranium", "concrete"],
      ["graphite", "Water", "heavy water", "grafite"], ["boron", "lead", "uranium", "steel"],
      "Moderators are graphite or water: neutrons slow down by colliding with their nuclei.", ["moderator"],
      rw={"boron": "Boron absorbs neutrons: it's used in control rods.", "cadmium": "Cadmium absorbs neutrons: it's used in control rods.", "uranium": "Uranium is the fuel.", "lead": "Lead absorbs gamma; it isn't a moderator.", "concrete": "Concrete is for shielding."})

twotier("S58-29", "P7.21", 2, "A reactor core is getting too hot.",
        "Should the control rods be moved further in or further out?",
        [o("Further in", True), o("Further out", why="Taking them out means fewer neutrons absorbed, so more fission and more heat.")],
        "Why?",
        [o("They absorb more of the neutrons.", True, sup="Further in"),
         o("The rods cool the core like a radiator.", why="The rods work by absorbing neutrons, not by cooling.", sup="Further in"),
         o("More neutrons can then cause fission.", why="That would make the core hotter.", sup="Further out"),
         o("The rods slow the neutrons down.", why="That's the moderator. Control rods absorb neutrons.", sup="Further out")],
        "Lowering the control rods absorbs more neutrons, so fewer fissions happen and less energy is released.", ["control rods"])

mcq("S58-30", "P7.21", 3, "How does the moderator slow neutrons down?",
    [o("Neutrons collide with its nuclei and lose energy.", True), o("It absorbs the neutrons completely.", why="That's what control rods do. The moderator lets them bounce and slow."),
     o("It cools the neutrons with cold water.", why="Neutrons slow by colliding with nuclei, not by cooling."), o("It repels the neutrons with an electric charge.", why="Neutrons have no charge, so they can't be repelled.")],
    "Neutrons bounce off the moderator's nuclei, losing kinetic energy at each collision.", ["moderator", "neutron"])

cols("S58-31", "P7.21", 1, "What is each material used for in a reactor? Choose one answer in each column.",
     [("Graphite", [o("Moderator", True), o("Control rods", why="Graphite slows neutrons: it's a moderator."), o("Fuel", why="Uranium is the fuel.")]),
      ("Boron", [o("Control rods", True), o("Moderator", why="Boron absorbs neutrons: control rods."), o("Fuel", why="Uranium is the fuel.")]),
      ("Uranium-235", [o("Fuel", True), o("Moderator", why="Uranium-235 is the fuel."), o("Control rods", why="Uranium-235 is the fuel.")])],
     "Graphite: moderator. Boron: control rods. Uranium-235: fuel.", ["moderator", "control rods"])

spot("S58-32", "P7.21", 2, "A student explains the moderator.",
     ["The moderator slows the neutrons down.", "Slow neutrons are less likely to be absorbed by U-235.", "So the moderator keeps fission going."], 1,
     [o("Slow neutrons are more likely to be absorbed by U-235.", True), o("Slow neutrons are only absorbed by control rods.", why="Slow neutrons are absorbed by U-235 more easily."),
      o("Slow neutrons cannot be absorbed by any nucleus.", why="Slow neutrons are absorbed more easily."), o("Slow neutrons turn into protons in the core.", why="They are absorbed by U-235, causing fission.")],
     "Slowing the neutrons makes them more likely to be absorbed by U-235, so fission continues.", ["moderator"])

mcq("S58-33", "P7.21", 2, "What could happen if all the control rods were removed?",
    [o("The fission rate could rise out of control.", True), o("Fission would stop completely at once.", why="Without rods, more neutrons cause fission, not fewer."),
     o("The neutrons would stop moving at all.", why="Neutrons keep moving. Fewer would be absorbed."), o("The moderator would absorb every neutron.", why="The moderator slows neutrons; it doesn't absorb them.")],
    "Without control rods, spare neutrons cause more fissions, so the rate can grow out of control.", ["control rods", "chain reaction"])

typed("S58-34", "P7.21", 1, "Control rods control the rate of fission. Which particles do they absorb?", "One word",
      ["neutrons", "neutron", "slow neutrons", "free neutrons"], ["protons", "electrons", "gamma", "alpha"],
      ["neutrons", "Neutrons", "nutrons"], ["protons", "electrons", "gamma rays", "heat"],
      "Control rods absorb neutrons, so fewer are left to cause fission.", ["control rods", "neutron"],
      rw={"protons": "Control rods absorb neutrons.", "electrons": "Control rods absorb neutrons.", "gamma": "Shielding deals with gamma. Control rods absorb neutrons.", "alpha": "Control rods absorb neutrons."})

mcq("S58-35", "P7.22", 2, "Why is reactor shielding made of thick concrete and steel?",
    [o("They absorb gamma rays and neutrons.", True), o("They reflect radiation back into the core.", why="Shielding absorbs radiation; it isn't there to reflect it."),
     o("They make the radiation less ionising.", why="They absorb it, so less reaches people outside."), o("They stop the core from getting hot.", why="Shielding absorbs radiation; cooling is the coolant's job.")],
    "Thick concrete and steel absorb the gamma rays and neutrons that escape the core.", ["shielding"])

twotier("S58-36", "P7.22", 2, "Workers stand outside the shielding of a working reactor.",
        "Is their dose from the core high?",
        [o("No", True), o("Yes", why="The thick shielding absorbs most of the radiation.")],
        "Why?",
        [o("The shielding absorbs most of the radiation.", True, sup="No"),
         o("Radiation can't travel through air at all.", why="Gamma and neutrons travel through air easily. The shielding stops them.", sup="No"),
         o("Gamma passes easily through any material.", why="Thick concrete and steel absorb most gamma.", sup="Yes"),
         o("Neutrons pass straight through concrete walls.", why="Thick concrete absorbs neutrons.", sup="Yes")],
        "Thick shielding absorbs most gamma rays and neutrons, so the dose outside is low.", ["shielding", "dose"])

mcq("S58-37", "P7.22", 1, "What would happen if a reactor had no shielding?",
    [o("People nearby would get a dangerous dose.", True), o("The chain reaction would stop at once.", why="Shielding doesn't control fission. It protects people."),
     o("The fuel would run out much faster.", why="Shielding doesn't change the fuel use. It protects people."), o("The core would cool down far too fast.", why="Shielding is there to absorb radiation.")],
    "Shielding protects people outside by absorbing the radiation that escapes the core.", ["shielding"])

multi("S58-38", "P7.22", 2, "Which of these must the reactor shielding absorb? Choose all that apply.",
      [o("Gamma rays", True), o("Neutrons", True),
       o("Radio waves", why="Radio waves aren't the hazard: they aren't ionising."), o("Sound waves", why="Shielding is for ionising radiation."),
       o("Magnetic fields", why="Shielding is for ionising radiation.")],
      "Gamma rays and neutrons escape the core and are very penetrating, so thick shielding absorbs them.", ["shielding", "gamma", "neutron"])

mcq("S58-39", "P7.21", 2, "Why is water often used as both the coolant and the moderator?",
    [o("It slows neutrons and carries heat away.", True), o("It absorbs every neutron and stops fission.", why="Water slows neutrons; it doesn't stop fission."),
     o("It makes the uranium nuclei more stable.", why="It slows neutrons and carries heat; it doesn't change uranium."), o("It is radioactive, so it adds more energy.", why="Water isn't the energy source. Fission is.")],
    "Water slows neutrons (moderator) and carries thermal energy to the boiler (coolant).", ["moderator"])

mcq("S58-40", "P7.21", 2, "Operators want a little more power from a reactor. What should they do?",
    [o("Raise the control rods slightly", True), o("Push the control rods further in", why="That absorbs more neutrons, giving less power."),
     o("Remove all of the moderator", why="Without a moderator, fewer fissions happen."), o("Add more concrete shielding", why="Shielding doesn't change the fission rate.")],
    "Raising the control rods absorbs fewer neutrons, so more fissions happen and more energy is released.", ["control rods"])

# =====================================================================
# S52 Alpha, beta and gamma
# =====================================================================
typed("S52-22", "P7.4", 1, "We can't predict when any one nucleus will decay. What word describes radioactive decay?", "One word",
      ["random", "randomly", "random process", "spontaneous", "unpredictable"], ["regular", "constant", "periodic"],
      ["random", "Random", "unpredictable", "randum"], ["regular", "constant", "fast"],
      "Radioactive decay is random: we can't say when any one nucleus will decay.", ["random"],
      rw={"regular": "Decay is random, not regular.", "constant": "Decay is random. Only the half-life of an isotope is constant.", "periodic": "Decay is random, not periodic."})

twotier("S52-23", "P7.4", 2, "A radioactive sample is heated to 500 °C.",
        "Does its rate of decay change?",
        [o("No", True), o("Yes", why="Heating doesn't affect the nucleus, so decay is unchanged.")],
        "Why?",
        [o("Decay depends only on the nucleus.", True, sup="No"),
         o("Heat only affects the outside of a sample.", why="Heat affects the whole sample, but never the nucleus.", sup="No"),
         o("Hot nuclei move faster, so decay sooner.", why="Moving faster doesn't change the chance of decay.", sup="Yes"),
         o("Heating gives the nuclei energy to decay.", why="Heating affects atoms and electrons, not the nucleus.", sup="Yes")],
        "Nothing we do (heating, cooling, chemical reactions) changes the rate of radioactive decay.", ["random", "unstable nucleus"])

mcq("S52-24", "P7.4", 1, "Where do alpha, beta and gamma radiation come from?",
    [o("The nucleus", True), o("The electron shells", why="They come from unstable nuclei."), o("The air near the source", why="The source's nuclei emit them."), o("The detector", why="The detector only records the radiation.")],
    "Alpha, beta and gamma are emitted by unstable nuclei.", ["unstable nucleus"])

multi("S52-25", "P7.4", 2, "Which TWO statements about radioactive decay are true? Choose two.",
      [o("We can't predict when one nucleus will decay", True), o("It happens in unstable nuclei", True),
       o("It happens at regular times", why="Decay is random."), o("Stable nuclei decay the fastest", why="Stable nuclei don't decay."),
       o("Heating makes it happen faster", why="Nothing we do changes the rate of decay.")],
      "Unstable nuclei decay at random: we can't predict when any one will decay.", ["random", "unstable nucleus"], pick=2)

spot("S52-26", "P7.4", 1, "A student describes radioactive decay.",
     ["Radioactive decay happens in unstable nuclei.", "Each nucleus decays at a fixed, predictable time.", "Alpha, beta and gamma are all ionising."], 1,
     [o("Each nucleus decays at a random time.", True), o("Each nucleus decays after exactly one half-life.", why="Half-life is for a large number of nuclei. Each one decays at random."),
      o("Each nucleus decays when it is heated.", why="Heating doesn't affect decay."), o("Each nucleus decays when light hits it.", why="Light doesn't cause decay. It is random.")],
     "Decay is random: we can't predict when any one nucleus will decay.", ["random"])

mcq("S52-27", "P7.4", 1, "A Geiger counter near a source clicks at irregular times. What does this show?",
    [o("Decay is random.", True), o("The counter is faulty.", why="Irregular clicks are expected: decay is random."),
     o("The source is running out.", why="Irregular clicks are what random decay sounds like."), o("Background has stopped.", why="Background is always there. The clicks are irregular because decay is random.")],
    "The irregular clicks show that decay is random.", ["random", "Geiger-Müller tube"])

cols("S52-28", "P7.5", 1, "Which radiation fits each description? Choose one answer in each column.",
     [("Most ionising", [o("Alpha", True), o("Beta", why="Alpha is more ionising."), o("Gamma", why="Gamma is the least ionising.")]),
      ("Most penetrating", [o("Gamma", True), o("Alpha", why="Alpha is the least penetrating."), o("Beta", why="Gamma is more penetrating.")]),
      ("Has no mass", [o("Gamma", True), o("Alpha", why="Alpha has 2 protons and 2 neutrons."), o("Beta", why="A beta particle is an electron, which has mass.")])],
     "Alpha: most ionising. Gamma: most penetrating, no mass, no charge.", ["ionising", "penetrating"])

typed("S52-29", "P7.5", 1, "Which type of radiation is stopped by a sheet of paper?", "One word",
      ["alpha", "alpha particles", "alpha particle", "alpha radiation", "α", "alfa"], ["beta", "gamma", "beta particles", "gamma rays"],
      ["alpha", "Alpha particles", "α"], ["beta", "gamma", "x-rays"],
      "Alpha is stopped by paper (or a few cm of air).", ["alpha", "penetrating"],
      rw={"beta": "Beta passes through paper. A few mm of aluminium stops it.", "gamma": "Gamma passes through paper easily."})

typed("S52-30", "P7.5", 1, "Which type of radiation is a fast-moving electron?", "One word",
      ["beta", "beta particle", "beta particles", "β", "beta minus", "beta radiation", "beeta"], ["alpha", "gamma", "alpha particle", "gamma ray"],
      ["beta", "Beta particle", "β"], ["alpha", "gamma", "neutron"],
      "A beta particle is a fast electron emitted from the nucleus.", ["beta particle"],
      rw={"alpha": "Alpha is a helium nucleus.", "gamma": "Gamma is an electromagnetic wave."})

typed("S52-31", "P7.5", 1, "Which type of radiation needs thick lead or concrete to greatly reduce it?", "One word",
      ["gamma", "gamma rays", "gamma ray", "gamma radiation", "γ"], ["alpha", "beta", "alpha particles", "beta particles"],
      ["gamma", "Gamma rays", "gama", "γ"], ["alpha", "beta", "neutrons"],
      "Gamma is the most penetrating: thick lead or concrete reduces it.", ["gamma", "penetrating"],
      rw={"alpha": "Alpha is stopped by paper.", "beta": "Beta is stopped by a few mm of aluminium."})

mcq("S52-32", "P7.5", 1, "What is the charge of gamma radiation?",
    [o("0", True), o("+1", why="Gamma is an electromagnetic wave: no charge."), o("+2", why="+2 is alpha."), o("−1", why="−1 is beta.")],
    "Gamma is an electromagnetic wave, with no charge and no mass.", ["gamma"])

mcq("S52-33", "P7.5", 2, "Why is gamma the least ionising of the three radiations?",
    [o("It has no charge, so it rarely interacts.", True), o("It is the slowest of the three radiations.", why="Gamma travels at the speed of light."),
     o("It has the most mass of the three.", why="Gamma has no mass."), o("It is stopped by a sheet of paper.", why="That's alpha. Gamma is very penetrating.")],
    "Gamma has no charge, so it interacts with atoms rarely. That makes it weakly ionising and very penetrating.", ["gamma", "ionising"])

twotier("S52-34", "P7.5", 2, "A source's count rate falls to background when 3 mm of aluminium is put in front of it.",
        "Does the source emit gamma?",
        [o("No", True), o("Yes", why="Gamma would get through 3 mm of aluminium, so the count would stay above background.")],
        "Why?",
        [o("Gamma would get through 3 mm of aluminium.", True, sup="No"),
         o("Only alpha can be stopped by a metal.", why="Beta is stopped by aluminium too. The point is gamma would get through.", sup="No"),
         o("Aluminium absorbs all gamma rays.", why="Gamma passes through a few mm of aluminium.", sup="Yes"),
         o("Gamma rays are stopped by paper.", why="Paper stops alpha only.", sup="Yes")],
        "If the count falls to background with aluminium, there is no gamma: gamma would get through.", ["gamma", "penetrating"])

mcq("S52-35", "P7.5", 3, "Count rates near a source: no absorber 180, paper 95, 5 mm aluminium 95, 2 cm lead 20 counts per minute. Background is 20. What does the source emit?",
    [o("Alpha and gamma", True), o("Alpha and beta", why="Aluminium made no difference, so there's no beta."),
     o("Beta and gamma", why="Paper lowered the count, so there is alpha. Aluminium changed nothing, so no beta."), o("Alpha only", why="Lead lowered the count further, so there is gamma too.")],
    "Paper reduced it: alpha. Aluminium changed nothing: no beta. Lead reduced it to background: gamma.", ["penetrating", "alpha", "gamma"])

multi("S52-36", "P7.5", 2, "Which statements about alpha particles are true? Choose all that apply.",
      [o("They are helium nuclei", True), o("They are strongly ionising", True), o("They are stopped by paper", True),
       o("They have no charge", why="Alpha has a +2 charge."), o("They are electromagnetic waves", why="That's gamma."),
       o("They pass through lead", why="Even paper stops alpha.")],
      "Alpha: helium nucleus, +2, strongly ionising, stopped by paper.", ["alpha particle"])

cols("S52-37", "P7.5", 1, "What is the charge of each radiation? Choose one answer in each column.",
     [("Alpha", [o("+2", True), o("−1", why="−1 is beta."), o("0", why="0 is gamma.")]),
      ("Beta", [o("−1", True), o("+2", why="+2 is alpha."), o("0", why="0 is gamma.")]),
      ("Gamma", [o("0", True), o("+2", why="+2 is alpha."), o("−1", why="−1 is beta.")])],
     "Alpha +2, beta −1, gamma 0.", ["alpha", "beta", "gamma"])

spot("S52-38", "P7.5", 1, "A student describes gamma rays.",
     ["Gamma rays are electromagnetic waves.", "They have a charge of −1.", "They are weakly ionising and very penetrating."], 1,
     [o("They have no charge.", True), o("They have a charge of +2.", why="+2 is alpha. Gamma has no charge."),
      o("They have a charge of +1.", why="Gamma has no charge."), o("They have an electron's charge.", why="That's beta. Gamma has no charge.")],
     "Gamma rays are electromagnetic waves with no charge and no mass.", ["gamma"])

mcq("S52-39", "P7.6", 2, "In the penetration practical, why is the distance from source to detector kept the same?",
    [o("So only the absorber affects the count", True), o("So the source decays at the same rate", why="Nothing changes the decay rate. Distance affects the count."),
     o("So the background count becomes zero", why="Background is always there."), o("So the half-life stays the same", why="Half-life never changes.")],
    "Distance changes the count rate, so it is a control variable: keep it the same.", ["control variable"])

numeric("S52-40", "P7.6", 1, "With 2 cm of lead in place, the detector records {n} counts in {t} minutes. What is the count rate in counts per minute?", "counts per minute",
        [{"n": n, "t": t, "answer": n // t} for n, t in [(600, 5), (450, 3), (1000, 4), (84, 2), (330, 6)]],
        "Count rate = counts ÷ time.", ["count rate"], wrong_from=["n*t"])

spot("S52-41", "P7.6", 3, "A student interprets absorber results.",
     ["No absorber: 410 counts per minute", "Paper: 215 counts per minute", "5 mm aluminium: 20 counts per minute", "Background: 20 counts per minute", "So the source gives out alpha only."], 4,
     [o("So the source gives out alpha and beta.", True), o("So the source gives out beta and gamma.", why="Paper lowered the count, so there is alpha."),
      o("So the source gives out gamma only.", why="Paper and aluminium both lowered the count."), o("So the source gives out alpha and gamma.", why="Aluminium brought it to background, so no gamma, and it did reduce it, so beta.")],
     "Paper reduced it: alpha. Aluminium reduced it to background: beta, and no gamma.", ["penetrating", "alpha", "beta"])

mcq("S52-42", "P7.6", 1, "Why are sources kept in a lead-lined box when not in use?",
    [o("Lead absorbs radiation, so less escapes.", True), o("Lead stops the source from decaying.", why="Nothing stops decay. Lead absorbs the radiation."),
     o("Lead makes the source less radioactive.", why="Lead absorbs radiation; it doesn't change the source."), o("Lead keeps the source cool and dry.", why="Lead is used because it absorbs radiation.")],
    "Lead absorbs radiation (even most gamma), so storing sources in lead protects people.", ["safety", "absorb"])

mcq("S52-43", "P7.6", 1, "Which absorber shows whether a source emits gamma?",
    [o("Several cm of lead", True), o("A sheet of paper", why="Paper only stops alpha."), o("A few mm of aluminium", why="Aluminium stops beta; gamma gets through."), o("A layer of cloth", why="Cloth stops very little.")],
    "Only thick lead greatly reduces gamma, so it shows whether gamma is present.", ["gamma", "absorb"])

mcq("S52-44", "P7.6", 2, "Why is the count measured several times for each absorber?",
    [o("Counts vary, so a mean is more reliable.", True), o("The source gets much weaker each time.", why="It hardly changes in a lesson. Repeats average out randomness."),
     o("The detector needs time to warm up.", why="Repeats are for averaging random counts."), o("Repeats make the background zero.", why="Background is always there.")],
    "Decay is random, so repeated counts vary. A mean of several is more reliable.", ["random", "repeatable"])

# =====================================================================
# S54 Detection and background radiation
# =====================================================================
numeric("S54-21", "P7.10", 3, "Near a source, a detector records {N} counts in {t} minutes. The background count rate is {B} counts per minute. What is the corrected count rate?", "counts per minute",
        [{"N": n, "t": t, "B": b, "answer": n / t - b} for n, t, b in [(1500, 5, 20), (960, 4, 15), (2400, 10, 25), (630, 3, 30)]],
        "First find the count rate: counts ÷ time. Then take away background.", ["count rate", "background radiation"], wrong_from=["N/t", "(N-B)/t"])

mcq("S54-22", "P7.9", 2, "How does a Geiger-Müller tube detect radiation?",
    [o("It counts particles that ionise its gas.", True), o("It measures the heat given off by the source.", why="It counts ionising particles, not heat."),
     o("It records the light given off by the source.", why="It counts ionising radiation that enters the tube."), o("It counts the atoms left in the source.", why="It counts radiation that reaches it.")],
    "Radiation entering the tube ionises the gas, making a pulse that the counter records.", ["Geiger-Müller tube", "ionising"])

typed("S54-23", "P7.9", 2, "What does a Geiger-Müller tube and counter measure?", "Two words",
      ["count rate", "counts", "count", "counts per second", "counts per minute", "the count rate", "number of counts"], ["activity", "half life", "dose"],
      ["count rate", "Count rate", "counts per minute", "cont rate"], ["activity", "half-life", "dose", "energy"],
      "A Geiger-Müller tube and counter measure the count rate: the radiation that reaches the tube each second or minute.", ["count rate", "Geiger-Müller tube"],
      rw={"activity": "Activity is decays per second in the source. The tube only counts what reaches it: the count rate.", "half life": "Half-life is worked out from count rates over time.", "dose": "A film badge records dose. The tube gives a count rate."})

mcq("S54-24", "P7.10", 1, "Which source of background radiation comes from space?",
    [o("Cosmic rays", True), o("Radon gas", why="Radon comes from rocks."), o("Medical X-rays", why="X-rays are made in hospitals."), o("Nuclear waste", why="Waste comes from power stations and hospitals.")],
    "Cosmic rays come from space: from the Sun and beyond.", ["cosmic rays", "background radiation"])

cols("S54-25", "P7.10", 1, "Where does each source of background radiation come from? Choose one answer in each column.",
     [("Radon", [o("Rocks and soil", True), o("Space", why="Radon gas seeps out of rocks."), o("Hospitals", why="Radon is natural, from rocks.")]),
      ("Cosmic rays", [o("Space", True), o("Rocks and soil", why="Cosmic rays come from space."), o("Hospitals", why="Cosmic rays come from space.")]),
      ("Medical X-rays", [o("Hospitals", True), o("Rocks and soil", why="X-rays are made by machines in hospitals."), o("Space", why="Medical X-rays are man-made.")])],
     "Radon: rocks and soil. Cosmic rays: space. Medical X-rays: hospitals (man-made).", ["background radiation"])

twotier("S54-26", "P7.10", 2, "Two students measure background, one in Scotland on granite and one in London.",
        "Will background radiation be the same in both places?",
        [o("No", True), o("Yes", why="It depends on the local rocks and height above sea level.")],
        "Why?",
        [o("It depends on the local rocks.", True, sup="No"),
         o("It varies because decay is random.", why="Randomness makes readings vary in one place. The average differs between places because of rocks.", sup="No"),
         o("Cosmic rays reach every place equally.", why="Cosmic rays are only part of it. Rocks (radon) vary a lot.", sup="Yes"),
         o("Background comes only from the Sun.", why="Most comes from rocks, radon, food and buildings.", sup="Yes")],
        "Background varies from place to place: more where rocks like granite give off radon, and higher up.", ["background radiation", "radon"])

spot("S54-27", "P7.10", 1, "A student writes about background radiation.",
     ["Background radiation comes from natural and man-made sources.", "Most of it comes from nuclear power stations.", "It is present everywhere, all the time."], 1,
     [o("Most of it comes from natural sources.", True), o("Most of it comes from X-ray machines.", why="Medical uses are a small part. Most is natural."),
      o("Most of it comes from mobile phones.", why="Mobile phones don't give out ionising radiation."), o("Most of it comes from the Moon.", why="Most comes from natural sources on Earth, especially radon.")],
     "Most background radiation is natural, mainly radon from rocks. Nuclear power adds very little.", ["background radiation"])

typed("S54-28", "P7.10", 1, "Name ONE natural source of background radiation.", "One or two words",
      ["radon", "radon gas", "cosmic rays", "cosmic radiation", "rocks", "soil", "food", "food and drink", "the ground", "granite", "building materials", "buildings",
       "our bodies", "space", "the sun", "rocks and soil", "drink", "water", "carbon 14", "potassium 40"],
      ["mobile phones", "wifi", "microwaves", "medical x rays", "x rays", "nuclear power", "nuclear power stations"],
      ["radon", "Cosmic rays", "rocks", "food and drink"], ["mobile phones", "wifi", "X-rays", "nuclear power"],
      "Natural background: radon from rocks, cosmic rays, food and drink, buildings.", ["background radiation"],
      rw={"x rays": "Medical X-rays are man-made.", "medical x rays": "Medical X-rays are man-made.", "nuclear power": "Nuclear power is man-made.",
          "nuclear power stations": "Nuclear power is man-made.", "mobile phones": "Mobile phones don't give out ionising radiation.", "wifi": "Wi-Fi doesn't give out ionising radiation.", "microwaves": "Microwaves aren't ionising."})

mcq("S54-29", "P7.10", 3, "Background is 25 counts per minute. Near a source the reading is 27 counts per minute. What can you conclude?",
    [o("Very little from the source reaches it.", True), o("The source gives out 27 counts per minute.", why="Take off background: only about 2 counts per minute are from the source."),
     o("The source is more active than background.", why="The reading is almost all background."), o("The detector is not working.", why="A reading near background is normal when little radiation reaches the tube.")],
    "Corrected count = 27 − 25 = 2 counts per minute: almost nothing from the source reaches the tube.", ["background radiation", "count rate"])

mcq("S54-30", "P7.9", 1, "Which detector gives a reading straight away?",
    [o("A Geiger-Müller counter", True), o("Photographic film", why="Film must be developed first."),
     o("A worker's film badge", why="A film badge is developed later to show the total dose."), o("A sheet of aluminium foil", why="Foil absorbs radiation but doesn't detect it.")],
    "A Geiger-Müller tube and counter give a count rate straight away. Film must be developed.", ["Geiger-Müller tube", "photographic film"])

mcq("S54-31", "P7.9", 2, "In a film badge, why is the film kept inside a light-proof wrapper?",
    [o("So only ionising radiation darkens it", True), o("So radiation cannot reach the film", why="Ionising radiation passes through the wrapper. Light can't."),
     o("So the film does not get wet", why="The wrapper keeps out light, so only radiation darkens the film."), o("So the film lasts for many years", why="Badges are developed regularly. The wrapper keeps out light.")],
    "Light would darken the film too. The wrapper keeps light out, so only ionising radiation darkens it.", ["photographic film"])
