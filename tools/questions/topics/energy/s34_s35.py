# Energy stars S34 Work done (P4.11, P4.12) and S35 GPE and KE (P4.13, P4.14, P4.15).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/energy/misconceptions.md):
# not converting cm, mm, g, kJ to SI units; forgetting to square the speed; forgetting the square root; leaving out g;
# adding KE and GPE instead of subtracting; not knowing work done = energy transferred (or = the drop in kinetic energy);
# thinking a car moving on the level changes its gravitational store; not seeing KE becomes GPE at the top of a throw.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# On Earth, g = 10 N/kg is always stated in the stem.


def r6(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


def _split_by(item_id, notes, levels=(1, 2, 3)):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].startswith(item_id):
            for v in it["variants"]:
                v.pop("_b", None)


def _set(item_id, **k):
    for it in items:
        if it["id"] == item_id:
            it.update(k)


J_UNITS = ["J", "joule", "joules", "N m", "Nm", "N·m", "newton metre", "newton metres", "newton meter", "newton meters"]

# =====================================================================
# S34 Work done
# =====================================================================

# ---------------- P4.11 work done = force × distance moved ----------------
v = []
for txt, F, Fk, d, dk, b in [
        ("A student pushes a trolley with a steady force of 40 N. The trolley moves 15 m in the direction of the push.", 40, 1, 15, 1, 0),
        ("A dog pulls a sledge with a steady force of 120 N. The sledge moves 25 m in the direction of the pull.", 120, 1, 25, 1, 0),
        ("A winch pulls a boat up a beach with a steady force of 850 N. The boat moves 12 m in the direction of the pull.", 850, 1, 12, 1, 0),
        ("A shopper pushes a loaded trolley with a steady force of 35 N. It moves 8.0 m in the direction of the push.", 35, 1, 8, 1, 0),
        ("A rope pulls a crate across a floor with a steady force of 64 N. The crate moves 4.5 m in the direction of the pull.", 64, 1, 4.5, 1, 0),
        ("The driving force on a bicycle is a steady 45 N. The bike moves 300 m forwards.", 45, 1, 300, 1, 0),
        ("A student pulls a drawer open with a steady force of 50 N. The drawer moves 60 cm in the direction of the pull.", 50, 1, 60, 0.01, 1),
        ("A spring balance pulls a block along a bench with a steady force of 12 N. The block moves 45 cm in the direction of the pull.", 12, 1, 45, 0.01, 1),
        ("A hammer pushes a nail into wood with an average force of 800 N. The nail moves 25 mm into the wood.", 800, 1, 25, 0.001, 1),
        ("A door closer pushes a door with a steady force of 200 N. The edge of the door moves 35 cm in the direction of the push.", 200, 1, 35, 0.01, 1),
        ("A press pushes down on a metal sheet with an average force of 6000 N. The sheet is squashed by 12 mm in the direction of the force.", 6000, 1, 12, 0.001, 1),
        ("A toy's motor pulls it with a steady force of 1.5 N. The toy moves 90 cm in the direction of the pull.", 1.5, 1, 90, 0.01, 1),
        ("A tractor pulls a trailer with a steady force of 2.5 kN. The trailer moves 40 m in the direction of the pull.", 2.5, 1000, 40, 1, 2),
        ("A crane lifts a steel beam with a steady upward force of 1.2 kN. The beam rises 15 m.", 1.2, 1000, 15, 1, 2),
        ("A tug boat pulls a ship with a steady force of 0.80 kN. The ship moves 250 m in the direction of the pull.", 0.8, 1000, 250, 1, 2),
        ("A lift motor raises a lift with a steady upward force of 4.0 kN. The lift rises 3.5 m.", 4, 1000, 3.5, 1, 2),
        ("A car's brakes give a steady backward force of 15 kN. The car moves 12 m while braking.", 15, 1000, 12, 1, 2),
        ("A horse pulls a cart with a steady force of 3.6 kN. The cart moves 25 m in the direction of the pull.", 3.6, 1000, 25, 1, 2)]:
    v.append({"txt": txt, "F": F, "Fk": Fk, "d": d, "dk": dk, "answer": r6(F * Fk * d * dk), "_b": b})
numeric("S34-01", "P4.11", 1, "{txt} How much work is done by the force?", "J", v,
        "Work done = force × distance moved in the direction of the force, with the force in newtons and the distance in metres. 1 cm = 0.01 m, 1 mm = 0.001 m, 1 kN = 1000 N.",
        ["work done", "force", "distance moved"],
        wrong_from=["F*d", "F/d", "d/F", "F*Fk*d*dk/1000", "F*Fk*d*dk*1000", "F*Fk*d", "F*d*dk", "F*Fk*d*dk*10", "F*Fk*d*dk/10"])
_split_by("S34-01", notes=("newtons and metres", "distance in cm or mm", "force in kN"))
_set("S34-01a", feedback="Work done = force × distance moved in the direction of the force: newtons × metres gives joules.")

v = []
for txt, W, Wk, d, dk, b in [
        ("A steady push does 600 J of work moving a box 12 m across a floor.", 600, 1, 12, 1, 0),
        ("A steady pull does 900 J of work dragging a sledge 30 m.", 900, 1, 30, 1, 0),
        ("A winch does 2400 J of work pulling a boat 16 m up a ramp.", 2400, 1, 16, 1, 0),
        ("A steady push does 360 J of work moving a wheelbarrow 4.5 m.", 360, 1, 4.5, 1, 0),
        ("A steady pull does 1500 J of work moving a cart 60 m.", 1500, 1, 60, 1, 0),
        ("A steady push does 84 J of work sliding a chair 3.5 m.", 84, 1, 3.5, 1, 0),
        ("A steady pull does 4.2 kJ of work dragging a log 35 m.", 4.2, 1000, 35, 1, 1),
        ("A winch does 18 kJ of work pulling a car 120 m onto a trailer.", 18, 1000, 120, 1, 1),
        ("A crane's cable does 2.4 kJ of work raising a load 8.0 m at a steady speed.", 2.4, 1000, 8, 1, 1),
        ("A horse does 7.5 kJ of work pulling a plough 30 m.", 7.5, 1000, 30, 1, 1),
        ("A motor does 36 kJ of work pulling a cable car 400 m.", 36, 1000, 400, 1, 1),
        ("A steady pull does 1.6 kJ of work dragging a crate 64 m.", 1.6, 1000, 64, 1, 1),
        ("A locomotive's driving force does 12 MJ of work moving a train 1.5 km.", 12, 1e6, 1.5, 1000, 2),
        ("A tug boat's pull does 4.5 MJ of work towing a barge 3.0 km.", 4.5, 1e6, 3, 1000, 2),
        ("A lorry's driving force does 36 MJ of work moving it 2.4 km.", 36, 1e6, 2.4, 1000, 2),
        ("A car's driving force does 0.90 MJ of work moving it 0.75 km.", 0.9, 1e6, 0.75, 1000, 2),
        ("A tractor's pull does 2.0 MJ of work moving a trailer 0.50 km.", 2, 1e6, 0.5, 1000, 2),
        ("A ship's engines do 60 MJ of work moving it 12 km.", 60, 1e6, 12, 1000, 2)]:
    v.append({"txt": txt, "W": W, "Wk": Wk, "d": d, "dk": dk, "answer": r6(W * Wk / (d * dk)), "_b": b})
numeric("S34-02", "P4.11", 2, "{txt} Calculate the size of the force.", "N", v,
        "Rearrange work done = force × distance: force = work done ÷ distance, with the work in joules and the distance in metres (1 kJ = 1000 J, 1 MJ = 1 000 000 J, 1 km = 1000 m).",
        ["work done", "force", "distance moved"],
        wrong_from=["W/d", "W*d", "d/W", "W*Wk*d*dk", "W*Wk/d", "W/(d*dk)", "d*dk/(W*Wk)", "W*Wk/(d*dk)/1000"])
_split_by("S34-02", notes=("joules and metres", "work in kJ", "work in MJ, distance in km"), levels=(2, 2, 3))
_set("S34-02a", feedback="Rearrange work done = force × distance: force = work done ÷ distance moved.")

v = []
for txt, W, Wk, F in [("A winch does 9.6 kJ of work pulling a boat with a steady force of 800 N.", 9.6, 1000, 800),
                      ("A student does 450 J of work pushing a box with a steady force of 75 N.", 450, 1, 75),
                      ("A horse does 36 kJ of work pulling a cart with a steady force of 450 N.", 36, 1000, 450),
                      ("A lift motor does 54 kJ of work raising a lift with a steady upward force of 6000 N.", 54, 1000, 6000),
                      ("A boy does 84 J of work pulling a toy with a steady force of 12 N.", 84, 1, 12),
                      ("A car's brakes do 300 kJ of work stopping it with a steady force of 7500 N.", 300, 1000, 7500)]:
    v.append({"txt": txt, "W": W, "Wk": Wk, "F": F, "answer": r6(W * Wk / F)})
numeric("S34-03", "P4.11", 2, "{txt} How far does the object move while the force acts on it?", "m", v,
        "Rearrange work done = force × distance: distance = work done ÷ force, with the work in joules (1 kJ = 1000 J).",
        ["work done", "distance moved"], wrong_from=["W/F", "W*F", "F/W", "W*Wk*F", "F/(W*Wk)", "W*Wk/F/1000"])

mcq("S34-04", "P4.11", 3,
    "A crane lifts a crate with a steady upward force of 3000 N. It raises the crate 12 m, then swings it 8.0 m sideways at the same height. How much work does the upward force do?",
    [o("36 000 J", True),
     o("60 000 J", why="That uses 12 + 8.0 = 20 m. Only the 12 m upwards is in the direction of the upward force; the sideways move is at right angles to it."),
     o("24 000 J", why="That uses the 8.0 m sideways. The upward force only does work while the crate moves upwards: 3000 × 12."),
     o("12 000 J", why="That uses 12 − 8.0 = 4 m. Moving sideways doesn't undo the lift: the work is 3000 N × 12 m.")],
    "Work done = force × distance moved in the direction of the force. The crate moves 12 m upwards, so the upward force does 3000 × 12 = 36 000 J. Moving sideways at the same height is at right angles to the upward force, so that force does no work then.",
    ["work done", "distance moved"], not_with=["S34-62"])

