# More Star check families for S42 Absolute zero and the Kelvin scale (P5.16, P5.17), S43 Temperature and molecular
# speed (P5.18, P5.19) and S76 Changes of state (P5.8-P5.11, Physics only). Added 22 Dec so a 10 + 5 + 5 run of
# Star checks never repeats a family. New situations and question shapes, not new numbers on old items.
# Evidence (/tmp/inputs/t5/misconceptions.md): -273 °C given with no extrapolation of the data; absolute zero taken as
# a freezing point; subtracting 273 instead of adding; collisions between molecules given instead of collisions with the
# walls; 'motion decreases'; constant temperature not linked to constant kinetic energy; temperature and energy treated
# as the same thing; kinetic energy said to rise during a change of state; liquid particles described as far apart;
# repeating readings as the cure for every fault; accuracy and precision confused.
# Equations are never recalled (John, 16 Dec): students have the equation sheet.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.


def _m(x):
    """Number as printed, with a real minus sign."""
    s = "%g" % x
    return s.replace("-", "−")


# =====================================================================
# S42 Absolute zero and the Kelvin scale
# =====================================================================

# ---------------- P5.16 absolute zero ----------------
v = []
for p1, p2 in [(100, 138), (95, 131), (110, 152), (104, 144), (120, 165), (105, 144)]:
    r = (p2 - p1) / 100
    n = p1 / r
    v.append({"p1": p1, "p2": p2, "answer": round(-p1 * 100 / (p2 - p1), 6), "r": "%g" % r, "n": "%d" % round(n), "ans": _m(-round(n))})
numeric("S42-22", "P5.16", 3,
        "A student heats a sealed flask of air and measures its pressure. The volume stays the same. At 0 °C the pressure is {p1} kPa; at 100 °C it is {p2} kPa. "
        "Her graph of pressure against temperature in °C is a straight line. Use her results to estimate the temperature, in °C, at which the pressure of the air would fall to zero.",
        "°C", v,
        "Find how much the pressure changes for each degree. Dividing {p1} kPa by this gives how many degrees below 0 °C the pressure reaches zero.\n"
        "Change per °C = ({p2} − {p1}) ÷ 100\nChange per °C = {r} kPa\nDegrees below 0 °C = {p1} ÷ {r}\nDegrees below 0 °C = {n}\nT = 0 − {n}\nT = {ans} °C\n"
        "The estimate must come from the data: writing −273 °C without using the results earns no marks. Real results have errors, so the estimate is close to −273 °C, not exact.",
        ["absolute zero", "extrapolate", "pressure"],
        wrong_from=["-273", "-p1", "-p2", "-(p2-p1)", "-100*p2/(p2-p1)", "100*p1/(p2-p1)", "-p1*(p2-p1)/100"], tol=dict(abs=1),
        not_with=["S42-04", "S42-05"])

mcq("S42-23", "P5.16", 2,
    "Two sealed flasks of the same volume are filled, one with helium and one with oxygen, at different pressures. Each flask is cooled and its pressure measured at several temperatures. "
    "Both graphs of pressure against temperature in °C are straight lines, but the helium line is steeper. Both lines are extended back to zero pressure. Where do they meet the temperature axis?",
    [o("In the same place for helium and oxygen", True),
     o("At a higher temperature for the steeper line", why="A steeper line does fall faster, but it starts from a higher pressure. Both lines reach zero pressure at the same temperature, absolute zero."),
     o("At each gas's own freezing point", why="Absolute zero isn't a freezing point: substances freeze at many different temperatures. Every gas's line meets the axis at the same temperature."),
     o("At 0 °C for both gases", why="At 0 °C both gases still have a large pressure. The lines have to be extended much further, to the same temperature far below 0 °C.")],
    "Extending the pressure-temperature line of any gas back to zero pressure gives the same temperature, about −273 °C. Absolute zero is the same for every substance: it is where particles have the least possible kinetic energy.",
    ["absolute zero", "extrapolate", "pressure"], not_with=["S42-04"])

# ---------------- P5.17 the Kelvin scale ----------------
v = []
for t, T in [(0, 360), (5, 280), (10, 220), (15, 170), (20, 130), (30, 90)]:
    v.append({"t": t, "T": T, "when": "at the start" if t == 0 else "after %d minutes" % t, "as": _m(T - 273), "answer": T - 273})
