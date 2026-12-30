# Electricity stars S16 (I-V graphs, P2.9), S17 (LDRs and thermistors, P2.11), S18 (Series circuits, P2.8, P2.12, P2.19).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/elec/misconceptions.md).
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Circuits and graphs are described in words: the page draws neither.


def _r(x):
    """Round a computed answer so float noise never shows (answers are exact to 6 decimal places)."""
    return round(x, 6)


def _ohm(x):
    """Resistance for display: 1000 -> 1.0 kΩ, 4700 -> 4.7 kΩ, 470 -> 470 Ω."""
    x = float(x)
    return ("%.1f kΩ" % (x / 1000)) if x >= 1000 else ("%g Ω" % x)


def f(x):
    """Number from a display string such as "0.30"."""
    return float(x)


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


def work(ids, fb, f=None):
    """Worked working after split(): fb sets the steps out one per line; f(v) adds the fields the steps use to each variant."""
    for it in items:
        if it["id"] in ids.split():
            it["feedback"] = fb
            for v in (it["variants"] if f else []):
                v.update(f(v))


def _split_by(item_id, notes=("easier numbers", "medium numbers", "harder numbers"), levels=(1, 2, 3)):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].startswith(item_id):
            for v in it["variants"]:
                v.pop("_b", None)


# =====================================================================
# S16 I-V graphs (P2.9: how current varies with voltage for wires, resistors, filament lamps and diodes; the practical)
# =====================================================================
mcq("S16-01", "P2.9", 1,
    "A student plots current (vertical axis) against voltage (horizontal axis) for a fixed resistor kept at a constant temperature. What does the graph look like?",
    [o("A straight line through the origin", True),
     o("A straight line that misses the origin", why="With no voltage across the resistor there is no current, so the line must pass through (0, 0)."),
     o("A curved line through the origin", why="A curve is what a filament lamp gives, because it heats up. A resistor at constant temperature has a constant resistance, so its line is straight."),
     o("A curved line that misses the origin", why="No voltage means no current, so the graph passes through (0, 0). And a constant resistance gives a straight line, not a curve.")],
    "A fixed resistor (or a wire) at constant temperature: a straight line through the origin. Current is directly proportional to voltage.",
    ["I-V graph", "fixed resistor", "directly proportional"], not_with=["S16-16", "S16-02", "S16-18", "S16-22", "S16-64"])

cols("S16-02", "P2.9", 1,
     "The current-voltage (I-V) graph of each component is described, with current on the vertical axis and voltage on the horizontal axis. Choose one shape in each column.",
     [("Fixed resistor", [o("A straight line through the origin", True),
                          o("A curve that gets less steep as the voltage rises", why="That is a filament lamp: it heats up and its resistance rises. A fixed resistor at constant temperature gives a straight line."),
                          o("Almost no current until a small forward voltage, then a steep rise; none in reverse", why="That is a diode. A resistor lets current through equally well in both directions.")]),
      ("Filament lamp", [o("A curve that gets less steep as the voltage rises", True),
                         o("A straight line through the origin", why="The filament heats up as the current rises, so its resistance rises and the graph bends over."),
                         o("Almost no current until a small forward voltage, then a steep rise; none in reverse", why="That is a diode. A lamp conducts in both directions.")]),
      ("Diode", [o("Almost no current until a small forward voltage, then a steep rise; none in reverse", True),
                 o("A straight line through the origin", why="That is a fixed resistor. A diode lets current through in one direction only."),
                 o("A curve that gets less steep as the voltage rises", why="That is a filament lamp. A diode lets current through in one direction only.")])],
     "Resistor or wire: straight line through the origin. Filament lamp: a curve that gets less steep (resistance rises as it heats up). Diode: current in one direction only.",
     ["I-V graph", "filament lamp", "diode"], not_with=["S16-01", "S16-05", "S16-17", "S16-22", "S16-16", "S16-18", "S16-64"])

typed("S16-03", "P2.9", 1, "Which component lets a current pass through it in one direction only?", "One or two words",
      ["diode", "diodes", "a diode", "LED", "LEDs", "an LED", "light emitting diode", "light-emitting diode", "light emitting diodes",
       "light-emitting diodes", "rectifier", "rectifier diode", "semiconductor diode"],
      ["resistor", "fixed resistor", "filament lamp", "lamp", "thermistor", "LDR", "LDRs", "variable resistor", "switch"],
      ["Diode", "diod", "doide", "a diode", "LED", "LEDs", "light emitting diode", "light emitting diodes", "rectifier"],
      ["resistor", "lamp", "filament lamp", "thermistor", "switch", "fuse"],
      "A diode lets current through in one direction only: in reverse its resistance is very high. An LED is a diode too.",
      ["diode"],
      rw={"resistor": "A resistor lets current through equally well both ways.",
          "fixed resistor": "A resistor lets current through equally well both ways.",
          "filament lamp": "A lamp conducts both ways: its I-V graph has the same shape for negative voltages.",
          "lamp": "A lamp conducts both ways: its I-V graph has the same shape for negative voltages.",
          "thermistor": "A thermistor's resistance depends on temperature, not on the direction of the current.",
          "LDR": "An LDR's resistance depends on light, not on the direction of the current.",
          "switch": "A closed switch lets current through both ways; an open one stops it both ways."}, not_with=["S16-02", "S16-12", "S16-20", "S16-25", "S16-17", "S16-62"])

twotier("S16-04", "P2.9", 2, "The voltage across a filament lamp is increased from 1 V to 6 V.",
        "What happens to the resistance of the lamp?",
        [o("It increases", True),
         o("It decreases", why="The filament gets hotter, and a hotter metal has a higher resistance."),
         o("It stays the same", why="That is true for a fixed resistor at constant temperature. The filament heats up, so its resistance rises.")],
        "Why?",
        [o("The filament gets hotter as the current through it rises.", True, sup="It increases"),
         o("The current falls at higher voltages, as the graph bends over.", why="The current still rises, just more slowly. The graph gets less steep, it doesn't go down.", sup="It increases"),
         o("The graph gets steeper, so the current rises more quickly.", why="The lamp's graph gets less steep, not steeper: each extra volt adds less current.", sup="It decreases"),
         o("The voltage and current rise together, so their ratio is fixed.", why="Both rise, but not in proportion: the current rises less and less for each extra volt.", sup="It stays the same")],
        "As the current rises the filament gets hotter. A hotter metal has more resistance, so the I-V graph gets less steep.",
        ["filament lamp", "resistance", "temperature"], not_with=["S16-05", "S16-21", "S16-24"])

mcq("S16-05", "P2.9", 2,
    "A student measures the current through a filament lamp as the voltage rises from 0 to 12 V. Which statement describes how the current changes?",
    [o("The current increases at a decreasing rate.", True),
     o("The current decreases at higher voltages.", why="The current keeps rising all the way up; it just rises less for each extra volt. Saying it decreases scores nothing in the exam."),
     o("The current rises by the same amount for each volt.", why="That is a straight line, like a fixed resistor. The lamp's graph curves because the filament's resistance rises as it heats up."),
     o("The current stays the same above a few volts.", why="The current keeps rising all the way up, just by less for each extra volt. The graph gets less steep but never goes flat.")],
    "For a filament lamp the current always increases with voltage, but at a decreasing rate: the graph gets less steep.",
    ["filament lamp", "I-V graph"], not_with=["S16-02", "S16-04", "S16-21", "S16-24"])

cols("S16-06", "P2.9", 1,
     "A student sets up a circuit with a variable resistor to measure the current through a component and the voltage across it. How should each meter be connected? Choose one answer in each column.",
     [("Ammeter", [o("In series with the component", True),
                   o("In parallel with the component", why="An ammeter measures the current through the component, so the same current must pass through both: connect it in series."),
                   o("In parallel with the variable resistor", why="An ammeter must be in series so the component's current passes through it.")]),
      ("Voltmeter", [o("In parallel with the component", True),
                     o("In series with the component", why="A voltmeter measures the voltage across the component, so it goes across it, in parallel. In series its very high resistance would make the current extremely small."),
                     o("In parallel with the variable resistor", why="That measures the voltage across the variable resistor, not across the component.")])],
     "Ammeter in series with the component; voltmeter in parallel with (across) the component.",
     ["ammeter", "voltmeter", "series", "parallel"], not_with=["S16-08", "S16-10", "S16-27", "S16-63"])

mcq("S16-07", "P2.9", 2, "Why is a variable resistor included in the circuit for an I-V investigation?",
    [o("To change the current, so that a range of readings can be taken", True),
     o("To keep the current constant, so that the test is fair", why="The point is to get many different currents and voltages to plot. Changing the variable resistor changes the current."),
     o("To vary the supply voltage while keeping the current constant", why="The supply voltage can stay fixed. Adjusting the variable resistor changes the current and the voltage across the component."),
     o("To reverse the current, so that negative readings can be taken", why="A variable resistor can't reverse the current. To get negative readings you swap the connections to the component.")],
    "The variable resistor changes the current in the circuit, and so the voltage across the component, giving a range of readings for the graph.",
    ["variable resistor", "I-V graph"], not_with=["S16-09"])

multi("S16-08", "P2.9", 2,
      "A student connects a 12 V filament lamp, an ammeter and a variable resistor in series with a 12 V supply, to investigate the lamp's I-V graph. Which of these are good practice? Choose all that apply.",
      [o("Measure the voltage across the lamp with a voltmeter", True),
       o("Take readings over a wide range of voltages", True),
       o("Repeat each reading and find the mean", True),
       o("Read the voltage from the dial on the power supply", why="The dial doesn't give the voltage across the lamp: some of the supply voltage is across the other components. Measure it with a voltmeter."),
       o("Keep the voltage below 1 V so the lamp stays cool", why="This covers only a small part of the lamp's working range. Take readings up to its rated voltage."),
       o("Use the same voltage for every reading, for a fair test", why="The voltage is the thing you change. Keep the same lamp, and change the voltage to get a range of readings for the graph.")],
      "Measure V with a voltmeter across the lamp and I with an ammeter in series; take many readings over a wide range of voltages; repeat each reading, find the means and plot I against V.",
      ["voltmeter", "range", "I-V graph"], not_with=["S16-06", "S16-10", "S16-27", "S16-63"])

typed("S16-09", "P2.9", 1, "In an I-V investigation with a fixed-voltage supply, which component is added in series so that the current can be changed by hand?", "One or two words",
      ["variable resistor", "a variable resistor", "rheostat", "a rheostat", "potentiometer", "variable resister",
       "variable resistance", "adjustable resistor", "rheostat (variable resistor)", "variable resistor (rheostat)", "variable resistors"],
      ["resistor", "fixed resistor", "thermistor", "LDR", "switch", "ammeter", "voltmeter", "fuse"],
      ["variable resistor", "Variable Resistor", "varible resistor", "variable resister", "rheostat", "a variable resistor",
       "variable resistance", "adjustable resistor", "a rheostat (variable resistor)"],
      ["resistor", "thermistor", "switch", "ammeter", "LDR", "fuse"],
      "A variable resistor (rheostat) in series lets you change the current, so you get a range of readings.",
      ["variable resistor"],
      rw={"resistor": "A fixed resistor can't be changed. Say a variable resistor.",
          "fixed resistor": "A fixed resistor can't be changed. Say a variable resistor.",
          "thermistor": "A thermistor responds to temperature. A variable resistor lets you adjust the current directly with a knob or slider.",
          "LDR": "An LDR's resistance depends on light. Use a variable resistor to set the current.",
          "switch": "A switch only turns the current on or off. A variable resistor changes its size.",
          "ammeter": "An ammeter measures the current; it doesn't change it.",
          "voltmeter": "A voltmeter measures the voltage; it doesn't change the current.",
          "fuse": "A fuse protects the circuit; it doesn't change the current."}, not_with=["S16-06"])

spot("S16-10", "P2.9", 2, "A student uses a filament lamp and a variable resistor in series with a fixed-voltage supply to collect readings for the lamp's I-V graph.",
     ["Connect an ammeter in series with the lamp.",
      "Connect a voltmeter in parallel with the lamp.",
      "Adjust the variable resistor, and read the lamp voltage from the supply dial.",
      "Record the current shown on the ammeter."], 2,
     [o("Adjust the variable resistor, and read the lamp voltage from the voltmeter.", True),
      o("Adjust the variable resistor, and read the lamp voltage from the ammeter.", why="An ammeter measures current. The voltage across the lamp is read from the voltmeter."),
      o("Adjust the variable resistor, and read the lamp voltage from its scale.", why="The variable resistor's scale shows its setting, not the voltage across the lamp. Read that from the voltmeter."),
      o("Adjust the variable resistor, and read the lamp voltage from the supply's label.", why="The label gives the supply voltage. Some of it is across the variable resistor, so read the lamp voltage from the voltmeter.")],
     "This is a common mistake: the supply dial is not the voltage across the lamp. Read the voltage across the lamp from the voltmeter connected across it.",
     ["voltmeter", "filament lamp"], not_with=["S16-06", "S16-08", "S16-27", "S16-63"])

cols("S16-12", "P2.9", 2,
     "A student measures the current through three components, X, Y and Z. A minus sign means the reverse direction. "
     "X: 0.10 A at 1.0 V, 0.20 A at 2.0 V and −0.20 A at −2.0 V. "
     "Y: 0.32 A at 2.0 V, 0.45 A at 4.0 V and −0.32 A at −2.0 V. "
     "Z: 0.15 A at 1.0 V, 0.60 A at 2.0 V and 0 A at −2.0 V. "
     "Which type of component is each one? Choose one answer in each column.",
     [("Component X", [o("Fixed resistor", True), o("Filament lamp", why="X's current doubles when the voltage doubles: directly proportional, so its resistance is constant."), o("Diode", why="X conducts in reverse too (−2.0 V gives −0.20 A), so it isn't a diode.")]),
      ("Component Y", [o("Filament lamp", True), o("Fixed resistor", why="Doubling Y's voltage from 2.0 V to 4.0 V doesn't double the current: its resistance is rising."), o("Diode", why="Y conducts in reverse (−2.0 V gives −0.32 A), so it isn't a diode.")]),
      ("Component Z", [o("Diode", True), o("Fixed resistor", why="Z gives no current in reverse. A resistor conducts both ways."), o("Filament lamp", why="Z gives no current in reverse. A lamp conducts both ways.")])],
     "Proportional both ways: resistor. Rising less and less, same both ways: filament lamp. No current in reverse: diode.",
     ["fixed resistor", "filament lamp", "diode"])

