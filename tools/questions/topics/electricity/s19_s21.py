# Electricity stars S19 Parallel circuits and junctions (P2.17, P2.18, P2.7), S20 Heating effect, power and energy
# (P2.3, P2.4, P2.5) and S21 Mains safety (P2.2). Exec'd by tools/questions/build_topic.py with the qlib helpers.
# Original questions; misconceptions from the examiner reports (/tmp/elec/misconceptions.md). Rules: data/questions/README.md.
# Circuits are described in words. UK mains is 230 V. Plug fuses: 3 A, 5 A and 13 A.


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


# =====================================================================
# S19 Parallel circuits and junctions
# =====================================================================

# ---------- P2.17 current at a junction ----------
mcq("S19-01", "P2.17", 1, "Why is the total current flowing into a junction equal to the total current flowing out of it?",
    [o("No charge is lost at the junction.", True),
     o("Some charge is used up in each branch.", why="Charge is never used up. Components transfer energy, but the same charge flows on round the circuit."),
     o("Charge splits equally at the junction.", why="The currents are equal only when the branches have the same total resistance. Either way, the reason is that no charge is lost at the junction."),
     o("Electrons slow down at the junction.", why="Electron speed alone doesn't explain the junction rule. In a steady circuit, charge doesn't build up at the junction, so equal amounts enter and leave each second.")],
    "Current is the rate of flow of charge. Charge is not lost or gained at a junction, so the charge flowing in each second equals the charge flowing out each second.",
    ["junction", "charge", "current"], not_with=["S19-63", "S19-07"])

FB_J = "Current is conserved at a junction: current in = total current out.\n{I} = {I1} + other branch\nOther branch = {I} − {I1}\nOther branch = {ans} A"
numeric("S19-02a", "P2.17", 1, "A current of {I} A flows into a junction and splits between two branches. One branch carries {I1} A. What is the current in the other branch?",
        "A", [{"I": i, "I1": a, "answer": i - a, "ans": g(i - a)} for i, a in [(5, 2), (6, 4), (8, 3), (10, 7)]],
        FB_J, ["junction", "current"], wrong_from=["I+I1", "I/2"], band="whole numbers")
numeric("S19-02b", "P2.17", 2, "A current of {I} A flows into a junction and splits between two branches. One branch carries {I1} A. What is the current in the other branch?",
        "A", [{"I": i, "I1": a, "answer": r6(float(i) - float(a)), "ans": g(float(i) - float(a))} for i, a in [("0.8", "0.3"), ("1.5", "0.6"), ("2.4", "0.9"), ("0.65", "0.25")]],
        FB_J, ["junction", "current"], wrong_from=["I+I1", "I/2"], band="decimals")
numeric("S19-02c", "P2.17", 3, "A current of {I} A flows into a junction and splits between two branches. One branch carries {I1} mA. What is the current in the other branch, in mA?",
        "mA", [{"I": i, "I1": a, "Im": g(float(i) * 1000), "answer": r6(float(i) * 1000 - a), "ans": g(float(i) * 1000 - a)} for i, a in [("0.5", 200), ("1.2", 450), ("0.25", 80), ("2.0", 650)]],
        "Current is conserved at a junction: current in = total current out.\nChange A to mA first: {I} A is {Im} mA.\n{Im} = {I1} + other branch\nOther branch = {Im} − {I1}\nOther branch = {ans} mA", ["junction", "current", "milliamp"], wrong_from=["I*1000+I1", "I1-I", "I*100-I1"], band="mA and A")

numeric("S19-03", "P2.17", 1, "Three lamps are connected in parallel to a battery. The currents in the lamps are {a} A, {b} A and {c} A. What is the current from the battery?",
        "A", [{"a": a, "b": b, "c": c, "answer": r6(float(a) + float(b) + float(c)), "ans": g(float(a) + float(b) + float(c))} for a, b, c in
              [("0.2", "0.3", "0.5"), ("0.15", "0.25", "0.4"), ("1.2", "0.8", "0.5"), ("0.6", "0.6", "0.3"), ("2", "1.5", "0.5"), ("0.35", "0.2", "0.25")]],
        "The branch currents join up again on the way back to the battery, so the battery current is the sum of the branch currents.\nI = {a} + {b} + {c}\nI = {ans} A",
        ["junction", "parallel", "current"], wrong_from=["(a+b+c)/3", "a*b*c"])

numeric("S19-04", "P2.17", 2, "An electric heater has {n} identical heating wires connected in parallel. The current from the mains supply is {I} A. What is the current in each heating wire?",
        "A", [{"n": n, "I": i, "answer": r6(float(i) / n), "ans": g(float(i) / n)} for n, i in [(2, "8"), (4, "10"), (5, "12"), (3, "7.5"), (6, "13.2"), (4, "9")]],
        "The supply current splits at the junctions. Identical branches carry equal currents, and together they add up to the supply current.\nI = {I} ÷ {n}\nI = {ans} A",
        ["junction", "parallel", "current"], wrong_from=["I*n", "I"])

twotier("S19-05", "P2.17", 2, "Two lamps are connected in parallel to a battery. Ammeter P is in the wire leaving the battery, before the junction. Ammeter Q is in the wire returning to the battery, after the branches join again.",
        "How does the reading on Q compare with the reading on P?",
        [o("The same", True), o("Smaller", why="The lamps transfer energy, not charge. All the charge that leaves the battery comes back to it."),
         o("Bigger", why="The branch currents join to make the returning current, but together they only add back up to the current that left.")],
        "Why?",
        [o("All the charge that leaves the battery comes back to it along the wire.", True, sup="The same"),
         o("Each of the lamps uses up some of the charge flowing round the circuit.", why="Current is not used up. The lamps transfer energy; the charge carries on round.", sup="Smaller"),
         o("The charge slows down in the circuit after giving energy to the lamps.", why="The current is the charge passing each second, and that is the same all the way round the main wire.", sup="Smaller"),
         o("The current from both branches adds on to the current from the battery.", why="The branch currents were split from the battery current. Joining them just gives back the same current.", sup="Bigger")],
        "Charge is conserved: the current splits at one junction and joins again at the next, so the current back to the battery equals the current that left it.",
        ["junction", "charge", "current"], not_with=["S19-07"])

multi("S19-06", "P2.17", 2, "A current flows into a junction and splits into two branches in parallel. Which statements are true? Choose all that apply.",
      [o("The branch currents add up to the current flowing in.", True),
       o("The branch with less resistance carries more current.", True),
       o("Some of the current is lost at the junction.", why="No charge is lost at a junction, so no current is lost."),
       o("All of the current goes through the branch with less resistance.", why="Both branches have the same voltage across them, so each carries a current. The branch with less resistance just carries more of it."),
       o("Each branch carries the full current flowing in.", why="That would mean charge was being made at the junction. The current splits, so the branch currents add up to the current in."),
       o("The two branch currents are always equal.", why="They are equal only if the branches have the same resistance. Otherwise more current goes through the branch with less resistance.")],
      "Current in = total current out. The split depends on the branches (more current through the one with less resistance), but the total never changes.",
      ["junction", "current"])

typed("S19-07", "P2.17", 1, "What is the name for a point in a circuit where the current splits into branches or the branches join again?", "One word",
      ["junction", "junctions", "a junction", "junction point", "node", "branch point"],
      ["branch", "parallel", "terminal", "switch", "connection"],
      ["Junction", "a junction", "juncton", "junktion", "node"], ["branch", "series", "terminal", "cell", "resistor"],
      "A junction is where current splits or joins. The current flowing in equals the current flowing out.", ["junction"],
      rw={"branch": "A branch is one of the paths. The point where they split or join is a junction.",
          "parallel": "Parallel describes how components are arranged. The point where the current splits is a junction.",
          "connection": "Too vague: every wire end is a connection. The point where the current splits is a junction."}, not_with=["S19-01", "S19-02", "S19-06", "S19-01", "S19-63", "S19-05"])

spot("S19-08", "P2.17", 2, "Two lamps, P and Q, are connected in parallel to a battery. A student works out the current in lamp Q.",
     ["Current from the battery = 1.2 A", "Current in lamp P = 0.5 A", "Current in lamp Q = 1.2 + 0.5", "= 1.7 A"], 2,
     [o("Current in lamp Q = 1.2 − 0.5", True),
      o("Current in lamp Q = 1.2 ÷ 2", why="Halving only works if the lamps carry equal currents. Lamp P carries 0.5 A, so Q carries the rest: 1.2 − 0.5."),
      o("Current in lamp Q = 0.5 − 1.2", why="That gives a negative current. The branch currents add up to the battery current, so Q = 1.2 − 0.5."),
      o("Current in lamp Q = 1.2 × 0.5", why="Multiplying the currents means nothing here. The branch currents add up to the battery current, so Q = 1.2 − 0.5.")],
     "The branch currents add up to the battery current, so Q carries 1.2 − 0.5 = 0.7 A. A branch can never carry more than the battery supplies.",
     ["junction", "current"], carried=[3])

numeric("S19-09", "P2.17", 3, "A {V} V battery is connected across two resistors in parallel: one of {R1} Ω and one of {R2} Ω. What is the current from the battery?",
        "A", [{"V": v, "R1": a, "R2": b, "answer": r6(v / a + v / b), "Ia": g(v / a), "Ib": g(v / b), "ans": g(v / a + v / b)} for v, a, b in [(6, 3, 6), (12, 4, 6), (9, 3, 9), (230, 115, 46), (12, 24, 8), (6, 12, 4)]],
        "Each resistor has the full battery voltage across it.\nCurrent in the {R1} Ω resistor:\nV = I × R\n{V} = I × {R1}\nI = {V} ÷ {R1}\nI = {Ia} A\nCurrent in the {R2} Ω resistor:\nV = I × R\n{V} = I × {R2}\nI = {V} ÷ {R2}\nI = {Ib} A\nThe battery current is the sum of the two branch currents.\nI = {Ia} + {Ib}\nI = {ans} A",
        ["parallel", "junction", "current"], wrong_from=["V/(R1+R2)", "V/R1", "V/R2", "V/2/R1+V/2/R2"])

# ---------- P2.18 voltage in parallel ----------
mcq("S19-10", "P2.18", 1, "A {V} V battery is connected across two resistors in parallel: one of {R1} Ω and one of {R2} Ω. What is the voltage across the {R2} Ω resistor?",
    [o("{V} V", True), o("{s} V", why="That shares the battery voltage in the ratio of the resistances, which happens in series. In parallel each resistor has the full battery voltage."),
     o("{h} V", why="That shares the battery voltage equally, which happens to identical components in series. In parallel each resistor has the full battery voltage."),
     o("{R2} V", why="{R2} Ω is the resistance, not the voltage. Each resistor is connected straight across the battery, so it has the battery voltage.")],
    "Components in parallel have the same voltage across them. Each resistor is connected straight across the battery, so each has the battery voltage, whatever its resistance.",
    ["parallel", "voltage"], not_with=["S19-16"],
    variants=[{"V": 6, "R1": 4, "R2": 8, "s": 4, "h": 3}, {"V": 12, "R1": 10, "R2": 30, "s": 9, "h": 6},
              {"V": 9, "R1": 12, "R2": 6, "s": 3, "h": "4.5"}, {"V": 10, "R1": 20, "R2": 30, "s": 6, "h": 5}])

FB_PV = "Each branch has the full battery voltage across it, so the other branch makes no difference.\nV = I × R\n{V} = I × {R2}\nI = {V} ÷ {R2}\nI = {ans} A"
numeric("S19-11a", "P2.18", 1, "A {V} V battery is connected across two resistors in parallel: one of {R1} Ω and one of {R2} Ω. What is the current in the {R2} Ω resistor?",
        "A", [{"V": v, "R1": a, "R2": b, "answer": r6(v / b), "ans": g(v / b)} for v, a, b in [(12, 6, 4), (6, 2, 3), (24, 8, 12), (10, 5, 2)]],
        FB_PV, ["parallel", "voltage"], wrong_from=["V/(R1+R2)", "V/2/R2", "V/R1"], band="whole numbers")
numeric("S19-11b", "P2.18", 2, "A {V} V battery is connected across two resistors in parallel: one of {R1} Ω and one of {R2} Ω. What is the current in the {R2} Ω resistor?",
        "A", [{"V": v, "R1": a, "R2": b, "answer": r6(float(v) / b), "ans": g(float(v) / b)} for v, a, b in [(9, 6, 20), ("4.5", 10, 15), (12, 30, 8), ("1.5", 4, 5)]],
        FB_PV, ["parallel", "voltage"], wrong_from=["V/(R1+R2)", "V/2/R2", "V/R1"], band="decimals")
