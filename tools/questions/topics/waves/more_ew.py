# More Star check families for S73 (Sound and hearing: P3.24 range of human hearing, P3.25 practical: speed of sound
# in air), so the first Star check and both reviews never repeat a family. Exec'd by build_topic.py with the qlib helpers.
# Original questions; misconceptions from the examiner reports (4PH1 Paper 2P). Rules: data/questions/README.md.


def r6(x):
    """Round away float noise so every answer is exact."""
    return float("%.12g" % x)


import math as _wm
_WSUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def wn(x, p=3):
    """A number for worked working, shown the way the page shows answers: 3 significant figures,
    standard form for very big or very small numbers, a space in numbers of 10 000 and over."""
    x = float("%.12g" % x)
    a = abs(x)
    if a and (a >= 1e6 or a < 1e-3):
        e = _wm.floor(_wm.log10(a))
        m = float("%.*g" % (p, x / 10 ** e))
        if abs(m) >= 10:
            m, e = m / 10, e + 1
        return ("%g" % m).replace("-", "−") + " × 10" + str(e).translate(_WSUP)
    s = str(int(x)) if x == int(x) else "%g" % float("%.*g" % (p, x))
    if "." not in s and len(s.lstrip("-")) > 4:
        s = s[:-3] + " " + s[-3:]
    return s.replace("-", "−")


def wb(x):
    """wn(x), in brackets when it is in standard form, so 1 ÷ (1.25 × 10⁶) reads one way only."""
    s = wn(x)
    return "(" + s + ")" if "×" in s else s


def work(item_id, fb, fields=None):
    """Worked working in a numeric item's feedback. fb: one text, or {"a": .., "b": .., "c": ..} after split().
    fields(v) returns the extra variant fields the working uses (converted units, steps); xA is the answer as shown."""
    its = [i for i in items if i["id"] == item_id or (i["id"][:-1] == item_id and i["id"][-1] in "abc")]
    assert its, item_id
    for it in its:
        for v in it["variants"]:
            v.update(fields(v) if fields else {})
            v.pop("_", None)   # "_": a check run inside fields(), not data
            v["xA"] = wn(v["answer"])
        it["feedback"] = fb[it["id"][-1]] if isinstance(fb, dict) else fb


# =====================================================================
# S73 Sound and hearing
# =====================================================================

# ---------------- P3.24 range of human hearing ----------------
v = []
for f0, f1 in [(8, 28), (2, 26), (14, 30), (4, 24), (5, 29), (16, 26)]:
    v.append({"f0": f0, "f1": f1, "T": 40, "answer": r6((20 - f0) * 40 / (f1 - f0))})
numeric("S73-24", "P3.24", 2, "A loudspeaker plays a note from a signal generator. The frequency is turned up steadily, as the graph shows. For how many seconds from the start can a teenager with healthy hearing hear the note?", "s", v,
        "The highest frequency a healthy young person can hear is 20 000 Hz = 20 kHz. Read the time where the line reaches 20 kHz: after that the note is too high to hear, even though the loudspeaker is still making it.",
        ["range of hearing", "frequency", "kilohertz"], wrong_from=["T-answer", "0"],
        graph=dict(kind="line", xlabel="time in s", ylabel="frequency in kHz", xmax=40, xstep=5, ymax=30, ystep=5,
                   lines=[dict(pts=[[0, "{f0}"], [40, "{f1}"]])]),
        tol=dict(abs=1), not_with=["S73-09", "S73-63"])

# ---------------- P3.25 practical: speed of sound in air ----------------
cols("S73-25", "P3.25", 3, "Two students measure the speed of sound across a field. The student with the stopwatch starts it at the right moment, but her reaction time delays her when she hears the bang. Choose one answer in each column.",
     [("The times she records are", [
         o("Too long", True),
         o("Too short", why="A slow reaction stops the stopwatch after the sound has arrived, which adds time; it cannot take time away."),
         o("Not affected", why="Her reaction time is added to every reading, so each one is longer than the true time.")]),
      ("The speed she calculates is", [
          o("Too low", True),
          o("Too high", why="A longer time goes on the bottom of distance ÷ time, so the speed comes out lower, not higher."),
          o("Not affected", why="The times are wrong, so the speed worked out from them is wrong too: a time that is too long gives a speed that is too low.")])],
     "Her reaction time is added to every time she records, so each one is too long. Speed = distance ÷ time, so a time that is too long gives a speed that is too low. A larger distance makes this delay a smaller part of the time.",
     ["reaction time", "speed of sound", "accuracy"])

