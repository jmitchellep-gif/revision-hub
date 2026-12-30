# Solids, liquids and gases stars S76 Changes of state (P5.8, P5.9, P5.10, P5.11) and
# S77 Specific heat capacity (P5.12, P5.13, P5.14). Physics only (4PH1).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t5/misconceptions.md):
# thinking temperature (or the particles' kinetic energy) rises during melting or boiling; leaving out the flat section, or
# drawing it at the start; same gradient for ice and water; liquid particles drawn far apart like a gas; describing
# arrangement when motion was asked ('random', 'vibrating' for liquids); describing each state instead of the change;
# evaporation versus boiling (where and at what temperature); stirring 'to keep the temperature constant'.
# Specific heat capacity: leaving out 'per kg' in the definition; g not changed to kg; kJ not changed to J; using the final
# temperature instead of the change; stopping at the change when the final temperature is asked; power used without time;
# muddling energy and specific heat capacity; 'repeat and average' as the way to improve accuracy; energy lost to the
# surroundings making c too high; not waiting for the highest temperature.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Graph axes start at 0, so every heating or cooling curve drawn stays above 0 °C (ice below 0 °C is described in words).


def r6(x):
    """Round a computed answer so float noise never shows."""
    return round(x, 6)


def _n(x):
    """Number as printed: thousands split by a space (5 digits or more)."""
    s = ("%.6f" % x).rstrip("0").rstrip(".")
    i, _, d = s.partition(".")
    if len(i) >= 5:
        i = "{:,}".format(int(i)).replace(",", " ")
    return i + ("." + d if d else "")


def fa(x, sf=None):
    """A number as the page shows a numeric answer: whole numbers as they are, otherwise 3 s.f. (or sf), standard form from 1 000 000 or below 0.001."""
    import math
    x = float(x)
    sups = dict(zip("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻"))
    def group(t):
        w = t.split(".")[0].lstrip("-")
        return t if len(w) < 5 else t.replace(w, "{:,}".format(int(w)).replace(",", " "), 1)
    if not sf and x.is_integer() and abs(x) < 1e6:
        return group(str(int(x))).replace("-", "−")
    p = sf or 3
    if x and (abs(x) >= 1e6 or abs(x) < 1e-3):
        e = math.floor(math.log10(abs(x))); m = x / 10 ** e
        if abs(float("%.*e" % (p - 1, m))) >= 10:
            m /= 10; e += 1
        ms = "%.*f" % (p - 1, m)
        if not sf:
            ms = ms.rstrip("0").rstrip(".") if "." in ms else ms
        return ms.replace("-", "−") + " × 10" + "".join(sups[c] for c in str(e))
    t = "%.*g" % (p, x)
    if not sf:
        f = float(t); t = str(int(f)) if f.is_integer() else repr(f)
    return group(t).replace("-", "−")


def _sf3(x):
    """Answers must be exact to 3 significant figures (README lesson 12)."""
    from decimal import Decimal
    d = Decimal(repr(float(x))).normalize()
    assert len(d.as_tuple().digits) <= 3, x
    return x


def _split_by(item_id, notes, levels=(1, 2, 3)):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            for v in it["variants"]:
                v.pop("_b", None)


def _item(item_id):
    return next(it for it in items if it["id"] == item_id)


# =====================================================================
# S76 Changes of state
# =====================================================================

# ---------------- P5.10 particles in solids, liquids and gases ----------------
_ARR = ["Close together in a regular pattern", "Close together, arranged randomly", "Far apart, arranged randomly"]
cols("S76-01", "P5.10", 1, "How are the particles arranged in each state? Choose one answer in each column.",
     [("Solid", [o(_ARR[0], True),
                 o(_ARR[1], why="In a solid the particles are in fixed positions in a regular pattern. A random arrangement with the particles still close is a liquid."),
                 o(_ARR[2], why="Particles far apart describe a gas. In a solid they are close together in a regular pattern.")]),
      ("Liquid", [o(_ARR[1], True),
                  o(_ARR[0], why="A regular pattern is a solid. In a liquid the particles are still close together, but arranged randomly."),
                  o(_ARR[2], why="Liquid particles are not far apart: most are still touching their neighbours. Far apart describes a gas.")]),
      ("Gas", [o(_ARR[2], True),
               o(_ARR[0], why="A gas has no pattern, and its particles are far apart compared with their size."),
               o(_ARR[1], why="Close together describes a liquid. In a gas the particles are far apart, with large gaps between them.")])],
     "Solid: close together in a regular pattern. Liquid: still close together (most particles touching), but arranged randomly. Gas: far apart, arranged randomly. Drawing liquid particles far apart, like a gas, is a common exam mistake.",
     ["solid", "liquid", "gas", "particles"], not_with=["S76-05", "S76-06", "S76-03", "S76-08", "S76-62"])

_MOT = ["Vibrate about fixed positions", "Move around, sliding past each other", "Move quickly in all directions"]
cols("S76-02", "P5.10", 2, "How do the particles move in each state? Choose one answer in each column.",
     [("Solid", [o(_MOT[0], True),
                 o(_MOT[1], why="Particles sliding past each other describes a liquid. In a solid each particle stays in its place and vibrates."),
                 o(_MOT[2], why="Fast, free movement in all directions describes a gas. Solid particles only vibrate about fixed positions.")]),
      ("Liquid", [o(_MOT[1], True),
                  o(_MOT[0], why="Vibrating about fixed positions is a solid. Liquid particles are not fixed: they move around and slide past each other."),
                  o(_MOT[2], why="Liquid particles stay close together, so they can't move freely in all directions like a gas. They slide past each other.")]),
      ("Gas", [o(_MOT[2], True),
               o(_MOT[0], why="Gas particles are not held in fixed positions. They move quickly and randomly in all directions."),
               o(_MOT[1], why="Sliding past each other needs the particles to be in contact, as in a liquid. Gas particles are far apart and move freely.")])],
     "Solid: particles vibrate about fixed positions. Liquid: particles move around, sliding past each other. Gas: particles move quickly and randomly in all directions. Exam answers often describe the arrangement when the question asks about the motion.",
     ["solid", "liquid", "gas", "particles"], not_with=["S76-04", "S76-05", "S76-06", "S76-08", "S76-62"])

mcq("S76-03", "P5.10", 2, "A block of solid wax melts and becomes a liquid. How does the spacing of its particles change?",
    [o("It hardly changes: the particles stay close together.", True),
     o("It roughly doubles: the particles spread out a little.", why="If the spacing doubled, the liquid wax would take up about eight times the space of the solid. Liquid particles stay close together, most still touching."),
     o("It becomes many times bigger: the particles spread out.", why="That happens when a liquid boils into a gas. In a liquid most particles are still touching their neighbours."),
     o("It becomes a little smaller: the particles fill the gaps.", why="The particles in solid wax are already touching, so there are no big gaps to fill. When it melts the spacing hardly changes.")],
    "When a solid melts, the particles break free of their fixed positions but stay close together: the spacing hardly changes. In a gas they are far apart. Drawing a liquid with big gaps, like a gas, loses marks.",
    ["melting", "liquid", "particles"], not_with=["S76-01", "S76-08", "S76-62", "S76-09"])

typed("S76-04", "P5.10", 1, "Complete the sentence. In a solid, the particles ______ about fixed positions.", "One word",
      ["vibrate", "vibrates", "vibrating", "oscillate", "oscillating", "vibrate slightly", "move back and forth",
       "move to and fro"],
      ["shake", "jiggle", "wobble", "jiggle about", "shake slightly", "move", "rotate", "spin", "flow", "slide", "stay still", "stay", "are fixed", "stay fixed", "move randomly", "move freely", "collide", "orbit", "sit", "rest", "float", "bounce", "rotate slowly"],
      ["vibrate", "Vibrate", "vibrates", "vibrating", "vibrat", "oscillate", "vibrate slightly", "move back and forth", "vibrate around"],
      ["shake", "jiggle", "wobble", "move", "stay still", "flow", "move randomly", "slide", "rotate", "spin", "collide", "move freely", "are fixed"],
      "Particles in a solid vibrate about fixed positions. They have kinetic energy, but they can't move from place to place.",
      ["solid", "particles", "vibrate"],
      rw={"shake": "Use the exam word: vibrate.", "jiggle": "Use the exam word: vibrate.", "wobble": "Use the exam word: vibrate.",
          "jiggle about": "Use the exam word: vibrate.", "shake slightly": "Use the exam word: vibrate.",
          "move": "Say how they move: they can't move from place to place, they vibrate about their fixed positions.",
          "rotate": "The particles in a solid vibrate (move to and fro) about fixed positions.",
          "spin": "The particles in a solid vibrate (move to and fro) about fixed positions.",
          "rotate slowly": "The particles in a solid vibrate (move to and fro) about fixed positions.",
          "orbit": "The particles in a solid vibrate (move to and fro) about fixed positions.",
          "flow": "Flowing needs particles that can move past each other, as in a liquid. Solid particles vibrate.",
          "slide": "Sliding past each other describes a liquid. Solid particles vibrate about fixed positions.",
          "stay still": "The particles are never still: they vibrate about their fixed positions.",
          "stay": "The particles don't stay still: they vibrate about their fixed positions.",
          "sit": "The particles don't stay still: they vibrate about their fixed positions.",
          "rest": "The particles are never at rest: they vibrate about their fixed positions.",
          "are fixed": "Their positions are fixed, but the particles still move: they vibrate.",
          "stay fixed": "Their positions are fixed, but the particles still move: they vibrate.",
          "move randomly": "Random movement from place to place is a liquid or a gas. Solid particles vibrate about fixed positions.",
          "move freely": "Free movement describes a gas. Solid particles vibrate about fixed positions.",
          "collide": "Colliding is how gas particles behave. Solid particles vibrate about fixed positions.",
          "float": "The particles in a solid vibrate about fixed positions.",
          "bounce": "The particles in a solid vibrate about fixed positions."},
      accept_if=[["vibrate"], ["vibrating"], ["vibrates"], ["oscillate"], ["back", "forth"], ["to", "fro"]],
      reject_words=["not", "dont", "don't", "still", "slide", "flow", "freely", "spin", "rotate"],
      not_with=["S76-02", "S76-05", "S76-08", "S76-62"])

multi("S76-05", "P5.10", 2, "Which of these describe the particles in a gas? Choose all that apply.",
      [o("Large gaps separate them.", True),
       o("They move quickly and randomly.", True),
       o("There is no pattern in where they are.", True),
       o("Each vibrates about a fixed position.", why="That describes a solid. Gas particles are free to move anywhere in their container."),
       o("They form a regular pattern.", why="A regular pattern is a solid. Gas particles are spread out randomly."),
       o("Most touch their neighbours.", why="Particles touching their neighbours describes a solid or a liquid. In a gas there are large gaps between the particles.")],
      "Gas: particles far apart, arranged randomly, moving quickly and randomly in all directions. Say 'far apart' as well as 'random': most exam answers miss the large spacing.",
      ["gas", "particles", "random"], not_with=["S76-01", "S76-02", "S76-04", "S76-06", "S76-07"])

mcq("S76-06", "P5.10", 1, "In a substance, the particles are {d}. Which state is the substance in?",
    [o("{k}", True),
     o("{a}", why="{wa}"),
     o("{b}", why="{wb}")],
    "Solid: close, regular pattern, vibrating about fixed positions. Liquid: close, random, sliding past each other. Gas: far apart, random, moving quickly in all directions.",
    ["solid", "liquid", "gas", "particles"],
    variants=[{"d": "close together and arranged randomly, moving around and sliding past each other", "k": "A liquid", "a": "A solid", "b": "A gas",
               "wa": "In a solid the particles are in a regular pattern and only vibrate about fixed positions. Close, random and sliding past each other is a liquid.",
               "wb": "Gas particles are far apart. Close together and sliding past each other is a liquid."},
              {"d": "close together in a regular pattern, vibrating about fixed positions", "k": "A solid", "a": "A liquid", "b": "A gas",
               "wa": "Liquid particles are arranged randomly and slide past each other. A regular pattern with fixed positions is a solid.",
               "wb": "Gas particles are far apart and move freely. A regular pattern with fixed positions is a solid."},
              {"d": "far apart and arranged randomly, moving quickly in all directions", "k": "A gas", "a": "A liquid", "b": "A solid",
               "wa": "Liquid particles are close together, mostly touching. Far apart and moving quickly is a gas.",
               "wb": "Solid particles are close together in fixed positions. Far apart and moving quickly is a gas."}],
    not_with=["S76-01", "S76-02", "S76-05"])

twotier("S76-07", "P5.10", 2,
        "A syringe is sealed at its tip. It is filled first with air and then with water. Each time, the plunger is pushed in hard.",
        "Which can be squashed into a much smaller volume?",
        [o("The air", True),
         o("The water", why="The water particles are already close together, mostly touching, so there is almost no space to squash them into."),
         o("Both, by about the same amount", why="Only the gas has large gaps between its particles. The water's particles are already close together.")],
        "Why?",
        [o("Its particles are far apart, so there is room to push them closer.", True, sup="The air"),
         o("Its particles are close together, so the force is passed on easily.", why="Close particles are why a liquid can't be squashed much: there is no room to push them closer.", sup="The water"),
         o("Its particles slide past each other, so they can fill smaller spaces.", why="Sliding past each other lets a liquid flow and change shape, but not shrink: the particles are already touching.", sup="The water"),
         o("Its particles move around in both states, so they squash equally.", why="Moving particles don't make a substance squashable. Only a gas has large gaps between its particles.", sup="Both, by about the same amount")],
        "In a gas the particles are far apart, so pushing them closer squashes the gas into a smaller volume. In a liquid the particles are already close together, so it hardly squashes at all.",
        ["gas", "liquid", "particles"], not_with=["S76-05"])