numeric("S19-11c", "P2.18", 3, "A {V} V battery is connected across two resistors in parallel: one of {R1} kΩ and one of {R2} kΩ. What is the current in the {R2} kΩ resistor, in mA?",
        "mA", [{"V": v, "R1": a, "R2": b, "answer": r6(v / float(b)), "Ro": g(float(b) * 1000), "Ia": g(v / float(b) / 1000), "ans": g(v / float(b))}
               for v, a, b in [(6, 2, "1.5"), (9, "4.5", 3), (12, "2.4", 6), (5, 1, "2.5")]],
        "Each branch has the full battery voltage across it, so the other branch makes no difference.\nChange kΩ to Ω first: {R2} kΩ is {Ro} Ω.\nV = I × R\n{V} = I × {Ro}\nI = {V} ÷ {Ro}\nI = {Ia} A\nThere are 1000 mA in 1 A.\nI = {Ia} × 1000\nI = {ans} mA", ["parallel", "voltage", "milliamp"],
        wrong_from=["V/(R2*1000)", "V/(R1+R2)", "V/2/R2"], band="kΩ and mA")

twotier("S19-12", "P2.18", 2, "Two identical lamps are connected in parallel to a battery. One lamp is unscrewed, so its branch is broken. The battery voltage stays the same.",
        "What happens to the brightness of the other lamp?",
        [o("It stays the same", True), o("It gets brighter", why="It already had the full battery voltage across it, so nothing changes for it."),
         o("It gets dimmer", why="Its branch is still connected straight across the battery, so its voltage and current don't change.")],
        "Why?",
        [o("It still has the full battery voltage across it.", True, sup="It stays the same"),
         o("The current from the broken branch now adds to its own current.", why="The broken branch carries no current, so nothing is added. The working lamp's voltage and current are unchanged.", sup="It gets brighter"),
         o("It no longer has to share the battery voltage with the other lamp.", why="Parallel lamps never share the voltage: each always had the full battery voltage.", sup="It gets brighter"),
         o("The broken branch adds resistance, so less battery current reaches it.", why="The broken branch is a separate path. The working lamp's own branch, and its voltage, are unchanged.", sup="It gets dimmer")],
        "In parallel each branch has the full battery voltage, whatever happens in the other branches. The working lamp's current and brightness don't change; only the battery current falls.",
        ["parallel", "voltage"], not_with=["S19-15"])

mcq("S19-13", "P2.18", 2, "Why is a voltmeter connected in parallel with the component it is measuring?",
    [o("So it has the same voltage across it as the component.", True),
     o("So it has the same current through it as the component.", why="That is why an ammeter goes in series. Components in parallel have the same voltage, which is what a voltmeter measures."),
     o("So it has half the voltage across it that the component has.", why="Parallel components don't share the voltage: they each have the same voltage, so the voltmeter reads the component's voltage."),
     o("So it has half the current through it that the component has.", why="A voltmeter takes almost no current. It goes in parallel because parallel components have the same voltage.")],
    "Components in parallel have the same voltage across them, so a voltmeter connected across a component reads that component's voltage.",
    ["voltmeter", "parallel", "voltage"])

cols("S19-14", "P2.18", 2, "Lamps X and Y are connected in parallel to a 12 V supply. Lamp X has a higher resistance than lamp Y. Choose one answer in each column.",
     [("Voltage across X, compared with Y", [o("The same", True), o("Bigger", why="In parallel the voltages are the same, whatever the resistances."),
                                             o("Smaller", why="In parallel the voltages are the same, whatever the resistances.")]),
      ("Current through X, compared with Y", [o("Smaller", True), o("Bigger", why="With the same voltage, the higher resistance lets less current through."),
                                              o("The same", why="Same voltage, but X has more resistance, so less current flows through X.")])],
     "Parallel components have the same voltage (12 V here). With the same voltage, the lamp with the higher resistance has the smaller current.",
     ["parallel", "voltage", "resistance"])

cols("S19-15", "P2.18", 3, "A lamp is connected to a battery. A second, identical lamp is then connected in parallel with the first. The battery voltage stays the same. Choose one answer in each column.",
     [("Brightness of the first lamp", [o("Stays the same", True), o("Gets dimmer", why="Its voltage is still the full battery voltage, so its current and brightness don't change."),
                                        o("Gets brighter", why="Nothing about its own branch has changed: same voltage, same current.")]),
      ("Current from the battery", [o("Doubles", True), o("Halves", why="Adding a branch gives the charge another path. The new branch adds its own current to the total."),
                                    o("Stays the same", why="The new lamp carries its own current, and the battery current is the sum of the branch currents.")])],
     "Each lamp has the full battery voltage, so the first lamp is unchanged. The battery current is the sum of the branch currents, so it doubles. Adding a branch in parallel lowers the total resistance.",
     ["parallel", "voltage", "junction"], not_with=["S19-12"])

spot("S19-16", "P2.18", 2, "A 6 V battery is connected across a 4 Ω resistor and a 12 Ω resistor in parallel. A student works out the current in the 12 Ω resistor.",
     ["Voltage across the 12 Ω resistor = 3 V", "V = I × R", "3 = I × 12", "I = 3 ÷ 12", "I = 0.25 A"], 0,
     [o("Voltage across the 12 Ω resistor = 6 V", True),
      o("Voltage across the 12 Ω resistor = 4.5 V", why="That shares the 6 V in the ratio of the resistances, which is what happens in series. In parallel each resistor has the full 6 V."),
      o("Voltage across the 12 Ω resistor = 1.5 V", why="That is the 4 Ω resistor's share in a series circuit. In parallel each resistor has the full 6 V."),
      o("Voltage across the 12 Ω resistor = 12 V", why="12 is the resistance, not the voltage. Each parallel branch has the battery voltage, 6 V.")],
     "In parallel the battery voltage is not shared: each resistor has 6 V across it.\nV = I × R\n6 = I × 12\nI = 6 ÷ 12\nI = 0.5 A",
     ["parallel", "voltage"], carried=[2, 3, 4])

typed("S19-17", "P2.18", 1, "Two components are connected in parallel. How do the voltages across them compare?", "A few words",
      ["same", "the same", "they are the same", "they are equal", "equal", "same voltage", "the same voltage", "equal voltages", "they have the same voltage",
       "the voltages are the same", "the voltages are equal", "same as each other", "they are the same as each other", "identical", "theyre the same", "theyre equal",
       "both the same", "they are both the same", "same voltage across each", "the same voltage across each",
       "equal to each other", "they are both the same voltage", "the voltage is the same across both", "same as the supply voltage", "equal to the supply voltage",
       "equal to the battery voltage", "both equal to the supply voltage", "both have the full voltage", "both have full voltage", "same as the battery",
       "they both have the supply voltage", "same as the battery voltage", "both equal", "same as the supply",
       "same voltage but the currents can be different", "equal even if the resistances differ", "the same regardless of resistance",
       "same voltage even with different resistances", "equal but the currents may differ"],
      ["shared", "they share it", "split", "different", "they add up", "half each", "they add up to the supply", "they share the voltage", "the bigger resistor has more",
       "same current", "they have the same current"],
      ["They are the same", "the same", "equal", "they're equal", "same voltage", "the voltages are equal", "the sme", "equal to each other",
       "they are both the same voltage", "the voltage is the same across both", "same as the supply voltage", "both equal to the supply voltage",
       "equal to the battery voltage", "both have full voltage", "both have the full voltage", "same as the battery",
       "they are identical", "both are equal", "they have equal voltage", "they're both the same", "it's the same", "the voltage is equal",
       "same in both", "the same for both", "they are equal to each other", "same as the supply", "the voltages are identical", "both have the same voltage",
       "same voltage but the currents can be different", "equal even if the resistances differ", "the same regardless of resistance",
       "same voltage even with different resistances", "equal but the currents may differ",
       "both have the battery voltage", "each has the full supply voltage", "both get the full voltage"],
      ["shared", "different", "they add up", "half each", "split equally", "they share the voltage", "the bigger resistor has more",
       "not the same", "they are not equal", "they aren't the same", "same current", "the current is the same in both", "they're different",
       "same if the resistances are equal", "same if resistances are equal", "the same if the resistances are equal", "the battery voltage is split between them", "each has half the supply voltage", "equal only if the resistors are the same", "same unless the resistances differ",
       "same resistance", "same power", "both get a quarter of the supply voltage", "same voltage, different currents"],
      "Components in parallel always have the same voltage across them. In series the voltage is shared; in parallel it isn't.", ["parallel", "voltage"],
      rw={"shared": "That's series. In parallel each component has the same voltage.", "split": "That's series. In parallel each component has the same voltage.",
          "they add up": "Voltages add up round a series loop. In parallel they are the same.", "half each": "That's two identical components in series. In parallel the voltages are the same.",
          "they share it": "That's series. In parallel each component has the same voltage.", "they add up to the supply": "That's series. In parallel each one equals the others.",
          "different": "In parallel the voltages are always the same, even if the resistances differ.",
          "they share the voltage": "That's series. In parallel each component has the same voltage.",
          "the bigger resistor has more": "That's series. In parallel the voltages are the same, whatever the resistances.",
          "same current": "The question asks about voltage. In parallel the voltages are the same; the currents depend on the resistances.",
          "they have the same current": "The question asks about voltage. In parallel the voltages are the same; the currents depend on the resistances."},
      accept_if=[["same"], ["equal"], ["identical"], ["full"], ["both", "supply"], ["both", "battery"], ["each", "supply"], ["each", "battery"]],
      reject_words=["not", "arent", "isnt", "dont", "never", "different", "differ", "shared", "share", "split", "half", "add", "current", "more", "less", "bigger", "smaller",
                    "if", "only", "unless", "depends", "depend", "resistance", "resistances", "power", "quarter", "third"],
      not_with=['S19-10', 'S19-12', 'S19-13', 'S19-14', 'S19-16', 'S19-62'], model="They are the same")

# ---------- P2.7 series or parallel for an application ----------
multi("S19-20", "P2.7", 1, "Why are the lamps in a house connected in parallel? Choose all that apply.",
      [o("Each lamp can be switched on and off on its own.", True),
       o("If one lamp breaks, the others stay on.", True),
       o("Each lamp gets the full mains voltage.", True),
       o("The total resistance rises each time another lamp is added.", why="Adding another parallel branch reduces the total resistance."),
       o("The current from the supply is smaller.", why="Each branch adds its own current, so the supply current is bigger, not smaller."),
       o("Each lamp takes the same current as the others.", why="Each lamp's current depends on its resistance. Lamps with different resistances take different currents.")],
      "Each lamp gets the full mains voltage, can have its own switch and keeps working if another lamp breaks.",
      ["parallel", "series", "voltage"], not_with=["S19-22", "S19-24", "S19-26", "S19-64"])

twotier("S19-21", "P2.7", 2, "Twenty identical filament lamps are connected in series to a supply. The filament of one lamp breaks.",
        "What happens to the other lamps?",
        [o("They all go out", True), o("They stay on, a little brighter", why="The broken lamp makes a gap in the only path, so no current flows anywhere in the loop."),
         o("They stay on, just as bright", why="In series there is only one path. A break anywhere stops the current everywhere.")],
        "Why?",
        [o("The break stops the current in the whole loop.", True, sup="They all go out"),
         o("The other lamps now share the voltage that the broken lamp had.", why="With a gap in the loop there is no current, so none of the lamps light.", sup="They stay on, a little brighter"),
         o("Each lamp has its own path back to the supply.", why="That describes parallel. In series there is one path through every lamp.", sup="They stay on, just as bright"),
         o("The current flows round the broken lamp instead.", why="In series there is no other path. The gap stops the current.", sup="They stay on, just as bright")],
        "Series components are on one path, so one break stops the current in all of them. That is why house lighting is wired in parallel.",
        ["series", "parallel"])

mcq("S19-22", "P2.7", 2, "Which is an advantage of connecting a set of lamps in series rather than in parallel?",
    [o("Low-voltage lamps can run from a higher-voltage supply.", True),
     o("The lamps each get the full supply voltage.", why="That is an advantage of parallel. In series the supply voltage is shared between the lamps."),
     o("The lamps stay lit if one of them breaks.", why="That is an advantage of parallel. In series one break stops the current in every lamp."),
     o("The lamps each take a bigger current than in parallel.", why="In series the total resistance is bigger, so each lamp takes a smaller current than it would in parallel.")],
    "In series the lamps share the supply voltage, so several low-voltage lamps can work from a higher-voltage supply. A single main switch can control lamps in either arrangement. Parallel: each lamp gets the full voltage, can be switched on its own, and keeps working if another fails.",
    ["series", "parallel"], not_with=["S19-20", "S19-26"])

