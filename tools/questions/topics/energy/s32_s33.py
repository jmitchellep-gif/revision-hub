# Energy stars S32 Conduction, convection and radiation (P4.6, P4.7, P4.9) and S33 Radiation and insulation (P4.8, P4.10).
# Exec'd by tools/questions/build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions; misconceptions from the examiner reports (/tmp/energy/misconceptions.md). Rules: data/questions/README.md.
# Line graphs: labels sit just right of each line's last point, so they are one letter and the stem says what each shows.
# Typed answers never have conduction or convection as the key: the two words are two letters apart, so one would pass as a
# slip for the other. Those ideas are tested with choice questions instead.


# =====================================================================
# S32 Conduction, convection and radiation
# =====================================================================

# ---------- P4.6 the three methods ----------
mcq("S32-01", "P4.6", 1, "Which method of thermal energy transfer {q}?",
    [o("Radiation", True),
     o("Conduction", why="Conduction needs particles: each one passes energy to the next. With no particles there is nothing to pass the energy on."),
     o("Convection", why="Convection needs a fluid (a liquid or a gas) that can flow. With no particles there is nothing to flow.")],
    "Thermal radiation is infrared, a type of electromagnetic wave. It needs no particles, so it is the only method that works across a vacuum such as space.",
    ["radiation", "infrared", "vacuum"],
    variants=[{"q": "can take place through a vacuum"}, {"q": "needs no particles at all"}, {"q": "is how energy from the Sun crosses space to reach the Earth"}],
    not_with=["S32-02", "S32-03", "S32-08", "S32-12"])

typed("S32-02", "P4.6", 2, "The space between the Sun and the Earth is a vacuum. Why can't energy cross it by conduction or convection?", "A short phrase",
      ["no particles", "there are no particles", "it has no particles", "no particles in it", "there are no particles in a vacuum", "no particles to pass on energy",
       "no particles to vibrate or move", "no molecules", "no atoms", "no matter", "it is empty", "empty", "nothing in it", "no particles to carry energy"],
      ["no air", "there is no air", "it is a vacuum", "vacuum", "no medium", "there is no medium", "fewer particles", "particles are far apart", "no oxygen", "no gravity",
       "particles have no energy", "the particles have no energy", "too cold", "it is too far"],
      ["There are no particles", "no partcles", "no particles to carry the energy", "It has no particles in it.", "theres no particles", "its empty",
       "No particles, not even air", "nothing in it to pass the energy on", "there's nothing there", "they need particles",
       "conduction and convection need particles", "no molecules or atoms", "there is no matter in space", "no particles to collide"],
      ["no air", "it is a vacuum", "there's no medium", "fewer particles", "particles are far apart", "heat can't travel through it", "no oxygen", "the particles have no energy",
       "space is cold", "it's too far away"],
      "Conduction passes energy from particle to particle, and convection needs a fluid whose particles can move. A vacuum has no particles, so neither can happen: only radiation crosses it.",
      ["vacuum", "particles", "conduction", "convection"],
      rw={"no air": "Air is only one kind of particle. Conduction and convection need particles of any kind, and a vacuum has none.",
          "there is no air": "Air is only one kind of particle. Conduction and convection need particles of any kind, and a vacuum has none.",
          "it is a vacuum": "That repeats the question. Say what a vacuum has none of: particles.",
          "vacuum": "That repeats the question. Say what a vacuum has none of: particles.",
          "no medium": "Say exactly what is missing: particles. Conduction and convection both need particles.",
          "there is no medium": "Say exactly what is missing: particles. Conduction and convection both need particles.",
          "fewer particles": "A vacuum has no particles at all, not just fewer.",
          "particles are far apart": "That is why gases are poor conductors. A vacuum has no particles at all.",
          "no oxygen": "Oxygen is only one kind of particle. A vacuum has no particles of any kind.",
          "no gravity": "Gravity is not what conduction and convection need. They need particles, and a vacuum has none.",
          "particles have no energy": "A vacuum has no particles at all, so there is nothing to pass energy on or to flow.",
          "the particles have no energy": "A vacuum has no particles at all, so there is nothing to pass energy on or to flow.",
          "too cold": "Temperature is not the reason. Conduction and convection need particles, and a vacuum has none.",
          "it is too far": "Distance is not the reason. Conduction and convection need particles, and a vacuum has none."},
      accept_if=[["no", "particles"], ["no", "molecules"], ["no", "atoms"], ["no", "matter"], ["without", "particles"], ["not", "any", "particles"],
                 ["zero", "particles"], ["empty"], ["nothing", "in"], ["nothing", "there"], ["need", "particles"], ["needs", "particles"],
                 ["require", "particles"], ["requires", "particles"]],
      reject_words=["few", "fewer", "less", "far", "apart", "spread", "some", "cold"],
      not_with=["S32-01", "S32-08"])

cols("S32-03", "P4.6", 1, "Which method of thermal energy transfer matches each description? Choose one answer in each column.",
     [("Energy is passed from particle to particle through a solid", [o("Conduction", True),
         o("Convection", why="Convection needs the particles to move from place to place, which they can't do in a solid. Passing energy particle to particle is conduction."),
         o("Radiation", why="Radiation is carried by waves, not passed between particles. Particle to particle is conduction.")]),
      ("A heated liquid or gas moves, carrying energy with it", [o("Convection", True),
         o("Conduction", why="In conduction the particles stay in place and pass energy on. When the heated fluid itself moves, it is convection."),
         o("Radiation", why="Radiation is carried by waves, not by fluid moving. A moving heated fluid is convection.")]),
      ("Energy is carried by infrared waves", [o("Radiation", True),
         o("Conduction", why="Conduction is particles passing energy on. Energy carried by infrared waves is radiation."),
         o("Convection", why="Convection is a heated fluid moving. Energy carried by infrared waves is radiation.")])],
     "Conduction: energy passed between particles, mainly in solids. Convection: a heated fluid moves and carries energy with it. Radiation: infrared waves, which need no particles.",
     ["conduction", "convection", "radiation"], not_with=["S32-01", "S32-12"])

mcq("S32-04", "P4.6", 1, "In which states of matter can convection take place?",
    [o("Liquids and gases only", True),
     o("Solids and liquids only", why="Convection needs particles that can move from place to place. They can't in a solid, so convection only happens in liquids and gases."),
     o("Solids and gases only", why="Particles in a solid only vibrate about fixed positions, so a solid can't flow. Convection happens in liquids and gases."),
     o("Solids, liquids and gases", why="A solid can't flow, so there can be no convection current in it. Convection happens in liquids and gases only.")],
    "Convection needs a fluid: a liquid or a gas, whose particles can move from place to place. It can't happen in a solid.",
    ["convection", "fluid"], not_with=["S32-21"])

twotier("S32-05", "P4.6", 2, "A metal spoon is left standing in a bowl of hot soup. After a while its handle feels hot.",
        "How is energy transferred up the spoon?",
        [o("Conduction", True),
         o("Convection", why="The spoon is a solid, so its particles can't flow. Energy moves along a solid by conduction."),
         o("Radiation", why="Some infrared is given out, but energy travels along the metal itself by conduction.")],
        "What happens to the particles of the spoon?",
        [o("Particles at the hot end vibrate more and pass energy to their neighbours", True, sup="Conduction"),
         o("Particles at the hot end get bigger and push on their neighbours", why="Particles don't get bigger when heated. They vibrate more and pass energy on.", sup="Conduction"),
         o("Hotter metal becomes less dense and rises up the handle", why="Metal is a solid, so none of it can flow upwards. That would be convection, which needs a fluid.", sup="Convection"),
         o("The hot end gives out infrared that travels up inside the handle", why="Energy moves along a solid by particles passing it on, not by waves travelling inside it.", sup="Radiation")],
        "In a solid the particles are always vibrating. At the hot end they vibrate more and pass energy on to neighbouring particles, so energy is conducted along the spoon.",
        ["conduction", "particles", "vibrate"], not_with=["S32-06", "S32-30"])

mcq("S32-06", "P4.6", 3, "One end of a metal bar is heated in a flame. Which statement describes what happens to the particles of the bar?",
    [o("Particles at the hot end vibrate more and pass energy to their neighbours.", True),
     o("Particles at the hot end begin to vibrate and pass energy to their neighbours.", why="The particles in a solid are always vibrating, even when it is cold. Heating makes them vibrate more."),
     o("Particles at the hot end get bigger and pass energy to their neighbours.", why="Particles don't change size when heated. They vibrate more."),
     o("Particles at the hot end move along the bar and carry energy to the cold end.", why="Particles in a solid stay in fixed positions. They vibrate and pass energy on; they don't travel along the bar.")],
    "In a solid the particles are always vibrating about fixed positions. Heating one end makes the particles there vibrate more, and they pass energy on to their neighbours. This is conduction.",
    ["conduction", "particles", "vibrate"], not_with=["S32-05", "S32-30"])

mcq("S32-07", "P4.6", 2, "Why is air a much poorer conductor than a metal?",
    [o("Its particles are far apart, so energy is rarely passed from one to the next.", True),
     o("Its particles are far apart, so they cannot vibrate or move at all.", why="Air particles move about quickly. Air conducts poorly because its particles are far apart, so they rarely pass energy on."),
     o("Its particles are close together, so energy is rarely passed from one to the next.", why="Particles in a gas are far apart, not close together. That is why energy is rarely passed on."),
     o("Its particles are close together, so they cannot vibrate or move at all.", why="Particles in a gas are far apart and move about quickly. They conduct poorly because they are far apart.")],
    "Conduction needs particles to pass energy to their neighbours. In a gas the particles are far apart, so this rarely happens. Gases, and still air in particular, are poor conductors.",
    ["conduction", "particles", "insulator"])

multi("S32-08", "P4.6", 2, "Which of these are true for thermal radiation? Choose all that apply.",
      [o("It is carried by infrared waves.", True),
       o("It can travel through a vacuum.", True),
       o("Hotter objects give out more of it.", True),
       o("It is carried by rising warm air.", why="Rising warm air is convection. Thermal radiation is carried by infrared waves."),
       o("It needs a glowing object as its source.", why="Every object gives out infrared, even cool ones that don't glow. Hotter objects give out more."),
       o("It travels fastest through metals.", why="Metals are good conductors, but that is conduction. Radiation needs no particles and travels fastest through a vacuum.")],
      "Thermal radiation is infrared, an electromagnetic wave. It needs no particles, so it crosses a vacuum. All objects give it out, and hotter objects give out more.",
      ["radiation", "infrared", "vacuum"], not_with=["S32-01", "S32-02", "S32-12"])