spot("S34-06", "P4.11", 2, "A drawer is pulled open with a steady force of 15 N. It moves 40 cm in the direction of the pull. A student calculates the work done.",
     ["d = 4.0 m", "W = F × d", "= 15 × 4.0", "= 60 J"], 0,
     [o("d = 0.40 m", True),
      o("d = 0.040 m", why="That divides by 1000, which changes mm to m. There are 100 cm in a metre, so 40 cm = 0.40 m."),
      o("d = 4000 m", why="Centimetres are smaller than metres, so the number of metres must be smaller: divide by 100, giving 0.40 m."),
      o("d = 40 000 m", why="Multiplying by 1000 changes m to mm. To change cm to m, divide by 100: 0.40 m.")],
     "There are 100 cm in 1 m, so 40 cm = 0.40 m. W = 15 × 0.40 = 6.0 J. Not converting the distance to metres is a common exam mistake.",
     ["work done", "unit conversion"], carried=[2, 3])

spot("S34-07", "P4.11", 2, "A motor does 4.8 kJ of work pulling a load 16 m. A student calculates the force on the load.",
     ["W = F × d", "F = W ÷ d", "= 4.8 ÷ 16", "= 0.30 N"], 2,
     [o("= 4800 ÷ 16", True),
      o("= 480 ÷ 16", why="1 kJ is 1000 J, so 4.8 kJ is 4800 J, not 480 J."),
      o("= 16 ÷ 4800", why="Right number of joules, but force = work done ÷ distance: the 4800 goes on top."),
      o("= 16 ÷ 480", why="Two slips: 4.8 kJ is 4800 J, and force = work done ÷ distance, so the work goes on top.")],
     "Change kJ to J before you substitute: 4.8 kJ = 4800 J. F = 4800 ÷ 16 = 300 N. Not converting kJ to J is the most common way marks are lost here.",
     ["work done", "force", "unit conversion"], carried=[3])

spot("S34-08", "P4.11", 2, "A horse pulls a cart with a steady force of 350 N. The cart moves 1200 m in the direction of the pull. A student calculates the work done, in kJ.",
     ["W = F × d", "= 350 × 1200", "= 420 000 J", "= 42 kJ"], 3,
     [o("= 420 kJ", True),
      o("= 4200 kJ", why="That divides by 100. There are 1000 J in 1 kJ, so divide by 1000: 420 kJ."),
      o("= 0.42 kJ", why="That divides by 1 000 000, which gives MJ. For kJ divide by 1000: 420 kJ."),
      o("= 42 000 kJ", why="That divides by 10. There are 1000 J in 1 kJ, so divide by 1000: 420 kJ.")],
     "The work done is 420 000 J. There are 1000 J in 1 kJ, so divide by 1000: 420 kJ.",
     ["work done", "unit conversion"])

twotier("S34-09", "P4.11", 2,
        "Amir pushes a crate with a steady force of 200 N for 6.0 m. Beth pushes an identical crate with a steady force of 300 N for 4.0 m. Both push in the direction the crate moves.",
        "Who does more work?",
        [o("Both do the same", True),
         o("Beth does more", why="Beth pushes harder, but over a shorter distance. 300 × 4.0 = 1200 J, the same as Amir's 200 × 6.0 = 1200 J."),
         o("Amir does more", why="Amir pushes further, but with a smaller force. 200 × 6.0 = 1200 J, the same as Beth's 300 × 4.0 = 1200 J.")],
        "Why?",
        [o("Force × distance is 1200 J for each.", True, sup="Both do the same"),
         o("A bigger force always does more work.", why="Work depends on the distance too. Beth's bigger force acts over a shorter distance.", sup="Beth does more"),
         o("A longer distance always means more work.", why="Work depends on the force too. Amir's longer distance comes with a smaller force.", sup="Amir does more"),
         o("Force ÷ distance is bigger for her.", why="Work done is force × distance, not force ÷ distance. Both come to 1200 J.", sup="Beth does more")],
        "Work done = force × distance. Amir: 200 × 6.0 = 1200 J. Beth: 300 × 4.0 = 1200 J. A bigger force over a shorter distance can do the same work.",
        ["work done", "force", "distance moved"])

multi("S34-10", "P4.11", 2, "In which of these does the person do work on the object? Choose all that apply.",
      [o("Pushing a trolley along a corridor", True),
       o("Lifting a bag onto a shelf", True),
       o("Holding a heavy bag still for five minutes", why="The bag doesn't move, so the distance moved is zero and no work is done on it, however tiring it feels."),
       o("Pushing hard against a wall that doesn't move", why="The wall doesn't move, so the distance is zero: work done = force × 0 = 0 J."),
       o("Leaning against a parked car that stays still", why="The car doesn't move, so no work is done on it.")],
      "Work is done on an object only when a force moves it a distance in the direction of the force. If the object doesn't move, no work is done on it.",
      ["work done", "distance moved"])

v = []
for F1, d1, F2, D, ymax, xmax, xstep in [(40, 10, 20, 25, 50, 25, 5), (60, 5, 30, 20, 70, 20, 5), (50, 8, 20, 20, 60, 20, 2),
                                         (30, 12, 45, 20, 50, 20, 2), (80, 4, 40, 10, 90, 10, 1)]:
    v.append({"F1": F1, "d1": d1, "F2": F2, "D": D, "ymax": ymax, "xmax": xmax, "xstep": xstep, "answer": F1 * d1 + F2 * (D - d1)})
numeric("S34-11", "P4.11", 3,
        "A student pulls a sledge across snow. The graph shows the force she pulls with, in the direction the sledge moves, against the distance it moves. How much work does she do on the sledge altogether?",
        "J", v,
        "Find the work for each part, force × distance, and add them. For example, with 40 N for the first 10 m and 20 N for the next 15 m: 400 J + 300 J = 700 J. This is the area under the force-distance graph.",
        ["work done", "force", "distance moved"],
        wrong_from=["F1*D", "F2*D", "(F1+F2)*D", "F1*d1", "F2*(D-d1)", "F1*d1+F2*D", "(F1+F2)/2*D", "F1*d1*F2*(D-d1)"],
        graph=dict(kind="line", xlabel="distance moved in m", ylabel="force in N", xmax="{xmax}", xstep="{xstep}", ymax="{ymax}", ystep=10,
                   lines=[dict(pts=[[0, "{F1}"], ["{d1}", "{F1}"], ["{d1}", "{F2}"], ["{D}", "{F2}"]])]))

cols("S34-17", "P4.11", 3,
     "A worker needs to raise a heavy crate onto a lorry. Instead of lifting it straight up, she pushes it up a long, gentle ramp. There is friction between the crate and the ramp. Compared with lifting it straight up, how big are the force she needs and the work she does? Choose one answer in each column.",
     [("The force she needs",
       [o("Smaller", True),
        o("The same", why="On a gentle ramp she only has to push against part of the crate's weight, plus friction, so she needs a smaller force."),
        o("Bigger", why="A long, gentle ramp lets her use a smaller force; the price is that she pushes over a longer distance.")]),
      ("The work she does",
       [o("Bigger", True),
        o("The same", why="It would be the same with no friction. Here she also does work against friction, so she does more work in total."),
        o("Smaller", why="The crate gains the same gravitational potential energy either way, and she also does work against friction, so she can't do less work.")])],
     "A ramp swaps a smaller force for a longer distance. The crate gains the same gravitational potential energy either way, but on the ramp she also does work against friction, which transfers extra energy to thermal stores. So the force is smaller and the work done is bigger.",
     ["work done", "force", "friction"])

_W3 = ["It doubles", "It stays the same", "It halves", "It becomes 4 times as big"]
cols("S34-21", "P4.11", 2, "A force pushes a box across a floor. What happens to the work done by the force in each case? Choose one answer in each column.",
     [("The force is doubled; the distance stays the same",
       [o(_W3[0], True),
        o(_W3[1], why="Work done = force × distance. With the same distance, twice the force means twice the work."),
        o(_W3[2], why="A bigger force does more work over the same distance, not less."),
        o(_W3[3], why="Only the force has doubled, so the work doubles. It would be 4 times only if the distance doubled too.")]),
      ("The force is doubled; the distance is halved",
       [o(_W3[1], True),
        o(_W3[0], why="The distance has halved as well: 2 × ½ = 1, so the work done is unchanged."),
        o(_W3[2], why="The force doubling cancels the distance halving: 2 × ½ = 1, so the work is unchanged."),
        o(_W3[3], why="Halving the distance halves the work again: 2 × ½ = 1, so it stays the same.")])],
     "Work done = force × distance. Double the force and the work doubles. Double the force and halve the distance and the two changes cancel, so the work stays the same.",
     ["work done", "force", "distance moved"])

# ---------------- P4.12 work done = energy transferred ----------------
v = []
for F, d in [(80, 25), (65, 40), (120, 15), (45, 32), (90, 7.5), (150, 12)]:
    v.append({"F": F, "d": d, "answer": r6(F * d)})
numeric("S34-05", "P4.12", 2, "A gardener pushes a wheelbarrow with a steady force of {F} N. It moves {d} m in the direction of the push. How much energy does the push transfer to the wheelbarrow? Give the unit.",
        {"ask": True, "accept": J_UNITS}, v,
        "Work done = energy transferred. The push does F × d of work, so it transfers that much energy, in joules (1 J = 1 N m).",
        ["work done", "energy transferred"], wrong_from=["F/d", "d/F", "F*d/1000", "F+d", "F*d/2"])

cols("S34-12", "P4.12", 1,
     "A student lifts a box onto a shelf at a steady speed. Her lifting force does 90 J of work on the box. Choose one answer in each column.",
     [("Energy transferred to the box",
       [o("90 J", True),
        o("0 J", why="The box moves up, so work is done on it, and work done = energy transferred: 90 J."),
        o("45 J", why="Work done is equal to the energy transferred, not half of it: 90 J."),
        o("180 J", why="Work done is equal to the energy transferred: 90 J of work transfers 90 J, no more.")]),
      ("How the energy is transferred",
       [o("Mechanically", True),
        o("By heating", why="Heating is a transfer caused by a temperature difference. A force moving an object transfers energy mechanically."),
        o("Electrically", why="Electrical transfers need a current. A force moving an object transfers energy mechanically."),
        o("By radiation", why="Radiation transfers energy by waves such as light or infrared. A force moving an object transfers energy mechanically.")])],
     "Work done = energy transferred: 90 J of work transfers 90 J to the box's gravitational store. When a force moves an object, the energy is transferred mechanically.",
     ["work done", "energy transferred", "mechanically"])

