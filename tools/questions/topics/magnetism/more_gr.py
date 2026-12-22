# Magnetism: more Star check families for S47 (P6.8), S49 (P6.15) and S50 (P6.16), so the 10 + 5 + 5 checks never repeat a family.
# Written 22 Dec (writer gr). New situations and question shapes; not_with only where a stem or option shows another item's answer.

# =====================================================================
# S47 Magnetic field of a current (P6.8)
# =====================================================================
mcq("S47-32", "P6.8", 2, "Lightning strikes a tree about 50 m from a walker. For a moment, the needle of her compass swings away from north, then settles back. What made the needle swing?",
    [o("The current in the lightning produced a magnetic field.", True),
     o("The static charge in the cloud attracted the needle.", why="The charge sat in the cloud long before the strike, and the needle didn't move. It swung only while charge flowed: a current produces a magnetic field."),
     o("The bright light from the flash pushed the needle round.", why="Light doesn't turn a compass needle. The lightning is a huge current for a moment, and a current produces a magnetic field."),
     o("The heat from the lightning magnetised the needle.", why="The needle was already a magnet, and it settled back to north afterwards. The current in the lightning produced a magnetic field for a moment.")],
    "Lightning is a very large current for a fraction of a second. Like the current in a wire, it produces a magnetic field, which turns the compass needle until the current stops.",
    ["current", "magnetic field"], not_with=["S47-15", "S47-21"])

twotier("S47-33", "P6.8", 3, "A plotting compass is placed close to a cable carrying a large alternating current (a.c.) from the mains, at 50 Hz.",
        "What does the needle do?",
        [o("It stays pointing roughly north", True),
         o("It turns away from north and stays turned", why="That happens with a steady direct current. With a.c. the field reverses 100 times a second, far too fast for the needle to follow."),
         o("It spins round 50 times a second", why="The needle is far too heavy to turn that fast. It can't follow the field, so it stays roughly pointing north.")],
        "Why?",
        [o("The field reverses so often that the needle can't follow it.", True, sup="It stays pointing roughly north"),
         o("An alternating current produces no magnetic field.", why="Any current produces a magnetic field. With a.c. the field is there, but it keeps reversing.", sup="It stays pointing roughly north"),
         o("The field keeps one direction while the current flows.", why="The field's direction follows the current's direction. With a.c. the current reverses, so the field does too.", sup="It turns away from north and stays turned"),
         o("The needle turns round each time the field reverses.", why="The field reverses 100 times a second. The needle is too heavy to swing round that fast.", sup="It spins round 50 times a second")],
        "Any current produces a magnetic field. With 50 Hz a.c. the current, and so the field, reverses 100 times a second. The needle is too heavy to follow, so it stays roughly pointing north.",
        ["current", "magnetic field", "alternating current"], not_with=["S47-05", "S47-06", "S47-18"])

mcq("S47-34", "P6.8", 3, "A student measures the magnetic field at different distances from a long, straight wire, keeping the current the same. "
    "Her results are: 1 cm, 60 µT; 2 cm, 30 µT; 3 cm, 20 µT; 4 cm, 18 µT; 5 cm, 12 µT; 6 cm, 10 µT. Which reading does not fit the pattern?",
    [o("The reading at 4 cm", True),
     o("The reading at 2 cm", why="The field halves from 60 µT to 30 µT when the distance doubles from 1 cm to 2 cm. That fits: field × distance = 60 every time."),
     o("The reading at 3 cm", why="The drops get smaller further out, so a drop of only 10 µT is expected here. 20 µT × 3 cm = 60, the same as the others."),
     o("The reading at 6 cm", why="10 µT × 6 cm = 60, like the others. It is also half of 20 µT at 3 cm, as doubling the distance halves the field.")],
    "Field × distance is 60 for every reading except 4 cm (18 × 4 = 72). Doubling the distance from 2 cm to 4 cm should halve 30 µT to 15 µT.",
    ["magnetic field", "field strength"], not_with=["S47-09"])