cols("S19-23", "P2.7", 2, "Should each pair be connected in series or in parallel? Choose one answer in each column.",
     [("Two lamps in different rooms", [o("Parallel", True), o("Series", why="Lamps in a house need the full mains voltage and their own switches, so they are in parallel.")]),
      ("A light switch and its lamp", [o("Series", True), o("Parallel", why="A closed switch across the lamp gives a very low-resistance path and can cause a dangerous short circuit. Connect the switch in series so that opening it breaks the lamp's circuit.")]),
      ("A fuse and the appliance it protects", [o("Series", True), o("Parallel", why="All the appliance's current must pass through the fuse, so that melting it cuts the current off. That means series.")])],
     "Things that must each work on their own go in parallel. Anything that controls or protects a component (a switch, a fuse) goes in series with it, so it can break that component's path.",
     ["series", "parallel", "switch", "fuse"])

spot("S19-24", "P2.7", 2, "A student explains how the lamps in a house are wired.",
     ["The lamps in a house are connected in parallel.", "Each lamp is on its own branch across the supply.", "So the mains voltage is shared between the lamps.", "If one lamp breaks, the others stay on."], 2,
     [o("So each lamp gets the full mains voltage.", True),
      o("So each lamp gets half of the mains current.", why="The current in each lamp depends on that lamp. What each branch has in common is the full mains voltage."),
      o("So each lamp gets half of the mains voltage.", why="Sharing the voltage happens in series. Each parallel branch gets the full mains voltage."),
      o("So each lamp gets the full mains current.", why="Each lamp's current depends on the lamp itself, and together they add up to the supply current. What each branch gets is the full mains voltage.")],
     "Parallel branches are each connected across the supply, so each lamp gets the full mains voltage (230 V). The voltage is only shared in series.",
     ["parallel", "voltage"], not_with=["S19-20", "S19-64"])

cols("S19-25", "P2.7", 3, "A heater has a warning lamp that is on only when the heater is on. If the lamp breaks, the heater must still work. One switch controls both. How should they be wired? Choose one answer in each column.",
     [("Lamp connected to the heater", [o("In parallel", True),
                                        o("In series", why="In series a broken lamp would stop the heater too, and the two would share the voltage.")]),
      ("Where the switch goes", [o("Next to the supply, before the circuit splits", True),
                                 o("In the heater's branch, after the circuit splits", why="Then the lamp would stay on when the heater is switched off."),
                                 o("In the lamp's branch, after the circuit splits", why="Then switching off would only turn off the lamp, not the heater.")])],
    "Parallel means a broken lamp doesn't stop the heater, and both get the full voltage. A switch next to the supply, before the circuit splits, turns both on and off together.",
    ["parallel", "series", "switch"])

mcq("S19-26", "P2.7", 3, "A string of 40 identical filament lamps, each made to work at about 6 V, is connected in series to the 230 V mains. Why are they connected in series?",
    [o("Each lamp gets only a small share of the mains voltage.", True),
     o("Each lamp takes a bigger current than in parallel.", why="In series the resistances add, so each lamp takes a smaller current than it would in parallel."),
     o("The others stay lit when one of the lamps breaks.", why="In series one broken lamp stops the current in all of them. That is a disadvantage."),
     o("Connecting the lamps lowers the socket voltage to 6 V.", why="The mains is still 230 V. Connecting lamps doesn't change the supply; the 230 V is shared between the 40 lamps.")],
    "In series the supply voltage is shared: 40 lamps share 230 V, about 6 V each. In parallel each would get 230 V and burn out.",
    ["series", "voltage"], not_with=["S19-20", "S19-22"])


# =====================================================================
# S20 Heating effect, power and energy
# =====================================================================

# ---------- P2.3 heating effect ----------
mcq("S20-01", "P2.3", 2, "Why does a wire get hotter when there is a current in it?",
    [o("Electrons collide with the ions, so the ions vibrate more.", True),
     o("Electrons collide with the ions, so the electrons speed up.", why="The electrons lose energy in these collisions; they don't gain it. They pass energy to the ions, so the ions vibrate more."),
     o("Electrons collide with each other, so they move faster and heat up.", why="The electrons collide with the metal ions, not mainly with each other. They transfer energy to the ions, so the ions vibrate more."),
     o("Electrons are used up in the wire, so their heat is given out.", why="Electrons are not used up: the current is the same all round. They transfer energy when they collide with ions.")],
    "A wire has resistance. As electrons flow they collide with the metal ions and transfer energy to them, so the ions vibrate more and the temperature rises.",
    ["resistance", "electron", "ion", "temperature"], not_with=["S20-04", "S20-05", "S20-63", "S20-02"])

typed("S20-02", "P2.3", 1, "In a metal wire carrying a current, the free electrons collide with particles that then vibrate more, so the wire heats up. What are these particles?", "One or two words",
      ["ions", "ion", "metal ions", "positive ions", "lattice ions", "ions in the lattice", "atoms", "metal atoms", "positive metal ions", "the ions", "metal ion", "atom", "cations", "positive metal ions in the lattice"],
      ["electrons", "protons", "neutrons", "molecules", "particles", "nuclei", "irons", "iron", "lattice", "metal lattice", "the lattice"],
      ["ions", "metal ions", "positive ions", "lattice ions", "atoms", "the metal atoms", "cations", "positive metal ions in the lattice",
       "ions in the metal", "positively charged ions", "fixed ions", "vibrating ions", "the copper ions", "metal atoms in the lattice"],
      ["electrons", "protons", "molecules", "neutrons", "air", "irons", "iron", "free electrons", "electrons and protons", "nuclei", "lattice", "metal lattice", "negative ions", "negatively charged ions", "neutral ions", "free ions"],
      "The moving electrons transfer energy to the positive metal ions in the lattice. The ions vibrate more and the temperature rises.", ["ion", "electron", "resistance"],
      rw={"electrons": "The electrons are what flow. Name the particles they collide with: the metal ions.",
          "protons": "The electrons collide with whole ions (or atoms), not with protons on their own.",
          "neutrons": "The electrons collide with whole ions (or atoms), not with neutrons on their own.",
          "molecules": "A metal is made of ions (atoms) in a lattice, not molecules.",
          "particles": "Which particles? Name them: the positive metal ions.",
          "nuclei": "Say ions (or atoms): the whole ion vibrates more.",
          "irons": "Irons are appliances. The particles are ions: atoms that have lost electrons.",
          "iron": "Iron is one metal. Name the particles in any metal wire: ions (or atoms).",
          "lattice": "A lattice is how the particles are arranged. Which particles make it up? The metal ions.",
          "metal lattice": "A lattice is how the particles are arranged. Which particles make it up? The metal ions.",
          "the lattice": "A lattice is how the particles are arranged. Which particles make it up? The metal ions."},
      accept_if=[["ion"], ["atom"], ["cation"]], reject_words=["not", "electron", "electrons", "proton", "protons", "neutron", "neutrons", "anion", "anions", "nucleus", "nuclei", "negative", "negatively", "neutral", "free", "mobile"],
      not_with=["S20-01", "S20-04", "S20-05", "S20-63", "S20-01", "S20-04", "S20-05", "S20-63"])

multi("S20-03", "P2.3", 1, "Which of these appliances use the heating effect of a current to do their main job? Choose all that apply.",
      [o("Kettle", True), o("Toaster", True), o("Electric iron", True),
       o("Electric fan", why="A fan uses a motor to move air. Any heating in it is wasted energy."),
       o("Vacuum cleaner", why="A vacuum cleaner uses a motor. Any heating in it is wasted energy."),
       o("Mobile phone", why="A phone uses current for its display and electronics. The heating is wasted energy.")],
      "Kettles, toasters, irons and electric heaters use the heating effect on purpose: a current in a resistor (the element) raises its temperature.",
      ["heating effect", "resistance"])

twotier("S20-04", "P2.3", 2, "A cold toaster is switched on and its heating element warms up.",
        "What happens to the vibration of the ions in the element?",
        [o("They vibrate more", True), o("They vibrate the same as before", why="As the element warms up, energy is transferred to the ions and they vibrate more."),
         o("They vibrate less", why="The electrons give energy to the ions, so the ions vibrate more, not less.")],
        "Why?",
        [o("Electrons transfer energy to the ions they collide with.", True, sup="They vibrate more"),
         o("The current is used up as it flows through the element.", why="Current is not used up. Electrons transfer energy when they collide with the ions.", sup="They vibrate more"),
         o("The element's resistance stops the current from flowing.", why="Resistance reduces the current, but a current still flows, and that is what heats the element.", sup="They vibrate the same as before"),
         o("The flowing electrons push the ions into fixed places.", why="Electrons don't fix the ions in place. They collide with the ions and give them energy, so the ions vibrate more.", sup="They vibrate less")],
        "The element has resistance. Electrons collide with its ions and transfer energy to them, so the ions vibrate more and the temperature rises.",
        ["resistance", "electron", "ion"], not_with=["S20-01", "S20-05", "S20-02", "S20-63"])

spot("S20-05", "P2.3", 2, "A student explains why the heating element of a kettle gets hot.",
     ["A current flows through the element.", "Electrons collide with the ions in the element.", "This makes the electrons vibrate more.", "So the temperature of the element rises."], 2,
     [o("This makes the ions vibrate more.", True),
      o("This makes the electrons stop moving.", why="The electrons keep flowing. They pass some energy to the ions, which vibrate more."),
      o("This makes the ions move steadily along the wire.", why="The ions vibrate about fixed positions in the lattice."),
      o("This transfers energy from the ions to the electrons.", why="During heating, the moving electrons transfer energy to the ions.")],
     "Electrons collide with the metal ions and transfer energy to them. The ions vibrate more, so the temperature rises.",
     ["electron", "ion", "temperature"], not_with=["S20-01", "S20-02", "S20-04", "S20-63"])

mcq("S20-06", "P2.3", 3, "A fuse is a short, thin wire. Why does it melt when the current through it becomes too high?",
    [o("Energy is transferred to it faster, so it gets hotter.", True),
     o("More electrons are used up in the wire, so it wears away.", why="Electrons are not used up. A bigger current transfers energy to the wire faster, so it heats up until it melts."),
     o("The resistance of the wire falls to zero, so it breaks.", why="The wire still has resistance; that is why it heats up. A bigger current transfers energy faster."),
     o("The current increases because the fuse wire starts to melt.", why="The too-big current heats the wire before it melts. Melting breaks the circuit and stops the current.")],
    "A fuse uses the heating effect: a bigger current transfers energy to the thin wire faster. If the current is too high, the wire gets hot enough to melt and break the circuit.",
    ["fuse", "heating effect"])

mcq("S20-07", "P2.3", 2, "An electric heater and an electric fan are both plugged into the mains. In which is the heating effect of the current useful?",
    [o("Useful in the heater, wasted in the fan", True),
     o("Wasted in the heater, useful in the fan", why="The heater's job is to warm the room, so heating is useful there. The fan's job is to move air."),
     o("Useful in both the heater and the fan", why="A fan's job is to move air with its motor. Heating in the fan is wasted energy."),
     o("Wasted in both the heater and the fan", why="Warming the room is the heater's whole job, so its heating is useful.")],
    "A current in a resistance transfers energy electrically to its thermal store. Its temperature rises if it gains energy faster than it passes energy to its surroundings. Heating is useful in heaters, kettles and toasters, and usually wasted in motors, chargers and cables.",
    ["heating effect", "resistance"])

# ---------- P2.4 power = current × voltage, and fuses ----------
numeric("S20-10a", "P2.4", 1, "A {dev} takes a current of {I} A from a {V} V supply. What is its power?",
        "W", [{"dev": d, "I": i, "V": v, "answer": i * v, "ans": g(i * v, 6)} for d, i, v in
              [("car headlamp", 5, 12), ("fan heater", 8, 230), ("kettle", 10, 230), ("laptop", 3, 19), ("food mixer", 2, 230)]],
        "P = I × V\nP = {I} × {V}\nP = {ans} W", ["power", "current", "voltage"], wrong_from=["V/I", "I/V", "I+V"], band="whole numbers")
numeric("S20-10b", "P2.4", 2, "A {P} W {dev} is connected to the {V} V mains. What current does it take?",
        "A", [{"P": p, "dev": d, "V": v, "Pn": p, "Vn": v, "answer": r6(p / v), "ans": g(p / v, 2)} for p, d, v in
              [(2300, "kettle", 230), (460, "food mixer", 230), (1150, "toaster", 230), (115, "television", 230), (60, "lamp", 230)]],
        "P = I × V\n{P} = I × {V}\nI = {Pn} ÷ {Vn}\nI = {ans} A", ["power", "current", "voltage"], wrong_from=["P*V", "V/P"], band="rearranging")