twotier("S32-09", "P4.6", 3, "A small red-hot iron nail is dropped into a bucket of cold water. The water in the bucket has a much larger thermal energy store than the nail.",
        "Which way is energy transferred?",
        [o("From the nail to the water", True),
         o("From the water to the nail", why="Energy is transferred from hotter to colder. The nail is much hotter, even though the water stores more energy."),
         o("From the nail to the water, then back again", why="Energy flows from hotter to colder until both are at the same temperature. Then the transfer stops; it never flows back."),
         o("No overall transfer either way", why="There is a big difference in temperature, so energy is transferred until both are at the same temperature.")],
        "Why?",
        [o("The nail is at a higher temperature than the water", True, sup="From the nail to the water"),
         o("Iron is a metal, so it conducts better than water", why="Being a good conductor affects how fast energy moves, not which way. The direction is set by temperature.", sup="From the nail to the water"),
         o("The water has a bigger thermal energy store than the nail", why="The size of the store doesn't decide the direction. Energy goes from the higher temperature to the lower.", sup="From the water to the nail"),
         o("Both have thermal energy, so the transfers balance out", why="They only balance when both are at the same temperature. Until then energy goes from hot nail to cold water.", sup="No overall transfer either way")],
        "A difference in temperature, not in stored energy, decides which way energy is transferred: always from the hotter object to the colder one, until they reach the same temperature.",
        ["temperature difference", "thermal energy store"])

mcq("S32-10", "P4.6", 1, "{s} By which method is most of the energy transferred?",
    [o("Conduction", True),
     o("Convection", why="Convection needs a fluid that flows. Here the energy passes between two solids that are touching, which is conduction."),
     o("Radiation", why="Some infrared is given out, but most energy passes directly between the touching solids by conduction.")],
    "When two solids touch, energy passes from the hotter one to the colder one by conduction: vibrating particles pass energy to their neighbours.",
    ["conduction"], not_with=["S32-19"],
    variants=[{"s": "A pan is placed on a hot electric hotplate, and energy passes from the hotplate into the base of the pan."},
              {"s": "On a frosty morning you grip a cold metal railing and your hand quickly feels cold."},
              {"s": "An ice cube is put on a warm metal tray and starts to melt where it touches the tray."}])

mcq("S32-11", "P4.6", 1, "{s} By which method is most of the energy transferred?",
    [o("Radiation", True),
     o("Conduction", why="Conduction needs touching particles to pass the energy on. Nothing solid joins the source to what is warmed, so it is radiation."),
     o("Convection", why="Warm air from the source rises upwards, away from what is being warmed. The energy reaches it as infrared: radiation.")],
    "Infrared radiation travels in straight lines from a hot source and needs no particles. Warm air rises, so it does not carry energy sideways or downwards from the source.",
    ["radiation", "infrared"], not_with=["S32-19"],
    variants=[{"s": "You sit a few metres to one side of a bonfire and feel its warmth on your face."},
              {"s": "A grill above a slice of bread browns the top of it."},
              {"s": "A lizard lies on a rock and warms up in strong sunshine."}])

typed("S32-12", "P4.6", 1, "Thermal radiation is a type of electromagnetic wave. Name the part of the electromagnetic spectrum it belongs to.", "One or two words",
      ["infrared", "infra red", "IR", "infrared radiation", "infrared waves", "infrared rays", "infra red radiation", "infrared light"],
      ["ultraviolet", "UV", "microwaves", "microwave", "visible light", "light", "heat", "heat radiation", "red", "red light", "radio waves", "gamma rays", "x-rays", "thermal"],
      ["Infrared", "infra-red", "infrered", "IR", "infrared radiation", "Infra red waves", "infared", "IR radiation", "IR waves", "infrared heat"],
      ["ultra violet", "UV", "heat", "light", "microwaves", "red", "gamma", "thermal radiation", "x rays"],
      "Thermal radiation is infrared. All objects give it out, and hotter objects give out more.",
      ["infrared", "radiation"],
      rw={"ultraviolet": "Ultraviolet comes from very hot sources like the Sun, but thermal radiation from everyday warm objects is infrared.",
          "UV": "UV (ultraviolet) is a different part of the spectrum. Thermal radiation is infrared.",
          "microwaves": "Microwaves are used for cooking and satellites. Thermal radiation is infrared.",
          "microwave": "Microwaves are used for cooking and satellites. Thermal radiation is infrared.",
          "visible light": "Very hot objects glow, but the radiation that carries most of the thermal energy is infrared.",
          "light": "Very hot objects glow, but the radiation that carries most of the thermal energy is infrared.",
          "heat": "Name the part of the electromagnetic spectrum: infrared.", "heat radiation": "Name the part of the electromagnetic spectrum: infrared.",
          "thermal": "Name the part of the electromagnetic spectrum: infrared.",
          "red": "Red is a colour of visible light. Thermal radiation is infrared.", "red light": "Red light is visible. Thermal radiation is infrared.",
          "radio waves": "Radio waves are used for broadcasting. Thermal radiation is infrared.",
          "gamma rays": "Gamma rays come from radioactive nuclei. Thermal radiation is infrared.",
          "x-rays": "X-rays are used to see inside the body. Thermal radiation is infrared."},
      accept_if=[["infrared"], ["infra", "red"], ["ir"]], reject_words=["not", "ultraviolet", "uv"],
      not_with=["S32-01", "S32-03", "S32-08"])

COOL = dict(kind="line", xlabel="time in minutes", ylabel="temperature in °C", xmax=20, ymax=100, xstep=2, ystep=10,
            lines=[dict(pts=[[0, 80], [2, 60], [4, 47], [6, 38], [8, 32], [10, 28], [12, 25], [14, 24], [16, 22], [18, 21.5], [20, 21]])])
mcq("S32-13", "P4.6", 2, "The graph shows the temperature of hot water in a mug as it cools in a room at 20 °C. How does the rate of cooling change, and why?",
    [o("It slows down, as the temperature difference with the room gets smaller.", True),
     o("It slows down, as the water has less thermal energy left to give out.", why="Cooling does slow, but the rate depends on the temperature difference between the water and the room, not on how much energy is left."),
     o("It speeds up, as the temperature difference with the room gets smaller.", why="The curve gets less steep, so cooling slows down. A smaller temperature difference means slower transfer."),
     o("It speeds up, as the water has less thermal energy left to give out.", why="The curve gets less steep, so cooling slows down. The rate depends on the temperature difference, not on the energy left.")],
    "Energy is transferred faster when the temperature difference is bigger. As the water nears room temperature the difference shrinks, so the curve flattens and never drops below 20 °C.",
    ["temperature difference", "rate of cooling"], graph=COOL)

# ---------- P4.7 convection in everyday life ----------
mcq("S32-14", "P4.7", 2, "{s} Which explains why the heated air rises?",
    [o("Its particles move further apart, so it becomes less dense.", True),
     o("Its particles get bigger, so it becomes less dense.", why="Particles don't get bigger when heated. They move faster and further apart, so the air expands and becomes less dense."),
     o("Its particles move further apart, so it becomes more dense.", why="The same mass taking up more space is less dense, not more dense. Less dense air rises."),
     o("Its particles get bigger, so it becomes more dense.", why="Particles don't get bigger, and heated air becomes less dense, not denser. Denser air would sink.")],
    "When air is heated its particles move faster and further apart, so the air expands and becomes less dense. Less dense air rises, and cooler, denser air sinks to take its place.",
    ["convection", "density", "particles"], not_with=["S32-15", "S32-31"],
    variants=[{"s": "Air just above a hot radiator is heated."}, {"s": "Air touching a hot tarmac road on a sunny day is heated."},
              {"s": "Air above a candle flame is heated."}, {"s": "Air above a toaster is heated."}])

typed("S32-15", "P4.7", 2, "{s} What happens to the density of the air as it is heated?", "A few words",
      ["it decreases", "decreases", "less dense", "it becomes less dense", "it gets less dense", "density decreases", "the density decreases", "lower", "it gets lower",
       "goes down", "it goes down", "falls", "it falls", "reduces", "smaller"],
      ["increases", "it increases", "more dense", "denser", "it gets denser", "higher", "stays the same", "the same", "particles become less dense",
       "the particles become less dense", "particles get less dense", "the particles are less dense", "air particles become less dense"],
      ["It decreases", "decreases", "less dense", "it becomes less dense", "it gets lower", "the density goes down", "decreeses", "lower density",
       "it becomes less dense as the particles move apart", "it decreases because it expands", "reduced"],
      ["increases", "it gets denser", "more dense", "stays the same", "the particles become less dense", "it rises", "higher", "it expands"],
      "Heated air expands: the same mass takes up more space, so its density decreases. Less dense air rises. It is the air that becomes less dense, not each particle.",
      ["density", "convection"],
      rw={"increases": "Heated air expands, so the same mass takes up more space: its density goes down.", "it increases": "Heated air expands, so the same mass takes up more space: its density goes down.",
          "more dense": "Heated air expands, so it becomes less dense, not more.", "denser": "Heated air expands, so it becomes less dense, not denser.",
          "it gets denser": "Heated air expands, so it becomes less dense, not denser.", "higher": "Heated air expands, so its density gets lower, not higher.",
          "stays the same": "Heated air expands, so the same mass takes up more space: its density goes down.",
          "the same": "Heated air expands, so the same mass takes up more space: its density goes down.",
          "particles become less dense": "The particles themselves don't change. The air becomes less dense because its particles move further apart.",
          "the particles become less dense": "The particles themselves don't change. The air becomes less dense because its particles move further apart.",
          "particles get less dense": "The particles themselves don't change. The air becomes less dense because its particles move further apart.",
          "the particles are less dense": "The particles themselves don't change. The air becomes less dense because its particles move further apart.",
          "air particles become less dense": "The particles themselves don't change. The air becomes less dense because its particles move further apart."},
      accept_if=[["less", "dense"], ["lower"], ["decrease"], ["decreases"], ["decreased"], ["falls"], ["drops"], ["reduces"], ["reduced"], ["smaller"],
                 ["goes", "down"], ["less"]],
      reject_words=["more", "higher", "increase", "increases", "increased", "greater", "bigger", "denser", "same", "not"],
      not_with=["S32-14", "S32-31"],
      variants=[{"s": "Air above a hot radiator is heated and rises."}, {"s": "Air above a bonfire is heated and rises."},
                {"s": "Air over sunny land is heated and rises."}])

