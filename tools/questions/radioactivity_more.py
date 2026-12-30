# Radioactivity: extra questions so every star has 50+ versions (John, 16 Dec: banks also feed end-of-topic tests).
# Run by build_radioactivity.py after radioactivity_rest.py (shares its helpers).

# =====================================================================
# S59 Fusion
# =====================================================================
cols("S59-21", "P7.23", 1, "What does each process start with? Choose one answer in each column.",
     [("Fission starts with", [o("One large nucleus", True), o("Two small nuclei", why="Fission splits one large nucleus."), o("One small nucleus", why="Fission splits a large nucleus, like uranium-235.")]),
      ("Fusion starts with", [o("Two small nuclei", True), o("One large nucleus", why="Fusion joins small nuclei together."), o("One small nucleus", why="Fusion needs two nuclei to join.")])],
     "Fission splits one large nucleus. Fusion joins two small nuclei.", ["fission", "fusion"])

mcq("S59-22", "P7.23", 1, "A nucleus with 12 nucleons joins one with 4 nucleons to make a nucleus with 16 nucleons. Which process is this?",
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
     ["Fission splits a large nucleus into two smaller nuclei.", "Fusion joins two small nuclei to make a larger nucleus.", "Fission supplies most of the Sun's energy.", "Both processes release energy."], 2,
     [o("Fusion supplies most of the Sun's energy.", True), o("Combustion supplies most of the Sun's energy.", why="Combustion is chemical. The Sun is powered by fusion."),
      o("Fission in the core supplies most of the Sun's energy.", why="The Sun's core is where fusion happens. Fission is not what powers it."), o("Radioactive decay supplies most of the Sun's energy.", why="Radioactive decay is not what powers the Sun. Fusion is.")],
     "Stars, including the Sun, are powered by fusion. Fission is used in nuclear power stations.", ["fusion", "fission"])

typed("S59-25", "P7.23", 1, "Which nuclear process do today's nuclear power stations use?", "One word",
      ["fission", "nuclear fission"], ["fusion", "nuclear fusion"],
      ["fission", "Nuclear fission", "fisson"], ["fusion", "decay", "burning"],
      "Today's nuclear power stations use fission of heavy nuclei such as uranium-235. Fusion power is still being developed.", ["fission"],
      rw={"fusion": "Fusion power stations are still being developed. Today's use fission.", "nuclear fusion": "Fusion power stations are still being developed. Today's use fission."})

mcq("S59-26", "P7.23", 2, "Which nuclei are used as fuel in fusion experiments on Earth?",
    [o("Isotopes of hydrogen", True), o("Isotopes of uranium", why="Uranium is fission fuel. Fusion joins light nuclei."),
     o("Isotopes of carbon", why="Carbon can fuse in massive stars, but fusion experiments on Earth use isotopes of hydrogen."), o("Isotopes of iron", why="Fusion uses light nuclei such as hydrogen.")],
    "Fusion joins light nuclei, mainly isotopes of hydrogen. Fission uses heavy nuclei such as uranium-235.", ["fusion"])

multi("S59-27", "P7.23", 2, "Which statements are true for **both** fission and fusion? Choose all that apply.",
      [o("Energy is released", True), o("Nuclei change into different nuclei", True),
       o("A large nucleus splits in two", why="Only fission splits a nucleus."), o("Small nuclei join together", why="Only fusion joins nuclei."),
       o("It powers the Sun", why="Only fusion powers the Sun.")],
      "Both release energy and change nuclei into other nuclei. Fission splits; fusion joins.", ["fission", "fusion"])

mcq("S59-28", "P7.24", 1, "Which element is made when a hydrogen-2 nucleus and a hydrogen-3 nucleus fuse?",
    [o("Helium", True), o("Uranium", why="Uranium is a very heavy nucleus. These hydrogen nuclei have one proton each, so they make helium."),
     o("Oxygen", why="The hydrogen nuclei have one proton each, so the new nucleus has 2 protons: helium."), o("Iron", why="The hydrogen nuclei have one proton each, so the new nucleus has 2 protons: helium.")],
    "The hydrogen nuclei have one proton each. They make a helium-4 nucleus, with two protons, and release a neutron.", ["fusion", "helium"])

FUSE = [(2, 2, 1, "H", " + [[1|0|n]]", 3), (2, 3, 1, "H", " + [[1|0|n]]", 4), (1, 2, 1, "H", " + γ", 3), (2, 3, 2, "He", " + [[1|1|H]]", 4)]
numeric("S59-29", "P7.24", 2, "Complete the fusion equation: [[{a}|1|H]] + [[{b}|{zb}|{Xb}]] → [[?|2|He]]{rest}. What is the missing mass number?", "",
        [{"a": a, "b": b, "zb": zb, "Xb": xb, "rest": r, "answer": ans} for a, b, zb, xb, r, ans in FUSE],
        "Mass numbers balance: add the two mass numbers on the left, then take off anything else on the right.", ["fusion", "nuclear equation"], wrong_from=["a+b"])
work("S59-29", "Mass numbers balance: add the two mass numbers on the left, then take off anything else on the right ({xr} has mass number {xm}).\n"
     "{a} + {b} = ? + {xm}\n? = {xab} − {xm}\n? = {xA}",
     lambda v: {"xm": v["a"] + v["b"] - v["answer"], "xab": v["a"] + v["b"],
                "xr": {" + [[1|0|n]]": "a neutron", " + γ": "a gamma ray", " + [[1|1|H]]": "a proton"}[v["rest"]]})

cols("S59-30", "P7.24", 2, "Two small nuclei fuse. Choose one answer in each column.",
     [("The new nucleus is", [o("Larger", True), o("Smaller", why="Fusion joins nuclei, so the new one is larger."), o("The same size", why="Two nuclei join into one larger nucleus.")]),
      ("Total mass after", [o("Slightly less", True), o("Slightly more", why="A little mass is lost and released as energy."), o("Exactly the same", why="A little mass is lost as energy is released.")])],
     "Fusion makes a larger nucleus. All the products together have slightly less mass than the nuclei that joined. That mass difference is released as energy.", ["fusion", "mass"])

mcq("S59-31", "P7.24", 2, "In fusion, a little mass seems to go missing. What happens to it?",
    [o("It is released as energy.", True), o("It escapes as electrons.", why="No electrons are given out. The mass is released as energy."),
     o("It is destroyed and gone.", why="It isn't simply gone: it is released as energy."), o("It is stored in the nucleus.", why="The new nucleus has less mass. The difference is released as energy.")],
    "The mass lost in fusion is released as energy.", ["fusion", "mass", "energy"])

spot("S59-32", "P7.24", 2, "A student describes fusion in the Sun.",
     ["Hydrogen nuclei fuse in the Sun's core.", "Overall, four hydrogen nuclei make one helium-4 nucleus and some other particles.", "The products have more total mass than the hydrogen nuclei they came from.", "So energy is released."], 2,
     [o("The products have slightly less total mass than the hydrogen nuclei.", True), o("The products have the same total mass as the hydrogen nuclei.", why="A little mass is lost as energy is released."),
      o("The products have twice the total mass of the hydrogen nuclei.", why="Fusion loses a little mass; it doesn't double it."), o("The products have no mass at all, as it all becomes energy.", why="Only a tiny fraction of the mass is released as energy.")],
     "In fusion the products have slightly less total mass than the nuclei that joined. The lost mass is released as energy.", ["fusion", "mass"])

twotier("S59-33", "P7.24", 2, "A hydrogen-2 nucleus and a hydrogen-3 nucleus fuse to make a new nucleus.",
        "Is the new nucleus a different element?",
        [o("Yes", True), o("No", why="The new nucleus has 2 protons, so it is helium.")],
        "Why?",
        [o("It has a different number of protons.", True, sup="Yes"),
         o("It is larger, so it must be a new element.", why="Size doesn't decide the element. The number of protons does.", sup="Yes"),
         o("Its proton number is the same as hydrogen's.", why="1 + 1 = 2 protons, which is helium.", sup="No"),
         o("Fusion only changes the number of neutrons.", why="The protons add together too.", sup="No")],
        "The element depends on the number of protons. Hydrogen-2 and hydrogen-3 have 1 proton each, so the new nucleus has 2 protons: helium-4 (a neutron is also released).", ["fusion", "atomic number"])

twotier("S59-34", "P7.25", 2, "The Sun has shone for about 4.6 billion years.",
        "Will the Sun keep shining in the same way forever?",
        [o("No", True), o("Yes", why="Its hydrogen fuel for fusion will eventually run low.")],
        "Why?",
        [o("The fuel in the core will slowly run low.", True, sup="No"),
         o("It burns oxygen, and the oxygen will run out.", why="The Sun doesn't burn chemically. It is powered by fusion, and the hydrogen in its core will run low.", sup="No"),
         o("Fusion makes new hydrogen as it goes.", why="Fusion uses hydrogen up, making helium.", sup="Yes"),
         o("Its gravity keeps making fresh hydrogen fuel.", why="Gravity doesn't make hydrogen. Fusion uses hydrogen up, making helium.", sup="Yes")],
        "Stars are powered by fusion of hydrogen. When the hydrogen in the core runs low, the star changes.", ["fusion", "star"])

mcq("S59-35", "P7.26", 2, "Why can fusion happen in the core of the Sun?",
    [o("The core is extremely hot and dense.", True), o("The core is made of uranium.", why="The Sun's core is mostly hydrogen and helium."),
     o("The core's heat removes the nuclei's charge.", why="Nuclei stay positive. The heat lets them move fast enough to get close."), o("The core's pressure makes nuclei attract.", why="Nuclei always repel electrically. Pressure packs them close, so they collide often.")],
    "The core's very high temperature and pressure let nuclei get close enough to fuse.", ["fusion", "temperature", "pressure"])

spot("S59-36", "P7.25", 1, "A student explains where the Sun's energy comes from.",
     ["The Sun gives out a huge amount of energy.", "This energy comes from hydrogen reacting chemically with oxygen.", "Hydrogen nuclei join to form helium."], 1,
     [o("This energy comes from nuclear fusion.", True), o("This energy comes from splitting uranium.", why="That is fission. The Sun joins light nuclei: fusion."),
      o("This energy comes from hydrogen reacting with carbon.", why="That is still a chemical reaction. The Sun's energy is nuclear: fusion."), o("This energy comes from radioactive decay.", why="The Sun is powered by fusion.")],
     "The Sun's energy comes from nuclear fusion of hydrogen into helium, not from a chemical reaction.", ["fusion", "star"])

cols("S59-37", "P7.25", 2, "What releases the energy in each of these? Choose one answer in each column.",
     [("The Sun", [o("Fusion", True), o("Fission", why="The Sun joins hydrogen nuclei: fusion. Fission is used in today's power stations."), o("Combustion", why="Combustion is chemical. The Sun is powered by fusion.")]),
      ("Today's nuclear power stations", [o("Fission", True), o("Fusion", why="Fusion power is still being developed. Today's power stations split uranium-235: fission."), o("Combustion", why="Uranium isn't burned. Its nuclei split: fission.")])],
     "Stars, including the Sun, are powered by fusion of hydrogen into helium. Today's nuclear power stations use fission of heavy nuclei such as uranium-235.", ["fusion", "fission", "star"])