twotier("S16-13", "P2.9", 3,
        "Two fixed resistors, P and Q, are tested. On a graph of current (vertical) against voltage (horizontal) both give straight lines through the origin. P's line is steeper than Q's.",
        "Which resistor has the larger resistance?",
        [o("Q", True),
         o("P", why="A steeper line means more current for each volt, so less resistance. Q has the larger resistance."),
         o("They are the same", why="The lines have different slopes, so for the same voltage they carry different currents: their resistances differ.")],
        "Why?",
        [o("At the same positive voltage, Q has the smaller current.", True, sup="Q"),
         o("A steeper line on this graph means a larger resistance.", why="With current on the vertical axis, steeper means more current per volt: less resistance.", sup="P"),
         o("P has the larger current, so it gets hotter and its resistance rises.", why="Both lines are straight, so neither resistance is changing as the current rises.", sup="P"),
         o("Both lines are straight, so both have the same resistance.", why="Straight means each resistance is constant, not that they are equal. The slopes differ.", sup="They are the same")],
        "V = I × R, so at the same positive voltage, the resistor with the smaller current has the larger resistance. Its line on an I-V graph is less steep.",
        ["resistance", "I-V graph"])

mcq("S16-14", "P2.9", 2,
    "A student has plotted the I-V graph of a filament lamp for positive voltages. The connections to the lamp are then reversed. What does the graph look like for negative voltages?",
    [o("The same curve, with negative currents of equal size", True),
     o("The same curve, with negative currents of larger size", why="The lamp behaves the same both ways: at −6 V the current has the same size as at +6 V, just reversed."),
     o("A straight line, with negative currents of equal size", why="The filament heats up whichever way the current flows, so its resistance rises and the graph still curves."),
     o("A straight line, with negative currents of larger size", why="The filament doesn't stay cool in reverse. It heats up whichever way the current flows, so the graph curves and the currents are the same size as before.")],
    "A filament lamp behaves the same both ways. At −6 V the current has the same size as at +6 V, but is negative, so the curve has the same shape for negative voltages.",
    ["filament lamp", "I-V graph"])

mcq("S16-15", "P2.9", 2, "How should a student use an I-V graph to find the resistance of a filament lamp at 4.0 V?",
    [o("Divide 4.0 V by the current read at 4.0 V", True),
     o("Divide 4.0 V by the gradient of the curve at 4.0 V", why="The gradient isn't used to find resistance here. Read the current at 4.0 V, then use V = I × R."),
     o("Multiply 4.0 V by the current read at 4.0 V", why="Voltage × current gives the power, not the resistance."),
     o("Find the gradient of the curve at 4.0 V", why="For a curve the gradient isn't the resistance. Use one point and V = I × R.")],
    "Read the current at 4.0 V, put both values into V = I × R, then divide 4.0 by the current. The gradient of the I-V curve at that point does not give this resistance.",
    ["resistance", "filament lamp"], not_with=["S16-61"])

mcq("S16-16", "P2.9", 1,
    "A metal wire is kept at a constant temperature. How does the current through it change as the voltage across it increases?",
    [o("The current is directly proportional to the voltage.", True),
     o("The current is inversely proportional to the voltage.", why="Inversely proportional would mean the current falls as the voltage rises. It rises."),
     o("The current is proportional to the square of the voltage.", why="That would give a curve getting steeper. A constant resistance gives a straight line: current proportional to voltage."),
     o("The current is independent of the voltage.", why="A bigger voltage pushes a bigger current through the same resistance.")],
    "At constant temperature a wire's resistance doesn't change, so doubling the voltage doubles the current: directly proportional.",
    ["directly proportional", "resistance"], not_with=["S16-01", "S16-02", "S16-18", "S16-22", "S16-64"])

mcq("S16-17", "P2.9", 2, "The voltage across a diode is slowly increased from zero in the forward direction. How does the current change?",
    [o("Almost none at first, then a steep rise", True),
     o("A steady rise, in proportion to the voltage", why="That is a fixed resistor. A diode lets almost no current through until the voltage reaches a small value."),
     o("A quick rise to begin with, then it levels off", why="That is more like a filament lamp. A diode's current starts near zero, then rises steeply."),
     o("Hardly any, whatever the voltage", why="That is a diode in reverse. In the forward direction, once past a small voltage, the current rises steeply.")],
    "In the forward direction, almost no current flows at first. Once the forward voltage is large enough, the current rises steeply. In reverse, almost no current flows.",
    ["diode", "I-V graph"], not_with=["S16-02", "S16-25", "S16-03", "S16-20", "S16-62"])

typed("S16-18", "P2.9", 2,
      "A component's I-V graph is a straight line through the origin. What can you say about its resistance as the voltage changes?", "One word or a short phrase",
      ["constant", "it is constant", "stays constant", "the same", "stays the same", "it stays the same", "does not change", "doesn't change",
       "it does not change", "it doesn't change", "unchanged", "fixed", "it is fixed", "remains constant", "remains the same", "never changes", "no change",
       "constant resistance", "same", "it stays constant", "it is the same", "it's the same", "it's constant", "its constant", "it remains constant",
       "the resistance is constant", "resistance is constant", "resistance constant", "resistance stays the same", "the resistance stays the same",
       "resistance stays constant", "the resistance stays constant", "resistance does not change", "resistance doesn't change", "the resistance doesn't change",
       "the resistance does not change", "resistance remains constant", "resistance remains the same", "resistance is the same", "the resistance is the same",
       "resistance is fixed", "remains unchanged", "it remains unchanged", "stays the same throughout", "constant throughout", "the same throughout",
       "it doesn't change, it stays constant", "it does not change, it stays constant", "it doesn't change it stays the same", "it stays the same throughout",
       "it is constant throughout", "resistance is unchanged", "the resistance is unchanged", "does not change it is constant",
       "it does not change as the voltage changes", "does not change as the voltage changes", "the resistance does not change as the voltage changes",
       "it does not change with voltage", "does not change with the voltage", "it does not change when the voltage changes"],
      ["increases", "decreases", "zero", "it increases", "it decreases", "proportional", "goes up", "goes down", "changes", "it changes", "infinite",
       "it doesnt stay the same", "doesnt stay the same", "it doesnt stay constant", "doesnt stay constant", "it does not stay the same", "does not stay constant",
       "it increases by the same amount", "increases by the same amount", "it goes up by the same amount", "it increases at the same rate",
       "the current stays the same", "current stays the same"],
      ["constant", "Constant", "constnat", "stays the same", "doesn't change", "it does not change", "unchanged", "it is constant",
       "it is the same", "it's constant", "the resistance is constant", "resistance stays the same", "remains unchanged", "stays the same throughout",
       "it doesn't change, it stays constant", "fixed",
       "it is constant as the voltage changes", "it stays the same as the voltage changes", "constant as voltage changes", "the same at all voltages",
       "same at every voltage", "constant at all voltages", "it's constant throughout", "it stays the same as the voltage increases",
       "the resistance does not change as the voltage changes", "it doesn't change when the voltage changes", "it's constant because V/I is the same",
       "constant, the current is proportional to the voltage"],
      ["increases", "decreases", "zero", "it increases", "goes down", "proportional", "changes",
       "it is not constant", "not the same", "it isn't constant", "it isn't the same", "the resistance is not constant", "doesn't stay the same",
       "it increases by the same amount", "it increases at a constant rate", "it changes at a steady rate", "it is directly proportional",
       "it is never constant", "it gets steadily bigger at a constant speed", "the current stays the same", "it keeps increasing at a constant speed"],
      "A straight line through the origin means V ÷ I is the same at every non-zero voltage: the resistance is constant.",
      ["resistance", "I-V graph"],
      rw={"increases": "A rising resistance would make the line bend over, like a filament lamp.",
          "it increases": "A rising resistance would make the line bend over, like a filament lamp.",
          "goes up": "A rising resistance would make the line bend over, like a filament lamp.",
          "decreases": "A falling resistance would make the line bend upwards.",
          "it decreases": "A falling resistance would make the line bend upwards.",
          "goes down": "A falling resistance would make the line bend upwards.",
          "zero": "The line has a finite positive gradient, so the resistance is positive and constant.",
          "the current stays the same": "The current rises in proportion to the voltage. It is the resistance that stays the same.", "current stays the same": "The current rises in proportion to the voltage. It is the resistance that stays the same.",
          "proportional": "The current is proportional to the voltage. The resistance itself is constant.",
          "changes": "V ÷ I is the same at every point on a straight line through the origin, so it doesn't change.",
          "it changes": "V ÷ I is the same at every point on a straight line through the origin, so it doesn't change.",
          "it doesnt stay the same": "V ÷ I is the same at every point on a straight line through the origin, so it does stay the same.",
          "doesnt stay the same": "V ÷ I is the same at every point on a straight line through the origin, so it does stay the same.",
          "it doesnt stay constant": "V ÷ I is the same at every point on a straight line through the origin, so it does stay constant.",
          "doesnt stay constant": "V ÷ I is the same at every point on a straight line through the origin, so it does stay constant.",
          "it does not stay the same": "V ÷ I is the same at every point on a straight line through the origin, so it does stay the same.",
          "does not stay constant": "V ÷ I is the same at every point on a straight line through the origin, so it does stay constant.",
          "it increases by the same amount": "That describes the current, which rises by the same amount for each volt. The resistance doesn't change.",
          "increases by the same amount": "That describes the current, which rises by the same amount for each volt. The resistance doesn't change.",
          "it goes up by the same amount": "That describes the current, which rises by the same amount for each volt. The resistance doesn't change.",
          "it increases at the same rate": "That describes the current, which rises by the same amount for each volt. The resistance doesn't change."},
      accept_if=[["constant"], ["same"], ["unchanged"], ["fixed"], ["steady"], ["doesnt", "change"], ["dont", "change"]],
      reject_words=["not", "isnt", "arent", "amount", "rate", "never", "bigger", "increasing", "speed"], not_with=["S16-01", "S16-02", "S16-16", "S16-22", "S16-64"])

mcq("S16-19", "P2.9", 2, "When measuring the I-V graph of a fixed resistor, why should the current be switched off between readings?",
    [o("So the resistor does not heat up and change its resistance", True),
     o("So the ammeter can reset itself to zero between readings", why="An ammeter doesn't need resetting. The risk is the resistor warming up, which changes its resistance."),
     o("So the voltmeter can be checked against the supply voltage", why="That isn't why. The risk is the resistor warming up, which changes its resistance."),
     o("So the current can change direction for the next reading", why="Switching off doesn't reverse the current. It reduces heating between readings.")],
    "A current can heat the resistor and change its resistance. Switching off between readings helps keep its temperature constant.",
    ["resistance", "temperature"])

mcq("S16-20", "P2.9", 3,
    "A diode and a resistor are connected in series to an a.c. supply. The peak voltage is much bigger than the voltage the diode needs to conduct. Which describes the current in the resistor?",
    [o("It flows one way only, for about half of the time.", True),
     o("It flows one way only, for all of the time.", why="The a.c. supply pushes the current each way in turn. When it pushes the wrong way, the diode stops it, so there is no current for that half."),
     o("It flows both ways, for about half of the time.", why="The diode never lets current through in reverse, so the current only ever flows one way."),
     o("It flows both ways, for all of the time.", why="That is what would happen without the diode. The diode blocks the reverse half of each cycle.")],
    "a.c. changes direction again and again. A diode lets the current through in one direction only, so the current flows one way, for about half of each cycle.",
    ["diode", "a.c."], not_with=["S16-03", "S16-17", "S16-25", "S16-62"])

spot("S16-21", "P2.9", 2, "A student describes the I-V graph of a filament lamp.",
     ["At low voltages the graph is almost a straight line.",
      "As the voltage rises, each extra volt adds less current.",
      "So the resistance of the filament decreases.",
      "This is because the filament gets hotter."], 2,
     [o("So the resistance of the filament increases.", True),
      o("So the resistance of the filament stays the same.", why="A constant resistance gives a straight line, with the same extra current for each volt. Here each volt adds less, so the resistance increases."),
      o("So the gradient of the graph increases.", why="Less extra current for each volt means the graph gets less steep: its gradient falls. It's the resistance that increases."),
      o("So the gradient of the graph stays the same.", why="A constant gradient is a straight line. Each extra volt adds less current, so the graph gets less steep, and the resistance increases.")],
     "Less current for each extra volt means a bigger resistance. The filament gets hotter, so its resistance increases.",
     ["filament lamp", "resistance"], not_with=["S16-24", "S16-04", "S16-05"])

multi("S16-22", "P2.9", 1,
      "Which of these have an I-V graph that is a straight line through the origin? Choose all that apply.",
      [o("Fixed resistor kept at a constant temperature", True),
       o("Metal wire kept at a constant temperature", True),
       o("Diode kept at a constant temperature", why="Keeping a diode at a constant temperature doesn't change how it works: almost no current in reverse, so its graph is not a straight line."),
       o("Filament lamp tested over a range of voltages up to its rated voltage", why="In use the filament heats up as the current rises, so its resistance rises and the graph curves."),
       o("LED tested over a range of safe forward and reverse voltages", why="An LED is a diode: almost no current in reverse, so its graph is not a straight line.")],
      "Fixed resistors and metal wires at constant temperature: straight line through the origin. A lamp's filament heats up, so its graph curves. Diodes, including LEDs, conduct much more readily in one direction than the other.",
      ["fixed resistor", "I-V graph"], not_with=["S16-02", "S16-01", "S16-16", "S16-18", "S16-64"])

mcq("S16-23", "P2.9", 3,
    "A student measures the current through an unknown component at 0.5 V, 1.0 V and 1.5 V. The three points lie close to a straight line through the origin. The component is either a fixed resistor or a filament lamp. Which change is most likely to make the difference clear?",
    [o("Take more readings at higher voltages", True),
     o("Repeat the three readings and find the means", why="Repeats reduce random uncertainty, but they don't extend the voltage range."),
     o("Draw a straight line through the points and the origin", why="Drawing a straight line assumes the relationship you are trying to test."),
     o("Use a more precise voltmeter for the readings", why="Greater precision may help, but a wider voltage range is more likely to show the effect of the filament heating up.")],
    "A filament lamp's graph is nearly straight at low voltages. More readings across a wider range of voltages show whether it curves.",
    ["filament lamp", "range"])

