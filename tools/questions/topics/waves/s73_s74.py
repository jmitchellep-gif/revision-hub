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


_WSUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def wn(x, p=3):
    """A number for worked working, shown the way the page shows answers: 3 significant figures,
    standard form for very big or very small numbers, a space in numbers of 10 000 and over."""
    x = float("%.12g" % x)
    a = abs(x)
    if a and (a >= 1e6 or a < 1e-3):
        e = math.floor(math.log10(a))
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

twotier("S73-04", "P3.24", 2, "An elephant makes a deep rumble with a frequency of 14 Hz. A person with healthy hearing is standing nearby.",
        "Can the person hear the rumble?",
        [o("No", True), o("Yes", why="14 Hz is below the lowest frequency humans can hear, so the person can't hear it, however loud it is.")],
        "Why?",
        [o("14 Hz is below the lowest frequency humans can hear.", True, sup="No"),
         o("A 14 Hz sound dies away before it can travel far through air.", why="Low-frequency sound travels a long way through air: elephants use rumbles like this to call to each other over kilometres. The problem is that 14 Hz is too low to hear.", sup="No"),
         o("14 Hz is in the range of hearing if it is loud enough.", why="Loudness depends on amplitude, not frequency. However loud it is, 14 Hz is below 20 Hz, outside the range of human hearing.", sup="Yes"),
         o("A 14 Hz sound is a deep note, and deep notes are easy to hear.", why="Deep notes are easy to hear only down to 20 Hz. Below that, humans can't hear them at all.", sup="Yes")],
        "Humans hear from 20 Hz to 20 000 Hz. A 14 Hz vibration is below the lowest limit, so it can't be heard however loud it is.",
        ["range of hearing", "frequency"])

mcq("S73-05", "P3.24", 2, "A bat makes calls with a frequency of about 45 000 Hz. A person with healthy hearing stands close to the bat but hears nothing. Why?",
    [o("Its frequency is too high for humans to hear.", True),
     o("Its wavelength is too long for humans to hear.", why="A 45 000 Hz sound has a very short wavelength, not a long one. The problem is that 45 000 Hz is above the 20 000 Hz limit."),
     o("Its amplitude is too low for humans to hear.", why="Close to the bat, the call is loud enough. The problem is its frequency: 45 000 Hz is above the 20 000 Hz limit."),
     o("Its speed is too fast for humans to hear.", why="All sounds travel at the same speed through the same air, high notes and low notes alike. 45 000 Hz is above the 20 000 Hz limit.")],
    "Humans hear from 20 Hz to 20 000 Hz. 45 000 Hz is above the upper limit, so the call can't be heard however close the person is.",
    ["range of hearing", "frequency"], not_with=["S73-01", "S73-02"])

WL = [  # wavelength text, wavelength in m; the right frequency and the slipped one both sit where a wrong verdict is still believable
    ("8.0 mm", 0.008), ("34 m", 34), ("8.5 cm", 0.085), ("20 m", 20), ("5.0 cm", 0.05), ("6.8 mm", 0.0068)]
CONC = {"ok": "so it is within the range of hearing", "high": "so it is above the range of hearing", "low": "so it is below the range of hearing"}
WHYC = {"ok": "{f} Hz is between 20 Hz and 20 000 Hz, so it is in the range of hearing.",
        "high": "{f} Hz is above 20 000 Hz, so it is too high to hear.", "low": "{f} Hz is below 20 Hz, so it is too low to hear."}


def zone(f):
    return "low" if f < 20 else ("high" if f > 20000 else "ok")


def near(f):
    """The wrong verdict a student could believe for this frequency (misplacing a limit by a little, or 2000 Hz for 20 000 Hz).
    Frequencies with no believable wrong verdict (below 10 Hz, 100-2000 Hz, above 50 000 Hz) are not used."""
    if 10 <= f < 20 or 20000 < f <= 50000:
        return "ok"
    if 20 <= f <= 100:
        return "low"
    if 2000 < f <= 20000:
        return "high"
    raise AssertionError("no believable wrong verdict for %s Hz" % f)


def grid4(f, wf, wnote):
    """Options as a 2 x 2 grid: (right frequency or the slipped one) x (the verdict that fits that number or a believable wrong one).
    Every option's verdict could be believed of its own number, so none can be dropped without working out the frequency."""
    fs, wfs = num(f), num(wf)
    right = WHYC[zone(f)].format(f=fs)
    return [("%s Hz, %s" % (fs, CONC[zone(f)]), ""),
            ("%s Hz, %s" % (fs, CONC[near(f)]), "The frequency is right, but " + right),
            ("%s Hz, %s" % (wfs, CONC[zone(wf)]), wnote + " " + right),
            ("%s Hz, %s" % (wfs, CONC[near(wf)]), wnote + " " + right)]


rows = []
for ls, L in WL:
    f = r6(340 / L)
    fs = num(f)
    if not ls.endswith(" m"):   # common slip: not changing cm or mm to m
        Lr = float(ls.split()[0])
        wf, wnote = r6(340 / Lr), "The wavelength must be in metres: %s = %s m. Then 340 = f × %s, so f = %s Hz." % (ls, dec(L), dec(L), fs)
    else:                # common slip: f = v × λ
        wf, wnote = r6(340 * L), "That is v × λ. From v = f × λ, 340 = f × %s, so f = %s Hz." % (num(L), fs)
    rows.append({"ls": ls, "opts": grid4(f, wf, wnote)})
tmcq("S73-06", "P3.24", 3, "A sound in air has a wavelength of {ls}. The speed of sound in air is 340 m/s. What is its frequency, and can a healthy young person hear it?",
     rows, "v = f × λ, with λ in metres: substitute, then divide 340 by the wavelength. Then compare with the range of human hearing, 20 Hz to 20 000 Hz.",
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

# frequency of two vibrating wires against length: which wire-and-length pairs give a sound too low to hear?
# Two lines, so knowing "longer wire, lower note" is not enough: the 20 Hz crossing must be read for each wire.
rows = []
NG = 60   # points on each curve
for ka, kb, okP, noP in [(60, 40, (("P", 3.5), ("P", 4.5), ("Q", 2.5)), (("P", 2.5), ("Q", 1.5), ("P", 2.0))),
                         (50, 30, (("P", 3.0), ("P", 4.0), ("Q", 2.0)), (("P", 2.0), ("Q", 1.25), ("Q", 1.0))),
                         (70, 45, (("P", 4.0), ("P", 5.0), ("Q", 3.0)), (("P", 3.0), ("Q", 2.0), ("Q", 1.5)))]:
    v = {"ca": num(ka / 20), "cb": num(kb / 20)}
    K = {"P": ka, "Q": kb}
    for w, kk in (("a", ka), ("b", kb)):
        L0 = kk / 60   # each curve starts where f = 60 Hz
        for i in range(NG):
            L = round(L0 + (5 - L0) * i / (NG - 1), 4)
            v["%sx%d" % (w, i)], v["%sy%d" % (w, i)] = L, round(kk / L, 4)
    # every option at least one small square (2 Hz) clear of 20 Hz
    assert all(K[w] / x <= 18 for w, x in okP) and all(K[w] / x >= 22 for w, x in noP), (ka, kb)
    v["opts"] = [("Wire %s, %s m long" % (w, num(x)), "") for w, x in okP] + \
                [("Wire %s, %s m long" % (w, num(x)), "Wire %s at %s m gives about %s Hz on the graph. That is above 20 Hz, so it can be heard." % (w, num(x), num(round(K[w] / x))))
                 for w, x in noP]
    rows.append(v)
tmulti("S73-08", "P3.24", 3, "A student tests two stretched metal wires, P and Q. For each wire, she changes the length that vibrates and measures the frequency of the sound. The graph shows her results. Which of these give a sound too low for humans to hear? Choose all that apply.", 3,
       rows, "For each wire, read the length where its line falls to 20 Hz, the lowest frequency humans can hear: {ca} m for wire P and {cb} m for wire Q. Any longer length of that wire vibrates more slowly, so its sound is too low to hear.",
       ["range of hearing", "frequency"],
       graph=dict(kind="line", xlabel="length of wire in m", ylabel="frequency in Hz", xmax=5, xstep=0.5, ymax=70, ystep=10,
                  lines=[dict(pts=[["{ax%d}" % i, "{ay%d}" % i] for i in range(NG)], label="P"),
                         dict(pts=[["{bx%d}" % i, "{by%d}" % i] for i in range(NG)], label="Q")]))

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
        "Speed = distance ÷ time, with the distance in metres and the time in seconds: 1 km is 1000 m and 1 ms is 0.001 s. Sound in air travels at about 330–340 m/s, so check your answer is close to that.",
        ["speed of sound", "distance", "time"], wrong_from=["T/D", "D*T", "dd/tt", "2*D/T", "D/(2*T)", "dd*tt", "D/tt", "dd/T"])
