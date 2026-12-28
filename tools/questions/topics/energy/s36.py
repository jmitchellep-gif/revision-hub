# Energy star S36 Power (P4.16, P4.17).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/energy/misconceptions.md):
# 'energy in a given time' or a formula such as P = IV given as the definition; minutes, hours or one day not changed to
# seconds (a missing factor of 60); kJ, MJ and kW not converted; rearranging P = W / t upside down.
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


def _set(item_id, **kw):
    for it in items:
        if it["id"] == item_id:
            it.update(kw)


def ds(n):
    """Display a given value: floats exactly as written in the data (2.0, 0.75), whole numbers with spaces."""
    return str(n) if isinstance(n, float) else sp(n)


def art(th):
    return ("An " if th[0] in "aeiou" else "A ") + th


def sp(n):
    """Number as students write it: a space every three digits from 10 000 up."""
    s = ("%f" % n).rstrip("0").rstrip(".")
    whole, _, dec = s.partition(".")
    if len(whole) > 4:
        whole = "{:,}".format(int(whole)).replace(",", " ")
    return whole + ("." + dec if dec else "")


# =====================================================================
# P4.16 power as the rate of transfer of energy or the rate of doing work
# =====================================================================

mcq("S36-01", "P4.16", 1, "Which of these is the power of a device?",
    [o("The energy it transfers each second", True),
     o("The total energy it transfers", why="That is an amount of energy, measured in joules. Power is how much energy is transferred each second."),
     o("The charge that flows through it each second", why="Charge flowing each second is the current. Power is the energy transferred each second."),
     o("The total charge that flows through it", why="That is the charge, measured in coulombs. Power is the energy transferred each second.")],
    "Power is the rate of energy transfer: the energy transferred each second. 1 W means 1 J transferred every second.",
    ["power", "rate of energy transfer"], not_with=["S36-02", "S36-03", "S36-06"])

typed("S36-02", "P4.16", 1, "What is meant by power? Answer in words.", "A short phrase",
      ["rate of energy transfer", "rate of doing work", "rate at which energy is transferred", "rate at which work is done",
       "energy transferred per second", "work done per second", "energy transferred per unit time", "work done per unit time",
       "energy transferred each second", "energy per second", "how fast energy is transferred", "how quickly energy is transferred",
       "work done divided by time taken", "energy transferred divided by time", "energy transferred / time", "energy transferred / time taken", "work done / time", "work done / time taken", "joules transferred per second", "joules transferred each second",
       "joules of energy per second", "joules of energy transferred per second"],
      ["energy transferred in a given time", "energy in a given time", "amount of energy transferred in a given time", "energy transferred in a unit time",
       "energy", "work done", "energy transferred", "current times voltage", "current x voltage", "energy stored",
       "force per second", "energy over time", "work done over time", "energy transferred over time", "joules per second",
       "energy transferred in one second", "energy transferred in 1 second"],
      ["the rate of energy transfer", "rate of transfer of energy", "the rate of doing work", "energy transferred per second", "the energy transferred every second",
       "amount of energy transferred each second", "work done per second", "the rate at which energy is transferred", "how much energy is transferred per second",
       "how quickly work is done", "energy transfered per second", "rate of energy transferr", "joules of energy transferred per second", "energy per unit time",
       "energy transferred divided by time taken", "the work done each second", "rate of energy transfered", "how fast energy is transfered",
       "how quick energy is transferred", "the speed at which energy is transferred", "joules transferred per second",
       "joules of energy per second"],
      ["energy transferred in a given time", "the amount of energy in a given time", "energy transferred in a unit time", "energy", "work done", "current times voltage",
       "energy stored per second", "the force per second", "the total energy transferred", "energy over time", "energy transferred in a time",
       "the energy stored in a device", "current multiplied by voltage", "joules per second", "energy transferred in one second", "not energy per second",
       "force times distance", "rate of energy", "rate of work", "rate of change of energy"],
      "Power is the rate of energy transfer (or the rate of doing work): the energy transferred per second.",
      ["power", "rate of energy transfer", "work done"],
      rw={"energy transferred in a given time": "Energy in a given time is still an amount of energy. Make it a rate: energy transferred per second.",
          "energy in a given time": "Energy in a given time is still an amount of energy. Make it a rate: energy transferred per second.",
          "amount of energy transferred in a given time": "Energy in a given time is still an amount of energy. Make it a rate: energy transferred per second.",
          "energy transferred in a unit time": "Power is a rate, so write \"per\": the energy transferred per second, or per unit time.",
          "energy": "Power isn't an amount of energy. It is how fast energy is transferred: the energy transferred per second.",
          "work done": "Power isn't the work done itself. It is how fast work is done: the work done per second.",
          "energy transferred": "That is an amount of energy. Power is the energy transferred per second.",
          "current times voltage": "That is one way to work out electrical power, not what power means. Power is the rate of energy transfer.",
          "current x voltage": "That is one way to work out electrical power, not what power means. Power is the rate of energy transfer.",
          "energy stored": "Power isn't stored. It is the rate at which energy is transferred.",
          "force per second": "Power is about energy, not force: the energy transferred per second.",
          "energy over time": "Make the rate clear: energy transferred per second, or energy transferred divided by time.",
          "work done over time": "Make the rate clear: work done per second, or work done divided by time.",
          "energy transferred over time": "Make the rate clear: energy transferred per second, or energy transferred divided by time.",
          "joules per second": "That is the unit of power, not what power is.",
          "energy transferred in one second": "Power is a rate, so write \"per second\": the energy transferred per second.",
          "energy transferred in 1 second": "Power is a rate, so write \"per second\": the energy transferred per second."},
      accept_if=[["rate", "energy", "transfer"], ["rate", "energy", "transferred"], ["rate", "doing", "work"], ["rate", "work", "done"], ["energy", "per", "second"], ["energy", "each", "second"], ["energy", "every", "second"],
                 ["work", "per", "second"], ["work", "each", "second"], ["work", "every", "second"], ["energy", "per", "unit", "time"],
                 ["work", "per", "unit", "time"], ["how", "fast", "energy"], ["how", "quickly", "energy"], ["how", "fast", "work"], ["how", "quickly", "work"],
                 ["energy", "divided", "time"], ["work", "divided", "time"],
                 ["how", "quick", "energy"], ["how", "quick", "work"], ["speed", "energy", "transferred"], ["fast", "energy", "transferred"]],
      reject_words=["given", "total", "stored", "store", "stores", "force", "current", "voltage", "charge", "distance", "multiplied", "times", "not"],
      not_with=["S36-01", "S36-03", "S36-06"], model="The rate of energy transfer")

