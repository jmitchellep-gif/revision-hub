# Forces and motion, physics-only stars S68 (Newton's third law, P1.29) and S69 (Moments, P1.30-P1.33).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t1/misconceptions.md).
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Diagrams cannot be drawn (apart from line graphs), so set-ups are described in words.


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
# S68 Newton's third law (P1.29)
# =====================================================================

mcq("S68-01", "P1.29", 1, "Which statement is Newton's third law?",
    [o("If body A exerts a force on body B, then body B exerts a force on body A that is equal and opposite.", True),
     o("If the forces on a body are equal and opposite, the body stays at rest or keeps moving at a steady velocity.",
       why="That describes balanced forces acting on one body. The third law is about two bodies pushing or pulling on each other."),
     o("For a body in balance, the clockwise moments equal the anticlockwise moments about a pivot.",
       why="That is the principle of moments, about turning effects. The third law is about the forces two bodies exert on each other."),
     o("When two bodies collide in an isolated system, their total momentum before equals their total momentum after.",
       why="That is conservation of momentum in an isolated system. The third law says the forces two bodies exert on each other are equal and opposite.")],
    "Newton's third law: if body A exerts a force on body B, then B exerts a force on A that is equal in size, opposite in direction and of the same type.",
    ["Newton's third law"], not_with=["S68-06", "S68-18", "S69-12"])

# ---- S68-02 size and direction of the partner force (contact forces, along a horizontal line) ----
v = []
for desc, A, B, F, opp, same in [
        ("A footballer's boot kicks a ball to the right with a force of 450 N.", "boot", "ball", 450, "To the left", "To the right"),
        ("A snooker cue pushes a ball to the left with a force of 25 N.", "cue", "ball", 25, "To the right", "To the left"),
        ("A moving car crashes into a parked van, pushing the van to the right with a force of 9000 N.", "car", "van", "9000", "To the left", "To the right"),
        ("A bat hits a cricket ball to the left with a force of 600 N.", "bat", "ball", 600, "To the right", "To the left"),
        ("A bulldozer pushes a pile of soil to the left with a force of 3500 N.", "bulldozer", "soil", 3500, "To the right", "To the left"),
        ("A hockey stick hits a puck to the right with a force of 120 N.", "stick", "puck", 120, "To the left", "To the right")]:
    v.append({"desc": desc, "A": A, "B": B, "F": F, "opp": opp, "same": same})
cols("S68-02", "P1.29", 1, "{desc} Choose one answer in each column.",
     [("Size of the force of the {B} on the {A}", [o("{F} N", True),
                                                    o("Less than {F} N", why="The two forces in a third-law pair are always equal in size, even when one body is much lighter than the other."),
                                                    o("More than {F} N", why="The two forces in a third-law pair are always equal in size. Neither body pushes harder than the other."),
                                                    o("0 N", why="Every force has a partner. The {B} pushes back on the {A}, with a force of the same size.")]),
      ("Direction of the force of the {B} on the {A}", [o("{opp}", True),
                                                         o("{same}", why="That is the direction of the {A}'s push on the {B}. Its partner acts in the opposite direction."),
                                                         o("Downwards", why="The pair of forces acts along the same line as the push, in opposite directions. Downwards is the direction of weight.")])],
     "By Newton's third law, the second body pushes back on the first with a force of the same size, in the opposite direction.",
     ["Newton's third law", "equal and opposite"], variants=v)

# ---- S68-03 gravitational pair: the object pulls the Earth (weight given / mass in kg / mass in g) ----
v = []
for b, thing, val in [(0, "apple", 1.5), (0, "skydiver", 720), (0, "cat", 45), (0, "bowling ball", 64), (0, "football", 4.2),
                      (1, "parachutist", 85), (1, "bag of sand", 25), (1, "rock", 3.6), (1, "suitcase", 18), (1, "melon", 2.4),
                      (2, "tennis ball", 58), (2, "pencil", 9), (2, "coin", 12), (2, "golf ball", 46), (2, "orange", 180)]:
    d = {"_b": b, "thing": thing}
    if b == 0:
        d.update(desc="The Earth pulls a falling %s downwards with a gravitational force (the %s's weight) of %s N." % (thing, thing, _nf(val)), W=val, answer=_r(val))
    elif b == 1:
        d.update(desc="%s %s of mass %s kg is falling towards the ground. g = 10 N/kg." % ("An" if thing[0] in "aeiou" else "A", thing, _nf(val)), m=val, answer=_r(val * 10))
    else:
        d.update(desc="%s %s of mass %s g is falling towards the ground. g = 10 N/kg." % ("An" if thing[0] in "aeiou" else "A", thing, _nf(val)), mg=val, answer=_r(val / 1000 * 10))
    v.append(d)
numeric("S68-03", "P1.29", 1, "{desc} What is the size of the gravitational force that the {thing} exerts on the Earth?", "N", v,
        "The Earth pulls the object down with its weight. By Newton's third law the object pulls the Earth up with a gravitational force of the same size.",
        ["Newton's third law", "weight"])
_split_by("S68-03", notes=("weight given", "mass in kg", "mass in g"), levels=(1, 2, 3))
_item("S68-03a")["tests"]["wrong_from"] = ["0", "W/10"]
_item("S68-03b")["tests"]["wrong_from"] = ["0", "m"]
_item("S68-03c")["tests"]["wrong_from"] = ["0", "mg*10", "mg/1000", "mg"]
_item("S68-03b")["feedback"] = _item("S68-03c")["feedback"] = (
    "Weight = m × g (mass in kg). The Earth pulls the object down with this weight. By Newton's third law the object pulls the Earth up with a gravitational force of the same size.")

# ---- S68-04 the third-law partner of an object's weight (the classic mistake: the support's push) ----
v = []
for desc, obj, sup, sv, cv, bt, ct in [
        ("A book rests on a table.", "book", "table", "pushes", "pushes", "a normal reaction force", "a contact force"),
        ("A lamp hangs at rest from a cable.", "lamp", "cable", "pulls", "pulls", "a tension force", "a tension force"),
        ("A boat floats at rest on a lake.", "boat", "water", "pushes", "pushes", "an upthrust force", "a contact force"),
        ("A box rests on the floor.", "box", "floor", "pushes", "pushes", "a normal reaction force", "a contact force")]:
    v.append({"desc": desc, "obj": obj, "sup": sup, "sv": sv, "cv": cv, "bt": bt, "ct": ct})
mcq("S68-04", "P1.29", 2,
    "{desc} The Earth pulls the {obj} downwards with a gravitational force (its weight). Which force forms a Newton's third-law pair with this weight?",
    [o("The {obj} pulls the Earth upwards with a gravitational force.", True),
     o("The {sup} {sv} the {obj} upwards with {bt}.",
       why="This force also acts on the {obj}, and it is a different type of force. A third-law pair acts on two different bodies and is the same type of force."),
     o("The {obj} {cv} the {sup} downwards with {ct}.",
       why="This is a contact force, not a gravitational one. It pairs with the {sup}'s upward force on the {obj}."),
     o("The Earth pulls the {sup} downwards with a gravitational force.",
       why="That is the weight of the {sup}, a different interaction. The partner of the {obj}'s weight must act on the Earth, from the {obj}.")],
    "The weight is the Earth pulling the object. Its third-law partner is the object pulling the Earth: the same size, the opposite direction (upwards) and the same type (gravitational).",
    ["Newton's third law", "weight"], variants=v, not_with=["S68-05", "S68-07", "S68-19"])

mcq("S68-05", "P1.29", 2,
    "A box rests on the floor. The floor pushes the box upwards with a normal reaction force of 200 N. Which force forms a Newton's third-law pair with this normal reaction?",
    [o("The box pushing down on the floor.", True),
     o("The Earth pulling down on the box.",
       why="That is the box's weight. It also acts on the box, and it is gravitational, not a contact force. A third-law pair acts on two different bodies."),
     o("The box pulling up on the Earth.",
       why="That is the partner of the box's weight, a gravitational force. The normal reaction is a contact force between the box and the floor."),
     o("The Earth pulling down on the floor.",
       why="That is the weight of the floor, between the Earth and the floor. The normal reaction is between the floor and the box.")],
    "The normal reaction is the floor pushing on the box. Its partner is the box pushing on the floor: 200 N, downwards, also a contact force.",
    ["Newton's third law", "normal reaction"], not_with=["S68-04", "S68-07", "S68-19"])

multi("S68-06", "P1.29", 1, "Which of these are true for the two forces in a Newton's third-law pair? Choose all that apply.",
      [o("They are equal in size.", True),
       o("They act in opposite directions.", True),
       o("They are the same type of force.", True),
       o("They act on two different bodies.", True),
       o("They cancel each other out.", why="Each force acts on a different body, so they don't balance each other on either body. Forces only balance when they act on the same body."),
       o("One acts a moment after the other.", why="The two forces act at the same time, for as long as the bodies interact."),
       o("They act only while the bodies move.", why="The law applies to bodies at rest too. A book on a table and the table push on each other all the time.")],
      "A third-law pair: equal in size, opposite in direction, the same type of force, acting on two different bodies at the same time.",
      ["Newton's third law", "equal and opposite"], not_with=["S68-01", "S68-18", "S68-07", "S68-14", "S68-16"])

multi("S68-07", "P1.29", 3,
      "A mug rests on a table. Its weight and the normal reaction from the table are equal in size and act in opposite directions, but they are not a Newton's third-law pair. Why not? Choose all that apply.",
      [o("Both forces act on the mug.", True),
       o("They are different types of force.", True),
       o("The mug is not moving, so the law does not apply.", why="Newton's third law applies whether or not bodies move. The mug and the table push on each other while it rests there."),
       o("The table pushes back only after the mug pushes.", why="Third-law forces act at the same time. The reason here is that both forces act on the mug, and one is gravitational while the other is a contact force."),
       o("The table is much heavier than the mug.", why="Mass doesn't decide whether forces are a pair. A third-law pair acts on two different bodies, and these both act on the mug.")],
      "Weight (gravitational, Earth on mug) and normal reaction (contact, table on mug) both act on the mug, so they are balanced forces, not a third-law pair. The weight pairs with the mug pulling the Earth; the normal reaction pairs with the mug pushing the table.",
      ["Newton's third law", "weight", "normal reaction"], not_with=["S68-04", "S68-05", "S68-06", "S68-18", "S68-19"])

twotier("S68-08", "P1.29", 2,
        "A girl leans against a wall and pushes it with a force of 120 N. Neither the girl nor the wall moves.",
        "What is the size of the force that the wall exerts on the girl?",
        [o("120 N", True),
         o("0 N", why="The wall does push back, even though it doesn't move. It pushes on the girl with an equal and opposite force."),
         o("Less than 120 N", why="The two forces in a third-law pair are always equal in size."),
         o("More than 120 N", why="The two forces in a third-law pair are always equal in size, whatever the masses.")],
        "Why?",
        [o("By Newton's third law, the two forces are equal in size.", True, sup="120 N"),
         o("The wall does not move, so it cannot push on anything.", why="Bodies at rest still exert forces. The wall pushes back on the girl all the time she leans on it.", sup="0 N"),
         o("Her push and the wall's push balance, so neither of them moves.", why="The two pushes act on different bodies, so they can't balance each other. The wall pushes back with 120 N because of Newton's third law, moving or not.", sup="120 N"),
         o("The wall is much heavier than the girl, so it pushes back harder.", why="Mass doesn't change the size of a third-law pair. The two forces are always equal.", sup="More than 120 N")],
        "Newton's third law applies to bodies at rest too: the wall pushes the girl with 120 N, in the opposite direction to her push.",
        ["Newton's third law", "equal and opposite"], not_with=["S68-61"])

