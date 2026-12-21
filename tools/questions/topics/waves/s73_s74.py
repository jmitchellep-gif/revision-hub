# Waves Physics-only stars S73 (Sound and hearing: P3.24, P3.25) and S74 (Oscilloscope traces: P3.26, P3.27, P3.28, P3.29).
# Exec'd by build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions; misconceptions from the private exam analysis (examiner comments, 4PH1 Paper 2P). Rules: data/questions/README.md.
# Echo distance/time sums, the firework delay and v = f × λ for sound are S23 (Wave equations); sound as a longitudinal wave,
# echoes and refraction of sound are S27. These items stay on the practicals, the hearing range and oscilloscope traces.
import math


def r6(x):
    """Round away float noise so every answer is exact."""
    return float("%.12g" % x)


def num(x):
    """A number as printed in a stem: no float noise, no trailing .0, a space in numbers of 10 000 and over."""
    s = ("%.10g" % x)
    if "." not in s and len(s.lstrip("-")) > 4:
        s = s[:-3] + " " + s[-3:]
    return s


def dec(x):
    """A small number as a plain decimal (0.00004), never in e-notation."""
    return ("%.10f" % x).rstrip("0").rstrip(".")


def tmcq(id, spec, level, stem, rows, fb, kt, **k):
    """Multiple choice whose options change with the variant. rows: dicts of stem fills plus "opts": [(key, ""), (wrong, why), ...]."""
    vs = []
    for r in rows:
        v = {kk: vv for kk, vv in r.items() if kk != "opts"}
        for i, (t, w) in enumerate(r["opts"]):
            v["o%d" % i] = t
            v["w%d" % i] = w
        vs.append(v)
    n = len(rows[0]["opts"])
    assert all(len(r["opts"]) == n for r in rows)
    opts = [o("{o0}", True)] + [o("{o%d}" % i, why="{w%d}" % i) for i in range(1, n)]
    mcq(id, spec, level, stem, opts, fb, kt, variants=vs, **k)


def tmulti(id, spec, level, stem, n_ok, rows, fb, kt, **k):
    """Choose all that apply with options that change with the variant: the first n_ok of each row's opts are right."""
    vs = []
    for r in rows:
        v = {kk: vv for kk, vv in r.items() if kk != "opts"}
        for i, (t, w) in enumerate(r["opts"]):
            v["o%d" % i] = t
            v["w%d" % i] = w
        vs.append(v)
    n = len(rows[0]["opts"])
    opts = [o("{o%d}" % i, True) if i < n_ok else o("{o%d}" % i, why="{w%d}" % i) for i in range(n)]
    multi(id, spec, level, stem, opts, fb, kt, variants=vs, **k)


# Oscilloscope screen drawn as a line graph: 10 squares across, 8 squares up, trace centred on the middle line (4 squares up).
SCREEN_X, SCREEN_Y = "squares across the screen", "squares up the screen"


def trace_pts(v, key, amp, period, phase=0.0, n=80):
    """Points of a trace centred 4 squares up: 4 + amp × sin(2π(x / period) + phase), x from 0 to 10 squares."""
    pts = []
    for i in range(n + 1):
        x = 10 * i / n
        y = round(4 + amp * math.sin(2 * math.pi * x / period + phase), 4)
        v["%sy%d" % (key, i)] = y
        pts.append([round(x, 4), "{%sy%d}" % (key, i)])   # x is the same for every variant
    return pts


def screen(lines):
    return dict(kind="line", xlabel=SCREEN_X, ylabel=SCREEN_Y, xmax=10, xstep=1, ymax=8, ystep=1, lines=lines)


# =====================================================================
# S73 Sound and hearing (P3.24 range of human hearing 20–20 000 Hz; P3.25 practical: speed of sound in air)
# =====================================================================

# ---------------- P3.24 range of human hearing ----------------
HZ = ["2 Hz", "20 Hz", "200 Hz", "2000 Hz", "20 000 Hz", "200 000 Hz"]
LOW_WHY = {"2 Hz": "2 Hz is far too low: below 20 Hz, a vibration can't be heard.",
           "200 Hz": "200 Hz is a low hum that people hear easily. The lowest frequency is 20 Hz.",
           "2000 Hz": "2000 Hz is in the middle of the range and easy to hear. The lowest is 20 Hz.",
           "20 000 Hz": "20 000 Hz is the top of the range. The lowest frequency is 20 Hz.",
           "200 000 Hz": "200 000 Hz is far above the range. The lowest frequency is 20 Hz."}
HIGH_WHY = {"2 Hz": "2 Hz is far below the range. The highest frequency is 20 000 Hz.",
            "20 Hz": "20 Hz is the bottom of the range. The highest frequency is 20 000 Hz.",
            "200 Hz": "200 Hz is a low hum. Young people hear much higher notes, up to 20 000 Hz.",
            "2000 Hz": "Too low by ten times: a whistle of 10 000 Hz is easy to hear. The highest is 20 000 Hz.",
            "200 000 Hz": "Too high by ten times: above 20 000 Hz, a vibration can't be heard."}
cols("S73-01", "P3.24", 1, "What are the limits of the range of human hearing? Choose one answer in each column.",
     [("Lowest frequency", [o(h, h == "20 Hz", why=LOW_WHY.get(h, "")) for h in HZ]),
      ("Highest frequency", [o(h, h == "20 000 Hz", why=HIGH_WHY.get(h, "")) for h in HZ])],
     "A healthy young person can hear sounds from 20 Hz to 20 000 Hz (20 kHz). A range needs both limits.",
     ["range of hearing", "frequency", "hertz"])

numeric("S73-02", "P3.24", 1, "What is the {lim} frequency that a healthy young person can hear?{gw}", "{u}",
        [{"lim": "lowest", "u": "Hz", "gw": "", "answer": 20},
         {"lim": "highest", "u": "Hz", "gw": "", "answer": 20000},
         {"lim": "highest", "u": "kHz", "gw": " Give your answer in kHz.", "answer": 20}],
        "The range of human hearing is 20 Hz to 20 000 Hz. 1 kHz = 1000 Hz, so the top of the range is 20 kHz.",
        ["range of hearing", "frequency", "kilohertz"], wrong_from=["answer*10", "answer/10", "answer*1000", "answer*100"],
        not_with=["S73-01"])

AUD = [  # four sounds a person can hear, then three they can't (with why)
    (["25 Hz", "400 Hz", "3.5 kHz", "18 kHz"], [("12 Hz", "12 Hz is below 20 Hz, the lowest frequency humans can hear."),
                                                ("28 kHz", "28 kHz = 28 000 Hz, above the 20 000 Hz limit."),
                                                ("45 000 Hz", "45 000 Hz is above 20 000 Hz, the highest frequency humans can hear.")]),
    (["50 Hz", "900 Hz", "2.5 kHz", "15 000 Hz"], [("5 Hz", "5 Hz is below 20 Hz, the lowest frequency humans can hear."),
                                                   ("30 kHz", "30 kHz = 30 000 Hz, above the 20 000 Hz limit."),
                                                   ("80 000 Hz", "80 000 Hz is above 20 000 Hz, the highest frequency humans can hear.")]),
    (["30 Hz", "1500 Hz", "8 kHz", "19 kHz"], [("15 Hz", "15 Hz is below 20 Hz, the lowest frequency humans can hear."),
                                               ("22 kHz", "22 kHz = 22 000 Hz, just above the 20 000 Hz limit."),
                                               ("50 000 Hz", "50 000 Hz is above 20 000 Hz, the highest frequency humans can hear.")]),
    (["100 Hz", "250 Hz", "6 kHz", "12 000 Hz"], [("2 Hz", "2 Hz is below 20 Hz, the lowest frequency humans can hear."),
                                                  ("40 kHz", "40 kHz = 40 000 Hz, above the 20 000 Hz limit."),
                                                  ("200 kHz", "200 kHz = 200 000 Hz, far above the 20 000 Hz limit.")]),
]
tmulti("S73-03", "P3.24", 2, "A healthy teenager listens to these sounds, all played loudly. Which can she hear? Choose all that apply.", 4,
       [{"opts": [(f, "") for f in ok] + no} for ok, no in AUD],
       "Humans hear from 20 Hz to 20 000 Hz (20 kHz). Change kHz to Hz (× 1000) before comparing. Playing a sound louder does not bring a frequency outside this range into hearing.",
       ["range of hearing", "frequency", "kilohertz"])

twotier("S73-04", "P3.24", 2, "A whale gives a call with a frequency of 10 Hz. A diver with healthy hearing is in the water nearby.",
        "Can the diver hear the call?",
        [o("No", True), o("Yes", why="10 Hz is below the lowest frequency humans can hear, so the diver can't hear it, however loud it is.")],
        "Why?",
        [o("10 Hz is below the lowest frequency humans can hear.", True, sup="No"),
         o("Sound cannot travel through water to reach the diver.", why="Sound travels well through water, faster than through air. The problem is the frequency: 10 Hz is too low to hear.", sup="No"),
         o("Any frequency can be heard if the sound is loud enough.", why="Loudness depends on amplitude. A louder 10 Hz sound is still below the range of human hearing.", sup="Yes"),
         o("Low frequencies are deep notes, and deep notes are easy to hear.", why="Deep notes are easy to hear only down to 20 Hz. Below that, humans can't hear them at all.", sup="Yes")],
        "Humans hear from 20 Hz to 20 000 Hz. A 10 Hz vibration is below the lowest limit, so it can't be heard however loud it is.",
        ["range of hearing", "frequency"])

mcq("S73-05", "P3.24", 2, "As people get older, their range of hearing usually changes. Which change usually happens first and most?",
    [o("The highest frequency they can hear falls.", True),
     o("The highest frequency they can hear rises.", why="The top limit doesn't rise with age. It is usually the first thing to fall: older people stop hearing the highest notes."),
     o("The lowest frequency they can hear falls.", why="No one can hear below about 20 Hz, and age doesn't extend the range downwards. The upper limit is the one that falls."),
     o("The lowest frequency they can hear rises.", why="The bottom of the range changes little. The change that comes first and most is the upper limit falling from 20 000 Hz.")],
    "A healthy young person hears 20 Hz to 20 000 Hz. With age, or hearing damage, the upper limit usually falls first: many adults can't hear above about 15 000 Hz.",
    ["range of hearing", "frequency"])