numeric("S42-24", "P5.17", 2,
        "A sealed flask of gas is cooled in a bath of liquid nitrogen. A temperature probe records the temperature of the gas. The graph shows its temperature, in kelvin, against time. "
        "Use the graph to find the temperature of the gas, in °C, {when}.",
        "°C", v,
        "Read the temperature in kelvin from the graph, then subtract 273 to change it to °C.\nT = {T} − 273\nT = {as} °C",
        ["kelvin", "Celsius"], wrong_from=["T", "T+273", "273-T"], tol=dict(abs=5),
        graph=dict(kind="line", xlabel="time in minutes", ylabel="temperature in K", xmax=30, ymax=400, xstep=5, ystep=50,
                   lines=[dict(pts=[[0, 360], [5, 280], [10, 220], [15, 170], [20, 130], [25, 110], [30, 90]])]))

v = []
for c, k in [(45, 320), (20, 290), (-15, 260), (80, 350), (60, 335), (-40, 230)]:
    d = k - (c + 273)
    raw = abs(k - c)
    hl, lh = ("higher", "lower") if d > 0 else ("lower", "higher")
    v.append({"c": _m(c), "k": k, "d": abs(d), "raw": raw, "ck": c + 273,
              "key": "The probe reads %d K %s than the thermometer" % (abs(d), hl),
              "w1": "The probe reads %d K %s than the thermometer" % (abs(d), lh),
              "w2": "The probe reads %d K %s than the thermometer" % (raw, hl),
              "w3": "The probe reads %d K %s than the thermometer" % (raw, lh)})
mcq("S42-25", "P5.17", 2,
    "A thermometer and a temperature probe are placed in the same beaker. The thermometer reads {c} °C. The probe reads {k} K. How do the two readings compare?",
    [o("{key}", True),
     o("{w1}", why="{c} °C is {c} + 273 = {ck} K. Compare that with the probe's {k} K: the difference is the other way round."),
     o("{w2}", why="That compares {k} with {c} as if they were on the same scale. Change {c} °C to kelvin first: {ck} K."),
     o("{w3}", why="That compares {k} with {c} as if they were on the same scale. Change {c} °C to kelvin first: {ck} K, then compare with {k} K.")],
    "Put both readings on one scale before comparing.\nTemperature in K = temperature in °C + 273\n= {c} + 273\n= {ck} K\nThe probe reads {k} K, a difference of {d} K.",
    ["kelvin", "Celsius"], variants=v, not_with=["S42-21"])

twotier("S42-26", "P5.17", 2,
        "Overnight, the air temperature falls from 6 °C to −9 °C. A student writes: 'In kelvin, the temperature fell from 279 K to 264 K, a fall of 15 K.'",
        "Is the student right?",
        [o("Yes", True),
         o("No: the kelvin values are wrong", why="6 + 273 = 279 K and −9 + 273 = 264 K, so both values are right."),
         o("No: the fall is wrong", why="279 − 264 = 15, so the fall is 15 K. One kelvin is the same size as one degree Celsius, so a fall of 15 °C is a fall of 15 K.")],
        "Why?",
        [o("Add 273 to each, and 1 K is the same size as 1 °C.", True, sup="Yes"),
         o("−9 °C should be 9 + 273, which is 282 K.", why="The minus sign belongs to the temperature: −9 + 273 = 264 K.", sup="No: the kelvin values are wrong"),
         o("6 °C should be 273 − 6, which is 267 K.", why="To change °C to kelvin, add 273: 6 + 273 = 279 K.", sup="No: the kelvin values are wrong"),
         o("A fall of 15 °C is a fall of 15 + 273, which is 288 K.", why="273 is added only when converting a temperature, not a change in temperature. A fall of 15 °C is a fall of 15 K.", sup="No: the fall is wrong")],
        "Add 273 to change each temperature to kelvin.\n6 °C = 279 K\n−9 °C = 264 K\nOne kelvin is the same size as one degree Celsius, so the fall is 15 K either way.",
        ["kelvin", "Celsius", "temperature change"], not_with=["S42-11"])