mcq("S34-13", "P4.12", 1, "What is work done?",
    [o("The energy transferred by a force that moves an object", True),
     o("The energy transferred by a force that holds an object still", why="If the object doesn't move, the distance is zero and no work is done. Work is done when a force moves an object."),
     o("The size of a force that moves an object", why="Work is not a force: it is measured in joules, not newtons. It is the energy transferred by the force."),
     o("The size of a force that holds an object still", why="Work is energy, in joules, not a force in newtons, and a force that doesn't move anything does no work.")],
    "Work done is the energy transferred when a force moves an object in the direction of the force. Work done = energy transferred, both in joules.",
    ["work done", "energy transferred"])

typed("S34-14", "P4.12", 1,
      "A cyclist brakes and stops. The friction force from the brake pads does work on the wheels. Which energy store of the brakes and wheels increases?",
      "One or two words",
      ["thermal", "thermal store", "thermal energy store", "thermal energy", "the thermal store", "thermal energy stores", "thermal stores", "heat", "heat energy", "heat store",
       "internal", "internal energy", "thermal store of the brakes", "thermal store of the brakes and wheels", "thermal store of the wheels", "thermal energy of the brakes",
       "thermal (heat)", "thermal or heat"],
      ["kinetic", "kinetic store", "kinetic energy", "chemical", "chemical store", "chemical energy", "gravitational", "gravitational store", "gravitational potential",
       "gravitational potential energy", "elastic", "elastic store", "elastic potential", "sound", "sound energy", "nuclear", "magnetic", "electrostatic", "electrical", "light",
       "friction", "mechanical"],
      ["Thermal", "thermall", "thermal stores", "the thermal energy store", "Heat", "heat energy store", "their thermal store", "a thermal store", "thermal energy store of the brakes", "kinetic to thermal", "thermal and sound", "heat and sound"],
      ["kinetic", "kinetic energy", "sound", "chemical", "gravitational potential", "elastic", "light", "friction", "electrical", "mechanical"],
      "The friction force does work on the brakes and wheels, transferring energy mechanically from the bike's kinetic store to the thermal stores of the brakes and wheels: they get warmer.",
      ["work done", "thermal store", "friction"],
      rw={"kinetic": "The bike's kinetic store goes down as it stops. That energy goes into the thermal stores of the brakes and wheels.",
          "kinetic store": "The bike's kinetic store goes down as it stops. That energy goes into the thermal stores of the brakes and wheels.",
          "kinetic energy": "The bike's kinetic store goes down as it stops. That energy goes into the thermal stores of the brakes and wheels.",
          "chemical": "Braking doesn't fill a chemical store. The brakes and wheels get warmer: their thermal store increases.",
          "chemical store": "Braking doesn't fill a chemical store. The brakes and wheels get warmer: their thermal store increases.",
          "chemical energy": "Braking doesn't fill a chemical store. The brakes and wheels get warmer: their thermal store increases.",
          "gravitational": "The bike doesn't rise, so its gravitational store doesn't change. The brakes get warmer: their thermal store increases.",
          "gravitational store": "The bike doesn't rise, so its gravitational store doesn't change. The brakes get warmer: their thermal store increases.",
          "gravitational potential": "The bike doesn't rise, so its gravitational store doesn't change. The brakes get warmer: their thermal store increases.",
          "gravitational potential energy": "The bike doesn't rise, so its gravitational store doesn't change. The brakes get warmer: their thermal store increases.",
          "elastic": "Nothing is stretched or squashed and left that way. The brakes get warmer: their thermal store increases.",
          "elastic store": "Nothing is stretched or squashed and left that way. The brakes get warmer: their thermal store increases.",
          "elastic potential": "Nothing is stretched or squashed and left that way. The brakes get warmer: their thermal store increases.",
          "sound": "Sound is a way energy is transferred, not a store, and it ends up warming the surroundings. The brakes' thermal store increases.",
          "sound energy": "Sound is a way energy is transferred, not a store, and it ends up warming the surroundings. The brakes' thermal store increases.",
          "nuclear": "Braking doesn't change any nuclei. The brakes get warmer: their thermal store increases.",
          "magnetic": "No magnets are involved. The brakes get warmer: their thermal store increases.",
          "electrostatic": "No charges are moved apart. The brakes get warmer: their thermal store increases.",
          "electrical": "Electrical is a way of transferring energy (by a current), not a store. The brakes get warmer: their thermal store increases.",
          "light": "Light is radiation, a way of transferring energy, not a store. The brakes get warmer: their thermal store increases.",
          "friction": "Friction is the force doing the work. Name the store it fills: the thermal store of the brakes and wheels.",
          "mechanical": "Mechanically is how the energy is transferred, not a store. The store that increases is the thermal store."},
      accept_if=[["thermal"], ["heat"], ["internal"]],
      reject_words=["not", "chemical", "gravitational", "elastic", "nuclear", "magnetic", "electrostatic", "decreases", "falls", "less"])

twotier("S34-15", "P4.12", 2,
        "A puck slides across a rough floor and stops. At the start it had 6.0 J in its kinetic store. Ignore air resistance.",
        "How much work does friction do on the puck?",
        [o("6.0 J", True),
         o("0 J", why="The puck slows down, so friction has transferred energy from its kinetic store. That transfer is the work done: 6.0 J."),
         o("3.0 J", why="Work done = energy transferred, and the puck's kinetic store drops by all 6.0 J, not half of it."),
         o("12 J", why="Friction can only transfer the 6.0 J the puck had in its kinetic store, so it does 6.0 J of work.")],
        "Why?",
        [o("Its kinetic store falls by 6.0 J, and work done = energy transferred.", True, sup="6.0 J"),
         o("It ends up with no kinetic energy, so friction does no work.", why="Ending with zero kinetic energy shows the energy has been transferred. Friction did 6.0 J of work to empty that store.", sup="0 J"),
         o("The 6.0 J is shared equally between the puck and the floor.", why="All 6.0 J leaves the kinetic store; friction does 6.0 J of work, whichever thermal stores end up with it.", sup="3.0 J"),
         o("Friction acts twice: once on the puck and once on the floor.", why="The energy transferred is set by the drop in the kinetic store: 6.0 J of work is done on the puck.", sup="12 J")],
        "Work done = energy transferred. Friction transfers all 6.0 J from the puck's kinetic store to thermal stores (of the puck, the floor and the surroundings), so it does 6.0 J of work on the puck.",
        ["work done", "energy transferred", "kinetic store"])

v = []
for txt, E, Ek, d in [("A sledge has 1200 J in its kinetic store. A steady friction force stops it in 30 m.", 1200, 1, 30),
                      ("A loaded trolley has 2.4 kJ in its kinetic store. A steady friction force stops it in 16 m.", 2.4, 1000, 16),
                      ("A skater has 450 J in her kinetic store. A steady friction force stops her in 9.0 m.", 450, 1, 9),
                      ("A car has 90 kJ in its kinetic store. Its brakes give a steady force that stops it in 45 m.", 90, 1000, 45),
                      ("A puck has 36 J in its kinetic store. A steady friction force stops it in 1.2 m.", 36, 1, 1.2),
                      ("A cyclist and bike have 6.4 kJ in their kinetic store. The brakes give a steady force that stops them in 80 m.", 6.4, 1000, 80)]:
    v.append({"txt": txt, "E": E, "Ek": Ek, "d": d, "answer": r6(E * Ek / d)})
numeric("S34-16", "P4.12", 3, "{txt} Calculate the size of the friction force.", "N", v,
        "The friction force does work equal to the energy it transfers: all the kinetic energy. So force × distance = kinetic energy, and force = kinetic energy ÷ distance (energy in joules).",
        ["work done", "energy transferred", "friction"], wrong_from=["E/d", "E*Ek*d", "d/(E*Ek)", "E*d", "E*Ek/d/2", "2*E*Ek/d"],
        not_with=["S34-64"])

multi("S34-18", "P4.12", 1, "Which of these quantities are measured in joules? Choose all that apply.",
      [o("Work done", True),
       o("Energy transferred", True),
       o("Force", why="Force is measured in newtons (N). Work done = force × distance, so newtons × metres gives joules."),
       o("Power", why="Power is measured in watts (W): joules per second."),
       o("Distance moved", why="Distance is measured in metres (m).")],
      "Work done and energy transferred are the same thing, so they have the same unit: the joule (J). 1 J of work transfers 1 J of energy.",
      ["work done", "energy transferred", "joule"])

mcq("S34-19", "P4.12", 2,
    "A student pushes a heavy box across a rough floor at a steady speed. Her push does 800 J of work on the box. Where does this 800 J of energy end up?",
    [o("All 800 J ends up in thermal stores", True),
     o("All 800 J ends up in the box's kinetic store", why="The box moves at a steady speed, so its kinetic store doesn't change. Friction transfers the energy to thermal stores."),
     o("Half ends up in thermal stores, half in the box's kinetic store", why="The box moves at a steady speed, so its kinetic store doesn't change. All 800 J goes to thermal stores through friction."),
     o("800 J is destroyed by friction", why="Energy can't be destroyed. Friction transfers all 800 J to the thermal stores of the box, floor and surroundings.")],
    "Work done = energy transferred, so 800 J is transferred. At a steady speed the box's kinetic store doesn't change, so friction transfers all 800 J to the thermal stores of the box, floor and surroundings. Energy is never destroyed.",
    ["work done", "energy transferred", "thermal store", "conservation of energy"])

v = []
for E, Ek, Es, obj in [(3.6, 1000, "3.6 kJ", "load"), (750, 1, "750 J", "bucket of water"), (48, 1000, "48 kJ", "lift"), (1.5, 1000, "1.5 kJ", "crate"),
                       (240, 1, "240 J", "box of books"), (12.5, 1000, "12.5 kJ", "steel beam")]:
    v.append({"E": E, "Ek": Ek, "Es": Es, "obj": obj, "answer": r6(E * Ek)})
numeric("S34-20", "P4.12", 2,
        "A motor raises a {obj} at a steady speed. The {obj}'s gravitational potential energy increases by {Es}. How much work does the motor's lifting force do on the {obj}?",
        "J", v,
        "Work done = energy transferred.",
        ["work done", "energy transferred", "gravitational potential energy"], wrong_from=["E", "E*Ek/2", "E*Ek*10", "E*Ek*2", "E*Ek/10"])