v = [{"dev": d, "P": p} for d, p in [("lamp", 60), ("kettle", "2200"), ("motor", 750), ("heater", "1500")]]
mcq("S36-03", "P4.16", 1, "A {dev} has a power of {P} W. What does this mean?",
    [o("It transfers {P} J of energy every second.", True),
     o("It transfers {P} J of energy every hour.", why="A watt is a joule per second, not per hour. In one hour it would transfer 3600 times as much."),
     o("It transfers {P} J of energy altogether.", why="Power isn't a total. The total energy depends on how long it is switched on: {P} J for every second."),
     o("It stores {P} J of energy altogether.", why="Power is about transferring energy, not storing it: {P} J every second.")],
    "1 W = 1 J/s. A power of {P} W means {P} J of energy is transferred every second.",
    ["power", "watt"], variants=v, not_with=["S36-01", "S36-02", "S36-06", "S36-18"])

twotier("S36-04", "P4.16", 2,
        "Two cranes lift identical loads through the same height. A tower crane takes 20 s. A mobile crane takes 30 s.",
        "Which crane has the greater power?",
        [o("The tower crane", True),
         o("The mobile crane", why="It takes longer to do the same work, so it transfers energy more slowly: less power."),
         o("They have the same power", why="They do the same work, but the tower crane does it in less time. Power is work done ÷ time.")],
        "Why?",
        [o("It does the same work in less time.", True, sup="The tower crane"),
         o("It does more work on its load.", why="The loads and heights are the same, so each crane does the same work.", sup="The tower crane"),
         o("It transfers energy for more time.", why="Taking longer to do the same work means a smaller power, not a greater one.", sup="The mobile crane"),
         o("Equal loads and heights mean equal power.", why="They mean equal work done, but power also depends on the time. The tower crane does the work faster.", sup="They have the same power")],
        "Power is the rate of doing work. Both cranes do the same work, and the tower crane does it in less time, so it has the greater power.",
        ["power", "rate of doing work", "work done"])

_U = ["watt (W)", "joule (J)", "second (s)", "newton (N)"]
cols("S36-05", "P4.16", 1, "What is the unit of each quantity? Choose one answer in each column.",
     [("Power", [o(_U[0], True), o(_U[1], why="The joule is the unit of energy and work done. Power is in watts: 1 W = 1 J/s."),
                 o(_U[2], why="The second is the unit of time. Power is in watts."), o(_U[3], why="The newton is the unit of force. Power is in watts.")]),
      ("Work done", [o(_U[0], why="The watt is the unit of power. Work done is energy transferred, in joules."), o(_U[1], True),
                     o(_U[2], why="The second is the unit of time. Work done is in joules."), o(_U[3], why="The newton is the unit of force. Work done = force × distance, in joules.")]),
      ("Time taken", [o(_U[0], why="The watt is the unit of power. Time is in seconds."), o(_U[1], why="The joule is the unit of energy. Time is in seconds."),
                      o(_U[2], True), o(_U[3], why="The newton is the unit of force. Time is in seconds.")])],
     "Power in watts (W), work done in joules (J), time in seconds (s). With these units: power = work done ÷ time taken.",
     ["watt", "joule", "power", "work done"])

multi("S36-06", "P4.16", 2, "Which of these is the same as a power of 1 W? Choose all that apply.",
      [o("1 joule of energy transferred each second", True),
       o("1 joule of work done each second", True),
       o("1 J/s", True),
       o("1 joule of energy transferred each hour", why="A watt is a joule per second. 1 J per hour is 3600 times smaller than 1 W."),
       o("1 joule of work done each metre", why="Work done per metre is a force: 1 J per metre is 1 N. Power is per second."),
       o("1 J × s", why="Power is energy divided by time, so its unit is J/s, not J × s.")],
      "1 W = 1 J/s: one joule of energy transferred, or one joule of work done, every second.",
      ["watt", "power", "rate of doing work"], not_with=["S36-01", "S36-02", "S36-03"])

twotier("S36-07", "P4.16", 2,
        "The graph shows the energy transferred by two motors, P and Q, against time.",
        "Which motor has the greater power?",
        [o("Motor Q", True),
         o("Motor P", why="P transfers more energy altogether, but over a longer time. Per second, P transfers 800 ÷ 50 = 16 J and Q transfers 600 ÷ 25 = 24 J."),
         o("They have the same power", why="Work out each gradient: P 800 ÷ 50 = 16 W, Q 600 ÷ 25 = 24 W.")],
        "Why?",
        [o("Its line is steeper, so it transfers more energy each second.", True, sup="Motor Q"),
         o("Its line ends higher, so it transfers more energy altogether.", why="The total energy depends on how long the motor runs. Power is the energy each second: the gradient.", sup="Motor P"),
         o("Its line goes on for longer, so it does more work altogether.", why="Running for longer adds to the total work, not to the work done each second.", sup="Motor P"),
         o("Both lines start at zero, so they transfer energy equally fast.", why="Every line starts at zero here. How fast energy is transferred is shown by the steepness.", sup="They have the same power")],
        "Power is the energy transferred per second, so on an energy-time graph it is the gradient.\nP: 800 ÷ 50 = 16 W\nQ: 600 ÷ 25 = 24 W",
        ["power", "gradient", "rate of energy transfer"],
        graph=dict(kind="line", xlabel="time in s", ylabel="energy transferred in J", xmax=50, ymax=800, xstep=10, ystep=100,
                   lines=[dict(pts=[[0, 0], [50, 800]], label="P"), dict(pts=[[0, 0], [25, 600]], label="Q")]))