twotier("S32-16", "P4.7", 3, "On a sunny day by the sea, the land warms up faster than the sea.",
        "Which way does the breeze near the ground blow?",
        [o("Onto the land, from the sea", True),
         o("Out to sea, off the land", why="Air over the warm land rises. Air near the ground moves in to take its place, so the breeze comes from the sea."),
         o("Straight up, above the sea", why="Air rises where it is heated, over the warmer land, not over the cooler sea.")],
        "Why?",
        [o("Warm air over the land rises; cooler air from the sea replaces it", True, sup="Onto the land, from the sea"),
         o("Cool air over the sea rises and is drawn across towards the land", why="Cool air is denser, so it doesn't rise. It is the warm air over the land that rises.", sup="Onto the land, from the sea"),
         o("Warm air over the land spreads out sideways and flows across the sea", why="Heated air becomes less dense and rises, not spreads along the ground. Air near the ground flows towards the land.", sup="Out to sea, off the land"),
         o("The sea stores more thermal energy, so the air above it rises", why="Air rises where it is warmer and less dense: over the land on a sunny day.", sup="Straight up, above the sea")],
        "Air over the warm land is heated, expands, becomes less dense and rises. Cooler, denser air from over the sea moves in to take its place. This convection current is a sea breeze.",
        ["convection current", "density", "sea breeze"], not_with=["S32-62"])

mcq("S32-17", "P4.7", 1, "{s} Why is it placed there?",
    [o("Heated {f} rises, so a convection current carries energy through all the {f}.", True),
     o("Heated {f} sinks, so a convection current carries energy through all the {f}.", why="Heated fluid is less dense, so it rises. A heater at the bottom lets the warm fluid rise and cooler fluid sink to be heated."),
     o("Heated {f} rises, so conduction carries energy through all the {f}.", why="Fluids are poor conductors. Energy spreads through a fluid mainly by convection currents."),
     o("Heated {f} sinks, so conduction carries energy through all the {f}.", why="Heated fluid rises, not sinks, and fluids are poor conductors. Energy spreads by convection.")],
    "A heater works best at the bottom: the heated fluid expands, becomes less dense and rises, and cooler fluid sinks to take its place. The convection current carries energy through all the fluid.",
    ["convection current"], not_with=["S32-18", "S32-22"],
    variants=[{"s": "The heating element of an electric kettle is at the bottom.", "f": "water"},
              {"s": "The electric heater in a hot-water tank is near the bottom of the tank.", "f": "water"},
              {"s": "An electric heater is placed on the floor of a cold room.", "f": "air"}])

mcq("S32-18", "P4.7", 2, "{s} Why is it placed there?",
    [o("Cooled {f} sinks and sets up a convection current, so all of it is cooled.", True),
     o("Cooled {f} rises and sets up a convection current, so all of it is cooled.", why="Cooled fluid contracts and becomes denser, so it sinks. That is why the cooling part is at the top."),
     o("Cooled {f} sinks and cools the rest by conduction, so all of it is cooled.", why="It does sink, but fluids are poor conductors. The rest is cooled because a convection current carries it past the cold part."),
     o("Cooled {f} rises and cools the rest by conduction, so all of it is cooled.", why="Cooled fluid is denser, so it sinks, and fluids are poor conductors. The rest is cooled by a convection current.")],
    "Cooling works best at the top: cooled fluid becomes denser and sinks, and warmer fluid rises to take its place and be cooled. The convection current cools all the fluid.",
    ["convection current", "density"], not_with=["S32-17", "S32-22"],
    variants=[{"s": "The cooling unit in a fridge is at the top.", "f": "air"},
              {"s": "An air-conditioning unit that cools a room is fixed high up on the wall.", "f": "air"},
              {"s": "A cold pack used to cool a tank of water is hung near the top of the water.", "f": "water"}])

multi("S32-19", "P4.7", 2, "Which of these are mainly due to convection? Choose all that apply.",
      [o("Smoke from a bonfire being carried high into the sky", True),
       o("Hailstones being carried upwards inside a storm cloud", True),
       o("A glider circling higher and higher in rising warm air", True),
       o("A saucepan handle getting hot when the base is on the hob", why="Energy passes along the solid handle from particle to particle: conduction."),
       o("A sunbather's skin warming up on a clear day", why="Energy from the Sun crosses space as infrared: radiation."),
       o("Your hand cooling as you press it on a cold window", why="Your hand and the glass touch, so energy passes between them by conduction.")],
      "Convection: heated air expands, becomes less dense and rises, carrying smoke, hailstones or a glider with it. Solids touching is conduction; infrared from a hot source is radiation.",
      ["convection", "conduction", "radiation"], not_with=["S32-10", "S32-11"])

mcq("S32-21", "P4.7", 3, "Why can't convection happen in a solid?",
    [o("Its particles cannot move from place to place.", True),
     o("Its particles cannot vibrate about fixed positions.", why="Particles in a solid do vibrate about fixed positions. They just can't move from place to place, so the solid can't flow."),
     o("Its particles cannot gain any energy when heated.", why="Particles in a heated solid do gain energy: they vibrate more. But they can't move from place to place."),
     o("It cannot expand at all when it is heated.", why="Solids do expand a little when heated. Convection is impossible because the particles can't move from place to place.")],
    "Convection needs the heated part of a material to move from one place to another. Particles in a solid only vibrate about fixed positions, so a solid can't flow.",
    ["convection", "particles", "solid"], not_with=["S32-04"])

cols("S32-22", "P4.7", 2, "A cold room is heated by a radiator fixed low on one wall. Which way does the air move in each place? Choose one answer in each column.",
     [("Air just above the radiator", [o("Upwards", True),
         o("Downwards", why="Air just above the radiator has been heated, so it is less dense and rises."),
         o("It stays where it is", why="Heated air is less dense than the air around it, so it rises.")]),
      ("Air that has cooled near the far wall", [o("Downwards", True),
         o("Upwards", why="Cooled air is denser, so it sinks."),
         o("It stays where it is", why="Cooled air is denser than the air around it, so it sinks.")]),
      ("Air near the floor", [o("Towards the radiator", True),
         o("Away from the radiator", why="Air near the floor moves in to take the place of the warm air rising from the radiator."),
         o("It stays where it is", why="It moves in to replace the warm air rising from the radiator, completing the convection current.")])],
     "Air above the radiator is heated and rises; it cools and sinks at the far side; cool air moves along the floor back to the radiator. This loop is a convection current.",
     ["convection current"], not_with=["S32-17", "S32-31"])

# ---------- P4.9 practical: investigating conduction, convection and radiation ----------
ROD = "A student compares how well different metals conduct. Rods of four metals, all the same length and thickness, are heated at one end by the same flame. A pin is stuck with wax to the far end of each rod, and the student times how long each pin takes to fall."
cols("S32-23", "P4.9", 2, ROD + " Choose one answer in each column.",
     [("Independent variable", [o("The metal the rod is made of", True),
         o("The time taken for the pin to fall", why="This is what the student measures: the dependent variable."),
         o("The length of the rod", why="All the rods are the same length, so this is kept the same: a control variable.")]),
      ("Dependent variable", [o("The time taken for the pin to fall", True),
         o("The metal the rod is made of", why="The student chooses the metal, so it is the independent variable."),
         o("The length of the rod", why="This is kept the same, so it is a control variable.")]),
      ("Control variable", [o("The length of the rod", True),
         o("The metal the rod is made of", why="The metal is changed on purpose: the independent variable."),
         o("The time taken for the pin to fall", why="This is measured: the dependent variable.")])],
     "Independent: the metal (what you change). Dependent: the time for the pin to fall (what you measure). Control: length, thickness, the flame, the amount of wax (what you keep the same).",
     ["independent variable", "dependent variable", "control variable"], not_with=["S32-24", "S32-26"])

mcq("S32-24", "P4.9", 2, ROD + " Results: {res}. Which metal is the best conductor?",
    [o("{best}", True),
     o("{worst}", why="This pin took the longest to fall, so energy reached the far end most slowly. A long time means a poor conductor."),
     o("{m2}", why="Another metal's pin fell sooner, so energy reached its far end faster. The shortest time shows the best conductor."),
     o("{m3}", why="Another metal's pin fell sooner, so energy reached its far end faster. The shortest time shows the best conductor.")],
    "The best conductor transfers energy along the rod fastest, so its wax melts first and its pin falls in the shortest time.",
    ["conduction", "conductor"], not_with=["S32-23", "S32-63"],
    variants=[{"res": "aluminium 62 s, brass 95 s, copper 38 s, iron 140 s", "best": "Copper", "worst": "Iron", "m2": "Aluminium", "m3": "Brass"},
              {"res": "aluminium 55 s, brass 90 s, iron 130 s, stainless steel 310 s", "best": "Aluminium", "worst": "Stainless steel", "m2": "Brass", "m3": "Iron"},
              {"res": "aluminium 60 s, copper 35 s, steel 170 s, zinc 85 s", "best": "Copper", "worst": "Steel", "m2": "Aluminium", "m3": "Zinc"}])

mcq("S32-25", "P4.9", 2, "A student records how long a pin takes to fall from rods of copper, aluminium, brass and iron. Why should the results be shown as a bar chart, not a line graph?",
    [o("Type of metal is a categoric variable, not a number.", True),
     o("A bar chart is easier to read than a line graph would be.", why="Being easier to read is not the reason. A line graph needs numbers on both axes, and the metal is a category."),
     o("A bar chart shows the times more accurately than a line.", why="Accuracy comes from the measurements, not the type of chart. The reason is that the metal is a category."),
     o("The times are too far apart to be joined with a line.", why="Spread has nothing to do with it. The metals are categories, so there is nothing in between to join.")],
    "Use a bar chart when the independent variable is categoric (named groups, like types of metal). Use a line graph only when both variables are numbers.",
    ["bar chart", "categoric variable"])

mcq("S32-26", "P4.9", 2, ROD + " How could the student make the results more reliable?",
    [o("Repeat the test for each metal and calculate a mean time.", True),
     o("Test three more metals and add them to the results.", why="More metals gives more information, but doesn't make the existing results more reliable. Repeat and take a mean."),
     o("Use a hotter flame so that every pin falls sooner.", why="That changes the experiment; it doesn't check the results. Repeat each test and take a mean."),
     o("Use longer rods so that every pin takes longer to fall.", why="That changes the experiment; it doesn't check the results. Repeat each test and take a mean.")],
    "Repeating each test and calculating a mean (leaving out any anomalous results) makes results more reliable.",
    ["repeat", "mean", "reliable"], not_with=["S32-23"])

mcq("S32-27", "P4.9", 2, "A crystal of potassium permanganate is placed at the bottom of a beaker of cold water, against one side. The beaker is heated gently just below the crystal. What does the purple colour show?",
    [o("It rises above the flame, moves across the top and sinks on the far side.", True),
     o("It sinks above the flame, moves across the bottom and rises on the far side.", why="Water above the flame is heated, becomes less dense and rises. It sinks again on the cooler far side."),
     o("It stays near the crystal and spreads out slowly through the water.", why="It would do this with no heating. Heating sets up a convection current, which carries the colour round in a loop."),
     o("It stays near the crystal and spreads out slowly along the bottom.", why="Heated water above the flame becomes less dense and rises, carrying the colour up and round in a loop.")],
    "Water above the flame is heated, expands, becomes less dense and rises. It moves across, cools, becomes denser and sinks on the far side. The colour traces this convection current.",
    ["convection current", "potassium permanganate"], not_with=["S32-28", "S32-64"])