typed("S16-24", "P2.9", 2,
      "The resistance of a filament lamp rises as the current through it rises. Which property of the filament increases and causes this?", "One word or a short phrase",
      ["temperature", "its temperature", "temp", "the temperature", "how hot it is", "hotness", "temperature of the filament", "filament temperature",
       "hotter", "it gets hotter", "gets hotter", "the filament gets hotter", "temperature rises", "its temperature rises",
       "the temperature rises", "temperature goes up", "temperature increases", "its temperature increases", "the temperature increases", "temperature increased", "its temperature goes up",
       "higher temperature", "a higher temperature", "it heats up", "heats up", "the filament heats up", "rise in temperature",
       "it gets hot", "gets hot", "the filament gets hot", "hot", "its temp", "the temp", "temperature of it", "it heats",
       "warmer", "it gets warmer"],
      ["current", "voltage", "brightness", "length", "power", "light", "energy", "charge", "thickness",
       "heat", "its heat", "heat increases", "the heat of the filament", "the heat goes up", "more heat", "its heat increases"],
      ["temperature", "Temperature", "temprature", "tempreture", "its temperature", "temp", "hotter", "it gets hotter",
       "temperature rises", "its temperature rises", "higher temperature",
       "it gets hot", "gets hot", "the filament gets hot", "hot", "its temp", "the temp", "temperature of it", "it heats",
       "the filament's temperature goes up", "it gets very hot", "it heats up a lot",
       "how hot the filament is", "it warms up"],
      ["current", "voltage", "brightness", "length", "power", "energy", "temperature decreases", "temperature falls", "it gets colder", "lower temperature",
       "it gets less hot", "not its temperature", "the temperature goes down", "it cools down", "less heat", "temperature stays the same", "temperature is constant", "it never gets hotter",
       "heat", "its heat", "heat increases", "the heat of the filament", "the heat goes up"],
      "A bigger current heats the filament. The hotter the metal, the higher its resistance, so the I-V graph gets less steep.",
      ["filament lamp", "temperature", "resistance"],
      rw={"current": "The current is in the question. What does it do to the filament? It raises its temperature.",
          "voltage": "Say what changes in the filament itself: its temperature.",
          "brightness": "It does glow brighter, but brightness isn't the cause. The cause is its higher temperature.",
          "light": "It does give out more light, but that isn't the cause. The cause is its higher temperature.",
          "power": "The power does rise, and that heats it. The property that sets the resistance is its temperature.",
          "energy": "Energy is transferred to the filament, and that raises its temperature. Temperature is the property that sets the resistance.",
          "length": "Any change in length is tiny. The cause is its higher temperature.",
          "thickness": "Heating changes the filament's size only slightly. The main cause is the rise in temperature.",
          "charge": "The filament doesn't store charge. The cause is its higher temperature.",
          "heat": "Heat is energy being transferred. The property that rises is its temperature.",
          "its heat": "Heat is energy being transferred. The property that rises is its temperature.",
          "heat increases": "Heat is energy being transferred. The property that rises is its temperature.",
          "the heat of the filament": "Heat is energy being transferred. The property that rises is its temperature.",
          "the heat goes up": "Heat is energy being transferred. The property that rises is its temperature.",
          "more heat": "Heat is energy being transferred. The property that rises is its temperature.",
          "its heat increases": "Heat is energy being transferred. The property that rises is its temperature."},
      not_with=["S16-21", "S16-04", "S16-05"],
      accept_if=[["temperature"], ["temp"], ["hot"], ["hotter"], ["heats"], ["heating"], ["warm"], ["warmer"], ["warms"]],
      reject_words=["not", "less", "lower", "decrease", "decreases", "decreased", "fall", "falls", "fell", "drop", "drops", "down", "colder", "cooler", "cools", "cold", "cool", "loses", "loss", "same", "constant", "never", "stays", "doesnt", "dont"])

cols("S16-25", "P2.9", 1, "How big is the resistance of a diode in each direction? Choose one answer in each column.",
     [("Forward direction (once past a small voltage)", [o("Low", True), o("Very high", why="Forwards, once past a small voltage, a diode conducts well: its resistance is low."),
                                                         o("Zero", why="Zero resistance would mean no voltage across the diode when it conducts. A real conducting diode has a small voltage across it.")]),
      ("Reverse direction", [o("Very high", True), o("Low", why="In reverse a diode lets almost no current through: its resistance is very high."),
                             o("Zero", why="Zero resistance would let current flow readily in reverse. A diode has a very high reverse resistance.")])],
     "A diode has a low resistance forwards and a very high resistance in reverse, so current flows one way only.",
     ["diode", "resistance"], not_with=["S16-17", "S16-03", "S16-20", "S16-62"])

mcq("S16-26", "P2.9", 3,
    "A fixed resistor and a filament lamp each carry 0.30 A when the voltage across them is 3.0 V. Which carries the bigger current when the voltage across each is 6.0 V?",
    [o("The fixed resistor", True),
     o("The filament lamp", why="The lamp gets hotter at 6.0 V, so its resistance rises and its current is less than double. The resistor's current doubles to 0.60 A."),
     o("They carry the same current", why="They carry equal currents at 3.0 V. At 6.0 V the hotter filament has a higher resistance, so the lamp carries less current than the fixed resistor.")],
    "The resistor's current doubles to 0.60 A. The lamp's resistance rises as it heats, so its current is less than 0.60 A.",
    ["filament lamp", "fixed resistor", "resistance"])

typed("S16-27", "P2.9", 1, "Which meter is connected across a component to measure the voltage across it?", "One word",
      ["voltmeter", "volt meter", "a voltmeter", "voltmeters", "multimeter", "digital multimeter", "multimeter set to voltage", "multimeter on the voltage setting", "multimeter in voltage mode", "voltmeter in parallel", "a voltmeter in parallel", "voltmeter across it",
       "a voltmeter across it", "voltmeter in parallel with it", "a voltmeter in parallel with it", "voltmeter connected in parallel",
       "a voltmeter connected in parallel", "voltmeter in parallel with the component", "a voltmeter in parallel with the component"],
      ["ammeter", "galvanometer", "ohmmeter", "volts", "potentiometer", "voltmeter in series", "a voltmeter in series"],
      ["Voltmeter", "voltmetre", "volt meter", "votlmeter", "a voltmeter", "a voltmeter in parallel", "voltmeter in parallel", "voltmeter across it"],
      ["ammeter", "ohmmeter", "galvanometer", "amp meter"],
      "Use a voltmeter, or a multimeter set to measure voltage, connected in parallel with the component.",
      ["voltmeter", "parallel"],
      rw={"ammeter": "An ammeter measures current and goes in series. Voltage is measured with a voltmeter.",
                    "galvanometer": "A galvanometer detects small currents. Voltage is measured with a voltmeter.",
          "ohmmeter": "An ohmmeter measures resistance. Voltage is measured with a voltmeter.",
          "volts": "Volts is the unit. The meter is a voltmeter.",
          "potentiometer": "A potentiometer is a kind of variable resistor. Voltage is measured with a voltmeter.",
          "voltmeter in series": "Right meter, but it goes across the component, in parallel. In series its very high resistance would make the current extremely small.",
          "a voltmeter in series": "Right meter, but it goes across the component, in parallel. In series its very high resistance would make the current extremely small."},
      not_with=["S16-06", "S16-08", "S16-10", "S16-63"])

# ---- S16 calculations from I-V readings ----
S16R = ([("fixed resistor", 10, 2, "A", 2, 0), ("filament lamp", 12, 3, "A", 3, 0), ("fixed resistor", 8, 4, "A", 4, 0)]
        + [("filament lamp", "6.0", "0.25", "A", "0.25", 1), ("fixed resistor", "4.5", "0.30", "A", "0.30", 1), ("fixed resistor", "3.6", "0.12", "A", "0.12", 1)]
        + [("fixed resistor", "2.4", 150, "mA", "0.150", 2), ("filament lamp", "1.5", 60, "mA", "0.060", 2), ("fixed resistor", "5.0", 20, "mA", "0.020", 2)])
numeric("S16-30", "P2.9", 2,
        "In an I-V investigation, the current through a {comp} is {I} {u} when the voltage across it is {V} V. What is its resistance at this voltage?", "Ω",
        [{"comp": c, "V": v, "I": i, "u": u, "Ia": ia, "answer": _r(f(v) / f(ia)), "_b": b} for c, v, i, u, ia, b in S16R],
        "V = I × R, using the current in amps (1 mA is 0.001 A): substitute, then divide the voltage by the current. For a lamp this gives its resistance at that voltage only.",
        ["resistance", "milliamp"], wrong_from=["Ia/V", "V*Ia", "V/I"])
_split_by("S16-30", notes=("whole numbers", "decimals", "current in mA"))
_f30 = lambda v: {"Vn": v["V"], "In": v["I"], "ans": g(v["answer"])}
work("S16-30a S16-30b", "V = I × R\n{V} = {I} × R\nR = {Vn} ÷ {In}\nR = {ans} Ω\nFor a filament lamp this is its resistance at this voltage only.", _f30)
work("S16-30c", "Change mA to A first.\nI = {I} ÷ 1000\nI = {Ia} A\nV = I × R\n{V} = {Ia} × R\nR = {V} ÷ {Ia}\nR = {ans} Ω\nFor a filament lamp this is its resistance at this voltage only.", _f30)

S16P = ([("1.5", "0.20", "A", "3.0", 0), ("2.0", "0.30", "A", "6.0", 0), ("4.0", "0.50", "A", "2.0", 0)]
        + [("2.0", "0.40", "A", "5.0", 1), ("3.0", "0.24", "A", "4.5", 1), ("5.0", "0.60", "A", "8.0", 1)]
        + [("1.2", 30, "mA", "4.0", 2), ("2.5", 50, "mA", "6.0", 2), ("4.0", 16, "mA", "9.0", 2)])
numeric("S16-31", "P2.9", 2,
        "A fixed resistor is kept at a constant temperature. The current through it is {I1} {u} when the voltage across it is {V1} V. What is the current when the voltage across it is {V2} V?", "{u}",
        [{"V1": v1, "I1": i1, "u": u, "V2": v2, "answer": _r(f(i1) * f(v2) / f(v1)), "_b": b} for v1, i1, u, v2, b in S16P],
        "At constant temperature the current is directly proportional to the voltage: multiply the current by the same factor as the voltage.",
        ["directly proportional", "fixed resistor"], wrong_from=["I1*V1/V2", "I1*V2", "I1+V2-V1", "V2/I1"])
_split_by("S16-31", notes=("simple factor", "harder factor", "current in mA"))
work("S16-31a S16-31b S16-31c", "At constant temperature the current is directly proportional to the voltage, so it changes by the same factor.\nI = {I1} × ({V2} ÷ {V1})\nI = {ans} {u}",
     lambda v: {"ans": g(v["answer"])})

# No version's first resistance may equal the increase (fresh check, 29 Dec): stopping after one step must never score.
S16L = [("1.0", "0.50", "6.0", "1.2"), ("2.0", "0.40", "12.0", "1.0"), ("0.5", "0.10", "6.0", "0.30"), ("1.5", "0.30", "4.5", "0.50"),
        ("2.0", "0.25", "6.0", "0.40"), ("1.0", "0.20", "3.0", "0.40"), ("3.0", "0.60", "12.0", "1.5"), ("0.6", "0.15", "2.4", "0.40")]
for _v1, _i1, _v2, _i2 in S16L:
    _ra, _rb = float(_v1) / float(_i1), float(_v2) / float(_i2)
    assert abs(_ra - (_rb - _ra)) > 0.01 and abs(_rb - (_rb - _ra)) > 0.01, (_v1, _i1, _v2, _i2)
numeric("S16-32", "P2.9", 3,
        "A filament lamp carries a current of {I1} A when the voltage across it is {V1} V, and {I2} A when the voltage is {V2} V. By how much does its resistance increase between these two voltages?", "Ω",
        [{"V1": v1, "I1": i1, "V2": v2, "I2": i2, "answer": _r(f(v2) / f(i2) - f(v1) / f(i1)),
          "Ra": g(f(v1) / f(i1)), "Rb": g(f(v2) / f(i2)), "ans": g(f(v2) / f(i2) - f(v1) / f(i1))} for v1, i1, v2, i2 in S16L],
        "Work out the resistance at each voltage, then subtract.\nAt {V1} V:\nV = I × R\n{V1} = {I1} × R\nR = {V1} ÷ {I1}\nR = {Ra} Ω\nAt {V2} V:\nV = I × R\n{V2} = {I2} × R\nR = {V2} ÷ {I2}\nR = {Rb} Ω\nIncrease = {Rb} − {Ra}\nIncrease = {ans} Ω\nDon't use the change in voltage ÷ the change in current: for a curve that isn't the resistance.",
        ["resistance", "filament lamp"], wrong_from=["(V2-V1)/(I2-I1)", "V2/I2", "(I2-I1)/(V2-V1)", "V1/I1+V2/I2"])

# ---- S16 Spot the error practice ----
spot("S16-61", "P2.9", 2, "A filament lamp carries 0.20 A at 2.0 V and 0.30 A at 6.0 V. A student works out its resistance at 6.0 V.",
     ["V = I × R",
      "(6.0 − 2.0) = (0.30 − 0.20) × R",
      "R = 4.0 ÷ 0.10",
      "R = 40 Ω"], 1,
     [o("6.0 = 0.30 × R", True),
      o("0.30 = 6.0 × R", why="That swaps the current and the voltage. In V = I × R the voltage, 6.0 V, goes on its own."),
      o("2.0 = 0.20 × R", why="That gives the resistance at 2.0 V. A lamp's resistance changes as it heats up, so use the readings at 6.0 V."),
      o("0.20 = 2.0 × R", why="That uses the readings at 2.0 V, and swaps the current and the voltage. Use V = I × R with the readings at 6.0 V.")],
     "Use the readings at that point.\nV = I × R\n6.0 = 0.30 × R\nR = 6.0 ÷ 0.30\nR = 20 Ω\nThe change in V ÷ the change in I doesn't give the resistance of a curve, so line 2 is the error; lines 3 and 4 are wrong only because of it.",
     ["resistance", "filament lamp"], carried=[2, 3], practice=True, not_with=["S16-15"])

