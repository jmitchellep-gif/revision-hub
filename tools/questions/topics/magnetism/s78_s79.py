# Magnetism stars S78 Electromagnets and fields (P6.9, P6.10, P6.11) and S79 Transformers (P6.17, P6.18, P6.19, P6.20).
# Physics only (4PH1), examined mostly on Paper 2P.
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t6/misconceptions.md):
# soft iron core left out of an electromagnet, or a permanent magnet described instead; generic electrical safety
# (gloves, goggles, shocks) given in place of the falling load; only the outer loops or only the centre line of a coil's
# field; missing or contradicting arrows; the force on a moving charge drawn along the path (a tangent) instead of
# towards the centre; conventional current not taken as opposite to electron motion; the particle's speed said to
# increase; the field thought to change as the particle moves; current said to flow through the core into the
# secondary coil; d.c. thought to work; 'turns ratio' written in place of the equation; the turns equation inverted
# (the "118 turns" error) or mis-substituted; kV not converted (power-of-ten slips); input power = output power used
# where the turns equation was needed and the reverse; stepping up thought to cut losses by lowering the resistance;
# heating not linked to the smaller current; step-up and step-down swapped; no reason given for the low voltage in homes;
# changing the primary circuit (current, voltage) when asked how to change the primary coil.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Diagrams cannot be drawn, so set-ups are described in words. Directions on the page: "up the page", "to the right",
# "into the page" (away from you) and "out of the page" (towards you).