twotier("S68-09", "P1.29", 3,
        "A moving lorry hits a fly. The fly is squashed but the lorry's windscreen is not damaged.",
        "Compare the force of the lorry on the fly with the force of the fly on the lorry.",
        [o("The forces are equal in size", True),
         o("The force on the fly is larger", why="The forces are a third-law pair, so they are equal in size. The fly's smaller mass gives it a much larger acceleration, and its body is much less able to withstand the impact."),
         o("The force on the lorry is larger", why="The forces are a third-law pair, so they are equal in size."),
         o("The fly exerts no force on the lorry", why="Every force has a partner: the fly pushes on the lorry just as hard as the lorry pushes on the fly. It has little effect because the lorry's mass is so large.")],
        "Why?",
        [o("They are a third-law pair, so they are equal in size.", True, sup="The forces are equal in size"),
         o("They are a third-law pair, but the lorry's mass makes its force larger.", why="Mass doesn't change the size of a third-law pair. The same force has very different effects on bodies of very different mass.", sup="The force on the fly is larger"),
         o("The fly is far too light to push back on a lorry.", why="However light it is, the fly pushes back with a force equal to the lorry's push on it. Its small mass gives it a much larger acceleration.", sup="The fly exerts no force on the lorry"),
         o("The fly is squashed, so the larger force acts on it.", why="Damage depends on how strong the body is and on its tiny mass, not on a larger force.", sup="The force on the fly is larger"),
         o("The fly slows the lorry, so the fly pushes harder.", why="The two forces are equal. The fly hardly changes the lorry's motion because the lorry's mass is so large.", sup="The force on the lorry is larger")],
        "The forces are equal and opposite (third law). Their effects differ because F = m × a: the same force gives the tiny fly a huge acceleration and the lorry a tiny one.",
        ["Newton's third law", "equal and opposite"])

# ---- S68-10 third law + F = ma: the acceleration of the body that did the pushing ----
v = []
for desc, F, mA, mB, who in [
        ("Two ice skaters stand facing each other. Skater A, of mass 50 kg, pushes skater B, of mass 75 kg, with a force of 150 N.", 150, 50, 75, "skater A"),
        ("An astronaut of mass 80 kg floats in space next to a satellite of mass 400 kg. She pushes the satellite with a force of 120 N.", 120, 80, 400, "the astronaut"),
        ("Two ice skaters stand facing each other. Skater A, of mass 64 kg, pushes skater B, of mass 40 kg, with a force of 96 N.", 96, 64, 40, "skater A"),
        ("Trolley A, of mass 2.0 kg, pushes trolley B, of mass 0.50 kg, with a force of 6.0 N.", 6, 2, 0.5, "trolley A"),
        ("An astronaut of mass 90 kg floats in space next to a toolbox of mass 30 kg. He pushes the toolbox with a force of 45 N.", 45, 90, 30, "the astronaut"),
        ("A student of mass 60 kg stands on a skateboard of negligible mass and pushes a 15 kg crate (also on wheels) with a force of 75 N.", 75, 60, 15, "the student")]:
    v.append({"desc": desc, "F": F, "mA": mA, "mB": mB, "who": who, "answer": _r(F / mA)})
numeric("S68-10", "P1.29", 3, "{desc} Ignore friction. What is the size of the acceleration of {who}?", "m/s²", v,
        "By Newton's third law, the body that was pushed pushes back on the pusher with an equal force. Then F = m × a, using the pusher's own mass: put the numbers in, then divide the force by the mass.",
        ["Newton's third law", "acceleration"], wrong_from=["F/mB", "F/(mA+mB)", "0", "2*F/mA"])

# ---- S68-11 what moves a swimmer, rocket, walker: the force ON it (2 x 2 grid: who pushes whom x direction) ----
v = []
for desc, ag, th, d1, d2 in [
        ("A rocket's engine pushes hot exhaust gas downwards.", "rocket", "exhaust gas", "downwards", "upwards"),
        ("A swimmer pushes water backwards with her hands.", "swimmer", "water", "backwards", "forwards"),
        ("When a person walks, each foot pushes the ground backwards.", "person", "ground", "backwards", "forwards"),
        ("A swimming duck pushes the water backwards with its feet.", "duck", "water", "backwards", "forwards"),
        ("A jet engine pushes air backwards out of its exhaust.", "aircraft", "air", "backwards", "forwards")]:
    v.append({"desc": desc, "ag": ag, "th": th, "d1": d1, "d2": d2})
mcq("S68-11", "P1.29", 2, "{desc} Which force makes the {ag} move?",
    [o("The {th} pushes the {ag} {d2}.", True),
     o("The {ag} pushes the {th} {d2}.", why="A force on the {th} can't move the {ag}. And the {ag} pushes the {th} {d1}, not {d2}."),
     o("The {th} pushes the {ag} {d1}.", why="The {th}'s force on the {ag} acts opposite to the {ag}'s push, so it acts {d2}, not {d1}."),
     o("The {ag} pushes the {th} {d1}.", why="That force acts on the {th}, not on the {ag}. Its third-law partner, the {th} pushing back, is what moves the {ag}.")],
    "Only a force on a body can change that body's motion. The body pushes on its surroundings, and by Newton's third law the surroundings push back on it, equally and in the opposite direction.",
    ["Newton's third law"], variants=v)

typed("S68-12", "P1.29", 1,
      "The spinning blades of a hovering helicopter push air downwards. In which direction does the air push on the blades?", "One word or a short phrase",
      ["up", "upwards", "upward", "vertically upwards", "vertically up", "straight up", "upwards direction", "up the way", "it pushes up", "it pushes upwards",
       "the air pushes the blades upwards", "up not down", "upwards not downwards", "upwards, opposite to the blades' push", "upwards (opposite direction)", "towards the sky, upwards",
       "the air pushes the blades up not down", "the air pushes the blades upwards not downwards", "the air pushes them up not down", "pushes them up not down",
       "pushes the blades up not down", "pushes up not down", "it pushes up not down", "it pushes upwards not downwards", "upwards not down", "up not downwards",
       "up, not down like the blades push", "upwards, the opposite way to the blades"],
      ["down", "downwards", "downward", "vertically downwards", "above", "north", "same direction", "the same direction", "opposite", "the opposite direction",
       "sideways", "south", "below", "no direction", "it doesnt push"],
      ["Up", "upwards", "UPWARDS", "upwrds", "vertically upward", "it pushes them upwards", "upwards because of Newton's third law", "straight upwards",
       "upwards, equal and opposite", "up wards", "the air pushes the blades up not down", "pushes them up not down", "upwards, not downwards", "it pushes up, not down"],
      ["down", "downwards", "above", "north", "opposite", "the same direction", "upwards and downwards", "not upwards", "below", "it doesn't push up"],
      "The blades push the air down, so by Newton's third law the air pushes the blades up. This upward force holds the helicopter up.",
      ["Newton's third law", "direction"],
      rw={"down": "Downwards is the direction of the blades' push on the air. The air's push on the blades is the opposite way.",
          "downwards": "Downwards is the direction of the blades' push on the air. The air's push on the blades is the opposite way.",
          "downward": "Downwards is the direction of the blades' push on the air. The air's push on the blades is the opposite way.",
          "vertically downwards": "That is the direction of the blades' push on the air. The air's push on the blades is the opposite way.",
          "above": "'Above' is a position, not a direction. Give the direction with up, down, left or right: upwards.",
          "below": "'Below' is a position, not a direction, and it is the wrong way. The air pushes the blades upwards.",
          "north": "North and south are compass directions on the ground. Give the direction as up, down, left or right: upwards.",
          "south": "North and south are compass directions on the ground. Give the direction as up, down, left or right: upwards.",
          "same direction": "Third-law forces act in opposite directions, so the air pushes the blades upwards.",
          "the same direction": "Third-law forces act in opposite directions, so the air pushes the blades upwards.",
          "opposite": "Opposite to what? Name the direction: upwards.",
          "the opposite direction": "Right idea, but name the direction: upwards.",
          "sideways": "Third-law forces act along the same line, in opposite directions. The blades push down, so the air pushes up.",
          "no direction": "The air does push on the blades: upwards, opposite to the blades' push on the air.",
          "it doesnt push": "Every force has a partner: the air pushes the blades upwards."},
      accept_if=[["up"], ["upwards"], ["upward"]],
      reject_words=["down", "downwards", "downward", "not", "doesnt", "dont", "isnt", "sideways"], not_with=["S68-22"], model="upwards")

typed("S68-13", "P1.29", 2,
      "A magnet held just above a steel paper clip pulls the clip upwards. By Newton's third law, the clip pulls down on the magnet. What type of force is the clip's pull on the magnet?",
      "One or two words",
      ["magnetic", "magnetic force", "a magnetic force", "magnetic attraction", "magnetic pull", "an attractive magnetic force", "attractive magnetic force",
       "magnetism", "magnetic attractive force", "magnetic force of attraction", "magnetic not gravity", "magnetic not gravitational",
       "electromagnetic", "electromagnetic force", "an electromagnetic force"],
      ["gravitational", "gravity", "gravitational force", "weight", "contact", "contact force", "normal reaction", "reaction", "none", "no force", "nothing",
       "repulsion", "repulsive", "friction", "tension", "electrostatic", "air resistance", "upthrust", "attraction", "attractive force", "pull",
       "non-contact force", "non contact", "non-contact", "a non-contact force", "magnetic field", "a magnetic field"],
      ["Magnetic", "magnetic force", "magnetic attraction", "magnatic", "magnetic forces", "magnetic (attraction)", "a magnetic pull towards the clip",
       "magnetism", "magnetic, pulling the magnet down", "electromagnetic"],
      ["magnetic repulsion", "repulsive magnetic force", "gravity", "weight", "no force", "none", "contact force", "repulsion", "attraction", "not magnetic", "electrostatic", "a pull",
       "non-contact force", "non contact", "magnetic field"],
      "The magnet pulls the paper clip with a magnetic force. By Newton's third law the clip pulls the magnet with a force of the same type (magnetic), equal in size and opposite in direction.",
      ["Newton's third law", "magnetic force"],
      rw={"gravitational": "The clip's weight is gravitational, but that is the Earth pulling the clip. The force between clip and magnet is magnetic.",
          "gravity": "Gravity is the Earth pulling the clip. The force between clip and magnet is magnetic, the same type as the magnet's pull.",
          "gravitational force": "The force between the clip and the magnet is magnetic, the same type as the magnet's pull on the clip.",
          "weight": "Weight is the Earth pulling the clip. The clip pulls the magnet with a magnetic force.",
          "contact": "The clip is not touching the magnet. A third-law pair is the same type as the magnet's pull: magnetic.",
          "contact force": "The clip is not touching the magnet. A third-law pair is the same type as the magnet's pull: magnetic.",
          "normal reaction": "That needs touching surfaces. The clip and magnet aren't touching; the clip's pull is magnetic.",
          "reaction": "Which type? A third-law partner is the same type as the magnet's pull: magnetic.",
          "none": "Every force has a partner. The clip pulls the magnet with a magnetic force.",
          "no force": "Every force has a partner. The clip pulls the magnet with a magnetic force.",
          "nothing": "Every force has a partner. The clip pulls the magnet with a magnetic force.",
          "repulsion": "The magnet attracts the clip, so the clip attracts the magnet: a magnetic force.",
          "repulsive": "The magnet attracts the clip, so the clip attracts the magnet: a magnetic force.",
          "friction": "Friction acts between touching surfaces. The clip isn't touching the magnet; it pulls the magnet with a magnetic force.",
          "tension": "Tension is a pull in a string or cable. The clip pulls the magnet with a magnetic force.",
          "electrostatic": "Electrostatic forces are between charges. A magnet and steel attract with a magnetic force.",
          "air resistance": "Air resistance acts on the clip as it moves. The force on the magnet from the clip is magnetic.",
          "upthrust": "Upthrust comes from a fluid. The force on the magnet from the clip is magnetic.",
          "attraction": "It is attractive, but which type of force? The same type as the magnet's pull: magnetic.",
          "attractive force": "It is attractive, but which type of force? The same type as the magnet's pull: magnetic.",
          "pull": "Which type of pull? The same type as the magnet's pull on the clip: magnetic.",
          "non-contact force": "True, but which non-contact force? Name the type: magnetic.",
          "non contact": "True, but which non-contact force? Name the type: magnetic.",
          "non-contact": "True, but which non-contact force? Name the type: magnetic.",
          "a non-contact force": "True, but which non-contact force? Name the type: magnetic.",
          "magnetic field": "A field isn't a force. Say magnetic force.",
          "a magnetic field": "A field isn't a force. Say magnetic force."},
      accept_if=[["magnetic"], ["magnetism"]], reject_words=["repulsion", "repulsive", "not", "gravitational", "gravity", "no", "isnt", "electrostatic"], model="magnetic force")

