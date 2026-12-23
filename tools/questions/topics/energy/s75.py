# Energy star S75 Power stations (P4.18, P4.19). Physics only (4PH1), examined on Paper 2P.
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (inputs t4 misconceptions.md):
# hydroelectric said to use a kinetic store; nuclear called a fossil fuel; natural gas called renewable (confused with biogas);
# turbine and generator stage muddled; renewable taken to mean 'always available' or 'recycled'; tidal, wave and
# hydroelectric confused; geothermal thought to need fossil fuels or to run out; vague 'pollution', 'climate change',
# unnamed 'greenhouse gases', cost and 'depends on the weather' given as advantages or disadvantages.
# Store and transfer names match the reviewed Energy files (S30): chemical, kinetic, gravitational, elastic, thermal,
# magnetic, electrostatic and nuclear stores; transfers mechanically, electrically, by heating and by radiation.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# The page does not fill {placeholders} in "why" or "feedback" text, so those are written without them.


def _r(x):
    return round(x, 6)


def _sp(n):
    """Number as students write it: a space every three digits from 10 000 up."""
    s = ("%f" % n).rstrip("0").rstrip(".")
    whole, _, dec = s.partition(".")
    if len(whole) > 4:
        whole = "{:,}".format(int(whole)).replace(",", " ")
    return whole + ("." + dec if dec else "")


def _split_by(item_id, notes, levels):
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            for v in it["variants"]:
                v.pop("_b", None)


# =====================================================================
# P4.18 energy transfers in generating electricity: wind, water, geothermal, solar heating, solar cells,
# fossil fuels, nuclear
# =====================================================================

typed("S75-01", "P4.18", 1, "{s} Name this device.", "One word",
      ["generator", "a generator", "electric generator", "electrical generator", "dynamo", "alternator", "ac generator",
       "the generator"],
      ["turbine", "the turbine", "motor", "electric motor", "transformer", "magnet", "coil", "magnet and coil", "battery",
       "power station", "the grid", "national grid", "cable", "wire", "transmitter", "rotor", "shaft", "engine",
       "turbine and generator", "a turbine and a generator", "the turbine and the generator", "generator and turbine",
       "turbine or generator", "turbine generator"],
      ["Generator", "generater", "genarator", "a generater", "an electrical generator", "generator (turned by the turbine)",
       "dynamo", "alternator", "AC generator", "the generator, which is turned by the turbine"],
      ["turbine", "motor", "transformer", "magnet", "coil", "battery", "power station", "engine",
       "not a generator", "rotor", "shaft", "transmitter", "turbine and generator", "the turbine and the generator", "generator and turbine"],
      "A turbine is turned by the wind, by moving water or by steam. The turbine turns a generator, which transfers the energy electrically to the grid.",
      ["generator", "turbine", "electrically"],
      rw={"turbine": "The turbine is what turns the device. The device that transfers the energy electrically is the generator.",
          "the turbine": "The turbine is what turns the device. The device that transfers the energy electrically is the generator.",
          "motor": "A motor does the opposite job: a current makes it turn. Here turning makes a current, so it is a generator.",
          "electric motor": "A motor does the opposite job: a current makes it turn. Here turning makes a current, so it is a generator.",
          "transformer": "A transformer changes the voltage of a supply that already exists. The device that turns kinetic energy into a current is the generator.",
          "magnet": "A magnet is one part of the device. Name the whole device: the generator.",
          "coil": "A coil is one part of the device. Name the whole device: the generator.",
          "magnet and coil": "Those are the parts inside it. Name the whole device: the generator.",
          "battery": "A battery stores energy in its chemical store. The device turned by the turbine is the generator.",
          "power station": "The power station is the whole building. Name the device turned by the turbine: the generator.",
          "the grid": "The grid carries the electricity away. The device that the turbine turns is the generator.",
          "national grid": "The grid carries the electricity away. The device that the turbine turns is the generator.",
          "cable": "Cables carry the electricity away. The device that the turbine turns is the generator.",
          "wire": "Wires carry the electricity away. The device that the turbine turns is the generator.",
          "transmitter": "Name the device turned by the turbine: the generator.",
          "rotor": "The rotor is a spinning part. Name the device that transfers the energy electrically: the generator.",
          "shaft": "The shaft joins the turbine to the device. Name the device: the generator.",
          "engine": "An engine burns fuel. The device turned by the turbine is the generator.",
          "turbine and generator": "Name just the device the turbine turns: the generator.",
          "a turbine and a generator": "Name just the device the turbine turns: the generator.",
          "the turbine and the generator": "Name just the device the turbine turns: the generator.",
          "generator and turbine": "Name just the device the turbine turns: the generator.",
          "turbine or generator": "Choose one: the device the turbine turns is the generator.",
          "turbine generator": "Name just the device the turbine turns: the generator."},
      accept_if=[["generator"], ["dynamo"], ["alternator"]], reject_words=["not", "motor", "transformer"],
      not_with=["S75-03", "S75-08", "S75-10", "S75-11", "S75-13"],
      variants=[{"s": "In a wind turbine, the spinning blades turn a shaft. The shaft turns a device that transfers the energy electrically to the grid."},
                {"s": "In a coal-fired power station, steam turns a turbine. The turbine turns a device that transfers the energy electrically to the grid."},
                {"s": "In a hydroelectric power station, falling water turns a turbine. The turbine turns a device that transfers the energy electrically to the grid."}])

_ST1 = ["Gravitational", "Kinetic", "Thermal", "Chemical"]
cols("S75-02a", "P4.18", 2,
     "Each power station draws its energy from a store. Which store is it? Choose one answer in each column.",
     [("Hydroelectric dam",
       [o("Gravitational", True),
        o("Kinetic", why="The water starts at rest, high up behind the dam. Its height gives it a gravitational store; it only gains a kinetic store as it falls."),
        o("Thermal", why="The water isn't hot. It is stored high up, so its energy is in its gravitational store."),
        o("Chemical", why="Nothing is burned. The water is stored high up, so its energy is in its gravitational store.")]),
      ("Wind farm",
       [o("Kinetic", True),
        o("Gravitational", why="The air isn't falling. Wind is moving air, so its energy is in its kinetic store."),
        o("Thermal", why="The turbines are turned by moving air, not by hot air. The energy is in the kinetic store of the wind."),
        o("Chemical", why="Nothing is burned. Wind is moving air, so its energy is in its kinetic store.")]),
      ("Geothermal power station",
       [o("Thermal", True),
        o("Gravitational", why="Nothing falls. Hot rocks underground heat water to make steam, so the energy comes from their thermal store."),
        o("Kinetic", why="The rocks don't move. They are hot, so the energy comes from their thermal store."),
        o("Chemical", why="Nothing is burned in a geothermal station. Hot rocks heat the water, so the energy comes from their thermal store.")])],
     "Hydroelectric: the gravitational store of water held high up. Wind: the kinetic store of moving air. Geothermal: the thermal store of hot rocks underground.",
     ["gravitational store", "kinetic store", "thermal store"], not_with=["S75-07", "S75-09", "S75-10"])

cols("S75-02b", "P4.18", 2,
     "Each power station draws its energy from a store. Which store is it? Choose one answer in each column.",
     [("Coal-fired power station",
       [o("Chemical", True),
        o("Nuclear", why="Coal is a fossil fuel. Burning it releases energy from its chemical store; only nuclear fuels such as uranium have a nuclear store that is used."),
        o("Kinetic", why="The coal doesn't move. Burning it releases energy from its chemical store."),
        o("Thermal", why="The coal isn't hot until it burns. Burning releases energy from its chemical store, which then heats the water.")]),
      ("Power station with uranium fuel",
       [o("Nuclear", True),
        o("Chemical", why="Uranium isn't burned, and it isn't a fossil fuel. Its nuclei split, releasing energy from its nuclear store."),
        o("Kinetic", why="The fuel doesn't move. Its nuclei split, releasing energy from its nuclear store."),
        o("Thermal", why="The reactor gets hot because energy is released from the uranium's nuclear store. The nuclear store is where it starts.")]),
      ("Wave power station",
       [o("Kinetic", True),
        o("Chemical", why="Nothing is burned. The moving water in the waves pushes the machine, so the energy comes from its kinetic store."),
        o("Nuclear", why="No nuclei split. The moving water in the waves pushes the machine, so the energy comes from its kinetic store."),
        o("Thermal", why="The water isn't hot. Moving water in the waves pushes the machine, so the energy comes from its kinetic store.")])],
     "Coal: the chemical store of the fuel, released by burning. Nuclear: the nuclear store of uranium, released when its nuclei split. Waves: the kinetic store of the moving water.",
     ["chemical store", "nuclear store", "kinetic store"], not_with=["S75-08", "S75-03", "S75-11"])