for it in items:
    if it["id"] == "S34-20":
        it["feedback"] = "Work done = energy transferred. At a steady speed, the lifting force's work all goes into the gravitational store, so the work done equals the increase in gravitational potential energy. Give it in joules: 1 kJ = 1000 J."

# ---- S34 Spot the error practice ----
spot("S34-61", "P4.11", 2, "A hammer pushes a nail 24 mm into wood with an average force of 1500 N. A student calculates the work done.",
     ["d = 0.24 m", "W = F × d", "= 1500 × 0.24", "= 360 J"], 0,
     [o("d = 0.024 m", True),
      o("d = 0.0024 m", why="That divides by 10 000. There are 1000 mm in 1 m, so 24 mm = 0.024 m."),
      o("d = 2.4 m", why="That divides by 10. There are 1000 mm in 1 m, so divide by 1000: 0.024 m."),
      o("d = 24 000 m", why="Millimetres are smaller than metres, so divide, not multiply: 24 mm = 0.024 m.")],
     "There are 1000 mm in 1 m, so 24 mm = 0.024 m (dividing by 100 changes cm to m, not mm). W = 1500 × 0.024 = 36 J.",
     ["work done", "unit conversion"], carried=[2, 3], practice=True)

spot("S34-62", "P4.11", 3, "A crane lifts a load with a steady upward force of 4000 N. It raises the load 15 m, then moves it 10 m sideways at the same height. A student calculates the work done by the upward force.",
     ["F = 4000 N", "d = 25 m", "W = F × d", "= 4000 × 25", "= 100 000 J"], 1,
     [o("d = 15 m", True),
      o("d = 10 m", why="The 10 m sideways is at right angles to the upward force. The distance in the direction of the force is the 15 m upwards."),
      o("d = 5 m", why="Moving sideways doesn't undo the lift. Use the 15 m moved upwards, in the direction of the force."),
      o("d = 150 m", why="Don't combine the two distances. Only the 15 m upwards is in the direction of the upward force.")],
     "Use the distance moved in the direction of the force. The upward force only moves the load 15 m (upwards), so W = 4000 × 15 = 60 000 J.",
     ["work done", "distance moved"], carried=[3, 4], practice=True)

spot("S34-63", "P4.11", 2, "A shopper pushes a trolley with a steady force of 25 N for 40 s. In that time the trolley moves 30 m in the direction of the push. A student calculates the work done.",
     ["F = 25 N", "W = F × d", "= 25 × 40", "= 1000 J"], 2,
     [o("= 25 × 30", True),
      o("= 30 ÷ 25", why="Work done = force × distance, so multiply the force by the distance: 25 × 30."),
      o("= 25 × 30 ÷ 40", why="Dividing by the time gives a power, not the work done. Work done = force × distance: 25 × 30."),
      o("= 25 × 40 ÷ 30", why="The 40 s is a time, not a distance. Work done = force × distance: 25 × 30.")],
     "Work done = force × distance, so use the 30 m, not the 40 s. W = 25 × 30 = 750 J.",
     ["work done", "distance moved"], carried=[3], practice=True)

spot("S34-64", "P4.12", 3, "A sledge has 480 J in its kinetic store. A steady friction force stops it in 16 m. A student calculates the friction force.",
     ["Work done by friction = 480 J", "W = F × d", "F = W ÷ d", "= 480 ÷ 1600", "= 0.30 N"], 3,
     [o("= 480 ÷ 16", True),
      o("= 480 ÷ 0.16", why="The distance is already in metres: 16 m. Don't convert it."),
      o("= 480 × 16", why="F = W ÷ d, so divide the work by the distance."),
      o("= 480 × 0.16", why="Two slips: the distance is already 16 m, and F = W ÷ d, so divide.")],
     "The distance is already in metres, so no conversion is needed. F = 480 ÷ 16 = 30 N. Line 1 is right: friction does work equal to the 480 J it transfers from the kinetic store.",
     ["work done", "energy transferred", "friction"], carried=[4], practice=True)

# =====================================================================
# S35 GPE and KE
# =====================================================================

# ---------------- P4.13 GPE = m × g × h ----------------
v = []
for obj, m, ms, mk, h, hs, hk, b in [
        ("box", 2, "2.0 kg", 1, 1.5, "1.5 m", 1, 0), ("climber", 50, "50 kg", 1, 4, "4.0 m", 1, 0), ("ball", 0.6, "0.60 kg", 1, 2.5, "2.5 m", 1, 0),
        ("student", 75, "75 kg", 1, 12, "12 m", 1, 0), ("bag of flour", 1.2, "1.2 kg", 1, 0.8, "0.80 m", 1, 0), ("small car", 800, "800 kg", 1, 6, "6.0 m", 1, 0),
        ("book", 250, "250 g", 0.001, 1.6, "1.6 m", 1, 1), ("mug", 400, "400 g", 0.001, 2.2, "2.2 m", 1, 1), ("apple", 80, "80 g", 0.001, 1.5, "1.5 m", 1, 1),
        ("pot plant", 650, "650 g", 0.001, 3, "3.0 m", 1, 1), ("toy", 120, "120 g", 0.001, 0.9, "0.90 m", 1, 1), ("egg", 50, "50 g", 0.001, 4, "4.0 m", 1, 1),
        ("tin of beans", 300, "300 g", 0.001, 45, "45 cm", 0.01, 2), ("bag of rice", 500, "500 g", 0.001, 80, "80 cm", 0.01, 2),
        ("cup", 200, "200 g", 0.001, 35, "35 cm", 0.01, 2), ("dictionary", 750, "750 g", 0.001, 60, "60 cm", 0.01, 2),
        ("phone", 150, "150 g", 0.001, 40, "40 cm", 0.01, 2), ("jar of honey", 900, "900 g", 0.001, 25, "25 cm", 0.01, 2)]:
    v.append({"obj": obj, "m": m, "ms": ms, "mk": mk, "h": h, "hs": hs, "hk": hk, "answer": r6(m * mk * 10 * h * hk), "_b": b})
numeric("S35-01", "P4.13", 1, "A {obj} of mass {ms} is lifted {hs} straight up. Take g = 10 N/kg. Calculate the increase in its gravitational potential energy.", "J", v,
        "GPE = m × g × h, with the mass in kg and the height in m (1 g = 0.001 kg, 1 cm = 0.01 m).",
        ["gravitational potential energy", "gravitational field strength"],
        wrong_from=["m*10*h", "m*h", "m*mk*h*hk", "m*10*h*hk", "m*mk*10*h", "m*mk*10*h*hk*1000", "m*mk*10*h*hk*10", "m*mk*10*h*hk/10", "m*mk*h*hk/10", "m*mk*10*h*hk/2"])
_split_by("S35-01", notes=("kilograms and metres", "mass in grams", "grams and centimetres"))
_set("S35-01a", feedback="GPE = m × g × h: mass in kg × 10 N/kg × height in m gives joules.")

v = []
for obj, E, Es, Ek, m, ms, mk, b in [
        ("box", 600, "600 J", 1, 20, "20 kg", 1, 0), ("suitcase", 1500, "1500 J", 1, 24, "24 kg", 1, 0), ("bucket of water", 90, "90 J", 1, 1.5, "1.5 kg", 1, 0),
        ("bag", 24, "24 J", 1, 0.3, "0.30 kg", 1, 0), ("climber", 4800, "4800 J", 1, 80, "80 kg", 1, 0), ("toolbox", 35, "35 J", 1, 2.5, "2.5 kg", 1, 0),
        ("student", 36, "36 kJ", 1000, 60, "60 kg", 1, 1), ("crate", 4.5, "4.5 kJ", 1000, 75, "75 kg", 1, 1), ("bag of cement", 2.4, "2.4 kJ", 1000, 50, "50 kg", 1, 1),
        ("car", 150, "150 kJ", 1000, 1200, "1200 kg", 1, 1), ("barrel", 9, "9.0 kJ", 1000, 45, "45 kg", 1, 1), ("bike", 1.8, "1.8 kJ", 1000, 12, "12 kg", 1, 1),
        ("ball", 3, "3.0 J", 1, 200, "200 g", 0.001, 2), ("apple", 0.9, "0.90 J", 1, 150, "150 g", 0.001, 2), ("book", 6.4, "6.4 J", 1, 400, "400 g", 0.001, 2),
        ("pen", 1.2, "1.2 J", 1, 60, "60 g", 0.001, 2), ("bottle of water", 12, "12 J", 1, 500, "500 g", 0.001, 2), ("lemon", 0.45, "0.45 J", 1, 90, "90 g", 0.001, 2)]:
    v.append({"obj": obj, "E": E, "Es": Es, "Ek": Ek, "m": m, "ms": ms, "mk": mk, "answer": r6(E * Ek / (m * mk * 10)), "_b": b})
numeric("S35-02", "P4.13", 2, "A {obj} of mass {ms} is lifted straight up. Its gravitational potential energy increases by {Es}. Take g = 10 N/kg. How high is it lifted?", "m", v,
        "Rearrange GPE = m × g × h: h = GPE ÷ (m × g), with the energy in joules (1 kJ = 1000 J) and the mass in kg (1 g = 0.001 kg).",
        ["gravitational potential energy", "height"],
        wrong_from=["E/(m*10)", "E/m", "E*Ek/(m*mk)", "E*Ek*m*mk*10", "m*mk*10/(E*Ek)", "E*Ek/(m*10)", "E/(m*mk*10)", "E*Ek*10/(m*mk)"])
_split_by("S35-02", notes=("joules and kilograms", "energy in kJ", "mass in grams"), levels=(2, 2, 3))
_set("S35-02a", feedback="Rearrange GPE = m × g × h: h = GPE ÷ (m × g).")

v = []
for E, Es, h, hs in [(240, "240 J", 4, "4.0 m"), (1800, "1800 J", 2.5, "2.5 m"), (45, "45 J", 1.5, "1.5 m"), (7.2, "7.2 J", 0.9, "0.90 m"), (13500, "13 500 J", 18, "18 m"), (96, "96 J", 1.2, "1.2 m")]:
    v.append({"E": E, "Es": Es, "h": h, "hs": hs, "answer": r6(E / (10 * h))})