spot("S76-08", "P5.10", 2, "A student compares the particles in liquid water with those in steam.",
     ["In liquid water the particles move around, sliding past each other.", "In steam the particles move quickly in all directions.",
      "In liquid water the particles are far apart, arranged randomly.", "In steam the particles are far apart, arranged randomly."], 2,
     [o("In liquid water the particles are close together, arranged randomly.", True),
      o("In liquid water the particles are close together, in a regular pattern.", why="A regular pattern is a solid. In a liquid the particles are close together but arranged randomly."),
      o("In liquid water the particles are far apart, in a regular pattern.", why="The spacing was the error: liquid particles are close together, most touching their neighbours. And a regular pattern is a solid."),
      o("In liquid water the particles are far apart, in fixed positions.", why="Liquid particles are close together, not far apart, and they aren't in fixed positions: they move around.")],
     "In a liquid the particles are close together (most are touching) and arranged randomly. Only in a gas are they far apart. Drawing or describing liquid particles with big gaps is a common exam mistake.",
     ["liquid", "gas", "particles"], not_with=["S76-01", "S76-03", "S76-02", "S76-04"])

# ---------------- P5.9 melting, evaporating, boiling ----------------
mcq("S76-09", "P5.9", 2, "A solid is heated at its melting point and melts. What happens to its particles as it melts?",
    [o("They break free of their fixed positions but stay close together.", True),
     o("They speed up, so they gain kinetic energy and move further apart.", why="During melting the temperature stays the same, so the particles' average kinetic energy doesn't increase. The energy goes into breaking them free of their fixed positions."),
     o("They each expand, so they take up more space and push apart.", why="Particles don't change size when a substance changes state. They break free of their fixed positions."),
     o("They spread far apart from each other and move about in all directions.", why="That describes a liquid boiling into a gas. In a liquid the particles stay close together.")],
    "As a solid melts, the energy supplied breaks the particles free of their fixed positions. They stay close together and the temperature stays constant, so their average kinetic energy doesn't increase.",
    ["melting", "particles", "kinetic energy"], not_with=["S76-14", "S76-17"])

typed("S76-10", "P5.9", 1,
      "A puddle dries up on a warm day, although the water never gets anywhere near 100 °C. What is the name of this change of state?",
      "One word",
      ["evaporation", "evaporating", "evaporate", "evaporates", "it evaporates", "evaporated", "it is evaporating", "the water evaporates",
       "evaporation not boiling", "evaporating not boiling", "it evaporates it doesnt boil", "it evaporates not boils", "evaporation it doesnt boil",
       "evaporation but not boiling", "it is evaporating not boiling", "evaporates not boils"],
      ["boiling", "boil", "condensation", "condensing", "melting", "freezing", "vaporisation", "vaporising", "vaporization", "sublimation", "diffusion",
       "drying", "evaporation and boiling", "dissolving", "heating", "precipitation", "transpiration"],
      ["evaporation", "Evaporating", "evaporates", "evaperation", "evapouration", "it evaporates", "the water is evaporating",
       "evaporation, not boiling", "evaporating not boiling", "it evaporates, it doesn't boil", "evaporation (not boiling)"],
      ["boiling", "condensation", "condensing", "melting", "drying", "vaporisation", "diffusion", "boils"],
      "Evaporation: particles escape from the surface of a liquid, at any temperature below its boiling point. Boiling happens only at the boiling point, throughout the liquid.",
      ["evaporation", "boiling", "change of state"],
      rw={"boiling": "Boiling happens only at the boiling point (100 °C for water), with bubbles of gas forming throughout. Below it, at the surface, is evaporation.",
          "boil": "Boiling happens only at the boiling point (100 °C for water), with bubbles of gas forming throughout. Below it, at the surface, is evaporation.",
          "condensation": "Condensation is a gas turning into a liquid. Here the liquid is turning into a gas.",
          "condensing": "Condensing is a gas turning into a liquid. Here the liquid is turning into a gas.",
          "melting": "Melting is a solid turning into a liquid. Here a liquid is turning into a gas.",
          "freezing": "Freezing is a liquid turning into a solid. Here a liquid is turning into a gas.",
          "vaporisation": "Vaporisation covers boiling too. Below the boiling point, from the surface only, the name is evaporation.",
          "vaporising": "Vaporising covers boiling too. Below the boiling point, from the surface only, the name is evaporation.",
          "vaporization": "Vaporisation covers boiling too. Below the boiling point, from the surface only, the name is evaporation.",
          "sublimation": "Sublimation goes straight from solid to gas. Here a liquid is turning into a gas.",
          "diffusion": "Diffusion is particles spreading out. The change of state from liquid to gas at the surface is evaporation.",
          "drying": "That describes what you see. Name the change of state: liquid to gas at the surface is evaporation.",
          "evaporation and boiling": "The water never reaches its boiling point, so it isn't boiling. It is evaporation only.",
          "dissolving": "Dissolving is a solid mixing into a liquid. Liquid turning into a gas at the surface is evaporation.",
          "heating": "Name the change of state: liquid to gas at the surface is evaporation.",
          "precipitation": "Precipitation is rain or snow falling. Liquid turning into a gas at the surface is evaporation.",
          "transpiration": "Transpiration is water lost from plants. Liquid turning into a gas at the surface is evaporation."},
      accept_if=[["evaporating"], ["evaporates"], ["evaporation"], ["evaporate"]], reject_words=["boiling", "boils", "not", "condensing"],
      not_with=["S76-11", "S76-12"])

_WH = ["Only at the surface", "Throughout the liquid", "Only next to the heater"]
cols("S76-11", "P5.9", 2, "Where in a liquid does each change happen? Choose one answer in each column.",
     [("Evaporating", [o(_WH[0], True),
                       o(_WH[1], why="Bubbles of gas forming throughout the liquid is boiling. Evaporation happens only at the surface."),
                       o(_WH[2], why="Evaporation doesn't need a heater: a puddle evaporates on its own. It happens at the surface.")]),
      ("Boiling", [o(_WH[1], True),
                   o(_WH[0], why="When a liquid boils, bubbles of gas form all through it, not just at the surface."),
                   o(_WH[2], why="Bubbles may start near the heat, but at the boiling point they form throughout the liquid.")])],
     "Evaporating happens only at the surface, at any temperature below the boiling point. Boiling happens throughout the liquid, with bubbles of gas, and only at the boiling point.",
     ["evaporation", "boiling"], not_with=["S76-10", "S76-12", "S76-13"])

mcq("S76-12", "P5.9", 2, "How does the temperature at which a liquid evaporates compare with the temperature at which it boils?",
    [o("It evaporates at any temperature below its boiling point.", True),
     o("It evaporates once it is above its boiling point.", why="Above its boiling point the liquid would all be boiling. Evaporation happens below the boiling point: puddles dry up on cool days."),
     o("It evaporates at exactly its boiling point, as boiling does.", why="Only boiling needs the boiling point. Evaporation happens at lower temperatures: washing dries on a line far below 100 °C."),
     o("It evaporates at temperatures close to its melting point.", why="Evaporation happens at any temperature below the boiling point, not just near the melting point.")],
    "Evaporation happens at the surface at any temperature below the boiling point. Boiling happens throughout the liquid, at the boiling point only. Exam answers need this comparison, not just a fact about one of them.",
    ["evaporation", "boiling", "boiling point"], not_with=["S76-10", "S76-11"])

multi("S76-13", "P5.9", 2, "A pan of water is boiling steadily on a cooker. Which of these are true while it boils? Choose all that apply.",
      [o("The cooker is still transferring energy to the water.", True),
       o("The temperature of the water stays the same.", True),
       o("Bubbles of steam form throughout the water.", True),
       o("The temperature of the water rises steadily.", why="While water boils its temperature stays at the boiling point, 100 °C. The energy supplied turns liquid into gas."),
       o("The water particles get faster on average.", why="The temperature stays the same while it boils, so the average kinetic energy of the particles doesn't increase."),
       o("Particles leave from the surface of the water only.", why="Leaving only from the surface is evaporation. In boiling, bubbles of gas form throughout the liquid.")],
      "While a liquid boils, energy is still supplied but the temperature stays at the boiling point. The energy separates the particles, forming bubbles of gas throughout the liquid.",
      ["boiling", "boiling point", "change of state"], not_with=["S76-11", "S76-18", "S76-19"])

spot("S76-14", "P5.9", 2, "A student explains what happens as ice at 0 °C is heated and melts.",
     ["Energy is transferred to the ice.", "The particles' average kinetic energy increases, so the temperature rises.",
      "The particles break free of their fixed positions.", "The particles stay close together, now arranged randomly."], 1,
     [o("The temperature stays at 0 °C, so on average the particles do not speed up.", True),
      o("The temperature falls below 0 °C, as the particles lose kinetic energy.", why="The ice is being heated, so the temperature doesn't fall. During melting it stays at 0 °C."),
      o("The particles' average kinetic energy stays the same, but the temperature rises.", why="Temperature goes with the particles' average kinetic energy. If one stays the same, so does the other."),
      o("The particles gain kinetic energy, while the temperature holds at 0 °C.", why="If the particles gained kinetic energy on average, the temperature would rise. During melting both stay the same.")],
     "During melting the temperature stays constant, so the particles' average kinetic energy doesn't change. The energy supplied breaks the particles free of their fixed positions. Saying the kinetic energy increases during a change of state is a common exam mistake.",
     ["melting", "kinetic energy", "temperature"], not_with=["S76-09", "S76-17"])

typed("S76-15", "P5.9", 2,
      "A liquid is being heated at its boiling point. Its temperature stays the same, but energy is still being transferred to it. What does this energy do to the particles?",
      "A short phrase",
      ["separates them", "pulls them apart", "moves them far apart", "breaks the bonds between them", "breaks the forces between them",
       "overcomes the forces between them", "lets them escape as a gas", "spreads them far apart", "breaks them apart", "turns them into a gas",
       "makes them evaporate", "makes them break free", "breaks them free", "frees them from the liquid", "separates them not speed them up",
       "separates them not speeds them up", "not faster but further apart", "it separates them it doesnt speed them up",
       "it doesnt make them faster it separates them", "it doesnt increase their kinetic energy it separates them",
       "moves them further apart not faster", "pulls them apart not speeds them up",
       "it does not speed them up it separates them", "it doesnt speed them up it separates them", "it does not make them faster it separates them"],
      ["speeds them up", "makes them faster", "makes them move faster", "increases their kinetic energy", "makes them vibrate faster", "heats them up",
       "makes them hotter", "nothing", "it is wasted", "makes them bigger", "makes them expand", "it raises the temperature", "slows them down", "melts them",
       "it changes their state", "changes their state", "gives them more energy", "gives them energy"],
      ["separates them", "pulls them apart", "it moves them further apart", "breaks the bonds", "overcomes the attractive forces between them",
       "makes them escape and become a gas", "breaks the bonds between particles", "they get far apart", "it seperates them", "it breaks the forces holding them together",
       "pushes the particles away from each other", "overcomes the forces of attraction", "gives them enough energy to escape from the liquid",
       "increases their potential energy", "they escape from the liquid", "it increases the potential energy of the particles",
       "makes them break free", "frees them from the liquid", "separates them, not speed them up", "not faster but further apart", "makes them evaporate",
       "it separates them, it doesn't speed them up", "breaks them free of each other", "sets them free from each other", "it does not speed them up, it separates them"],
      ["speeds them up", "makes them faster", "increases their kinetic energy", "heats them up", "makes them expand", "nothing", "makes them move faster",
       "it increases the temperature", "gives them more kinetic energy", "they move faster and further apart", "it changes their state", "gives them more energy",
       "increases their kinetic and potential energy"],
      "At the boiling point the energy supplied separates the particles (overcoming the forces between them) so they escape as a gas. Their average kinetic energy doesn't increase, so the temperature stays the same.",
      ["boiling", "particles", "change of state"],
      rw={"speeds them up": "If the particles sped up, the temperature would rise. Here it stays the same: the energy separates the particles instead.",
          "makes them faster": "If the particles got faster, the temperature would rise. Here it stays the same: the energy separates the particles instead.",
          "makes them move faster": "If the particles got faster, the temperature would rise. Here it stays the same: the energy separates the particles instead.",
          "increases their kinetic energy": "The temperature stays the same, so their average kinetic energy doesn't increase. The energy separates the particles.",
          "makes them vibrate faster": "Faster particles would mean a higher temperature. The energy separates the particles into a gas.",
          "heats them up": "The temperature doesn't rise. Say what the energy does: it separates the particles.",
          "makes them hotter": "The temperature doesn't rise. Say what the energy does: it separates the particles.",
          "it raises the temperature": "The question says the temperature stays the same. The energy separates the particles.",
          "nothing": "The energy is not lost: it separates the particles, so the liquid turns into a gas.",
          "it is wasted": "The energy is used: it separates the particles, so the liquid turns into a gas.",
          "makes them bigger": "Particles don't change size. The energy separates them.",
          "makes them expand": "Particles don't expand. The energy separates them.",
          "slows them down": "Supplying energy doesn't slow the particles. It separates them, turning the liquid into a gas.",
          "melts them": "Melting is solid to liquid. At the boiling point the energy separates the particles into a gas.",
          "it changes their state": "Say what the energy does to the particles: it separates them, so the liquid becomes a gas.",
          "changes their state": "Say what the energy does to the particles: it separates them, so the liquid becomes a gas.",
          "gives them more energy": "Say what the energy does: it separates the particles. It doesn't make them faster, as the temperature stays the same.",
          "gives them energy": "Say what the energy does: it separates the particles. It doesn't make them faster, as the temperature stays the same."},
      accept_if=[["apart"], ["separate"], ["separates"], ["separating"], ["escape"], ["escapes"], ["bonds"], ["bond"], ["overcome"], ["overcomes"], ["overcoming"], ["away", "each", "other"], ["into", "gas"], ["breaks", "forces"], ["break", "forces"], ["breaking", "forces"], ["spread"], ["spreads"], ["further"], ["potential", "energy"],
                 ["free"], ["frees"], ["evaporate"], ["evaporates"]],
      reject_words=["faster", "speed", "speeds", "quicker", "kinetic", "hotter", "temperature", "expand", "bigger", "slower"],
      not_with=["S76-13", "S76-14", "S76-17", "S76-18"], model="It pulls them apart")