mcq("S75-03", "P4.18", 2,
    "In a coal-fired power station, the energy passes through three stores before it reaches the generator. Which gives these stores in the right order?",
    [o("Chemical store of the coal, then thermal store of the steam, then kinetic store of the turbine", True),
     o("Thermal store of the coal, then thermal store of the steam, then thermal store of the turbine", why="Coal is cold until it burns: its energy is in its chemical store. And the turbine's useful store is kinetic, because it spins."),
     o("Chemical store of the coal, then kinetic store of the steam, then thermal store of the turbine", why="Burning heats the water first, so the steam gains a thermal store. The useful store of the turbine is kinetic, because it spins."),
     o("Thermal store of the coal, then kinetic store of the steam, then kinetic store of the turbine", why="Coal is cold until it burns: its energy is in its chemical store. Burning it heats the water, so the steam gains a thermal store.")],
    "Burning coal transfers energy from its chemical store, by heating, to the thermal store of the water, which boils to make steam. The steam turns the turbine (kinetic store), and the generator transfers the energy electrically.",
    ["chemical store", "thermal store", "kinetic store"], not_with=["S75-11", "S75-02"])

multi("S75-04", "P4.18", 2,
      "In which of these is water heated to make steam that turns the turbines? Choose all that apply.",
      [o("Coal-fired power station", True), o("Nuclear power station", True), o("Geothermal power station", True),
       o("Hydroelectric power station", why="Water held high up falls through the turbines and turns them directly. Nothing is heated."),
       o("Wind farm", why="The wind pushes the blades round directly. No water is heated."),
       o("Tidal barrage", why="Sea water trapped behind the barrage flows through the turbines and turns them directly. Nothing is heated."),
       o("Solar cell farm", why="Solar cells have no turbine at all: energy arrives by radiation and the cells transfer it electrically.")],
      "Coal, nuclear and geothermal stations all heat water to make steam, and the steam turns the turbines. Wind, tidal and hydroelectric stations turn their turbines directly; solar cells need no turbine.",
      ["turbine", "steam", "generator"], not_with=["S75-05"])

mcq("S75-05", "P4.18", 1, "Which of these generates electricity without using a turbine?",
    [o("A solar cell farm", True),
     o("A wind farm", why="The wind pushes the blades of each turbine round, and the turbine turns a generator."),
     o("A tidal barrage", why="Water trapped behind the barrage flows through turbines, which turn generators."),
     o("A geothermal power station", why="Hot rocks make steam, and the steam turns a turbine that drives a generator.")],
    "Solar cells transfer energy from light directly: energy arrives by radiation and leaves electrically. Nothing spins, so there is no turbine or generator.",
    ["solar cell", "turbine", "by radiation", "electrically"], not_with=["S75-04"])

twotier("S75-06", "P4.18", 2,
        "In a hydroelectric power station, water held in a high reservoir flows down pipes to turbines at the bottom of the dam.",
        "Which store of the water decreases as it flows down the pipes?",
        [o("Gravitational", True),
         o("Kinetic", why="The water speeds up as it flows down, so its kinetic store increases. The store that decreases is gravitational."),
         o("Thermal", why="The water's temperature hardly changes. As it loses height, its gravitational store decreases."),
         o("Electrostatic", why="The water isn't charged, so it has no electrostatic store to lose. As it loses height, its gravitational store decreases.")],
        "Why?",
        [o("The water loses height as it flows down the pipes.", True, sup="Gravitational"),
         o("The water uses up its speed as it flows down the pipes.", why="The water speeds up on the way down, so it doesn't use up its speed. It loses height, so its gravitational store decreases.", sup="Kinetic"),
         o("Moving water's kinetic store always decreases as it flows.", why="Falling water gains speed. Its kinetic store increases while its gravitational store decreases.", sup="Kinetic"),
         o("Friction with the pipes makes the water colder.", why="Friction warms things, it doesn't cool them. The store that decreases is gravitational, because the water loses height.", sup="Thermal")],
        "Water high up has a large gravitational store. As it falls, its gravitational store decreases and its kinetic store increases. The moving water turns the turbines, which turn the generators.",
        ["gravitational store", "kinetic store", "hydroelectric"], not_with=["S75-02", "S75-10"])

typed("S75-07", "P4.18", 1,
      "In a geothermal power station, cold water is pumped down to hot rocks deep underground and comes back up as steam. Which energy store of the rocks does the power station use?",
      "One or two words",
      ["thermal", "thermal store", "thermal energy", "thermal energy store", "thermal store of the rocks", "heat", "heat energy",
       "heat store", "internal energy", "thermal (heat)", "the rocks' thermal store", "thermal store of the hot rocks"],
      ["geothermal", "geothermal energy", "geothermal store", "kinetic", "kinetic store", "chemical", "chemical store", "nuclear",
       "nuclear store", "gravitational", "gravitational store", "by heating", "heating", "steam", "magma", "lava", "temperature",
       "elastic", "potential", "potential energy", "thermal store of the water", "thermal store of the steam", "kinetic store of the steam", "hot",
       "the water's thermal store", "the steam's thermal store", "thermal energy of the water", "thermal energy of the steam",
       "thermal store of water", "thermal store of steam"],
      ["Thermal", "thermal store", "thermel", "termal store", "thermal energy store", "heat energy", "the thermal store of the hot rocks",
       "thermal (heat) energy", "internal energy", "their thermal store", "thermal energy of the rocks", "heat from the rocks",
       "thermal store which heats the water", "thermal energy, turning water to steam", "heat from the earth", "thermal, it heats the water into steam",
       "the thermal store of the rocks heats the water"],
      ["geothermal", "kinetic", "chemical", "nuclear", "gravitational", "by heating", "steam", "magma", "temperature",
       "not thermal", "thermal store of the water", "thermal store of the steam", "kinetic store of the steam", "potential",
       "the water's thermal store", "thermal energy of the steam"],
      "Hot rocks have a large thermal store. The water is heated by the rocks, boils, and the steam turns a turbine that drives a generator.",
      ["thermal store", "geothermal", "by heating"],
      rw={"geothermal": "Geothermal is the name of the resource. Name the store of the hot rocks: thermal.",
          "geothermal energy": "Geothermal is the name of the resource. Name the store of the hot rocks: thermal.",
          "geothermal store": "There is no geothermal store. Hot rocks have energy in their thermal store.",
          "kinetic": "The rocks don't move. They are hot, so the energy is in their thermal store.",
          "kinetic store": "The rocks don't move. They are hot, so the energy is in their thermal store.",
          "chemical": "Nothing is burned. The rocks are hot, so the store used is their thermal store.",
          "chemical store": "Nothing is burned. The rocks are hot, so the store used is their thermal store.",
          "nuclear": "Much of the Earth's heat does come from radioactive decay deep inside, but the store the power station draws on is the thermal store of the hot rocks.",
          "nuclear store": "Much of the Earth's heat does come from radioactive decay deep inside, but the store the power station draws on is the thermal store of the hot rocks.",
          "gravitational": "Nothing falls. The rocks are hot, so the energy is in their thermal store.",
          "gravitational store": "Nothing falls. The rocks are hot, so the energy is in their thermal store.",
          "by heating": "That is how the energy reaches the water. The question asks for the store of the rocks: thermal.",
          "heating": "That is how the energy reaches the water. The question asks for the store of the rocks: thermal.",
          "steam": "Steam is what the water becomes. Name the store of the rocks: thermal.",
          "magma": "Name a store, not a material. The hot rocks' store is thermal.",
          "lava": "Name a store, not a material. The hot rocks' store is thermal.",
          "temperature": "Temperature tells you how hot the rocks are. Name the store: thermal.",
          "elastic": "The rocks aren't stretched or squashed. They are hot, so the store is thermal.",
          "potential": "Potential is used for gravitational and elastic stores. The rocks are hot, so the store is thermal.",
          "potential energy": "Potential is used for gravitational and elastic stores. The rocks are hot, so the store is thermal.",
          "thermal store of the water": "The water's thermal store increases, but the question asks which store of the rocks is used: their thermal store.",
          "thermal store of the steam": "The steam's thermal store increases. The question asks which store of the rocks is used.",
          "kinetic store of the steam": "The question asks about the rocks. They are hot, so their thermal store is used.",
          "hot": "That describes the rocks. Name their store: thermal.",
          "the water's thermal store": "The water's thermal store increases, but the question asks which store of the rocks is used: their thermal store.",
          "the steam's thermal store": "The steam's thermal store increases. The question asks which store of the rocks is used.",
          "thermal energy of the water": "The water gains thermal energy, but the question asks which store of the rocks is used: their thermal store.",
          "thermal energy of the steam": "The steam gains thermal energy. The question asks which store of the rocks is used.",
          "thermal store of water": "The water's thermal store increases, but the question asks which store of the rocks is used: their thermal store.",
          "thermal store of steam": "The steam's thermal store increases. The question asks which store of the rocks is used."},
      accept_if=[["thermal"], ["heat", "energy"], ["heat", "store"], ["heat", "rock"], ["heat", "earth"], ["internal", "energy"]],
      reject_words=["not", "geothermal", "kinetic", "chemical", "nuclear", "gravitational"],
      not_with=["S75-02"])