numeric("S35-03", "P4.13", 2, "Lifting a load {hs} straight up increases its gravitational potential energy by {Es}. Take g = 10 N/kg. What is the mass of the load?", "kg", v,
        "Rearrange GPE = m × g × h: m = GPE ÷ (g × h).",
        ["gravitational potential energy", "mass"], wrong_from=["E/h", "E*10*h", "10*h/E", "E*h/10", "E/10", "E/(10*h)*1000"])

spot("S35-04", "P4.13", 2, "A 400 g book is lifted 1.5 m onto a shelf. Take g = 10 N/kg. A student calculates the increase in its gravitational potential energy.",
     ["GPE = m × g × h", "= 400 × 10 × 1.5", "= 6000 J"], 1,
     [o("= 0.40 × 10 × 1.5", True),
      o("= 4.0 × 10 × 1.5", why="That divides by 100. There are 1000 g in 1 kg, so 400 g = 0.40 kg."),
      o("= 0.40 × 1.5", why="Right mass in kg, but g = 10 N/kg must be in the equation too."),
      o("= 4.0 × 1.5", why="Two slips: 400 g = 0.40 kg (divide by 1000), and g = 10 N/kg must be in the equation.")],
     "The mass must be in kilograms: 400 g = 0.40 kg. GPE = 0.40 × 10 × 1.5 = 6.0 J. Not converting grams to kilograms is a common exam mistake.",
     ["gravitational potential energy", "unit conversion"], carried=[2])

mcq("S35-05", "P4.13", 2, "Each object is lifted straight up. Take g = 10 N/kg. Which object gains the most gravitational potential energy?",
    [o("A 1.5 kg bag lifted 5.0 m", True),
     o("A 2.0 kg bag lifted 3.0 m", why="2.0 × 10 × 3.0 = 60 J. The 1.5 kg bag lifted 5.0 m gains 1.5 × 10 × 5.0 = 75 J."),
     o("A 4.0 kg bag lifted 1.0 m", why="The heaviest bag isn't lifted far: 4.0 × 10 × 1.0 = 40 J. The 1.5 kg bag lifted 5.0 m gains 75 J."),
     o("A 500 g bag lifted 10 m", why="500 g is 0.50 kg, so this one gains 0.50 × 10 × 10 = 50 J, not 50 000 J. The 1.5 kg bag gains 75 J.")],
    "GPE = m × g × h, with the mass in kg: 1.5 kg × 5.0 m gives 75 J; 2.0 kg × 3.0 m gives 60 J; 0.50 kg × 10 m gives 50 J; 4.0 kg × 1.0 m gives 40 J.",
    ["gravitational potential energy"])

twotier("S35-06", "P4.13", 2, "A car drives along a flat, level road at a steady speed.",
        "What happens to the energy in its gravitational store?",
        [o("It stays the same", True),
         o("It decreases steadily", why="The gravitational store depends on height. On a level road the car's height doesn't change, so neither does this store."),
         o("It increases steadily", why="The gravitational store only increases if the car rises. On a level road its height stays the same.")],
        "Why?",
        [o("The car's height doesn't change.", True, sup="It stays the same"),
         o("Its kinetic energy comes from its gravitational store.", why="On a level road the energy comes from the fuel's chemical store. The car's height doesn't change, so neither does its gravitational store.", sup="It decreases steadily"),
         o("Moving objects always lose gravitational energy.", why="Only objects that go down lose gravitational potential energy. On a level road the height stays the same.", sup="It decreases steadily"),
         o("Its engine lifts it as it drives along.", why="The engine's force pushes the car along the road, not upwards. Its height doesn't change.", sup="It increases steadily")],
        "Gravitational potential energy = m × g × h. On a level road the height doesn't change, so the gravitational store doesn't change. Thinking a car moving on the level loses gravitational energy is a common exam mistake.",
        ["gravitational potential energy", "height"])

typed("S35-07", "P4.13", 1, "In the equation GPE = m × g × h, what quantity does g stand for?", "A short phrase",
      ["gravitational field strength", "the gravitational field strength", "field strength", "gravitational field strength (10 N/kg)", "gravitational field strength of earth",
       "the earth's gravitational field strength", "earths gravitational field strength", "gravitational field strength on earth", "acceleration due to gravity",
       "acceleration of free fall", "free fall acceleration", "gravitational acceleration", "acceleration of gravity", "gravitational strength", "strength of gravity", "strength of the gravitational field",
       "the strength of the gravitational field", "gravity field strength", "g field strength", "field strength of gravity"],
      ["gravity", "gravitational force", "weight", "force of gravity", "gravitational potential energy", "gravitational field", "gravitational pull", "gravitational energy",
       "gravitational constant", "gravitational potential", "acceleration", "mass", "grams", "gram", "height", "the pull of gravity", "gravitational", "speed"],
      ["Gravitational field strength", "gravitational feild strength", "gravitationel field strength", "grav field strength", "the gravitational field strength (10 N/kg)"],
      ["gravity", "weight", "force of gravity", "gravitational force", "gravitational field", "grams", "acceleration", "gravitational potential energy", "gravitational pull"],
      "g is the gravitational field strength: 10 N/kg on Earth, the force of gravity on each kilogram. Examiners don't accept 'gravity' for g.",
      ["gravitational field strength"],
      rw={"gravity": "Too vague: name the quantity. g is the gravitational field strength (10 N/kg on Earth).",
          "the pull of gravity": "Too vague: name the quantity. g is the gravitational field strength (10 N/kg on Earth).",
          "gravitational": "Gravitational what? g is the gravitational field strength.",
          "gravitational force": "That is the weight of the object, in N. g is the force on each kilogram: the gravitational field strength.",
          "force of gravity": "That is the weight of the object, in N. g is the force on each kilogram: the gravitational field strength.",
          "weight": "Weight is m × g, in N. g itself is the gravitational field strength.",
          "gravitational pull": "That is the weight of the object. g is the force on each kilogram: the gravitational field strength.",
          "gravitational potential energy": "That is the GPE on the left of the equation. g is the gravitational field strength.",
          "gravitational energy": "That is the GPE on the left of the equation. g is the gravitational field strength.",
          "gravitational potential": "That is a different quantity. g is the gravitational field strength.",
          "gravitational field": "Nearly: g is how strong the field is, the gravitational field strength.",
          "gravitational constant": "That is a different constant (G). Here g is the gravitational field strength, 10 N/kg on Earth.",
          "acceleration": "Acceleration of what? g is the gravitational field strength (10 N/kg on Earth).",
          "mass": "Mass is m. g is the gravitational field strength.",
          "grams": "Grams are a unit of mass, which is m. g in this equation is the gravitational field strength.",
          "gram": "Grams are a unit of mass, which is m. g in this equation is the gravitational field strength.",
          "height": "Height is h. g is the gravitational field strength.",
          "speed": "There is no speed in this equation. g is the gravitational field strength."},
      accept_if=[["field", "strength"]],
      reject_words=["electric", "magnetic", "not"])

# ---------------- P4.14 KE = ½ × m × v² ----------------
v = []
for obj, m, ms, mk, sp, ss, vk, b in [
        ("box", 2, "2.0 kg", 1, 3, "3.0 m/s", 1, 0), ("runner", 60, "60 kg", 1, 5, "5.0 m/s", 1, 0), ("ball", 0.5, "0.50 kg", 1, 12, "12 m/s", 1, 0),
        ("car", 1200, "1200 kg", 1, 20, "20 m/s", 1, 0), ("cyclist and bike", 80, "80 kg", 1, 7, "7.0 m/s", 1, 0), ("trolley", 4, "4.0 kg", 1, 2.5, "2.5 m/s", 1, 0),
        ("tennis ball", 60, "60 g", 0.001, 40, "40 m/s", 1, 1), ("golf ball", 45, "45 g", 0.001, 60, "60 m/s", 1, 1), ("cricket ball", 160, "160 g", 0.001, 25, "25 m/s", 1, 1),
        ("toy car", 250, "250 g", 0.001, 1.2, "1.2 m/s", 1, 1), ("hockey puck", 170, "170 g", 0.001, 10, "10 m/s", 1, 1), ("frisbee", 175, "175 g", 0.001, 8, "8.0 m/s", 1, 1),
        ("car", 1200, "1200 kg", 1, 72, "72 km/h", 1 / 3.6, 2), ("cyclist and bike", 80, "80 kg", 1, 36, "36 km/h", 1 / 3.6, 2),
        ("car", 1500, "1500 kg", 1, 54, "54 km/h", 1 / 3.6, 2), ("van", 1800, "1800 kg", 1, 90, "90 km/h", 1 / 3.6, 2),
        ("skier", 60, "60 kg", 1, 54, "54 km/h", 1 / 3.6, 2), ("motorbike and rider", 400, "400 kg", 1, 108, "108 km/h", 1 / 3.6, 2)]:
    v.append({"obj": obj, "m": m, "ms": ms, "mk": mk, "v": sp, "ss": ss, "vk": vk, "answer": r6(0.5 * m * mk * (sp * vk) ** 2), "_b": b})
numeric("S35-08", "P4.14", 1, "A {obj} of mass {ms} moves at {ss}. Calculate its kinetic energy.", "J", v,
        "KE = ½ × m × v², with the mass in kg and the speed in m/s (1 g = 0.001 kg; km/h ÷ 3.6 gives m/s). Square the speed before multiplying.",
        ["kinetic energy", "speed"],
        wrong_from=["m*mk*(v*vk)**2", "0.5*m*mk*v*vk", "m*mk*v*vk", "0.5*m*v**2", "(0.5*m*mk*v*vk)**2", "0.5*m*mk*v*vk*2", "(0.5*m*mk*v*vk)**2", "0.5*(m*mk*v*vk)**2"])
_split_by("S35-08", notes=("kilograms and m/s", "mass in grams", "speed in km/h"))
_set("S35-08a", feedback="KE = ½ × m × v². Square the speed first, then multiply by the mass and halve.")
_set("S35-08b", feedback="KE = ½ × m × v², with the mass in kg (1 g = 0.001 kg). Square the speed before multiplying.")