mcq("S47-35", "P6.8", 2, "In an investigation of the magnetic field near a wire, the student uses a large current. She switches the current off between readings. Why?",
    [o("To stop the wire getting hot, which would change the current", True),
     o("To let the magnetic field build up again before each reading", why="The field appears as soon as the current flows; it doesn't need time to build up. A hot wire's resistance rises, which changes the current."),
     o("To stop the current magnetising the copper of the wire", why="Copper is not a magnetic material, so it can't be magnetised. A large current heats the wire, and its resistance rises, which changes the current."),
     o("To let the charge that is stored in the wire drain away", why="A wire doesn't store charge: it flows round the circuit. A large current heats the wire, and its resistance rises, which changes the current.")],
    "A large current heats the wire. A hotter wire has a bigger resistance, so the current would fall during the investigation. The current must stay the same, because it also affects the field.",
    ["current", "control variable", "resistance"], not_with=["S47-14"])

mcq("S47-36", "P6.8", 2, "A student sets up a plotting compass under a long copper wire joined to a cell and a switch. She closes the switch, but the needle does not move at all. What is the most likely reason?",
    [o("A loose connection means no current flows.", True),
     o("Copper isn't magnetic, so there is no field.", why="A wire doesn't need to be magnetic. Any wire carrying a current has a magnetic field around it, so the likely fault is that no current flows."),
     o("The plastic insulation blocks the field.", why="A magnetic field passes straight through plastic. The likely fault is that no current flows, so there is no field."),
     o("The compass is too far from the cell.", why="The field is the same all along the wire, not just near the cell. The likely fault is that no current flows.")],
    "The magnetic field is produced by the current. If the needle doesn't move at all, the first thing to check is whether a current flows: a loose connection or a flat cell would stop it.",
    ["current", "magnetic field"], not_with=["S47-24", "S47-25"])

# =====================================================================
# S49 Induced voltage (P6.15)
# =====================================================================
numeric("S49-24", "P6.15", 2, "A student moves a straight wire at different steady speeds through the same magnetic field, and records the induced voltage. "
        "The graph shows the results. Use the graph to find the induced voltage when the wire moves at {s} m/s.", "mV",
        [{"s": s, "answer": round(5 * s, 1)} for s in (0.6, 1.4, 2.2, 2.8, 3.6, 4.2, 4.8)],
        "Go up from {s} m/s on the speed axis to the line, then across to the voltage axis: {answer} mV. The straight line through the origin shows the induced voltage is proportional to the speed.",
        ["induced voltage", "proportional"], wrong_from=["s", "s*10", "25-5*s"], tol=dict(abs=1),
        graph=dict(kind="line", xlabel="speed of the wire in m/s", ylabel="induced voltage in mV", xmax=5, ymax=30, xstep=1, ystep=5,
                   lines=[dict(pts=[[0, 0], [5, 25]])]))

mcq("S49-25", "P6.15", 3, "In an electric guitar, each steel string vibrates just above a small magnet with a coil of wire wound round it. A voltage is induced in the coil while the string vibrates. Why?",
    [o("The moving string changes the magnetic field through the coil.", True),
     o("The sound from the string makes the coil's wires vibrate.", why="The coil is fixed in place, and sound isn't what induces the voltage. The steel string is magnetised, so as it moves the field through the coil changes."),
     o("The vibrating string passes a current into the coil.", why="The string doesn't touch the coil, so no charge passes between them. The moving string changes the magnetic field through the coil."),
     o("The string's field interacts with the coil's own field.", why="The coil has no field of its own to start with. Interacting fields describes the motor effect. A changing field through the coil induces the voltage.")],
    "The magnet magnetises the steel string. As the string vibrates, the magnetic field through the coil keeps changing, and a changing field through a coil induces a voltage.",
    ["induced voltage", "changing magnetic field"])