spot("S16-62", "P2.9", 1, "A student describes a diode.",
     ["A diode lets current pass in one direction only.",
      "Once the forward voltage is large enough for it to conduct well, its resistance is low.",
      "In the reverse direction its resistance is low too.",
      "Its graph lies along the voltage axis for negative voltages."], 2,
     [o("In the reverse direction its resistance is very high.", True),
      o("In the reverse direction its resistance is zero.", why="Zero resistance would let current flow readily in reverse. A diode has a very high reverse resistance, which is why the graph lies along the axis."),
      o("In the forward direction its resistance is very high.", why="Forwards a diode conducts well. The line with the error is about the reverse direction."),
      o("In the forward direction its resistance is zero.", why="Forwards a diode conducts well but still has some resistance. And the line with the error is about the reverse direction.")],
     "A diode: low resistance forwards, very high resistance in reverse. So almost no current flows in reverse.",
     ["diode", "resistance"], practice=True, not_with=["S16-03", "S16-17", "S16-20", "S16-25"])

spot("S16-63", "P2.9", 1, "A student plans the circuit for an I-V investigation of a lamp.",
     ["Connect the lamp in series with a power supply, an ammeter and a variable resistor.",
      "Connect the voltmeter in series with the lamp.",
      "Change the variable resistor to get different currents.",
      "Record the voltage and current each time."], 1,
     [o("Connect the voltmeter in parallel with the lamp.", True),
      o("Connect the voltmeter in parallel with the variable resistor.", why="That measures the voltage across the variable resistor, not the lamp."),
      o("Connect the ammeter in parallel with the lamp.", why="The ammeter is already in series with the lamp (line 1), which is right. In parallel it would carry almost all the current round the lamp. The voltmeter goes across the lamp."),
      o("Connect the ammeter in parallel with the variable resistor.", why="An ammeter always goes in series. The line with the error is about the voltmeter, which goes in parallel across the lamp.")],
     "Voltmeter in parallel across the component; ammeter in series. A voltmeter in series is one of the commonest exam errors.",
     ["voltmeter", "parallel"], practice=True, not_with=["S16-06", "S16-08", "S16-10", "S16-27"])

spot("S16-64", "P2.9", 2, "A student describes the I-V graph of a fixed resistor.",
     ["The graph is a straight line through the origin.",
      "So the current is directly proportional to the voltage.",
      "So the resistance increases as the voltage increases.",
      "Doubling the voltage doubles the current."], 2,
     [o("So the resistance stays the same as the voltage increases.", True),
      o("So the resistance decreases as the voltage increases.", why="V ÷ I is the same at every non-zero voltage on a straight line through the origin, so it doesn't change."),
      o("So the current stays the same as the voltage increases.", why="The current rises in proportion to the voltage. The resistance stays the same."),
      o("So the current decreases as the voltage increases.", why="The line slopes upwards: the current rises with the voltage. The error is about the resistance, which stays the same.")],
     "Straight line through the origin: V ÷ I is the same at every non-zero voltage, so the resistance stays the same.",
     ["resistance", "directly proportional"], practice=True, not_with=["S16-01", "S16-02", "S16-16", "S16-18", "S16-22"])


# =====================================================================
# S17 LDRs and thermistors (P2.11: how LDR resistance varies with light and thermistor resistance with temperature)
# =====================================================================
UDS = [o("Decreases", True), o("Increases"), o("Stays the same")]
cols("S17-01", "P2.11", 1, "How does the resistance of each component change? Choose one answer in each column.",
     [("LDR, as the light on it gets brighter", [o("Decreases", True),
                                                 o("Increases", why="An LDR's resistance decreases as the light gets brighter."),
                                                 o("Stays the same", why="An LDR's resistance depends on the light falling on it: brighter light, lower resistance.")]),
      ("Thermistor, as it gets hotter", [o("Decreases", True),
                                         o("Increases", why="A thermistor's resistance decreases as its temperature increases. (A filament lamp is the one whose resistance rises when hot.)"),
                                         o("Stays the same", why="A thermistor's resistance depends on its temperature: hotter, lower resistance.")])],
     "LDR: more light, less resistance. Thermistor: higher temperature, less resistance.",
     ["LDR", "thermistor", "resistance"], not_with=["S17-06", "S17-08", "S17-11", "S17-31", "S17-32"])

typed("S17-02", "P2.11", 1, "Which component has a resistance that decreases as the light falling on it gets brighter?", "One to three words",
      ["LDR", "LDRs", "light dependent resistor", "light-dependent resistor", "light dependant resistor", "an LDR", "light dependent resistors", "photoresistor",
       "light sensitive resistor", "light-sensitive resistor", "light sensitive resistors", "light dependent resistor (LDR)", "LDR (light dependent resistor)",
       "light-dependant resistor", "photo resistor", "LDR resistor", "light dependent resistor LDR", "an LDR resistor"],
      ["thermistor", "LED", "light emitting diode", "diode", "filament lamp", "lamp", "variable resistor", "resistor", "solar cell", "light sensor"],
      ["LDR", "ldr", "an LDR", "light dependent resistor", "light dependant resistor", "Light-Dependent Resistor", "light dependent resistr",
       "light-sensitive resistor", "light sensitive resistor", "photoresistor", "light-dependant resistor", "LDR resistor", "light dependent resistor LDR"],
      ["thermistor", "LED", "diode", "lamp", "resistor", "solar cell", "light emitting diode", "light sensor"],
      "An LDR (light dependent resistor): the brighter the light, the lower its resistance.",
      ["LDR"],
      rw={"thermistor": "A thermistor responds to temperature, not light.",
          "LED": "An LED gives out light. The component whose resistance depends on light is an LDR.",
          "light emitting diode": "An LED gives out light. The component whose resistance depends on light is an LDR.",
          "diode": "A diode lets current through one way. The component whose resistance depends on light is an LDR.",
          "filament lamp": "A lamp gives out light. The component whose resistance depends on light is an LDR.",
          "lamp": "A lamp gives out light. The component whose resistance depends on light is an LDR.",
          "variable resistor": "You set a variable resistor by hand. An LDR's resistance changes with light.",
          "resistor": "Which kind? Say light dependent resistor (LDR).",
          "solar cell": "A solar cell produces a voltage. The component whose resistance depends on light is an LDR.",
          "light sensor": "Which component? Name it: a light dependent resistor (LDR)."},
      not_with=["S17-01", "S17-14", "S17-17"])

typed("S17-03", "P2.11", 1, "Which component has a resistance that decreases as its temperature increases?", "One word",
      ["thermistor", "thermistors", "a thermistor", "thermister", "NTC thermistor", "an NTC thermistor", "NTC thermistors", "thermistor (NTC)",
       "negative temperature coefficient thermistor"],
      ["LDR", "filament lamp", "lamp", "resistor", "thermometer", "thermostat", "diode", "thermocouple", "wire"],
      ["thermistor", "Thermistor", "thermister", "thermisor", "a thermistor", "themistor", "NTC thermistor", "ntc thermistor"],
      ["LDR", "filament lamp", "thermostat", "thermometer", "resistor", "wire"],
      "A thermistor: the hotter it is, the lower its resistance.",
      ["thermistor"],
      rw={"LDR": "An LDR responds to light, not temperature.",
          "filament lamp": "A filament lamp's resistance increases as it gets hotter.",
          "lamp": "A filament lamp's resistance increases as it gets hotter.",
          "resistor": "Which kind? The resistor that responds to temperature is a thermistor.",
          "wire": "A metal wire's resistance rises slightly as it gets hotter, not falls.",
          "thermometer": "A thermometer measures temperature. The component is a thermistor.",
          "thermostat": "A thermostat is a device that may contain a thermistor. The component itself is a thermistor.",
          "thermocouple": "Not on this course. The component whose resistance falls when hot is a thermistor.",
          "diode": "A diode mainly allows current in one direction. The temperature-sensitive resistor studied here is a thermistor."},
      not_with=["S17-01", "S17-22", "S17-11", "S17-26"])

cols("S17-04", "P2.11", 1, "Choose the best sensor for each device. Choose one answer in each column.",
     [("A garden light that switches on at dusk", [o("LDR", True), o("Thermistor", why="Dusk means less light, so the sensor must respond to light: an LDR."),
                                                    o("Diode", why="An LDR is the component studied here whose resistance changes with light level.")]),
      ("A fire alarm that detects heat", [o("Thermistor", True), o("LDR", why="Heat means a rise in temperature, so the sensor must respond to temperature: a thermistor."),
                                          o("Diode", why="A thermistor is the component studied here whose resistance changes with temperature.")])],
     "Light-sensing circuits use an LDR. Temperature-sensing circuits use a thermistor.",
     ["LDR", "thermistor"], not_with=["S17-23"])

twotier("S17-05", "P2.11", 3,
        "An LDR and a fixed resistor are connected in series with a 6 V battery. A voltmeter is connected across the fixed resistor. The room gets brighter.",
        "What happens to the voltmeter reading?",
        [o("It increases", True),
         o("It decreases", why="Brighter light lowers the LDR's resistance, so the current rises and the fixed resistor gets more of the voltage."),
         o("It stays the same", why="The LDR's resistance changes, so the current changes, and so does the voltage across the fixed resistor.")],
        "Why?",
        [o("The current rises, so the voltage across the fixed resistor rises.", True, sup="It increases"),
         o("The LDR's resistance rises in brighter light.", why="It's the other way round: brighter light lowers an LDR's resistance.", sup="It decreases"),
         o("The current is the same in series, so nothing changes.", why="The current is the same at every point, but its size changes when a resistance changes.", sup="It stays the same"),
         o("The LDR's resistance falls, so it takes a bigger share of the voltage.", why="A smaller resistance takes a smaller share of the voltage, so the fixed resistor's share rises.", sup="It decreases")],
        "Brighter light: LDR resistance falls, total resistance falls, current rises, so the voltage across the fixed resistor (V = I × R) rises. The LDR's share falls.",
        ["LDR", "series", "voltage"])

twotier("S17-06", "P2.11", 2, "A thermistor is connected in series with an ammeter and a battery. The thermistor is put into hot water.",
        "What happens to the ammeter reading?",
        [o("It increases", True),
         o("It decreases", why="A thermistor's resistance falls when it is heated, so the current rises."),
         o("It stays the same", why="The thermistor's resistance changes with temperature, so the current changes.")],
        "Why?",
        [o("A higher temperature lowers its resistance.", True, sup="It increases"),
         o("A bigger current makes the thermistor hotter.", why="That gets cause and effect the wrong way round. The hot water raises its temperature, which lowers its resistance.", sup="It increases"),
         o("Its resistance rises as it warms, like a filament lamp.", why="A thermistor is the opposite of a filament lamp: hotter means lower resistance.", sup="It decreases"),
         o("Temperature changes the voltage, not the current.", why="The battery's voltage doesn't change. The thermistor's resistance falls, so the current rises.", sup="It stays the same")],
        "Hot water raises the thermistor's temperature, its resistance falls, so the current rises.",
        ["thermistor", "resistance", "current"], not_with=["S17-01", "S17-15", "S17-16", "S17-22"])

mcq("S17-07", "P2.11", 1, "A thermistor is fitted to a car engine. What makes its resistance change?",
    [o("A change in its temperature", True),
     o("A change in the current through it", why="A common exam mistake. The current changes because the resistance changes, and the resistance changes because the temperature does."),
     o("A change in the voltage across it", why="The voltage doesn't control a thermistor's resistance. Its temperature does."),
     o("A change in the light falling on it", why="That is an LDR. A thermistor responds to temperature.")],
    "A thermistor's resistance depends on its temperature. The current changes as a result, not the other way round.",
    ["thermistor", "temperature"])

mcq("S17-08", "P2.11", 3,
    "A student measures an LDR's resistance at different light levels: level 1: 4.0 kΩ, level 2: 2.0 kΩ, level 4: 1.2 kΩ, level 8: 0.8 kΩ. Which statement best describes the pattern?",
    [o("It falls by less at each step up in light level.", True),
     o("It is inversely proportional to the light level.", why="Check: level × resistance is 4.0, 4.0, 4.8 and 6.4. Not constant, so not inversely proportional. A fall alone doesn't make it inverse proportion."),
     o("It drops by the same amount each time the light doubles.", why="The falls decrease: 2.0 kΩ, then 0.8 kΩ, then 0.4 kΩ."),
     o("It falls by the same percentage each time the light doubles.", why="The percentage falls are 50%, 40% and about 33%, so they are different.")],
    "An LDR's resistance falls as the light gets brighter, but not in proportion: it falls quickly at first, then more slowly. Don't call it inversely proportional unless you've checked.",
    ["LDR", "resistance"], not_with=["S17-63", "S17-11", "S17-01", "S17-19"])

spot("S17-09", "P2.11", 2, "A fire alarm goes off when the current through a thermistor rises above a set value. The thermistor is connected to a constant-voltage supply. A student explains what happens in a fire.",
     ["When there is a fire, the thermistor gets hotter.",
      "So the resistance of the thermistor increases.",
      "So the current in the circuit decreases.",
      "The smaller current sets off the alarm."], 1,
     [o("So the resistance of the thermistor decreases.", True),
      o("So the resistance of the thermistor stays the same.", why="A thermistor's resistance depends on its temperature, so it changes when it gets hotter."),
      o("So the resistance of the thermistor becomes zero.", why="The temperature rise tells you the direction: the resistance falls. It doesn't fall to zero."),
      o("So its resistance increases in proportion to its temperature.", why="A hotter thermistor has a lower resistance, not a higher one.")],
     "Hotter thermistor, lower resistance, bigger current: the bigger current sets off the alarm. Lines 3 and 4 are wrong only because of line 2.",
     ["thermistor", "resistance"], carried=[2, 3], not_with=["S17-64"])