v = []
for obj, E, Es, Ek, m, ms, mk, b in [
        ("trolley", 25, "25 J", 1, 2, "2.0 kg", 1, 0), ("child", 900, "900 J", 1, 50, "50 kg", 1, 0), ("ball", 64, "64 J", 1, 0.5, "0.50 kg", 1, 0),
        ("toy truck", 1.8, "1.8 J", 1, 0.4, "0.40 kg", 1, 0), ("dog", 196, "196 J", 1, 8, "8.0 kg", 1, 0), ("runner", 2400, "2400 J", 1, 75, "75 kg", 1, 0),
        ("car", 40, "40 kJ", 1000, 800, "800 kg", 1, 1), ("van", 90, "90 kJ", 1000, 1250, "1250 kg", 1, 1), ("go-kart", 3, "3.0 kJ", 1000, 15, "15 kg", 1, 1),
        ("car", 375, "375 kJ", 1000, 1200, "1200 kg", 1, 1), ("small car", 360, "360 kJ", 1000, 800, "800 kg", 1, 1), ("cyclist and bike", 1.8, "1.8 kJ", 1000, 100, "100 kg", 1, 1),
        ("ball", 2, "2.0 J", 1, 40, "40 g", 0.001, 2), ("toy", 4.5, "4.5 J", 1, 250, "250 g", 0.001, 2), ("cricket ball", 72, "72 J", 1, 160, "160 g", 0.001, 2),
        ("ball bearing", 0.64, "0.64 J", 1, 20, "20 g", 0.001, 2), ("golf ball", 81, "81 J", 1, 45, "45 g", 0.001, 2), ("hockey ball", 12.5, "12.5 J", 1, 160, "160 g", 0.001, 2)]:
    v.append({"obj": obj, "E": E, "Es": Es, "Ek": Ek, "m": m, "ms": ms, "mk": mk, "answer": r6((2 * E * Ek / (m * mk)) ** 0.5), "_b": b})
numeric("S35-09", "P4.14", 2, "A {obj} of mass {ms} has {Es} of kinetic energy. How fast is it moving?", "m/s", v,
        "Rearrange KE = ½ × m × v²: v² = 2 × KE ÷ m, then take the square root. Energy in joules (1 kJ = 1000 J), mass in kg (1 g = 0.001 kg).",
        ["kinetic energy", "speed"],
        wrong_from=["2*E*Ek/(m*mk)", "Math.sqrt(E*Ek/(m*mk))", "Math.sqrt(E*Ek/(2*m*mk))", "E*Ek/(m*mk)", "Math.sqrt(2*E/m)", "Math.sqrt(2*E*Ek/m)", "2*E*Ek/(m*mk)/2", "E*Ek/(2*m*mk)"])
_split_by("S35-09", notes=("joules and kilograms", "energy in kJ", "mass in grams"), levels=(2, 2, 3))
_set("S35-09a", feedback="Rearrange KE = ½ × m × v²: v² = 2 × KE ÷ m, then take the square root to get v.")
_set("S35-09b", feedback="Change kJ to J first (× 1000). Then v² = 2 × KE ÷ m, and take the square root.")
_set("S35-09c", feedback="Change grams to kilograms first (÷ 1000). Then v² = 2 × KE ÷ m, and take the square root.")

v = []
for E, Es, sp in [(45, "45 J", 3), (400, "400 J", 4), (1.6, "1.6 J", 2), (180000, "180 000 J", 15), (3.6, "3.6 J", 6), (7.5, "7.5 J", 5)]:
    v.append({"E": E, "Es": Es, "v": sp, "answer": r6(2 * E / sp ** 2)})
numeric("S35-10", "P4.14", 2, "An object moving at {v} m/s has {Es} of kinetic energy. What is its mass?", "kg", v,
        "Rearrange KE = ½ × m × v²: m = 2 × KE ÷ v². Square the speed first.",
        ["kinetic energy", "mass"], wrong_from=["2*E/v", "E/v**2", "E/v", "0.5*E*v**2", "E/(2*v**2)", "2*E*v**2", "E/(0.5*v)"])

twotier("S35-11", "P4.14", 3, "Car A has a mass of 1000 kg and moves at 20 m/s. Car B has a mass of 2000 kg and moves at 10 m/s.",
        "Which car has more kinetic energy?",
        [o("Car A", True),
         o("Car B", why="B has twice the mass, but A has twice the speed, and speed is squared. A: 200 000 J; B: 100 000 J."),
         o("They have the same kinetic energy", why="Mass × speed is the same for both, but KE uses speed squared: A has 200 000 J and B has 100 000 J.")],
        "Why?",
        [o("Its speed is doubled, and speed is squared.", True, sup="Car A"),
         o("Kinetic energy depends only on the mass.", why="Mass is only part of it. The speed is squared, so A's doubled speed gives 4 times the KE per kg.", sup="Car B"),
         o("Mass × speed is 20 000 for each car.", why="Mass × speed is momentum, not kinetic energy. KE = ½ × m × v² uses speed squared.", sup="They have the same kinetic energy"),
         o("A heavier car always has more kinetic energy.", why="Not if it is slower: KE = ½ × m × v², and the speed is squared. A has 200 000 J, B has 100 000 J.", sup="Car B")],
        "KE = ½ × m × v². A: ½ × 1000 × 20² = 200 000 J. B: ½ × 2000 × 10² = 100 000 J. Doubling the speed multiplies the KE by 4; doubling the mass only by 2.",
        ["kinetic energy", "speed"])

_K3 = ["2 times", "3 times", "4 times", "6 times", "9 times"]
cols("S35-12", "P4.14", 3, "How many times bigger does a trolley's kinetic energy become in each case? Choose one answer in each column.",
     [("Its mass is doubled; its speed stays the same",
       [o(_K3[0], True), o(_K3[1], why="Mass isn't squared: doubling the mass doubles the KE."), o(_K3[2], why="Only the speed is squared. Doubling the mass just doubles the KE."),
        o(_K3[3], why="KE is proportional to the mass, so twice the mass gives twice the KE."), o(_K3[4], why="KE is proportional to the mass, so twice the mass gives twice the KE.")]),
      ("Its speed is tripled; its mass stays the same",
       [o(_K3[4], True), o(_K3[1], why="The speed is squared: 3² = 9, so the KE becomes 9 times as big."), o(_K3[3], why="Squaring 3 gives 9, not 3 × 2 = 6."),
        o(_K3[0], why="The speed is squared: 3² = 9, so the KE becomes 9 times as big."), o(_K3[2], why="The speed is squared: 3² = 9, so the KE becomes 9 times as big.")])],
     "KE = ½ × m × v². KE is proportional to the mass, so twice the mass gives twice the KE. KE is proportional to the speed squared, so 3 times the speed gives 3² = 9 times the KE.",
     ["kinetic energy", "speed"])

spot("S35-13", "P4.14", 2, "A car of mass 1200 kg travels at 54 km/h. A student calculates its kinetic energy.",
     ["v = 15 m/s", "KE = ½ × m × v²", "= 0.5 × 1200 × 15", "= 9000 J"], 2,
     [o("= 0.5 × 1200 × 15²", True),
      o("= 0.5 × 1200 × 15 × 2", why="v² means v × v = 15 × 15, not 15 × 2."),
      o("= 1200 × 15²", why="Right to square the speed, but KE = ½ × m × v²: the ½ is needed."),
      o("= 1200 × 15 × 2", why="Two slips: the ½ is needed, and v² means 15 × 15, not 15 × 2.")],
     "54 km/h ÷ 3.6 = 15 m/s, so line 1 is right. The speed must be squared: KE = 0.5 × 1200 × 15² = 135 000 J. Forgetting to square the speed is the most common KE mistake in exams.",
     ["kinetic energy", "speed"], carried=[3])

spot("S35-14", "P4.14", 2, "A ball of mass 0.50 kg has 16 J of kinetic energy. A student calculates its speed.",
     ["KE = ½ × m × v²", "v² = 2 × 16 ÷ 0.50", "= 64", "v = 64 m/s"], 3,
     [o("v = 8.0 m/s", True),
      o("v = 8.0 m/s²", why="Taking the square root is right, but v is a speed, measured in m/s."),
      o("v = 32 m/s", why="Halving doesn't undo a square. v² = 64, so v = √64 = 8.0 m/s."),
      o("v = 32 m/s²", why="Two slips: v = √64 = 8.0 (not 64 ÷ 2), and a speed is in m/s.")],
     "64 is v², not v. Take the square root as the last step: v = √64 = 8.0 m/s. Forgetting the square root is a common exam mistake.",
     ["kinetic energy", "speed"])

v = []
for m in (0.8, 1.2, 1.6, 2, 4):
    ys = r6(2.5 * m)
    v.append({"m": m, "Ex": r6(12.5 * m), "vx": 5, "ys": ys, "ymax": r6(12.5 * m),
              "k1": r6(0.5 * m), "k2": r6(2 * m), "k3": r6(4.5 * m), "k4": r6(8 * m), "answer": m})
numeric("S35-15", "P4.14", 3, "The graph shows how the kinetic energy of a trolley depends on its speed. Use a reading from the graph to find the mass of the trolley.", "kg", v,
        "Take a point you can read exactly, such as the end of the curve: 5 m/s and its kinetic energy. Then m = 2 × KE ÷ v².",
        ["kinetic energy", "mass"], wrong_from=["Ex/vx**2", "2*Ex/vx", "Ex/vx", "Ex/(2*vx**2)", "2*Ex", "Ex*vx**2/2"],
        graph=dict(kind="line", xlabel="speed in m/s", ylabel="kinetic energy in J", xmax=5, xstep=1, ymax="{ymax}", ystep="{ys}",
                   lines=[dict(pts=[[0, 0], [1, "{k1}"], [2, "{k2}"], [3, "{k3}"], [4, "{k4}"], [5, "{Ex}"]])]))