numeric("S20-10c", "P2.4", 3, "A {kW} kW {dev} is connected to the 230 V mains. What current does it take?",
        "A", [{"kW": k, "dev": d, "Pw": g(float(k) * 1000), "answer": r6(float(k) * 1000 / 230), "ans": g(float(k) * 1000 / 230, 2)} for k, d in
              [("2.2", "kettle"), ("2.0", "fan heater"), ("1.5", "hairdryer"), ("0.9", "vacuum cleaner"), ("9.0", "electric shower")]],
        "Change kW to W first.\nP = {kW} × 1000\nP = {Pw} W\nP = I × V\n{Pw} = I × 230\nI = {Pw} ÷ 230\nI = {ans} A", ["power", "current", "kilowatt"],
        wrong_from=["kW/230", "kW*230", "230/kW"], band="kW", not_with=["S20-12", "S20-15", "S20-61"])

numeric("S20-11", "P2.4", 3, "A small lamp takes a current of {mA} mA and has a power of {P} W. What is the voltage across it?",
        "V", [{"mA": m, "P": p, "Ia": g(m / 1000), "answer": r6(float(p) / (m / 1000)), "ans": g(float(p) / (m / 1000))} for m, p in
              [(20, "0.06"), (250, "1.5"), (200, "2.4"), (300, "1.35"), (500, "1.2"), (150, "0.45")]],
        "Change mA to A first.\nI = {mA} ÷ 1000\nI = {Ia} A\nP = I × V\n{P} = {Ia} × V\nV = {P} ÷ {Ia}\nV = {ans} V", ["power", "voltage", "milliamp"],
        wrong_from=["P/mA", "P*mA", "mA/P", "P*mA/1000"])

FUSES = "Fuses of 3 A, 5 A and 13 A are available."
mcq("S20-12a", "P2.4", 2, "A {P} W {dev} works on the 230 V mains. " + FUSES + " Which fuse should be fitted in its plug?",
    [o("The 3 A fuse", True), o("The 5 A fuse", why="The normal current is under 3 A. A 5 A fuse might not melt quickly in a fault, so use the smallest rating above the normal current."),
     o("The 13 A fuse", why="A 13 A fuse would let a dangerous fault current flow without melting. Use the smallest rating above the normal current.")],
    "Work out the normal current from P = I × V with a voltage of 230 V, then choose the smallest fuse rating above it. Here the normal current is less than 3 A.",
    ["fuse", "power", "current"], band="current under 3 A",
    variants=[{"P": 60, "dev": "lamp"}, {"P": 150, "dev": "television"}, {"P": 400, "dev": "fridge"}, {"P": 500, "dev": "games console"}])
mcq("S20-12b", "P2.4", 2, "A {P} {dev} works on the 230 V mains. " + FUSES + " Which fuse should be fitted in its plug?",
    [o("The 5 A fuse", True), o("The 3 A fuse", why="This fuse is rated below the normal current. Choose the smallest available rating above the normal current."),
     o("The 13 A fuse", why="13 A is far above the normal current, so a fault current might not melt it. Use the smallest rating above the normal current.")],
    "Work out the normal current from P = I × V with a voltage of 230 V and the power in W, then choose the smallest fuse rating a little above it. Here the normal current is between 3 A and 5 A.",
    ["fuse", "power", "current"], band="current between 3 A and 5 A",
    variants=[{"P": "750 W", "dev": "bread maker"}, {"P": "1.0 kW", "dev": "toaster"}, {"P": "0.9 kW", "dev": "steam iron"}, {"P": "950 W", "dev": "coffee machine"}])
mcq("S20-12c", "P2.4", 3, "A {P} {dev} works on the 230 V mains. " + FUSES + " Which fuse should be fitted in its plug?",
    [o("The 13 A fuse", True), o("The 5 A fuse", why="Work out the current: it is more than 5 A, so a 5 A fuse would melt in normal use."),
     o("The 3 A fuse", why="The normal current is far more than 3 A, so this fuse would melt as soon as it was switched on.")],
    "Work out the normal current from P = I × V with a voltage of 230 V and the power in W, then choose the smallest fuse rating a little above it. Here the normal current is between 5 A and 13 A.",
    ["fuse", "power", "current"], band="current between 5 A and 13 A", not_with=["S20-10"],
    variants=[{"P": "2.8 kW", "dev": "kettle"}, {"P": "1.2 kW", "dev": "hair dryer"}, {"P": "2000 W", "dev": "fan heater"}, {"P": "1.6 kW", "dev": "vacuum cleaner"}])

twotier("S20-13", "P2.4", 3, "Lamps X, Y and Z are connected in parallel to a 12 V battery. The currents are: X 0.2 A, Y 0.5 A, Z 0.3 A.",
        "Which lamp has the greatest power?",
        [o("Y", True), o("X", why="X has the smallest current. With the same voltage, it has the smallest power."),
         o("Z", why="Z's current is between the other two, so its power is too."),
         o("All the same", why="They have the same voltage but different currents, so their powers are different.")],
        "Why?",
        [o("It has the biggest current, and all three have the same voltage.", True, sup="Y"),
         o("It has the smallest current, so it must have the most voltage.", why="In parallel all three lamps have the same 12 V. Power = current × voltage, so the smallest current gives the least power.", sup="X"),
         o("Lamps in parallel share the voltage, so they share the power equally.", why="Parallel lamps have the same voltage, not a share of it, and their currents differ.", sup="All the same"),
         o("They must be identical lamps, as they are on the same battery.", why="They can't be identical: they carry different currents.", sup="All the same")],
        "In parallel the voltage is the same (12 V), so power = current × voltage is biggest for the biggest current: Y has 6 W (0.5 × 12).",
        ["power", "parallel", "current"])

numeric("S20-14", "P2.4", 2, "An electric heater takes a current of {I} A from the 230 V mains. What is its power in kilowatts?",
        "kW", [{"I": i, "Pw": g(float(i) * 230, 6), "answer": r6(float(i) * 230 / 1000), "ans": g(float(i) * 230 / 1000, 4)} for i in ["8.7", "10", "6.5", "4", "13", "12"]],
        "P = I × V\nP = {I} × 230\nP = {Pw} W\nThere are 1000 W in 1 kW.\nP = {Pw} ÷ 1000\nP = {ans} kW", ["power", "kilowatt"], wrong_from=["I*230", "I/230", "230/I"])

spot("S20-15", "P2.4", 2, "A 2.2 kW kettle works on the 230 V mains. Fuses of 3 A, 5 A and 13 A are available. A student chooses a fuse.",
     ["Power = 2.2 × 1000", "= 2200 W", "P = I × V", "2200 = I × 230", "I = 2200 ÷ 230", "I = 9.6 A", "So the 5 A fuse is the best choice."], 6,
     [o("So the 13 A fuse is the best choice.", True),
      o("So the 3 A fuse is the best choice.", why="This fuse is rated far below the normal current of 9.6 A. Choose the smallest available rating above the normal current."),
      o("So no fuse is needed, as 9.6 A is a safe current.", why="The plug fuse protects the cable from overheating if a fault causes too big a current. A safe normal current doesn't remove the need for this."),
      o("So a 9.6 A fuse is the best choice.", why="The rating must be a little above the normal current, or it may melt in normal use. The ratings available here are 3 A, 5 A and 13 A.")],
     "The normal current is 9.6 A, so a 5 A fuse would melt in normal use. Choose the smallest available rating above 9.6 A: 13 A.",
     ["fuse", "current"], not_with=["S20-10"])

mcq("S20-16", "P2.4", 2, "Why is the fuse in a plug rated a little above the current the appliance takes when working properly?",
    [o("So normal current flows, but too big a current melts it.", True),
     o("So it melts only if the voltage rises above 230 V.", why="A fuse responds to the current, not the voltage. It melts when the current gets too high."),
     o("So it limits the current to exactly the rated value.", why="A fuse breaks the circuit when too big a current heats it enough to melt. It doesn't regulate the current."),
     o("So it melts whenever the current changes by any amount.", why="Small changes are normal. The fuse should melt only when the current is too high.")],
    "A fuse rated just above the normal current carries that current safely, but melts quickly if a fault makes the current much bigger.",
    ["fuse", "current"])

cols("S20-17", "P2.4", 3, "A microwave oven takes an electrical input power of 1.2 kW from the 230 V mains. Fuses of 3 A, 5 A and 13 A are available. Choose one answer in each column.",
     [("Normal current", [o("5.2 A", True), o("0.0052 A", why="That uses 1.2 W, not 1200 W. Change kW to W first."),
                          o("0.19 A", why="That is voltage ÷ power. P = I × V, so divide the power by the voltage."),
                          o("276 A", why="That is 1.2 × 230: power × voltage. P = I × V, so divide the power, in W, by the voltage.")]),
      ("Fuse to fit", [o("The 13 A fuse", True), o("The 5 A fuse", why="This fuse is rated below the normal current of 5.2 A. Choose the smallest available rating above the normal current."),
                       o("The 3 A fuse", why="This fuse is rated below the normal current. Choose the smallest available rating above the normal current.")])],
     "Change kW to W first: 1.2 kW is 1200 W.\nP = I × V\n1200 = I × 230\nI = 1200 ÷ 230\nI = 5.2 A\nThe smallest fuse above that is 13 A.",
     ["power", "fuse", "kilowatt"], not_with=['S20-12'])

# ---------- P2.5 energy = current × voltage × time ----------
numeric("S20-20a", "P2.5", 1, "A {dev} takes a current of {I} A from a {V} V supply for {t} s. How much energy is transferred?",
        "J", [{"dev": d, "I": i, "V": v, "t": t, "answer": i * v * t, "ans": g(i * v * t, 6)} for d, i, v, t in
              [("car heater", 2, 12, 30), ("motor", 3, 6, 50), ("headlamp", 5, 12, 60), ("kettle", 10, 230, 20), ("bike light", 2, 6, 45)]],
        "E = I × V × t\nE = {I} × {V} × {t}\nE = {ans} J", ["energy", "current", "voltage", "time"], wrong_from=["I*V", "I*V/t", "I*t"], band="time in seconds")
numeric("S20-20b", "P2.5", 2, "A {dev} takes a current of {I} A from a {V} V supply for {m} minutes. How much energy is transferred?",
        "J", [{"dev": d, "I": i, "V": v, "m": m, "ts": g(m * 60), "answer": r6(float(i) * v * m * 60), "ans": g(float(i) * v * m * 60, 6)} for d, i, v, m in
              [("kettle", "10", 230, 3), ("toaster", "4", 230, 3), ("television", "0.25", 230, 10), ("car heater", "2", 12, 5), ("hair dryer", "6", 230, 4)]],
        "Change minutes to seconds first.\nt = {m} × 60\nt = {ts} s\nE = I × V × t\nE = {I} × {V} × {ts}\nE = {ans} J", ["energy", "time"], wrong_from=["I*V*m", "I*V*m*3600", "I*V*m/60"], band="time in minutes")
numeric("S20-20c", "P2.5", 3, "A {dev} transfers {EkJ} kJ of energy. It takes a current of {I} A from a {V} V supply. For how many seconds was it on?",
        "s", [{"dev": d, "EkJ": e, "I": i, "V": v, "EJ": g(e * 1000, 6), "answer": r6(e * 1000 / (float(i) * v)), "ans": g(e * 1000 / (float(i) * v))} for d, e, i, v in
              [("lamp", 69, "1.5", 230), ("motor", 36, "5", 12), ("heater", 920, "8", 230), ("motor", 27, "2", 9), ("kettle", 414, "10", 230)]],
        "Change kJ to J first.\nE = {EkJ} × 1000\nE = {EJ} J\nE = I × V × t\n{EJ} = {I} × {V} × t\nt = {EJ} ÷ ({I} × {V})\nt = {ans} s", ["energy", "time", "kilojoule"],
        wrong_from=["EkJ/(I*V)", "EkJ*1000*I*V", "I*V/(EkJ*1000)", "EkJ*1000/I*V"], band="rearranging, kJ")

numeric("S20-21", "P2.5", 3, "A kettle on the {V} V mains transfers {Es} J of energy in {m} minutes. What current does it take?",
        "A", [{"V": 230, "E": e, "Es": f"{e:,}".replace(",", " "), "m": m, "ts": g(float(m) * 60), "answer": r6(e / (230 * float(m) * 60)), "ans": g(e / (230 * float(m) * 60))} for e, m in
              [(331200, 3), (414000, "2.5"), (524400, 4), (227700, "1.5"), (496800, 6)]],
        "Change minutes to seconds first.\nt = {m} × 60\nt = {ts} s\nE = I × V × t\n{Es} = I × 230 × {ts}\nI = {Es} ÷ (230 × {ts})\nI = {ans} A", ["energy", "current", "time"],
        wrong_from=["E/(V*m)", "E*V*m", "E/V"])