cols("S75-08", "P4.18", 2,
     "A power station uses uranium fuel in a reactor to generate electricity. Choose one answer in each column.",
     [("Store the energy comes from",
       [o("Nuclear store of the uranium", True),
        o("Chemical store of the uranium", why="Uranium isn't burned, and it isn't a fossil fuel. Its nuclei split, releasing energy from its nuclear store."),
        o("Thermal store of the uranium", why="The fuel does get very hot, but that is because energy is released from its nuclear store. That is where the energy starts."),
        o("Kinetic store of the uranium", why="The fuel rods don't move. The energy comes from the nuclear store of the uranium.")]),
      ("How energy reaches the water from the reactor",
       [o("By heating", True),
        o("Electrically", why="No current carries energy to the water. The hot reactor heats the water to make steam."),
        o("Mechanically", why="Nothing pushes the water. The hot reactor heats it to make steam.")]),
      ("How the useful energy leaves the generator",
       [o("Electrically", True),
        o("By heating", why="Some energy is wasted by heating, but the useful energy leaves the generator as a current: electrically."),
        o("Mechanically", why="The turbine transfers energy mechanically to the generator. The generator sends it out as a current: electrically.")])],
     "Energy from the nuclear store of the uranium heats the water to make steam. The steam turns the turbine, and the generator transfers the energy electrically to the grid.",
     ["nuclear store", "by heating", "electrically"], not_with=["S75-02", "S75-10", "S75-11"])

cols("S75-09", "P4.18", 1,
     "The wind turns the blades of a wind turbine. Choose one answer in each column.",
     [("Store of the wind that decreases",
       [o("Kinetic", True),
        o("Gravitational", why="The air isn't falling. Wind is moving air, and it slows down as it passes the blades: its kinetic store decreases."),
        o("Thermal", why="The air isn't cooled to turn the blades. It slows down, so its kinetic store decreases."),
        o("Elastic", why="The air isn't stretched or squashed. It slows down as it passes the blades, so its kinetic store decreases.")]),
      ("How energy is transferred from the wind to the blades",
       [o("Mechanically", True),
        o("Electrically", why="No current flows between the wind and the blades. The wind pushes the blades: a force moves them, so it is mechanical."),
        o("By heating", why="The wind doesn't warm the blades. It pushes them round: a force moves them, so energy is transferred mechanically."),
        o("By radiation", why="No light or sound carries the energy. The wind pushes the blades round, so energy is transferred mechanically.")])],
     "Moving air has a kinetic store. The wind pushes the blades round, transferring energy mechanically to their kinetic store. The generator then transfers it electrically.",
     ["kinetic store", "mechanically"], not_with=["S75-02"])

spot("S75-10", "P4.18", 2, "A student describes the energy transfers in a hydroelectric power station.",
     ["Water held high behind the dam has a large gravitational store.",
      "As the water falls, energy is transferred to its kinetic store.",
      "The moving water turns the turbine, so the turbine's kinetic store increases.",
      "The generator transfers the energy from the turbine to the grid by heating."], 3,
     [o("The generator transfers the energy from the turbine to the grid electrically.", True),
      o("The generator transfers the energy from the turbine to the grid mechanically.", why="Mechanically means a force moves something. The generator sends the energy out as a current, so it is electrically."),
      o("The turbine transfers the energy from the generator to the grid electrically.", why="That mixes up the turbine and the generator. The turbine turns the generator, and the generator sends the energy to the grid."),
      o("The turbine transfers the energy from the generator to the grid mechanically.", why="That mixes up the turbine and the generator, and the transfer. The generator sends the energy to the grid electrically.")],
     "Gravitational store of the water, then its kinetic store, then the kinetic store of the turbine. The generator transfers the energy electrically to the grid. Some is wasted by heating, but that isn't the useful transfer.",
     ["gravitational store", "kinetic store", "generator", "electrically"], not_with=["S75-06", "S75-02", "S75-08"])

spot("S75-11", "P4.18", 2, "A student describes the energy transfers in a coal-fired power station.",
     ["The coal's chemical store decreases as it burns.",
      "Energy is transferred by heating to the thermal store of the water, which boils.",
      "The steam turns the turbine, so energy is transferred to the turbine's electrical store.",
      "The generator transfers the energy electrically to the grid."], 2,
     [o("The steam turns the turbine, so energy is transferred to the turbine's kinetic store.", True),
      o("The steam turns the turbine, so energy is transferred to the turbine's thermal store.", why="The turbine may warm up a little, but that is wasted. Its useful gain is in its kinetic store, because it spins."),
      o("The steam turns the turbine, so energy is transferred to the steam's kinetic store.", why="The steam loses energy as it pushes the turbine round. The store that gains is the turbine's kinetic store."),
      o("The steam turns the turbine, so energy is transferred to the steam's thermal store.", why="The steam cools as it turns the turbine, so its thermal store decreases. The turbine's kinetic store gains.")],
     "There is no electrical store: electrically is a way of transferring energy. The spinning turbine has a kinetic store, and the generator transfers that energy electrically.",
     ["kinetic store", "turbine", "electrically"], not_with=["S75-03", "S75-02", "S75-08", "S75-10"])

cols("S75-12", "P4.18", 2,
     "A solar heating system on a house roof heats water for washing. Choose one answer in each column.",
     [("How energy gets from the Sun to the panel",
       [o("By radiation", True),
        o("By conduction", why="Conduction passes energy from particle to particle, and space has almost no particles. The Sun's energy crosses space by radiation."),
        o("By convection", why="Convection needs a liquid or gas that can flow, and space is almost empty. The Sun's energy crosses space by radiation."),
        o("Electrically", why="No circuit joins the Sun to the panel. Light and infrared carry the energy, so it is transferred by radiation.")]),
      ("Store of the water that increases",
       [o("Thermal", True),
        o("Chemical", why="No chemical reaction happens in the water. It gets hotter, so its thermal store increases."),
        o("Kinetic", why="The water may flow through the pipes, but the useful change is that it gets hotter: its thermal store increases."),
        o("Gravitational", why="The water isn't lifted to store energy. It gets hotter, so its thermal store increases.")])],
     "A solar heating system makes no electricity itself. Energy from the Sun arrives by radiation and is absorbed by the panel, which heats the water: the water's thermal store increases.",
     ["by radiation", "thermal store", "solar heating"])

cols("S75-13", "P4.18", 2,
     "Much of the energy from the fuel in a coal-fired power station is wasted. Where does most of the wasted energy end up? Choose one answer in each column.",
     [("Store",
       [o("Thermal store", True),
        o("Kinetic store", why="The wasted energy doesn't keep things moving. It warms things up, so it ends up in a thermal store."),
        o("Chemical store", why="The fuel's chemical store is where the energy starts. Wasted energy warms things up, so it ends up in a thermal store."),
        o("Gravitational store", why="Nothing is lifted. Wasted energy warms things up, so it ends up in a thermal store.")]),
      ("Where the store is",
       [o("The surroundings", True),
        o("The turbine", why="Parts of the turbine do get warm, but they pass that energy on. It spreads out into the air and cooling water: the surroundings."),
        o("The generator", why="The generator does get warm, but it passes that energy on. It spreads out into the air and cooling water: the surroundings."),
        o("The national grid", why="The grid carries the useful energy away as electricity. The wasted energy spreads out into the air and cooling water: the surroundings.")])],
     "Most wasted energy leaves by heating: hot gases from the chimney, warm water from the cooling towers, and warm machinery. It ends up spread out in the thermal store of the surroundings, where it is no longer useful.",
     ["thermal store", "surroundings", "wasted energy"])

