# Radioactivity: more Star check families for S53 Nuclear equations (P7.7, P7.8), so the 10 + 5 + 5 checks never repeat a family.
# Written 22 Dec (writer gr). Run by build_radioactivity.py after radioactivity_more.py (shares its helpers).
# multi/cols/twotier/spot in radioactivity_rest.py take no extra fields, so not_with is set on the item just added.

def _nw(*ids):
    items[-1]["not_with"] = list(ids)

# ---------------------------------------------------------------------
# P7.8 balancing nuclear equations
# ---------------------------------------------------------------------
# Real chains: U-238 → Rn-222 (4 α, 2 β), U-238 → Pb-206 (8 α, 6 β), U-235 → Pb-207 (7 α, 4 β), Np-237 → Bi-209 (7 α, 4 β), Ra-226 → Pb-210 (4 α, 2 β)
ABCHAIN = [(238, 92, "U", 222, 86, "Rn"), (238, 92, "U", 206, 82, "Pb"), (235, 92, "U", 207, 82, "Pb"), (237, 93, "Np", 209, 83, "Bi"), (226, 88, "Ra", 210, 82, "Pb")]
numeric("S53-21", "P7.8", 3, "[[{A}|{Z}|{X}]] decays to [[{B}|{W}|{Y}]] through a series of alpha and beta decays. How many beta particles are emitted?", "beta particles",
        [{"A": a, "Z": z, "X": x, "B": b, "W": w, "Y": y, "answer": w - (z - (a - b) // 2)} for a, z, x, b, w, y in ABCHAIN],
        "Only the alphas change the mass number: ({A} − {B}) ÷ 4 alpha particles. Each takes 2 off the atomic number. Each beta adds 1, so the number of betas is {W} minus the atomic number left after the alphas.",
        ["nuclear equation", "alpha decay", "beta decay"], wrong_from=["(A-B)/4", "Z-W", "(Z-W)/2"])
work("S53-21", "Only the alphas change the mass number, and each takes 2 off the atomic number. Each beta adds 1 to the atomic number.\n"
     "alpha particles = ({A} − {B}) ÷ 4\nalpha particles = {xa}\nZ after the alphas = {Z} − (2 × {xa})\nZ after the alphas = {xz}\nbeta particles = {W} − {xz}\nbeta particles = {xA}",
     lambda v: {"xa": (v["A"] - v["B"]) // 4, "xz": v["Z"] - (v["A"] - v["B"]) // 2})

# Parents chosen so no stem here shows another S53 item's answer (none are in S53-08's lists).
PARENT = [("alpha", 222, 86, "Rn", 218, 84, "Po"), ("alpha", 228, 90, "Th", 224, 88, "Ra"), ("alpha", 212, 83, "Bi", 208, 81, "Tl"),
          ("beta", 24, 11, "Na", 24, 12, "Mg"), ("beta", 214, 82, "Pb", 214, 83, "Bi"), ("beta", 32, 15, "P", 32, 16, "S")]
def _pcommon(how, a, z):
    if how == "alpha":
        return [{"A": a - 8, "Z": z - 4, "why": "That works forwards from the new nucleus. The nucleus that decayed had more: the alpha's 4 and 2 must be added back."},
                {"A": a, "Z": z - 2, "why": "The alpha particle also carried away 2 protons, so the atomic number was 2 more as well."},
                {"A": a - 2, "Z": z + 2, "why": "The alpha particle's mass number is 4 and its atomic number is 2: add 4 to the mass number and 2 to the atomic number."}]
    return [{"A": a, "Z": z + 2, "why": "Beta decay raised the atomic number by 1, so the nucleus that decayed had 1 fewer: subtract 1."},
            {"A": a + 1, "Z": z, "why": "A beta particle has mass number 0, so the mass number didn't change."}]
add(id="S53-22", star="S53", spec="P7.8", type="nuclide", errors={"swap": "The numbers are the wrong way round: the mass number goes on top and the atomic number below."}, level=2,
    stem="A nucleus decays by {how} emission. The new nucleus is [[{B}|{W}|{Y}]]. Complete the symbol for the nucleus that decayed.", symbol="{X}",
    variants=[{"how": how, "B": b, "W": w, "Y": y, "X": x, "answer": {"A": a, "Z": z}, "common": _pcommon(how, a, z)}
              for how, a, z, x, b, w, y in PARENT],
    feedback="Work backwards: the nucleus that decayed = the new nucleus + the particle. Alpha: add 4 to the mass number and 2 to the atomic number. Beta: the mass number is the same and the atomic number is 1 less.",
    key_terms=["nuclear equation", "alpha decay", "beta decay"])

# Real reactions: D + T fusion, both D + D branches, Chadwick's Be-9 + α, Rutherford's N-14 + α, Li-7 + p
REACT = [(2, 1, "H", 3, 1, "H", 4, 2, "He", 1, 0), (2, 1, "H", 2, 1, "H", 3, 2, "He", 1, 0), (2, 1, "H", 2, 1, "H", 3, 1, "H", 1, 1),
         (9, 4, "Be", 4, 2, "He", 12, 6, "C", 1, 0), (14, 7, "N", 4, 2, "He", 17, 8, "O", 1, 1), (7, 3, "Li", 1, 1, "H", 4, 2, "He", 4, 2)]
def _xcommon(a, z):
    c = [{"A": z, "Z": a, "why": "Mass number on top, atomic number below. Balance the top row, then the bottom row."}] if a != z else []
    if (a, z) == (1, 0):
        c.append({"A": 1, "Z": 1, "why": "That is a proton. The atomic numbers already balance without X, so X has atomic number 0: a neutron."})
    if (a, z) == (1, 1):
        c.append({"A": 1, "Z": 0, "why": "That is a neutron. The atomic numbers are 1 short on the right, so X has atomic number 1: a proton."})
    return c
add(id="S53-23", star="S53", spec="P7.8", type="nuclide", level=2,
    stem="[[{A1}|{Z1}|{X1}]] + [[{A2}|{Z2}|{X2}]] → [[{A3}|{Z3}|{X3}]] + X. Complete the symbol for particle X.", symbol="X",
    variants=[{"A1": a1, "Z1": z1, "X1": x1, "A2": a2, "Z2": z2, "X2": x2, "A3": a3, "Z3": z3, "X3": x3, "answer": {"A": a, "Z": z}, "common": _xcommon(a, z)}
              for a1, z1, x1, a2, z2, x2, a3, z3, x3, a, z in REACT],
    feedback="Mass numbers: the left total minus the right-hand nucleus gives X's mass number. Atomic numbers: do the same on the bottom row.",
    key_terms=["nuclear equation"])
_nw("S53-14")   # some stems show [[4|2|He]], the alpha particle's numbers

mcq("S53-24", "P7.8", 2, "[[216|84|X]] decays by alpha emission to a nucleus Y. Which equation is correct?",
    [o("[[216|84|X]] → [[212|82|Y]] + [[4|2|α]]", True),
     o("[[216|84|X]] → [[212|80|Y]] + [[4|2|α]]", why="4 has been taken off the atomic number too. Check: 80 + 2 = 82, not 84. Alpha lowers the atomic number by 2."),
     o("[[216|84|X]] → [[212|84|Y]] + [[4|2|α]]", why="The atomic numbers don't balance: 84 + 2 = 86. The alpha particle takes 2 protons, so Y has 82."),
     o("[[216|84|X]] → [[214|80|Y]] + [[2|4|α]]", why="This balances, but the alpha particle is upside down. It is [[4|2|α]]: mass number 4 and atomic number 2.")],
    "An alpha particle is [[4|2|α]].\nMass numbers: 216 = 212 + 4.\nAtomic numbers: 84 = 82 + 2.\nBoth must balance, with the right numbers for the particle.",
    ["nuclear equation", "alpha decay"], not_with=["S53-12", "S53-14"])

spot("S53-25", "P7.8", 3, "A student works out how many alpha and beta particles are emitted as [[238|92|U]] decays to [[226|88|Ra]].",
     ["Mass number falls by 238 − 226 = 12",
      "Number of alpha particles = 12 ÷ 4",
      "= 3",
      "Atomic number after the alphas = 92 − (3 × 4)",
      "= 80",
      "Radium is 88, and 88 − 80 = 8, so 8 beta particles"], 3,
     [o("Atomic number after the alphas = 92 − (3 × 2)", True),
      o("Atomic number after the alphas = 92 + (3 × 2)", why="Each alpha particle carries 2 protons away, so the atomic number goes down, not up."),
      o("Atomic number after the alphas = 92 − 2", why="That allows for only one alpha particle. There are 3, each taking 2 off: 92 − (3 × 2)."),
      o("Atomic number after the alphas = 92 + 2", why="Two things are wrong: there are 3 alpha particles, not 1, and each lowers the atomic number by 2: 92 − (3 × 2) = 86.")],
     "Each alpha lowers the atomic number by 2 (its 4 is the mass number). 92 − 6 = 86, and radium is 88, so there are 2 beta particles, each adding 1.",
     ["nuclear equation", "alpha decay", "beta decay"], carried=[4, 5])
_nw("S53-21")   # its working shows the method S53-21 asks for

spot("S53-26", "P7.8", 2, "A student finds how many neutrons are released when uranium-235 absorbs a neutron and splits into caesium-140 and rubidium-93.",
     ["Uranium-235 + 1 neutron → caesium-140 + rubidium-93 + x neutrons",
      "Atomic numbers: 92 + 0 = 55 + 37, so they balance",
      "Mass numbers: 235 = 140 + 93 + x",
      "So x = 2"], 2,
     [o("Mass numbers: 235 + 1 = 140 + 93 + x", True),
      o("Mass numbers: 235 + 1 = 140 + 93 + x + 1", why="x already counts every neutron released. Adding another 1 on the right counts one twice."),
      o("Mass numbers: 235 = 140 + 93 + x + 1", why="The extra 1 belongs on the left: the neutron that is absorbed. x already counts the neutrons released."),
      o("Mass numbers: 235 − 1 = 140 + 93 + x", why="The neutron is absorbed, so it adds 1 to the left-hand side: 235 + 1 = 236.")],
     "Don't forget the neutron on the left.\n235 + 1 = 140 + 93 + x\n236 = 233 + x\nx = 236 − 233\nx = 3",
     ["nuclear equation", "fission"], carried=[3])
_nw("S53-09", "S53-16")   # same method as S53-09; its line 1 and fix show the neutron's 1 and 0

mcq("S53-27", "P7.8", 2, "In every balanced nuclear equation, the atomic numbers on the two sides add up to the same total. What does this show stays the same?",
    [o("The total electric charge", True),
     o("The total number of protons", why="In beta decay a neutron becomes a proton, so there is one more proton afterwards. The beta particle's −1 keeps the total charge the same."),
     o("The total number of neutrons", why="In beta decay a neutron becomes a proton, so the total number of neutrons falls by one. The atomic numbers track charge."),
     o("The total number of nucleons", why="That is what the mass numbers show. The atomic numbers show charge.")],
    "Mass numbers balance because nucleons are not lost. Atomic numbers balance because charge is not lost: a beta particle counts as −1.",
    ["nuclear equation", "charge"], not_with=["S53-17"])

# ---------------------------------------------------------------------
# P7.7 effect of each emission on the nucleus
# ---------------------------------------------------------------------
cols("S53-28", "P7.7", 2, "A hydrogen-3 nucleus, [[3|1|H]], emits a beta particle. How many protons and neutrons does the new nucleus have? Choose one answer in each column.",
     [("Protons", [o("2", True), o("1", why="A neutron changes into a proton in beta decay, so there is one more proton: 2."),
                   o("0", why="It is a neutron that changes into a proton, not the other way round. One more proton: 2.")]),
      ("Neutrons", [o("1", True), o("2", why="One of the 2 neutrons changes into a proton, so 1 is left."),
                    o("3", why="It is a neutron that changes into a proton, so there is one fewer neutron: 1.")])],
     "In beta decay a neutron changes into a proton. Hydrogen-3 (1 proton, 2 neutrons) becomes a nucleus with 2 protons and 1 neutron: helium-3. The mass number stays 3.",
     ["beta decay", "proton", "neutron"])
_nw("S53-06")   # its options state that a neutron changes into a proton

NALPHA = [(224, 88, "Ra"), (244, 96, "Cm"), (243, 95, "Am"), (234, 92, "U"), (232, 90, "Th"), (220, 86, "Rn")]
numeric("S53-29", "P7.7", 2, "[[{A}|{Z}|{X}]] emits an alpha particle. How many neutrons are in the new nucleus?", "neutrons",
        [{"A": a, "Z": z, "X": x, "answer": a - z - 2} for a, z, x in NALPHA],
        "The new nucleus has mass number {A} − 4 and atomic number {Z} − 2. Neutrons = mass number − atomic number: 2 fewer than the {X} nucleus had.",
        ["alpha decay", "neutron"], wrong_from=["A-Z", "A-Z-4", "A-4", "Z-2", "A-Z+2"])
work("S53-29", "An alpha particle takes 4 off the mass number and 2 off the atomic number. Neutrons = mass number − atomic number.\n"
     "new mass number = {A} − 4\nnew mass number = {xm}\nnew atomic number = {Z} − 2\nnew atomic number = {xz}\nneutrons = {xm} − {xz}\nneutrons = {xA}",
     lambda v: {"xm": v["A"] - 4, "xz": v["Z"] - 2})

multi("S53-30", "P7.7", 1, "Which emissions turn a nucleus into a nucleus of a different element? Choose all that apply.",
      [o("Alpha emission", True), o("Beta emission", True),
       o("Gamma emission", why="Gamma changes neither number, so the nucleus stays the same element (and the same isotope)."),
       o("Neutron emission", why="Only the mass number falls. The number of protons is the same, so it is a different isotope of the same element.")],
      "The element depends on the atomic number. Alpha lowers it by 2 and beta raises it by 1. Gamma and neutron emission leave it unchanged.",
      ["alpha decay", "beta decay", "atomic number"])
_nw("S53-19")   # its options say gamma emission leaves the same element

multi("S53-31", "P7.7", 3, "A nucleus emits radiation several times. The final nucleus has the same atomic number as the starting nucleus, and a mass number 4 less. Which of these could it have emitted? Choose all that apply.",
      [o("One alpha particle and two beta particles", True),
       o("Four neutrons", True),
       o("One alpha particle and one beta particle", why="Atomic number: −2 + 1 = −1, so it would be a different element."),
       o("Two alpha particles and four beta particles", why="The atomic numbers cancel (−4 + 4), but two alphas lower the mass number by 8, not 4."),
       o("One alpha particle and two gamma rays", why="Gamma changes neither number, so the atomic number is still 2 less."),
       o("Four beta particles", why="Beta leaves the mass number the same, and four of them raise the atomic number by 4.")],
      "Alpha: mass number − 4, atomic number − 2. Beta: atomic number + 1. Neutron: mass number − 1. One alpha and two betas, or four neutrons, give mass number − 4 with the atomic number back where it started.",
      ["alpha decay", "beta decay", "neutron"])