typed("S49-26", "P6.15", 2, "A student drops a bar magnet through a coil connected to a voltmeter. When she drops it from higher above the coil, the peak voltage is bigger. Explain why.",
      "A short sentence",
      ["the magnet is moving faster", "it is moving faster", "it moves faster", "faster", "it goes through the coil faster", "it is going faster when it reaches the coil",
       "it has a higher speed", "it moves through the coil more quickly", "the field lines are cut faster", "it falls faster through the coil"],
      ["it moves more", "moves more", "it falls further", "falls further", "it has more energy", "more energy", "it has more kinetic energy", "more kinetic energy",
       "more gravitational potential energy", "more force", "it hits harder", "the magnet is stronger", "stronger magnet", "more gravity", "it is higher", "slower"],
      ["The magnet is moving faster", "it's going faster as it passes through the coil", "it moves quicker", "the magnet has a higher speed",
       "it is travelling faster so it cuts the field lines faster", "it gains more speed", "it falls more quickly", "it is moving fastr", "greater speed"],
      ["it moves more", "it falls further", "more energy", "more gravity", "it is slower", "it is not faster", "the magnet is stronger", "more force"],
      "Falling from higher, the magnet is moving faster when it passes through the coil. The field through the coil changes faster, so a bigger voltage is induced.",
      ["induced voltage", "speed"],
      rw={"it moves more": "Moving more doesn't say how fast. Say the magnet is moving faster through the coil.",
          "moves more": "Moving more doesn't say how fast. Say the magnet is moving faster through the coil.",
          "it falls further": "Falling further matters only because the magnet speeds up. Say it is moving faster through the coil.",
          "falls further": "Falling further matters only because the magnet speeds up. Say it is moving faster through the coil.",
          "it has more energy": "Say what that means for the magnet: it is moving faster through the coil.",
          "more energy": "Say what that means for the magnet: it is moving faster through the coil.",
          "it has more kinetic energy": "True, but say what that means: the magnet moves through the coil faster.",
          "more kinetic energy": "True, but say what that means: the magnet moves through the coil faster.",
          "more gravitational potential energy": "That is before it falls. What matters is that it is moving faster through the coil.",
          "more force": "The force on the magnet (its weight) is the same. It is moving faster through the coil.",
          "it hits harder": "The magnet doesn't hit anything. It is moving faster as it passes through the coil.",
          "the magnet is stronger": "It is the same magnet. It is moving faster through the coil.",
          "stronger magnet": "It is the same magnet. It is moving faster through the coil.",
          "more gravity": "Gravity is the same. The magnet is moving faster when it reaches the coil.",
          "it is higher": "Say what the extra height does: the magnet is moving faster through the coil.",
          "slower": "A magnet dropped from higher is moving faster, not slower."},
      accept_if=[["faster"], ["quicker"], ["quickly"], ["higher", "speed"], ["greater", "speed"], ["more", "speed"], ["bigger", "speed"],
                 ["larger", "speed"], ["speed", "increases"], ["higher", "velocity"], ["greater", "velocity"]],
      reject_words=["slower", "slowly", "not", "lower", "less"],
      not_with=["S49-13", "S49-14"])

mcq("S49-27", "P6.15", 3, "Two students swing a long wire like a skipping rope. Its ends are connected to a sensitive voltmeter, which shows a small voltage that keeps changing direction. There is no magnet nearby. What induces the voltage?",
    [o("The wire cuts the Earth's magnetic field lines.", True),
     o("Friction with the air gives the wire a static charge.", why="Static charge doesn't give a voltage that reverses with each swing. The moving wire cuts the Earth's magnetic field lines."),
     o("The students' hands pass charge into the wire.", why="The students don't put charge into the wire. The wire is a conductor moving through the Earth's magnetic field, so a voltage is induced."),
     o("The wire's own field interacts with the Earth's field.", why="The wire has no field of its own until a current flows. Interacting fields is the motor effect. Here the moving wire cuts field lines.")],
    "The Earth has a magnetic field. A wire moving through any magnetic field cuts its field lines, so a voltage is induced. Each half swing the wire moves the other way, so the voltage reverses.",
    ["induced voltage", "cutting field lines"])

numeric("S49-28", "P6.15", 3, "A magnet is pushed into a coil of {n1} turns, and the peak induced voltage is {v1} mV. The same magnet is pushed at the same speed into a coil of {n2} turns, the same size and shape. "
        "Each turn adds the same voltage. What is the peak induced voltage now?", "mV",
        [{"n1": a, "v1": v, "n2": b, "answer": round(v * b / a, 3)} for a, v, b in [(50, 6, 150), (100, 4, 250), (200, 15, 120), (80, 3.2, 200), (300, 12, 100), (120, 9, 40), (40, 2.5, 100)]],
        "Each turn adds the same voltage, so the voltage is proportional to the number of turns: {v1} mV × {n2} ÷ {n1} = {answer} mV.",
        ["induced voltage", "turns", "proportional"], wrong_from=["v1*n1/n2", "v1", "v1+n2-n1", "v1*n2"], not_with=["S49-16"])