v = [{"what": "normal room temperature", "k": "293 K", "a": "20 K", "b": "253 K", "c": "−253 K",
      "wa": "20 is room temperature in °C. In kelvin add 273: about 293 K.", "wb": "That is 273 − 20. Room temperature is about 20 °C, and 20 + 273 = 293 K.",
      "wc": "That is 20 − 273. A kelvin temperature can never be negative: add 273 to get 293 K.", "fb": "Room temperature is about 20 °C, which is 20 + 273 = 293 K."},
     {"what": "the normal temperature of the human body", "k": "310 K", "a": "37 K", "b": "236 K", "c": "−236 K",
      "wa": "37 is body temperature in °C. In kelvin add 273: 310 K.", "wb": "That is 273 − 37. Body temperature is 37 °C, and 37 + 273 = 310 K.",
      "wc": "That is 37 − 273. A kelvin temperature can never be negative: add 273 to get 310 K.", "fb": "Body temperature is about 37 °C, which is 37 + 273 = 310 K."},
     {"what": "the temperature inside a kitchen freezer", "k": "255 K", "a": "−18 K", "b": "291 K", "c": "−291 K",
      "wa": "−18 is a freezer temperature in °C, and a kelvin temperature can't be negative. Add 273: −18 + 273 = 255 K.",
      "wb": "That is 18 + 273, which is +18 °C, warmer than a fridge. A freezer is about −18 °C: −18 + 273 = 255 K.",
      "wc": "That is −18 − 273. A kelvin temperature can never be negative: add 273 to −18 to get 255 K.", "fb": "A freezer is about −18 °C, which is −18 + 273 = 255 K."},
     {"what": "the temperature of a freshly made cup of tea", "k": "353 K", "a": "80 K", "b": "193 K", "c": "−193 K",
      "wa": "80 is a hot drink's temperature in °C. In kelvin add 273: about 353 K.", "wb": "That is 273 − 80, which is colder than ice. Tea is about 80 °C: 80 + 273 = 353 K.",
      "wc": "That is 80 − 273. A kelvin temperature can never be negative: add 273 to get 353 K.", "fb": "Fresh tea is about 80 °C, which is 80 + 273 = 353 K."}]
mcq("S42-27", "P5.17", 2, "Which of these is closest to {what}?",
    [o("{k}", True), o("{a}", why="{wa}"), o("{b}", why="{wb}"), o("{c}", why="{wc}")],
    "{fb} To change °C to kelvin, add 273. A kelvin temperature is never negative.",
    ["kelvin", "Celsius"], variants=v, not_with=["S42-10"])

spot("S42-28", "P5.17", 3, "A gas at 47 °C is cooled by 100 K. A student works out its new temperature in kelvin.",
     ["Starting temperature = 47 + 273", "= 320 K", "Fall in temperature = 100 + 273", "= 373 K", "New temperature = 320 − 373", "= −53 K"], 2,
     [o("Fall in temperature = 100 K", True),
      o("Fall in temperature = 173 K", why="That is 273 − 100, which treats the fall as if it were a temperature to convert. A fall of 100 K is just 100 K."),
      o("Fall in temperature = 147 K", why="That is 100 + 47, adding the starting temperature to the fall. The 47 °C is already used in line 1; the fall is just 100 K."),
      o("Fall in temperature = 53 K", why="That is 100 − 47, mixing the fall with the starting temperature in °C. The fall is just 100 K.")],
     "Only a temperature is converted by adding 273. A change in temperature is the same number of kelvin as degrees Celsius, so the fall is 100 K and the new temperature is 320 − 100 = 220 K. A negative kelvin answer should look wrong.",
     ["kelvin", "temperature change"], carried=[3, 4, 5], not_with=["S42-11", "S42-26"])

# =====================================================================
# S43 Temperature and molecular speed
# =====================================================================