twotier("S17-10", "P2.11", 2, "A lamp is connected in series with an LDR and a battery. A student covers the LDR with a card.",
        "What happens to the lamp?",
        [o("It gets dimmer", True),
         o("It gets brighter", why="Covering the LDR raises its resistance, so less current flows and the lamp dims."),
         o("It stays the same", why="The LDR's resistance changes when it is covered, so the current changes too.")],
        "Why?",
        [o("Less light on the LDR raises its resistance.", True, sup="It gets dimmer"),
         o("The LDR uses up some of the current before it reaches the lamp.", why="Current is the same throughout a series circuit. Covering the LDR raises the total resistance and reduces the current everywhere.", sup="It gets dimmer"),
         o("Its resistance falls when it is covered.", why="Covering it means less light, and less light raises an LDR's resistance.", sup="It gets brighter"),
         o("The current is the same all round a series circuit.", why="The current is the same at every point, but its size falls when the LDR's resistance rises.", sup="It stays the same")],
        "Covered LDR: less light, higher resistance, smaller current, so the lamp is dimmer.",
        ["LDR", "resistance", "current"])

mcq("S17-11", "P2.11", 2,
    "A thermistor is heated from 0 °C to 100 °C. Its resistance is 6500 Ω at 0 °C, 2000 Ω at 25 °C, 720 Ω at 50 °C, 300 Ω at 75 °C and 140 Ω at 100 °C. Which statement describes how its resistance changes?",
    [o("It falls quickly at first, then more slowly.", True),
     o("It falls steadily, by the same amount each time.", why="The falls decrease: 4500 Ω, then 1280 Ω, then 420 Ω, then 160 Ω."),
     o("It halves for each 25 °C rise.", why="From 0 °C to 25 °C it falls from 6500 Ω to 2000 Ω, much more than half. The fraction it falls by changes too."),
     o("It is inversely proportional to the temperature.", why="Inverse proportion would keep temperature × resistance the same, but 25 × 2000 gives 50 000 and 50 × 720 gives 36 000.")],
    "A thermistor's resistance falls as its temperature rises. Here the biggest fall is at the start (4500 Ω from 0 °C to 25 °C), and each fall after that is smaller.",
    ["thermistor", "resistance"], not_with=["S17-08", "S17-01"])

multi("S17-12", "P2.11", 2, "Which of these would make the resistance of an LDR decrease? Choose all that apply.",
      [o("Moving a lamp closer to it", True),
       o("Opening the curtains on a sunny day", True),
       o("Covering it with black tape", why="Less light reaches it, so its resistance increases."),
       o("Switching off the lights in the room", why="Less light reaches it, so its resistance increases."),
       o("Increasing the voltage across it", why="The voltage changes the current, not the LDR's resistance. Its resistance depends on the light."),
       o("Connecting it the other way round", why="An LDR works the same both ways. Its resistance depends on the light.")],
      "More light on an LDR, less resistance.",
      ["LDR", "resistance"])

multi("S17-13", "P2.11", 2, "Which of these would make the resistance of a thermistor increase? Choose all that apply.",
      [o("Putting it in a freezer", True),
       o("Blowing cold air over it", True),
       o("Holding it in a warm hand", why="Warming a thermistor lowers its resistance."),
       o("Dipping it in hot water", why="Heating a thermistor lowers its resistance."),
       o("Shining a bright light on it", why="A thermistor responds to temperature, not light. (An LDR responds to light.)")],
      "Colder thermistor, higher resistance.",
      ["thermistor", "resistance"])

typed("S17-14", "P2.11", 2, "An LDR is moved from a brightly lit room into darkness. Does its resistance become higher or lower?", "One word",
      ["high", "higher", "very high", "large", "larger", "big", "bigger", "much higher", "greater", "huge", "very large", "much bigger", "much larger", "higher resistance", "high resistance"],
      ["low", "lower", "zero", "same", "the same", "small", "smaller", "infinite", "medium", "constant"],
      ["high", "High", "higher", "very high", "hihg", "larger", "much higher", "big"],
      ["low", "zero", "the same", "smaller", "small"],
      "Less light, more resistance: in the dark an LDR's resistance is high.",
      ["LDR", "resistance"],
      rw={"low": "Low resistance is in bright light. In the dark it is high.", "lower": "It goes the other way: less light, more resistance.",
          "small": "Small resistance is in bright light. In the dark it is high.", "smaller": "It goes the other way: less light, more resistance.",
          "zero": "Zero would mean a huge current. In the dark the resistance is high.",
          "same": "An LDR's resistance depends on the light, so it changes.", "the same": "An LDR's resistance depends on the light, so it changes.",
          "constant": "An LDR's resistance depends on the light, so it changes.",
          "infinite": "It is high, but not infinite: a small current still flows in the dark."},
      not_with=["S17-02", "S17-01", "S17-19"], model="higher")

cols("S17-15", "P2.11", 2,
     "A thermistor and an LDR are in series with a battery. The LDR is inside a closed box, so it stays dark. The room gets colder. What happens to the resistance of each? Choose one answer in each column.",
     [("Resistance of the thermistor", [o("Increases", True),
                                         o("Stays the same", why="A thermistor's resistance depends on its temperature, so it changes when the room cools."),
                                         o("Decreases", why="A colder thermistor has a higher resistance.")]),
      ("Resistance of the LDR", [o("Increases", why="An LDR's resistance changes with light, and the box stays dark, so it stays the same."),
                                 o("Stays the same", True),
                                 o("Decreases", why="The room's temperature doesn't change an LDR's resistance. Only light does, and the box stays dark.")])],
     "Cooling increases the thermistor's resistance. The light level at the LDR is unchanged, so its resistance stays the same.",
     ["thermistor", "resistance"], scale=True, not_with=["S17-16", "S17-06"])

cols("S17-16", "P2.11", 3,
     "A thermistor and a fixed resistor are connected in series with a battery. The thermistor is warmed. Choose one answer in each column.",
     [("Resistance of the thermistor", [o("Decreases", True), o("Increases", why="A warmer thermistor has a lower resistance."),
                                         o("Stays the same", why="A thermistor's resistance depends on its temperature.")]),
      ("Current in the circuit", [o("Increases", True), o("Decreases", why="The total resistance falls, so the current rises."),
                                  o("Stays the same", why="The total resistance changes, so the current changes.")]),
      ("Voltage across the thermistor", [o("Decreases", True), o("Increases", why="A smaller resistance takes a smaller share of the battery's voltage."),
                                         o("Stays the same", why="The thermistor's share of the voltage depends on its resistance, which has fallen.")])],
     "Warmer thermistor: its resistance decreases, the current increases, and its share of the voltage decreases (the fixed resistor's share increases).",
     ["thermistor", "series", "voltage"], not_with=["S17-15", "S17-06"])

mcq("S17-17", "P2.11", 1, "What does LDR stand for?",
    [o("Light dependent resistor", True),
     o("Light dependent resistance", why="The R stands for resistor, the name of the component. Resistance is the quantity measured in ohms."),
     o("Light detecting resistor", why="Close, but the D is for dependent: its resistance depends on the light."),
     o("Light detecting resistance", why="LDR stands for light dependent resistor. Resistance is the quantity, not the component.")],
    "LDR: light dependent resistor. Its resistance depends on the light falling on it.",
    ["LDR"])

mcq("S17-18", "P2.11", 2, "An LDR is connected in series with an ammeter and a battery. Evening comes and the light fades. Which describes what happens?",
    [o("Its resistance rises, so the current falls.", True),
     o("Its resistance falls, so the current rises.", why="Less light means more resistance for an LDR, not less."),
     o("Its resistance falls, so the current falls.", why="Less light raises an LDR's resistance. And a lower resistance would mean a bigger current, not a smaller one."),
     o("Its resistance rises, so the current rises.", why="The resistance does rise, but more resistance means less current.")],
    "Less light, more resistance, less current.",
    ["LDR", "current"])

mcq("S17-19", "P2.11", 2, "Which pair of readings could be for the same LDR?",
    [o("Bright light: 200 Ω; darkness: 500 kΩ", True),
     o("Bright light: 500 kΩ; darkness: 200 Ω", why="That is the wrong way round: an LDR has its lowest resistance in bright light."),
     o("Bright light: 200 Ω; darkness: 200 Ω", why="An LDR's resistance changes with light, so the two readings should differ."),
     o("Bright light: 500 kΩ; darkness: 500 kΩ", why="An LDR's resistance changes with light, so the two readings should differ.")],
    "For the same LDR, resistance is lower in bright light than in darkness. Here 200 Ω is much smaller than 500 kΩ.",
    ["LDR", "resistance"], not_with=["S17-08", "S17-31", "S17-32"])

mcq("S17-20", "P2.11", 2,
    "A thermistor in series with an ammeter and a battery is used to monitor the temperature of an engine. The ammeter reading increases. What has happened?",
    [o("The engine has warmed up.", True),
     o("The engine has cooled down.", why="Cooling would raise the thermistor's resistance and lower the current."),
     o("The battery has run down.", why="A weaker battery would give a smaller current, not a bigger one."),
     o("A second thermistor was added in series.", why="Adding resistance in series lowers the current.")],
    "A bigger current means the thermistor's resistance has fallen, so its temperature has risen.",
    ["thermistor", "current"])

spot("S17-21", "P2.11", 3, "An LDR and a fixed resistor are connected in series with a battery. A student explains what happens as it gets dark.",
     ["Less light falls on the LDR.",
      "So the resistance of the LDR increases.",
      "So the total resistance of the circuit increases.",
      "So the current in the circuit increases.",
      "So the voltage across the fixed resistor increases."], 3,
     [o("So the current in the circuit decreases.", True),
      o("So the current in the circuit stays the same.", why="The current is the same at every point in series, but it decreases when the total resistance rises."),
      o("So the voltage across the LDR decreases.", why="The LDR's bigger resistance takes a bigger share of the voltage. And the line above is about total resistance, so this line should give the current: it decreases."),
      o("So the voltage across the LDR stays the same.", why="The LDR's share of the voltage changes as its resistance changes. This line should give the current, which decreases.")],
     "More total resistance means less current. Then V = I × R for the fixed resistor: its voltage decreases too, so line 5 is wrong only because of line 4.",
     ["LDR", "current", "series"], carried=[4])

typed("S17-22", "P2.11", 1, "Complete the sentence: a hot thermistor has a ____ resistance than the same thermistor when cold.", "One word",
      ["lower", "smaller", "less", "much lower", "much smaller", "lesser", "lower resistance", "low", "a lower", "smaller resistance", "less resistance"],
      ["higher", "bigger", "greater", "larger", "more", "same", "the same", "much higher"],
      ["lower", "Lower", "smaller", "less", "lwoer", "much lower", "smallar", "low"],
      ["higher", "bigger", "greater", "more", "the same", "larger"],
      "Hotter thermistor, lower resistance.",
      ["thermistor", "resistance"],
      rw={"higher": "That is a filament lamp. A thermistor's resistance falls as it gets hotter.",
          "bigger": "That is a filament lamp. A thermistor's resistance falls as it gets hotter.",
          "greater": "That is a filament lamp. A thermistor's resistance falls as it gets hotter.",
          "larger": "That is a filament lamp. A thermistor's resistance falls as it gets hotter.",
          "more": "That is a filament lamp. A thermistor's resistance falls as it gets hotter.",
          "much higher": "That is a filament lamp. A thermistor's resistance falls as it gets hotter.",
          "same": "A thermistor's resistance depends on its temperature, so it changes.",
          "the same": "A thermistor's resistance depends on its temperature, so it changes."},
      not_with=["S17-03", "S17-01", "S17-11", "S17-26", "S17-06"])

twotier("S17-23", "P2.11", 2, "A fan in a greenhouse must switch on when the air gets too hot.",
        "Which component should be used as the sensor?",
        [o("Thermistor", True),
         o("LDR", why="An LDR responds to light level. A greenhouse can be hot when the light level is low, so an LDR can't reliably detect when the air is too hot."),
         o("Fixed resistor", why="A fixed resistor's resistance doesn't change, so it can't sense anything.")],
        "Why?",
        [o("Its resistance falls as the air around it gets hotter.", True, sup="Thermistor"),
         o("Its current, not its resistance, changes with temperature.", why="The current changes because the resistance changes: a hotter thermistor has a lower resistance.", sup="Thermistor"),
         o("Sunlight heats the air, and its resistance falls in sunlight.", why="An LDR responds to light level. A greenhouse can be hot when the light level is low, so an LDR can't reliably detect when the air is too hot.", sup="LDR"),
         o("Its resistance stays steady, so its readings are reliable.", why="A sensor must change when conditions change. A steady resistance senses nothing.", sup="Fixed resistor")],
        "To sense temperature use a thermistor: its resistance falls as the temperature rises.",
        ["thermistor", "LDR"], not_with=["S17-04"])

mcq("S17-24", "P2.11", 3,
    "An LDR and a thermistor are connected in series with a battery and an ammeter. Which change is certain to increase the ammeter reading?",
    [o("Brighter light and a higher temperature", True),
     o("Brighter light and a lower temperature", why="Brighter light lowers the LDR's resistance, but cooling raises the thermistor's. The total could go either way."),
     o("Dimmer light and a higher temperature", why="Dimmer light raises the LDR's resistance, but warming lowers the thermistor's. The total could go either way."),
     o("Dimmer light and a lower temperature", why="Both changes raise a resistance, so the current is certain to fall.")],
    "Brighter light lowers the LDR's resistance; a higher temperature lowers the thermistor's. Both falling means the current must rise.",
    ["LDR", "thermistor", "current"])