multi("S68-14", "P1.29", 2, "Which of these are Newton's third-law pairs? Choose all that apply.",
      [o("A car's tyres push the road backwards; the road pushes the tyres forwards.", True),
       o("The Sun pulls the Earth towards it; the Earth pulls the Sun towards it.", True),
       o("A car's driving force acts forwards; air resistance on the car acts backwards.",
         why="Both forces act on the car, and they are different types. A third-law pair acts on two different bodies."),
       o("A parachutist's weight acts downwards; air resistance on her acts upwards.",
         why="Both forces act on the parachutist, and they are different types (gravitational and air resistance)."),
       o("A floating boat's weight acts downwards; the upthrust on the boat acts upwards.",
         why="Both forces act on the boat. They balance, but a third-law pair acts on two different bodies.")],
      "A third-law pair is two forces between the same two bodies: A on B and B on A. Forces that both act on one body are never a pair, even when they balance.",
      ["Newton's third law"], not_with=["S68-11"])

twotier("S68-15", "P1.29", 3,
        "A horse pulls a cart forwards along a road. By Newton's third law, the cart pulls back on the horse with a force of the same size.",
        "Can the horse and cart speed up?",
        [o("Yes", True),
         o("No", why="The horse's pull and the cart's pull act on different bodies, so they don't cancel. The cart speeds up if the horse's pull is bigger than the friction on the cart."),
         o("Only if the horse's pull is bigger than the cart's pull", why="That can never happen: the third-law pair is always equal. The cart speeds up when the forces on the cart are unbalanced.")],
        "Why?",
        [o("The two equal forces act on different bodies, so they don't balance.", True, sup="Yes"),
         o("The horse's pull is a little bigger than the cart's pull back.", why="The third-law pair is always exactly equal. Each body's motion depends on the forces acting on that body.", sup="Yes"),
         o("The two equal and opposite forces give a resultant force of zero.", why="Forces only add to a resultant when they act on the same body. These act on different bodies.", sup="No"),
         o("The cart's pull back holds the horse still, so neither can move.", why="The horse also pushes on the ground, and the ground pushes it forwards. Its motion depends on all the forces on the horse.", sup="No")],
        "The pulls between the horse and cart are equal and opposite, but they act on different bodies. The road pushes the horse forwards, and the cart speeds up when the horse's pull on it is bigger than the friction on the cart.",
        ["Newton's third law", "resultant force"], not_with=["S68-18"])

mcq("S68-16", "P1.29", 1, "A footballer kicks a ball. When does the ball push back on her foot?",
    [o("At the same time as her foot pushes it.", True),
     o("A moment after her foot starts pushing it.", why="The two forces of a third-law pair start and stop together. There is no delay: the ball pushes back from the instant her foot touches it."),
     o("At the moment the ball leaves her foot.", why="Once the ball has left her foot they no longer touch, so neither pushes the other. The ball pushes back while they are in contact."),
     o("When the ball comes to a stop later on.", why="By then the ball is nowhere near her foot. The ball pushes on the foot only while they touch, at the same time as the foot pushes it.")],
    "The two forces of a third-law pair act at the same time: while the foot pushes the ball, the ball pushes back on the foot with an equal and opposite force.",
    ["Newton's third law"])

mcq("S68-17", "P1.29", 3,
    "An apple falls from a tree. As it falls, it pulls the Earth upwards with a gravitational force. Why don't we notice the Earth moving towards the apple?",
    [o("The Earth's mass is huge, so its acceleration is tiny.", True),
     o("The apple's pull is much smaller than the apple's weight.", why="The apple's pull on the Earth and its weight are a third-law pair, so they are equal in size."),
     o("The two forces cancel, so the Earth has no resultant force.", why="The two forces act on different bodies (one on the apple, one on the Earth), so they can't cancel."),
     o("The Sun's gravity holds the Earth in place, so it can't move.", why="The Sun's pull keeps the Earth in orbit; it doesn't stop other forces accelerating the Earth. The apple's pull does accelerate it, by a tiny amount.")],
    "The apple pulls the Earth with a force equal to its weight. F = m × a, and the Earth's mass is so huge that this force gives it a far too small acceleration to notice.",
    ["Newton's third law", "acceleration"], not_with=["S68-03"])

typed("S68-18", "P1.29", 1,
      "Complete Newton's third law. If body A exerts a force on body B, then body B exerts a force on body A that is ...", "A few words",
      ["identical in magnitude but opposite in direction", "identical in size but opposite in direction", "equal and opposite", "equal and in the opposite direction", "equal in size and opposite in direction", "the same size and in the opposite direction",
       "equal and opposite and of the same type", "equal but opposite", "equal in magnitude and opposite in direction", "same size opposite direction",
       "same size but opposite direction", "equal and opposite force", "an equal and opposite force", "equal in size but in the opposite direction",
       "the same size but opposite", "equal and opposite in direction"],
      ["equal in direction and opposite in magnitude", "equal in direction and opposite in size", "equal", "opposite", "the same", "same", "the same force", "same force", "equal in size", "opposite in direction", "in the opposite direction",
       "a reaction", "reaction", "bigger", "smaller", "balanced", "equal and in the same direction", "the same size and direction", "zero"],
      ["equal and opposite", "Equal and opposite.", "equal + opposite", "equal & opposite", "equal and oposite", "the same size but in the opposite direction",
       "equal in size, opposite in direction", "same magnitude, opposite direction", "equal in magnitude but opposite in direction",
       "equal and opposite, the same type of force", "an equal force in the opposite direction", "equal size and opposite direction",
       "same size and opposite way", "equal and acts the opposite way", "equal but in the other direction", "equal in size but in the other direction",
       "same size, reverse direction", "the same size but the other way", "equal in size, reversed in direction"],
      ["equal", "opposite", "the same", "the same force", "equal and the same direction", "smaller", "bigger", "balanced", "a reaction",
       "not equal but opposite", "opposite but not equal", "equal in size", "half the size and opposite", "in the other direction", "smaller and in the other direction"],
      "Newton's third law: the forces are equal in size and opposite in direction (and the same type of force, acting on different bodies).",
      ["Newton's third law", "equal and opposite"],
      rw={"equal": "Equal in size, yes. Say the direction too: equal and opposite.",
          "equal in size": "Equal in size, yes. Say the direction too: equal and opposite.",
          "opposite": "Opposite in direction, yes. Say the size too: equal and opposite.",
          "opposite in direction": "Opposite in direction, yes. Say the size too: equal and opposite.",
          "in the opposite direction": "Opposite in direction, yes. Say the size too: equal and opposite.",
          "the same": "The same what? The forces are equal in size and opposite in direction.",
          "same": "The same what? The forces are equal in size and opposite in direction.",
          "the same force": "Not the same force: a second force, equal in size and opposite in direction.",
          "same force": "Not the same force: a second force, equal in size and opposite in direction.",
          "a reaction": "Describe it: equal in size and opposite in direction.",
          "reaction": "Describe it: equal in size and opposite in direction.",
          "bigger": "The two forces are always equal in size, and opposite in direction.",
          "smaller": "The two forces are always equal in size, and opposite in direction.",
          "balanced": "Balanced forces act on one body. A third-law pair acts on two bodies: equal and opposite.",
          "equal and in the same direction": "Equal in size, yes, but in the opposite direction.",
          "the same size and direction": "The same size, yes, but in the opposite direction.",
          "zero": "Body B does push or pull back on A: with a force that is equal and opposite."},
      accept_if=[["equal", "opposite"], ["same", "size", "opposite"], ["same", "magnitude", "opposite"], ["same", "strength", "opposite"],
                 ["equal", "other", "direction"], ["same", "size", "other", "direction"], ["equal", "other", "way"], ["same", "size", "other", "way"],
                 ["equal", "reverse"], ["same", "size", "reverse"], ["equal", "reversed"], ["same", "size", "reversed"]],
      reject_words=["not", "smaller", "bigger", "larger", "greater", "less", "more", "half", "double", "twice", "isnt", "arent"],
      not_with=["S68-01", "S68-06", "S68-07", "S68-08", "S68-09", "S68-15"], model="equal and opposite")

spot("S68-19", "P1.29", 2, "A book of weight 15 N rests on a table. A student describes the forces.",
     ["The Earth pulls the book downwards with a force of 15 N.",
      "The table pushes the book upwards with a force of 15 N.",
      "These forces balance, so the book stays at rest.",
      "The third-law partner of the book's weight is the contact force of the table on the book."], 3,
     [o("The third-law partner of the book's weight is the gravitational pull of the book on the Earth.", True),
      o("The third-law partner of the book's weight is the contact force of the book on the table.",
        why="That pairs with the table's push on the book: both are contact forces. The weight is gravitational, so its partner is gravitational too."),
      o("The third-law partner of the book's weight is the gravitational pull of the Earth on the table.",
        why="That is the table's weight, between the Earth and the table. The partner of the book's weight is between the book and the Earth."),
      o("The third-law partner of the book's weight is the contact force of the table on the floor.",
        why="That is a push between the table and the floor. The partner of the book's weight is the book pulling on the Earth, a gravitational force.")],
     "The weight (Earth pulls book) and the table's push both act on the book: they are balanced forces, not a pair. The weight's partner is the book pulling the Earth upwards with a gravitational force of 15 N.",
     ["Newton's third law", "weight", "normal reaction"], not_with=["S68-04", "S68-05", "S68-07"])

# ---- S68-20 two magnets of different mass repel: size, direction, which accelerates more ----
v = []
for F, mX, mY in [(3, 0.2, 0.1), (4, 0.4, 0.1), (1.2, 0.3, 0.15), (0.8, 0.5, 0.25)]:
    v.append({"F": _nf(F), "mX": _nf(mX), "mY": _nf(mY), "F2": _nf(_r(F * mX / mY)), "Fh": _nf(_r(F * mY / mX))})
cols("S68-20", "P1.29", 3,
     "Two magnets lie on a smooth, flat table and repel each other. Magnet X has a mass of {mX} kg and magnet Y has a mass of {mY} kg. The force of X on Y is {F} N to the right. Choose one answer in each column.",
     [("Size of the force of Y on X", [o("{F} N", True),
                                       o("{F2} N", why="Mass doesn't change the size of a third-law pair. X has more mass, but the forces are still equal."),
                                       o("{Fh} N", why="Mass doesn't change the size of a third-law pair. The forces are equal, whatever the masses.")]),
      ("Direction of the force of Y on X", [o("To the left", True),
                                            o("To the right", why="That is the direction of the force on Y. The force on X is opposite: the magnets push each other apart."),
                                            o("Upwards", why="The two forces act along the line joining the magnets, in opposite directions.")]),
      ("Magnet with the larger acceleration", [o("Y", True),
                                               o("X", why="Equal forces, but F = m × a: X has more mass, so it has the smaller acceleration."),
                                               o("Neither: they are equal", why="The forces are equal, but the masses aren't. F = m × a, so the lighter magnet, Y, accelerates more.")])],
     "The forces are a third-law pair: equal in size, opposite in direction. F = m × a, so the magnet with less mass (Y) has the larger acceleration.",
     ["Newton's third law", "acceleration"], variants=v, not_with=["S68-09"])