# ---------------- P5.18 temperature and average speed ----------------
mcq("S43-21", "P5.18", 3,
    "The table gives the average speed of nitrogen molecules at four temperatures. 200 K: 390 m/s. 300 K: 480 m/s. 400 K: 550 m/s. 500 K: 610 m/s. Which statement describes the pattern?",
    [o("The speed rises by a smaller amount for each extra 100 K.", True),
     o("The speed rises in proportion to the kelvin temperature.", why="From 200 K to 400 K the temperature doubles, but the speed only goes from 390 m/s to 550 m/s. It is the average kinetic energy that is proportional to the kelvin temperature."),
     o("The speed rises by the same amount for every 100 K.", why="The rises are 90, 70 and 60 m/s: each 100 K adds less than the one before."),
     o("The speed rises faster and faster as it gets hotter.", why="The rises get smaller (90, then 70, then 60 m/s), not bigger.")],
    "Hotter gas molecules move faster on average, but each extra 100 K adds less speed (90, then 70, then 60 m/s). The speed is not proportional to the kelvin temperature: doubling the temperature from 200 K to 400 K takes the speed from 390 m/s to only 550 m/s. It is the average kinetic energy that doubles.",
    ["average speed", "kelvin", "kinetic energy"], not_with=["S43-08"])

spot("S43-22", "P5.18", 2, "A sealed glass bottle of air cools overnight. A student explains why the pressure of the air falls.",
     ["The air in the bottle cools.", "The molecules lose kinetic energy and move more slowly.", "So they collide with each other less often and less hard.", "So the pressure of the air falls."], 2,
     [o("So they collide with the walls less often and less hard.", True),
      o("So they collide with the walls more often but less hard.", why="Slower molecules take longer to cross the bottle, so they hit the walls less often, as well as less hard."),
      o("So they collide with the base less often and less hard.", why="The molecules move randomly in all directions, so they hit every wall, not just the base. The pressure falls on all the walls."),
      o("So they collide with the base more often but less hard.", why="Gravity doesn't gather the molecules at the base, and slower molecules hit every wall less often, not more.")],
    "Pressure comes from molecules hitting the walls of the container. Slower molecules hit the walls less often and with less force, so the pressure falls. Collisions between the molecules themselves are not what causes pressure.",
    ["kinetic energy", "average speed", "pressure"], not_with=["S43-02", "S43-07"])

_DIST = dict(kind="line", xlabel="speed in m/s", ylabel="relative number of molecules", xmax=1600, ymax=12, xstep=200, ystep=2,
             lines=[dict(label="A", pts=[[0, 0], [50, 0.37], [100, 1.42], [150, 2.98], [200, 4.8], [250, 6.61], [300, 8.15], [350, 9.25], [400, 9.78], [450, 9.75],
                                         [500, 9.22], [550, 8.31], [600, 7.16], [650, 5.91], [700, 4.7], [750, 3.59], [800, 2.64], [850, 1.88], [900, 1.29],
                                         [950, 0.85], [1000, 0.55], [1100, 0.2], [1200, 0.07], [1300, 0.02], [1400, 0], [1600, 0]]),
                    dict(label="B", pts=[[0, 0], [50, 0.13], [100, 0.52], [150, 1.12], [200, 1.9], [250, 2.78], [300, 3.71], [350, 4.61], [400, 5.42], [450, 6.09],
                                         [500, 6.58], [550, 6.87], [600, 6.96], [650, 6.85], [700, 6.57], [750, 6.15], [800, 5.63], [850, 5.04], [900, 4.42],
                                         [950, 3.8], [1000, 3.2], [1050, 2.65], [1100, 2.15], [1150, 1.71], [1200, 1.34], [1250, 1.03], [1300, 0.78],
                                         [1350, 0.58], [1400, 0.42], [1450, 0.3], [1500, 0.22], [1550, 0.15], [1600, 0.1]])])
twotier("S43-23", "P5.18", 3,
        "The graph shows how many molecules of a gas have each speed. Lines A and B are for the same sample of gas at two different temperatures.",
        "Which line is for the higher temperature?",
        [o("B", True),
         o("A", why="A has the higher peak, but that only means more molecules share speeds close to its most common speed. B's peak is at a higher speed."),
         o("Neither: the temperatures are the same", why="The lines are different shapes, so the speeds are different. B's peak is at a higher speed, so B is hotter.")],
        "Why?",
        [o("Its peak is at a higher speed, so its molecules are faster on average.", True, sup="B"),
         o("Its peak is higher, so more of its molecules are moving.", why="Every molecule in both gases is moving. A higher peak only means more molecules have speeds close to the most common one.", sup="A"),
         o("Its line reaches higher speeds, so every one of its molecules is faster.", why="Not every molecule: B still has some slow molecules. It is the average speed that is higher.", sup="B"),
         o("Both lines cover the same area, so the average speeds are the same.", why="The same area means the same number of molecules. The average speeds differ: B's peak is at a higher speed.", sup="Neither: the temperatures are the same")],
        "At a higher temperature the molecules have more kinetic energy on average, so the whole spread of speeds shifts to higher speeds. B's peak is at a higher speed, so B is hotter. Some molecules are still slow, so it is the average speed that rises.",
        ["average speed", "temperature", "kinetic energy"], not_with=["S43-05"], graph=_DIST)