# =====================================================================
# P4.17 power = work done ÷ time taken
# =====================================================================

mcq("S36-08", "P4.17", 2, "Which heater has the greatest power?",
    [o("A heater that transfers 2400 J in 40 s", True),
     o("A heater that transfers 6000 J in 200 s", why="It transfers the most energy, but over the longest time: 6000 ÷ 200 = 30 W."),
     o("A heater that transfers 900 J in 20 s", why="It takes the shortest time, but transfers little energy: 900 ÷ 20 = 45 W."),
     o("A heater that transfers 4500 J in 90 s", why="4500 ÷ 90 gives 50 W. Work out each one: 2400 ÷ 40 gives 60 W, the greatest.")],
    "Power = energy transferred ÷ time\n6000 ÷ 200 = 30 W\n2400 ÷ 40 = 60 W\n900 ÷ 20 = 45 W\n4500 ÷ 90 = 50 W\nNeither the most energy nor the shortest time decides it on its own.",
    ["power", "rate of energy transfer"])

# ---- P = W / t ----
v = []
for th, eg, eu, tg, tu, b in [("lamp", 1800, "J", 40, "s", 0), ("motor", 4500, "J", 90, "s", 0), ("heater", 24000, "J", 20, "s", 0),
                              ("toaster", 8000, "J", 10, "s", 0), ("drill", 17500, "J", 25, "s", 0), ("fan", 1500, "J", 60, "s", 0),
                              ("heater", 126, "kJ", 60, "s", 1), ("motor", 3600, "J", 2, "minutes", 1), ("hairdryer", 48, "kJ", 40, "s", 1),
                              ("lamp", 6300, "J", 3, "minutes", 1), ("cooker", 63, "kJ", 35, "s", 1), ("fan", 1800, "J", 1.5, "minutes", 1),
                              ("kettle", 270, "kJ", 2.5, "minutes", 2), ("heater", 9.0, "MJ", 1, "hour", 2), ("lamp", 0.36, "MJ", 2.0, "hours", 2),
                              ("freezer", 8.64, "MJ", 1, "day", 2), ("motor", 1.2, "MJ", 20, "minutes", 2), ("immersion heater", 8.1, "MJ", 1.5, "hours", 2)]:
    ej = eg * {"J": 1, "kJ": 1e3, "MJ": 1e6}[eu]
    ts = tg * {"s": 1, "minutes": 60, "hour": 3600, "hours": 3600, "day": 86400}[tu]
    v.append({"th": art(th), "E": "%s %s" % (ds(eg), eu), "t": "%s %s" % (ds(tg), tu), "Ej": r6(ej), "ts": r6(ts), "Eg": eg, "tg": tg,
              "answer": r6(ej / ts), "_b": b})
numeric("S36-09", "P4.17", 1, "{th} transfers {E} of energy in {t}. Calculate its power.", "W", v,
        "Power = energy transferred ÷ time taken, with energy in J and time in s: kJ × 1000, MJ × 1 000 000, minutes × 60, hours × 3600, and one day is 86 400 s.",
        ["power", "work done", "unit conversion"],
        wrong_from=["Ej*ts", "ts/Ej", "Eg/tg", "Eg/ts", "Ej/tg", "Ej/(tg*60)", "Ej/(tg*3600)", "Ej/(tg*100)"])
_split_by("S36-09", notes=("joules and seconds", "one unit to convert", "MJ, kJ, hours or a day to convert"))
_set("S36-09a", feedback="Power = energy transferred ÷ time taken. With energy in J and time in s, the power is in W.")

# ---- W = P x t ----
v = []
for th, pg, pu, tg, tu, b in [("lamp", 40, "W", 30, "s", 0), ("motor", 250, "W", 12, "s", 0), ("heater", 1500, "W", 20, "s", 0),
                              ("fan", 45, "W", 60, "s", 0), ("drill", 600, "W", 15, "s", 0), ("television", 120, "W", 50, "s", 0),
                              ("kettle", 2.5, "kW", 40, "s", 1), ("heater", 1.8, "kW", 25, "s", 1), ("lamp", 60, "W", 5, "minutes", 1),
                              ("motor", 750, "W", 2, "minutes", 1), ("toaster", 1.2, "kW", 50, "s", 1), ("fan", 35, "W", 4, "minutes", 1),
                              ("kettle", 2.5, "kW", 3, "minutes", 2), ("heater", 2.0, "kW", 2.5, "hours", 2), ("oven", 3.5, "kW", 20, "minutes", 2),
                              ("hairdryer", 1.6, "kW", 4.5, "minutes", 2), ("motor", 0.75, "kW", 40, "minutes", 2), ("heater", 2.5, "kW", 3, "hours", 2)]:
    pw = pg * (1000 if pu == "kW" else 1)
    ts = tg * {"s": 1, "minutes": 60, "hours": 3600}[tu]
    v.append({"th": art(th), "P": "%s %s" % (ds(pg), pu), "t": "%s %s" % (ds(tg), tu), "Pw": r6(pw), "ts": r6(ts), "Pg": pg, "tg": tg,
              "answer": r6(pw * ts), "_b": b})