def _r(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


def _sp(n):
    """Number as students write it: a space every three digits from 10 000 up."""
    s = ("%f" % n).rstrip("0").rstrip(".")
    whole, _, dec = s.partition(".")
    if len(whole) > 4:
        whole = "{:,}".format(int(whole)).replace(",", " ")
    return whole + ("." + dec if dec else "")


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


def _kv(*pairs):
    """'Use volts: 11 kV is 11 000 V.' for each voltage the stem gives in kV (pairs of value in V, value as shown)."""
    ks = ["%s kV is %s V" % (_sp(shown), _sp(volts)) for volts, shown in pairs if volts != shown]
    return "Use volts: " + " and ".join(ks) + "." if ks else ""


def _fields(it, f):
    for v in it["variants"]:
        v.update(f(v))


def _split_by(item_id, notes, levels):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            for v in it["variants"]:
                v.pop("_b", None)


def _item(item_id):
    return next(it for it in items if it["id"] == item_id)


def _volts(val, unit):
    """A voltage in V shown as the stem gives it: '11 kV' or '230 V'."""
    return (_sp(val / 1000) + " kV") if unit == "kV" else (_sp(val) + " V")


# =====================================================================
# S78 Electromagnets and fields
# P6.9 construction of electromagnets
# =====================================================================

cols("S78-01", "P6.9", 1, "An electromagnet is being built. Choose one answer in each column.",
     [("What the core does",
       [o("It is magnetised, so the field is stronger", True),
        o("It carries the current through the middle", why="The current flows only in the wire of the coil, not in the core. The core is magnetised by the coil's field and makes it much stronger."),
        o("It keeps its magnetism once switched off", why="That describes a permanent magnet. A soft iron core is magnetised only while the current flows, so the electromagnet can be switched off."),
        o("It only holds the turns of wire in shape", why="An iron core does far more than hold the turns: it is magnetised by the coil and makes the field much stronger.")]),
      ("What is wound around the core",
       [o("A coil of insulated wire", True),
        o("A coil of bare wire", why="Bare turns touching each other (and the iron core) would let the current take a short cut instead of going round every turn. The wire must be insulated."),
        o("A single turn of insulated wire", why="One turn makes only a weak field. Winding many turns into a coil adds the fields of all the turns together."),
        o("A single turn of bare wire", why="Two slips: one turn makes only a weak field, and bare wire lets the current take a short cut through the core. Use a coil of many turns of insulated wire.")])],
     "An electromagnet is a coil of insulated wire wound around a soft iron core, connected to a supply. The current makes a magnetic field, and the soft iron core makes it much stronger.",
     ["electromagnet", "soft iron core", "coil"], not_with=["S78-03", "S78-04", "S78-08", "S78-28"])

multi("S78-02", "P6.9", 2, "Which of these changes would make an electromagnet stronger? Choose all that apply.",
      [o("Winding more turns of wire on the coil", True),
       o("Increasing the current in the coil", True),
       o("Putting a soft iron core into a coil that has no core", True),
       o("Increasing the resistance of the wire, with the same supply", why="With the same supply, a larger resistance makes the current smaller, so the electromagnet gets weaker, not stronger."),
       o("Using a thinner wire with the same current", why="With the same current and the same number of turns, the field is just as strong. A thinner wire only has a larger resistance."),
       o("Using wire with thicker plastic insulation", why="The insulation only stops the turns touching. Thicker insulation spaces the turns out a little, which if anything makes the field weaker."),
       o("Using a longer coil with the same number of turns", why="Spreading the same turns over a longer coil puts them further apart, so the field inside is weaker, not stronger.")],
      "An electromagnet is stronger with more turns on the coil, a larger current, and a soft iron core.",
      ["electromagnet", "turns", "current", "soft iron core"], not_with=["S78-04", "S78-05"])

twotier("S78-03", "P6.9", 2,
        "A student winds a coil of insulated wire around an iron nail and connects it to a cell. It picks up 4 paperclips. "
        "She replaces the iron nail with a copper rod of the same size, keeping the same coil and cell.",
        "How many paperclips will it pick up now?",
        [o("Fewer", True),
         o("The same number", why="The core matters: iron is magnetised by the coil and makes the field much stronger. Copper isn't magnetic, so the field is weaker."),
         o("More", why="Copper isn't magnetic, so it adds nothing to the field. Without the iron the electromagnet is weaker.")],
        "Why?",
        [o("Copper is not magnetic, so the field is weaker.", True, sup="Fewer"),
         o("Copper is a better conductor, so more current flows in the coil.", why="The current flows in the coil, not the core, so the core's conductivity doesn't matter. Copper isn't magnetic.", sup="More"),
         o("A copper rod is heavier, so the coil can lift less with it inside.", why="The rod sits inside the coil, so its weight doesn't take away from what the electromagnet lifts (and copper is only a little denser than iron). The field is weaker because copper isn't magnetic.", sup="Fewer"),
         o("The core only holds the coil in shape, so its material doesn't matter.", why="An iron core is magnetised by the coil and makes the field much stronger. A copper core does nothing.", sup="The same number")],
        "An iron core is magnetised by the coil's field and makes the electromagnet much stronger. Copper isn't a magnetic material, so with a copper core the electromagnet is weaker and lifts fewer paperclips.",
        ["electromagnet", "core", "magnetic material"], not_with=["S78-01", "S78-04", "S78-28"])

typed("S78-04", "P6.9", 1, "{s} uses an electromagnet: a coil of insulated wire wound around a core. Name the material normally used for the core.",
      "One or two words",
      ["soft iron", "iron", "soft iron core", "iron core", "a soft iron core", "magnetically soft material", "a magnetically soft material",
       "magnetically soft iron", "pure iron", "soft iron (magnetically soft)"],
      ["steel", "steel core", "hard iron", "copper", "aluminium", "nickel", "cobalt", "magnet", "permanent magnet", "bar magnet", "plastic",
       "wood", "iron filings", "metal", "magnetic material", "magnetite", "lodestone"],
      ["Soft iron", "soft iron", "iron", "soft irn", "sofft iron", "a soft iron core", "soft-iron", "iron (soft)", "soft iron because it loses its magnetism easily",
       "magnetically soft material", "pure iron", "soft iron core", "it's made of soft iron"],
      ["steel", "copper", "aluminium", "nickel", "magnet", "plastic", "iron filings", "metal", "magnetic material", "hard steel",
       "not iron", "steel or iron", "ion", "wood", "iron oxide"],
      "The core is soft iron. It is easily magnetised, which makes the field much stronger, and loses its magnetism as soon as the current is switched off.",
      ["soft iron", "electromagnet", "core"],
      rw={"steel": "Steel is magnetically hard: it would stay magnetised after the current is switched off. The core is soft iron.",
          "steel core": "Steel is magnetically hard: it would stay magnetised after the current is switched off. The core is soft iron.",
          "hard iron": "The core must be magnetically soft, so it loses its magnetism when switched off: soft iron.",
          "copper": "Copper is used for the wire, but it isn't magnetic, so it is no use as a core. The core is soft iron.",
          "aluminium": "Aluminium isn't a magnetic material, so it does nothing as a core. The core is soft iron.",
          "nickel": "Nickel is magnetic, but it isn't what is normally used: the core is soft iron, which magnetises far more strongly.",
          "cobalt": "Cobalt is magnetic, but it isn't what is normally used: the core is soft iron, which is easily magnetised and demagnetised.",
          "magnet": "The core isn't a magnet on its own: it is magnetised by the coil. Name the material: soft iron.",
          "permanent magnet": "A permanent magnet can't be switched off. The core is soft iron, which is magnetised only while the current flows.",
          "bar magnet": "A bar magnet can't be switched off. The core is soft iron, which is magnetised only while the current flows.",
          "plastic": "Plastic isn't magnetic, so it does nothing as a core. The core is soft iron.",
          "wood": "Wood isn't magnetic, so it does nothing as a core. The core is soft iron.",
          "iron filings": "Iron filings are used to show field patterns. The core is a solid piece of soft iron.",
          "metal": "Which metal? Copper or aluminium would do nothing. Name it: soft iron.",
          "magnetic material": "Steel is a magnetic material too, and it would stay magnetised. Be exact: soft iron.",
          "magnetite": "Magnetite is a natural magnet. The core is soft iron, which is magnetised only while the current flows.",
          "lodestone": "Lodestone is a natural magnet. The core is soft iron, which is magnetised only while the current flows."},
      accept_if=[["iron"], ["magnetically", "soft"], ["soft", "magnetic", "material"]],
      reject_words=["not", "steel", "filings", "hard", "oxide", "copper"],
      variants=[{"s": "A relay switch"}, {"s": "An electric door lock"}, {"s": "An electric bell"}],
      not_with=["S78-01", "S78-03", "S78-28"])

_P5 = ["They swap over", "They stay the same", "They disappear"]
cols("S78-05", "P6.9", 2, "The current through an electromagnet is reversed. Its size stays the same. Choose one answer in each column.",
     [("What happens to its north and south poles?",
       [o(_P5[0], True),
        o(_P5[1], why="The direction of the field depends on the direction of the current. Reverse the current and the poles swap over."),
        o(_P5[2], why="A current still flows, so there is still a magnetic field and still two poles. They swap over.")]),
      ("What happens to its strength?",
       [o("It stays the same", True),
        o("It gets stronger", why="Strength depends on the size of the current, the number of turns and the core. None of these has changed."),
        o("It gets weaker", why="Strength depends on the size of the current, the number of turns and the core. None of these has changed.")])],
     "Reversing the current reverses the magnetic field, so the poles swap over. The size of the current is the same, so the electromagnet is just as strong.",
     ["electromagnet", "poles", "current"], not_with=["S78-02"])

v = []
for m, x in [(500, 1.5), (400, 2.0), (300, 1.0), (450, 2.0), (500, 0.5), (400, 1.5)]:
    v.append({"m": m, "x": "%.1f" % x, "answer": _r(m * x / 2.5)})
_G6 = dict(kind="line", xlabel="current in A", ylabel="mass lifted in g", xmax=2.5, ymax=500, xstep=0.5, ystep=100,
           lines=[dict(pts=[[0, 0], [2.5, "{m}"]])])
numeric("S78-06a", "P6.9", 2,
        "A student measures the greatest mass an electromagnet can lift at different currents. The graph shows her line of best fit. "
        "What mass can it lift when the current is {x} A?", "g", v,
        "Go up from the current on the x-axis to the line, then across to the y-axis. A larger current makes the electromagnet stronger, so it lifts more.",
        ["electromagnet", "current", "line of best fit"], wrong_from=["m", "m*x", "m/x"], graph=_G6, tol=dict(abs=20), band="read the mass")
v = []
for m, M in [(500, 200), (400, 320), (250, 150), (450, 180), (500, 100), (400, 160)]:
    v.append({"m": m, "M": M, "answer": _r(M * 2.5 / m)})
numeric("S78-06b", "P6.9", 2,
        "A student measures the greatest mass an electromagnet can lift at different currents. The graph shows her line of best fit. "
        "What current is needed to lift {M} g?", "A", v,
        "Go across from the mass on the y-axis to the line, then down to the x-axis. A heavier load needs a larger current, because a larger current makes the electromagnet stronger.",
        ["electromagnet", "current", "line of best fit"], wrong_from=["M/100", "M/m", "2.5"], graph=_G6, tol=dict(abs=0.1), band="read the current")

mcq("S78-07", "P6.9", 2,
    "Students hang slotted masses from an electromagnet run from a low-voltage power pack. Which is the main hazard in this experiment, and how should they reduce it?",
    [o("The masses may fall when the current is switched off: stand clear of the space below.", True),
     o("The power pack may give a shock when the current is switched on: wear rubber gloves throughout.", why="A low-voltage power pack can't drive a dangerous current through you. The real hazard is the masses falling."),
     o("The iron core may shatter when the masses are added: wear safety glasses throughout.", why="An iron core doesn't shatter, and glasses don't protect your feet. The masses can fall when the current is switched off."),
     o("The coil may pull in steel tools when the current is switched on: keep them off the bench.", why="A small electromagnet only attracts things very close to it. The hazard is the load falling.")],
    "The electromagnet lets go of the masses when the current is switched off or the load gets too heavy. Don't stand with your feet underneath. (A large current can also make the coil hot.)",
    ["electromagnet", "hazard"])

mcq("S78-08", "P6.9", 1, "Which is an advantage of an electromagnet over a permanent magnet?",
    [o("It can be switched on and off.", True),
     o("It needs no electrical supply.", why="That is an advantage of a permanent magnet. An electromagnet only works while a current flows."),
     o("It doesn't get hot when it is used.", why="The current heats the coil, so an electromagnet can get warm. A permanent magnet has no current, so it doesn't heat up."),
     o("It attracts aluminium as well as iron.", why="No magnet attracts aluminium: it isn't a magnetic material.")],
    "An electromagnet is only magnetic while a current flows, so it can be switched on and off. Its strength can also be changed by changing the current.",
    ["electromagnet", "permanent magnet"])

# =====================================================================
# P6.10 field patterns of a straight wire, a flat circular coil and a solenoid
# =====================================================================

mcq("S78-10", "P6.10", 1,
    "A long vertical wire passes through a hole in a flat horizontal card and carries a current. Plotting compasses are placed on the card at different points around the wire. "
    "Which way does each compass needle point?",
    [o("Along a circle centred on the wire", True),
     o("Straight in towards the wire", why="The field doesn't point in towards the wire. The field lines are circles around the wire, and each needle lines up along one."),
     o("Along the wire, up through the card", why="The needle lies flat on the card, and the field goes round the wire, not along it. Each needle points along a circle around the wire."),
     o("North, the same way at every point", why="Close to the wire, its field is much stronger than the Earth's. Each needle lines up along a circle around the wire.")],
    "The field lines around a straight current-carrying wire are circles centred on the wire. A compass needle lines up along the field, so each one points along a circle round the wire.",
    ["magnetic field", "field lines", "straight wire"], not_with=["S78-11", "S78-12"])

twotier("S78-11", "P6.10", 2,
        "A long straight wire carries a current. A student draws the circular magnetic field lines around it.",
        "How should the spacing of the circles change further from the wire?",
        [o("Further apart", True),
         o("Closer together", why="Lines close together show a strong field. The field is weaker further from the wire, so the circles get further apart."),
         o("The same spacing", why="Equal spacing would mean the field is equally strong everywhere. It gets weaker further from the wire, so the circles spread out.")],
        "Why?",
        [o("The field is weaker further from the wire.", True, sup="Further apart"),
         o("The current spreads out further from the wire.", why="The current stays in the wire. The spacing shows the field, which is weaker further away.", sup="Further apart"),
         o("Bigger circles crowd together further from the wire.", why="Bigger circles don't crowd together: the lines spread out because the field is weaker further from the wire.", sup="Closer together"),
         o("The current is the same all along the wire.", why="The current is the same, but the field it makes is weaker further from the wire, so the circles spread out.", sup="The same spacing")],
        "Field lines closer together show a stronger field. The field of a straight wire is strongest close to the wire, so the circles get further apart further out.",
        ["magnetic field", "field lines", "field strength"], not_with=["S78-10"])

_RG = ["Clockwise", "Anticlockwise"]
twotier("S78-12a", "P6.10", 2,
        "A long vertical wire passes through a hole in a flat horizontal card. The current in the wire flows upwards.",
        "Seen from above, which way do the magnetic field lines go round the wire?",
        [o(_RG[1], True),
         o(_RG[0], why="Use the right-hand grip rule: right thumb pointing up the wire (the current), and your fingers curl anticlockwise seen from above.")],
        "Which hand, held which way, shows this?",
        [o("Right hand, thumb pointing up the wire", True, sup=_RG[1]),
         o("Right hand, thumb pointing down the wire", why="The thumb points along the current, which flows up the wire, not down.", sup=_RG[0]),
         o("Left hand, thumb pointing up the wire", why="The grip rule uses the right hand. The left hand gives the opposite direction.", sup=_RG[0]),
         o("Left hand, thumb pointing down the wire", why="Two slips that happen to cancel: the grip rule uses the right hand, and the thumb points along the current, which flows up.", sup=_RG[1])],
        "Right-hand grip rule: point your right thumb along the current; your fingers curl the way the field lines go. Current up through the card gives anticlockwise field lines seen from above.",
        ["right-hand grip rule", "field lines", "current"], not_with=["S78-10", "S78-17"], band="current upwards")
twotier("S78-12b", "P6.10", 2,
        "A long vertical wire passes through a hole in a flat horizontal card. The current in the wire flows downwards.",
        "Seen from above, which way do the magnetic field lines go round the wire?",
        [o(_RG[0], True),
         o(_RG[1], why="Use the right-hand grip rule: right thumb pointing down the wire (the current), and your fingers curl clockwise seen from above.")],
        "Which hand, held which way, shows this?",
        [o("Right hand, thumb pointing down the wire", True, sup=_RG[0]),
         o("Right hand, thumb pointing up the wire", why="The thumb points along the current, which flows down the wire, not up.", sup=_RG[1]),
         o("Left hand, thumb pointing down the wire", why="The grip rule uses the right hand. The left hand gives the opposite direction.", sup=_RG[1]),
         o("Left hand, thumb pointing up the wire", why="Two slips that happen to cancel: the grip rule uses the right hand, and the thumb points along the current, which flows down.", sup=_RG[0])],
        "Right-hand grip rule: point your right thumb along the current; your fingers curl the way the field lines go. Current down through the card gives clockwise field lines seen from above.",
        ["right-hand grip rule", "field lines", "current"], not_with=["S78-10", "S78-17"], band="current downwards")

_SOL = ["Parallel, evenly spaced lines", "Like the field of a bar magnet", "Circles around the axis", "No field lines at all"]
cols("S78-13", "P6.10", 2, "A long solenoid carries a current. What is the magnetic field like? Choose one answer in each column.",
     [("Inside the solenoid",
       [o(_SOL[0], True),
        o(_SOL[1], why="That describes the field outside. Inside, the lines run straight along the solenoid, parallel and evenly spaced: a uniform field."),
        o(_SOL[2], why="Each turn has circles round its own wire, but inside the solenoid they add up to straight lines along it, parallel and evenly spaced."),
        o(_SOL[3], why="The fields of all the turns add up inside, so the field there is strong. Its lines are parallel and evenly spaced.")]),
      ("Outside the solenoid",
       [o(_SOL[1], True),
        o(_SOL[0], why="Parallel, evenly spaced lines describe the uniform field inside. Outside, the lines loop round from one end to the other, like a bar magnet's."),
        o(_SOL[2], why="Circles describe the field of a single straight wire. Outside a solenoid the lines loop from one end to the other, like a bar magnet's."),
        o(_SOL[3], why="There is a field outside: the lines loop from one end to the other, like the field of a bar magnet.")])],
     "Inside a solenoid the field is strong and uniform: parallel, evenly spaced lines. Outside, it looks like the field of a bar magnet, with a north pole at one end and a south pole at the other.",
     ["solenoid", "uniform field", "field lines"], not_with=["S78-16", "S78-19"])

_ENDS = ["End X", "End Y", "Neither end"]
_DIR = ["From X towards Y", "From Y towards X", "Out from the middle towards X and Y"]
cols("S78-14a", "P6.10", 3,
     "A solenoid lies along a bench with end X on the left and end Y on the right. Looking at end X, the current flows anticlockwise round the turns. Choose one answer in each column.",
     [("Which end is the north pole?",
       [o(_ENDS[0], True),
        o(_ENDS[1], why="Grip the solenoid with your right hand, fingers following the current. Your thumb points to the north pole, out of end X."),
        o(_ENDS[2], why="A solenoid carrying a current has poles like a bar magnet: one end north, the other south. Here X is north.")]),
      ("Which way do the field lines inside point?",
       [o(_DIR[1], True),
        o(_DIR[0], why="Outside, lines go from north to south. Inside, they carry on round the loop: from the south end (Y) to the north end (X)."),
        o(_DIR[2], why="Field lines don't start in the middle. Inside a solenoid they run straight along it, from the south end to the north end.")])],
     "Right-hand grip: fingers round the turns in the direction of the current, thumb points to the north pole. Field lines leave the north end and go round outside to the south end, then run inside from south to north.",
     ["solenoid", "right-hand grip rule", "north pole"], not_with=["S78-16", "S78-19", "S78-62"], band="anticlockwise at X")
cols("S78-14b", "P6.10", 3,
     "A solenoid lies along a bench with end X on the left and end Y on the right. Looking at end X, the current flows clockwise round the turns. Choose one answer in each column.",
     [("Which end is the north pole?",
       [o(_ENDS[1], True),
        o(_ENDS[0], why="Grip the solenoid with your right hand, fingers following the current. Your thumb points away from X, towards Y: Y is the north pole."),
        o(_ENDS[2], why="A solenoid carrying a current has poles like a bar magnet: one end north, the other south. Here Y is north.")]),
      ("Which way do the field lines inside point?",
       [o(_DIR[0], True),
        o(_DIR[1], why="Outside, lines go from north to south. Inside, they carry on round the loop: from the south end (X) to the north end (Y)."),
        o(_DIR[2], why="Field lines don't start in the middle. Inside a solenoid they run straight along it, from the south end to the north end.")])],
     "Right-hand grip: fingers round the turns in the direction of the current, thumb points to the north pole. Field lines leave the north end and go round outside to the south end, then run inside from south to north.",
     ["solenoid", "right-hand grip rule", "north pole"], not_with=["S78-16", "S78-19", "S78-62"], band="clockwise at X")

multi("S78-15", "P6.10", 2, "A flat circular coil of wire carries a current. Which of these describe its magnetic field? Choose all that apply.",
      [o("Close to the wire, the field lines are loops around the wire.", True),
       o("At the centre, a field line passes straight through the coil at right angles to it.", True),
       o("Reversing the current reverses the direction of every field line.", True),
       o("At the centre, there are no field lines because the fields cancel.", why="The fields from all parts of the coil point the same way at the centre, so they add up. A straight line passes through the centre."),
       o("At the centre, the field lines lie flat in the same plane as the coil.", why="At the centre the line goes straight through the coil, at right angles to it, not flat along it."),
       o("The field lines are circles lying flat around the outside of the coil.", why="The lines loop round the wire itself and pass through the middle of the coil. They don't circle round the outside in its plane.")],
      "Near the wire the field lines are loops round the wire, as for a straight wire. At the centre they add up to a straight line through the coil, at right angles to it. Reversing the current reverses every arrow.",
      ["flat coil", "field lines", "magnetic field"])

typed("S78-16", "P6.10", 1, "What name is given to a long coil of wire with many turns, like a stretched-out spring?", "One word",
      ["solenoid", "a solenoid", "solenoid coil", "a long solenoid"],
      ["coil", "electromagnet", "helix", "spring", "inductor", "transformer", "magnet", "bar magnet", "wire", "conductor", "dynamo", "motor", "generator"],
      ["Solenoid", "solenoid", "soleniod", "solanoid", "a solenoid", "soleonid", "solenoid coil", "solenoide"],
      ["coil", "electromagnet", "helix", "spring", "inductor", "transformer", "magnet", "wire", "not a solenoid", "motor"],
      "A long coil of wire with many turns is a solenoid. With a current in it, its field is like a bar magnet's outside and uniform inside.",
      ["solenoid"],
      rw={"coil": "It is a coil, but a long coil like this has its own name: a solenoid.",
          "electromagnet": "An electromagnet is a coil with a current in it, usually around an iron core. The long coil itself is called a solenoid.",
          "helix": "Helix describes the shape. The name used in physics for this coil of wire is a solenoid.",
          "spring": "It looks like a spring, but a coil of wire like this is called a solenoid.",
          "inductor": "The name used for this coil in your course is solenoid.",
          "transformer": "A transformer has two coils on an iron core. One long coil of wire is a solenoid.",
          "magnet": "It acts like a magnet only while a current flows. The coil itself is called a solenoid.",
          "bar magnet": "Its field looks like a bar magnet's when a current flows, but the coil itself is called a solenoid.",
          "wire": "It is made of wire. A long coil of it is called a solenoid.",
          "conductor": "It is a conductor, but a long coil of wire has its own name: a solenoid.",
          "dynamo": "A dynamo is a generator. A long coil of wire on its own is a solenoid.",
          "motor": "A motor has a coil that turns in a magnetic field. A long coil of wire on its own is a solenoid.",
          "generator": "A generator has a coil and a magnet that turn. A long coil of wire on its own is a solenoid."},
      not_with=["S78-13", "S78-14", "S78-19", "S78-62"])

typed("S78-17", "P6.10", 1, "Name the rule used to find {s}.", "A short phrase",
      ["right hand grip rule", "right-hand grip rule", "the right hand grip rule", "right hand grip", "grip rule", "right hand rule",
       "right-hand rule", "right hand thumb rule", "right hand screw rule", "corkscrew rule", "maxwells corkscrew rule", "screw rule",
       "maxwells right hand grip rule", "right hand gripping rule", "maxwells screw rule", "maxwells right hand screw rule"],
      ["left hand rule", "flemings left hand rule", "flemings right hand rule", "fleming's left-hand rule", "fleming's right-hand rule", "fleming's rule",
       "left hand grip rule", "flemings rule", "north to south", "compass", "plotting compass", "iron filings", "motor rule", "dynamo rule",
       "clock rule", "clock face rule"],
      ["right hand grip rule", "Right-hand grip rule", "the right hand grip rule", "right hand grip", "rihgt hand grip rule", "right hand gripp rule",
       "right-hand rule", "Maxwell's corkscrew rule", "corkscrew rule", "right hand thumb rule", "the grip rule", "right hand screw rule",
       "right hand gripping rule", "Maxwell's screw rule", "the right-hand gripping rule", "Maxwell's rule"],
      ["left hand rule", "Fleming's left hand rule", "Fleming's right hand rule", "left hand grip rule", "flemings rule",
       "compass", "iron filings", "north to south", "Fleming's left-hand rule", "motor rule", "clock rule", "clock face rule"],
      "Right-hand grip rule: grip the wire with your right hand, thumb along the current, and your fingers curl the way the field goes. For a solenoid, fingers follow the current round the turns and the thumb points to the north pole.",
      ["right-hand grip rule"],
      rw={"left hand rule": "Fleming's left-hand rule gives the direction of the force on a current in a field. The field around a current uses the right-hand grip rule.",
          "flemings left hand rule": "Fleming's left-hand rule gives the direction of the force on a current in a field. The field around a current uses the right-hand grip rule.",
          "fleming's left-hand rule": "Fleming's left-hand rule gives the direction of the force on a current in a field. The field around a current uses the right-hand grip rule.",
          "flemings right hand rule": "That is a different rule, not in your course. Use the right-hand grip rule: thumb along the current, fingers curl with the field.",
          "fleming's right-hand rule": "That is a different rule, not in your course. Use the right-hand grip rule: thumb along the current, fingers curl with the field.",
          "fleming's rule": "Fleming's rules use three fingers. The field around a current uses the right-hand grip rule.",
          "flemings rule": "Fleming's rules use three fingers. The field around a current uses the right-hand grip rule.",
          "left hand grip rule": "It is the right hand. The left hand gives the opposite direction.",
          "north to south": "That is the direction of field lines outside a magnet. Name the rule: the right-hand grip rule.",
          "compass": "A plotting compass shows the field direction in an experiment. The rule is the right-hand grip rule.",
          "plotting compass": "A plotting compass shows the field direction in an experiment. The rule is the right-hand grip rule.",
          "iron filings": "Iron filings show the shape of a field but not its direction. The rule is the right-hand grip rule.",
          "motor rule": "The motor effect uses Fleming's left-hand rule, for the force. The field around a current uses the right-hand grip rule.",
          "dynamo rule": "Name the rule for the field around a current: the right-hand grip rule.",
          "clock rule": "The clock rule names the poles at the ends of a coil. For the field around a wire, use the right-hand grip rule.",
          "clock face rule": "The clock rule names the poles at the ends of a coil. For the field around a wire, use the right-hand grip rule."},
      accept_if=[["grip"], ["gripping"], ["corkscrew"], ["maxwell"], ["maxwells"], ["right", "screw"], ["right", "thumb"]],
      reject_words=["left", "fleming", "flemings", "not"],
      variants=[{"s": "the direction of the magnetic field around a straight wire carrying a current"},
                {"s": "which way the circular field lines go round a wire that carries a current"}],
      not_with=["S78-12", "S78-64"], model="right-hand grip rule")

mcq("S78-19", "P6.10", 2, "A long solenoid carries a current. Where is its magnetic field strongest?",
    [o("Inside the solenoid", True),
     o("Next to the middle, outside", why="Outside the middle, the lines are spread far apart, so the field there is weak. The lines are packed most closely inside."),
     o("Just beyond each end", why="Just beyond the ends the lines start to spread out, so the field is weaker than inside. It is strongest inside the solenoid."),
     o("The same everywhere", why="The lines are packed closely together inside and spread out outside, so the field is strongest inside.")],
    "The fields of all the turns add up inside a solenoid, giving a strong, uniform field there: the field lines are closest together inside.",
    ["solenoid", "field strength"], not_with=["S78-13", "S78-16"])

# =====================================================================
# P6.11 force on a charged particle moving in a magnetic field
# =====================================================================

multi("S78-20a", "P6.11", 2,
      "A uniform magnetic field points from left to right across the page. Which of these particles feel a force from the field? Choose all that apply.",
      [o("An electron moving up the page", True),
       o("A proton moving into the page", True),
       o("An alpha particle moving diagonally across the page", True),
       o("A proton moving from left to right", why="It moves parallel to the field lines, so there is no force on it."),
       o("An electron moving from right to left", why="It moves along the field lines (the opposite way), which is still parallel to the field: no force."),
       o("A neutron moving up the page", why="A neutron has no charge, so the magnetic field exerts no force on it."),
       o("A proton at rest in the field", why="A charged particle feels a force from a magnetic field only while it is moving.")],
      "A charged particle feels a force when it moves across a magnetic field. There is no force if it moves parallel to the field (either way), if it is at rest, or if it has no charge.",
      ["charged particle", "magnetic field", "parallel"], not_with=["S78-25", "S78-26"], band="field across the page")
multi("S78-20b", "P6.11", 2,
      "A uniform magnetic field points up the page. Which of these particles feel a force from the field? Choose all that apply.",
      [o("A proton moving from left to right", True),
       o("An electron moving out of the page", True),
       o("An alpha particle moving diagonally across the page", True),
       o("An electron moving up the page", why="It moves parallel to the field lines, so there is no force on it."),
       o("A proton moving down the page", why="It moves along the field lines (the opposite way), which is still parallel to the field: no force."),
       o("A neutron moving from left to right", why="A neutron has no charge, so the magnetic field exerts no force on it."),
       o("A proton at rest in the field", why="A charged particle feels a force from a magnetic field only while it is moving.")],
      "A charged particle feels a force when it moves across a magnetic field. There is no force if it moves parallel to the field (either way), if it is at rest, or if it has no charge.",
      ["charged particle", "magnetic field", "parallel"], not_with=["S78-25", "S78-26"], band="field up the page")

_VEC = {"to the right": (1, 0, 0), "to the left": (-1, 0, 0), "up the page": (0, 1, 0), "down the page": (0, -1, 0),
        "into the page": (0, 0, -1), "out of the page": (0, 0, 1)}
_NAME = {(1, 0, 0): "To the right", (-1, 0, 0): "To the left", (0, 1, 0): "Up the page", (0, -1, 0): "Down the page"}
v = []
for p, q, mv, fb in [("proton", 1, "to the right", "into"), ("electron", -1, "to the right", "into"), ("proton", 1, "up the page", "into"),
                     ("electron", -1, "up the page", "out of"), ("proton", 1, "to the left", "out of"), ("alpha particle", 1, "down the page", "into")]:
    a, b = _VEC[mv], _VEC[fb + " the page"]
    f = tuple(q * c for c in (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]))
    opp = tuple(-c for c in f)
    back = tuple(-c for c in a)
    other = "a negative particle" if q > 0 else "a positive particle"
    cur = "the way it moves" if q > 0 else "opposite to the way it moves, because it is negative"
    v.append({"p": p, "A": "An" if p[0] in "aeiou" else "A", "mv": mv, "B": fb,
              "k": _NAME[f], "o1": _NAME[opp], "o2": _NAME[a], "o3": _NAME[back],
              "w1": "That is the direction for %s. For the %s, point your second finger (current) %s." % (other, p, cur),
              "cur": cur})
