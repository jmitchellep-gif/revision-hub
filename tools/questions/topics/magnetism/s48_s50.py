# Magnetism stars S48 (The motor effect: P6.12, P6.13, P6.14), S49 (Induced voltage: P6.15), S50 (Generators: P6.16).
# Exec'd by tools/questions/build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t6/misconceptions.md):
# motor effect confused with induction ('cutting field lines'); forces on the two sides of a coil not said to be opposite;
# commutator 'changes' rather than reverses the current, brushes 'remove dust'; loudspeaker needs a.c. because the current
# reverses; the left-hand rule applied backwards; 'more coils', 'bigger magnet', more scale marks for a more sensitive meter;
# both current and field reversed leaves the force unchanged; 'induced current' instead of induced voltage; fields
# 'interacting' instead of cutting field lines; voltage needs a complete circuit to drive a current; a reversed needle means
# a negative reading; 'moves more' with no speed; a generator's coil turned by the motor effect; transformers to cut a
# generator's output; 'too much current breaks the lamp'.
# Directions are always given in words: to the left / right, towards the top / bottom of the page, into / out of the page.

def r6(x):
    return round(x, 6)


def g(x, n=3):
    """A number as text for worked working: n significant figures, no float noise or trailing zeros, 10 000 and up in groups of three."""
    import math
    x = float(x)
    if x == 0:
        return "0"
    d = n - 1 - math.floor(math.log10(abs(x)))
    y = round(x, d)
    s = "%.*f" % (max(d, 0), y)
    if "." in s:
        s = s.rstrip("0").rstrip(".")
    i, _, f = s.partition(".")
    if len(i.lstrip("-")) > 4:
        i = "{:,}".format(int(i)).replace(",", " ")
    return (i + ("." + f if f else "")).replace("-", "−")


def _split_by(item_id, notes, levels=(1, 2, 3)):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].startswith(item_id):
            for v in it["variants"]:
                v.pop("_b", None)


def _set(item_id, **kw):
    for it in items:
        if it["id"] == item_id:
            it.update(kw)


def _rows(rows, nk=1):
    """Templated options: each row gives opts = [key, ..., (wrong, why), ...]; the first nk are keys."""
    vs = []
    n = len(rows[0]["opts"])
    for r in rows:
        assert len(r["opts"]) == n
        d = {k: v for k, v in r.items() if k != "opts"}
        for i, op in enumerate(r["opts"]):
            if i < nk:
                d["o%d" % i] = op
            else:
                d["o%d" % i], d["y%d" % i] = op
        vs.append(d)
    opts = [o("{o%d}" % i, True) for i in range(nk)] + [o("{o%d}" % i, why="{y%d}" % i) for i in range(nk, n)]
    return opts, vs


def vmcq(id, spec, level, stem, rows, fb, kt, **k):
    opts, vs = _rows(rows)
    mcq(id, spec, level, stem, opts, fb, kt, variants=vs, **k)


def vmulti(id, spec, level, stem, rows, nk, fb, kt, **k):
    opts, vs = _rows(rows, nk)
    multi(id, spec, level, stem, opts, fb, kt, variants=vs, **k)


# ---- directions: right, top of the page, out of the page = +x, +y, +z ----
V = {"right": (1, 0, 0), "left": (-1, 0, 0), "top": (0, 1, 0), "bottom": (0, -1, 0), "out": (0, 0, 1), "into": (0, 0, -1)}
ANS = {"top": "Towards the top of the page", "bottom": "Towards the bottom of the page", "left": "To the left", "right": "To the right",
       "into": "Into the page", "out": "Out of the page"}
LOW = {"top": "towards the top of the page", "bottom": "towards the bottom of the page", "left": "to the left", "right": "to the right",
       "into": "into the page", "out": "out of the page"}
OPP = {"right": "left", "left": "right", "top": "bottom", "bottom": "top", "out": "into", "into": "out"}
WIRE = {"x": "A straight wire lies across the page from left to right.",
        "y": "A straight wire runs up the page, from the bottom to the top.",
        "z": "A straight wire passes through the page at right angles to it."}
AXIS = {"right": "x", "left": "x", "top": "y", "bottom": "y", "out": "z", "into": "z"}
SIDE = {"left": "on its left", "right": "on its right", "top": "on the side towards the top of the page",
        "bottom": "on the side towards the bottom of the page", "out": "in front of the page (nearer to you)", "into": "behind the page (further from you)"}
ENDS = {"left": "its left-hand end", "right": "its right-hand end", "top": "its end nearer the top of the page",
        "bottom": "its end nearer the bottom of the page", "out": "its end in front of the page", "into": "its end behind the page"}


