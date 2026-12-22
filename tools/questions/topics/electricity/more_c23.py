# Added 23 Dec after ChatGPT's coverage check.
numeric("S14-51", "P2.20", 2, "A {V} V battery passes {Q} C of charge through a {dev}. How much energy does each coulomb transfer to the {dev}?", "J",
        [{"V": V, "Q": Q, "dev": d, "answer": V} for V, Q, d in
         [(12, 5, "motor"), (6, 20, "lamp"), (9, 4, "buzzer"), (3, 15, "lamp"), (1.5, 30, "small motor"), (24, 8, "heater")]],
        "Voltage is the energy transferred per unit charge, and 1 V is 1 J per coulomb. So each coulomb transfers {V} J, however much charge flows. The {Q} C only tells you the total: {Q} × {V} J.",
        ["voltage", "joule per coulomb"], wrong_from=["V*Q", "V/Q", "Q/V"])

cols("S70-51", "P2.22", 2, "A student connects each material in turn into a circuit with a cell and a lamp. Does the lamp light? Choose one answer in each column.",
     [("Aluminium foil", [o("It lights", True), o("It stays off", why="Aluminium is a metal, and metals are good electrical conductors, so the lamp lights.")]),
      ("Plastic straw", [o("It lights", why="Plastic is an electrical insulator: almost no charge can flow through it, so the lamp stays off."), o("It stays off", True)]),
      ("Glass rod", [o("It lights", why="Glass is an electrical insulator, so the lamp stays off."), o("It stays off", True)])],
     "Metals such as aluminium are electrical conductors, so the lamp lights. Plastic and glass are insulators, so almost no current flows and the lamp stays off.",
     ["conductor", "insulator"])