split("S73-10", lambda v: v["band"], notes=("distance in m", "distance in km", "two microphones, time in ms"), levels=(1, 2, 2))
_CHK = "\nSound in air travels at about 330–340 m/s, so check your answer is close to that."
work("S73-10", {"a": "speed = distance ÷ time\nspeed = {D} ÷ {xt}\nspeed = {xA} m/s" + _CHK,
                "b": "Change km to m first: 1 km is 1000 m.\ndistance = {dd} × 1000\ndistance = {xD} m\nspeed = distance ÷ time\nspeed = {xD} ÷ {xt}\nspeed = {xA} m/s" + _CHK,
                "c": "Change ms to s first: 1 ms is 0.001 s, so divide by 1000.\ntime = {tt} ÷ 1000\ntime = {xT} s\nspeed = distance ÷ time\nspeed = {xd} ÷ {xT}\nspeed = {xA} m/s" + _CHK},
     lambda v: {"xt": "%.1f" % v["T"], "xT": wn(v["T"]), "xD": wn(v["D"]), "xd": num(v["dd"])})

v = []
for d, ti in [(51, 0.30), (66, 0.40), (85, 0.50), (70, 0.40), (48, 0.30), (99, 0.60)]:
    v.append({"band": 0, "D": d, "TI": ti, "TT": ti, "N": 1, "answer": r6(2 * d / ti),
              "q": "A student stands %d m from a tall wall and claps. She claps again each time she hears the echo of the clap before, so the time between claps is the time for the sound to reach the wall and come back. The time between one clap and the next is %s s. Calculate the speed of sound." % (d, "%.2f" % ti)})
for d, n, tt in [(51, 20, 6.0), (66, 20, 8.0), (85, 10, 5.0), (70, 20, 8.0), (48, 20, 6.0), (99, 10, 6.0)]:
    v.append({"band": 1, "D": d, "TI": r6(tt / n), "TT": tt, "N": n, "answer": r6(2 * d * n / tt),
              "q": "A student stands %d m from a tall wall and claps. She claps again each time she hears the echo of the clap before, so the time between claps is the time for the sound to reach the wall and come back. She times %d intervals between claps: %s s. Calculate the speed of sound." % (d, n, "%.1f" % tt)})
for d, a, b, c in [(52, 6.2, 6.0, 6.1), (61, 7.3, 7.1, 7.2), (75, 8.9, 8.7, 8.8), (81, 9.6, 9.4, 9.5), (50, 6.0, 5.8, 5.9)]:   # close repeats, no anomaly to leave out
    tt = r6((a + b + c) / 3)
    v.append({"band": 2, "D": d, "TI": r6(tt / 20), "TT": tt, "N": 20, "answer": r6(2 * d * 20 / tt), "ra": "%.1f" % a, "rb": "%.1f" % b, "rc": "%.1f" % c, "rs": "%.1f" % (a + b + c),
              "q": "A student stands %d m from a tall wall and claps. She claps again each time she hears the echo of the clap before, so the time between claps is the time for the sound to reach the wall and come back. She times 20 intervals between claps three times: %s s, %s s and %s s. Calculate the speed of sound." % (d, "%.1f" % a, "%.1f" % b, "%.1f" % c)})
numeric("S73-11", "P3.25", 2, "{q}", "m/s", v,
        "Between claps, the sound goes to the wall and back: 2 × the distance. Find the time for one interval (total time ÷ number of intervals, using the mean of any repeats), then speed = 2 × distance ÷ time for one interval.",
        ["speed of sound", "echo", "mean"], wrong_from=["D/TI", "2*D/TT", "D/TT", "D*N/TT", "TI/(2*D)", "2*D*TI"])
split("S73-11", lambda v: v["band"], notes=("time between claps given", "time for several intervals", "mean of repeats first"), levels=(2, 2, 3))
_ECHO = "distance = 2 × {D}\ndistance = {x2D} m\nspeed = distance ÷ time\nspeed = {x2D} ÷ {xTI}\nspeed = {xA} m/s"
work("S73-11", {"a": "Between claps, the sound goes to the wall and back, so it travels 2 × the distance to the wall.\n" + _ECHO,
                "b": "Between claps, the sound goes to the wall and back: 2 × the distance. First find the time for one interval.\n"
                     "time for one interval = {xTT} ÷ {N}\ntime for one interval = {xTI} s\n" + _ECHO,
                "c": "Between claps, the sound goes to the wall and back: 2 × the distance. First find the mean of the repeats, then the time for one interval.\n"
                     "mean = ({ra} + {rb} + {rc}) ÷ 3\nmean = {rs} ÷ 3\nmean = {xTT} s\ntime for one interval = {xTT} ÷ {N}\ntime for one interval = {xTI} s\n" + _ECHO},
     lambda v: {"x2D": wn(2 * v["D"]), "xTI": "%.2f" % v["TI"] if v["band"] == 0 else wn(v["TI"]), "xTT": "%.1f" % v["TT"]})

mcq("S73-12", "P3.25", 2, "Two students measure the speed of sound. One bangs two blocks together. The other, some distance away, uses a stopwatch, started on seeing the blocks hit and stopped on hearing the bang. Why should they stand at least 100 m apart, not 10 m apart?",
    [o("So the time taken is long enough to measure", True),
     o("So the sound has room to reach its full speed", why="Sound travels at a steady speed through still air from the moment it is made. The problem with 10 m is that 0.03 s is far too short to time by hand."),
     o("So the light has time to reach the person timing", why="Light crosses 10 m or 100 m almost instantly. The problem is the sound's time: over 10 m it is only about 0.03 s, shorter than human reaction time."),
     o("So the echo of the bang is not heard by mistake", why="Standing further apart doesn't stop echoes. The problem with 10 m is the time: about 0.03 s, far shorter than human reaction time.")],
    "Over 10 m, sound takes only about 0.03 s, much shorter than a person's reaction time (about 0.2 s). A larger distance gives a longer time, so the reaction-time error is a smaller part of it.",
    ["speed of sound", "reaction time", "accuracy"])