numeric("S36-10", "P4.17", 1, "{th} has a power of {P}. It is switched on for {t}. How much energy does it transfer?", "J", v,
        "Power = work done ÷ time, with power in W (kW × 1000) and time in s (minutes × 60, hours × 3600). Put the numbers in, then multiply both sides by the time.",
        ["power", "work done", "unit conversion"],
        wrong_from=["Pw/ts", "ts/Pw", "Pg*tg", "Pw*tg", "Pg*ts", "Pw*tg*60", "Pw*tg*100"])
_split_by("S36-10", notes=("watts and seconds", "one unit to convert", "kW and minutes or hours"))
_set("S36-10a", feedback="Power = work done ÷ time. Put the numbers in, then multiply both sides by the time. With power in W and time in s, the energy is in J.")

# ---- t = W / P ----
v = []
for th, eg, eu, pg, pu, b in [("motor", 3000, "J", 150, "W", 0), ("lamp", 2400, "J", 60, "W", 0), ("heater", 45000, "J", 1500, "W", 0),
                              ("drill", 12000, "J", 800, "W", 0), ("fan", 900, "J", 45, "W", 0), ("toaster", 27000, "J", 900, "W", 0),
                              ("kettle", 240, "kJ", 2000, "W", 1), ("motor", 7200, "J", 1.2, "kW", 1), ("heater", 54, "kJ", 1800, "W", 1),
                              ("toaster", 72, "kJ", 900, "W", 1), ("hairdryer", 9600, "J", 1.6, "kW", 1), ("vacuum cleaner", 24000, "J", 1.2, "kW", 1),
                              ("kettle", "0.60", "MJ", 2500, "W", 2), ("heater", 5.4, "MJ", 3000, "W", 2), ("oven", 1.8, "MJ", 2500, "W", 2),
                              ("motor", "0.90", "MJ", 1500, "W", 2), ("immersion heater", 7.2, "MJ", 3000, "W", 2), ("lamp", "0.18", "MJ", 60, "W", 2)]:
    eshow = eg if isinstance(eg, str) else ds(eg)   # strings keep the trailing zero (0.60 MJ)
    eg = float(eg) if isinstance(eg, str) else eg
    ej = eg * {"J": 1, "kJ": 1e3, "MJ": 1e6}[eu]
    pw = pg * (1000 if pu == "kW" else 1)
    ans = ej / pw / (60 if b == 2 else 1)
    v.append({"th": art(th), "E": "%s %s" % (eshow, eu), "P": "%s %s" % (ds(pg), pu), "Ej": r6(ej), "Pw": r6(pw), "Eg": eg, "Pg": pg,
              "answer": r6(ans), "_b": b})
numeric("S36-11", "P4.17", 2, "{th} with a power of {P} transfers {E} of energy. How long is it switched on for?", "s", v,
        "Power = work done ÷ time, with energy in J and power in W. Put the numbers in, then rearrange to find the time.",
        ["power", "work done", "rearranging"],
        wrong_from=["Pw/Ej", "Ej*Pw", "Eg/Pg", "Eg/Pw", "Ej/Pg", "Ej/Pw", "Ej/Pw/100", "Ej/Pw/3600"])
_split_by("S36-11", notes=("joules and watts", "kJ or kW to convert", "MJ to convert, answer in minutes"), levels=(2, 2, 3))
_set("S36-11a", level=1)
_set("S36-11c", unit={"show": "minutes"},
     stem="{th} with a power of {P} transfers {E} of energy. How many minutes is it switched on for?",
     feedback="Put the numbers into power = work done ÷ time, with energy in J (MJ × 1 000 000) and power in W, then rearrange to find the time. That gives the time in seconds: divide by 60 for minutes.")

# ---- lifting: P = m g h / t ----
v = []
for txt, m, h, t, mg, hg, tg, b in [
        ("A motor lifts a load of weight 500 N through 3.0 m in 6.0 s.", 50, 3.0, 6.0, 50, 3.0, 6.0, 0),
        ("A crane lifts a load of weight 1200 N through 5.0 m in 20 s.", 120, 5.0, 20, 120, 5.0, 20, 0),
        ("A winch lifts a load of weight 800 N through 2.5 m in 4.0 s.", 80, 2.5, 4.0, 80, 2.5, 4.0, 0),
        ("A hoist lifts a load of weight 250 N through 12 m in 15 s.", 25, 12, 15, 25, 12, 15, 0),
        ("A crane lifts a load of weight 2000 N through 9.0 m in 30 s.", 200, 9.0, 30, 200, 9.0, 30, 0),
        ("A student lifts a bag of weight 60 N through 1.5 m in 2.0 s.", 6, 1.5, 2.0, 6, 1.5, 2.0, 0),
        ("A crane lifts a 400 kg load through 15 m in 20 s.", 400, 15, 20, 400, 15, 20, 1),
        ("A lift raises a total mass of 600 kg through 12 m in 18 s.", 600, 12, 18, 600, 12, 18, 1),
        ("A student of mass 55 kg climbs stairs of vertical height 4.0 m in 5.0 s.", 55, 4.0, 5.0, 55, 4.0, 5.0, 1),
        ("A winch lifts an 80 kg load through 6.0 m in 8.0 s.", 80, 6.0, 8.0, 80, 6.0, 8.0, 1),
        ("A forklift lifts a 250 kg crate through 2.4 m in 4.0 s.", 250, 2.4, 4.0, 250, 2.4, 4.0, 1),
        ("A climber of mass 70 kg climbs a vertical height of 9.0 m in 30 s.", 70, 9.0, 30, 70, 9.0, 30, 1),
        ("A toy motor lifts a 400 g mass through 75 cm in 5.0 s.", 0.4, 0.75, 5.0, 400, 75, 5.0, 2),
        ("A crane lifts a 1500 kg load through 20 m in 2.0 minutes.", 1500, 20, 120, 1500, 20, 2.0, 2),
        ("A lift raises a total mass of 800 kg through 30 m in 0.5 minutes.", 800, 30, 30, 800, 30, 0.5, 2),
        ("A model crane lifts a 250 g mass through 60 cm in 2.0 s.", 0.25, 0.6, 2.0, 250, 60, 2.0, 2),
        ("A hoist lifts a 300 kg load through 45 m in 1.5 minutes.", 300, 45, 90, 300, 45, 1.5, 2),
        ("A winch lifts a 120 kg load through 80 cm in 4.0 s.", 120, 0.8, 4.0, 120, 80, 4.0, 2)]:
    v.append({"txt": txt, "m": m, "h": h, "t": t, "mg": mg, "hg": hg, "tg": tg, "answer": r6(m * 10 * h / t), "_b": b})
