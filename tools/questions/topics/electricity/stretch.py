# Electricity: extra stretch (level 3) and recall (level 1) questions, 23 Dec 2026, so the target-grade mixes can be met:
# "harder" [1, 5, 4] needs 4 stretch questions that sit together on S70; "easier" [5, 4, 1] needs 5 recall
# questions that sit together on S72.
# Stretch = grade 8-9 demand on the star's own spec points: a trap strong students avoid, an unfamiliar context,
# or two ideas linked. Runs after kinds.py and before zz_cross_star.py. Ids Sxx-91 upward.
# S70 and S72 are Physics-only (4PH1): qlib sets route 4PH1 from the spec points.


def K(kind=None, nw=()):
    """Label the item just added with its kind (if any) and the families it must never share a check with."""
    it = items[-1]
    if kind:
        it["kind"] = kind
    if nw:
        it["not_with"] = sorted(set(it.get("not_with", []) + list(nw)))


def misc(id, spec, level, stem, lines, wrong, options, fb, kt, carried=None):
    """Spot the misconception: wrong = the first line with the misconception; carried = later knock-on lines."""
    d = dict(id=id, star=id.split("-")[0], spec=spec, type="spot", level=level, stem=stem, lines=lines, wrong=wrong,
             fix={"q": "What should that line say?", "options": options}, feedback=fb, key_terms=kt)
    if carried:
        d["carried"] = carried
    add(**d)


TWO, SCORE, MISC = "Explain, in two steps", "Choose the statements that score", "Spot the misconception"

# =====================================================================
# S70 Charging by friction (stretch)
# =====================================================================
twotier("S70-91", "P2.24", 3,
        "In an experiment, a polythene rod rubbed with a dry cloth became negatively charged. A fresh piece of the same cloth was then used to rub an acetate rod, which became positively charged.",
        "What charge does this second piece of cloth end up with?",
        [o("Negative", True),
         o("Positive", why="Rubbing doesn't always leave a cloth positive. The acetate became positive by losing electrons, and the cloth gained them."),
         o("None", why="The cloth is an insulator, so the electrons it gains stay on it. It ends up negatively charged.")],
        "Why?",
        [o("It gained the electrons that the acetate rod lost.", True, sup="Negative"),
         o("Rubbing made new negative charge in the cloth.",
           why="Rubbing never makes new charge: it only moves electrons. The acetate lost electrons, and the cloth gained them.", sup="Negative"),
         o("A cloth always ends up positive when it is rubbed.",
           why="It depends on what it is rubbed with. With polythene the cloth loses electrons; with acetate it gains them.", sup="Positive"),
         o("The cloth is an insulator, so it can't hold any charge.",
           why="Insulators hold charge well, because it can't flow away. The cloth keeps the electrons it gained.", sup="None")],
        "Rubbing moves electrons from one material to the other. In this experiment, polythene took electrons from the cloth, but acetate gave electrons to it. So the acetate rod is left positive and its cloth negative, with equal and opposite charges.",
        ["electrons", "positive", "negative", "friction"])
K(TWO, ["S70-20", "S70-22", "S70-23", "S70-24", "S70-26", "S70-27", "S70-28", "S70-29", "S70-30", "S70-61", "S70-64", "S70-81", "S70-82", "S70-84"])

mcq("S70-92", "P2.22", 3,
    "A metal rod is fixed into a plastic handle. A student holds only the handle and rubs the metal with a dry cloth. The metal rod stays charged. Why?",
    [o("The handle insulates the rod, so charge can't flow away through her.", True),
     o("The handle turns the metal into an insulator, so its charge stays put.",
       why="The metal is still a conductor: its charge can spread over it. It just can't escape through the plastic handle."),
     o("The charge flows into the plastic handle and is stored there.",
       why="Plastic is an insulator, so charge doesn't flow into it. The charge stays on the metal, which the handle cuts off from her hand."),
     o("Rubbing moves protons onto the metal, and plastic stops them leaving.",
       why="Rubbing moves electrons, not protons. The plastic handle stops those electrons flowing to or from her hand.")],
    "A metal held in the hand can't stay charged, because charge flows through the metal and the person to earth. An insulating handle breaks that path, so even a conductor can be charged by friction.",
    ["conductor", "insulator", "earth"])