# ---------------- P5.8 heating changes the energy stored: temperature rise or change of state ----------------
mcq("S76-16", "P5.8", 1, "{th} is heated. The energy stored in it increases. What effect can this extra energy have?",
    [o("Raise its temperature or change its state", True),
     o("Raise its temperature but never change its state", why="Heating can also change the state: at its melting or boiling point the energy goes into changing the state, not raising the temperature."),
     o("Make its particles bigger or change its state", why="Particles don't get bigger when they are heated. Below its melting or boiling point the energy raises the temperature: the particles move faster on average."),
     o("Make its particles bigger but never change its state", why="Particles don't get bigger when they are heated, and heating can change the state: at its melting or boiling point the energy changes the state.")],
    "Heating a system increases the energy stored in it. This either raises its temperature or, at its melting or boiling point, changes its state.",
    ["thermal energy store", "temperature", "change of state"],
    variants=[{"th": "A block of ice"}, {"th": "A tube of solid stearic acid"}, {"th": "A lump of solid wax"}], not_with=["S76-19", "S76-17", "S76-18"])

twotier("S76-17", "P5.8", 3,
        "{s} is heated steadily. Its temperature stays at {t} °C until all of it has {ch}.",
        "While the temperature stays the same, what happens to the energy stored in the {sub}?",
        [o("It increases", True),
         o("It stays the same", why="Energy is being transferred to the {sub} all the time, so the energy stored increases, even though the temperature doesn't."),
         o("It decreases", why="The {sub} is being heated, so energy is going in, not out. The energy stored increases.")],
        "Why does the temperature stay the same?",
        [o("The energy is breaking the particles free, not making them faster.", True, sup="It increases"),
         o("The thermometer can't respond until the change of state is over.", why="A thermometer responds within seconds. The temperature really does stay the same, because the energy breaks the particles free of their fixed positions.", sup="It increases"),
         o("No energy can enter the {sub} until it has all changed state.", why="Energy enters the whole time: that is why it melts. The energy breaks the particles free of their fixed positions.", sup="It stays the same"),
         o("The {sub} gives out as much energy as it receives.", why="If it gave out as much as it received, it couldn't melt. The energy received breaks the particles free of their fixed positions.", sup="It stays the same")],
        "While a solid melts, the energy stored increases, but the temperature doesn't rise: the energy breaks the particles free of their fixed positions instead of increasing their average kinetic energy.",
        ["thermal energy store", "change of state", "temperature"],
        variants=[{"s": "A beaker of crushed ice at 0 °C", "t": "0", "ch": "melted", "sub": "mixture of ice and water"},
                  {"s": "A tube of solid stearic acid at its melting point, 69 °C,", "t": "69", "ch": "melted", "sub": "stearic acid"},
                  {"s": "A tube of solid lauric acid at its melting point, 44 °C,", "t": "44", "ch": "melted", "sub": "lauric acid"}],
        not_with=["S76-09", "S76-14", "S76-15", "S76-18", "S76-19", "S76-63"])

mcq("S76-18", "P5.8", 2, "A heater supplies energy to a beaker of water at a steady rate. In which case does the water's temperature stay the same, even though energy is still being transferred to it?",
    [o("At 100 °C, while it is boiling", True),
     o("At 99 °C, while it is close to boiling", why="Just below the boiling point the energy supplied still raises the temperature. It stays the same only once the water boils at 100 °C."),
     o("At 60 °C, while it is evaporating", why="Water evaporates from its surface at any temperature, while the heater keeps raising its temperature. It stays the same only while the water boils."),
     o("At 40 °C, while it is being stirred", why="Stirring spreads the energy evenly through the water, but the temperature still rises. It stays the same only while the water boils.")],
    "Heating raises the temperature except during a change of state. While water boils, its temperature stays at 100 °C: the energy turns liquid water into steam. Evaporating below 100 °C or stirring doesn't stop the temperature rising.",
    ["change of state", "temperature", "boiling"], not_with=["S76-13", "S76-17", "S76-19"])

_EF = ["Energy store increases, temperature rises", "Energy store increases, temperature stays the same",
       "Energy store stays the same, temperature rises", "Energy store stays the same, temperature stays the same"]
cols("S76-19", "P5.8", 2, "A heater supplies energy to a beaker of crushed ice at 0 °C. The ice melts, then the water warms up. What happens to the contents of the beaker at each stage? Choose one answer in each column.",
     [("Ice melting at 0 °C", [o(_EF[1], True),
          o(_EF[0], why="While ice melts its temperature stays at 0 °C. The energy breaks the particles free of their fixed positions."),
          o(_EF[2], why="The other way round: the energy store increases, but the temperature stays at 0 °C while the ice melts."),
          o(_EF[3], why="Energy is still going in, so the energy store increases. Only the temperature stays the same.")]),
      ("Water warming from 0 °C to 20 °C", [o(_EF[0], True),
          o(_EF[1], why="Once all the ice has melted, the water's temperature rises as it is heated."),
          o(_EF[2], why="Energy is transferred to the water, so its energy store increases as well as its temperature rising."),
          o(_EF[3], why="Energy is going in, so the energy store increases, and once the ice has melted the temperature rises.")])],
     "Heating always increases the energy stored. While the ice melts, the temperature stays at 0 °C: the energy changes its state. Once it has all melted, the energy raises the water's temperature.",
     ["thermal energy store", "temperature", "change of state"], not_with=["S76-16", "S76-17", "S76-18", "S76-13", "S76-14", "S76-24", "S76-25"])

# ---------------- P5.11 temperature-time graphs ----------------
v = []
for b, mp, t1, t2, y0, y3 in [(0, 40, 4, 10, 20, 70), (0, 50, 5, 12, 20, 80), (0, 60, 6, 13, 20, 90), (0, 70, 7, 13, 20, 95),
                               (0, 30, 3, 11, 15, 60), (0, 80, 8, 14, 25, 100),
                               (1, 44, 4, 11, 20, 74), (1, 52, 5, 11, 20, 82), (1, 66, 6, 14, 20, 92), (1, 38, 3, 10, 18, 68),
                               (1, 74, 7, 13, 20, 98), (1, 58, 6, 12, 22, 86)]:
    v.append({"_b": b, "st": "A solid is heated steadily from room temperature. The graph shows its temperature against time. What is the melting point of the substance?",
              "y0": y0, "t1": t1, "t2": t2, "mp": mp, "y3": y3, "answer": mp})
for mp, t1, t2, y0, y3 in [(54, 4, 11, 90, 30), (62, 3, 10, 94, 34), (48, 5, 13, 86, 26), (70, 3, 9, 98, 36), (46, 5, 12, 80, 24), (58, 4, 12, 96, 30)]:
    v.append({"_b": 2, "st": "A hot liquid is left to cool. The graph shows its temperature against time. What is the melting point of the substance?",
              "y0": y0, "t1": t1, "t2": t2, "mp": mp, "y3": y3, "answer": mp})
numeric("S76-20", "P5.11", 1, "{st}", "°C", v,
        "The flat section is where the substance changes state: its temperature stays constant at the melting point while it melts.",
        ["melting point", "heating curve", "change of state"], wrong_from=["y0", "y3", "t1", "t2"], tol=dict(abs=2),
        graph=dict(kind="line", xlabel="time in minutes", ylabel="temperature in °C", xmax=20, ymax=100, xstep=5, ystep=10,
                   lines=[dict(pts=[[0, "{y0}"], ["{t1}", "{mp}"], ["{t2}", "{mp}"], [20, "{y3}"]])]),
        not_with=["S76-21"])
_split_by("S76-20", notes=("heating curve, flat section on a labelled line", "heating curve, read between labelled lines", "cooling curve: freezing happens at the melting point"),
          levels=(1, 2, 3))
_item("S76-20b").update(feedback="The flat section is where it melts. Each small square on the temperature axis is 2 °C, so read between the labelled lines carefully.")
_item("S76-20c").update(feedback="On a cooling curve the flat section is where the liquid freezes. A substance freezes at the same temperature as it melts, so this is its melting point.")

v = []
for t1, t2, mp, y0, y3, ph in [(4, 10, 40, 20, 70, "melting"), (3, 11, 50, 20, 80, "melting"), (5, 12, 60, 18, 90, "melting"),
                               (2, 9, 30, 16, 60, "melting"), (6, 15, 70, 22, 94, "melting"), (4, 13, 44, 20, 72, "melting")]:
    v.append({"t1": t1, "t2": t2, "mp": mp, "y0": y0, "y3": y3, "answer": t2 - t1})
numeric("S76-21", "P5.11", 2, "A solid is heated steadily from room temperature. The graph shows its temperature against time. For how many minutes was the substance melting?",
        "minutes", v,
        "The substance melts during the flat section. Read the times where it starts and ends, and subtract.\nt = {t2} − {t1}\nt = {answer} minutes",
        ["heating curve", "melting", "change of state"], wrong_from=["t1", "t2", "t2+t1"], tol=dict(abs=1),
        graph=dict(kind="line", xlabel="time in minutes", ylabel="temperature in °C", xmax=20, ymax=100, xstep=5, ystep=10,
                   lines=[dict(pts=[[0, "{y0}"], ["{t1}", "{mp}"], ["{t2}", "{mp}"], [20, "{y3}"]])]),
        not_with=["S76-20"])

_ST = ["Solid only", "Solid and liquid", "Liquid only"]
cols("S76-22", "P5.11", 2, "A solid is heated steadily. The graph shows its temperature against time. What state is the substance in during each time? Choose one answer in each column.",
     [("0 to 5 minutes", [o(_ST[0], True),
                          o(_ST[1], why="The temperature is still rising towards the melting point, so none of it has melted yet."),
                          o(_ST[2], why="It starts as a solid. It can't become liquid until it reaches its melting point.")]),
      ("5 to 12 minutes", [o(_ST[1], True),
                           o(_ST[0], why="The flat section is where it melts: some is still solid and some has become liquid."),
                           o(_ST[2], why="The temperature only starts to rise again once all of it has melted. During the flat section some is still solid.")]),
      ("12 to 20 minutes", [o(_ST[2], True),
                            o(_ST[0], why="By now the flat section is over: it has all melted, so the liquid warms up."),
                            o(_ST[1], why="The temperature is rising again, so the melting has finished: it is all liquid.")])],
     "Rising section: solid warming up. Flat section: melting, so solid and liquid together at the melting point. Rising again: all liquid, warming up.",
     ["heating curve", "melting", "change of state"],
     graph=dict(kind="line", xlabel="time in minutes", ylabel="temperature in °C", xmax=20, ymax=100, xstep=5, ystep=10,
                lines=[dict(pts=[[0, 20], [5, 56], [12, 56], [20, 90]])]),
     not_with=["S76-24", "S76-25"])

mcq("S76-23", "P5.11", 2, "A student heats crushed ice in a beaker with a heater and records its temperature every 30 s. Why should the student stir the ice while heating it?",
    [o("To spread the energy evenly through all of the ice", True),
     o("To keep the temperature of the ice constant all the time", why="Stirring doesn't hold the temperature steady. It spreads the energy evenly, so the thermometer reads the temperature of all the ice, not just one spot."),
     o("To make the ice melt at a lower temperature than usual", why="Stirring doesn't change the melting point. It spreads the energy evenly through the ice."),
     o("To stop energy escaping from the ice to the surroundings", why="Insulation or a lid cuts energy losses. Stirring spreads the energy evenly through the ice.")],
    "Stirring spreads the energy evenly, so the whole beaker is at one temperature and the thermometer reading is the temperature of all of it. Saying stirring 'keeps the temperature constant' confuses temperature with energy.",
    ["heating curve", "practical", "temperature"])

mcq("S76-24", "P5.11", 2, "Crushed ice at −20 °C is heated steadily until it is water at 20 °C. What shape is its temperature-time graph?",
    [o("Rising, then flat at 0 °C, then rising again", True),
     o("Rising steadily all the way, with no flat part", why="While the ice melts at 0 °C its temperature stays constant, so the graph has a flat section. Leaving it out is the most common mistake."),
     o("Flat at −20 °C at first, then rising to 20 °C", why="The flat section comes during the change of state, at 0 °C, not at the start."),
     o("Rising, then flat at 0 °C until the end", why="Once all the ice has melted, the water's temperature rises again to 20 °C.")],
    "The ice warms from −20 °C to 0 °C, stays at 0 °C while it melts, then the water warms from 0 °C to 20 °C. Exam sketches often miss out the flat section or stop at 0 °C.",
    ["heating curve", "melting point", "change of state"], not_with=["S76-22", "S76-27"])