mcq("S32-28", "P4.9", 1, "In a convection experiment, a small crystal of potassium permanganate is put in a beaker of water that is then heated. What is the crystal for?",
    [o("It colours the water so its movement can be seen.", True),
     o("It heats the water so that convection starts sooner.", why="The crystal doesn't heat anything. It dissolves and colours the water nearby, so you can see where that water goes."),
     o("It makes the water conduct energy much faster.", why="It doesn't change how the water conducts. It colours the water so the convection current can be seen."),
     o("It stops the water losing energy from the top.", why="It doesn't insulate the water. It colours the water so the convection current can be seen.")],
    "The crystal dissolves and colours the water around it. As the water moves in a convection current, the colour shows where it goes.",
    ["convection current", "potassium permanganate"], not_with=["S32-27", "S32-64"])

v = []
for metal, ts, bad in [("copper", (41, 45, 63, 43), 63), ("aluminium", (58, 62, 85, 60), 85), ("brass", (92, 70, 95, 89), 70),
                       ("iron", (151, 147, 118, 152), 118), ("steel", (200, 196, 260, 204), 260), ("zinc", (66, 52, 69, 72), 52)]:
    good = [t for t in ts if t != bad]
    v.append({"metal": metal, "t1": ts[0], "t2": ts[1], "t3": ts[2], "t4": ts[3], "s3": sum(good), "answer": round(sum(good) / 3, 9)})
numeric("S32-29", "P4.9", 2, "A student repeats the conduction test four times with a {metal} rod. The pin falls after {t1} s, {t2} s, {t3} s and {t4} s. One result is anomalous. Calculate the mean time, leaving out the anomalous result.",
        "s", v,
        "Spot the result that doesn't fit the others, leave it out, then add the other three and divide by 3.",
        ["mean", "anomalous result"], wrong_from=["(t1+t2+t3+t4)/4", "s3/4", "(t1+t2+t3+t4)/3"], not_with=["S32-26"])

spot("S32-30", "P4.6", 2, "A student explains why the handle of a metal pan gets hot when the pan is on a gas flame.",
     ["The flame heats the base of the pan.", "The base becomes hotter than the handle.", "Particles in the base start to vibrate when they are heated.",
      "They pass energy on to their neighbours, all the way to the handle."], 2,
     [o("Particles in the base vibrate more when they are heated.", True),
      o("Particles in the base get bigger when they are heated.", why="Particles don't change size. They were already vibrating, and they vibrate more."),
      o("Particles in the base move up the handle when they are heated.", why="Particles in a solid stay in fixed positions. They vibrate more and pass energy on."),
      o("Particles in the base stop vibrating when they are heated.", why="Heating makes the particles vibrate more, not stop.")],
     "Particles in a solid are always vibrating. Heating makes them vibrate more, and they pass energy on to neighbouring particles: conduction.",
     ["conduction", "particles", "vibrate"], not_with=["S32-05", "S32-06"])

spot("S32-31", "P4.7", 2, "A student explains how a radiator warms a room.",
     ["Air next to the radiator is heated.", "The air particles expand, so the air becomes less dense.",
      "The warm air rises, and cooler, denser air moves in to take its place.", "This sets up a convection current that warms the whole room."], 1,
     [o("The air particles move further apart, so the air becomes less dense.", True),
      o("The air particles move further apart, so the air becomes denser.", why="The same mass taking up more space is less dense, not denser."),
      o("The air particles move closer together, so the air becomes less dense.", why="Heated air particles move faster and further apart, not closer together."),
      o("The air particles move closer together, so the air becomes denser.", why="Heated air particles move further apart, and the air becomes less dense, which is why it rises.")],
     "Particles don't expand. When air is heated its particles move faster and further apart, so the air expands and becomes less dense.",
     ["convection", "density", "particles"], not_with=["S32-14", "S32-15", "S32-22"])

mcq("S32-32", "P4.9", 2, "A metal cube is filled with hot water. Each of its four sides has a different surface. An infrared detector is held in front of each side in turn. Why must the detector be the same distance from each side?",
    [o("The reading also depends on distance, so only the surface should change.", True),
     o("The detector could be damaged if it is held too close to the cube.", why="That is about safety, not a fair test. The reading changes with distance, so the distance must be kept the same."),
     o("The water inside cools more slowly when the detector is close.", why="The detector doesn't affect how the water cools. The reading changes with distance, so distance is controlled."),
     o("Infrared can only travel a fixed distance through the air.", why="Infrared travels a long way through air. The reading gets smaller further away, so distance must be kept the same.")],
    "In a fair test only the independent variable (the surface) changes. The detector reading also depends on distance, so the distance is a control variable.",
    ["control variable", "infrared", "fair test"], not_with=["S32-33"])

mcq("S32-33", "P4.9", 3, "To compare how much infrared different surfaces give out, a student uses one metal cube full of hot water, with a different surface on each side, instead of four separate cans. Why is the cube better?",
    [o("All four surfaces are at the same temperature.", True),
     o("A cube holds more water than four cans.", why="The amount of water isn't what matters. Using one cube means every surface starts at the same temperature."),
     o("One cube needs fewer readings to be taken.", why="There are still four surfaces to measure. The cube is better because every surface is at the same temperature."),
     o("A cube cools more slowly than a can does.", why="How fast it cools isn't the point. Temperature affects how much infrared is given out, and one cube keeps all four surfaces at the same temperature.")],
    "Hotter objects give out more infrared, so temperature must be controlled. One cube of hot water keeps all four surfaces at the same temperature, so only the surface changes.",
    ["control variable", "temperature", "infrared"], not_with=["S32-32"])


# Spot the error practice set (never in a Star check)
spot("S32-61", "P4.6", 2, "A student explains how energy from the Sun reaches the Earth.",
     ["The surface of the Sun is very hot.", "It gives out infrared radiation.", "The radiation is passed on by vibrating particles in space.",
      "So it reaches the Earth and warms it."], 2,
     [o("The radiation travels as waves that need no particles.", True),
      o("The radiation travels as a current of rising hot gas.", why="That describes convection, which needs a fluid. Space is a vacuum: radiation crosses it as waves."),
      o("The radiation travels as waves carried by particles of air.", why="Space has no air or other particles. Infrared waves need no particles."),
      o("The radiation travels as hot particles that flow through space.", why="Radiation isn't hot particles. It is infrared waves, which need no particles.")],
     "Space is a vacuum with no particles, so conduction and convection can't happen there. Infrared radiation travels as electromagnetic waves, which need no particles.",
     ["radiation", "vacuum", "infrared"], practice=True)

spot("S32-62", "P4.7", 3, "A student explains a sea breeze on a sunny afternoon.",
     ["The land warms up faster than the sea.", "Air above the land is heated and expands.", "This air becomes less dense and rises.",
      "Warmer air from high above the land sinks to take its place."], 3,
     [o("Cooler air from over the sea moves in to take its place.", True),
      o("Warmer air from over the sea moves in to take its place.", why="The sea is cooler than the land, so the air over it is cooler, not warmer."),
      o("Cooler air from high above the land sinks to take its place.", why="Air over the warm land is rising, so it isn't sinking there. Air moves in from over the sea."),
      o("Warmer air from over the sea sinks to take its place.", why="The air over the sea is the cooler air, and it moves in along the ground towards the land.")],
     "Warm air over the land rises, and cooler, denser air from over the sea moves in to take its place. That is the sea breeze.",
     ["convection current", "sea breeze"], practice=True)

spot("S32-63", "P4.9", 2, "A student plans a test to compare how well different metals conduct.",
     ["Fix a pin with wax to one end of each rod.", "Heat the other end of each rod with the same flame.", "Time how long each pin takes to fall off.",
      "The metal whose pin falls off last is the best conductor."], 3,
     [o("The metal whose pin falls off first is the best conductor.", True),
      o("The metal whose pin falls off first is the worst conductor.", why="The pin falls first where energy arrives fastest, which is along the best conductor."),
      o("The metal whose pin falls off first had the most wax.", why="The amount of wax should be kept the same for every rod. The conclusion is about conduction: the first pin to fall is on the best conductor."),
      o("The metal whose pin falls off last had the most wax.", why="The amount of wax should be kept the same for every rod. The conclusion is about conduction: the first pin to fall is on the best conductor.")],
     "A good conductor carries energy along the rod quickly, so the wax at the far end melts first and the pin falls in the shortest time.",
     ["conduction", "conductor"], practice=True)

spot("S32-64", "P4.9", 2, "A student plans a convection experiment.",
     ["Stir a crystal of potassium permanganate into cold water until it is purple all through.", "Heat the beaker gently under one side.",
      "Watch how the purple colour moves.", "It shows water rising above the flame and sinking on the far side."], 0,
     [o("Drop one crystal into still, cold water so it rests at the bottom by one side.", True),
      o("Drop one crystal into still, cold water so it floats in the middle of the surface.", why="Colour starting at the top can't show water rising from the bottom. Put the crystal at the bottom, by the heated side."),
      o("Drop one crystal into boiling water so it rests at the bottom by one side.", why="Boiling water churns all over, so no single convection current can be seen. Start with still, cold water."),
      o("Drop one crystal into boiling water so it floats in the middle of the surface.", why="Boiling water churns all over, and colour at the top can't show water rising. Use still, cold water with the crystal at the bottom.")],
     "The crystal must colour only a small part of still water, at the bottom where it will be heated. Then the colour shows the convection current.",
     ["convection current", "potassium permanganate"], practice=True)


# =====================================================================
# S33 Radiation and insulation
# =====================================================================

# ---------- P4.8 emission and absorption: surface and temperature ----------
SURF = [("Matt black", "Matt black is the best absorber and the best emitter of infrared."),
        ("Shiny black", "The black colour helps, but a shiny surface reflects some infrared. Matt black is better at absorbing and emitting."),
        ("Matt white", "Light colours are poor absorbers and emitters. Matt black is the best at both."),
        ("Shiny white", "A shiny, light surface is the worst absorber and emitter: it reflects most infrared.")]
mcq("S33-01", "P4.8", 1, "Which surface is the best {what} of infrared?",
    [o("Matt black", True)] + [o(t, why=w) for t, w in SURF[1:]],
    "Matt black surfaces are the best absorbers and the best emitters of infrared. Shiny, light surfaces are the worst at both, because they reflect most of it.",
    ["absorber", "emitter", "matt black"], not_with=["S33-09", "S33-10"],
    variants=[{"what": "absorber"}, {"what": "emitter"}])