mcq("S49-29", "P6.15", 2, "To study induction, a student connects a coil to a centre-zero voltmeter, whose needle can move either side of zero. Why is it better here than an ordinary voltmeter?",
    [o("The induced voltage changes direction when the movement reverses.", True),
     o("The induced voltage is too large for an ordinary voltmeter's scale.", why="Induced voltages in this experiment are small: a few millivolts. The meter needs to show voltages in both directions."),
     o("An ordinary voltmeter only measures a voltage made by a cell.", why="A voltmeter measures any voltage, however it is made. The point is that the induced voltage reverses when the movement reverses."),
     o("The induced voltage stays steady while the magnet rests in the coil.", why="With the magnet still there is no induced voltage at all. A centre-zero meter shows voltages in both directions.")],
    "Pushing a magnet in and pulling it out induce voltages in opposite directions. A centre-zero meter shows both, one on each side of zero.",
    ["induced voltage", "direction"], not_with=["S49-10", "S49-11", "S49-22"])

mcq("S49-30", "P6.15", 2, "Coils A and B are wound on the same iron ring, with no wires joining them. A steady current from a cell flows in coil A. Coil B is connected to a sensitive voltmeter, which reads zero. Why?",
    [o("Nothing about the field inside B is changing.", True),
     o("The magnetic field of coil A doesn't reach coil B.", why="The iron ring carries the field round through coil B. It reads zero because that field is steady, not changing."),
     o("No wires join coil B to the cell in coil A's circuit.", why="Induction needs no wires between the coils. A changing field through coil B would induce a voltage; a steady one doesn't."),
     o("A steady current makes too weak a field to induce anything.", why="Strength isn't the problem: even a strong steady field induces nothing. Only a changing field through coil B induces a voltage.")],
    "A voltage is induced in a coil only while the magnetic field through it changes. A steady current gives a steady field, so coil B reads zero except at the moments the current is switched on or off.",
    ["induced voltage", "changing magnetic field"], not_with=["S49-02", "S49-12", "S49-19"])

# =====================================================================
# S50 Generators (P6.16)
# =====================================================================
twotier("S50-22", "P6.16", 2, "Generators X and Y are identical, except that Y's coil has a bigger area. Both coils turn at the same rate between identical magnets.",
        "Which has the bigger peak voltage?",
        [o("Generator Y", True), o("Generator X", why="A bigger coil cuts more field lines each second, so Y's peak voltage is bigger."),
         o("They are the same", why="The rate is the same, but Y's bigger coil cuts more field lines each second, so its peak voltage is bigger.")],
        "Why?",
        [o("Each turn of Y cuts through a larger part of the field.", True, sup="Generator Y"),
         o("Y's bigger coil lets a bigger current flow round it.", why="The question is about the induced voltage. It is bigger because Y's coil cuts more field lines each second.", sup="Generator Y"),
         o("Y's longer wire has more resistance, so less voltage.", why="Resistance doesn't reduce the induced voltage. Y's bigger coil cuts more field lines each second.", sup="Generator X"),
         o("Both turn at the same rate, so both cut field lines equally fast, whatever their size.", why="The rate is the same, but Y's bigger coil cuts more field lines on each turn.", sup="They are the same")],
        "A generator's peak voltage is bigger with a bigger coil area, more turns, a stronger magnet or faster turning. Each of these means more field lines are cut each second.",
        ["generator", "induced voltage", "coil area"], not_with=["S50-04"])

cols("S50-23", "P6.16", 3, "A generator's coil makes 4 rotations each second, and its peak voltage is 6 V. The coil is then turned steadily at 12 rotations each second. What is its output now? Choose one answer in each column.",
     [("Peak voltage", [o("18 V", True),
         o("6 V", why="Turning faster cuts field lines faster, so the peak voltage rises. Three times as fast gives three times the peak: 18 V."),
         o("2 V", why="Turning faster gives a bigger peak voltage, not a smaller one. Three times as fast gives 3 × 6 V = 18 V."),
         o("12 V", why="The coil turns 3 times as fast, not twice as fast, so the peak is 3 × 6 V = 18 V.")]),
      ("Frequency", [o("12 Hz", True),
         o("4 Hz", why="The output goes through one cycle for every rotation. 12 rotations each second gives 12 Hz."),
         o("24 Hz", why="The voltage reverses twice in each rotation, but one cycle takes one whole rotation. 12 rotations each second gives 12 Hz.")])],
     "The peak voltage is proportional to how fast the coil turns: 3 times as fast, 3 times the peak (18 V). Each rotation is one cycle, so 12 rotations each second gives 12 Hz.",
     ["generator", "peak voltage", "frequency"], not_with=["S50-05", "S50-12"])