typed("S76-25", "P5.11", 1,
      "A solid is heated steadily. Its temperature rises, then stays constant for several minutes, then rises again. What is happening to the substance while its temperature stays constant?",
      "A short phrase",
      ["melting", "it is melting", "it melts", "it is changing state", "changing state", "changing from solid to liquid", "turning into a liquid",
       "it is turning from a solid into a liquid", "change of state", "a change of state", "solid to liquid", "turning to liquid", "becoming a liquid",
       "changing from a solid to a liquid", "turning into liquid", "it is turning into liquid", "from solid to liquid", "going from solid to liquid",
       "it is changing from solid to liquid", "it changes from solid to liquid", "it is going from solid to liquid", "solid into liquid", "turning from solid to liquid",
       "it is changing from a solid to a liquid", "changing from a solid into a liquid", "solid becoming liquid", "the solid becomes a liquid", "solid turning into liquid",
       "the solid is turning into a liquid", "it goes from solid to liquid", "solid changing to liquid", "changing from solid into liquid",
       "changing from solid into a liquid", "it is going from a solid to a liquid", "going from a solid to a liquid", "from a solid to a liquid",
       "it changes from a solid to a liquid", "solid to a liquid", "it is turning from solid to liquid", "it is changing from solid into liquid"],
      ["boiling", "freezing", "evaporating", "condensing", "solidifying", "cooling", "heating up", "nothing", "it is losing energy", "it is not being heated",
       "liquid to solid", "turning into a solid", "it stops heating", "warming up", "it is getting hotter", "the heater is off",
       "turning from liquid to solid", "it is turning from liquid to solid", "changing from liquid to solid", "it is turning into a solid",
       "it is changing from liquid to solid", "going from liquid to solid", "from liquid to solid", "liquid turning into a solid", "it is turning from a liquid into a solid",
       "it stays the same temperature", "the temperature stays the same", "it is going from liquid to solid",
       "liquid turning into solid", "changing from a liquid to a solid", "the liquid is becoming a solid", "the liquid becomes a solid", "it changes from liquid into solid",
       "liquid becoming solid", "turning liquid into solid", "liquid into solid", "it changes from liquid to solid"],
      ["melting", "Melting", "it's melting", "meltin", "it is changing state", "changing from a solid to a liquid", "it is turning into liquid",
       "it is changing state from solid to liquid", "a change of state is happening", "the solid is melting into a liquid", "It is changing state (melting)",
       "it is changing from solid to liquid", "the particles are breaking free", "the particles break free of their fixed positions",
       "the bonds are breaking", "energy breaks bonds", "breaking the bonds between particles"],
      ["boiling", "freezing", "cooling", "heating up", "nothing", "liquid to solid", "evaporating", "it stops being heated", "condensing", "it is changing from liquid to solid",
       "going from liquid to solid", "it stays the same temperature", "it is turning from a liquid into a solid", "the liquid is becoming a solid", "liquid turning into solid",
       "changing from a liquid to a solid"],
      "The flat section is a change of state: the solid is melting. The energy supplied breaks the particles free of their fixed positions instead of raising the temperature.",
      ["melting", "change of state", "heating curve"],
      rw={"boiling": "It started as a solid, so the first flat section is melting. Boiling is liquid to gas.",
          "freezing": "Freezing is liquid to solid, which happens when it cools. It is being heated, so it is melting.",
          "evaporating": "It started as a solid. The flat section is melting: solid to liquid.",
          "condensing": "Condensing is gas to liquid, while cooling. It is being heated, so it is melting.",
          "solidifying": "Solidifying happens when a liquid cools. It is being heated, so it is melting.",
          "cooling": "It is being heated steadily, not cooled. The flat section is where it melts.",
          "heating up": "Its temperature isn't rising during the flat section. Say what is happening: it is melting.",
          "warming up": "Its temperature isn't rising during the flat section. Say what is happening: it is melting.",
          "it is getting hotter": "Its temperature isn't rising during the flat section. Say what is happening: it is melting.",
          "nothing": "Something is happening: it is melting. The energy supplied changes its state instead of raising its temperature.",
          "it is losing energy": "It is being heated, so it gains energy. The energy melts it instead of raising its temperature.",
          "it is not being heated": "It is heated steadily the whole time. The energy melts it instead of raising its temperature.",
          "it stops heating": "It is heated steadily the whole time. The energy melts it instead of raising its temperature.",
          "the heater is off": "It is heated steadily the whole time. The energy melts it instead of raising its temperature.",
          "liquid to solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "turning into a solid": "It is already a solid and is being heated: it is turning into a liquid.",
          "it is turning into a solid": "It is already a solid and is being heated: it is turning into a liquid.",
          "turning from liquid to solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "it is turning from liquid to solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "changing from liquid to solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "it is changing from liquid to solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "going from liquid to solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "it is going from liquid to solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "from liquid to solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "liquid turning into a solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "it is turning from a liquid into a solid": "That is freezing, which happens when it cools. It is being heated: solid to liquid.",
          "it stays the same temperature": "That is what the graph shows. Say what is happening to the substance: it is melting.",
          "the temperature stays the same": "That is what the graph shows. Say what is happening to the substance: it is melting.",
          **{k: "That is freezing, which happens when it cools. It is being heated: solid to liquid." for k in
             ["liquid turning into solid", "changing from a liquid to a solid", "the liquid is becoming a solid", "the liquid becomes a solid",
              "it changes from liquid into solid", "liquid becoming solid", "turning liquid into solid", "liquid into solid", "it changes from liquid to solid"]}},
      accept_if=[["melting"], ["melts"], ["changing", "state"], ["change", "state"], ["changes", "state"], ["turns", "liquid"], ["turning", "liquid"],
                 ["becomes", "liquid"], ["becoming", "liquid"], ["breaking", "free"], ["break", "free"], ["breaks", "free"],
                 ["bonds", "breaking"], ["breaks", "bonds"], ["breaking", "bonds"], ["bonds", "break"], ["bonds", "broken"]],
      reject_words=["freezing", "freezes", "boiling", "boils", "solidifying", "condensing", "evaporating", "not", "cooling"],
      not_with=["S76-22", "S76-24", "S76-21", "S76-26"])

multi("S76-26", "P5.11", 3, "A liquid cools in a test tube. The graph shows its temperature against time. Which of these are true while the temperature stays at 54 °C? Choose all that apply.",
      [o("It is still giving out energy.", True),
       o("Some is liquid and some is solid.", True),
       o("It is freezing.", True),
       o("No energy is leaving it.", why="It is still warmer than the room, so it keeps losing energy. The energy given out comes from the particles settling into fixed positions, so the temperature holds steady."),
       o("Its particles are slowing down on average.", why="The temperature stays constant, so the particles' average kinetic energy stays the same while it freezes."),
       o("All of it is still liquid.", why="The flat section is where it freezes: solid forms while some liquid is left.")],
      "While a liquid freezes it keeps giving out energy, but its temperature stays at the melting point until it is all solid. Solid and liquid are both present during the flat section.",
      ["cooling curve", "freezing", "change of state"],
      graph=dict(kind="line", xlabel="time in minutes", ylabel="temperature in °C", xmax=20, ymax=100, xstep=5, ystep=10,
                 lines=[dict(pts=[[0, 90], [4, 54], [12, 54], [20, 30]])]))

twotier("S76-27", "P5.11", 3,
        "A heater of constant power heats crushed ice from −10 °C until it becomes water at 10 °C. The temperature rises, stays at 0 °C while the ice melts, then rises again. Specific heat capacity of ice = 2100 J/kg °C; of water = 4200 J/kg °C.",
        "Compare how fast the temperature rises before and after the flat section.",
        [o("Faster before the flat section, while it is ice", True),
         o("Faster after the flat section, while it is water", why="Ice needs 2100 J to warm each kg by 1 °C and water needs 4200 J, so with the same heater the ice warms faster."),
         o("The same rate before and after", why="Ice and water have different specific heat capacities (2100 and 4200 J/kg °C), so the same heater warms them at different rates.")],
        "Why?",
        [o("Ice needs less energy than water to warm each kg by 1 °C.", True, sup="Faster before the flat section, while it is ice"),
         o("Once melted, the particles are free to move, so they speed up more easily.", why="Being free to move doesn't make water warm faster: water needs 4200 J per kg per °C, ice only 2100 J.", sup="Faster after the flat section, while it is water"),
         o("The heater gives out more energy at the start than at the end.", why="The heater's power is constant, so it supplies energy at the same rate throughout.", sup="Faster before the flat section, while it is ice"),
         o("Ice and water are the same substance, so they warm at the same rate.", why="Same substance, different state: ice and water need different amounts of energy per kg per °C.", sup="The same rate before and after")],
        "Ice needs 2100 J to warm 1 kg by 1 °C and water needs 4200 J. With the same heater, the ice warms about twice as fast, so the line is steeper before the flat section. Drawing both rising sections with the same gradient is a common exam mistake.",
        ["heating curve", "specific heat capacity", "change of state"], not_with=["S76-24"])

# ---- S76 Spot the error practice ----
spot("S76-61", "P5.9", 2, "A student describes what happens as a solid is heated and melts.",
     ["As the solid melts, its temperature rises steadily.", "Energy is transferred to the particles.",
      "The particles break free of their fixed positions.", "They stay close together but can now move past each other."], 0,
     [o("As the solid melts, its temperature stays constant.", True),
      o("As the solid melts, its temperature rises more slowly.", why="While it melts the temperature doesn't rise at all: the energy breaks the particles free instead. The graph is flat."),
      o("Before the solid melts, its temperature stays constant.", why="Before it reaches its melting point, heating raises its temperature. The constant part is during melting."),
      o("Before the solid melts, its temperature rises more slowly.", why="Before it melts the solid warms at its own steady rate. The change is during melting, when the temperature stays constant.")],
     "While a solid melts its temperature stays constant at the melting point: the energy breaks the particles free of their fixed positions instead of raising the temperature.",
     ["melting", "temperature", "change of state"], practice=True)

spot("S76-62", "P5.10", 2, "A student describes the particles in a solid, a liquid and a gas.",
     ["Solid: the particles are close together in a regular pattern.", "Solid: the particles vibrate about fixed positions.",
      "Liquid: the particles are close together, arranged randomly.", "Liquid: the particles move around, sliding past each other.",
      "Gas: the particles are far apart and vibrate about fixed positions."], 4,
     [o("Gas: the particles are far apart and move quickly in all directions.", True),
      o("Gas: the particles are far apart and slide past each other.", why="Sliding past each other needs the particles to be touching, as in a liquid. Gas particles are far apart and move freely."),
      o("Gas: the particles are close together and move quickly in all directions.", why="Close together describes a solid or a liquid. In a gas there are large gaps between the particles."),
      o("Gas: the particles are close together and slide past each other.", why="That describes a liquid. Gas particles are far apart and move quickly in all directions.")],
     "Gas particles are far apart and move quickly and randomly in all directions. Vibrating about fixed positions is the motion in a solid.",
     ["gas", "particles"], practice=True, not_with=["S76-05", "S76-06", "S76-07"])

spot("S76-63", "P5.8", 2, "A student explains why the temperature of boiling water stays at 100 °C although the cooker is still on.",
     ["The cooker transfers energy to the water.", "Bubbles of steam form throughout the water.",
      "The energy makes the particles move faster.", "So the particles escape from the liquid as steam."], 2,
     [o("The energy separates the particles from each other.", True),
      o("The energy makes the particles move more slowly.", why="Supplying energy doesn't slow the particles. Their speed stays the same on average; the energy separates them."),
      o("The energy makes the particles themselves expand.", why="Particles don't get bigger. The energy separates them from each other."),
      o("The energy is all lost from the water to the air.", why="If all the energy were lost to the air, none would be left to turn the water into steam. The energy separates the particles.")],
     "At the boiling point the energy separates the particles into a gas. Their average kinetic energy doesn't increase, so the temperature stays at 100 °C.",
     ["boiling", "change of state", "kinetic energy"], practice=True)

spot("S76-64", "P5.11", 2, "A student describes the temperature-time graph for stearic acid as it cools from 90 °C to room temperature. Stearic acid melts at 69 °C.",
     ["The temperature falls as the liquid cools.", "The graph is flat at 69 °C while the liquid freezes.",
      "During the flat part, no energy is transferred to the surroundings.", "Once it is all solid, the temperature falls again."], 2,
     [o("During the flat part, energy is still transferred to the surroundings.", True),
      o("During the flat part, energy is transferred from the surroundings.", why="The stearic acid is hotter than the room, so energy flows out of it, not in."),
      o("Before the flat part, no energy is transferred to the surroundings.", why="Energy leaves the whole time: that is why the liquid cools before the flat part."),
      o("Before the flat part, energy is transferred from the surroundings.", why="The hot liquid loses energy to the room, so its temperature falls.")],
     "While it freezes, the stearic acid keeps giving out energy to the cooler room. The temperature stays at 69 °C because the energy comes from the particles settling into fixed positions.",
     ["cooling curve", "freezing", "change of state"], practice=True)


# =====================================================================
# S77 Specific heat capacity
# =====================================================================

_SHC = ["j/kg °c", "j/kg°c", "j/kg c", "j/kgc", "j/kg/°c", "j/kg/c", "j/(kg °c)", "j/(kg°c)", "j/(kg c)", "j/(kgc)", "j kg-1 °c-1", "j kg^-1 °c^-1",
        "j kg⁻¹ °c⁻¹", "jkg-1°c-1", "j/kg k", "j/kgk", "j/kg/k", "j/(kg k)", "j kg-1 k-1", "j kg^-1 k^-1", "j kg⁻¹ k⁻¹", "j/kg deg c", "j/kg degc",
        "j/kg °c ", "j/kg degrees c", "j/kg degree c", "j/kg degrees celsius", "j/kg degree celsius", "j/kg*°c", "j/kg*c", "joules per kilogram per degree celsius", "joules per kilogram degree celsius", "joule per kilogram per degree celsius",
        "joules per kg per °c", "joules per kg per degree celsius", "j per kg per °c", "j/kg per °c", "j / kg °c", "j / kg / °c", "j/kg x °c", "j/kg×°c",
        "j kg-1 c-1", "j kg^-1 c^-1", "j kg⁻¹ c⁻¹", "jkg-1c-1", "j/kg·°c", "j/kg·c", "j/kg.°c", "j/kg.c", "j kg-1 °c-1 ", "j/kg °c-1"]