multi("S73-13", "P3.25", 2, "Two students measure the speed of sound by timing a bang across a playing field with a stopwatch. Which of these are good practice for an accurate result? Choose all that apply.",
      [o("Repeat the timing several times and work out a mean", True),
       o("Stand further apart, for example 300 m apart", True),
       o("Measure the distance between them with a trundle wheel", True),
       o("Use a stopwatch reading to 0.01 s to remove reaction time", why="A finer stopwatch reading doesn't make the person any quicker: reaction time is still about 0.2 s. A longer distance and a mean of repeats make it matter less."),
       o("Choose a windy day so that the sound carries further", why="Wind blowing along the field speeds the sound up or slows it down, so the result isn't the speed in still air. Choose a calm day."),
       o("Start the stopwatch when the bang is heard, not seen", why="The person timing hears the bang only when it has arrived, so the timing would miss the whole journey. Start on seeing the blocks hit.")],
      "Use a large distance measured with a trundle wheel or long tape measure, start timing on seeing the bang made, choose a calm day, and repeat to find a mean. A longer time makes reaction-time errors a smaller part of the reading.",
      ["speed of sound", "accuracy", "mean", "reaction time"], not_with=["S73-12", "S73-14", "S73-18", "S73-19", "S73-23"])

typed("S73-14", "P3.25", 1, "Two students stand about 200 m apart on a playing field to measure the speed of sound. Name a suitable instrument for measuring the distance between them.", "A few words",
      ["trundle wheel", "a trundle wheel", "trundle wheels", "tape measure", "a tape measure", "measuring tape", "a long tape measure", "long tape measure",
       "100 m tape measure", "a 100 m tape measure", "30 m tape measure", "a 30 m tape measure", "surveyor's tape", "surveyors tape", "measuring wheel", "a measuring wheel",
       "laser rangefinder", "a laser rangefinder", "laser range finder", "laser distance meter", "laser measure", "a laser distance measurer", "click wheel",
       "rangefinder", "a rangefinder", "range finder", "a range finder",
       "trundle wheel or tape measure", "metre tape", "long measuring tape", "trundle wheel not a ruler", "a trundle wheel, not a ruler", "tape measure not a ruler",
       "long tape measure not a ruler", "a long tape measure, not a ruler", "trundle wheel not a metre ruler", "long tape", "a long tape", "100 m tape", "a 100 m tape", "100m tape", "50 m tape", "a 50 m tape", "50m tape", "30 m tape", "a 30 m tape"],
      ["ruler", "metre rule", "metre ruler", "a ruler", "30 cm ruler", "stopwatch", "timer", "stop clock", "oscilloscope", "microphone", "speedometer", "metre stick", "tape", "sticky tape",
       "laser", "a laser"],
      ["Trundle wheel", "a trundle wheel", "trundel wheel", "trundle weel", "a long tape measure", "tape measure", "measuring tape", "a 100 m tape measure",
       "measuring wheel", "laser rangefinder", "a laser distance meter", "surveyors tape", "a trundle wheel (click wheel)", "use a trundle wheel",
       "trundle wheel or a long tape measure", "100 m tape", "a 50 m tape", "long tape", "a 30 m tape", "100m tape", "a long tape measure, not a ruler",
       "rangefinder", "a range finder", "laser range finder", "a laser distance meter"],
      ["ruler", "metre ruler", "a 30 cm ruler", "stopwatch", "timer", "oscilloscope", "microphone", "metre stick", "a ruler, many times", "light gate", "sticky tape",
       "laser", "a laser"],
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
          "tape": "Say which: a tape measure (or a trundle wheel).",
          "sticky tape": "Sticky tape doesn't measure anything. Use a long tape measure or a trundle wheel.",
          "laser": "Which instrument? Say a laser rangefinder, or use a trundle wheel or long tape measure.",
          "a laser": "Which instrument? Say a laser rangefinder, or use a trundle wheel or long tape measure."},
      accept_if=[["trundle"], ["tape", "measure"], ["measuring", "tape"], ["measuring", "wheel"], ["laser", "measure"], ["laser", "meter"], ["laser", "rangefinder"],
                 ["laser", "distance"], ["laser", "measuring"], ["rangefinder"], ["range", "finder"], ["surveyor"], ["surveyors"], ["m", "tape"], ["long", "tape"]],
      reject_words=["ruler", "rule", "stick", "stopwatch", "timer", "clock", "not", "sticky"])

mcq("S73-15", "P3.25", 2, "Students measure the speed of sound across a playing field on several different days. Which of these could change the speed of sound they find from one day to another?",
    [o("The temperature of the air", True),
     o("The loudness of the bang", why="A louder bang has a bigger amplitude, but it travels at the same speed. All sounds travel at the same speed through the same air."),
     o("The pitch of the bang", why="Sounds of every frequency travel at the same speed through the same air, so a higher or lower bang arrives at the same time."),
     o("The distance between them", why="A bigger distance gives a longer time, but distance ÷ time comes out the same: the speed doesn't depend on how far apart they stand.")],
    "The speed of sound depends on the air it travels through: its temperature, and also the wind. It does not depend on how loud the sound is, its frequency or the distance it travels. Keep conditions the same, or take all readings at the same time.",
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
    v.append({"D": d, "r": ", ".join("%.2f s" % x for x in rs), "M5": m5, "M4": m4, "answer": r6(d / m4),
              "xbad": "%.2f" % [x for x in rs if x not in good][0], "g1": "%.2f" % good[0], "g2": "%.2f" % good[1], "g3": "%.2f" % good[2], "g4": "%.2f" % good[3],
              "xS": "%.2f" % sum(good), "xM": "%.2f" % m4})
numeric("S73-17", "P3.25", 3, "Two students stand {D} m apart. One bangs two blocks together; the other times from seeing the blocks hit to hearing the bang. Her five readings are {r}. Calculate the speed of sound, using a suitable mean time.", "m/s", v,
        "One reading is far from the others: it is anomalous, so leave it out. Take the mean of the other four, then speed = distance ÷ mean time.",
        ["anomalous result", "mean", "speed of sound"], wrong_from=["D/M5", "M4/D", "2*D/M4", "D/(2*M4)", "D*M4"])
work("S73-17", "One reading, {xbad} s, is far from the others: it is anomalous, so leave it out and take the mean of the other four.\n"
     "mean = ({g1} + {g2} + {g3} + {g4}) ÷ 4\nmean = {xS} ÷ 4\nmean = {xM} s\nspeed = distance ÷ time\nspeed = {D} ÷ {xM}\nspeed = {xA} m/s")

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
                                         o("Oscilloscope", why="An oscilloscope displays a signal against time; it can't measure the distance across a field. Use a trundle wheel."),
                                         o("Light gate", why="A light gate times an object passing through its beam; it can't measure the distance across a field. Use a trundle wheel.")]),
      ("Time for the sound to travel", [o("Stopwatch", True), o("Trundle wheel", why="A trundle wheel measures distance. Time the sound with a stopwatch."),
                                        o("Metre ruler", why="A ruler measures distance. Time the sound with a stopwatch."),
                                        o("Oscilloscope", why="An oscilloscope needs a microphone wired to it, and the students are hundreds of metres apart. Time the sound with a stopwatch, started on seeing the bang made."),
                                        o("Light gate", why="A light gate times an object breaking its beam. Sound can't break a light beam, and the students are hundreds of metres apart. Use a stopwatch.")])],
     "Distance with a trundle wheel (or long tape measure); time with a stopwatch, started on seeing the bang made and stopped on hearing it. Then speed = distance ÷ time.",
     ["trundle wheel", "stopwatch", "speed of sound"], not_with=["S73-14"])

