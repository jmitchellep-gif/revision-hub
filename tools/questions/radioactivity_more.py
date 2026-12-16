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
