# Energy stars S30 (Energy stores and conservation: P4.2, P4.3) and S31 (Efficiency and Sankey diagrams: P4.4, P4.5).
# Exec'd by tools/questions/build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/energy/misconceptions.md).
# Rules: data/questions/README.md. Sankey diagrams can't be drawn, so they are given as lists of energy values or arrow widths.
# The page does not fill {placeholders} in "why" or "feedback" text, so those are written without them.


def _r(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


def _nf(x):
    """Number for display: 12000 -> '12 000', 2.50 -> '2.5', 8500 -> '8500'."""
    s = ("%.6f" % x).rstrip("0").rstrip(".")
    i, _, d = s.partition(".")
    if len(i) >= 5:
        i = i[:-3] + " " + i[-3:]
    return i + ("." + d if d else "")


def fa(x, sf=None):
    """A number as the page shows a numeric answer: whole numbers as they are, otherwise 3 s.f. (or sf), standard form from 1 000 000 or below 0.001."""
    import math
    x = float(x)
    sups = dict(zip("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻"))
    def group(t):
        w = t.split(".")[0].lstrip("-")
        return t if len(w) < 5 else t.replace(w, "{:,}".format(int(w)).replace(",", " "), 1)
    if not sf and x.is_integer() and abs(x) < 1e6:
        return group(str(int(x))).replace("-", "−")
    p = sf or 3
    if x and (abs(x) >= 1e6 or abs(x) < 1e-3):
        e = math.floor(math.log10(abs(x))); m = x / 10 ** e
        if abs(float("%.*e" % (p - 1, m))) >= 10:
            m /= 10; e += 1
        ms = "%.*f" % (p - 1, m)
        if not sf:
            ms = ms.rstrip("0").rstrip(".") if "." in ms else ms
        return ms.replace("-", "−") + " × 10" + "".join(sups[c] for c in str(e))
    t = "%.*g" % (p, x)
    if not sf:
        f = float(t); t = str(int(f)) if f.is_integer() else repr(f)
    return group(t).replace("-", "−")


def _split_by(item_id, notes, levels):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            for v in it["variants"]:
                v.pop("_b", None)


def _item(item_id):
    return next(it for it in items if it["id"] == item_id)


# =====================================================================
# S30 Energy stores and conservation
# P4.2 describe energy transfers involving energy stores (8 stores; transfers mechanically, electrically, by heating, by radiation)
# =====================================================================

mcq("S30-01", "P4.2", 1,
    "An apple falls from a branch towards the ground. Ignore air resistance. Which energy store of the apple decreases as it falls?",
    [o("Its gravitational store", True),
     o("Its kinetic store", why="The apple speeds up as it falls, so its kinetic store increases. Losing height is what empties a store."),
     o("Its elastic store", why="Nothing in the apple is stretched or squashed as it falls, so its elastic store doesn't change."),
     o("Its electrostatic store", why="The apple isn't charged, and falling doesn't move any charges, so it has no electrostatic store to change.")],
    "As the apple falls its height drops, so its gravitational store decreases. Gravity transfers that energy mechanically to its kinetic store, which increases.",
    ["gravitational store", "kinetic store"], not_with=["S30-16"])

_CH = ["Increases", "Decreases", "Stays the same"]
cols("S30-02", "P4.2", 2,
     "A skydiver with an open parachute falls at a constant speed. What happens to each energy store? Choose one answer in each column.",
     [("Gravitational store of the skydiver",
       [o("Decreases", True),
        o("Increases", why="She is getting lower all the time. Losing height makes her gravitational store decrease."),
        o("Stays the same", why="She is still losing height, so her gravitational store keeps decreasing.")]),
      ("Kinetic store of the skydiver",
       [o("Stays the same", True),
        o("Increases", why="Her speed is constant, so her kinetic store can't increase. It increases only when she speeds up."),
        o("Decreases", why="Her speed is constant, so her kinetic store doesn't change. It decreases only when she slows down.")]),
      ("Thermal store of the air",
       [o("Increases", True),
        o("Decreases", why="Air resistance does work on the air and warms it, so the thermal store of the air increases."),
        o("Stays the same", why="The energy from her gravitational store has to go somewhere. Air resistance transfers it to the thermal store of the air.")])],
     "Constant speed means her kinetic store doesn't change. Her gravitational store decreases, and air resistance transfers that energy mechanically to the thermal store of the air around her.",
     ["gravitational store", "kinetic store", "thermal store"])

cols("S30-03", "P4.2", 2,
     "A car brakes on a flat road and slows down. What happens to each energy store? Choose one answer in each column.",
     [("Kinetic store of the car",
       [o("Decreases", True),
        o("Increases", why="The car is slowing down. Less speed means a smaller kinetic store."),
        o("Stays the same", why="The car's speed is falling, so its kinetic store decreases.")]),
      ("Gravitational store of the car",
       [o("Stays the same", True),
        o("Decreases", why="The road is flat, so the car's height doesn't change. Slowing down changes its kinetic store, not its gravitational store."),
        o("Increases", why="The car doesn't get any higher on a flat road, so its gravitational store doesn't change.")]),
      ("Thermal store of the brakes",
       [o("Increases", True),
        o("Decreases", why="Friction in the brakes does work on them and they get hot, so their thermal store increases."),
        o("Stays the same", why="The car's kinetic energy has to go somewhere. Friction transfers it mechanically to the thermal store of the brakes.")])],
     "The car's kinetic store decreases. Friction between the brake pads and discs transfers this energy mechanically to the thermal store of the brakes, which get hot. On a flat road the gravitational store doesn't change.",
     ["kinetic store", "thermal store", "friction"])

multi("S30-04", "P4.2", 1, "Which of these are energy stores? Choose all that apply.",
      [o("Chemical", True), o("Magnetic", True), o("Nuclear", True), o("Electrostatic", True),
       o("Electrical", why="Electrical describes a transfer: energy is transferred electrically by a current. It isn't a store."),
       o("Mechanical", why="Mechanical describes a transfer: energy is transferred mechanically when a force moves something. It isn't a store."),
       o("Light", why="Light carries energy from place to place: a transfer by radiation, not a store."),
       o("Sound", why="Sound carries energy from place to place. The spec counts it with light as a transfer by radiation, not a store.")],
      "The eight energy stores are chemical, kinetic, gravitational, elastic, thermal, magnetic, electrostatic and nuclear. Electrical, mechanical, light and sound describe ways energy is transferred.",
      ["energy store", "energy transfer"], not_with=["S30-05", "S30-07"])

multi("S30-05", "P4.2", 1, "Which of these are ways that energy is transferred between stores? Choose all that apply.",
      [o("Electrically", True), o("Mechanically", True), o("By heating", True), o("By radiation", True),
       o("Chemically", why="Chemical is a store. Energy leaves a chemical store by one of the four transfers, for example electrically from a battery."),
       o("Kinetically", why="Kinetic is a store: the energy of a moving object. It isn't a way of transferring energy."),
       o("By gravity", why="Gravity is a force. When gravity moves an object, energy is transferred mechanically."),
       o("By magnetism", why="Magnetic is a store. When a magnetic force moves something, energy is transferred mechanically.")],
      "There are four ways to transfer energy: mechanically (a force moves something), electrically (a current), by heating, and by radiation (light and sound).",
      ["energy transfer", "mechanically", "electrically", "by heating", "by radiation"], not_with=["S30-04", "S30-07", "S30-09", "S30-10"])

twotier("S30-06", "P4.2", 2,
        "A crane lifts a crate upwards at a constant speed.",
        "Which energy store of the crate increases?",
        [o("Only its gravitational store", True),
         o("Its gravitational and kinetic stores", why="The crate's speed is constant, so its kinetic store doesn't change. Only its height increases."),
         o("Only its kinetic store", why="The crate gets higher, so its gravitational store increases. Its speed is constant, so its kinetic store stays the same.")],
        "Why?",
        [o("Its height increases but its speed does not change.", True, sup="Only its gravitational store"),
         o("It moves upwards, so both its height and its speed increase.", why="Constant speed means the speed doesn't change, so the kinetic store stays the same.", sup="Its gravitational and kinetic stores"),
         o("The force from the crane makes it go faster as it rises.", why="The crane's force balances the crate's weight, so the crate doesn't speed up. Its kinetic store stays the same.", sup="Its gravitational and kinetic stores"),
         o("Moving objects gain energy, and height is not an energy store.", why="Height matters: lifting the crate increases its gravitational store. A kinetic store increases only when the speed increases.", sup="Only its kinetic store")],
        "At a constant speed the kinetic store doesn't change. The crate gets higher, so its gravitational store increases. The energy comes from the crane's motor.",
        ["gravitational store", "kinetic store", "constant speed"], not_with=["S30-62"])

typed("S30-07", "P4.2", 1,
      "A student pushes a heavy box across the floor. Energy is transferred from the student to the box. Which of the four ways of transferring energy is this?",
      "One word or a short phrase",
      ["mechanically", "mechanical", "mechanically by a force", "by a force", "by forces", "by force", "mechanical work", "by doing work",
       "work done", "by work done", "mechanical transfer", "transferred mechanically", "by mechanical work", "mechanical working",
       "mechanically by doing work", "work done by a force"],
      ["electrically", "by heating", "heating", "by radiation", "radiation", "kinetic", "kinetic energy", "kinetic store", "chemical",
       "chemical store", "friction", "by friction", "push", "pushing", "by pushing", "heat", "thermal", "gravity", "the force of gravity", "by gravity", "kinetically",
       "mechanical store", "mechanical energy store", "the mechanical store", "mechanical store of the box"],
      ["Mechanically", "mechanicaly", "mechanical", "mechanicly", "by a force doing work", "work done by the push force", "mechanically, by a force",
       "the force does work on the box", "mechanical (a force)", "transferred mechanically", "by a force", "work done by a force",
       "mechanically by the push"],
      ["electrically", "by heating", "kinetic", "kinetic energy", "pushing", "friction", "heat", "chemical", "by radiation",
       "not mechanically", "thermal", "it is not mechanical", "kinetically",
       "mechanical store", "mechanical energy store", "the mechanical store", "the force of gravity", "gravitational", "by gravity"],
      "When a force moves an object, energy is transferred mechanically: the force does work. Here the student's push transfers energy from the student's chemical store to the box.",
      ["mechanically", "work done", "energy transfer"],
      rw={"electrically": "Energy is transferred electrically by a current. Here a force (the push) moves the box: that is transferring energy mechanically.",
          "by heating": "Heating needs a temperature difference. Here a force moves the box, so energy is transferred mechanically.",
          "heating": "Heating needs a temperature difference. Here a force moves the box, so energy is transferred mechanically.",
          "heat": "Heating needs a temperature difference. Here a force moves the box, so energy is transferred mechanically.",
          "thermal": "Thermal is a store, not a way of transferring energy. A force moving the box transfers energy mechanically.",
          "by radiation": "Radiation is light or sound. Here a force moves the box, so energy is transferred mechanically.",
          "radiation": "Radiation is light or sound. Here a force moves the box, so energy is transferred mechanically.",
          "kinetic": "Kinetic is the store the box gains. The question asks how energy is transferred: mechanically, by the push.",
          "kinetic energy": "Kinetic is the store the box gains. The question asks how energy is transferred: mechanically, by the push.",
          "kinetic store": "Kinetic is the store the box gains. The question asks how energy is transferred: mechanically, by the push.",
          "chemical": "Chemical is the store the energy comes from (the student's muscles). The transfer to the box is mechanical.",
          "chemical store": "Chemical is the store the energy comes from (the student's muscles). The transfer to the box is mechanical.",
          "friction": "Friction is a force on the box, but it is the push that transfers energy to it. Name the way: mechanically.",
          "by friction": "Friction is a force on the box, but it is the push that transfers energy to it. Name the way: mechanically.",
          "push": "A push is the force. The name for energy transferred by a force is 'mechanically'.",
          "pushing": "Pushing is the force. The name for energy transferred by a force is 'mechanically'.",
          "by pushing": "Pushing is the force. The name for energy transferred by a force is 'mechanically'.",
          "gravity": "Gravity isn't what moves the box. The student's push transfers energy mechanically.",
          "the force of gravity": "Gravity acts downwards and the box moves along the level floor, so gravity transfers no energy to it. The push does: mechanically.",
          "by gravity": "Gravity acts downwards and the box moves along the level floor, so gravity transfers no energy to it. The push does: mechanically.",
          "kinetically": "Kinetic is a store, not a way of transferring energy. A force moving the box transfers energy mechanically.",
          "mechanical store": "Mechanical is a way of transferring energy, not a store. The answer is mechanically.",
          "mechanical energy store": "Mechanical is a way of transferring energy, not a store. The answer is mechanically.",
          "the mechanical store": "Mechanical is a way of transferring energy, not a store. The answer is mechanically.",
          "mechanical store of the box": "Mechanical is a way of transferring energy, not a store. The answer is mechanically."},
      accept_if=[["mechanically"], ["mechanical"], ["force"], ["work"]],
      reject_words=["not", "electrically", "electrical", "electric", "heating", "heat", "radiation", "friction", "isnt", "store", "gravity", "gravitational"],
      not_with=["S30-04", "S30-05"])

typed("S30-08", "P4.2", 1,
      "A student stretches a spring and holds it still. Which energy store of the spring has increased?", "One or two words",
      ["elastic", "elastic store", "elastic potential", "elastic potential energy", "elastic energy", "elastic potential store",
       "EPE", "EPE store", "elastic store of the spring", "elastic potential energy store", "elastic strain energy", "elastic energy store",
       "strain energy", "strain energy store", "elastic strain", "elastic not kinetic", "elastic store not kinetic"],
      ["potential", "potential energy", "gravitational", "gravitational potential", "gravitational store", "kinetic", "kinetic store",
       "spring", "spring energy", "tension", "stretch", "mechanical", "thermal", "chemical", "strain", "plastic", "plastic store", "plastic energy"],
      ["elastic", "Elastic store", "elastik", "elastic potential energy", "EPE", "the elastic store", "elastic (potential) store", "elastic energy",
       "elasic", "elastic potential", "strain energy", "elastic strain energy", "elastic, not kinetic", "elastic store, not kinetic"],
      ["potential", "gravitational", "kinetic", "tension", "spring", "mechanical", "chemical", "not elastic", "plastic", "plastic store", "strain"],
      "Stretching or squashing an object stores energy in its elastic store. Letting go transfers it out again, for example to a kinetic store.",
      ["elastic store"],
      rw={"potential": "Which kind of potential? There are two. The stretched spring's store is elastic.",
          "potential energy": "Which kind of potential? There are two. The stretched spring's store is elastic.",
          "gravitational": "The spring hasn't been lifted. Stretching it fills its elastic store.",
          "gravitational potential": "The spring hasn't been lifted. Stretching it fills its elastic store.",
          "gravitational store": "The spring hasn't been lifted. Stretching it fills its elastic store.",
          "kinetic": "The spring is held still, so it has no kinetic store. Stretching it fills its elastic store.",
          "kinetic store": "The spring is held still, so it has no kinetic store. Stretching it fills its elastic store.",
          "spring": "Name the store: elastic.", "spring energy": "Name the store: elastic.",
          "tension": "Tension is the force in the spring. The energy is in its elastic store.",
          "stretch": "That's what happened to it. Name the store: elastic.",
          "strain": "Strain describes the stretch. Name the store: elastic (or strain energy).",
          "plastic": "Plastic means it stays bent out of shape. A stretched spring that springs back stores energy in its elastic store.",
          "plastic store": "Plastic means it stays bent out of shape. A stretched spring that springs back stores energy in its elastic store.",
          "plastic energy": "Plastic means it stays bent out of shape. A stretched spring that springs back stores energy in its elastic store.",
          "mechanical": "Mechanical describes a transfer by a force, not a store. The stretched spring's store is elastic.",
          "thermal": "The spring doesn't get noticeably warmer. Stretching it fills its elastic store.",
          "chemical": "No chemical reaction happens in the spring. Stretching it fills its elastic store."},
      accept_if=[["elastic"], ["epe"], ["strain", "energy"]], reject_words=["not", "gravitational", "kinetic", "plastic"], not_with=["S30-12"])

cols("S30-09", "P4.2", 2,
     "Sunlight falls on the solar panel of a calculator, and the calculator works. Choose one answer in each column.",
     [("Store in the Sun that decreases",
       [o("Nuclear", True),
        o("Thermal", why="The Sun stays at about the same temperature, so its thermal store isn't running down. Nuclear fusion in its core uses up its nuclear store."),
        o("Chemical", why="The Sun isn't burning fuel in a chemical reaction. It releases energy by nuclear fusion, from its nuclear store."),
        o("Gravitational", why="The Sun's energy comes from nuclear fusion in its core, so it is the nuclear store that decreases.")]),
      ("How energy gets from the Sun to the panel",
       [o("By radiation", True),
        o("Electrically", why="Energy is transferred electrically by a current in a circuit. Nothing connects the Sun to the panel: light carries the energy."),
        o("Mechanically", why="No force pushes the panel. Light from the Sun carries the energy, so it is transferred by radiation.")]),
      ("How energy gets from the panel to the calculator",
       [o("Electrically", True),
        o("By radiation", why="The panel makes a current in the calculator's circuit, so the energy is transferred electrically."),
        o("Mechanically", why="Nothing is pushed or moved: a current in the circuit carries the energy, so it is transferred electrically.")])],
     "The Sun's nuclear store decreases as nuclei fuse. Light carries the energy to the panel (by radiation), and the panel then transfers it electrically to the calculator.",
     ["nuclear store", "by radiation", "electrically"], not_with=["S30-05", "S30-10"])

mcq("S30-10", "P4.2", 2,
    "A torch is switched on. How is energy transferred from the battery to the lamp, and then from the lamp to the surroundings?",
    [o("Electrically, then by radiation", True),
     o("Electrically, then mechanically", why="The lamp doesn't push or move anything. It gives out light, which is a transfer by radiation."),
     o("By heating, then by radiation", why="The battery isn't hotter than the lamp. A current carries the energy to the lamp, so it is transferred electrically."),
     o("By heating, then mechanically", why="A current carries the energy from the battery (electrically), and the lamp gives out light (by radiation).")],
    "A current transfers energy electrically from the battery's chemical store to the lamp. The lamp transfers it by radiation (light), and also by heating, to the surroundings.",
    ["electrically", "by radiation", "chemical store"], not_with=["S30-05", "S30-09"])

mcq("S30-11", "P4.2", 2,
    "A mobile phone is plugged in to charge its battery. Which store does the useful energy go into?",
    [o("The chemical store of the battery", True),
     o("The electrostatic store of the battery", why="A battery stores energy in the chemicals inside it. Charging drives a chemical reaction, so its chemical store increases."),
     o("The thermal store of the battery", why="The battery may get a little warm, but that energy is wasted. The useful energy goes into its chemical store."),
     o("The thermal store of the charger", why="The charger does warm up, but that energy is wasted. The useful energy goes into the battery's chemical store.")],
    "Charging drives a chemical reaction in the battery, so the energy transferred electrically ends up in the battery's chemical store. Any warming of the charger or battery is wasted energy.",
    ["chemical store", "electrically"])

_BOW = ["Elastic", "Kinetic", "Chemical", "Gravitational"]
cols("S30-12", "P4.2", 1,
     "An archer pulls back a bowstring and holds it. Then she lets go and the arrow flies off horizontally. Choose one answer in each column.",
     [("Store of the bow holding the energy just before she lets go",
       [o("Elastic", True),
        o("Kinetic", why="Nothing is moving while she holds the string back. The energy is in the elastic store of the bent bow."),
        o("Chemical", why="No reaction happens in the bow. Her muscles' chemical store supplied the energy to pull the string back; now it is held in the bow's elastic store."),
        o("Gravitational", why="Nothing has been lifted. The bent bow holds the energy in its elastic store.")]),
      ("Main store of the energy as the arrow leaves the bow",
       [o("Kinetic", True),
        o("Elastic", why="The bow springs back, so its elastic store empties into the moving arrow."),
        o("Chemical", why="No chemical reaction happens in the arrow. It is moving fast, so the energy is in its kinetic store."),
        o("Gravitational", why="The arrow flies horizontally, so its height hardly changes. Its speed means the energy is in its kinetic store.")])],
     "Pulling the string back fills the elastic store of the bow. When she lets go, the bow does work on the arrow, transferring the energy mechanically to the arrow's kinetic store.",
     ["elastic store", "kinetic store"], not_with=["S30-08"])

mcq("S30-13", "P4.2", 2,
    "Two magnets attract each other. A student pulls them apart and then holds them still. Which energy stores of the two magnets have increased?",
    [o("Only their magnetic store", True),
     o("Only their kinetic store", why="The magnets are held still at the end, so they have no kinetic store. The work done pulling them apart went into their magnetic store."),
     o("Their kinetic and elastic stores", why="The magnets are held still at the end, so they have no kinetic store, and nothing has been stretched or squashed. The work done went into their magnetic store."),
     o("Their magnetic and elastic stores", why="The magnetic store does increase, but nothing has been stretched or squashed, so there is no elastic store to fill.")],
    "Pulling attracting magnets apart means doing work against the magnetic force. That energy goes into the magnetic store, ready to be released if they snap back together.",
    ["magnetic store", "work done"])

twotier("S30-14", "P4.2", 2,
        "A pendulum bob swings from side to side.",
        "At the highest point of its swing, which energy store of the bob is at its largest?",
        [o("Gravitational", True),
         o("Kinetic", why="At the highest point the bob is momentarily at rest, so its kinetic store is zero. Its kinetic store is largest at the bottom."),
         o("Both are the same size", why="At the highest point the bob is momentarily still, so its kinetic store is zero and all its energy is in its gravitational store.")],
        "Why?",
        [o("It is at its highest and is momentarily at rest there.", True, sup="Gravitational"),
         o("It has stopped speeding up there, so its speed is at its greatest.", why="The bob speeds up on the way down and is fastest at the bottom. At the highest point it is momentarily at rest.", sup="Kinetic"),
         o("Height doesn't count; it moves fastest at the ends of the swing.", why="Height does count: it sets the gravitational store. The bob is slowest at the ends of the swing, not fastest.", sup="Kinetic"),
         o("Its energy is shared equally between its stores all the time.", why="The energy swaps between the stores as it swings: at the top it is all gravitational, at the bottom mostly kinetic.", sup="Both are the same size")],
        "At each end of the swing the bob is highest and momentarily still: its gravitational store is largest and its kinetic store is zero. At the bottom it is the other way round.",
        ["gravitational store", "kinetic store"])

typed("S30-15", "P4.2", 1,
      "A gas burner heats a pan of water. Which energy store of the water increases?", "One or two words",
      ["thermal", "thermal store", "thermal energy", "thermal energy store", "thermal store of the water", "heat", "heat energy",
       "heat store", "internal", "internal energy", "thermal (heat)"],
      ["kinetic", "kinetic store", "kinetic energy of the particles", "chemical", "chemical store", "gravitational", "by heating", "heating", "temperature", "convection",
       "conduction", "potential", "it heats up", "thermal store of the pan", "the pan", "pan", "thermal store of the burner",
       "thermal store of the air", "thermal store of the gas", "the gas's thermal store", "the gas heats the water", "the gas", "gas", "it heats the water",
       "heats up", "the water heats up", "chemical store of the gas"],
      ["thermal", "Thermal store", "thermal energy", "thermel", "thermal store of water", "heat energy", "heat", "the waters thermal store", "termal store",
       "thermal (heat) energy", "internal energy", "thermal energy store of the water",
       "thermal store increases as it heats up", "heat energy from the gas", "its thermal store, as the water heats up"],
      ["kinetic", "chemical", "chemical store", "by heating", "temperature", "convection", "gravitational", "thermal decreases", "not thermal", "thermal store of the pan",
       "thermal store of the burner", "the pan heats up", "thermal store of the gas", "the gas's thermal store", "the gas heats the water", "gas", "heats up"],
      "The water gets hotter, so its thermal store increases. The energy comes from the chemical store of the gas (and oxygen) and reaches the water by heating.",
      ["thermal store", "by heating"],
      rw={"kinetic": "Its particles do move faster, but for the water as a whole the store that increases is called its thermal store.",
          "kinetic store": "Its particles do move faster, but for the water as a whole the store that increases is called its thermal store.",
          "kinetic energy of the particles": "Its particles do move faster, but for the water as a whole the store that increases is called its thermal store.",
          "chemical": "The chemical store that decreases is the gas's. The water gets hotter, so its thermal store increases.",
          "chemical store": "The chemical store that decreases is the gas's. The water gets hotter, so its thermal store increases.",
          "gravitational": "The water isn't lifted. It gets hotter, so its thermal store increases.",
          "by heating": "That's how the energy reaches the water. The question asks which store increases: the thermal store.",
          "heating": "That's how the energy reaches the water. The question asks which store increases: the thermal store.",
          "temperature": "The temperature rises because the thermal store increases. Name the store: thermal.",
          "convection": "Convection spreads the energy through the water. The question asks which store increases: the thermal store.",
          "conduction": "Conduction carries energy through the pan. The question asks which store of the water increases: the thermal store.",
          "potential": "Potential is used for gravitational and elastic stores. The water gets hotter, so its thermal store increases.",
          "it heats up": "That's what happens. Name the store that increases: thermal.",
          "thermal store of the pan": "The pan's thermal store does increase, but the question asks about the water. Its thermal store increases.",
          "the pan": "The question asks about the water. Name its store: thermal.",
          "pan": "The question asks about the water. Name its store: thermal.",
          "thermal store of the burner": "The question asks about the water. Its thermal store increases.",
          "thermal store of the air": "The question asks about the water. Its thermal store increases.",
          "the gas's thermal store": "The gas's chemical store decreases. The question asks about the water: its thermal store increases.",
          "thermal store of the gas": "The gas's chemical store decreases. The question asks about the water: its thermal store increases.",
          "chemical store of the gas": "That store decreases. The question asks which store of the water increases: its thermal store.",
          "the gas heats the water": "That says how the water gets hotter. Name the store of the water that increases: thermal.",
          "it heats the water": "That says how the water gets hotter. Name the store of the water that increases: thermal.",
          "heats up": "That's what happens. Name the store that increases: thermal.",
          "the water heats up": "That's what happens. Name the store that increases: thermal.",
          "the gas": "The gas is where the energy comes from (its chemical store). Name the store of the water that increases: thermal.",
          "gas": "The gas is where the energy comes from (its chemical store). Name the store of the water that increases: thermal."},
      accept_if=[["thermal"], ["heat"], ["internal"]],
      reject_words=["not", "chemical", "kinetic", "decreases", "heating", "gravitational", "pan", "burner", "air"])

spot("S30-16", "P4.2", 2, "A marble is dropped and falls to the floor. A student describes the energy changes as it falls.",
     ["The marble is let go from rest.", "As it falls, its gravitational store increases.", "Its kinetic store increases as it speeds up.",
      "Energy is transferred mechanically by the force of gravity."], 1,
     [o("As it falls, its gravitational store decreases.", True),
      o("As it falls, its gravitational store stays the same.", why="Its height is falling all the time, so its gravitational store decreases."),
      o("As it falls, its kinetic store decreases.", why="It speeds up as it falls, so its kinetic store increases, as the next line says. The store that decreases is gravitational."),
      o("As it falls, its kinetic store stays the same.", why="It speeds up as it falls, so its kinetic store increases. The error was about the gravitational store, which decreases.")],
     "Falling means losing height, so the gravitational store decreases. Gravity transfers that energy mechanically to the kinetic store, which increases.",
     ["gravitational store", "kinetic store"], not_with=["S30-01"])


# =====================================================================
# P4.3 use the principle of conservation of energy
# =====================================================================

mcq("S30-20", "P4.3", 1, "Which statement describes the principle of conservation of energy?",
    [o("Energy cannot be created, and it cannot be destroyed.", True),
     o("Energy can be created, but it cannot be destroyed.", why="Nothing creates energy. Burning a fuel, for example, transfers energy that was already in the fuel's chemical store."),
     o("Energy cannot be created, but it can be destroyed.", why="Wasted energy still exists. It spreads out, usually into the thermal store of the surroundings."),
     o("Energy can be created, and it can be destroyed.", why="Neither happens. Power stations and fuels only transfer energy from stores, and wasted energy still exists in the surroundings.")],
    "Energy cannot be created or destroyed. It can only be transferred from one store to another, so the total amount stays the same.",
    ["conservation of energy"], not_with=["S30-21", "S30-27", "S30-29"])

typed("S30-21", "P4.3", 1,
      "Complete the principle of conservation of energy. Energy cannot be created or …", "One word",
      ["destroyed", "be destroyed", "destroyed only transferred", "destroyed it can only be transferred", "destroyed, only transferred between stores",
       "destroy", "destroyed only transferred between stores"],
      ["lost", "removed", "used up", "used", "wasted", "transferred", "made", "changed", "stored", "dissipated", "gone", "reduced", "converted"],
      ["destroyed", "Destroyed", "destroid", "distroyed", "be destroyed", "destroyed, only transferred", "destroyed.", "destoryed"],
      ["lost", "used up", "wasted", "transferred", "dissipated", "removed", "made", "converted"],
      "Energy cannot be created or destroyed, only transferred from one store to another. So the total energy always stays the same.",
      ["conservation of energy"],
      rw={"lost": "'Lost' isn't the right word: energy that is lost to the surroundings still exists. The word is destroyed.",
          "removed": "Energy can be removed from one store and transferred to another. What can't happen is that it is destroyed.",
          "used up": "Energy is never used up; it is transferred to other stores. The word is destroyed.",
          "used": "Energy is used all the time: it is transferred to other stores. What can't happen is that it is destroyed.",
          "wasted": "Energy can be wasted: that just means it goes to stores where it isn't useful. What can't happen is that it is destroyed.",
          "transferred": "Energy can be transferred: that's the second half of the principle. It cannot be created or destroyed.",
          "made": "'Made' means the same as created, which is already in the sentence. The missing word is destroyed.",
          "changed": "Energy can change store. What can't happen is that it is destroyed.",
          "converted": "Energy can be transferred from one store to another. What can't happen is that it is destroyed.",
          "stored": "Energy can be stored. What can't happen is that it is destroyed.",
          "dissipated": "Energy can be dissipated: it spreads out into the surroundings and still exists. The word is destroyed.",
          "gone": "Energy can't vanish. The word is destroyed.",
          "reduced": "The energy in one store can be reduced, as long as another store gains it. The total can't change: energy can't be destroyed."},
      accept_if=[["destroyed"], ["destroy"]], reject_words=["not"],
      not_with=["S30-20", "S30-27", "S30-29"])

# ---- S30-22 conservation: energy in = sum of energy out (one output to find; two to subtract; kJ and J mixed) ----
v = []
for b, desc, E, outs, kj in [
        (0, "An electric motor is supplied with 500 J of energy. 320 J goes to the kinetic store of the load it moves. The rest heats the motor and the air around it. How much energy heats the motor and the air?", 500, [320], False),
        (0, "A kettle is supplied with 2400 J of energy. The thermal store of the water increases by 2050 J. The rest heats the kettle itself and the air. How much energy heats the kettle and the air?", 2400, [2050], False),
        (0, "A battery transfers 90 J of energy to the motor of a toy car. The car's kinetic store gains 36 J. The rest is dissipated to the surroundings. How much energy is dissipated?", 90, [36], False),
        (0, "A lamp is supplied with 60 J of energy. It transfers 9 J by light. The rest is transferred by heating. How much energy is transferred by heating?", 60, [9], False),
        (1, "A television is supplied with 400 J of energy. It transfers 60 J by light and 24 J by sound. The rest heats the television and the room. How much energy heats the television and the room?", 400, [60, 24], False),
        (1, "A food mixer is supplied with 750 J of energy. 450 J goes to the kinetic store of the blades and 40 J is transferred by sound. The rest heats the motor. How much energy heats the motor?", 750, [450, 40], False),
        (1, "A crane's motor is supplied with 9000 J of energy. The gravitational store of the load increases by 5400 J and 150 J is transferred by sound. The rest heats the motor and the air. How much energy heats the motor and the air?", 9000, [5400, 150], False),
        (1, "A fan is supplied with 1200 J of energy. 850 J goes to the kinetic store of the air and 50 J is transferred by sound. The rest heats the motor. How much energy heats the motor?", 1200, [850, 50], False),
        (2, "A car engine transfers 50 kJ from the chemical store of its fuel. 12 kJ goes to the car's kinetic store and 800 J is transferred by sound. The rest heats the engine and the air. How much energy, in joules, heats the engine and the air?", 50000, [12000, 800], True),
        (2, "An electric drill is supplied with 3.6 kJ of energy. The kinetic store of the drill bit gains 2.1 kJ and 150 J is transferred by sound. The rest heats the drill. How much energy, in joules, heats the drill?", 3600, [2100, 150], True),
        (2, "A lift motor is supplied with 120 kJ of energy. The gravitational store of the lift increases by 84 kJ and 2.5 kJ is transferred by sound. The rest heats the motor and the cables. How much energy, in joules, heats the motor and the cables?", 120000, [84000, 2500], True),
        (2, "A hairdryer is supplied with 24 kJ of energy. 18 kJ heats the air it blows out, 1.5 kJ goes to the kinetic store of that air, and 300 J is transferred by sound. The rest heats the hairdryer itself. How much energy, in joules, heats the hairdryer?", 24000, [18000, 1500, 300], True)]:
    ans = E - sum(outs)
    import re as _re
    kjs = _re.findall(r"([\d.]+) kJ", desc)
    d = {"_b": b, "desc": desc, "answer": _r(ans), "wa": _r(E + sum(outs)), "wb": _r(E - outs[0]),
         "sub": " − ".join(_nf(x) for x in [E] + outs), "conv": ", ".join("%s kJ = %s J" % (k, _nf(float(k) * 1000)) for k in kjs), "ans": fa(ans)}
    if b >= 1:
        d["wc"] = _r(sum(outs))
    if kj:
        d["wd"] = _r(ans / 1000)
    v.append(d)
numeric("S30-22", "P4.3", 1, "{desc}", "J", v,
        "Energy is conserved: the energy supplied equals the total of all the energy transferred out. So take all the other outputs away from the energy supplied. "
        "Use the same unit for every value: {conv}.\nEnergy = {sub}\nEnergy = {ans} J",
        ["conservation of energy", "dissipated"], wrong_from=["wa", "wb", "wc", "wd"])
_split_by("S30-22", notes=("one output to take away", "two or more outputs to take away", "kJ and J mixed"), levels=(1, 2, 3))
_item("S30-22a")["tests"]["wrong_from"] = ["wa"]
_item("S30-22b")["tests"]["wrong_from"] = ["wa", "wb", "wc"]
_item("S30-22a")["feedback"] = "Energy is conserved: the energy supplied equals the total energy transferred out. So take the energy that went to the named store away from the energy supplied.\nEnergy = {sub}\nEnergy = {ans} J"
_item("S30-22b")["feedback"] = "Energy is conserved: the energy supplied equals the total of all the energy transferred out. So take all the other outputs away from the energy supplied.\nEnergy = {sub}\nEnergy = {ans} J"

v = []
for obj, G, T in [("A ball", 12, 1.5), ("A stone", 45, 3), ("A parcel dropped from a drone", 600, 140), ("An apple", 6.0, 0.4),
                  ("A tennis ball", 3.2, 0.7), ("A bag of sand", 900, 25), ("A book", 18, 0.5), ("A coconut", 240, 16)]:
    v.append({"obj": obj, "G": _nf(G), "T": _nf(T), "g": G, "t": T, "answer": _r(G - T), "ans": fa(G - T)})
numeric("S30-23", "P4.3", 2,
        "{obj} falls from rest. As it falls, its gravitational store decreases by {G} J. Air resistance transfers {T} J to the thermal store of the air. How much energy is in its kinetic store just before it lands?",
        "J", v,
        "Energy is conserved. The energy from the gravitational store goes partly to the kinetic store and partly to the thermal store of the air.\nKinetic energy = {G} − {T}\nKinetic energy = {ans} J",
        ["conservation of energy", "gravitational store", "kinetic store"], wrong_from=["g+t", "g"])

v = []
for K0, G, K1 in [(2000, 48000, 41000), (5000, 60000, 58000), (1200, 30000, 27500), (8000, 72000, 71000),
                  (3500, 40000, 38000), (900, 25000, 21400), (6000, 90000, 84500), (2500, 36000, 33300)]:
    v.append({"K0": _nf(K0), "G": _nf(G), "K1": _nf(K1), "a": K0, "g": G, "b": K1, "answer": _r(K0 + G - K1), "ans": fa(K0 + G - K1)})
numeric("S30-24", "P4.3", 3,
        "A roller-coaster car has {K0} J in its kinetic store at the top of a slope. On the way down, its gravitational store decreases by {G} J. At the bottom, its kinetic store is {K1} J. How much energy is dissipated by friction and air resistance?",
        "J", v,
        "Energy is conserved. The energy at the start (kinetic + the gravitational energy lost) equals the energy at the end (kinetic) + energy dissipated.\n"
        "Energy dissipated = {K0} + {G} − {K1}\nEnergy dissipated = {ans} J",
        ["conservation of energy", "dissipated", "kinetic store"], wrong_from=["g-b", "b-a", "a+g"])

twotier("S30-25", "P4.3", 2,
        "A pendulum is set swinging. Each swing is a little lower than the one before, and in the end it stops.",
        "What happens to the total energy of the pendulum and its surroundings?",
        [o("It stays the same", True),
         o("It falls to zero", why="The pendulum's stores do run down, but the energy goes to the thermal store of the surroundings. Energy can't be destroyed, so the total stays the same."),
         o("It gets larger", why="Energy can't be created. The thermal energy of the surroundings came from the pendulum's stores, so the total stays the same.")],
        "Why?",
        [o("The pendulum's energy is transferred to thermal stores around it.", True, sup="It stays the same"),
         o("When the pendulum stops, all of its energy has gone.", why="The energy hasn't gone: it is in the thermal store of the air and the pivot. The total stays the same.", sup="It falls to zero"),
         o("Friction destroys some energy on each swing until none is left.", why="Friction transfers energy; it can't destroy it. The energy ends up in the thermal store of the surroundings.", sup="It falls to zero"),
         o("Friction makes new thermal energy, which adds to the energy it started with.", why="Friction doesn't make new energy. The thermal energy comes from the pendulum's stores, so the total stays the same.", sup="It gets larger")],
        "Energy is conserved. Each swing, air resistance and friction at the pivot transfer some energy mechanically to the thermal store of the surroundings. The pendulum's stores run down, but the total energy stays the same.",
        ["conservation of energy", "dissipated", "thermal store"])

mcq("S30-26", "P4.3", 2,
    "A ball is dropped onto a hard floor. At the top of each bounce, its gravitational store is smaller than it was at the top of the bounce before. What has happened to the difference?",
    [o("It has been transferred to thermal stores in the ball, floor and air.", True),
     o("It has been destroyed each time the ball has hit the hard floor.", why="Energy can't be destroyed. Each impact transfers some of it to the thermal stores of the ball and floor (some goes by sound first)."),
     o("It has been stored as elastic energy in the ball, where it stays.", why="The ball's elastic store fills as it squashes, but empties again as it springs back. The energy that doesn't come back is in thermal stores."),
     o("It has been used up by the force of gravity pulling the ball down.", why="Gravity transfers energy between the gravitational and kinetic stores. It doesn't use energy up.")],
    "Energy is never destroyed. Each impact, and air resistance, transfers some energy to the thermal stores of the ball, the floor and the air (some is carried away by sound first). So less is left to lift the ball.",
    ["conservation of energy", "thermal store", "dissipated"], not_with=["S30-29"])

multi("S30-27", "P4.3", 2,
      "A toy car runs on a battery until the battery is flat, and then it stops. Which statements are true? Choose all that apply.",
      [o("In the end, all the energy from the battery is in thermal stores.", True),
       o("The energy from the battery equals the useful plus the wasted energy.", True),
       o("Some energy was destroyed when the car came to a stop.", why="Energy can't be destroyed. As the car stopped, friction transferred its kinetic energy to the thermal store of the surroundings."),
       o("The motor created the kinetic energy that the car had.", why="A motor can't create energy. It transferred energy from the battery's chemical store to the car's kinetic store."),
       o("The total energy of the car and its surroundings fell as it ran.", why="Energy is conserved, so the total stays the same. It just ends up spread out in the thermal store of the surroundings.")],
      "Energy is conserved. All the energy from the battery is still somewhere: useful + wasted = energy supplied, and once the car has stopped it has all been dissipated to the thermal stores of the car and its surroundings.",
      ["conservation of energy", "dissipated", "thermal store"], not_with=["S30-20", "S30-21"])

typed("S30-28", "P4.3", 2,
      "A cyclist brakes and stops. A student says that the energy in the cyclist's kinetic store has disappeared. Which energy store has the energy actually been transferred to?",
      "A short phrase",
      ["thermal", "thermal store", "thermal store of the brakes", "thermal store of the brakes and surroundings", "thermal energy",
       "thermal store of the surroundings", "heat", "heat energy", "internal energy", "thermal energy store"],
      ["kinetic", "kinetic store", "sound", "gravitational", "gravitational store", "chemical", "chemical store", "elastic", "nowhere",
       "it disappears", "destroyed", "lost", "friction", "the brakes", "brakes", "the road", "the air", "air", "the surroundings", "surroundings",
       "lost as heat and sound", "heat lost to the surroundings", "heat lost to surroundings", "heat lost", "energy lost as heat",
       "lost as heat to the surroundings", "it becomes heat and sound", "heat and sound", "thermal and sound"],
      ["thermal", "thermal store", "thermal store of the brakes", "the brakes' thermal store", "thermal energy store of the brakes and the air",
       "heat", "heat energy in the brakes", "into thermal energy", "thermal store of the surroundings", "it heats up the brakes",
       "thermel store", "thermal (heat) store of brakes", "the brakes get hot", "kinetic to thermal store of brakes",
       "thermal store of the brakes and the air", "heat energy in the brakes and the air"],
      ["kinetic", "sound", "friction", "it disappears", "chemical store", "gravitational store", "destroyed", "the brakes", "nowhere",
       "it is not in the thermal store", "surroundings", "elastic",
       "heat lost to the surroundings", "heat lost to surroundings", "lost as heat to the surroundings", "lost as heat and sound",
       "heat lost", "energy lost as heat", "it becomes heat and sound", "thermal and sound", "heat and sound", "it is lost as heat"],
      "The energy hasn't disappeared: friction in the brakes transfers it mechanically to the thermal store of the brakes, which then heats the surroundings. Energy can't be destroyed.",
      ["conservation of energy", "thermal store", "friction"],
      rw={"kinetic": "Kinetic is the store the energy came from. It was transferred to the thermal store of the brakes.",
          "kinetic store": "Kinetic is the store the energy came from. It was transferred to the thermal store of the brakes.",
          "sound": "A little energy is carried away by sound, but sound is a transfer, not a store. Most goes to the thermal store of the brakes.",
          "gravitational": "The cyclist's height doesn't change. The energy goes to the thermal store of the brakes.",
          "gravitational store": "The cyclist's height doesn't change. The energy goes to the thermal store of the brakes.",
          "chemical": "No chemical reaction stores it. The brakes get hot: the energy is in their thermal store.",
          "chemical store": "No chemical reaction stores it. The brakes get hot: the energy is in their thermal store.",
          "elastic": "Nothing stays stretched. The brakes get hot: the energy is in their thermal store.",
          "nowhere": "Energy can't be destroyed. The brakes get hot: the energy is in their thermal store.",
          "it disappears": "Energy can't be destroyed. The brakes get hot: the energy is in their thermal store.",
          "destroyed": "Energy can't be destroyed. The brakes get hot: the energy is in their thermal store.",
          "lost": "Say where it went: the brakes get hot, so it is in their thermal store.",
          "friction": "Friction is the force that does the transferring. Name the store the energy ends up in: thermal.",
          "the brakes": "Which store of the brakes? They get hot, so say the thermal store.",
          "brakes": "Which store of the brakes? They get hot, so say the thermal store.",
          "the road": "Which store? Say the thermal store (of the brakes and surroundings).",
          "the air": "Which store of the air? Say the thermal store.", "air": "Which store of the air? Say the thermal store.",
          "the surroundings": "Which store of the surroundings? Say the thermal store.",
          "surroundings": "Which store of the surroundings? Say the thermal store.",
          "lost as heat and sound": "Energy isn't lost, and sound is a transfer, not a store. Name the store it goes to: the thermal store of the brakes and surroundings.",
          "heat lost to the surroundings": "Energy isn't lost. Name the store it goes to: the thermal store of the brakes and surroundings.",
          "heat lost to surroundings": "Energy isn't lost. Name the store it goes to: the thermal store of the brakes and surroundings.",
          "lost as heat to the surroundings": "Energy isn't lost. Name the store it goes to: the thermal store of the brakes and surroundings.",
          "heat lost": "Energy isn't lost. Name the store it goes to: the thermal store of the brakes and surroundings.",
          "energy lost as heat": "Energy isn't lost. Name the store it goes to: the thermal store of the brakes and surroundings.",
          "it becomes heat and sound": "Sound is a transfer, not a store. Name the one store the energy ends up in: the thermal store of the brakes and surroundings.",
          "heat and sound": "Sound is a transfer, not a store. Name the one store the energy ends up in: the thermal store of the brakes and surroundings.",
          "thermal and sound": "Sound is a transfer, not a store. Name the one store the energy ends up in: the thermal store of the brakes and surroundings."},
      accept_if=[["thermal"], ["heat"], ["heats"], ["internal"], ["hot"], ["warm"]],
      reject_words=["not", "chemical", "gravitational", "elastic", "destroyed", "disappears", "nowhere", "isnt", "lost", "sound"])

spot("S30-29", "P4.3", 2, "A ball is dropped from a height. It bounces back up, but not as high. A student explains why.",
     ["Before it is dropped, the ball has energy in its gravitational store.", "As it falls, this is transferred to its kinetic store.",
      "When it hits the floor, some of the energy is destroyed.", "So it has less energy to rise again and bounces lower."], 2,
     [o("When it hits the floor, some of the energy is transferred to thermal stores.", True),
      o("When it hits the floor, all of the energy is transferred to thermal stores.", why="If all of it went, the ball wouldn't bounce at all. Only some is transferred to thermal stores."),
      o("When it hits the floor, some of the energy is transferred to the ball's chemical store.", why="No chemical reaction happens when the ball hits the floor. The energy that isn't returned ends up in the thermal stores of the ball and floor."),
      o("When it hits the floor, all of the energy is transferred to the ball's chemical store.", why="No chemical reaction happens in the ball, and if all the energy went the ball wouldn't bounce at all. Only some goes, to thermal stores.")],
     "Energy is never destroyed. On impact some is transferred to the thermal stores of the ball and floor (and some by sound), so less is left to lift the ball.",
     ["conservation of energy", "thermal store"], not_with=["S30-20", "S30-21", "S30-26"])

twotier("S30-30", "P4.3", 3,
        "A car's kinetic store decreases by 200 kJ as it slows down. Its brakes include a generator that charges the car's battery.",
        "By how much can the chemical store of the battery increase?",
        [o("By less than 200 kJ", True),
         o("By exactly 200 kJ", why="Energy is conserved in total, but not all of it reaches the battery: some heats the brakes, the generator and the air."),
         o("By more than 200 kJ", why="That would create energy. The battery can gain at most what the car's kinetic store lost, and in practice less.")],
        "Why?",
        [o("Some of the energy is dissipated by heating the brakes, generator and air.", True, sup="By less than 200 kJ"),
         o("Energy is conserved, so all of the 200 kJ must end up in the battery.", why="Conserved means the total is the same, not that it all goes to one place. Some is dissipated by heating.", sup="By exactly 200 kJ"),
         o("The generator transfers all of the kinetic energy to the battery.", why="No generator does that: some energy always heats its wires and moving parts, and the brakes and air.", sup="By exactly 200 kJ"),
         o("The generator adds some energy of its own as it turns.", why="A generator can't create energy. It only transfers energy it is given.", sup="By more than 200 kJ")],
        "Energy is conserved: the 200 kJ goes partly to the battery's chemical store and partly to the thermal stores of the brakes, generator and air. So the battery gains less than 200 kJ.",
        ["conservation of energy", "dissipated", "chemical store"])


# ---- S30 Spot the error practice set ----
spot("S30-61", "P4.2", 1, "A student describes an electric kettle boiling water.",
     ["The kettle's element transfers energy to the water electrically.", "The thermal store of the water increases.",
      "Some energy also heats the kettle and the air around it."], 0,
     [o("The kettle's element transfers energy to the water by heating.", True),
      o("The kettle's element transfers energy to the water mechanically.", why="No force moves the water. A hot element warming cooler water is a transfer by heating."),
      o("The kettle's element transfers energy to the water by radiation.", why="The element sits in the water and touches it; it doesn't give out light or sound. Hot metal warming cooler water is a transfer by heating."),
      o("The kettle's element transfers energy to the water kinetically.", why="Kinetic is a store, not a way of transferring energy. The hot element heats the water.")],
     "The current is in the element, not the water, so the transfer to the water isn't electrical. Energy reaches the element electrically, then the hot element transfers it to the water by heating.",
     ["by heating", "electrically", "thermal store"], practice=True)

spot("S30-62", "P4.2", 2, "A lift is carried up by a cable. A student describes the energy changes.",
     ["The lift rises at a constant speed.", "So its kinetic store increases as it rises.", "Its gravitational store increases as it gets higher.",
      "The motor is supplied with energy electrically."], 1,
     [o("So its kinetic store stays the same as it rises.", True),
      o("So its kinetic store decreases as it rises.", why="Its speed is constant, so its kinetic store doesn't decrease either. It stays the same."),
      o("So its gravitational store stays the same as it rises.", why="It is getting higher, so its gravitational store increases. It is the kinetic store that stays the same."),
      o("So its gravitational store decreases as it rises.", why="Getting higher makes the gravitational store increase, as the next line says. The error was about the kinetic store: it stays the same.")],
     "Constant speed means the kinetic store doesn't change. Only the gravitational store increases as the lift gets higher.",
     ["kinetic store", "gravitational store", "constant speed"], practice=True, not_with=["S30-06"])

spot("S30-63", "P4.3", 2, "A ball hits a wall with 20 J in its kinetic store. It bounces back with 14 J in its kinetic store. A student works out how much energy was dissipated.",
     ["Kinetic store before = 20 J", "Kinetic store after = 14 J", "Energy dissipated = 20 + 14", "= 34 J"], 2,
     [o("Energy dissipated = 20 − 14", True),
      o("Energy dissipated = 14 − 20", why="That gives a negative answer. The ball has less energy afterwards, so take the smaller value from the larger: 20 − 14."),
      o("Energy dissipated = 20 ÷ 14", why="Dividing gives a ratio, not an amount of energy. The energy dissipated is the difference: 20 − 14."),
      o("Energy dissipated = 14 ÷ 20", why="That is the fraction kept, not an amount of energy. The energy dissipated is the difference: 20 − 14.")],
     "Energy is conserved: the 20 J before equals the 14 J after plus the energy dissipated.\nEnergy dissipated = 20 − 14\n= 6 J\nMost of it goes to thermal stores.",
     ["conservation of energy", "dissipated"], carried=[3], practice=True)

spot("S30-64", "P4.3", 2, "A battery-powered fan is switched on. A student writes about the energy.",
     ["Energy cannot be created or destroyed.", "The battery transfers 300 J to the fan electrically.", "Only 210 J ends up in the kinetic store of the air.",
      "So the other 90 J has been used up."], 3,
     [o("So the other 90 J is dissipated, mostly to thermal stores.", True),
      o("So the other 510 J is dissipated, mostly to thermal stores.", why="The useful and wasted energy add up to the 300 J supplied, so the rest is 300 − 210 = 90 J."),
      o("So the other 90 J goes back to the battery's chemical store.", why="That energy has already left the battery. It is dissipated, mostly to the thermal stores of the motor and the air."),
      o("So the other 510 J goes back to the battery's chemical store.", why="The rest is 300 − 210 = 90 J, and it doesn't go back to the battery: it is dissipated, mostly to thermal stores.")],
     "Energy can't be used up. The 90 J not transferred usefully is dissipated, mostly heating the motor and the air.",
     ["conservation of energy", "dissipated"], practice=True)


# =====================================================================
# S31 Efficiency and Sankey diagrams
# P4.4 efficiency = (useful energy output ÷ total energy output) × 100%; the total energy output equals the energy supplied
# =====================================================================

# ---- S31-01 efficiency as a percentage: useful and total given; kJ or MJ to convert; wasted energy given ----
v = []
for b, desc, U, E, raw in [
        (0, "A lamp is supplied with 200 J of energy. It transfers 30 J usefully by light.", 30, 200, None),
        (0, "An electric motor is supplied with 400 J of energy. It transfers 260 J usefully to the kinetic store of its load.", 260, 400, None),
        (0, "A kettle is supplied with 5000 J of energy. The thermal store of the water increases by 4600 J.", 4600, 5000, None),
        (0, "A fan is supplied with 120 J of energy. It transfers 84 J usefully to the kinetic store of the air.", 84, 120, None),
        (0, "A radio is supplied with 50 J of energy. It transfers 4 J usefully by sound.", 4, 50, None),
        (1, "An electric motor is supplied with 2.5 kJ of energy. It transfers 1500 J usefully to the kinetic store of its load.", 1500, 2500, (1500, 2.5)),
        (1, "A car engine transfers 80 kJ from the chemical store of its fuel. 24 000 J goes usefully to the car's kinetic store.", 24000, 80000, (24000, 80)),
        (1, "A lamp is supplied with 1.2 kJ of energy. It transfers 300 J usefully by light.", 300, 1200, (300, 1.2)),
        (1, "A diesel generator transfers 4.0 MJ from the chemical store of its fuel. Its useful output is 1400 kJ, transferred electrically.", 1400, 4000, (1400, 4.0)),
        (2, "An electric motor is supplied with 800 J of energy. It wastes 200 J by heating. The rest is useful.", 600, 800, None),
        (2, "A kettle is supplied with 240 kJ of energy. 36 kJ heats the kettle and the air instead of the water. The rest is useful.", 204, 240, None),
        (2, "A television is supplied with 500 J of energy. 420 J is wasted by heating. The rest is useful.", 80, 500, None),
        (2, "An electric drill is supplied with 1500 J of energy. 450 J is wasted by heating and sound. The rest is useful.", 1050, 1500, None)]:
    import re as _re
    km = _re.search(r"([\d.]+) (kJ|MJ)", desc)
    un = "kJ" if (km and km.group(2) == "MJ") or (b == 2 and "kJ" in desc) else "J"
    d = {"_b": b, "desc": desc, "answer": _r(U / E * 100), "wa": _r(E / U * 100), "wb": _r(U / E),
         "U": _nf(U), "E": _nf(E), "W": _nf(E - U), "un": un, "ans": fa(U / E * 100),
         "conv": ("%s %s = %s %s" % (km.group(1), km.group(2), _nf(E), un)) if km else ""}
    if raw:
        d["wc"] = _r(raw[0] / raw[1] * 100)
    if b == 2:
        d["wd"] = _r((E - U) / E * 100)
    v.append(d)
numeric("S31-01", "P4.4", 1, "{desc} What is its efficiency?", "%", v,
        "Both energies must be in the same unit: {conv}. The units cancel, so efficiency has no unit except %.\n"
        "Efficiency = (useful energy output ÷ total energy output) × 100%\nEfficiency = ({U} ÷ {E}) × 100%\nEfficiency = {ans}%",
        ["efficiency", "useful energy", "wasted energy"], wrong_from=["wa", "wb", "wc", "wd"])
_split_by("S31-01", notes=("useful and total given", "kJ or MJ to convert", "wasted energy given"), levels=(1, 2, 3))
_item("S31-01a")["tests"]["wrong_from"] = ["wa", "wb"]
_item("S31-01b")["tests"]["wrong_from"] = ["wa", "wb", "wc"]
_item("S31-01c")["tests"]["wrong_from"] = ["wa", "wb", "wd"]
_item("S31-01a")["feedback"] = "Efficiency = (useful energy output ÷ total energy output) × 100%\nEfficiency = ({U} ÷ {E}) × 100%\nEfficiency = {ans}%\nThe useful energy is always the smaller one, so the answer can't be more than 100%."
_item("S31-01c")["feedback"] = "First find the useful energy: energy supplied − energy wasted. Using the wasted energy on top gives the fraction wasted instead.\n" \
    "Useful energy = {E} − {W}\nUseful energy = {U} {un}\nEfficiency = (useful energy output ÷ total energy output) × 100%\nEfficiency = ({U} ÷ {E}) × 100%\nEfficiency = {ans}%"

v = []
for dev, E, U, uform, W in [("an electric motor", 250, 175, "to the kinetic store of its load", 75), ("a kettle", 3000, 2700, "to the thermal store of the water", 300),
                            ("a lamp", 80, 12, "by light", 68), ("a fan", 400, 260, "to the kinetic store of the air", 140),
                            ("a phone charger", 200, 170, "to the chemical store of the phone's battery", 30), ("a crane motor", 5000, 2000, "to the gravitational store of the load", 3000)]:
    v.append({"dev": dev, "E": _nf(E), "U": _nf(U), "uform": uform, "W": _nf(W), "e": E, "u": U, "w": W, "answer": _r(U / E), "ans": fa(U / E)})
numeric("S31-02", "P4.4", 2,
        "A Sankey diagram for {dev} shows these values. Input: {E} J supplied electrically. Useful output: {U} J {uform}. Wasted output: {W} J by heating. What is its efficiency? Give your answer as a decimal.",
        "", v,
        "As a decimal, efficiency is between 0 and 1; multiply by 100 only when a percentage is asked for.\n"
        "Efficiency = useful energy output ÷ total energy output\nEfficiency = {U} ÷ {E}\nEfficiency = {ans}",
        ["efficiency", "Sankey diagram"], wrong_from=["u/e*100", "e/u", "w/e", "u/w"])

# ---- S31-03 useful energy from efficiency: decimal given; percentage given; then the wasted energy ----
v = []
for b, desc, E, eff, ask in [
        (0, "An electric motor has an efficiency of 0.6. It is supplied with 500 J of energy.", 500, 0.6, "useful"),
        (0, "A lamp has an efficiency of 0.25. It is supplied with 360 J of energy.", 360, 0.25, "useful"),
        (0, "A kettle has an efficiency of 0.9. It is supplied with 4000 J of energy.", 4000, 0.9, "useful"),
        (0, "A fan has an efficiency of 0.7. It is supplied with 1500 J of energy.", 1500, 0.7, "useful"),
        (1, "An electric motor is 40% efficient. It is supplied with 600 J of energy.", 600, 0.4, "useful"),
        (1, "A car engine is 30% efficient. It transfers 9000 J from the chemical store of its fuel.", 9000, 0.3, "useful"),
        (1, "A loudspeaker is 5% efficient. It is supplied with 80 J of energy.", 80, 0.05, "useful"),
        (1, "A crane motor is 65% efficient. It is supplied with 2000 J of energy.", 2000, 0.65, "useful"),
        (2, "A motor is 30% efficient. It is supplied with 2000 J of energy.", 2000, 0.3, "wasted"),
        (2, "A lamp is 15% efficient. It is supplied with 160 J of energy.", 160, 0.15, "wasted"),
        (2, "A kettle is 85% efficient. It is supplied with 3200 J of energy.", 3200, 0.85, "wasted"),
        (2, "A drill is 60% efficient. It is supplied with 450 J of energy.", 450, 0.6, "wasted")]:
    q = " How much energy does it transfer usefully?" if ask == "useful" else " How much energy does it waste?"
    use = E * eff
    ans = use if ask == "useful" else E - use
    d = {"_b": b, "desc": desc + q, "answer": _r(ans), "wa": _r(E / eff), "wb": _r(E * eff * 100),
         "E": _nf(E), "eff": "%g" % eff, "pc": "%g" % (eff * 100), "use": fa(use), "ans": fa(ans)}
    if ask == "useful":
        d["wc"] = _r(E - use)
    else:
        d["wc"] = _r(use)
        d["wd"] = _r(E + use)
    v.append(d)
numeric("S31-03", "P4.4", 1, "{desc}", "J", v,
        "Use the efficiency as a decimal.\nEfficiency = useful energy output ÷ total energy output\n{eff} = useful energy output ÷ {E}\nUseful energy output = {eff} × {E}\nUseful energy output = {ans} J",
        ["efficiency", "useful energy", "wasted energy"], wrong_from=["wa", "wb", "wc", "wd"])
_split_by("S31-03", notes=("efficiency as a decimal", "efficiency as a percentage", "find the wasted energy"), levels=(1, 2, 3))
_item("S31-03a")["tests"]["wrong_from"] = ["wa", "wc"]
_item("S31-03b")["tests"]["wrong_from"] = ["wa", "wb", "wc"]
_item("S31-03a")["feedback"] = "Efficiency = useful energy output ÷ total energy output\n{eff} = useful energy output ÷ {E}\nUseful energy output = {eff} × {E}\nUseful energy output = {ans} J\n" \
    "The useful energy must be less than the energy supplied."
_item("S31-03b")["feedback"] = "Change the percentage to a decimal first: {pc}% is {eff}.\n" \
    "Efficiency = useful energy output ÷ total energy output\n{eff} = useful energy output ÷ {E}\nUseful energy output = {eff} × {E}\nUseful energy output = {ans} J"
_item("S31-03c")["feedback"] = "First find the useful energy, with the efficiency as a decimal ({pc}% is {eff}). Then take it away from the energy supplied: don't stop at the useful energy.\n" \
    "Efficiency = useful energy output ÷ total energy output\n{eff} = useful energy output ÷ {E}\nUseful energy output = {eff} × {E}\nUseful energy output = {use} J\n" \
    "Wasted energy = {E} − {use}\nWasted energy = {ans} J"

v = []
for dev, p, U, form in [("A lamp", 20, 36, "by light"), ("An electric motor", 75, 1200, "to the kinetic store of its load"),
                        ("A kettle", 90, 2700, "to the thermal store of the water"), ("A car engine", 30, 4500, "to the car's kinetic store"),
                        ("An LED lamp", 40, 18, "by light"), ("A crane motor", 60, 540, "to the gravitational store of the load"),
                        ("A fan", 80, 320, "to the kinetic store of the air"), ("A loudspeaker", 4, 2, "by sound")]:
    v.append({"dev": dev, "p": p, "U": _nf(U), "form": form, "u": U, "answer": _r(U / (p / 100)), "eff": "%g" % (p / 100), "ans": fa(U / (p / 100))})
numeric("S31-04", "P4.4", 3,
        "{dev} is {p}% efficient. It transfers {U} J of energy usefully {form}. How much energy must be supplied to it?", "J", v,
        "Use the efficiency as a decimal: {p}% is {eff}. The total energy output is the same as the energy supplied, and it must be more than the useful output.\n"
        "Efficiency = useful energy output ÷ total energy output\n{eff} = {U} ÷ total energy output\nTotal energy output = {U} ÷ {eff}\nTotal energy output = {ans} J",
        ["efficiency", "useful energy"], wrong_from=["u*p/100", "u*p", "u/p", "u*(100-p)/100"])

v = []
for dev, U, uform, W in [("a lamp", 12, "by light", 48), ("an electric motor", 90, "to the kinetic store of its load", 60),
                         ("a kettle", 450, "to the thermal store of the water", 50), ("a radio", 6, "by sound", 34),
                         ("a fan", 140, "to the kinetic store of the air", 60), ("an electric drill", 330, "to the kinetic store of the drill bit", 220),
                         ("a phone charger", 85, "to the chemical store of the battery", 15)]:
    v.append({"dev": dev, "U": _nf(U), "uform": uform, "W": _nf(W), "u": U, "w": W, "answer": _r(U / (U + W) * 100), "T": _nf(U + W), "ans": fa(U / (U + W) * 100)})
numeric("S31-05", "P4.4", 2,
        "A Sankey diagram for {dev} shows two output arrows: {U} J usefully {uform}, and {W} J wasted by heating. The input arrow has no value marked. What is the efficiency?",
        "%", v,
        "Energy is conserved, so the total energy is the useful output + the wasted output. Useful ÷ wasted is not the efficiency.\n"
        "Total energy output = {U} + {W}\nTotal energy output = {T} J\nEfficiency = (useful energy output ÷ total energy output) × 100%\nEfficiency = ({U} ÷ {T}) × 100%\nEfficiency = {ans}%",
        ["efficiency", "Sankey diagram", "conservation of energy"], wrong_from=["u/w*100", "w/(u+w)*100", "u/(u+w)"])

v = []
for y in [200, 280, 300, 350, 400, 450]:
    v.append({"y": y, "answer": _r(y / 500 * 100), "ans": fa(y / 500 * 100)})
numeric("S31-06", "P4.4", 2,
        "The graph shows the useful energy output of an electric motor for different amounts of energy supplied to it. Use the graph to find the efficiency of the motor.",
        "%", v,
        "Read any point on the line, for example at 500 J supplied: {y} J useful. The line is straight through the origin, so the efficiency is the same at every point.\n"
        "Efficiency = (useful energy output ÷ total energy output) × 100%\nEfficiency = ({y} ÷ 500) × 100%\nEfficiency = {ans}%",
        ["efficiency", "useful energy"], wrong_from=["500/y*100", "y/500", "(500-y)/500*100"],
        graph=dict(kind="line", xlabel="energy supplied in J", ylabel="useful energy output in J", xmax=500, ymax=500, xstep=100, ystep=50,
                   lines=[dict(pts=[[0, 0], [500, "{y}"]])]),
        tol=dict(abs=2))

twotier("S31-07", "P4.4", 2,
        "A student tests an electric motor. She records 450 J of energy supplied and 540 J of useful energy output.",
        "What can you conclude?",
        [o("A reading must be wrong", True),
         o("The motor is creating energy", why="Energy can't be created. A motor can't give out more energy than it is supplied with, so one of the readings must be wrong."),
         o("The motor is 120% efficient", why="No device can be more than 100% efficient: it can't give out more energy than it is supplied with. A reading must be wrong."),
         o("The motor is 83% efficient", why="83% comes from 450 ÷ 540, which puts the energy supplied on top. Efficiency is useful ÷ supplied, and here that is over 100%, which is impossible.")],
        "Why?",
        [o("The useful output can never be more than the energy supplied.", True, sup="A reading must be wrong"),
         o("A motor can be over 100% efficient when it runs very fast.", why="No device can be over 100% efficient, however fast it runs: the useful output can never be more than the energy supplied. So 540 J out from 450 J in means a reading is wrong.", sup="The motor is 120% efficient"),
         o("Efficiency is always the smaller energy ÷ the larger one: 450 ÷ 540.", why="Efficiency is always useful ÷ energy supplied. Here the useful output is the larger number, which shows a reading is wrong.", sup="The motor is 83% efficient"),
         o("A spinning motor makes extra energy, so its output can be larger.", why="A motor can't make energy. It only transfers the energy it is supplied with, so its useful output must be less than the 450 J supplied.", sup="The motor is creating energy")],
        "Energy can't be created, so the useful output is always less than the energy supplied and efficiency is always less than 100%. An answer over 100% means a mistake: here, a wrong reading.",
        ["efficiency", "conservation of energy"])

twotier("S31-08", "P4.4", 2,
        "A small motor is supplied with 200 J and transfers 80 J usefully. A large motor is supplied with 1000 J and transfers 300 J usefully.",
        "Which motor is more efficient?",
        [o("The small motor", True),
         o("The large motor", why="The large motor gives more useful energy, but it is supplied with far more. Small: 80 ÷ 200 = 40%. Large: 300 ÷ 1000 = 30%."),
         o("They are equally efficient", why="Work out each one. Small: 80 ÷ 200 = 40%. Large: 300 ÷ 1000 = 30%.")],
        "Why?",
        [o("It transfers a larger fraction of its energy supply usefully.", True, sup="The small motor"),
         o("It transfers more useful energy, so it is more efficient.", why="Efficiency compares the useful energy with the energy supplied, not the useful energy alone. The large motor's fraction is smaller.", sup="The large motor"),
         o("Efficiency depends only on how much useful energy comes out.", why="Efficiency is a fraction: useful energy ÷ energy supplied. The amount alone doesn't decide it.", sup="The large motor"),
         o("Each motor wastes the same fraction of its energy supply.", why="The small motor wastes 120 of 200 J (60%); the large one wastes 700 of 1000 J (70%). Those fractions are different.", sup="They are equally efficient")],
        "Efficiency compares useful output with energy supplied.\nSmall motor: 80 ÷ 200 × 100% = 40%\nLarge motor: 300 ÷ 1000 × 100% = 30%\nThe small motor is more efficient, even though the large one gives more useful energy.",
        ["efficiency", "useful energy"])

multi("S31-09", "P4.4", 2, "An electric motor has an efficiency of 15%. Which statements are true? Choose all that apply.",
      [o("For every 100 J supplied, 85 J is wasted.", True),
       o("For each joule supplied, it transfers 0.15 J usefully.", True),
       o("For every 100 J wasted, 15 J is transferred usefully.", why="100 J is the energy supplied, not the energy wasted. For every 100 J supplied, 15 J is useful and 85 J is wasted."),
       o("Supplying more energy to it would raise its efficiency.", why="Efficiency is a fraction. More energy in gives more useful energy out, but the useful fraction stays at 15%."),
       o("It transfers 15 J usefully, whatever energy it is supplied with.", why="15% is a fraction, not an amount of energy. Supplied with 200 J, it transfers 30 J usefully.")],
      "Efficiency is the fraction of the energy supplied that is transferred usefully. 15% efficient: 15 J useful and 85 J wasted for every 100 J supplied, which is 0.15 J useful for each joule.",
      ["efficiency", "useful energy", "wasted energy"])

spot("S31-10", "P4.4", 2, "An electric motor is supplied with 2.0 kJ of energy. It transfers 1500 J usefully. A student works out its efficiency.",
     ["Efficiency = useful energy ÷ total energy supplied × 100%", "= 1500 ÷ 2.0 × 100%", "= 75 000%"], 1,
     [o("= 1500 ÷ 2000 × 100%", True),
      o("= 2000 ÷ 1500 × 100%", why="The units now match, but that is supplied ÷ useful, which gives over 100%. Useful energy goes on top."),
      o("= 1.5 ÷ 2000 × 100%", why="That changes 1500 J into kJ but leaves 2000 in J. Both energies must be in the same unit."),
      o("= 2000 ÷ 1.5 × 100%", why="Upside down, and the units are mixed. Use useful ÷ supplied, both in J: 1500 ÷ 2000.")],
     "The energies must be in the same unit.\n2.0 kJ = 2000 J\nEfficiency = 1500 ÷ 2000 × 100%\n= 75%\nAn answer over 100% always means a mistake.",
     ["efficiency", "kilojoule"], carried=[2])


# =====================================================================
# P4.5 devices and Sankey diagrams
# =====================================================================

mcq("S31-11", "P4.5", 2,
    "An electric heater is supplied with 2000 J of energy. All of it is transferred to the thermal store of the room, which is what the heater is for. What is its efficiency?",
    [o("100%", True),
     o("Less than 100%, because no device is 100% efficient", why="Heating the room is what a heater is for. If all 2000 J does that, none is wasted, so it is 100%."),
     o("50%", why="There is nothing to split in half: all 2000 J does the job the heater is for."),
     o("It can't be worked out from this", why="It can: useful energy 2000 J ÷ energy supplied 2000 J × 100% = 100%.")],
    "Whether energy is useful depends on what the device is for. For a heater, heating the room is the useful output, so if all the energy does that, the efficiency is 100%.",
    ["efficiency", "useful energy"])

mcq("S31-20", "P4.5", 1, "In a Sankey diagram, what does the width of each arrow show?",
    [o("How much energy it stands for", True),
     o("How long the transfer takes", why="Time isn't shown on a Sankey diagram. The width of each arrow shows the amount of energy."),
     o("How useful that energy is", why="Useful and wasted arrows are drawn to the same scale. The width shows the amount of energy."),
     o("How far the energy is carried", why="The length of an arrow means nothing. Its width shows the amount of energy.")],
    "A Sankey diagram is drawn to scale: the width of each arrow is proportional to the amount of energy. The input arrow's width equals the useful and wasted widths added together.",
    ["Sankey diagram"])

v = []
for s, dev, E, U in [(5, "a lamp", 100, 40), (10, "an electric motor", 200, 60), (20, "a kettle", 500, 360), (2, "a radio", 50, 14),
                     (50, "a car engine", 1000, 250), (4, "a fan", 80, 36), (25, "a crane motor", 600, 175)]:
    v.append({"s": s, "dev": dev, "E": _nf(E), "U": _nf(U), "e": E, "u": U, "answer": _r(U / s), "ans": fa(U / s)})
numeric("S31-21", "P4.5", 2,
        "A Sankey diagram is drawn on squared paper with a scale of 1 small square = {s} J. It is for {dev} that is supplied with {E} J and transfers {U} J usefully. How many small squares wide should the useful energy arrow be?",
        "small squares", v,
        "The useful arrow is drawn for the useful energy only; the input arrow is wider, and the useful and wasted widths add up to it.\n"
        "Width = energy ÷ energy per square\nWidth = {U} ÷ {s}\nWidth = {ans} small squares",
        ["Sankey diagram"], wrong_from=["e/s", "(e-u)/s", "u*s"])

v = []
for dev, wi, E, wu in [("an electric motor", 50, 2000, 15), ("a lamp", 40, 800, 6), ("a kettle", 60, 3000, 51), ("a television", 25, 500, 4),
                       ("a fan", 30, 1200, 21), ("an electric drill", 45, 900, 27)]:
    v.append({"dev": dev, "wi": wi, "E": _nf(E), "wu": wu, "e": E, "answer": _r(E * wu / wi), "epm": fa(E / wi), "ans": fa(E * wu / wi)})
numeric("S31-22", "P4.5", 3,
        "In a Sankey diagram for {dev}, the input arrow is {wi} mm wide and stands for {E} J. The useful energy arrow is {wu} mm wide. How much energy does the useful arrow stand for?",
        "J", v,
        "The diagram is drawn to scale, so find the energy each millimetre stands for.\nEnergy per mm = {E} ÷ {wi}\nEnergy per mm = {epm} J\nUseful energy = {wu} × {epm}\nUseful energy = {ans} J",
        ["Sankey diagram", "useful energy"], wrong_from=["e-e*wu/wi", "e*wi/wu", "e/wi", "wu"])

twotier("S31-23", "P4.5", 2,
        "A filament lamp and an LED lamp each give out 10 J of light every second. The filament lamp is 5% efficient and the LED lamp is 40% efficient.",
        "Which lamp needs less energy supplied to it each second?",
        [o("The LED lamp", True),
         o("The filament lamp", why="The filament lamp is less efficient: a smaller fraction of its energy supply becomes light, so it needs more energy for the same 10 J of light."),
         o("Both need the same", why="They give the same light, but a smaller fraction of the filament lamp's supply becomes light. It needs more energy supplied.")],
        "Why?",
        [o("The LED wastes a smaller fraction of its supply, so it needs less.", True, sup="The LED lamp"),
         o("Both give the same light, so both must be supplied with the same energy.", why="The light is only the useful part. The energy supplied also has to cover the wasted part, which is bigger for the filament lamp.", sup="Both need the same"),
         o("The filament lamp's heating helps it make light, so it needs less.", why="Heating is wasted energy for a lamp. The more a lamp wastes, the more energy must be supplied for the same light.", sup="The filament lamp"),
         o("The LED's efficiency is higher, so it needs more energy for the same light.", why="Higher efficiency means a bigger fraction of the energy supplied is useful, so less is needed for the same light.", sup="The filament lamp")],
        "Efficiency = useful output ÷ energy supplied. Both lamps give the same useful output (10 J of light), and a larger fraction of the LED's supply becomes light, so it needs less energy supplied. The filament lamp wastes more by heating.",
        ["efficiency", "useful energy", "wasted energy"])

typed("S31-24", "P4.5", 1,
      "Most devices waste some of the energy supplied to them. Which energy store does most wasted energy end up in?", "A short phrase",
      ["thermal store of the surroundings", "thermal", "thermal store", "thermal energy", "the thermal store of the surroundings",
       "thermal energy of the surroundings", "heat", "heat energy", "thermal energy store", "internal energy", "surroundings thermal store"],
      ["sound", "kinetic", "kinetic store", "the surroundings", "surroundings", "the air", "light", "chemical", "chemical store",
       "electrical", "destroyed", "lost", "gone", "nowhere", "by heating", "heating", "dissipated to the surroundings", "the environment", "dissipated",
       "lost as heat and sound", "heat lost to the surroundings", "heat lost to surroundings", "lost as heat", "heat lost", "thermal and sound",
       "heat and sound", "thermal and sound stores"],
      ["thermal", "thermal store of the surroundings", "thermal store of surroundings", "the surroundings' thermal store", "heat",
       "heat energy", "thermal energy store of the air", "thermal store (heat)", "thermall store", "into the thermal store of the room",
       "thermal store of the air and the device", "thermal energy of the room"],
      ["sound", "kinetic", "the surroundings", "light", "chemical", "lost", "destroyed", "by heating", "not thermal",
       "lost as heat and sound", "heat lost to the surroundings", "thermal and sound", "heat and sound", "lost as heat"],
      "Wasted energy is dissipated: it spreads out, mostly into the thermal store of the surroundings, which warm up slightly. It still exists, but it is too spread out to be useful.",
      ["wasted energy", "dissipated", "thermal store"],
      rw={"sound": "Some energy is wasted by sound, but sound is a transfer, not a store, and it soon ends up heating the surroundings. Name the store: thermal.",
          "kinetic": "Moving parts do have a kinetic store, but wasted energy ends up spread out in the thermal store of the surroundings.",
          "kinetic store": "Moving parts do have a kinetic store, but wasted energy ends up spread out in the thermal store of the surroundings.",
          "the surroundings": "That's where it goes. Name the store: the thermal store of the surroundings.",
          "surroundings": "That's where it goes. Name the store: the thermal store of the surroundings.",
          "the air": "Which store of the air? Say the thermal store (of the surroundings).",
          "light": "Light is a transfer, not a store, and for most devices little energy is wasted as light. Name the store: thermal.",
          "chemical": "No chemical reaction stores it. Wasted energy ends up in the thermal store of the surroundings.",
          "chemical store": "No chemical reaction stores it. Wasted energy ends up in the thermal store of the surroundings.",
          "electrical": "Electrical describes a transfer, not a store. Wasted energy ends up in the thermal store of the surroundings.",
          "destroyed": "Energy can't be destroyed. Wasted energy ends up in the thermal store of the surroundings.",
          "lost": "Say where it goes: the thermal store of the surroundings.",
          "gone": "Say where it goes: the thermal store of the surroundings.",
          "nowhere": "Energy can't be destroyed. Wasted energy ends up in the thermal store of the surroundings.",
          "by heating": "That's how it gets there. Name the store it ends up in: thermal.",
          "dissipated to the surroundings": "That says what happens to it. Name the store it ends up in: the thermal store of the surroundings.",
          "dissipated": "That's what happens to it. Name the store it ends up in: the thermal store of the surroundings.",
          "the environment": "That's where it goes. Name the store: the thermal store of the surroundings.",
          "heating": "That's how it gets there. Name the store it ends up in: thermal.",
          "lost as heat and sound": "Sound is a transfer, not a store, and the energy isn't lost. Name the store: thermal.",
          "heat lost to the surroundings": "The energy isn't lost: it is still there. Name the store: the thermal store of the surroundings.",
          "heat lost to surroundings": "The energy isn't lost: it is still there. Name the store: the thermal store of the surroundings.",
          "lost as heat": "The energy isn't lost: it is still there. Name the store: the thermal store of the surroundings.",
          "heat lost": "The energy isn't lost: it is still there. Name the store: the thermal store of the surroundings.",
          "thermal and sound": "Sound is a transfer, not a store. Name the one store wasted energy ends up in: thermal.",
          "heat and sound": "Sound is a transfer, not a store. Name the one store wasted energy ends up in: thermal.",
          "thermal and sound stores": "Sound is a transfer, not a store. Name the one store wasted energy ends up in: thermal."},
      accept_if=[["thermal"], ["heat"], ["internal"]],
      reject_words=["not", "chemical", "kinetic", "heating", "destroyed", "isnt", "lost", "sound"])

multi("S31-25", "P4.5", 2, "Which changes would increase the efficiency of an electric motor? Choose all that apply.",
      [o("Oiling its moving parts", True),
       o("Tightening loose screws that rattle", True),
       o("Supplying more energy to it each second", why="More energy in doesn't change the fraction that is useful. Efficiency goes up only if less of each joule is wasted."),
       o("Running it for a longer time", why="Running it longer transfers more energy overall, but the fraction that is useful stays the same."),
       o("Covering it to keep its heat in", why="Trapping the heat doesn't make that energy useful: it still isn't moving the load. Efficiency goes up only if less energy is wasted.")],
      "Efficiency rises when a smaller fraction of the energy supplied is wasted. Oil reduces friction (less heating); tight parts don't rattle (less energy wasted by sound and heating).",
      ["efficiency", "wasted energy", "friction"])

mcq("S31-26", "P4.5", 2, "Which describes the energy transfers in an electric kettle?",
    [o("Energy arrives electrically; most of it goes to the thermal store of the water.", True),
     o("Energy arrives electrically; most of it goes to the kinetic store of the water.", why="The water gets hotter rather than moving off, so most of the energy goes to its thermal store."),
     o("Energy arrives by heating; most of it goes to the thermal store of the water.", why="Energy reaches the kettle from the mains through a current, so it arrives electrically. It is the element that then heats the water."),
     o("Energy arrives by heating; most of it goes to the kinetic store of the water.", why="Energy arrives electrically, through a current from the mains, and most of it heats the water: its thermal store.")],
    "Energy reaches the kettle electrically. The heating element heats the water, so most of the energy goes to the thermal store of the water. The rest heats the kettle and the air (wasted).",
    ["electrically", "thermal store", "useful energy"])

spot("S31-27", "P4.5", 2, "A motor is supplied with 500 J and transfers 350 J usefully. A student works out the widths of the arrows for a Sankey diagram, with 1 small square = 10 J.",
     ["Input arrow width = 500 ÷ 10", "= 50 small squares", "Wasted energy = 500 + 350", "= 850 J", "Wasted arrow width = 850 ÷ 10", "= 85 small squares"], 2,
     [o("Wasted energy = 500 − 350", True),
      o("Wasted energy = 350 − 500", why="That gives a negative energy. Wasted = energy supplied − useful energy: 500 − 350."),
      o("Wasted energy = 500 ÷ 350", why="Dividing gives a ratio, not an amount of energy. Wasted = energy supplied − useful energy."),
      o("Wasted energy = 350 ÷ 500", why="That is the efficiency (0.7), not the wasted energy. Wasted = energy supplied − useful energy.")],
     "Energy supplied = useful + wasted\n500 = 350 + wasted\nWasted = 500 − 350\nWasted = 150 J\nThat is an arrow 15 small squares wide. The wasted arrow can never be wider than the input arrow.",
     ["Sankey diagram", "wasted energy"], carried=[3, 4, 5])

mcq("S31-28", "P4.5", 2, "A Sankey diagram for a device has an input arrow for 250 J and a useful output arrow for 90 J. The only other arrow is for wasted energy. How much energy does the wasted arrow stand for?",
    [o("160 J", True),
     o("340 J", why="That adds the useful energy to the input. The outputs must add up to the input, so wasted = 250 − 90."),
     o("36 J", why="36 is the efficiency as a percentage (90 ÷ 250 × 100), not an energy. Wasted = 250 − 90."),
     o("64 J", why="64 is the percentage wasted, not an energy. Wasted energy = 250 J − 90 J.")],
    "Energy is conserved, so in a Sankey diagram the output arrows always add up to the input arrow: 90 + 160 = 250 J.",
    ["Sankey diagram", "conservation of energy"])

cols("S31-31", "P4.5", 3,
     "Sankey diagrams for two kettles are drawn to the same scale. Plastic kettle: input arrow 30 mm wide, useful arrow 27 mm wide. Steel kettle: input arrow 40 mm wide, useful arrow 34 mm wide. Choose one answer in each column.",
     [("More efficient kettle",
       [o("The plastic kettle", True),
        o("The steel kettle", why="The steel kettle's useful arrow is wider, but so is its input. As a fraction: plastic 27 ÷ 30 = 90%, steel 34 ÷ 40 = 85%."),
        o("Neither: they are the same", why="Work out each fraction: plastic 27 ÷ 30 = 90%, steel 34 ÷ 40 = 85%.")]),
      ("Efficiency of the steel kettle",
       [o("85%", True),
        o("90%", why="90% is the plastic kettle (27 ÷ 30). The steel kettle is 34 ÷ 40 × 100% = 85%."),
        o("15%", why="15% is the fraction the steel kettle wastes (6 mm of 40 mm). Efficiency is the useful fraction: 85%."),
        o("118%", why="That is 40 ÷ 34, input ÷ useful. Efficiency is useful ÷ input, and it can never be more than 100%.")])],
     "Widths are to scale, so efficiency = useful width ÷ input width × 100%.\nPlastic: 27 ÷ 30 × 100% = 90%\nSteel: 34 ÷ 40 × 100% = 85%\nThe plastic kettle is more efficient.",
     ["Sankey diagram", "efficiency"])


# ---- S31 Spot the error practice set ----
spot("S31-61", "P4.4", 2, "A lamp is supplied with 60 J of energy and gives out 9 J of light. A student works out its efficiency.",
     ["Useful energy = 9 J", "Total energy supplied = 60 J", "Efficiency = 60 ÷ 9 × 100%", "= 667%"], 2,
     [o("Efficiency = 9 ÷ 60 × 100%", True),
      o("Efficiency = 9 ÷ 60 ÷ 100%", why="9 ÷ 60 = 0.15 is right, but dividing by 100 gives 0.0015, far too small. Multiply by 100% to turn the fraction 0.15 into 15%."),
      o("Efficiency = 60 ÷ 9 ÷ 100%", why="Dividing by 100 gives 0.0667, which looks small enough, but 60 ÷ 9 is still upside down. Useful energy goes on top: 9 ÷ 60."),
      o("Efficiency = (60 − 9) ÷ 60 × 100%", why="60 − 9 = 51 J is the wasted energy, so this gives the percentage wasted. The useful energy, 9 J, goes on top.")],
     "Efficiency = useful ÷ total supplied × 100%\n= 9 ÷ 60 × 100%\n= 15%\nAn answer over 100% always means a mistake.",
     ["efficiency"], carried=[3], practice=True)

spot("S31-62", "P4.4", 2, "A motor is 25% efficient. It is supplied with 1600 J. A student works out how much energy it wastes.",
     ["Efficiency = useful energy ÷ total energy supplied", "0.25 = useful energy ÷ 1600", "Useful energy = 0.25 × 1600", "= 400 J", "So the wasted energy is 400 J."], 4,
     [o("So the wasted energy is 1200 J.", True),
      o("So the wasted energy is 2000 J.", why="That adds the useful energy to the energy supplied. Wasted = 1600 − 400."),
      o("So the wasted energy is 1575 J.", why="That takes 25 from 1600, using the 25% as if it were joules. Wasted = 1600 − 400."),
      o("So the wasted energy is 75 J.", why="75% is the fraction wasted, not the energy. 75% of 1600 J = 1200 J.")],
     "Lines 1 to 4 are right: 400 J is the useful energy.\nWasted energy = energy supplied − useful energy\n= 1600 − 400\n= 1200 J\nThat is 75% of 1600 J.",
     ["efficiency", "wasted energy"], practice=True, not_with=["S31-03"])

spot("S31-63", "P4.5", 2, "A lamp is supplied with 100 J. It gives out 20 J of light and wastes 80 J by heating. A student describes its Sankey diagram.",
     ["The input arrow stands for 100 J supplied electrically.", "The useful arrow stands for 20 J of light.", "The wasted arrow stands for 80 J by heating.",
      "The useful arrow is drawn wider than the wasted arrow."], 3,
     [o("The wasted arrow is drawn four times as wide as the useful arrow.", True),
      o("The useful arrow is drawn four times as wide as the wasted arrow.", why="The useful arrow is the smaller one: 20 J against 80 J. The wider arrow is the wasted one."),
      o("The wasted arrow is drawn five times as wide as the useful arrow.", why="Five times compares the input (100 J) with the useful 20 J. The wasted arrow is 80 ÷ 20 = 4 times as wide."),
      o("The useful arrow is drawn five times as wide as the wasted arrow.", why="The useful arrow is the narrower one, and the ratio is 80 ÷ 20 = 4.")],
     "Arrow widths are to scale: 80 J wasted is 4 times 20 J useful, so the wasted arrow is 4 times as wide. Together they are as wide as the input arrow.",
     ["Sankey diagram"], practice=True)

spot("S31-64", "P4.5", 1, "A student describes the energy transfers in an electric fan.",
     ["Energy is transferred to the fan mechanically from the mains.", "The useful energy goes to the kinetic store of the air.",
      "The wasted energy heats the motor and the air.", "So the fan is less than 100% efficient."], 0,
     [o("Energy is transferred to the fan electrically from the mains.", True),
      o("Energy is transferred to the fan by heating from the mains.", why="The mains isn't hotter than the fan. A current carries the energy, so it is transferred electrically."),
      o("Energy is transferred to the fan by radiation from the mains.", why="No light or sound carries energy along the cable. A current does, so it is transferred electrically."),
      o("Energy is transferred to the fan kinetically from the mains.", why="Kinetic is a store, not a way of transferring energy. A current carries the energy from the mains, so it is transferred electrically.")],
     "A current carries energy from the mains, so it reaches the fan electrically. The motor then transfers it mechanically to the blades and the air.",
     ["electrically", "mechanically"], practice=True)