# ---------------- P5.12 what specific heat capacity means ----------------
mcq("S77-01", "P5.12", 1, "What is the specific heat capacity of a substance?",
    [o("The energy needed to raise the temperature of 1 kg of the substance by 1 °C", True),
     o("The energy needed to raise the temperature of 1 kg of the substance until it melts", why="That depends on where it starts, and it isn't for a 1 °C rise. Specific heat capacity is the energy for 1 kg to warm by 1 °C."),
     o("The energy needed to raise the temperature of an object made of it by 1 °C", why="That leaves out the mass: a big object needs more energy than a small one. 'Specific' means per kilogram."),
     o("The energy needed to raise the temperature of an object made of it until it melts", why="Two slips: it is per kilogram, not for a whole object, and it is for a 1 °C rise, not all the way to the melting point.")],
    "Specific heat capacity is the energy needed to change the temperature of 1 kg of a substance by 1 °C. Exam definitions often lose a mark by leaving out the 'per kilogram' part.",
    ["specific heat capacity"], not_with=["S77-02", "S77-03"])

typed("S77-02", "P5.12", 1,
      "Water has a specific heat capacity of 4200 J/kg °C. Complete the sentence. 4200 J of energy raises the temperature of ______ of water by 1 °C.",
      "A mass, with its unit",
      ["1 kg", "one kilogram", "1 kilogram", "a kilogram", "1kg", "one kg", "a kg", "1 kilo", "1 kilograms", "1000 g", "1000 grams", "1 kg of water",
       "1 kilogram of water", "one kilogram of water", "one kilo", "one kg of water", "a kilogram of water"],
      ["1 g", "1 gram", "one gram", "4200 kg", "4200 g", "1 litre", "1 l", "1 ml", "4.2 kg", "100 g", "10 kg", "any amount", "1 kj", "1 °c"],
      ["1 kg", "1 Kg", "one kilogram", "1 kilogram", "1kg", "a kilogram", "a kg", "1000 g", "1 kilogramme", "1 kg of water",
       "1 kilogram of water", "one kilo", "one kilogram of water"],
      ["1 g", "1 gram", "4200 kg", "1 litre", "4.2 kg", "100 g", "any amount", "10 kg"],
      "4200 J/kg °C means 4200 J raises the temperature of 1 kg of water by 1 °C. Specific heat capacity is always per kilogram.",
      ["specific heat capacity", "kilogram"],
      rw={"1 g": "The unit J/kg °C is per kilogram. 4200 J would raise 1 g of water by far more than 1 °C (by 1000 °C if it stayed liquid).",
          "1 gram": "The unit J/kg °C is per kilogram, not per gram.",
          "one gram": "The unit J/kg °C is per kilogram, not per gram.",
          "4200 kg": "4200 is the energy in joules. The unit J/kg °C says the energy is for 1 kg.",
          "4200 g": "4200 is the energy in joules. The unit J/kg °C says the energy is for 1 kg.",
          "1 litre": "Specific heat capacity is per unit mass. 1 litre of water has a mass of about 1 kg, but give the mass: 1 kg.",
          "1 l": "Specific heat capacity is per unit mass. Give the mass: 1 kg.",
          "1 ml": "Specific heat capacity is per unit mass, and the unit J/kg °C says per kilogram: 1 kg.",
          "4.2 kg": "The unit J/kg °C means the 4200 J is for 1 kg of water.",
          "100 g": "The unit J/kg °C means the 4200 J is for 1 kg of water.",
          "10 kg": "The unit J/kg °C means the 4200 J is for 1 kg of water.",
          "any amount": "The energy depends on the mass. Specific heat capacity is per kilogram: 1 kg.",
          "1 kj": "The blank needs a mass. The unit J/kg °C says per kilogram: 1 kg.",
          "1 °c": "The blank needs a mass. The unit J/kg °C says per kilogram: 1 kg."},
      soundalike=False, not_with=["S77-01", "S77-03"])

mcq("S77-03", "P5.12", 1, "What is the unit of specific heat capacity?",
    [o("J/kg °C", True),
     o("J/°C", why="That leaves out the mass. Specific heat capacity is energy per kilogram per °C."),
     o("J °C/kg", why="The °C should be dividing, not multiplying: it is energy per kilogram per degree Celsius."),
     o("J kg/°C", why="The kg should be dividing, not multiplying: it is energy per kilogram per degree Celsius.")],
    "ΔQ = m × c × ΔT, so c is in joules for each kilogram for each degree: J/kg °C, joules per kilogram per degree Celsius.",
    ["specific heat capacity", "J/kg °C"], not_with=["S77-01", "S77-02", "S77-15"])

twotier("S77-04", "P5.12", 3,
        "A storage heater holds a block that is heated at night and gives out energy to the room during the day. The designer can use equal masses of three materials: brick (840 J/kg °C), iron (450 J/kg °C) or copper (385 J/kg °C).",
        "Which material stores the most energy for the same temperature rise?",
        [o("Brick", True),
         o("Copper", why="Copper has the lowest specific heat capacity, so each kilogram stores the least energy for each °C."),
         o("Iron", why="Iron stores more than copper, but brick needs 840 J per kg per °C against iron's 450 J, so brick stores more.")],
        "Why?",
        [o("Each kg stores the most energy for each °C its temperature rises.", True, sup="Brick"),
         o("It gives its energy out to the room fastest, so it warms the room quickly.", why="Giving energy out quickly would empty the heater early in the day. The aim is to store as much energy as possible.", sup="Copper"),
         o("It needs the least energy to warm it up, so it is cheapest to run.", why="Needing the least energy per °C means it stores the least. The heater should store as much as possible.", sup="Copper"),
         o("It has a middle value, so it heats up and cools down at a steady rate.", why="A middle value stores less than the highest. The most energy is stored by the highest specific heat capacity.", sup="Iron")],
        "For the same mass and temperature rise, energy stored = m × c × ΔT is largest for the largest c. Brick, at 840 J/kg °C, stores more than twice as much as copper and releases it slowly through the day.",
        ["specific heat capacity", "energy store"], not_with=["S77-10"])

# ---------------- P5.13 ΔQ = m × c × ΔT ----------------
v = []
for b, th, m, mu, c, T1, T2 in [
        (0, "water in a kettle", 1.5, "kg", 4200, None, 80), (0, "aluminium block", 2, "kg", 900, None, 15), (0, "copper block", 0.4, "kg", 385, None, 50),
        (0, "iron pan", 3, "kg", 450, None, 12), (0, "brick", 2.5, "kg", 840, None, 30), (0, "cooking oil in a pan", 0.8, "kg", 2000, None, 150),
        (1, "water in a mug", 250, "g", 4200, None, 60), (1, "aluminium block", 750, "g", 900, None, 40), (1, "copper pipe", 400, "g", 385, None, 25),
        (1, "cooking oil in a pan", 150, "g", 2000, None, 70), (1, "brass weight", 200, "g", 380, None, 50), (1, "water in a beaker", 600, "g", 4200, None, 35),
        (2, "water in a beaker", 250, "g", 4200, 20, 80), (2, "aluminium pan", 600, "g", 900, 20, 180), (2, "copper block", 200, "g", 385, 15, 95),
        (2, "iron nail", 50, "g", 450, 20, 820), (2, "water in a mug", 400, "g", 4200, 12, 37), (2, "cooking oil in a pan", 500, "g", 2000, 25, 185)]:
    kg = m / 1000 if mu == "g" else m
    dT = T2 - T1 if T1 is not None else T2
    if th.startswith(("water", "cooking")):
        who = "%s %s of %s" % (_n(m), mu, th)
    else:
        who = "%s %s of mass %s %s" % ("an" if th[0] in "aeiou" else "a", th, _n(m), mu)
    if T1 is None:
        lead = "The temperature of %s rises by %s °C." % (who, _n(T2))
    elif th.startswith(("water", "cooking")):
        lead = "A student heats %s from %s °C to %s °C." % (who, T1, T2)
    else:
        lead = "%s is heated from %s °C to %s °C." % (who[0].upper() + who[1:], T1, T2)
    sub = th.split(" in ")[0]
    v.append({"_b": b, "lead": lead, "sub": sub, "c": c, "m": m, "kg": kg, "T1": T1 or 0, "T2": T2, "dT": dT, "answer": _sf3(r6(kg * c * dT)),
              "ms": _n(m), "kgs": _n(kg), "dTs": _n(dT), "T1s": _n(T1 or 0), "T2s": _n(T2), "ans": fa(kg * c * dT)})
numeric("S77-05", "P5.13", 1, "{lead} The specific heat capacity of the {sub} is {c} J/kg °C. How much energy is transferred to the {sub}?", "J", v,
        "ΔQ is the change in thermal energy, m the mass in kg, c the specific heat capacity and ΔT the change in temperature.\nΔQ = m × c × ΔT\nΔQ = {kgs} × {c} × {dTs}\nΔQ = {ans} J",
        ["specific heat capacity", "change in thermal energy"], wrong_from=["m*c/dT", "kg*c", "c*dT"])
_split_by("S77-05", notes=("mass in kg, temperature rise given", "mass in g", "mass in g, start and end temperatures given"))
_item("S77-05b").update(feedback="Use the mass in kg: divide grams by 1000 first.\nm = {ms} ÷ 1000\nm = {kgs} kg\nΔQ = m × c × ΔT\nΔQ = {kgs} × {c} × {dTs}\nΔQ = {ans} J")
_item("S77-05b")["tests"]["wrong_from"] = ["m*c*dT", "kg*c", "m*c/dT"]
_item("S77-05c").update(feedback="Mass in kg (g ÷ 1000), and ΔT is the change: final − starting temperature.\n"
                                "m = {ms} ÷ 1000\nm = {kgs} kg\nΔT = {T2s} − {T1s}\nΔT = {dTs} °C\nΔQ = m × c × ΔT\nΔQ = {kgs} × {c} × {dTs}\nΔQ = {ans} J")
_item("S77-05c")["tests"]["wrong_from"] = ["m*c*dT", "kg*c*T2", "kg*c*T1", "kg*c*(T1+T2)", "m*c*T2"]

v = []
for b, th, m, mu, c, Q, Qu, T1 in [
        (0, "water", 2, "kg", 4200, 168000, "J", None), (0, "an aluminium block", 0.5, "kg", 900, 9000, "J", None), (0, "an iron block", 4, "kg", 450, 54000, "J", None),
        (0, "some cooking oil", 0.3, "kg", 2000, 27000, "J", None), (0, "a brick", 1.5, "kg", 840, 37800, "J", None), (0, "a copper block", 1.2, "kg", 385, 23100, "J", None),
        (1, "water", 0.25, "kg", 4200, 21, "kJ", None), (1, "water", 1.5, "kg", 4200, 315, "kJ", None), (1, "an aluminium block", 2, "kg", 900, 45, "kJ", None),
        (1, "an iron block", 0.6, "kg", 450, 8.1, "kJ", None), (1, "some cooking oil", 0.4, "kg", 2000, 64, "kJ", None), (1, "a copper block", 0.2, "kg", 385, 3.08, "kJ", None),
        (2, "water", 0.5, "kg", 4200, 63, "kJ", 15), (2, "water", 0.2, "kg", 4200, 42, "kJ", 22), (2, "an aluminium block", 0.4, "kg", 900, 18, "kJ", 20),
        (2, "an iron block", 0.25, "kg", 450, 4.5, "kJ", 18), (2, "some cooking oil", 0.3, "kg", 2000, 48, "kJ", 25), (2, "a brass block", 0.5, "kg", 380, 9.5, "kJ", 16)]:
    Qj = Q * (1000 if Qu == "kJ" else 1)
    dT = r6(Qj / (m * c))
    liq = th in ("water", "some cooking oil")
    at = "" if T1 is None else " at %s °C" % T1
    if liq:
        intro = "A beaker holds %s kg of %s%s. The %s is given" % (_n(m), th.replace("some ", ""), at, th.replace("some ", "").replace("cooking ", ""))
    else:
        intro = "%s of mass %s kg%s is given" % (th[0].upper() + th[1:], _n(m), "" if T1 is None else ", at %s °C," % T1)
    q = "By how much does its temperature rise?" if T1 is None else "What is its final temperature?"
    st = "%s %s %s of energy. %s specific heat capacity is %s J/kg °C. %s" % (intro, _n(Q), Qu, "Its" if not liq else "The " + th.replace("some ", "") + "'s", c, q)
    v.append({"_b": b, "st": st, "m": m, "c": c, "Q": Q, "Qj": Qj, "dT": dT, "T1": T1 or 0, "answer": _sf3(r6(dT + (T1 or 0))),
              "ms": _n(m), "Qs": _n(Q), "Qjs": _n(Qj), "dTs": fa(dT), "T1s": _n(T1 or 0), "ans": fa(dT + (T1 or 0))})
numeric("S77-06", "P5.13", 2, "{st}", "°C", v,
        "ΔQ = m × c × ΔT\n{Qjs} = {ms} × {c} × ΔT\nΔT = {Qjs} ÷ ({ms} × {c})\nΔT = {ans} °C",
        ["specific heat capacity", "temperature change", "rearranging"], wrong_from=["Q*m*c", "Q*m/c", "m*c/Q", "Q/c"])