# ---------------- P4.15 conservation of energy: GPE, KE and work ----------------
v = []
for txt, m, mk, h1, h2, b in [
        ("A 2.0 kg rock falls from rest from a height of 5.0 m.", 2, 1, 5, 0, 0), ("A 0.50 kg ball falls from rest from a height of 3.2 m.", 0.5, 1, 3.2, 0, 0),
        ("A 5.0 kg bag falls from rest from a height of 1.8 m.", 5, 1, 1.8, 0, 0), ("A 0.20 kg stone falls from rest from a height of 20 m.", 0.2, 1, 20, 0, 0),
        ("A 1.5 kg coconut falls from rest from a height of 2.4 m.", 1.5, 1, 2.4, 0, 0), ("A 60 kg diver falls from rest from a height of 2.5 m.", 60, 1, 2.5, 0, 0),
        ("A 200 g apple falls from rest from a height of 1.5 m.", 200, 0.001, 1.5, 0, 1), ("A 50 g egg falls from rest from a height of 4.0 m.", 50, 0.001, 4, 0, 1),
        ("A 400 g book falls from rest from a height of 0.80 m.", 400, 0.001, 0.8, 0, 1), ("A 120 g phone falls from rest from a height of 5.0 m.", 120, 0.001, 5, 0, 1),
        ("A 650 g plant pot falls from rest from a height of 2.0 m.", 650, 0.001, 2, 0, 1), ("An 80 g toy falls from rest from a height of 1.25 m.", 80, 0.001, 1.25, 0, 1),
        ("A 2.0 kg box falls from rest off a shelf 2.0 m above the floor and lands on a table 0.80 m above the floor.", 2, 1, 2, 0.8, 2),
        ("A 0.50 kg ball falls from rest from a window 12 m above the ground and lands on a balcony 2.0 m above the ground.", 0.5, 1, 12, 2, 2),
        ("A 3.0 kg bag falls from rest off a cupboard 1.8 m above the floor and lands on a bed 0.75 m above the floor.", 3, 1, 1.8, 0.75, 2),
        ("A 0.40 kg ball falls from rest from a ledge 6.5 m above the ground and lands on a wall 1.5 m above the ground.", 0.4, 1, 6.5, 1.5, 2),
        ("A 1.2 kg brick falls from rest from a scaffold 15 m above the ground and lands on a roof 3.0 m above the ground.", 1.2, 1, 15, 3, 2),
        ("A 0.25 kg ball falls from rest from a branch 9.0 m above the ground and lands on a shed roof 1.4 m above the ground.", 0.25, 1, 9, 1.4, 2)]:
    v.append({"txt": txt, "m": m, "mk": mk, "h1": h1, "h2": h2, "answer": r6(m * mk * 10 * (h1 - h2)), "_b": b})
numeric("S35-16", "P4.15", 2, "{txt} Air resistance can be ignored. Take g = 10 N/kg. What is its kinetic energy just before it lands?", "J", v,
        "With no air resistance, the kinetic energy gained equals the gravitational potential energy lost: KE = m × g × h, where h is the height it falls (mass in kg).",
        ["conservation of energy", "gravitational potential energy", "kinetic energy"],
        wrong_from=["m*mk*10*h1", "m*mk*10*(h1+h2)", "0.5*m*mk*10*(h1-h2)", "m*mk*(h1-h2)", "m*10*(h1-h2)", "Math.sqrt(20*(h1-h2))", "m*mk*10*h2"])
_split_by("S35-16", notes=("falls to the ground, kg", "falls to the ground, mass in grams", "lands above the ground"), levels=(2, 2, 3))

v = []
for m, ms, h, hs in [(0.4, "0.40 kg", 5, "5.0 m"), (2, "2.0 kg", 1.8, "1.8 m"), (0.15, "0.15 kg", 0.8, "0.80 m"), (0.6, "0.60 kg", 3.2, "3.2 m"),
                     (1.5, "1.5 kg", 20, "20 m"), (0.25, "0.25 kg", 11.25, "11.25 m"), (3, "3.0 kg", 0.45, "0.45 m")]:
    v.append({"m": m, "ms": ms, "h": h, "hs": hs, "answer": r6((20 * h) ** 0.5)})
numeric("S35-17", "P4.15", 3, "A ball of mass {ms} is dropped from rest from a height of {hs}. Air resistance can be ignored. Take g = 10 N/kg. How fast is it moving just before it hits the ground?", "m/s", v,
        "GPE lost = KE gained: m × g × h = ½ × m × v². The mass cancels, so v² = 2 × g × h = 20h. Take the square root.",
        ["conservation of energy", "gravitational potential energy", "kinetic energy"],
        wrong_from=["Math.sqrt(10*h)", "20*h", "10*h", "Math.sqrt(2*m*10*h)", "m*10*h", "Math.sqrt(m*10*h)", "Math.sqrt(20*h/m)", "2*Math.sqrt(10*h)*m"],
        not_with=["S35-24"])

v = []
for m, ms, sp in [(0.2, "0.20 kg", 6), (0.5, "0.50 kg", 8), (0.15, "0.15 kg", 10), (0.06, "0.060 kg", 4), (0.4, "0.40 kg", 12), (0.25, "0.25 kg", 15), (1, "1.0 kg", 3)]:
    v.append({"m": m, "ms": ms, "v": sp, "answer": r6(sp * sp / 20)})
numeric("S35-18", "P4.15", 3, "A ball of mass {ms} is thrown straight up at {v} m/s. Air resistance can be ignored. Take g = 10 N/kg. How high does it rise above the point where it was thrown?", "m", v,
        "At the top the ball stops for an instant, so all its kinetic energy has become gravitational potential energy: ½ × m × v² = m × g × h. So h = v² ÷ 2g = v² ÷ 20.",
        ["conservation of energy", "kinetic energy", "gravitational potential energy"],
        wrong_from=["v**2/10", "v/20", "v/10", "0.5*m*v**2", "v**2/(20*m)", "0.5*m*v**2/m", "m*v**2/20", "v**2*20"])

v = []
for obj, m, ms, mk, h, hs, hk, sp, b in [
        ("box", 2, "2.0 kg", 1, 3, "3.0 m", 1, 7, 0), ("ball", 0.5, "0.50 kg", 1, 4, "4.0 m", 1, 8, 0), ("child", 30, "30 kg", 1, 2.5, "2.5 m", 1, 5, 0),
        ("trolley", 1.2, "1.2 kg", 1, 5, "5.0 m", 1, 9, 0), ("crate", 4, "4.0 kg", 1, 1.8, "1.8 m", 1, 5, 0), ("skier", 70, "70 kg", 1, 20, "20 m", 1, 15, 0),
        ("toy car", 200, "200 g", 0.001, 1.5, "1.5 m", 1, 5, 1), ("marble", 50, "50 g", 0.001, 2, "2.0 m", 1, 6, 1), ("block", 400, "400 g", 0.001, 0.9, "0.90 m", 1, 4, 1),
        ("ball", 120, "120 g", 0.001, 2.5, "2.5 m", 1, 6, 1), ("puck", 250, "250 g", 0.001, 1.6, "1.6 m", 1, 5, 1), ("toy", 80, "80 g", 0.001, 3.2, "3.2 m", 1, 7, 1),
        ("toy car", 200, "200 g", 0.001, 80, "80 cm", 0.01, 3, 2), ("block", 500, "500 g", 0.001, 45, "45 cm", 0.01, 2, 2), ("marble", 150, "150 g", 0.001, 60, "60 cm", 0.01, 3, 2),
        ("ball", 100, "100 g", 0.001, 90, "90 cm", 0.01, 4, 2), ("trolley", 300, "300 g", 0.001, 50, "50 cm", 0.01, 2.5, 2)]:
    v.append({"obj": obj, "m": m, "ms": ms, "mk": mk, "h": h, "hs": hs, "hk": hk, "v": sp,
              "answer": r6(m * mk * 10 * h * hk - 0.5 * m * mk * sp * sp), "_b": b})
numeric("S35-19", "P4.15", 3,
        "A {obj} of mass {ms} starts from rest at the top of a slope {hs} high and slides to the bottom. At the bottom its speed is {v} m/s. Take g = 10 N/kg. How much work is done against friction on the way down?",
        "J", v,
        "Conservation of energy: GPE lost = KE gained + work done against friction. So work against friction = m × g × h − ½ × m × v² (mass in kg, height in m).",
        ["conservation of energy", "work done", "friction"],
        wrong_from=["m*mk*10*h*hk+0.5*m*mk*v**2", "m*mk*10*h*hk", "0.5*m*mk*v**2", "m*10*h*hk-0.5*m*v**2", "m*mk*10*h*hk-m*mk*v**2", "m*mk*10*h*hk-0.5*m*mk*v",
                    "m*mk*10*h-0.5*m*mk*v**2", "0.5*m*mk*v**2-m*mk*10*h*hk"])
_split_by("S35-19", notes=("kilograms and metres", "mass in grams", "grams and centimetres"), levels=(3, 3, 3))

twotier("S35-20", "P4.15", 2, "A trolley starts from rest and rolls down a ramp. There is friction between the trolley and the ramp.",
        "Compare the kinetic energy it gains with the gravitational potential energy it loses.",
        [o("The KE gained is less than the GPE lost", True),
         o("The KE gained is equal to the GPE lost", why="That is only true with no friction. Here friction does work, so some of the GPE ends up in thermal stores."),
         o("The KE gained is more than the GPE lost", why="Energy can't be created. The KE can only come from the GPE, and friction takes some of that away.")],
        "Why?",
        [o("Friction transfers some energy to thermal stores.", True, sup="The KE gained is less than the GPE lost"),
         o("Energy is conserved, so all the GPE becomes KE.", why="Energy is conserved, but not all of it becomes KE: friction transfers some to thermal stores.", sup="The KE gained is equal to the GPE lost"),
         o("The ramp gives it extra energy as it rolls.", why="The ramp doesn't add energy. Its friction transfers some energy away from the trolley, to thermal stores.", sup="The KE gained is more than the GPE lost"),
         o("Friction pushes it along, adding energy to it.", why="Friction acts against the motion, so it transfers energy away from the trolley, not to it.", sup="The KE gained is more than the GPE lost")],
        "GPE lost = KE gained + work done against friction. Friction transfers some energy mechanically to the thermal stores of the trolley, ramp and surroundings, so the KE gained is less than the GPE lost.",
        ["conservation of energy", "kinetic energy", "gravitational potential energy", "work done"])

_S3 = ["Zero", "Its greatest value", "Half its greatest value"]
cols("S35-21", "P4.15", 2, "A ball is thrown straight up. Air resistance can be ignored. At its highest point, how much energy is in each of its stores? Choose one answer in each column.",
     [("Kinetic store",
       [o(_S3[0], True),
        o(_S3[1], why="The kinetic store is greatest when the ball is moving fastest, as it leaves the hand. At the top it stops for an instant."),
        o(_S3[2], why="The ball is half-way through its kinetic energy only half-way up. At the top it stops for an instant, so its KE is zero.")]),
      ("Gravitational store",
       [o(_S3[1], True),
        o(_S3[0], why="The ball is at its greatest height, so its gravitational store is at its greatest."),
        o(_S3[2], why="All the kinetic energy has gone into the gravitational store by the top, so that store is at its greatest.")])],
     "As the ball rises, energy is transferred from its kinetic store to its gravitational store. At the top it stops for an instant: the kinetic store is empty and the gravitational store is at its greatest.",
     ["conservation of energy", "kinetic energy", "gravitational potential energy"], not_with=["S35-18"])