mcq("S75-14", "P4.18", 1, "Which of these is a fossil fuel?",
    [o("{f}", True),
     o("Uranium", why="Uranium is a nuclear fuel. It is mined from rocks and is non-renewable, but it isn't a fossil fuel: it didn't form from the remains of living things."),
     o("Biogas", why="Biogas is made today from rotting plant and animal waste, so it is renewable. Fossil fuels formed from remains buried millions of years ago."),
     o("Wood pellets", why="Wood comes from trees that grow today, so it is renewable. Fossil fuels formed from remains buried millions of years ago.")],
    "The fossil fuels are coal, oil and natural gas. They formed over millions of years from the remains of plants and animals, so they are non-renewable. Uranium is a nuclear fuel, not a fossil fuel.",
    ["fossil fuel", "non-renewable", "nuclear fuel"],
    variants=[{"f": "Coal"}, {"f": "Natural gas"}, {"f": "Oil"}])

# =====================================================================
# P4.19 advantages and disadvantages of large-scale electricity production from renewable and non-renewable resources
# =====================================================================

multi("S75-20", "P4.19", 1, "Which of these energy resources are renewable? Choose all that apply.",
      [o("Wind", True), o("Tides", True), o("Sunlight", True), o("Geothermal", True),
       o("Coal", why="Coal formed over millions of years. Once it is burned it is gone, so it is non-renewable."),
       o("Natural gas", why="Natural gas formed over millions of years and will run out, so it is non-renewable. Don't confuse it with biogas, which is made from waste today."),
       o("Uranium", why="Uranium is mined, and the Earth's supply will run out, so it is non-renewable."),
       o("Oil", why="Oil formed over millions of years. Once it is burned it is gone, so it is non-renewable.")],
      "Renewable resources are replaced naturally, so they won't run out: wind, tides, waves, falling water, sunlight and geothermal. Coal, oil, natural gas and nuclear fuels such as uranium are non-renewable.",
      ["renewable", "non-renewable"], not_with=["S75-21", "S75-14"])

_RN = ["Renewable", "Non-renewable"]
cols("S75-21", "P4.19", 2, "Is each resource renewable or non-renewable? Choose one answer in each column.",
     [("Natural gas",
       [o("Non-renewable", True),
        o("Renewable", why="Natural gas formed over millions of years and will run out. Biogas, made from rotting waste today, is the renewable one.")]),
      ("Uranium for a nuclear power station",
       [o("Non-renewable", True),
        o("Renewable", why="Uranium is mined, and the supply will run out. Nuclear power releases no carbon dioxide while generating, but that doesn't make it renewable.")]),
      ("Water held behind a hydroelectric dam",
       [o("Renewable", True),
        o("Non-renewable", why="Rain refills the reservoir, so the water is replaced naturally. Hydroelectric power is renewable.")]),
      ("Waves on the sea",
       [o("Renewable", True),
        o("Non-renewable", why="Waves are made by the wind, and they keep coming. They are replaced naturally, so they are renewable.")])],
     "Renewable means replaced naturally, so it won't run out. Rain refills reservoirs and the wind makes waves. Natural gas and uranium will run out, so they are non-renewable.",
     ["renewable", "non-renewable"], not_with=["S75-20", "S75-14"])

typed("S75-22", "P4.19", 1, "Wind, sunlight and the tides are renewable energy resources. What does renewable mean?", "A short phrase",
      ["it will not run out", "will not run out", "it won't run out", "it never runs out", "it does not run out", "it cannot run out",
       "it is replaced naturally", "it is replenished", "replenished naturally", "it can be replaced as fast as it is used",
       "it is replaced as quickly as it is used up", "infinite", "it is infinite", "an infinite resource", "unlimited",
       "it will never run out", "it is naturally replaced and won't run out", "it is replenished by nature", "limitless",
       "it is limitless", "endless", "it is endless", "it never ends", "it isn't used up", "it cannot be used up",
       "it is not used up", "it won't be used up", "it can be replaced", "can be replaced", "it can be replenished", "they can be replaced",
       "it can be replaced naturally", "it can be replaced by nature", "it can be replaced as it is used"],
      ["always available", "it is always available", "available all the time", "it can be recycled", "recycled", "recyclable",
       "it can be reused", "reused", "reusable", "it can be renewed", "renewed", "it can be used again", "it is clean",
       "it does not pollute", "it is green", "it is free", "it causes no pollution", "it will run out", "it runs out slowly",
       "it will not run out for a long time", "it can be made again", "it is natural", "it comes from nature",
       "it cannot be replaced", "it can't be replaced", "cannot be replaced", "can't be replaced", "it can not be replaced",
       "it is not replaced", "it isn't replaced", "not replaced", "it is never replaced", "it can never be replaced",
       "it won't be replaced", "it will not be replaced", "it cannot be replaced once used", "it can't be replaced once it is used",
       "it cannot be replenished", "it can't be replenished", "it is not replenished", "cannot be replenished",
       "it cannot be replaced naturally", "it is not replaced naturally", "they cannot be replaced", "they can't be replaced",
       "it cannot be replaced once it has been used", "once it is used it cannot be replaced", "it cannot be replaced after it is used",
       "it can't be replaced once used up", "it can run out", "it can run out eventually", "it doesn't run out quickly",
       "it does not run out quickly", "it runs out slowly over time", "it can be used up", "it can be used up eventually", "it doesn't run out fast",
       "it doesn't run out very fast", "it doesn't run out very quickly", "it does not run out fast", "it won't run out quickly",
       "it won't run out soon", "it doesn't run out as quickly",
       "they don't run out quickly", "they don't run out fast", "they do not run out quickly", "they won't run out quickly", "it does not run out very quickly", "it takes a long time to run out", "they take a long time to run out"],
      ["it wont run out", "Won't run out.", "it will never run out", "it doesnt run out", "it can't run out", "it is replaced naturally",
       "it gets replenished", "replaced by nature as fast as we use it", "infinite supply", "it is infinite and won't run out",
       "a resource that will never run out", "it is replaced naturally so it won't be used up", "it is unlimited", "replinished",
       "it is limitless", "endless", "it never ends", "it isn't used up", "it can't be used up", "it cannot be used up",
       "it can be replaced", "it can be replenished", "can be replaced", "it can be replaced naturally", "it gets replaced",
       "it is replaced naturally as fast as it is used", "it is replenished as quickly as it is used", "it can't be used up"],
      ["it is always available", "always there", "it can be recycled", "it can be reused", "it can be renewed", "it is clean",
       "it does not pollute", "it is free", "it will run out", "it will not run out for a long time", "it will run out eventually",
       "it can be recycled so it won't run out", "it can be used again", "it is natural", "it will run out one day but not for ages",
       "it cannot be replaced", "it can't be replenished", "it is not replaced", "it can't be replaced", "it is never replaced",
       "it can run out", "it can run out eventually", "it doesn't run out quickly", "it doesnt run out very quickly", "it can be used up", "it doesn't run out fast", "it won't run out soon", "they don't run out quickly", "it takes a long time to run out"],
      "Renewable means the resource is replaced naturally, as fast as we use it, so it won't run out. It doesn't mean always available: the wind doesn't always blow, and the Sun sets at night.",
      ["renewable", "non-renewable"],
      rw={"always available": "Wind isn't always available: on a calm day there is none. Renewable means replaced naturally, so it won't run out.",
          "it is always available": "Wind isn't always available: on a calm day there is none. Renewable means replaced naturally, so it won't run out.",
          "available all the time": "Sunlight isn't available at night. Renewable means replaced naturally, so it won't run out.",
          "it can be recycled": "Nothing is collected and recycled. Renewable means replaced naturally, so it won't run out.",
          "recycled": "Nothing is collected and recycled. Renewable means replaced naturally, so it won't run out.",
          "recyclable": "Nothing is collected and recycled. Renewable means replaced naturally, so it won't run out.",
          "it can be reused": "The same wind or sunlight isn't used again. New supplies keep arriving: it is replaced naturally, so it won't run out.",
          "reused": "The same wind or sunlight isn't used again. New supplies keep arriving: it is replaced naturally, so it won't run out.",
          "reusable": "The same wind or sunlight isn't used again. New supplies keep arriving: it is replaced naturally, so it won't run out.",
          "it can be renewed": "That repeats the word. Say what it means: replaced naturally, so it won't run out.",
          "renewed": "That repeats the word. Say what it means: replaced naturally, so it won't run out.",
          "it can be used again": "The same wind or sunlight isn't used again. New supplies keep arriving, so it won't run out.",
          "it is clean": "That is an advantage of some resources, not what renewable means. Renewable means it won't run out.",
          "it does not pollute": "That is an advantage of some resources, not what renewable means. Renewable means it won't run out.",
          "it is green": "That is a different idea. Renewable means it is replaced naturally, so it won't run out.",
          "it is free": "That is a different idea. Renewable means it is replaced naturally, so it won't run out.",
          "it causes no pollution": "That is an advantage of some resources, not what renewable means. Renewable means it won't run out.",
          "it will run out": "That describes non-renewable resources. Renewable resources won't run out.",
          "it runs out slowly": "That describes non-renewable resources. Renewable resources won't run out at all.",
          "it will not run out for a long time": "Fossil fuels won't run out for a while either. Renewable means it never runs out, because it is replaced naturally.",
          "it can be made again": "People don't make more wind or sunlight. It is replaced naturally, so it won't run out.",
          "it is natural": "Coal is natural too. Renewable means it is replaced naturally, so it won't run out.",
          "it comes from nature": "Coal comes from nature too. Renewable means it is replaced naturally, so it won't run out.",
          "it cannot be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it can't be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "cannot be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "can't be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it can not be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it is not replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it isn't replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "not replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it is never replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it can never be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it won't be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it will not be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it cannot be replaced once used": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it can't be replaced once it is used": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it cannot be replenished": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it can't be replenished": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it is not replenished": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "cannot be replenished": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it cannot be replaced naturally": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it is not replaced naturally": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "they cannot be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it cannot be replaced once it has been used": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "once it is used it cannot be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it cannot be replaced after it is used": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it can't be replaced once used up": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "they can't be replaced": "That describes a non-renewable resource. Renewable means it is replaced naturally, so it won't run out.",
          "it can run out": "Renewable means it will not run out: it is replaced naturally as fast as it is used.",
          "it can run out eventually": "Renewable means it will not run out: it is replaced naturally as fast as it is used.",
          "it doesn't run out quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it does not run out quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it runs out slowly over time": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it can be used up": "Renewable means it can't be used up: it is replaced naturally as fast as it is used.",
          "it can be used up eventually": "Renewable means it can't be used up: it is replaced naturally as fast as it is used.",
          "it doesn't run out fast": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it doesn't run out very fast": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it doesn't run out very quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it does not run out fast": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it won't run out quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it won't run out soon": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it doesn't run out as quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "they don't run out quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "they don't run out fast": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "they do not run out quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "they won't run out quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it does not run out very quickly": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "it takes a long time to run out": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used.",
          "they take a long time to run out": "Renewable means it will not run out at all: it is replaced naturally as fast as it is used."},
      accept_if=[["not", "run", "out"], ["never", "run", "out"], ["wont", "run", "out"], ["doesnt", "run", "out"],
                 ["cannot", "run", "out"], ["cant", "run", "out"], ["replaced"], ["replenished"], ["infinite"], ["unlimited"],
                 ["not", "used", "up"], ["never", "used", "up"], ["wont", "used", "up"], ["limitless"], ["endless"], ["never", "ends"],
                 ["never", "end"], ["isnt", "used", "up"], ["cant", "used", "up"], ["cannot", "used", "up"]],
      reject_words=["recycled", "recycle", "recycling", "reused", "reuse", "reusable", "long", "ages", "eventually", "while", "slowly", "soon"],
      not_with=["S75-24", "S75-25", "S75-28"], model="It will not run out")