mcq("S73-20", "P3.25", 2, "A student improves her speed of sound experiment. She puts two microphones a measured distance apart, in line with a loudspeaker. A timer starts when a click reaches the first microphone and stops when it reaches the second. Why is this better than timing by hand with a stopwatch?",
    [o("The timer starts and stops with no human reaction time.", True),
     o("The timer reads to 0.001 s, so reaction time no longer matters.", why="A finer reading doesn't remove reaction time on its own. Here the microphones start and stop the timer, so no person has to react."),
     o("The microphones can be much further apart than two people.", why="The microphones are usually only a few metres apart. Because the timer has no reaction time, even a short distance can be timed."),
     o("The timer shows the speed of sound without any calculation.", why="The timer measures only the time. The speed still has to be worked out: distance ÷ time.")],
    "Timing by hand adds reaction time at the start and the stop. An electronic timer started and stopped by microphones removes this, so even short distances can be timed accurately.",
    ["speed of sound", "reaction time", "accuracy"])

spot("S73-21", "P3.25", 2, "A student stands 51 m from a wall and claps in time with the echoes. 20 intervals between claps take 6.0 s. She works out the speed of sound.",
     ["Time for one interval = 6.0 ÷ 20", "= 0.30 s", "Distance travelled = 51 m", "Speed = distance ÷ time", "= 51 ÷ 0.30", "= 170 m/s"], 2,
     [o("Distance travelled = 2 × 51 m", True),
      o("Distance travelled = 51 ÷ 2 m", why="In one interval the sound goes to the wall and back, so it travels twice 51 m, not half."),
      o("Distance travelled = 20 × 51 m", why="20 is the number of intervals; the time line already used it. In one interval the sound goes to the wall and back: 2 × 51 m."),
      o("Distance travelled = 51 ÷ 20 m", why="20 is the number of intervals, already used to find the time for one. In one interval the sound goes there and back: 2 × 51 m.")],
     "In one interval the sound travels to the wall and back.\nDistance = 2 × 51\nDistance = 102 m\nSpeed = distance ÷ time\nSpeed = 102 ÷ 0.30\nSpeed = 340 m/s\nExaminers report students forgetting to double the distance.",
     ["echo", "speed of sound"], carried=[4, 5], not_with=["S73-11"])

spot("S73-22", "P3.25", 2, "Two students stand 0.68 km apart. A bang takes 2.0 s to travel between them. One works out the speed of sound.",
     ["Distance = 0.68 km", "= 68 m", "Speed = distance ÷ time", "= 68 ÷ 2.0", "= 34 m/s"], 1,
     [o("= 680 m", True),
      o("= 6800 m", why="1 km is 1000 m, so 0.68 km is 680 m (0.68 × 1000), not 6800 m."),
      o("= 6.8 m", why="That divides by 10. 1 km is 1000 m, so multiply: 0.68 × 1000 = 680 m."),
      o("= 0.00068 m", why="That divides by 1000. A kilometre is bigger than a metre, so multiply: 0.68 × 1000 = 680 m.")],
     "Change km to m first.\nDistance = 0.68 × 1000\nDistance = 680 m\nSpeed = distance ÷ time\nSpeed = 680 ÷ 2.0\nSpeed = 340 m/s\n34 m/s should look wrong: sound in air travels at about 340 m/s.",
     ["speed of sound", "units"], carried=[3, 4], not_with=["S73-10"])

typed("S73-23", "P3.25", 1, "A student times a bang over the same distance five times. What should she work out from her five times before she calculates the speed of sound?", "One word or a short phrase",
      ["mean", "the mean", "average", "an average", "mean time", "the mean time", "average time", "the average time", "a mean", "mean of the times",
       "the mean of the five times", "average of the times", "mean value", "the mean leaving out any anomalous results", "mean without anomalies",
       "mean excluding anomalies", "an average time", "mean average", "the mean average", "the mean, not the median", "mean not median",
       "the mean, not the total", "mean not the total"],
      ["total", "sum", "range", "median", "mode", "total time", "difference", "speed", "the sum of the times", "mean speed", "average speed", "the average speed",
       "the mean speed", "the mean speed of the five", "average speed of the five", "mean of the speeds", "average of the speeds",
       "the mean of the five speeds", "mean speed of the five runs"],
      ["Mean", "the mean", "average", "the mean time", "an average of the times", "mean of the five times", "avarage", "the average time",
       "mean, leaving out any anomalous results", "the mean, ignoring anomalies", "mean average", "add them up and divide by 5",
       "add the times together and divide by five", "the total divided by 5", "the mean, not the median", "sum of the times divided by 5",
       "mean time, then speed", "the mean of the times to work out the speed"],
      ["total", "the total time", "sum", "range", "median", "mode", "the largest time", "the smallest time", "speed", "difference", "the average speed", "mean speed",
       "the mean speed of the five", "the mean of the speeds"],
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
          "the sum of the times": "The sum of five times is five journeys. Divide by 5 to get the mean.",
          "mean speed": "Work out the mean of the five times first, then speed = distance ÷ mean time.",
          "the mean speed": "Work out the mean of the five times first, then speed = distance ÷ mean time.",
          "average speed": "Work out the mean of the five times first, then speed = distance ÷ mean time.",
          "the average speed": "Work out the mean of the five times first, then speed = distance ÷ mean time.",
          "the mean speed of the five": "Work out the mean of the five times first, then speed = distance ÷ mean time.", "average speed of the five": "Work out the mean of the five times first, then speed = distance ÷ mean time.", "mean of the speeds": "Work out the mean of the five times first, then speed = distance ÷ mean time.",
          "average of the speeds": "Work out the mean of the five times first, then speed = distance ÷ mean time.", "the mean of the five speeds": "Work out the mean of the five times first, then speed = distance ÷ mean time.", "mean speed of the five runs": "Work out the mean of the five times first, then speed = distance ÷ mean time."},
      accept_if=[["mean"], ["average"], ["add", "divide"], ["total", "divide"], ["sum", "divide"], ["total", "divided"], ["sum", "divided"]],
      reject_words=["not", "median", "mode", "range"],
      not_with=["S73-13", "S73-17"])