_split_by("S77-06", notes=("energy in J", "energy in kJ", "energy in kJ, find the final temperature"), levels=(1, 2, 3))
_item("S77-06b").update(feedback="Change the energy to J first (kJ × 1000).\nΔQ = {Qs} × 1000\nΔQ = {Qjs} J\nΔQ = m × c × ΔT\n{Qjs} = {ms} × {c} × ΔT\nΔT = {Qjs} ÷ ({ms} × {c})\nΔT = {ans} °C")
_item("S77-06b")["tests"]["wrong_from"] = ["Q/(m*c)", "Qj*m*c", "Qj*m/c", "Qj/c"]
_item("S77-06c").update(feedback="Change the energy to J (kJ × 1000). ΔT is the rise: add it to the starting temperature to get the final temperature.\n"
                                "ΔQ = {Qs} × 1000\nΔQ = {Qjs} J\nΔQ = m × c × ΔT\n{Qjs} = {ms} × {c} × ΔT\nΔT = {Qjs} ÷ ({ms} × {c})\nΔT = {dTs} °C\n"
                                "Final temperature = {T1s} + {dTs}\nFinal temperature = {ans} °C")
_item("S77-06c")["tests"]["wrong_from"] = ["dT", "T1-dT", "Q/(m*c)+T1", "Q/(m*c)", "Qj/c+T1"]

v = []
for b, desc, Qj, m, dT, extra in [
        (0, "A metal block of mass 2 kg is given 36 000 J of energy. Its temperature rises by 20 °C.", 36000, 2, 20, {}),
        (0, "A metal block of mass 0.5 kg is given 9000 J of energy. Its temperature rises by 40 °C.", 9000, 0.5, 40, {}),
        (0, "A liquid of mass 1.2 kg is given 30 240 J of energy. Its temperature rises by 6 °C.", 30240, 1.2, 6, {}),
        (0, "A block of mass 4 kg is given 67 200 J of energy. Its temperature rises by 20 °C.", 67200, 4, 20, {}),
        (0, "A metal block of mass 0.25 kg is given 2500 J of energy. Its temperature rises by 25 °C.", 2500, 0.25, 25, {}),
        (0, "A liquid of mass 0.6 kg is given 25 200 J of energy. Its temperature rises by 20 °C.", 25200, 0.6, 20, {}),
        (1, "A metal block of mass 800 g is given 14 400 J of energy. Its temperature rises by 40 °C.", 14400, 0.8, 40, {"mg": 800}),
        (1, "A liquid of mass 250 g is given 42 000 J of energy. Its temperature rises by 40 °C.", 42000, 0.25, 40, {"mg": 250}),
        (1, "A metal block of mass 200 g is given 2400 J of energy. Its temperature rises by 30 °C.", 2400, 0.2, 30, {"mg": 200}),
        (1, "A block of mass 1.5 kg is given 54 kJ of energy. Its temperature rises by 40 °C.", 54000, 1.5, 40, {"mg": 1.5}),
        (1, "A liquid of mass 0.6 kg is given 25.2 kJ of energy. Its temperature rises by 20 °C.", 25200, 0.6, 20, {"mg": 0.6}),
        (1, "A block of mass 0.5 kg is given 19.5 kJ of energy. Its temperature rises by 30 °C.", 19500, 0.5, 30, {"mg": 0.5})]:
    kj = "kJ" in desc
    cv = {"cl": "ΔQ", "cf": "%s × 1000" % _n(Qj / 1000), "ct": "%s J" % _n(Qj)} if kj else {"cl": "m", "cf": "%s ÷ 1000" % extra.get("mg", ""), "ct": "%s kg" % _n(m)}
    v.append(dict({"_b": b, "desc": desc, "Q": Qj, "m": m, "dT": dT, "P": 0, "tmin": 0, "T1": 0, "T2": dT, "mg": m, "answer": _sf3(r6(Qj / (m * dT))),
                   "Qs": _n(Qj), "ms": _n(m), "dTs": _n(dT), "ans": fa(Qj / (m * dT))}, **extra, **cv))
for desc, m, P, tmin, T1, T2 in [
        ("An aluminium block of mass 1 kg is heated by a 50 W heater for 9 minutes. Its temperature rises from 18 °C to 48 °C.", 1, 50, 9, 18, 48),
        ("A beaker holds 0.5 kg of water. A 100 W heater heats it for 7 minutes. Its temperature rises from 15 °C to 35 °C.", 0.5, 100, 7, 15, 35),
        ("An iron block of mass 1 kg is heated by a 36 W heater for 5 minutes. Its temperature rises from 21 °C to 45 °C.", 1, 36, 5, 21, 45),
        ("A metal block of mass 2 kg is heated by a 40 W heater for 5 minutes. Its temperature rises from 19 °C to 34 °C.", 2, 40, 5, 19, 34),
        ("A beaker holds 0.8 kg of cooking oil. An 80 W heater heats it for 10 minutes. Its temperature rises from 20 °C to 50 °C.", 0.8, 80, 10, 20, 50),
        ("A brick of mass 1.2 kg is heated by a 60 W heater for 7 minutes. Its temperature rises from 17 °C to 42 °C.", 1.2, 60, 7, 17, 42)]:
    Qj = P * tmin * 60
    v.append({"_b": 2, "desc": desc, "Q": Qj, "m": m, "dT": T2 - T1, "P": P, "tmin": tmin, "T1": T1, "T2": T2, "mg": m, "answer": _sf3(r6(Qj / (m * (T2 - T1)))),
              "Qs": _n(Qj), "ms": _n(m), "dTs": _n(T2 - T1), "Pw": str(P), "tm": str(tmin), "tsec": str(tmin * 60), "ans": fa(Qj / (m * (T2 - T1)))})
numeric("S77-07", "P5.13", 2, "{desc} Calculate its specific heat capacity.", "J/kg °C", v,
        "ΔQ = m × c × ΔT\n{Qs} = {ms} × c × {dTs}\nc = {Qs} ÷ ({ms} × {dTs})\nc = {ans} J/kg °C",
        ["specific heat capacity", "rearranging"], wrong_from=["Q*m*dT", "Q*dT/m", "m*dT/Q", "Q/dT"])
_split_by("S77-07", notes=("joules, kg and the temperature rise given", "one unit to convert (g or kJ)", "energy from a heater's power and time, start and end temperatures"),
          levels=(1, 2, 3))
_item("S77-07b").update(feedback="Change kJ to J (× 1000), or g to kg (÷ 1000), first.\n{cl} = {cf}\n{cl} = {ct}\nΔQ = m × c × ΔT\n{Qs} = {ms} × c × {dTs}\nc = {Qs} ÷ ({ms} × {dTs})\nc = {ans} J/kg °C")
_item("S77-07b")["tests"]["wrong_from"] = ["Q/(mg*dT)", "Q/1000/(m*dT)", "Q*m*dT", "Q/dT"]
_item("S77-07c").update(feedback="The energy supplied comes from the heater's power and the time, in seconds (minutes × 60).\n"
                                "t = {tm} × 60\nt = {tsec} s\nP = W ÷ t\n{Pw} = W ÷ {tsec}\nW = {Pw} × {tsec}\nW = {Qs} J\nΔT = {T2} − {T1}\nΔT = {dTs} °C\n"
                                "ΔQ = m × c × ΔT\n{Qs} = {ms} × c × {dTs}\nc = {Qs} ÷ ({ms} × {dTs})\nc = {ans} J/kg °C")
_item("S77-07c")["tests"]["wrong_from"] = ["P*tmin/(m*dT)", "P/(m*dT)", "Q/(m*T2)", "Q/(m*(T1+T2))", "P*tmin*60*m*dT"]

v = []
for th, Q, Qs, c, dT in [("water", 126000, "126 000 J", 4200, 15), ("an aluminium block", 72000, "72 000 J", 900, 40), ("an iron block", 27000, "27 000 J", 450, 20),
                         ("some cooking oil", 96000, "96 000 J", 2000, 32), ("a brick", 50400, "50 400 J", 840, 30), ("water", 50400, "50 400 J", 4200, 8)]:
    v.append({"st": "%s is given %s of energy. Its temperature rises by %s °C. Its specific heat capacity is %s J/kg °C. What is its mass?" % (th[0].upper() + th[1:], Qs, dT, c),
              "Q": Q, "c": c, "dT": dT, "answer": _sf3(r6(Q / (c * dT))), "Qn": Qs.replace(" J", ""), "ans": fa(Q / (c * dT))})
numeric("S77-08", "P5.13", 2, "{st}", "kg", v,
        "ΔQ = m × c × ΔT\n{Qn} = m × {c} × {dT}\nm = {Qn} ÷ ({c} × {dT})\nm = {ans} kg",
        ["specific heat capacity", "mass", "rearranging"], wrong_from=["Q*c*dT", "Q/c", "c*dT/Q", "Q*dT/c"])

v = []
for th, m, c, T1, T2 in [("An iron pan of mass %s kg", 2, 450, 180, 30), ("A mug holds %s kg of tea. The tea", 0.3, 4200, 80, 30), ("A hot brick of mass %s kg", 2, 840, 90, 40),
                         ("A bath holds %s kg of water. The water", 150, 4200, 41, 35), ("An aluminium tray of mass %s kg", 0.5, 900, 220, 20),
                         ("A pan holds %s kg of cooking oil. The oil", 1.5, 2000, 170, 20)]:
    Qj = m * c * (T1 - T2)
    v.append({"st": "%s cools from %s °C to %s °C. Its specific heat capacity is %s J/kg °C. How much energy does it transfer to the surroundings?" % (th % _n(m), T1, T2, c),
              "m": m, "c": c, "T1": T1, "T2": T2, "Qj": Qj, "answer": _sf3(r6(Qj / 1000)),
              "ms": _n(m), "dT": str(T1 - T2), "Qs": _n(Qj), "ans": fa(Qj / 1000)})
numeric("S77-09", "P5.13", 2, "{st}", "kJ", v,
        "ΔT is the fall in temperature. The answer comes out in J: divide by 1000 for kJ.\nΔT = {T1} − {T2}\nΔT = {dT} °C\nΔQ = m × c × ΔT\nΔQ = {ms} × {c} × {dT}\nΔQ = {Qs} J\nΔQ = {ans} kJ",
        ["specific heat capacity", "change in thermal energy"], wrong_from=["Qj", "m*c*T2/1000", "m*c*T1/1000", "m*c*(T1+T2)/1000"])

mcq("S77-10", "P5.13", 2,
    "Blocks of {n1}, {n2}, {n3} and {n4} each have a mass of 1 kg. Each is given 9000 J of energy. Specific heat capacities in J/kg °C: {n1} {c1}, {n2} {c2}, {n3} {c3}, {n4} {c4}. Which block has the {q} temperature rise?",
    [o("{k}", True), o("{a}", why="{wa}"), o("{b}", why="{wb}"), o("{d}", why="{wd}")],
    "ΔQ = m × c × ΔT. With the same energy and mass, the lower the specific heat capacity, the larger the temperature rise.",
    ["specific heat capacity", "temperature change"],
    variants=[{"n1": "glass", "n2": "iron", "n3": "copper", "n4": "lead", "c1": 840, "c2": 450, "c3": 385, "c4": 130, "q": "largest",
               "k": "Lead", "a": "Glass", "b": "Iron", "d": "Copper",
               "wa": "Glass has the highest specific heat capacity, so it needs the most energy per °C: its rise is the smallest (about 11 °C).",
               "wb": "Iron rises by 9000 ÷ 450 = 20 °C. Lead has the lowest specific heat capacity, so it rises the most (about 69 °C).",
               "wd": "Copper rises by 9000 ÷ 385 ≈ 23 °C. Lead has the lowest specific heat capacity, so it rises the most."},
              {"n1": "glass", "n2": "iron", "n3": "copper", "n4": "lead", "c1": 840, "c2": 450, "c3": 385, "c4": 130, "q": "smallest",
               "k": "Glass", "a": "Lead", "b": "Iron", "d": "Copper",
               "wa": "Lead has the lowest specific heat capacity, so it gets the largest rise. The highest specific heat capacity, glass, gets the smallest.",
               "wb": "Iron rises by 9000 ÷ 450 = 20 °C. Glass rises by only 9000 ÷ 840 ≈ 11 °C.",
               "wd": "Copper rises by 9000 ÷ 385 ≈ 23 °C. Glass rises by only about 11 °C."}],
    not_with=["S77-04"])

_CH = ["It doubles", "It halves", "It stays the same"]
cols("S77-11", "P5.13", 2, "Some water is heated. How does the energy needed change in each case? Choose one answer in each column.",
     [("Twice the mass, same temperature rise", [o(_CH[0], True),
          o(_CH[1], why="ΔQ = m × c × ΔT: twice the mass needs twice the energy."),
          o(_CH[2], why="Each kilogram needs its own energy, so twice the mass needs twice the energy.")]),
      ("Same mass, half the temperature rise", [o(_CH[1], True),
          o(_CH[0], why="A smaller temperature rise needs less energy: half the rise, half the energy."),
          o(_CH[2], why="ΔQ = m × c × ΔT, so halving ΔT halves the energy needed.")]),
      ("Twice the mass, half the temperature rise", [o(_CH[2], True),
          o(_CH[0], why="The mass doubles but the rise halves: 2 × ½ = 1, so the energy is the same."),
          o(_CH[1], why="The mass doubles but the rise halves: 2 × ½ = 1, so the energy is the same.")])],
     "ΔQ = m × c × ΔT, so the energy needed is proportional to the mass and to the temperature rise. Doubling one and halving the other leaves it the same.",
     ["specific heat capacity", "change in thermal energy"])