spot("S68-21", "P1.29", 3,
     "Skater P, of mass 40 kg, pushes skater Q, of mass 80 kg, with a force of 120 N. Ignore friction. A student calculates P's acceleration.",
     ["By Newton's third law, Q pushes P with a force of 120 N.", "F = m × a", "120 = 80 × a", "a = 120 ÷ 80", "a = 1.5 m/s²"], 2,
     [o("120 = 40 × a", True),
      o("120 = 120 × a", why="That uses the two skaters' total mass. The force of 120 N acts on P alone, so use P's mass, 40 kg."),
      o("240 = 40 × a", why="Only one force, 120 N, acts on P. The other force of the pair acts on Q."),
      o("240 = 120 × a", why="Only one force, 120 N, acts on P, and it accelerates P alone: use P's mass, 40 kg.")],
     "The force on P is 120 N (third law). Use P's own mass.\n120 = 40 × a\na = 120 ÷ 40\na = 3.0 m/s²",
     ["Newton's third law", "acceleration"], carried=[3, 4], not_with=["S68-10"])

# ---- S68 Spot the error practice set ----
spot("S68-61", "P1.29", 2, "A crate of weight 300 N rests on the floor. A student explains the forces between the crate and the floor.",
     ["The crate pushes down on the floor with a force of 300 N.", "The floor does not move.",
      "So the floor cannot push back on the crate.", "So Newton's third law does not apply here."], 2,
     [o("But the floor pushes up on the crate with a force of 300 N.", True),
      o("But the floor pushes up on the crate with a force smaller than 300 N.", why="A floor that doesn't move still pushes back fully. The two forces of a third-law pair are equal in size: 300 N."),
      o("But the floor pushes down on the crate with a force of 300 N.", why="The partner force acts in the opposite direction to the crate's downward push: upwards."),
      o("But the floor pushes down on the crate with a force smaller than 300 N.", why="The partner force is equal in size (300 N) and opposite in direction (upwards).")],
     "Newton's third law applies whether or not bodies move. The crate pushes down on the floor with 300 N, so the floor pushes up on the crate with 300 N.",
     ["Newton's third law"], carried=[3], practice=True, not_with=["S68-08"])

spot("S68-62", "P1.29", 1, "A ball hits a wall. A student describes the force of the wall on the ball.",
     ["The ball pushes the wall to the right with a force of 40 N.", "By Newton's third law, the wall pushes back on the ball.",
      "So the wall pushes the ball to the right with a force of 40 N.", "The wall's push acts at the same time as the ball's push."], 2,
     [o("So the wall pushes the ball to the left with a force of 40 N.", True),
      o("So the wall pushes the ball to the left with a force of 80 N.", why="Left is right, but the wall doesn't need a bigger force to send the ball back. Third-law forces are equal in size: 40 N."),
      o("So the wall pushes the ball to the right with a force of 80 N.", why="Third-law forces are equal in size (40 N) and opposite in direction (to the left)."),
      o("So the wall pushes the ball downwards with a force of 40 N.", why="40 N is right, but third-law forces act along the same line, in opposite directions: to the left.")],
     "Third-law forces are equal in size and opposite in direction. The ball pushes the wall to the right, so the wall pushes the ball to the left with 40 N.",
     ["Newton's third law", "direction"], practice=True, not_with=["S68-16", "S68-25"])

spot("S68-63", "P1.29", 3,
     "In space, an astronaut of mass 75 kg pushes a satellite of mass 300 kg. While she pushes, the satellite accelerates at 0.20 m/s². A student calculates the astronaut's acceleration.",
     ["F = m × a", "Force on the astronaut = 75 × 0.20", "= 15 N", "15 = 75 × a", "a = 15 ÷ 75", "a = 0.20 m/s²"], 1,
     [o("Force on the astronaut = 300 × 0.20", True),
      o("Force on the astronaut = 375 × 0.20", why="375 kg is both masses together, but only the satellite accelerates at 0.20 m/s². The force on it is 300 × 0.20 = 60 N, and by Newton's third law the astronaut feels the same 60 N."),
      o("Force on the astronaut = 300 ÷ 0.20", why="Force is mass × acceleration: multiply, don't divide. The force on the satellite is 300 × 0.20 = 60 N, and the astronaut feels the same."),
      o("Force on the astronaut = 375 ÷ 0.20", why="Two slips: force is mass × acceleration, and use only the satellite's mass. The force on the satellite is 300 × 0.20 = 60 N, and the astronaut feels the same.")],
     "The two bodies don't have the same acceleration. By Newton's third law, the satellite pushes the astronaut with the same force as she pushes it.\nForce on the satellite = 300 × 0.20\n= 60 N\n60 = 75 × a\na = 60 ÷ 75\na = 0.80 m/s²",
     ["Newton's third law", "acceleration"], carried=[2, 3, 4, 5], practice=True, not_with=["S68-10", "S68-21"])

spot("S68-64", "P1.29", 2, "A girl of mass 50 kg is falling towards the Earth. Ignore air resistance. On Earth, g = 10 N/kg. A student describes the gravitational forces.",
     ["The Earth pulls the girl downwards with a force of 500 N.", "By Newton's third law, she pulls the Earth upwards with a force of 50 N.",
      "The Earth's mass is huge, so this force gives the Earth a tiny acceleration."], 1,
     [o("By Newton's third law, she pulls the Earth upwards with a force of 500 N.", True),
      o("By Newton's third law, she pulls the Earth downwards with a force of 500 N.", why="500 N is right, but the partner acts in the opposite direction to her weight: upwards."),
      o("By Newton's third law, she pulls the Earth upwards with a force of 5 N.", why="That is 50 ÷ 10. The partner is the same size as her weight, 50 × 10 = 500 N."),
      o("By Newton's third law, she pulls the Earth downwards with a force of 5 N.", why="Her weight is 50 × 10 = 500 N (not 50 ÷ 10), and the partner acts opposite to her weight: upwards.")],
     "Her weight is 50 × 10 = 500 N. Its third-law partner is her pull on the Earth: 500 N upwards.",
     ["Newton's third law", "weight"], practice=True, not_with=["S68-17", "S68-03"])


# =====================================================================
# S69 Moments (P1.30 moment = F × d; P1.31 centre of gravity; P1.32 principle of moments; P1.33 beam on two supports)
# =====================================================================

# ---- S69-01 moment = force × perpendicular distance (metres / cm / mass given) ----
v = []
for b, desc, fn, piv, F, d, extra in [
        (0, "A mechanic pushes on a spanner with a force of 40 N, at right angles to the handle, 0.25 m from the nut.", "the mechanic's force", "nut", 40, 0.25, None),
        (0, "A girl pushes a door at right angles with a force of 15 N, 0.80 m from the hinges.", "her force", "hinges", 15, 0.8, None),
        (0, "A child of weight 350 N sits on a level seesaw, 1.5 m from the pivot.", "the child's weight", "pivot", 350, 1.5, None),
        (0, "A worker pushes down on the end of a crowbar with a force of 120 N, at right angles, 0.75 m from the pivot.", "the worker's force", "pivot", 120, 0.75, None),
        (0, "A girl pushes a revolving door at right angles with a force of 80 N, 1.2 m from its central axle.", "her force", "axle", 80, 1.2, None),
        (0, "A boy pushes a gate at right angles with a force of 30 N, 1.4 m from its hinges.", "his force", "hinges", 30, 1.4, None),
        (1, "A mechanic pushes on a spanner with a force of 30 N, at right angles to the handle, 22 cm from the nut.", "the mechanic's force", "nut", 30, 0.22, 22),
        (1, "A girl pushes a door at right angles with a force of 12 N, 75 cm from the hinges.", "her force", "hinges", 12, 0.75, 75),
        (1, "A cook pushes on a bottle opener with a force of 25 N, at right angles, 8.0 cm from the pivot.", "the cook's force", "pivot", 25, 0.08, 8),
        (1, "A plumber pushes on a wrench with a force of 150 N, at right angles, 35 cm from the pipe it turns.", "the plumber's force", "pipe", 150, 0.35, 35),
        (1, "A student presses down at right angles on the end of a stapler with a force of 18 N, 12 cm from its hinge.", "the student's force", "hinge", 18, 0.12, 12),
        (1, "A cyclist pushes down on a pedal with a force of 400 N, at right angles to the crank, 17 cm from the axle.", "the cyclist's force", "axle", 400, 0.17, 17),
        (2, "A horizontal metre rule is pivoted at its centre. A 0.50 kg mass hangs from it, 30 cm from the pivot. g = 10 N/kg.", "the weight of the mass", "pivot", 5, 0.3, 30),
        (2, "A shop sign of mass 12 kg hangs from a horizontal bracket, 150 cm from the wall. g = 10 N/kg.", "the sign's weight", "wall", 120, 1.5, 150),
        (2, "A tin of paint of mass 5.0 kg hangs from a horizontal pole, 40 cm from its pivot. g = 10 N/kg.", "the tin's weight", "pivot", 50, 0.4, 40),
        (2, "A child of mass 32 kg sits on a level seesaw, 175 cm from the pivot. g = 10 N/kg.", "the child's weight", "pivot", 320, 1.75, 175),
        (2, "A bag of shopping of mass 4.0 kg hangs from the end of a horizontal handle, 60 cm from its hinge. g = 10 N/kg.", "the bag's weight", "hinge", 40, 0.6, 60),
        (2, "A bucket of water of mass 8.0 kg hangs from a horizontal crane arm, 250 cm from the pivot. g = 10 N/kg.", "the bucket's weight", "pivot", 80, 2.5, 250)]:
    d_ = {"_b": b, "desc": desc, "fn": fn, "piv": piv, "F": F, "d": d, "answer": _r(F * d)}
    if b >= 1:
        d_["dc"] = extra
    if b == 2:
        d_["m"] = F / 10
    v.append(d_)
numeric("S69-01", "P1.30", 1, "{desc} Calculate the moment of {fn} about the {piv}.", "N m", v,
        "The moment is the force × the perpendicular distance from the pivot, with the force in N and the distance in m, giving N m.",
        ["moment", "perpendicular distance"])
_split_by("S69-01", notes=("distance in m", "distance in cm", "mass in kg and distance in cm"), levels=(1, 2, 3))
_item("S69-01a")["tests"]["wrong_from"] = ["F/d", "d/F"]
_item("S69-01b")["tests"]["wrong_from"] = ["F*dc", "F/d", "F*dc/10"]
_item("S69-01c")["tests"]["wrong_from"] = ["m*d", "F*dc", "m*dc"]
_item("S69-01b")["feedback"] = "Change cm to m first (÷ 100). The moment is the force × the perpendicular distance from the pivot, in N m."
_item("S69-01c")["feedback"] = "First find the weight: W = m × g. Change cm to m (÷ 100).\nThen moment = force × perpendicular distance from the pivot, in N m."