mcq("S43-24", "P5.18", 1, "Which of these would make the air molecules in a closed room move faster on average?",
    [o("Turning up the heating", True),
     o("Switching on a fan", why="A fan makes the air flow, but it doesn't make the room any warmer. The average speed of the molecules depends on the temperature."),
     o("Adding more air at the same temperature", why="That adds more molecules, but at the same temperature they move at the same average speed."),
     o("Closing all the doors and windows", why="Closing the room keeps the air in, but doesn't warm it. The average speed only rises if the temperature rises.")],
    "The average speed of air molecules depends on the temperature. Heating gives the molecules more kinetic energy, so they move faster on average. Making the air flow or adding more air doesn't change the temperature.",
    ["average speed", "temperature", "kinetic energy"], not_with=["S43-09"])

v = [{"ta": "290 K", "tb": "20 °C", "k": "Flask B", "d1": "Flask A", "d2": "The same in both", "tbk": "293 K",
      "w1": "290 is the bigger number, but 20 °C is 293 K, which is hotter than 290 K.", "w2": "20 °C is 293 K, not 290 K, so the flasks are at different temperatures."},
     {"ta": "250 K", "tb": "−20 °C", "k": "Flask B", "d1": "Flask A", "d2": "The same in both", "tbk": "253 K",
      "w1": "−20 °C is 253 K, which is hotter than 250 K.", "w2": "−20 °C is 253 K, not 250 K, so the flasks are at different temperatures."},
     {"ta": "350 K", "tb": "80 °C", "k": "Flask B", "d1": "Flask A", "d2": "The same in both", "tbk": "353 K",
      "w1": "350 is the bigger number, but 80 °C is 353 K, which is hotter than 350 K.", "w2": "80 °C is 353 K, not 350 K, so the flasks are at different temperatures."},
     {"ta": "300 K", "tb": "27 °C", "k": "The same in both", "d1": "Flask A", "d2": "Flask B", "tbk": "300 K",
      "w1": "The bigger number is not the hotter flask: 27 °C is 27 + 273 = 300 K, the same as flask A.", "w2": "27 °C is 27 + 273 = 300 K, the same temperature as flask A, so neither is faster."},
     {"ta": "310 K", "tb": "30 °C", "k": "Flask A", "d1": "Flask B", "d2": "The same in both", "tbk": "303 K",
      "w1": "30 °C is 303 K, which is colder than 310 K.", "w2": "30 °C is 303 K, not 310 K, so the flasks are at different temperatures."},
     {"ta": "373 K", "tb": "100 °C", "k": "The same in both", "d1": "Flask A", "d2": "Flask B", "tbk": "373 K",
      "w1": "The bigger number is not the hotter flask: 100 °C is 100 + 273 = 373 K, the same as flask A.", "w2": "100 °C is 100 + 273 = 373 K, the same temperature as flask A, so neither is faster."}]
mcq("S43-25", "P5.18", 2, "Two sealed flasks hold the same gas. Flask A is at {ta}. Flask B is at {tb}. In which flask do the molecules move faster on average?",
    [o("{k}", True), o("{d1}", why="{w1}"), o("{d2}", why="{w2}"),
     o("You can't tell, as the scales differ", why="Change one temperature to the other scale: {tb} is {tbk}. Then compare.")],
    "Put both temperatures on one scale: {tb} = {tbk}. The hotter gas has the higher average kinetic energy, so its molecules move faster on average.",
    ["average speed", "kelvin", "temperature"], variants=v)