typed("S75-23", "P4.19", 1,
      "Burning coal, oil and natural gas in power stations adds to global warming. Name the gas that is mainly responsible.",
      "Name the gas",
      ["carbon dioxide", "CO2", "carbon dioxide gas", "carbon dioxide (CO2)", "CO2 (carbon dioxide)", "carbon dioxide CO2"],
      ["greenhouse gas", "greenhouse gases", "a greenhouse gas", "carbon", "carbon monoxide", "sulfur dioxide", "sulphur dioxide",
       "SO2", "methane", "smoke", "oxygen", "pollution", "water vapour", "steam", "nitrogen", "hydrogen", "ozone", "nitrogen oxides",
       "carbon emissions", "fumes", "CFCs", "exhaust gas"],
      ["Carbon dioxide", "carbon dixoide", "carbon dioxde", "co2", "C O 2", "carbon-dioxide", "carbondioxide", "CO2 gas",
       "carbon dioxide and water vapour"],
      ["greenhouse gas", "greenhouse gases", "carbon", "carbon monoxide", "sulfur dioxide", "methane", "smoke", "pollution",
       "water vapour", "oxygen", "not carbon dioxide", "no carbon dioxide", "carbon emissions"],
      "Burning fossil fuels releases carbon dioxide (CO2). It traps energy in the atmosphere and adds to global warming. Exam answers need the gas named: 'greenhouse gases' or 'pollution' on its own is too vague.",
      ["carbon dioxide", "global warming", "fossil fuel"],
      rw={"greenhouse gas": "Which one? Name the gas: carbon dioxide.", "greenhouse gases": "Which one? Name the gas: carbon dioxide.",
          "a greenhouse gas": "Which one? Name the gas: carbon dioxide.",
          "carbon": "Carbon is the element in the fuel. Burning it makes the gas carbon dioxide.",
          "carbon monoxide": "Carbon monoxide is a poisonous gas from poor burning, but it isn't the main cause of global warming. That is carbon dioxide.",
          "sulfur dioxide": "Sulfur dioxide from burning coal causes acid rain. The main cause of global warming is carbon dioxide.",
          "sulphur dioxide": "Sulphur dioxide from burning coal causes acid rain. The main cause of global warming is carbon dioxide.",
          "SO2": "Sulfur dioxide from burning coal causes acid rain. The main cause of global warming is carbon dioxide.",
          "methane": "Methane is a greenhouse gas, but burning natural gas (methane) turns it into carbon dioxide. Carbon dioxide is the gas released by burning.",
          "smoke": "Smoke is tiny particles, not a gas. The gas is carbon dioxide.",
          "oxygen": "Burning uses up oxygen. It releases carbon dioxide.",
          "pollution": "Too vague: name the gas. It is carbon dioxide.",
          "water vapour": "Burning does make water vapour, but it soon falls as rain. The gas that builds up and adds to global warming is carbon dioxide.",
          "steam": "Steam is water vapour. The gas that builds up and adds to global warming is carbon dioxide.",
          "nitrogen": "Nitrogen makes up most of the air and isn't a greenhouse gas. The gas is carbon dioxide.",
          "hydrogen": "Burning fossil fuels doesn't release hydrogen gas. It releases carbon dioxide.",
          "ozone": "Ozone isn't released by burning fuel. The gas released is carbon dioxide.",
          "nitrogen oxides": "Nitrogen oxides add to acid rain. The main cause of global warming is carbon dioxide.",
          "carbon emissions": "Name the gas: carbon dioxide.",
          "fumes": "Too vague: name the gas. It is carbon dioxide.",
          "CFCs": "CFCs were used in fridges and sprays, not released by burning fuel. The gas is carbon dioxide.",
          "exhaust gas": "Name the gas: carbon dioxide."},
      accept_if=[["carbon", "dioxide"], ["co2"], ["carbondioxide"]], reject_words=["not", "no", "monoxide"])

cols("S75-24", "P4.19", 2, "Choose one advantage and one disadvantage of a nuclear power station.",
     [("Advantage",
       [o("It releases no carbon dioxide while generating.", True),
        o("Its fuel is renewable, so it will never run out.", why="Uranium is mined and the supply will run out, so nuclear fuel is non-renewable."),
        o("Its waste becomes safe as soon as it has cooled.", why="Used fuel stays radioactive for thousands of years, long after it has cooled. That is a disadvantage."),
        o("It needs no fuel once it has been built.", why="A reactor needs a steady supply of uranium fuel, which is mined and will run out.")]),
      ("Disadvantage",
       [o("Its waste stays radioactive for a very long time.", True),
        o("It releases sulfur dioxide, which causes acid rain.", why="That is a problem with burning coal. Nothing is burned in a nuclear power station."),
        o("It stops generating whenever the wind drops.", why="That is a problem with wind farms. A nuclear power station can run day and night in any weather."),
        o("It only works where hot rocks are near the surface.", why="That is a limit of geothermal power. A nuclear power station can be built in many places.")])],
     "Nuclear power releases no carbon dioxide while generating and can run at any time. But uranium is non-renewable, and the waste stays radioactive for a very long time, so it must be stored safely; radiation from it can cause cancer.",
     ["nuclear", "radioactive waste", "carbon dioxide"], not_with=["S75-35", "S75-36"])