mcq("S33-02", "P4.8", 1, "Which surface is the {what} of infrared?",
    [o("Shiny white", True),
     o("Matt black", why="Matt black is the best absorber and emitter of infrared, and the worst reflector."),
     o("Shiny black", why="Shiny helps, but a dark colour still absorbs and emits a lot of infrared. Shiny white is the poorest absorber and emitter."),
     o("Matt white", why="White helps, but a matt surface absorbs and emits more than a shiny one. Shiny white is the poorest absorber and emitter.")],
    "Shiny, light surfaces are the worst absorbers and emitters of infrared, and the best reflectors. Matt black is the opposite.",
    ["absorber", "emitter", "reflector"], not_with=["S33-09", "S33-10"],
    variants=[{"what": "worst absorber"}, {"what": "worst emitter"}, {"what": "best reflector"}])

typed("S33-03", "P4.8", 1, "{s} What colour and type of surface should it have?", "A colour, or a colour and a finish",
      ["matt black", "black", "dull black", "matte black", "dark", "matt dark", "black and matt", "dark and matt", "dull dark", "black matt", "dark matt",
       "dark colour", "dark coloured", "a dark colour", "black colour", "matt black paint", "black paint", "black not shiny", "non shiny black", "not shiny black", "dark not shiny"],
      ["shiny black", "glossy black", "gloss black", "white", "shiny white", "matt white", "silver", "shiny silver", "shiny", "matt", "light", "light coloured",
       "shiny dark"],
      ["Matt black", "matt-black", "Black", "dull black", "matte black", "dark", "mat black", "dark matt", "black, matt", "matt black surface", "a dark matt colour", "blak"],
      ["shiny black", "white", "silver", "shiny", "matt", "light colour", "glossy black", "shiny silver", "reflective", "matt white"],
      "Matt black surfaces are the best absorbers of infrared. Shiny or light surfaces reflect much of it away.",
      ["absorber", "matt black", "infrared"],
      rw={"shiny black": "Black is right, but a shiny surface reflects some of the infrared. Matt black absorbs most.",
          "glossy black": "Black is right, but a glossy surface reflects some of the infrared. Matt black absorbs most.",
          "gloss black": "Black is right, but a gloss surface reflects some of the infrared. Matt black absorbs most.",
          "shiny dark": "Dark is right, but a shiny surface reflects some of the infrared. Matt black absorbs most.",
          "white": "White reflects most of the infrared. Matt black absorbs most.", "shiny white": "Shiny white is the worst absorber. Matt black absorbs most.",
          "matt white": "Matt is right, but white reflects most of the infrared. Matt black absorbs most.",
          "silver": "Silver reflects most of the infrared. Matt black absorbs most.", "shiny silver": "Shiny silver is one of the worst absorbers. Matt black absorbs most.",
          "shiny": "Shiny surfaces reflect infrared. It should be matt black.", "matt": "Matt is right; which colour? Matt black.",
          "light": "Light colours reflect infrared. It should be matt black.", "light coloured": "Light colours reflect infrared. It should be matt black."},
      accept_if=[["black"], ["dark"]], reject_words=["shiny", "glossy", "gloss", "white", "silver", "not", "polished", "reflective"],
      not_with=["S33-01", "S33-12"],
      variants=[{"s": "The water pipes of a solar water heater on a roof must absorb as much infrared from the Sun as possible."},
                {"s": "A solar cooker focuses sunlight onto a cooking pot. The outside of the pot must absorb as much of the radiation as possible."},
                {"s": "The metal plate inside a solar panel that heats water must absorb as much infrared from the Sun as possible."}])

twotier("S33-04", "P4.8", 2, "A tent is made for use in a hot, sunny desert. It needs to stay as cool as possible inside during the day.",
        "Which outer surface is best?",
        [o("Shiny white", True),
         o("Matt black", why="Matt black is the best absorber of infrared, so the tent would heat up fastest in the Sun."),
         o("Shiny black", why="Shiny helps a little, but black still absorbs a lot of infrared. A light, shiny surface absorbs least.")],
        "Why?",
        [o("It is a poor absorber of infrared from the Sun", True, sup="Shiny white"),
         o("It is a poor conductor of heat from the Sun", why="Energy reaches the tent from the Sun by radiation, not conduction. What matters is how little infrared the surface absorbs.", sup="Shiny white"),
         o("It is a good emitter of infrared to the surroundings", why="The Sun is far hotter than the tent, so energy flows into it. The property that matters is absorption: absorbing as little as possible.", sup="Matt black"),
         o("It absorbs the heat and stores it in the fabric", why="Absorbing more infrared would make the tent hotter, not cooler. It should absorb as little as possible.", sup="Matt black")],
        "The Sun is hotter than the tent, so energy flows in by radiation. A shiny, light surface is a poor absorber of infrared: it reflects most of it, so the tent warms up more slowly.",
        ["absorber", "reflector", "infrared"], not_with=["S33-06"])

mcq("S33-05", "P4.8", 3, "{s} Which property of that surface helps most?",
    [o("It is a poor emitter of infrared.", True),
     o("It is a poor absorber of infrared.", why="First work out which way energy flows. The shiny surface is on the hotter side, so it is losing energy by emitting. Being a poor absorber doesn't help here."),
     o("It is a good absorber of infrared.", why="Shiny, light surfaces are poor absorbers. And the shiny surface is on the hotter side, so what matters is how much it emits."),
     o("It is a good emitter of infrared.", why="A good emitter would transfer more energy, not less. Shiny surfaces are poor emitters, which is why they help.")],
    "Work out which way energy flows first: from hotter to colder. The shiny surface is on the hotter side of the gap, so it loses energy by emitting infrared. A shiny surface is a poor emitter, so less energy is transferred.",
    ["emitter", "absorber", "infrared"], not_with=["S33-09", "S33-10", "S33-11", "S33-61"],
    variants=[{"s": "A teapot with a shiny silver outside keeps tea hot for longer than a matt black teapot."},
              {"s": "A cool box keeps food cold on a hot day. The inside surface of its walls is shiny and white, and the walls are warmer than the food."},
              {"s": "A takeaway meal stays hot for longer in a container with a shiny foil outside."}])

mcq("S33-06", "P4.8", 2, "{s} Why does white help?",
    [o("White reflects most of the infrared that reaches it.", True),
     o("White conducts less heat into the building than black.", why="Energy arrives from the Sun as infrared radiation. White helps because it reflects most of it instead of absorbing it."),
     o("White gives out more infrared than black does.", why="Black is the better emitter. White helps because it reflects most of the infrared from the Sun."),
     o("White absorbs the infrared but does not store it.", why="White absorbs little infrared; it reflects most of it. That is why it stays cooler.")],
    "White is a poor absorber of infrared and a good reflector. In strong sunshine it absorbs less energy than a dark surface, so it stays cooler.",
    ["absorber", "reflector", "infrared"], not_with=["S33-04", "S33-25"],
    variants=[{"s": "In hot, sunny countries, many houses are painted white on the outside to keep them cool."},
              {"s": "The roof of a long-distance coach is painted white so the inside stays cooler in summer."},
              {"s": "Fuel tanks at an oil depot are painted white so the fuel inside doesn't warm up too much in the Sun."}])

mcq("S33-07", "P4.8", 2, "Two identical matt black cans hold the same volume of water. Can X holds water at {hi} °C and can Y holds water at {lo} °C. The room is at 20 °C. Which can gives out infrared at the greater rate?",
    [o("Can X, because it is at the higher temperature", True),
     o("Can Y, because it is at the lower temperature", why="Hotter objects give out more infrared each second, not less."),
     o("Neither, because their surfaces are identical", why="The surfaces are the same, but the temperatures aren't. Hotter objects give out infrared at a greater rate."),
     o("Can Y, because it absorbs more from the room", why="The question is about what each can gives out. The hotter can gives out infrared at the greater rate.")],
    "All objects give out infrared, and the hotter an object is, the more it gives out each second. With identical surfaces, the hotter can emits at the greater rate.",
    ["emitter", "temperature", "infrared"], not_with=["S33-30", "S33-62"],
    variants=[{"hi": 80, "lo": 50}, {"hi": 90, "lo": 40}, {"hi": 70, "lo": 35}])

CANS = dict(kind="line", xlabel="time in minutes", ylabel="temperature in °C", xmax=30, ymax=100, xstep=5, ystep=10,
            lines=[dict(pts=[[0, 80], [5, 60], [10, 46], [15, 37], [20, 31], [25, 27.5], [30, 25]], label="A"),
                   dict(pts=[[0, 80], [5, 69], [10, 60], [15, 53], [20, 47], [25, 42], [30, 38]], label="B")])
twotier("S33-08", "P4.8", 2, "Two identical metal cans are filled with water at 80 °C and left to cool in the same room. One can is matt black and the other is shiny silver. The graph shows their temperatures.",
        "Which line shows the matt black can?",
        [o("Line A", True),
         o("Line B", why="Line B cools more slowly. Matt black is the better emitter, so the black can cools faster: line A.")],
        "Why?",
        [o("Matt black is a good emitter, so that can cools faster", True, sup="Line A"),
         o("Matt black is a good absorber, so that can holds on to its heat", why="Absorbing is what happens to infrared arriving at the can. A hot can loses energy by emitting, and matt black emits well, so it cools faster.", sup="Line B"),
         o("Matt black is a poor reflector, so less infrared reflects back into the water", why="Reflection doesn't keep energy in the water here. A hot can loses energy by emitting, and matt black emits well.", sup="Line B"),
         o("Matt black is a good absorber, so that can takes in energy from the room", why="The cans are hotter than the room, so overall they lose energy. Matt black emits well, so it cools faster.", sup="Line B")],
        "Both cans are hotter than the room, so they lose energy by emitting infrared. Matt black is the better emitter, so the black can cools faster (line A).",
        ["emitter", "cooling", "infrared"], graph=CANS, not_with=["S33-09", "S33-10", "S33-11", "S33-29"])