numeric("S36-12", "P4.17", 2, "{txt} Take g = 10 N/kg. Calculate the useful power.", "W", v,
        "Work done lifting = weight × height, in J (weight from m × g, mass in kg, height in m).\nPower = work done ÷ time, with time in s.",
        ["power", "work done", "gravitational potential energy"],
        wrong_from=["m*h/t", "m*10*h*t", "t/(m*10*h)", "mg*10*hg/tg", "m*10*hg/t", "m*10*h/tg", "mg*10*h/t", "m*10/t", "m*h*t"])
_split_by("S36-12", notes=("weight given", "mass given", "g, cm or minutes to convert"))
_set("S36-12a", stem="{txt} Calculate the useful power.", feedback="Work done lifting = weight × height\nPower = work done ÷ time taken")

v = []
for th, pg, pu, m, h in [("crane", 3.0, "kW", 500, 18), ("winch", 600, "W", 90, 8.0), ("lift motor", 12, "kW", 900, 20),
                         ("motor", 250, "W", 40, 5.0), ("hoist", 2.0, "kW", 320, 15), ("crane", 4.0, "kW", 1200, 25)]:
    pw = pg * (1000 if pu == "kW" else 1)
    v.append({"th": th, "P": "%s %s" % (ds(pg), pu), "m": m, "h": h, "Pw": pw, "Pg": pg, "answer": r6(m * 10 * h / pw)})
numeric("S36-13", "P4.17", 3, "A {th} has a useful power of {P}. It lifts a {m} kg load through a height of {h} m. Take g = 10 N/kg. How long does this take?", "s", v,
        "Work done = m × g × h.\nThen power = work done ÷ time, with power in W: put the numbers in, then rearrange to find the time.",
        ["power", "work done", "rearranging"],
        wrong_from=["m*h/Pw", "Pw/(m*10*h)", "m*10*h*Pw", "m*10*h/Pg", "m*10/Pw", "Pw/(m*h)"])

v = []
for th, m, s, t in [("car of mass", 1000, 20, 10), ("cyclist (including the bike) of mass", 80, 10, 8), ("sprinter of mass", 60, 9, 3),
                    ("motorbike (including the rider) of mass", 250, 24, 6), ("tram of mass", 40000, 15, 60), ("skateboarder of mass", 50, 6, 5)]:
    v.append({"th": th, "m": sp(m), "mm": m, "v": s, "t": t, "answer": r6(0.5 * m * s * s / t)})
numeric("S36-14", "P4.17", 3, "A {th} {m} kg speeds up from rest to {v} m/s in {t} s. Ignore friction and air resistance. "
        "Calculate the mean power transferred to its kinetic store.", "W", v,
        "Energy transferred to the kinetic store = ½ × m × v².\nPower = that energy ÷ time taken.",
        ["power", "kinetic energy", "work done"],
        wrong_from=["mm*v*v/t", "0.5*mm*v/t", "mm*v/t", "0.5*mm*v*v*t", "0.5*mm*v*v", "0.5*mm*v*v/t/60"])

v = []
for x, e in [(50, 1000), (50, 600), (40, 1000), (50, 800), (20, 1000), (40, 600)]:
    v.append({"x": x, "e": e, "answer": r6(e / x)})
numeric("S36-15", "P4.17", 2, "The graph shows the energy transferred by a motor against time. What is the power of the motor?", "W", v,
        "Power = energy transferred ÷ time. Read any point on the line, for example the end: energy ÷ time. This is the gradient of the line.",
        ["power", "gradient", "work done"], wrong_from=["x/e", "e*x", "e/x/60", "e"],
        graph=dict(kind="line", xlabel="time in s", ylabel="energy transferred in J", xmax=50, ymax=1000, xstep=10, ystep=200,
                   lines=[dict(pts=[[0, 0], ["{x}", "{e}"]])]))

v = []
for m, h, t1, t2, t3 in [(56, 3.0, 4.2, 3.7, 4.1), (46, 3.6, 4.4, 4.9, 4.5), (68, 2.5, 3.1, 3.5, 3.6), (45, 3.6, 5.6, 6.1, 6.3),
                         (52, 3.0, 2.4, 2.9, 2.5), (60, 4.8, 6.8, 7.5, 7.3)]:
    v.append({"m": m, "h": h, "t1": t1, "t2": t2, "t3": t3, "answer": r6(m * 10 * h / ((t1 + t2 + t3) / 3))})
numeric("S36-16", "P4.17", 3, "A student of mass {m} kg runs up stairs of vertical height {h} m. Her times for three runs are {t1} s, {t2} s and {t3} s. "
        "Take g = 10 N/kg. Use the mean time to calculate her useful power.", "W", v,
        "Work done = m × g × h\nMean time = (sum of the three times) ÷ 3\nPower = work done ÷ mean time",
        ["power", "work done", "mean"],
        wrong_from=["m*10*h/t1", "m*10*h/t2", "m*10*h/t3", "m*h/((t1+t2+t3)/3)", "m*10*h/(t1+t2+t3)", "m*10*h*(t1+t2+t3)/3"])