spot("S77-12", "P5.13", 2, "A kettle gives 189 kJ of energy to 1.5 kg of water. Specific heat capacity of water = 4200 J/kg °C. A student calculates the temperature rise.",
     ["ΔQ = m × c × ΔT", "189 = 1.5 × 4200 × ΔT", "ΔT = 189 ÷ (1.5 × 4200)", "ΔT = 0.03 °C"], 1,
     [o("189 000 = 1.5 × 4200 × ΔT", True),
      o("189 000 = 1500 × 4200 × ΔT", why="The kJ is now in J, but 1.5 kg is already in kg: don't change it to grams."),
      o("18 900 = 1.5 × 4200 × ΔT", why="1 kJ is 1000 J, so 189 kJ = 189 000 J, not 18 900 J."),
      o("18 900 = 1500 × 4200 × ΔT", why="Two slips: 189 kJ = 189 000 J, and 1.5 kg is already in kg.")],
     "Energy must be in J.\n189 kJ = 189 000 J\nΔQ = m × c × ΔT\n189 000 = 1.5 × 4200 × ΔT\nΔT = 189 000 ÷ (1.5 × 4200)\nΔT = 30 °C\nA rise of 0.03 °C from a kettle should look wrong. Not converting kJ to J is a common exam slip.",
     ["specific heat capacity", "unit conversion"], carried=[2, 3], not_with=["S77-06"])

spot("S77-13", "P5.13", 2, "A copper block of mass 500 g is heated from 20 °C to 60 °C. Specific heat capacity of copper = 385 J/kg °C. A student calculates the energy transferred.",
     ["ΔT = 60 − 20", "= 40 °C", "ΔQ = m × c × ΔT", "= 500 × 385 × 40", "= 7 700 000 J"], 3,
     [o("= 0.5 × 385 × 40", True),
      o("= 0.5 × 385 × 60", why="The mass is now in kg, but ΔT is the change in temperature, 40 °C, not the final temperature."),
      o("= 5 × 385 × 40", why="500 g ÷ 1000 = 0.5 kg, not 5 kg."),
      o("= 5 × 385 × 60", why="Two slips: 500 g = 0.5 kg, and ΔT is the change, 40 °C.")],
     "Mass must be in kg.\n500 g = 0.5 kg\nΔQ = m × c × ΔT\n= 0.5 × 385 × 40\n= 7700 J\nForgetting to change g to kg makes the answer 1000 times too big.",
     ["specific heat capacity", "unit conversion"], carried=[4], not_with=["S77-05"])

spot("S77-14", "P5.13", 2, "0.4 kg of water is heated from 15 °C to 65 °C. Specific heat capacity of water = 4200 J/kg °C. A student calculates the energy transferred.",
     ["ΔT = 65 °C", "ΔQ = m × c × ΔT", "= 0.4 × 4200 × 65", "= 109 200 J"], 0,
     [o("ΔT = 50 °C", True),
      o("ΔT = 80 °C", why="That adds the temperatures. ΔT is the change, final − start: 65 − 15 = 50 °C."),
      o("ΔT = 15 °C", why="15 °C is the starting temperature. The change is 65 − 15 = 50 °C."),
      o("ΔT = 338 °C", why="That is 65 °C changed to kelvin, and still the final temperature. ΔT is the change, 65 − 15 = 50 °C, with no kelvin needed.")],
     "ΔT is the change in temperature.\nΔT = 65 − 15\n= 50 °C\nΔQ = m × c × ΔT\n= 0.4 × 4200 × 50\n= 84 000 J\nUsing the final temperature instead of the change is a common exam mistake.",
     ["specific heat capacity", "temperature change"], carried=[2, 3], not_with=["S77-05"])

v = []
for th, Q, Qs, m, dT in [("A metal block", 13500, "13 500 J", 1.5, 10), ("A liquid", 33600, "33 600 J", 0.8, 20), ("A metal cylinder", 7800, "7800 J", 0.5, 40),
                         ("A stone", 25200, "25 200 J", 2, 15), ("A metal block", 4500, "4500 J", 0.25, 40), ("A liquid", 48000, "48 000 J", 0.6, 40)]:
    v.append({"st": "%s of mass %s kg is given %s of energy. Its temperature rises by %s °C. Calculate its specific heat capacity. Give the unit." % (th, _n(m), Qs, dT),
              "Q": Q, "m": m, "dT": dT, "answer": _sf3(r6(Q / (m * dT))), "Qn": Qs.replace(" J", ""), "ms": _n(m), "ans": fa(Q / (m * dT))})
numeric("S77-15", "P5.13", 2, "{st}", {"ask": True, "accept": _SHC}, v,
        "ΔQ = m × c × ΔT\n{Qn} = {ms} × c × {dT}\nc = {Qn} ÷ ({ms} × {dT})\nc = {ans} J/kg °C\nThe unit follows from the calculation: J ÷ (kg × °C) gives J/kg °C.",
        ["specific heat capacity", "J/kg °C"], wrong_from=["Q*m*dT", "Q/m", "Q/dT", "Q*dT/m"], not_with=["S77-03"])

mcq("S77-16", "P5.13", 2, "Some water is heated. Which needs the most energy?",
    [o("Warming 1 kg of water by 30 °C", True),
     o("Warming 2 kg of water by 10 °C", why="Twice the mass but a third of the rise: 2 × 10 gives 20 kg °C, less than the 30 kg °C from 1 × 30."),
     o("Warming 0.5 kg of water by 50 °C", why="0.5 × 50 gives 25 kg °C, less than the 30 kg °C from 1 × 30. The energy depends on mass × temperature rise."),
     o("Warming 4 kg of water by 7 °C", why="The largest mass, but a small rise: 4 × 7 gives 28 kg °C, less than the 30 kg °C from 1 × 30.")],
    "For the same substance, ΔQ = m × c × ΔT depends on mass × temperature rise.\n1 × 30 = 30 is the largest, so it needs the most energy (126 000 J).",
    ["specific heat capacity", "change in thermal energy"], not_with=["S77-11"])

# ---------------- P5.14 practical: measuring specific heat capacity ----------------
multi("S77-17", "P5.14", 2, "A student heats an aluminium block with an electric heater to find its specific heat capacity. Which measurements must the student make? Choose all that apply.",
      [o("The mass of the block", True),
       o("The energy supplied by the heater", True),
       o("The temperature of the block at the start and at the end", True),
       o("The length of each side of the block", why="That gives the block's volume, which isn't in ΔQ = m × c × ΔT. Measure its mass on a balance."),
       o("The volume of the block", why="The volume isn't in ΔQ = m × c × ΔT. Measure the mass on a balance."),
       o("The resistance of the heater", why="Resistance isn't in ΔQ = m × c × ΔT. You need the energy supplied: read a joulemeter, or use power × time.")],
      "To find c from ΔQ = m × c × ΔT, measure the mass (balance), the energy supplied (joulemeter, or power × time) and the start and end temperatures (thermometer).",
      ["specific heat capacity", "practical"], not_with=["S77-20", "S77-22"])

twotier("S77-18", "P5.14", 3,
        "A student measures the specific heat capacity of an aluminium block. The block is not insulated. Some energy from the heater warms the surrounding air.",
        "How does the student's value compare with the true value?",
        [o("Higher than the true value", True),
         o("Lower than the true value", why="The energy supplied is counted in full, but less of it warms the block, so ΔT is smaller than it would be with no losses. Dividing by a smaller ΔT gives a bigger c."),
         o("The same as the true value", why="Energy lost to the air still counts in the energy supplied, but doesn't warm the block. That changes the result.")],
        "Why?",
        [o("Some energy warms the air, so ΔT is smaller than with no losses.", True, sup="Higher than the true value"),
         o("The joulemeter reads less energy than the heater really supplies.", why="The joulemeter measures the energy supplied correctly. Some of that energy then warms the air instead of the block.", sup="Lower than the true value"),
         o("The air around the block adds extra energy to it as it warms.", why="The block is warmer than the air, so energy flows out of the block, not in.", sup="Lower than the true value"),
         o("Energy lost and energy supplied cancel out in the calculation.", why="Nothing cancels: the energy lost is counted in ΔQ but doesn't warm the block, so ΔT is smaller than it would be with no losses.", sup="The same as the true value")],
        "In ΔQ = m × c × ΔT, energy lost to the surroundings is counted in ΔQ but doesn't warm the block, so ΔT is smaller than it would be with no losses and the calculated c is too big. Insulating the block reduces this.",
        ["specific heat capacity", "practical", "energy loss"], not_with=["S77-19"])

mcq("S77-19", "P5.14", 2, "A student measures the specific heat capacity of some water in a beaker several times. Every value is higher than the true value. Which change would bring the result closer to the true value?",
    [o("Wrapping the beaker in insulation and adding a lid", True),
     o("Repeating the experiment and taking a mean", why="Every value is too high, so their mean is too high as well. Repeats reduce random scatter, not an error that pushes every result the same way."),
     o("Using a thermometer that reads to 0.1 °C", why="A finer scale gives more precise readings, but every value would still be too high, because energy still escapes to the surroundings."),
     o("Reading the thermometer as soon as the heater is switched off", why="The temperature can keep rising after switching off as energy spreads from the heater. Reading early makes ΔT smaller and the value even higher.")],
    "Every value is too high because energy is lost to the surroundings: it is counted in the energy supplied but doesn't warm the water. Insulation and a lid reduce that loss. Repeating and averaging can't fix an error that makes every result too high.",
    ["specific heat capacity", "practical", "insulation"], not_with=["S77-18", "S77-23"])

typed("S77-20", "P5.14", 1, "A student heats a metal block with an electric heater. Which meter, connected to the heater, reads the energy supplied in joules directly?", "One word",
      ["joulemeter", "joule meter", "joulemeters", "a joulemeter", "energy meter", "joule-meter"],
      ["voltmeter", "ammeter", "thermometer", "meter", "power meter", "wattmeter", "balance", "stopwatch", "multimeter", "newton meter", "ohmmeter",
       "voltmeter and ammeter", "electricity meter", "kilowatt meter"],
      ["joulemeter", "Joulemeter", "joule meter", "a joule meter", "joulmeter", "joulemetre", "jowlemeter", "energy meter"],
      ["voltmeter", "ammeter", "thermometer", "meter", "power meter", "balance", "multimeter", "newton meter", "wattmeter"],
      "A joulemeter reads the energy supplied in joules. Without one, measure the power (or voltage and current) and the time. The energy transferred is then power × time.",
      ["joulemeter", "practical"],
      rw={"voltmeter": "A voltmeter reads the voltage. You'd also need the current and the time to work out the energy. A joulemeter reads it directly.",
          "ammeter": "An ammeter reads the current. You'd also need the voltage and the time to work out the energy. A joulemeter reads it directly.",
          "voltmeter and ammeter": "With a stopwatch too, those let you calculate the energy. The meter that reads it directly is a joulemeter.",
          "thermometer": "A thermometer measures the temperature. The energy supplied is read on a joulemeter.",
          "meter": "Name the meter: 'meter' alone doesn't earn the mark. It is a joulemeter.",
          "power meter": "A power meter reads the power in watts; you'd still need the time. A joulemeter reads the energy directly.",
          "wattmeter": "A wattmeter reads the power in watts; you'd still need the time. A joulemeter reads the energy directly.",
          "kilowatt meter": "That reads power. A joulemeter reads the energy in joules directly.",
          "electricity meter": "A home electricity meter reads in kWh. In the lab, a joulemeter reads the energy in joules.",
          "balance": "A balance measures the mass of the block. The energy supplied is read on a joulemeter.",
          "stopwatch": "A stopwatch gives the time; you'd still need the power. A joulemeter reads the energy directly.",
          "multimeter": "A multimeter reads voltage, current or resistance, not energy. A joulemeter reads the energy directly.",
          "newton meter": "A newton meter measures force. The energy supplied is read on a joulemeter.",
          "ohmmeter": "An ohmmeter measures resistance. The energy supplied is read on a joulemeter."},
      not_with=["S77-17", "S77-22"])

v = []
# Every variant: a 40 °C rise over 600 s, end points on small-square lines (2 °C), mass never 1 kg (so leaving out m can't give the answer).
# Tolerance: one small square (2 °C) on either end reading changes c by up to c × 2/38. The engine takes a per-variant
# absolute tolerance only through tol.abs_from_tmax, so "tmax" here holds that tolerance in J/kg °C (it is not printed).
for th, m, P, T1, T2, ts in [("An aluminium block", 0.5, 30, 20, 60, 600), ("A sample of water", 0.5, 140, 18, 58, 600), ("An iron block", 2, 60, 22, 62, 600),
                             ("A brick", 0.5, 28, 16, 56, 600), ("A sample of cooking oil", 0.3, 40, 24, 64, 600), ("An aluminium block", 2, 120, 18, 58, 600)]:
    c = _sf3(r6(P * ts / (m * (T2 - T1))))
    v.append({"th": th, "m": _n(m), "mk": m, "P": P, "T1": T1, "T2": T2, "t": ts, "answer": c, "tmax": round(c * 2 / (T2 - T1 - 2) + 0.05, 1),
              "Pw": str(P), "tsec": str(ts), "Qs": _n(P * ts), "dTs": str(T2 - T1), "ans": fa(c)})