WL = [  # wavelength text, wavelength in m, where the right frequency lies
    ("0.85 cm", 0.0085, "high"), ("34 m", 34, "low"), ("8.5 cm", 0.085, "ok"), ("68 m", 68, "low"), ("0.68 m", 0.68, "ok"), ("1.0 cm", 0.01, "high")]
CONC = {"ok": "so a person can hear it", "high": "so it is too high to hear", "low": "so it is too low to hear"}
WHYC = {"ok": "{f} Hz is between 20 Hz and 20 000 Hz, so it is in the range of hearing.",
        "high": "{f} Hz is above 20 000 Hz, so it is too high to hear.", "low": "{f} Hz is below 20 Hz, so it is too low to hear."}


def grid4(fs, wfs, where, wplace, wnote):
    """Options as a 2 x 2 grid: (right frequency or the slipped one) x (the right conclusion or another)."""
    alt = wplace if wplace != where else {"low": "ok", "ok": "low", "high": "ok"}[where]
    right = WHYC[where].format(f=fs)
    return [("%s Hz, %s" % (fs, CONC[where]), ""),
            ("%s Hz, %s" % (fs, CONC[alt]), "The frequency is right, but " + right),
            ("%s Hz, %s" % (wfs, CONC[where]), wnote + " " + right),
            ("%s Hz, %s" % (wfs, CONC[alt]), wnote + " " + right)]


rows = []
for ls, L, where in WL:
    f = r6(340 / L)
    fs = num(f)
    if "cm" in ls:   # common slip: not changing cm to m
        Lr = float(ls.split()[0])
        wf, wnote = r6(340 / Lr), "The wavelength must be in metres: %s = %s m. Then f = 340 ÷ %s = %s Hz." % (ls, num(L), num(L), fs)
    else:            # common slip: f = v × λ
        wf, wnote = r6(340 * L), "That is v × λ. From v = f × λ, f = v ÷ λ = 340 ÷ %s = %s Hz." % (num(L), fs)
    wfs = num(wf)
    wplace = "ok" if 20 < wf < 20000 else ("high" if wf > 20000 else "low")
    rows.append({"ls": ls, "opts": grid4(fs, wfs, where, wplace, wnote)})
tmcq("S73-06", "P3.24", 3, "A sound in air has a wavelength of {ls}. The speed of sound in air is 340 m/s. What is its frequency, and can a healthy young person hear it?",
     rows, "f = v ÷ λ, with λ in metres. Then compare with the range of human hearing, 20 Hz to 20 000 Hz.",
     ["range of hearing", "frequency", "wavelength"], not_with=["S73-01", "S73-02"])

spot("S73-07", "P3.24", 1, "A student decides whether a teenager with healthy hearing can hear a whistle.",
     ["A healthy young person can hear from 20 Hz to 2000 Hz.", "The whistle gives out a note at 12 000 Hz.",
      "This is above the highest frequency they can hear.", "So they cannot hear the whistle."], 0,
     [o("A healthy young person can hear from 20 Hz to 20 000 Hz.", True),
      o("A healthy young person can hear from 2 Hz to 20 000 Hz.", why="The upper limit is now right, but humans can't hear below 20 Hz."),
      o("A healthy young person can hear from 20 Hz to 200 000 Hz.", why="The lower limit is right, but 200 000 Hz is ten times too high. The upper limit is 20 000 Hz."),
      o("A healthy young person can hear from 2 Hz to 200 000 Hz.", why="Both limits are ten times out. The range is 20 Hz to 20 000 Hz.")],
     "The range of human hearing is 20 Hz to 20 000 Hz. 12 000 Hz is inside it, so the teenager can hear the whistle.",
     ["range of hearing", "frequency"], carried=[2, 3], not_with=["S73-01", "S73-02"])

# frequency of a vibrating wire against its length: which lengths give a sound too low to hear?
rows = []
NG = 60   # points on each curve
for kk, okL, noL in [(60, (1.0, 1.5, 2.0), (4.0, 4.5, 5.0)), (50, (1.0, 1.25, 1.5), (3.5, 4.0, 5.0)), (40, (0.8, 1.0, 1.25), (3.0, 3.5, 4.5))]:
    v = {"kk": kk}
    L0 = kk / 60   # the curve starts where f = 60 Hz
    for i in range(NG):
        L = round(L0 + (5 - L0) * i / (NG - 1), 4)
        v["gx%d" % i], v["gy%d" % i] = L, round(kk / L, 4)
    assert all(kk / x >= 26 for x in okL) and all(kk / x <= 15.5 for x in noL), kk   # well clear of 20 Hz
    v["opts"] = [("%s m" % num(x), "") for x in noL] + [("%s m" % num(x), "At %s m the graph gives about %s Hz, which is above 20 Hz, so it can be heard." % (num(x), num(round(kk / x)))) for x in okL]
    rows.append(v)
npts = NG
tmulti("S73-08", "P3.24", 3, "A long metal wire is stretched between two posts. A student changes the length of wire that vibrates and measures the frequency of the sound. The graph shows her results. For which lengths is the sound too low for a person to hear? Choose all that apply.", 3,
       rows, "Read the length where the frequency falls to 20 Hz, the lowest frequency humans can hear. Longer wires vibrate more slowly, so every length beyond that point gives a sound too low to hear.",
       ["range of hearing", "frequency"],
       graph=dict(kind="line", xlabel="length of wire in m", ylabel="frequency in Hz", xmax=5, xstep=0.5, ymax=70, ystep=10,
                  lines=[dict(pts=[["{gx%d}" % i, "{gy%d}" % i] for i in range(npts)])]))

mcq("S73-09", "P3.24", 2, "A loudspeaker is connected to a signal generator. A steady note is played, and the frequency is turned up slowly from 1000 Hz to 30 000 Hz. The loudspeaker keeps vibrating all the time. What does a teenager with healthy hearing notice?",
    [o("The note gets higher, then can't be heard above about 20 000 Hz.", True),
     o("The note gets higher, and can still be heard at 30 000 Hz.", why="Above about 20 000 Hz the loudspeaker still makes sound, but it is too high for humans to hear."),
     o("The note gets louder, then can't be heard above about 20 000 Hz.", why="Raising the frequency raises the pitch, not the loudness. Loudness depends on amplitude."),
     o("The note gets louder, and can still be heard at 30 000 Hz.", why="Raising the frequency raises the pitch, not the loudness, and 30 000 Hz is above the 20 000 Hz limit of hearing.")],
    "A higher frequency gives a higher note. Humans hear only up to about 20 000 Hz, so above that the note vanishes even though the loudspeaker is still making sound.",
    ["range of hearing", "frequency", "pitch"], not_with=["S73-01", "S73-02", "S73-07"])

# ---------------- P3.25 practical: speed of sound in air ----------------
v = []
for d, t in [(680, 2.0), (495, 1.5), (510, 1.5), (640, 2.0), (700, 2.0), (660, 2.0)]:
    v.append({"band": 0, "D": d, "T": t, "dd": d, "tt": t, "answer": r6(d / t),
              "q": "Two students stand %d m apart on a playing field. One bangs two wooden blocks together. The other starts a stopwatch when she sees the blocks hit and stops it when she hears the bang. Her mean time is %s s. Calculate the speed of sound." % (d, "%.1f" % t)})
for dk, t in [(0.68, 2.0), (0.99, 3.0), (1.02, 3.0), (0.85, 2.5), (0.96, 3.0), (1.4, 4.0)]:
    v.append({"band": 1, "D": r6(dk * 1000), "T": t, "dd": dk, "tt": t, "answer": r6(dk * 1000 / t),
              "q": "Two students stand %s km apart, measured on a map. One fires a starting pistol. The other starts a stopwatch when she sees the smoke and stops it when she hears the bang. Her mean time is %s s. Calculate the speed of sound in m/s." % (num(dk), "%.1f" % t)})
for d, tm in [(5.1, 15), (3.3, 10), (6.8, 20), (1.7, 5), (4.0, 12.5), (7.0, 20)]:
    v.append({"band": 2, "D": d, "T": r6(tm / 1000), "dd": d, "tt": tm, "answer": r6(d / (tm / 1000)),
              "q": "Two microphones are placed %s m apart, in line with a loudspeaker that makes a sharp click. An electronic timer starts when the click reaches the first microphone and stops when it reaches the second. The timer reads %s ms. Calculate the speed of sound." % (num(d), num(tm))})
numeric("S73-10", "P3.25", 1, "{q}", "m/s", v,
        "Speed = distance ÷ time, with the distance in metres and the time in seconds: 1 km = 1000 m and 1 ms = 0.001 s. Sound in air travels at about 330–340 m/s, so check your answer is close to that.",
        ["speed of sound", "distance", "time"], wrong_from=["T/D", "D*T", "dd/tt", "2*D/T", "D/(2*T)", "dd*tt", "D/tt", "dd/T"])
split("S73-10", lambda v: v["band"], notes=("distance in m", "distance in km", "two microphones, time in ms"), levels=(1, 2, 2))

v = []
for d, ti in [(51, 0.30), (66, 0.40), (85, 0.50), (70, 0.40), (48, 0.30), (99, 0.60)]:
    v.append({"band": 0, "D": d, "TI": ti, "TT": ti, "N": 1, "answer": r6(2 * d / ti),
              "q": "A student stands %d m from a tall wall and claps. She claps again each time she hears the echo of the clap before, so the time between claps is the time for the sound to reach the wall and come back. The time between one clap and the next is %s s. Calculate the speed of sound." % (d, "%.2f" % ti)})
for d, n, tt in [(51, 20, 6.0), (66, 20, 8.0), (85, 10, 5.0), (70, 20, 8.0), (48, 20, 6.0), (99, 10, 6.0)]:
    v.append({"band": 1, "D": d, "TI": r6(tt / n), "TT": tt, "N": n, "answer": r6(2 * d * n / tt),
              "q": "A student stands %d m from a tall wall and claps. She claps again each time she hears the echo of the clap before, so the time between claps is the time for the sound to reach the wall and come back. She times %d intervals between claps: %s s. Calculate the speed of sound." % (d, n, "%.1f" % tt)})