spot("S50-24", "P6.16", 2, "A student predicts what happens when a generator's coil of 50 turns is replaced by a coil of 100 turns, turned at the same rate.",
     ["The old coil makes 4 rotations each second, so the frequency is 4 Hz.",
      "The new coil has twice as many turns of wire.",
      "So the peak voltage induced will be bigger.",
      "The frequency will also double, to 8 Hz."], 3,
     [o("The frequency will stay at 4 Hz, as the coil turns at the same rate.", True),
      o("The frequency will stay at 4 Hz, as the peak voltage stays the same.", why="The peak voltage does change: more turns give a bigger peak. The frequency stays at 4 Hz because the coil still makes 4 rotations each second."),
      o("The frequency will halve, to 2 Hz, as the peak voltage is bigger.", why="A bigger peak doesn't change how often the voltage cycles. The coil still makes 4 rotations each second, so the frequency stays at 4 Hz."),
      o("The frequency will rise to 8 Hz, as the peak voltage doubles.", why="More turns make the peak voltage bigger, but the voltage still goes through one cycle per rotation: 4 Hz.")],
     "The frequency depends only on how many rotations the coil makes each second. More turns make the peak voltage bigger but leave the frequency the same.",
     ["generator", "frequency", "turns"], not_with=["S50-21"])

mcq("S50-25", "P6.16", 3, "A bicycle dynamo lights a filament lamp. When the bicycle moves very slowly, the lamp flickers. Why?",
    [o("The voltage reverses so slowly that the lamp dims each time it passes zero.", True),
     o("The current flows backwards half the time, and a lamp only lights one way.", why="A filament lamp lights with the current either way. It flickers because each reversal is slow enough to see the lamp dim as the voltage passes zero."),
     o("The magnet loses some of its magnetism each time it turns slowly round.", why="A permanent magnet keeps its magnetism. The flicker comes from the voltage reversing slowly, passing through zero each time."),
     o("The coil's resistance rises and falls each time the magnet turns round.", why="The coil's resistance stays the same. The voltage alternates, and at low speed each pass through zero is slow enough to see.")],
    "A dynamo's output is alternating: twice each turn the voltage passes through zero. At low speed this happens slowly enough for the lamp to dim visibly each time.",
    ["generator", "alternating current"])

cols("S50-26", "P6.16", 2, "In generator A, a coil turns between fixed magnets. In generator B, a magnet turns inside a fixed coil. Where is the voltage induced in each? Choose one answer in each column.",
     [("Generator A", [o("In the coil", True),
         o("In the magnets", why="The magnets only provide the field. The voltage is induced in the coil, whose wires cut the field lines."),
         o("In both the coil and the magnets", why="The magnets only provide the field. The voltage is induced in the coil, whose wires cut the field lines.")]),
      ("Generator B", [o("In the coil", True),
         o("In the magnet", why="The magnet moves, but the voltage is induced in the coil: the magnet's field lines sweep across the coil's wires."),
         o("In both the coil and the magnet", why="The magnet only provides the moving field. The voltage is induced in the coil, as the field lines sweep across its wires.")])],
     "In both kinds of generator the voltage is induced in the coil. It doesn't matter which part turns: what counts is that the coil's wires and the field lines move across each other.",
     ["generator", "coil", "induced voltage"], not_with=["S50-17"])

numeric("S50-27", "P6.16", 2, "The coil of a generator takes {T} s to make one complete rotation. What is the frequency of the voltage it induces?", "Hz",
        [{"T": t, "answer": round(1 / t, 3)} for t in (0.02, 0.05, 0.25, 0.1, 0.04, 0.5, 0.125, 0.2)],
        "One rotation is one cycle, so the time period is {T} s. Frequency = 1 ÷ time period = 1 ÷ {T} = {answer} Hz.",
        ["generator", "frequency", "time period"], wrong_from=["T", "1/(2*T)", "2/T", "T*60"])