typed("S17-25", "P2.11", 2, "An LDR's resistance changes from 10 kΩ to 300 Ω. Complete the sentence. The light falling on the LDR got ____.", "One word",
      ["brighter", "it got brighter", "got brighter", "lighter", "more light", "became brighter", "it became brighter", "brightened", "brighter light", "the light got brighter", "light got brighter", "bright", "it got lighter", "got lighter", "increased", "brightness increased", "the brightness increased", "light increased", "it increased", "light intensity increased", "brightness went up", "the brightness went up", "light went up", "the light went up", "it got more light", "more light fell on it", "it was brighter", "the light was brighter", "the light became brighter", "it brightened", "more bright", "it got more bright", "more intense", "it got more intense", "higher light intensity", "light intensity went up", "brighter, so less resistance", "it got brighter so the resistance is less", "brightens", "it brightens", "it got brighter, as the resistance fell", "brighter because the resistance went down", "brighter, so lower resistance", "brighter, lower resistance", "stronger", "more powerful"],
      ["dimmer", "darker", "less light", "it got dimmer", "got dimmer", "it got darker", "dimmed", "same", "light", "dark",
       "decreased", "less bright", "it got less bright", "less intense", "lower light intensity", "less light fell on it"],
      ["brighter", "Brighter", "it got brighter", "brigther", "more light", "lighter", "bright", "increased", "brightness went up", "it was brighter", "the light was brighter", "the light became brighter", "it brightened", "more bright", "it got more bright", "more intense", "it got more intense", "higher light intensity", "light intensity went up", "it got brighter, as the resistance fell", "brighter because the resistance went down", "brighter, so less resistance", "brighter, so lower resistance", "it brightens"],
      ["dimmer", "darker", "less light", "it got darker", "dimmed", "light", "decreased", "dark", "it decreased", "light decreased", "brightness decreased",
       "brightness went down", "less bright", "it got less bright", "not brighter", "the light got dimmer", "lower light intensity",
       "light intensity decreased", "intensity went down", "it darkened", "the light was dimmer", "fainter", "light level went down",
       "a lower light level", "the light level decreased"],
      "The resistance fell, and an LDR's resistance falls as the light gets brighter.",
      ["LDR", "resistance"],
      rw={"dimmer": "The resistance fell. For an LDR that means more light, not less.",
          "darker": "The resistance fell. For an LDR that means more light, not less.",
          "less light": "The resistance fell. For an LDR that means more light, not less.",
          "it got dimmer": "The resistance fell. For an LDR that means more light, not less.",
          "got dimmer": "The resistance fell. For an LDR that means more light, not less.",
          "it got darker": "The resistance fell. For an LDR that means more light, not less.",
          "dimmed": "The resistance fell. For an LDR that means more light, not less.",
          "same": "The resistance changed a lot, so the light changed.",
          "light": "Say which way the light changed: brighter or dimmer.",
          "dark": "The resistance fell. For an LDR that means more light, not less.",
          "decreased": "The resistance fell. For an LDR that means the light increased.",
          "less bright": "The resistance fell. For an LDR that means more light, not less.",
          "it got less bright": "The resistance fell. For an LDR that means more light, not less.",
          "less intense": "The resistance fell. For an LDR that means more light, not less.",
          "lower light intensity": "The resistance fell. For an LDR that means more light, not less.",
          "less light fell on it": "The resistance fell. For an LDR that means more light, not less."})

mcq("S17-26", "P2.11", 2, "A thermistor's resistance falls from 800 Ω to 300 Ω. What caused this change?",
    [o("The temperature of the thermistor rose.", True),
     o("The light falling on it got brighter.", why="That is an LDR. A thermistor's resistance depends on its temperature: it got warmer."),
     o("The current through it fell.", why="A thermistor's resistance is set by its temperature, not by the current. A change in current is the result, not the cause."),
     o("The voltage across it rose.", why="The voltage doesn't control a thermistor's resistance. Its temperature does: it got warmer.")],
    "The resistance fell, so the thermistor got warmer.",
    ["thermistor", "temperature"], not_with=["S17-06", "S17-09", "S17-15", "S17-23"])

# ---- S17 calculations in LDR and thermistor circuits ----
# a: current in mA from the supply voltage; b: rearranged, supply voltage from a current in mA; c: answer in amps, so kΩ must be changed to Ω.
S17T = [("6.0", 60, "1.2", "mA", 0), ("6.0", 80, "0.60", "mA", 0), ("4.8", 40, "2.4", "mA", 0),
        ("1.8", 80, "0.60", "A", 2), ("4.5", 20, "5.0", "A", 2), ("4.2", 60, "1.2", "A", 2)]
S17TB = [(20, "5.0", "1.2"), (40, "2.4", "2.5"), (60, "1.2", "7.5"), (40, "2.4", "5.0")]   # (temperature, kΩ, current in mA): b
_v30 = [{"q": "It is connected on its own to a %s V supply, with the thermistor at %s °C. What is the current through it?" % (v, t), "V": v, "T": t, "Rk": rk, "R": _r(f(rk) * 1000), "u": u,
         "answer": _r(f(v) / f(rk) if u == "mA" else f(v) / (f(rk) * 1000)), "_b": b} for v, t, rk, u, b in S17T]
_v30 += [{"q": "It is connected on its own to a supply. At %s °C the current through it is %s mA. What is the voltage of the supply?" % (t, i), "T": t, "Rk": rk, "R": _r(f(rk) * 1000),
          "I": i, "u": "V", "answer": _r(f(i) * f(rk)), "_b": 1} for t, rk, i in S17TB]
numeric("S17-30", "P2.11", 2,
        "A thermistor's resistance is 5.0 kΩ at 20 °C, 2.4 kΩ at 40 °C, 1.2 kΩ at 60 °C and 0.60 kΩ at 80 °C. {q}", "{u}", _v30,
        "Read the resistance at that temperature. Then V = I × R: substitute, and divide the voltage by the resistance. Volts ÷ kilohms gives milliamps.",
        ["thermistor", "resistance", "milliamp"], wrong_from=["V/R", "V*Rk", "Rk/V"], not_with=["S17-01", "S17-03", "S17-11", "S17-22", "S17-26"])
_split_by("S17-30", notes=("current in mA", "supply voltage from a current in mA", "answer in amps"))
for _it in items:
    if _it["id"] == "S17-30b":
        _it["tests"] = {"wrong_from": ["I/Rk", "Rk/I", "I*R", "I*Rk/1000", "I/R"]}   # new dict: the split versions share one tests dict
    if _it["id"] == "S17-30c":
        _it["tests"] = {"wrong_from": ["V/Rk", "V*Rk", "Rk/V", "V*R"]}
        _it["key_terms"] = ["thermistor", "resistance", "kilohm"]


def _s17_30(v):
    d = {"Ro": g(v["R"]), "ans": g(v["answer"])}
    if "I" in v:
        d["Ia"] = g(f(v["I"]) / 1000)
    else:
        d["Ia"] = g(f(v["V"]) / v["R"])
    return d


_R30 = "At {T} °C the resistance is {Rk} kΩ, which is {Ro} Ω.\n"
work("S17-30a", _R30 + "V = I × R\n{V} = I × {Ro}\nI = {V} ÷ {Ro}\nI = {Ia} A\nThere are 1000 mA in 1 A.\nI = {Ia} × 1000\nI = {ans} mA", _s17_30)
work("S17-30b", _R30 + "Change mA to A: {I} mA is {Ia} A.\nV = I × R\nV = {Ia} × {Ro}\nV = {ans} V", _s17_30)
work("S17-30c", _R30 + "V = I × R\n{V} = I × {Ro}\nI = {V} ÷ {Ro}\nI = {ans} A", _s17_30)

S17L = [("6.0", 3000, 600), ("6.0", 2000, 500), ("9.0", 4500, 900), (12, 6000, 1500),
        ("4.5", 1500, 300), ("3.0", 1000, 250), ("9.0", 3000, 450), ("6.0", 1200, 400)]
numeric("S17-31", "P2.11", 3,
        "An LDR is connected in series with an ammeter and a {V} V battery. In dim light its resistance is {R1} Ω. In bright light it is {R2} Ω. By how much does the current increase when the light gets brighter?", "mA",
        [{"V": v, "R1": r1, "R2": r2, "answer": _r(1000 * (f(v) / r2 - f(v) / r1)),
          "I1": g(f(v) / r1), "I2": g(f(v) / r2), "dA": g(f(v) / r2 - f(v) / r1), "ans": g(1000 * (f(v) / r2 - f(v) / r1))} for v, r1, r2 in S17L],
        "Work out each current, then subtract.\nIn dim light:\nV = I × R\n{V} = I × {R1}\nI = {V} ÷ {R1}\nI = {I1} A\nIn bright light:\nV = I × R\n{V} = I × {R2}\nI = {V} ÷ {R2}\nI = {I2} A\nIncrease = {I2} − {I1}\nIncrease = {dA} A\n= {ans} mA\nDon't divide the voltage by the change in resistance.",
        ["LDR", "current", "milliamp"], wrong_from=["1000*V/(R1-R2)", "1000*V/R2", "V/R2-V/R1", "1000*V/R1"], not_with=["S17-01", "S17-19"])

S17D = [(10, 400), (20, 500), ("5.0", 250), (50, 1000), (12, 300), ("8.0", 200), (30, 600), ("4.5", 150)]
numeric("S17-32", "P2.11", 2,
        "An LDR has a resistance of {Rk} kΩ in the dark and {Rl} Ω in daylight. How many times as large is its resistance in the dark as it is in daylight?", "times",
        [{"Rk": rk, "Rl": rl, "answer": _r(f(rk) * 1000 / rl), "Ro": g(f(rk) * 1000), "ans": g(f(rk) * 1000 / rl)} for rk, rl in S17D],
        "Change kΩ to Ω first.\nR = {Rk} × 1000\nR = {Ro} Ω\nThen divide the dark resistance by the daylight resistance.\nDark ÷ daylight = {Ro} ÷ {Rl}\n= {ans}",
        ["LDR", "resistance", "kilohm"], wrong_from=["Rk/Rl", "Rl/(Rk*1000)", "Rk*1000-Rl"], not_with=["S17-01", "S17-19"])

# ---- S17 Spot the error practice ----
spot("S17-61", "P2.11", 1, "A student describes an LDR connected across a constant-voltage supply.",
     ["An LDR's resistance depends on the light falling on it.",
      "In bright light its resistance is high.",
      "So the current is smaller in bright light than in dim light."], 1,
     [o("In bright light its resistance is low.", True),
      o("In bright light its resistance stays the same.", why="The line above says its resistance depends on light, so it can't stay the same."),
      o("In dim light its resistance is low.", why="It's the other way round: dim light, high resistance."),
      o("In dim light its resistance stays the same.", why="An LDR's resistance changes with light. The line is about bright light: its resistance is low.")],
     "At constant voltage, the lower resistance in bright light gives a larger current. Line 3 is wrong only because of line 2.",
     ["LDR", "resistance"], carried=[2], practice=True)

spot("S17-62", "P2.11", 2, "A student explains how a thermistor senses temperature.",
     ["A thermistor is used to sense temperature.",
      "When it warms up, its resistance decreases.",
      "This happens because a bigger current flows through it.",
      "So thermistors are used in fire alarms and thermostats."], 2,
     [o("This happens because its temperature has increased.", True),
      o("This happens because the voltage across it has increased.", why="The voltage doesn't control a thermistor's resistance. Its temperature does."),
      o("This happens because it is in brighter light.", why="That is an LDR. A thermistor responds to temperature."),
      o("This happens because the current through it has decreased.", why="Current doesn't cause the change either way. The resistance falls because its temperature rises.")],
     "The temperature change causes the resistance change; the current change is the result. This is often got the wrong way round.",
     ["thermistor", "temperature"], practice=True)

spot("S17-63", "P2.11", 3, "A student analyses readings for an LDR, taken at light levels 1, 2 and 4 on a light meter.",
     ["At light level 1 the resistance is 8.0 kΩ, and at level 2 it is 4.0 kΩ.",
      "The first doubling of light level halves the resistance.",
      "At level 4 the resistance is 2.5 kΩ.",
      "So the resistance halves every time the light level doubles.",
      "At level 8 it must be 1.25 kΩ."], 3,
     [o("So the resistance falls each time, but doesn't always halve.", True),
      o("So the resistance falls faster and faster as the light increases.", why="The falls decrease, not increase: 4.0 kΩ from level 1 to 2, then only 1.5 kΩ from level 2 to 4."),
      o("So the resistance would be zero in very bright light.", why="Nothing in the readings shows that: each fall is smaller than the last. An LDR always keeps some resistance."),
      o("So the resistance is inversely proportional to the light level.", why="Level × resistance is 8.0, 8.0 and 10, not constant, so it isn't inversely proportional.")],
     "The second doubling reduces the resistance from 4.0 kΩ to 2.5 kΩ, not to 2.0 kΩ. The resistance falls each time the light level doubles, but it doesn't halve each time. Line 5 is wrong only because of line 4.",
     ["LDR", "resistance"], carried=[4], practice=True, not_with=["S17-08"])

spot("S17-64", "P2.11", 2, "A thermistor is connected in series with a lamp and a battery. A student explains what happens when the thermistor is cooled.",
     ["The thermistor is cooled.",
      "Its resistance decreases.",
      "So the current in the circuit increases.",
      "So the lamp gets brighter."], 1,
     [o("Its resistance increases.", True),
      o("Its resistance stays the same.", why="A thermistor's resistance depends on its temperature, so it changes."),
      o("Its resistance becomes zero.", why="Cooling tells you the direction: the resistance increases. It doesn't become zero."),
      o("Its resistance halves.", why="Cooling raises a thermistor's resistance. Nothing here gives an exact factor, and it increases, not decreases.")],
     "Colder thermistor: higher resistance, smaller current, dimmer lamp. Lines 3 and 4 are wrong only because of line 2.",
     ["thermistor", "resistance"], carried=[2, 3], practice=True, not_with=["S17-09"])


# =====================================================================
# S18 Series circuits (P2.8 what sets the current; P2.12 lamps and LEDs show a current; P2.19 series calculations)
# =====================================================================
mcq("S18-01", "P2.8", 1, "A battery, a lamp and a resistor are connected in series. How does the current compare at different points in the circuit?",
    [o("It is the same at every point in the loop.", True),
     o("It is largest at the points nearest the battery.", why="Charge can't pile up or vanish anywhere in a single loop, so the current is the same at every point."),
     o("It decreases after each component it passes.", why="Current isn't used up by components. Energy is transferred, but the current is the same all the way round."),
     o("It is equal only where the components are identical.", why="In series the current is the same at every point, whatever the components: there is only one path.")],
    "In a series circuit there is one path, so the current is the same at every point. Components transfer energy; they don't use up current.",
    ["series", "current"], not_with=["S18-03", "S18-02", "S18-08", "S18-15"])

twotier("S18-02", "P2.8", 2, "A lamp and a resistor are connected in series with a battery. A second resistor is added in series.",
        "What happens to the current in the lamp?",
        [o("It decreases", True),
         o("It stays the same", why="The current is the same at every point, but its size depends on the total resistance, which has increased."),
         o("It increases", why="Adding a resistor in series adds resistance, so the current falls.")],
        "Why?",
        [o("The total resistance of the circuit increases.", True, sup="It decreases"),
         o("Each resistor now takes its own share of the current.", why="Current is only shared between branches in parallel. In series all of it passes through every component.", sup="It decreases"),
         o("The battery's voltage hasn't changed, so the current can't change.", why="The voltage is the same, but the total resistance has increased, so the current falls (V = I × R).", sup="It stays the same"),
         o("The new resistor gives the current another path.", why="Series means one path. Adding a component in series doesn't add a path.", sup="It increases")],
        "Adding a resistor in series increases the total resistance. With the same supply voltage, the current decreases everywhere in the circuit.",
        ["series", "resistance", "current"], not_with=["S18-08", "S18-01"])