numeric("S20-22", "P2.5", 3, "A room has {n} identical lamps connected in parallel to the 230 V mains. Each lamp takes a current of {I} A. How much energy do the lamps transfer altogether in {h} hours?",
        "J", [{"n": n, "I": i, "h": h, "It": g(n * float(i)), "ts": g(float(h) * 3600, 6), "answer": r6(n * float(i) * 230 * float(h) * 3600),
               "ans": g(n * float(i) * 230 * float(h) * 3600, 8)} for n, i, h in
              [(4, "0.25", 2), (6, "0.05", 3), (3, "0.4", "1.5"), (5, "0.2", 4), (8, "0.04", 6)]],
        "The lamps are in parallel, so add their currents.\nI = {n} × {I}\nI = {It} A\nChange hours to seconds.\nt = {h} × 3600\nt = {ts} s\nE = I × V × t\nE = {It} × 230 × {ts}\nE = {ans} J", ["energy", "parallel", "time"],
        wrong_from=["I*230*h*3600", "n*I*230*h", "n*I*230*h*60", "I*230*h"])

spot("S20-23", "P2.5", 2, "A toaster takes 5 A from the 230 V mains for 2 minutes. A student works out the energy transferred.",
     ["Energy = current × voltage × time", "= 5 × 230 × 2", "= 2300 J"], 1,
     [o("= 5 × 230 × 120", True),
      o("= 5 × 230 × 2 × 60 × 60", why="× 60 × 60 changes hours to seconds. 2 minutes is 2 × 60 = 120 s."),
      o("= 5 × 230 ÷ 120", why="Time is multiplied, not divided: E = I × V × t."),
      o("= 5 × 230 × 120 ÷ 60", why="Dividing by 60 turns the seconds back into minutes. Use t = 120 s.")],
     "The time must be in seconds.\nt = 2 × 60\nt = 120 s\nE = I × V × t\nE = 5 × 230 × 120\nE = 138 000 J",
     ["energy", "time"], carried=[2], not_with=["S20-62"])

mcq("S20-24", "P2.5", 1, "A heater is switched on for {h} hours. What time should be used in E = I × V × t?",
    [o("{s} s", True), o("{a} s", why="That is × 60, which changes minutes to seconds. Hours need × 3600 (60 × 60)."),
     o("{b} s", why="There are 3600 seconds in an hour, not 100."),
     o("{c} s", why="That treats each hour as 100 minutes. There are 60 minutes in an hour, so multiply the hours by 3600.")],
    "Time must be in seconds: hours × 3600.", ["time", "energy"],
    variants=[{"h": "1.5", "s": 5400, "a": 90, "b": 150, "c": 9000}, {"h": "2.5", "s": 9000, "a": 150, "b": 250, "c": 15000},
              {"h": "0.5", "s": 1800, "a": 30, "b": 50, "c": 3000}, {"h": 4, "s": 14400, "a": 240, "b": 400, "c": 24000}])

twotier("S20-25", "P2.5", 2, "Two heaters work on the same 230 V mains. Heater P takes 3 A for 10 minutes. Heater Q takes 4 A for 8 minutes.",
        "Which heater transfers more energy?",
        [o("Heater Q", True), o("Heater P", why="P runs for longer, but Q takes a bigger current. Work out current × time for each: 30 for P (3 × 10) and 32 for Q (4 × 8)."),
         o("The same", why="Both are on 230 V, but their currents and times differ. Work out current × time for each: 30 for P (3 × 10) and 32 for Q (4 × 8).")],
        "Why?",
        [o("Its current × time is bigger, and the voltage is the same.", True, sup="Heater Q"),
         o("It runs for longer, so it must transfer more.", why="Time is only one factor. Q's current is bigger, and current × time is bigger for Q.", sup="Heater P"),
         o("It is on the same 230 V as the other, so the energy is the same.", why="E = I × V × t. The voltage is the same, but the current and the time matter too.", sup="The same"),
         o("Its energy depends only on the time, not the current.", why="E = I × V × t: current matters just as much as time.", sup="Heater P")],
        "E = I × V × t, and both heaters are on 230 V.\nHeater P: 3 × 230 × 600 = 414 000 J.\nHeater Q: 4 × 230 × 480 = 441 600 J, so Q transfers more.",
        ["energy", "current", "time"])


# =====================================================================
# S21 Mains safety (P2.2)
# =====================================================================
S = "P2.2"
typed("S21-01", S, 1, "A modern UK plug contains a live wire, a neutral wire and an earth wire. Which wire is the fuse connected in?", "One or two words",
      ["live", "live wire", "the live wire", "live one", "in the live wire", "live cable", "brown", "brown wire", "the brown wire", "live (brown)", "brown live wire",
       "in the live", "brown live"],
      ["earth", "earth wire", "neutral", "neutral wire", "all of them", "ground", "blue", "blue wire", "green and yellow"],
      ["Live", "live wire", "the live", "liv wire", "live wier", "brown", "brown wire", "the brown wire", "live (brown)",
       "in the live", "brown live", "the live one", "brown (live)"],
      ["earth", "earth wire", "neutral", "the neutral wire", "blue", "green and yellow", "not the live wire", "live and neutral"],
      "The fuse is in the live wire. When it melts, the appliance is cut off from the high voltage of the live wire.", ["fuse", "live wire"],
      rw={"earth": "The earth wire connects to the metal case. The fuse is in the live wire.",
          "earth wire": "The earth wire connects to the metal case. The fuse is in the live wire.",
          "ground": "The earth wire connects to the metal case. The fuse is in the live wire.",
          "neutral": "With the fuse in the neutral wire, the appliance would still be connected to the live wire after the fuse melted.",
          "neutral wire": "With the fuse in the neutral wire, the appliance would still be connected to the live wire after the fuse melted.",
          "all of them": "There is one fuse, in the live wire.",
          "blue": "Blue is the neutral wire. The fuse is in the live (brown) wire.",
          "blue wire": "Blue is the neutral wire. The fuse is in the live (brown) wire.",
          "green and yellow": "Green and yellow is the earth wire. The fuse is in the live (brown) wire."},
      accept_if=[["live"], ["brown"]], reject_words=["not", "neutral", "earth", "blue", "green", "yellow", "half"],
      not_with=["S21-02", "S21-12", "S21-61"], model="live wire")

twotier("S21-02", S, 2, "A plug has a live wire, a neutral wire and an earth wire.",
        "Which wire should the fuse be in?",
        [o("Live", True), o("Neutral", why="If the fuse in the neutral wire melted, the appliance would still be connected to the live wire, so it could still give a shock."),
         o("Earth", why="The earth wire carries no current in normal use, so a fuse there would never melt when the appliance itself draws too much current.")],
        "Why?",
        [o("When it melts, the appliance is cut off from the high voltage.", True, sup="Live"),
         o("The live wire carries a bigger current than the neutral wire.", why="The live and neutral wires carry the same current: it flows in along one and back along the other.", sup="Live"),
         o("The current comes back along this wire, so it is the safest end.", why="Breaking the return path still leaves the appliance connected to the live wire's high voltage.", sup="Neutral"),
         o("Fault current flows to earth, so the fuse must be in the earth wire.", why="A fuse in the earth wire would never melt in normal overloads, and melting it would leave the case unearthed.", sup="Earth")],
        "The fuse goes in the live wire. When the fuse melts, it disconnects the appliance from the live supply.",
        ["fuse", "live wire"], not_with=["S21-61"])

mcq("S21-03", S, 2, "A fault causes a current many times the fuse rating to flow through an appliance. What does the fuse do?",
    [o("It melts and stops the current flowing.", True),
     o("It melts and sends the current to earth.", why="Melting breaks the circuit, so the current stops. It's the earth wire, not the fuse, that gives a path to earth."),
     o("It heats up and lowers the current to normal.", why="A fuse can't control the current. It melts, which stops the current altogether."),
     o("It heats up and sends the current to earth.", why="The fuse is in the live wire, not connected to earth. It melts and breaks the circuit.")],
    "The large current heats the thin fuse wire until it melts. This breaks the circuit and stops the current.",
    ["fuse", "current"], not_with=["S21-17", "S21-29"])

mcq("S21-04", S, 2, "A {app} has a metal case connected to the earth wire. Inside, the live wire comes loose and touches the case. What happens?",
    [o("A large current flows to earth and the fuse melts.", True),
     o("A large current flows to earth and the {app} keeps working.", why="A large current through the fuse makes it melt, which cuts off the {app}."),
     o("A tiny current flows to earth and the fuse melts.", why="The earth wire has a very low resistance, so the current is large. A tiny current would not melt the fuse."),
     o("A tiny current flows to earth and the {app} keeps working.", why="The earth wire has a very low resistance, so a large current flows, and that melts the fuse.")],
    "The earth wire gives the fault current an easy path. The large fault current melts the fuse and disconnects the live supply. The fault must be repaired before the appliance is used again.",
    ["earth wire", "fuse"], not_with=["S21-13", "S21-05", "S21-12", "S21-31"],
    variants=[{"app": "kettle"}, {"app": "toaster"}, {"app": "washing machine"}, {"app": "steam iron"}])

cols("S21-05", S, 2, "Describe the earth wire in a metal-cased appliance. Choose one answer in each column.",
     [("It is connected to", [o("The metal case", True), o("The fuse", why="The fuse is in the live wire. The earth wire connects to the metal case."),
                              o("The on/off switch", why="The switch is in the live wire. The earth wire connects to the metal case.")]),
      ("It stops", [o("The case staying live after a fault", True),
                    o("The current in normal use getting too high", why="That is the fuse's job. The earth wire carries no current in normal use."),
                    o("The appliance using too much energy", why="Earthing has nothing to do with energy use. It stops the case staying live in a fault.")])],
     "The earth wire is connected to the metal case. If the live wire touches the case, a large current flows to earth, the fuse melts, and the case can't stay live.",
     ["earth wire"], not_with=["S21-04", "S21-12", "S21-13", "S21-31"])

mcq("S21-06", S, 1, "What does it mean when an appliance is double insulated?",
    [o("Two layers of insulation separate the live parts from you.", True),
     o("The live parts are covered, and the case is connected to earth.", why="An earthed metal case is earthing, not double insulation. A double-insulated case is an insulator, such as plastic."),
     o("The live and neutral wires each have their own switch.", why="Double insulation is about two layers of insulation, not switches."),
     o("It has an earth wire as well as insulated inside wires.", why="Double insulation means two layers of insulation, such as insulated wires inside a plastic case. It needs no earth wire.")],
    "Double insulation gives two layers of protection between you and the live parts, such as insulated wires inside a plastic case. No earth wire is needed.",
    ["double insulation", "insulator"], not_with=["S21-07", "S21-26", "S21-30", "S21-32", "S21-62"])

twotier("S21-07", S, 2, "A {app} has a plastic case and is double insulated.",
        "Does it need an earth wire?",
        [o("No", True), o("Yes", why="The appliance is double insulated, so it needs no protective earth connection.")],
        "Why?",
        [o("Two layers of insulation stop you touching live parts.", True, sup="No"),
         o("Its fuse cuts the supply before any current reaches you.", why="A dangerous shock can involve too little current to melt a plug fuse. Double insulation gives the protection here.", sup="No"),
         o("Every mains appliance must have an earth wire.", why="Double-insulated appliances have just two wires, live and neutral.", sup="Yes"),
         o("The earth wire stops the current from getting too high.", why="That is the fuse's job. The earth wire is for metal cases that might become live.", sup="Yes")],
        "The appliance is double insulated: two layers of insulation keep you from live parts, even if one layer fails. So it needs no protective earth connection.",
        ["double insulation", "earth wire"],
        variants=[{"app": "hair dryer"}, {"app": "power drill"}, {"app": "food mixer"}], not_with=["S21-06", "S21-26", "S21-30", "S21-32", "S21-62"])