# ---------------- S73 Spot the error practice set ----------------
spot("S73-61", "P3.25", 2, "Two students stand 400 m apart. A bang takes 1.20 s to travel between them. One works out the speed of sound.",
     ["Distance = 400 m", "Time = 1.20 s", "Speed = distance ÷ time", "= 1.20 ÷ 400", "= 0.003 m/s"], 3,
     [o("= 400 ÷ 1.20", True),
      o("= 400 × 1.20", why="Speed = distance ÷ time, not distance × time."),
      o("= 2 × 400 ÷ 1.20", why="The bang travels once from one student to the other, so the distance isn't doubled. Only an echo goes there and back."),
      o("= 2 × 400 × 1.20", why="The distance isn't doubled (only an echo goes there and back), and speed = distance ÷ time, not distance × time.")],
     "Speed = distance ÷ time\n= 400 ÷ 1.20\n= 333 m/s\n0.003 m/s should look wrong: sound in air travels at about 330–340 m/s.",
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
     ["The frequency starts at 30 000 Hz and is turned down slowly.", "At first she hears nothing at all.",
      "She starts to hear the note at about 2000 Hz.", "This is the top of the range of human hearing."], 2,
     [o("She starts to hear the note at about 20 000 Hz.", True),
      o("She starts to hear the note at about 200 Hz.", why="200 Hz is a low hum, far inside the range. Coming down from 30 000 Hz, she first hears the note at the top of the range: about 20 000 Hz."),
      o("She starts to hear the note at about 200 000 Hz.", why="The frequency started at 30 000 Hz, so it never reaches 200 000 Hz. The top of the range is about 20 000 Hz."),
      o("She starts to hear the note at about 20 Hz.", why="20 Hz is the bottom of the range. Coming down from 30 000 Hz, she first hears the note at the top: about 20 000 Hz.")],
     "The range of human hearing is 20 Hz to 20 000 Hz. Turning the frequency down from 30 000 Hz, a teenager with healthy hearing first hears the note at about 20 000 Hz.",
     ["range of hearing", "frequency"], practice=True, not_with=["S73-09"])
spot("S73-64", "P3.25", 3, "A student explains an anomalous reading from his speed of sound experiment.",
     ["The stopwatch was started late on one run.", "So the time recorded is longer than the true time.",
      "So the speed worked out from it is too low.", "This reading should be left out of the mean."], 1,
     [o("So the time recorded is shorter than the true time.", True),
      o("So the time recorded is shorter, as the sound travelled faster.", why="Shorter is right, but the sound's speed doesn't change: the stopwatch missed the start of the journey."),
      o("So the time recorded is longer by one reaction time.", why="A late start means the stopwatch runs for less time, not more: it misses the first part of the journey, so the time is too short."),
      o("So the sound travelled more slowly on that run.", why="The sound's speed doesn't change from run to run. The error is in the timing: starting late cuts time off the reading.")],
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

work("S74-05", "Amplitude is measured from the middle line (where the trace sits with no sound) to the top of a wave. Top to bottom is twice the amplitude. Here the top of a wave is {A} squares above the middle line.\n"
     "amplitude = {A} × {g}\namplitude = {xA} mV")

# ---------------- P3.27 practical: frequency from an oscilloscope trace ----------------
mcq("S74-06", "P3.27", 1, "On an oscilloscope trace of a sound, one complete wave spans 4 squares across the screen, which is 10 squares wide. The time base is 2 ms per square. What does 4 × 2 ms = 8 ms give?",
    [o("The time period of the wave", True),
     o("The time for half of one wave", why="4 squares cover one complete wave, crest to the next crest, so 8 ms is the time for a whole wave: the time period."),
     o("The time shown across the whole screen", why="The screen is 10 squares across, so it shows 10 × 2 ms = 20 ms. 4 squares cover one complete wave, so 8 ms is the time period."),
     o("The time the sound takes to arrive", why="The trace doesn't show when the sound reached the microphone. 4 squares cover one complete wave, so 8 ms is the time period.")],
    "Squares for one complete wave × time base gives the time period, T, the time for one complete wave.\nThen use f = 1 ÷ T, with T in seconds.\nT = 8 ÷ 1000\nT = 0.008 s\nf = 1 ÷ 0.008\nf = 125 Hz",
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
        "The time period, T, is squares for one complete wave × time base. Change ms or µs to seconds, then f = 1 ÷ T. Reading across several waves and dividing by the number of waves is more accurate.",
        ["time period", "time base", "frequency"],
        wrong_from=["1/(N*tb)", "N*tb*S", "1/(NT*tb*S)", "1/(10*tb*S)", "1/(tb*S)", "1/(N*tb*0.001)", "N*tb", "2/(N*tb*S)", "1/(2*N*tb*S)"])
split("S74-10", lambda v: v["band"], notes=("one wave, ms", "several waves, ms", "time base in µs"), levels=(1, 2, 3))
_MS = "T = {xTms} ÷ 1000\nT = {xT} s\nf = 1 ÷ T\nf = 1 ÷ {xTb}\nf = {xA} Hz"
work("S74-10", {"a": "The time period is squares for one complete wave × time base. Change ms to s (÷ 1000) before using f = 1 ÷ T.\n"
                     "T = {N} × {tb} ms\nT = {xTms} ms\n" + _MS,
                "b": "Measuring across several waves and dividing by the number of waves is more accurate. Then time period = squares for one wave × time base; change ms to s (÷ 1000).\n"
                     "squares for one wave = {NT} ÷ {K}\nsquares for one wave = {xN}\nT = {xN} × {tb} ms\nT = {xTms} ms\n" + _MS,
                "c": "The time period is squares for one complete wave × time base. Change µs to s (÷ 1 000 000) before using f = 1 ÷ T.\n"
                     "T = {N} × {tb} µs\nT = {xTms} µs\nT = {xTms} ÷ 1 000 000\nT = {xT} s\nf = 1 ÷ T\nf = 1 ÷ {xTb}\nf = {xA} Hz"},
     lambda v: {"xN": wn(v["N"]), "xTms": wn(v["N"] * v["tb"]), "xT": wn(v["N"] * v["tb"] * v["S"]), "xTb": wb(v["N"] * v["tb"] * v["S"])})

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
        graph=screen([dict(pts=pts)]), tol={"abs_from_tmax": 1}, not_with=["S74-05", "S74-10", "S74-12"])
work("S74-11", "Count the squares across for one complete wave (crest to next crest, or across several waves and divide): here {P} squares. Multiply by the time base to get the period, and change ms to s (÷ 1000).\n"
     "T = {P} × {tb} ms\nT = {xTms} ms\nT = {xTms} ÷ 1000\nT = {xT} s\nf = 1 ÷ T\nf = 1 ÷ {xTb}\nf = {xA} Hz",
     lambda v: {"xTms": wn(v["P"] * v["tb"]), "xT": wn(v["P"] * v["tb"] / 1000), "xTb": wb(v["P"] * v["tb"] / 1000)})

v = []
for n, tb in [(4, 0.5), (5, 2), (2.5, 2), (4, 5), (5, 0.2), (2, 2.5)]:
    v.append({"N": n, "tb": tb, "ns": num(n), "tbs": num(tb), "answer": r6(n * tb * 0.001)})