mcq("S75-25", "P4.19", 2, "Electricity demand suddenly rises one evening. Why is a gas-fired power station better than a wind farm for meeting this?",
    [o("It can be started up quickly, at any time.", True),
     o("It releases no carbon dioxide while it generates.", why="Burning natural gas releases carbon dioxide. Wind farms are the ones that release none while generating."),
     o("Its fuel is renewable, so the supply is endless.", why="Natural gas is a fossil fuel and will run out. Don't confuse it with biogas, made from waste today."),
     o("It can store spare electricity until the evening.", why="A gas-fired power station can't store electricity: it burns gas to generate it when it is needed. It helps because it can be started up quickly.")],
    "A gas-fired power station can be started up quickly and doesn't depend on the wind, so it can follow sudden rises in demand. But it burns a non-renewable fuel and releases carbon dioxide.",
    ["demand", "start-up time", "reliable"])

mcq("S75-26", "P4.19", 1, "Which of these is a disadvantage of generating electricity with solar cells?",
    [o("They generate no electricity at night.", True),
     o("They release carbon dioxide while working.", why="Nothing is burned, so solar cells release no carbon dioxide while they generate. That is an advantage."),
     o("They use up a fuel that will run out.", why="Sunlight is free and renewable. Solar cells use no fuel."),
     o("They produce waste that is radioactive.", why="That is a problem with nuclear power. Solar cells produce no radioactive waste.")],
    "Solar cells need light, so they generate nothing at night and less on cloudy days. A large solar farm also takes up a lot of land. Say exactly what happens: 'depends on the weather' or 'expensive' on its own is too vague to earn a mark.",
    ["solar cell", "disadvantage", "renewable"])

multi("S75-27", "P4.19", 2, "Which of these are disadvantages of a large wind farm? Choose all that apply.",
      [o("It generates nothing on days with very little wind.", True),
       o("It needs a large area of land or sea.", True),
       o("It releases carbon dioxide while generating.", why="Nothing is burned in a wind turbine, so no carbon dioxide is released while it generates."),
       o("It uses up a fuel that will run out.", why="Wind is free and renewable. A wind farm uses no fuel."),
       o("It produces waste that stays radioactive.", why="That is a problem with nuclear power. Wind farms produce no radioactive waste."),
       o("It works only where hot rocks are near the surface.", why="That is a limit of geothermal power. Wind farms need windy places, such as hills or the sea.")],
      "Wind farms release no carbon dioxide and use no fuel. But they generate nothing when the wind is too light, so the output varies, and they need a lot of space because each turbine gives a fairly small output.",
      ["wind farm", "disadvantage", "renewable"])

mcq("S75-28", "P4.19", 2, "Which is an advantage of a hydroelectric power station compared with a wind farm?",
    [o("It can start generating whenever demand rises, in any weather.", True),
     o("Unlike the wind, its energy resource will not run out.", why="The wind won't run out either: both are renewable, so this isn't an advantage. A comparison must name something the wind farm can't do."),
     o("It releases no carbon dioxide at all while it is generating.", why="Neither releases carbon dioxide while generating, so this doesn't compare them."),
     o("It costs much less to build than a wind farm of the same power.", why="A dam is very expensive to build. Cost isn't an advantage here.")],
    "Water can be held behind the dam and released through the turbines when demand rises, so a hydroelectric station is reliable and quick to respond. A wind farm needs the wind to blow. A comparison must name something only one of them does.",
    ["hydroelectric", "wind farm", "reliable"], not_with=["S75-32"])

mcq("S75-29", "P4.19", 2, "A tidal barrage is built across the mouth of a river estuary. Which is a disadvantage of this?",
    [o("It can destroy the mudflats where wading birds feed.", True),
     o("It floods a whole valley in the mountains to make a lake.", why="That describes a hydroelectric dam. A tidal barrage is built across an estuary at the coast."),
     o("It stops generating on calm days when there are no waves.", why="That describes wave power. Tides rise and fall whatever the wind, so a tidal barrage still works on calm days."),
     o("It makes the estuary water too warm for fish to live in.", why="Nothing is heated in a tidal barrage: the water just flows through the turbines. The harm is to habitats such as mudflats.")],
    "A tidal barrage changes the estuary behind it, which can destroy habitats such as mudflats where wading birds feed, and block fish migration. Its output varies as the tides rise and fall, and it can only be built on suitable coasts.",
    ["tidal", "habitat", "disadvantage"], not_with=["S75-63"])

mcq("S75-30", "P4.19", 2, "Why can most countries not build geothermal power stations?",
    [o("Few places have hot rocks close enough to the surface.", True),
     o("They need hot sunny weather to heat the rocks underground.", why="The rocks are heated from deep inside the Earth, not by the Sun. Geothermal power works in any weather."),
     o("They need fossil fuels to heat the rocks before they start.", why="No fuel is burned. The rocks are already hot because of heat from deep inside the Earth."),
     o("The rocks cool down for good after only a few years.", why="Heat from deep inside the Earth keeps the rocks hot, so geothermal energy is renewable.")],
    "Geothermal power needs hot rocks near the surface, usually in volcanic areas. Where it can be built it is reliable: it works day and night in any weather.",
    ["geothermal", "renewable"], not_with=["S75-31"])

twotier("S75-31", "P4.19", 3,
        "A remote island needs electricity at every hour of the day and night. It has a sunny climate, a windy coast, and volcanic rocks with hot springs.",
        "Which power station would give the most reliable supply?",
        [o("Geothermal", True),
         o("Solar cell farm", why="Solar cells generate nothing at night, so they can't supply electricity at every hour on their own."),
         o("Wind farm", why="A wind farm generates nothing when the wind drops, so it isn't reliable at every hour."),
         o("Wave power", why="Wave power varies with the weather: calm seas give little output.")],
        "Why?",
        [o("Hot rocks keep heating water to make steam, whatever the weather.", True, sup="Geothermal"),
         o("Wind is a renewable resource, so it keeps the turbines turning.", why="Renewable means it won't run out, not that it is always available. On calm days the turbines stop.", sup="Wind farm"),
         o("A sunny climate gives the cells enough light to keep working.", why="Even in a sunny climate the Sun sets every night, and solar cells generate nothing in the dark.", sup="Solar cell farm"),
         o("Geothermal energy is renewable, so the station never stops.", why="Renewable means the resource won't run out, not that the station always runs. The reason is that the hot rocks heat water day and night, whatever the weather.", sup="Geothermal")],
        "Geothermal power doesn't depend on the weather or the time of day, so where hot rocks are near the surface it gives a steady supply. Renewable doesn't mean always available: sun, wind and waves all vary.",
        ["geothermal", "reliable", "renewable"], not_with=["S75-30", "S75-22"])

mcq("S75-32", "P4.19", 3,
    "A hydroelectric power station has two lakes. At night, when demand is low, it uses electricity to pump water from the lower lake to the upper lake. Why?",
    [o("To keep energy in the raised water, ready for when it is needed", True),
     o("To generate extra electricity at night, when demand for it is low", why="Pumping uses electricity; it doesn't generate it. And when demand is low, extra electricity isn't needed: the energy is stored in the raised water for later."),
     o("To cool the turbines down, so that they run more efficiently", why="The water isn't pumped up to cool anything. Raising it stores energy in its gravitational store."),
     o("To stop the upper lake drying out, as hydroelectric power is not renewable", why="Hydroelectric power is renewable: rain refills the lakes. The water is raised to store energy.")],
    "Spare electricity at night pumps water up, storing energy in its gravitational store, like a battery. When demand is high, the water is let down through the turbines to generate quickly. Less of the spare electricity is wasted.",
    ["gravitational store", "demand", "hydroelectric"], not_with=["S75-28"])