typed("S21-08", S, 1, "Name the safety device that switches a circuit off when the current gets too high, and can be reset afterwards.", "Two or three words",
      ["circuit breaker", "circuit breakers", "a circuit breaker", "breaker", "trip switch",
       "mcb", "miniature circuit breaker"],
      ["fuse", "switch", "earth wire", "fuse box", "earth", "resistor", "variable resistor", "rcd", "residual current device", "residual current circuit breaker"],
      ["Circuit breaker", "circuit-breaker", "circit breaker", "MCB", "trip switch", "a circuit braker"], ["fuse", "switch", "earth wire", "plug", "thermistor", "RCD"],
      "A circuit breaker opens a switch automatically when the current is too high. Unlike a fuse, it can be reset rather than replaced.",
      ["circuit breaker", "fuse"],
      rw={"fuse": "A fuse melts and has to be replaced. The device you can reset is a circuit breaker.",
          "switch": "Too vague: name the device. A circuit breaker is a switch that opens by itself.",
          "earth wire": "The earth wire gives fault current a path. The device that switches off and can be reset is a circuit breaker.",
          "fuse box": "Name the device inside it: a circuit breaker.",
          "rcd": "An RCD detects current leaking from the circuit. The device that switches off when the current is too high is a circuit breaker (MCB).",
          "residual current device": "An RCD detects current leaking from the circuit. The device that switches off when the current is too high is a circuit breaker (MCB).",
          "residual current circuit breaker": "An RCD detects current leaking from the circuit. The device that switches off when the current is too high is a circuit breaker (MCB)."}, not_with=["S21-09", "S21-18", "S21-20", "S21-33"])

multi("S21-09", S, 2, "A particular circuit breaker trips faster than a fuse melts and responds to a smaller rise in current. What are its advantages over the fuse? Choose all that apply.",
      [o("It can be reset instead of replaced.", True), o("It switches off faster than a fuse melts.", True),
       o("It reacts to a smaller rise in current.", True),
       o("It removes the need for an earth wire.", why="A metal-cased appliance still needs an earth wire so that a fault makes a large current flow."),
       o("It lets a bigger current flow safely.", why="It does the same job as a fuse: it cuts the current off when it is too high."),
       o("It works without being in the live wire.", why="Like a fuse, it must be in the live wire so it can cut the appliance off from the high voltage.")],
      "This circuit breaker is faster and more sensitive than the fuse, and you reset it rather than replace it. Say why it is safer, not just that it is.",
      ["circuit breaker", "fuse"], not_with=["S21-20", "S21-63"])

mcq("S21-10", S, 3, "A {app} normally takes {I} A. By mistake, its plug has a 13 A fuse instead of a 3 A fuse. A fault makes the current rise to {F} A. What happens?",
    [o("The fuse doesn't melt, so the {app} could overheat.", True),
     o("The fuse doesn't melt, so the {app} is kept safe.", why="{F} A is many times the normal current. With no fuse melting, the wires can overheat and start a fire."),
     o("The fuse melts, so the {app} is kept safe.", why="{F} A is below the 13 A rating, so a 13 A fuse doesn't melt."),
     o("The fuse melts, so the {app} could overheat.", why="{F} A is below the 13 A rating, so the fuse doesn't melt at all.")],
    "A fuse is designed to carry its rated current. If the rating is far above the normal current, a fault current can flow without melting it, and the appliance or its cable can overheat.",
    ["fuse", "current"],
    variants=[{"app": "television", "I": "0.4", "F": 8}, {"app": "lamp", "I": "0.25", "F": 6}, {"app": "radio", "I": "0.1", "F": 5}, {"app": "printer", "I": "0.2", "F": 7}])

mcq("S21-11", S, 2, "Why are the copper wires in a mains cable covered in plastic?",
    [o("To stop current reaching anyone who touches the cable.", True),
     o("To stop heat from escaping out of the wires.", why="This is electrical insulation, not thermal insulation. Plastic doesn't conduct electricity, so it stops shocks."),
     o("To stop the current in the wires getting too high.", why="That is the job of the fuse or circuit breaker. The plastic stops current reaching a person."),
     o("To make the current flow faster along the wires.", why="The covering doesn't change the current. It is an electrical insulator, so it stops shocks.")],
    "Plastic is an electrical insulator. Covering the wires stops anyone touching a live conductor and getting an electric shock. Say 'electric shock', not just 'harm'.",
    ["insulation", "insulator"])

spot("S21-12", S, 2, "A student explains how earthing protects someone using a metal-cased appliance.",
     ["The metal case is connected to the earth wire.", "A fault makes the live wire touch the case.", "A large current flows through the earth wire.",
      "This makes the fuse in the earth wire melt.", "So the case is no longer live."], 3,
     [o("This makes the fuse in the live wire melt.", True),
      o("This makes the fuse in the neutral wire melt.", why="The fuse is in the live wire, so that melting it cuts the appliance off from the high voltage."),
      o("This makes the neutral wire in the plug melt.", why="The fault current returns through the earth wire. The thin fuse wire in the live connection is designed to melt before the cable overheats."),
      o("This makes the live wire in the plug melt.", why="The live wire is a thick cable. The fuse is the thin part made to melt, and it is in the live wire.")],
     "The fuse is in the live wire, not the earth wire. The large fault current flows through it, so it melts and cuts off the live supply.",
     ["earth wire", "fuse", "live wire"], not_with=["S21-04", "S21-05", "S21-13", "S21-31"])

mcq("S21-13", S, 3, "Why must the earth wire have a very low resistance?",
    [o("So a fault makes a large current, which melts the fuse.", True),
     o("So the fault current flows through the neutral wire instead.", why="The fault current flows from the case along the earth wire. Its low resistance makes that current large, so the fuse melts."),
     o("So the appliance takes less current in normal use.", why="The earth wire carries no current in normal use."),
     o("So it can carry the normal current back to the supply.", why="The neutral wire does that. The earth wire carries current only when there is a fault.")],
    "With a very low resistance, a fault current to earth is large. That melts the fuse (or trips the circuit breaker) quickly, cutting off the live supply.",
    ["earth wire", "resistance", "fuse"], not_with=["S21-04", "S21-05", "S21-12", "S21-31"])

mcq("S21-14", S, 2, "An appliance with a metal case is working normally. Which wire carries no current?",
    [o("Earth", True), o("Live", why="This wire carries alternating current during normal operation."),
     o("Neutral", why="This wire carries alternating current during normal operation."),
     o("None: all three carry current", why="The earth wire carries current only if there is a fault.")],
    "In normal use the live and neutral wires carry equal alternating currents. The earth wire normally carries no current.",
    ["earth wire", "live wire", "neutral wire"], not_with=['S21-24'])

multi("S21-15", S, 1, "Which of these appliances must have an earth wire? Choose all that apply.",
      [o("A metal kettle", True), o("A washing machine with a steel case", True),
       o("A double-insulated drill", why="Its case is an insulator and can't become live, so it needs no earth wire."),
       o("A hair dryer with a plastic case", why="A plastic case can't become live, so no earth wire is needed."),
       o("A plastic radio", why="A plastic case can't become live, so no earth wire is needed.")],
      "Appliances with a metal case need an earth wire, because the case could become live in a fault. Insulating (plastic) cases don't.",
      ["earth wire", "double insulation"])

twotier("S21-16", S, 3, "A {app} has a metal case, but its earth wire has come loose. The live wire touches the case. A person standing barefoot on a damp floor touches the case.",
        "Does the fuse melt?",
        [o("No", True), o("Yes", why="Without the earth wire, the only path to earth is through the person. That current is too small to melt the fuse, but big enough to harm them.")],
        "Why?",
        [o("Only a small current flows, not enough to melt the fuse.", True, sup="No"),
         o("The person's body stops all of the current flowing through it.", why="A current does flow through the person: that is the electric shock.", sup="No"),
         o("Any fault current is big enough to melt it straight away.", why="A fuse melts only if the current is well above its rating for long enough.", sup="Yes"),
         o("A live metal case always blows it, earthed or not.", why="A live case only melts the fuse if a large current flows to earth, and here the earth wire is loose.", sup="Yes")],
        "The person's body gives a path to earth. The current can be fatal even though it is too small to melt the plug fuse. That is why metal cases must be earthed.",
        ["earth wire", "fuse"],
        variants=[{"app": "toaster"}, {"app": "kettle"}, {"app": "fridge"}, {"app": "washing machine"}])

cols("S21-17", S, 1, "What does each safety feature do? Choose one answer in each column.",
     [("Fuse", [o("Breaks the circuit if the current is too high", True), o("Gives a fault current an easy path", why="That's the earth wire."),
                o("Stops you touching the live parts", why="That's insulation.")]),
      ("Earth wire", [o("Gives a fault current an easy path", True), o("Breaks the circuit if the current is too high", why="That's the fuse or circuit breaker."),
                      o("Stops you touching the live parts", why="That's insulation.")]),
      ("Insulation", [o("Stops you touching the live parts", True), o("Breaks the circuit if the current is too high", why="That's the fuse or circuit breaker."),
                      o("Gives a fault current an easy path", why="That's the earth wire.")])],
     "Fuse: melts and breaks the circuit when the current is too high. Earth wire: gives fault current a low-resistance path from a metal case. Insulation: stops you touching live parts.",
     ["fuse", "earth wire", "insulation"])

mcq("S21-18", S, 1, "What does a circuit breaker do when the current gets too high?",
    [o("A switch inside it opens automatically.", True), o("A wire inside it melts and must be replaced.", why="That's a fuse. A circuit breaker opens a switch and can be reset."),
     o("It sends the extra current to earth.", why="The earth wire gives a path for current if a live wire touches an earthed metal case. It doesn't divert an ordinary overload. The circuit breaker opens a switch."),
     o("It lowers the voltage to a safe value.", why="It doesn't change the voltage. It opens a switch to stop the current.")],
    "A circuit breaker opens a switch automatically when the current is too high. It can be reset once the fault is fixed.",
    ["circuit breaker"])

typed("S21-19", S, 1, "A very large current flows through a fuse for long enough to break the circuit. What happens to the fuse wire?", "One word",
      ["melts", "it melts", "melt", "it will melt", "blows", "it blows", "melts and breaks", "it melts and breaks the circuit", "melts and breaks the circuit",
       "the wire melts", "wire melts", "it melts and breaks", "melted", "it melted", "gets hot and melts", "it gets hot and melts",
       "heats up and melts", "it heats up and melts", "melting", "it overheats and melts"],
      ["burns", "explodes", "trips", "sparks", "resets", "it trips", "gets hot", "snaps", "it snaps", "heats up", "it burns", "it gets hot",
       "breaks", "it breaks", "breaks the circuit", "it breaks the circuit"],
      ["Melts", "it melts", "melts and breaks the circuit", "blows", "meltz", "the wire melts", "melted", "it gets hot and melts", "heats up and melts",
       "it overheats and melts", "it gets very hot and melts", "it melts and the circuit breaks", "melting", "melts down", "melts and breaks"],
      ["burns", "trips", "explodes", "gets hot", "snaps", "heats up", "it doesn't melt", "it gets very hot", "it burns out", "it trips",
       "breaks", "it breaks", "it breaks the circuit", "breaks the circuit"],
      "The fuse wire gets hot enough to melt, which breaks the circuit and stops the current.", ["fuse"],
      rw={"burns": "Say what happens to the wire: it melts.", "explodes": "The wire melts; it doesn't explode.",
          "trips": "A circuit breaker trips. A fuse wire melts.", "it trips": "A circuit breaker trips. A fuse wire melts.",
          "sparks": "Say what happens to the wire: it melts.", "resets": "A circuit breaker can be reset. A fuse wire melts.",
          "gets hot": "True, but not enough: it gets hot enough to melt.", "heats up": "True, but not enough: it gets hot enough to melt.",
          "snaps": "Say why it snaps: it melts.", "it snaps": "Say why it snaps: it melts.",
          "breaks": "Say why it breaks: it melts.", "it breaks": "Say why it breaks: it melts.",
          "breaks the circuit": "Say what happens to the wire first: it melts, and that breaks the circuit.",
          "it breaks the circuit": "Say what happens to the wire first: it melts, and that breaks the circuit.",
          "it burns": "Say what happens to the wire: it melts.", "it gets hot": "True, but not enough: it gets hot enough to melt."},
      accept_if=[["melt"], ["melted"], ["melting"]], reject_words=["not", "doesnt", "dont", "wont", "never", "cant"],
      not_with=["S21-03", "S21-04", "S21-12", "S21-13", "S21-16", "S21-18", "S21-23", "S21-27", "S21-28", "S21-61"], model="It melts")

spot("S21-20", S, 2, "A student compares a circuit breaker with a fuse.",
     ["A circuit breaker opens a switch when the current is too high.", "It breaks the circuit automatically.", "After each trip, its fuse wire must be replaced.", "So many homes now use circuit breakers."], 2,
     [o("After each trip, its switch can be reset once the fault is fixed.", True),
      o("After each trip, its fuse wire can be reset once the fault is fixed.", why="A circuit breaker has no fuse wire. It opens a switch, which is reset."),
      o("After each trip, its switch must be replaced once the fault is fixed.", why="The switch isn't damaged by tripping. It is reset, not replaced."),
      o("After each trip, the whole breaker must be replaced once the fault is fixed.", why="Replacing after each operation is what happens with a fuse. A circuit breaker is reset.")],
     "A circuit breaker opens a switch. It can be reset after the fault is fixed.",
     ["circuit breaker", "fuse"], not_with=["S21-09", "S21-63"])