# ---- S69-02 rearranging: find the force, or the distance ----
v = []
for b, M, x, ans in [(0, 12, 0.30, 40), (0, 45, 0.50, 90), (0, 60, 0.25, 240), (0, 18, 0.40, 45), (0, 2.4, 0.08, 30), (0, 36, 0.45, 80),
                     (1, 8.4, 28, 30), (1, 15, 25, 60), (1, 3.6, 12, 30), (1, 54, 45, 120), (1, 7.5, 30, 25), (1, 1.2, 4.0, 30),
                     (2, 12, 50, 24), (2, 9, 60, 15), (2, 4.5, 18, 25), (2, 30, 75, 40), (2, 2.8, 35, 8), (2, 16.5, 30, 55)]:
    d_ = {"_b": b, "M": M, "x": x, "answer": ans}
    if b == 0:
        d_.update(desc="A moment of %s N m is needed to turn a valve. Its handle is pushed at right angles, %s m from the centre of the valve." % (_nf(M), _nf(x)),
                  q="What force is needed?", u="N")
    elif b == 1:
        d_.update(desc="A moment of %s N m is needed to turn a valve. Its handle is pushed at right angles, %s cm from the centre of the valve." % (_nf(M), _nf(x)),
                  q="What force is needed?", u="N")
    else:
        d_.update(desc="A force of %s N, at right angles to a lever, gives a moment of %s N m about the pivot." % (_nf(x), _nf(M)),
                  q="How far from the pivot does the force act? Give your answer in cm.", u="cm")
    v.append(d_)
numeric("S69-02", "P1.30", 2, "{desc} {q}", "{u}", v,
        "Moment = force × distance. Put the numbers in (distance in m), then divide the moment by the distance.", ["moment", "rearranging"])
_split_by("S69-02", notes=("find the force, distance in m", "find the force, distance in cm", "find the distance in cm"), levels=(2, 3, 3))
_item("S69-02a")["tests"]["wrong_from"] = ["M*x", "x/M"]
_item("S69-02b")["tests"]["wrong_from"] = ["M/x", "M*x/100", "x/M"]
_item("S69-02c")["tests"]["wrong_from"] = ["M/x", "M*x", "x/M*100", "M/x*10"]
_item("S69-02b")["feedback"] = "Change cm to m first (÷ 100). Then put the numbers into moment = force × distance, and divide the moment by the distance."
_item("S69-02c")["feedback"] = "Put the numbers into moment = force × distance, then divide the moment by the force. That gives the distance in m, because moment is in N m. Then × 100 for cm."

mcq("S69-03", "P1.30", 1, "Which is the unit of the moment of a force?",
    [o("N m", True),
     o("kg m", why="That would be mass × distance. A moment uses the force, in newtons: force × distance, so its unit is N m."),
     o("kg m/s", why="kg m/s is the unit of momentum (mass × velocity), not of moment."),
     o("N m/s", why="That would be force × velocity. A moment is force × distance, so its unit is N m.")],
    "Moment = force × distance, so its unit is the newton metre, N m (or N cm if the distance is in cm).",
    ["moment", "unit"], not_with=["S69-61"])

mcq("S69-04", "P1.30", 3,
    "A girl pushes on the edge of a door, 0.80 m from its hinges, with a force of 20 N. She pushes straight towards the hinges, along the line of the door. What is the moment of her force about the hinges?",
    [o("0 N m", True),
     o("16 N m", why="0.80 m is not the perpendicular distance. Her force points straight at the hinges, so its line passes through the pivot: perpendicular distance 0 m."),
     o("25 N m", why="That is force ÷ distance. And the perpendicular distance here is 0 m, because the force points straight at the hinges."),
     o("0.04 N m", why="That is distance ÷ force (0.80 ÷ 20). A moment is force × perpendicular distance, and the perpendicular distance is 0 m here, because the force points straight at the hinges.")],
    "The moment is the force × the perpendicular distance from the pivot to the line of the force. A force pointing straight at the pivot has zero perpendicular distance, so no turning effect.",
    ["moment", "perpendicular distance"])

multi("S69-05", "P1.30", 2,
      "A mechanic cannot undo a tight nut with a spanner. Which changes would increase the moment she applies to the nut? Choose all that apply.",
      [o("Use a spanner with a longer handle, pushing at its end.", True),
       o("Push on the same point of the handle with a larger force.", True),
       o("Push at right angles to the handle instead of at a slant.", True),
       o("Push the handle at a point nearer to the nut.", why="A smaller distance from the pivot gives a smaller moment, not a larger one."),
       o("Push along the handle, straight towards the nut.", why="A force along the handle passes through the pivot. Its perpendicular distance is zero, so it has no moment."),
       o("Use a heavier spanner with a handle of the same length.", why="The spanner's mass doesn't add to the moment she applies. Only her force and its perpendicular distance from the nut count.")],
      "The moment is the force × the perpendicular distance from the pivot. Increase it with a bigger force, a longer handle, or by pushing at right angles (which makes the perpendicular distance as big as possible).",
      ["moment", "perpendicular distance"], not_with=["S69-04"])

mcq("S69-06", "P1.30", 2, "Each force acts at right angles to a lever. Which one has the largest moment about the lever's pivot?",
    [o("30 N at 0.50 m from the pivot", True),
     o("250 N at 5.6 cm from the pivot", why="5.6 cm is 0.056 m, so the moment is 250 × 0.056 = 14 N m, less than 15 N m. Change cm to m before comparing."),
     o("12 N at 1.2 m from the pivot", why="12 × 1.2 = 14.4 N m, a little less than the 15 N m from 30 × 0.50."),
     o("45 N at 30 cm from the pivot", why="30 cm is 0.30 m, so the moment is 45 × 0.30 = 13.5 N m, less than 15 N m.")],
    "30 × 0.50 = 15 N m\n250 × 0.056 = 14 N m\n12 × 1.2 = 14.4 N m\n45 × 0.30 = 13.5 N m\nThe largest moment is 15 N m.",
    ["moment"])

typed("S69-07", "P1.31", 1,
      "The weight of an object acts as if it were all concentrated at one point. What is this point called?", "A few words",
      ["centre of gravity", "center of gravity", "centre of mass", "center of mass", "the centre of gravity", "c of g", "cog",
       "centre of gravity (centre of mass)", "centre of mass or centre of gravity", "gravitational centre", "centre of gravity of the object"],
      ["centre", "center", "middle", "the middle", "pivot", "fulcrum", "gravity", "centre point", "midpoint", "point of gravity", "balance point",
       "centre of the object", "mass", "weight", "centre of moments", "centre of force", "point of weight", "centre of weight", "centre of the weight", "center of weight"],
      ["Centre of gravity", "center of gravity", "centre of mass", "center of mass", "centre of gravitty", "the centre of mass", "COG",
       "centre of gravity (CoG)", "its centre of gravity", "the object's centre of gravity", "centre of gravity or centre of mass"],
      ["centre of gravity is always the geometric centre", "centre", "middle", "pivot", "gravity", "midpoint", "balance point", "fulcrum", "centre of the object", "not the centre of gravity", "centre of weight", "centre of the weight"],
      "The weight acts through the centre of gravity. In a uniform gravitational field, this is also the centre of mass.",
      ["centre of gravity"],
      rw={"centre": "Which centre? Say centre of gravity (or centre of mass).",
          "center": "Which centre? Say centre of gravity (or centre of mass).",
          "middle": "Only for a uniform, regular object is it in the middle. The name of the point is the centre of gravity.",
          "the middle": "Only for a uniform, regular object is it in the middle. The name of the point is the centre of gravity.",
          "midpoint": "Only for a uniform, regular object is it at the midpoint. The name of the point is the centre of gravity.",
          "centre point": "Which centre? Say centre of gravity (or centre of mass).",
          "centre of the object": "It isn't always at the centre of the object (think of a hammer). The point is called the centre of gravity.",
          "pivot": "The pivot is the point an object turns about. The weight acts through the centre of gravity.",
          "fulcrum": "The fulcrum is the point an object turns about. The weight acts through the centre of gravity.",
          "gravity": "Gravity causes the weight. The point it acts through is the centre of gravity.",
          "point of gravity": "Close: the name is the centre of gravity.",
          "point of weight": "Close: the name is the centre of gravity.",
          "centre of weight": "Close: the name is the centre of gravity (or centre of mass).",
          "centre of the weight": "Close: the name is the centre of gravity (or centre of mass).",
          "center of weight": "Close: the name is the centre of gravity (or centre of mass).",
          "balance point": "It balances there, but name the point: the centre of gravity.",
          "mass": "Mass is the amount of matter. The point is the centre of gravity (or centre of mass).",
          "weight": "Weight is the force. The point it acts through is the centre of gravity.",
          "centre of moments": "The point is the centre of gravity (or centre of mass).",
          "centre of force": "The point is the centre of gravity (or centre of mass)."},
      accept_if=[["centre", "gravity"], ["center", "gravity"], ["centre", "mass"], ["center", "mass"]],
      reject_words=["always", "geometric", "not", "pivot", "fulcrum"],
      not_with=["S69-08", "S69-10", "S69-11"])

mcq("S69-08", "P1.31", 1, "A student draws the weight of a uniform ladder that leans against a wall. Where should the weight arrow start?",
    [o("At its middle, halfway along it.", True),
     o("At its lowest end, on the ground.", why="The weight acts through the centre of gravity, not where the ladder touches the ground."),
     o("At its top end, against the wall.", why="The weight acts through the centre of gravity, not where the ladder touches the wall."),
     o("On the ground, directly below its middle.", why="In line with the centre of gravity, yes, but the arrow starts at the centre of gravity itself, on the ladder.")],
    "The weight acts through the centre of gravity, which is at the middle of a uniform ladder. Draw it as a vertical arrow, pointing down, starting there.",
    ["centre of gravity", "weight"], not_with=["S69-07"])

twotier("S69-09", "P1.31", 2,
        "A uniform metre rule lies level on a pivot at its 40 cm mark, with its 0 cm end on the left. Nothing else is on the rule. It is let go.",
        "Which way does the rule turn?",
        [o("Clockwise", True),
         o("Anticlockwise", why="The weight acts at the 50 cm mark, to the right of the pivot, so the right-hand (100 cm) end turns down: clockwise."),
         o("It does not turn", why="It would balance only if the pivot were under the 50 cm mark, where the weight acts.")],
        "Why?",
        [o("Its weight acts at the 50 cm mark, 10 cm to the right of the pivot.", True, sup="Clockwise"),
         o("Its weight acts at the 40 cm mark, at the pivot, so it has no moment.", why="The weight acts at the middle of a uniform rule, the 50 cm mark, which is 10 cm from the pivot.", sup="It does not turn"),
         o("The pivot at the 40 cm mark pushes up harder on the 60 cm side, lifting it.", why="The pivot pushes up at one point only, the 40 cm mark, so its push has no moment about the pivot. The weight, at 50 cm, is what turns the rule.", sup="Anticlockwise"),
         o("Its weight is spread evenly from 0 to 100 cm, so it balances anywhere.", why="The weight acts as if it were all at one point, the 50 cm mark. Only a pivot there gives balance.", sup="It does not turn")],
        "The weight of a uniform rule acts at its middle (50 cm). That is 10 cm to the right of the pivot, so the weight has a clockwise moment: the 100 cm end turns down.",
        ["centre of gravity", "moment"])

mcq("S69-10", "P1.31", 3,
    "A flat piece of card hangs freely from a pin through a small hole near its edge. It swings and then comes to rest. Where is its centre of gravity now?",
    [o("Directly below the pin.", True),
     o("Directly above the pin.", why="Above the pin, the smallest tilt gives the weight a moment that turns it further away. It comes to rest with the centre of gravity below."),
     o("Level with the pin, to one side.", why="There the weight has its largest moment about the pin, so the card would swing, not rest."),
     o("At the small hole, where the pin is.", why="The hole is near the edge, but the centre of gravity is further in. The card turns until it is in line with the pin.")],
    "The card settles with its centre of gravity directly below the pin. Its weight then has zero moment about the pin. Directly above the pin would also give zero moment, but the card would not stay there.",
    ["centre of gravity", "moment"], not_with=["S69-07"])