mcq("S78-21", "P6.11", 3,
    "A uniform magnetic field points {B} the page. {A} {p} moves {mv}, at right angles to the field. In which direction is the magnetic force on it as it enters the field?",
    [o("{k}", True),
     o("{o1}", why="{w1}"),
     o("{o2}", why="That is the way it is moving. The magnetic force is always at right angles to the motion."),
     o("{o3}", why="That would be against its motion. The magnetic force is at right angles to the motion, not against it.")],
    "Fleming's left-hand rule: first finger along the field, second finger along the current, thumb gives the force. For the {p}, the current is {cur}. The force is at right angles to both the field and the motion.",
    ["left-hand rule", "charged particle", "force"], variants=v)

mcq("S78-22", "P6.11", 2,
    "{A} {p} moves at a steady speed in a circle, at right angles to a uniform magnetic field. Which way does the magnetic force on it point at every moment?",
    [o("Towards the centre of the circle", True),
     o("Forwards along its path", why="A force along the path would speed it up. The force is at right angles to the motion, so it points to the centre and bends the path."),
     o("Always in one fixed direction", why="A force that never changed direction couldn't keep it going round a circle. The force turns as the particle goes round, always pointing to the centre."),
     o("Along the magnetic field lines", why="The force is at right angles to the field as well as to the motion. It points towards the centre of the circle.")],
    "The magnetic force on a moving charge is at right angles to its motion, so it doesn't speed it up or slow it down. It keeps changing the direction, pulling the particle round towards the centre of the circle.",
    ["charged particle", "force", "circular path"],
    variants=[{"A": "A", "p": "proton"}, {"A": "An", "p": "electron"}, {"A": "An", "p": "alpha particle"}], not_with=["S78-23"])

twotier("S78-23", "P6.11", 3,
        "A proton enters a uniform magnetic field, moving at right angles to the field. Its path starts to curve.",
        "What happens to the proton's speed while it is in the field?",
        [o("It's the same", True),
         o("It increases", why="The force is at right angles to the motion, so it can't push the proton forwards. It changes the direction, not the speed."),
         o("It decreases", why="The force is at right angles to the motion, so it can't hold the proton back. It changes the direction, not the speed.")],
        "Why?",
        [o("The force is always at right angles to its motion.", True, sup="It's the same"),
         o("The force pushes it along its direction of motion.", why="The force is at right angles to the motion, not along it.", sup="It increases"),
         o("The field gets stronger as it moves further in.", why="The field is uniform: it is the same strength everywhere in the region.", sup="It increases"),
         o("The force acts against its motion, like friction.", why="The force is at right angles to the motion, not against it.", sup="It decreases"),
         o("The force is too small to change its speed.", why="The force can be large: it bends the path. It can't change the speed because it is always at right angles to the motion.", sup="It's the same")],
        "A force at right angles to the motion changes the direction of a moving particle but not its speed. That is why the proton's path curves while its speed stays the same.",
        ["charged particle", "force", "speed"], not_with=["S78-22", "S78-27"])

mcq("S78-24", "P6.11", 2,
    "A beam of {p}s enters a uniform magnetic field at right angles and follows a curved path. The experiment is repeated with a stronger field and the {p}s entering as fast as before. How does their motion in the field change?",
    [o("A tighter curve, at the same speed", True),
     o("A tighter curve, at a higher speed", why="The bigger force does bend the path more, but it is at right angles to the motion, so it can't speed the {p}s up."),
     o("A wider curve, at the same speed", why="A stronger field gives a bigger force on each {p}, so the path bends more, not less: a tighter curve."),
     o("A wider curve, at a higher speed", why="Two slips: the force is at right angles to the motion, so the speed can't change, and a bigger force bends the path more, not less.")],
    "A stronger field gives a bigger force on each moving charge, so the path curves more sharply: a tighter curve. The force is at right angles to the motion, so the speed doesn't change.",
    ["charged particle", "magnetic field", "force"],
    variants=[{"p": "proton"}, {"p": "electron"}], not_with=["S78-22", "S78-23", "S78-27"])

mcq("S78-25", "P6.11", 2,
    "A charged particle moves through a uniform magnetic field in a straight line at a steady speed. No other forces act on it. Which must be true?",
    [o("It is moving parallel to the field lines.", True),
     o("It has too little charge to feel a force.", why="Any charged particle moving across a field feels a force, however small its charge. With no force, it must be moving parallel to the field."),
     o("It has a large mass, so its path can't bend.", why="A heavy particle bends less, but it still feels a force and its path still curves. With no force at all, it must be moving parallel to the field."),
     o("It is a positively charged particle.", why="Positive and negative particles both feel a force when they move across a field. With no force, it must be moving parallel to the field.")],
    "A moving charged particle feels a force unless it moves parallel to the field. A straight path at steady speed means there is no force, so it is moving parallel to the field lines.",
    ["charged particle", "parallel", "magnetic field"], not_with=["S78-20"])