for d, a, b, c in [(51, 5.9, 6.0, 6.1), (66, 8.1, 7.9, 8.0), (85, 9.8, 10.1, 10.1), (70, 8.2, 7.8, 8.0), (48, 6.1, 5.9, 6.0)]:
    tt = r6((a + b + c) / 3)
    v.append({"band": 2, "D": d, "TI": r6(tt / 20), "TT": tt, "N": 20, "answer": r6(2 * d * 20 / tt),
              "q": "A student stands %d m from a tall wall and claps. She claps again each time she hears the echo of the clap before, so the time between claps is the time for the sound to reach the wall and come back. She times 20 intervals between claps three times: %s s, %s s and %s s. Calculate the speed of sound." % (d, "%.1f" % a, "%.1f" % b, "%.1f" % c)})
numeric("S73-11", "P3.25", 2, "{q}", "m/s", v,
        "Between claps, the sound goes to the wall and back: 2 × the distance. Find the time for one interval (total time ÷ number of intervals, using the mean of any repeats), then speed = 2 × distance ÷ time for one interval.",
        ["speed of sound", "echo", "mean"], wrong_from=["D/TI", "2*D/TT", "D/TT", "D*N/TT", "TI/(2*D)", "2*D*TI"])
split("S73-11", lambda v: v["band"], notes=("time between claps given", "time for several intervals", "mean of repeats first"), levels=(2, 2, 3))

mcq("S73-12", "P3.25", 2, "Two students measure the speed of sound. One bangs two blocks together. The other, some distance away, times from seeing the blocks hit to hearing the bang. Why should they stand at least 100 m apart, not 10 m apart?",
    [o("So the travel time is long enough to time by hand", True),
     o("So the sound can reach its full speed", why="Sound travels at a steady speed through still air from the moment it is made. The problem with 10 m is that 0.03 s is far too short to time by hand."),
     o("So the light can reach the person timing", why="Light crosses 10 m or 100 m almost instantly. The problem is the sound's time: over 10 m it is only about 0.03 s, shorter than human reaction time."),
     o("So the sound is loud enough to hear clearly", why="A sound gets quieter the further it travels, not louder. The reason is the time: over 10 m it is far too short to measure by hand.")],
    "Over 10 m, sound takes only about 0.03 s, much shorter than a person's reaction time (about 0.2 s). A larger distance gives a longer time, so the reaction-time error is a smaller part of it.",
    ["speed of sound", "reaction time", "accuracy"])

multi("S73-13", "P3.25", 2, "Two students measure the speed of sound by timing a bang across a playing field with a stopwatch. Which of these are good practice for an accurate result? Choose all that apply.",
      [o("Repeat the timing several times and work out a mean", True),
       o("Stand further apart, for example 300 m apart", True),
       o("Measure the distance between them with a trundle wheel", True),
       o("Measure the distance between them with a 30 cm ruler", why="A ruler has to be put down hundreds of times over a field, adding errors each time. Use a trundle wheel or a long tape measure."),
       o("Stand closer together so that the bang sounds louder", why="A shorter distance gives a shorter time, so reaction time becomes a bigger part of it. Stand further apart."),
       o("Start the stopwatch when the bang is heard, not seen", why="The person timing hears the bang only when it has arrived, so the timing would miss the whole journey. Start on seeing the blocks hit.")],
      "Use a large distance measured with a trundle wheel or long tape measure, start timing on seeing the bang made, and repeat to find a mean. A longer time makes reaction-time errors a smaller part of the reading.",
      ["speed of sound", "accuracy", "mean", "reaction time"], not_with=["S73-12", "S73-14", "S73-18", "S73-19", "S73-23"])

typed("S73-14", "P3.25", 1, "Two students stand about 200 m apart on a playing field to measure the speed of sound. Name a suitable instrument for measuring the distance between them.", "A few words",
      ["trundle wheel", "a trundle wheel", "trundle wheels", "tape measure", "a tape measure", "measuring tape", "a long tape measure", "long tape measure",
       "100 m tape measure", "a 100 m tape measure", "30 m tape measure", "a 30 m tape measure", "surveyor's tape", "surveyors tape", "measuring wheel", "a measuring wheel",
       "laser rangefinder", "a laser rangefinder", "laser range finder", "laser distance meter", "laser measure", "a laser distance measurer", "click wheel",
       "trundle wheel or tape measure", "metre tape", "long measuring tape", "trundle wheel not a ruler", "a trundle wheel, not a ruler", "tape measure not a ruler"],
      ["ruler", "metre rule", "metre ruler", "a ruler", "30 cm ruler", "stopwatch", "timer", "stop clock", "oscilloscope", "microphone", "speedometer", "metre stick", "tape"],
      ["Trundle wheel", "a trundle wheel", "trundel wheel", "trundle weel", "a long tape measure", "tape measure", "measuring tape", "a 100 m tape measure",
       "measuring wheel", "laser rangefinder", "a laser distance meter", "surveyors tape", "a trundle wheel (click wheel)", "use a trundle wheel",
       "trundle wheel or a long tape measure"],
      ["ruler", "metre ruler", "a 30 cm ruler", "stopwatch", "timer", "oscilloscope", "microphone", "metre stick", "a ruler, many times", "light gate", "sticky tape"],
      "A trundle wheel or a long tape measure can measure hundreds of metres in one go. A ruler or metre rule would need to be moved hundreds of times, adding an error each time.",
      ["trundle wheel", "tape measure", "speed of sound"],
      rw={"ruler": "A ruler is far too short for 200 m: moving it hundreds of times adds errors. Use a trundle wheel or long tape measure.",
          "metre rule": "A metre rule is far too short for 200 m: moving it 200 times adds errors. Use a trundle wheel or long tape measure.",
          "metre ruler": "A metre ruler is far too short for 200 m: moving it 200 times adds errors. Use a trundle wheel or long tape measure.",
          "a ruler": "A ruler is far too short for 200 m. Use a trundle wheel or long tape measure.",
          "30 cm ruler": "A 30 cm ruler is far too short for 200 m. Use a trundle wheel or long tape measure.",
          "metre stick": "A metre stick is far too short for 200 m. Use a trundle wheel or long tape measure.",
          "stopwatch": "A stopwatch measures the time. The distance needs a trundle wheel or long tape measure.",
          "timer": "A timer measures the time. The distance needs a trundle wheel or long tape measure.",
          "stop clock": "A stop clock measures the time. The distance needs a trundle wheel or long tape measure.",
          "oscilloscope": "An oscilloscope displays a signal; it doesn't measure 200 m on a field. Use a trundle wheel or long tape measure.",
          "microphone": "A microphone picks up sound; it doesn't measure distance. Use a trundle wheel or long tape measure.",
          "speedometer": "A speedometer measures speed, not distance. Use a trundle wheel or long tape measure.",
          "tape": "Say which: a tape measure (or a trundle wheel)."},
      accept_if=[["trundle"], ["tape", "measure"], ["measuring", "tape"], ["measuring", "wheel"], ["laser"], ["surveyor"], ["surveyors"]],
      reject_words=["ruler", "rule", "stick", "stopwatch", "timer", "clock", "not", "sticky"])

mcq("S73-15", "P3.25", 2, "Students measure the speed of sound across a playing field on several different days, using the same method each time. Which of these could make their results differ from one day to another?",
    [o("The temperature of the air", True),
     o("The loudness of the bang", why="A louder bang has a bigger amplitude, but it travels at the same speed. All sounds travel at the same speed through the same air."),
     o("The pitch of the bang", why="Sounds of every frequency travel at the same speed through the same air, so a higher or lower bang arrives at the same time."),
     o("The mass of the wooden blocks", why="The blocks only make the bang. Once made, the sound's speed depends on the air it travels through, not on what made it.")],
    "The speed of sound depends on the air it travels through: its temperature, and also the wind. It does not depend on how loud the sound is or its frequency. Keep conditions the same, or take all readings at the same time.",
    ["speed of sound", "control variable", "temperature"])

twotier("S73-16", "P3.25", 3, "Two students time a bang across 680 m with a stopwatch. Their readings are 2.01 s, 1.99 s, 1.62 s and 2.00 s.",
        "What most likely caused the 1.62 s reading?",
        [o("The stopwatch was started late", True),
         o("The stopwatch was stopped late", why="Stopping late adds time at the end, which gives a reading that is too long, not too short."),
         o("The bang was louder that time", why="A louder bang travels at the same speed as a quiet one, so it takes the same time."),
         o("The bang was quieter that time", why="A quieter bang travels at the same speed as a loud one, so it takes the same time.")],
        "Why?",
        [o("Starting late misses part of the true time, so the reading is too short.", True, sup="The stopwatch was started late"),
         o("A louder bang travels faster, so it arrives sooner.", why="All sounds travel at the same speed through the same air, however loud. A reading that is too short comes from starting late (or stopping early).", sup="The bang was louder that time"),
         o("Stopping late cuts time off the end, so the reading is too short.", why="Stopping late adds extra time at the end, making the reading too long.", sup="The stopwatch was stopped late"),
         o("Stopping late means the bang has already arrived, so the reading is too short.", why="Whenever the stopwatch is stopped after the bang arrives, the extra time makes the reading longer, not shorter.", sup="The stopwatch was stopped late")],
        "1.62 s is much shorter than the other readings, so it is anomalous. A reading that is too short comes from starting the stopwatch late or stopping it early. Leave it out of the mean, or repeat that reading.",
        ["anomalous result", "reaction time", "speed of sound"])

v = []
for d, rs in [(510, [1.52, 1.48, 1.95, 1.50, 1.50]), (660, [2.02, 1.98, 2.00, 1.55, 2.00]), (680, [1.98, 2.40, 2.02, 2.01, 1.99]),
              (480, [1.49, 1.51, 1.50, 1.12, 1.50]), (700, [2.00, 2.02, 1.98, 2.60, 2.00])]:
    m5 = r6(sum(rs) / 5)
    med = sorted(rs)[2]
    good = [x for x in rs if abs(x - med) < 0.2]
    assert len(good) == 4
    m4 = r6(sum(good) / 4)
    v.append({"D": d, "r": ", ".join("%.2f s" % x for x in rs), "M5": m5, "M4": m4, "answer": r6(d / m4)})
numeric("S73-17", "P3.25", 3, "Two students stand {D} m apart. One bangs two blocks together; the other times from seeing the blocks hit to hearing the bang. Her five readings are {r}. Calculate the speed of sound, using a suitable mean time.", "m/s", v,
        "One reading is far from the others: it is anomalous, so leave it out. Take the mean of the other four, then speed = distance ÷ mean time.",
        ["anomalous result", "mean", "speed of sound"], wrong_from=["D/M5", "M4/D", "2*D/M4", "D/(2*M4)", "D*M4"])