# ---- percentage of electricity from renewable resources ----
_v = []
for b, rows in enumerate([
        [("coal", 90), ("natural gas", 60), ("wind", 50)],
        [("coal", 120), ("natural gas", 45), ("wind", 85)],
        [("coal", 150), ("natural gas", 130), ("solar cells", 120)],
        [("coal", 70), ("natural gas", 54), ("hydroelectric", 76)],
        [("coal", 60), ("natural gas", 50), ("nuclear", 40), ("wind", 30), ("hydroelectric", 20)],
        [("coal", 80), ("natural gas", 90), ("nuclear", 70), ("wind", 40), ("solar cells", 20)],
        [("coal", 35), ("natural gas", 45), ("nuclear", 60), ("wind", 42), ("hydroelectric", 18)],
        [("coal", 110), ("natural gas", 130), ("nuclear", 90), ("wind", 48), ("geothermal", 22)],
        ]):
    vals = dict(rows)
    c, g, n = vals["coal"], vals["natural gas"], vals.get("nuclear", 0)
    ren = [x for x in rows if x[0] not in ("coal", "natural gas", "nuclear")]
    r1 = ren[0][1]
    r2 = ren[1][1] if len(ren) > 1 else 0
    txt = "In one day, the power stations on an island generated this much electrical energy: " + \
          ", ".join("%s %s GJ" % (k, _sp(x)) for k, x in rows) + "."
    _v.append(dict(_b=0 if len(rows) == 3 else 1, txt=txt, c=c, g=g, n=n, r1=r1, r2=r2,
                   answer=_r(100.0 * (r1 + r2) / (c + g + n + r1 + r2))))
for c, g, n, (k1, r1), (k2, r2) in [(48, 36, 24, ("wind", 9600), ("solar cells", 2400)),
                                    (70, 55, 35, ("wind", 28000), ("hydroelectric", 12000)),
                                    (90, 75, 60, ("wind", 52500), ("solar cells", 22500)),
                                    (130, 110, 100, ("wind", 42000), ("hydroelectric", 18000))]:
    txt = ("In one day, the power stations on an island generated this much electrical energy: coal %s GJ, natural gas %s GJ, "
           "nuclear %s GJ, %s %s MJ, %s %s MJ." % (c, g, n, k1, _sp(r1), k2, _sp(r2)))
    _v.append(dict(_b=2, txt=txt, c=c, g=g, n=n, r1=r1, r2=r2, answer=_r(100.0 * (r1 + r2) / 1000 / (c + g + n + (r1 + r2) / 1000))))
numeric("S75-33", "P4.19", 2, "{txt} What percentage of this energy came from renewable resources?", "%", _v,
        "Add up the renewable resources (wind, water, solar, geothermal), divide by the total from every source and multiply by 100. Coal, natural gas and nuclear are all non-renewable. Put every value in the same unit first: 1 GJ = 1000 MJ.",
        ["renewable", "non-renewable", "percentage"],
        wrong_from=["(c+g+n)/(c+g+n+r1+r2)*100", "(r1+r2)/(c+g+n)*100", "(r1+r2+n)/(c+g+n+r1+r2)*100", "(r1+r2)/(c+g+n+r1+r2)",
                    "(r1+r2)/(c+g+n+r1+r2)*100", "(r1+r2)/(c+g+n+(r1+r2)/1000)*100", "(r1+r2)/1000/(c+g+n+r1+r2)*100",
                    "(r1+r2+1000*n)/1000/(c+g+n+(r1+r2)/1000)*100"])
_split_by("S75-33", ("one renewable source", "nuclear among the sources", "GJ and MJ mixed"), (2, 2, 3))

# ---- number of wind turbines to match a power station ----
_v = []
for P, Ps, p, f, b in [(600, "600 MW", 2, 100, 0), (450, "450 MW", 3, 100, 0), (720, "720 MW", 4, 100, 0), (500, "500 MW", 2.5, 100, 0),
                       (1200, "1.2 GW", 3, 100, 1), (1800, "1.8 GW", 2, 100, 1), (2400, "2.4 GW", 4, 100, 1), (3600, "3.6 GW", 4.5, 100, 1),
                       (600, "600 MW", 2, 30, 2), (1200, "1.2 GW", 4, 25, 2), (900, "900 MW", 3, 40, 2), (1800, "1.8 GW", 3, 40, 2)]:
    if f == 100:
        txt = ("A gas-fired power station has a power output of %s. A wind turbine has a power output of %s MW in a good wind. "
               "How many of these turbines would give the same power output?" % (Ps, _sp(p)))
    else:
        txt = ("A gas-fired power station has a steady power output of %s. A wind turbine has a power output of %s MW in a good wind, "
               "but over a year its average output is only %d%% of this. How many of these turbines would give the same average power output?" % (Ps, _sp(p), f))
    _v.append(dict(_b=b, txt=txt, P=P, Pg=P / 1000.0, p=p, f=f, answer=_r(P / (p * f / 100.0))))
numeric("S75-34", "P4.19", 2,
        "{txt}", "turbines", _v,
        "Number of turbines = power of the station ÷ power of one turbine, with both in the same unit: 1 GW is 1000 MW. If a turbine gives only part of its full output on average, use that average power. This is why wind farms need so much space.",
        ["wind farm", "power", "renewable"],
        wrong_from=["P/p", "Pg/p", "P*1000/p", "P/p*f/100", "P/(p*f)", "Pg/(p*f/100)", "P*f/100/p"])
_split_by("S75-34", ("same unit", "GW and MW", "average output"), (2, 2, 3))

spot("S75-35", "P4.19", 2, "A student compares a coal-fired power station with a nuclear power station.",
     ["Both power stations can generate electricity at any time of day.",
      "Burning coal releases carbon dioxide, which adds to global warming.",
      "The nuclear power station releases carbon dioxide too, because uranium is a fuel.",
      "The nuclear power station produces radioactive waste that must be stored for a very long time."], 2,
     [o("The nuclear power station releases no carbon dioxide while generating, because no fuel is burned.", True),
      o("The nuclear power station releases no carbon dioxide while generating, because uranium is renewable.", why="No carbon dioxide is right, but uranium is mined and will run out: it is non-renewable. The reason is that nothing is burned."),
      o("The nuclear power station releases carbon dioxide too, because uranium is a fossil fuel.", why="Uranium is a nuclear fuel, not a fossil fuel, and it isn't burned. No carbon dioxide is released while generating."),
      o("The nuclear power station releases carbon dioxide too, because uranium is burned.", why="Uranium isn't burned: its nuclei split. So no carbon dioxide is released while generating.")],
     "Nuclear power releases no carbon dioxide while generating, because nothing is burned. Its disadvantages are radioactive waste, the risk of an accident, and that uranium is non-renewable.",
     ["nuclear", "carbon dioxide", "fossil fuel"], not_with=["S75-24"])

mcq("S75-36", "P4.19", 1, "Burning coal in a power station releases sulfur dioxide. What problem does sulfur dioxide cause?",
    [o("Acid rain", True),
     o("Radioactive waste", why="Radioactive waste comes from nuclear power stations. Sulfur dioxide dissolves in rain water and makes it acidic."),
     o("Flooded valleys", why="Flooding a valley is a problem with hydroelectric dams. Sulfur dioxide dissolves in rain water and makes it acidic."),
     o("Noise from turbines", why="Noise is a complaint about wind turbines. Sulfur dioxide dissolves in rain water and makes it acidic.")],
    "Coal contains sulfur. Burning it releases sulfur dioxide, which dissolves in rain to make acid rain that damages trees, lakes and buildings. Burning coal also releases carbon dioxide, which adds to global warming.",
    ["acid rain", "sulfur dioxide", "fossil fuel"], not_with=["S75-24"])

# ---- Spot the error practice set ----
spot("S75-61", "P4.18", 2, "A student describes the energy transfers in a wind turbine.",
     ["The moving air has energy in its kinetic store.",
      "The wind pushes the blades round, transferring energy by heating.",
      "The blades spin, so their kinetic store increases.",
      "The generator transfers the energy electrically to the grid."], 1,
     [o("The wind pushes the blades round, transferring energy mechanically.", True),
      o("The wind pushes the blades round, transferring energy electrically.", why="No current flows from the wind to the blades. A force moves them, so energy is transferred mechanically."),
      o("The wind warms the blades up, transferring energy mechanically.", why="The wind doesn't warm the blades; it pushes them round. Mechanically is right, but the cause is the push."),
      o("The wind warms the blades up, transferring energy electrically.", why="The wind pushes the blades round. A force moving something transfers energy mechanically.")],
     "When a force moves something, energy is transferred mechanically. The wind's push transfers energy from its kinetic store to the kinetic store of the blades. Then the generator transfers it electrically.",
     ["mechanically", "kinetic store", "generator"], practice=True)