COMP = ["Better than shiny silver", "Worse than shiny silver", "The same as shiny silver"]
cols("S33-09", "P4.8", 2, "Compare a matt black surface with a shiny silver surface at the same temperature. Choose one answer in each column.",
     [("As an absorber of infrared, matt black is", [o(COMP[0], True),
         o(COMP[1], why="Matt black absorbs more infrared than shiny silver, which reflects most of it."),
         o(COMP[2], why="Surface makes a big difference: matt black absorbs far more infrared than shiny silver.")]),
      ("As an emitter of infrared, matt black is", [o(COMP[0], True),
         o(COMP[1], why="A good absorber is also a good emitter. Matt black emits more infrared than shiny silver at the same temperature."),
         o(COMP[2], why="Surface affects emission too: matt black emits more infrared than shiny silver at the same temperature.")]),
      ("As a reflector of infrared, matt black is", [o(COMP[1], True),
         o(COMP[0], why="Shiny silver is the good reflector. Matt black absorbs most of the infrared that reaches it."),
         o(COMP[2], why="Shiny silver reflects most infrared; matt black reflects very little.")])],
     "Matt black is a good absorber and a good emitter of infrared, and a poor reflector. Shiny silver is the opposite: a poor absorber and emitter, and a good reflector.",
     ["absorber", "emitter", "reflector"], not_with=["S33-01", "S33-02", "S33-05", "S33-08", "S33-10", "S33-11", "S33-29"])

multi("S33-10", "P4.8", 2, "Which of these statements about infrared are correct? Choose all that apply.",
      [o("A matt black surface is a good emitter of infrared.", True),
       o("A shiny silver surface is a good reflector of infrared.", True),
       o("A hotter object gives out infrared at a greater rate.", True),
       o("A shiny silver surface is a good absorber of infrared.", why="Shiny silver reflects most infrared, so it absorbs very little."),
       o("A matt black surface absorbs infrared but gives out none.", why="A good absorber is also a good emitter. Matt black gives out infrared well."),
       o("A colder object gives out infrared at a greater rate.", why="Hotter objects give out more infrared each second, not colder ones.")],
      "Matt black: good absorber and good emitter. Shiny silver: poor absorber and emitter, good reflector. The hotter an object, the faster it gives out infrared.",
      ["absorber", "emitter", "reflector", "temperature"], not_with=["S33-01", "S33-02", "S33-05", "S33-07", "S33-08", "S33-09", "S33-11", "S33-29", "S33-30"])

typed("S33-11", "P4.8", 2, "Complete the sentence. A matt black surface is a good absorber of infrared. It is also a good ______ of infrared.", "One word",
      ["emitter", "radiator", "emitter of infrared", "emitter of radiation", "emiter", "giver out"],
      ["reflector", "absorber", "conductor", "insulator", "transmitter", "convector", "receiver"],
      ["emitter", "Emitter", "emmiter", "emitor", "radiator", "an emitter", "emitter of infrared radiation", "it emits it", "gives it out well"],
      ["reflector", "absorber", "conductor", "insulator", "transmitter", "heater", "emitter of cold"],
      "A surface that is good at absorbing infrared is also good at emitting it. Matt black is good at both; shiny silver is poor at both and reflects instead.",
      ["emitter", "absorber"],
      rw={"reflector": "Matt black reflects very little infrared. It is a good emitter.", "absorber": "That is already in the sentence. A good absorber is also a good emitter.",
          "conductor": "Conduction is a different method of energy transfer. For infrared, matt black is a good emitter.",
          "insulator": "Insulation is about reducing transfer. Matt black is a good emitter of infrared.",
          "transmitter": "Matt black doesn't let infrared through. It is a good emitter: it gives infrared out.",
          "convector": "Convection is a different method of energy transfer. Matt black is a good emitter of infrared.",
          "receiver": "Receiving is absorbing. The other property is emitting: a good emitter."},
      accept_if=[["emit"], ["emits"], ["emitter"], ["emitting"], ["radiator"], ["giver"], ["gives", "out"], ["giving", "out"]],
      reject_words=["not", "poor", "bad", "reflector", "absorber", "conductor", "cold"],
      not_with=["S33-05", "S33-08", "S33-09", "S33-10", "S33-25", "S33-29", "S33-61"])

typed("S33-12", "P4.8", 2, "{s} Name the type of radiation, absorbed by the black surface, that warms it.", "One or two words",
      ["infrared", "infrared radiation", "radiation", "thermal radiation", "IR", "infra red", "infrared waves", "infrared rays", "heat radiation",
       "electromagnetic radiation", "electromagnetic waves", "light", "sunlight", "visible light", "infrared and light"],
      ["heat", "heat energy", "thermal energy", "energy", "warmth", "the sun", "temperature", "conduction", "convection", "cold", "ultraviolet", "UV"],
      ["Infrared", "infra-red radiation", "IR", "radiation", "infrared radiation from the Sun", "thermal radiation", "infared", "sunlight", "light"],
      ["heat", "heat energy", "thermal energy", "warmth", "sun", "conduction", "convection", "energy"],
      "Black surfaces are good absorbers of radiation: infrared, and visible light too. Say 'radiation' or 'infrared', not just 'heat'.",
      ["absorber", "infrared", "radiation"],
      rw={"heat": "Too vague: name the radiation it absorbs, infrared.", "heat energy": "Too vague: name the radiation it absorbs, infrared.",
          "thermal energy": "That is the store that increases. Name the radiation it absorbs: infrared.", "energy": "Too vague: name the radiation it absorbs, infrared.",
          "warmth": "Too vague: name the radiation it absorbs, infrared.", "the sun": "That is the source. Name the radiation it gives out: infrared.",
          "temperature": "Temperature isn't absorbed. Name the radiation: infrared.", "conduction": "Conduction needs touching particles. Energy from the Sun arrives as infrared radiation.",
          "convection": "Convection needs a moving fluid. Energy from the Sun arrives as infrared radiation.", "cold": "Cold isn't absorbed. The black surface absorbs infrared radiation.",
          "ultraviolet": "Very little of the Sun's energy arrives as ultraviolet. Most of what warms the surface is infrared (and visible light).",
          "UV": "Very little of the Sun's energy arrives as ultraviolet. Most of what warms the surface is infrared (and visible light)."},
      accept_if=[["infrared"], ["infra", "red"], ["radiation"], ["light"], ["electromagnetic"]], reject_words=["not", "conduction", "convection"],
      not_with=["S33-03"],
      variants=[{"s": "On a sunny day, a black car warms up faster than a white car parked next to it."},
                {"s": "A black plastic water butt in a sunny garden warms the water inside faster than a white one."},
                {"s": "A black rubbish bag left in strong sunshine warms up faster than a white one."}])

mcq("S33-29", "P4.8", 2, "{s} Why are they matt black?",
    [o("Matt black is a good emitter, so they transfer energy away quicker.", True),
     o("Matt black is a good absorber, so they take in energy from the air faster.", why="Their job is to lose energy, and they are hotter than the air. What matters is emitting: matt black is a good emitter."),
     o("Matt black is a poor emitter, so heat stays inside for longer.", why="Matt black is a good emitter, not a poor one. That helps them lose energy faster."),
     o("Matt black is a good conductor, so heat flows out of them faster.", why="Colour doesn't make a material a better conductor. Matt black helps by emitting infrared well.")],
    "These parts are hotter than their surroundings and need to lose energy. Matt black is the best emitter of infrared, so they transfer energy away faster.",
    ["emitter", "infrared"], not_with=["S33-08", "S33-09", "S33-10", "S33-11"],
    variants=[{"s": "The cooling pipes on the back of a fridge carry energy away from the inside, and they are painted matt black."},
              {"s": "A metal heat sink fixed to a computer chip carries energy away from the chip. Its fins are matt black."}])

mcq("S33-30", "P4.8", 3, "Which of these cans gives out the most infrared each second?",
    [o("A matt black can at 80 °C", True),
     o("A shiny silver can at 80 °C", why="It is just as hot, but shiny silver is a poor emitter. A matt black can at the same temperature emits more."),
     o("A matt black can at 40 °C", why="Matt black emits well, but a cooler object gives out less infrared each second."),
     o("A shiny silver can at 40 °C", why="This can is both a poor emitter and cooler, so it gives out the least.")],
    "Two things increase the rate of emission: a hotter object, and a better emitting surface (matt black). The hot matt black can has both.",
    ["emitter", "temperature", "infrared"], not_with=["S33-07", "S33-10"])

# ---------- P4.10 reducing unwanted energy transfer ----------
mcq("S33-14", "P4.10", 2, "Loft insulation made of {m} is laid in a thick layer on the floor of a loft. Most of the layer is air held between the fibres. How does it reduce energy transfer from the house through the ceiling?",
    [o("Trapped air is a poor conductor and cannot move to form convection currents.", True),
     o("Trapped air is a poor conductor and reflects infrared back into the house.", why="Air doesn't reflect infrared. It helps because it is a poor conductor and, being trapped, can't form convection currents."),
     o("The fibres absorb the heat and trap it so that it cannot escape upwards.", why="'Traps heat' doesn't explain anything. The trapped air is a poor conductor and can't move to form convection currents."),
     o("The fibres conduct heat back down into the rooms below the loft.", why="The fibres don't send energy back. The trapped air is a poor conductor and can't form convection currents.")],
    "Air is a poor conductor. Trapping it between fibres also stops it moving, so convection currents can't form. Less energy is transferred through the ceiling.",
    ["insulation", "trapped air", "conduction", "convection"], not_with=["S33-15", "S33-23", "S33-27", "S33-63"],
    variants=[{"m": "glass fibre"}, {"m": "sheep's wool"}, {"m": "mineral wool"}])

mcq("S33-15", "P4.10", 3, "The outer walls of a house are two layers of brick with an air gap between them. Filling the gap with foam reduces energy transfer, even though air is already a poor conductor. Why?",
    [o("Air trapped in the foam can't move, so convection in the gap stops.", True),
     o("Foam is a far poorer conductor than the air in the gap was.", why="Air is already a very poor conductor, and the foam is mostly air. The gain comes from stopping the air moving."),
     o("Foam reflects infrared from the inner wall back into the house.", why="Foam isn't a shiny reflector. It helps by holding the air still, so convection currents can't form."),
     o("Foam absorbs the heat and stores it inside the wall.", why="Insulation doesn't work by storing energy. It holds the air still, so convection currents can't form.")],
    "In an open cavity, air warmed by the inner wall rises and cooler air sinks by the outer wall: a convection current. Foam traps the air in small pockets, so it can't circulate.",
    ["cavity wall insulation", "convection", "trapped air"], not_with=["S33-14", "S33-27"])

cols("S33-16", "P4.10", 3, "A vacuum flask keeps a hot drink hot. Which transfers does each part mainly reduce? Choose one answer in each column.",
     [("The vacuum between the walls", [o("Conduction and convection", True),
         o("Radiation", why="Radiation crosses a vacuum easily. The vacuum stops conduction and convection, because they need particles."),
         o("Conduction only", why="With no particles there can be no convection either. The vacuum stops both.")]),
      ("The silvered surfaces of the walls", [o("Radiation", True),
         o("Conduction and convection", why="Shiny surfaces don't stop conduction or convection. They reduce radiation: poor emitters that reflect infrared."),
         o("Conduction only", why="Being shiny metal doesn't reduce conduction. Shiny surfaces reduce radiation.")]),
      ("The plastic stopper", [o("Conduction and convection", True),
         o("Radiation", why="The stopper is not a shiny surface. Plastic is a poor conductor, and it stops warm air rising out of the top."),
         o("Conduction only", why="Plastic is a poor conductor, but the stopper also stops warm air and vapour leaving the top: convection.")])],
     "Vacuum: no particles, so no conduction or convection. Silvered walls: poor emitters that reflect infrared, so less radiation. Plastic stopper: a poor conductor that stops warm air escaping.",
     ["vacuum flask", "conduction", "convection", "radiation"], not_with=["S33-17", "S33-26", "S33-28"])