mcq("S73-18", "P3.25", 2, "In a speed of sound experiment, the student with the stopwatch stands 300 m from a friend who bangs two blocks together. Why does she start the stopwatch when she sees the blocks hit, not when she hears the bang?",
    [o("Light arrives almost at once, so it shows when the bang is made.", True),
     o("Sound reaches her before the light, so she must wait to see it.", why="Light is far faster than sound: it crosses 300 m almost instantly, while sound takes almost a second. That difference is what she times."),
     o("Light and sound reach her together, so seeing it is just easier.", why="They don't arrive together: light crosses 300 m almost instantly, while sound takes almost a second. That difference is what she times."),
     o("Sound is too quiet to hear at 300 m, so she has to watch for it.", why="She does hear the bang: she stops the stopwatch when it arrives. She starts on seeing because light arrives almost at once.")],
    "Light travels at about 3 × 10⁸ m/s, so it crosses 300 m almost instantly. Seeing the blocks hit marks when the sound set off; hearing the bang marks when it arrived. The time between is the sound's travel time.",
    ["speed of sound", "speed of light"])

cols("S73-19", "P3.25", 1, "Two students measure the speed of sound across a playing field. Which instrument should they use for each measurement? Choose one answer in each column.",
     [("Distance between the students", [o("Trundle wheel", True), o("Stopwatch", why="A stopwatch measures time. Measure the distance with a trundle wheel."),
                                         o("Metre ruler", why="A metre ruler is far too short for a field: moving it hundreds of times adds errors. Use a trundle wheel."),
                                         o("Thermometer", why="A thermometer measures temperature. Measure the distance with a trundle wheel.")]),
      ("Time for the sound to travel", [o("Stopwatch", True), o("Trundle wheel", why="A trundle wheel measures distance. Time the sound with a stopwatch."),
                                        o("Metre ruler", why="A ruler measures distance. Time the sound with a stopwatch."),
                                        o("Thermometer", why="A thermometer measures temperature. Time the sound with a stopwatch.")])],
     "Distance with a trundle wheel (or long tape measure); time with a stopwatch, started on seeing the bang made and stopped on hearing it. Then speed = distance ÷ time.",
     ["trundle wheel", "stopwatch", "speed of sound"], not_with=["S73-14"])

mcq("S73-20", "P3.25", 2, "A student improves her speed of sound experiment. She puts two microphones a measured distance apart, in line with a loudspeaker. A timer starts when a click reaches the first microphone and stops when it reaches the second. Why is this better than timing by hand with a stopwatch?",
    [o("No human reaction time is involved in the timing.", True),
     o("The sound travels faster between two microphones.", why="Microphones don't change the speed of sound. The gain is that the timer starts and stops itself, with no reaction time."),
     o("The microphones make the click louder, so it travels further.", why="Microphones pick up sound; they don't make it louder or faster. The gain is that the timing has no human reaction time."),
     o("The timer measures the distance as well as the time.", why="The distance between the microphones still has to be measured, with a tape measure or ruler. The gain is in the timing: no reaction time.")],
    "Timing by hand adds reaction time at the start and the stop. An electronic timer started and stopped by microphones removes this, so even short distances can be timed accurately.",
    ["speed of sound", "reaction time", "accuracy"])

spot("S73-21", "P3.25", 2, "A student stands 51 m from a wall and claps in time with the echoes. 20 intervals between claps take 6.0 s. She works out the speed of sound.",
     ["Time for one interval = 6.0 ÷ 20", "= 0.30 s", "Distance travelled = 51 m", "Speed = 51 ÷ 0.30", "= 170 m/s"], 2,
     [o("Distance travelled = 2 × 51 m", True),
      o("Distance travelled = 51 ÷ 2 m", why="In one interval the sound goes to the wall and back, so it travels twice 51 m, not half."),
      o("Distance travelled = 20 × 51 m", why="20 is the number of intervals; the time line already used it. In one interval the sound goes to the wall and back: 2 × 51 m."),
      o("Distance travelled = 51 ÷ 20 m", why="20 is the number of intervals, already used to find the time for one. In one interval the sound goes there and back: 2 × 51 m.")],
     "In one interval the sound travels to the wall and back: 2 × 51 = 102 m. Speed = 102 ÷ 0.30 = 340 m/s. Examiners report students forgetting to double the distance.",
     ["echo", "speed of sound"], carried=[3, 4], not_with=["S73-11"])

spot("S73-22", "P3.25", 2, "Two students stand 0.68 km apart. A bang takes 2.0 s to travel between them. One works out the speed of sound.",
     ["Distance = 0.68 km", "= 68 m", "Speed = 68 ÷ 2.0", "= 34 m/s"], 1,
     [o("= 680 m", True),
      o("= 6800 m", why="1 km = 1000 m, so 0.68 km = 0.68 × 1000 = 680 m, not 6800 m."),
      o("= 6.8 m", why="That divides by 10. 1 km = 1000 m, so multiply: 0.68 × 1000 = 680 m."),
      o("= 0.00068 m", why="That divides by 1000. A kilometre is bigger than a metre, so multiply: 0.68 × 1000 = 680 m.")],
     "0.68 km = 680 m, so speed = 680 ÷ 2.0 = 340 m/s. 34 m/s should look wrong: sound in air travels at about 340 m/s.",
     ["speed of sound", "units"], carried=[2, 3])

typed("S73-23", "P3.25", 1, "A student times a bang over the same distance five times. What should she work out from her five times before she calculates the speed of sound?", "One word or a short phrase",
      ["mean", "the mean", "average", "an average", "mean time", "the mean time", "average time", "the average time", "a mean", "mean of the times",
       "the mean of the five times", "average of the times", "mean value", "the mean leaving out any anomalous results", "mean without anomalies",
       "mean excluding anomalies", "an average time", "mean average", "the mean average"],
      ["total", "sum", "range", "median", "mode", "total time", "difference", "speed", "the sum of the times"],
      ["Mean", "the mean", "average", "the mean time", "an average of the times", "mean of the five times", "avarage", "the average time",
       "mean, leaving out any anomalous results", "the mean, ignoring anomalies", "mean average"],
      ["total", "the total time", "sum", "range", "median", "mode", "the largest time", "the smallest time", "speed", "difference"],
      "Repeat the timing and find the mean (leaving out any anomalous reading). The mean reduces the effect of random errors such as reaction time.",
      ["mean", "repeat readings", "anomalous result"],
      rw={"total": "The total of five times is five journeys. Divide by 5 to get the mean.",
          "sum": "The sum of five times is five journeys. Divide by 5 to get the mean.",
          "range": "The range shows how spread out the times are, but the speed needs one time: the mean.",
          "median": "Use the mean: add the times (leaving out any anomaly) and divide by how many there are.",
          "mode": "Times rarely repeat exactly. Use the mean: add the times and divide by how many there are.",
          "total time": "The total of five times is five journeys. Divide by 5 to get the mean.",
          "difference": "The speed needs one time for the journey: the mean of the readings.",
          "speed": "Speed comes after. First find the mean time.",
          "the sum of the times": "The sum of five times is five journeys. Divide by 5 to get the mean."},
      accept_if=[["mean"], ["average"]], reject_words=["not", "median", "mode", "range", "total", "sum"],
      not_with=["S73-13", "S73-17"])

# ---------------- S73 Spot the error practice set ----------------
spot("S73-61", "P3.25", 2, "Two students stand 400 m apart. A bang takes 1.25 s to travel between them. One works out the speed of sound.",
     ["Distance = 400 m", "Time = 1.25 s", "Speed = distance ÷ time", "= 1.25 ÷ 400", "= 0.003 m/s"], 3,
     [o("= 400 ÷ 1.25", True),
      o("= 400 × 1.25", why="Speed = distance ÷ time, not distance × time."),
      o("= (2 × 400) ÷ 1.25", why="The bang travels once from one student to the other. Only an echo goes there and back."),
      o("= 400 ÷ (2 × 1.25)", why="The time is for one journey, so it isn't doubled. Speed = 400 ÷ 1.25.")],
     "Speed = distance ÷ time = 400 ÷ 1.25 = 320 m/s. 0.003 m/s should look wrong: sound in air travels at about 330–340 m/s.",
     ["speed of sound"], carried=[4], practice=True)
spot("S73-62", "P3.25", 2, "A student plans how to measure the speed of sound using echoes.",
     ["Measure the distance to a tall wall with a trundle wheel.", "Stand 10 m from the wall so the echo is loud.",
      "Clap in time with the echoes and time 20 intervals with a stopwatch.", "Speed = 2 × distance ÷ time for one interval."], 1,
     [o("Stand 50 m from the wall so each interval takes longer.", True),
      o("Stand 50 m from the wall so each echo sounds louder.", why="The distance is right, but the reason isn't: the echo gets quieter further away. The gain is a longer time between claps."),
      o("Stand 5 m from the wall so each interval takes longer.", why="At 5 m each interval is only about 0.03 s: even shorter than at 10 m. Stand at least 50 m away."),
      o("Stand 5 m from the wall so each echo sounds louder.", why="Closer makes the time between claps even shorter, far too short to clap in time with. Stand at least 50 m away.")],
     "At 10 m, the sound goes there and back in about 0.06 s, too fast to clap in time with or measure. At 50 m or more, each interval is about 0.3 s, and timing 20 of them gives a time of several seconds.",
     ["echo", "speed of sound", "reaction time"], practice=True)
spot("S73-63", "P3.24", 1, "A teenager with healthy hearing listens to a loudspeaker connected to a signal generator.",
     ["The frequency is turned up slowly from 1000 Hz.", "The note gets higher as the frequency rises.",
      "She stops hearing the note at about 2000 Hz.", "This is the top of the range of human hearing."], 2,
     [o("She stops hearing the note at about 20 000 Hz.", True),
      o("She stops hearing the note at about 200 Hz.", why="The note started at 1000 Hz and she heard it, so she can't stop at 200 Hz. The top of the range is about 20 000 Hz."),
      o("She stops hearing the note at about 200 000 Hz.", why="200 000 Hz is ten times too high. The top of the range of human hearing is about 20 000 Hz."),
      o("She stops hearing the note at about 20 Hz.", why="20 Hz is the bottom of the range. Turning the frequency up, she stops hearing at the top: about 20 000 Hz.")],
     "The range of human hearing is 20 Hz to 20 000 Hz. A teenager with healthy hearing hears the note rise until about 20 000 Hz.",
     ["range of hearing", "frequency"], practice=True)