typed("S78-26", "P6.11", 1,
      "{A} {p} and a neutron enter the same magnetic field at the same speed, both moving at right angles to the field. The {p}'s path curves but the neutron goes straight on. "
      "Why does the neutron feel no force?", "A short phrase",
      ["it has no charge", "no charge", "it is neutral", "neutral", "neutrons have no charge", "it has zero charge",
       "it is not charged", "it isnt charged", "its charge is zero", "it has no electric charge", "neither positive nor negative", "it is neither positive nor negative",
       "it does not have a charge", "it doesnt have a charge", "no electrical charge"],
      ["it is too heavy", "it is heavier", "it has more mass", "it is moving parallel to the field", "it is not moving", "it is negative",
       "it is positive", "it has a negative charge", "it is a neutron", "neutron", "it has no magnetic field", "it is not magnetic",
       "it is moving too fast", "it is too small", "it has a charge", "charged"],
      ["it has no charge", "no charge", "neutrons are uncharged", "because it's neutral", "it is neutral", "neutral", "neutrons have no charge",
       "it has 0 charge", "it isn't charged", "it doesn't have any charge", "neutrons dont have a charge", "the neutron has no electric charge", "it has zero charge", "it's not charged",
       "it is neither positive nor negative", "it doesn't have a charge", "no charge on it", "neutrel"],
      ["it is too heavy", "it has more mass", "it is moving parallel to the field", "it is not moving", "it is negative", "it is positive",
       "it is a neutron", "neutron", "it is not magnetic", "it is moving too fast", "it has a positive charge", "it has a charge", "charged"],
      "A magnetic field exerts a force only on a moving particle that has a charge. A neutron has no charge, so it goes straight on.",
      ["charged particle", "neutron", "charge"],
      rw={"it is too heavy": "Mass doesn't stop the force. The neutron feels no force at all because it has no charge.",
          "it is heavier": "Mass doesn't decide whether there is a force. The neutron feels no force because it has no charge.",
          "it has more mass": "Mass doesn't stop the force. The neutron feels no force at all because it has no charge.",
          "it is moving parallel to the field": "The question says both move at right angles to the field. The neutron feels no force because it has no charge.",
          "it is not moving": "It is moving at the same speed as the other particle. The neutron feels no force because it has no charge.",
          "it is negative": "A negative particle would feel a force too. A neutron has no charge, so it feels no force.",
          "it is positive": "A positive particle would feel a force too. A neutron has no charge, so it feels no force.",
          "it has a negative charge": "A negative particle would feel a force too. A neutron has no charge, so it feels no force.",
          "it is a neutron": "That is in the question. Say what is special about a neutron: it has no charge.",
          "neutron": "That is in the question. Say what is special about a neutron: it has no charge.",
          "it has no magnetic field": "The point is its charge: a neutron has no charge, so a magnetic field exerts no force on it.",
          "it is not magnetic": "The point is its charge: a neutron has no charge, so a magnetic field exerts no force on it.",
          "it is moving too fast": "Speed doesn't stop the force. A neutron feels no force because it has no charge.",
          "it is too small": "Size doesn't stop the force. A neutron feels no force because it has no charge.",
          "it has a charge": "It is the other way round: a neutron has no charge, so it feels no force.",
          "charged": "It is the other way round: a neutron is uncharged, so it feels no force."},
      accept_if=[["no", "charge"], ["uncharged"], ["neutral"], ["not", "charged"], ["zero", "charge"], ["0", "charge"], ["isnt", "charged"],
                 ["no", "electric", "charge"], ["doesnt", "charge"], ["dont", "charge"], ["without", "charge"]],
      reject_words=["positive", "negative", "heavy", "heavier", "mass", "parallel", "fast", "slow"],
      variants=[{"A": "A", "p": "proton"}, {"A": "An", "p": "electron"}, {"A": "An", "p": "alpha particle"}],
      not_with=["S78-20"], model="It has no charge")

spot("S78-27", "P6.11", 3, "A student describes what happens to a proton that enters a uniform magnetic field at right angles.",
     ["The proton is charged and moving, so the field exerts a force on it.",
      "The force is at right angles to both the field and the motion.",
      "So the force speeds the proton up as it moves through the field.",
      "The proton moves along a curved path."], 2,
     [o("So the force changes the proton's direction but not its speed.", True),
      o("So the force changes the proton's speed but not its direction.", why="A force at right angles can't speed it up or slow it down. It changes the direction."),
      o("So the force changes neither the proton's speed nor its direction.", why="The path curves, so the direction does change. Only the speed stays the same."),
      o("So the force changes both the proton's speed and its direction.", why="A force at right angles to the motion has no part along the motion, so the speed can't change.")],
     "A force at right angles to the motion changes the direction but not the speed, so the proton curves round at a steady speed. Saying its speed increases is a common exam mistake.",
     ["charged particle", "force", "speed"], not_with=["S78-23"])

spot("S78-28", "P6.9", 2, "A student describes how to build an electromagnet.",
     ["Wind a coil of insulated wire around a steel core.",
      "Connect the coil to a d.c. supply, so a current flows.",
      "More turns or a larger current make the electromagnet stronger.",
      "When the current is switched off, the core loses its magnetism."], 0,
     [o("Wind a coil of insulated wire around a soft iron core.", True),
      o("Wind a coil of bare wire around a soft iron core.", why="Soft iron is right, but the wire must be insulated, or the current takes a short cut between touching turns."),
      o("Wind a coil of insulated wire around a copper core.", why="Copper isn't magnetic, so it wouldn't strengthen the field. The core is soft iron."),
      o("Wind a coil of bare wire around a copper core.", why="Two slips: copper isn't magnetic, and the wire must be insulated. Use insulated wire on a soft iron core.")],
     "Line 1 is the error: the core should be soft iron. A steel core would stay magnetised when the current is switched off, so line 4 would not be true. Leaving out the soft iron core is a common exam mistake.",
     ["electromagnet", "soft iron core"], not_with=["S78-01", "S78-03", "S78-04", "S78-08"])

# ---- S78 Spot the error practice set ----
spot("S78-61", "P6.9", 2, "A student lists ways to change an electromagnet.",
     ["An electromagnet is a coil of wire around a soft iron core.",
      "Using more turns of wire makes it stronger.",
      "Using a larger current makes it stronger.",
      "Reversing the current also makes it stronger."], 3,
     [o("Reversing the current swaps its poles over.", True),
      o("Reversing the current makes it weaker.", why="Reversing the current doesn't change its size, so the strength is the same. Only the poles swap."),
      o("Reversing the current changes nothing.", why="Its strength stays the same, but the field is reversed: the north and south poles swap over."),
      o("Reversing the current demagnetises the core.", why="The soft iron core is magnetised again straight away, the other way round. The poles swap over.")],
     "The strength depends on the number of turns, the size of the current and the core. Reversing the current reverses the field, so the north and south poles swap over.",
     ["electromagnet", "poles", "current"], practice=True)

spot("S78-62", "P6.10", 2, "A student describes the magnetic field of a long solenoid carrying a current.",
     ["Outside the solenoid, the field is like that of a bar magnet.",
      "Inside, the field lines point from the north end to the south end.",
      "Inside, the field lines are parallel and evenly spaced.",
      "So the field inside the solenoid is uniform."], 1,
     [o("Inside, the field lines point from the south end to the north end.", True),
      o("Inside, the field lines curve from the south end to the north end.", why="South to north is right, but inside a solenoid the lines are straight, parallel and evenly spaced (as line 3 says). They curve only outside."),
      o("Inside, the field lines curve from the north end to the south end.", why="Inside, the lines are straight, not curved, and they run from the south end to the north end. North to south is the way they go outside."),
      o("Inside, the field lines point from the middle out to both ends.", why="Field lines don't start in the middle. Inside, they run all the way along, from the south end to the north end.")],
     "Field lines leave the north end, loop round outside to the south end, and carry on inside from south to north, making closed loops.",
     ["solenoid", "field lines", "uniform field"], practice=True)

spot("S78-63", "P6.11", 3, "A magnetic field points into the page. An electron moves to the right across the page. A student uses Fleming's left-hand rule to find the force on it.",
     ["The field points into the page, so my first finger points into the page.",
      "The electron is negative, so the current is to the left.",
      "So my second finger points to the left.",
      "The electron is negative, so the force is opposite to my thumb: up the page."], 3,
     [o("So the force is along my thumb: down the page.", True),
      o("So the force is along my thumb: up the page.", why="The thumb does give the force directly, but with the first finger into the page and the second finger to the left, the left-hand thumb points down the page, not up."),
      o("So the force is opposite to my thumb: down the page.", why="Two slips that cancel: the thumb points down, not up, and line 2 has already allowed for the negative charge, so don't reverse the thumb again."),
      o("So the force is opposite to my thumb: to the right.", why="The thumb is at right angles to both the field and the current, so the force can't be along the line of the motion. It points down the page.")],
     "Line 2 already turns the electron's motion into a current to the left. With the first finger into the page and the second finger to the left, the thumb points down the page, and the thumb gives the force directly: down the page. Reversing it again for the negative charge counts the charge twice.",
     ["left-hand rule", "electron", "current"], practice=True)

spot("S78-64", "P6.10", 2, "Current flows upwards through a vertical wire. A student finds the direction of the field lines, seen from above.",
     ["I grip the wire with my right hand, with my thumb pointing down.",
      "My fingers curl round the wire in the direction of the field.",
      "Seen from above, my fingers curl clockwise.",
      "So, seen from above, the field lines go clockwise."], 0,
     [o("I grip the wire with my right hand, with my thumb pointing up.", True),
      o("I grip the wire with my left hand, with my thumb pointing up.", why="The thumb is right, but the grip rule uses the right hand."),
      o("I grip the wire with my left hand, with my thumb pointing down.", why="Two slips: the grip rule uses the right hand, and the thumb points along the current, which flows up."),
      o("I grip the wire with my right hand, with my fingers pointing down.", why="The thumb, not the fingers, points along the current, and the current flows up. The fingers curl round the wire to show the field.")],
     "Right-hand grip rule: right thumb along the current (up), fingers curl with the field. Seen from above, the field lines go anticlockwise.",
     ["right-hand grip rule", "field lines"], carried=[2, 3], practice=True)


# =====================================================================
# S79 Transformers
# P6.17 structure of a transformer; how different numbers of turns change an alternating voltage
# =====================================================================

cols("S79-01", "P6.17", 1, "A transformer is being built. Choose one answer in each column.",
     [("Material of the core",
       [o("Iron", True),
        o("Lead", why="Lead isn't magnetic, so it wouldn't carry the magnetic field to the secondary coil."),
        o("Copper", why="Copper isn't magnetic, so it wouldn't carry the magnetic field to the secondary coil."),
        o("Aluminium", why="Aluminium isn't magnetic, so it wouldn't carry the magnetic field to the secondary coil.")]),
      ("How the two coils are linked",
       [o("By the magnetic field in the core", True),
        o("By a wire joining the two coils", why="The coils are not joined by any wire. They are linked only by the changing magnetic field in the core."),
        o("By a current through the core", why="No current flows from one coil to the other through the core. The coils are linked only by the magnetic field.")])],
     "A transformer has two coils of insulated wire, the primary and the secondary, wound on a soft iron core. The coils are not electrically connected: the core links them magnetically.",
     ["transformer", "soft iron core", "primary coil", "secondary coil"], not_with=["S79-05", "S79-08", "S79-09"])

typed("S79-02", "P6.17", 1, "What type of current must be supplied to the primary coil for a transformer to work?", "One or two words",
      ["alternating current", "alternating", "ac", "a.c.", "an alternating current", "a c", "a.c", "alternating current (a.c.)", "changing current",
       "a changing current", "varying current", "ac current", "ac not dc", "a.c. not d.c.", "alternating not direct", "alternating current not direct current"],
      ["dc", "d.c.", "direct current", "direct", "steady current", "constant current", "large current", "high current", "static", "battery",
       "small current", "mains"],
      ["alternating current", "a.c.", "AC", "a.c", "alternating", "alternatting current", "alternating current (ac)", "an alternating current",
       "a changing current", "a current that keeps changing direction", "A.C.", "a.c. not d.c."],
      ["dc", "d.c.", "direct current", "steady current", "constant current", "large current", "high current", "battery", "not ac", "static",
       "direct"],
      "The primary coil needs alternating current (a.c.). It makes a magnetic field in the core that keeps changing, and only a changing field induces a voltage in the secondary coil.",
      ["alternating current", "transformer", "primary coil"],
      rw={"dc": "A steady direct current makes a steady field, which induces no voltage in the secondary coil.",
          "d.c.": "A steady direct current makes a steady field, which induces no voltage in the secondary coil.",
          "direct current": "A steady direct current makes a steady field, which induces no voltage in the secondary coil.",
          "direct": "A steady direct current makes a steady field, which induces no voltage in the secondary coil.",
          "steady current": "A steady current makes a steady field, which induces no voltage in the secondary coil.",
          "constant current": "A constant current makes a steady field, which induces no voltage in the secondary coil.",
          "large current": "The size isn't the point. The current must be alternating, so the field in the core keeps changing.",
          "high current": "The size isn't the point. The current must be alternating, so the field in the core keeps changing.",
          "small current": "The size isn't the point. The current must be alternating, so the field in the core keeps changing.",
          "static": "A static (unchanging) field induces nothing. The current must be alternating.",
          "battery": "A battery gives direct current, which makes a steady field: no voltage is induced. The current must be alternating.",
          "mains": "Mains is a.c., but name the type of current: alternating current."},
      accept_if=[["alternating"], ["changing"], ["varying"], ["ac"], ["changes", "direction"], ["reverses"]],
      reject_words=["not", "direct", "dc", "steady", "constant"],
      not_with=["S79-03", "S79-04", "S79-05", "S79-09"])

mcq("S79-03", "P6.17", 2, "Which describes, step by step, how a transformer produces a voltage across its secondary coil?",
    [o("a.c. in the primary coil → changing magnetic field in the core → voltage induced in the secondary coil", True),
     o("a.c. in the primary coil → current flows through the core → voltage induced in the secondary coil",
       why="No current flows through the core into the secondary coil. The core carries a changing magnetic field, and that induces the voltage."),
     o("d.c. in the primary coil → current flows through the core → voltage induced in the secondary coil",
       why="Two slips: a steady d.c. makes a steady field, which induces nothing, and no current flows through the core. It needs a.c. and a changing magnetic field."),
     o("d.c. in the primary coil → changing magnetic field in the core → voltage induced in the secondary coil",
       why="A steady d.c. makes a steady magnetic field, not a changing one, so no voltage is induced. The primary coil needs a.c.")],
    "The alternating current in the primary coil makes a magnetic field in the iron core that keeps changing. This changing field passes through the secondary coil and induces an alternating voltage in it.",
    ["primary coil", "secondary coil", "induced voltage"], not_with=["S79-02", "S79-04", "S79-05", "S79-09"])