mcq("S33-17", "P4.10", 2, "A vacuum flask has a vacuum between its two walls. Why does the vacuum reduce energy transfer?",
    [o("It contains no particles to pass on or carry energy.", True),
     o("It contains no air, so it reflects infrared back.", why="A vacuum doesn't reflect anything. It has no particles at all, so conduction and convection can't happen."),
     o("It contains no medium, so it absorbs the heat.", why="A vacuum can't absorb anything. It has no particles, so conduction and convection can't happen."),
     o("It contains cold air, which is a poor conductor.", why="A vacuum contains no air at all. With no particles, conduction and convection can't happen.")],
    "A vacuum has no particles. Conduction and convection both need particles, so neither can happen across it. Only radiation can cross, which the silvered walls reduce.",
    ["vacuum", "particles", "vacuum flask"], not_with=["S33-16", "S33-26"])

mcq("S33-18", "P4.10", 2, "A {s} is covered with a lid. How does the lid reduce energy transfer?",
    [o("It stops warm air and vapour carrying energy away from the surface.", True),
     o("It is a poor conductor, so no energy at all can pass through it.", why="Some energy still passes through any lid. Its main effect is to stop warm air and vapour leaving: less convection and evaporation."),
     o("It absorbs the infrared and stores it in the lid until it is cool.", why="A lid doesn't store the energy for later. It stops warm air and vapour leaving the surface."),
     o("It traps the heat inside so that the heat has nowhere to go.", why="'Traps the heat' doesn't say how. The lid stops warm air and vapour carrying energy away: less convection and evaporation.")],
    "Without a lid, warm air and water vapour rise from the surface and carry energy away (convection and evaporation). A lid stops this, so the liquid cools more slowly.",
    ["convection", "evaporation", "lid"], not_with=["S33-19"],
    variants=[{"s": "beaker of hot water in an experiment"}, {"s": "cup of hot coffee"}, {"s": "pan of hot soup"}])

LID = dict(kind="line", xlabel="time in minutes", ylabel="temperature in °C", xmax=30, ymax=100, xstep=5, ystep=10,
           lines=[dict(pts=[[0, 80], [5, 52], [10, 37], [15, 29], [20, 25], [25, 22.5], [30, 21.5]], label="P"),
                  dict(pts=[[0, 80], [5, 64], [10, 52], [15, 43.5], [20, 37], [25, 32.5], [30, 29]], label="Q")])
twotier("S33-19", "P4.10", 2, "Two identical beakers of water at 80 °C cool in a room at 20 °C. One beaker has a lid and the other has none. The graph shows their temperatures.",
        "Which line shows the beaker with the lid?",
        [o("Line Q", True),
         o("Line P", why="Line P cools faster. The lid reduces energy transfer, so the beaker with the lid cools more slowly: line Q."),
         o("You can't tell from the graph", why="You can: the lid reduces energy transfer, so the beaker with the lid cools more slowly.")],
        "Why?",
        [o("It cools more slowly, as the lid reduces convection and evaporation", True, sup="Line Q"),
         o("It cools faster, as the lid traps hot air that heats the room", why="The lid reduces energy transfer from the water, so that beaker cools more slowly.", sup="Line P"),
         o("It cools faster, as the lid is a good conductor", why="A lid reduces energy transfer overall, because it stops warm air and vapour leaving. That beaker cools more slowly.", sup="Line P"),
         o("Both lines end close to room temperature", why="They are heading for 20 °C, but at different rates. The slower one has the lid.", sup="You can't tell from the graph")],
        "A lid stops warm air and water vapour leaving the surface, which reduces convection and evaporation. That beaker cools more slowly (line Q), and neither falls below room temperature.",
        ["lid", "convection", "evaporation", "rate of cooling"], graph=LID, not_with=["S33-18"])

mcq("S33-20", "P4.10", 2, "Double glazing has two panes of glass with a narrow gap of air between them. How does it reduce energy transfer through a window?",
    [o("The air in the narrow gap is a poor conductor and hardly circulates.", True),
     o("The second pane reflects infrared from the room back inside.", why="Clear glass is not a shiny reflector. The gap works because air is a poor conductor and hardly moves in a narrow gap."),
     o("The two panes absorb the heat and store it in the gap.", why="Glass doesn't store energy for the room. The gap of air is a poor conductor that hardly circulates."),
     o("Glass is a good conductor, so two panes carry heat back inside.", why="Glass doesn't send energy back. The air in the narrow gap is a poor conductor that hardly circulates.")],
    "Air is a poor conductor. In a narrow gap it can hardly circulate, so convection is small too. Less energy passes through the window.",
    ["double glazing", "conduction", "convection"], not_with=["S33-21", "S33-64"])

multi("S33-21", "P4.10", 1, "Which of these would reduce energy transfer from a warm house on a cold day? Choose all that apply.",
      [o("Laying a thick layer of insulation in the loft", True),
       o("Filling the cavity walls with foam", True),
       o("Fixing shiny foil to the wall behind radiators", True),
       o("Replacing wooden window frames with thin metal ones", why="Metal is a good conductor, so energy would pass through the frames faster."),
       o("Taking up the carpets and leaving bare floorboards", why="Carpet traps air, a poor conductor. Removing it lets more energy through the floor."),
       o("Opening the small top windows for a few hours", why="Warm air would rise out of the windows and cold air flow in: more energy lost by convection.")],
      "Loft insulation and cavity wall foam trap air, which is a poor conductor and can't form convection currents. Shiny foil reflects infrared back into the room.",
      ["insulation", "conduction", "convection", "radiation"], not_with=["S33-14", "S33-15", "S33-22"])

twotier("S33-22", "P4.10", 3, "Shiny foil is fixed to the wall behind a radiator. It reduces the energy transferred into the wall.",
        "Which method does the foil mainly reduce?",
        [o("Radiation", True),
         o("Conduction", why="The foil is thin and touches the wall, so it doesn't reduce conduction. Its shiny surface reduces radiation."),
         o("Convection", why="Air still flows up behind the radiator. The shiny foil reduces radiation.")],
        "How?",
        [o("Its shiny surface reflects infrared back into the room", True, sup="Radiation"),
         o("Shiny metal is a good conductor, so it carries heat back to the radiator", why="Shiny metal's conduction isn't what helps here. Its shiny surface reflects infrared.", sup="Conduction"),
         o("It is a poor conductor, so heat can't pass through it into the wall", why="Metal foil is a good conductor. It helps because its shiny surface reflects infrared.", sup="Conduction"),
         o("Its smooth surface stops warm air rising behind the radiator", why="Warm air still rises. The foil helps because its shiny surface reflects infrared.", sup="Convection")],
        "A shiny surface is a good reflector of infrared. Foil behind a radiator reflects infrared back into the room, so less energy goes into the wall.",
        ["reflector", "radiation", "infrared"], not_with=["S33-21"])

mcq("S33-23", "P4.10", 2, "{s} Why does it keep {who} warm?",
    [o("Air trapped in it is a poor conductor and can't move about.", True),
     o("It absorbs the cold and stops it reaching the skin.", why="Cold isn't something that moves or is absorbed. Energy moves from the warm body outwards, and trapped air slows it."),
     o("It traps the heat so that none of it can escape at all.", why="Some energy always escapes. The trapped air is a poor conductor and can't form convection currents, so it escapes slowly."),
     o("Its fibres are good conductors that carry heat back in.", why="The fibres don't send energy back. The trapped air is a poor conductor and can't move to form convection currents.")],
    "Air is a poor conductor. Held still between fibres, fur or feathers, it also can't form convection currents, so energy leaves the body more slowly.",
    ["insulation", "trapped air", "conduction", "convection"], not_with=["S33-14", "S33-27"],
    variants=[{"s": "An arctic fox has thick, fluffy fur.", "who": "the fox"}, {"s": "A walker wears a thick woollen jumper.", "who": "the walker"},
              {"s": "A duvet is filled with soft feathers.", "who": "a sleeper"}])

mcq("S33-24", "P4.10", 2, "{s} How does it reduce energy transfer from the body?",
    [o("Its shiny surface cuts down radiation from the body.", True),
     o("Its metal surface conducts energy back into the body.", why="Shiny metal being a conductor isn't what helps. Its shiny surface reduces radiation: it is a poor emitter and reflects infrared."),
     o("Its shiny surface absorbs infrared given out by the Sun.", why="Shiny surfaces are poor absorbers. The blanket helps by reducing radiation from the body."),
     o("Its thin layer stops all energy transfer by conduction.", why="A thin sheet can't stop conduction. It reduces radiation, because shiny surfaces are poor emitters and good reflectors.")],
    "A shiny surface is a poor emitter and a good reflector of infrared, so a foil blanket reduces energy transfer by radiation. Wrapped close, it also stops the wind carrying warm air away.",
    ["radiation", "reflector", "emitter"],
    variants=[{"s": "At the end of a marathon, runners are wrapped in thin, shiny foil blankets."},
              {"s": "A rescued walker is wrapped in a thin, shiny foil survival blanket."}])

typed("S33-27", "P4.10", 1, "{s} Name the substance trapped inside it that makes it a good insulator.", "One or two words",
      ["air", "trapped air", "air pockets", "pockets of air", "air bubbles", "bubbles of air", "still air", "gas", "trapped gas"],
      ["fibres", "fibreglass", "glass fibre", "wool", "foam", "plastic", "heat", "vacuum", "water", "feathers", "nothing", "oxygen", "carbon dioxide", "bubbles"],
      ["air", "Trapped air", "air pockets", "pockets of air", "air bubbles", "trapped air between the fibres", "gas", "still air", "Air."],
      ["fibres", "wool", "foam", "heat", "vacuum", "plastic", "nothing", "water"],
      "Air is a poor conductor. Trapped in small pockets it also can't move, so it can't form convection currents.",
      ["trapped air", "insulation"],
      rw={"fibres": "The fibres hold it in place, but what insulates is the air trapped between them.", "fibreglass": "The fibres hold it in place, but what insulates is the air trapped between them.",
          "glass fibre": "The fibres hold it in place, but what insulates is the air trapped between them.", "wool": "The wool holds it in place, but what insulates is the air trapped in it.",
          "foam": "The foam holds it in place, but what insulates is the air trapped in it.", "plastic": "The plastic holds it in place, but what insulates is the air trapped in it.",
          "heat": "Heat isn't a substance. The substance trapped inside is air.", "vacuum": "There is no vacuum here. The insulating substance is trapped air.",
          "water": "Water would let more energy through. The insulating substance is trapped air.", "feathers": "Feathers hold it in place, but what insulates is the air trapped between them.",
          "nothing": "The spaces are full of air, and that trapped air is what insulates.", "oxygen": "Say the whole substance: air.", "carbon dioxide": "The pockets hold air.", "bubbles": "Bubbles of what? Say air."},
      accept_if=[["air"], ["gas"]], reject_words=["not", "no", "vacuum", "moving"],
      not_with=["S33-14", "S33-15", "S33-23", "S33-63"],
      variants=[{"s": "Loft insulation is a thick, fluffy layer of glass fibre."}, {"s": "A woollen jumper keeps you warm on a cold day."},
                {"s": "Expanded polystyrene foam is used to make disposable cups for hot drinks."}])