spot("S73-64", "P3.25", 3, "A student explains an anomalous reading from his speed of sound experiment.",
     ["The stopwatch was started late on one run.", "So the time recorded is longer than the true time.",
      "So the speed worked out from it is too low.", "This reading should be left out of the mean."], 1,
     [o("So the time recorded is shorter than the true time.", True),
      o("So the time recorded is half the true time.", why="Starting late cuts only a little time off the start (about a reaction time), so the reading is a little shorter, not halved."),
      o("So the distance recorded is shorter than the true distance.", why="The distance is measured separately with a trundle wheel and doesn't change. Starting late cuts time off the reading."),
      o("So the distance recorded is longer than the true distance.", why="The distance is measured separately with a trundle wheel and doesn't change. Starting late cuts time off the reading.")],
     "Starting the stopwatch late misses part of the journey, so the time is too short and speed = distance ÷ time comes out too high. Leave the anomaly out of the mean.",
     ["anomalous result", "speed of sound", "reaction time"], carried=[2], practice=True)


# =====================================================================
# S74 Oscilloscope traces (P3.26 microphone and oscilloscope display a sound; P3.27 practical: frequency from a trace;
# P3.28 pitch and frequency; P3.29 loudness and amplitude)
# =====================================================================

# ---------------- P3.26 displaying a sound wave ----------------
typed("S74-01", "P3.26", 1, "A student wants to display the sound from a tuning fork as a trace on an oscilloscope. What must she connect to the oscilloscope?", "One word",
      ["microphone", "a microphone", "microphones", "mic", "mike", "a mic", "a mike", "microphone and leads", "a microphone with leads", "microphone not speaker", "microphone not a loudspeaker", "a microphone, not a speaker"],
      ["loudspeaker", "speaker", "a loudspeaker", "signal generator", "amplifier", "headphones", "earphones", "sound sensor", "tuning fork", "battery", "power supply", "voltmeter"],
      ["Microphone", "a microphone", "microphone", "micraphone", "microphne", "mic", "mike", "a microphone, with leads"],
      ["loudspeaker", "speaker", "signal generator", "headphones", "amplifier", "tuning fork", "voltmeter", "battery", "not a microphone", "earphones"],
      "A microphone turns the sound into an electrical signal: a voltage that changes in the same way as the sound. The oscilloscope displays that voltage as a trace.",
      ["microphone", "oscilloscope", "signal"],
      rw={"loudspeaker": "A loudspeaker turns an electrical signal into sound: the opposite job. A microphone turns sound into a signal.",
          "speaker": "A speaker turns an electrical signal into sound: the opposite job. A microphone turns sound into a signal.",
          "a loudspeaker": "A loudspeaker turns an electrical signal into sound: the opposite job. A microphone turns sound into a signal.",
          "signal generator": "A signal generator makes an electrical signal to drive a loudspeaker. To pick up the sound, use a microphone.",
          "amplifier": "An amplifier makes a signal bigger, but something must first turn the sound into a signal: a microphone.",
          "headphones": "Headphones turn a signal into sound. A microphone turns sound into a signal.",
          "earphones": "Earphones turn a signal into sound. A microphone turns sound into a signal.",
          "sound sensor": "Name it: a microphone.",
          "tuning fork": "The tuning fork makes the sound. A microphone picks it up and turns it into a signal.",
          "battery": "A battery gives a steady voltage. A microphone gives a voltage that changes with the sound.",
          "power supply": "A power supply doesn't pick up sound. A microphone turns the sound into a signal.",
          "voltmeter": "A voltmeter measures a voltage; it doesn't pick up sound. Connect a microphone."},
      accept_if=[["microphone"], ["microphones"], ["mic"], ["mike"]],
      reject_words=["not", "loudspeaker", "speaker", "headphones", "earphones"],
      not_with=["S74-02", "S74-04", "S74-14", "S74-28"])

mcq("S74-02", "P3.26", 1, "A microphone is connected to an oscilloscope to display a sound. What does the microphone do?",
    [o("It changes the sound wave into a changing voltage", True),
     o("It changes a changing voltage into a sound wave", why="That is what a loudspeaker does. A microphone works the other way: sound in, changing voltage out."),
     o("It changes the sound wave into a steady voltage", why="A steady voltage would give a flat line. The voltage changes in the same way as the sound, which gives the wave on the screen."),
     o("It changes a steady voltage into a sound wave", why="That would be a sound source. The microphone picks up the sound and gives a voltage that changes in the same way.")],
    "The microphone turns the sound into an electrical signal: a voltage that rises and falls in the same way as the sound. The oscilloscope plots this voltage against time.",
    ["microphone", "oscilloscope", "signal"])

AX = ["Time", "Voltage", "Distance", "Frequency"]
AXW1 = {"Voltage": "Voltage is shown up the screen. Across the screen is time: the time base sets how much time each square stands for.",
        "Distance": "The trace is a graph against time, not a picture of the wave in space. Across the screen is time.",
        "Frequency": "Frequency isn't plotted; you work it out from the period. Across the screen is time."}
AXW2 = {"Time": "Time is across the screen. Up the screen is the voltage from the microphone.",
        "Distance": "The trace doesn't show how far anything moves. Up the screen is the voltage from the microphone.",
        "Frequency": "Frequency isn't plotted; you work it out from the period across the screen. Up the screen is the voltage."}
cols("S74-03", "P3.26", 2, "An oscilloscope displays the signal from a microphone as a trace. What does each direction on the screen show? Choose one answer in each column.",
     [("Across the screen", [o(a, a == "Time", why=AXW1.get(a, "")) for a in AX]),
      ("Up the screen", [o(a, a == "Voltage", why=AXW2.get(a, "")) for a in AX])],
     "An oscilloscope trace is a graph of the microphone's voltage (up the screen) against time (across the screen). Taller waves mean a bigger amplitude; more waves across the screen mean a higher frequency.",
     ["oscilloscope", "time base", "voltage"])

twotier("S74-04", "P3.26", 3, "An oscilloscope shows the trace from a microphone picking up a steady note. There are so many waves on the screen that they are hard to count. The note must not be changed.",
        "How should the oscilloscope be adjusted?",
        [o("Time base to fewer ms per square", True),
         o("Time base to more ms per square", why="More time per square squeezes even more waves onto the screen."),
         o("Vertical scale to more mV per square", why="The vertical scale changes how tall the waves look, not how many fit across the screen. That is set by the time base."),
         o("Vertical scale to fewer mV per square", why="The vertical scale changes how tall the waves look, not how many fit across the screen. That is set by the time base.")],
        "Why?",
        [o("Less time is shown in all, so fewer waves appear.", True, sup="Time base to fewer ms per square"),
         o("More time is shown per square, so the waves spread over more squares.", why="More time per square means each wave fits in fewer squares, so more waves crowd onto the screen.", sup="Time base to more ms per square"),
         o("Taller waves are easier to count, so they seem less crowded.", why="Taller waves are still just as many across the screen. How many fit across is set by the time base.", sup="Vertical scale to fewer mV per square"),
         o("The vertical scale sets how many waves fit in each square of the screen.", why="The vertical scale sets the height of the trace. How many waves fit across the screen is set by the time base.", sup="Vertical scale to more mV per square")],
        "The time base sets how much time each square across the screen stands for. Fewer ms per square means the screen shows less time, so fewer waves appear and each one spreads over more squares. Examiners report many students getting this the wrong way round.",
        ["time base", "oscilloscope"])

v = []
for A, g, P in [(2, 5, 4), (3, 10, 5), (2.5, 2, 2.5), (1.5, 20, 4), (3.5, 4, 5)]:
    vv = {"g": g, "A": A, "tmax": r6(0.2 * g), "answer": r6(A * g)}   # tol = one small square up the screen (0.2 square)
    vv["pts"] = trace_pts(vv, "a", A, P)
    v.append(vv)
pts = v[0]["pts"]
for vv in v:
    del vv["pts"]
numeric("S74-05", "P3.26", 2, "A microphone picks up a steady note. The graph shows the trace on the oscilloscope screen, which is 10 squares across and 8 squares up. With no sound, the trace is a flat line along the middle of the screen, 4 squares up. The vertical scale is {g} mV per square. What is the amplitude of the signal?", "mV", v,
        "Amplitude is measured from the middle line (where the trace sits with no sound) to the top of a wave: count those squares and multiply by the mV per square. Top to bottom is twice the amplitude.",
        ["amplitude", "oscilloscope", "voltage"], wrong_from=["2*A*g", "(4+A)*g", "A", "g", "A*g/2"],
        graph=screen([dict(pts=pts)]), tol={"abs_from_tmax": 1})

# ---------------- P3.27 practical: frequency from an oscilloscope trace ----------------
mcq("S74-06", "P3.27", 1, "On an oscilloscope trace of a sound, one complete wave spans 4 squares across the screen. The time base is 2 ms per square. What does 4 × 2 ms = 8 ms give?",
    [o("The time period of the wave", True),
     o("The frequency of the wave", why="Frequency is in Hz, waves per second. 8 ms is a time: the time for one complete wave. Then f = 1 ÷ T."),
     o("The wavelength of the wave", why="Wavelength is a distance in metres. Across an oscilloscope screen is time, so this is the time for one wave: the period."),
     o("The amplitude of the wave", why="Amplitude is read up the screen, from the middle line to the top of a wave. Across the screen gives a time: the period.")],
    "Squares for one complete wave × time base = the time period, T. Then frequency f = 1 ÷ T, with T in seconds: 8 ms = 0.008 s, so f = 125 Hz.",
    ["time period", "time base", "oscilloscope"])

MS = {"ms": 0.001, "µs": 0.000001}
v = []
for n, tb in [(4, 0.5), (5, 0.2), (2, 2), (4, 1), (5, 1), (2, 0.5)]:
    T = r6(n * tb * 0.001)
    v.append({"band": 0, "N": n, "NT": n, "K": 1, "tb": tb, "tu": "ms", "S": 0.001, "answer": r6(1 / T),
              "q": "On an oscilloscope trace of a sound, one complete wave spans %s squares across the screen. The time base is %s ms per square. Calculate the frequency of the sound." % (num(n), num(tb))})
