# Added 23 Dec after ChatGPT's coverage check: points that couldn't fill their share of a check.
twotier("S77-51", "P5.12", 2, "Blocks X and Y have the same mass. Each is given the same amount of energy. Block X warms by 5 °C and block Y warms by 10 °C.",
        "Which block is made of the material with the greater specific heat capacity?",
        [o("Block X", True),
         o("Block Y", why="Y warmed more, so each °C took less energy. The material needing more energy for each °C, X, has the greater specific heat capacity."),
         o("Both the same", why="Equal masses given equal energy warmed by different amounts, so the materials differ.")],
        "Why?",
        [o("Each kilogram needed more energy for each °C rise.", True, sup="Block X"),
         o("Its temperature rose more for the same energy.", why="A bigger rise for the same energy means each °C took less energy: a smaller specific heat capacity.", sup="Block Y"),
         o("Its particles hold more energy at a higher temperature.", why="Both blocks received the same energy. What matters is how much energy each °C rise takes.", sup="Block Y"),
         o("Equal masses given equal energy store it equally.", why="They store the same energy, but their temperatures rose by different amounts, so the materials differ.", sup="Both the same")],
        "Specific heat capacity is the energy needed to raise 1 kg by 1 °C. Block X rose by only 5 °C for the same energy and mass, so each °C took twice as much energy: X's material has the greater specific heat capacity.",
        ["specific heat capacity"])

mcq("S77-52", "P5.12", 2, "A student says that a 2 kg block of copper has a greater specific heat capacity than a 1 kg block of copper. Why is the student wrong?",
    [o("It is a property of copper, so every piece of copper has the same value.", True),
     o("The 1 kg block has the greater value, as it warms up faster when heated.", why="A smaller block does warm faster, but specific heat capacity is per kilogram, so both blocks of copper have the same value."),
     o("It depends only on the temperature of the copper, not on its mass.", why="Specific heat capacity is a property of the material, the same for any piece of copper, whatever its temperature."),
     o("The 2 kg block needs less energy, as its energy spreads out further.", why="The 2 kg block needs twice as much energy for each °C, because it has twice the mass. The value per kilogram is the same.")],
    "Specific heat capacity is the energy needed to raise the temperature of 1 kg by 1 °C. It belongs to the material, so a bigger block of copper needs more energy in total but has the same specific heat capacity.",
    ["specific heat capacity"])

twotier("S76-51", "P5.8", 2, "A sample of solid candle wax is heated at a steady rate. Its temperature rises, stays at 55 °C for 4 minutes while the heater is still on, then rises again.",
        "During those 4 minutes, what happens to the energy stored in the wax?",
        [o("It increases", True),
         o("It stays the same", why="The heater is still supplying energy, and it is stored in the wax even though the temperature isn't rising."),
         o("It decreases", why="The heater is supplying energy to the wax, so the energy stored can't fall.")],
        "Why?",
        [o("Energy overcomes forces between particles as the wax melts.", True, sup="It increases"),
         o("The temperature isn't rising, so no energy is being stored.", why="Temperature only shows the particles' kinetic energy. While the wax melts, the energy is used to overcome the forces between the particles.", sup="It stays the same"),
         o("Energy leaves the wax as fast as the heater supplies it.", why="If that were so, the temperature would not rise again afterwards. It stays at 55 °C because the wax is melting.", sup="It stays the same"),
         o("The wax gives out energy as it turns into a liquid.", why="Melting takes in energy. The wax would give energy out when it freezes.", sup="It decreases")],
        "Heating increases the energy stored in a system. While the wax melts at 55 °C, the energy is used to overcome the forces between its particles, so the temperature stays the same until all of it has melted.",
        ["change of state", "melting"], not_with=["S76-18"])