typed("S33-28", "P4.10", 2, "The walls of a vacuum flask have shiny silvered surfaces facing the vacuum. Name the method of thermal energy transfer these surfaces reduce.", "One word",
      ["radiation", "thermal radiation", "infrared radiation", "infrared", "IR", "heat radiation", "infrared waves", "radiating", "infra red"],
      ["conduction", "convection", "evaporation", "heat", "insulation", "reflection", "absorption", "emission"],
      ["radiation", "Radiation", "thermal radiation", "radation", "infrared radiation", "infra-red", "IR", "radiaton"],
      ["conduction", "convection", "evaporation", "heat", "insulation", "reflection", "light"],
      "Shiny surfaces are poor emitters and good reflectors of infrared, so they reduce energy transfer by radiation, the only method that can cross the vacuum.",
      ["radiation", "vacuum flask", "reflector"],
      rw={"conduction": "The vacuum stops conduction. The shiny surfaces reduce radiation.", "convection": "The vacuum stops convection. The shiny surfaces reduce radiation.",
          "evaporation": "The stopper reduces evaporation. The shiny surfaces reduce radiation.", "heat": "Name the method: radiation.",
          "insulation": "Name the method of transfer that is reduced: radiation.", "reflection": "Reflection is how they work. Name the method they reduce: radiation.",
          "absorption": "Name the method of transfer they reduce: radiation.", "emission": "Emitting less is how they work. Name the method they reduce: radiation."},
      not_with=["S33-16", "S33-26"])

COLS_INS = ["The material wrapped round the beaker", "The temperature after 10 minutes", "The starting temperature of the water"]
cols("S33-31", "P4.10", 2, "A student wraps identical beakers of hot water in different materials and measures the temperature of each after 10 minutes. Choose one answer in each column.",
     [("Independent variable", [o(COLS_INS[0], True),
         o(COLS_INS[1], why="This is what the student measures: the dependent variable."),
         o(COLS_INS[2], why="This should be the same every time: a control variable.")]),
      ("Dependent variable", [o(COLS_INS[1], True),
         o(COLS_INS[0], why="The student chooses the material, so it is the independent variable."),
         o(COLS_INS[2], why="This should be the same every time: a control variable.")]),
      ("Control variable", [o(COLS_INS[2], True),
         o(COLS_INS[0], why="The material is changed on purpose: the independent variable."),
         o(COLS_INS[1], why="This is measured: the dependent variable.")])],
     "Independent: the material (what you change). Dependent: the temperature after 10 minutes (what you measure). Control: starting temperature, volume of water, thickness of material, the room.",
     ["independent variable", "dependent variable", "control variable", "insulation"], not_with=["S33-32"])

mcq("S33-32", "P4.10", 2, "A student wraps beakers of hot water in different materials and records the fall in temperature over 10 minutes: no wrapping 24 °C, bubble wrap 9 °C, cotton wool 12 °C, newspaper 15 °C. Which material is the best insulator?",
    [o("Bubble wrap", True),
     o("Cotton wool", why="Cotton wool's water fell by 12 °C, more than bubble wrap's 9 °C, so it let more energy out."),
     o("Newspaper", why="Newspaper's water fell by 15 °C, more than bubble wrap's 9 °C, so it let more energy out."),
     o("No wrapping", why="This is the comparison with no insulation. Its water cooled the most: by 24 °C.")],
    "The best insulator lets least energy out, so its water has the smallest fall in temperature: bubble wrap, 9 °C.",
    ["insulation", "insulator"], not_with=["S33-31"])

spot("S33-25", "P4.8", 2, "A student explains why a black car warms up faster than a white car in sunshine.",
     ["Both cars are parked in the same sunshine.", "The black paint is a better conductor than the white paint.",
      "So the black car takes in energy from the Sun faster.", "So the black car warms up more quickly."], 1,
     [o("The black paint is a better absorber of infrared than the white paint.", True),
      o("The black paint is a better reflector of infrared than the white paint.", why="White is the better reflector. Black absorbs more of the infrared from the Sun."),
      o("The black paint is a poorer emitter of infrared than the white paint.", why="Black is the better emitter, not the poorer one. And the Sun is hotter than the car, so absorption is what matters."),
      o("The black paint is a better insulator than the white paint.", why="The energy arrives as infrared radiation, so insulation isn't the point. Black absorbs more infrared.")],
     "Energy from the Sun arrives by radiation, not conduction. Black is a better absorber of infrared than white, so the black car warms up faster.",
     ["absorber", "infrared", "radiation"], not_with=["S33-06", "S33-11"])

spot("S33-26", "P4.10", 2, "A student explains how a vacuum flask keeps a drink hot.",
     ["The flask has two glass walls with a vacuum between them.", "The vacuum has no particles, so it stops conduction and convection.",
      "The silvered surfaces are good conductors, so they carry heat back into the drink.", "The stopper stops warm air and vapour leaving the top."], 2,
     [o("The silvered surfaces reflect infrared, so they reduce radiation.", True),
      o("The silvered surfaces reflect infrared, so they reduce conduction.", why="Reflecting infrared reduces radiation, not conduction. The vacuum already stops conduction."),
      o("The silvered surfaces are poor conductors, so they reduce radiation.", why="Silvering is a thin metal coating, a good conductor, and conduction has nothing to do with radiation. Silvering reflects infrared."),
      o("The silvered surfaces are poor conductors, so they reduce conduction.", why="Silvering is a thin metal coating, a good conductor. It reduces radiation by reflecting infrared.")],
     "Shiny silvered surfaces are poor emitters and good reflectors of infrared, so they reduce radiation. The vacuum stops conduction and convection.",
     ["vacuum flask", "radiation", "reflector"], not_with=["S33-16", "S33-17", "S33-28"])


# Spot the error practice set (never in a Star check)
spot("S33-61", "P4.8", 2, "A student explains which teapot keeps tea hot for longer.",
     ["A shiny silver surface is a good emitter of infrared.", "So a shiny teapot loses energy by radiation quickly.",
      "So tea in a shiny teapot cools faster than tea in a matt black one."], 0,
     [o("A shiny silver surface is a poor emitter of infrared.", True),
      o("A shiny silver surface is a good absorber of infrared.", why="Shiny silver is a poor absorber. And a hot teapot loses energy by emitting, so emission is what matters."),
      o("A shiny silver surface is a good conductor of infrared.", why="Infrared is radiation, not conduction. Shiny silver is a poor emitter of infrared."),
      o("A shiny silver surface is a poor reflector of infrared.", why="Shiny silver is a good reflector. It is a poor emitter, so a shiny teapot keeps tea hot for longer.")],
     "Shiny silver is a poor emitter of infrared, so a shiny teapot loses energy by radiation slowly and keeps tea hot for longer than a matt black one.",
     ["emitter", "infrared"], carried=[1, 2], practice=True)

spot("S33-62", "P4.8", 2, "A student compares two identical matt black cans holding the same volume of water.",
     ["Can A holds water at 80 °C and can B holds water at 40 °C.", "The room is at 20 °C.",
      "Both cans give out infrared at the same rate, because their surfaces are the same.", "So both cans cool at the same rate at first."], 2,
     [o("Can A gives out infrared at a greater rate, because it is hotter.", True),
      o("Can B gives out infrared at a greater rate, because it is cooler.", why="Cooler objects give out less infrared each second, not more."),
      o("Can A gives out infrared at a greater rate, because it is larger.", why="The cans are identical. Can A emits faster because it is hotter."),
      o("Can B gives out infrared at a greater rate, because it is smaller.", why="The cans are identical. The hotter can, A, emits faster.")],
     "With identical surfaces, the hotter object gives out infrared at the greater rate. Can A cools faster at first.",
     ["emitter", "temperature"], carried=[3], practice=True)

spot("S33-63", "P4.10", 2, "A student explains how loft insulation works.",
     ["Loft insulation is a thick layer of fibres.", "Air is trapped between the fibres.", "Air is a poor conductor.",
      "The fibres trap the heat in the house so it can never escape."], 3,
     [o("The trapped air can't move, so convection currents can't form.", True),
      o("The trapped air can't move, so it reflects infrared back down.", why="Air doesn't reflect infrared. Because it can't move, it can't form convection currents."),
      o("The fibres absorb the heat, so it can't reach the roof.", why="That is the same 'trapping heat' idea. The trapped air can't move, so convection currents can't form."),
      o("The fibres absorb the heat, so it is reflected back down.", why="Fibres don't reflect energy back. The trapped air can't move, so convection currents can't form.")],
     "Loft insulation works because trapped air is a poor conductor and can't move, so convection currents can't form. Some energy still escapes, just more slowly.",
     ["insulation", "trapped air", "convection"], practice=True)

spot("S33-64", "P4.10", 2, "A student explains how double glazing works.",
     ["Double glazing has two panes of glass with a gap between them.", "The gap is filled with air, which is a good conductor.",
      "The gap is narrow, so convection currents hardly form.", "So less energy is transferred through the window."], 1,
     [o("The gap is filled with air, which is a poor conductor.", True),
      o("The gap is filled with air, which is a good reflector of infrared.", why="Air doesn't reflect infrared. It helps because it is a poor conductor."),
      o("The gap is filled with foam, which is a poor conductor.", why="Foam would block the view. The gap holds air, which is a poor conductor."),
      o("The gap is filled with foam, which is a good reflector of infrared.", why="The gap holds air, not foam, and neither reflects infrared well. Air helps because it is a poor conductor.")],
     "Air is a poor conductor, and in a narrow gap it can hardly circulate. So double glazing reduces both conduction and convection.",
     ["double glazing", "conduction", "convection"], practice=True)