# ---------------- P5.19 kelvin temperature proportional to average kinetic energy ----------------
mcq("S43-26", "P5.19", 2,
    "Air is a mixture of nitrogen and oxygen at the same temperature. An oxygen molecule has slightly more mass than a nitrogen molecule. How does the average kinetic energy of the oxygen molecules compare with that of the nitrogen molecules?",
    [o("The same, as both gases are at the same temperature", True),
     o("Greater, as each oxygen molecule has more mass", why="Oxygen molecules do have more mass, but they move a little more slowly, so their average kinetic energy is the same. It depends only on the kelvin temperature."),
     o("Greater, as oxygen molecules move faster on average", why="Heavier molecules move a little more slowly at the same temperature, not faster. Their average kinetic energy is the same, because it depends only on the kelvin temperature."),
     o("The same, as there are equal numbers of each molecule", why="Air has about four times as many nitrogen molecules as oxygen molecules. The average kinetic energy is the same because the temperature is the same.")],
    "The average kinetic energy of the molecules depends only on the kelvin temperature, not on the type of gas. In a mixture at one temperature, heavier molecules move more slowly but have the same average kinetic energy.",
    ["kinetic energy", "kelvin", "temperature"], not_with=["S43-16"])

mcq("S43-27", "P5.19", 2,
    "A pan of water boils at 100 °C for five minutes. The cooker transfers energy to the water the whole time. What happens to the average kinetic energy of the water molecules in the pan during the five minutes?",
    [o("It stays the same, as the temperature stays the same.", True),
     o("It increases, as energy is still being supplied.", why="The energy supplied separates the molecules into steam. The temperature stays at 100 °C, so the average kinetic energy can't change."),
     o("It stays the same, as no energy reaches the molecules.", why="Energy does reach the molecules: it separates them into steam. The average kinetic energy stays the same because the temperature does."),
     o("It increases, as the molecules break free of each other.", why="Breaking free separates the molecules, but it doesn't speed them up. The temperature stays at 100 °C, so the average kinetic energy stays the same.")],
    "The kelvin temperature is proportional to the average kinetic energy of the molecules. While the water boils its temperature stays at 100 °C, so their average kinetic energy can't change: the energy supplied separates the molecules instead.",
    ["kinetic energy", "temperature", "boiling"], not_with=["S43-15"])

_GR = ["A straight line through the origin", "A straight line meeting the temperature axis at −273", "A straight line meeting the temperature axis at 273"]
cols("S43-28", "P5.19", 2,
     "A student plots two graphs of the average kinetic energy of the molecules of a gas against its temperature: one using kelvin and one using °C. What shape is each graph? Choose one answer in each column.",
     [("Temperature in kelvin", [o(_GR[0], True),
                                 o(_GR[1], why="Kelvin temperatures are never negative. The energy is proportional to the kelvin temperature, so the line goes through the origin."),
                                 o(_GR[2], why="273 K is 0 °C, and molecules at 0 °C still have plenty of kinetic energy. The energy is proportional to the kelvin temperature, so the line goes through the origin.")]),
      ("Temperature in °C", [o(_GR[1], True),
                             o(_GR[0], why="At 0 °C the molecules still have plenty of kinetic energy, so the line can't pass through the origin. It meets the axis at −273 °C, absolute zero."),
                             o(_GR[2], why="At 273 °C the molecules have twice their kinetic energy at 0 °C, not zero. The line meets the axis at −273 °C, absolute zero.")])],
     "The average kinetic energy is proportional to the kelvin temperature: a straight line through the origin. On the Celsius scale the same line meets the temperature axis at −273 °C, because 0 K = −273 °C.",
     ["kinetic energy", "kelvin", "proportional"], not_with=["S43-13", "S43-19"])

multi("S43-29", "P5.19", 3, "A fixed amount of gas in a sealed container is heated from 200 K to 400 K. Which of these must be true? Choose all that apply.",
      [o("The average kinetic energy of its molecules doubles.", True),
       o("The total kinetic energy of its molecules doubles.", True),
       o("Its temperature rises by 200 °C.", True),
       o("Every one of its molecules has twice the kinetic energy.", why="Only the average doubles. The molecules always have a range of energies, and some are still slow."),
       o("Its molecules move twice as fast on average.", why="The average kinetic energy doubles, but the speed rises by less than double. Kinetic energy depends on speed × speed."),
       o("Its temperature in °C doubles.", why="200 K is −73 °C and 400 K is 127 °C. That is not a doubling.")],
      "The average kinetic energy is proportional to the kelvin temperature, so doubling the kelvin temperature doubles it. With the same number of molecules, the total kinetic energy doubles too. "
      "A change of 200 K is a change of 200 °C, because one kelvin is the same size as one degree Celsius. Individual molecules still have a range of energies.",
      ["kinetic energy", "kelvin", "proportional"], not_with=["S43-08", "S43-21"])