numeric("S18-03", "P2.8", 1,
        "In a series circuit, ammeter A1 is between the battery and a lamp, and ammeter A2 is after the lamp. A1 reads {I} A. What does A2 read?", "A",
        [{"I": i, "answer": _r(f(i))} for i in ("0.25", "0.40", "0.15", "0.30", "0.60", "0.12", "0.50", "0.20", "0.35", "0.18")],
        "In series the current is the same everywhere: the lamp transfers energy but doesn't use up current, so A2 reads the same as A1.",
        ["series", "current", "ammeter"], wrong_from=["I/2", "2*I", "0"], not_with=["S18-01", "S18-08", "S18-15"])

mcq("S18-04", "P2.8", 1, "A resistor and a lamp are connected in series to a 3 V battery. The battery is replaced with a 6 V battery. What happens to the current?",
    [o("It increases everywhere in the circuit.", True),
     o("It increases only in the lamp.", why="In series the current is the same at every point, so it changes everywhere."),
     o("It stays the same everywhere in the circuit.", why="A bigger voltage pushes a bigger current through the same components."),
     o("It decreases only in the lamp.", why="A bigger voltage pushes more current, not less, and in series the current is the same everywhere.")],
    "A bigger supply voltage gives a bigger current, and in series it is the same at every point.",
    ["series", "voltage", "current"], not_with=["S18-64"])

cols("S18-05", "P2.8", 2, "Two identical lamps are connected in series with a battery. A third identical lamp is added in series. Choose one answer in each column.",
     [("Current from the battery", [o("Decreases", True), o("Increases", why="Another lamp in series adds resistance, so the current falls."),
                                    o("Stays the same", why="The total resistance increases, so the current decreases.")]),
      ("Brightness of each lamp", [o("Dimmer", True), o("Brighter", why="Less current flows through each lamp, so each is dimmer."),
                                   o("No change", why="Less current and a smaller share of the voltage each, so each lamp is dimmer.")])],
     "More lamps in series: more total resistance, less current, so every lamp is dimmer.",
     ["series", "resistance", "current"])

mcq("S18-06", "P2.8", 2,
    "A diode, a lamp and a battery are connected in series and the lamp lights. The diode is then turned round the other way. What happens to the lamp?",
    [o("It goes out, as the diode now blocks the current.", True),
     o("It stays lit, as current can flow both ways.", why="A diode lets current through in one direction only. Turned round, it stops the current."),
     o("It gets brighter, as the diode's resistance falls.", why="Turned round, the diode's resistance becomes very high, not low."),
     o("It gets dimmer, but some current still flows.", why="In reverse a diode lets almost no current through, so the lamp goes out.")],
    "The nature of the components matters: a diode in reverse has a very high resistance, so the current in the whole series circuit stops.",
    ["diode", "series"], not_with=["S18-15"])

multi("S18-07", "P2.8", 2, "A cell, an ammeter, a resistor and a lamp are connected in series. Assume the meters are ideal. Which changes would increase the ammeter reading? Choose all that apply.",
      [o("Add a second cell in series, the same way round", True),
       o("Swap the resistor for one with a smaller resistance", True),
       o("Add a second lamp in series", why="Another lamp adds resistance, so the current falls."),
       o("Move the ammeter to the other side of the lamp", why="In series the current is the same everywhere, so moving the ammeter changes nothing."),
       o("Swap the positions of the lamp and the resistor", why="In series the order doesn't matter: the same current passes through every component wherever it is."),
       o("Add a voltmeter across the lamp", why="An ideal voltmeter takes no current, so the current in the loop doesn't change.")],
      "More voltage or less total resistance gives a bigger current.",
      ["series", "voltage", "resistance"])

spot("S18-08", "P2.8", 2, "A lamp and a resistor are connected in series with a battery. A student predicts what happens when a second resistor is added in series.",
     ["The lamp and resistor are in series.",
      "So the current is the same in both.",
      "Adding a second resistor in series adds resistance.",
      "But the current stays the same, because it is a series circuit."], 3,
     [o("So the current decreases, because the total resistance increases.", True),
      o("So the current increases, because there is more resistance to push through.", why="More resistance means less current, not more."),
      o("So the current decreases, because it is shared between more components.", why="The current does decrease, but not because it is shared: in series every component gets all of it. The total resistance is bigger."),
      o("So the current increases, because it is shared between more components.", why="Current isn't shared out in series: every component gets all of it. And more resistance makes the current smaller, not bigger.")],
     "This is a common mistake: 'the current is the same everywhere' doesn't mean it can't change. More total resistance means less current.",
     ["series", "resistance", "current"], not_with=["S18-02", "S18-01", "S18-03"])

twotier("S18-09", "P2.8", 2, "Two identical lamps are connected in series with a battery. One lamp is replaced by a lamp with a bigger resistance.",
        "What happens to the brightness of the other, unchanged lamp?",
        [o("It gets dimmer", True),
         o("It gets brighter", why="The total resistance has risen, so less current flows through the unchanged lamp."),
         o("It stays the same", why="The replacement lamp increases the total resistance, so the current through both lamps decreases.")],
        "Why?",
        [o("The total resistance rises, so the current falls.", True, sup="It gets dimmer"),
         o("The new lamp takes less current, leaving more for the other.", why="In series both lamps carry the same current. There is no 'leaving more' for one of them.", sup="It gets brighter"),
         o("Each lamp is on its own, so a change in one doesn't affect the other.", why="That is true in parallel. In series there is one current through both.", sup="It stays the same"),
         o("The current is the same everywhere in a series circuit.", why="This doesn't explain a change: the current is the same everywhere, but it is smaller everywhere once the total resistance rises.", sup="It stays the same")],
        "Bigger resistance anywhere in a series circuit: total resistance up, current down, so the other lamp is dimmer.",
        ["series", "resistance", "current"])

# ---- P2.12 lamps and LEDs ----
multi("S18-11", "P2.12", 1, "Which components can give a visible sign that current is flowing during normal operation? Choose all that apply.",
      [o("Filament lamp", True), o("LED", True), o("Ammeter", True),
       o("Fixed resistor", why="A resistor gives no visible sign of a current."),
       o("Thermistor", why="A thermistor gives no visible sign of a current."),
       o("Switch", why="A switch turns the current on and off; it doesn't show whether there is one.")],
      "A filament lamp or a correctly connected LED lights when enough current flows. An ammeter gives a current reading.",
      ["lamp", "LED", "ammeter"])

mcq("S18-12", "P2.12", 2,
    "An LED lights when it is connected in series with a resistor and a battery. A student disconnects the LED and reconnects it. The circuit is complete, but the LED no longer lights. What is the most likely reason?",
    [o("The LED is connected the wrong way round.", True),
     o("The LED needs an a.c. supply to light.", why="LEDs work on d.c. from a battery. An LED only lights when connected the right way round."),
     o("The current is too large for the LED to light.", why="A larger current would make it brighter (or damage it). The usual reason is that it is the wrong way round."),
     o("The resistor uses up all of the current.", why="Current isn't used up. An LED is a diode, so the wrong way round it blocks the current.")],
    "An LED is a diode: it lets current through, and lights, only when connected the right way round.",
    ["LED", "diode"], not_with=["S18-15"])

mcq("S18-13", "P2.12", 2,
    "A student uses a lamp in a series circuit to check for a current. The lamp is lit but dim. The student says the lamp's brightness tells them the size of the current in amps. Is the student right?",
    [o("No: the lamp shows there is a current, but an ammeter is needed to measure it.", True),
     o("Yes: the brighter the lamp, the bigger the current, so it measures the current.", why="Brightness rises with current, but you can't read a value in amps from it. Use an ammeter."),
     o("No: a dim lamp shows that no current is flowing.", why="A lit lamp shows that current is flowing, even when it is dim. Its brightness doesn't give a reading in amps."),
     o("Yes: a dim lamp always means a current of less than one amp.", why="Different lamps need different currents. Brightness can't give a value in amps.")],
    "Lamps and LEDs show that a current is flowing. To measure its size, use an ammeter.",
    ["lamp", "ammeter", "current"])

typed("S18-14", "P2.12", 1, "LED stands for light emitting ____.", "One word",
      ["diode", "diodes"],
      ["device", "display", "detector", "dynamo", "resistor"],
      ["diode", "Diode", "diod", "doide", "diodes"],
      ["device", "display", "detector", "resistor", "dial"],
      "LED: light emitting diode. Like any diode, it lets current through one way only, and it lights when current passes.",
      ["LED", "diode"],
      rw={"device": "The D stands for diode.", "display": "LEDs are used in displays, but the D stands for diode.",
          "detector": "The D stands for diode. An LED is designed to give out light.", "dynamo": "The D stands for diode.",
          "resistor": "That is the R in LDR. LED: light emitting diode."})

twotier("S18-15", "P2.12", 2, "A battery, a switch, a resistor and an LED are connected in series. The LED has been connected the wrong way round. The switch is closed and the LED does not light.",
        "What can you say about the current in the resistor?",
        [o("There is no current", True),
         o("There is a current", why="In series one current passes through everything. If none passes through the LED, none passes through the resistor.")],
        "Why?",
        [o("The reversed LED blocks it, and there is only one path.", True, sup="There is no current"),
         o("The resistor uses up the current before it reaches the LED.", why="Current isn't used up: whatever passes through the resistor also passes through the LED.", sup="There is a current"),
         o("A reversed LED still lets current through; it just doesn't light.", why="An LED is a diode: the wrong way round, its resistance is very high and it blocks the current.", sup="There is a current"),
         o("The switch is closed, so a current must be flowing.", why="A closed switch completes the loop, but the reversed LED blocks the current.", sup="There is a current")],
        "A reversed LED blocks the current. In series one current passes through every part, so there is no current in the resistor either.",
        ["LED", "series", "current"], not_with=["S18-01", "S18-03", "S18-12", "S18-06"])

# ---- P2.19 series calculations ----
spot("S18-27", "P2.19", 2, "A 6.0 V battery is connected in series with a 4.0 Ω resistor and an 8.0 Ω resistor. A student works out the current.",
     ["Total resistance = 4.0 + 8.0",
      "= 12 Ω",
      "V = I × R",
      "6.0 = I × 4.0",
      "I = 6.0 ÷ 4.0",
      "I = 1.5 A"], 3,
     [o("6.0 = I × 12", True),
      o("3.0 = I × 12", why="Don't halve the voltage. With the total resistance, use the full 6.0 V of the battery."),
      o("6.0 = I × 8.0", why="The full 6.0 V is across both resistors together, so use the total resistance, 12 Ω."),
      o("6.0 = I × 4.0 × 8.0", why="In series the resistances add, so the total is 4.0 + 8.0, which is 12 Ω.")],
     "The battery's voltage is shared between the two resistors, so use the total resistance.\nV = I × R\n6.0 = I × 12\nI = 6.0 ÷ 12\nI = 0.50 A\nApplying the full voltage to one resistor is a common exam error.",
     ["series", "total resistance", "current"], carried=[4, 5])

cols("S18-28", "P2.19", 2,
     "Two resistors are connected in series with a battery. The voltage across one is 4.5 V and across the other is 1.5 V. Choose one answer in each column.",
     [("Voltage of the battery", [o("6.0 V", True), o("4.5 V", why="The voltages across series components add up to the supply: 4.5 + 1.5 = 6.0 V."),
                                  o("3.0 V", why="Add the two voltages, don't subtract: 4.5 + 1.5 = 6.0 V.")]),
      ("Resistor with the larger resistance", [o("The one with 4.5 V across it", True),
                                               o("The one with 1.5 V across it", why="The same current flows through both, so the bigger resistance needs the bigger voltage (V = I × R)."),
                                               o("Neither: they are equal", why="Equal resistors in series would have equal voltages. These don't.")])],
     "In series the voltages add up to the supply voltage. With the same current through both, the larger resistance has the larger voltage.",
     ["series", "voltage", "resistance"])

mcq("S18-29", "P2.19", 1, "Two resistors are connected in series with a battery. Which statement is always true?",
    [o("The two voltages add up to the supply voltage.", True),
     o("The two currents add up to the supply current.", why="That is parallel branches. In series the same current passes through both."),
     o("Each voltage is equal to the supply voltage.", why="That is parallel. In series the supply voltage is shared between the resistors."),
     o("Each current is half of the supply current.", why="In series the full current passes through each resistor.")],
    "Series: same current through each component; the voltages add up to the supply voltage.",
    ["series", "voltage", "current"], not_with=["S18-01", "S18-03"])

spot("S18-30", "P2.19", 2, "Two resistors of 80 Ω and 40 Ω are in series. The current is 25 mA. A student works out the supply voltage.",
     ["Total resistance = 80 + 40",
      "= 120 Ω",
      "Current = 25 ÷ 100",
      "= 0.25 A",
      "V = I × R",
      "= 0.25 × 120",
      "= 30 V"], 2,
     [o("Current = 25 ÷ 1000", True),
      o("Current = 25 ÷ 10", why="Milli means one thousandth: divide by 1000, not by 10."),
      o("Current = 25 ÷ 10 000", why="That divides by 10 000. Milli means one thousandth: 25 ÷ 1000 = 0.025 A."),
      o("Current = 25 × 1000", why="That multiplies by 1000. A milliamp is smaller than an amp, so divide: 25 ÷ 1000 = 0.025 A.")],
     "Change mA to A by dividing by 1000, not by 100.\nI = 25 ÷ 1000\nI = 0.025 A\nV = I × R\nV = 0.025 × 120\nV = 3.0 V\nLines 4, 6 and 7 are wrong only because of line 3.",
     ["milliamp", "voltage"], carried=[3, 5, 6])