mcq("S21-21", S, 2, "Why is the on/off switch of an appliance connected in the live wire?",
    [o("So the appliance isn't at a high voltage when off.", True),
     o("So the current flows away to earth when off.", why="An open switch stops the current. It is in the live wire so nothing after it is at a high voltage."),
     o("So the neutral wire carries all the current when on.", why="The live and neutral wires carry the same current. The switch is in the live wire so nothing after it is at a high voltage when off."),
     o("So the fuse can't melt when the appliance is on.", why="The fuse still protects the appliance when it is on. The switch is in the live wire so that 'off' means safe.")],
    "Opening a switch in the live wire disconnects the parts beyond the switch from the high voltage. Unplug the appliance before working on it.",
    ["live wire", "switch"], not_with=["S21-02"])

mcq("S21-22", S, 3, "The earth wire of a metal-cased {app} has come loose inside its plug. The {app} still works normally. Why is it now dangerous?",
    [o("If the live wire touches the case, the fuse won't melt.", True),
     o("If the live wire touches the case, the fuse will melt.", why="Without the earth wire there is no easy path for a large current, so the fuse won't melt, and the case stays live."),
     o("If the neutral wire touches the case, the fuse won't melt.", why="The neutral wire is at about 0 V, so that is not the main danger. The danger is the live wire touching the case."),
     o("If the neutral wire touches the case, the fuse will melt.", why="The neutral wire is at about 0 V. The danger is the live wire touching the case: with no earth, the fuse won't melt.")],
    "The earth wire only matters in a fault. Without it, a live case gives no large current to earth, so the fuse doesn't melt and the case stays live.",
    ["earth wire", "fuse"], not_with=["S21-16"],
    variants=[{"app": "electric iron"}, {"app": "kettle"}, {"app": "microwave oven"}, {"app": "toaster"}])

mcq("S21-23", S, 2, "What does the rating of a fuse, such as 3 A, tell you?",
    [o("The current it is designed to carry", True),
     o("The voltage above which it melts", why="A fuse responds to the current, not the voltage. A 3 A fuse is designed to carry 3 A continuously."),
     o("The current the appliance normally uses", why="The normal current should be a little below the rating. A 3 A fuse is designed to carry 3 A continuously."),
     o("The voltage the appliance normally uses", why="Mains appliances all work at 230 V. A fuse rating is a current: the current it is designed to carry continuously.")],
    "A 3 A fuse is designed to carry 3 A continuously. A big enough overload makes it melt, and the bigger the overload, the sooner it melts. Choose the smallest rating a little above the appliance's normal current.",
    ["fuse", "current"], not_with=["S21-10"])

cols("S21-24", S, 1, "What does each wire do when an appliance with a metal case is working normally? Choose one answer in each column.",
     [("Live wire", [o("Carries current at a high voltage", True), o("Carries current at about 0 V", why="That's the neutral wire."),
                     o("Carries no current unless there is a fault", why="That's the earth wire.")]),
      ("Neutral wire", [o("Carries current at about 0 V", True), o("Carries current at a high voltage", why="That's the live wire."),
                        o("Carries no current unless there is a fault", why="That's the earth wire.")]),
      ("Earth wire", [o("Carries no current unless there is a fault", True), o("Carries current at a high voltage", why="That's the live wire."),
                      o("Carries current at about 0 V", why="That's the neutral wire.")])],
     "Live: carries alternating current at a high voltage. Neutral: carries the same current at about 0 V, completing the circuit. Earth: a safety wire, connected to the metal case, that carries current only in a fault.",
     ["live wire", "neutral wire", "earth wire"])

typed("S21-25", S, 1, "Which wire in a plug is connected to the metal case of an appliance?", "One or two words",
      ["earth", "earth wire", "the earth wire", "earth cable", "earthing wire", "the earth", "earthing", "green and yellow", "yellow and green",
       "green and yellow wire", "green/yellow", "green yellow", "green-yellow", "green and yellow earth wire", "yellow/green", "yellow-green", "earthed wire",
       "ground", "ground wire", "grounding wire", "protective earth"],
      ["live", "live wire", "neutral", "neutral wire", "fuse"],
      ["Earth", "earth wire", "erth", "ground", "ground wire", "the earth wire", "eath wire", "green and yellow", "yellow and green", "green/yellow", "earthing",
       "yellow/green", "yellow-green", "yellow and green wire", "earthed wire", "the earth one", "the green and yellow one"],
      ["live", "neutral", "fuse", "live wire", "blue", "brown", "not the earth wire", "live and earth"],
      "The earth wire, also called the ground wire, is connected to the metal case. In a fault it gives the current an easy path, so the fuse melts.", ["earth wire"],
      rw={"live": "If the live wire were connected to the case, the case would be live all the time. The earth wire is.",
          "live wire": "If the live wire were connected to the case, the case would be live all the time. The earth wire is.",
          "neutral": "The neutral wire completes the circuit back to the supply. The earth wire is connected to the case.",
          "neutral wire": "The neutral wire completes the circuit back to the supply. The earth wire is connected to the case.",
          "fuse": "The fuse is in the live wire. The case is connected to the earth wire."},
      accept_if=[["earth"], ["earthed"], ["earthing"], ["green", "yellow"]], reject_words=["not", "live", "neutral", "brown", "blue", "fuse"],
      not_with=["S21-04", "S21-05", "S21-06", "S21-12", "S21-13", "S21-15", "S21-16", "S21-22", "S21-31"], model="earth wire")

spot("S21-26", S, 2, "A student explains why a hair dryer with a plastic case needs no earth wire.",
     ["The hair dryer has insulated wires inside a plastic case.", "Plastic is a good conductor of electricity.", "So the case cannot become live.", "So the hair dryer does not need an earth wire."], 1,
     [o("Plastic is an electrical insulator.", True),
      o("Plastic conducts only when it is connected to earth.", why="Plastic is an electrical insulator whether or not it is earthed, so the case can't become live."),
      o("Plastic gives a low-resistance path for fault current.", why="Plastic has a very high resistance. It is an electrical insulator, so the case can't become live."),
      o("Plastic stops the current getting too high.", why="That is the fuse's job. Plastic is an electrical insulator, so the case can't become live.")],
     "Plastic is an electrical insulator, so a plastic case can't become live. That is why double-insulated appliances need no earth wire.",
     ["insulator", "double insulation"], not_with=["S21-06", "S21-07", "S21-30", "S21-32", "S21-62"])

mcq("S21-27", S, 2, "A fuse has melted because of a fault. What should be done before a new fuse is fitted?",
    [o("Find the fault and get it repaired.", True), o("Choose a fuse with a higher rating.", why="A higher rating might not melt in the next fault. Fix the fault, then fit the right fuse."),
     o("Nothing, as long as the rating is the same.", why="The fault is still there, so the new fuse would melt again. Find and repair the fault first."),
     o("Let the old fuse cool, then reset it.", why="A melted fuse can't be reset; it must be replaced. Circuit breakers are the ones you reset. Fix the fault first.")],
    "A melted fuse means something went wrong. Find and repair the fault, then fit a new fuse of the correct rating.",
    ["fuse"])

twotier("S21-28", S, 2, "A fuse in a plug has melted. Someone replaces it with a piece of thick copper wire.",
        "Is this safe?",
        [o("No", True), o("Yes", why="Thick copper may carry a dangerous current without melting, so the cable could overheat.")],
        "Why?",
        [o("It may carry a dangerous current without melting.", True, sup="No"),
         o("Copper doesn't conduct, so the appliance won't work.", why="Copper is an excellent conductor. The danger is that it may not melt before the cable overheats.", sup="No"),
         o("Any thick wire does the same job as a fuse.", why="A fuse is a thin wire designed to melt before the cable overheats. Thick copper may not melt in time.", sup="Yes"),
         o("The earth wire will still cut off any fault current.", why="Earthing makes a large fault current flow, but with nothing to melt, the current isn't cut off and the wiring can overheat.", sup="Yes")],
        "A correctly rated fuse melts before a dangerous overload damages the cable. Thick copper wire may let the cable overheat and catch fire.",
        ["fuse"])

mcq("S21-29", S, 2, "How does a fuse help stop the wiring of an appliance from catching fire?",
    [o("It cuts off the current before the wires get too hot.", True),
     o("It cools the wires when the current gets too high.", why="A fuse doesn't cool anything. It melts and cuts off the current before the wires overheat."),
     o("It keeps the voltage low so the wires stay cool.", why="A fuse doesn't change the voltage. It cuts off the current before the wires overheat."),
     o("It sends the extra current away through the earth wire.", why="The earth wire gives a path for current if a live wire touches an earthed metal case. It doesn't divert an ordinary overload. The fuse breaks the circuit.")],
    "A large current heats wires. A fuse melts first and breaks the circuit, so the current stops before the cable or appliance overheats.",
    ["fuse", "heating effect"], not_with=["S21-03"])

typed("S21-30", S, 1, "Name an insulating material that could be used for the outer case of a double-insulated appliance.", "One word",
      ["plastic", "plastics", "glass", "ceramic", "ceramics", "porcelain", "wood", "a plastic", "hard plastic", "rubber", "pvc", "polythene", "polypropylene", "nylon", "bakelite", "polymer", "polymers",
       "abs", "polycarbonate", "acrylic", "polyethylene", "polystyrene", "insulating plastic"],
      ["metal", "steel", "copper", "aluminium", "iron", "insulator", "brass"],
      ["Plastic", "plastics", "plastik", "PVC", "rubber", "polymer", "polymers", "ABS", "polycarbonate", "acrylic", "polyethylene", "an insulating plastic"],
      ["metal", "steel", "copper", "aluminium", "brass", "iron", "plastic coated metal"],
      "Plastic is a common choice. Other electrical insulators, such as glass and ceramics, would also work.",
      ["double insulation", "insulator"],
      rw={"metal": "Metal conducts, so a metal case needs an earth wire. A double-insulated case is plastic.",
          "steel": "Steel is a metal and conducts. A double-insulated case is plastic.", "copper": "Copper conducts very well. A double-insulated case is plastic.",
          "aluminium": "Aluminium is a metal and conducts. A double-insulated case is plastic.", "iron": "Iron is a metal and conducts. A double-insulated case is plastic.",
          "brass": "Brass is a metal and conducts. A double-insulated case is plastic.", "insulator": "Name the material: plastic."},
      accept_if=[["plastic"], ["polymer"], ["polycarbonate"], ["polyethylene"], ["polypropylene"], ["polystyrene"], ["acrylic"]],
      reject_words=["not", "metal", "metallic", "steel"], not_with=["S21-06", "S21-07", "S21-15", "S21-26", "S21-32", "S21-62"])

mcq("S21-31", S, 2, "A {app} has a metal case. Inside, a loose live wire touches the case. Which two parts work together to stop the case staying live?",
    [o("The earth wire and the fuse", True),
     o("The neutral wire and the fuse", why="The neutral wire isn't connected to the case. The earth wire carries the large fault current that melts the fuse."),
     o("The earth wire and the on/off switch", why="The switch doesn't open by itself. The large current to earth melts the fuse."),
     o("The neutral wire and the on/off switch", why="Neither is connected to the case or acts by itself. The earth wire and the fuse do this job.")],
    "The earth wire gives the fault current an easy path from the case, so the current is large. That melts the fuse in the live wire, cutting off the supply.",
    ["earth wire", "fuse"], not_with=["S21-04", "S21-05", "S21-12", "S21-13"],
    variants=[{"app": "kettle"}, {"app": "toaster"}, {"app": "fridge"}, {"app": "washing machine"}])

mcq("S21-32", S, 2, "A mains-powered {app} has insulated wires inside and a second layer of insulation from its plastic case. It has a UK fused plug and a two-core cable. Which safety features protect it and its user?",
    [o("Double insulation and a fuse", True),
     o("Earthing and a fuse", why="With only live and neutral wires there is no earth wire. The plastic case means it is double insulated."),
     o("Double insulation, with no fuse needed", why="Double insulation stops the case becoming live, but a fuse is still needed to cut off a current that is too high."),
     o("Earthing, with no fuse needed", why="There is no earth wire, and the plug fuse still protects against too big a current.")],
    "The two layers give double insulation. The plug fuse protects against too big a current.",
    ["double insulation", "fuse"], not_with=["S21-07", "S21-06", "S21-26", "S21-30", "S21-62"],
    variants=[{"app": "hair dryer"}, {"app": "radio"}, {"app": "table lamp"}])