for k, nt, tb in [(2, 8, 0.5), (4, 10, 0.2), (2, 10, 1), (5, 10, 0.1), (3, 6, 0.5), (4, 10, 0.4)]:
    n = r6(nt / k)
    T = r6(n * tb * 0.001)
    v.append({"band": 1, "N": n, "NT": nt, "K": k, "tb": tb, "tu": "ms", "S": 0.001, "answer": r6(1 / T),
              "q": "On an oscilloscope trace of a sound, %d complete waves span %d squares across the screen. The time base is %s ms per square. Calculate the frequency of the sound." % (k, nt, num(tb))})
for n, tb in [(4, 50), (5, 20), (2, 100), (4, 10), (2.5, 20), (4, 25)]:
    T = r6(n * tb * 1e-6)
    v.append({"band": 2, "N": n, "NT": n, "K": 1, "tb": tb, "tu": "µs", "S": 0.000001, "answer": r6(1 / T),
              "q": "On an oscilloscope trace of a sound, one complete wave spans %s squares across the screen. The time base is %s µs per square (1 µs = 0.000 001 s). Calculate the frequency of the sound." % (num(n), num(tb))})
numeric("S74-10", "P3.27", 1, "{q}", "Hz", v,
        "Time period T = squares for one complete wave × time base. Change ms or µs to seconds, then f = 1 ÷ T. Reading across several waves and dividing by the number of waves is more accurate.",
        ["time period", "time base", "frequency"],
        wrong_from=["1/(N*tb)", "N*tb*S", "1/(NT*tb*S)", "1/(10*tb*S)", "1/(tb*S)", "1/(N*tb*0.001)", "N*tb", "2/(N*tb*S)", "1/(2*N*tb*S)"])
split("S74-10", lambda v: v["band"], notes=("one wave, ms", "several waves, ms", "time base in µs"), levels=(1, 2, 3))

v = []
for P, tb, A in [(4, 0.5, 2.5), (5, 0.2, 2), (2.5, 2, 3), (4, 1, 1.5), (2, 0.1, 2.5)]:
    T = r6(P * tb * 0.001)
    f = r6(1 / T)
    vv = {"tb": tb, "P": P, "tmax": r6(f * 0.2 / P), "answer": f}   # tol = one small square (0.2 square) on the period
    vv["pts"] = trace_pts(vv, "a", A, P)
    v.append(vv)
pts = v[0]["pts"]
for vv in v:
    del vv["pts"]
numeric("S74-11", "P3.27", 2, "A microphone picks up a steady note. The graph shows the trace on the oscilloscope screen. The time base is {tb} ms per square. Calculate the frequency of the note.", "Hz", v,
        "Count the squares across for one complete wave (crest to next crest, or across several waves and divide). Multiply by the time base to get the period T, change ms to s, then f = 1 ÷ T.",
        ["time period", "time base", "frequency"], wrong_from=["1/(P*tb)", "P*tb/1000", "1000/(10*tb)", "1000/tb", "500/(P*tb)", "2000/(P*tb)"],
        graph=screen([dict(pts=pts)]), tol={"abs_from_tmax": 1}, not_with=["S74-05"])

v = []
for n, tb in [(4, 0.5), (5, 2), (2.5, 2), (4, 5), (5, 0.2), (2, 2.5)]:
    v.append({"N": n, "tb": tb, "ns": num(n), "tbs": num(tb), "answer": r6(n * tb * 0.001)})
numeric("S74-12", "P3.27", 2, "On an oscilloscope trace of a sound, one complete wave spans {ns} squares across the screen. The time base is {tbs} ms per square. What is the time period of the sound, in seconds?", "s", v,
        "Time period = squares for one complete wave × time base, in ms. Then change to seconds: 1 ms = 0.001 s, so divide by 1000.",
        ["time period", "time base", "millisecond"], wrong_from=["N*tb", "N*tb/100", "N*tb/10000", "1000/(N*tb)", "tb/1000", "10*tb/1000", "N/tb/1000"],
        not_with=["S74-10", "S74-06"])

mcq("S74-13", "P3.27", 1, "A student has a steady trace of a sound on an oscilloscope. How does she find the time period of the sound from the trace?",
    [o("Count the squares across one complete wave and multiply by the time base", True),
     o("Count the squares across one complete wave and divide by the time base", why="The time base is the time per square, so the time for one wave is squares × time per square, not squares ÷ time base."),
     o("Count the squares across the whole screen and multiply by the time base", why="That gives the time for the whole screen, which may hold several waves. The period is the time for one complete wave."),
     o("Count the squares across the whole screen and divide by the time base", why="Use one complete wave, not the whole screen, and multiply: squares × time per square.")],
    "Time period = number of squares for one complete wave × time base (time per square). Measuring across several waves and dividing by the number of waves is more accurate. Then f = 1 ÷ T.",
    ["time period", "time base", "oscilloscope"], not_with=["S74-06"])

multi("S74-14", "P3.27", 2, "A student uses an oscilloscope to find the frequency of the note from a tuning fork. Which of these are part of a good method? Choose all that apply.",
      [o("Connect a microphone to the oscilloscope and hold it near the tuning fork", True),
       o("Adjust the time base so a few complete waves fill the screen", True),
       o("Measure across several complete waves and divide by the number of waves", True),
       o("Connect a loudspeaker to the oscilloscope to pick up the note", why="A loudspeaker turns a signal into sound. To pick up the note and give a signal, use a microphone."),
       o("Measure the height of a wave to find the time period", why="Height (up the screen) gives the amplitude. The time period is read across the screen."),
       o("Turn the time base up until a single wave fills the screen", why="Turning the time base up (more ms per square) puts more waves on the screen, not fewer. Several complete waves also give a more accurate reading than one.")],
      "Microphone into the oscilloscope; adjust the time base for a few clear waves; count squares across several complete waves, divide by the number of waves, multiply by the time base to get T; then f = 1 ÷ T.",
      ["microphone", "time base", "time period", "frequency"], not_with=["S74-04", "S74-13"])

spot("S74-15", "P3.27", 2, "On an oscilloscope trace of a sound, one complete wave spans 5 squares. The time base is 0.2 ms per square. A student works out the frequency.",
     ["Squares for one wave = 5", "T = 5 × 0.2 ms", "= 1.0 ms", "= 0.01 s", "f = 1 ÷ 0.01", "= 100 Hz"], 3,
     [o("= 0.001 s", True),
      o("= 0.1 s", why="1 ms = 0.001 s, so 1.0 ms = 0.001 s, not 0.1 s."),
      o("= 1000 s", why="A millisecond is a thousandth of a second, so divide by 1000: 1.0 ms = 0.001 s."),
      o("= 0.0001 s", why="That divides by 10 000. 1 ms = 0.001 s, so 1.0 ms = 0.001 s.")],
     "1 ms = 0.001 s, so T = 0.001 s and f = 1 ÷ 0.001 = 1000 Hz. Examiners report the milli prefix as a common lost mark.",
     ["time period", "millisecond", "frequency"], carried=[4, 5], not_with=["S74-10", "S74-12"])

spot("S74-16", "P3.27", 2, "An oscilloscope screen is 10 squares across. The trace shows exactly 2 complete waves across the screen. The time base is 0.5 ms per square. A student works out the frequency.",
     ["Squares for one complete wave = 10", "T = 10 × 0.5 ms", "= 5 ms", "= 0.005 s", "f = 1 ÷ 0.005", "= 200 Hz"], 0,
     [o("Squares for one complete wave = 5", True),
      o("Squares for one complete wave = 2", why="2 is the number of waves, not squares. 2 waves across 10 squares means each wave spans 10 ÷ 2 = 5 squares."),
      o("Squares for one complete wave = 20", why="That multiplies instead of dividing. 2 waves share 10 squares, so each spans 5."),
      o("Squares for one complete wave = 2.5", why="That would be 4 waves. 2 waves across 10 squares means 10 ÷ 2 = 5 squares each.")],
     "The whole screen holds 2 waves, so one wave spans 5 squares: T = 5 × 0.5 ms = 2.5 ms = 0.0025 s and f = 400 Hz. Examiners report students using the whole screen width instead of one wave.",
     ["time period", "time base", "frequency"], carried=[1, 2, 3, 4, 5])

v = []
for F, tb in [(500, 0.5), (250, 1), (1000, 0.2), (2000, 0.1), (200, 2), (400, 0.5)]:
    v.append({"F": F, "tb": tb, "Fs": num(F), "tbs": num(tb), "answer": r6(1000 / (F * tb))})
numeric("S74-17", "P3.27", 3, "A tuning fork gives a note of {Fs} Hz. A microphone picks it up and an oscilloscope displays the trace, with the time base at {tbs} ms per square. How many squares across the screen does one complete wave span?", "squares", v,
        "T = 1 ÷ f gives the period in seconds; change it to ms (× 1000). Squares for one wave = period ÷ time base. For 500 Hz: T = 0.002 s = 2 ms, and 2 ms ÷ 0.5 ms per square = 4 squares.",
        ["time period", "time base", "frequency"], wrong_from=["F*tb/1000", "1/(F*tb)", "F*tb", "1000*tb/F", "10/(F*tb)", "2000/(F*tb)"])

v = []
for F, tb in [(500, 1), (1000, 0.5), (250, 2), (400, 0.5), (2000, 0.2), (200, 5)]:
    v.append({"F": F, "tb": tb, "Fs": num(F), "tbs": num(tb), "answer": r6(F * 10 * tb / 1000)})
numeric("S74-18", "P3.27", 3, "A steady note of {Fs} Hz is displayed on an oscilloscope screen that is 10 squares across. The time base is {tbs} ms per square. How many complete waves are shown across the screen?", "waves", v,
        "The whole screen shows 10 × time base of time. Each wave lasts T = 1 ÷ f. Waves on screen = screen time ÷ T. For 500 Hz at 1 ms per square: 10 ms ÷ 2 ms = 5 waves.",
        ["time period", "time base", "frequency"], wrong_from=["F*tb/1000", "F*tb", "1000/(F*tb)", "10000/(F*tb)", "F*10*tb", "F*tb/100"],
        not_with=["S74-17"])