numeric("S74-12", "P3.27", 2, "On an oscilloscope trace of a sound, one complete wave spans {ns} squares across the screen. The time base is {tbs} ms per square. What is the time period of the sound, in seconds?", "s", v,
        "Time period = squares for one complete wave × time base, in ms. Then change to seconds: 1 ms is 0.001 s, so divide by 1000.",
        ["time period", "time base", "millisecond"], wrong_from=["N*tb", "N*tb/100", "N*tb/10000", "1000/(N*tb)", "tb/1000", "10*tb/1000", "N/tb/1000"],
        not_with=["S74-10", "S74-06"])
work("S74-12", "The time period is squares for one complete wave × time base. Then change ms to s: 1 ms is 0.001 s, so divide by 1000.\n"
     "T = {ns} × {tbs} ms\nT = {xTms} ms\nT = {xTms} ÷ 1000\nT = {xA} s", lambda v: {"xTms": wn(v["N"] * v["tb"])})

mcq("S74-13", "P3.27", 1, "A student has a steady trace of a sound on an oscilloscope. How does she find the time period of the sound from the trace?",
    [o("Count the squares across one complete wave and multiply by the time base", True),
     o("Count the squares across one complete wave and divide by the time base", why="The time base is the time per square, so the time for one wave is squares × time per square, not squares ÷ time base."),
     o("Count the squares across the whole screen and multiply by the time base", why="That gives the time for the whole screen, which may hold several waves. The period is the time for one complete wave."),
     o("Count the squares across the whole screen and divide by the time base", why="Use one complete wave, not the whole screen, and multiply: squares × time per square.")],
    "The time period is the number of squares for one complete wave × time base (time per square). Measuring across several waves and dividing by the number of waves is more accurate. Then f = 1 ÷ T.",
    ["time period", "time base", "oscilloscope"], not_with=["S74-06"])

multi("S74-14", "P3.27", 2, "A student uses an oscilloscope to find the frequency of the note from a tuning fork. Which of these are part of a good method? Choose all that apply.",
      [o("Connect a microphone to the oscilloscope and hold it near the tuning fork", True),
       o("Adjust the time base until a few whole waves are on the screen", True),
       o("Measure across several complete waves and divide by the number of waves", True),
       o("Read the frequency from the dial of a signal generator", why="A signal generator makes a signal at a frequency you set; it can't measure the tuning fork's note. Pick the note up with a microphone and read the trace."),
       o("Measure the height of a wave to find the time period", why="Height (up the screen) gives the amplitude. The time period is read across the screen."),
       o("Strike the fork harder so that more waves fit on the screen", why="Striking harder makes a louder sound: taller waves, not more of them. The fork's frequency, and so the number of waves, stays the same.")],
      "Microphone into the oscilloscope; adjust the time base for a few clear waves; count squares across several complete waves, divide by the number of waves, multiply by the time base to get T; then f = 1 ÷ T.",
      ["microphone", "time base", "time period", "frequency"], not_with=["S74-04", "S74-13"])

spot("S74-15", "P3.27", 2, "On an oscilloscope trace of a sound, one complete wave spans 5 squares. The time base is 0.2 ms per square. A student works out the frequency.",
     ["Squares for one wave = 5", "T = 5 × 0.2 ms", "= 1.0 ms", "= 0.01 s", "f = 1 ÷ T", "f = 1 ÷ 0.01", "= 100 Hz"], 3,
     [o("= 0.001 s", True),
      o("= 0.1 s", why="1 ms is 0.001 s, so 1.0 ms is 0.001 s, not 0.1 s."),
      o("= 1000 s", why="A millisecond is a thousandth of a second, so divide by 1000: 1.0 ms = 0.001 s."),
      o("= 0.0001 s", why="That divides by 10 000. 1 ms is 0.001 s, so 1.0 ms is 0.001 s.")],
     "1 ms is 0.001 s.\nT = 1.0 ÷ 1000\nT = 0.001 s\nf = 1 ÷ T\nf = 1 ÷ 0.001\nf = 1000 Hz\nExaminers report the milli prefix as a common lost mark.",
     ["time period", "millisecond", "frequency"], carried=[5, 6], not_with=["S74-10", "S74-12"])

spot("S74-16", "P3.27", 2, "An oscilloscope screen is 10 squares across. The trace shows exactly 2 complete waves across the screen. The time base is 0.5 ms per square. A student works out the frequency.",
     ["Squares for one complete wave = 10", "T = 10 × 0.5 ms", "= 5 ms", "= 0.005 s", "f = 1 ÷ T", "f = 1 ÷ 0.005", "= 200 Hz"], 0,
     [o("Squares for one complete wave = 5", True),
      o("Squares for one complete wave = 2", why="2 is the number of waves, not squares. 2 waves across 10 squares means each wave spans 10 ÷ 2 = 5 squares."),
      o("Squares for one complete wave = 20", why="That multiplies instead of dividing. 2 waves share 10 squares, so each spans 5."),
      o("Squares for one complete wave = 2.5", why="That would be 4 waves. 2 waves across 10 squares means 10 ÷ 2 = 5 squares each.")],
     "The whole screen holds 2 waves, so one wave spans 5 squares.\nT = 5 × 0.5 ms\nT = 2.5 ms\nT = 0.0025 s\nf = 1 ÷ T\nf = 1 ÷ 0.0025\nf = 400 Hz\nExaminers report students using the whole screen width instead of one wave.",
     ["time period", "time base", "frequency"], carried=[1, 2, 3, 5, 6])

v = []
for F, tb in [(500, 0.5), (250, 1), (1000, 0.2), (2000, 0.1), (200, 2), (400, 0.5)]:
    v.append({"F": F, "tb": tb, "Fs": num(F), "tbs": num(tb), "answer": r6(1000 / (F * tb))})
numeric("S74-17", "P3.27", 3, "A tuning fork gives a note of {Fs} Hz. A microphone picks it up and an oscilloscope displays the trace, with the time base at {tbs} ms per square. How many squares across the screen does one complete wave span?", "squares", v,
        "f = 1 ÷ T gives the period in seconds; change it to ms (× 1000).\nSquares for one wave = period ÷ time base.\nFor 500 Hz the period is 0.002 s, which is 2 ms, and 2 ms ÷ 0.5 ms per square gives 4 squares.",
        ["time period", "time base", "frequency"], wrong_from=["F*tb/1000", "1/(F*tb)", "F*tb", "1000*tb/F", "10/(F*tb)", "2000/(F*tb)"])
work("S74-17", "f = 1 ÷ T gives the period in seconds; change it to ms (× 1000). Then the number of squares for one wave is the period ÷ the time base.\n"
     "f = 1 ÷ T\n{Fs} = 1 ÷ T\nT = 1 ÷ {Fs}\nT = {xT} s\nT = {xT} × 1000\nT = {xTms} ms\nsquares for one wave = {xTms} ÷ {tbs}\nsquares for one wave = {xA}",
     lambda v: {"xT": wn(1 / v["F"]), "xTms": wn(1000 / v["F"])})

v = []
for F, tb in [(500, 1), (1000, 0.5), (250, 2), (400, 0.5), (2000, 0.2), (200, 5)]:
    v.append({"F": F, "tb": tb, "Fs": num(F), "tbs": num(tb), "answer": r6(F * 10 * tb / 1000)})