# ---- S69-11 distance of a uniform plank's centre of gravity from an off-centre pivot ----
v = []
for L, p in [(4.0, 0.5), (3.0, 0.6), (5.0, 1.2), (2.4, 0.4), (6.0, 1.6), (3.6, 1.0)]:
    v.append({"L": _nf(L), "p": _nf(p), "answer": _r(L / 2 - p)})
numeric("S69-11", "P1.31", 2,
        "A uniform plank is {L} m long. It rests on a pivot {p} m from one end. How far is the plank's centre of gravity from the pivot?", "m", v,
        "A uniform plank's centre of gravity is at its middle, half its length from either end. Distance from the pivot = half the length − distance of the pivot from the end.",
        ["centre of gravity"], wrong_from=["L-p", "L/2", "L/2+p", "p"], not_with=["S69-07", "S69-15"])

mcq("S69-12", "P1.32", 1, "Which statement is the principle of moments?",
    [o("For a balanced object, the sum of the clockwise moments about a pivot equals the sum of the anticlockwise moments.", True),
     o("For a balanced object, the sum of the clockwise forces about a pivot equals the sum of the anticlockwise forces.",
       why="It is the moments that balance, not the forces: a small force far from the pivot can balance a large force close to it."),
     o("For a turning object, the sum of the clockwise forces about a pivot equals the sum of the anticlockwise forces.",
       why="Two slips: it is the moments that balance, not the forces, and the principle is for a balanced object, not one that is turning."),
     o("For a turning object, the sum of the clockwise moments about a pivot equals the sum of the anticlockwise moments.",
       why="When the moments balance, the object does not start to turn. The principle is for a balanced object.")],
    "Principle of moments: for a balanced object, the sum of the clockwise moments about a pivot equals the sum of the anticlockwise moments.",
    ["principle of moments", "moment"], not_with=["S68-01"])

# ---- S69-13 balancing a seesaw (weights / masses / two children on one side) ----
v = []
for b, WA, dA, dB, W2, d2 in [(0, 400, 1.5, 2.0, 0, 0), (0, 360, 2.0, 1.6, 0, 0), (0, 500, 1.2, 2.0, 0, 0), (0, 300, 2.4, 1.8, 0, 0),
                              (0, 450, 1.6, 2.4, 0, 0), (0, 280, 2.5, 1.4, 0, 0),
                              (1, 40, 1.5, 2.0, 0, 0), (1, 36, 2.0, 1.6, 0, 0), (1, 50, 1.2, 2.0, 0, 0), (1, 30, 2.4, 1.8, 0, 0),
                              (1, 45, 1.6, 2.4, 0, 0), (1, 28, 2.5, 1.4, 0, 0),
                              (2, 300, 2.0, 2.5, 200, 1.0), (2, 400, 1.5, 2.0, 240, 0.5), (2, 250, 2.4, 2.0, 300, 1.0), (2, 350, 2.0, 2.5, 150, 1.5),
                              (2, 320, 1.5, 2.4, 200, 1.2), (2, 280, 2.5, 2.0, 360, 1.0)]:
    d_ = {"_b": b, "dA": dA, "dB": dB}
    if b == 0:
        d_.update(desc="A seesaw is balanced. Child A, of weight %s N, sits %s m from the pivot. Child B sits %s m from the pivot on the other side." % (WA, _nf(dA), _nf(dB)),
                  WA=WA, answer=_r(WA * dA / dB))
    elif b == 1:
        d_.update(desc="A seesaw is balanced. Child A, of mass %s kg, sits %s m from the pivot. Child B sits %s m from the pivot on the other side. g = 10 N/kg." % (WA, _nf(dA), _nf(dB)),
                  mA=WA, answer=_r(WA * 10 * dA / dB))
    else:
        d_.update(desc="A seesaw is balanced. On one side, child A (weight %s N) sits %s m from the pivot and child C (weight %s N) sits %s m from the pivot. Child B sits %s m from the pivot on the other side." % (WA, _nf(dA), W2, _nf(d2), _nf(dB)),
                  WA=WA, W2=W2, d2=d2, answer=_r((WA * dA + W2 * d2) / dB))
    v.append(d_)
numeric("S69-13", "P1.32", 2, "{desc} Ignore the weight of the seesaw. What is the weight of child B?", "N", v,
        "Balanced, so clockwise moments = anticlockwise moments.\nW(B) × d(B) = W(A) × d(A)\nPut the numbers in, then rearrange to find W(B).",
        ["principle of moments", "moment"])
_split_by("S69-13", notes=("weights in N", "masses in kg", "two children on one side"), levels=(2, 2, 3))
_item("S69-13a")["tests"]["wrong_from"] = ["WA*dB/dA", "WA*dA*dB", "WA"]
_item("S69-13b")["tests"]["wrong_from"] = ["mA*dA/dB", "mA*10*dB/dA", "mA*10"]
_item("S69-13c")["tests"]["wrong_from"] = ["WA*dA/dB", "(WA+W2)*dA/dB", "(WA+W2)*dB/dA", "(WA*dA+W2*d2)*dB"]
_item("S69-13b")["feedback"] = "Weight = m × g.\nBalanced, so clockwise moments = anticlockwise moments.\nW(B) × d(B) = W(A) × d(A)"
_item("S69-13c")["feedback"] = "Add the moments on one side: W(A) × d(A) + W(C) × d(C). Balanced, so this equals W(B) × d(B)."

# ---- S69-14 metre rule: at which cm mark must a weight hang to balance it? ----
v = []
for W1, x1, W2 in [(3, 20, 2), (4, 30, 5), (2, 10, 4), (6, 35, 3), (1.5, 20, 2.5), (5, 26, 4)]:
    d = W1 * (50 - x1) / W2
    v.append({"W1": _nf(W1), "x1": x1, "W2": _nf(W2), "w1": W1, "w2": W2, "answer": _r(50 + d)})
numeric("S69-14", "P1.32", 3,
        "A uniform metre rule balances on a pivot at its 50 cm mark. A {W1} N weight hangs from the {x1} cm mark. At which cm mark must a {W2} N weight hang, on the other side, to balance the rule again?",
        "cm mark", v,
        "Distances are measured from the pivot, not from the end: the first weight is (50 − mark) cm from it.\nBalance: W1 × d1 = W2 × d2. Put the numbers in, then rearrange to find d2.\nThen add d2 to 50 cm to get the mark.",
        ["principle of moments", "moment"], wrong_from=["w1*(50-x1)/w2", "50+w1*x1/w2", "w1*x1/w2", "50+w2*(50-x1)/w1"], not_with=["S69-18"])

# ---- S69-15 uniform plank with its own weight, pivoted off-centre ----
v = []
for L, W, p in [(4.0, 150, 0.8), (3.0, 120, 0.6), (6.0, 240, 2.0), (5.0, 180, 1.0), (2.0, 50, 0.4), (3.6, 90, 1.2)]:
    v.append({"L": _nf(L), "W": W, "p": _nf(p), "l": L, "pp": p, "answer": _r(W * (L / 2 - p) / p)})
numeric("S69-15", "P1.32", 3,
        "A uniform plank is {L} m long and has a weight of {W} N. It rests on a pivot {p} m from its left end. What downward force at the left end will just balance the plank?", "N", v,
        "The weight acts at the middle, (half the length − {p}) m from the pivot. Balance: F × distance of the left end from the pivot = weight × distance of the middle from the pivot.",
        ["principle of moments", "centre of gravity"],
        wrong_from=["W*(l/2)/pp", "W*(l-pp)/pp", "W*pp/(l/2-pp)", "W"], not_with=["S69-11", "S69-64"])
_item("S69-15")["feedback"] = "The weight acts at the middle of the plank (its centre of gravity).\nIts distance from the pivot = half the length − the pivot's distance from the left end.\nBalance: F × (pivot to left end) = weight × (pivot to middle)."

twotier("S69-16", "P1.32", 2,
        "Two children balance a seesaw. Child P weighs 450 N and child Q weighs 300 N. Ignore the weight of the seesaw.",
        "Who sits nearer to the pivot?",
        [o("Child P", True),
         o("Child Q", why="The lighter child has to sit further out to make an equal moment."),
         o("Both sit at the same distance", why="Equal distances only balance equal weights. Here the weights are different.")],
        "Why?",
        [o("The heavier child needs a smaller distance to make an equal moment.", True, sup="Child P"),
         o("The lighter child sits nearer to push down with more force.", why="Sitting nearer doesn't change a child's weight. It makes their moment smaller.", sup="Child Q"),
         o("The seesaw only balances when the two distances are equal.", why="It balances when the moments are equal. Different weights need different distances.", sup="Both sit at the same distance"),
         o("The heavier child's larger moment must be balanced by sitting further out.", why="Sitting further out makes the heavier child's moment even bigger. P sits nearer to make the moments equal.", sup="Child Q")],
        "Balanced: 450 N × d(P) = 300 N × d(Q). The heavier child must sit nearer the pivot (here two-thirds of Q's distance).",
        ["principle of moments", "moment"], not_with=["S69-13"])

# ---- S69-17 lever: the rock end, the pivot and the overall length ----
v = []
for L, a, R in [(1.5, 0.3, 800), (2.0, 0.4, 1200), (1.4, 0.2, 600), (1.8, 0.3, 900), (2.5, 0.5, 1000), (1.6, 0.4, 960)]:
    v.append({"L": _nf(L), "a": _nf(a), "R": _nf(R), "l": L, "aa": a, "r": R, "answer": _r(R * a / (L - a))})
numeric("S69-17", "P1.32", 3,
        "A gardener uses a light bar {L} m long as a lever to lift a rock. The pivot is {a} m from the rock end, and the rock pushes down on the bar with {R} N. What downward force at the other end will just balance it?",
        "N", v,
        "Measure each distance from the pivot: the other end is (length − {a}) m from it. Balance: F × (length − {a}) = rock's force × {a}.",
        ["principle of moments", "moment"], wrong_from=["r*aa/l", "r*(l-aa)/aa", "r*aa", "r*l/aa"])
_item("S69-17")["feedback"] = "Measure each distance from the pivot: the other end is (bar length − rock-end distance) from it. Balance: F × that distance = rock's force × rock-end distance."

spot("S69-18", "P1.32", 2,
     "A uniform horizontal metre rule is pivoted at its 50 cm mark, with the 0 cm end on the left. A 3.0 N weight hangs at the 10 cm mark. A student finds the weight W, hung at the 70 cm mark, that balances the rule.",
     ["Moment = force × perpendicular distance", "Anticlockwise moment = 3.0 × 10", "= 30 N cm", "Clockwise moment = anticlockwise moment", "W × 20 = 30", "W = 1.5 N"], 1,
     [o("Anticlockwise moment = 3.0 × 40", True),
      o("Anticlockwise moment = 3.0 × 60", why="60 cm is the distance between the two weights. Measure from the pivot: 50 − 10 = 40 cm."),
      o("Anticlockwise moment = 3.0 × 90", why="90 cm is the distance from the 100 cm end. Measure from the pivot: 50 − 10 = 40 cm."),
      o("Anticlockwise moment = 3.0 × 50", why="50 cm is where the pivot is, not the weight's distance from it. Measure from the pivot: 50 − 10 = 40 cm.")],
     "Distances are from the pivot: 50 − 10 = 40 cm.\nAnticlockwise moment = 3.0 × 40\n= 120 N cm\nW × 20 = 120\nW = 120 ÷ 20\nW = 6.0 N",
     ["principle of moments", "moment"], carried=[2, 4, 5], not_with=["S69-14"])

