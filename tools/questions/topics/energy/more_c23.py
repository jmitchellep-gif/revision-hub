# Added 23 Dec after ChatGPT's coverage check.
twotier("S36-51", "P4.16", 2, "One motor transfers twice as much energy as a second motor, but takes three times as long to do it.",
        "Which motor is more powerful?",
        [o("The second motor", True),
         o("The first motor", why="It transfers more energy in total, but over three times as long, so it transfers less energy each second."),
         o("Both the same", why="Twice the energy in three times the time is a smaller rate, so the powers are not the same.")],
        "Why?",
        [o("Its rate of energy transfer is higher.", True, sup="The second motor"),
         o("It transfers more energy in total.", why="Power is about how fast energy is transferred, not the total. The first motor transfers 2 units in 3 times the time: less each second.", sup="The first motor"),
         o("It runs for longer, so it does more work.", why="Running longer doesn't mean more powerful. Power is the energy transferred each second.", sup="The first motor"),
         o("Both transfer energy, so their powers match.", why="Both transfer energy, but at different rates, and power is the rate.", sup="Both the same")],
        "Power is the rate of transfer of energy. The first motor transfers 2 units of energy in 3 units of time, about 0.67 units per unit of time. The second transfers 1 unit of energy in 1 unit of time, so it is more powerful.",
        ["power", "rate of transfer of energy"])

mcq("S75-51", "P4.18", 2, "A solar power station uses mirrors to focus sunlight onto a tower. Which describes how it generates electricity?",
    [o("Sunlight heats a fluid, steam turns a turbine, the turbine turns a generator.", True),
     o("Sunlight hits solar cells, which spin a turbine and then a generator.", why="Solar cells make electricity directly and don't turn anything. In this station the focused sunlight heats a fluid to make steam."),
     o("Sunlight makes steam, which spins a generator that then drives a turbine.", why="The order is the wrong way round: the steam turns the turbine, and the turbine turns the generator."),
     o("Sunlight warms a liquid that flows out to the grid, carrying the current.", why="A hot fluid doesn't carry an electric current. Its steam turns a turbine, and the turbine turns a generator.")],
    "The mirrors focus sunlight onto the tower, heating a fluid. That makes steam, which turns a turbine (kinetic energy), and the turbine drives a generator that transfers the energy electrically to the grid.",
    ["solar heating", "turbine", "generator"])