K(None, ["S70-05", "S70-83"])

misc("S70-93", "P2.23", 3, "A student writes up a test on a rod she has just rubbed.",
     ["I rubbed a polythene rod with a dry cloth.",
      "I held it near a small charged ball hanging from a thread.",
      "The ball swung towards the rod.",
      "This proves the rod and the ball have opposite charges."], 3,
     [o("That isn't proved: a charged ball is also attracted to an uncharged rod.", True),
      o("That isn't proved: like charges attract, so they could have the same charge.",
        why="Like charges repel. The real problem is that a charged ball is pulled towards an uncharged object too."),
      o("That isn't proved: the rod's gravity could have pulled the ball towards it.",
        why="The gravitational pull between a rod and a small ball is far too small to see. The ball would also swing towards an uncharged rod."),
      o("That isn't proved: polythene can't be charged by rubbing with a cloth.",
        why="Polythene is an insulator and is easily charged by rubbing. The problem is that attraction happens with an uncharged rod too.")],
     "Attraction doesn't prove two objects have opposite charges: a charged object also attracts an uncharged one. Only repulsion proves the two charges are the same type.",
     ["attract", "repel", "charge"])
K(MISC, ["S70-08", "S70-17", "S70-18", "S70-62"])

# =====================================================================
# S72 Static: dangers and uses (recall)
# =====================================================================
multi("S72-91", "P2.27", 1,
      "Charge can build up when materials rub together. In which of these could a dangerous build-up of static charge happen? Choose all that apply.",
      [o("Fuel flowing fast through a hose into an aircraft", True),
       o("Flour dust blown along a pipe in a flour mill", True),
       o("Water standing still in a closed metal tank",
         why="Nothing is rubbing, so no charge is moved. Charge builds up when materials rub, as fuel does against a hose."),
       o("A current in the copper wires of a lamp",
         why="A current flows round a complete circuit, so charge doesn't build up in one place. Static charge builds up when materials rub together.")],
      "Static charge builds up when materials rub together, such as fuel flowing through a hose or dust blown through a pipe. A spark could then ignite the fuel or dust.",
      ["static charge", "friction", "spark"])
K(None, ["S72-02", "S72-08"])

mcq("S72-92", "P2.28", 1,
    "In a photocopier, a drum is given an electric charge. Light reflected from the white parts of the page then falls on the drum. What does the light do to the parts of the drum it falls on?",
    [o("It removes their charge.", True),
     o("It doubles their charge.", why="Light makes the drum conduct where it falls, so the charge there flows away. Those parts end up uncharged."),
     o("It makes them magnetic.", why="A photocopier uses static charge, not magnetism. The light removes the charge from the parts it falls on."),
     o("It makes them hot and sticky.", why="The drum isn't heated by the light. The light removes the charge from the parts it falls on.")],
    "Where light falls on the drum, its charge is removed. The charge stays only where the dark parts of the page were, so the powder sticks there and the copy matches the page.",
    ["photocopier", "charge"])
K(None, ["S72-20", "S72-21", "S72-23", "S72-62", "S72-81"])

mcq("S70-94", "P2.22", 2,
    "A charged polythene rod is hung up from a hook in the ceiling, so that it can be used again later. Which of these should it be hung from, so that it keeps its charge for longest?",
    [o("A dry nylon thread", True),
     o("A damp cotton thread", why="The water in a damp thread lets charge flow along it, so the charge leaks away to the ceiling. A dry nylon thread is an insulator."),
     o("A thin copper wire", why="Copper is a conductor, so charge flows along the wire and away through the building. A dry nylon thread insulates the rod."),
     o("A fine steel chain", why="Steel is a metal, so it conducts. Charge would flow up the chain and away. A dry nylon thread insulates the rod.")],
    "Charge stays on the rod only if nothing it touches conducts the charge away. Metals conduct, and so does a damp thread. A dry plastic thread such as nylon is an insulator, so the charge stays put.",
    ["insulator", "conductor"])
K(None, ["S70-01", "S70-06"])