twotier("S79-04", "P6.17", 2,
        "The primary coil of a transformer is connected to a battery, which gives a steady direct current. A voltmeter is connected across the secondary coil.",
        "What does the voltmeter read while the current is steady?",
        [o("Zero", True),
         o("The same as the battery voltage", why="Nothing carries the battery's voltage across to the secondary coil: the coils aren't connected. A steady field induces nothing."),
         o("The battery voltage changed by the turns ratio", why="The turns ratio only works for a changing field. A steady current makes a steady field, which induces no voltage.")],
        "Why?",
        [o("The magnetic field in the core doesn't change.", True, sup="Zero"),
         o("The current passes from the primary coil through the core to the secondary coil.", why="No current passes through the core: the coils are linked only by the magnetic field.", sup="The same as the battery voltage"),
         o("A transformer always changes a voltage by its turns ratio.", why="Only when the field keeps changing. A steady current gives a steady field and no induced voltage.", sup="The battery voltage changed by the turns ratio"),
         o("The core stays magnetised, so it keeps inducing a voltage.", why="A steady field, however strong, induces no voltage. Only a changing field does.", sup="The battery voltage changed by the turns ratio"),
         o("No wire joins the two coils, so no voltage can reach the secondary.", why="No wire joins the coils even when a transformer works on a.c. The reading is zero because the field in the core isn't changing.", sup="Zero")],
        "A voltage is induced in the secondary coil only while the magnetic field through it is changing. A steady direct current makes a steady field, so the output is zero. That is why transformers need a.c.",
        ["direct current", "induced voltage", "transformer"], not_with=["S79-02", "S79-09"])

multi("S79-05", "P6.17", 2, "Which of these are true for a working transformer? Choose all that apply.",
      [o("No wire joins the primary coil to the secondary coil.", True),
       o("The magnetic field in the core keeps changing direction.", True),
       o("The voltage across the secondary coil is alternating.", True),
       o("Current flows from the primary coil through the core to the secondary coil.", why="The core carries a magnetic field, not a current. The coils are linked only magnetically."),
       o("A step-up transformer gives out more power than it takes in.", why="A transformer can't make energy. At best (100% efficient) the output power equals the input power."),
       o("The core is made of copper so that it conducts well.", why="The core is soft iron, a magnetic material. It carries the magnetic field, not a current.")],
      "The coils are linked only by the changing magnetic field in the soft iron core. The output is an alternating voltage. A transformer changes voltage, not power: output power is at most equal to input power.",
      ["transformer", "core", "primary coil", "secondary coil"], not_with=["S79-01", "S79-02", "S79-03", "S79-08", "S79-09"])

_UPD = ["It increases", "It decreases", "It stays the same"]
cols("S79-06a", "P6.17", 2,
     "A 100% efficient transformer has 200 turns on its primary coil and 800 turns on its secondary coil. "
     "From the primary coil to the secondary coil, what happens to the voltage and the current? Choose one answer in each column.",
     [("Voltage",
       [o(_UPD[0], True),
        o(_UPD[2], why="The voltage stays the same only when both coils have the same number of turns."),
        o(_UPD[1], why="The secondary coil has more turns than the primary, so the voltage increases by the turns ratio, 800 ÷ 200 = 4.")]),
      ("Current",
       [o(_UPD[0], why="Power in equals power out (Vp × Ip = Vs × Is), so if the voltage increases the current must decrease."),
        o(_UPD[2], why="The voltage increases, and power in = power out, so the current must decrease."),
        o(_UPD[1], True)])],
     "More turns on the secondary coil means a higher output voltage (step-up). Power in = power out, so the current decreases by the same factor: here voltage × 4, current ÷ 4.",
     ["step-up transformer", "turns", "current"], not_with=["S79-24", "S79-34"], band="more secondary turns", scale=True)
cols("S79-06b", "P6.17", 2,
     "A 100% efficient transformer has 1500 turns on its primary coil and 300 turns on its secondary coil. "
     "From the primary coil to the secondary coil, what happens to the voltage and the current? Choose one answer in each column.",
     [("Voltage",
       [o(_UPD[0], why="The secondary coil has fewer turns than the primary, so the voltage decreases by the turns ratio, 1500 ÷ 300 = 5."),
        o(_UPD[2], why="The voltage stays the same only when both coils have the same number of turns."),
        o(_UPD[1], True)]),
      ("Current",
       [o(_UPD[0], True),
        o(_UPD[2], why="The voltage decreases, and power in = power out, so the current must increase."),
        o(_UPD[1], why="Power in equals power out (Vp × Ip = Vs × Is), so if the voltage decreases the current must increase.")])],
     "Fewer turns on the secondary coil means a lower output voltage (step-down). Power in = power out, so the current increases by the same factor: here voltage ÷ 5, current × 5.",
     ["step-down transformer", "turns", "current"], not_with=["S79-24", "S79-34"], band="fewer secondary turns", scale=True)

mcq("S79-07", "P6.17", 2,
    "The input voltage to a transformer stays the same. How could the primary coil be changed to give a larger output voltage?",
    [o("Use fewer turns on the primary coil.", True),
     o("Space the same turns closer together.", why="Moving the same turns closer together doesn't change the number of turns, so the output voltage is the same: Vp ÷ Vs = Np ÷ Ns."),
     o("Wind it from thicker copper wire.", why="Thicker wire doesn't change the number of turns. For a 100% efficient transformer the output voltage depends only on the input voltage and the numbers of turns."),
     o("Pass a larger current through it.", why="That changes the circuit, not the coil, and with the same input voltage the output voltage is still set by the turns: Vp ÷ Vs = Np ÷ Ns.")],
    "Vp ÷ Vs = Np ÷ Ns. With the same input voltage, fewer turns on the primary coil (or more on the secondary) gives a larger output voltage.",
    ["primary coil", "turns", "output voltage"])

mcq("S79-08", "P6.17", 2, "Why is the core of a transformer made of iron?",
    [o("Iron is easily magnetised and demagnetised by the coil.", True),
     o("Iron conducts well, so current flows between the coils.", why="No current flows through the core. The coils are linked only by the magnetic field in it."),
     o("Iron is a permanent magnet, so it adds a field of its own.", why="The core is magnetised only by the current in the primary coil. A permanent magnet's steady field would induce no voltage. Soft iron is used because it magnetises and demagnetises easily."),
     o("Iron is a strong metal, so it holds both coils firmly.", why="Its strength isn't the reason. Iron is magnetic: it carries the changing magnetic field from one coil to the other.")],
    "Soft iron is easily magnetised and demagnetised, so it follows the changing field and carries it from the primary coil through the secondary coil. No current passes through the core.",
    ["soft iron core", "magnetic field", "transformer"], not_with=["S79-01", "S79-05", "S79-09"])

typed("S79-09", "P6.17", 2,
      "In a transformer, the current in the primary coil sets up a magnetic field in the core. What must this field be doing for a voltage to be induced in the secondary coil?",
      "A word or short phrase",
      ["changing", "it is changing", "it must be changing", "it must change", "change", "changing direction", "alternating", "reversing",
       "varying", "fluctuating", "constantly changing", "changing all the time", "keep changing", "changing in strength and direction",
       "increasing and decreasing", "growing and collapsing", "not steady", "not constant", "it must not be steady", "it must not be constant",
       "it must not stay the same", "not stay the same", "alternating not steady", "it must be alternating not steady", "changing not constant",
       "it must be changing not constant", "changing not steady", "it must be changing not steady", "alternating not constant",
       "switching direction", "switching", "oscillating", "flipping", "flipping direction", "it keeps switching direction", "it keeps flipping",
       "it must alternate not stay steady", "it must be changing and not constant", "changing and not steady", "alternate"],
      ["steady", "constant", "staying the same", "staying constant", "being strong", "strong", "uniform", "moving", "flowing into the secondary coil",
       "magnetising the secondary coil", "spinning", "rotating", "nothing", "stopping"],
      ["changing", "It must be changing", "changeing", "chaning", "alternating", "alternatting", "it keeps changing direction", "varying",
       "switching direction", "oscillating", "flipping", "it must be alternating not steady", "changing not constant", "it keeps switching direction",
       "it oscillates", "it flips direction", "switches direction", "it must alternate, not stay steady", "it must be changing and not constant",
       "reversing direction", "it is constantly changing", "increasing and decreasing", "a changing magnetic field", "fluctuating",
       "changing all the time", "it has to change", "increasing", "decreasing", "getting stronger", "getting weaker", "it is increasing"],
      ["steady", "constant", "staying the same", "strong", "uniform", "moving", "not changing", "flowing into the secondary coil", "spinning",
       "being constant", "nothing", "it doesn't change", "it stays steady", "not increasing", "not getting stronger"],
      "The field must be changing. The alternating current in the primary coil makes the field in the core keep changing size and direction, and only a changing field induces a voltage in the secondary coil.",
      ["changing magnetic field", "induced voltage", "secondary coil"],
      rw={"steady": "A steady field induces no voltage. The field must be changing.",
          "constant": "A constant field induces no voltage. The field must be changing.",
          "staying the same": "A field that stays the same induces no voltage. It must be changing.",
          "staying constant": "A constant field induces no voltage. The field must be changing.",
          "being strong": "Even a strong field induces nothing if it is steady. The field must be changing.",
          "strong": "Even a strong field induces nothing if it is steady. The field must be changing.",
          "uniform": "Uniform means the same everywhere. What matters is that it changes with time.",
          "moving": "The field doesn't need to move anywhere. It must be changing (alternating) in the core.",
          "flowing into the secondary coil": "A field doesn't flow. It must be changing, which induces the voltage in the secondary coil.",
          "magnetising the secondary coil": "The secondary coil is copper and isn't magnetised. The field through it must be changing.",
          "spinning": "Nothing spins in a transformer. The field in the core must be changing.",
          "rotating": "Nothing rotates in a transformer. The field in the core must be changing.",
          "nothing": "The field must be changing: only a changing field induces a voltage.",
          "stopping": "The field must keep changing, not stop."},
      accept_if=[["changing"], ["changes"], ["change"], ["alternating"], ["alternates"], ["varying"], ["varies"], ["reversing"], ["reverses"],
                 ["fluctuating"], ["fluctuates"], ["increasing", "decreasing"], ["increases", "decreases"], ["growing", "collapsing"],
                 ["increasing"], ["decreasing"], ["getting", "stronger"], ["getting", "weaker"],
                 ["switching"], ["switches"], ["oscillating"], ["oscillates"], ["flipping"], ["flips"]],
      reject_words=["not", "steady", "constant", "stays", "static", "same", "doesnt", "dont", "never", "stop", "stops", "no"],
      not_with=["S79-02", "S79-03", "S79-04", "S79-05"])

# =====================================================================
# P6.18 step-up and step-down transformers in the transmission of electrical energy
# =====================================================================

_TR = ["A step-up transformer", "A step-down transformer", "No transformer"]
cols("S79-10", "P6.18", 1, "Electricity travels from a power station along transmission cables to homes. What is used at each place? Choose one answer in each column.",
     [("Between the power station and the cables",
       [o(_TR[0], True),
        o(_TR[1], why="The voltage is raised for the cables, not lowered: a high voltage means a small current and less heating in the cables."),
        o(_TR[2], why="Without a step-up transformer the current in the cables would be very large and they would waste a lot of energy heating up.")]),
      ("Between the cables and homes",
       [o(_TR[1], True),
        o(_TR[0], why="The voltage in the cables is far too high for homes. It must be lowered, not raised, before it reaches them."),
        o(_TR[2], why="Transmission voltages are hundreds of kilovolts, far too dangerous for homes. A step-down transformer lowers it.")])],
     "A step-up transformer raises the voltage for transmission, so the current in the cables is small and less energy is wasted heating them. A step-down transformer lowers it to a safer voltage for homes.",
     ["step-up transformer", "step-down transformer", "transmission"], not_with=["S79-14", "S79-15", "S79-24"])

twotier("S79-11", "P6.18", 2,
        "A power station's output passes through a step-up transformer before the transmission cables. The power sent along the cables stays the same.",
        "What happens to the current in the cables?",
        [o("It decreases", True),
         o("It increases", why="Power = current × voltage. For the same power, a higher voltage means a smaller current, not a larger one."),
         o("It stays the same", why="Power = current × voltage. If the voltage increases and the power stays the same, the current must decrease.")],
        "Why is this useful?",
        [o("Less current means less heating in the cables, so less energy is wasted.", True, sup="It decreases"),
         o("Less current means lower resistance in the cables, so less energy is wasted.", why="The resistance of the cables doesn't depend on the current. A smaller current means less heating in the same cables.", sup="It decreases"),
         o("More current means faster energy flow in the cables, so less energy is wasted.", why="A larger current would heat the cables more and waste more energy.", sup="It increases"),
         o("The same current at a higher voltage means more power reaches homes.", why="A transformer can't make extra power. The current falls when the voltage rises.", sup="It stays the same")],
        "For the same power (P = I × V), stepping up the voltage makes the current smaller. A smaller current heats the cables less, so less energy is wasted and the transmission is more efficient.",
        ["step-up transformer", "current", "heating", "energy wasted"], not_with=["S79-14", "S79-24", "S79-64"])