twotier("S36-17", "P4.17", 3,
        "Kettle X has a power of 2.4 kW and is switched on for 2.5 minutes. Kettle Y has a power of 2000 W and is switched on for 3.0 minutes.",
        "Which kettle transfers more energy?",
        [o("Both transfer the same", True),
         o("Kettle X transfers more", why="X transfers energy faster, but for less time: 2400 × 150 = 360 000 J, the same as Y."),
         o("Kettle Y transfers more", why="Y is on for longer, but at a lower power: 2000 × 180 = 360 000 J, the same as X.")],
        "Why?",
        [o("Power × time is 360 000 J for X and 360 000 J for Y.", True, sup="Both transfer the same"),
         o("Power × time is 360 000 J for X and 6000 J for Y.", why="Y's time is still in minutes: 3.0 minutes = 180 s, so Y is also 2000 × 180 = 360 000 J.", sup="Kettle X transfers more"),
         o("Power × time is 6.0 J for X and 6000 J for Y.", why="Change both to W and s first: X is 2400 × 150 and Y is 2000 × 180, both 360 000 J.", sup="Kettle Y transfers more"),
         o("Power × time is 6000 J for X and 6000 J for Y.", why="Both times are still in minutes. In seconds, X is 2400 × 150 and Y is 2000 × 180: 360 000 J each, not 6000 J.", sup="Both transfer the same")],
        "Power = work done ÷ time, so the energy transferred is the power multiplied by the time, with power in W and time in s.\nX: 2400 W × 150 s = 360 000 J\nY: 2000 W × 180 s = 360 000 J\nGreater power means faster transfer, not always more energy.",
        ["power", "work done", "rate of energy transfer"])

multi("S36-18", "P4.17", 2, "A motor has a power of 500 W. Which of these are true? Choose all that apply.",
      [o("It transfers 5000 J in 10 s.", True),
       o("It transfers 30 000 J in 1 minute.", True),
       o("It transfers 1000 J in 2 s.", True),
       o("It transfers 500 J in 1 minute.", why="1 minute is 60 s, so it transfers 500 × 60 = 30 000 J."),
       o("It transfers 250 J in 2 s.", why="That divides by the time. From 500 = W ÷ 2, multiply by the time: 500 × 2 gives 1000 J."),
       o("It transfers 2500 J in 50 s.", why="500 × 50 = 25 000 J, not 2500 J.")],
      "Power = work done ÷ time, with time in seconds. 500 W means 500 J every second: 1000 J in 2 s, 5000 J in 10 s, 30 000 J in 60 s.",
      ["power", "work done", "unit conversion"], not_with=["S36-03"])

mcq("S36-19", "P4.17", 2, "Which of these would double the power of a motor?",
    [o("Doing the same work in half the time", True),
     o("Doing the same work in twice the time", why="Taking twice as long to do the same work halves the power: P = W ÷ t."),
     o("Doing twice the work in twice the time", why="Both double, so W ÷ t stays the same: the power doesn't change."),
     o("Doing half the work in half the time", why="Both halve, so W ÷ t stays the same: the power doesn't change.")],
    "Power = work done ÷ time. Halving the time for the same work doubles the power. Changing work and time by the same factor leaves the power the same.",
    ["power", "work done"])

# ---- Spot the error (Star check) ----
spot("S36-20", "P4.17", 2, "A 2.4 kW kettle is switched on for 3.0 minutes. A student calculates the energy it transfers.",
     ["P = W ÷ t", "2400 = W ÷ 3.0", "W = 2400 × 3.0", "W = 7200 J"], 1,
     [o("2400 = W ÷ 180", True),
      o("2400 = W ÷ 300", why="A minute is 60 s, not 100 s, so 3.0 minutes is 3.0 × 60, which is 180 s."),
      o("2400 = W × 180", why="The time in seconds is now right, but P = W ÷ t: the work done is divided by the time."),
      o("2400 = W × 300", why="Two slips: a minute is 60 s, not 100 s (180 s), and P = W ÷ t has a divide.")],
     "The time must be in seconds.\nt = 3.0 × 60\n= 180 s\nP = W ÷ t\n2400 = W ÷ 180\nW = 2400 × 180\nW = 432 000 J\nNot changing minutes to seconds is a common exam mistake.",
     ["power", "work done", "unit conversion"], carried=[2, 3])

spot("S36-21", "P4.17", 2, "A motor has a power of 1.5 kW. A student calculates how long it takes to transfer 4500 J.",
     ["P = W ÷ t", "1500 = 4500 ÷ t", "t = 1500 ÷ 4500", "t = 0.33 s"], 2,
     [o("t = 4500 ÷ 1500", True),
      o("t = 4500 ÷ 1.5", why="Energy on top is now right, but keep the power in watts, as in line 2: 1500 W. 4500 ÷ 1.5 gives 3000 s."),
      o("t = 4500 × 1500", why="From line 2, multiply both sides by t, then divide by 1500: the energy is divided by the power, not multiplied."),
      o("t = 4500 × 1.5", why="Two slips: divide the energy by the power, don't multiply, and the power is 1500 W, as in line 2.")],
     "Line 2 is right. Multiply both sides by t, then divide by 1500.\nt = 4500 ÷ 1500\nt = 3.0 s\nCheck the answer: 0.33 s is far too short for a 1.5 kW motor to transfer 4500 J.",
     ["power", "rearranging"], carried=[3])