numeric("S74-18", "P3.27", 3, "A steady note of {Fs} Hz is displayed on an oscilloscope screen that is 10 squares across. The time base is {tbs} ms per square. How many complete waves are shown across the screen?", "waves", v,
        "The whole screen shows 10 × time base of time. Each wave lasts T, from f = 1 ÷ T.\nWaves on screen = screen time ÷ T.\nFor 500 Hz at 1 ms per square: 10 ms ÷ 2 ms = 5 waves.",
        ["time period", "time base", "frequency"], wrong_from=["F*tb/1000", "F*tb", "1000/(F*tb)", "10000/(F*tb)", "F*10*tb", "F*tb/100"],
        not_with=["S74-17"])
work("S74-18", "The whole screen shows 10 × time base of time. Each wave lasts T, from f = 1 ÷ T. Waves on screen = screen time ÷ T.\n"
     "screen time = 10 × {tbs} ms\nscreen time = {xS} ms\nf = 1 ÷ T\n{Fs} = 1 ÷ T\nT = 1 ÷ {Fs}\nT = {xT} s\nT = {xT} × 1000\nT = {xTms} ms\n"
     "waves on screen = {xS} ÷ {xTms}\nwaves on screen = {xA}",
     lambda v: {"xS": wn(10 * v["tb"]), "xT": wn(1 / v["F"]), "xTms": wn(1000 / v["F"])})

rows = []
WV = {1: "One complete wave spans {n} squares across the screen", 2: "Two complete waves fill the screen, which is 10 squares across"}
for k, n, tb, tu in [(1, 4, 10, "µs"), (2, 5, 4, "ms"), (2, 5, 20, "µs"), (1, 2.5, 10, "µs"), (2, 5, 2.5, "ms"), (2, 5, 25, "µs")]:
    T = n * tb * MS[tu]
    f = r6(1 / T)
    fs = num(f)
    if k == 1:   # slip: µs taken as ms
        wf = r6(1 / (n * tb * 0.001))
        wnote = "1 µs = 0.000 001 s, not 0.001 s. So T = %s × %s µs = %s s, and f = 1 ÷ %s = %s Hz." % (num(n), num(tb), dec(T), dec(T), fs)
    else:        # slip: the whole screen taken as one wave
        wf = r6(1 / (10 * tb * MS[tu]))
        wnote = "Two waves fill the 10 squares, so one wave spans 5 squares, not 10. T = 5 × %s %s = %s s, so f = 1 ÷ %s = %s Hz." % (num(tb), tu, dec(T), dec(T), fs)
    rows.append({"wv": WV[k].format(n=num(n)), "tbs": num(tb), "tu": tu, "note": " (1 µs = 0.000 001 s)" if tu == "µs" else "",
                 "opts": grid4(f, wf, wnote)})
tmcq("S74-19", "P3.27", 3, "A microphone picks up a sound and an oscilloscope displays it. {wv}. The time base is {tbs} {tu} per square{note}. What is the frequency, and can a healthy young person hear the sound?",
     rows, "T = squares for one complete wave × time base, in seconds (1 ms is 0.001 s, 1 µs is 0.000 001 s).\nThen f = 1 ÷ T. Compare with the range of human hearing, 20 Hz to 20 000 Hz.",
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
                                   o("The same number of waves across it", why="A higher note has a higher frequency and a shorter period, so each wave takes fewer squares and more fit across the screen.")])],
     "Higher pitch means higher frequency and a shorter time period. With the same time base, each wave spans fewer squares, so more waves fit across the screen. The height (amplitude) depends on loudness.",
     ["pitch", "frequency", "time period"], not_with=["S74-20"])

twotier("S74-22", "P3.28", 2, "Two notes are displayed on an oscilloscope with the same time base. On trace P, one complete wave spans 4 squares. On trace Q, one complete wave spans 2 squares. The waves on both traces are the same height.",
        "Which note has the higher pitch?",
        [o("Note Q", True), o("Note P", why="P's waves take more squares, so each lasts longer: P has the longer period and the lower frequency."),
         o("They have the same pitch", why="The waves are the same height, so the notes are equally loud. But Q's waves take fewer squares, so Q has the higher frequency.")],
        "Why?",
        [o("Q's waves last less time, so Q has the higher frequency.", True, sup="Note Q"),
         o("P's waves are wider, so P has the higher frequency.", why="Wider waves on the screen last longer: a longer period, so a lower frequency.", sup="Note P"),
         o("Both traces use the same time base, so the pitch is the same.", why="The time base is a setting on the oscilloscope, not a property of the notes. With the same setting, Q's waves span fewer squares, so Q has the higher frequency.", sup="They have the same pitch"),
         o("The traces are the same height, so the pitch is the same.", why="Height shows amplitude, which sets loudness. Pitch depends on frequency, read across the screen.", sup="They have the same pitch")],
        "With the same time base, Q's period is half of P's, so Q's frequency is twice P's: Q has the higher pitch. The equal heights mean the two notes are equally loud.",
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
      o("So it has a higher wave speed.", why="All sounds travel at the same speed through the same air. More vibrations each second means a higher frequency."),
      o("So it has a lower wave speed.", why="All sounds travel at the same speed through the same air, high notes and low. The link to pitch is frequency: more vibrations each second, a higher frequency.")],
     "More vibrations each second means a shorter time period and a higher frequency, and a higher frequency gives a higher pitch. Amplitude sets the loudness. Examiners report students confusing amplitude and frequency with loudness and pitch.",
     ["pitch", "frequency", "amplitude"], not_with=["S74-20", "S74-24"])

# ---------------- P3.29 loudness and amplitude ----------------
cols("S74-26", "P3.29", 1, "A drum is hit harder, so it makes a louder sound of the same pitch. How does its trace on an oscilloscope change, with the same settings? Choose one answer in each column.",
     [("Height of the waves", [o("Taller than before", True), o("Same as before", why="A louder sound has a bigger amplitude, so the waves are taller."),
                               o("Shorter than before", why="Hitting harder makes a louder sound, with a bigger amplitude: taller waves, not shorter.")]),
      ("Number of waves across the screen", [o("Same as before", True), o("More than before", why="More waves would mean a higher frequency and a higher pitch. The pitch is the same, so the number of waves is the same."),
                                             o("Fewer than before", why="Fewer waves would mean a lower frequency and a lower pitch. The pitch is the same, so the number of waves is the same.")])],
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
        [o("The amplitude gets smaller, and the time period stays the same" , True),
         o("The amplitude gets smaller, and the time period gets longer", why="A smaller amplitude is right: the sound is quieter further away. But the note is the same, so the frequency and the time period don't change."),
         o("The amplitude stays the same, and the time period gets longer", why="The note is unchanged, so the time period is the same. Further away the sound is quieter, so the amplitude is smaller."),
         o("The amplitude stays the same, and the time period stays the same", why="The time period is right: the note is unchanged. But further away the sound is quieter, so the amplitude is smaller.")],
        "Why?",
        [o("It is quieter there, but the loudspeaker still vibrates just as often.", True, sup="The amplitude gets smaller, and the time period stays the same"),
         o("The sound loses energy as it travels, so its frequency falls.", why="Frequency is set by the source and doesn't change as the sound travels. Losing energy makes the sound quieter: a smaller amplitude.", sup="The amplitude gets smaller, and the time period gets longer"),
         o("The sound has further to travel, so each wave takes longer to arrive.", why="Every wave takes the same extra time to arrive, so they are still the same time apart. The time period doesn't change; the amplitude gets smaller.", sup="The amplitude stays the same, and the time period gets longer"),
         o("The note from the loudspeaker is the same, so the trace does not change.", why="The note is the same, so the time period is unchanged. But the sound spreads out as it travels, so it is quieter further away: a smaller amplitude.", sup="The amplitude stays the same, and the time period stays the same")],
        "Further away the sound is quieter, so the amplitude is smaller. The frequency is unchanged, so the time period on the screen is the same.",
        ["amplitude", "loudness", "frequency", "time period"], not_with=["S74-26"])