typed("S35-22", "P4.15", 2,
      "A student drops a ball from a high window. She uses GPE lost = KE gained to predict its speed just before it lands. The speed she measures is lower than her prediction. Which force causes the difference?",
      "One or two words",
      ["air resistance", "drag", "air friction", "friction", "friction with the air", "air drag", "resistance from the air", "the air resistance", "drag force", "friction from the air",
       "air resistance (drag)", "drag (air resistance)", "air resistance or friction", "aerodynamic drag"],
      ["resistance", "gravity", "weight", "gravitational force", "upthrust", "tension", "normal force", "reaction force", "thermal", "heat", "sound", "energy lost", "air", "thrust", "mass"],
      ["Air resistance", "air resistence", "air resistanse", "airresistance", "Drag", "frictoin", "air resistance acting on the ball", "the drag force", "drag from the air"],
      ["gravity", "weight", "upthrust", "heat", "sound", "air", "the ball's weight", "no air resistance", "not air resistance", "tension"],
      "Air resistance (drag) does work against the ball as it falls, transferring some energy to thermal stores of the ball and air. So less of the GPE becomes KE, and the ball lands more slowly than predicted.",
      ["air resistance", "conservation of energy", "work done"],
      rw={"resistance": "Resistance from what? Say air resistance (drag).",
          "gravity": "Gravity makes the ball speed up. The force that holds it back, and makes it slower than predicted, is air resistance.",
          "weight": "Weight makes the ball speed up. The force that holds it back, and makes it slower than predicted, is air resistance.",
          "gravitational force": "Gravity makes the ball speed up. The force that holds it back is air resistance.",
          "upthrust": "Upthrust from air is tiny for a ball. The force that slows it noticeably is air resistance.",
          "tension": "Nothing pulls on the ball by a string. The force against its motion is air resistance.",
          "normal force": "That acts only when the ball touches a surface. The force against its motion as it falls is air resistance.",
          "reaction force": "That acts only when the ball touches a surface. The force against its motion as it falls is air resistance.",
          "thermal": "That is where the energy ends up, not a force. The force is air resistance.",
          "heat": "That is where the energy ends up, not a force. The force that does the work is air resistance.",
          "sound": "Sound isn't a force. The force that does work against the ball is air resistance.",
          "energy lost": "Say which force: air resistance does work against the ball, so not all the GPE becomes KE.",
          "air": "Say which force the air gives: air resistance.",
          "thrust": "Nothing drives the ball forwards. The force against its motion is air resistance.",
          "mass": "Mass isn't a force, and it cancels out anyway. The force against its motion is air resistance."},
      accept_if=[["air", "resistance"], ["drag"], ["friction"], ["air", "resistence"]],
      reject_words=["no", "not", "without", "gravity", "weight", "upthrust"])

spot("S35-23", "P4.15", 3,
     "A 0.20 kg ball rolls from rest down a slope 1.5 m high. Its speed at the bottom is 5.0 m/s. Take g = 10 N/kg. A student calculates the work done against friction.",
     ["GPE lost = 0.20 × 10 × 1.5", "= 3.0 J", "KE gained = 0.5 × 0.20 × 5.0²", "= 2.5 J", "Work against friction = 3.0 + 2.5", "= 5.5 J"], 4,
     [o("Work against friction = 3.0 − 2.5", True),
      o("Work against friction = 2.5 − 3.0", why="That gives a negative answer. The GPE lost (3.0 J) is shared between KE (2.5 J) and work against friction, so 3.0 − 2.5."),
      o("Work against friction = 3.0", why="Not all 3.0 J goes to friction: 2.5 J of it became kinetic energy. Take that away: 3.0 − 2.5."),
      o("Work against friction = 2.5", why="2.5 J is the KE gained. The work against friction is the rest of the GPE lost: 3.0 − 2.5.")],
     "GPE lost = KE gained + work against friction, so work against friction = 3.0 − 2.5 = 0.5 J. Adding the KE to the GPE instead of subtracting is a common exam mistake.",
     ["conservation of energy", "work done", "friction"], carried=[5])

twotier("S35-24", "P4.15", 3, "A 0.10 kg ball and a 1.0 kg ball are dropped from rest from the same height. Air resistance can be ignored.",
        "Which ball is moving faster just before it lands?",
        [o("Both have the same speed", True),
         o("The 1.0 kg ball is faster", why="It has 10 times the GPE, but it needs 10 times the KE to reach each speed, so the speeds come out the same."),
         o("The 0.10 kg ball is faster", why="It has less mass to speed up, but also 10 times less GPE to turn into KE, so the speeds are the same.")],
        "Why?",
        [o("m × g × h = ½ × m × v², so the mass cancels.", True, sup="Both have the same speed"),
         o("It loses more GPE, so it gains more speed.", why="It loses 10 times the GPE, but it needs 10 times the KE for each m/s. Its speed ends up the same.", sup="The 1.0 kg ball is faster"),
         o("Gravity pulls harder on it, so it speeds up more.", why="The pull is 10 times bigger, but there is 10 times the mass to speed up. Both reach the same speed.", sup="The 1.0 kg ball is faster"),
         o("A smaller mass is easier to speed up, so it gains more speed.", why="It is easier to speed up, but gravity pulls on it 10 times less, in the same ratio. Both reach the same speed.", sup="The 0.10 kg ball is faster")],
        "GPE lost = KE gained: m × g × h = ½ × m × v². Mass is on both sides, so it cancels: v² = 2 × g × h. With no air resistance, objects dropped from the same height land at the same speed.",
        ["conservation of energy", "kinetic energy", "gravitational potential energy"], not_with=["S35-17"])

# ---- S35 Spot the error practice ----
spot("S35-61", "P4.14", 2, "A car of mass 1.5 tonnes travels at 20 m/s. A student calculates its kinetic energy. (1 tonne = 1000 kg)",
     ["m = 150 kg", "KE = ½ × m × v²", "= 0.5 × 150 × 20²", "= 30 000 J"], 0,
     [o("m = 1500 kg", True),
      o("m = 15 000 kg", why="1 tonne is 1000 kg, so 1.5 tonnes is 1.5 × 1000 = 1500 kg."),
      o("m = 1.5 kg", why="A tonne is much bigger than a kilogram: multiply by 1000, giving 1500 kg."),
      o("m = 0.0015 kg", why="That divides by 1000. To change tonnes to kg, multiply by 1000: 1500 kg.")],
     "1 tonne = 1000 kg, so 1.5 tonnes = 1500 kg. KE = 0.5 × 1500 × 20² = 300 000 J. Not converting tonnes to kg loses marks in exams.",
     ["kinetic energy", "unit conversion"], carried=[2, 3], practice=True)

spot("S35-62", "P4.13", 2, "A 2.0 kg bag is lifted 85 cm onto a table. Take g = 10 N/kg. A student calculates the increase in its gravitational potential energy.",
     ["h = 0.85 m", "GPE = m × g × h", "= 2.0 × 10 × 85", "= 1700 J"], 2,
     [o("= 2.0 × 10 × 0.85", True),
      o("= 2.0 × 0.85", why="The height is right now, but g = 10 N/kg is still needed in the equation."),
      o("= 2.0 × 10 ÷ 0.85", why="GPE = m × g × h: multiply by the height, don't divide."),
      o("= 2.0 ÷ 10 × 0.85", why="GPE = m × g × h: multiply by g = 10 N/kg, don't divide.")],
     "The student converted 85 cm to 0.85 m in line 1 but then used 85. GPE = 2.0 × 10 × 0.85 = 17 J.",
     ["gravitational potential energy", "unit conversion"], carried=[3], practice=True)

spot("S35-63", "P4.15", 3, "A 0.20 kg ball is thrown straight up at 8.0 m/s. Air resistance can be ignored. Take g = 10 N/kg. A student calculates how high it rises.",
     ["KE = 0.5 × 0.20 × 8.0²", "= 6.4 J", "GPE gained = 6.4 J", "h = 6.4 ÷ 0.20", "= 32 m"], 3,
     [o("h = 6.4 ÷ (0.20 × 10)", True),
      o("h = 6.4 × 0.20 × 10", why="GPE = m × g × h, so h = GPE ÷ (m × g): divide, don't multiply."),
      o("h = 6.4 ÷ 10", why="Right to divide by g, but divide by the mass too: h = GPE ÷ (m × g)."),
      o("h = (0.20 × 10) ÷ 6.4", why="That is upside down. h = GPE ÷ (m × g), so 6.4 goes on top.")],
     "GPE = m × g × h, so h = GPE ÷ (m × g) = 6.4 ÷ (0.20 × 10) = 3.2 m. Lines 1 to 3 are right: at the top all the KE has become GPE.",
     ["conservation of energy", "gravitational potential energy"], carried=[4], practice=True)

spot("S35-64", "P4.15", 2, "A 50 g egg falls from rest from a height of 5.0 m. Air resistance can be ignored. Take g = 10 N/kg. A student calculates its kinetic energy just before it lands.",
     ["KE gained = GPE lost", "= 50 × 10 × 5.0", "= 2500 J"], 1,
     [o("= 0.050 × 10 × 5.0", True),
      o("= 0.50 × 10 × 5.0", why="That divides by 100. There are 1000 g in 1 kg, so 50 g = 0.050 kg."),
      o("= 0.050 × 5.0", why="Right mass in kg, but GPE = m × g × h needs g = 10 N/kg too."),
      o("= 0.50 × 5.0", why="Two slips: 50 g = 0.050 kg, and g = 10 N/kg must be in the equation.")],
     "Line 1 is right: with no air resistance, the KE gained equals the GPE lost. But the mass must be in kg: 50 g = 0.050 kg. KE = 0.050 × 10 × 5.0 = 2.5 J.",
     ["conservation of energy", "unit conversion"], carried=[2], practice=True)