spot("S69-19", "P1.30", 2, "A force of 28 N acts at right angles to a spanner, 15 cm from the nut. A student calculates the moment in N m.",
     ["Moment = force × perpendicular distance", "= 28 N × 15 m", "= 420 N m"], 1,
     [o("= 28 N × 0.15 m", True),
      o("= 28 N × 1.5 m", why="15 cm = 0.15 m (÷ 100), not 1.5 m (÷ 10)."),
      o("= 28 N × 0.015 m", why="15 cm = 0.15 m (÷ 100). 0.015 is 15 ÷ 1000, the change from mm to m."),
      o("= 28 N × 150 m", why="To change cm to m, divide by 100: 15 cm = 0.15 m. Multiplying makes the number bigger, not smaller.")],
     "Change cm to m first: 15 cm = 0.15 m.\nMoment = 28 × 0.15\n= 4.2 N m (or 420 N cm)",
     ["moment", "perpendicular distance"], carried=[2])

cols("S69-20", "P1.33", 2,
     "A light plank rests on two supports, P and Q, one at each end. A heavy box is slid along the plank from the middle towards support P. Choose one answer in each column.",
     [("Upward force from support P", [o("Increases", True),
                                        o("Stays the same", why="Taking moments about Q: the box moves further from Q, so its moment about Q grows, and P's force must grow to balance it."),
                                        o("Decreases", why="The support nearer the load takes more of its weight. As the box nears P, P's force increases.")]),
      ("Upward force from support Q", [o("Increases", why="The box moves away from Q, so Q takes less of its weight."),
                                        o("Stays the same", why="Taking moments about P: the box moves nearer to P, so its moment about P falls, and Q's force falls with it."),
                                        o("Decreases", True)]),
      ("Total of the two upward forces", [o("Increases", why="The two support forces always add up to the weight of the box (the plank is light), which doesn't change."),
                                           o("Stays the same", True),
                                           o("Decreases", why="The two support forces always add up to the weight of the box, which doesn't change.")])],
     "The support nearer the box takes more of its weight. The two forces always add up to the box's weight, so as P's force increases, Q's decreases by the same amount.",
     ["principle of moments", "support forces"], not_with=["S69-24", "S69-22"], scale=True)

# ---- S69-21 support forces on a light beam (far support / near support / mass in kg and distance in cm) ----
v = []
for b, L, Wm, x in [(0, 4.0, 600, 1.0), (0, 5.0, 800, 2.0), (0, 2.0, 300, 0.5), (0, 3.0, 900, 1.2), (0, 6.0, 1200, 1.5), (0, 2.5, 400, 1.0),
                    (1, 4.0, 800, 1.0), (1, 5.0, 1000, 1.5), (1, 2.0, 500, 0.4), (1, 3.0, 600, 2.0), (1, 6.0, 900, 4.0), (1, 2.4, 1200, 0.6),
                    (2, 2.0, 40, 50), (2, 1.5, 30, 60), (2, 3.0, 75, 120), (2, 2.5, 50, 75), (2, 1.2, 18, 40), (2, 4.0, 64, 150)]:
    d_ = {"_b": b, "L": L}
    if b == 0:
        d_.update(desc="A light beam {Ls} m long rests on two supports, P and Q, one at each end. A load of weight {Ws} N sits {xs} m from P.".format(Ls=_nf(L), Ws=_nf(Wm), xs=_nf(x)),
                  S="Q", W=Wm, x=x, answer=_r(Wm * x / L))
    elif b == 1:
        d_.update(desc="A light beam {Ls} m long rests on two supports, P and Q, one at each end. A load of weight {Ws} N sits {xs} m from P.".format(Ls=_nf(L), Ws=_nf(Wm), xs=_nf(x)),
                  S="P", W=Wm, x=x, answer=_r(Wm * (L - x) / L))
    else:
        d_.update(desc="A light beam {Ls} m long rests on two supports, P and Q, one at each end. A box of mass {ms} kg sits {xs} cm from P. g = 10 N/kg.".format(Ls=_nf(L), ms=_nf(Wm), xs=_nf(x)),
                  S="Q", m=Wm, W=Wm * 10, xc=x, x=x / 100, answer=_r(Wm * 10 * (x / 100) / L))
    v.append(d_)
numeric("S69-21", "P1.33", 2, "{desc} What upward force does support {S} exert on the beam?", "N", v,
        "Take moments about the other support, so its force has no moment. Force × beam length = load × distance of the load from that support.",
        ["principle of moments", "support forces"])
_split_by("S69-21", notes=("force at the far support", "force at support P, using the distance from Q", "mass in kg and distance in cm"), levels=(2, 3, 3))
_item("S69-21a")["tests"]["wrong_from"] = ["W*(L-x)/L", "W/2", "W*L/x"]
_item("S69-21b")["tests"]["wrong_from"] = ["W*x/L", "W/2", "W*L/(L-x)"]
_item("S69-21c")["tests"]["wrong_from"] = ["W*(L-x)/L", "m*x/L", "W*xc/L", "W/2"]
_item("S69-21a")["feedback"] = "Take moments about P, so P's force has no moment: force from Q × beam length = load × distance of the load from P."
_item("S69-21b")["feedback"] = "Take moments about Q: force from P × beam length = load × distance of the load from Q (beam length − distance from P).\nOr find Q's force first, then P = load − Q."
_item("S69-21c")["feedback"] = "Weight = m × g; change cm to m.\nTake moments about P: force from Q × beam length = weight × distance of the box from P."

_BG = dict(kind="line", xlabel="distance of load from support P in m", ylabel="upward force from support P in N", xmax=4, ymax=1000, xstep=0.5, ystep=100)

mcq("S69-22", "P1.33", 2,
    "A light beam 4.0 m long rests on supports P and Q at its ends. A heavy load is moved at a steady speed along the beam, from P to Q. How does the upward force from support P change?",
    [o("The force decreases at a steady rate as the load moves.", True),
     o("The force is inversely proportional to the load's distance from P.", why="Inverse proportion never reaches zero. Taking moments about Q, P's force × 4.0 m equals the weight × the load's distance from Q, so P's force falls by the same amount for each metre and is zero at Q."),
     o("The force decreases more and more slowly as the load moves.", why="Taking moments about Q, P's force is proportional to the load's distance from Q. That distance falls at a steady rate, so P's force does too."),
     o("The force halves each time the load moves 1.0 m further.", why="Halving each time would never reach zero. P's force is proportional to the load's distance from Q, so it falls by the same amount, a quarter of the weight, for each 1.0 m.")],
    "Taking moments about Q: P's force × 4.0 m equals the weight × the load's distance from Q. That distance falls at a steady rate, so P's force falls at a steady rate too, from the whole weight at P to zero at Q.",
    ["support forces", "principle of moments"], not_with=["S69-20", "S69-23"])

v = []
for W, x in [(800, 1.0), (600, 3.0), (1000, 1.0), (400, 3.0), (800, 3.5), (1000, 0.5)]:
    v.append({"W": W, "x": _nf(x), "xx": x, "answer": _r(W * x / 4)})
numeric("S69-23", "P1.33", 3,
        "A heavy load is moved along a light beam 4.0 m long, which rests on supports P and Q at its ends. The graph shows the upward force from support P against the distance of the load from P. What is the upward force from support Q when the load is {x} m from P?",
        "N", v,
        "When the load is at P (distance 0), P holds the whole weight, so the graph starts at the load's weight. The two support forces add up to the weight: force from Q = weight − force from P.",
        ["support forces"], wrong_from=["W*(4-xx)/4", "W", "W/2"],
        graph=dict(_BG, lines=[dict(pts=[[0, "{W}"], [4, 0]])]), tol=dict(abs=20), not_with=["S69-22", "S69-25"])

twotier("S69-24", "P1.33", 3,
        "A light plank 5.0 m long rests on two supports, P at one end and Q at the other. A heavy box sits 1.0 m from P.",
        "Which support pushes up on the plank with the larger force?",
        [o("Support P", True),
         o("Support Q", why="Q is further from the box. The support nearer the load takes more of its weight."),
         o("Both push equally", why="They share the weight equally only when the box is in the middle.")],
        "Why?",
        [o("Moments about Q: P is 5.0 m away and the box 4.0 m, so P takes most of the weight.", True, sup="Support P"),
         o("Moments about P: Q is 5.0 m away and the box only 1.0 m, so Q must push harder.", why="About P, Q's force × 5.0 m equals the box's weight × 1.0 m, so Q takes only one-fifth of the weight. Q pushes less, not more.", sup="Support Q"),
         o("Moments about the box: P is 1.0 m away and Q is 4.0 m, so P needs less force.", why="About the box, P's force × 1.0 m must equal Q's force × 4.0 m. P has the smaller distance, so it needs the larger force.", sup="Support Q"),
         o("Moments about the middle: P and Q are both 2.5 m away, so they push equally.", why="About the middle, the box's weight has a moment too (it is 1.5 m from the middle), so the support forces can't be equal.", sup="Both push equally")],
        "Moments about Q: F(P) × 5.0 = W × 4.0, so P takes four-fifths of the weight. The support nearer the load always takes more.",
        ["principle of moments", "support forces"], not_with=["S69-20"])

v = []
for W, A in [(900, 650), (1200, 450), (750, 300), (500, 125), (1600, 1100), (840, 360)]:
    v.append({"W": W, "A": A, "answer": W - A})
numeric("S69-25", "P1.33", 1,
        "A load of weight {W} N rests on a light beam supported at its ends by supports P and Q. Support P pushes up on the beam with a force of {A} N. What is the upward force from support Q?",
        "N", v,
        "The beam is balanced and light, so the two upward forces add up to the weight of the load: force from Q = load − force from P.",
        ["support forces"], wrong_from=["W+A", "A", "W/2"], not_with=["S69-23"])

# ---- S69 Spot the error practice set ----
spot("S69-61", "P1.30", 1, "A force of 35 N acts at right angles to a lever, 0.40 m from the pivot. A student calculates the moment.",
     ["Moment = force × perpendicular distance", "= 35 × 0.40", "= 14 N/m"], 2,
     [o("= 14 N m", True),
      o("= 14 N s", why="N s is force × time, the unit of change in momentum. A moment is force × distance, so its unit is N m."),
      o("= 14 N/m²", why="N/m² is the unit of pressure (force ÷ area). A moment is force × distance: N m."),
      o("= 14 kg m/s", why="kg m/s is the unit of momentum (mass × velocity). The unit of moment is N m.")],
     "Moment = 35 × 0.40\n= 14 N m\nForce × distance, so the units multiply: N m, not N/m.",
     ["moment", "unit"], practice=True, not_with=["S69-03"])

spot("S69-62", "P1.32", 2,
     "A light horizontal lever 1.75 m long is pivoted 0.25 m from one end. A downward load of 600 N acts at that end. A downward effort F at the other end keeps the lever balanced. A student finds F.",
     ["Clockwise moment = anticlockwise moment", "F × 1.75 = 600 × 0.25", "F = 150 ÷ 1.75", "F = 86 N"], 1,
     [o("F × 1.5 = 600 × 0.25", True),
      o("F × 2.0 = 600 × 0.25", why="That adds the 0.25 m to the length. F acts at the far end, 1.75 − 0.25 = 1.5 m from the pivot."),
      o("F × 0.25 = 600 × 1.5", why="Each force goes with its own distance from the pivot: F with 1.5 m and the 600 N load with 0.25 m."),
      o("F × 0.25 = 600 × 2.0", why="Two slips: F acts 1.75 − 0.25 = 1.5 m from the pivot (not 2.0 m), and each force goes with its own distance: F with 1.5 m, the load with 0.25 m.")],
     "Distances are measured from the pivot: F acts 1.75 − 0.25 = 1.5 m from it.\nF × 1.5 = 600 × 0.25\nF × 1.5 = 150\nF = 150 ÷ 1.5\nF = 100 N",
     ["principle of moments", "moment"], carried=[2, 3], practice=True)