mcq("S59-38", "P7.25", 2, "Sunlight reaches the Earth. Where did its energy first come from?",
    [o("Nuclei fusing in the Sun's core", True), o("Hydrogen burning at the Sun's surface", why="Nothing burns. The energy comes from fusion in the core."),
     o("Uranium splitting inside the Sun", why="The Sun is powered by fusion, not fission."), o("Heat left over from when it formed", why="That couldn't last billions of years. The energy comes from fusion in the core.")],
    "The Sun's energy comes from nuclear fusion in its core.", ["fusion", "star"])

cols("S59-39", "P7.26", 1, "What conditions are found in the Sun's core, where fusion happens? Choose one answer in each column.",
     [("Temperature", [o("Millions of °C", True), o("Thousands of °C", why="That is about the temperature of the Sun's surface. Nuclei still move too slowly: fusion needs millions of °C."),
                       o("Hundreds of °C", why="Nuclei would move far too slowly to overcome their repulsion.")]),
      ("Pressure", [o("Much higher than on Earth", True), o("About the same as on Earth", why="The core is squeezed by the weight of the Sun above it, so its pressure is enormous."),
                    o("Lower than on Earth", why="The core is squeezed by the weight of the Sun above it, so its pressure is enormous.")])],
     "The Sun's core has a temperature of millions of °C and an extremely high pressure.", ["fusion", "temperature", "pressure"])

twotier("S59-40", "P7.26", 2, "A balloon is filled with hydrogen gas at room temperature.",
        "Do the hydrogen nuclei fuse?",
        [o("No", True), o("Yes", why="At room temperature nuclei move far too slowly to get close.")],
        "Why?",
        [o("They move too slowly to overcome their repulsion.", True, sup="No"),
         o("Hydrogen nuclei have no charge, so can't join.", why="They are positive. That's why they repel.", sup="No"),
         o("Nuclei fuse whenever they meet each other.", why="Positive nuclei repel. At room temperature they are extremely unlikely to get close enough to fuse.", sup="Yes"),
         o("Hydrogen is the fuel used for fusion.", why="It is, but only at very high temperature and pressure.", sup="Yes")],
        "At low temperature nuclei move slowly, so electrostatic repulsion keeps them apart.", ["fusion", "electrostatic repulsion"])