# Numbers: realistic school-circuit values. Each variant's answer is precomputed.
S18T = ([("2 Ω", "4 Ω", 2, 4, 0), ("5 Ω", "10 Ω", 5, 10, 0), ("12 Ω", "8 Ω", 12, 8, 0)]
        + [("4.7 Ω", "2.2 Ω", "4.7", "2.2", 1), ("6.8 Ω", "3.3 Ω", "6.8", "3.3", 1), ("1.5 Ω", "12 Ω", "1.5", 12, 1)]
        + [("2.2 kΩ", "470 Ω", 2200, 470, 2), ("1.5 kΩ", "330 Ω", 1500, 330, 2), ("680 Ω", "4.7 kΩ", 680, 4700, 2)])
numeric("S18-20", "P2.19", 1, "A {r1} resistor and a {r2} resistor are connected in series. What is their total resistance?", "Ω",
        [{"r1": a, "r2": b, "R1": x, "R2": y, "answer": _r(f(x) + f(y)), "_b": k} for a, b, x, y, k in S18T],
        "In series, add the resistances: R = R₁ + R₂. Put both in ohms first (1 kΩ is 1000 Ω).",
        ["series", "total resistance", "kilohm"], wrong_from=["R1*R2/(R1+R2)", "R1*R2", "(R1+R2)/2"])
_split_by("S18-20", notes=("whole numbers", "decimals", "kΩ and Ω mixed"), levels=(1, 1, 2))


def _kconv(v):
    """'Put both in ohms first: 2.2 kΩ is 2200 Ω.' for the resistances shown in kΩ."""
    ks = [f"{r} is {g(R)} Ω" for r, R in ((v["r1"], v["R1"]), (v["r2"], v["R2"])) if "k" in str(r)]
    return "Use ohms: " + " and ".join(ks) + "." if ks else ""


work("S18-20a S18-20b", "R = R₁ + R₂\nR = {R1} + {R2}\nR = {ans} Ω", lambda v: {"ans": g(v["answer"])})
work("S18-20c", "{kc}\nR = R₁ + R₂\nR = {R1} + {R2}\nR = {ans} Ω", lambda v: {"ans": g(v["answer"]), "kc": _kconv(v)})

S18I = ([(12, 2, 4, "A", 1, 0), (6, 1, 2, "A", 1, 0), (9, 1, 2, "A", 1, 0)]
        + [("4.5", 10, 20, "A", 1, 1), ("6.0", 15, 25, "A", 1, 1), ("6.0", 12, "8.0", "A", 1, 1)]
        + [("9.0", 1000, 2000, "mA", 1000, 2), ("6.0", 1500, 2500, "mA", 1000, 2), (12, 2200, 1800, "mA", 1000, 2)])
numeric("S18-21", "P2.19", 2, "A {V} V battery is connected in series with a {r1} resistor and a {r2} resistor. What is the current in the circuit?", "{u}",
        [{"V": v, "r1": _ohm(a), "r2": _ohm(b),
          "R1": a, "R2": b, "u": u, "answer": _r(m * f(v) / (f(a) + f(b))), "_b": k} for v, a, b, u, m, k in S18I],
        "Add the resistances first. Then V = I × R with the total resistance: substitute, and divide the voltage by the total resistance. Volts ÷ kilohms gives milliamps.",
        ["series", "total resistance", "current"], wrong_from=["V/R1", "V/R2", "V/(R1+R2)", "(R1+R2)/V", "V/R1+V/R2"])
_split_by("S18-21", notes=("whole numbers", "decimals", "kΩ, answer in mA"))
for _it in items:
    if _it["id"] in ("S18-21a", "S18-21b", "S18-21c"):
        _it["not_with"] = ["S18-22", "S18-24"]
_f21 = lambda v: {"Rt": g(f(v["R1"]) + f(v["R2"])), "Ia": g(f(v["V"]) / (f(v["R1"]) + f(v["R2"])), 4), "ans": g(v["answer"]), "kc": _kconv(v)}
_W21 = "Add the resistances first.\nR = R₁ + R₂\nR = {R1} + {R2}\nR = {Rt} Ω\nV = I × R\n{V} = I × {Rt}\nI = {V} ÷ {Rt}\n"
work("S18-21a S18-21b", _W21 + "I = {ans} A", _f21)
work("S18-21c", "{kc}\n" + _W21 + "I = {Ia} A\nThere are 1000 mA in 1 A.\nI = {Ia} × 1000\nI = {ans} mA", _f21)

S18V = ([(12, 2, 4, 0), (9, 1, 2, 0), (6, 4, 2, 0)]
        + [("9.0", 22, 68, 1), ("6.0", 10, 15, 1), ("4.5", 33, 12, 1)]
        + [(12, 1800, 1200, 2), ("9.0", 2200, 3300, 2), ("6.0", 1200, 1800, 2)])
numeric("S18-22", "P2.19", 2,
        "A {V} V supply is connected in series with a {r1} resistor and a {r2} resistor. What is the voltage across the {r1} resistor?", "V",
        [{"V": v, "r1": _ohm(a), "r2": _ohm(b),
          "R1": a, "R2": b, "answer": _r(f(v) * a / (a + b)), "_b": k} for v, a, b, k in S18V],
        "Find the current from V = I × R with the total resistance.\nThen find the voltage across the {r1} resistor from V = I × R with its resistance.\nCheck: the two voltages add up to the supply.",
        ["series", "voltage", "total resistance"], wrong_from=["V", "V/2", "V*R2/(R1+R2)", "V/(R1+R2)", "V*R1/R2"])
_split_by("S18-22", levels=(2, 2, 3))
_W22 = "R = R₁ + R₂\nR = {R1} + {R2}\nR = {Rt} Ω\nV = I × R\n{V} = I × {Rt}\nI = {V} ÷ {Rt}\nI = {Ia} A\nNow use the current with the {r1} resistor.\nV = I × R\nV = {Ia} × {R1}\nV = {ans} V\nCheck: the voltages across the two resistors add up to the supply."
work("S18-22a S18-22b", "Find the current first, using the total resistance.\n" + _W22, _f21)
work("S18-22c", "{kc}\n" + _W22, _f21)

S18M = [("6.0", "3.6"), (12, "7.5"), ("9.0", "2.4"), ("4.5", "1.8"), ("3.0", "0.7"), ("6.0", "2.2"), ("9.0", "6.3"), (12, "4.6")]
numeric("S18-23", "P2.19", 1,
        "A {V} V battery is connected in series with a lamp and a resistor. The voltage across the lamp is {VL} V. What is the voltage across the resistor?", "V",
        [{"V": v, "VL": vl, "answer": _r(f(v) - f(vl)), "ans": g(f(v) - f(vl))} for v, vl in S18M],
        "In series the voltages across the components add up to the supply voltage.\n{V} = {VL} + V\nV = {V} − {VL}\nV = {ans} V",
        ["series", "voltage"], wrong_from=["V+VL", "V/2", "VL-V"], not_with=["S18-62"])

S18X = ([(12, 2, 2, "A", 2, 0), (9, 1, 1, "A", 1, 0), (6, 2, 1, "A", 1, 0)]
        + [("6.0", 10, "0.25", "A", "0.25", 1), ("4.5", 20, "0.15", "A", "0.15", 1), ("9.0", 15, "0.20", "A", "0.20", 1)]
        + [("9.0", 220, 12, "mA", "0.012", 2), ("6.0", 100, 40, "mA", "0.040", 2), (12, 470, 15, "mA", "0.015", 2)])
numeric("S18-24", "P2.19", 2,
        "A {V} V supply is connected in series with a {R1} Ω resistor and component X. The current in the circuit is {I} {u}. What is the resistance of X?", "Ω",
        [{"V": v, "R1": r, "I": i, "u": u, "Ia": ia, "answer": _r(f(v) / f(ia) - r), "_b": k} for v, r, i, u, ia, k in S18X],
        "Use V = I × R with the supply voltage and the current in amps: substitute, then divide to find the total resistance.\nThen subtract the known resistor: R_X = R_total − R₁.",
        ["series", "total resistance", "milliamp"], wrong_from=["V/Ia", "V/Ia+R1", "V/I-R1", "V*Ia-R1"])
_split_by("S18-24", levels=(2, 2, 3))
_f24 = lambda v: {"Rt": g(f(v["V"]) / f(v["Ia"])), "ans": g(v["answer"])}
_W24 = "V = I × R\n{V} = {Ia} × R\nR = {V} ÷ {Ia}\nR = {Rt} Ω\nThat is the total resistance. Take away the known resistor.\nR = R₁ + Rₓ\n{Rt} = {R1} + Rₓ\nRₓ = {Rt} − {R1}\nRₓ = {ans} Ω"
work("S18-24a S18-24b", "Find the total resistance first.\n" + _W24, _f24)
work("S18-24c", "Change mA to A first.\nI = {I} ÷ 1000\nI = {Ia} A\n" + _W24, _f24)

S18D = [("6.0", 220, 15), ("9.0", 150, 40), ("3.0", 20, 40), ("4.5", 100, 25), (12, 330, 20), ("5.0", 68, 50), ("6.0", 120, 35), ("9.0", 270, 20)]
numeric("S18-25", "P2.19", 3,
        "An LDR is connected in series with a {R} Ω resistor and a {V} V battery. The current is {I} mA. What is the voltage across the LDR?", "V",
        [{"V": v, "R": r, "I": i, "Ia": i / 1000, "answer": _r(f(v) - i / 1000 * r), "Iw": g(i / 1000), "VR": g(i / 1000 * r), "ans": g(f(v) - i / 1000 * r)} for v, r, i in S18D],
        "Change mA to A first: {I} mA is {Iw} A.\nFind the voltage across the resistor.\nV = I × R\nV = {Iw} × {R}\nV = {VR} V\nThe LDR has the rest of the supply voltage.\nV = {V} − {VR}\nV = {ans} V\nDon't use V = I × R for the LDR: you don't know its resistance.",
        ["series", "voltage", "milliamp"], wrong_from=["Ia*R", "V/2", "V-I*R", "I*R"])

# ---- S18 Spot the error practice ----
spot("S18-61", "P2.19", 2, "A 9.0 V battery is connected in series with a 6 Ω resistor and a 12 Ω resistor. A student works out the voltage across the 12 Ω resistor.",
     ["Total resistance = 6 + 12",
      "= 18 Ω",
      "V = I × R",
      "9.0 = I × 18",
      "I = 9.0 ÷ 18",
      "I = 0.50 A",
      "V = I × R",
      "V = 0.50 × 18",
      "V = 9.0 V"], 7,
     [o("V = 0.50 × 12", True),
      o("V = 0.50 × 6", why="That gives the voltage across the 6 Ω resistor. Use the resistance of the one you want: 12 Ω."),
      o("V = 9.0 ÷ 12", why="9.0 V ÷ 12 Ω gives a current, not a voltage. Use V = I × R with the current, 0.50 A."),
      o("V = 9.0 ÷ 6", why="Supply voltage ÷ resistance gives a current, not a voltage, and 6 Ω is the other resistor. Use V = I × R: 0.50 × 12.")],
     "Use the resistance of that resistor only.\nV = I × R\nV = 0.50 × 12\nV = 6.0 V\nCheck: 6.0 V + 3.0 V makes 9.0 V, the supply.",
     ["series", "voltage"], carried=[8], practice=True)

spot("S18-62", "P2.19", 1, "A 6.0 V battery is connected in series with a lamp and a resistor. A student works out the voltage across the resistor.",
     ["Supply voltage = 6.0 V",
      "Voltage across lamp = 3.6 V",
      "Voltage across resistor = 6.0 + 3.6",
      "= 9.6 V"], 2,
     [o("Voltage across resistor = 6.0 − 3.6", True),
      o("Voltage across resistor = 3.6 − 6.0", why="That gives a negative voltage. Take the lamp's share from the supply: 6.0 − 3.6."),
      o("Voltage across resistor = 6.0 ÷ 3.6", why="Voltages in series add up to the supply, so subtract, don't divide."),
      o("Voltage across resistor = 3.6 ÷ 6.0", why="That is the lamp's fraction of the supply, not a voltage. The two voltages add up to 6.0 V, so subtract: 6.0 − 3.6.")],
     "In series the two voltages add up to the supply: 6.0 − 3.6 = 2.4 V. More than the supply voltage (9.6 V) can't be right.",
     ["series", "voltage"], carried=[3], practice=True, not_with=["S18-23"])

spot("S18-63", "P2.19", 2, "A 12 V supply is connected in series with a 100 Ω resistor and component X. The current is 40 mA. A student works out the resistance of X.",
     ["Current = 40 ÷ 1000",
      "= 0.040 A",
      "V = I × R",
      "12 = 0.040 × R",
      "R = 12 ÷ 0.040",
      "R = 300 Ω",
      "Resistance of X = 300 + 100",
      "= 400 Ω"], 6,
     [o("Resistance of X = 300 − 100", True),
      o("Resistance of X = 300 ÷ 100", why="In series resistances add, so take the known one away: 300 − 100."),
      o("Resistance of X = 100 − 300", why="That gives a negative resistance. Take the known resistor from the total: 300 − 100."),
      o("Resistance of X = 100 ÷ 300", why="100 ÷ 300 gives the fraction of the total resistance from the known resistor. To find X in ohms, subtract: 300 − 100.")],
     "The total (300 Ω) is the 100 Ω resistor plus X.\n300 = 100 + X\nX = 300 − 100\nX = 200 Ω",
     ["series", "total resistance"], carried=[7], practice=True)

spot("S18-64", "P2.8", 2, "A student predicts what happens when the battery in a series circuit is changed.",
     ["A 3.0 V battery is connected to two resistors in series.",
      "The current is 0.20 A.",
      "The battery is replaced with a 6.0 V battery.",
      "The total resistance is now bigger, so the current is smaller."], 3,
     [o("The total resistance is the same, so the current is larger.", True),
      o("The total resistance is the same, so the current is smaller.", why="With the same resistance, a bigger voltage pushes a bigger current, not a smaller one."),
      o("The total resistance is now smaller, so the current is larger.", why="The resistors haven't changed, so the total resistance is the same. It's the bigger voltage that raises the current."),
      o("The total resistance is now smaller, so the current is smaller.", why="The resistors haven't changed, so the total resistance is the same. And a smaller resistance would give a larger current, not a smaller one.")],
     "Same resistors, so the same total resistance. Doubling the voltage doubles the current: 0.40 A.",
     ["series", "voltage", "current"], practice=True, not_with=["S18-04"])