numeric("S77-21", "P5.14", 3, "{th} of mass {m} kg is heated by a {P} W heater. The graph shows its temperature against time. Use the graph to calculate its specific heat capacity.",
        "J/kg °C", v,
        "Find the energy supplied from the power and the time, and the temperature rise from the graph.\n"
        "P = W ÷ t\n{Pw} = W ÷ {tsec}\nW = {Pw} × {tsec}\nW = {Qs} J\nΔT = {T2} − {T1}\nΔT = {dTs} °C\n"
        "ΔQ = m × c × ΔT\n{Qs} = {m} × c × {dTs}\nc = {Qs} ÷ ({m} × {dTs})\nc = {ans} J/kg °C",
        ["specific heat capacity", "practical", "temperature-time graph"], wrong_from=["P/(mk*(T2-T1))", "P*t/(mk*T2)", "P*t/(T2-T1)", "P*t*mk*(T2-T1)"], tol=dict(abs_from_tmax=1),
        graph=dict(kind="line", xlabel="time in s", ylabel="temperature in °C", xmax=600, ymax=70, xstep=100, ystep=10,
                   lines=[dict(pts=[[0, "{T1}"], [600, "{T2}"]])]), not_with=["S77-22"])

spot("S77-22", "P5.14", 3, "A 40 W heater warms a 1.0 kg metal block for 5 minutes. Its temperature rises from 20 °C to 50 °C. A student calculates its specific heat capacity.",
     ["ΔT = 50 − 20", "= 30 °C", "ΔQ = 40 J", "ΔQ = m × c × ΔT", "40 = 1.0 × c × 30", "c = 40 ÷ (1.0 × 30)", "c = 1.3 J/kg °C"], 2,
     [o("ΔQ = 40 × 300 = 12 000 J", True),
      o("ΔQ = 40 × 5 = 200 J", why="Multiplying the power by the time is right, but the time must be in seconds: 5 minutes = 300 s."),
      o("ΔQ = 40 ÷ 300 = 0.13 J", why="From P = W ÷ t, multiply the power by the time (40 × 300), don't divide."),
      o("ΔQ = 40 ÷ 5 = 8 J", why="Two slips: from P = W ÷ t, multiply the power by the time (not ÷), and the time must be in seconds, 300 s.")],
     "A 40 W heater supplies 40 J every second, and 5 minutes is 300 s.\nΔQ = 40 × 300\n= 12 000 J\nΔQ = m × c × ΔT\n12 000 = 1.0 × c × 30\nc = 12 000 ÷ (1.0 × 30)\nc = 400 J/kg °C\nUsing the power without the time is a common exam slip.",
     ["specific heat capacity", "practical", "power"], carried=[4, 5, 6], not_with=["S77-17", "S77-20"])

mcq("S77-23", "P5.14", 2, "A student heats a metal block and then switches the heater off. Why should the student keep watching the thermometer before recording the final temperature?",
    [o("The temperature keeps rising for a while as energy spreads from the heater.", True),
     o("The temperature falls at once, so the first reading after switching off is too low.", why="The block doesn't cool straight away: energy is still spreading from the hot heater into it, so the reading rises."),
     o("The thermometer needs time to cool down before it can be read correctly.", why="The thermometer is in the block and reads its temperature. Wait for the highest reading, because the block is still warming."),
     o("The block must reach room temperature again before it can be measured.", why="Then the temperature rise would be zero. Record the highest temperature, reached after the heater is switched off.")],
    "When the heater is switched off it is still hotter than the block, so energy keeps flowing in and the temperature keeps rising for a while. Record the highest temperature reached.",
    ["specific heat capacity", "practical"], not_with=["S77-19"])

typed("S77-24", "P5.14", 2,
      "In a specific heat capacity experiment, a student puts the metal block on a mat of thick insulating material and wraps it in insulation. Why?",
      "A short phrase",
      ["to reduce energy losses", "to stop energy escaping", "to reduce energy lost to the surroundings", "to stop heat loss", "to reduce heat loss",
       "so less energy is wasted", "to keep the energy in the block", "so less energy is lost to the air", "to reduce thermal energy loss",
       "so the energy goes into the block", "to stop energy transferring to the surroundings", "to keep the heat in", "to keep the energy in",
       "to keep heat in the block", "to keep the energy in the block", "so the energy stays in the block", "so the heat stays in the block",
       "keeps the energy in the block", "to stop it cooling", "to stop it cooling down", "so it doesnt cool down", "to stop the bench absorbing energy",
       "to stop heat going into the table", "to reduce heat transfer", "so all the energy goes into the block", "so the heat goes into the block"],
      ["to keep it safe", "safety", "to stop it moving", "to make it hotter faster", "to keep the temperature constant", "to make it accurate",
       "to make it a fair test", "to protect the table", "to stop heat going in", "to stop energy going in", "to stop the heater breaking", "to make it reliable", "so it doesnt burn",
       "to keep it warm", "to make it more accurate", "so heat can get in", "to let heat in", "to stop energy getting in", "so that the heat in the room doesnt affect it",
       "to let energy in", "to stop heat getting in"],
      ["to reduce energy losses", "to stop energy escaping to the surroundings", "so less energy is lost", "to reduce heat loss", "so less thermal energy is transferred to the air",
       "less energy wasted to the surroundings", "to stop heat escaping", "so the energy stays in the block", "to minimise energy loss", "reduce energy lost to the bench",
       "to reduce energy loss to the surroundings", "so less energy is lost and the temperature rise is more accurate",
       "to prevent heat loss so the temperature measured is more accurate", "to keep the heat in", "to keep the energy in the block",
       "to stop the bench absorbing energy", "to stop heat going into the table", "reduce heat transfer", "so all the energy goes into the block",
       "to stop it cooling down", "so the table doesn't take in the heat", "less energy transferred to the bench"],
      ["to keep it safe", "safety", "to keep the temperature constant", "to make it accurate", "fair test", "to protect the table", "to make it reliable",
       "to keep it warm", "to make it more accurate", "so heat can get in", "to let heat in", "to stop energy getting in", "so that the heat in the room doesnt affect it",
       "to let heat escape", "to increase energy loss"],
      "Insulation reduces the energy transferred from the block to the surroundings, so more of the energy supplied raises the block's temperature and the value of c is more accurate.",
      ["specific heat capacity", "practical", "insulation"],
      rw={"to keep it safe": "Safety isn't the reason here. Say what the insulation does to energy: it reduces losses to the surroundings.",
          "safety": "Safety isn't the reason here. Say what the insulation does to energy: it reduces losses to the surroundings.",
          "to stop it moving": "Say what the insulation does to energy: it reduces losses to the surroundings.",
          "to make it hotter faster": "Say why: less energy is lost to the surroundings, so more of it warms the block.",
          "to keep the temperature constant": "The block's temperature is meant to rise. The insulation reduces energy lost to the surroundings.",
          "to make it accurate": "That is the aim, but say how: it reduces energy lost to the surroundings.",
          "to make it a fair test": "Say what the insulation does: it reduces energy lost to the surroundings.",
          "to stop heat going in": "Energy flows out of the hot block, not in. Insulation reduces the energy lost to the surroundings.",
          "to stop energy going in": "Energy flows out of the hot block, not in. Insulation reduces the energy lost to the surroundings.",
          "to protect the table": "That may also happen, but the physics reason is to reduce energy lost to the surroundings.",
          "to stop the heater breaking": "Say what the insulation does to energy: it reduces losses to the surroundings.",
          "to make it reliable": "Say what the insulation does: it reduces energy lost to the surroundings.",
          "so it doesnt burn": "Say what the insulation does to energy: it reduces losses to the surroundings.",
          "to keep it warm": "Say what the insulation does to energy: it reduces energy lost to the surroundings.",
          "to make it more accurate": "That is the aim, but say how: it reduces energy lost to the surroundings.",
          "so heat can get in": "Energy flows out of the hot block, not in. Insulation reduces the energy lost to the surroundings.",
          "to let heat in": "Energy flows out of the hot block, not in. Insulation reduces the energy lost to the surroundings.",
          "to let energy in": "Energy flows out of the hot block, not in. Insulation reduces the energy lost to the surroundings.",
          "to stop energy getting in": "Energy flows out of the hot block, not in. Insulation reduces the energy lost to the surroundings.",
          "to stop heat getting in": "Energy flows out of the hot block, not in. Insulation reduces the energy lost to the surroundings.",
          "so that the heat in the room doesnt affect it": "Energy flows out of the hot block, not in. Insulation reduces the energy lost to the surroundings."},
      accept_if=[["energy", "loss"], ["energy", "losses"], ["energy", "lost"], ["energy", "escaping"], ["energy", "escape"], ["heat", "loss"], ["heat", "lost"],
                 ["heat", "escaping"], ["heat", "escape"], ["energy", "wasted"], ["energy", "surroundings"], ["energy", "transfer"],
                 ["energy", "transferred"], ["energy", "stays"], ["heat", "stays"], ["heat", "transfer"], ["heat", "transferred"],
                 ["energy", "into", "block"], ["heat", "into", "block"], ["energy", "goes", "block"], ["heat", "goes", "block"],
                 ["bench", "energy"], ["bench", "heat"], ["table", "energy"], ["table", "heat"], ["bench", "absorbing"], ["table", "absorbing"],
                 ["stop", "cooling"], ["take", "heat"]],
      reject_words=["increase", "increases", "let", "gain", "gained", "gaining", "absorb", "absorbs", "damage", "damaged", "burn", "burning", "safe", "protect", "protects"],
      not_with=["S77-18", "S77-19"], model="To reduce energy losses")

# ---- S77 Spot the error practice ----
spot("S77-61", "P5.13", 2, "A 2.0 kg aluminium block is given 54 kJ of energy. Specific heat capacity of aluminium = 900 J/kg °C. Its starting temperature is 20 °C. A student calculates its final temperature.",
     ["ΔQ = 54 000 J", "ΔQ = m × c × ΔT", "54 000 = 2.0 × 900 × ΔT", "ΔT = 54 000 ÷ (2.0 × 900)", "ΔT = 30 °C", "Final temperature = 30 − 20", "= 10 °C"], 5,
     [o("Final temperature = 20 + 30", True),
      o("Final temperature = 30", why="30 °C is the rise, not the final temperature. Add it to the starting temperature: 20 + 30."),
      o("Final temperature = 303 K", why="That changes the rise to kelvin. No kelvin is needed: the final temperature is the start plus the rise, 20 + 30."),
      o("Final temperature = 20 − 30", why="The block is heated, so its temperature increases: add the rise to the start.")],
     "ΔQ = m × c × ΔT gives the rise, 30 °C.\nThe final temperature is the start plus the rise: 20 + 30 = 50 °C. Stopping at the change is a common exam slip.",
     ["specific heat capacity", "temperature change"], carried=[6], practice=True)

spot("S77-62", "P5.13", 2, "A student calculates the energy needed to heat 2.0 kg of water by 25 °C. Specific heat capacity of water = 4200 J/kg °C.",
     ["ΔQ = m × ΔT ÷ c", "= 2.0 × 25 ÷ 4200", "= 0.012 J"], 0,
     [o("ΔQ = m × c × ΔT", True),
      o("ΔQ = m × c ÷ ΔT", why="All three multiply: ΔQ = m × c × ΔT. A bigger temperature rise needs more energy, not less."),
      o("ΔQ = c ÷ (m × ΔT)", why="That is upside down. All three multiply: ΔQ = m × c × ΔT."),
      o("ΔQ = ΔT ÷ (m × c)", why="That is upside down. All three multiply: ΔQ = m × c × ΔT.")],
     "ΔQ = m × c × ΔT\n= 2.0 × 4200 × 25\n= 210 000 J\n0.012 J could never warm 2 kg of water by 25 °C: check that an answer is sensible.",
     ["specific heat capacity", "change in thermal energy"], carried=[1, 2], practice=True)

spot("S77-63", "P5.13", 3, "A 250 g iron block cools from 120 °C to 40 °C. Specific heat capacity of iron = 450 J/kg °C. A student calculates the energy transferred to the surroundings in kJ.",
     ["m = 0.25 kg", "ΔT = 80 °C", "ΔQ = m × c × ΔT", "= 0.25 × 450 × 80", "= 9000 J", "= 9 000 000 kJ"], 5,
     [o("= 9.0 kJ", True),
      o("= 0.9 kJ", why="1 kJ is 1000 J, so 9000 J = 9.0 kJ. Dividing by 10 000 moves the point one place too far."),
      o("= 90 kJ", why="1 kJ is 1000 J, so 9000 J = 9.0 kJ. Dividing by 100 isn't enough."),
      o("= 900 kJ", why="1 kJ is 1000 J, so 9000 J = 9.0 kJ: divide by 1000.")],
     "J to kJ: divide by 1000, so 9000 J = 9.0 kJ. Multiplying by 1000 instead gives an answer a million times too big.",
     ["specific heat capacity", "unit conversion"], practice=True)

spot("S77-64", "P5.14", 2, "A student plans how to find the specific heat capacity of water.",
     ["Measure the mass of the water using a balance.", "Measure the starting temperature and read the joulemeter.",
      "Heat the water until it boils, then switch off.", "Record the highest temperature and the joulemeter reading."], 2,
     [o("Heat the water by about 20 °C, then switch off.", True),
      o("Heat the water by about 1 °C, then switch off.", why="A 1 °C rise is too small to measure accurately with a thermometer: a reading error is a big part of it. A rise of about 20 °C is better."),
      o("Heat the water for about 10 s, then switch off.", why="In 10 s the water warms by only a tiny amount, too small to measure accurately with a thermometer. Heat it by about 20 °C, a rise you can measure."),
      o("Heat the water to about 100 °C, then switch off.", why="Near 100 °C the water starts to boil and loses a lot of energy to the air, so ΔT no longer matches the energy supplied. Stop well below boiling.")],
     "Heat the water by a measurable amount, about 20 °C, and stop well below boiling. If it boils, energy goes into changing state instead of raising the temperature.",
     ["specific heat capacity", "practical"], practice=True)