rows = []
for n, tb, tu in [(4, 10, "µs"), (4, 5, "ms"), (5, 20, "ms"), (2, 10, "µs"), (4, 0.1, "ms"), (2.5, 2, "ms")]:
    T = n * tb * MS[tu]
    f = r6(1 / T)
    fs = num(f)
    where = "ok" if 20 < f < 20000 else ("high" if f >= 20000 else "low")
    if tu == "µs":   # slip: µs taken as ms
        wf = r6(1 / (n * tb * 0.001))
        wnote = "1 µs = 0.000 001 s, not 0.001 s. So T = %s × %s µs = %s s, and f = 1 ÷ %s = %s Hz." % (num(n), num(tb), dec(T), dec(T), fs)
    else:            # slip: time base left in ms
        wf = r6(1 / (n * tb))
        wnote = "The period must be in seconds: %s × %s ms = %s s, so f = 1 ÷ %s = %s Hz." % (num(n), num(tb), dec(T), dec(T), fs)
    wplace = "ok" if 20 < wf < 20000 else ("high" if wf >= 20000 else "low")
    rows.append({"ns": num(n), "tbs": num(tb), "tu": tu, "opts": grid4(fs, num(wf), where, wplace, wnote)})
tmcq("S74-19", "P3.27", 3, "A microphone picks up a sound and an oscilloscope displays it. One complete wave spans {ns} squares across the screen, with the time base at {tbs} {tu} per square. What is the frequency, and can a healthy young person hear the sound?",
     rows, "T = squares × time base, in seconds (1 ms = 0.001 s, 1 µs = 0.000 001 s); then f = 1 ÷ T. Compare with the range of human hearing, 20 Hz to 20 000 Hz.",
     ["time period", "frequency", "range of hearing"])

# ---------------- P3.28 pitch and frequency ----------------
mcq("S74-20", "P3.28", 1, "Which property of a vibrating source sets the pitch of the sound it makes?",
    [o("The frequency of its vibration", True),
     o("The amplitude of its vibration", why="Amplitude sets the loudness. A bigger amplitude gives a louder sound of the same pitch."),
     o("The speed of the sound it makes", why="All sounds travel at the same speed through the same air, high notes and low notes alike. Pitch depends on frequency."),
     o("The time it keeps vibrating for", why="A note can be long or short at the same pitch. Pitch depends on how many vibrations there are each second: the frequency.")],
    "Pitch depends on frequency: the more vibrations each second, the higher the note. Loudness depends on amplitude.",
    ["pitch", "frequency", "amplitude"])

cols("S74-21", "P3.28", 2, "A singer sings a higher note than before, just as loudly. Her voice is displayed on an oscilloscope with the same settings. Choose one answer in each column.",
     [("The frequency of the sound is", [o("Higher", True), o("Lower", why="A higher note means more vibrations each second: a higher frequency."),
                                         o("The same", why="Pitch depends on frequency, so a higher note must have a higher frequency.")]),
      ("On the screen there are", [o("More waves across it", True), o("Fewer waves across it", why="A higher frequency gives a shorter period, so each wave takes fewer squares and more fit across the screen."),
                                   o("Taller waves", why="Taller waves mean a bigger amplitude: a louder sound. She sings just as loudly, so the height stays the same.")])],
     "Higher pitch means higher frequency and a shorter time period. With the same time base, each wave spans fewer squares, so more waves fit across the screen. The height (amplitude) depends on loudness.",
     ["pitch", "frequency", "time period"], not_with=["S74-20"])

twotier("S74-22", "P3.28", 2, "Two notes are displayed on an oscilloscope with the same time base. On trace A, one complete wave spans 4 squares. On trace B, one complete wave spans 2 squares. The waves on both traces are the same height.",
        "Which note has the higher pitch?",
        [o("B", True), o("A", why="A's waves take more squares, so each lasts longer: A has the longer period and the lower frequency."),
         o("They have the same pitch", why="The waves are the same height, so the notes are equally loud. But B's waves take fewer squares, so B has the higher frequency.")],
        "Why?",
        [o("B's waves last less time, so B has the higher frequency.", True, sup="B"),
         o("A's waves are wider, so A has the higher frequency.", why="Wider waves on the screen last longer: a longer period, so a lower frequency.", sup="A"),
         o("A's waves are wider, so A vibrates with more energy.", why="Width across the screen is time, not energy. A's waves last longer, so A has the lower frequency and lower pitch.", sup="A"),
         o("The traces are the same height, so the pitch is the same.", why="Height shows amplitude, which sets loudness. Pitch depends on frequency, read across the screen.", sup="They have the same pitch")],
        "With the same time base, B's period is half of A's, so B's frequency is twice A's: B has the higher pitch. The equal heights mean the two notes are equally loud.",
        ["pitch", "frequency", "time period"], not_with=["S74-20", "S74-21"])

# two traces on one screen: B (dashed) compared with A (solid)
PL = {(1, 1): "higher pitched and louder", (1, 0): "higher pitched and quieter", (0, 1): "lower pitched and louder", (0, 0): "lower pitched and quieter"}
rows = []
for pa, aa, pb, ab in [(4, 2, 2, 3), (2.5, 3, 5, 1.5), (5, 1.5, 2.5, 3), (2, 3, 4, 2), (4, 3, 2, 1.5), (2.5, 1.5, 5, 3)]:
    hb, lb = int(pb < pa), int(ab > aa)
    vv = {}
    vv["ptsA"] = trace_pts(vv, "a", aa, pa)
    vv["ptsB"] = trace_pts(vv, "b", ab, pb, phase=math.pi / 2)
    assert abs(vv["ay80"] - vv["by80"]) >= 1, (pa, pb)
    why = {(1, 1): "B's waves span fewer squares (higher frequency) and are taller (bigger amplitude).",
           (1, 0): "B's waves span fewer squares (higher frequency) but are shorter (smaller amplitude).",
           (0, 1): "B's waves span more squares (lower frequency) but are taller (bigger amplitude).",
           (0, 0): "B's waves span more squares (lower frequency) and are shorter (smaller amplitude)."}[(hb, lb)]
    opts = [(PL[(hb, lb)], "")]
    for key in [(1 - hb, lb), (hb, 1 - lb), (1 - hb, 1 - lb)]:
        rule = {(1, 0): "Pitch depends on frequency, read across the screen.", (0, 1): "Loudness depends on amplitude, the height of the waves.",
                (1, 1): "Pitch depends on frequency (across the screen) and loudness on amplitude (height)."}[(int(key[0] != hb), int(key[1] != lb))]
        opts.append((PL[key], rule + " " + why))
    vv["opts"] = opts
    rows.append(vv)
ptsA, ptsB = rows[0]["ptsA"], rows[0]["ptsB"]
for r in rows:
    del r["ptsA"], r["ptsB"]
tmcq("S74-23", "P3.28", 2, "The graph shows the traces of two sounds, A (solid line) and B (dashed line), on an oscilloscope with the same settings for both. Compared with sound A, sound B is",
     rows, "Across the screen: fewer squares per wave means a shorter period, a higher frequency and a higher pitch. Up the screen: taller waves mean a bigger amplitude and a louder sound.",
     ["pitch", "frequency", "loudness", "amplitude"],
     graph=screen([dict(pts=ptsA, label="A"), dict(pts=ptsB, label="B")]))

typed("S74-24", "P3.28", 1, "A guitar string vibrates faster when it is tightened, so its frequency rises. Which property of the sound we hear depends on its frequency?", "One word",
      ["pitch", "the pitch", "its pitch", "pitch of the sound", "the pitch of the note", "how high the note is", "how high or low the note is", "how high it sounds", "how high or low it sounds"],
      ["loudness", "volume", "amplitude", "speed", "wavelength", "tone", "energy", "quality", "timbre", "loud", "loudness and pitch", "note"],
      ["Pitch", "the pitch", "pich", "pitc", "its pitch", "how high or low the note is", "the pitch of the note"],
      ["loudness", "volume", "amplitude", "speed", "how loud it is", "tone", "wavelength", "the loudness", "energy"],
      "Pitch depends on frequency: a higher frequency gives a higher-pitched note. Loudness depends on amplitude.",
      ["pitch", "frequency"],
      rw={"loudness": "Loudness depends on amplitude. Frequency sets the pitch.",
          "volume": "Volume (loudness) depends on amplitude. Frequency sets the pitch.",
          "amplitude": "Amplitude is a property of the vibration, and it sets loudness. Frequency sets the pitch.",
          "speed": "All sounds travel at the same speed in the same air. Frequency sets the pitch.",
          "wavelength": "Wavelength is a property of the wave, not what we hear. We hear frequency as pitch.",
          "tone": "Use the exam word: pitch.", "energy": "Frequency sets what we hear as pitch.",
          "quality": "Use the exam word: pitch.", "timbre": "Timbre is the quality of a sound. Frequency sets the pitch.",
          "loud": "Loudness depends on amplitude. Frequency sets the pitch.",
          "loudness and pitch": "Only pitch depends on frequency. Loudness depends on amplitude.", "note": "Name the property: pitch, how high or low the note is."},
      accept_if=[["pitch"], ["how", "high"]], reject_words=["not", "loudness", "loud", "volume", "amplitude"],
      not_with=["S74-20", "S74-21", "S74-22"])

spot("S74-25", "P3.28", 2, "A student explains why a short guitar string gives a higher note than a long one.",
     ["The short string vibrates more times each second.", "So it has a shorter time period.", "So it has a larger amplitude.", "So the note has a higher pitch."], 2,
     [o("So it has a higher frequency.", True),
      o("So it has a lower frequency.", why="A shorter time period means more vibrations each second: a higher frequency."),
      o("So it has a smaller amplitude.", why="Amplitude sets loudness, not pitch. The link to pitch is frequency: more vibrations each second, a higher frequency."),
      o("So it has a longer wavelength.", why="Pitch depends on frequency. More vibrations each second means a higher frequency.")],
     "More vibrations each second means a shorter time period and a higher frequency, and a higher frequency gives a higher pitch. Amplitude sets the loudness. Examiners report students confusing amplitude and frequency with loudness and pitch.",
     ["pitch", "frequency", "amplitude"], not_with=["S74-20", "S74-24"])

# ---------------- P3.29 loudness and amplitude ----------------
mcq("S74-26", "P3.29", 1, "A drum is hit harder, so it makes a louder sound of the same pitch. How does its trace on an oscilloscope change, with the same settings?",
    [o("The waves get taller; the number of waves on the screen stays the same.", True),
     o("The waves get taller, and more waves fit across the screen.", why="Taller waves are right. But the pitch is the same, so the frequency is the same and so is the number of waves."),
     o("The waves stay the same height, and more waves fit across the screen.", why="More waves would mean a higher frequency and a higher pitch. A louder sound has a bigger amplitude: taller waves."),
     o("The waves stay the same height, and fewer waves fit across the screen.", why="Fewer waves would mean a lower pitch. A louder sound has a bigger amplitude: taller waves.")],
    "A louder sound has a bigger amplitude, so the waves on the trace are taller. The same pitch means the same frequency, so the waves are the same width.",
    ["loudness", "amplitude", "oscilloscope"])