# =====================================================================
# S76 Changes of state (Physics only)
# =====================================================================

# ---------------- P5.8 heating: temperature rise or change of state ----------------
twotier("S76-28", "P5.8", 3, "Beaker A holds 1 kg of ice at 0 °C. Beaker B holds 1 kg of water at 0 °C.",
        "Which stores more energy?",
        [o("The water", True),
         o("The ice", why="The ice has to be given energy to melt into water at 0 °C. So the water stores more energy, even at the same temperature."),
         o("Neither: they store the same", why="They are at the same temperature, but the water stores more energy: energy had to be supplied to melt the ice.")],
        "Why?",
        [o("Energy had to be supplied to melt the ice into water.", True, sup="The water"),
         o("The water's particles move faster than the ice's particles.", why="Both are at 0 °C, so their particles have the same average kinetic energy. The water stores more energy because energy was needed to melt the ice.", sup="The water"),
         o("They are at the same temperature, so they store the same energy.", why="Temperature and stored energy are not the same thing. Melting adds energy without raising the temperature.", sup="Neither: they store the same"),
         o("The ice's particles are held tightly in fixed positions.", why="Holding particles in fixed positions doesn't store extra energy. Energy has to be supplied to break them free, so the water stores more.", sup="The ice")],
        "Heating ice at 0 °C melts it without raising its temperature, but the energy stored increases. So 1 kg of water at 0 °C stores more energy than 1 kg of ice at 0 °C. Temperature and stored energy are not the same thing.",
        ["thermal energy store", "melting", "temperature"], not_with=["S76-17", "S76-19"])

# ---------------- P5.10 particles in solids, liquids and gases ----------------
mcq("S76-29", "P5.10", 2, "Water can be poured from a jug, but an ice cube keeps its shape. Which explains this in terms of particles?",
    [o("Water particles slide past each other; ice particles vibrate in fixed positions.", True),
     o("Water particles slide past each other; ice particles stay still in fixed positions.", why="Ice particles are never still: they vibrate about fixed positions. Their positions are fixed, which is why ice keeps its shape."),
     o("Water particles are spread widely apart; ice particles vibrate in fixed positions.", why="Water particles are close together, most of them touching. Water can be poured because they slide past each other."),
     o("Water particles are spread widely apart; ice particles stay still in fixed positions.", why="Water particles are close together, most touching, and slide past each other. Ice particles vibrate about fixed positions; they are never still.")],
    "In a liquid the particles are close together but can slide past each other, so it flows. In a solid the particles vibrate about fixed positions, so it keeps its shape.",
    ["solid", "liquid", "particles"], not_with=["S76-02", "S76-04"])

# ---------------- P5.11 temperature-time graph practical ----------------
mcq("S76-30", "P5.11", 2,
    "A student heats crushed ice in a beaker and reads the thermometer every 2 minutes. Only one of her readings falls on the flat part of the graph at 0 °C, so she can't tell how long the ice took to melt. Which change would help most?",
    [o("Read the thermometer every 20 seconds", True),
     o("Read the thermometer for twice as long", why="Readings after the ice has melted add nothing to the flat part, and they are still 2 minutes apart. Readings need to be closer together in time."),
     o("Use a more powerful heater to save time", why="A more powerful heater melts the ice faster, so the flat part gets even shorter and fewer readings land on it."),
     o("Use a thermometer that reads to 0.1 °C", why="A finer scale makes each reading more precise, but she still takes too few readings. She needs to read the thermometer more often.")],
    "To show the flat part of a heating graph clearly, take readings often (every 20 s) so that many of them fall on the change of state. Carrying on for longer with the same gaps doesn't help, and a more precise thermometer doesn't add readings.",
    ["heating curve", "practical", "change of state"])