mcq("S59-41", "P7.26", 1, "Why do two nuclei repel each other?",
    [o("Both are positively charged.", True), o("Both of them contain neutrons.", why="Neutrons have no charge, so they don't cause repulsion. The protons make both nuclei positive."),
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

mcq("S59-44", "P7.26", 3, "Nuclei with fewer protons are easier to bring close together. Why?",
    [o("They repel each other less.", True), o("They attract each other more.", why="Nuclei repel electrically. Fewer protons mean less positive charge, so less repulsion."),
     o("They move more slowly.", why="Slower nuclei are less likely to fuse."), o("They have more neutrons.", why="It's the charge (protons) that causes the repulsion.")],
    "Fewer protons means a smaller positive charge, so less electrostatic repulsion to overcome.", ["electrostatic repulsion", "fusion"])

multi("S59-45", "P7.26", 2, "Which of these help nuclei to fuse? Choose all that apply.",
      [o("Heating the fuel to millions of °C", True), o("Squeezing the fuel to a high pressure", True),
       o("Slowing the nuclei so they stay close together", why="Slow nuclei are pushed apart by their repulsion. Fusion needs nuclei moving very fast."),
       o("Lowering the density of the fuel", why="Lower density means fewer collisions. High pressure, packing the nuclei close, helps."),
       o("Swapping the fuel for uranium-235", why="Uranium-235 is fission fuel. Fusion joins light nuclei such as hydrogen.")],
      "High temperature (fast nuclei) and high pressure (nuclei close together) both help fusion.", ["fusion", "temperature", "pressure"])

mcq("S59-46", "P7.23", 2, "Uranium-235 splits into barium and krypton. Hydrogen-2 and hydrogen-3 fuse into helium-4 and a neutron. Which is made **only** in the fission?",
    [o("Barium and krypton nuclei", True), o("Fast-moving product nuclei", why="The products of both reactions fly apart fast, carrying kinetic energy."),
     o("Larger, heavier nuclei", why="The fusion makes a larger nucleus. The fission splits a nucleus into smaller ones."), o("Helium-4 nuclei", why="Helium-4 is made in the fusion reaction shown.")],
    "The fission splits uranium-235 into radioactive barium and krypton nuclei. The fusion joins hydrogen-2 and hydrogen-3 to make helium-4. Both release energy.", ["fusion", "fission"])

cols("S59-47", "P7.23", 1, "What fuel does each process use? Choose one answer in each column.",
     [("Fission in power stations", [o("Uranium", True), o("Hydrogen", why="Hydrogen is fusion fuel."), o("Helium", why="Helium is a product of fusion.")]),
      ("Fusion in the Sun", [o("Hydrogen", True), o("Uranium", why="Uranium is fission fuel."), o("Helium", why="Helium is the main product of hydrogen fusion in the Sun.")])],
     "Fission in power stations splits uranium-235. Fusion in the Sun joins hydrogen nuclei.", ["fission", "fusion"])

# =====================================================================
# S56 Uses and dangers
# =====================================================================
# Smoke alarms are never examined (John, 29 Dec): these replace S56-21 and S56-22.
mcq("S56-90", "P7.14", 2, "In radiotherapy, a beam of gamma rays is aimed very carefully at a tumour. Why?",
    [o("Gamma also damages healthy cells it passes through.", True),
     o("Gamma only kills a tumour if it hits its centre.", why="Gamma damages any cells it passes through. Careful aiming keeps the dose to healthy cells low."),
     o("Gamma makes the cells it misses radioactive.", why="Irradiation never makes cells radioactive. The risk is damage to healthy cells."),
     o("Gamma is stopped by the skin if it is aimed badly.", why="Gamma is very penetrating, so skin does not stop it. It must be aimed because it damages healthy cells too.")],
    "Gamma kills cancer cells, but it also damages healthy cells in its path, so the beam is aimed to give the tumour the highest dose while keeping the dose to healthy cells as low as possible.", ["radiotherapy", "gamma"])

mcq("S56-51", "P7.14", 2, "Technetium-99m is a gamma tracer with a half-life of 6 hours. It is injected into a patient at 09:00. What fraction of its activity is left at 21:00?",
    [o("A quarter", True), o("A half", why="12 hours is two half-lives, not one: halve, then halve again."),
     o("An eighth", why="An eighth is left after three half-lives, 18 hours. From 09:00 to 21:00 is 12 hours, two half-lives."),
     o("None of it", why="Each half-life halves what is left, so some is always left. After two half-lives a quarter remains.")],
    "From 09:00 to 21:00 is 12 hours, which is 2 half-lives of 6 hours. 1 → 1/2 → 1/4, so a quarter of the activity is left.", ["tracer", "half-life"])

typed("S56-25", "P7.14", 1, "Which isotope is used to date things that were once alive?", "Name and mass number",
      ["carbon 14", "c 14", "carbon14", "c14", "radiocarbon", "14c", "carbon 14 isotope", "carbon fourteen", "c 14 isotope", "c14 isotope", "carbon14 isotope", "radiocarbon 14"], ["carbon 12", "c 12", "carbon 13", "uranium 238", "carbon", "c", "carbon dioxide"],
      ["carbon-14", "C-14", "Carbon 14", "carbon14", "carbon-14 isotope", "carbon fourteen", "C-14 isotope"], ["carbon-12", "uranium-238", "carbon", "carbon dioxide"],
      "Carbon dating uses carbon-14, which living things take in until they die.", ["carbon dating"],
      rw={"carbon 12": "Carbon-12 is stable, so it doesn't decay. Carbon-14 is used.", "c 12": "Carbon-12 is stable, so it doesn't decay. Carbon-14 is used.",
          "carbon": "Give the mass number too: which isotope of carbon?", "c": "Give the mass number too: which isotope of carbon?",
          "carbon dioxide": "Carbon dioxide is a compound. Name the isotope: carbon and its mass number."}, model="carbon-14")

CDATE = [("half", 5730), ("a quarter", 11460), ("an eighth", 17190), ("a sixteenth", 22920)]
numeric("S56-26", "P7.14", 2, "The carbon-14 activity per gram of carbon in an ancient bone is {frac} of that in living bone. The half-life of carbon-14 is 5730 years. How old is the bone?", "years",
        [{"frac": f, "answer": a} for f, a in CDATE],
        "Count the half-lives: half is 1, a quarter is 2, an eighth is 3, a sixteenth is 4. Age = number of half-lives × 5730 years.", ["carbon dating", "half-life"])
work("S56-26", "Count the half-lives: half is 1, a quarter is 2, an eighth is 3, a sixteenth is 4. Here {frac} is {xn}.\n"
     "age = {xn} × 5730\nage = {xA} years", lambda v: {"xn": v["answer"] // 5730})

mcq("S56-27", "P7.14", 2, "Why can carbon dating only date things that were once alive?",
    [o("They stop taking in carbon-14 at death.", True), o("Carbon-14 only starts to decay at death.", why="Carbon-14 decays all the time. While alive, new carbon-14 replaces it; after death none is taken in."),
     o("Rocks contain no radioactive isotopes.", why="Many rocks are radioactive, but they never took in carbon-14 from the air."), o("Carbon-14 decays faster in rocks.", why="Decay rate doesn't depend on surroundings.")],
    "Living things take in carbon-14 until they die. After death it decays, so its activity tells us when they died.", ["carbon dating"])

# Uses that mark schemes credit (John, 29 Dec): the paper thickness gauge is kept once (S56-03); these replace
# S56-05, S56-23, S56-24 and S56-28, which leaned on it although it is not named in the spec or any paper.
mcq("S56-85", "P7.14", 2, "Iodine-131 is used as a medical tracer. It gives out beta particles and gamma rays. Which radiation does the detector outside the body pick up?",
    [o("Only the gamma, which escapes from the body", True),
     o("Mainly the beta, as it is more ionising", why="Beta is absorbed inside the body, so little of it gets out. Gamma passes out of the body to the detector."),
     o("Both, because both pass easily through the body", why="Beta is absorbed by a few millimetres of tissue. Only the gamma gets out to the detector."),
     o("Neither: the detector senses the iodine itself", why="The detector counts radiation. Gamma rays from the iodine pass out of the body and reach it.")],
    "Gamma is the most penetrating, so it passes out of the body to the detector. Beta is absorbed inside the body.", ["tracer", "gamma"])

cols("S56-86", "P7.14", 3, "A hospital uses two gamma sources: a sealed source outside the body for radiotherapy, and a tracer injected into a patient. Which half-life suits each? Choose one answer in each column.",
     [("Radiotherapy source outside the body", HL(2, ["It would decay within minutes, so it could not be used for a whole course of treatment.",
                                                      "Its activity would fall noticeably during each day, so the doses would keep changing.", ""])),
      ("Tracer injected into the patient", HL(1, ["It would decay before the scan could be done.", "",
                                                  "The patient would keep getting a dose for years after the scan."]))],
     "A source outside the body can be shielded and stored, so a long half-life keeps its activity steady for years. Inside the body, a tracer needs to last only for the scan, so a half-life of a few hours is best.",
     ["half-life", "radiotherapy", "tracer"])

twotier("S56-87", "P7.14", 2, "Strawberries are packed in a sealed wooden box. The box is then irradiated with gamma rays.",
        "What happens to the strawberries?",
        [o("They keep fresh for longer", True),
         o("They go off just as quickly", why="Gamma rays pass through the wood and kill the bacteria that make fruit go off."),
         o("They become radioactive", why="Being irradiated never makes the fruit radioactive.")],
        "Why?",
        [o("The gamma rays pass through the box and kill bacteria.", True, sup="They keep fresh for longer"),
         o("The gamma rays stay in the fruit and keep it cold.", why="Gamma rays don't stay in the fruit or cool it. They kill the bacteria as they pass through.", sup="They keep fresh for longer"),
         o("The wooden box stops the gamma rays.", why="Gamma is very penetrating: a wooden box hardly absorbs it.", sup="They go off just as quickly"),
         o("The fruit takes in radioactive material from the source.", why="The source never touches the fruit, so nothing radioactive gets onto it. That would be contamination.", sup="They become radioactive")],
        "Gamma rays pass through the box and kill the bacteria, so the fruit lasts longer. Being irradiated never makes it radioactive.",
        ["irradiation", "sterilising"])

mcq("S56-88", "P7.14", 1, "Which of these is a use of radioactivity in medicine?",
    [o("Killing cancer cells with gamma rays", True),
     o("Taking X-ray photographs of bones", why="X-rays are made by an X-ray tube, not by radioactive decay."),
     o("Warming injured muscles with infrared", why="An infrared heater has nothing radioactive in it."),
     o("Looking inside the body with ultrasound", why="Ultrasound is a sound wave, not radiation from a nucleus.")],
    "Radioactive sources are used in medicine as tracers, to sterilise equipment and to kill cancer cells (radiotherapy).", ["radiotherapy", "uses of radioactivity"])

mcq("S56-29", "P7.14", 3, "In radiotherapy, gamma beams come from several directions and meet at the tumour. Why?",
    [o("The tumour gets the highest dose.", True), o("Gamma from one side can't reach it.", why="Gamma reaches it easily. Several beams spread the dose to healthy tissue."),
     o("The beams cancel out in healthy tissue.", why="They don't cancel. Each beam alone gives healthy tissue only a low dose."), o("Together the beams penetrate further.", why="Each beam penetrates the same on its own. The point is that only the tumour gets every beam.")],
    "Only the tumour gets all the beams, so it gets a high dose. Healthy tissue on each path gets only a small dose.", ["radiotherapy", "gamma"])

twotier("S56-30", "P7.14", 2, "A hospital sterilises surgical instruments that are sealed in plastic bags.",
        "Should it use an alpha source?",
        [o("No", True), o("Yes", why="Alpha can't get through the plastic. Gamma is used.")],
        "Why?",
        [o("Alpha can't pass through the plastic bags.", True, sup="No"),
         o("Alpha would make the instruments radioactive.", why="Irradiation doesn't make things radioactive. Alpha just can't get through.", sup="No"),
         o("Alpha kills bacteria best because it ionises most.", why="Strong ionising is no use here: the plastic stops alpha before it reaches the bacteria.", sup="Yes"),
         o("Alpha can reach the bacteria through thin plastic.", why="Even a sheet of paper stops alpha, so the plastic bag stops it.", sup="Yes")],
        "Gamma is used: it passes through the packaging and kills bacteria on the instruments inside.", ["sterilising", "gamma"])

typed("S56-31", "P7.14", 1, "In radiotherapy, what is the radiation used to kill?", "One or two words",
      ["cancer cells", "cancer", "tumour", "tumour cells", "tumor", "tumor cells", "tumours", "tumors", "cancerous cells", "cancer cell", "malignant cells", "malignant cell", "malignant tumour", "malignant tumor", "cancerous tumour", "cancerous tumours", "cancerous tumor"], ["bacteria", "healthy cells", "germs"],
      ["cancer cells", "Tumour", "the cancer", "cancr cells"], ["bacteria", "healthy cells", "germs"],
      "Radiotherapy uses ionising radiation to kill cancer cells.", ["radiotherapy"],
      rw={"bacteria": "Killing bacteria is sterilising. Radiotherapy kills cancer cells.", "germs": "Killing bacteria is sterilising. Radiotherapy kills cancer cells."})

mcq("S56-32", "P7.14", 1, "Fruit is irradiated with gamma rays. What does this do?",
    [o("It kills bacteria, so it keeps for longer.", True), o("It makes it radioactive, so it keeps for longer.", why="Irradiated food does not become radioactive. The gamma kills bacteria."),
     o("It cooks the fruit, so it keeps for longer.", why="The dose kills bacteria without cooking the food."), o("It keeps bacteria out later, so it keeps for longer.", why="Gamma kills the bacteria already there. It gives no protection afterwards.")],
    "Gamma kills bacteria in food, so it lasts longer. The food does not become radioactive.", ["irradiation", "gamma"])

mcq("S56-33", "P7.15", 1, "Which of these is an example of contamination?",
    [o("Breathing in radioactive dust", True), o("Having an X-ray at the dentist", why="The source is outside you: that's irradiation."),
     o("Standing near a gamma source", why="The source is outside you: that's irradiation."), o("Flying high in an aeroplane", why="Cosmic rays come from outside: that's irradiation.")],
    "Contamination: radioactive material gets on or into you. Irradiation: you are exposed to radiation from outside.", ["contamination", "irradiation"])

mcq("S56-34", "P7.15", 1, "Which of these is an example of irradiation without contamination?",
    [o("Having radiotherapy from a gamma beam", True), o("Having a radioactive tracer injected", why="The tracer is now inside you: that's contamination."),
     o("Breathing in radon gas at home", why="The radon is now inside you: that's contamination."), o("Eating fish that contains radioactive material", why="The radioactive material is now inside you: that's contamination.")],
    "Irradiation: radiation reaches you from a source outside your body. You don't become radioactive.", ["irradiation", "contamination"])

twotier("S56-35", "P7.15", 2, "A worker gets radioactive dust on their hands, then leaves the lab.",
        "Does their exposure stop when they leave?",
        [o("No", True), o("Yes", why="The dust is on them, so it goes with them.")],
        "Why?",
        [o("The source is on them, so exposure continues.", True, sup="No"),
         o("Radiation absorbed by the hands keeps coming out.", why="Absorbed radiation doesn't come back out. The dust is on their hands, so it goes with them.", sup="No"),
         o("Moving away from a source always ends the risk.", why="Not when the source is on you: that's contamination.", sup="Yes"),
         o("The dust stops giving out radiation once it is away from the source.", why="The dust itself contains radioactive nuclei, so it keeps giving out radiation.", sup="Yes")],
        "This is contamination: the source is on the worker, so they are exposed until it is washed off or decays.", ["contamination"])

typed("S56-36", "P7.15", 1, "What word means being exposed to radiation from a source outside the body?", "One word",
      ["irradiation", "irradiated", "being irradiated", "irradiate"], ["contamination", "contaminated"],
      ["irradiation", "Irradiation", "irradiated", "iradiation"], ["contamination", "ionisation", "decay"],
      "Irradiation: exposure to radiation from outside. Contamination: radioactive material gets on or into you.", ["irradiation", "contamination"],
      rw={"contamination": "Contamination is when the radioactive material gets on or into you.", "contaminated": "Contamination is when the radioactive material gets on or into you."})

spot("S56-37", "P7.15", 2, "A student describes a medical tracer.",
     ["A patient swallows a tracer.", "The tracer is now inside the body.", "This is irradiation only, not contamination.", "The patient is exposed until the tracer decays or leaves the body."], 2,
     [o("This is contamination, as radioactive material is inside the body.", True), o("This is fission, as nuclei inside the body split.", why="Nothing is splitting. The radioactive material is inside the body: contamination."),
      o("This is background radiation, as it comes from a natural source.", why="The tracer was given on purpose. Radioactive material inside the body is contamination."), o("This is irradiation only, as the tracer is sealed.", why="A swallowed tracer is not sealed: the material itself is inside the body, so it is contamination.")],
     "Radioactive material inside the body is contamination.", ["contamination", "tracer"])

mcq("S56-38", "P7.15", 2, "Why is contamination usually more dangerous than irradiation?",
    [o("The source is on or in you, so you can't get away.", True), o("Contamination uses stronger types of radiation.", why="The radiation can be the same. The source just goes wherever you go."),
     o("Irradiation cannot reach the organs inside you.", why="Gamma from outside can reach deep inside. The difference is that you can move away from it."), o("Contamination makes your whole body radioactive.", why="Only the material on or in you is radioactive. The danger is that you can't get away from it.")],
    "With contamination the source is on or in you, so you keep being exposed until it is removed or decays.", ["contamination", "irradiation"])

multi("S56-39", "P7.15", 2, "Which of these reduce the risk of contamination when handling sources? Choose all that apply.",
      [o("Wearing gloves", True), o("Using tongs", True), o("Washing hands afterwards", True),
       o("Wearing a film badge", why="A badge records your dose. It doesn't stop contamination."),
       o("Using a more active source", why="A more active source does not stop material getting on you, and it gives a bigger dose."), o("Eating in the lab", why="That risks swallowing radioactive material.")],
      "Gloves, tongs and washing hands stop radioactive material getting on or into you.", ["contamination"])

mcq("S56-40", "P7.15", 3, "Radon gas is breathed in and decays inside the lungs. Why is this especially dangerous?",
    [o("Its alpha particles ionise lung cells.", True), o("Its gamma rays are the most ionising.", why="Gamma is the least ionising of the three."),
     o("Its beta particles penetrate the body.", why="Radon emits alpha. Inside the lungs, alpha doesn't need to penetrate: it ionises the cells right next to it."), o("It makes the whole body radioactive.", why="Radiation doesn't make cells radioactive. The danger is alpha ionising nearby cells.")],
    "Radon emits alpha. Inside the body (contamination) alpha ionises nearby cells strongly.", ["radon", "contamination", "alpha"])

cols("S56-41", "P7.16", 2, "What is the main danger of each dose of ionising radiation to living cells? Choose one answer in each column.",
     [("Low dose", [o("Can damage DNA, causing cancer", True), o("Cannot harm the cells at all", why="Even low doses can damage DNA, causing mutations that may lead to cancer."),
                    o("Can make the cells radioactive", why="Radiation doesn't make cells radioactive. It can damage their DNA.")]),
      ("High dose", [o("Can kill cells and cause burns", True), o("Can make the cells radioactive", why="Radiation doesn't make cells radioactive. A high dose kills cells."),
                     o("Can only affect the skin's surface", why="Penetrating radiation such as gamma reaches cells deep inside the body.")])],
     "Low doses can damage DNA, causing mutations that may lead to cancer. High doses can kill cells, causing radiation burns and radiation sickness.", ["mutation", "cancer"])

typed("S56-42", "P7.16", 1, "Ionising radiation can damage the DNA in a cell. What is a change in a cell's DNA called?", "One word",
      ["mutation", "mutations", "a mutation", "genetic mutation", "gene mutation"], ["ionisation", "cancer", "decay"],
      ["mutation", "Mutations", "mutaton"], ["ionisation", "cancer", "fission"],
      "A change in DNA is a mutation. Mutations can lead to cancer.", ["mutation", "DNA"],
      rw={"cancer": "Cancer can follow, but the change in DNA itself is a mutation.", "ionisation": "Ionisation causes the damage. The change in DNA is a mutation."})

mcq("S56-43", "P7.16", 1, "Which is the safest way to store high-level radioactive waste for thousands of years?",
    [o("Sealed in containers deep underground", True), o("Stored in steel tanks at the power station", why="Surface tanks need checking and repair. Deep underground keeps it isolated for far longer."),
     o("Dumped in barrels on the sea bed", why="Barrels corrode and can leak, contaminating the sea."), o("Sealed in containers in a shallow trench", why="A shallow trench gives less long-term protection from digging and from water getting in.")],
    "High-level waste is sealed in containers and stored deep underground, away from people and water.", ["radioactive waste"])

mcq("S56-44", "P7.16", 2, "Why can't radioactive waste be made safe by burning it?",
    [o("Burning doesn't change the nuclei.", True), o("Burning makes it more radioactive.", why="Burning is a chemical change. It doesn't make the nuclei more radioactive."),
     o("Burning makes its half-life longer.", why="Burning does not change the half-life. It doesn't affect nuclei."), o("Burning removes the radiation but leaves the atoms.", why="The radioactive atoms left in the ash still give out radiation.")],
    "Burning is a chemical change. Radioactivity comes from the nucleus, so the waste stays radioactive.", ["radioactive waste"])

twotier("S56-45", "P7.16", 3, "Two waste samples have the same activity now. Sample X has a half-life of 10 years. Sample Y has a half-life of 10 000 years.",
        "Which needs to be stored safely for longer?",
        [o("Sample Y", True), o("Sample X", why="Sample X's activity halves every 10 years, so it falls quickly.")],
        "Why?",
        [o("Its activity stays high for much longer.", True, sup="Sample Y"),
         o("A longer half-life gives more dangerous radiation.", why="The type of radiation doesn't depend on half-life. Its activity just lasts longer.", sup="Sample Y"),
         o("A shorter half-life keeps the activity high for longer.", why="A shorter half-life means the activity falls faster.", sup="Sample X"),
         o("Its nuclei are more unstable, so it lasts longer.", why="A shorter half-life does mean its nuclei decay sooner, but that makes its activity fall faster, so it is safe sooner.", sup="Sample X")],
        "A long half-life means the activity falls slowly, so the waste stays dangerous for longer.", ["half-life", "radioactive waste"])

mcq("S56-46", "P7.16", 1, "A worker swaps short tongs for longer ones to handle a sealed gamma source for the same time. What changes?",
    [o("The dose to the hand decreases.", True), o("The activity of the source decreases.", why="Tongs don't change the source. They keep it further from the hand."),
     o("The half-life of the source increases.", why="Tongs don't change the half-life. The hand is further away, so its dose decreases."), o("The gamma rays become less penetrating.", why="The gamma rays are the same. The hand is further away, so its dose decreases.")],
    "More distance means a smaller dose to the hand. The source itself is unchanged.", ["safety", "dose"])

spot("S56-47", "P7.16", 2, "A student explains the dangers of radiation.",
     ["Radiation can damage the DNA in cells.", "This can cause mutations.", "Mutations can lead to cancer.", "So the risk of cancer is the same whatever the dose."], 3,
     [o("So a bigger dose increases the risk of cancer.", True), o("So only a large dose increases the risk of cancer.", why="Any dose raises the risk a little. A bigger dose raises it more."),
      o("So a bigger dose causes cancer.", why="Cancer is not certain. A bigger dose raises the risk."), o("So only a large dose causes cancer.", why="Cancer is not certain at any dose, and even a small dose raises the risk a little.")],
     "The bigger the dose, the bigger the risk of cancer. It is a risk, not a certainty: we all receive background radiation.", ["cancer", "risk"])

mcq("S56-48", "P7.16", 1, "Why should the time spent near a source be kept short?",
    [o("Your dose builds up the longer you stay.", True), o("The source gets stronger over time.", why="Activity falls over time. Your dose builds up the longer you stay."),
     o("Moving away later undoes the dose.", why="A dose received can't be undone. It builds up the longer you stay."), o("The half-life gets shorter over time.", why="The half-life of an isotope doesn't change.")],
    "The longer you are near a source, the bigger your dose.", ["dose", "safety"])

typed("S56-49", "P7.16", 1, "Name one disease that damage to DNA from ionising radiation can cause.", "One word",
      ["cancer", "cancers", "leukaemia", "leukemia", "skin cancer", "lung cancer", "thyroid cancer", "tumour", "tumor", "tumours", "tumors", "cancerous tumour", "lymphoma"], ["flu", "diabetes", "mutation", "mutations"],
      ["cancer", "Leukaemia", "cancr", "skin cancer", "tumour", "tumours", "breast cancer", "bone cancer", "lymphoma"], ["flu", "diabetes", "asthma", "mutation"],
      "DNA damage can cause mutations, which can lead to cancer (including leukaemia). A cancer can grow as a tumour.", ["cancer", "mutation"],
      rw={"mutation": "A mutation is the change in the DNA. Name the disease it can lead to: cancer.", "mutations": "A mutation is the change in the DNA. Name the disease it can lead to: cancer."})

multi("S56-50", "P7.16", 2, "Which of these are dangers of ionising radiation? Choose all that apply.",
      [o("Damage to DNA", True), o("Mutations", True), o("Cancer", True), o("Death of cells", True),
       o("A change in the half-life of nuclei in cells", why="Radiation does not change half-lives. It ionises atoms in cells."), o("Becoming radioactive after irradiation", why="Irradiation doesn't make you radioactive."),
       o("Extra protons in the atoms it ionises", why="Ionising removes electrons from atoms. It does not add protons.")],
      "Ionising radiation can kill cells or damage DNA, causing mutations and cancer.", ["mutation", "cancer"])

# =====================================================================
# S57 Fission
# =====================================================================
cols("S57-21", "P7.17", 1, "Name each nuclear process. Choose one answer in each column.",
     [("A large nucleus splits", [o("Fission", True), o("Fusion", why="Fusion joins nuclei."), o("Radioactive decay", why="Decay is a nucleus emitting radiation.")]),
      ("Two small nuclei join", [o("Fusion", True), o("Fission", why="Fission splits a nucleus."), o("Radioactive decay", why="Decay is a nucleus emitting radiation.")]),
      ("A nucleus emits an alpha particle", [o("Radioactive decay", True), o("Fission", why="Fission splits a nucleus in two."), o("Fusion", why="Fusion joins nuclei.")])],
     "Fission splits, fusion joins, decay emits radiation. All three release energy from the nucleus.", ["fission", "fusion", "radioactive decay"])

mcq("S57-22", "P7.17", 1, "Which of these does **not** release energy from the nucleus?",
    [o("Burning of hydrogen", True), o("Fission of uranium", why="Fission releases energy from the nucleus."),
     o("Fusion of hydrogen", why="Fusion releases energy from the nucleus."), o("Beta decay of hydrogen-3", why="Radioactive decay releases energy from the nucleus.")],
    "Burning is a chemical reaction: it changes how atoms are bonded, not their nuclei. Fission, fusion and radioactive decay are nuclear.", ["fission", "fusion", "radioactive decay"])

mcq("S57-23", "P7.17", 2, "Nuclear and coal power stations both boil water to drive a turbine. In the nuclear station, what releases the energy that boils the water?",
    [o("Fission of uranium nuclei", True), o("Burning of uranium fuel", why="Uranium isn't burned. Its nuclei split (fission): a nuclear reaction, not a chemical one."),
     o("Fusion of hydrogen nuclei", why="Fusion powers the Sun. Today's power stations use fission of uranium-235; fusion power is still being developed."), o("Burning of hydrogen gas", why="Burning is a chemical reaction, like in the coal station. A nuclear station uses fission of uranium.")],
    "A nuclear station gets thermal energy from fission of nuclei. A coal station gets it from burning (chemical).", ["fission", "energy store"])

typed("S57-24", "P7.18", 1, "Which isotope of uranium splits when it absorbs a slow neutron in a nuclear reactor?", "Name and mass number",
      ["uranium 235", "u 235", "u235", "uranium235"], ["uranium 238", "u 238", "u238", "uranium", "u", "235"],
      ["uranium-235", "U-235", "U235", "uranium 235"], ["uranium-238", "U-238", "plutonium", "uranium", "235"],
      "Reactors split uranium-235.", ["uranium-235", "fission"],
      rw={"uranium 238": "Uranium-238 is the common isotope, but it is uranium-235 that splits with slow neutrons.", "u 238": "Uranium-238 is the common isotope, but it is uranium-235 that splits with slow neutrons.",
          "uranium": "Give the mass number too: uranium-235.", "u": "Give the mass number too: uranium-235.", "235": "Give the name too: uranium-235."}, model="uranium-235")

mcq("S57-25", "P7.18", 3, "Why can a slow neutron get into a nucleus easily, when a slow proton cannot?",
    [o("It has no charge, so it isn't repelled.", True), o("It is much smaller, so it fits through.", why="Neutrons and protons are about the same size. A proton is repelled by the positive nucleus."),
     o("It moves faster, so it pushes its way in.", why="Speed isn't the reason. Protons are repelled by the positive nucleus; neutrons are not."), o("Electrons attract it, so it is pulled in.", why="A neutron has no charge, so electrons don't attract it.")],
    "A neutron is uncharged, so the positive nucleus doesn't repel it.", ["neutron", "fission"])

cols("S57-26", "P7.18", 1, "What happens in fission of uranium-235? Choose one answer in each column.",
     [("First", [o("It absorbs a neutron", True), o("It emits an alpha particle", why="That is alpha decay."), o("It absorbs an electron", why="Fission starts when the nucleus absorbs a neutron.")]),
      ("Then", [o("It splits in two", True), o("It joins another nucleus", why="That is fusion."), o("It becomes stable", why="It becomes unstable and splits.")])],
     "U-235 absorbs a neutron, becomes unstable and splits into two daughter nuclei.", ["fission", "neutron"])

spot("S57-27", "P7.18", 2, "A student describes fission.",
     ["A slow neutron is absorbed by a uranium-235 nucleus.", "This makes the nucleus stable.", "It splits into two daughter nuclei.", "Energy is released."], 1,
     [o("This makes the nucleus unstable.", True), o("This makes the nucleus lose its charge.", why="Its charge doesn't change: a neutron has none."),
      o("This makes the nucleus give out light.", why="The extra neutron makes it unstable, so it splits."), o("This makes the nucleus much smaller.", why="Gaining a neutron raises the mass number by one. Then the nucleus splits.")],
     "Absorbing a neutron makes U-235 unstable, so it splits.", ["fission", "unstable nucleus"])

mcq("S57-28", "P7.18", 3, "Which lists, in order, the energy transfers in a nuclear power station?",
    [o("nuclear, thermal, kinetic, electrical", True), o("chemical, thermal, kinetic, electrical", why="That is a coal or gas station. Uranium's energy is in its nuclear store."),
     o("nuclear, thermal, electrical, kinetic", why="The turbine's kinetic store comes before the electrical output of the generator."), o("chemical, thermal, electrical, kinetic", why="Uranium's energy is in its nuclear store, not a chemical store. And the spinning turbine (kinetic) drives the generator (electrical), so kinetic comes first.")],
    "Nuclear store of the fuel → thermal store of the core and water (the fast fission products heat it) → kinetic store of the turbine. The generator then transfers the energy electrically.", ["fission", "energy store"])

typed("S57-29", "P7.18", 1, "The products of fission fly apart very fast. Which energy store goes with their motion?", "One word",
      ["kinetic", "kinetic energy", "kinetic store", "ke", "kinetic energy store"], ["thermal", "chemical", "potential", "nuclear", "movement"],
      ["kinetic", "Kinetic energy", "kinetic store", "kinetc"], ["thermal", "chemical", "potential", "light", "movement"],
      "Most of the energy from fission is the kinetic energy of the products. They then heat the core.", ["kinetic energy", "fission"],
      rw={"thermal": "The core heats up later, when the fast products collide with atoms. First it is kinetic.", "chemical": "Fission is nuclear, not chemical.",
          "nuclear": "They still have nuclear stores, but the store that goes with motion is the kinetic store.",
          "movement": "Use the name of the energy store: kinetic."})

numeric("S57-30", "P7.19", 2, "A uranium-235 nucleus absorbs a neutron and splits: [[235|92|U]] + [[1|0|n]] → [[{A1}|{Z1}|{X1}]] + [[{A2}|?|{X2}]] + {k} [[1|0|n]]. What is the missing atomic number?", "",
        [{"A1": a1, "Z1": z1, "X1": x1, "A2": a2, "X2": x2, "k": 236 - a1 - a2, "answer": 92 - z1} for a1, z1, x1, a2, z2, x2 in FISS],
        "Atomic numbers balance: 92 + 0 = {Z1} + ? + 0. Neutrons have atomic number 0.", ["fission", "nuclear equation"], wrong_from=["93-Z1", "236-A1"])
work("S57-30", "Atomic numbers balance. Neutrons have atomic number 0.\n92 + 0 = {Z1} + ? + 0\n? = 92 − {Z1}\n? = {xA}")

mcq("S57-31", "P7.19", 3, "[[235|92|U]] absorbs a neutron and splits, releasing two neutrons. Which could be the two daughter nuclei?",
    [o("[[140|54|Xe]] and [[94|38|Sr]]", True), o("[[141|56|Ba]] and [[92|37|Rb]]", why="The atomic numbers must add up to 92: 56 + 37 = 93."),
     o("[[139|54|Xe]] and [[96|38|Sr]]", why="The mass numbers add up to 235. With the two neutrons that makes 237, but there are only 235 + 1 = 236."), o("[[144|56|Ba]] and [[95|36|Kr]]", why="The mass numbers add up to 239, but there are only 235 + 1 = 236 nucleons to share.")],
    "The daughter atomic numbers must add up to 92, and the mass numbers plus the 2 neutrons to 236. \nAtomic numbers: 54 + 38 = 92.\nMass numbers: 140 + 94 + 2 = 236.", ["fission", "daughter nuclei"])

typed("S57-32", "P7.19", 3, "Daughter nuclei from fission are radioactive. They have too many of which particle?", "One word",
      ["neutrons", "neutron"], ["protons", "proton", "electrons", "electron"],
      ["neutrons", "Neutrons", "nuetrons"], ["protons", "electrons", "alpha particles", "neutrinos"],
      "Daughter nuclei have too many neutrons compared with their protons, so they are unstable.", ["daughter nuclei", "neutron"],
      rw={"protons": "They have too many neutrons compared with their protons.", "electrons": "Electrons aren't in the nucleus. The nuclei have too many neutrons."})

mcq("S57-33", "P7.19", 2, "Used fuel rods taken out of a nuclear reactor are very dangerous. Why?",
    [o("They contain radioactive daughter nuclei.", True), o("They contain uranium that is still burning.", why="Uranium isn't burned. Fission has filled the rods with daughter nuclei, and these are radioactive."),
     o("They contain neutrons trapped in the metal.", why="Neutrons from fission don't stay trapped. The danger is the daughter nuclei, which are radioactive."), o("They contain helium made by fusion.", why="There is no fusion in a reactor. Fission makes daughter nuclei, and these are radioactive.")],
    "Fission of uranium-235 produces two radioactive daughter nuclei, so used fuel is highly radioactive and must be stored safely for a long time.", ["daughter nuclei", "radioactive waste"])

spot("S57-34", "P7.19", 2, "A student describes the products of fission.",
     ["Uranium-235 absorbs a neutron.", "It splits into two daughter nuclei.", "It also releases 2 or 3 protons.", "These can go on to cause more fissions."], 2,
     [o("It also releases 2 or 3 neutrons.", True), o("It also releases 2 or 3 beta particles.", why="Fission releases neutrons. Beta comes later, when the daughters decay."),
      o("It also releases 2 or 3 alpha particles.", why="Fission releases neutrons."), o("It also releases 2 or 3 gamma rays.", why="Gamma rays can be given out, but they can't cause more fissions. Neutrons can.")],
     "Fission of U-235 releases two daughter nuclei and 2 or 3 neutrons, which can cause more fissions.", ["fission", "neutron"], carried=[3])

mcq("S57-35", "P7.17", 1, "Which of these is the fuel in a nuclear power station?",
    [o("Uranium", True), o("Coal", why="Coal is burned in a coal power station."), o("Radium", why="Radium is radioactive, but it isn't used as reactor fuel. Uranium-235 is."), o("Hydrogen", why="Hydrogen isotopes are fusion fuels. Today's nuclear power stations use fission of uranium.")],
    "Nuclear power stations use uranium. Its nuclei split by fission.", ["uranium-235", "fission"])

typed("S57-36", "P7.17", 1, "Fission releases energy that was stored in the uranium fuel. Which energy store was it in?", "One or two words",
      ["nuclear", "nuclear store", "nuclear energy", "nuclear energy store"], ["chemical", "chemical store", "thermal", "kinetic"],
      ["nuclear", "Nuclear store", "nuclear energy", "nucleur"], ["chemical", "thermal", "kinetic"],
      "Energy in a nucleus is in its nuclear store. Fission, fusion and decay transfer it.", ["energy store"],
      rw={"chemical": "Chemical energy is in bonds between atoms. The nucleus has a nuclear store.", "chemical store": "Chemical energy is in bonds between atoms. The nucleus has a nuclear store."})

mcq("S57-37", "P7.18", 2, "A fast fission product collides with atoms in the fuel. What happens?",
    [o("It slows down and the fuel heats up.", True), o("It bounces off and the fuel stays the same.", why="Each collision transfers kinetic energy to the atoms, so the fuel heats up."),
     o("It stops and the fuel becomes stable.", why="The fuel is heated; it doesn't become stable."), o("It splits and the fuel loses mass.", why="Fission products don't split again when they hit atoms. They slow down, giving kinetic energy to the atoms, so the fuel heats up.")],
    "Fast products share their kinetic energy with nearby atoms, so the fuel heats up.", ["kinetic energy", "fission"])

multi("S57-38", "P7.19", 1, "Which are produced when a uranium-235 nucleus splits? Choose all that apply.",
      [o("Two daughter nuclei", True), o("Two or three neutrons", True),
       o("Two helium nuclei", why="Helium nuclei are alpha particles, from alpha decay. Fission gives two medium-sized daughter nuclei."),
       o("Two or three protons", why="Fission releases neutrons, not protons."),
       o("One larger nucleus", why="That would be fusion. Fission splits a nucleus."), o("Several electrons", why="Fission doesn't release electrons. Beta comes later, when the daughter nuclei decay.")],
      "A typical fission of U-235 produces two radioactive daughter nuclei and 2 or 3 neutrons.", ["fission", "daughter nuclei"])

twotier("S57-39", "P7.18", 2, "A slow neutron and a fast neutron each head towards a uranium-235 nucleus.",
        "Which is more likely to cause fission?",
        [o("The slow one", True), o("The fast one", why="U-235 absorbs slow neutrons much more easily."), o("Both equally", why="Speed matters: slow neutrons are absorbed more easily.")],
        "Why?",
        [o("U-235 absorbs slow neutrons more easily.", True, sup="The slow one"),
         o("Slow neutrons carry more energy to split it.", why="Fast neutrons have more energy. Slow ones are just absorbed more easily.", sup="The slow one"),
         o("Fast neutrons hit harder, so they split it more.", why="Fast neutrons tend to pass by without being absorbed.", sup="The fast one"),
         o("Speed makes no difference to absorption.", why="It does: slow neutrons are absorbed more easily.", sup="Both equally")],
        "Slow (thermal) neutrons are much more likely to be absorbed by U-235, so most reactors use a moderator to slow them.", ["fission", "neutron"])

# =====================================================================
# S58 Chain reactions and reactors
# =====================================================================
mcq("S58-21", "P7.20", 1, "In a chain reaction, what do some of the neutrons released by one fission do?",
    [o("Go on to split more U-235 nuclei", True), o("Join together to form new nuclei", why="They are absorbed by other U-235 nuclei, which then split."),
     o("Turn into protons straight away", why="They go on to cause more fissions."), o("Get absorbed by the electrons", why="Electrons don't absorb neutrons. U-235 nuclei do.")],
    "Neutrons from one fission are absorbed by other U-235 nuclei, which split and release more neutrons.", ["chain reaction", "neutron"])

twotier("S58-22", "P7.20", 2, "Each fission releases 3 neutrons. One escapes, and each of the other two causes a new fission.",
        "What happens to the number of fissions at each step?",
        [o("It doubles", True), o("It stays the same", why="Two neutrons from each fission cause new fissions, so the number doubles."), o("It halves", why="Two neutrons from each fission cause new fissions, so the number grows.")],
        "Why?",
        [o("Two of the 3 neutrons released cause new fissions.", True, sup="It doubles"),
         o("Every neutron goes on to cause a new fission.", why="One of the 3 escapes, so only two cause new fissions.", sup="It doubles"),
         o("Only one neutron released causes a new fission.", why="Two of the 3 cause new fissions. Only one escapes.", sup="It stays the same"),
         o("The escaping neutron stops any more fissions.", why="The other two neutrons still cause new fissions.", sup="It halves")],
        "Two neutrons from each fission cause new fissions, so the number of fissions doubles each step: 1, 2, 4, 8, ...", ["chain reaction"])

numeric("S58-23", "P7.20", 3, "A reactor runs at a steady rate with {n} fissions each second. Each fission releases {k} neutrons. How many of the neutrons released each second do **not** cause another fission?", "neutrons per second",
        [{"n": n, "k": k, "answer": n * (k - 1)} for n, k in [(500, 3), (1200, 3), (4000, 3), (25000, 3), (800, 3)]],
        "At a steady rate, on average one neutron from each fission causes another fission. Neutrons released = fissions × neutrons each, and the rest escape or are absorbed without causing fission.", ["chain reaction", "control rods"],
        wrong_from=["n*k", "n", "n*k+n"])
work("S58-23", "At a steady rate, on average one neutron from each fission causes another fission. The rest escape or are absorbed without causing fission.\n"
     "neutrons released = {xn} × {k}\nneutrons released = {xR}\nnot causing fission = {xR} − {xn}\nnot causing fission = {xA}",
     lambda v: {"xn": wn(v["n"]), "xR": wn(v["n"] * v["k"])})

typed("S58-24", "P7.20", 1, "In a reactor fuelled by uranium, which nuclei must absorb the neutrons released by fission for another fission to happen?", "Name and mass number",
      ["uranium 235", "plutonium 239", "pu 239", "pu239", "u 235", "u235", "uranium 235 nuclei", "uranium 235 nucleus", "u 235 nuclei", "u 235 nucleus", "nuclei of uranium 235", "another uranium 235 nucleus", "other uranium 235 nuclei"],
      ["electrons", "protons", "control rods", "moderator", "uranium", "uranium nuclei", "uranium nucleus", "uranium 238", "u 238",
       "uranium 235 atoms", "uranium 235 atom", "u 235 atoms", "u 235 atom", "uranium atoms"],
      ["uranium-235 nuclei", "U-235", "U-235 nucleus"], ["electrons", "protons", "control rods", "uranium", "uranium nuclei", "uranium-235 atoms", "U-235 atom"],
      "Neutrons cause more fissions when they are absorbed by other U-235 nuclei.", ["chain reaction", "uranium-235"],
      rw={"control rods": "Control rods absorb neutrons to stop more fissions.", "moderator": "The moderator slows neutrons. They must then be absorbed by U-235 nuclei.",
          "uranium": "Give the mass number: uranium-235.", "uranium nuclei": "Give the mass number: uranium-235.", "uranium nucleus": "Give the mass number: uranium-235.",
          "uranium 238": "Uranium-238 nuclei rarely split. It is uranium-235 that absorbs a slow neutron and splits.", "u 238": "Uranium-238 nuclei rarely split. It is uranium-235 that absorbs a slow neutron and splits.",
          "uranium 235 atoms": "Say nuclei: it is the nucleus that absorbs the neutron.", "uranium 235 atom": "Say nuclei: it is the nucleus that absorbs the neutron.",
          "u 235 atoms": "Say nuclei: it is the nucleus that absorbs the neutron.", "u 235 atom": "Say nuclei: it is the nucleus that absorbs the neutron.",
          "uranium atoms": "Say uranium-235 nuclei: it is the nucleus that absorbs the neutron."}, model="uranium-235")

spot("S58-25", "P7.20", 2, "A student counts fissions in a chain reaction where each fission releases 3 neutrons and every neutron causes a fission.",
     ["Generation 1: 1 fission releases 3 neutrons", "Generation 2: 3 fissions release 6 neutrons", "Generation 3: 6 fissions"], 1,
     [o("Generation 2: 3 fissions release 9 neutrons", True), o("Generation 2: 3 fissions release 3 neutrons", why="Each fission releases 3: 3 × 3 = 9."),
      o("Generation 2: 3 fissions release 27 neutrons", why="3 fissions × 3 neutrons each = 9."), o("Generation 2: 3 fissions release 12 neutrons", why="3 × 3 = 9.")],
     "Multiply: fissions × neutrons per fission. 1 → 3 → 9 → 27.", ["chain reaction"], carried=[2])

mcq("S58-26", "P7.20", 2, "Why doesn't the chain reaction in a power station run out of control?",
    [o("Control rods absorb the extra neutrons.", True), o("The shielding absorbs the extra neutrons.", why="Shielding absorbs radiation that leaves the core. Control rods inside the core absorb spare neutrons."),
     o("The moderator slows all the neutrons down.", why="Slowing neutrons makes fission more likely, not less. Control rods absorb the spare neutrons."), o("The coolant carries the spare neutrons away.", why="The coolant carries heat away. Control rods absorb the spare neutrons.")],
    "Control rods absorb spare neutrons so that, on average, each fission causes just one more.", ["control rods", "chain reaction"])

typed("S58-27", "P7.21", 1, "Name a material used to make control rods.", "One or two words",
      ["boron", "cadmium", "boron steel", "hafnium", "boron carbide", "borated steel", "boron stainless steel", "silver indium cadmium", "silver indium cadmium alloy", "b4c"], ["graphite", "uranium", "lead", "concrete"],
      ["boron", "Cadmium", "boron steel", "borron"], ["graphite", "uranium", "lead", "water"],
      "Control rods are made of boron (or cadmium), which absorbs neutrons well.", ["control rods"],
      rw={"graphite": "Graphite is a moderator: it slows neutrons.", "uranium": "Uranium is the fuel.", "lead": "Lead is used to absorb gamma rays, not in control rods.", "concrete": "Concrete is for shielding."})

typed("S58-28", "P7.21", 1, "Name a material used as a moderator.", "One or two words",
      ["graphite", "water", "heavy water", "carbon", "light water", "ordinary water", "normal water", "deuterium oxide", "d2o", "h2o", "beryllium", "beryllium oxide"], ["boron", "cadmium", "lead", "uranium", "concrete"],
      ["graphite", "Water", "heavy water", "grafite"], ["boron", "lead", "uranium", "steel"],
      "Common moderators are graphite, water and heavy water. Neutrons slow down by colliding with their nuclei.", ["moderator"],
      rw={"boron": "Boron absorbs neutrons: it's used in control rods.", "cadmium": "Cadmium absorbs neutrons: it's used in control rods.", "uranium": "Uranium is the fuel.", "lead": "Lead absorbs gamma; it isn't a moderator.", "concrete": "Concrete is for shielding."})

twotier("S58-29", "P7.21", 2, "A reactor core is getting too hot.",
        "Should the control rods be moved further in or further out?",
        [o("Further in", True), o("Further out", why="Taking them out means fewer neutrons absorbed, so more fission and more heat.")],
        "Why?",
        [o("They absorb more of the neutrons.", True, sup="Further in"),
         o("The rods slow more of the neutrons down.", why="Slowing neutrons is the moderator's job, and it makes fission more likely.", sup="Further in"),
         o("More neutrons can then cause fission.", why="That would make the core hotter.", sup="Further out"),
         o("Taking them out lets more neutrons escape.", why="Taking them out means fewer neutrons are absorbed, so more cause fission.", sup="Further out")],
        "Lowering the control rods absorbs more neutrons, so fewer fissions happen and less energy is released.", ["control rods"])

mcq("S58-30", "P7.21", 3, "How does the moderator slow neutrons down?",
    [o("It has nuclei that the neutrons bounce off.", True), o("It absorbs the neutrons completely.", why="That's what control rods do. The moderator lets them bounce and slow."),
     o("It takes energy from the neutrons by absorbing their gamma rays.", why="Neutrons lose kinetic energy by colliding with the moderator's nuclei."), o("It repels the neutrons with an electric charge.", why="Neutrons have no charge, so they can't be repelled.")],
    "Neutrons bounce off the moderator's nuclei, losing kinetic energy at each collision.", ["moderator", "neutron"])

cols("S58-31", "P7.21", 1, "What is each material used for in a reactor? Choose one answer in each column.",
     [("Graphite", [o("Moderator", True), o("Control rods", why="Graphite slows neutrons: it's a moderator."), o("Fuel", why="Uranium is the fuel.")]),
      ("Boron", [o("Control rods", True), o("Moderator", why="Boron absorbs neutrons: control rods."), o("Fuel", why="Uranium is the fuel.")]),
      ("Uranium-235", [o("Fuel", True), o("Moderator", why="Uranium-235 is the fuel."), o("Control rods", why="Uranium-235 is the fuel.")])],
     "Graphite: moderator. Boron: control rods. Uranium-235: fuel.", ["moderator", "control rods"])

spot("S58-32", "P7.21", 2, "A student explains the moderator.",
     ["The moderator slows the neutrons down.", "Slow neutrons are less likely to be absorbed by U-235.", "So the moderator keeps fission going."], 1,
     [o("Slow neutrons are more easily absorbed by U-235.", True), o("Slow neutrons are absorbed only by control rods.", why="Slow neutrons are absorbed by U-235 more easily."),
      o("U-235 can absorb only fast neutrons.", why="Slow neutrons are absorbed by U-235 more easily."), o("Slow neutrons give more energy to each fission.", why="The energy comes from the fission. Slow neutrons are just more likely to cause it.")],
     "Slowing the neutrons makes them more likely to be absorbed by U-235, so fission continues.", ["moderator"])

mcq("S58-33", "P7.21", 2, "What would happen if all the control rods were removed?",
    [o("More neutrons would go on to cause fission.", True), o("The neutrons would all escape from the core.", why="Most neutrons stay in the core. Without rods to absorb the spare ones, more are absorbed by U-235 and cause fission."),
     o("The neutrons would slow down more.", why="Control rods don't slow neutrons; the moderator does. Without rods, fewer neutrons are absorbed, so more cause fission."), o("The moderator would absorb all the extra neutrons.", why="The moderator slows neutrons and absorbs very few of them. Without rods, more neutrons cause fission.")],
    "Without control rods, spare neutrons cause more fissions, so the rate can grow out of control.", ["control rods", "chain reaction"])

typed("S58-34", "P7.21", 1, "Control rods control the rate of fission. Which particles do they absorb?", "One word",
      ["neutrons", "neutron", "slow neutrons", "free neutrons", "thermal neutrons", "thermal neutron", "slow neutron", "free neutron"], ["protons", "electrons", "gamma", "alpha"],
      ["neutrons", "Neutrons", "nutrons"], ["protons", "electrons", "gamma rays", "heat"],
      "Control rods absorb neutrons, so fewer are left to cause fission.", ["control rods", "neutron"],
      rw={"protons": "Control rods absorb neutrons.", "electrons": "Control rods absorb neutrons.", "gamma": "Shielding deals with gamma. Control rods absorb neutrons.", "alpha": "Control rods absorb neutrons."})

mcq("S58-35", "P7.22", 2, "Which two types of radiation from the core make thick shielding necessary around a reactor?",
    [o("Gamma rays and neutrons", True), o("Alpha and beta particles", why="Alpha and beta are stopped by thin layers of material, inside the reactor."),
     o("Alpha particles and gamma rays", why="Alpha is stopped by a very thin layer of material. Neutrons are the other one."), o("Beta particles and neutrons", why="Beta is stopped by a few mm of metal. Gamma rays are the other one.")],
    "Alpha and beta are stopped by thin layers of material. Gamma rays and neutrons are much more penetrating, so the shielding must be thick.", ["shielding"])

twotier("S58-36", "P7.22", 2, "Workers stand outside the shielding of a working reactor.",
        "Compared with standing the same distance from an unshielded core, is their dose much lower?",
        [o("Yes", True), o("No", why="The thick shielding absorbs most of the radiation.")],
        "Why?",
        [o("The shielding absorbs most of the radiation.", True, sup="Yes"),
         o("Radiation can't travel through air at all.", why="Gamma and neutrons travel through air easily. The shielding absorbs them.", sup="Yes"),
         o("Gamma passes easily through any material.", why="Thick concrete and steel absorb most gamma.", sup="No"),
         o("Neutrons pass straight through concrete walls.", why="Thick concrete absorbs most neutrons.", sup="No")],
        "Thick shielding absorbs most gamma rays and neutrons, so the dose outside is low.", ["shielding", "dose"])

mcq("S58-37", "P7.22", 1, "A working reactor has no shielding. Why are people nearby in danger?",
    [o("Gamma and neutrons reach them.", True), o("Alpha particles reach them.", why="Alpha is stopped by a thin layer of material, inside the reactor. Gamma rays and neutrons get through."),
     o("Beta particles reach them.", why="Beta is stopped by the metal of the fuel rods and reactor. Gamma rays and neutrons get through."), o("Uranium dust is blown out.", why="The fuel stays sealed in the core. The danger is penetrating radiation: gamma rays and neutrons.")],
    "Shielding protects people outside by absorbing the radiation that escapes the core.", ["shielding"])

multi("S58-38", "P7.22", 2, "Which types of radiation from the core need thick shielding outside the reactor? Choose all that apply.",
      [o("Gamma rays", True), o("Neutrons", True),
       o("Alpha particles", why="Alpha is stopped by a very thin layer of material, long before it reaches the shielding."),
       o("Beta particles", why="Beta is stopped by the metal casing of the fuel rods and the reactor parts around them.")],
      "Gamma rays and neutrons escape the core and are very penetrating, so thick shielding absorbs them.", ["shielding", "gamma", "neutron"])

mcq("S58-39", "P7.21", 2, "A reactor uses water as both its moderator and its coolant. What are the water's two jobs?",
    [o("It slows neutrons and carries heat from the fuel.", True), o("It speeds neutrons and carries heat from the fuel.", why="As the moderator, water slows neutrons down."),
     o("It slows neutrons and supplies heat to the fuel.", why="The fuel produces the heat. As the coolant, water carries it away."), o("It speeds neutrons and supplies heat to the fuel.", why="Water slows neutrons, and as the coolant it carries heat away from the fuel.")],
    "As the moderator, water slows neutrons. As the coolant, it carries thermal energy away from the fuel.", ["moderator"])

mcq("S58-40", "P7.21", 2, "Operators want more power from a reactor. What should they do?",
    [o("Pull the control rods partly out", True), o("Add more boron to the reactor core", why="Boron absorbs neutrons, so fewer fissions happen and the power falls."),
     o("Take all of the moderator out", why="Without a moderator, fewer fissions happen."), o("Add more concrete to the shielding", why="Shielding doesn't change the fission rate.")],
    "Pulling the control rods partly out means fewer neutrons are absorbed, so more fissions happen each second and the power rises.", ["control rods"])

# =====================================================================
# S52 Alpha, beta and gamma
# =====================================================================
typed("S52-22", "P7.4", 1, "Which word means that no one can say when any one nucleus in a source will decay?", "One word",
      ["random", "randomly", "random process", "unpredictable", "random decay", "randomly decays", "decays randomly", "random event", "it is random", "random and unpredictable"], ["regular", "constant", "periodic", "spontaneous"],
      ["random", "Random", "unpredictable", "randum", "random decay", "randomly decays", "random event", "it is random"], ["regular", "constant", "fast", "spontaneous"],
      "Radioactive decay is random: we can't say when any one nucleus will decay.", ["random"],
      rw={"regular": "Decay is random, not regular.", "constant": "The half-life of an isotope is constant, but when each nucleus decays is random.", "periodic": "Decay is random, not periodic.",
          "spontaneous": "Spontaneous means nothing triggers it. The exam word for 'can't be predicted' is random."})

twotier("S52-23", "P7.4", 2, "A radioactive sample is heated to 500 °C.",
        "Does heating change its rate of decay?",
        [o("No", True), o("Yes", why="Heating doesn't affect the nucleus, so decay is unchanged.")],
        "Why?",
        [o("Decay depends only on the nucleus.", True, sup="No"),
         o("Heat only affects the outside of a sample.", why="Heating affects the whole sample, but it does not change the nucleus.", sup="No"),
         o("Hot nuclei move faster, so decay sooner.", why="Moving faster doesn't change the chance of decay.", sup="Yes"),
         o("Heating gives the nuclei energy to decay.", why="Heating affects atoms and electrons, not the nucleus.", sup="Yes")],
        "Heating, cooling and chemical reactions do not change the rate of radioactive decay.", ["random", "unstable nucleus"])

mcq("S52-24", "P7.4", 1, "Where do alpha, beta and gamma radiation come from?",
    [o("The nucleus", True), o("The electron shells", why="They come from unstable nuclei."),
     o("The nucleus and the electron shells", why="Only the nucleus emits them. A beta particle is an electron, but it is made in the nucleus."),
     o("The bonds between atoms", why="Chemical bonds have nothing to do with it. The radiation comes from unstable nuclei.")],
    "Alpha, beta and gamma are emitted by unstable nuclei.", ["unstable nucleus"])

multi("S52-25", "P7.4", 2, "Which statements about radioactive decay are true? Choose all that apply.",
      [o("Each nucleus decays at a random time.", True), o("It happens in unstable nuclei.", True),
       o("It happens at regular times.", why="Decay is random: you can't say when a nucleus will decay."), o("Stable nuclei decay the fastest.", why="Stable nuclei don't decay at all."),
       o("Heating makes it happen faster.", why="Heating does not change the rate of radioactive decay.")],
      "Unstable nuclei decay at random: we can't predict when any one will decay.", ["random", "unstable nucleus"])

spot("S52-26", "P7.4", 1, "A student describes radioactive decay.",
     ["Radioactive decay happens in stable nuclei.", "The nucleus gives out alpha, beta or gamma radiation.", "No one can predict when any one nucleus will decay."], 0,
     [o("Radioactive decay happens in unstable nuclei.", True), o("Radioactive decay happens in hot nuclei.", why="Temperature does not affect decay. What matters is that the nucleus is unstable."),
      o("Radioactive decay happens in uncharged nuclei.", why="Every nucleus is positively charged, as it contains protons. What matters is that the nucleus is unstable."), o("Radioactive decay happens in old nuclei.", why="A nucleus is no more likely to decay because it is old. What matters is that it is unstable.")],
     "Radioactive decay happens in unstable nuclei. They give out radiation at random times.", ["unstable nucleus", "random"])

mcq("S52-27", "P7.4", 1, "A Geiger counter near a source records 47, 53, 46 and 54 counts in four 10-second intervals. Nothing is moved. What does this show?",
    [o("Decay is random.", True), o("The counter is faulty.", why="Counts that vary like this are expected: decay is random."),
     o("The source is running out.", why="The counts do not keep falling. They increase and decrease because decay is random."),
     o("The activity rises and falls regularly.", why="There is no regular pattern. The counts vary because decay is random.")],
    "Equal intervals give different counts because decay is random.", ["random", "Geiger-Müller tube"])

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

mcq("S52-32", "P7.5", 1, "A source is 30 cm from a detector, with only air between them. Which radiation from the source cannot reach the detector?",
    [o("Alpha", True), o("Beta", why="Beta can travel much further than 30 cm in air. Alpha only travels a few centimetres."),
     o("Gamma", why="Gamma travels a long way through air. Alpha only travels a few centimetres."), o("None of them", why="Alpha is stopped by a few centimetres of air, so it can't reach 30 cm.")],
    "Alpha travels only a few centimetres in air before it is absorbed. Beta and gamma travel much further.", ["alpha", "penetrating"])

mcq("S52-33", "P7.5", 2, "Why is gamma the least ionising of the three radiations?",
    [o("It has no charge, so it rarely interacts with atoms.", True), o("It is a wave, so it cannot knock out electrons.", why="Gamma can knock electrons out of atoms: it is ionising, just weakly. It has no charge, so it rarely interacts."),
     o("It moves fastest, so it has no time to ionise.", why="Its speed isn't the reason. It has no charge, so it rarely interacts with atoms."), o("It has the most energy, so it passes atoms by.", why="Energy isn't the reason: alpha can carry a lot of energy too. Gamma has no charge, so it rarely interacts.")],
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

mcq("S52-35", "P7.5", 3, "Count rates near a source: no absorber 180, paper 95, 5 mm aluminium 95, 2 cm lead 45 counts per minute. Background is 20 counts per minute. What does the source emit?",
    [o("Alpha and gamma", True), o("Alpha and beta", why="Aluminium made no difference, so there's no beta. The count after aluminium is far above background, so there is gamma."),
     o("Beta and gamma", why="Paper lowered the count, so there is alpha. Aluminium changed nothing, so no beta."), o("Alpha, beta and gamma", why="Aluminium changed nothing, so there is no beta.")],
    "Paper reduced it: alpha. Aluminium changed nothing: no beta. The count after aluminium is still far above background, and lead lowers it: gamma.", ["penetrating", "alpha", "gamma"])

multi("S52-36", "P7.5", 2, "Which statements about alpha particles are true? Choose all that apply.",
      [o("They are helium nuclei", True), o("They are strongly ionising", True), o("They are stopped by paper", True),
       o("They have no charge", why="Alpha has a +2 charge."), o("They are electromagnetic waves", why="That's gamma."),
       o("They pass through 1 cm of lead", why="A sheet of paper already stops alpha.")],
      "Alpha: helium nucleus, +2, strongly ionising, stopped by paper.", ["alpha particle"])

cols("S52-37", "P7.5", 1, "What is the charge of each radiation? Choose one answer in each column.",
     [("Alpha", [o("+2", True), o("−1", why="−1 is beta."), o("0", why="0 is gamma.")]),
      ("Beta", [o("−1", True), o("+2", why="+2 is alpha."), o("0", why="0 is gamma.")]),
      ("Gamma", [o("0", True), o("+2", why="+2 is alpha."), o("−1", why="−1 is beta.")])],
     "Alpha +2, beta −1, gamma 0.", ["alpha", "beta", "gamma"])

spot("S52-38", "P7.5", 1, "A student describes gamma rays.",
     ["Gamma rays are electromagnetic waves.", "They have a charge of −1.", "They are weakly ionising and very penetrating."], 1,
     [o("They have no charge.", True), o("They have a charge of +2.", why="+2 is alpha. Gamma has no charge."),
      o("They have a charge of +1.", why="Gamma has no charge."), o("Their charge depends on their energy.", why="Gamma rays have no charge at any energy.")],
     "Gamma rays are electromagnetic waves with no charge and no mass.", ["gamma"])

mcq("S52-39", "P7.6", 2, "In the penetration practical, why is the distance from source to detector kept the same?",
    [o("So only the absorber affects the count", True), o("So the source decays at the same rate", why="Distance does not change how fast the source decays. It changes the count."),
     o("So the background count becomes zero", why="Background is always there."), o("So the half-life stays the same", why="Moving the detector does not change the half-life.")],
    "Distance changes the count rate, so it is a control variable: keep it the same.", ["control variable"])

numeric("S52-40", "P7.6", 1, "With 2 cm of lead in place, the detector records {n} counts in {t} minutes. What is the count rate in counts per minute?", "counts per minute",
        [{"n": n, "t": t, "answer": n // t} for n, t in [(600, 5), (450, 3), (1000, 4), (84, 2), (330, 6)]],
        "Count rate = counts ÷ time.", ["count rate"], wrong_from=["n*t"])
work("S52-40", "Count rate = counts ÷ time.\ncount rate = {n} ÷ {t}\ncount rate = {xA} counts per minute")

spot("S52-41", "P7.6", 3, "A student interprets absorber results.",
     ["No absorber: 410 counts per minute", "Paper: 215 counts per minute", "5 mm aluminium: 20 counts per minute", "Background: 20 counts per minute", "So the source gives out alpha only."], 4,
     [o("So the source gives out alpha and beta.", True), o("So the source gives out beta and gamma.", why="Paper lowered the count, so there is alpha."),
      o("So the source gives out gamma only.", why="Paper and aluminium both lowered the count."), o("So the source gives out alpha and gamma.", why="Aluminium brought it to background, so no gamma, and it did reduce it, so beta.")],
     "Paper reduced it: alpha. Aluminium reduced it to background: beta, and no gamma.", ["penetrating", "alpha", "beta"])

mcq("S52-42", "P7.6", 1, "Why are sources kept in a lead-lined box when not in use?",
    [o("Lead absorbs most of the radiation.", True), o("Lead stops the source from decaying.", why="Lead does not stop decay. It absorbs the radiation."),
     o("Lead makes the source less radioactive.", why="Lead absorbs radiation; it doesn't change the source."), o("Lead makes the half-life of the source longer.", why="Shielding does not change the half-life. Lead absorbs the radiation.")],
    "Lead absorbs radiation, so storing sources in lead protects people.", ["safety", "absorb"])

mcq("S52-43", "P7.6", 2, "With a few mm of aluminium between a source and a detector, the count rate is still well above background. Which radiation must the source emit?",
    [o("Gamma", True), o("Beta", why="A few mm of aluminium stops beta, so beta can't be what gets through."),
     o("Alpha", why="Even a sheet of paper stops alpha, so a few mm of aluminium certainly does."), o("Alpha and beta", why="Both are stopped by a few mm of aluminium. Only gamma gets through.")],
    "Only gamma gets through a few mm of aluminium, so a count well above background after aluminium shows the source emits gamma.", ["gamma", "absorb"])

mcq("S52-44", "P7.6", 2, "Why is the count measured several times for each absorber?",
    [o("Counts vary, so a mean is more reliable.", True), o("The source weakens, so later counts are lower.", why="Its activity hardly changes in a lesson. Repeats average out random variation."),
     o("The tube warms up, so later counts are better.", why="The tube doesn't need to warm up. Repeats average out random variation."), o("Repeats find the background, so it can be subtracted.", why="Background is measured separately, with no source. Repeats average out random variation.")],
    "Decay is random, so repeated counts vary. A mean of several is more reliable.", ["random", "repeatable"])

# =====================================================================
# S54 Detection and background radiation
# =====================================================================
numeric("S54-21", "P7.10", 3, "Near a source, a detector records {N} counts in {t} minutes. The background count rate is {B} counts per minute. What is the corrected count rate?", "counts per minute",
        [{"N": n, "t": t, "B": b, "answer": n / t - b} for n, t, b in [(1500, 5, 20), (960, 4, 15), (2400, 10, 25), (630, 3, 30)]],
        "First find the count rate: counts ÷ time. Then take away background.", ["count rate", "background radiation"], wrong_from=["N/t", "(N-B)/t"])
work("S54-21", "First find the count rate: counts ÷ time. Then take away background.\ncount rate = {N} ÷ {t}\ncount rate = {xR} counts per minute\n"
     "corrected count rate = {xR} − {B}\ncorrected count rate = {xA} counts per minute", lambda v: {"xR": wn(v["N"] / v["t"])})

mcq("S54-22", "P7.9", 2, "A Geiger-Müller detector is switched on with no radioactive source nearby. It still records counts. Why?",
    [o("It detects background radiation all around.", True), o("The tube stays radioactive from earlier use.", why="Radiation reaching the tube doesn't make it radioactive. The counts come from background radiation, which is everywhere."),
     o("It picks up radio waves from phones nearby.", why="Radio waves aren't ionising, so the detector doesn't count them. The counts come from background radiation."), o("The counter is faulty and needs mending.", why="A working detector records counts with no source nearby: background radiation is everywhere.")],
    "Background radiation (radon from rocks, cosmic rays, food, buildings) is everywhere, so a Geiger-Müller detector records counts even with no source nearby.", ["Geiger-Müller tube", "background radiation"])

typed("S54-23", "P7.9", 2, "A Geiger-Müller tube is connected to a counter. What quantity does the counter show?", "Two words",
      ["count rate", "counts", "count", "counts per second", "counts per minute", "the count rate", "number of counts", "rate of counts", "counts per unit time", "count rates", "counts per min", "counts per s", "total count", "total counts"],
      ["activity", "half life", "dose", "ionising radiation", "radiation", "amount of radiation", "ionizing radiation"],
      ["count rate", "Count rate", "counts per minute", "cont rate", "rate of counts", "counts per unit time"],
      ["activity", "half-life", "dose", "energy", "ionising radiation", "radiation", "amount of radiation"],
      "The counter records the counts from radiation reaching the tube. Counts per second or per minute is the count rate.", ["count rate", "Geiger-Müller tube"],
      rw={"activity": "Activity is decays per second in the source. The tube only counts what reaches it: the count rate.", "half life": "Half-life is worked out from count rates over time.", "dose": "A film badge records dose. The tube gives a count rate.",
         "ionising radiation": "It detects ionising radiation. The quantity the counter gives is the count rate.",
         "ionizing radiation": "It detects ionising radiation. The quantity the counter gives is the count rate.",
         "radiation": "It detects radiation. The quantity the counter gives is the count rate.",
         "amount of radiation": "Too vague for the mark. The quantity the counter gives is the count rate."})

mcq("S54-24", "P7.10", 2, "An airline pilot spends many hours a year flying high above the ground. Which source of background radiation gives them a bigger dose than most people?",
    [o("Cosmic rays", True), o("Radon gas", why="Radon comes from rocks and builds up in buildings on the ground. High up, cosmic rays are stronger."),
     o("Medical X-rays", why="X-rays depend on medical treatment, not on the job."), o("Nuclear waste", why="Waste is stored on the ground, far from aircraft. High up, cosmic rays are stronger.")],
    "Cosmic rays come from space. Less air is above you high up to absorb them, so pilots and aircrew get a bigger dose.", ["cosmic rays", "background radiation"])

cols("S54-25", "P7.10", 1, "Where does each source of background radiation come from? Choose one answer in each column.",
     [("Radon", [o("Rocks and soil", True), o("Space", why="Radon gas seeps out of rocks."), o("Hospitals", why="Radon is natural, from rocks.")]),
      ("Cosmic rays", [o("Space", True), o("Rocks and soil", why="Cosmic rays come from space."), o("Hospitals", why="Cosmic rays come from space.")]),
      ("Medical X-rays", [o("Hospitals", True), o("Rocks and soil", why="X-rays are made by machines in hospitals."), o("Space", why="Medical X-rays are man-made.")])],
     "Radon: rocks and soil. Cosmic rays: space. Medical X-rays: hospitals (man-made).", ["background radiation"])

twotier("S54-26", "P7.10", 2, "Two students measure background radiation, one in Aberdeen and one in London.",
        "Is the average background count rate likely to be the same in both places?",
        [o("No", True), o("Yes", why="It depends on the local rocks and height above sea level.")],
        "Why?",
        [o("Each area's rocks give off different amounts of radon.", True, sup="No"),
         o("London gets more cosmic rays than Scotland.", why="Cosmic rays are much the same in both. The difference is the rocks: Aberdeen is built on granite, which gives off radon.", sup="No"),
         o("Cosmic rays reach every place equally.", why="Cosmic rays are only part of it. Rocks (radon) vary a lot.", sup="Yes"),
         o("Background is spread evenly through the air everywhere.", why="Most comes from rocks, radon, food and buildings, and these differ from place to place.", sup="Yes")],
        "Background varies from place to place: it is higher where rocks such as granite (as in Aberdeen) give off radon, and higher up.", ["background radiation", "radon"])

spot("S54-27", "P7.10", 1, "A student writes about background radiation.",
     ["Background radiation comes from natural and man-made sources.", "Most of it comes from nuclear power stations.", "It is present everywhere, all the time."], 1,
     [o("The largest part comes from radon gas.", True), o("The largest part comes from medical X-rays.", why="Medical X-rays are the largest man-made part, but radon gas from rocks gives us more."),
      o("The largest part comes from cosmic rays.", why="Cosmic rays are only part of it. The largest part is radon gas from rocks."), o("The largest part comes from weapons tests.", why="Fallout from old weapons tests adds only a tiny amount. The largest part is radon gas from rocks.")],
     "Most background radiation is natural, and the largest part is radon gas from rocks. Nuclear power adds very little.", ["background radiation"])

typed("S54-28", "P7.10", 1, "Name **one** natural source of background radiation.", "One or two words",
      ["radon", "radon gas", "cosmic rays", "cosmic radiation", "rocks", "rock", "soil", "food", "food and drink", "the ground", "granite", "building materials", "buildings",
       "our bodies", "rocks and soil", "drink", "water", "carbon 14", "potassium 40", "radioactive rocks", "radioactive rock", "granite rocks", "granite rock",
       "radon from rocks", "radon from the ground", "radon from soil", "radon gas from rocks", "radon gas from the ground", "radon gas from soil", "uranium", "uranium in rocks", "earth", "the earth", "space", "outer space", "sun", "the sun", "stars",
       "thorium", "radium", "potassium", "uranium 238", "thorium 232", "banana", "bananas", "human body", "the human body", "radioactive minerals", "cosmic particles"],
      ["mobile phones", "wifi", "microwaves", "medical x rays", "x rays", "nuclear power", "nuclear power stations", "nuclear waste", "nuclear weapons", "radio waves"],
      ["radon", "Cosmic rays", "rocks", "food and drink", "radioactive rocks", "granite rocks", "radon from rocks", "radon gas from rocks", "radon gas from the ground", "uranium", "the Earth", "space", "outer space", "Sun", "the Sun", "stars"],
      ["mobile phones", "wifi", "X-rays", "nuclear power", "nuclear waste"],
      "Natural background comes from the Earth and from space: radon gas from rocks, cosmic rays from space (including the Sun), food and drink, and buildings.", ["background radiation"],
      rw={"x rays": "Medical X-rays are man-made.", "medical x rays": "Medical X-rays are man-made.", "nuclear power": "Nuclear power is man-made.",
          "nuclear power stations": "Nuclear power is man-made.", "nuclear waste": "Nuclear waste is man-made.", "nuclear weapons": "Fallout from weapons tests is man-made.",
          "mobile phones": "Mobile phones don't give out ionising radiation.", "wifi": "Wi-Fi doesn't give out ionising radiation.", "microwaves": "Microwaves aren't ionising.",
          "radio waves": "Radio waves aren't ionising."})

mcq("S54-29", "P7.10", 3, "Background is 25 counts per minute. A detector is placed near a source and reads 27 counts per minute. What can you conclude?",
    [o("The detector picks up little from the source.", True), o("The source itself gives 27 counts per minute.", why="Take off background: only about 2 counts per minute are from the source."),
     o("The source is much more active than background.", why="The reading is almost all background."), o("The detector must not be working properly.", why="A reading near background is normal when little radiation reaches the tube.")],
    "Corrected count rate = 27 − 25\n= 2 counts per minute\nSuch a small difference could be just random variation, so little or none of the source's radiation reaches the detector.", ["background radiation", "count rate"])

mcq("S54-30", "P7.9", 2, "A worker's film badge does not show their dose straight away. Why not?",
    [o("The film has to be developed first.", True), o("The radiation takes days to darken it.", why="Radiation affects the film at once, but the darkening only shows when the film is developed."),
     o("The wrapper slows the radiation down.", why="The wrapper keeps out light. The darkening only shows when the film is developed."), o("It only reacts to large doses of radiation.", why="Film records small doses too. The darkening shows when the film is developed.")],
    "Photographic film darkens where ionising radiation hits it, but this only shows when the film is developed. A Geiger-Müller tube and counter give a reading straight away.", ["photographic film", "Geiger-Müller tube"])

mcq("S54-31", "P7.9", 2, "In a film badge, why is the film kept inside a light-proof wrapper?",
    [o("So only ionising radiation darkens it", True), o("So radiation cannot reach the film", why="Beta and gamma pass through the wrapper. Light can't."),
     o("So the film does not get wet", why="The wrapper keeps out light, so only radiation darkens the film."), o("So the film darkens faster in radiation", why="The wrapper doesn't speed anything up. It keeps out light, which would also darken the film.")],
    "Light would darken the film too. The wrapper keeps light out, so only ionising radiation darkens it.", ["photographic film"])