spot("S75-62", "P4.18", 2, "A student describes the energy transfers in a nuclear power station.",
     ["The uranium fuel burns, so its chemical store decreases.",
      "Energy is transferred by heating to the thermal store of the water, which boils.",
      "The steam turns the turbine, so the turbine's kinetic store increases.",
      "The generator transfers the energy electrically to the grid."], 0,
     [o("Uranium nuclei split, so the fuel's nuclear store decreases.", True),
      o("Uranium nuclei split, so the fuel's thermal store decreases.", why="Splitting nuclei makes the fuel hotter, so its thermal store goes up. The store that decreases is the nuclear store."),
      o("The uranium burns, so the fuel's nuclear store decreases.", why="Nuclear store is right, but uranium isn't burned. Its nuclei split."),
      o("The uranium burns, so the fuel's thermal store decreases.", why="Uranium isn't burned, and the fuel gets hotter, not cooler. Its nuclei split, so its nuclear store decreases.")],
     "In a nuclear reactor nothing burns: uranium nuclei split, releasing energy from the fuel's nuclear store. That energy heats the water to make steam, which turns the turbine and generator.",
     ["nuclear store", "by heating", "generator"], practice=True)

spot("S75-63", "P4.19", 2, "A student writes about a tidal barrage.",
     ["A tidal barrage traps sea water behind it at high tide.",
      "The water is let out through turbines as the tide falls.",
      "Its output changes through the day as the tides rise and fall.",
      "It must be built high in the mountains, beside a deep valley."], 3,
     [o("It must be built on a coast where the tide rises and falls a long way.", True),
      o("It must be built on a coast where big waves arrive every day.", why="That mixes up tidal and wave power. A tidal barrage uses the rise and fall of the tide, not waves."),
      o("It must be built far out at sea where the tide rises and falls a long way.", why="A barrage is a dam that traps water behind it, so it is built across an estuary on the coast, not far out at sea."),
      o("It must be built far out at sea where big waves arrive every day.", why="Two slips: a barrage is built across an estuary on the coast, and it uses the rise and fall of the tide, not waves.")],
     "Hydroelectric dams are built in mountain valleys. A tidal barrage is built across an estuary on a coast with a large rise and fall of tide. Don't mix up tidal, wave and hydroelectric power.",
     ["tidal", "hydroelectric", "wave"], practice=True)

spot("S75-64", "P4.19", 2, "A student compares a gas-fired power station with a solar cell farm.",
     ["The gas-fired power station can be started up quickly when demand rises.",
      "Natural gas is a renewable fuel, because more of it is always being made.",
      "The solar cell farm releases no carbon dioxide while it generates.",
      "The solar cell farm generates no electricity at night."], 1,
     [o("Natural gas is a non-renewable fuel, because it took millions of years to form.", True),
      o("Natural gas is a non-renewable fuel, because it cannot be recycled after burning.", why="Non-renewable is right, but recycling isn't the point. It took millions of years to form, so once used it is gone."),
      o("Natural gas is a renewable fuel, because it forms again from things that die today.", why="New remains would take millions of years to become gas. That is far too slow, so natural gas is non-renewable. (Biogas is renewable, but it isn't natural gas.)"),
      o("Natural gas is a renewable fuel, because it is always available when needed.", why="Being available when needed isn't what renewable means. Natural gas will run out, so it is non-renewable.")],
     "Natural gas is a fossil fuel: it took millions of years to form and will run out, so it is non-renewable. Renewable means replaced naturally, as fast as it is used.",
     ["non-renewable", "fossil fuel", "renewable"], practice=True)


# =====================================================================
# Worked working in numeric feedback (23 Dec): formula, substitute, rearrange, answer with unit.
# _wk adds display fields to each variant; xA is the answer as shown. Field names never repeat a formula's
# symbols, so a line such as "a = {Fs} ÷ {ms}" is never read as a rearranged formula.
# =====================================================================
import math as _wmath
_WSUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def _wn(x, p=3):
    """A worked-working number: p significant figures, standard form when very big or small, 10 000 with a space, − for minus."""
    x = float("%.12g" % x)
    a = abs(x)
    if a and (a >= 1e6 or a < 1e-3):
        e = _wmath.floor(_wmath.log10(a))
        m = float("%.*g" % (p, x / 10 ** e))
        if abs(m) >= 10:
            m, e = m / 10, e + 1
        return ("%g" % m).replace("-", "−") + " × 10" + str(e).translate(_WSUP)
    s = str(int(x)) if x == int(x) else ("%.*g" % (p, x))
    if "e" in s:
        s = ("%f" % float(s)).rstrip("0").rstrip(".")
    neg, s = s.startswith("-"), s.lstrip("-")
    ip, _, fp = s.partition(".")
    if len(ip) > 4:
        ip = ip[:-3] + " " + ip[-3:]
    return ("−" if neg else "") + ip + ("." + fp if fp else "")


def _wb(x, p=3):
    """_wn(x), in brackets when it is in standard form."""
    s = _wn(x, p)
    return "(" + s + ")" if "×" in s else s


def _wk(item_id, fb, fields=None):
    """Worked working for a numeric item (or its a/b/c split). fb: text, or {"a": .., "b": .., "c": ..}."""
    its = [i for i in items if i["id"] == item_id or (i["id"][:-1] == item_id and i["id"][-1] in "abc")]
    assert its, item_id
    for it in its:
        if isinstance(fb, dict) and it["id"][-1] not in fb:
            continue
        for v in it["variants"]:
            v.update(fields(v) if fields else {})
            v.setdefault("xA", _wn(v["answer"]))
        it["feedback"] = fb[it["id"][-1]] if isinstance(fb, dict) else fb


def _f33(v):
    """Display fields for the renewable percentage: every value in GJ."""
    t = v["txt"]
    rows = _wre_33.findall(r"([a-z][a-z ]+?) ([\d ]+?) (GJ|MJ)", t.split(": ", 1)[1])
    gj = [(k.strip(), float(x.replace(" ", "")) / (1000 if u == "MJ" else 1), x, u) for k, x, u in rows]
    ren = [r for r in gj if r[0] not in ("coal", "natural gas", "nuclear")]
    d = {"rl": " + ".join(_wn(r[1]) for r in ren), "Rt": _wn(sum(r[1] for r in ren)),
         "tl": " + ".join(_wn(r[1]) for r in gj), "T": _wn(sum(r[1] for r in gj))}
    d["cv"] = ("Change MJ to GJ first (1 GJ = 1000 MJ): " + " and ".join("%s MJ is %s GJ" % (r[2], _wn(r[1])) for r in gj if r[3] == "MJ") + ".\n"
               if any(r[3] == "MJ" for r in gj) else "")
    d["xA"] = _wn(v["answer"]) + "%"
    return d


import re as _wre_33
_R33 = ("{cv}Coal, natural gas and nuclear are non-renewable. Add up the renewable resources.\nRenewable energy = {rl}\nRenewable energy = {Rt} GJ\n"
        "Total energy = {tl}\nTotal energy = {T} GJ\nPercentage = ({Rt} ÷ {T}) × 100\nPercentage = {xA}")
_wk("S75-33", _R33, _f33)
for _it in items:
    if _it["id"] in ("S75-33a",):
        _it["feedback"] = (_R33.replace("Coal, natural gas and nuclear are non-renewable. Add up the renewable resources.", "Coal and natural gas are non-renewable.")
                           .replace("Renewable energy = {rl}\n", ""))

_N34 = "Number of turbines = {Pms} ÷ {pa}\nNumber of turbines = {xA}\nThis is why wind farms need so much space."
_wk("S75-34", {"a": "Both powers are in MW.\n" + _N34, "b": "{Pcv}" + _N34,
               "c": "{Pcv}Use the turbine's average output, not its full output.\nAverage output = ({f} ÷ 100) × {ps}\nAverage output = {pa} MW\n" + _N34},
    lambda v: {"Pms": _sp(v["P"]), "ps": _sp(v["p"]), "pa": _wn(v["p"] * v["f"] / 100.0) if v["f"] != 100 else _sp(v["p"]),
               "Pcv": ("%s GW is %s MW: 1 GW is 1000 MW.\n" % (_wre_33.search(r"([\d.]+) GW", v["txt"]).group(1), _sp(v["P"]))) if "GW" in v["txt"] else ""})