typed("S79-12", "P6.18", 2,
      "Electricity is sent across the country at a very high voltage. Before it reaches homes, a step-down transformer lowers the voltage. Give one reason for lowering it.",
      "A short phrase",
      ["for safety", "to make it safer", "safety", "high voltage is dangerous", "it is safer", "to make it safe for homes", "so people dont get a shock",
       "high voltages could kill", "to reduce the risk of electric shock", "so it is safe to use", "appliances need a lower voltage",
       "appliances are designed for 230 v", "to match the voltage appliances need", "homes use 230 v", "to protect people",
       "for safety and less energy loss", "to increase safety", "high voltages are more dangerous", "a high voltage is more dangerous"],
      ["to reduce energy loss", "to reduce energy losses in the cables", "to reduce the current", "to make the current smaller", "to make it more efficient",
       "to reduce resistance", "to turn it into dc", "to save energy", "to increase the current", "less energy wasted", "to stop heating",
       "to make it cheaper", "to increase the power", "so appliances use less power", "so appliances work", "so appliances use less energy",
       "so appliances use lower power", "appliances use less power"],
      ["for safety", "to make it safer", "safety", "high voltage is dangerous", "a high voltage would be dangerous in homes", "so people don't get electrocuted",
       "it could kill someone", "to reduce the risk of a shock", "less dangerous", "safer for people", "appliances need a lower voltage",
       "appliances are designed for 230 V", "homes use 230 V", "it is not safe to have a high voltage in a house", "so its safe", "to protect people",
       "safty", "for safety and less energy loss", "to reduce the risk of fire", "it is dangerous at high voltage", "high voltages are more dangerous",
       "appliances need a lower voltage", "the high voltage would damage appliances", "appliances would break", "appliances can't take such a high voltage",
       "appliances run on a low voltage", "so appliances don't blow up"],
      ["to reduce energy loss", "to reduce energy losses in the cables", "to reduce the current", "to make it more efficient", "to reduce resistance",
       "to turn it into dc", "to save energy", "less energy wasted", "to increase the power", "to make it cheaper", "to make the current smaller",
       "to make it more dangerous", "to increase the current for appliances", "to reduce energy loss before it reaches appliances",
       "so appliances use less power", "so appliances work", "so appliances use less energy", "appliances", "for the appliances",
       "so appliances use lower power", "so appliances use less current"],
      "The voltage in the transmission cables is far too high to be safe in homes. A step-down transformer lowers it to a safer voltage (230 V in the UK) that home appliances are made for.",
      ["step-down transformer", "safety"],
      rw={"to reduce energy loss": "Losses are cut by the high voltage in the cables. The voltage is lowered near homes for safety.",
          "to reduce energy losses in the cables": "Losses are cut by the high voltage in the cables. The voltage is lowered near homes for safety.",
          "to reduce the current": "Stepping down the voltage makes the current larger, not smaller. The reason is safety.",
          "to make the current smaller": "Stepping down the voltage makes the current larger, not smaller. The reason is safety.",
          "to make it more efficient": "Efficiency is the reason for the high voltage in the cables. The voltage is lowered near homes for safety.",
          "to reduce resistance": "A transformer doesn't change the resistance of the wiring. The voltage is lowered for safety.",
          "to turn it into dc": "A transformer gives out a.c., not d.c. The voltage is lowered for safety.",
          "to save energy": "Lowering the voltage doesn't save energy. It is done for safety in homes.",
          "to increase the current": "The current does increase, but that isn't the reason. The voltage is lowered for safety.",
          "less energy wasted": "Less energy is wasted because of the high voltage in the cables. Near homes the voltage is lowered for safety.",
          "to stop heating": "The heating that matters is in the long transmission cables, which the high voltage reduces. The voltage is lowered for homes for safety.",
          "to make it cheaper": "Give the physics reason: a high voltage is dangerous, so it is lowered for safety.",
          "to increase the power": "A transformer can't increase the power. The voltage is lowered for safety.",
          "so appliances use less power": "Lowering the voltage doesn't change the power appliances use. It is done for safety.",
          "so appliances use lower power": "Lowering the voltage doesn't change the power appliances use. It is done for safety.",
          "appliances use less power": "Lowering the voltage doesn't change the power appliances use. It is done for safety.",
          "so appliances use less energy": "Lowering the voltage doesn't change the energy appliances use. It is done for safety.",
          "so appliances work": "Say why: appliances are made for a low voltage (230 V), and a high voltage would be dangerous."},
      accept_if=[["safe"], ["safer"], ["safety"], ["danger"], ["high", "dangerous"], ["less", "dangerous"], ["too", "dangerous"], ["would", "dangerous"],
                 ["be", "dangerous"], ["is", "dangerous"], ["are", "dangerous"],
                 ["shock"], ["shocks"], ["electrocuted"], ["electrocution"], ["kill"], ["protect"], ["230"], ["fire"],
                 ["appliances", "lower"], ["appliances", "low"], ["appliances", "designed"], ["appliances", "made"], ["appliances", "need"],
                 ["appliances", "rated"], ["appliances", "damage"], ["appliances", "damaged"], ["appliances", "break"], ["appliances", "blow"],
                 ["appliances", "too", "high"], ["appliances", "match"], ["appliances", "cant"], ["appliances", "such", "high"]],
      reject_words=["increase", "increases", "loss", "losses", "lost", "waste", "wasted", "efficient", "efficiency", "current", "cheaper", "resistance", "dc"],
      not_with=["S79-14", "S79-15"], model="To make it safer")

v = []
for b, Pg, pu, Vg, vu in [(0, 600000, "W", 20000, "V"), (0, 1000000, "W", 25000, "V"), (0, 6600000, "W", 132000, "V"),
                          (0, 4400000, "W", 11000, "V"), (0, 2000000, "W", 400000, "V"), (0, 900000, "W", 25000, "V"),
                          (1, 60, "MW", 400000, "V"), (1, 2000000, "W", 25, "kV"), (1, 13.2, "MW", 132000, "V"),
                          (1, 3300000, "W", 11, "kV"), (1, 1.5, "MW", 25000, "V"), (1, 800, "MW", 400000, "V"),
                          (2, 50, "MW", 400, "kV"), (2, 66, "MW", 132, "kV"), (2, 22, "MW", 11, "kV"),
                          (2, 100, "MW", 400, "kV"), (2, 30, "MW", 25, "kV"), (2, 275, "MW", 275, "kV")]:
    P = Pg * (1e6 if pu == "MW" else 1)
    V = Vg * (1e3 if vu == "kV" else 1)
    v.append({"_b": b, "Ps": "%s %s" % (_sp(Pg), pu), "Vs": "%s %s" % (_sp(Vg), vu), "P": _r(P), "V": _r(V), "Pg": Pg, "Vg": Vg,
              "answer": _r(P / V)})
numeric("S79-13", "P6.18", 2,
        "Electrical power of {Ps} is sent along transmission cables at a voltage of {Vs}. Calculate the current in the cables.", "A", v,
        "P = I × V, with power in W (MW × 1 000 000) and voltage in V (kV × 1000): substitute, then divide the power by the voltage. The higher the voltage, the smaller the current for the same power, so less energy is wasted heating the cables.",
        ["transmission", "current", "power"],
        wrong_from=["P*V", "V/P", "Pg/Vg", "Pg/V", "P/Vg", "P/V/1000", "P/V*1000"], not_with=["S79-14"])
_split_by("S79-13", notes=("watts and volts", "MW or kV to convert", "MW and kV to convert"), levels=(1, 2, 3))
_W13 = "P = I × V\n{Pd} = I × {Vd}\nI = {Pd} ÷ {Vd}\nI = {ans} A\nThe higher the voltage, the smaller the current for the same power, so less energy is wasted heating the cables."
for _id in ("S79-13a", "S79-13b", "S79-13c"):
    _item(_id).update(feedback=("" if _id == "S79-13a" else "{conv}\n") + _W13)
    _fields(_item(_id), lambda v: {"Pd": _sp(v["P"]), "Vd": _sp(v["V"]), "ans": g(v["answer"]),
                                   "conv": "Use watts and volts: " + " and ".join(
                                       ["%s is %s W" % (v["Ps"], _sp(v["P"]))] * (v["P"] != v["Pg"]) + ["%s is %s V" % (v["Vs"], _sp(v["V"]))] * (v["V"] != v["Vg"])) + "."})

multi("S79-14", "P6.18", 2, "Why are transformers used in the National Grid? Choose all that apply.",
      [o("Step-up transformers make the current in the cables smaller.", True),
       o("Smaller currents waste less energy heating the cables.", True),
       o("Step-down transformers give homes a safer voltage.", True),
       o("Step-up transformers increase the power sent to homes.", why="A transformer can't increase the power. It raises the voltage and lowers the current."),
       o("High voltages lower the resistance of the cables.", why="The resistance of a cable doesn't depend on the voltage. A high voltage means a small current, which heats the cables less."),
       o("Step-down transformers change a.c. into d.c. for homes.", why="Transformers only work with a.c., and they give out a.c. Homes are supplied with a.c.")],
      "Step-up: higher voltage, smaller current, less heating in the cables, so less energy is wasted. Step-down: a lower, safer voltage for homes. Transformers don't change the power or the resistance.",
      ["step-up transformer", "step-down transformer", "National Grid"], not_with=["S79-10", "S79-11", "S79-12", "S79-15", "S79-24"])

spot("S79-15", "P6.18", 2, "A student explains how transformers are used in the National Grid.",
     ["A step-up transformer raises the voltage for the transmission cables.",
      "This makes the current in the cables smaller, so less energy is wasted.",
      "Near homes, a step-up transformer lowers the voltage.",
      "This makes the supply safer to use in homes."], 2,
     [o("Near homes, a step-down transformer lowers the voltage.", True),
      o("Near homes, a step-down transformer raises the voltage.", why="A step-down transformer lowers the voltage, and the voltage must come down before it reaches homes."),
      o("Near homes, a step-up transformer raises the voltage.", why="The voltage in the cables is already far too high for homes. It must be lowered, by a step-down transformer."),
      o("Near homes, no transformer is needed to lower the voltage.", why="The voltage in the cables is hundreds of kilovolts. A step-down transformer is needed to lower it.")],
     "Step-up at the power station (higher voltage, smaller current, less heating), then step-down near homes (lower, safer voltage). Mixing up step-up and step-down is a common exam mistake.",
     ["step-up transformer", "step-down transformer"], not_with=["S79-10", "S79-12", "S79-14", "S79-24"])

typed("S79-24", "P6.18", 1, "{s} What type of transformer is it?", "Two words",
      ["step up", "step-up", "step up transformer", "step-up transformer", "a step-up transformer", "stepup", "stepup transformer"],
      ["step down", "step-down", "step down transformer", "step-down transformer", "stepdown", "isolating transformer", "ideal", "primary", "secondary",
       "step up and step down", "generator", "high voltage", "solenoid"],
      ["step-up", "step up", "Step up transformer", "a step-up transformer", "stepup", "step-up transformer", "setp up", "step-up (it increases the voltage)"],
      ["step down", "step-down transformer", "stepdown", "isolating", "ideal", "primary", "secondary", "not step up", "generator", "high voltage"],
      "More turns on the secondary coil than on the primary means a higher output voltage: a step-up transformer. Fewer secondary turns gives a step-down transformer.",
      ["step-up transformer", "turns"],
      rw={"step down": "A step-down transformer has fewer turns on the secondary coil and lowers the voltage. This one raises it: step-up.",
          "step-down": "A step-down transformer has fewer turns on the secondary coil and lowers the voltage. This one raises it: step-up.",
          "step down transformer": "A step-down transformer has fewer turns on the secondary coil and lowers the voltage. This one raises it: step-up.",
          "step-down transformer": "A step-down transformer has fewer turns on the secondary coil and lowers the voltage. This one raises it: step-up.",
          "stepdown": "A step-down transformer has fewer turns on the secondary coil and lowers the voltage. This one raises it: step-up.",
          "isolating transformer": "An isolating transformer has equal turns. This one raises the voltage: step-up.",
          "ideal": "Ideal means 100% efficient. Name the type: it raises the voltage, so step-up.",
          "primary": "Primary is the input coil. Name the type of transformer: step-up.",
          "secondary": "Secondary is the output coil. Name the type of transformer: step-up.",
          "step up and step down": "It does only one: it raises the voltage, so it is a step-up transformer.",
          "generator": "A generator makes a voltage by turning. This device raises a voltage: a step-up transformer.",
          "high voltage": "That describes its output. Name the type: step-up.",
          "solenoid": "A solenoid is one long coil. A device with two coils that raises the voltage is a step-up transformer."},
      accept_if=[["step", "up"], ["stepup"]], reject_words=["down", "not", "stepdown"],
      variants=[{"s": "A transformer has more turns on its secondary coil than on its primary coil."},
                {"s": "A transformer has an output voltage greater than its input voltage."}],
      not_with=["S79-06", "S79-10", "S79-11", "S79-14", "S79-15"], model="step-up transformer")

# =====================================================================
# P6.19 input voltage ÷ output voltage = primary turns ÷ secondary turns
# =====================================================================

# ---- S79-20 find an output or input voltage: Vs (easier), Vp by rearranging (medium), kV to convert (harder) ----
v = []
for b, find, Vp, up, Np, Ns in [
        (0, "s", 240, "V", 1200, 60), (0, "s", 12, "V", 100, 500), (0, "s", 230, "V", 2300, 90),
        (0, "s", 6, "V", 50, 400), (0, "s", 120, "V", 600, 30), (0, "s", 400, "V", 200, 1000),
        (1, "p", 230, "V", 2000, 100), (1, "p", 12, "V", 300, 1500), (1, "p", 230, "V", 4600, 240),
        (1, "p", 6, "V", 500, 2000), (1, "p", 120, "V", 1600, 80), (1, "p", 20, "V", 250, 5000),
        (2, "s", 11000, "kV", 2750, 60), (2, "s", 25000, "kV", 500, 8000), (2, "s", 33000, "kV", 3300, 40),
        (2, "s", 132000, "kV", 6000, 1500), (2, "s", 11000, "kV", 1100, 23), (2, "s", 400000, "kV", 12000, 3960)]:
    Vs = Vp * Ns / Np
    turns = "A transformer has %s turns on its primary coil and %s turns on its secondary coil. " % (_sp(Np), _sp(Ns))
    if find == "s":
        txt = turns + "The input voltage is %s. Calculate the output voltage." % _volts(Vp, up)
        Vk, Vkg, Nk, Nu, ans = Vp, (Vp / 1000 if up == "kV" else Vp), Np, Ns, Vs
    else:
        txt = turns + "The output voltage is %s. Calculate the input voltage." % _volts(Vs, "V")
        Vk, Vkg, Nk, Nu, ans = Vs, Vs, Ns, Np, Vp
    assert abs(ans - Vk * Nu / Nk) < 1e-9
    v.append({"_b": b, "txt": txt, "Vk": _r(Vk), "Vkg": _r(Vkg), "Nk": Nk, "Nu": Nu, "answer": _r(ans)})