typed("S74-27", "P3.29", 1, "A student plucks a guitar string gently and then hard. The second sound is louder. Which property of the string's vibration is bigger the second time?", "One word",
      ["amplitude", "the amplitude", "its amplitude", "amplitude of vibration", "the amplitude of the vibration", "amplitude of the vibrations", "size of the vibrations", "how big the vibrations are", "how far it vibrates", "amplitude not frequency", "bigger vibrations", "larger vibrations"],
      ["frequency", "pitch", "wavelength", "speed", "time period", "period", "loudness", "volume", "energy", "power", "time base"],
      ["Amplitude", "the amplitude", "amplitud", "amplitute", "ampletude", "its amplitude", "the amplitude of the vibrations", "how big the vibrations are"],
      ["frequency", "pitch", "wavelength", "speed", "time period", "loudness", "volume", "energy", "the frequency"],
      "A bigger amplitude of vibration gives a louder sound. Frequency (how many vibrations each second) sets the pitch, and stays the same here.",
      ["amplitude", "loudness"],
      rw={"frequency": "Frequency sets the pitch. Plucking harder makes the string vibrate further, not faster: a bigger amplitude.",
          "pitch": "The pitch stays the same. Plucking harder gives a bigger amplitude, and a louder sound.",
          "wavelength": "Plucking harder makes the string vibrate further from its rest position: a bigger amplitude.",
          "speed": "Plucking harder makes the string vibrate further from its rest position: a bigger amplitude.",
          "time period": "The period sets the pitch, which stays the same. Plucking harder gives a bigger amplitude.",
          "period": "The period sets the pitch, which stays the same. Plucking harder gives a bigger amplitude.",
          "loudness": "Loudness is what we hear. Name the property of the vibration that causes it: amplitude.",
          "volume": "Volume is what we hear. Name the property of the vibration that causes it: amplitude.",
          "energy": "Name the property of the vibration: its amplitude.", "power": "Name the property of the vibration: its amplitude.",
          "time base": "The time base is an oscilloscope setting. The string vibrates with a bigger amplitude."},
      accept_if=[["amplitude"], ["size", "vibrations"], ["size", "vibration"], ["big", "vibrations"], ["bigger", "vibrations"], ["larger", "vibrations"]],
      reject_words=["not", "frequency", "pitch", "wavelength", "speed", "smaller", "less"])

twotier("S74-28", "P3.29", 2, "A loudspeaker plays a steady note. A student moves a microphone further away from it. The microphone is connected to an oscilloscope, and the settings are not changed.",
        "What happens to the trace?",
        [o("The waves get shorter, but stay the same width", True),
         o("The waves get shorter and wider", why="Shorter is right: the sound is quieter. But the note is the same, so the frequency and the width of each wave stay the same."),
         o("The waves stay the same height, but get wider", why="Wider waves would mean a lower frequency, but the note is unchanged. Further away, the sound is quieter, so the waves get shorter.")],
        "Why?",
        [o("The sound is quieter there, but its frequency is unchanged.", True, sup="The waves get shorter, but stay the same width"),
         o("The sound is quieter there, and its frequency falls with distance.", why="Frequency is set by the source and doesn't change as the sound travels.", sup="The waves get shorter and wider"),
         o("The sound has further to travel, so each wave takes longer to arrive.", why="Every wave takes the same extra time to arrive, so they are still the same time apart. The period and frequency don't change.", sup="The waves get shorter and wider"),
         o("The sound is just as loud, but takes longer to reach the microphone.", why="The sound spreads out as it travels, so it is quieter further away: a smaller amplitude.", sup="The waves stay the same height, but get wider")],
        "Further from the loudspeaker the sound is quieter, so the amplitude, the height of the waves, is smaller. The note is the same, so the frequency, and the width of each wave on the screen, doesn't change.",
        ["amplitude", "loudness", "frequency"], not_with=["S74-26"])

cols("S74-29", "P3.29", 2, "A second sound is quieter and lower pitched than the first. Both are shown on an oscilloscope with the same settings. Compared with the first trace, the second trace has",
     [("Height of the waves", [o("Smaller", True), o("Larger", why="Quieter means a smaller amplitude, so the waves are shorter."),
                               o("The same", why="Loudness depends on amplitude, so a quieter sound must have shorter waves.")]),
      ("Squares across for one wave", [o("More", True), o("Fewer", why="Lower pitch means lower frequency and a longer period, so each wave spans more squares."),
                                       o("The same", why="Pitch depends on frequency. A lower pitch has a longer period, so each wave spans more squares.")])],
     "Quieter means smaller amplitude: shorter waves. Lower pitch means lower frequency and a longer period: each wave spans more squares. Examiners report students drawing the right height but the same or a shorter period.",
     ["amplitude", "loudness", "pitch", "time period"], not_with=["S74-21", "S74-26"])

spot("S74-30", "P3.29", 2, "A student compares the traces of a quiet and a loud sound from the same tuning fork.",
     ["Both sounds come from the same tuning fork, so they have the same pitch.", "So the loud sound has a higher frequency.",
      "So both traces have the same number of waves across the screen.", "The loud sound's trace has taller waves."], 1,
     [o("So both sounds have the same frequency.", True),
      o("So the loud sound has a lower frequency.", why="The pitch is the same, so the frequency is the same. Loudness depends on amplitude, not frequency."),
      o("So the loud sound has a bigger wavelength.", why="The pitch is the same, so the frequency is the same. The loud sound differs only in amplitude."),
      o("So the quiet sound has a higher frequency.", why="The pitch is the same, so the frequency is the same. Loudness depends on amplitude, not frequency.")],
     "The same tuning fork vibrates at the same frequency however hard it is struck, so the pitch and the number of waves across the screen are the same. A louder sound has a bigger amplitude: taller waves.",
     ["loudness", "amplitude", "frequency", "pitch"], not_with=["S74-26", "S74-28"])

# ---------------- S74 Spot the error practice set ----------------
spot("S74-61", "P3.27", 2, "On an oscilloscope trace, one complete wave spans 4 squares. The time base is 5 ms per square. A student works out the frequency.",
     ["T = 4 × 5 ms", "= 20 s", "f = 1 ÷ 20", "= 0.05 Hz"], 1,
     [o("= 0.02 s", True),
      o("= 0.2 s", why="1 ms = 0.001 s, so 20 ms = 0.020 s, not 0.2 s."),
      o("= 2 s", why="20 ms is 20 thousandths of a second: 0.02 s."),
      o("= 0.002 s", why="That divides by 10 000. 20 ms ÷ 1000 = 0.02 s.")],
     "20 ms = 0.02 s, so f = 1 ÷ 0.02 = 50 Hz. A frequency of 0.05 Hz would be far below the range of hearing, which should look wrong for a sound on a trace.",
     ["time period", "millisecond", "frequency"], carried=[2, 3], practice=True)
spot("S74-62", "P3.26", 3, "A student explains how to see fewer waves on an oscilloscope screen without changing the sound.",
     ["The microphone turns the sound into a changing voltage.", "Across the screen is time; up the screen is voltage.",
      "Each square across shows a set time, chosen by the time base.", "So turn the time base up to more ms per square."], 3,
     [o("So turn the time base down to fewer ms per square.", True),
      o("So turn the vertical scale up to more mV per square.", why="The vertical scale changes the height of the waves, not how many fit across the screen."),
      o("So turn the vertical scale down to fewer mV per square.", why="The vertical scale changes the height of the waves, not how many fit across the screen."),
      o("So move the microphone closer to the sound.", why="That makes the waves taller, not fewer. Fewer ms per square shows less time, so fewer waves fit.")],
     "More ms per square shows more time across the screen, so more waves fit. To see fewer waves, turn the time base down. Examiners report many students getting this the wrong way round.",
     ["time base", "oscilloscope"], practice=True)
spot("S74-63", "P3.29", 1, "A student describes what happens when a singer sings the same note more loudly.",
     ["The singer's vocal cords vibrate at the same frequency.", "So the pitch stays the same.", "The vocal cords vibrate with a smaller amplitude.", "So the trace on an oscilloscope has taller waves."], 2,
     [o("The vocal cords vibrate with a bigger amplitude.", True),
      o("The vocal cords vibrate with a higher frequency.", why="The first line says the frequency stays the same, and the pitch does too. A louder sound needs a bigger amplitude."),
      o("The vocal cords vibrate with a longer period.", why="A longer period would mean a lower frequency and a lower note. A louder sound needs a bigger amplitude."),
      o("The vocal cords vibrate with a lower frequency.", why="That would lower the pitch. A louder sound of the same pitch needs a bigger amplitude.")],
     "Loudness depends on amplitude: a louder note means a bigger amplitude, so taller waves on the trace. The same note means the same frequency and pitch.",
     ["loudness", "amplitude", "pitch"], practice=True)
spot("S74-64", "P3.27", 2, "The trace of a note shows 3 complete waves across 6 squares. The time base is 1 ms per square. A student works out the frequency.",
     ["Squares for one wave = 6 × 3", "= 18", "T = 18 × 1 ms", "= 0.018 s", "f = 1 ÷ 0.018", "= 56 Hz"], 0,
     [o("Squares for one wave = 6 ÷ 3", True),
      o("Squares for one wave = 3 ÷ 6", why="That gives waves per square, not squares per wave. 3 waves share 6 squares: 6 ÷ 3 = 2."),
      o("Squares for one wave = 6 + 3", why="Adding has no meaning here. 3 waves share 6 squares, so each wave spans 6 ÷ 3 = 2."),
      o("Squares for one wave = 6 − 3", why="3 waves share 6 squares, so each wave spans 6 ÷ 3 = 2 squares.")],
     "3 waves across 6 squares means each wave spans 2 squares: T = 2 × 1 ms = 0.002 s and f = 1 ÷ 0.002 = 500 Hz. Measuring across several waves and dividing is the accurate way to read the period.",
     ["time period", "time base", "frequency"], carried=[1, 2, 3, 4, 5], practice=True)