twotier("S50-28", "P6.16", 3, "A small lamp is connected to a small electric motor. No cell is connected. A student spins the motor's shaft quickly by hand.",
        "Does the lamp light?",
        [o("Yes", True), o("No", why="Turning the shaft turns the motor's coil in its magnet's field, so a voltage is induced and the lamp lights."),
         o("Only if it is spun one way", why="Spinning it the other way reverses the induced voltage, but the lamp lights either way.")],
        "Why?",
        [o("Its coil turns in a magnet's field, so a voltage is induced.", True, sup="Yes"),
         o("The motor effect pushes a current round the circuit.", why="The motor effect needs a current to start with, and there is none. The turning coil cuts field lines, which induces a voltage.", sup="Yes"),
         o("A motor needs a current before it can do anything.", why="A motor needs a current to make it turn. Turned by hand, its coil cuts the magnet's field lines and a voltage is induced.", sup="No"),
         o("Current can pass through a motor in one direction only.", why="Current can pass either way through a motor. Spinning it the other way just reverses the induced voltage.", sup="Only if it is spun one way")],
        "A motor has a coil and a magnet, just like a generator. Turn its shaft and the coil's wires cut the field lines, so a voltage is induced and a current flows through the lamp.",
        ["generator", "motor", "induced voltage"])

typed("S50-29", "P6.16", 2, "A bicycle dynamo lights the bicycle's lamp. Without changing the dynamo or the lamp, how can the cyclist make the lamp brighter?",
      "A short phrase",
      ["ride faster", "go faster", "cycle faster", "pedal faster", "faster", "move faster", "ride more quickly", "go quicker", "speed up", "increase speed",
       "increase the speed", "ride at a higher speed", "make the wheel turn faster"],
      ["pedal harder", "ride harder", "push harder", "use a stronger magnet", "stronger magnet", "more turns", "add a battery", "use a battery",
       "brake", "slow down", "ride slower", "pedal more", "go further", "ride further"],
      ["Ride faster", "go faster", "cycle more quickly", "speed up", "pedal faster so the wheel turns faster", "go at a higher speed", "ride fastr", "move quicker"],
      ["pedal harder", "ride slower", "slow down", "use a stronger magnet", "add a battery", "ride further", "not faster"],
      "The faster the wheel turns, the faster the dynamo's magnet turns, so field lines are cut faster and a bigger voltage is induced. A bigger voltage drives a bigger current, so the lamp is brighter.",
      ["generator", "induced voltage"],
      rw={"pedal harder": "Harder isn't the same as faster: uphill you can pedal hard and still go slowly. Say ride faster.",
          "ride harder": "Harder isn't the same as faster. Say ride faster.",
          "push harder": "Harder isn't the same as faster. Say ride faster.",
          "use a stronger magnet": "That changes the dynamo. Without changing it, the cyclist must ride faster.",
          "stronger magnet": "That changes the dynamo. Without changing it, the cyclist must ride faster.",
          "more turns": "That changes the dynamo. Without changing it, the cyclist must ride faster.",
          "add a battery": "That adds a battery rather than a bigger induced voltage. Ride faster.",
          "use a battery": "That adds a battery rather than a bigger induced voltage. Ride faster.",
          "brake": "Braking slows the wheel, so the voltage gets smaller. Ride faster.",
          "slow down": "Slower means a smaller voltage and a dimmer lamp. Ride faster.",
          "ride slower": "Slower means a smaller voltage and a dimmer lamp. Ride faster.",
          "pedal more": "Pedalling more doesn't say how fast. Say ride faster.",
          "go further": "Distance doesn't matter; speed does. Ride faster.",
          "ride further": "Distance doesn't matter; speed does. Ride faster."},
      accept_if=[["faster"], ["quicker"], ["quickly"], ["speed", "up"], ["higher", "speed"], ["greater", "speed"], ["increase", "speed"], ["more", "speed"]],
      reject_words=["slower", "slowly", "not", "less", "lower", "stronger", "magnet", "battery"],
      not_with=["S50-07", "S50-08"])