spot("S69-63", "P1.33", 2,
     "A light beam 3.0 m long rests on supports P and Q at its ends. A 600 N load sits 1.0 m from P. A student finds the force from each support.",
     ["Take moments about P.", "Clockwise moment = anticlockwise moment", "Force from Q × 3.0 = 600 × 2.0", "Force from Q = 400 N", "Force from P = 600 − 400", "= 200 N"], 2,
     [o("Force from Q × 3.0 = 600 × 1.0", True),
      o("Force from Q × 1.0 = 600 × 3.0", why="Each force goes with its own distance from P: Q is 3.0 m from P and the load is 1.0 m from P."),
      o("Force from Q × 2.0 = 600 × 1.0", why="Moments are about P, so Q's distance is measured from P: the whole 3.0 m length."),
      o("Force from Q × 1.0 = 600 × 2.0", why="Moments are about P, so measure both distances from P: 3.0 m for Q and 1.0 m for the load.")],
     "Taking moments about P, measure each distance from P.\nForce from Q × 3.0 = 600 × 1.0\nForce from Q = 600 × 1.0 ÷ 3.0\n= 200 N\nForce from P = 600 − 200\n= 400 N\nThe support nearer the load (P) takes more.",
     ["support forces", "principle of moments"], carried=[3, 4, 5], practice=True)

spot("S69-64", "P1.31", 3,
     "A uniform plank of weight 200 N is 3.0 m long. It rests on a pivot 1.0 m from its left end. A student finds the downward force F at the left end that balances it.",
     ["The centre of gravity is 1.5 m from the left end.", "The pivot is 1.0 m from the left end.", "So the weight acts 2.5 m from the pivot.", "Clockwise moment = anticlockwise moment", "F × 1.0 = 200 × 2.5", "F = 500 N"], 2,
     [o("So the weight acts 0.5 m from the pivot.", True),
      o("So the weight acts 1.5 m from the pivot.", why="1.5 m is the distance from the left end. Measure from the pivot: 1.5 − 1.0 = 0.5 m."),
      o("So the weight acts 2.0 m from the pivot.", why="2.0 m is the distance from the pivot to the far end. The weight acts at the middle, 1.5 − 1.0 = 0.5 m from the pivot."),
      o("So the weight acts 1.0 m from the pivot.", why="1.0 m is the pivot's distance from the left end. The weight acts at the middle: 1.5 − 1.0 = 0.5 m from the pivot.")],
     "The weight acts at the centre of gravity, 1.5 m from the left end; the pivot is 1.0 m from it, so the weight is 0.5 m from the pivot.\nF × 1.0 = 200 × 0.5\nF = 100 N",
     ["centre of gravity", "principle of moments"], carried=[4, 5], practice=True, not_with=["S69-11", "S69-15"])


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
import re as _wre


def _num_before(text, unit):
    """The number written just before a unit in a stem (as the student sees it, e.g. 0.80)."""
    return _wre.search(r"([\d.]+) " + unit + r"\b", text).group(1)


_TL = "By Newton's third law, the object pulls the Earth up with a gravitational force of the same size as its weight.\n"
_wk("S68-03", {"b": _TL + "W = m × g\nW = {ms} × 10\nW = {xA} N",
               "c": _TL + "{mgs} g is {kg} kg.\nW = m × g\nW = {kg} × 10\nW = {xA} N"},
    lambda v: {"ms": _nf(v["m"])} if "m" in v else {"mgs": _nf(v["mg"]), "kg": _nf(v["mg"] / 1000)} if "mg" in v else {})

_wk("S68-10",
    "By Newton's third law, the body that was pushed pushes back on {who} with an equal force, {Fs} N. Use the pusher's own mass.\n"
    "F = m × a\n{Fs} = {mAs} × a\na = {Fs} ÷ {mAs}\na = {xA} m/s²",
    lambda v: {"Fs": _num_before(v["desc"], "N"), "mAs": _num_before(v["desc"].split("pushes")[0], "kg"),
               "xA": ("%.1f" % v["answer"]) if "2.0 kg" in v["desc"] else _wn(v["answer"])})

_MOM = "Use the perpendicular distance from the pivot.\nMoment = force × distance\nMoment = {Fs} × {dm}\nMoment = {xA} N m"
_wk("S69-01", {"a": _MOM, "b": "{dcs} cm is {dm} m.\n" + _MOM,
               "c": "First the weight.\nW = m × g\nW = {mks} × 10\nW = {Fs} N\n{dcs} cm is {dm} m.\n" + _MOM},
    lambda v: {"Fs": _nf(v["F"]), "dm": _num_before(v["desc"], "m") if "dc" not in v else _nf(v["d"]),
               "dcs": _num_before(v["desc"], "cm") if "dc" in v else "", "mks": _num_before(v["desc"], "kg") if "m" in v else ""})

_wk("S69-02", {"a": "Use the perpendicular distance from the pivot.\nMoment = force × distance\n{Ms} = force × {xm}\nForce = {Ms} ÷ {xm}\nForce = {xA} N",
               "b": "{xs} cm is {xm} m.\nUse the perpendicular distance from the pivot.\nMoment = force × distance\n{Ms} = force × {xm}\nForce = {Ms} ÷ {xm}\nForce = {xA} N",
               "c": "Use the perpendicular distance from the pivot.\nMoment = force × distance\n{Ms} = {xs} × distance\nDistance = {Ms} ÷ {xs}\nDistance = {dm} m\n"
                    "The moment is in N m, so this distance is in m. There are 100 cm in 1 m.\nDistance = {dm} × 100\nDistance = {xA} cm"},
    lambda v: {"Ms": _nf(v["M"]), "xs": _nf(v["x"]), "xm": _nf(v["x"] / 100) if "cm from" in v["desc"] else _nf(v["x"]),
               "dm": _wn(v["M"] / v["x"])})

_wk("S69-11",
    "A uniform plank's centre of gravity is at its middle, half its length from either end.\nHalf the length = {L} ÷ 2\nHalf the length = {half} m\n"
    "Distance from pivot = {half} − {p}\nDistance from pivot = {xA} m",
    lambda v: {"half": _nf(float(v["L"]) / 2)})

_SEE = ("Balanced, so the clockwise moment equals the anticlockwise moment.\nW(B) × d(B) = W(A) × d(A)\nW(B) × {dBs} = {WAs} × {dAs}\n"
        "W(B) × {dBs} = {MA}\nW(B) = {MA} ÷ {dBs}\nW(B) = {xA} N")
_wk("S69-13", {"a": _SEE, "b": "First child A's weight.\nW = m × g\nW(A) = {mAs} × 10\nW(A) = {WAs} N\n" + _SEE,
               "c": "Children A and C both turn the seesaw the same way, so B's moment equals their two moments added together.\n"
                    "Moments of A and C:\nM = ({WAs} × {dAs}) + ({W2s} × {d2s})\n"
                    "M = {MA} + {MC}\nM = {Mt} N m\nW(B) × {dBs} = {Mt}\nW(B) = {Mt} ÷ {dBs}\nW(B) = {xA} N"},
    lambda v: (lambda WA: {"dAs": _nf(v["dA"]), "dBs": _nf(v["dB"]), "WAs": _nf(WA), "mAs": _nf(v.get("mA", 0)),
                           "MA": _wn(WA * v["dA"]), "W2s": _nf(v.get("W2", 0)), "d2s": _nf(v.get("d2", 0)),
                           "MC": _wn(v.get("W2", 0) * v.get("d2", 0)), "Mt": _wn(WA * v["dA"] + v.get("W2", 0) * v.get("d2", 0))})
    (v["WA"] if "WA" in v else v["mA"] * 10))

_wk("S69-14",
    "Measure each distance from the pivot at the 50 cm mark, not from the end of the rule.\nd1 = 50 − {x1}\nd1 = {d1} cm\n"
    "Balanced, so the clockwise moment equals the anticlockwise moment.\nW1 × d1 = W2 × d2\n{W1} × {d1} = {W2} × d2\n{M1} = {W2} × d2\n"
    "d2 = {M1} ÷ {W2}\nd2 = {d2} cm\nThe second weight hangs on the other side, so add this to 50 cm.\nMark = 50 + {d2}\nMark = {xA} cm",
    lambda v: {"d1": _nf(50 - v["x1"]), "M1": _wn(v["w1"] * (50 - v["x1"])), "d2": _wn(v["w1"] * (50 - v["x1"]) / v["w2"])})

_wk("S69-15",
    "The plank's weight acts at its middle (its centre of gravity).\nHalf the length = {L} ÷ 2\nHalf the length = {half} m\n"
    "Pivot to middle = {half} − {p}\nPivot to middle = {dm} m\nBalanced, so the moment of the force at the left end equals the moment of the weight.\n"
    "F × {p} = {W} × {dm}\nF × {p} = {Mw}\nF = {Mw} ÷ {p}\nF = {xA} N",
    lambda v: {"half": _nf(v["l"] / 2), "dm": _nf(_r(v["l"] / 2 - v["pp"])), "Mw": _wn(v["W"] * (v["l"] / 2 - v["pp"]))})

_wk("S69-17",
    "Measure each distance from the pivot.\nPivot to other end = {L} − {a}\nPivot to other end = {b} m\n"
    "Balanced, so the moment of your force equals the moment of the rock's force.\nF × {b} = {R} × {a}\nF × {b} = {M}\nF = {M} ÷ {b}\nF = {xA} N",
    lambda v: {"b": _nf(_r(v["l"] - v["aa"])), "M": _wn(v["r"] * v["aa"])})

_BM = "Q's moment about P equals the load's moment about P.\nF(Q) × {Ls} = {Ws} × {xm}\nF(Q) × {Ls} = {M}\nF(Q) = {M} ÷ {Ls}\nF(Q) = {xA} N"
_wk("S69-21", {"a": "Take moments about P, so the force from P has no moment.\n" + _BM,
               "b": "Take moments about Q, so the force from Q has no moment.\nLoad to Q = {Ls} − {xm}\nLoad to Q = {y} m\n"
                    "P's moment about Q equals the load's moment about Q.\nF(P) × {Ls} = {Ws} × {y}\nF(P) × {Ls} = {M}\nF(P) = {M} ÷ {Ls}\nF(P) = {xA} N",
               "c": "First the box's weight.\nW = m × g\nW = {mks} × 10\nW = {Ws} N\n{xcs} cm is {xm} m. Take moments about P, so the force from P has no moment.\n" + _BM},
    lambda v: {"Ls": _nf(v["L"]), "Ws": _nf(v["W"]), "xm": _nf(v["x"]), "y": _nf(_r(v["L"] - v["x"])), "mks": _nf(v.get("m", 0)), "xcs": _nf(v.get("xc", 0)),
               "M": _wn(v["W"] * (v["L"] - v["x"] if v["S"] == "P" else v["x"]))})

_wk("S69-25",
    "The beam is light and balanced, so the two upward forces add up to the weight of the load.\nF(P) + F(Q) = load\n{A_} + F(Q) = {W_}\nF(Q) = {W_} − {A_}\nF(Q) = {xA} N",
    lambda v: {"A_": _nf(v["A"]), "W_": _nf(v["W"])})

_wk("S69-23",
    "The graph starts at the load's weight, {W} N: with the load at P, P holds it all. At {x} m from P, the graph shows a force of {FA} N from P.\n"
    "The two upward forces add up to the weight of the load.\nF(P) + F(Q) = load\n{FA} + F(Q) = {W}\nF(Q) = {W} − {FA}\nF(Q) = {xA} N",
    lambda v: {"FA": _nf(_r(v["W"] * (4 - v["xx"]) / 4))})