twotier("S73-26", "P3.25", 3, "Two students, A and B, measure the speed of sound across a field. A steady wind blows from A towards B. Student A makes the bang and student B times it.",
        "Compared with the speed of sound in still air, the speed they measure is",
        [o("Higher", True),
         o("Lower", why="The wind blows from A to B, the same way as the sound, so it helps the sound along."),
         o("The same", why="Sound travels through the air, and here the air itself is moving towards B, so the sound covers the ground faster.")],
        "Why?",
        [o("The moving air carries the sound along towards B.", True, sup="Higher"),
         o("The wind makes the bang louder, so it travels faster.", why="Loudness doesn't change the speed of sound. The air the sound travels through is moving towards B.", sup="Higher"),
         o("The wind blows against the sound and holds it back.", why="The wind blows from A to B, the same way as the sound, so it carries the sound along.", sup="Lower"),
         o("Sound has a fixed speed, whatever the air is doing.", why="Sound has a fixed speed through the air, but here the air is itself moving towards B.", sup="The same")],
        "Sound travels through the air, so air moving from A to B carries the sound to B sooner and the measured speed is too high. Choose a calm day, or time the sound both ways and take the mean.",
        ["speed of sound", "control variable", "wind"])

v = []
for f, cm in [(1500, 22.4), (1200, 28.8), (2000, 16.6), (800, 41.5), (2500, 13.4), (1000, 34.6)]:
    v.append({"f": f, "cm": cm, "answer": r6(f * cm / 100)})
numeric("S73-27", "P3.25", 3, "A loudspeaker plays a steady {f} Hz note. Two microphones in line with it are connected to an oscilloscope, which shows a trace from each. Microphone 2 starts beside microphone 1 and is moved slowly away from it, until the two traces line up again, peak above peak, for the first time. The microphones are now one wavelength apart. It has moved {cm} cm. Calculate the speed of sound.", "m/s", v,
        "When the traces first line up again, peak above peak, the microphones are one wavelength apart. Change cm to m (÷ 100), then wave speed = frequency × wavelength.",
        ["speed of sound", "wavelength", "oscilloscope"], wrong_from=["f*cm", "f/(cm/100)", "f*cm/200", "f*cm/50"])
work("S73-27", "When the traces first line up again, peak above peak, the microphones are one wavelength apart. Change cm to m first: divide by 100.\n"
     "λ = {cm} ÷ 100\nλ = {xL} m\nv = f × λ\nv = {f} × {xL}\nv = {xA} m/s", lambda v: {"xL": wn(v["cm"] / 100, 4)})

v = []
for sp, off in [(340, 0.1), (340, 0.2), (350, 0.1), (350, 0.2), (320, 0.1), (320, 0.2)]:
    t2 = r6(off + 2.0)
    d2 = r6(sp * 2.0)
    v.append({"off": off, "t2": t2, "d2": d2, "single": r6(d2 / t2), "answer": sp})
numeric("S73-28", "P3.25", 3, "Students time a bang over several different distances across a field and plot distance against time. Use the gradient of their line to find the speed of sound.", "m/s", v,
        "Speed is the gradient: change in distance ÷ change in time, using two points on the line far apart. The line doesn't pass through the origin, because every time includes the same small extra delay, so distance ÷ time at one point gives the wrong answer.",
        ["speed of sound", "gradient", "distance-time graph"], wrong_from=["single", "1/answer", "t2/d2"],
        graph=dict(kind="line", xlabel="time in s", ylabel="distance in m", xmax=2.5, xstep=0.5, ymax=800, ystep=100,
                   lines=[dict(pts=[["{off}", 0], ["{t2}", "{d2}"]])]),
        tol=dict(abs=10))
work("S73-28", "Speed is the gradient of a distance-time graph: change in distance ÷ change in time, using two points on the line far apart, such as ({off} s, 0 m) and ({t2} s, {xd2} m). "
     "The line doesn't pass through the origin, because every time includes the same small extra delay, so distance ÷ time at one point gives the wrong answer.\n"
     "gradient = change in distance ÷ change in time\ngradient = {xd2} ÷ ({t2} − {off})\ngradient = {xd2} ÷ {xdt}\ngradient = {xA} m/s",
     lambda v: {"xd2": wn(v["d2"]), "xdt": "%.1f" % (v["t2"] - v["off"])})

multi("S73-29", "P3.25", 2, "A student measures the speed of sound by clapping in time with the echoes from a tall wall, and timing the claps with a stopwatch. Which of these does she measure or count directly? Choose all that apply.",
      [o("Her distance from the wall", True),
       o("The total time on the stopwatch", True),
       o("The number of intervals she timed", True),
       o("The time from one clap to its echo", why="That time is far too short to measure well with a stopwatch. She finds it by dividing the total time by the number of intervals."),
       o("The temperature of the air", why="Temperature changes the speed of sound a little, but she doesn't need it to calculate the speed she measures."),
       o("The number of echoes from each clap", why="Each clap gives one echo from the wall. What she counts is the number of intervals she timed.")],
      "Speed = 2 × distance to the wall ÷ time for one interval. She needs her distance from the wall, the total time, and the number of intervals to find the time for one.",
      ["echo", "speed of sound", "measurement"], not_with=["S73-11", "S73-21", "S73-62"])