numeric("S79-20", "P6.19", 2, "{txt}", "V", v,
        "Input voltage ÷ output voltage = primary turns ÷ secondary turns:\nVp ÷ Vs = Np ÷ Ns\nPut in the three values you know, with voltages in V (kV × 1000), then rearrange to find the unknown voltage.",
        ["turns", "primary coil", "secondary coil", "rearranging"],
        wrong_from=["Vk*Nk/Nu", "Vkg*Nu/Nk", "Nu*Nk/Vk", "Vk*Nu*Nk", "Vk*Nu/Nk/1000", "Nk/Nu/Vk", "Vkg*Nk/Nu"])
_split_by("S79-20", notes=("find the output voltage", "find the input voltage", "kV to convert"), levels=(1, 2, 3))
_f20 = lambda v: {"Vd": _sp(v["Vk"]), "Nkd": _sp(v["Nk"]), "Nud": _sp(v["Nu"]), "ans": g(v["answer"], 6), "conv": _kv((v["Vk"], v["Vkg"]))}
_item("S79-20a").update(feedback="Vp ÷ Vs = Np ÷ Ns\n{Vd} ÷ Vs = {Nkd} ÷ {Nud}\nVs = {Vd} × {Nud} ÷ {Nkd}\nVs = {ans} V")
_item("S79-20b").update(feedback="Vp ÷ Vs = Np ÷ Ns\nVp ÷ {Vd} = {Nud} ÷ {Nkd}\nVp = {Vd} × {Nud} ÷ {Nkd}\nVp = {ans} V")
_item("S79-20c").update(feedback="{conv}\nVp ÷ Vs = Np ÷ Ns\n{Vd} ÷ Vs = {Nkd} ÷ {Nud}\nVs = {Vd} × {Nud} ÷ {Nkd}\nVs = {ans} V\nCheck: the coil with more turns has the higher voltage.")
for _id in ("S79-20a", "S79-20b", "S79-20c"):
    _fields(_item(_id), _f20)

# ---- S79-21 find a number of turns: Ns (easier), Np (medium), kV with V to convert (harder) ----
v = []
for b, find, Vp, up, Vs, us, Nknown in [
        (0, "s", 230, "V", 23, "V", 1000), (0, "s", 12, "V", 48, "V", 50), (0, "s", 240, "V", 6, "V", 2000),
        (0, "s", 120, "V", 12, "V", 600), (0, "s", 20, "V", 100, "V", 150), (0, "s", 230, "V", 9.2, "V", 1500),
        (1, "p", 230, "V", 11.5, "V", 40), (1, "p", 6, "V", 30, "V", 1000), (1, "p", 240, "V", 4.8, "V", 25),
        (1, "p", 230, "V", 46, "V", 90), (1, "p", 12, "V", 9, "V", 300), (1, "p", 400, "V", 1600, "V", 2400),
        (2, "s", 400, "V", 11000, "kV", 80), (2, "s", 11000, "kV", 230, "V", 2200), (2, "p", 33000, "kV", 400, "V", 120),
        (2, "s", 230, "V", 2300, "kV", 150), (2, "p", 11000, "kV", 440, "V", 60), (2, "s", 5000, "kV", 250, "V", 1000)]:
    gp = Vp / 1000 if up == "kV" else Vp
    gs = Vs / 1000 if us == "kV" else Vs
    vv = "The input voltage is %s and the output voltage is %s. " % (_volts(Vp, up), _volts(Vs, us))
    if find == "s":
        txt = "A transformer has %s turns on its primary coil. " % _sp(Nknown) + vv + "Calculate the number of turns on the secondary coil."
        Vk, Vu, Vkg, Vug = Vp, Vs, gp, gs
    else:
        txt = "A transformer has %s turns on its secondary coil. " % _sp(Nknown) + vv + "Calculate the number of turns on the primary coil."
        Vk, Vu, Vkg, Vug = Vs, Vp, gs, gp
    ans = Nknown * Vu / Vk
    assert abs(ans - round(ans)) < 1e-9, (txt, ans)
    v.append({"_b": b, "txt": txt, "Nk": Nknown, "Vk": _r(Vk), "Vu": _r(Vu), "Vkg": _r(Vkg), "Vug": _r(Vug), "answer": _r(ans)})
numeric("S79-21", "P6.19", 2, "{txt}", "turns", v,
        "Input voltage ÷ output voltage = primary turns ÷ secondary turns:\nVp ÷ Vs = Np ÷ Ns\nBoth voltages must be in the same unit (multiply kV by 1000 to get V). Put in the three values you know, then rearrange to find the unknown number of turns.",
        ["turns", "primary coil", "secondary coil", "rearranging"],
        wrong_from=["Nk*Vk/Vu", "Nk*Vug/Vkg", "Nk*Vkg/Vug", "Vk*Vu/Nk", "Nk*Vu*Vk", "Vu/Vk/Nk"])
_split_by("S79-21", notes=("find the secondary turns", "find the primary turns", "kV and V to convert"), levels=(2, 2, 3))
def _f21(v):
    """Np or Ns is the unknown: the stem's txt says which coil's turns are given."""
    find_s = "on its primary coil." in v["txt"].split(". ")[0] + "."
    vp, vs = (v["Vk"], v["Vu"]) if find_s else (v["Vu"], v["Vk"])
    nk, x = _sp(v["Nk"]), ("Ns" if find_s else "Np")
    return {"X": x, "Vpd": _sp(vp), "Vsd": _sp(vs), "Npd": "Np" if not find_s else nk, "Nsd": "Ns" if find_s else nk,
            "Nkd": nk, "Vud": _sp(v["Vu"]), "Vkd": _sp(v["Vk"]), "ans": g(v["answer"], 6),
            "conv": _kv((v["Vk"], v["Vkg"]), (v["Vu"], v["Vug"]))}


_W21 = "Vp ÷ Vs = Np ÷ Ns\n{Vpd} ÷ {Vsd} = {Npd} ÷ {Nsd}\n{X} = {Nkd} × {Vud} ÷ {Vkd}\n{X} = {ans} turns"
_item("S79-21a").update(level=1, feedback=_W21)
_item("S79-21b").update(feedback=_W21)
_item("S79-21c").update(feedback="{conv}\n" + _W21 + "\nCheck: the coil with more turns has the higher voltage.")
for _id in ("S79-21a", "S79-21b", "S79-21c"):
    _fields(_item(_id), _f21)

mcq("S79-23", "P6.19", 2, "A transformer steps 200 V down to 50 V. Its primary coil has 800 turns. A student works out the number of turns on the secondary coil. She writes Vp ÷ Vs = Np ÷ Ns. Then she writes 200 ÷ 50 = 800 ÷ Ns. What should the next line be?",
    [o("Ns = 800 × 50 ÷ 200", True),
     o("Ns = 800 × 200 ÷ 50", why="That is upside down: it gives more turns to the coil with the lower voltage. The coil with the higher voltage must have more turns."),
     o("Ns = 50 ÷ (800 × 200)", why="800 should multiply, not divide: more primary turns means more secondary turns for the same voltages. Only 200 goes on the bottom."),
     o("Ns = 200 ÷ (800 × 50)", why="Two slips: the voltages are upside down, and 800 should multiply, not divide. Ns = 800 × 50 ÷ 200.")],
    "Put the numbers in first, then rearrange.\nVp ÷ Vs = Np ÷ Ns\n200 ÷ 50 = 800 ÷ Ns\nNs = 800 × 50 ÷ 200\nNs = 200 turns\nCheck: 200 V down to 50 V needs a quarter of the turns.",
    ["turns", "rearranging"], not_with=["S79-36"])

v = []
for Vp, ye in [(12, 60), (12, 40), (24, 60), (20, 50), (9, 30), (16, 40)]:
    v.append({"Vp": Vp, "ye": ye, "answer": _r(Vp * 500 / ye), "ans": g(Vp * 500 / ye)})
numeric("S79-26", "P6.19", 3,
        "A student keeps the primary coil and the input voltage of {Vp} V the same. She changes the number of turns on the secondary coil and measures the output voltage. "
        "The graph shows her results. Use the graph to find the number of turns on the primary coil.", "turns", v,
        "Read a point on the line, such as the end: 500 turns on the secondary coil gives {ye} V.\nVp ÷ Vs = Np ÷ Ns\n{Vp} ÷ {ye} = Np ÷ 500\nNp = 500 × {Vp} ÷ {ye}\nNp = {ans} turns",
        ["turns", "primary coil", "graph"], wrong_from=["Vp*ye/500", "ye*500/Vp", "500/ye", "ye/Vp", "500"],
        graph=dict(kind="line", xlabel="number of turns on secondary coil", ylabel="output voltage in V", xmax=500, ymax=60, xstep=100, ystep=10,
                   lines=[dict(pts=[[0, 0], [500, "{ye}"]])]), tol=dict(abs=20))

spot("S79-36", "P6.19", 2, "A transformer steps 400 V down to 20 V. Its primary coil has 1000 turns. A student calculates the number of turns on the secondary coil.",
     ["Vp ÷ Vs = Np ÷ Ns", "400 ÷ 20 = 1000 ÷ Ns", "Ns = 1000 × 400 ÷ 20", "Ns = 20 000 turns"], 2,
     [o("Ns = 1000 × 20 ÷ 400", True),
      o("Ns = 20 × 400 ÷ 1000", why="That swaps 1000 and 400. The primary turns must stay on top: Ns = 1000 × 20 ÷ 400, so more primary turns means more secondary turns."),
      o("Ns = 20 ÷ (1000 × 400)", why="20 on top is right, but 1000 should multiply, not divide: Ns = 1000 × 20 ÷ 400."),
      o("Ns = 400 ÷ (1000 × 20)", why="Two slips: the voltages are still upside down, and 1000 should multiply, not divide. Ns = 1000 × 20 ÷ 400.")],
     "Vp ÷ Vs = Np ÷ Ns\n400 ÷ 20 = 1000 ÷ Ns\nNs = 1000 × 20 ÷ 400\nNs = 50 turns\nCheck: a step-down transformer must have fewer turns on the secondary, so 20 000 can't be right. Turning the ratio upside down is a common exam mistake.",
     ["turns", "rearranging", "step-down transformer"], carried=[3], not_with=["S79-23"])

# =====================================================================
# P6.20 input power = output power, Vp × Ip = Vs × Is, for 100% efficiency
# =====================================================================

# ---- S79-30 find a current: Is (easier), Ip by rearranging (medium), kV to convert (harder) ----
v = []
for b, find, Vp, up, Vs, us, I in [
        (0, "s", 240, "V", 12, "V", 2), (0, "s", 230, "V", 23, "V", 1), (0, "s", 12, "V", 60, "V", 5),
        (0, "s", 120, "V", 6, "V", 3), (0, "s", 400, "V", 2000, "V", 10), (0, "s", 200, "V", 40, "V", 6),
        (1, "p", 230, "V", 12, "V", 5.75), (1, "p", 240, "V", 6, "V", 2), (1, "p", 230, "V", 9.2, "V", 1.5),
        (1, "p", 12, "V", 48, "V", 0.5), (1, "p", 120, "V", 24, "V", 2.5), (1, "p", 400, "V", 10000, "V", 0.8),
        (2, "s", 11500, "kV", 230, "V", 20), (2, "s", 132000, "kV", 33000, "V", 50), (2, "s", 230, "V", 4600, "kV", 0.4),
        (2, "s", 33000, "kV", 440, "V", 2), (2, "s", 11000, "kV", 230, "V", 2.3), (2, "s", 400, "V", 2400, "kV", 30)]:
    gp = Vp / 1000 if up == "kV" else Vp
    gs = Vs / 1000 if us == "kV" else Vs
    if find == "s":
        txt = ("A transformer is 100%% efficient. Its input voltage is %s and the input current is %s A. The output voltage is %s. "
               "Calculate the output current." % (_volts(Vp, up), _sp(I), _volts(Vs, us)))
        Vk, Vu, Vkg, Vug = Vp, Vs, gp, gs
    else:
        txt = ("A transformer is 100%% efficient. Its input voltage is %s. The output voltage is %s and the output current is %s A. "
               "Calculate the input current." % (_volts(Vp, up), _volts(Vs, us), _sp(I)))
        Vk, Vu, Vkg, Vug = Vs, Vp, gs, gp
    v.append({"_b": b, "txt": txt, "Vk": _r(Vk), "Vu": _r(Vu), "Vkg": _r(Vkg), "Vug": _r(Vug), "Ik": I, "answer": _r(Vk * I / Vu)})
numeric("S79-30", "P6.20", 2, "{txt}", "A", v,
        "Input power = output power.\nVp × Ip = Vs × Is\nPut in the three values you know, with voltages in V (kV × 1000), then divide both sides by the voltage next to the unknown current.",
        ["input power", "output power", "current", "rearranging"],
        wrong_from=["Vu*Ik/Vk", "Vkg*Ik/Vug", "Vk*Vu/Ik", "Vk*Ik*Vu", "Ik", "Vk/Ik/Vu", "Vug*Ik/Vkg"])