spot("S36-22", "P4.17", 3, "A crane lifts a 600 kg load through a height of 15 m in 1.5 minutes. Take g = 10 N/kg. A student calculates the crane's useful power.",
     ["W = m × g × h", "= 600 × 10 × 15", "= 90 000 J", "P = W ÷ t", "= 90 000 × 1.5", "= 135 000 W"], 4,
     [o("= 90 000 ÷ 90", True),
      o("= 90 000 ÷ 150", why="Dividing is now right, but a minute is 60 s, not 100 s: 1.5 minutes = 90 s."),
      o("= 90 000 × 90", why="The time in seconds is right, but P = W ÷ t: divide the work done by the time."),
      o("= 90 000 × 150", why="Two slips: P = W ÷ t needs a divide, and 1.5 minutes is 90 s, not 150 s.")],
     "The time must be in seconds.\n1.5 minutes = 90 s\nP = W ÷ t\n= 90 000 ÷ 90\n= 1000 W\nThe student multiplied, and left the time in minutes.",
     ["power", "work done", "unit conversion"], carried=[5])

# ---- Spot the error practice set ----
spot("S36-61", "P4.17", 2, "An 800 kg car speeds up from rest to 15 m/s in 10 s. Ignore friction and air resistance. A student calculates the mean power transferred to its kinetic store.",
     ["KE = ½ × m × v", "= ½ × 800 × 15", "= 6000 J", "P = W ÷ t", "= 6000 ÷ 10", "= 600 W"], 0,
     [o("KE = ½ × m × v²", True),
      o("KE = m × v²", why="Squaring v is now right, but kinetic energy has a ½: KE = ½ × m × v²."),
      o("KE = ½ × m² × v", why="It is the speed that is squared, not the mass."),
      o("KE = m² × v", why="Two slips: keep the ½, and square the speed, not the mass.")],
     "The car starts from rest, so its kinetic energy at the start is 0 J. The energy transferred is its kinetic energy at the end.\nKE = ½ × m × v²\n= ½ × 800 × 15²\n= 90 000 J\nEnergy transferred = 90 000 − 0\n= 90 000 J\nP = W ÷ t\n= 90 000 ÷ 10\n= 9000 W\nForgetting to square the speed is a common exam mistake.",
     ["power", "kinetic energy"], carried=[1, 2, 4, 5], practice=True)

spot("S36-62", "P4.17", 2, "A 60 W lamp is switched on for 2.5 hours. A student calculates the energy it transfers.",
     ["P = W ÷ t", "t = 2.5 × 60 s", "= 150 s", "60 = W ÷ 150", "W = 60 × 150", "W = 9000 J"], 1,
     [o("t = 2.5 × 3600 s", True),
      o("t = 2.5 ÷ 3600 s", why="Dividing makes the time smaller. Hours to seconds means multiplying: 2.5 × 3600 s."),
      o("t = 2.5 × 360 s", why="One hour is 60 × 60 = 3600 s, not 360 s."),
      o("t = 2.5 ÷ 360 s", why="Two slips: hours to seconds means multiplying, and one hour is 60 × 60 = 3600 s, not 360 s.")],
     "An hour is 60 minutes of 60 s each: 3600 s.\nt = 2.5 × 3600\n= 9000 s\nP = W ÷ t\n60 = W ÷ 9000\nW = 60 × 9000\nW = 540 000 J\n2.5 × 60 s is only 2.5 minutes: missing a factor of 60 when changing hours to seconds is a common exam mistake.",
     ["power", "work done", "unit conversion"], carried=[2, 3, 4, 5], practice=True)

spot("S36-63", "P4.17", 2, "Amira has a mass of 45 kg. She runs up stairs of vertical height 3.0 m in 4.5 s. Take g = 10 N/kg. She calculates her useful power.",
     ["W = m × g × h", "= 45 × 10 × 3.0", "= 1350 J", "P = W ÷ t", "= 1350 ÷ 4.5", "= 300 J"], 5,
     [o("= 300 W", True),
      o("= 0.30 W", why="The work done is already in joules, so 1350 ÷ 4.5 gives watts directly: 300 W. There is no need to divide by 1000."),
      o("= 300 kW", why="1350 J ÷ 4.5 s is 300 J every second, which is 300 W. 300 kW would be 300 000 J every second."),
      o("= 3.0 kW", why="300 W is 0.30 kW, not 3.0 kW: 1 kW = 1000 W.")],
     "Lines 1 to 5 are right: 1350 J ÷ 4.5 s gives 300 J/s.\nPower is measured in watts (1 W = 1 J/s), so the answer is 300 W. The joule is the unit of energy, not power.",
     ["power", "work done", "unit conversion"], practice=True)

spot("S36-64", "P4.17", 3, "A cyclist pushes with a steady forward force of 40 N over 0.60 km. This takes 2.0 minutes. A student calculates the cyclist's useful power.",
     ["d = 0.60 × 100", "= 60 m", "t = 2.0 × 60", "= 120 s", "W = F × d", "= 40 × 60", "= 2400 J", "P = W ÷ t", "= 2400 ÷ 120", "= 20 W"], 0,
     [o("d = 0.60 × 1000", True),
      o("d = 0.60 × 60", why="× 60 changes minutes into seconds. To change km into m, multiply by 1000: 600 m."),
      o("d = 0.60 × 10 000", why="1 km is 1000 m, so 0.60 km = 600 m, not 6000 m."),
      o("d = 0.60 ÷ 100", why="That divides, and by 100. 1 km is 1000 m, so multiply: 0.60 × 1000 = 600 m.")],
     "The distance must be in metres: 1 km is 1000 m, so 0.60 km is 600 m, not 60 m.\nW = F × d\n= 40 × 600\n= 24 000 J\nP = W ÷ t\n= 24 000 ÷ 120\n= 200 W",
     ["power", "work done", "unit conversion"], carried=[1, 5, 6, 8, 9], practice=True)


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

_TS = {"s": 1, "minutes": 60, "minute": 60, "hour": 3600, "hours": 3600, "day": 86400}
_TW = {"minutes": "There are 60 s in 1 minute", "hour": "There are 3600 s in 1 hour", "hours": "There are 3600 s in 1 hour", "day": "There are 86 400 s in 1 day"}
_EW = {"kJ": "1 kJ is 1000 J", "MJ": "1 MJ is 1 000 000 J", "kW": "1 kW is 1000 W"}