cols("S74-29", "P3.29", 2, "A second sound is quieter and lower pitched than the first. Both are shown on an oscilloscope with the same settings. How does the second trace compare with the first? Choose one answer in each column.",
     [("Height of the waves", [o("Smaller", True), o("Larger", why="Quieter means a smaller amplitude, so the waves are not as tall."),
                               o("The same", why="Loudness depends on amplitude, so a quieter sound must have smaller waves.")]),
      ("Squares for one complete wave", [o("More", True), o("Fewer", why="Lower pitch means lower frequency and a longer period, so each wave spans more squares."),
                                       o("The same", why="Pitch depends on frequency. A lower pitch has a longer period, so each wave spans more squares.")])],
     "Quieter means smaller amplitude: shorter waves. Lower pitch means lower frequency and a longer period: each wave spans more squares. Examiners report students drawing the right height but the same or a shorter period.",
     ["amplitude", "loudness", "pitch", "time period"], not_with=["S74-21", "S74-26"])

spot("S74-30", "P3.29", 2, "A student compares the traces of a quiet and a loud sound from the same tuning fork.",
     ["Both sounds come from the same tuning fork, so they have the same pitch.", "So the loud sound has a higher frequency.",
      "So both traces have the same number of waves across the screen.", "The loud sound's trace has taller waves."], 1,
     [o("So both sounds have the same frequency.", True),
      o("So both traces have the same height.", why="The same fork gives the same frequency, but one sound is louder: it has a bigger amplitude, which is why its trace has taller waves."),
      o("So the loud sound has a lower frequency.", why="The pitch is the same, so the frequency is the same. Loudness depends on amplitude, not frequency."),
      o("So the loud sound has a shorter time period.", why="A shorter time period would mean a higher frequency and a higher pitch. The pitch is the same, so the frequency and time period are the same.")],
     "The same tuning fork vibrates at the same frequency however hard it is struck, so the pitch and the number of waves across the screen are the same. A louder sound has a bigger amplitude: taller waves.",
     ["loudness", "amplitude", "frequency", "pitch"], not_with=["S74-26", "S74-28"])

# ---------------- S74 Spot the error practice set ----------------
spot("S74-61", "P3.27", 2, "On an oscilloscope trace, one complete wave spans 4 squares. The time base is 5 ms per square. A student works out the frequency.",
     ["T = 4 × 5 ms", "= 20 s", "f = 1 ÷ T", "f = 1 ÷ 20", "= 0.05 Hz"], 1,
     [o("= 0.02 s", True),
      o("= 0.2 s", why="1 ms is 0.001 s, so 20 ms is 0.020 s, not 0.2 s."),
      o("= 2 s", why="20 ms is 20 thousandths of a second: 0.02 s."),
      o("= 0.002 s", why="That divides by 10 000. 20 ms ÷ 1000 = 0.02 s.")],
     "Change ms to s first.\nT = 20 ÷ 1000\nT = 0.02 s\nf = 1 ÷ T\nf = 1 ÷ 0.02\nf = 50 Hz\nA frequency of 0.05 Hz would be far below the range of hearing, which should look wrong for a sound on a trace.",
     ["time period", "millisecond", "frequency"], carried=[3, 4], practice=True)
spot("S74-62", "P3.26", 3, "A student explains how to see fewer waves on an oscilloscope screen without changing the sound.",
     ["The microphone turns the sound into a changing voltage.", "Across the screen is time; up the screen is voltage.",
      "Each square across shows a set time, chosen by the time base.", "So turn the time base up to more ms per square."], 3,
     [o("So use fewer ms per square, so each wave is wider.", True),
      o("So use fewer ms per square, so each wave is narrower.", why="Fewer ms per square is right, but each square now shows less time, so each wave spreads over more squares: wider, not narrower."),
      o("So use more ms per square, so each wave is wider.", why="More ms per square fits more time into each square, so each wave takes fewer squares and more waves crowd onto the screen."),
      o("So use more ms per square, so each wave is narrower.", why="Narrower waves are what more ms per square gives, but narrower waves means more of them on the screen, not fewer.")],
     "More ms per square shows more time across the screen, so more waves fit. To see fewer waves, use fewer ms per square: each wave then spreads over more squares. Examiners report many students getting this the wrong way round.",
     ["time base", "oscilloscope"], practice=True, not_with=["S74-04"])
spot("S74-63", "P3.29", 1, "A student describes what happens when a singer sings the same note more loudly.",
     ["The singer's vocal cords vibrate at the same frequency.", "So the pitch stays the same.", "The vocal cords vibrate with a smaller amplitude.", "So the trace on an oscilloscope has taller waves."], 2,
     [o("The vocal cords vibrate with a bigger amplitude.", True),
      o("The vocal cords vibrate with a bigger amplitude and a lower frequency.", why="A bigger amplitude is right, but line 1 says the frequency stays the same: the same note has the same frequency and pitch."),
      o("The vocal cords vibrate with a higher frequency.", why="The first line says the frequency stays the same, and the pitch does too. A louder sound needs a bigger amplitude."),
      o("The vocal cords vibrate with a higher frequency and amplitude.", why="A bigger amplitude is right, but the first line says the frequency stays the same: the same note has the same frequency and pitch.")],
     "Loudness depends on amplitude: a louder note means a bigger amplitude, so taller waves on the trace. The same note means the same frequency and pitch.",
     ["loudness", "amplitude", "pitch"], practice=True)
spot("S74-64", "P3.27", 2, "The trace of a note shows 3 complete waves across 6 squares. The time base is 1 ms per square. A student works out the frequency.",
     ["Squares for one wave = 6 × 3", "= 18", "T = 18 × 1 ms", "= 0.018 s", "f = 1 ÷ T", "f = 1 ÷ 0.018", "= 56 Hz"], 0,
     [o("Squares for one wave = 6 ÷ 3", True),
      o("Squares for one wave = 3 ÷ 6", why="That gives waves per square, not squares per wave. 3 waves share 6 squares: 6 ÷ 3 = 2."),
      o("Squares for one wave = 6 + 3", why="Adding has no meaning here. 3 waves share 6 squares, so each wave spans 6 ÷ 3 = 2."),
      o("Squares for one wave = 6 − 3", why="3 waves share 6 squares, so each wave spans 6 ÷ 3 = 2 squares.")],
     "3 waves across 6 squares means each wave spans 2 squares.\nT = 2 × 1 ms\nT = 0.002 s\nf = 1 ÷ T\nf = 1 ÷ 0.002\nf = 500 Hz\nMeasuring across several waves and dividing is the accurate way to read the period.",
     ["time period", "time base", "frequency"], carried=[1, 2, 3, 5, 6], practice=True)