_split_by("S79-30", notes=("find the output current", "find the input current", "kV to convert"), levels=(1, 2, 3))
def _f30(v):
    find_s = v["txt"].endswith("output current.")
    vp, vs = (v["Vk"], v["Vu"]) if find_s else (v["Vu"], v["Vk"])
    ik, x = _sp(v["Ik"]), ("Is" if find_s else "Ip")
    return {"X": x, "Vpd": _sp(vp), "Vsd": _sp(vs), "Ipd": ik if find_s else "Ip", "Isd": "Is" if find_s else ik,
            "x1": _sp(v["Vk"]), "x2": ik, "x3": _sp(v["Vu"]), "ans": g(v["answer"]), "conv": _kv((v["Vk"], v["Vkg"]), (v["Vu"], v["Vug"]))}


_W30 = "Input power = output power.\nVp × Ip = Vs × Is\n{Vpd} × {Ipd} = {Vsd} × {Isd}\n{X} = {x1} × {x2} ÷ {x3}\n{X} = {ans} A"
_item("S79-30a").update(feedback=_W30)
_item("S79-30b").update(feedback=_W30)
_item("S79-30c").update(feedback="{conv}\n" + _W30 + "\nCheck: stepping the voltage down makes the current bigger.")
for _id in ("S79-30a", "S79-30b", "S79-30c"):
    _fields(_item(_id), _f30)

v = []
for Vp, Ip, Is in [(230, "0.20", "4.0"), (240, "0.15", "3.0"), (12, "4.0", "0.40"), (230, "0.50", "25"), (120, "2.5", "50"), (6, "10", "0.25")]:
    ip, is_ = float(Ip), float(Is)
    v.append({"Vp": Vp, "Ip": Ip, "Is": Is, "ip": ip, "is_": is_, "answer": _r(Vp * ip / is_), "x1": Vp, "x2": Ip, "x3": Is, "ans": g(Vp * ip / is_)})
numeric("S79-31", "P6.20", 2,
        "A 100% efficient transformer has an input voltage of {Vp} V and an input current of {Ip} A. The output current is {Is} A. Calculate the output voltage.", "V", v,
        "The turns aren't given, so use the power equation: input power = output power.\nVp × Ip = Vs × Is\n{Vp} × {Ip} = Vs × {Is}\nVs = {x1} × {x2} ÷ {x3}\nVs = {ans} V",
        ["input power", "output power", "rearranging"], wrong_from=["Vp*is_/ip", "ip*is_/Vp", "Vp*ip*is_", "Vp*ip", "Vp/ip/is_"])

v = []
for Np, Ns, Vp, Ip in [(1000, 50, 230, "0.40"), (600, 30, 240, "0.25"), (200, 1000, 12, "2.5"), (2300, 120, 230, "0.60"),
                       (500, 2000, 6, "8.0"), (1200, 90, 240, "0.30")]:
    ip = float(Ip)
    Vs = Vp * Ns / Np
    v.append({"Np": _sp(Np), "Ns": _sp(Ns), "np_": Np, "ns_": Ns, "Vp": Vp, "Ip": Ip, "ip": ip, "Vs": _r(Vs), "answer": _r(Vp * ip / Vs),
              "x1": Vp, "x2": _sp(Ns), "x3": _sp(Np), "Vsd": g(Vs), "ans": g(Vp * ip / Vs)})
numeric("S79-33", "P6.20", 3,
        "A 100% efficient transformer has {Np} turns on its primary coil and {Ns} turns on its secondary coil. The input voltage is {Vp} V and the input current is {Ip} A. "
        "Calculate the output current.", "A", v,
        "Two steps. First find the output voltage.\nVp ÷ Vs = Np ÷ Ns\n{x1} ÷ Vs = {Np} ÷ {Ns}\nVs = {x1} × {x2} ÷ {x3}\nVs = {Vsd} V\nThen input power = output power.\nVp × Ip = Vs × Is\n{Vp} × {Ip} = {Vsd} × Is\nIs = {x1} × {Ip} ÷ {Vsd}\nIs = {ans} A\nThe current changes by the turns ratio, the other way round from the voltage.",
        ["turns", "input power", "output power", "current"],
        wrong_from=["ip*ns_/np_", "ip", "Vp*ip", "Vs*ip/Vp", "Vp*ip/(Vp*np_/ns_)", "Vp*ip*ns_/np_"])

_CMP = ["{n} times as large", "{Frac} as large", "The same size", "{nn} times as large"]
v = [{"n": n, "nn": n * n, "frac": f, "Frac": f[0].upper() + f[1:]} for n, f in [(10, "a tenth"), (20, "a twentieth"), (4, "a quarter")]]
mcq("S79-34a", "P6.20", 2,
    "The output voltage of a 100% efficient transformer is {frac} of its input voltage. How does the output current compare with the input current?",
    [o(_CMP[0], True),
     o(_CMP[1], why="That is how the voltage changes. Power in = power out, so when the voltage decreases the current increases by the same factor."),
     o(_CMP[2], why="If the voltage changes and the current didn't, the power would change. Power in = power out, so the current changes too."),
     o(_CMP[3], why="Vp × Ip = Vs × Is: the current changes by the same factor as the voltage, {n}, not by {n} squared.")],
    "Vp × Ip = Vs × Is. The voltage decreases by a factor of {n}, so the current increases by a factor of {n}.",
    ["input power", "output power", "step-down transformer"], variants=v, not_with=["S79-06"], band="voltage stepped down")
mcq("S79-34b", "P6.20", 2,
    "The output voltage of a 100% efficient transformer is {n} times its input voltage. How does the output current compare with the input current?",
    [o(_CMP[1], True),
     o(_CMP[0], why="That is how the voltage changes. Power in = power out, so when the voltage increases the current decreases by the same factor."),
     o(_CMP[2], why="If the voltage changes and the current didn't, the power would change. Power in = power out, so the current changes too."),
     o(_CMP[3], why="Power in = power out, so a higher voltage means a smaller current, not a larger one.")],
    "Vp × Ip = Vs × Is. The voltage increases by a factor of {n}, so the current decreases by a factor of {n}: it is {frac} of the input current.",
    ["input power", "output power", "step-up transformer"], variants=v, not_with=["S79-06"], band="voltage stepped up")

_EF = ["About 94%", "About 5%", "Exactly 100%", "Over 100%"]
twotier("S79-35", "P6.20", 3,
        "A student tests a transformer. Input: 230 V and 0.50 A. Output: 12 V and 9.0 A.",
        "Roughly how efficient is this transformer?",
        [o(_EF[0], True),
         o(_EF[1], why="That is the output voltage ÷ the input voltage. Efficiency compares the powers: 108 W out of 115 W in."),
         o(_EF[2], why="Real transformers waste some energy, mostly by heating. Compare the powers: 108 W out of 115 W in, a little under 100%."),
         o(_EF[3], why="A transformer can't give out more energy than it takes in. Compare the powers: 108 W out of 115 W in.")],
        "Why?",
        [o("The power falls from 115 W to 108 W.", True, sup=_EF[0]),
         o("The voltage falls from 230 V to 12 V.", why="That is the voltage ratio of a step-down transformer. It says nothing about efficiency: compare the powers.", sup=_EF[1]),
         o("The current rises from 0.50 A to 9.0 A.", why="A step-down transformer always gives a larger current. That doesn't mean extra energy: compare the powers.", sup=_EF[3]),
         o("Transformers never waste any energy.", why="Real transformers waste some energy, mostly by heating, so you have to check: compare the input and output powers.", sup=_EF[2])],
        "Compare the powers.\ninput power = Vp × Ip\n= 230 × 0.50\n= 115 W\noutput power = Vs × Is\n= 12 × 9.0\n= 108 W\n108 ÷ 115 = 0.94, so the transformer is about 94% efficient: some energy is wasted, mostly by heating.",
        ["input power", "output power", "efficiency"])

spot("S79-37", "P6.20", 2, "A substation transformer has an input voltage of 11 kV and an input current of 30 A. Its output voltage is 400 V. "
     "It is 100% efficient. A student calculates the output current.",
     ["Vp × Ip = Vs × Is", "11 × 30 = 400 × Is", "Is = 11 × 30 ÷ 400", "Is = 0.825 A"], 1,
     [o("11 000 × 30 = 400 × Is", True),
      o("11 000 × 400 = 30 × Is", why="11 000 V is right, but 400 V is the output voltage, so it goes with Is on the right-hand side."),
      o("1100 × 30 = 400 × Is", why="1 kV is 1000 V, so 11 kV is 11 000 V, not 1100 V."),
      o("1100 × 400 = 30 × Is", why="Two slips: 11 kV = 11 000 V, and the 400 V output voltage goes with Is on the right-hand side.")],
     "Change kV to V first: 11 kV is 11 000 V.\nVp × Ip = Vs × Is\n11 000 × 30 = 400 × Is\nIs = 11 000 × 30 ÷ 400\nIs = 825 A\nCheck: stepping the voltage down makes the current bigger, so 0.825 A can't be right.",
     ["input power", "output power", "unit conversion"], carried=[2, 3], not_with=["S79-30"])

# ---- S79 Spot the error practice set ----
spot("S79-61", "P6.19", 2, "A transformer has 2000 turns on its primary coil and 100 turns on its secondary coil. The input voltage is 240 V. A student calculates the output voltage.",
     ["Vp ÷ Vs = Ns ÷ Np", "240 ÷ Vs = 100 ÷ 2000", "Vs = 240 × 2000 ÷ 100", "Vs = 4800 V"], 0,
     [o("Vp ÷ Vs = Np ÷ Ns", True),
      o("Vp × Vs = Np × Ns", why="The equation is a ratio of voltages and a ratio of turns: Vp ÷ Vs = Np ÷ Ns."),
      o("Vs ÷ Vp = Np ÷ Ns", why="Both sides must be the same way up: input over output for the voltages and for the turns."),
      o("Vp × Np = Vs × Ns", why="That is the same mistake rearranged: it says the coil with more turns has the lower voltage. Keep it as a ratio: Vp ÷ Vs = Np ÷ Ns.")],
     "Vp ÷ Vs = Np ÷ Ns\n240 ÷ Vs = 2000 ÷ 100\nVs = 240 × 100 ÷ 2000\nVs = 12 V\nCheck: fewer secondary turns must give a lower voltage, so 4800 V can't be right.",
     ["turns", "primary coil", "secondary coil"], carried=[1, 2, 3], practice=True)

spot("S79-62", "P6.20", 2, "A 100% efficient transformer steps 240 V down to 12 V. The output current is 2.5 A. A student calculates the input current.",
     ["Vp × Ip = Vs × Is", "240 × Ip = 12 × 2.5", "Ip = 12 × 2.5 ÷ 240", "Ip = 0.125 mA"], 3,
     [o("Ip = 0.125 A", True),
      o("Ip = 125 A", why="12 × 2.5 ÷ 240 = 0.125, already in amps. No conversion is needed."),
      o("Ip = 0.125 kA", why="0.125 kA is 125 A. With volts and amps in, the answer comes out in amps: 0.125 A."),
      o("Ip = 125 kA", why="12 × 2.5 ÷ 240 = 0.125, with volts and amps in, so the answer is 0.125 A.")],
     "With voltages in V and current in A, the answer is in A: 0.125 A (125 mA).\nCheck that power in equals power out.\npower in = 240 × 0.125\npower in = 30 W\npower out = 12 × 2.5\npower out = 30 W",
     ["input power", "output power", "current"], practice=True)

spot("S79-63", "P6.19", 3, "A step-up transformer at a power station raises 25 kV to 400 kV. Its primary coil has 500 turns. A student calculates the number of turns on the secondary coil.",
     ["Vp ÷ Vs = Np ÷ Ns", "25 ÷ 400 000 = 500 ÷ Ns", "Ns = 500 × 400 000 ÷ 25", "Ns = 8 000 000 turns"], 1,
     [o("25 000 ÷ 400 000 = 500 ÷ Ns", True),
      o("2500 ÷ 400 000 = 500 ÷ Ns", why="1 kV is 1000 V, so 25 kV is 25 000 V, not 2500 V."),
      o("25 000 ÷ 400 = 500 ÷ Ns", why="Now 25 kV is in V but 400 kV is still in kV. Use the same unit for both."),
      o("2500 ÷ 400 = 500 ÷ Ns", why="Two slips: 400 kV is still in kV, and 25 kV is 25 000 V, not 2500 V.")],
     "Both voltages must be in the same unit.\nVp = 25 000 V\nVs = 400 000 V\nVp ÷ Vs = Np ÷ Ns\n25 000 ÷ 400 000 = 500 ÷ Ns\nNs = 500 × 400 000 ÷ 25 000\nNs = 8000 turns",
     ["turns", "unit conversion", "step-up transformer"], carried=[2, 3], practice=True)

spot("S79-64", "P6.18", 2, "A student explains why electricity is transmitted at a high voltage.",
     ["A step-up transformer at the power station raises the voltage.",
      "For the same power, the current in the cables is then smaller.",
      "A smaller current makes the cables' resistance smaller.",
      "So less energy is wasted during transmission."], 2,
     [o("A smaller current makes the cables heat up less.", True),
      o("A smaller current makes the cables' resistance larger.", why="The resistance of the cables doesn't depend on the current. A smaller current heats the same cables less."),
      o("A smaller current makes the voltage across the cables larger.", why="With a smaller current the voltage across the cables decreases, not increases (V = I × R). The point is less heating."),
      o("A smaller current makes the cables carry less power.", why="The power sent stays the same (line 2). What changes is the heating: a smaller current heats the cables less.")],
     "The resistance of the cables stays the same. A smaller current means less heating in the cables, so less energy is wasted. Linking the smaller current to less heating is the mark examiners look for.",
     ["transmission", "current", "heating"], practice=True)