def cross(a, b):
    a, b = V[a], V[b]
    c = (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
    return next(k for k, v in V.items() if v == c)


def poles(B):
    """Field from N to S: the north pole sits on the side the field comes from."""
    return "The wire is between the poles of a magnet: the north pole is %s and the south pole is %s." % (SIDE[OPP[B]], SIDE[B])


def lhr_fb(I, B, F):
    return ("Fleming's left-hand rule: first finger along the field (%s), second finger along the current (%s). "
            "The thumb then gives the force (%s)." % (LOW[B], LOW[I], LOW[F]))


def at_right_angles(what):
    return "That is %s. The force is at right angles to both the field and the current." % what


# =====================================================================
# S48 The motor effect: P6.12 force on a current in a field; motors and loudspeakers
# =====================================================================

typed("S48-01", "P6.12", 1,
      "A wire carrying a current lies between the poles of a magnet, at right angles to the field. The wire is pushed sideways. What is this effect called?",
      "Two words",
      ["motor effect", "the motor effect", "motor principle", "the motor principle", "electric motor effect", "the electric motor effect", "catapult effect", "the catapult effect"],
      ["electromagnetic induction", "induction", "generator effect", "dynamo effect", "electromagnetism", "magnetism", "magnetic effect",
       "left hand rule", "flemings left hand rule", "induced magnetism", "motor", "magnetic force", "repulsion", "attraction"],
      ["motor effect", "The motor effect", "Motor Effect.", "moter effect", "motor efect", "the motor affect", "the electric motor effect",
       "motor effect (force on a current)", "it is the motor effect"],
      ["electromagnetic induction", "induction", "generator effect", "left hand rule", "motor", "magnetism", "not the motor effect", "electromagnetism"],
      "A current-carrying wire at right angles to a magnetic field has a force on it. This is the motor effect, used in electric motors and loudspeakers.",
      ["motor effect"],
      rw={"electromagnetic induction": "Induction is a voltage made by moving a wire through a field. Here a current in a field makes a force: the motor effect.",
          "induction": "Induction is a voltage made by moving a wire through a field. Here a current in a field makes a force: the motor effect.",
          "generator effect": "That is induction, a voltage from movement. Here a current makes movement: the motor effect.",
          "dynamo effect": "A dynamo uses induction. Here a current in a field makes a force: the motor effect.",
          "electromagnetism": "Too general. Name the effect: the motor effect.",
          "magnetism": "Too general. Name the effect: the motor effect.",
          "magnetic effect": "Too general. Name the effect: the motor effect.",
          "left hand rule": "That rule gives the direction of the force. The effect itself is called the motor effect.",
          "flemings left hand rule": "That rule gives the direction of the force. The effect itself is called the motor effect.",
          "induced magnetism": "Induced magnetism is a material becoming a magnet in a field. This is the motor effect.",
          "motor": "Name the effect: the motor effect.",
          "magnetic force": "Name the effect that causes it: the motor effect.",
          "repulsion": "The force comes from the current's field and the magnet's field interacting. The effect is called the motor effect.",
          "attraction": "The force comes from the current's field and the magnet's field interacting. The effect is called the motor effect."},
      accept_if=[["motor", "effect"], ["motor", "principle"], ["catapult", "effect"]],
      reject_words=["not", "generator", "induction", "dynamo"],
      not_with=["S48-09"])

mcq("S48-02", "P6.12", 2, "A wire carrying a current lies between the poles of a magnet, at right angles to the field lines. Why is there a force on the wire?",
    [o("The magnetic field of the current interacts with the field of the magnet.", True),
     o("The wire cuts the field lines of the magnet, and this induces a force on it.",
       why="Cutting field lines is how a voltage is induced, not how this force arises. The current makes its own field, which interacts with the magnet's field."),
     o("The current makes the wire a magnet, which is attracted to the nearer pole.",
       why="The current does make a field round the wire, but the wire isn't pulled towards a pole: the force is at right angles to the field. It comes from the two fields interacting."),
     o("The poles of the magnet are charged, and they attract the electrons.",
       why="Magnetic poles are not electric charges. The current in the wire makes a magnetic field, and this interacts with the magnet's field.")],
    "A current makes a magnetic field around the wire. This field interacts with the magnet's field, so there is a force on the wire: the motor effect.",
    ["motor effect", "magnetic field"])

twotier("S48-03", "P6.12", 2,
        "The coil of a simple d.c. motor lies flat between the poles of a magnet. Its two long sides are at right angles to the field, and a current flows round the coil.",
        "Compare the forces on the two long sides of the coil.",
        [o("They act in opposite directions", True),
         o("They act in the same direction", why="The current goes along one side and comes back along the other, so the forces are in opposite directions."),
         o("Only one side has a force on it", why="The same current flows all the way round the coil, so both long sides have a force on them.")],
        "Why?",
        [o("The current flows along one side and back along the other.", True, sup="They act in opposite directions"),
         o("One side is nearer the north pole, the other nearer the south pole.",
           why="The field between the poles points the same way at both sides. What differs is the direction of the current.", sup="They act in opposite directions"),
         o("The current flows in the same direction in both sides.",
           why="Follow the current round the coil: it goes along one side and back along the other, so the directions are opposite.", sup="They act in the same direction"),
         o("The current flows through only one side at a time.",
           why="The current flows all the way round the coil, through both sides at once.", sup="Only one side has a force on it")],
        "The current goes along one side of the coil and back along the other. By Fleming's left-hand rule the forces are opposite: one side is pushed up and the other down, so the coil turns.",
        ["motor effect", "coil", "Fleming's left-hand rule"], not_with=["S48-11"])

_CB = ["To reverse the current in the coil every half turn", "To press on the turning ring and carry current to the coil",
       "To keep the coil turning at a steady speed", "To hold the coil in place as it turns"]
cols("S48-04", "P6.12", 1, "A simple d.c. motor has a split-ring commutator and two brushes. What is the job of each part? Choose one answer in each column.",
     [("Split-ring commutator", [o(_CB[0], True),
                                 o(_CB[1], why="That is the brushes' job. The split ring swaps the coil's connections every half turn, which reverses the current in the coil."),
                                 o(_CB[2], why="Neither part controls the speed. The split ring reverses the current every half turn so the coil keeps turning the same way."),
                                 o(_CB[3], why="The axle holds the coil. The split ring reverses the current in the coil every half turn.")]),
      ("Brushes", [o(_CB[0], why="That is the split ring's job. The brushes press on the split ring to carry current to and from the coil."),
                   o(_CB[1], True),
                   o(_CB[2], why="Neither part controls the speed. The brushes press on the split ring to carry current to and from the coil."),
                   o(_CB[3], why="The axle holds the coil, not the brushes. They are sliding contacts that carry current to and from the coil.")])],
     "The brushes press on the split ring and carry current to and from the turning coil. Every half turn the split ring swaps contacts, reversing the current in the coil, so the coil keeps turning the same way.",
     ["split-ring commutator", "brushes", "d.c. motor"])

typed("S48-05", "P6.12", 1, "In a simple d.c. motor, which part reverses the current in the coil every half turn?", "One or two words",
      ["split ring commutator", "split-ring commutator", "commutator", "split ring", "split rings", "the commutator", "split ring commutators",
       "commutator ring", "split commutator", "the split ring"],
      ["brushes", "brush", "slip rings", "slip ring", "coil", "armature", "magnet", "switch", "battery", "cell", "axle", "carbon brushes",
       "rectifier", "transformer", "diode"],
      ["split ring commutator", "Split-ring commutator", "commutator", "the commutator.", "split ring", "comutator", "commutater",
       "split-ring", "a split ring commutator", "the split ring commutator"],
      ["brushes", "slip rings", "coil", "switch", "magnet", "the brushes", "not the commutator", "battery"],
      "The split-ring commutator turns with the coil. Every half turn the brushes swap halves, which reverses the current in the coil, so the coil keeps turning the same way.",
      ["split-ring commutator", "d.c. motor"],
      rw={"brushes": "The brushes press on the split ring to carry the current. The split ring (commutator) reverses it.",
          "brush": "The brushes press on the split ring to carry the current. The split ring (commutator) reverses it.",
          "carbon brushes": "The brushes press on the split ring to carry the current. The split ring (commutator) reverses it.",
          "slip rings": "Slip rings are whole rings that never swap the connections. A d.c. motor uses a split-ring commutator.",
          "slip ring": "Slip rings are whole rings that never swap the connections. A d.c. motor uses a split-ring commutator.",
          "coil": "The coil is the part the current flows round. The part that reverses it is the split-ring commutator.",
          "armature": "That is the turning part with the coil. The part that reverses the current is the split-ring commutator.",
          "magnet": "The magnet gives the field. The part that reverses the current is the split-ring commutator.",
          "switch": "No switch is used. The split-ring commutator reverses the current as it turns.",
          "battery": "The battery supplies a current in one direction. The split-ring commutator reverses it in the coil.",
          "cell": "The cell supplies a current in one direction. The split-ring commutator reverses it in the coil.",
          "axle": "The axle just carries the coil. The split-ring commutator reverses the current.",
          "rectifier": "A rectifier does the opposite job in other circuits. In a motor, the split-ring commutator reverses the current.",
          "transformer": "A transformer changes a.c. voltages. In a motor, the split-ring commutator reverses the current.",
          "diode": "A diode lets current through one way only. In a motor, the split-ring commutator reverses the current."},
      accept_if=[["commutator"], ["split", "ring"], ["splitring"]],
      reject_words=["slip", "not", "brush", "brushes"],
      not_with=["S48-04", "S48-63"], model="split-ring commutator")

twotier("S48-06", "P6.12", 3,
        "A student builds a d.c. motor, but joins each end of the coil to its own complete metal ring instead of a split-ring commutator. "
        "The brushes press on the rings. The coil starts flat, in line with the field, and the supply is switched on.",
        "What does the coil do?",
        [o("It turns past upright, rocks, then stops upright", True),
         o("It keeps turning in the same direction, but more slowly",
           why="It cannot keep turning: once past upright, the forces push it back, because the current in each side never reverses."),
         o("It stays flat, in line with the field, and does not move",
           why="At the start the forces on the two sides are opposite, so they do turn the coil, up to and past upright.")],
        "Why?",
        [o("The current in each side never reverses, so the forces push it back.", True,
           sup="It turns past upright, rocks, then stops upright"),
         o("The forces on the two sides are equal and opposite, so they cancel out.",
           why="They are equal and opposite, but they act on opposite sides of the coil, so at first they turn it.", sup="It stays flat, in line with the field, and does not move"),
         o("Without a split ring, no current can reach the coil through the brushes.",
           why="The brushes still touch the rings, so current flows. It just never reverses.", sup="It stays flat, in line with the field, and does not move"),
         o("The rings still reverse the current, but less smoothly than a split ring.",
           why="Whole rings never swap the connections, so the current in each side always flows the same way.", sup="It keeps turning in the same direction, but more slowly")],
        "Without a split ring the current in each side never reverses. The coil turns to upright, overshoots, and the forces then push it back, so it rocks and stops upright. The split ring reverses the current every half turn so the turning continues.",
        ["split-ring commutator", "d.c. motor", "coil"], not_with=["S48-05"])

twotier("S48-07", "P6.12", 2, "A loudspeaker has a coil fixed to a paper cone. The coil sits in the field of a permanent magnet.",
        "Which type of current must flow in the coil to make a steady note?",
        [o("Alternating current (a.c.)", True),
         o("Direct current (d.c.)", why="A current in one direction gives a force in one direction: the cone moves once and stays there, so no note is made."),
         o("Either type works equally well", why="Only a current that keeps reversing makes the force keep reversing, so the cone vibrates.")],
        "Why?",
        [o("Each time it reverses, the force on the coil reverses too.", True, sup="Alternating current (a.c.)"),
         o("It keeps reversing, so the magnet's poles keep swapping over.",
           why="The permanent magnet's poles never swap. The current in the coil reverses, so the force on the coil reverses.", sup="Alternating current (a.c.)"),
         o("Its direction never changes, so the force pushes the cone steadily.",
           why="A steady force pushes the cone out once and holds it. Sound needs the cone to vibrate back and forth.", sup="Direct current (d.c.)"),
         o("Any current makes a force on the coil, and a force is all that is needed.",
           why="A force in one direction moves the cone only once. Sound needs the force to keep reversing.", sup="Either type works equally well")],
        "In a loudspeaker the current in the coil interacts with the magnet's field, so there is a force on the coil. With a.c. the current keeps reversing, so the force keeps reversing and the coil and cone vibrate, making sound waves.",
        ["loudspeaker", "alternating current", "motor effect"], not_with=["S48-08"])

mcq("S48-08", "P6.12", 3, "A loudspeaker's coil is connected to a steady d.c. supply instead of its usual signal. The supply is switched on and left on. What does the cone do?",
    [o("It moves once, then stays in its new position", True),
     o("It vibrates back and forth, making a steady note", why="To vibrate, the force must keep reversing. A steady d.c. current gives a steady force in one direction."),
     o("It stays still, as d.c. makes no force on the coil", why="A d.c. current in the field does have a force on it, so the cone moves. The force just never reverses."),
     o("It vibrates back and forth faster than with a.c.", why="A d.c. current never reverses, so the force never reverses and the cone cannot vibrate at all.")],
    "A steady current in one direction gives a steady force in one direction. The cone is pushed out once and held there, so no sound is made. A loudspeaker needs a.c., which keeps reversing the force.",
    ["loudspeaker", "direct current", "motor effect"], not_with=["S48-07"])

multi("S48-09", "P6.12", 1, "Which of these devices use the motor effect? Choose all that apply.",
      [o("A loudspeaker", True), o("An electric fan", True), o("An electric drill", True),
       o("A bicycle dynamo", why="A dynamo uses electromagnetic induction: movement induces a voltage. The motor effect is the opposite: a current makes movement."),
       o("A filament lamp", why="A lamp uses the heating effect of a current: the filament gets hot and glows. Nothing is pushed by a magnetic field."),
       o("An electric kettle", why="A kettle uses the heating effect of a current. There is no magnet in it.")],
      "The motor effect turns a current into movement: in an electric motor (fans, drills) or a loudspeaker. A dynamo does the reverse, and lamps and kettles use the heating effect of a current.",
      ["motor effect", "electric motor", "loudspeaker"], not_with=["S48-01"])

mcq("S48-10", "P6.12", 2, "A loudspeaker is playing a note. The frequency of the alternating current in its coil is increased, and the size of the current stays the same. What happens?",
    [o("The cone vibrates more times each second, so the note is higher.", True),
     o("The cone vibrates more times each second, so the note is louder.", why="More vibrations each second means a higher frequency, which we hear as a higher note. Loudness depends on how far the cone moves."),
     o("The cone vibrates with bigger movements, so the note is higher.", why="The size of the current is the same, so the force and the movements are the same size. They just happen more often."),
     o("The cone vibrates with bigger movements, so the note is louder.", why="The size of the current is the same, so the movements are the same size. The current reverses more often, so the cone vibrates more often.")],
    "The force on the coil reverses every time the current reverses, so the cone vibrates at the same frequency as the a.c. Higher frequency, higher note.",
    ["loudspeaker", "frequency", "alternating current"])

spot("S48-11", "P6.12", 2, "A student explains how a simple d.c. motor turns.",
     ["The current in the coil makes a magnetic field around it.",
      "This field interacts with the field of the permanent magnet.",
      "So there is a force on each long side of the coil, both in the same direction.",
      "These forces make the coil turn.",
      "Every half turn, the commutator reverses the current in the coil."], 2,
     [o("The forces on the two long sides act in opposite directions, as their currents flow opposite ways.", True),
      o("The forces on the two long sides act in opposite directions, as they are next to opposite poles.",
        why="The field between the poles points the same way at both sides. The forces are opposite because the currents in the two sides are opposite."),
      o("The forces on the two long sides act in the same direction, as their currents flow opposite ways.",
        why="Opposite currents in the same field give opposite forces. Two forces in the same direction would push the coil sideways, not turn it."),
      o("The forces on the two long sides act in the same direction, as they are next to opposite poles.",
        why="Forces in the same direction cannot turn the coil. The currents in the two sides are opposite, so the forces are opposite.")],
     "The current goes along one long side and back along the other, so the forces on them are opposite: one side is pushed up and the other down. That turns the coil. Forces in the same direction would not turn it.",
     ["d.c. motor", "motor effect", "coil"], not_with=["S48-03", "S48-04", "S48-05"])

spot("S48-12", "P6.12", 2, "A student explains how a loudspeaker makes sound.",
     ["An alternating current flows in the coil.",
      "The coil cuts the field lines of the magnet, which induces a force on it.",
      "The current keeps reversing, so the force on the coil keeps reversing.",
      "The coil and cone vibrate back and forth, making sound waves."], 1,
     [o("The coil's magnetic field interacts with the magnet's field, so there is a force on the coil.", True),
      o("The coil's magnetic field interacts with the magnet's field, so a voltage is induced across it.",
        why="Interacting fields give a force (the motor effect). A voltage induced across the coil is not what drives the cone."),
      o("The coil moves through the magnet's field lines, so a voltage is induced across it.",
        why="That is induction, and an induced voltage isn't what drives the cone. The cone moves because of a force: the coil's field interacts with the magnet's field."),
      o("The coil moves through the magnet's field lines, so there is a force on the coil.",
        why="Moving through field lines describes induction. The force comes from the current's field interacting with the magnet's field.")],
     "A loudspeaker uses the motor effect, not induction: the field of the current in the coil interacts with the magnet's field, giving a force on the coil. As the a.c. reverses, the force reverses and the cone vibrates.",
     ["loudspeaker", "motor effect"], not_with=["S48-02", "S48-07"])

# =====================================================================
# P6.13 Fleming's left-hand rule
# =====================================================================

rows = []
for b, I, B in [(0, "right", "into"), (0, "left", "top"), (0, "into", "right"), (0, "top", "out"), (0, "out", "top"),
                (1, "right", "top"), (1, "into", "left"), (1, "top", "into"), (1, "left", "into"), (1, "top", "right"),
                (2, "right", "bottom"), (2, "out", "right"), (2, "left", "into"), (2, "top", "left"), (2, "into", "top")]:
    F = cross(I, B)
    if b == 0:
        txt = "%s The current in it flows %s. The wire is in a magnetic field that points %s." % (WIRE[AXIS[I]], LOW[I], LOW[B])
    elif b == 1:
        txt = "%s The current in it flows %s. %s" % (WIRE[AXIS[I]], LOW[I], poles(B))
    else:
        e1, e2 = ENDS[OPP[I]], ENDS[I]
        txt = "%s %s is connected to the positive terminal of a cell, and %s to the negative terminal. %s" % (WIRE[AXIS[I]], e1[0].upper() + e1[1:], e2, poles(B))
    fb = lhr_fb(I, B, F)
    if b >= 1:
        fb = "The field goes from the north pole to the south pole: %s. " % LOW[B] + fb
    if b == 2:
        fb = "The current flows from the positive terminal round to the negative terminal: %s. " % LOW[I] + fb
    rows.append({"txt": txt, "fb": fb, "_b": b, "opts": [
        ANS[F],
        (ANS[OPP[F]], "That is the opposite way. Use your left hand: first finger along the field (%s), second finger along the current (%s). Your thumb then points %s." % (LOW[B], LOW[I], LOW[F])),
        (ANS[B], at_right_angles("the direction of the magnetic field")),
        (ANS[OPP[B]], at_right_angles("along the field lines, against the field")),
        (ANS[I], at_right_angles("the direction of the current")),
        (ANS[OPP[I]], at_right_angles("along the wire, against the current"))]})
vmcq("S48-13", "P6.13", 2, "{txt} Which way is the force on the wire?", rows, "{fb}",
     ["Fleming's left-hand rule", "motor effect"])
_split_by("S48-13", notes=("field direction given", "field from the magnet's poles", "current from the cell's terminals"))

rows = []
for I, B, F0 in [("left", "into", None), ("out", "right", None), ("bottom", "out", None), ("into", "top", None)]:
    F = cross(I, B)
    rows.append({"txt": "%s It is in a magnetic field that points %s. The force on the wire is %s." % (WIRE[AXIS[I]], LOW[B], LOW[F]),
                 "fb": lhr_fb(I, B, F) + " So the current flows %s." % LOW[I], "opts": [
        ANS[I],
        (ANS[OPP[I]], "With the current that way, the left-hand rule gives a force %s, the opposite of the force here." % LOW[OPP[F]]),
        (ANS[F], "That is the direction of the force. The current flows along the wire, at right angles to the force."),
        (ANS[OPP[F]], "The current flows along the wire, and the wire is at right angles to the force."),
        (ANS[B], "That is the direction of the field. The current flows along the wire, at right angles to the field."),
        (ANS[OPP[B]], "That is along the field lines. The current flows along the wire, at right angles to the field.")]})
vmcq("S48-14", "P6.13", 2, "{txt} Which way does the current flow in the wire?", rows, "{fb}", ["Fleming's left-hand rule", "current"])

SIDEANS = {"left": "To the left of the wire", "right": "To the right of the wire", "top": "Towards the top of the page",
           "bottom": "Towards the bottom of the page", "out": "In front of the page (nearer to you)", "into": "Behind the page (further from you)"}
rows = []
for I, F in [("right", "top"), ("into", "left"), ("top", "out"), ("left", "into")]:
    B = cross(F, I)
    assert cross(I, B) == F
    rows.append({"txt": "%s The current in it flows %s. It sits between the poles of a magnet, and the force on it is %s." % (WIRE[AXIS[I]], LOW[I], LOW[F]),
                 "fb": "Point your left hand's second finger %s (current) and thumb %s (force). Your first finger points %s: that is the field, which goes from north to south. So the north pole is %s." % (LOW[I], LOW[F], LOW[B], SIDE[OPP[B]]),
                 "opts": [
        SIDEANS[OPP[B]],
        (SIDEANS[B], "That is where the south pole is. The field points %s, and field lines go from the north pole to the south pole." % LOW[B]),
        (SIDEANS[F], "The poles sit across the field, and the field is at right angles to the force as well as to the current."),
        (SIDEANS[OPP[F]], "The poles sit across the field, and the field is at right angles to the force as well as to the current."),
        (SIDEANS[I], "That is along the wire. The field, and so the line between the poles, is at right angles to the current."),
        (SIDEANS[OPP[I]], "That is along the wire. The field, and so the line between the poles, is at right angles to the current.")]})
vmcq("S48-15", "P6.13", 3, "{txt} Where is the north pole of the magnet?", rows, "{fb}", ["Fleming's left-hand rule", "magnetic field"])

_FG = ["Force (motion)", "Magnetic field", "Current", "Voltage"]
cols("S48-16", "P6.13", 1, "In Fleming's left-hand rule, what does each digit of the left hand point along? Choose one answer in each column.",
     [("Thumb", [o(_FG[0], True), o(_FG[1], why="The first finger shows the field. The thumb shows the force (the motion)."),
                 o(_FG[2], why="The second finger shows the current. The thumb shows the force (the motion)."),
                 o(_FG[3], why="Voltage has no direction in the rule. The thumb shows the force (the motion).")]),
      ("First finger", [o(_FG[0], why="The thumb shows the force. First finger, field."), o(_FG[1], True),
                        o(_FG[2], why="The second finger shows the current. First finger, field."),
                        o(_FG[3], why="Voltage is not part of the rule. First finger, field.")]),
      ("Second finger", [o(_FG[0], why="The thumb shows the force. Second finger, current."),
                         o(_FG[1], why="The first finger shows the field. Second finger, current."), o(_FG[2], True),
                         o(_FG[3], why="Voltage is not part of the rule. Second finger, current.")])],
     "Hold the thumb, first finger and second finger of your left hand at right angles. First finger: field (north to south). Second finger: current (positive to negative). Thumb: force, the motion.",
     ["Fleming's left-hand rule"])

rows = []
for l, r in [("top", "bottom"), ("bottom", "top")]:
    turn = "Clockwise" if l == "top" else "Anticlockwise"
    other = "Anticlockwise" if turn == "Clockwise" else "Clockwise"
    rows.append({"l": LOW[l], "r": LOW[r], "opts": [
        turn,
        (other, "The left-hand side moves %s and the right-hand side moves %s. Picture a clock hand with those ends: it turns %s." % (LOW[l], LOW[r], turn.lower())),
        ("It does not turn, as the two forces are equal and opposite",
         "Equal and opposite forces cancel only if they act along the same line. These act at opposite ends of the coil, so together they turn it."),
        ("It moves %s without turning" % LOW[l], "Only one side is pushed %s. The other side is pushed the opposite way, so the coil turns." % LOW[l])]})
vmcq("S48-17", "P6.13", 2, "You look along the axle of a motor, so you see its coil edge-on, as a line across the page. "
     "The force on the left-hand side of the coil is {l}. The force on the right-hand side is {r}. Which way does the coil turn, as you see it?",
     rows, "The two sides are pushed in opposite directions at opposite ends, so the coil turns. Left side {l}, right side {r}: think of where each end of the line goes.",
     ["motor effect", "coil"], not_with=["S48-18", "S48-64"])

rows = []
for N, Il in [("left", "into"), ("left", "out"), ("right", "into"), ("right", "out")]:
    B = OPP[N]
    Ir = OPP[Il]
    Fl, Fr = cross(Il, B), cross(Ir, B)
    tau = -V[Fl][1] + V[Fr][1]   # left side at x = -1, right side at x = +1; +z is towards you
    turn = "Anticlockwise" if tau > 0 else "Clockwise"
    other = "Clockwise" if turn == "Anticlockwise" else "Anticlockwise"
    rows.append({"N": SIDE[N].replace("on its ", "on the "), "S": SIDE[B].replace("on its ", "on the "), "Il": LOW[Il], "Ir": LOW[Ir],
                 "fb": "The field points %s (north to south). Left-hand rule: the left side (current %s) is pushed %s, and the right side (current %s) is pushed %s. So the coil turns %s." % (
                     LOW[B], LOW[Il], LOW[Fl], LOW[Ir], LOW[Fr], turn.lower()),
                 "opts": [
        turn,
        (other, "Use the left-hand rule on each side: the left side is pushed %s and the right side %s, which turns the coil %s." % (LOW[Fl], LOW[Fr], turn.lower())),
        ("It does not turn, as the two forces are equal and opposite",
         "The forces are equal and opposite, but they act at opposite ends of the coil, so together they turn it."),
        ("It moves %s without turning" % LOW[Fl], "That is only the force on the left side. The right side is pushed %s, so the coil turns." % LOW[Fr])]})
vmcq("S48-18", "P6.13", 3, "A motor's coil sits between the poles of a magnet: the north pole is {N} and the south pole is {S}. "
     "You look along the axle, so you see the coil edge-on, as a line across the page with one long side at each end. "
     "The current flows {Il} in the left-hand side and {Ir} in the right-hand side. Which way does the coil start to turn, as you see it?",
     rows, "{fb}", ["Fleming's left-hand rule", "motor effect", "coil"], not_with=["S48-17", "S48-64"])

# =====================================================================
# P6.14 what changes the size and direction of the force
# =====================================================================

_EF = ["The same size and direction", "The same size, but reversed", "Bigger, in the same direction", "Bigger, and reversed"]
cols("S48-19", "P6.14", 2, "A wire carrying a current lies at right angles to the field between the poles of a magnet. There is a force on it. "
     "What happens to the force after each change? Choose one answer in each column.",
     [("The current is reversed", [o(_EF[0], why="Reversing the current reverses the force. Its size stays the same."), o(_EF[1], True),
                                   o(_EF[2], why="The size of the current is unchanged, so the force is the same size. Only its direction reverses."),
                                   o(_EF[3], why="The direction reverses, but the current is the same size, so the force is too.")]),
      ("The current is reversed and the poles are swapped", [o(_EF[0], True),
                                   o(_EF[1], why="Each change reverses the force on its own. Doing both reverses it twice, back to the start."),
                                   o(_EF[2], why="Nothing has made the current or the field bigger, so the force is the same size."),
                                   o(_EF[3], why="Neither the current nor the field is bigger, and two reversals cancel out.")]),
      ("The current is increased", [o(_EF[0], why="A bigger current gives a bigger force."),
                                    o(_EF[1], why="The current still flows the same way, so the force does too. It just gets bigger."),
                                    o(_EF[2], True),
                                    o(_EF[3], why="The current is bigger but not reversed, so the force is bigger in the same direction.")])],
     "A bigger current or a stronger field gives a bigger force. Reversing the current or the field reverses the force; reversing both leaves it as it was.",
     ["motor effect", "current", "magnetic field"], not_with=["S48-20"])

twotier("S48-20", "P6.14", 2,
        "A wire between the poles of a magnet has a force on it towards the top of the page. A student reverses the current, and also turns the magnet round so its poles swap sides.",
        "Which way is the force now?",
        [o("Towards the top of the page", True),
         o("Towards the bottom of the page", why="Reversing the current reverses the force, but swapping the poles reverses it again."),
         o("There is no force now", why="The current still flows at right angles to a field, so there is still a force. The two changes reverse its direction twice.")],
        "Why?",
        [o("Each change reverses the force, so the second undoes the first.", True, sup="Towards the top of the page"),
         o("Only the current decides the direction, so reversing it reverses the force.",
           why="The field direction matters too. Swapping the poles reverses the field, which reverses the force back.", sup="Towards the bottom of the page"),
         o("Only the field decides the direction, so swapping the poles reverses the force.",
           why="The current direction matters too. Reversing it reverses the force back.", sup="Towards the bottom of the page"),
         o("The two changes push in opposite ways, so the forces on the wire cancel.",
           why="There is still one force on the wire. Its direction has been reversed twice, so it points the way it did at the start.", sup="There is no force now")],
        "Reversing the current reverses the force. Reversing the field also reverses the force. Doing both reverses it twice, so the force is in the same direction as before.",
        ["motor effect", "Fleming's left-hand rule"], not_with=["S48-19"])

multi("S48-21", "P6.14", 2, "Which changes would make a simple d.c. motor turn faster? Choose all that apply.",
      [o("Use a higher-voltage supply", True),
       o("Use a stronger magnet", True),
       o("Use a coil with more turns of wire", True),
       o("Use a bigger cell of the same voltage", why="The voltage is the same, so the current and the forces on the coil are the same. A bigger cell just lasts longer."),
       o("Reverse the connections to the cell", why="Reversing the current reverses the forces, so the motor turns the other way at the same speed."),
       o("Use a longer axle for the coil", why="The axle only holds the coil. A longer one doesn't change the current, the field or the forces on the coil.")],
      "A bigger force turns the coil faster. The force is bigger with a bigger current (from a higher voltage), a stronger magnetic field, or more turns on the coil (each turn adds its own force). Reversing the current or the field only reverses the direction.",
      ["d.c. motor", "motor effect", "current"], not_with=["S48-22", "S48-62"])

typed("S48-22", "P6.14", 2,
      "A loudspeaker's cone only moves a little. The same magnet must be used. State one change to the coil, or to the current in it, that would make the force on the coil bigger.",
      "A short phrase",
      ["more turns", "more turns on the coil", "increase the number of turns", "use more turns of wire", "more turns of wire",
       "bigger current", "larger current", "more current", "greater current", "higher current", "increase the current", "increase the current in the coil",
       "larger voltage", "bigger voltage", "higher voltage", "increase the voltage", "larger voltage across the coil", "more coils of wire"],
      ["more coils", "add more coils", "iron core", "add an iron core", "bigger magnet", "stronger magnet", "thicker wire", "fewer turns", "less current",
       "smaller current", "lower voltage", "bigger cone", "increase the number of coils", "use ac", "use dc", "reverse the current", "longer wire", "make the coil bigger", "bigger coil"],
      ["more turns", "Use more turns on the coil.", "increase the current", "a bigger current", "higher voltage", "Increase the voltage across the coil",
       "more turns of wire on the coil", "increase the number of turns on the coil", "use a larger current", "put a bigger current through it",
       "increase current", "more tirns", "incrase the current", "a greater current in the coil", "more current through the coil",
       "increase the potential difference", "use a bigger p.d.", "more windings", "increase the number of windings", "use a stronger current",
       "a higher p.d. across the coil", "more windings on the coil", "more loops", "more loops of wire", "increase the number of loops"],
      ["more coils", "iron core", "bigger magnet", "stronger magnet", "fewer turns", "less current", "reverse the current", "bigger coil", "use a magnet",
       "not more turns", "decrease the current", "lower the voltage", "lower p.d.", "fewer windings", "reduce the potential difference"],
      "The force on the coil is bigger with a bigger current (from a bigger voltage) or more turns on the coil, as each turn has its own force. A stronger magnet would also work, but the magnet here must stay the same.",
      ["motor effect", "loudspeaker", "current"],
      rw={"more coils": "Say more turns on the coil. 'More coils' could mean extra separate coils.",
          "increase the number of coils": "Say more turns on the coil. 'More coils' could mean extra separate coils.",
          "add more coils": "Say more turns on the coil. 'More coils' could mean extra separate coils.",
          "iron core": "The question asks for a change to the coil or the current in it: more turns or a bigger current.",
          "add an iron core": "The question asks for a change to the coil or the current in it: more turns or a bigger current.",
          "bigger magnet": "The magnet must stay the same, and bigger does not always mean stronger. Change the coil or the current.",
          "stronger magnet": "That would work, but the question keeps the same magnet. Change the coil or the current.",
          "thicker wire": "The force depends on the current and the number of turns, not the thickness of the wire.",
          "fewer turns": "Fewer turns means less force. Use more turns.",
          "less current": "Less current means less force. Use a bigger current.",
          "smaller current": "A smaller current means less force. Use a bigger current.",
          "lower voltage": "A lower voltage drives a smaller current, so less force. Use a bigger voltage.",
          "bigger cone": "That doesn't change the force on the coil. Make the current bigger or add turns.",
          "use ac": "It already uses a.c. To make the force bigger, make the current bigger or add turns.",
          "use dc": "With d.c. the force never reverses, so the cone can't vibrate. Make the current bigger or add turns.",
          "reverse the current": "Reversing the current reverses the force; it doesn't make it bigger.",
          "longer wire": "Say what changes: more turns on the coil (each turn adds force).",
          "make the coil bigger": "A bigger coil with the same number of turns and the same current doesn't give more force here. Say more turns or a bigger current.",
          "bigger coil": "A bigger coil with the same number of turns and the same current doesn't give more force here. Say more turns or a bigger current."},
      accept_if=[["more", "turns"], ["increase", "turns"], ["extra", "turns"], ["number", "turns"], ["more", "current"], ["bigger", "current"],
                 ["larger", "current"], ["higher", "current"], ["greater", "current"], ["increase", "current"], ["increasing", "current"],
                 ["more", "voltage"], ["bigger", "voltage"], ["larger", "voltage"], ["higher", "voltage"], ["greater", "voltage"],
                 ["increase", "voltage"], ["increasing", "voltage"], ["more", "coils", "wire"],
                 ["increase", "potential"], ["increasing", "potential"], ["bigger", "potential"], ["larger", "potential"], ["higher", "potential"],
                 ["greater", "potential"], ["more", "potential"], ["increase", "pd"], ["increasing", "pd"], ["bigger", "pd"], ["larger", "pd"],
                 ["higher", "pd"], ["greater", "pd"], ["more", "pd"], ["more", "windings"], ["number", "windings"], ["increase", "windings"],
                 ["extra", "windings"], ["stronger", "current"], ["more", "loops"], ["increase", "loops"], ["number", "loops"], ["extra", "loops"]],
      reject_words=["fewer", "less", "smaller", "lower", "decrease", "reduce", "magnet", "core", "iron", "not", "reverse"],
      not_with=["S48-21", "S48-62"], model="More turns on the coil")

multi("S48-23", "P6.14", 3, "A moving-coil ammeter has a coil between the poles of a magnet. A current in the coil makes it turn against a spring, which moves a pointer. "
      "Which changes would make the pointer move further for the same current? Choose all that apply.",
      [o("Wind extra turns onto the coil", True),
       o("Use a stronger magnet", True),
       o("Move the magnet's poles closer to the coil", True),
       o("Add more marks to the scale", why="Extra marks make the scale easier to read, but the pointer still moves the same distance for the same current."),
       o("Make the pointer thinner", why="A thinner pointer is easier to read, but the force on the coil, and so the movement, is the same."),
       o("Use thicker wire", why="The force depends on the current, the field and the number of turns. Thicker wire changes none of these.")],
      "For the same current, a bigger force turns the coil further. More turns, a stronger magnet, or the poles closer together (a stronger field at the coil) all give a bigger force. The meter detects the current; it does not make it.",
      ["motor effect", "magnetic field", "current"])

rows = []
for F5, I1, I2 in [(60, 1.0, 3.0), (80, 1.5, 4.5), (50, 1.0, 4.0), (40, 2.0, 5.0), (70, 0.5, 3.5), (60, 2.5, 4.5)]:
    s = F5 / 5
    rows.append({"F5": F5, "s": s, "I1": "%.1f" % I1, "I2": "%.1f" % I2, "F1": r6(s * I1), "F2": r6(s * I2), "answer": r6(s * (I2 - I1)),
                 "F1s": g(s * I1), "F2s": g(s * I2), "ans": g(s * (I2 - I1))})
numeric("S48-24", "P6.14", 2, "A wire is held at right angles to a magnetic field. The graph shows the force on the wire against the current in it. "
        "The current is increased from {I1} A to {I2} A. Use the graph to find how much the force increases.", "mN", rows,
        "Read the force at each current: {F1s} mN at {I1} A and {F2s} mN at {I2} A. Then subtract.\nIncrease = {F2s} − {F1s}\nIncrease = {ans} mN\nThe straight line through the origin shows that the force is proportional to the current.",
        ["motor effect", "current", "proportional"], wrong_from=["s*I2", "s*I1", "s*(I2+I1)", "F5"], tol=dict(abs=2),
        graph=dict(kind="line", xlabel="current in A", ylabel="force in mN", xmax=5, ymax=80, xstep=0.5, ystep=10,
                   lines=[dict(pts=[[0, 0], [5, "{F5}"]])]))

mcq("S48-25", "P6.14", 3, "A wire carries a current at right angles to a magnetic field, and there is a force on it. "
    "The wire is turned so that the current flows along the field lines (parallel to the field). What happens to the force?",
    [o("It becomes zero", True),
     o("It stays the same", why="The force depends on the angle between the current and the field. Along the field lines there is no force."),
     o("It reverses direction", why="Reversing the current or the field reverses the force. Turning the wire to lie along the field removes the force."),
     o("It becomes bigger", why="The force is biggest when the current is at right angles to the field. Along the field lines it is zero.")],
    "There is a force only when the current cuts across the field. It is biggest at right angles to the field and zero when the current flows along the field lines.",
    ["motor effect", "magnetic field"])

rows = [{"opts": ["Reversing the connections to the cell",
                  ("Reversing the cell and swapping the magnet's poles", "Each change reverses the forces, so doing both leaves the motor turning the same way."),
                  ("Using a stronger magnet", "A stronger field makes the forces bigger, so the motor turns faster the same way."),
                  ("Reversing the coil's starting position", "However the coil starts, the split ring sends the current the same way round relative to the field, so the motor turns the same way.")]},
        {"opts": ["Swapping the positions of the magnet's poles",
                  ("Reversing the cell and swapping the magnet's poles", "Each change reverses the forces, so doing both leaves the motor turning the same way."),
                  ("Using a bigger current", "A bigger current makes the forces bigger, so the motor turns faster the same way."),
                  ("Reversing the coil's starting position", "However the coil starts, the split ring sends the current the same way round relative to the field, so the motor turns the same way.")]}]
vmcq("S48-26", "P6.14", 2, "Which change would make a simple d.c. motor turn the opposite way?", rows,
     "Reversing either the current or the field reverses the forces on the coil, so the motor turns the other way. Reversing both leaves it turning the same way.",
     ["d.c. motor", "motor effect"], not_with=["S48-62", "S48-19", "S48-20"])

# ---- Spot the error practice set ----
spot("S48-61", "P6.13", 2, "A straight wire passes through the page at right angles to it, with the current flowing into the page. The north pole of a magnet is to the left of the wire and the south pole to the right. A student finds the force on the wire.",
     ["Field: from north to south, so to the right.",
      "Current: into the page.",
      "Left hand: first finger into the page, second finger to the right.",
      "Thumb: towards the top of the page."], 2,
     [o("Left hand: first finger to the right, second finger into the page.", True),
      o("Right hand: first finger to the right, second finger into the page.", why="The motor effect uses the left hand. The right hand gives the opposite direction."),
      o("Right hand: first finger to the left, second finger into the page.", why="Two mistakes that happen to cancel: wrong hand and the field reversed. Use the left hand, first finger along the field (to the right)."),
      o("Left hand: first finger to the left, second finger into the page.", why="Line 1 is right: the field goes from north to south, which is to the right here.")],
     "The first finger is the field and the second finger is the current. With the first finger to the right and the second into the page, the left thumb points towards the bottom of the page. The student swapped the two fingers.",
     ["Fleming's left-hand rule"], carried=[3], practice=True)

spot("S48-62", "P6.14", 2, "A student plans how to make a simple d.c. motor turn faster.",
     ["The force on each side of the coil must be bigger.",
      "I could reverse the connections to the cell.",
      "I could use a stronger magnet.",
      "I could use more turns of wire on the coil."], 1,
     [o("I could increase the current in the coil.", True),
      o("I could swap the poles of the magnet round.", why="Reversing the field reverses the forces: the motor turns the other way at the same speed."),
      o("I could use a bigger cell of the same voltage.", why="The voltage is the same, so the current and the forces are the same. A bigger cell just lasts longer."),
      o("I could add a resistor to the circuit.", why="A resistor makes the current smaller, so the forces are smaller and the coil turns more slowly.")],
     "Reversing the cell reverses the current, which only reverses the direction the motor turns. A bigger current gives bigger forces, so the coil turns faster.",
     ["d.c. motor", "motor effect"], practice=True)

spot("S48-63", "P6.12", 2, "A student explains what the split-ring commutator and brushes do in a d.c. motor.",
     ["The brushes turn with the coil, and the split ring stays still.",
      "Every half turn, the brushes swap to the other half of the split ring.",
      "This reverses the current in the coil.",
      "So the forces keep turning the coil the same way."], 0,
     [o("The split ring turns with the coil, and the brushes stay still.", True),
      o("The split ring turns with the coil, and the brushes turn with it.", why="If the brushes turned with the ring they would never swap halves, so the current would never reverse."),
      o("The split ring stays still, and the brushes stay still too.", why="The split ring is fixed to the coil's axle, so it must turn with the coil. Only the brushes stay still."),
      o("The split ring stays still, and the brushes turn the other way.", why="The split ring is fixed to the axle, so it turns with the coil. The brushes are fixed to the motor's frame and do not turn at all.")],
     "The split ring is fixed to the axle and turns with the coil. The brushes stay still and press on it, so every half turn they swap halves, reversing the current in the coil.",
     ["split-ring commutator", "brushes", "d.c. motor"], practice=True)

spot("S48-64", "P6.13", 3, "A motor's coil sits between the poles of a magnet, with the north pole on the left and the south pole on the right. You see the coil edge-on, as a line across the page. The current flows into the page in the left-hand side and out of the page in the right-hand side. A student works out which way it turns.",
     ["Field: to the right, from north to south.",
      "Left side: the force is towards the bottom of the page.",
      "Right side: the force is towards the top of the page.",
      "So the coil starts to turn clockwise."], 3,
     [o("So the coil starts to turn anticlockwise.", True),
      o("So the coil does not start to turn, as the forces cancel.", why="The forces are equal and opposite, but they act at opposite ends of the coil, so together they turn it."),
      o("So the coil moves towards the top of the page without turning.", why="Only the right side is pushed towards the top. The left side is pushed the other way, so the coil turns."),
      o("So the coil moves towards the bottom of the page without turning.", why="Only the left side is pushed towards the bottom. The right side is pushed the other way, so the coil turns.")],
     "Lines 1 to 3 are right. The left end of the line moves down and the right end moves up: that is anticlockwise.",
     ["Fleming's left-hand rule", "coil"], practice=True)

# =====================================================================
# S49 Induced voltage (P6.15)
# =====================================================================

typed("S49-01", "P6.15", 1, "A wire is moved through a magnetic field, and a voltmeter connected to the wire gives a reading. What is this process called?",
      "Two words",
      ["electromagnetic induction", "induction", "electro magnetic induction", "electro-magnetic induction",
       "the generator effect", "generator effect", "em induction", "electromagnetic induction effect"],
      ["motor effect", "the motor effect", "magnetism", "electromagnetism", "induced magnetism", "conduction", "static electricity",
       "electrostatic induction", "left hand rule", "flemings left hand rule", "electrolysis", "induced current", "induced voltage",
       "magnetic effect", "dynamo", "magnetic field", "current", "voltage", "electromagnetic inductance", "inducing a voltage", "induced emf",
       "magnetic induction"],
      ["electromagnetic induction", "Electromagnetic Induction.", "induction", "electromagnetic inducton", "elecromagnetic induction",
       "electro-magnetic induction", "induction (electromagnetic)", "it is electromagnetic induction", "generator effect", "the induction"],
      ["motor effect", "magnetism", "electromagnetism", "induced magnetism", "conduction", "induced voltage", "not induction",
       "electrostatic induction", "static", "magnetic induction"],
      "Moving a wire through a magnetic field, or changing the field through a coil, induces a voltage. This is electromagnetic induction.",
      ["electromagnetic induction", "induced voltage"],
      rw={"motor effect": "The motor effect is a force on a current in a field. Here movement makes a voltage: electromagnetic induction.",
          "the motor effect": "The motor effect is a force on a current in a field. Here movement makes a voltage: electromagnetic induction.",
          "magnetism": "Too general. Name the process: electromagnetic induction.",
          "electromagnetism": "Too general. Name the process: electromagnetic induction.",
          "magnetic effect": "Too general. Name the process: electromagnetic induction.",
          "induced magnetism": "Induced magnetism is a material becoming a magnet in a field. Here a voltage is induced: electromagnetic induction.",
          "conduction": "Conduction is a way of transferring energy by heating. Here a voltage is induced: electromagnetic induction.",
          "static electricity": "Static is charge built up by rubbing. Here a voltage is induced by movement: electromagnetic induction.",
          "electrostatic induction": "That is about charges, not magnets. The process here is electromagnetic induction.",
          "left hand rule": "The left-hand rule is for the motor effect. Name the process: electromagnetic induction.",
          "flemings left hand rule": "The left-hand rule is for the motor effect. Name the process: electromagnetic induction.",
          "electrolysis": "Electrolysis splits compounds with a current. Here movement induces a voltage: electromagnetic induction.",
          "induced current": "That is a result. Name the process: electromagnetic induction.",
          "induced voltage": "That is what is produced. Name the process: electromagnetic induction.",
          "dynamo": "A dynamo uses the process. Name it: electromagnetic induction.",
          "magnetic field": "Name the process: electromagnetic induction.",
          "current": "Name the process: electromagnetic induction.",
          "voltage": "Name the process that makes the voltage: electromagnetic induction.",
          "electromagnetic inductance": "Inductance is a different quantity. The process is electromagnetic induction.",
          "inducing a voltage": "That is what happens. Name the process: electromagnetic induction.",
          "induced emf": "That is what is produced. Name the process: electromagnetic induction.",
          "magnetic induction": "Say electromagnetic induction: magnetic induction could mean induced magnetism."},
      accept_if=[["induction"], ["generator", "effect"]],
      reject_words=["motor", "not", "electrostatic", "static", "magnetism"])

_W = "the wire"
rows = [
    {"pre": "The north and south poles of a magnet face each other across a gap, one on the left and one on the right. A straight wire runs into the page, in the gap. ",
     "where": "the wire", "fb": "A voltage is induced across a wire only while it cuts field lines: it must move across the field, not along it. Here the field runs across the gap from one pole to the other, so lifting the wire up cuts it.",
     "opts": ["Lifting the wire straight up and out of the gap",
              ("Holding the wire still in the gap", "Nothing is moving, so no field lines are cut and no voltage is induced."),
              ("Moving the wire from one pole to the other", "That is along the field lines. The wire cuts none of them, so no voltage is induced."),
              ("Passing a steady current along the wire in the gap", "That gives a force on the wire (the motor effect), not an induced voltage.")]},
    {"pre": "", "where": "a coil", "fb": "A voltage is induced when the magnetic field through a coil changes, for example as a magnet moves in or out.",
     "opts": ["Pushing a bar magnet into the coil",
              ("Resting a bar magnet still inside the coil", "The field through the coil is not changing, so no voltage is induced."),
              ("Moving the coil and a magnet along together at the same speed", "They don't move relative to each other, so the field through the coil doesn't change."),
              ("Passing a steady current through the coil from a cell", "A steady current makes a steady field. Nothing changes, so no voltage is induced.")]},
    {"pre": "", "where": "a coil", "fb": "A changing magnetic field through a coil induces a voltage. Switching an electromagnet on makes its field grow through the coil.",
     "opts": ["Switching on an electromagnet placed beside the coil",
              ("Leaving an electromagnet switched on beside the coil", "Once its current is steady, the field through the coil doesn't change, so no voltage is induced."),
              ("Resting a bar magnet still beside the coil", "A still magnet's field through the coil doesn't change, so no voltage is induced."),
              ("Holding the coil still, far from any magnet", "There is no changing field through the coil, so no voltage is induced.")]},
    {"pre": "", "where": "a coil", "fb": "Any relative movement between a magnet and a coil changes the field through the coil and induces a voltage, moving in or out.",
     "opts": ["Pulling a bar magnet out of the coil",
              ("Holding a bar magnet still inside the coil", "The field through the coil is not changing, so no voltage is induced."),
              ("Holding a bar magnet still just outside the coil", "The field through the coil is not changing, so no voltage is induced."),
              ("Passing a steady current through the coil from a cell", "A steady current makes a steady field. Nothing changes, so no voltage is induced.")]}]
vmcq("S49-02", "P6.15", 1, "{pre}Which of these induces a voltage across {where}?", rows, "{fb}", ["induced voltage", "electromagnetic induction"],
     not_with=["S49-12", "S49-15", "S49-19"])

typed("S49-03", "P6.15", 1, "A coil is connected to a voltmeter, and a bar magnet sits near it. What must happen to the magnet or the coil for a voltage to be induced in the coil?",
      "A short phrase",
      ["one must move", "move", "relative movement", "relative motion", "the magnet must move", "the coil must move", "move the magnet", "move the coil",
       "they must move relative to each other", "movement", "one moves relative to the other", "the magnet moves into the coil",
       "the magnet moves in or out of the coil", "push the magnet into the coil", "one of them must move",
       "push them together", "push the magnet and coil together", "bring them together", "bring the magnet and coil together",
       "the magnet must move so that a current is induced", "the magnet must move so a current is induced", "move the magnet to induce a current",
       "the magnet must be moved into the coil, not left still", "the magnet must be moved, not left still", "it must move, not stay still",
       "the magnet must move, not stay still", "one of them must move, not stay still",
       "the magnet must be moving, it cannot be still", "it must move, it cannot stay still", "the coil must cut field lines", "the coil must cut the magnetic field"],
      ["stay still", "stationary", "pass a current through the coil", "connect a battery", "touch", "heat it", "magnetise the coil", "nothing",
       "it must be magnetic", "the coil must be magnetic", "stronger magnet", "bigger magnet", "move them together"],
      ["the magnet must move", "One of them must move", "Move the magnet into or out of the coil", "relative motion", "They must move relative to each other",
       "push the magnet in or pull it out", "the coil moves towards the magnet", "the magnet has to be moving", "movment",
       "move the magnet in and out of the coil", "there must be relative movement between them", "the magnet moves through the coil",
       "spin the magnet near the coil", "push them together", "the magnet must move so that a current is induced",
       "the magnet must be moved into the coil, not left still", "move them towards each other", "put the magnet into the coil",
       "the coil must cut field lines", "the coil must cut the magnetic field", "the magnet must be moving, it cannot be still", "it must move, it cannot stay still"],
      ["stay still", "the magnet must stay still", "connect a battery", "pass a current through it", "nothing", "they must not move",
       "move them together at the same speed", "the coil must be magnetic", "a stronger magnet"],
      "A voltage is induced only while the magnet and the coil move relative to each other, so that the field through the coil changes (its wires cut field lines). Held still, nothing is induced.",
      ["relative movement", "induced voltage"],
      rw={"stay still": "If nothing moves, nothing changes and no voltage is induced. One of them must move.",
          "stationary": "If nothing moves, nothing changes and no voltage is induced. One of them must move.",
          "pass a current through the coil": "A current from a cell isn't needed. The voltage is induced when the magnet or coil moves.",
          "connect a battery": "A battery isn't needed. The voltage is induced when the magnet or coil moves.",
          "touch": "Touching does nothing. The magnet or coil must move relative to the other.",
          "heat it": "Heating does nothing here. The magnet or coil must move relative to the other.",
          "magnetise the coil": "The coil doesn't need to be a magnet. The magnet or coil must move.",
          "nothing": "Something must change: the magnet or the coil must move.",
          "it must be magnetic": "The coil is copper, which isn't magnetic. The magnet or coil must move.",
          "the coil must be magnetic": "The coil is copper, which isn't magnetic. The magnet or coil must move.",
          "stronger magnet": "Even a strong magnet induces nothing if it stays still. One of them must move.",
          "bigger magnet": "Even a big magnet induces nothing if it stays still. One of them must move.",
          "move them together": "If they move together, neither moves relative to the other, so nothing is induced."},
      accept_if=[["move"], ["moves"], ["moving"], ["moved"], ["movement"], ["motion"], ["relative"], ["push"], ["pull"], ["pushed"], ["pulled"],
                 ["spin"], ["rotate"], ["shake"], ["changing", "field"], ["change", "field"], ["towards"], ["into", "coil"], ["cut", "field"], ["cuts", "field"]],
      reject_words=["still", "stationary", "not", "dont", "doesnt", "current", "cell", "battery", "together", "nothing"],
      not_with=["S49-21"], model="The magnet or the coil must move")

mcq("S49-04", "P6.15", 2, "A wire is moved down through a magnetic field, cutting the field lines. Its two ends are not connected to anything. What happens?",
    [o("A voltage is induced across it, but no current flows", True),
     o("A voltage is induced across it, and a current flows", why="A current needs a complete circuit. With the ends unconnected, the voltage has nothing to drive charge round."),
     o("A current flows in it, but no voltage is induced", why="Cutting field lines induces a voltage. A current could only follow if there were a complete circuit."),
     o("No voltage is induced across it, and no current flows", why="Cutting field lines does induce a voltage, even with nothing connected. Only the current needs a complete circuit.")],
    "Cutting field lines induces a voltage across the wire. A current flows only if the wire is part of a complete circuit.",
    ["induced voltage", "complete circuit"], not_with=["S49-05", "S49-63"])

typed("S49-05", "P6.15", 2, "A wire is moved through a magnetic field, and a voltage is induced across it. Its ends are then joined to a lamp. Why does a current now flow?",
      "A short phrase",
      ["there is a complete circuit", "closed circuit", "the circuit is closed", "it makes a complete circuit",
       "a complete circuit is made", "the lamp completes the circuit", "the voltage drives charge round a complete circuit", "it is now a closed circuit",
       "there is no longer a gap in the circuit", "the circuit is no longer broken", "there is no gap in the circuit", "there is no gap in the circuit now",
       "the circuit is not broken any more", "the circuit is not broken now", "there is no break in the circuit", "there is no longer a break in the circuit",
       "the circuit isnt broken any more", "there is no longer a gap"],
      ["the lamp", "because of the voltage", "the wire moves", "the magnet", "electrons", "induction", "it cuts field lines", "the voltage is induced",
       "a battery", "the lamp makes the current", "magnetic field", "the motor effect"],
      ["there is a complete circuit", "The circuit is now complete.", "complete circuit", "closed circuit", "the lamp completes the circuit",
       "a complete circuit for the current to flow round", "the circuit is closed now", "the circut is complete", "it is a complete curcuit",
       "the induced voltage pushes charge round the complete circuit", "completed circuit", "there is no longer a gap in the circuit",
       "the circuit is no longer broken", "there is no break in the circuit"],
      ["the lamp", "because of the voltage", "the wire moves", "the magnet", "it cuts the field lines", "the circuit is not complete", "an open circuit",
       "incomplete circuit", "the motor effect"],
      "The induced voltage can only drive a current when there is a complete circuit. Joining the lamp completes the circuit.",
      ["induced voltage", "complete circuit"],
      rw={"the lamp": "Say what the lamp does: it completes the circuit.",
          "because of the voltage": "The voltage was there before. What changed is that the circuit is now complete.",
          "the wire moves": "That explains the voltage. A current also needs a complete circuit.",
          "the magnet": "The magnet explains the voltage. A current also needs a complete circuit.",
          "electrons": "Say why they can now flow: the circuit is complete.",
          "induction": "That explains the voltage. A current also needs a complete circuit.",
          "it cuts field lines": "That explains the voltage. A current also needs a complete circuit.",
          "the voltage is induced": "The voltage was there before. What changed is that the circuit is now complete.",
          "a battery": "There is no battery. The induced voltage drives the current once the circuit is complete.",
          "the lamp makes the current": "The lamp doesn't make current. It completes the circuit, so the induced voltage can drive one.",
          "magnetic field": "That explains the voltage. A current also needs a complete circuit.",
          "the motor effect": "The motor effect is a force on a current. Here the lamp completes the circuit, so the induced voltage drives a current."},
      accept_if=[["complete", "circuit"], ["closed", "circuit"], ["completes", "circuit"], ["completed", "circuit"], ["closes", "circuit"],
                 ["full", "circuit"], ["circuit", "made"], ["complete", "loop"], ["closed", "loop"], ["complete", "path"], ["closed", "path"]],
      reject_words=["not", "no", "open", "incomplete", "isnt"],
      not_with=["S49-04", "S49-63"], model="There is a complete circuit")

twotier("S49-06", "P6.15", 2, "A bar magnet is pushed into a coil connected to a sensitive voltmeter. It is then held still inside the coil.",
        "What does the voltmeter read while the magnet is held still?",
        [o("Zero", True),
         o("Its largest reading", why="A strong field through the coil induces nothing unless the field is changing. Held still, nothing changes."),
         o("A steady reading, smaller than when it moved", why="A voltage is induced only while something changes. Once the magnet stops, the reading falls to zero.")],
        "Why?",
        [o("The field through the coil isn't changing.", True, sup="Zero"),
         o("The magnet has stopped, so its field has disappeared.", why="The magnet's field is still there. It just isn't changing through the coil.", sup="Zero"),
         o("The magnet's field is strongest inside the coil.", why="A strong field induces nothing on its own. It must be changing, or cutting the wires.", sup="Its largest reading"),
         o("The magnet's field still passes through the coil.", why="A field that passes through the coil without changing induces no voltage.", sup="A steady reading, smaller than when it moved")],
        "A voltage is induced only while the field through the coil changes. With the magnet held still, the field doesn't change and no field lines are cut, so the reading is zero, even though the field is still there.",
        ["induced voltage", "relative movement"], not_with=["S49-61"])

multi("S49-07", "P6.15", 2, "A student holds a flat coil of wire and moves one side of it down through the field between the poles of a magnet. "
      "The other side stays outside the field. A small voltage is induced. Which changes would make the induced voltage bigger? Choose all that apply.",
      [o("Moving the coil down faster", True),
       o("Using a stronger magnet", True),
       o("Using a coil with more turns", True),
       o("Using thicker wire for the coil", why="The induced voltage doesn't depend on the thickness of the wire. Thicker wire only lets a bigger current flow in a circuit."),
       o("Passing a current through the coil as it moves", why="A current in the coil gives a force on it (the motor effect). It doesn't increase the induced voltage."),
       o("Moving the coil along the field lines instead", why="Moving along the field lines cuts no field lines, so no voltage is induced at all.")],
      "The induced voltage is bigger when field lines are cut faster: moving faster, a stronger field, or more turns (a voltage in each turn, adding up).",
      ["induced voltage", "electromagnetic induction"], not_with=["S49-08", "S49-09", "S49-23", "S49-62"])

_K = {"fast": "Pushing the same magnet in faster", "strong": "Using a stronger magnet", "turns": "Using a coil with more turns of wire"}
_WR = {"slow": ("Pushing the magnet in more slowly", "Moving more slowly cuts field lines more slowly, so the voltage is smaller."),
       "dir": ("Pulling the magnet out at the same speed", "Pulling it out reverses the direction of the voltage, but at the same speed it is the same size."),
       "flip": ("Turning the magnet round, south pole first", "That reverses the direction of the voltage. Its size is unchanged."),
       "still": ("Holding the magnet still inside the coil", "With no movement, no field lines are cut, so the voltage falls to zero."),
       "fewer": ("Using a coil with fewer turns of wire", "Each turn adds its own voltage, so fewer turns give a smaller total."),
       "weak": ("Using a weaker magnet", "A weaker field means fewer field lines are cut each second, so the voltage is smaller.")}
rows = [{"opts": [_K[k]] + [_WR[w] for w in ws]} for k, ws in
        [("fast", ["dir", "flip", "fewer"]), ("fast", ["still", "weak", "flip"]), ("strong", ["slow", "dir", "still"]),
         ("strong", ["fewer", "dir", "still"]), ("turns", ["slow", "weak", "dir"]), ("turns", ["still", "flip", "weak"])]]
vmcq("S49-08", "P6.15", 2, "A bar magnet is pushed into a coil connected to a voltmeter. Which change would make the induced voltage bigger?", rows,
     "The induced voltage is bigger if the magnet moves faster, the magnet is stronger, or the coil has more turns. Reversing the motion or the magnet only reverses the direction.",
     ["induced voltage", "electromagnetic induction"], not_with=["S49-07", "S49-09", "S49-23", "S49-62"])

typed("S49-09", "P6.15", 2, "A student pushes a magnet into a coil, and the voltmeter gives only a small reading. State one way she could get a bigger reading, using the same voltmeter.",
      "A short phrase",
      ["move the magnet faster", "push it in faster", "faster", "use a stronger magnet", "stronger magnet", "more turns", "use a coil with more turns",
       "more turns on the coil", "move it quicker", "increase the speed of the magnet", "push the magnet in more quickly"],
      ["bigger magnet", "a bigger magnet", "use a bigger magnet", "larger magnet", "use a larger magnet", "more coils", "move it more", "move the magnet more",
       "moves more", "increase the current", "add a battery", "slower", "fewer turns", "pull it out", "turn the magnet round", "hold it still"],
      ["move the magnet faster", "Push it in faster.", "use a stronger magnet", "more turns on the coil", "use a coil with more turns", "faster",
       "move it in quicker", "move the magnet more quickly", "increase the speed", "stronger magnet", "a coil with more turns of wire", "fastr",
       "push the magnet in at a higher speed", "add more turns to the coil", "use a magnet that is stronger"],
      ["bigger magnet", "more coils", "move it more", "increase the current", "add a battery", "slower", "fewer turns", "use a weaker magnet",
       "pull it out", "hold the magnet still", "not faster"],
      "A bigger voltage is induced if the magnet moves faster, the magnet is stronger, or the coil has more turns.",
      ["induced voltage", "electromagnetic induction"],
      rw={"bigger magnet": "Bigger doesn't always mean stronger. Say a stronger magnet.",
          "a bigger magnet": "Bigger doesn't always mean stronger. Say a stronger magnet.",
          "use a bigger magnet": "Bigger doesn't always mean stronger. Say a stronger magnet.",
          "larger magnet": "Larger doesn't always mean stronger. Say a stronger magnet.",
          "use a larger magnet": "Larger doesn't always mean stronger. Say a stronger magnet.",
          "more coils": "Say more turns on the coil. 'More coils' could mean extra separate coils.",
          "move it more": "Moving further at the same speed doesn't help. Say move it faster.",
          "move the magnet more": "Moving further at the same speed doesn't help. Say move it faster.",
          "moves more": "Moving further at the same speed doesn't help. Say move it faster.",
          "increase the current": "There is no supply to give a current. The voltage is induced by the movement: move faster, or use a stronger magnet or more turns.",
          "add a battery": "That adds a battery's voltage, not a bigger induced voltage. Move faster, or use a stronger magnet or more turns.",
          "slower": "Slower movement cuts field lines more slowly, so the voltage is smaller.",
          "fewer turns": "Fewer turns give a smaller voltage. Use more turns.",
          "pull it out": "Pulling it out at the same speed gives the same size of voltage, in the opposite direction.",
          "turn the magnet round": "That reverses the voltage, but doesn't make it bigger.",
          "hold it still": "With no movement, no voltage is induced at all."},
      accept_if=[["faster"], ["quicker"], ["quickly"], ["higher", "speed"], ["greater", "speed"], ["increase", "speed"], ["more", "speed"],
                 ["speed", "up"], ["stronger"], ["more", "turns"], ["increase", "turns"], ["extra", "turns"], ["more", "loops"], ["more", "windings"]],
      reject_words=["slower", "slowly", "weaker", "fewer", "less", "current", "battery", "cell", "not"],
      not_with=["S49-07", "S49-08", "S49-23", "S49-62"], model="Move the magnet faster")

_RS = _EF


def _rd(size, d):
    return _RS[(2 if size else 0) + (1 if d else 0)]


rows = []
for ch, big, rev, sz, dr in [
        ("pulls the magnet back out at the same speed", 0, 1, "At the same speed, the voltage is the same size.",
         "Pulling out instead of pushing in reverses the voltage."),
        ("turns the magnet round and pushes its south pole in at the same speed", 0, 1, "The same magnet at the same speed gives the same size of voltage.",
         "A south pole instead of a north pole reverses the voltage."),
        ("pushes the magnet in, north pole first, faster", 1, 0, "Moving faster cuts field lines faster, so the voltage is bigger.",
         "The same pole goes in the same way, so the direction is the same."),
        ("pulls the magnet out faster than it went in", 1, 1, "Moving faster cuts field lines faster, so the voltage is bigger.",
         "Pulling out instead of pushing in reverses the voltage."),
        ("holds the magnet still and moves the coil, the same way round, onto its north pole at the same speed", 0, 0,
         "The relative speed is the same, so the voltage is the same size.",
         "The coil moving onto the north pole is the same as the north pole moving into the coil, so the direction is the same."),
        ("pushes a stronger magnet in, north pole first, at the same speed", 1, 0, "A stronger magnet gives a bigger voltage.",
         "The same pole goes in the same way, so the direction is the same.")]:
    key = _rd(big, rev)
    opts = [key]
    for s_ in (0, 1):
        for d in (0, 1):
            t = _rd(s_, d)
            if t == key:
                continue
            bits = ([dr] if d != rev else []) + ([sz] if s_ != big else [])
            opts.append((t, " ".join(bits)))
    rows.append({"ch": ch, "fb": dr + " " + sz, "opts": opts})
vmcq("S49-10", "P6.15", 2, "A bar magnet is pushed, north pole first, into a coil at a steady speed. The needle of the centre-zero voltmeter moves to the right. "
     "The student then {ch}. Compared with before, what is the induced voltage now?", rows, "{fb}",
     ["induced voltage", "direction of induced voltage"], not_with=["S49-11", "S49-22", "S49-61"])

rows = []
for b, txt, r, sign in [
        (0, "The magnet is then pulled back out of the coil at the same speed.", 2.4, -1), (0, "The magnet is then pulled back out of the coil at the same speed.", 1.6, -1),
        (0, "The magnet is then pulled back out of the coil at the same speed.", 3.5, -1), (0, "The magnet is then pulled back out of the coil at the same speed.", 0.8, -1),
        (1, "The magnet is turned round and pushed in, south pole first, at the same speed.", 4.2, -1),
        (1, "The magnet is turned round and pushed in, south pole first, at the same speed.", 1.8, -1),
        (1, "The magnet is turned round and pushed in, south pole first, at the same speed.", 2.5, -1),
        (1, "The magnet is turned round and pushed in, south pole first, at the same speed.", 6.0, -1),
        (2, "The magnet is turned round, pushed in south pole first, and then pulled back out at the same speed.", 3.2, 1),
        (2, "The magnet is turned round, pushed in south pole first, and then pulled back out at the same speed.", 1.4, 1),
        (2, "The magnet is turned round, pushed in south pole first, and then pulled back out at the same speed.", 5.5, 1),
        (2, "The magnet is turned round, pushed in south pole first, and then pulled back out at the same speed.", 2.6, 1)]:
    rows.append({"txt": txt, "r": "%.1f" % r, "when": " while it moves out" if b in (0, 2) else "", "answer": r6(sign * r), "_b": b})
numeric("S49-11", "P6.15", 2, "A bar magnet is pushed, north pole first, into a coil at a steady speed. The coil is connected to a centre-zero voltmeter, "
        "and the reading reaches +{r} mV. {txt} What reading does the voltmeter reach{when}? Put a minus sign in front if the needle moves the other way.", "mV", rows,
        "Pulling out instead of pushing in reverses the voltage. A south pole instead of a north pole reverses it too. At the same speed the size stays {r} mV.",
        ["induced voltage", "direction of induced voltage"], wrong_from=["r", "-r", "0", "2*r", "-2*r"],
        not_with=["S49-10", "S49-22", "S49-61"])
_split_by("S49-11", notes=("magnet pulled out", "magnet turned round", "turned round and pulled out"), levels=(2, 2, 3))

mcq("S49-12", "P6.15", 3, "A coil connected to a sensitive voltmeter sits beside an electromagnet. The electromagnet is connected to a cell through a switch. "
    "Nothing moves. When is a voltage induced in the coil?",
    [o("Only at the moments the current starts or stops", True),
     o("The whole time that the current flows", why="A steady current makes a steady field. A field that isn't changing induces no voltage."),
     o("Never, as neither the coil nor the magnet moves", why="Movement is one way to change the field through the coil. Switching the electromagnet on or off changes it too."),
     o("Only while no current flows in the electromagnet", why="With no current there is no field at all, and nothing changes.")],
    "A voltage is induced only while the field through the coil changes: as the field grows when the switch is closed, and as it dies away when the switch is opened (in the opposite direction). A steady field induces nothing.",
    ["induced voltage", "changing magnetic field"], not_with=["S49-64"])

cols("S49-13", "P6.15", 3, "A bar magnet is dropped, north pole first, through a long vertical coil connected to a voltmeter. It speeds up as it falls. "
     "Compare the voltage induced as the magnet leaves the bottom of the coil with the voltage induced as it enters the top. Choose one answer in each column.",
     [("Size", [o("Bigger", True), o("The same", why="The magnet is moving faster as it leaves, so it cuts field lines faster: the voltage is bigger."),
                o("Smaller", why="The magnet speeds up as it falls, so it moves faster as it leaves: the voltage is bigger.")]),
      ("Direction", [o("The opposite direction", True),
                     o("The same direction", why="Entering, the field through the coil grows. Leaving, it shrinks. So the voltage reverses.")])],
     "As the magnet enters, the field through the coil grows; as it leaves, the field shrinks, so the voltage reverses. It is moving faster as it leaves, so the voltage is bigger.",
     ["induced voltage", "direction of induced voltage"])

rows = [{"dev": "A small generator is fixed to a car's suspension. A magnet inside it moves up and down through a fixed coil as the car goes over bumps.",
         "when": "on a bumpy road than on a smooth road"},
        {"dev": "A shake-powered torch has a magnet that slides back and forth through a fixed coil when the torch is shaken.",
         "when": "when the torch is shaken hard and quickly than when it is shaken gently"},
        {"dev": "A buoy at sea has a magnet that bobs up and down through a fixed coil as the waves pass.",
         "when": "in rough, choppy water than in calm water"}]
for r in rows:
    r["opts"] = ["The magnet moves through the coil more quickly",
                 ("The magnet travels a longer distance each time", "Moving further at the same speed doesn't cut field lines any faster. What matters is how fast it moves."),
                 ("The coil's own magnetic field becomes stronger", "The coil doesn't need a field of its own. The voltage depends on how fast the magnet moves through it."),
                 ("The magnet's field interacts more with the coil's field", "Interacting fields is the motor effect. Here the coil's wires cut the magnet's field lines faster, which induces a bigger voltage.")]
vmcq("S49-14", "P6.15", 2, "{dev} Why is the induced voltage bigger {when}?", rows,
     "The faster the magnet moves relative to the coil, the faster field lines are cut, so the bigger the induced voltage.",
     ["induced voltage", "relative movement"], not_with=["S49-08", "S49-23"])

rows = []
for B, cut, along in [("right", ["top", "bottom"], ["left", "right"]), ("top", ["left", "right"], ["top", "bottom"])]:
    rows.append({"p": "The north pole is %s and the south pole is %s." % (SIDE[OPP[B]].replace("on its", "on the wire's"), SIDE[B].replace("on its", "on the wire's")),
                 "fb": "The field points %s. Only moving %s or %s cuts across the field lines. Moving along the field lines, or sliding the wire along its own length, cuts none." % (LOW[B], LOW[cut[0]], LOW[cut[1]]),
                 "opts": [ANS[cut[0]], ANS[cut[1]],
                          (ANS[along[0]], "Moving %s is along the field lines, so the wire cuts none of them and no voltage is induced." % LOW[along[0]]),
                          (ANS[along[1]], "Moving %s is along the field lines, so the wire cuts none of them and no voltage is induced." % LOW[along[1]]),
                          ("Into the page, along its own length", "Sliding the wire along its own length cuts no field lines, so no voltage is induced.")]})
vmulti("S49-15", "P6.15", 3, "A straight wire passes through the page at right angles to it, between two magnetic poles. {p} The wire is connected to a voltmeter. "
       "In which directions could the wire be moved to induce a voltage? Choose all that apply.", rows, 2, "{fb}",
       ["induced voltage", "cutting field lines"], not_with=["S49-63"])

mcq("S49-16", "P6.15", 2, "The same magnet is moved in the same way into a single loop of wire, then into a coil with many turns. Why is the induced voltage bigger with the coil?",
    [o("More turns give more induced voltages, which add up.", True),
     o("More turns make the magnet's own field stronger.", why="The coil doesn't change the magnet. Each turn has a voltage induced in it, and these add up."),
     o("More turns make the coil a stronger electromagnet.", why="The coil doesn't need a field of its own. Each turn has a voltage induced in it, and these add up."),
     o("More turns let a bigger current flow round them.", why="More turns of wire add resistance. The voltage is bigger because each turn adds its own induced voltage.")],
    "Each turn cuts the field lines and has its own induced voltage. The turns are joined in series, so the voltages add up.",
    ["induced voltage", "coil"], not_with=["S49-07", "S49-08", "S49-09", "S49-23"])

spot("S49-17", "P6.15", 2, "A student explains why a voltmeter connected to a coil gives a reading when a magnet is pushed into it.",
     ["The magnet is pushed into the coil.",
      "The coil's wires cut the magnet's field lines.",
      "This produces a force on the coil (the motor effect).",
      "So the voltmeter gives a reading."], 2,
     [o("This induces a voltage across the ends of the coil.", True),
      o("This makes charge flow out of the magnet into the coil.", why="A magnet has no charge to give, and it isn't connected to the coil. Cutting field lines induces a voltage across the coil, and that is what the voltmeter reads."),
      o("This magnetises the coil's wires, giving a voltage across them.", why="Copper isn't a magnetic material, so the wires aren't magnetised. The voltage comes from the wires cutting field lines: it is induced across the coil."),
      o("This makes the coil's field interact with the magnet's field.", why="Interacting fields describe the motor effect, and the coil has no field until a current flows. Cutting field lines induces a voltage across the coil.")],
     "The motor effect is a force on a current in a field. Here movement comes first: the wires cut field lines, which induces a voltage (electromagnetic induction), and the voltmeter reads it.",
     ["electromagnetic induction", "induced voltage"], not_with=["S49-20", "S49-18", "S49-21"])

spot("S49-18", "P6.15", 2, "A student explains why a voltage is induced across a wire moved between the poles of a magnet.",
     ["The wire is moved down between the poles of the magnet.",
      "The wire's magnetic field interacts with the magnet's field.",
      "So a voltage is induced across the wire.",
      "The faster the wire moves, the bigger the voltage."], 1,
     [o("The wire cuts across the magnet's field lines.", True),
      o("The wire is pushed along the magnet's field lines.", why="A push from the field is the motor effect, and it needs a current first. The voltage is induced because the wire cuts across the field lines."),
      o("The wire is magnetised by the magnet's field.", why="Copper isn't a magnetic material. The voltage comes from the wire cutting field lines."),
      o("The wire is attracted by the magnet's poles.", why="Copper wire isn't attracted by a magnet. The voltage comes from the wire cutting field lines.")],
     "A voltage is induced because the wire cuts the magnet's field lines. 'Fields interacting' describes the motor effect, not induction, and gets no credit here.",
     ["electromagnetic induction", "cutting field lines"], not_with=["S49-20"])

twotier("S49-19", "P6.15", 3, "A coil connected to a voltmeter sits beside an electromagnet. The electromagnet is connected to an a.c. supply. Nothing moves.",
        "What does the voltmeter show?",
        [o("A voltage that keeps reversing direction", True),
         o("A steady voltage, always in one direction", why="The a.c. keeps reversing, so the field it makes through the coil keeps reversing, and so does the induced voltage."),
         o("No voltage at all", why="Nothing moves, but the field through the coil keeps changing, and a changing field induces a voltage.")],
        "Why?",
        [o("The changing current makes a changing field in the coil.", True, sup="A voltage that keeps reversing direction"),
         o("The a.c. flows straight across into the coil beside it.", why="The two coils are not connected, so no current passes between them. Only the changing field links them.", sup="A voltage that keeps reversing direction"),
         o("The field through the coil is always there, so it induces a steady voltage.", why="A field induces a voltage only while it changes, and this one changes all the time.", sup="A steady voltage, always in one direction"),
         o("Nothing moves, so no field lines can be cut.", why="The field itself is changing through the coil, and that induces a voltage without any movement.", sup="No voltage at all")],
        "An alternating current makes a magnetic field that keeps changing size and direction. That changing field through the second coil induces a voltage that keeps reversing.",
        ["induced voltage", "changing magnetic field", "alternating current"])

mcq("S49-20", "P6.15", 2, "A magnet is pushed into a coil, and the voltmeter connected to the coil gives a reading. Which statement explains the reading?",
    [o("The magnet's field lines are cut by the coil's wires, which induces a voltage.", True),
     o("The magnet's field interacts with the coil's field, which pushes charge round.", why="The coil has no field of its own until a current flows. The reading comes from the coil cutting field lines."),
     o("The magnet passes charge into the coil, which builds up a voltage across it.", why="No charge comes from the magnet. The reading comes from the coil cutting field lines, which induces a voltage."),
     o("The magnet induces magnetism in the coil, which gives a voltage across it.", why="Copper is not a magnetic material. The coil cutting field lines induces a voltage across it.")],
    "As the magnet moves, the coil's wires cut its field lines, and this induces a voltage across the coil (electromagnetic induction).",
    ["electromagnetic induction", "induced voltage"], not_with=["S49-17", "S49-18"])

twotier("S49-21", "P6.15", 2, "A bar magnet is clamped so it can't move. A coil connected to a voltmeter is moved quickly towards the magnet's north pole.",
        "Is a voltage induced in the coil?",
        [o("Yes", True),
         o("No", why="It doesn't matter which one moves. The coil moving towards the magnet cuts field lines just as the magnet moving would."),
         o("Only if a cell is in the circuit", why="No cell is needed. The voltage is induced by the relative movement.")],
        "Why?",
        [o("The coil's wires cut the field lines as the coil moves.", True, sup="Yes"),
         o("Only a moving magnet can induce a voltage in a coil.", why="Any relative movement works. The coil moving onto the magnet does the same as the magnet moving into the coil.", sup="No"),
         o("The magnet is still, so its field lines can't be cut.", why="The field lines are still there. The moving coil cuts them.", sup="No"),
         o("A cell is needed to push a current round first.", why="Induction needs no cell: the movement itself induces the voltage.", sup="Only if a cell is in the circuit")],
        "Only relative movement matters. Moving the coil towards the magnet changes the field through it, just as moving the magnet into the coil would.",
        ["relative movement", "induced voltage"], not_with=["S49-03", "S49-17", "S49-20"])

rows = []
for d1, d2, n1, n2 in [("down", "up", "left", "right"), ("up", "down", "right", "left")]:
    rows.append({"d1": d1, "d2": d2, "n1": n1, "opts": [
        "To the %s, the same distance" % n2,
        ("To the %s, the same distance" % n1, "Reversing the movement reverses the induced voltage, so the needle moves the other way: to the %s." % n2),
        ("To the %s, but further" % n2, "The direction reverses, but at the same speed the voltage is the same size, so the needle moves the same distance."),
        ("To the %s, but further" % n1, "Reversing the movement reverses the voltage, and at the same speed it is the same size: the same distance to the %s." % n2)]})
vmcq("S49-22", "P6.15", 1, "A wire is moved {d1} through a magnetic field. The needle of a centre-zero voltmeter connected to it moves to the {n1}. "
     "The wire is then moved {d2} at the same speed. Which way, and how far, does the needle move now?", rows,
     "Reversing the direction of movement reverses the induced voltage. At the same speed the size is the same.",
     ["induced voltage", "direction of induced voltage"], not_with=["S49-10", "S49-11", "S49-61"])

mcq("S49-23", "P6.15", 1, "The same magnet is pushed into each of these coils. Which gives the biggest induced voltage?",
    [o("A coil of 200 turns, with the magnet pushed in quickly", True),
     o("A coil of 200 turns, with the magnet pushed in slowly", why="More turns help, but moving slowly cuts field lines slowly. Fast and many turns gives the biggest voltage."),
     o("A coil of 50 turns, with the magnet pushed in quickly", why="Moving quickly helps, but fewer turns give a smaller total voltage."),
     o("A coil of 50 turns, with the magnet pushed in slowly", why="Both fewer turns and slower movement make the voltage smaller.")],
    "The induced voltage is bigger with more turns (each adds its own voltage) and with faster movement (field lines cut faster).",
    ["induced voltage", "coil"], not_with=["S49-07", "S49-08", "S49-09", "S49-62"])

# ---- Spot the error practice set ----
spot("S49-61", "P6.15", 3, "Pushing a magnet's north pole into a coil gives a reading of +3.0 mV. The magnet is turned round, pushed in south pole first, then pulled out at the same speed. A student predicts the reading while it is pulled out.",
     ["Pushing the north pole in gives +3.0 mV.",
      "Turning the magnet round reverses the voltage: −3.0 mV.",
      "Pulling out instead of pushing in has no effect: −3.0 mV.",
      "So the reading is −3.0 mV."], 2,
     [o("Pulling out instead of pushing in reverses it again: +3.0 mV.", True),
      o("Pulling out instead of pushing in reverses it again: −3.0 mV.", why="Reversing again means reversing the −3.0 mV from line 2, which gives +3.0 mV."),
      o("Pulling out instead of pushing in doubles it: +6.0 mV.", why="At the same speed the size stays 3.0 mV. Pulling out reverses the direction; it doesn't double the size."),
      o("Pulling out instead of pushing in doubles it: −6.0 mV.", why="At the same speed the size stays 3.0 mV. Pulling out reverses the voltage, which changes its sign.")],
     "Each change reverses the voltage: south pole instead of north, and out instead of in. Two reversals bring it back to +3.0 mV.",
     ["direction of induced voltage"], carried=[3], practice=True)

spot("S49-62", "P6.15", 2, "A student plans how to get a bigger induced voltage when a magnet is pushed into a coil.",
     ["More field lines must be cut each second.",
      "So I could move the magnet faster.",
      "Or I could use a stronger magnet.",
      "Or I could pass a bigger current through the coil."], 3,
     [o("Or I could use a coil with more turns.", True),
      o("Or I could use a bigger magnet.", why="A bigger magnet isn't always stronger. Say a stronger magnet, which is already in line 3."),
      o("Or I could use thicker wire in the coil.", why="Thicker wire doesn't change the induced voltage. More turns do."),
      o("Or I could move the magnet further in.", why="Moving further at the same speed doesn't cut field lines any faster.")],
     "Passing a current through the coil is the motor effect, not induction. More turns give a bigger induced voltage, because each turn adds its own.",
     ["induced voltage", "electromagnetic induction"], practice=True)

spot("S49-63", "P6.15", 2, "A straight wire passes through the page at right angles to it. The north pole of a magnet is to the left of the wire and the south pole to the right. The wire is connected to a voltmeter. A student plans how to induce a voltage.",
     ["I will move the wire to the right, towards the south pole.",
      "The wire will cut the magnet's field lines.",
      "This will induce a voltage across the wire.",
      "Moving it faster will make the voltage bigger."], 0,
     [o("I will move the wire towards the top of the page.", True),
      o("I will move the wire to the left, towards the north pole.", why="That is still along the field lines, so no field lines are cut."),
      o("I will hold the wire still, close to the south pole.", why="With no movement, no field lines are cut, so no voltage is induced."),
      o("I will slide the wire along its own length, into the page.", why="Sliding along its own length cuts no field lines.")],
     "The field points to the right, from north to south. Moving to the right is along the field lines, so no voltage is induced. Moving towards the top (or bottom) of the page cuts across them.",
     ["cutting field lines", "induced voltage"], practice=True)

spot("S49-64", "P6.15", 3, "A coil connected to a voltmeter sits beside an electromagnet that is connected to a cell through a switch. A student explains when a voltage is induced.",
     ["When the switch is closed, the field of the electromagnet grows.",
      "While the switch stays closed, the field keeps changing, so a voltage is induced all the time.",
      "When the switch is opened, the field dies away.",
      "So a voltage is induced again, in the opposite direction."], 1,
     [o("While the switch stays closed, the field is steady, so no voltage is induced.", True),
      o("While the switch stays closed, the field is steady, so a voltage is induced all the time.", why="A steady field induces no voltage. Only a changing field does."),
      o("While the switch stays closed, the field keeps changing, so no voltage is induced.", why="A steady current gives a steady field, and if it were changing it would induce a voltage."),
      o("While the switch stays closed, the field disappears, so a voltage is induced all the time.", why="The field is still there while the current flows. It is steady, so it induces nothing.")],
     "A steady current makes a steady field. A voltage is induced only while the field changes: as it grows and as it dies away.",
     ["changing magnetic field", "induced voltage"], practice=True)

# =====================================================================
# S50 Generators (P6.16)
# =====================================================================

rows = []
for gen, part, cause in [("a simple generator", "coil", "whatever drives it, such as a person turning a handle"),
                         ("a wind turbine's generator", "turning part", "the wind pushing the blades round"),
                         ("a power station's generator", "magnet", "the turbine, pushed round by steam"),
                         ("a bicycle dynamo", "magnet", "the bicycle's wheel"),
                         ("a water wheel's generator", "coil", "the flowing water turning the wheel")]:
    rows.append({"gen": gen, "part": part, "fb": "Here the turning comes from %s." % cause, "opts": [
        "Something outside the generator turning it",
        ("The motor effect on the current in the coil", "The motor effect is how a motor turns. A generator has to be turned by something outside it."),
        ("The electricity it makes keeping it turning", "The electricity only flows because the generator is being turned, so it can't do the turning itself. Something outside must turn it."),
        ("The magnet attracting and repelling the coil", "A magnet on its own can't keep anything turning. Something outside must turn the generator.")]})
vmcq("S50-01", "P6.16", 1, "In {gen}, what makes the {part} turn?", rows,
     "A generator must be turned by something outside it. {fb} The turning induces the voltage. The motor effect is the reverse: a current making something turn.",
     ["generator", "induced voltage"], not_with=["S50-15", "S50-10"])

twotier("S50-02", "P6.16", 2, "A coil is turned steadily between the poles of a magnet. Its ends are connected to a lamp, and the lamp lights.",
        "What makes the lamp light?",
        [o("A voltage is induced across the coil", True),
         o("The motor effect pushes current round the coil", why="The motor effect is a force on a current that is already flowing. Here the turning comes first and induces a voltage."),
         o("The magnet's charge flows into the coil", why="A magnet has no charge to give. Turning the coil in its field induces a voltage.")],
        "Why?",
        [o("Its sides cut the magnet's field lines as it turns.", True, sup="A voltage is induced across the coil"),
         o("The current in it interacts with the magnet's field.", why="That is the motor effect. The voltage is induced because the coil's sides cut the magnet's field lines.", sup="The motor effect pushes current round the coil"),
         o("Its own field interacts with the magnet's field.", why="The coil's own field isn't what makes the voltage. Its sides cut the magnet's field lines.", sup="The motor effect pushes current round the coil"),
         o("The magnet's field magnetises the copper wire.", why="Copper is not a magnetic material. The coil's sides cut the field lines, inducing a voltage.", sup="The magnet's charge flows into the coil")],
        "As the coil turns, its sides cut the magnet's field lines, which induces a voltage across it. The lamp completes the circuit, so a current flows.",
        ["generator", "induced voltage", "cutting field lines"], not_with=["S50-15"])

rows = [{"stem": "A coil turns steadily on an axle between the poles of a magnet. The poles are on the left and right, and the axle points into the page.",
         "opts": ["Each side moves up, then down, through the field, so the voltage reverses.",
                  ("The magnet's poles swap over every half turn, so the voltage reverses.", "A permanent magnet's poles never swap. It is each side of the coil that changes direction through the field."),
                  ("A split-ring commutator swaps the connections, so the voltage reverses.", "A split ring belongs to a d.c. motor. The voltage reverses because each side changes direction through the field."),
                  ("The coil speeds up and slows down, so the voltage reverses.", "The coil turns steadily. Changing speed would change the size, not the direction.")]},
        {"stem": "A magnet spins steadily inside a fixed coil.",
         "opts": ["Its north and south poles take turns to pass the coil, so the voltage reverses.",
                  ("The field inside the magnet reverses every half turn, so the voltage reverses.", "The magnet's field doesn't change. It is the pole passing each part of the coil that swaps, so the voltage reverses."),
                  ("A split-ring commutator swaps the connections, so the voltage reverses.", "A split ring belongs to a d.c. motor. The voltage reverses because the poles take turns to pass the coil."),
                  ("The magnet speeds up and slows down, so the voltage reverses.", "The magnet spins steadily. Changing speed would change the size, not the direction.")]}]
vmcq("S50-03", "P6.16", 2, "{stem} Why does the induced voltage keep reversing?", rows,
     "As the coil (or magnet) turns, the field lines are cut first one way, then the other way, every half turn. So the induced voltage reverses every half turn: it is alternating.",
     ["generator", "alternating current"], not_with=["S50-13", "S50-16", "S50-12"])

_GK = {"fast": "Turning it faster", "strong": "Using a stronger magnet", "turns": "Using a coil with more turns", "area": "Using a coil with a larger area"}
_GW = {"slow": ("Turning it more slowly", "Turning more slowly cuts field lines more slowly, so the voltage is smaller."),
       "rev": ("Turning it the other way round", "Turning the other way only reverses the voltage. At the same speed its peak is the same size."),
       "fewer": ("Using a coil with fewer turns", "Each turn adds its own voltage, so fewer turns give less."),
       "weak": ("Using a weaker magnet", "A weaker field means fewer field lines cut each second, so the voltage is smaller."),
       "thick": ("Using thicker wire, with the same number of turns", "The induced voltage doesn't depend on the thickness of the wire."),
       "small": ("Using a coil with a smaller area", "A smaller coil cuts fewer field lines each rotation, so the voltage is smaller.")}
rows = [{"ctx": c, "opts": [_GK[k]] + [_GW[w] for w in ws]} for c, k, ws in [
    ("A hand-turned generator lights a lamp.", "fast", ["rev", "fewer", "thick"]),
    ("A school generator has a coil that turns between two magnets.", "strong", ["slow", "rev", "small"]),
    ("A wind turbine turns a generator.", "turns", ["weak", "slow", "rev"]),
    ("A bicycle dynamo lights a lamp.", "fast", ["rev", "weak", "thick"]),
    ("A water wheel turns a small generator's coil.", "area", ["fewer", "weak", "rev"]),
    ("A generator's coil turns between two magnets.", "strong", ["small", "thick", "rev"])]]
vmcq("S50-04", "P6.16", 2, "{ctx} Which change would make the peak induced voltage bigger?", rows,
     "A generator's peak voltage is bigger if it turns faster, the magnet is stronger, or the coil has more turns or a larger area. Turning it the other way only reverses the voltage.",
     ["generator", "induced voltage"], not_with=["S50-08", "S50-19", "S50-21"])

_IN = ["Increases", "Stays the same", "Decreases"]
cols("S50-05", "P6.16", 2, "A simple generator's coil is turned faster than before. What happens to each feature of its output? Choose one answer in each column.",
     [("Peak voltage", [o(_IN[0], True), o(_IN[1], why="Faster turning cuts field lines faster, so the peak voltage increases."),
                        o(_IN[2], why="Faster turning cuts field lines faster, so the peak voltage increases.")]),
      ("Frequency", [o(_IN[0], True), o(_IN[1], why="The voltage reverses twice every rotation. More rotations each second means more cycles each second."),
                     o(_IN[2], why="More rotations each second means more cycles each second: the frequency increases.")]),
      ("Time for one cycle", [o(_IN[0], why="Each rotation takes less time when the coil turns faster, so each cycle is shorter."),
                              o(_IN[1], why="One cycle takes one rotation, and each rotation is quicker now."), o(_IN[2], True)])],
     "Turning faster makes field lines be cut faster (bigger peak voltage) and makes the voltage reverse more often (higher frequency, shorter cycle).",
     ["generator", "frequency", "alternating current"], not_with=["S50-07", "S50-21", "S50-63", "S50-12"])

rows = [{"dev": "A bicycle dynamo is connected to a lamp. The bicycle stops at traffic lights."},
        {"dev": "A hand-turned generator is connected to a lamp. The handle is let go and the coil stops."},
        {"dev": "A small wind turbine's generator is connected to a lamp. The wind drops and the blades stop."},
        {"dev": "A water wheel's generator is connected to a lamp. The stream dries up and the wheel stops."}]
for r in rows:
    r["opts"] = ["No field lines are cut, so no voltage is induced",
                 ("The magnet loses its magnetism when it stops", "A permanent magnet keeps its magnetism. With no movement, no field lines are cut."),
                 ("The lamp has broken from too much current", "The lamp was fine while it lit. It goes out because, with no movement, no voltage is induced."),
                 ("The coil's resistance rises, so no current flows", "Stopping doesn't change the coil's resistance. With no movement, no field lines are cut and no voltage is induced.")]
vmcq("S50-06", "P6.16", 2, "{dev} Why does the lamp go out?", rows,
     "A voltage is induced only while the coil and magnet move relative to each other. When the turning stops, no field lines are cut, so there is no voltage and no current.",
     ["generator", "relative movement"], not_with=["S50-64", "S50-17", "S50-20"])

twotier("S50-07", "P6.16", 2, "A bicycle dynamo has a magnet that spins inside a fixed coil, turned by the wheel. The cyclist rides faster.",
        "What happens to the voltage induced in the coil?",
        [o("It increases", True),
         o("It stays the same", why="The magnet spins faster, so field lines are cut faster and the induced voltage increases."),
         o("It decreases", why="Faster spinning cuts field lines faster, so the voltage increases, not decreases.")],
        "Why?",
        [o("Its field lines get cut more quickly by the coil.", True, sup="It increases"),
         o("The faster wheel pushes more current into the coil.", why="The wheel turns the magnet; it doesn't put current into the coil. The magnet spins faster, so its field lines are cut faster.", sup="It increases"),
         o("The voltage is fixed; the lamp's resistance falls instead.", why="The induced voltage depends on how fast field lines are cut, so it rises with speed.", sup="It stays the same"),
         o("The coil heats up with speed, so the voltage across it falls.", why="Faster spinning cuts field lines faster, which gives a bigger voltage.", sup="It decreases")],
        "Faster riding spins the magnet faster, so field lines are cut faster and a bigger voltage is induced. The bigger voltage drives a bigger current through the lamp, so it is brighter.",
        ["generator", "induced voltage"], not_with=["S50-05", "S50-64"])

typed("S50-08", "P6.16", 2, "A hand-turned generator lights a lamp too brightly. State one way to make the generator itself induce a smaller voltage.",
      "A short phrase",
      ["turn it more slowly", "turn it slower", "turn the handle more slowly", "slower", "use a weaker magnet", "weaker magnet", "fewer turns",
       "use a coil with fewer turns", "fewer turns on the coil", "use a coil with a smaller area", "smaller area coil", "reduce the speed of turning", "fewer coils", "use fewer coils",
       "don't turn it so fast", "dont turn it so fast", "do not turn it as fast", "do not turn it so fast", "don't turn it as fast"],
      ["use a transformer", "step down transformer", "transformer", "reduce the current", "less current", "add a resistor", "turn it faster",
       "stronger magnet", "more turns", "smaller magnet", "turn it the other way", "thicker wire", "use a smaller lamp", "decrease the current", "turn it less"],
      ["turn it more slowly", "Turn the handle slower.", "use a weaker magnet", "fewer turns on the coil", "a coil with fewer turns",
       "turn it at a lower speed", "reduce the speed", "weaker magnet", "slowly", "turn the handle less quickly", "use a weeker magnet",
       "decrease the number of turns", "less turns on the coil", "spin the coil more slowly", "reduce the strength of the magnet",
       "use a coil with fewer loops", "weaken the magnet", "fewer windings on the coil", "less loops",
       "use a less powerful magnet", "use a magnet that is less strong", "decrease the area of the coil", "don't turn it so fast",
       "less rotations per second", "reduce the frequency of turning", "use fewer coils", "reduce the number of coils", "use fewer coils of wire"],
      ["use a transformer", "reduce the current", "add a resistor", "turn it faster", "stronger magnet", "more turns", "smaller magnet",
       "turn it the other way", "thicker wire", "not slower", "turn it less"],
      "A generator induces a smaller voltage if it turns more slowly, has a weaker magnet, or has fewer turns (or a smaller area) on its coil.",
      ["generator", "induced voltage"],
      rw={"use a transformer": "A transformer would change the voltage after the generator. Change the generator: turn it more slowly, or use a weaker magnet or fewer turns.",
          "step down transformer": "A transformer would change the voltage after the generator. Change the generator: turn it more slowly, or use a weaker magnet or fewer turns.",
          "transformer": "A transformer would change the voltage after the generator. Change the generator: turn it more slowly, or use a weaker magnet or fewer turns.",
          "reduce the current": "Say how. The current falls if the induced voltage falls: turn it more slowly, or use a weaker magnet or fewer turns.",
          "less current": "Say how. The current falls if the induced voltage falls: turn it more slowly, or use a weaker magnet or fewer turns.",
          "decrease the current": "Say how. The current falls if the induced voltage falls: turn it more slowly, or use a weaker magnet or fewer turns.",
          "add a resistor": "That changes the circuit, not the generator's voltage. Turn it more slowly, or use a weaker magnet or fewer turns.",
          "turn it faster": "Faster turning induces a bigger voltage. Turn it more slowly.",
          "stronger magnet": "A stronger magnet induces a bigger voltage. Use a weaker one.",
          "more turns": "More turns induce a bigger voltage. Use fewer.",
          "smaller magnet": "Smaller doesn't always mean weaker. Say a weaker magnet.",
          "turn it the other way": "Turning the other way gives the same size of voltage.",
          "thicker wire": "The induced voltage doesn't depend on the thickness of the wire.",
          "turn it less": "Say how it is turned: more slowly.",
          "use a smaller lamp": "That changes the lamp, not the generator. Turn it more slowly, or use a weaker magnet or fewer turns."},
      accept_if=[["slower"], ["slowly"], ["slow", "down"], ["less", "quickly"], ["less", "fast"], ["smaller", "coil"], ["reduce", "speed"], ["decrease", "speed"], ["lower", "speed"],
                 ["weaker"], ["fewer", "turns"], ["less", "turns"], ["reduce", "turns"], ["decrease", "turns"], ["smaller", "area"],
                 ["reduce", "strength"], ["decrease", "strength"], ["lower", "strength"], ["less", "strength"], ["weaken"], ["weakens"],
                 ["fewer", "loops"], ["less", "loops"], ["fewer", "windings"], ["less", "windings"], ["reduce", "windings"], ["reduce", "loops"],
                 ["less", "powerful"], ["less", "strong"], ["decrease", "area"], ["reduce", "area"], ["less", "rotations"], ["fewer", "rotations"],
                 ["reduce", "frequency"], ["fewer", "coils"], ["reduce", "coils"], ["less", "coils"], ["decrease", "coils"]],
      reject_words=["faster", "quicker", "stronger", "transformer", "not", "dont"],
      not_with=["S50-04", "S50-19"], model="Turn the handle more slowly")

rows = []
for how, key, a, b in [
        ("at right angles to", "Its largest value", ("Zero at that moment", "Moving at right angles to the field lines, the sides cut them as fast as they can: the voltage is at its largest."),
         ("Part way between", "At right angles is when the sides cut field lines fastest, so the voltage is at its largest, not part way.")),
        ("along (parallel to)", "Zero at that moment", ("Its largest value", "Moving along the field lines, the sides cut none of them at that moment, so the voltage is zero."),
         ("Part way between", "Moving along the field lines cuts none of them, so the voltage is zero at that moment.")),
        ("at an angle of about 45° to", "Part way between", ("Zero at that moment", "At 45° the sides still cut some field lines, so the voltage isn't zero."),
         ("Its largest value", "The sides cut field lines fastest when they move at right angles to them. At 45° they cut them more slowly."))]:
    rows.append({"how": how, "opts": [key, a, b]})
vmcq("S50-09", "P6.16", 3, "A coil turns steadily between the poles of a magnet. At one moment, its long sides are moving {how} the field lines. At that moment, is the induced voltage zero, at its largest, or part way between?",
     rows, "The voltage is largest when the sides move at right angles to the field lines (cutting them fastest) and zero when they move along the field lines (cutting none).",
     ["generator", "cutting field lines"])

mcq("S50-10", "P6.16", 1, "In most power station generators, the coils are fixed in place. What turns inside them?",
    [o("A magnet, turned by the turbine", True),
     o("A coil, turned by the turbine", why="The coils are fixed in place, so no coil turns. The turbine turns a magnet inside them."),
     o("A magnet, turned by the motor effect", why="The generator is turned by the turbine, not by the motor effect. The motor effect is how a motor turns."),
     o("A coil, turned by the motor effect", why="The coils are fixed, and a generator isn't turned by the motor effect. The turbine turns a magnet inside the coils.")],
    "A generator can turn a coil in a magnetic field, or turn a magnet inside a coil. Power stations turn a magnet (an electromagnet) inside fixed coils, driven by the turbine.",
    ["generator", "magnet"])

rows = []
for Vend, V in [(20, 8), (16, 12), (12, 9), (18, 9), (20, 13), (16, 4)]:
    s = Vend / 10
    rows.append({"Vend": Vend, "V": V, "s": s, "answer": r6(V / s)})
numeric("S50-11", "P6.16", 2, "The graph shows the peak voltage from a generator against the number of rotations its coil makes each second. "
        "Use the graph to find how many rotations each second give a peak voltage of {V} V.", "rotations per second", rows,
        "Go across from {V} V on the voltage axis to the line, then down to the rotation rate: {answer} rotations per second. The straight line through the origin shows the peak voltage is proportional to how fast the coil turns.",
        ["generator", "induced voltage", "proportional"], wrong_from=["V", "V*s", "10-V/s"], tol=dict(abs=0.2),
        graph=dict(kind="line", xlabel="rotations per second", ylabel="peak voltage in V", xmax=10, ymax=20, xstep=1, ystep=2,
                   lines=[dict(pts=[[0, 0], [10, "{Vend}"]])]))

rows = []
for b, n, ans, u, q in [(0, 5, 5, "Hz", 0), (0, 8, 8, "Hz", 0), (0, 12, 12, "Hz", 0), (0, 25, 25, "Hz", 0),
                        (1, 600, 10, "Hz", 1), (1, 1200, 20, "Hz", 1), (1, 1500, 25, "Hz", 1), (1, 3000, 50, "Hz", 1),
                        (2, 5, 10, "times each second", 2), (2, 12, 24, "times each second", 2), (2, 25, 50, "times each second", 2), (2, 40, 80, "times each second", 2)]:
    txt = ["The coil of a simple generator makes {n} rotations each second. What is the frequency of the voltage it induces?",
           "The coil of a simple generator makes {n} rotations each minute. What is the frequency of the voltage it induces?",
           "The coil of a simple generator makes {n} rotations each second. How many times each second does the induced voltage reverse direction?"][q]
    rows.append({"q": txt.replace("{n}", str(n)), "n": n, "u": u, "answer": ans, "_b": b})
numeric("S50-12", "P6.16", 2, "{q}", "{u}", rows,
        "One rotation of the coil gives one complete cycle of voltage: one way for half a rotation, the other way for the next half. So the frequency equals the rotations each second, and the voltage reverses twice in each rotation.",
        ["generator", "frequency", "alternating current"], wrong_from=["2*n", "n/2", "n*60", "n/60", "n/120", "n"],
        not_with=["S50-62"])
_split_by("S50-12", notes=("rotations each second", "rotations each minute", "reversals each second"), levels=(2, 2, 3))
_set("S50-12b", feedback="One rotation gives one complete cycle, so the frequency is the number of rotations each second. There are 60 s in 1 minute.\nf = {n} ÷ 60\nf = {answer} Hz")
_set("S50-12c", feedback="One rotation of the coil gives one complete cycle of voltage: one way for half a rotation, the other way for the next half. So the voltage reverses twice in each rotation.\nReversals each second = 2 × {n}\n= {answer}")

typed("S50-13", "P6.16", 1, "A coil is turned steadily between the poles of a magnet, and its ends are connected to a lamp. What type of current flows in the lamp?",
      "Two words",
      ["alternating current", "ac", "a.c.", "alternating", "a c", "an alternating current", "alternate current", "alternating current ac", "alternating current (a.c.)", "a.c current"],
      ["direct current", "dc", "d.c.", "induced current", "static", "steady current", "constant current", "electricity", "conventional current",
       "one way current", "electric current"],
      ["alternating current", "a.c.", "AC", "Alternating current (a.c.)", "alternating", "alternatng current", "altenating current", "an alternating current",
       "alternating current, it changes direction"],
      ["direct current", "dc", "induced current", "steady current", "electricity", "not alternating", "constant current"],
      "Each side of the coil moves one way through the field, then the other way, every turn, so the current keeps reversing: alternating current (a.c.).",
      ["alternating current", "generator"],
      rw={"direct current": "Direct current flows one way only. Here each side moves up then down through the field, so the current keeps reversing: alternating current.",
          "dc": "Direct current flows one way only. Here the current keeps reversing: alternating current (a.c.).",
          "d.c.": "Direct current flows one way only. Here the current keeps reversing: alternating current (a.c.).",
          "induced current": "It is induced, but say what type: alternating current, as it keeps reversing.",
          "static": "Static is charge that doesn't flow. Here the current keeps reversing: alternating current.",
          "steady current": "The current isn't steady: it keeps reversing. It is alternating current.",
          "constant current": "The current isn't constant: it keeps reversing. It is alternating current.",
          "electricity": "Say what type of current: alternating current.",
          "conventional current": "That is a way of describing current direction. The type here is alternating current.",
          "one way current": "The current keeps reversing: alternating current.",
          "electric current": "Say what type: alternating current."},
      accept_if=[["alternating"]],
      reject_words=["direct", "not", "dc", "steady", "constant"],
      not_with=["S50-03", "S50-16"])

mcq("S50-14", "P6.16", 3, "In a simple generator, each end of the turning coil is joined to its own slip ring, which turns with the coil. Brushes press on the rings. What do the slip rings and brushes do?",
    [o("They connect the turning coil to the circuit without the wires twisting.", True),
     o("They reverse the connections every half turn, so the output flows one way.", why="That is what a split-ring commutator does. Slip rings never swap the connections, so the output stays alternating."),
     o("They induce the voltage in the coil as the brushes rub on the rings.", why="Rubbing induces nothing. The voltage is induced as the coil's sides cut the field lines."),
     o("They turn the coil by pushing on it each time the brushes touch.", why="The coil is turned by whatever drives the generator. The brushes only make sliding contact.")],
    "The slip rings turn with the coil while the brushes stay still and press on them, so current flows out to the circuit without the wires twisting up. They never swap the connections, so the output is a.c.",
    ["slip rings", "brushes", "generator"])

spot("S50-15", "P6.16", 2, "A student explains how a hand-turned generator lights a lamp.",
     ["Current in the coil interacts with the magnet's field, so the coil turns.",
      "As the coil turns, its sides cut the magnet's field lines.",
      "This induces a voltage across the coil.",
      "The lamp completes the circuit, so a current flows and the lamp lights."], 0,
     [o("The person at the handle turns the coil between the poles.", True),
      o("The motor effect makes the coil turn between the magnet's poles.", why="A generator isn't turned by the motor effect. Something outside (here the person at the handle) must turn it."),
      o("Turning the handle makes a current, whose force turns the coil.", why="The current comes from the turning, not before it. The handle turns the coil directly; only then is a voltage induced."),
      o("The lamp's current makes the coil turn between the magnet's poles.", why="The lamp's current comes from the turning, so it can't be what does the turning.")],
     "A generator is turned from outside: turning the handle turns the coil. Then its sides cut the field lines, a voltage is induced, and the complete circuit lets a current flow.",
     ["generator", "induced voltage"], not_with=["S50-02", "S50-01"])

spot("S50-16", "P6.16", 3, "A student explains why a simple generator's voltage alternates.",
     ["The coil turns steadily between the poles of a magnet, one pole on each side.",
      "For half a turn, one side moves up through the field and the other side moves down.",
      "For the next half turn, both sides move up through the field.",
      "So the induced voltage reverses every half turn."], 2,
     [o("For the next half turn, the first side moves down and the other side moves up.", True),
      o("For the next half turn, both sides move down through the field.", why="The two sides always move in opposite directions, because they are on opposite sides of the axle."),
      o("For the next half turn, the sides move along the field and cut no lines.", why="The sides keep cutting field lines all the way round, except for a moment at the top and bottom."),
      o("For the next half turn, one side stops while the other carries on.", why="Both sides keep moving all the way round. Once past the top or bottom of its circle, each side moves the other way through the field.")],
     "The two sides are on opposite sides of the axle, so they always move in opposite directions. After half a turn each side moves the other way through the field, so the voltage reverses.",
     ["generator", "alternating current"], not_with=["S50-03", "S50-13", "S50-12"])

multi("S50-17", "P6.16", 2, "Which of these would induce a voltage in a coil? Choose all that apply.",
      [o("A magnet on a turning wheel, passing a fixed coil", True),
       o("A coil spinning between fixed magnets", True),
       o("A bar magnet resting in the middle of a coil", why="Nothing moves, so the field through the coil doesn't change and no voltage is induced."),
       o("A coil and a magnet glued together and spun as one", why="They spin together, so neither moves relative to the other. The field through the coil doesn't change."),
       o("A coil held still between fixed magnets, carrying a steady current", why="That is the motor effect: a current in a field gives a force. Nothing moves and the current is steady, so no voltage is induced.")],
      "Generators work either way: a coil turning in a magnetic field, or a magnet turning inside a coil. What matters is relative movement between the coil and the field.",
      ["generator", "relative movement"], not_with=["S50-20"])

_MG = ["Uses a current to make movement", "Uses movement to induce a voltage", "Uses a voltage to make a bigger voltage", "Uses movement to make a magnet"]
cols("S50-18", "P6.16", 1, "Which description fits each device? Choose one answer in each column.",
     [("An electric motor", [o(_MG[0], True), o(_MG[1], why="That is a generator. A motor uses a current in a magnetic field to make movement (the motor effect)."),
                             o(_MG[2], why="That describes a step-up transformer. A motor uses a current to make movement."),
                             o(_MG[3], why="A motor doesn't make magnets. It uses a current in a magnetic field to make movement.")]),
      ("A generator", [o(_MG[0], why="That is a motor. A generator is turned, and the movement induces a voltage."), o(_MG[1], True),
                       o(_MG[2], why="That describes a step-up transformer. A generator uses movement to induce a voltage."),
                       o(_MG[3], why="A generator doesn't make magnets. Its movement induces a voltage.")])],
     "A motor: current in, movement out (the motor effect). A generator: movement in, induced voltage out (electromagnetic induction).",
     ["generator", "electric motor", "motor effect"])

mcq("S50-19", "P6.16", 2, "Which change would **not** change the peak voltage of a simple generator?",
    [o("Turning the coil the other way, at the same speed", True),
     o("Turning the coil faster, in the same direction", why="Faster turning cuts field lines faster, so the peak voltage increases."),
     o("Using a coil with fewer turns, at the same speed", why="Each turn adds its own voltage, so fewer turns give a smaller peak voltage."),
     o("Using a weaker magnet, at the same speed", why="A weaker field means fewer field lines cut each second, so the peak voltage is smaller.")],
    "The peak voltage depends on how fast the coil turns, the strength of the field, and the number of turns (and area) of the coil. Turning the other way just reverses the order of the voltages.",
    ["generator", "induced voltage"], not_with=["S50-04", "S50-08", "S50-21"])

mcq("S50-20", "P6.16", 1, "For a generator to induce a voltage, what must happen?",
    [o("One part must keep moving past the other", True),
     o("The coil must carry a current from a cell", why="A generator needs no cell. Movement between the coil and the field induces the voltage."),
     o("The magnet must be stronger than the Earth's field", why="Any field induces a voltage if the coil moves through it, even the Earth's. Without movement, even a strong magnet induces nothing."),
     o("The coil must be wound on an iron core", why="An iron core can make the voltage bigger, but it isn't needed. Without movement nothing is induced, core or not.")],
    "A voltage is induced when a coil and a magnetic field move relative to each other: either the coil turns or the magnet turns.",
    ["generator", "relative movement"], not_with=["S50-17", "S50-06"])

_CMP = ["Generator P", "Generator Q", "They are the same"]
cols("S50-21", "P6.16", 3, "Generators P and Q are identical, except that P's coil has 100 turns and Q's coil has 200 turns. Both coils make 5 rotations each second. "
     "Compare their outputs. Choose one answer in each column.",
     [("Which has the bigger peak voltage?", [o(_CMP[0], why="P has fewer turns. Each turn adds its own voltage, so Q's peak voltage is bigger."), o(_CMP[1], True),
                                              o(_CMP[2], why="Q has twice as many turns, and each turn adds its own voltage, so Q's peak voltage is bigger.")]),
      ("Which has the higher frequency?", [o(_CMP[0], why="The frequency depends only on how many rotations the coil makes each second. Both make 5 rotations each second."),
                                           o(_CMP[1], why="More turns of wire make the voltage bigger, not more frequent. Both make 5 rotations each second."),
                                           o(_CMP[2], True)])],
     "More turns of wire give a bigger voltage. The frequency depends only on how fast the coil rotates: 5 rotations each second gives 5 Hz for both.",
     ["generator", "frequency", "induced voltage"], not_with=["S50-04", "S50-05", "S50-19", "S50-12"])

# ---- Spot the error practice set ----
spot("S50-61", "P6.16", 2, "A generator's coil makes 1800 rotations each minute. A student calculates the frequency of its output.",
     ["Rotations each second = 1800 × 60",
      "= 108 000",
      "Frequency = rotations each second",
      "f = 108 000 Hz"], 0,
     [o("Rotations each second = 1800 ÷ 60", True),
      o("Rotations each second = 1800 ÷ 3600", why="There are 60 seconds in a minute, not 3600. Divide by 60."),
      o("Rotations each second = 3600 ÷ 1800", why="There are 60 seconds in a minute, not 3600, and the rotations go on top: rotations ÷ seconds = 1800 ÷ 60."),
      o("Rotations each second = 60 ÷ 1800", why="60 ÷ 1800 is the time for one rotation, in seconds. Divide the rotations by the seconds: rotations each second = 1800 ÷ 60.")],
     "A second is a sixtieth of a minute.\nrotations each second = 1800 ÷ 60\n= 30\nThe frequency is 30 Hz. 108 000 Hz is far too high for a generator.",
     ["frequency", "generator"], carried=[1, 3], practice=True)

spot("S50-62", "P6.16", 3, "A generator's coil makes 25 rotations each second. A student calculates how many times each second the induced voltage reverses direction.",
     ["The coil makes 25 rotations each second.",
      "In each rotation, each side moves up, then down, through the field.",
      "So the voltage reverses once in each rotation.",
      "Reversals each second = 25 × 1",
      "= 25"], 2,
     [o("So the voltage reverses twice in each rotation.", True),
      o("So the voltage reverses four times in each rotation.", why="It reverses as each side changes from moving up to moving down, and back: twice per rotation, not four times."),
      o("So the voltage reverses once in every two rotations.", why="Each side changes direction twice in every rotation, so the voltage reverses twice per rotation."),
      o("So the voltage never reverses, as the coil turns one way.", why="The coil turns one way, but each side moves up then down through the field, so the voltage reverses.")],
     "Each side changes from moving up to moving down, and back again, in every rotation: two reversals per rotation. 25 × 2 = 50 reversals each second.",
     ["alternating current", "generator"], carried=[3, 4], practice=True)

spot("S50-63", "P6.16", 2, "A student explains what happens when a generator's coil is turned faster.",
     ["Turning the coil faster makes its sides cut field lines faster.",
      "So the peak voltage stays the same.",
      "Each side also moves up and down through the field more often.",
      "So the frequency of the output gets higher."], 1,
     [o("So a bigger peak voltage is induced.", True),
      o("So the induced current increases, but the voltage does not.", why="A current needs a voltage to drive it. Cutting field lines faster induces a bigger voltage."),
      o("So a smaller peak voltage is induced, as each side spends less time in the field.", why="What matters is how fast field lines are cut. Turning faster cuts them faster, so the peak voltage is bigger."),
      o("So the magnet's field gets stronger as well.", why="The magnet doesn't change. The voltage is bigger because field lines are cut faster.")],
     "Cutting field lines faster induces a bigger voltage, so turning faster raises both the peak voltage and the frequency.",
     ["generator", "induced voltage"], practice=True)

spot("S50-64", "P6.16", 2, "A student explains how a bicycle dynamo lights a lamp.",
     ["The wheel turns the magnet inside the dynamo's coil.",
      "The coil's wires cut the magnet's field lines, which induces a voltage.",
      "The faster the cyclist goes, the bigger the voltage and the brighter the lamp.",
      "When the bicycle stops, the coil keeps its voltage, so the lamp stays lit."], 3,
     [o("When the bicycle stops, no field lines are cut, so the lamp goes out.", True),
      o("When the bicycle stops, the coil's resistance rises, so the lamp goes out.", why="Stopping doesn't change the coil's resistance. With no movement, no field lines are cut and no voltage is induced."),
      o("When the bicycle stops, the coil's current slowly runs out, so the lamp dims.", why="A coil doesn't store current like a battery. With no movement no voltage is induced, so the current stops at once."),
      o("When the bicycle stops, the magnet's field lines vanish until it moves again.", why="A permanent magnet's field is always there. It just isn't moving, so no field lines are cut.")],
     "A voltage is induced only while the magnet turns. When the bicycle stops, no field lines are cut, so there is no voltage and the lamp goes out.",
     ["generator", "relative movement"], practice=True)