mcq("S21-33", S, 3, "Why can a circuit breaker give better protection than a fuse?",
    [o("It can cut the supply faster, so the wires heat less.", True),
     o("It switches off at a higher current, so it trips less often.", why="Tripping at a higher current would protect less. A circuit breaker's advantage is that it acts faster."),
     o("It melts at a lower current, so the circuit is broken sooner.", why="A circuit breaker doesn't melt: it opens a switch. Its advantage is that it acts faster than a fuse melts."),
     o("It sends the fault current to earth, so none flows through you.", why="An earth wire gives fault current a low-resistance path. A circuit breaker opens a switch.")],
    "For some faults, a circuit breaker operates faster than a fuse. The shorter time means less heating. The operating time depends on the device and the fault current.",
    ["circuit breaker", "fuse"], not_with=["S21-09", "S21-20"])


# =====================================================================
# Spot the error practice set (never in a Star check)
# =====================================================================
spot("S19-61", "P2.17", 2, "Three lamps, P, Q and R, are connected in parallel to a battery. A student works out the current in lamp R.",
     ["Current from the battery = 1.5 A", "Current in lamp P = 0.4 A", "Current in lamp Q = 0.6 A", "Current in lamp R = 1.5 − 0.4 + 0.6", "= 1.7 A"], 3,
     [o("Current in lamp R = 1.5 − 0.4 − 0.6", True),
      o("Current in lamp R = 0.4 + 0.6 − 1.5", why="That gives −0.5 A: the subtraction is the wrong way round. Take the branch currents away from the total, 1.5 A."),
      o("Current in lamp R = 0.4 + 0.6 + 1.5", why="1.5 A is the total. The branch currents add up to it, so take P and Q away from it."),
      o("Current in lamp R = 1.5 − 0.6", why="That only takes away lamp Q's current. Lamp P's 0.4 A must come off too.")],
     "The three branch currents add up to 1.5 A.\n1.5 = 0.4 + 0.6 + R\nR = 1.5 − 0.4 − 0.6\nR = 0.5 A\nA branch can never carry more than the total.",
     ["junction", "current"], carried=[4], practice=True)
spot("S19-62", "P2.18", 2, "A 12 V battery is connected across two lamps in parallel: one of 4 Ω and one of 8 Ω. A student describes the voltages.",
     ["Each lamp is connected straight across the battery.", "So the voltages across the lamps add up to 12 V.", "So the 8 Ω lamp has the bigger voltage."], 1,
     [o("So each lamp has 12 V across it.", True),
      o("So each lamp has 6 V across it.", why="Halving the voltage is what two identical lamps in series would do. Each parallel lamp has the full 12 V."),
      o("So the 8 Ω lamp has 8 V across it.", why="That shares the 12 V in the ratio of the resistances, which happens in series. Each parallel lamp has the full 12 V."),
      o("So the 8 Ω lamp has 4 V across it.", why="More resistance doesn't mean less voltage here: both lamps are straight across the battery, so each has the full 12 V.")],
     "Parallel components each have the full supply voltage: 12 V across each lamp. Voltages are shared only in series.",
     ["parallel", "voltage"], carried=[2], practice=True, not_with=["S19-10", "S19-16", "S19-17"])
spot("S19-63", "P2.17", 1, "A student explains what happens at a junction.",
     ["At this junction, the incoming current splits into two branches.", "Some of the charge is used up at the junction.", "So the branch currents add up to less than the current flowing in."], 1,
     [o("No charge is lost at the junction.", True),
      o("All the charge goes into the branch with less resistance.", why="Both branches carry current; more goes through the branch with less resistance. No charge is lost."),
      o("The charge always splits equally between the branches.", why="It splits equally only when the branches have the same total resistance. The point is that no charge is lost."),
      o("Some of the charge is stored at the junction.", why="A junction is just where wires meet. It stores no charge, so in = out.")],
     "Charge is not used up or stored at a junction, so the branch currents add up to exactly the current flowing in.",
     ["junction", "charge"], carried=[2], practice=True, not_with=["S19-01", "S19-07"])
spot("S19-64", "P2.7", 2, "A student explains why the lamps in a house are wired in parallel.",
     ["Each lamp is on a separate branch.", "Each lamp gets the full 230 V.", "One switch in the main wire turns each lamp on and off by itself.", "If one lamp breaks, the others stay on."], 2,
     [o("A switch in each branch turns that lamp on and off by itself.", True),
      o("A switch in each branch turns all the lamps on and off together.", why="A switch in one branch only controls the lamp in that branch."),
      o("A switch across each lamp turns all the lamps on and off together.", why="A closed switch across a lamp gives a very low-resistance path and can cause a dangerous short circuit. Each lamp has its own switch in series with it."),
      o("A switch across each lamp turns that lamp on and off by itself.", why="A closed switch across a lamp gives a very low-resistance path and can cause a dangerous short circuit. Connect it in series with the lamp, so that opening it breaks the lamp's circuit.")],
     "A switch in the main wire would turn every lamp on and off together. Each lamp has its own switch, in series with it, in its own branch.",
     ["parallel", "switch"], practice=True, not_with=["S19-20", "S19-24"])

spot("S20-61", "P2.4", 2, "A 1.5 kW heater works on the 230 V mains. Fuses of 3 A, 5 A and 13 A are available. A student works out the current and chooses a fuse.",
     ["P = I × V", "1.5 = I × 230", "I = 1.5 ÷ 230", "I = 0.0065 A", "So a 3 A fuse is the right choice."], 1,
     [o("1500 = I × 230", True), o("150 = I × 230", why="1 kW is 1000 W, so 1.5 kW is 1500 W, not 150 W."),
      o("1500 = I × 0.23", why="1500 W is right, but the 230 V is already in volts, the unit P = I × V needs. Leave it as 230."),
      o("150 = I × 0.23", why="Two slips: 1.5 kW is 1500 W, not 150 W, and the 230 V is already in volts, so leave it as 230.")],
     "Change kW to W first.\nP = 1.5 × 1000\nP = 1500 W\nP = I × V\n1500 = I × 230\nI = 1500 ÷ 230\nI = 6.5 A\nThe fuse should be 13 A.",
     ["power", "kilowatt", "fuse"], carried=[2, 3, 4], practice=True, not_with=["S20-10"])
spot("S20-62", "P2.5", 2, "A television takes 0.5 A from the 230 V mains for 2 hours. A student works out the energy transferred.",
     ["Energy = current × voltage × time", "= 0.5 × 230 × 2 × 60", "= 13 800 J"], 1,
     [o("= 0.5 × 230 × 7200", True),
      o("= 0.5 × 230 ÷ 7200", why="7200 s is right, but time is multiplied: E = I × V × t."),
      o("= 0.5 × 230 × 120", why="120 is the time in minutes. Energy in joules needs the time in seconds: 2 × 60 × 60 = 7200 s."),
      o("= 0.5 × 230 ÷ 120", why="Two slips: time is multiplied (E = I × V × t), and it must be in seconds: 2 × 60 × 60 gives 7200 s, not 120.")],
     "× 60 only changes 2 hours into minutes. For seconds use × 3600.\nt = 2 × 3600\nt = 7200 s\nE = I × V × t\nE = 0.5 × 230 × 7200\nE = 828 000 J",
     ["energy", "time"], carried=[2], practice=True, not_with=["S20-23"])
spot("S20-63", "P2.3", 2, "A student explains why a heater coil gets hot.",
     ["There is a current in the heater coil.", "The coil has resistance.", "The electrons rub against each other, causing friction.", "So energy is transferred and the coil heats up."], 2,
     [o("The electrons collide with the ions.", True),
      o("The electrons collide with each other.", why="The coil heats up because moving electrons transfer energy to the metal ions, which then vibrate more."),
      o("The electrons are used up in the coil.", why="Electrons are not used up: the current is the same all round. They collide with ions."),
      o("The ions collide with each other.", why="The ions stay in place and vibrate. It is the moving electrons that collide with them.")],
     "Electrons collide with the ions in the coil, making them vibrate more, so the temperature rises.",
     ["electron", "ion", "resistance"], practice=True, not_with=["S20-01", "S20-02", "S20-04", "S20-05"])
spot("S20-64", "P2.4", 2, "A 12 V car lamp has a power of 48 W. A student works out the current.",
     ["P = I × V", "48 = I × 12", "I = 12 ÷ 48", "I = 0.25 A"], 2,
     [o("I = 48 ÷ 12", True),
      o("I = 48 − 12", why="I is multiplied by 12, so undo it by dividing by 12, not subtracting."),
      o("I = 48 ÷ 230", why="230 V is the mains voltage. This car lamp works on 12 V, so divide by 12."),
      o("I = 48 × 12", why="Dividing both sides of 48 = I × 12 by 12 gives 48 ÷ 12, not 48 × 12.")],
     "Put the numbers in first, then divide both sides by 12.\nP = I × V\n48 = I × 12\nI = 48 ÷ 12\nI = 4 A",
     ["power", "current"], carried=[3], practice=True)

spot("S21-61", S, 2, "A student explains what a fuse does.",
     ["A fault causes a current many times the fuse rating to flow.", "The fuse wire gets hot and melts.", "This sends the extra current down the earth wire.", "So the appliance is cut off from the supply."], 2,
     [o("This breaks the circuit in the live wire.", True),
      o("This breaks the circuit in the earth wire.", why="The fuse is in the live wire, so that is where the circuit is broken."),
      o("This lowers the current back to normal.", why="The circuit is broken, so the current stops completely."),
      o("This breaks the circuit in the neutral wire.", why="The fuse is in the live wire, so that is where the circuit is broken. A break in the neutral would leave the appliance live.")],
     "When the fuse melts it breaks the circuit in the live wire, so the current stops and the appliance is cut off from the supply.",
     ["fuse", "live wire"], practice=True, not_with=["S21-01", "S21-02", "S21-12", "S21-19"])
spot("S21-62", S, 2, "A student describes a power drill with a plastic case.",
     ["The drill has two independent layers of insulation, including its plastic case.", "Plastic is an electrical insulator.", "So the drill must have an earth wire connected to its case.", "Its wires are covered in plastic too, so it is double insulated."], 2,
     [o("So the case cannot become live, and no earth wire is needed.", True),
      o("So the case can become live, and an earth wire is needed.", why="An insulating case can't become live, so it needs no earth wire."),
      o("So the case cannot become live, but an earth wire is needed.", why="If the case can't become live, an earth wire on it would do nothing. No earth wire is needed."),
      o("So the case can become live, but no earth wire is needed.", why="An insulating case can't become live. That is why no earth wire is needed.")],
     "An insulating case can't become live, so a double-insulated appliance needs no earth wire. It still has a fuse.",
     ["double insulation", "earth wire"], practice=True, not_with=["S21-06", "S21-07", "S21-26", "S21-30", "S21-32"])
spot("S21-63", S, 1, "A student describes a circuit breaker.",
     ["A circuit breaker is connected in the live wire.", "If the current is too high, it melts.", "It can be reset after the fault is fixed."], 1,
     [o("If the current is too high, it switches off automatically.", True),
      o("If the current is too low, it switches off automatically.", why="It switches off when the current is too high, not too low."),
      o("If the voltage is too high, it switches off automatically.", why="It responds to the current, not the voltage: it opens when the current is too high."),
      o("If the voltage is too low, it switches off automatically.", why="It responds to the current, not the voltage: it opens when the current is too high.")],
     "A circuit breaker opens a switch automatically when the current is too high. Nothing melts, so it can be reset.",
     ["circuit breaker"], practice=True, not_with=["S21-08", "S21-09", "S21-18", "S21-20", "S21-33"])
spot("S21-64", S, 2, "A lamp's 3 A fuse melted when a fault made the current too high. The fault has now been repaired. Fuses of 3 A, 5 A and 13 A are available.",
     ["The lamp normally takes about 0.3 A.", "So I will fit a 13 A fuse so it doesn't melt again.", "Then I will plug the lamp back in."], 1,
     [o("So I will fit a 3 A fuse, the smallest rating above 0.3 A.", True),
      o("So I will fit a 5 A fuse, the smallest rating above 3 A.", why="The old fuse melted because of the fault, not because 3 A was too small. The lamp takes 0.3 A, so 3 A is the smallest rating above it."),
      o("So I will fit a 13 A fuse, the standard rating for a plug.", why="13 A is far above the normal 0.3 A, so it might not melt in the next fault. Use the smallest rating above the normal current: 3 A."),
      o("So I will fit a 5 A fuse, the standard rating for a lamp.", why="There is no standard rating for a lamp: work it out. It takes 0.3 A, so the smallest rating above that is 3 A.")],
     "Fit the same rating: the smallest above the normal current (3 A here). A 13 A fuse might not melt in the next fault.",
     ["fuse"], practice=True, not_with=["S21-01"])