def _cv(*pairs):
    """Unit changes as one sentence: pairs of (given text such as '2.5 minutes', value in SI, SI unit)."""
    out = []
    for given, si, u in pairs:
        unit = given.split()[-1]
        if unit in ("J", "W", "s"):
            continue
        out.append("%s is %s %s" % (given, sp(si), u))
    return ("Change the units first: " + ", and ".join(out) + ".\n") if out else ""


_wk("S36-09", "{cv}P = W ÷ t\nP = {EJs} ÷ {tss}\nP = {xA} W",
    lambda v: {"cv": _cv((v["E"], v["Ej"], "J"), (v["t"], v["ts"], "s")), "EJs": sp(v["Ej"]), "tss": sp(v["ts"])})

_wk("S36-10", "{cv}P = W ÷ t\n{Pws} = W ÷ {tss}\nW = {Pws} × {tss}\nW = {xA} J",
    lambda v: {"cv": _cv((v["P"], v["Pw"], "W"), (v["t"], v["ts"], "s")), "Pws": sp(v["Pw"]), "tss": sp(v["ts"])})

_T11 = "{cv}P = W ÷ t\n{Pws} = {EJs} ÷ t\nt = {EJs} ÷ {Pws}\nt = {tsec} s"
_wk("S36-11", {"a": _T11, "b": _T11, "c": _T11 + "\nThere are 60 s in 1 minute.\nTime = {tsec} ÷ 60\nTime = {xA} minutes"},
    lambda v: {"cv": _cv((v["E"], v["Ej"], "J"), (v["P"], v["Pw"], "W")), "EJs": sp(v["Ej"]), "Pws": sp(v["Pw"]), "tsec": _wn(v["Ej"] / v["Pw"])})


def _f12(v):
    t = v["txt"]
    d = {"hgs": _wre.search(r"(?:through|height(?: of)?) ([\d.]+) (?:m|cm)\b", t).group(1),
         "tgs": _wre.search(r"in ([\d.]+) (?:s|minutes)\.", t).group(1), "Wd": sp(r6(v["m"] * 10 * v["h"])), "tss": sp(v["t"])}
    w = _wre.search(r"weight ([\d.]+) N", t)
    m = _wre.search(r"([\d.]+) (kg|g)\b", t)
    d["Fw"] = w.group(1) if w else ""
    d["mgs"] = m.group(1) if m else ""
    d["mkg"] = sp(v["m"]) if (m and m.group(2) == "g") else d["mgs"]
    d["hm"] = sp(v["h"]) if " cm" in t else d["hgs"]
    d["tss"] = sp(v["t"]) if "minutes" in t else d["tgs"]
    cv = []
    if m and m.group(2) == "g":
        cv.append("%s g is %s kg" % (d["mgs"], d["mkg"]))
    if " cm" in t:
        cv.append("%s cm is %s m" % (d["hgs"], d["hm"]))
    if "minutes" in t:
        cv.append("%s minutes is %s s" % (d["tgs"], d["tss"]))
    d["cv"] = ("Change the units first: " + ", and ".join(cv) + ".\n") if cv else ""
    return d


_P12 = "P = W ÷ t\nP = {Wd} ÷ {tss}\nP = {xA} W"
_L12 = "{cv}The work done is the gain in gravitational potential energy.\nGPE = m × g × h\nGPE = {mkg} × 10 × {hm}\nGPE = {Wd} J\n" + _P12
_wk("S36-12", {"a": "The work done lifting the load is its weight × the height.\nW = F × d\nW = {Fw} × {hm}\nW = {Wd} J\n" + _P12, "b": _L12, "c": _L12}, _f12)

_wk("S36-13",
    "{cv}The work done is the load's gain in gravitational potential energy.\nGPE = m × g × h\nGPE = {m} × 10 × {h}\nGPE = {Wd} J\n"
    "P = W ÷ t\n{Pws} = {Wd} ÷ t\nt = {Wd} ÷ {Pws}\nt = {xA} s",
    lambda v: {"cv": _cv((v["P"], v["Pw"], "W")), "Pws": sp(v["Pw"]), "Wd": sp(r6(v["m"] * 10 * v["h"]))})

_wk("S36-14",
    "It starts from rest, so its kinetic energy at the start is 0 J. The energy transferred to the kinetic store is its kinetic energy at the end.\nKE = ½ × m × v²\nKE = ½ × {m} × {v}²\nKE = {Ek_} J\nEnergy transferred = {Ek_} − 0\nEnergy transferred = {Ek_} J\nP = W ÷ t\nP = {Ek_} ÷ {t}\nP = {xA} W",
    lambda v: {"Ek_": sp(r6(0.5 * v["mm"] * v["v"] ** 2))})

_wk("S36-16",
    "Mean time = ({t1} + {t2} + {t3}) ÷ 3\nMean time = {tsum} ÷ 3\nMean time = {tm} s\n"
    "The work done is her gain in gravitational potential energy.\nGPE = m × g × h\nGPE = {m} × 10 × {h}\nGPE = {Wd} J\n"
    "P = W ÷ t\nP = {Wd} ÷ {tm}\nP = {xA} W",
    lambda v: {"tsum": "%.1f" % (v["t1"] + v["t2"] + v["t3"]), "tm": "%.1f" % ((v["t1"] + v["t2"] + v["t3"]) / 3), "Wd": sp(r6(v["m"] * 10 * v["h"]))})

_wk("S36-15", "Read the end of the line: {e} J in {x} s.\nP = W ÷ t\nP = {e} ÷ {x}\nP = {xA} W\nThis is the gradient of the line.")
