# Waves stars S22 (Wave basics: P3.2, P3.3, P3.4) and S23 (Wave equations: P3.5, P3.6, P3.7).
# Exec'd by build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split).
# Original questions; misconceptions from the private exam analysis (examiner comments). Rules: data/questions/README.md.
import math


def r6(x):
    """Round away float noise so every answer is exact."""
    return float("%.12g" % x)


def num(x):
    """A number as printed in a stem: no float noise, no trailing .0, a space in numbers of 10 000 and over."""
    s = ("%.10g" % x)
    if "e" in s:
        raise ValueError(s)
    if "." not in s and len(s.lstrip("-")) > 4:
        s = s[:-3] + " " + s[-3:]
        if len(s) > 7:
            s = s[:-7] + " " + s[-7:]
    return s


SUPS = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def sf(mant, exp, dp=1):
    """Standard form as printed on Edexcel papers: 3.0 × 10⁸."""
    return ("%." + str(dp) + "f × 10%s") % (mant, str(exp).translate(SUPS))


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
        return ("%g" % m).replace("-", "−") + " × 10" + str(e).translate(SUPS)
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


def G(pts, xm, xs, ym, ys, xl, yl):
    return dict(kind="line", xlabel=xl, ylabel=yl, xmax=xm, xstep=xs, ymax=ym, ystep=ys, lines=[dict(pts=pts)])


def sine_pts(v, mean, amp, length, xmax, n):
    """n + 1 points of mean + amp × sin(2πx / length) from x = 0 to xmax, stored in v as x0..xn, y0..yn."""
    for i in range(n + 1):
        x = xmax * i / n
        v["x%d" % i] = round(x, 6)
        v["y%d" % i] = round(mean + amp * math.sin(2 * math.pi * x / length), 4)


def sine_graph(n, xl, yl):
    return G([["{x%d}" % i, "{y%d}" % i] for i in range(n + 1)], "{xm}", "{xs}", "{ym}", "{ys}", xl, yl)


# =====================================================================
# S22 Wave basics (P3.2 transverse and longitudinal, P3.3 amplitude, wavefront, frequency, wavelength, period,
# P3.4 waves transfer energy and information, not matter)
# =====================================================================

# ---------------- P3.2 transverse and longitudinal waves ----------------
RA = "At right angles to the direction the wave travels, making crests and troughs"
PA = "Parallel to the direction the wave travels, making compressions and rarefactions"
RC = "At right angles to the direction the wave travels, making compressions and rarefactions"
PC = "Parallel to the direction the wave travels, making crests and troughs"
cols("S22-01", "P3.2", 1, "Complete the descriptions of the two types of wave. Choose one answer in each column.",
     [("In a transverse wave, the vibrations are", [
         o(RA, True),
         o(PA, why="That describes a longitudinal wave, such as sound. In a transverse wave the vibrations are at right angles to the direction of travel, making crests and troughs."),
         o(RC, why="At right angles is right, but compressions and rarefactions only form when the vibrations are along the direction of travel, in a longitudinal wave. A transverse wave has crests and troughs."),
         o(PC, why="Crests and troughs are right, but they form because the vibrations are at right angles to the direction of travel. Parallel vibrations make a longitudinal wave.")]),
      ("In a longitudinal wave, the vibrations are", [
         o(PA, True),
         o(RA, why="That describes a transverse wave, such as light. In a longitudinal wave the vibrations are parallel to the direction of travel, making compressions and rarefactions."),
         o(RC, why="Compressions and rarefactions are right, but they form because the vibrations are along the direction of travel, pushing particles together and spreading them apart. Vibrations at right angles make a transverse wave."),
         o(PC, why="Parallel is right, but vibrations along the direction of travel push particles together and spread them apart: compressions and rarefactions. Crests and troughs belong to transverse waves.")])],
     "Transverse: the vibrations are at right angles (90°) to the direction the wave travels, which is the direction of energy transfer, making crests and troughs. Longitudinal: the vibrations are parallel to it, making compressions and rarefactions. Always say what the vibrations are compared with.",
     ["transverse", "longitudinal", "vibration", "direction of travel", "compression", "rarefaction"],
     not_with=["S22-06", "S22-07", "S22-09", "S22-04", "S22-05", "S22-62"])

TRW = {
    "Light waves in glass": "Light is an electromagnetic wave, and all electromagnetic waves are transverse, whatever they travel through.",
    "Radio waves in air": "Radio waves are electromagnetic waves, and all electromagnetic waves are transverse, whatever they travel through.",
    "X-rays in a vacuum": "X-rays are electromagnetic waves, and all electromagnetic waves are transverse, even in a vacuum.",
    "X-rays in air": "X-rays are electromagnetic waves, and all electromagnetic waves are transverse, whatever they travel through.",
    "Microwaves in air": "Microwaves are electromagnetic waves, and all electromagnetic waves are transverse, whatever they travel through.",
    "Light waves": "Light is an electromagnetic wave, and all electromagnetic waves are transverse.",
    "Ripples on a pond": "The water surface moves up and down while the ripples travel across it: at right angles, so transverse.",
    "Microwaves": "Microwaves are electromagnetic waves, and all electromagnetic waves are transverse.",
    "Radio waves": "Radio waves are electromagnetic waves, and all electromagnetic waves are transverse.",
    "X-rays": "X-rays are electromagnetic waves, and all electromagnetic waves are transverse.",
    "Waves on a guitar string after it is plucked": "The string moves from side to side while the wave travels along it: at right angles, so transverse.",
    "A rope flicked up and down at one end": "The rope moves up and down while the wave travels along it: at right angles, so transverse.",
    "A slinky moved from side to side at one end": "The coils move from side to side while the wave travels along the slinky: at right angles, so transverse.",
    "Waves on the surface of the sea": "The water surface moves up and down while the waves travel across it: at right angles, so transverse.",
}
v = []
for k, a, b, c in [("Sound waves in air", "Light waves in glass", "Ripples on a pond", "A rope flicked up and down at one end"),
                   ("Sound waves in water", "Radio waves in air", "Waves on the surface of the sea", "Waves on a guitar string after it is plucked"),
                   ("Sound waves in a steel rail", "X-rays in air", "A rope flicked up and down at one end", "Ripples on a pond"),
                   ("A slinky pushed and pulled at one end", "Ripples on a pond", "Waves on a guitar string after it is plucked", "Radio waves in air"),
                   ("Sound waves from a loudspeaker", "Microwaves in air", "Waves on a guitar string after it is plucked", "Waves on the surface of the sea"),
                   ("Sound waves in air", "X-rays in a vacuum", "Waves on the surface of the sea", "A rope flicked up and down at one end")]:
    v.append({"k": k, "a": a, "b": b, "c": c, "aw": TRW[a], "bw": TRW[b], "cw": TRW[c]})
mcq("S22-02", "P3.2", 1, "Which of these is a longitudinal wave?",
    [o("{k}", True), o("{a}", why="{aw}"), o("{b}", why="{bw}"), o("{c}", why="{cw}")],
    "Sound is longitudinal, and so is a slinky pushed and pulled along its length: the vibrations are parallel to the direction the wave travels. Light and all electromagnetic waves, water waves and waves on strings and ropes are transverse.",
    ["longitudinal", "transverse", "sound"], variants=v, not_with=["S22-03", "S22-10", "S22-08"])

multi("S22-03", "P3.2", 1, "Which of these are transverse waves? Choose all that apply.",
      [o("Light waves", True), o("Ripples on a pond", True), o("Microwaves", True),
       o("Sound waves in air", why="Sound is longitudinal: the air particles vibrate back and forth along the direction the sound travels."),
       o("A slinky moved from side to side at one end", True),
       o("A slinky pushed and pulled at one end", why="Pushing and pulling makes the coils vibrate along the slinky, parallel to the direction the wave travels: longitudinal.")],
      "Light and microwaves are electromagnetic waves, and all electromagnetic waves are transverse. Water waves are transverse too. A slinky can carry either type: side to side makes a transverse wave, pushing and pulling a longitudinal one. Sound is longitudinal.",
      ["transverse", "longitudinal"], not_with=["S22-02", "S22-10", "S22-08"])

typed("S22-04", "P3.2", 1, "In a longitudinal wave, the particles are pushed closer together in some places and spread further apart in others. What is the name for a region where the particles are closer together?", "One word",
      ["compression", "compressions", "a compression", "compression region", "region of compression", "compressed region", "a compressed region"],
      ["rarefaction", "rarefactions", "crest", "crests", "peak", "peaks", "trough", "wavefront", "amplitude", "wavelength", "condensation", "contraction", "high pressure", "density", "dense region"],
      ["compression", "Compressions", "compresion", "compressoin", "a compression", "Compression.", "a compressed region", "region of compression"],
      ["rarefaction", "crest", "peak", "high pressure", "contraction"],
      "Where the particles of a longitudinal wave are pushed closer together is a compression. Where they are spread further apart is a rarefaction.",
      ["compression", "rarefaction", "longitudinal"],
      rw={"rarefaction": "A rarefaction is where the particles are spread further apart. Where they are closer together is a compression.",
          "rarefactions": "Rarefactions are where the particles are spread further apart. Where they are closer together is a compression.",
          "crest": "Crests are the high points of a transverse wave. In a longitudinal wave, a region where the particles are close together is a compression.",
          "crests": "Crests are the high points of a transverse wave. In a longitudinal wave, a region where the particles are close together is a compression.",
          "peak": "A peak is the top of a transverse wave. In a longitudinal wave, a region where the particles are close together is a compression.",
          "peaks": "Peaks are the tops of a transverse wave. In a longitudinal wave, a region where the particles are close together is a compression.",
          "trough": "A trough is the low point of a transverse wave. In a longitudinal wave, a region where the particles are close together is a compression.",
          "wavefront": "A wavefront is a line joining points in step on a wave. A region where the particles are close together is a compression.",
          "amplitude": "Amplitude is how far a point moves from its rest position. A region where the particles are close together is a compression.",
          "wavelength": "Wavelength is a distance along the wave. A region where the particles are close together is a compression.",
          "condensation": "Some older books use that name, but the name used now is compression.",
          "contraction": "Contraction means getting smaller. A region where the particles of a wave are close together is a compression.",
          "high pressure": "The pressure is higher there, but the question asks for the name: a compression.",
          "density": "The density is higher there, but the question asks for the name: a compression.",
          "dense region": "It is a denser region, but the question asks for the name: a compression."},
      accept_if=[["compression"], ["compressions"], ["compressed"]], reject_words=["rarefaction", "rarefactions", "not"],
      not_with=["S22-05", "S22-07", "S22-62"])

typed("S22-05", "P3.2", 1, "In a longitudinal wave, the particles are pushed closer together in some places and spread further apart in others. What is the name for a region where the particles are spread further apart?", "One word",
      ["rarefaction", "rarefactions", "a rarefaction", "rarefaction region", "region of rarefaction", "rarification", "rarifications", "a rarification"],
      ["compression", "compressions", "refraction", "reflection", "trough", "troughs", "expansion", "decompression", "wavefront", "amplitude", "wavelength", "low pressure", "crest", "gap", "spread out"],
      ["rarefaction", "Rarefactions", "rarefraction", "rarifaction", "rarefacton", "a rarefaction", "Rarefaction.", "rarification", "rarifications", "a rarification"],
      ["compression", "refraction", "trough", "expansion", "low pressure"],
      "Where the particles of a longitudinal wave are spread further apart is a rarefaction. Where they are pushed closer together is a compression.",
      ["rarefaction", "compression", "longitudinal"],
      rw={"compression": "A compression is where the particles are pushed closer together. Where they are spread further apart is a rarefaction.",
          "compressions": "Compressions are where the particles are pushed closer together. Where they are spread further apart is a rarefaction.",
          "refraction": "Refraction is a wave changing direction as its speed changes. The word here is rarefaction: a region where the particles are spread out.",
          "reflection": "Reflection is a wave bouncing off a surface. A region where the particles are spread out is a rarefaction.",
          "trough": "A trough is the low point of a transverse wave. In a longitudinal wave, a region where the particles are spread out is a rarefaction.",
          "troughs": "Troughs are the low points of a transverse wave. In a longitudinal wave, a region where the particles are spread out is a rarefaction.",
          "expansion": "The particles are spread out there, but the name of the region is a rarefaction.",
          "decompression": "The particles are spread out there, but the name of the region is a rarefaction.",
          "wavefront": "A wavefront is a line joining points in step on a wave. A region where the particles are spread out is a rarefaction.",
          "amplitude": "Amplitude is how far a point moves from its rest position. A region where the particles are spread out is a rarefaction.",
          "wavelength": "Wavelength is a distance along the wave. A region where the particles are spread out is a rarefaction.",
          "low pressure": "The pressure is lower there, but the question asks for the name: a rarefaction.",
          "crest": "A crest is the high point of a transverse wave. In a longitudinal wave, a region where the particles are spread out is a rarefaction.",
          "gap": "The particles are spread out there, but the name of the region is a rarefaction.",
          "spread out": "That describes it, as the question does. The name of the region is a rarefaction."},
      accept_if=[["rarefaction"], ["rarefactions"], ["rarification"], ["rarifications"], ["rarefied"]], reject_words=["compression", "compressions", "not"],
      not_with=["S22-04", "S22-07", "S22-62"])

twotier("S22-06", "P3.2", 2, "A student holds one end of a stretched slinky. Again and again, she pushes that end towards the far end and pulls it back. A wave travels along the slinky.",
        "What type of wave is it?",
        [o("Longitudinal", True),
         o("Transverse", why="In a transverse wave the coils would move at right angles to the slinky, as when you move the end from side to side. Pushing and pulling moves them along it.")],
        "Why?",
        [o("The coils vibrate parallel to the direction of travel.", True, sup="Longitudinal"),
         o("The coils move along the slinky with the wave.", why="Each coil only vibrates back and forth about its own rest position. The wave carries energy along the slinky, not the coils.", sup="Longitudinal"),
         o("The coils vibrate at right angles to the slinky.", why="The end is pushed and pulled along the slinky, so the coils vibrate along it, not across it.", sup="Transverse"),
         o("The wave travels along the slinky in a straight line.", why="Every wave travels away from its source. What decides the type is the direction of the vibrations compared with the direction of travel.", sup="Transverse")],
        "The coils vibrate back and forth parallel to the direction the wave travels, making compressions and rarefactions: a longitudinal wave. Each coil stays in about the same place.",
        ["longitudinal", "vibration", "compression", "rarefaction"], not_with=["S22-01", "S22-02", "S22-09"])

spot("S22-07", "P3.2", 2, "A student explains the difference between transverse and longitudinal waves.",
     ["Waves are made by vibrations.", "In a transverse wave, the vibrations are parallel to the direction of travel.",
      "Light waves and water waves are transverse.", "Sound waves are longitudinal."], 1,
     [o("In a transverse wave, the vibrations are at right angles to the direction of travel, making crests and troughs.", True),
      o("In a transverse wave, the vibrations are at right angles to the direction of travel, making compressions and rarefactions.", why="At right angles is right, but compressions and rarefactions only form when the vibrations are along the direction of travel, in a longitudinal wave. A transverse wave has crests and troughs."),
      o("In a transverse wave, the vibrations are parallel to the direction of travel, making compressions and rarefactions.", why="That is a longitudinal wave, such as sound. In a transverse wave the vibrations are at right angles to the direction of travel."),
      o("In a transverse wave, the vibrations are parallel to the direction of travel, making crests and troughs.", why="Crests and troughs are right, but the vibrations are still parallel: that was the error. In a transverse wave they are at right angles to the direction of travel.")],
     "Transverse: vibrations at right angles to the direction of travel, making crests and troughs (light, water waves). Longitudinal: vibrations parallel to it, making compressions and rarefactions (sound). A common mistake is swapping the two.",
     ["transverse", "longitudinal", "vibration"], not_with=["S22-01", "S22-09", "S22-04", "S22-05", "S22-62"])

multi("S22-08", "P3.2", 2, "A student compares sound waves and light waves. Which statements are true? Choose all that apply.",
      [o("Sound waves are longitudinal.", True), o("Light waves are transverse.", True), o("Both transfer energy.", True),
       o("Sound waves can travel through a vacuum.", why="Sound needs particles to vibrate, so it can't travel through a vacuum. Light can."),
       o("Light waves need a material to travel through.", why="Light can travel through a vacuum: that is how sunlight reaches us through space."),
       o("Both carry matter from place to place.", why="No wave carries matter. Waves transfer energy and information.")],
      "Sound is longitudinal and needs a material (solid, liquid or gas) to travel through. Light is transverse and can travel through a vacuum. Both transfer energy, but neither carries matter.",
      ["longitudinal", "transverse", "energy"], not_with=["S22-02", "S22-03", "S22-10"])

typed("S22-09", "P3.2", 1, "What type of wave has vibrations parallel to the direction in which the wave travels?", "One word",
      ["longitudinal", "longitudinal wave", "longitudinal waves", "a longitudinal wave", "longitudinal type",
       "longitudinal not transverse", "longitudinal and not transverse", "longitudinal wave not transverse", "longitudinal wave not a transverse wave",
       "longitudinal not a transverse wave", "longitudinal, not transverse wave"],
      ["transverse", "transverse wave", "transverse waves", "sound", "sound wave", "sound waves", "compression wave", "compression", "mechanical", "electromagnetic",
       "parallel", "horizontal", "horizontal wave", "light", "pressure wave"],
      ["Longitudinal", "longitudinal wave", "longitudnal", "longitudanal", "longitidinal", "a longitudinal wave", "Longitudinal.",
       "longitudinal not transverse", "Longitudinal, not transverse.", "a longitudinal wave, not a transverse wave", "longditudinal"],
      ["transverse", "sound", "compression wave", "parallel", "horizontal"],
      "A longitudinal wave has vibrations parallel to the direction of travel; sound is an example. A transverse wave has vibrations at right angles to it.",
      ["longitudinal", "transverse"],
      rw={"transverse": "In a transverse wave the vibrations are at right angles to the direction of travel. Parallel vibrations make a longitudinal wave.",
          "transverse wave": "In a transverse wave the vibrations are at right angles to the direction of travel. Parallel vibrations make a longitudinal wave.",
          "transverse waves": "In transverse waves the vibrations are at right angles to the direction of travel. Parallel vibrations make longitudinal waves.",
          "sound": "Sound is an example. The question asks for the type of wave: longitudinal.",
          "sound wave": "Sound is an example. The question asks for the type of wave: longitudinal.",
          "sound waves": "Sound is an example. The question asks for the type of wave: longitudinal.",
          "compression wave": "Longitudinal waves do have compressions, but the name of the wave type is longitudinal.",
          "compression": "A compression is one part of the wave. The type of wave is longitudinal.",
          "pressure wave": "Longitudinal waves do make pressure changes, but the name of the wave type is longitudinal.",
          "mechanical": "The question asks for the type based on the direction of vibration: longitudinal.",
          "electromagnetic": "Electromagnetic waves are transverse. Vibrations parallel to the direction of travel make a longitudinal wave.",
          "parallel": "That repeats the question. Name the type of wave: longitudinal.",
          "horizontal": "The vibrations need not be horizontal; they are parallel to the direction of travel. That type is called longitudinal.",
          "horizontal wave": "The vibrations need not be horizontal; they are parallel to the direction of travel. That type is called longitudinal.",
          "light": "Light is a transverse wave. Vibrations parallel to the direction of travel make a longitudinal wave."},
      accept_if=[["longitudinal"]], reject_words=["transverse", "not"],
      not_with=["S22-01", "S22-06", "S22-07"])

cols("S22-10", "P3.2", 1, "Is each wave transverse or longitudinal? Choose one answer in each column.",
     [("Ripples on a pond", [o("Transverse", True), o("Longitudinal", why="The water surface moves up and down while the ripples travel across it: at right angles, so transverse.")]),
      ("Sound waves in air", [o("Longitudinal", True), o("Transverse", why="The air particles vibrate back and forth along the direction the sound travels, so sound is longitudinal.")]),
      ("Radio waves", [o("Transverse", True), o("Longitudinal", why="Radio waves are electromagnetic waves, and all electromagnetic waves are transverse.")])],
     "Water waves and all electromagnetic waves (radio waves, light and the rest) are transverse. Sound is longitudinal.",
     ["transverse", "longitudinal"], not_with=["S22-02", "S22-03", "S22-08"])

# ---------------- P3.3 amplitude, wavefront, frequency, wavelength and period ----------------
mcq("S22-11", "P3.3", 1, "What is the amplitude of a wave?",
    [o("The distance from the rest position to the top of a crest", True),
     o("The distance from the top of a crest to the bottom of a trough", why="That is twice the amplitude. Amplitude is measured from the rest position to a crest (or to a trough)."),
     o("The distance from one crest to the next crest", why="That is the wavelength. Amplitude is how far a point moves from its rest position."),
     o("The distance the wave travels in one second", why="That is the wave speed. Amplitude is how far a point moves from its rest position.")],
    "Amplitude is the maximum displacement of a point on the wave from its rest (undisturbed) position: from the middle line to a crest. A common mistake is measuring crest to trough, which is twice the amplitude.",
    ["amplitude", "rest position", "crest", "trough"], not_with=["S22-12", "S22-23", "S22-61"])

TERMS = {"Wavelength": "Wavelength is a distance along the wave: from a point on one wave to the same point on the next wave.",
         "Amplitude": "Amplitude is how far a point moves from its rest position, measured from the middle line to a crest.",
         "Frequency": "Frequency is the number of waves passing a point each second, in Hz.",
         "Time period": "The time period is the time taken for one complete wave to pass a point, in seconds.",
         "Wavefront": "A wavefront is a line joining points on a wave that are in step, such as a line along one crest."}
v = []
for desc, ask, k, a, b, c in [("measures from one crest of a water wave to the next crest", "What is she measuring?", "Wavelength", "Amplitude", "Wavefront", "Time period"),
                              ("measures the height of a crest above the rest position of the water", "What is she measuring?", "Amplitude", "Wavelength", "Frequency", "Wavefront"),
                              ("counts how many waves pass a post each second", "What is she finding?", "Frequency", "Time period", "Wavelength", "Amplitude"),
                              ("uses a stopwatch to find how long one complete wave takes to pass a post", "What is she finding?", "Time period", "Frequency", "Amplitude", "Wavelength"),
                              ("looks down on ripples on a pond and draws a line along one crest", "What has she drawn?", "Wavefront", "Wavelength", "Amplitude", "Frequency")]:
    v.append({"desc": desc, "ask": ask, "k": k, "a": a, "b": b, "c": c, "aw": TERMS[a], "bw": TERMS[b], "cw": TERMS[c]})
mcq("S22-12", "P3.3", 1, "A student {desc}. {ask}",
    [o("{k}", True), o("{a}", why="{aw}"), o("{b}", why="{bw}"), o("{c}", why="{cw}")],
    "Wavelength: crest to next crest. Amplitude: rest position to crest. Frequency: waves passing a point each second. Time period: time for one complete wave. Wavefront: a line joining points in step, such as along a crest.",
    ["wavelength", "amplitude", "frequency", "time period", "wavefront"], variants=v,
    not_with=["S22-11", "S22-13", "S22-14", "S22-15"])

F1 = "The number of waves passing a point each second"
F2 = "The time taken for one wave to pass a point"
F3 = "The number of metres a wave travels each second"
F4 = "The time taken for a wave to travel one metre"
cols("S22-13", "P3.3", 1, "Complete the definitions. Choose one answer in each column.",
     [("The frequency of a wave is", [
         o(F1, True),
         o(F2, why="That is the time period. Frequency counts waves: how many pass a point each second."),
         o(F3, why="That is the wave speed, in m/s. Frequency counts waves, not metres: how many pass a point each second."),
         o(F4, why="That depends on the wave speed, not the frequency. Frequency counts how many waves pass a point each second.")]),
      ("The time period of a wave is", [
         o(F2, True),
         o(F1, why="That is the frequency. The time period is a time: how long one complete wave takes to pass a point."),
         o(F3, why="That is the wave speed, a distance each second. The time period is how long one complete wave takes to pass a point."),
         o(F4, why="That depends on the wave speed. The time period is how long one complete wave takes to pass a point.")])],
     "Frequency is the number of waves passing a point each second (Hz). The time period is the time for one complete wave to pass a point (s). They are linked by f = 1 ÷ T. Wave speed is the distance a wave travels each second (m/s).",
     ["frequency", "time period", "hertz"], not_with=["S22-12", "S22-14", "S22-21"])

typed("S22-14", "P3.3", 1, "What is the name of the quantity that is the time taken for one complete wave to pass a point?", "One word or a short phrase",
      ["time period", "period", "periodic time", "time period of the wave", "period of the wave", "wave period", "period T", "time period T"],
      ["frequency", "wavelength", "wave speed", "speed", "amplitude", "time", "hertz", "second", "seconds", "one second", "duration", "cycle", "oscillation", "vibration", "wavefront"],
      ["period", "Time period", "time peroid", "periodic time", "the time period of the wave", "time period (T)", "Time Period."],
      ["frequency", "time", "wavelength", "wave speed", "seconds"],
      "The time period (T) is the time for one complete wave to pass a point, in seconds. Frequency is the number of waves passing each second. f = 1 ÷ T.",
      ["time period", "frequency"],
      rw={"frequency": "Frequency is the number of waves passing a point each second. The time for one wave is the time period.",
          "wavelength": "Wavelength is a distance, from crest to next crest. The time for one wave is the time period.",
          "wave speed": "Wave speed is how far the wave travels each second. The time for one wave is the time period.",
          "speed": "Speed is how far the wave travels each second. The time for one wave is the time period.",
          "amplitude": "Amplitude is how far a point moves from its rest position. The time for one wave is the time period.",
          "time": "Name the quantity: the time period (or period).",
          "hertz": "Hertz is the unit of frequency. The time for one wave is the time period, in seconds.",
          "second": "That is a unit. The quantity is the time period.",
          "seconds": "That is the unit. The quantity is the time period.",
          "one second": "One wave doesn't always take one second. The quantity is called the time period.",
          "duration": "Use the physics name: the time period.",
          "cycle": "A cycle is one complete wave. The time it takes is the time period.",
          "oscillation": "An oscillation is one vibration. The time for one complete wave is the time period.",
          "vibration": "A vibration makes the wave. The time for one complete wave is the time period.",
          "wavefront": "A wavefront is a line joining points in step on a wave. The time for one wave is the time period."},
      accept_if=[["period"]], reject_words=["frequency", "not"],
      not_with=["S22-12", "S22-13"])

typed("S22-15", "P3.3", 1, "A diagram shows ripples on a pond, seen from above. A line is drawn along each crest. What is the name for each of these lines?", "One word",
      ["wavefront", "wavefronts", "wave front", "wave fronts", "a wavefront"],
      ["wavelength", "wavelengths", "crest", "crests", "ray", "rays", "normal", "normals", "amplitude", "peak", "peaks", "ripple", "ripples", "wave", "waves", "crest line", "crest lines", "trough"],
      ["wavefronts", "Wave fronts", "wavefornt", "wavefront.", "the wavefronts", "Wavefront"],
      ["wavelength", "crests", "rays", "normal", "ripples"],
      "A wavefront is a line joining points on a wave that are in step, such as a line along one crest. The distance between neighbouring wavefronts is one wavelength.",
      ["wavefront", "wavelength", "crest"],
      rw={"wavelength": "Wavelength is the distance between two neighbouring lines. Each line is a wavefront.",
          "wavelengths": "Wavelength is the distance between two neighbouring lines. Each line is a wavefront.",
          "crest": "Each line does mark a crest, but the line itself is called a wavefront.",
          "crests": "Each line does mark a crest, but the lines themselves are called wavefronts.",
          "crest line": "Each line does mark a crest, but the line itself is called a wavefront.",
          "crest lines": "Each line does mark a crest, but the lines themselves are called wavefronts.",
          "ray": "A ray shows the direction a wave travels, at right angles to the lines along the crests. Those lines are wavefronts.",
          "rays": "Rays show the direction a wave travels, at right angles to the lines along the crests. Those lines are wavefronts.",
          "normal": "A normal is a line at right angles to a surface, used for reflection and refraction. Lines along crests are wavefronts.",
          "normals": "A normal is a line at right angles to a surface, used for reflection and refraction. Lines along crests are wavefronts.",
          "amplitude": "Amplitude is a height, not a line on this diagram. Lines along the crests are wavefronts.",
          "peak": "Each line marks a peak, but the line itself is called a wavefront.",
          "peaks": "Each line marks a peak, but the lines themselves are called wavefronts.",
          "ripple": "Use the physics name for a line along a crest: a wavefront.",
          "ripples": "Use the physics name for a line along a crest: a wavefront.",
          "wave": "Use the physics name for a line along a crest: a wavefront.",
          "waves": "Use the physics name for a line along a crest: a wavefront.",
          "trough": "The lines are drawn along the crests. Each one is a wavefront."},
      accept_if=[["wavefront"], ["wavefronts"], ["wave", "front"], ["wave", "fronts"]], reject_words=["not"],
      not_with=["S22-12", "S22-19", "S22-64"])

# Snapshot graphs of a wave (height against distance): read the wavelength, or the amplitude.
SNAP = [  # where, x label, y label, unit, wavelength, amplitude, rest height, xmax, xstep, ymax, ystep
    ("waves on the sea", "distance in m", "height of the water above the sea bed in m", "m", 8, 0.5, 3, 20, 2, 4, 0.5),
    ("waves on the sea", "distance in m", "height of the water above the sea bed in m", "m", 12, 1, 4, 30, 5, 6, 1),
    ("ripples in a tank", "distance in cm", "height of the water above the floor of the tank in cm", "cm", 4, 0.5, 3, 10, 1, 4, 0.5),
    ("ripples in a tank", "distance in cm", "height of the water above the floor of the tank in cm", "cm", 6, 1, 4, 15, 3, 6, 1),
    ("a wave on a rope", "distance along the rope in m", "height of the rope above the floor in m", "m", 1.6, 0.2, 1, 4, 0.5, 1.5, 0.25),
    ("a wave on a rope", "distance along the rope in m", "height of the rope above the floor in m", "m", 2.4, 0.3, 1.2, 6, 1, 2, 0.5),
]
v = []
for where, xl, yl, u, L, A, m, xm, xs, ym, ys in SNAP:
    vv = {"where": where, "u": u, "L": L, "A": A, "m": num(m), "xm": xm, "xs": xs, "ym": ym, "ys": ys, "xl": xl, "yl": yl,
          "tmax": xs, "answer": L}   # tmax = one labelled step: tol below is one small square (step ÷ 5)
    sine_pts(vv, m, A, L, xm, 40)
    v.append(vv)
numeric("S22-16", "P3.3", 2, "The graph shows the shape of {where} at one instant. What is the wavelength?", "{u}", v,
        "Wavelength is the distance from one point on a wave to the same point on the next wave: crest to next crest, or trough to next trough. Crest to trough is only half a wavelength.",
        ["wavelength", "crest"], wrong_from=["L/2", "L*1.25", "L/4", "2*L", "A"],
        graph=sine_graph(40, "{xl}", "{yl}"), tol={"abs_from_tmax": 5}, not_with=["S22-17"])

v = []
for where, xl, yl, u, L, A, m, xm, xs, ym, ys in SNAP:
    vv = {"where": where, "u": u, "L": L, "A": A, "M": m, "m": num(m), "xm": xm, "xs": xs, "ym": ym, "ys": ys, "xl": xl, "yl": yl,
          "tmax": ys, "answer": A}   # tol = one small square on the height axis
    sine_pts(vv, m, A, L, xm, 40)
    v.append(vv)
numeric("S22-17", "P3.3", 2, "The graph shows the shape of {where} at one instant. With no wave, the height would be {m} {u}. What is the amplitude of the wave?", "{u}", v,
        "Amplitude is the greatest distance a point moves from its rest position: from the rest height to the top of a crest. The height of a crest above the floor or sea bed is not the amplitude, and crest to trough is twice the amplitude.",
        ["amplitude", "rest position", "crest"], wrong_from=["2*A", "M+A", "M-A", "L"],
        graph=sine_graph(40, "{xl}", "{yl}"), tol={"abs_from_tmax": 5}, not_with=["S22-16"])

# A buoy bobbing on the sea: height against time. The first crest is at T/4, so the time of a crest is never the period.
v = []
for T, A, m, xm, xs, ym, ys in [(4, 0.5, 2, 10, 1, 3, 0.5), (6, 1, 3, 20, 2, 5, 1), (8, 0.8, 2.5, 20, 2, 4, 0.5),
                                (2, 0.4, 1.5, 5, 0.5, 2.5, 0.5), (5, 0.6, 2, 20, 2, 3, 0.5), (3, 0.5, 1.5, 8, 1, 2.5, 0.5)]:
    vv = {"T": T, "xm": xm, "xs": xs, "ym": ym, "ys": ys, "tmax": xs, "answer": T}
    sine_pts(vv, m, A, T, xm, 40)
    v.append(vv)
numeric("S22-18", "P3.3", 2, "A buoy bobs up and down as waves pass it. The graph shows its height above the sea bed. What is the time period of the waves?", "s", v,
        "The time period is the time for one complete wave: from one crest to the next crest on a time graph (or trough to trough). Read the time of each crest and subtract; the time of the second crest on its own is not the period.",
        ["time period", "crest"], wrong_from=["T*1.25", "T/2", "T/4", "1/T", "2*T"],
        graph=sine_graph(40, "time in s", "height above the sea bed in m"), tol={"abs_from_tmax": 5})

v = []
for n, d, u in [(5, 12, "cm"), (6, 10, "cm"), (4, 9, "cm"), (8, 14, "cm"), (5, 24, "m"), (11, 25, "cm")]:
    where = "waves on the sea" if u == "m" else "ripples in a tank"
    v.append({"n": n, "d": d, "u": u, "where": where, "answer": r6(d / (n - 1))})
numeric("S22-19", "P3.3", 2, "Seen from above, {where} show {n} straight wavefronts, evenly spaced. The first wavefront is {d} {u} from the last one. What is the wavelength?", "{u}", v,
        "Neighbouring wavefronts are one wavelength apart. Count the gaps, not the lines: 5 wavefronts have 4 gaps between them, so divide the distance by the number of gaps.",
        ["wavefront", "wavelength"], wrong_from=["d/n", "d/(n+1)", "d", "d*n"], not_with=["S22-64", "S22-15"])
work("S22-19", "Neighbouring wavefronts are one wavelength apart. Count the gaps, not the lines: {n} wavefronts have {g} gaps between them.\n"
     "wavelength = distance ÷ number of gaps\nwavelength = {d} ÷ {g}\nwavelength = {xA} {u}", lambda v: {"g": v["n"] - 1})

v = []
for h in [1.2, 3.0, 0.8, 2.4, 5, 0.5]:
    v.append({"h": num(h), "H": h, "answer": r6(h / 2)})
numeric("S22-20", "P3.3", 2, "A sea wave measures {h} m from the top of a crest down to the bottom of a trough. What is the amplitude of the wave?", "m", v,
        "Amplitude is measured from the rest position to the top of a crest. The rest position is halfway between crest and trough, so the amplitude is half the crest-to-trough height.",
        ["amplitude", "crest", "trough", "rest position"], wrong_from=["H", "2*H", "H/4"], not_with=["S22-61", "S22-23"])
work("S22-20", "Amplitude is measured from the rest position to the top of a crest. The rest position is halfway between crest and trough, so the amplitude is half the crest-to-trough height.\n"
     "amplitude = {h} ÷ 2\namplitude = {xA} m")

v = []
for k in [40, 25, 2, 15]:
    K = num(k * 1000)
    v.append({"f": k, "K": K, "k": "%s waves pass a point each second" % K, "a": "%s waves pass a point each second" % k,
              "b": "%s waves pass a point each minute" % K, "c": "%s waves pass a point each minute" % k})
mcq("S22-21", "P3.3", 2, "The frequency of a wave is {f} kHz. What does this mean?",
    [o("{k}", True),
     o("{a}", why="1 kHz is 1000 Hz, so {f} kHz is {K} Hz: {K} waves each second. A common mistake is forgetting the kilo."),
     o("{b}", why="Hertz means waves per second, not per minute. {f} kHz = {K} waves each second."),
     o("{c}", why="Two slips: 1 kHz is 1000 Hz, and hertz means per second. {f} kHz = {K} waves each second.")],
    "Frequency is the number of waves passing a point each second, in hertz (Hz). 1 kHz = 1000 Hz, so multiply kHz by 1000 to get waves per second.",
    ["frequency", "hertz", "kilohertz"], variants=v, not_with=["S22-13"])

multi("S22-22", "P3.3", 2, "Which of these quantities of a wave are distances, measured in metres? Choose all that apply.",
      [o("Amplitude", True), o("Wavelength", True),
       o("Frequency", why="Frequency is a number of waves each second, measured in hertz (Hz)."),
       o("Time period", why="The time period is a time, measured in seconds (s)."),
       o("Wave speed", why="Wave speed is a distance each second, measured in metres per second (m/s).")],
      "Amplitude (rest position to crest) and wavelength (crest to next crest) are distances, in metres. Frequency is in hertz, time period in seconds and wave speed in metres per second.",
      ["amplitude", "wavelength", "frequency", "time period"])

spot("S22-23", "P3.3", 2, "A student describes a water wave.",
     ["There is a crest every 2.0 m along the water.", "So the wavelength of the wave is 2.0 m.",
      "With no wave, the water is 1.20 m deep.", "At each crest, the water is 1.50 m deep.", "So the amplitude of the wave is 1.50 m."], 4,
     [o("So the amplitude of the wave is 0.30 m.", True),
      o("So the amplitude of the wave is 0.60 m.", why="0.60 m would be the height from a trough up to a crest: twice the amplitude. Amplitude is measured from the rest position: 1.50 − 1.20 = 0.30 m."),
      o("So the amplitude of the wave is 0.75 m.", why="Halving is for a crest-to-trough height. 1.50 m is the depth at a crest, measured from the bottom, so take away the rest depth: 1.50 − 1.20 = 0.30 m."),
      o("So the amplitude of the wave is 2.70 m.", why="That adds the two depths. Amplitude is how far the crest is above the rest position, so take one from the other: 1.50 − 1.20 = 0.30 m.")],
     "Amplitude is measured from the rest position to the top of a crest: 1.50 − 1.20 = 0.30 m. The depth at a crest is measured from the bottom, not from the rest position, so it is not the amplitude.",
     ["amplitude", "wavelength", "rest position"], not_with=["S22-11", "S22-20", "S22-61", "S22-17"])

# ---------------- P3.4 waves transfer energy and information, not matter ----------------
mcq("S22-25", "P3.4", 1, "Waves pass a duck floating on a pond. There is no wind or current. What does the duck do as the waves pass?",
    [o("It rises and falls and stays roughly in place", True),
     o("It rises and falls and drifts along with the waves", why="The waves carry energy across the pond, not the water or the duck. The duck bobs about the same place."),
     o("It keeps level and drifts along with the waves", why="The water under the duck rises and falls as each wave passes, so the duck moves up and down. It is not carried along."),
     o("It keeps level and stays roughly in place", why="The duck does stay in about the same place, but the water under it rises and falls, so it bobs up and down.")],
    "Waves transfer energy, not matter. The water (and the duck on it) moves up and down as each wave passes but stays in about the same place.",
    ["energy", "matter"], not_with=["S22-63"])

multi("S22-26", "P3.4", 1, "Which of these do waves transfer from one place to another? Choose all that apply.",
      [o("Energy", True), o("Information", True),
       o("Matter", why="Waves don't carry matter. The particles of the material vibrate, but stay in about the same place."),
       o("Water", why="Water waves don't carry the water along: it rises and falls in about the same place as each wave passes."),
       o("Electric charge", why="Waves don't carry charge. They transfer energy and information.")],
      "Waves transfer energy and information without transferring matter: the particles vibrate, but stay in about the same place.",
      ["energy", "information", "matter"], not_with=["S22-27", "S22-28", "S22-29"])

typed("S22-27", "P3.4", 1, "Waves transfer energy and information from one place to another. What do they not transfer?", "One word",
      ["matter", "mass", "material", "materials", "particles", "the medium", "medium", "substance", "the material", "the particles", "molecules", "atoms",
       "matter particles", "matter (particles)"],
      ["energy", "information", "energy and information", "sound", "light", "heat", "charge", "electricity", "nothing", "signals", "data", "vibrations", "speed", "air"],
      ["matter", "Matter.", "mass", "particles", "the material", "the medium", "matter (particles)", "they do not transfer matter", "mattter", "mater",
       "the material it travels through", "they don't transfer any matter", "they dont transfer matter, only energy", "matter, they only transfer energy"],
      ["energy", "information", "nothing", "sound", "signals", "water", "energy and information", "charge", "speed", "electricity"],
      "Waves transfer energy and information without transferring matter. The particles of the material vibrate in about the same place and pass the energy on.",
      ["energy", "information", "matter"],
      rw={"energy": "Waves do transfer energy, as the question says. What they don't transfer is matter.",
          "information": "Waves do transfer information, as the question says. What they don't transfer is matter.",
          "sound": "Sound is itself a wave. What waves don't transfer is matter.",
          "light": "Light is itself a wave. What waves don't transfer is matter.",
          "heat": "Heat is energy, and waves can transfer energy. What they don't transfer is matter.",
          "charge": "Waves don't move charge from place to place; a flow of charge is a current. The answer here is matter: the particles stay in about the same place.",
          "electricity": "Electricity is a flow of charge in a circuit, and waves don't carry charge. What waves don't transfer is matter.",
          "nothing": "There is something: waves transfer energy and information, but not matter.",
          "signals": "Signals carry information, which waves do transfer. What they don't transfer is matter.",
          "data": "Data is information, which waves do transfer. What they don't transfer is matter.",
          "vibrations": "Waves pass vibrations along, but the particles stay in about the same place. What waves don't transfer is matter.",
          "speed": "Speed is how fast the wave travels, not something it carries from place to place. What waves don't transfer is matter.",
          "energy and information": "Waves do transfer both of those, as the question says. What they don't transfer is matter.",
          "air": "Air is one example. Give the general answer for all waves: matter."},
      accept_if=[["matter"], ["material"], ["particles"], ["particle"], ["medium"], ["substance"], ["molecules"], ["atoms"]],
      not_with=["S22-26"])

twotier("S22-28", "P3.4", 2, "A loudspeaker plays music in a room. A listener 5 m away hears it.",
        "Does the air next to the loudspeaker travel to the listener?",
        [o("No", True), o("Yes", why="Each air particle only vibrates back and forth in about the same place. The sound wave carries energy across the room, not the air."),
         o("Only some of it", why="None of the air travels across the room with the sound. Each particle vibrates back and forth in about the same place.")],
        "Why?",
        [o("Each air particle vibrates and passes the energy on.", True, sup="No"),
         o("The air next to the cone stays still while the sound passes.", why="The air doesn't stay still: each particle vibrates back and forth in about the same place, and that is how the sound is passed on.", sup="No"),
         o("Sound is longitudinal, so its particles travel with the energy.", why="In a longitudinal wave the particles vibrate back and forth along the direction of travel, but they don't travel with the wave.", sup="Yes"),
         o("Some air particles are carried along and some stay behind.", why="No air is carried along. Every particle vibrates in about the same place and passes the energy on.", sup="Only some of it")],
        "A sound wave transfers energy (and information) without transferring matter. Each air particle vibrates back and forth in about the same place and passes the vibration on to the next.",
        ["energy", "matter", "longitudinal", "vibration"], not_with=["S22-29"])

spot("S22-29", "P3.4", 2, "A student explains how sound from a loudspeaker reaches her ear.",
     ["The loudspeaker cone vibrates.", "It makes the air particles next to it vibrate.", "These air particles travel across the room to my ear.",
      "So the sound wave transfers energy to my ear."], 2,
     [o("These air particles vibrate and pass the vibration on to the particles next to them.", True),
      o("These air particles travel and pass the vibration on to the particles next to them.", why="The particles don't travel across the room. Each one vibrates back and forth in about the same place."),
      o("These air particles vibrate and travel across the room to my ear.", why="They do vibrate, but no particle crosses the room. Each one stays in about the same place and passes the vibration to its neighbours."),
      o("These air particles travel across the room and carry the energy to my ear.", why="The particles stay in about the same place. The wave carries the energy, not the air.")],
     "Each air particle vibrates back and forth in about the same place and passes the vibration on to its neighbours. The sound wave transfers energy to your ear; the air itself doesn't cross the room.",
     ["energy", "matter", "vibration"], not_with=["S22-28"])

# ---------------- S22 Spot the error practice set ----------------
spot("S22-61", "P3.3", 2, "The amplitude of a sea wave is 0.4 m. A student works out how high a crest is above a trough.",
     ["Amplitude is measured from the rest position to the top of a crest.",
      "The bottom of a trough is the same distance below the rest position.", "So the top of a crest is 0.4 m above the bottom of a trough."], 2,
     [o("So the top of a crest is 0.8 m above the bottom of a trough.", True),
      o("So the top of a crest is 0.2 m above the bottom of a trough.", why="Halving goes the other way: the crest is 0.4 m above the rest position and the trough 0.4 m below it, so add them: 0.8 m."),
      o("So the top of a crest is 0.8 m above the rest position.", why="0.8 m is from crest to trough. The crest is only one amplitude, 0.4 m, above the rest position."),
      o("So the top of a crest is 0.2 m above the rest position.", why="The crest is one amplitude above the rest position: 0.4 m, not half of it. Crest to trough is twice that: 0.8 m.")],
     "The crest is 0.4 m above the rest position and the trough 0.4 m below it, so from crest to trough is 2 × 0.4 = 0.8 m: twice the amplitude.",
     ["amplitude", "rest position", "crest", "trough"], practice=True, not_with=["S22-20", "S22-23"])

spot("S22-62", "P3.2", 1, "A student describes sound waves.",
     ["Sound is a longitudinal wave.", "Its vibrations are at right angles to the direction the wave travels.",
      "It has compressions and rarefactions.", "Light, unlike sound, is a transverse wave."], 1,
     [o("Its vibrations are parallel to the direction the wave travels.", True),
      o("Its particles vibrate parallel to the wavefronts of the sound wave.", why="In sound the particles vibrate along the direction the wave travels, which is at right angles to the wavefronts, not parallel to them."),
      o("Its particles travel along in the direction the wave travels.", why="The air particles don't travel with the wave: each vibrates back and forth in about the same place, parallel to the direction the wave travels."),
      o("Its particles vibrate up and down as the sound wave passes by.", why="In sound the air particles vibrate back and forth along the direction of travel, not up and down.")],
     "In a longitudinal wave such as sound, the particles vibrate parallel to the direction of travel, making compressions and rarefactions. At right angles describes a transverse wave.",
     ["longitudinal", "transverse", "compression", "rarefaction"], practice=True, not_with=["S22-04", "S22-05", "S22-07"])

spot("S22-63", "P3.4", 1, "A student watches a floating ball far out at sea as waves pass.",
     ["A wave travels across the open sea.", "The floating ball bobs up and down as the wave passes.",
      "The ball stays in about the same place.", "So the wave carries the water across the sea."], 3,
     [o("So the wave carries energy across the sea.", True),
      o("So the wave carries the ball across the sea.", why="Line 3 says the ball stays in about the same place. The wave carries energy, not the ball."),
      o("So the wave carries energy and water across the sea.", why="The water bobs up and down in about the same place, like the ball. Only the energy travels across the sea."),
      o("So the wave carries the ball and water across the sea.", why="Line 3 says the ball stays in about the same place, and so does the water around it. The wave carries energy, not matter.")],
     "Waves transfer energy without transferring matter. The ball and the water bob up and down in about the same place while the energy travels on across the sea.",
     ["energy", "matter"], practice=True)

spot("S22-64", "P3.3", 2, "A diagram shows straight wavefronts on a pond. A student works out the wavelength.",
     ["There are 6 wavefronts in the diagram.", "So there are 6 gaps between them.", "The first and last wavefronts are 15 cm apart.",
      "Wavelength = 15 ÷ 6", "= 2.5 cm"], 1,
     [o("So there are 5 gaps between them.", True),
      o("So there are 7 gaps between them.", why="Draw 6 lines and count the spaces between them: there is one fewer gap than lines, so 5."),
      o("So there are 12 gaps between them.", why="Each gap lies between two neighbouring wavefronts; 6 wavefronts have 5 gaps."),
      o("So there are 3 gaps between them.", why="Every neighbouring pair of wavefronts has a gap: 6 wavefronts have 5 gaps.")],
     "Neighbouring wavefronts are one wavelength apart. 6 wavefronts have 5 gaps, so the wavelength is 15 ÷ 5 = 3.0 cm.",
     ["wavefront", "wavelength"], carried=[3, 4], practice=True)


# =====================================================================
# S23 Wave equations (P3.5 v = f × λ, P3.6 f = 1 / T, P3.7 sound and electromagnetic waves)
# =====================================================================

# ---------------- P3.5 v = f × λ ----------------
v = []
for band, ctx, f, fu, l, lu in [(0, "Waves on the sea", 0.25, "Hz", 12, "m"), (0, "Waves on a rope", 3, "Hz", 0.6, "m"), (0, "Waves on a slinky", 2.5, "Hz", 0.8, "m"),
                                (0, "Waves on a stretched string", 50, "Hz", 1.2, "m"), (0, "Waves on a lake", 0.5, "Hz", 5, "m"), (0, "Waves on the sea", 0.1, "Hz", 24, "m"),
                                (1, "Ripples in a tank", 8, "Hz", 2.5, "cm"), (1, "Ripples in a tank", 12, "Hz", 1.5, "cm"), (1, "Ripples in a tank", 6, "Hz", 4, "cm"),
                                (1, "Ripples in a tank", 10, "Hz", 3.2, "cm"), (1, "Ripples in a tank", 15, "Hz", 2, "cm"), (1, "Ripples in a tank", 20, "Hz", 1.4, "cm"),
                                (2, "Waves on a stretched wire", 1.2, "kHz", 25, "cm"), (2, "Waves on a stretched wire", 2.5, "kHz", 8, "cm"),
                                (2, "Waves on a stretched wire", 1.5, "kHz", 12, "cm"), (2, "Waves on a stretched wire", 2, "kHz", 6.5, "cm"),
                                (2, "Waves on a stretched wire", 1.8, "kHz", 15, "cm"), (2, "Waves on a stretched wire", 3.5, "kHz", 8, "cm")]:
    F = f * (1000 if fu == "kHz" else 1)
    Lm = l / (100 if lu == "cm" else 1)
    v.append({"band": band, "ctx": ctx, "f": f, "fs": num(f), "fu": fu, "l": l, "ls": num(l), "lu": lu, "F": F, "Lm": Lm, "answer": r6(F * Lm)})
numeric("S23-01", "P3.5", 1, "{ctx} have a frequency of {fs} {fu} and a wavelength of {ls} {lu}. Calculate the wave speed.", "m/s", v,
        "Wave speed = frequency × wavelength.\nv = f × λ\nFor m/s, the frequency must be in Hz (multiply kHz by 1000) and the wavelength in metres (divide cm by 100).",
        ["wave speed", "frequency", "wavelength"], wrong_from=["f/l", "l/f", "F/Lm", "Lm/F", "F*l", "f*Lm", "f*l"])
split("S23-01", lambda v: v["band"], notes=("Hz and metres", "wavelength in cm", "kHz and cm"))
work("S23-01", {"a": "v = f × λ\nv = {fs} × {ls}\nv = {xA} m/s",
                "b": "For m/s, the wavelength must be in metres: divide cm by 100.\nλ = {ls} ÷ 100\nλ = {xL} m\nv = f × λ\nv = {fs} × {xL}\nv = {xA} m/s",
                "c": "For m/s, the frequency must be in Hz (multiply kHz by 1000) and the wavelength in metres (divide cm by 100).\n"
                     "f = {fs} × 1000\nf = {xF} Hz\nλ = {ls} ÷ 100\nλ = {xL} m\nv = f × λ\nv = {xF} × {xL}\nv = {xA} m/s"},
     lambda v: {"xF": wn(v["F"]), "xL": wn(v["Lm"])})

v = []
for band, ctx, sp, f, fu in [(0, "Waves on the sea", 3, 0.5, "Hz"), (0, "Waves on a rope", 2.4, 0.8, "Hz"), (0, "Waves on a stretched string", 120, 80, "Hz"),
                             (0, "Waves on a slinky", 1.5, 2.5, "Hz"), (0, "Ripples on a pond", 0.36, 4.5, "Hz"), (0, "Waves on the sea", 5, 0.2, "Hz"),
                             (1, "Ripples in a tank", 0.24, 8, "Hz"), (1, "Ripples in a tank", 0.15, 6, "Hz"), (1, "Ripples in a tank", 0.35, 10, "Hz"),
                             (1, "Ripples in a tank", 0.18, 4, "Hz"), (1, "Ripples in a tank", 0.16, 8, "Hz"), (1, "Ripples in a tank", 0.32, 10, "Hz"),
                             (2, "Waves on a stretched wire", 300, 1.5, "kHz"), (2, "Waves on a stretched wire", 240, 0.8, "kHz"), (2, "Waves on a stretched wire", 450, 2.5, "kHz"),
                             (2, "Waves on a stretched wire", 180, 1.2, "kHz"), (2, "Waves on a stretched wire", 560, 2, "kHz"), (2, "Waves on a stretched wire", 360, 0.9, "kHz")]:
    F = f * (1000 if fu == "kHz" else 1)
    cm = band == 1
    v.append({"band": band, "ctx": ctx, "v": sp, "vs": num(sp), "f": f, "fs": num(f), "fu": fu, "F": F, "u": "cm" if cm else "m",
              "gw": " Give your answer in cm." if cm else "", "answer": r6(sp / F * (100 if cm else 1))})
numeric("S23-02", "P3.5", 1, "{ctx} travel at {vs} m/s. Their frequency is {fs} {fu}. Calculate the wavelength.{gw}", "{u}", v,
        "Change kHz to Hz first (× 1000). Then substitute into v = f × λ and divide the speed by the frequency. With v in m/s and f in Hz, the wavelength comes out in metres; multiply by 100 for cm.",
        ["wavelength", "wave speed", "frequency", "rearranging"], wrong_from=["f/v", "v*f", "v/f", "F/v", "v/F", "v*F"])
split("S23-02", lambda v: v["band"], notes=("Hz, answer in m", "answer in cm", "frequency in kHz"))
work("S23-02", {"a": "v = f × λ\n{vs} = {fs} × λ\nλ = {vs} ÷ {fs}\nλ = {xA} m",
                "b": "With v in m/s and f in Hz, the wavelength comes out in metres; multiply by 100 for cm.\n"
                     "v = f × λ\n{vs} = {fs} × λ\nλ = {vs} ÷ {fs}\nλ = {xL} m\nλ = {xL} × 100\nλ = {xA} cm",
                "c": "Change kHz to Hz first: 1 kHz is 1000 Hz.\nf = {fs} × 1000\nf = {xF} Hz\nv = f × λ\n{vs} = {xF} × λ\nλ = {vs} ÷ {xF}\nλ = {xA} m"},
     lambda v: {"xF": wn(v["F"]), "xL": wn(v["v"] / v["F"])})

v = []
for band, ctx, sp, l, lu in [(0, "Waves on the sea", 2, 4, "m"), (0, "Waves on a rope", 6, 1.5, "m"), (0, "Waves on a slinky", 1.2, 0.4, "m"),
                             (0, "Waves on a stretched string", 90, 1.5, "m"), (0, "Waves on the sea", 1.5, 6, "m"), (0, "Waves on a rope", 0.8, 0.5, "m"),
                             (1, "Ripples in a tank", 0.3, 2, "cm"), (1, "Ripples in a tank", 0.12, 1.5, "cm"), (1, "Ripples in a tank", 0.36, 3, "cm"),
                             (1, "Ripples in a tank", 0.25, 5, "cm"), (1, "Ripples in a tank", 0.21, 3, "cm"), (1, "Ripples in a tank", 0.27, 3, "cm"),
                             (2, "Waves on a stretched wire", 300, 25, "cm"), (2, "Waves on a stretched wire", 240, 40, "cm"), (2, "Waves on a stretched wire", 450, 15, "cm"),
                             (2, "Waves on a stretched wire", 200, 8, "cm"), (2, "Waves on a stretched wire", 480, 64, "cm"), (2, "Waves on a stretched wire", 360, 20, "cm")]:
    Lm = l / (100 if lu == "cm" else 1)
    k = band == 2
    v.append({"band": band, "ctx": ctx, "v": sp, "vs": num(sp), "l": l, "ls": num(l), "lu": lu, "Lm": Lm, "u": "kHz" if k else "Hz",
              "gw": " Give your answer in kHz." if k else "", "answer": r6(sp / Lm / (1000 if k else 1))})
numeric("S23-03", "P3.5", 2, "{ctx} travel at {vs} m/s. Their wavelength is {ls} {lu}. Calculate the frequency.{gw}", "{u}", v,
        "Change cm to m first (÷ 100). Then substitute into v = f × λ and divide the speed by the wavelength. With v in m/s and λ in metres, the frequency comes out in Hz; divide by 1000 for kHz.",
        ["frequency", "wave speed", "wavelength", "rearranging"], wrong_from=["l/v", "v*l", "v/l", "v/Lm", "Lm/v", "v*Lm"])
split("S23-03", lambda v: v["band"], notes=("metres", "wavelength in cm", "cm, answer in kHz"))
work("S23-03", {"a": "v = f × λ\n{vs} = f × {ls}\nf = {vs} ÷ {ls}\nf = {xA} Hz",
                "b": "Change cm to m first: divide by 100.\nλ = {ls} ÷ 100\nλ = {xL} m\nv = f × λ\n{vs} = f × {xL}\nf = {vs} ÷ {xL}\nf = {xA} Hz",
                "c": "Change cm to m first (÷ 100). The frequency comes out in Hz; divide by 1000 for kHz.\n"
                     "λ = {ls} ÷ 100\nλ = {xL} m\nv = f × λ\n{vs} = f × {xL}\nf = {vs} ÷ {xL}\nf = {xF} Hz\nf = {xF} ÷ 1000\nf = {xA} kHz"},
     lambda v: {"xL": wn(v["Lm"]), "xF": wn(v["v"] / v["Lm"])})

v = []   # 2 x 2 grid: right or wrong way x same factor or its square, so no option is the odd one out
for chg, k, up in [("doubled", 2, True), ("halved", 2, False), ("made 3 times bigger", 3, True), ("made 4 times bigger", 4, True)]:
    smaller, bigger = "It is divided by %s", "It is multiplied by %s"
    key, same = (smaller, bigger) if up else (bigger, smaller)
    k2 = k * k
    way = "a higher frequency means a shorter wavelength, not a longer one" if up else "a lower frequency means a longer wavelength, not a shorter one"
    v.append({"chg": chg, "k": key % str(k), "a": same % str(k), "b": key % str(k2), "c": same % str(k2),
              "aw": "With the speed fixed, %s." % way,
              "bw": "f × λ must stay the same, so λ changes by the same factor as f, not by its square: %s." % (key % str(k)).replace("It is", "it is"),
              "cw": "Two slips: λ changes the opposite way to f, and by the same factor, not its square. %s." % (key % str(k))})
mcq("S23-04", "P3.5", 2, "Waves travel along a rope at a steady speed. The frequency of the waves is {chg}, and the speed stays the same. What happens to the wavelength?",
    [o("{k}", True), o("{a}", why="{aw}"), o("{b}", why="{bw}"), o("{c}", why="{cw}")],
    "v = f × λ. If v stays the same, f × λ stays the same, so the wavelength changes by the same factor as the frequency, the other way: double the frequency, half the wavelength.",
    ["wave speed", "frequency", "wavelength"], variants=v)

twotier("S23-05", "P3.5", 3, "Light passes from air into a glass block. It slows down. Its frequency stays the same.",
        "What happens to its wavelength?",
        [o("It decreases", True),
         o("It increases", why="v = f × λ. The speed falls and the frequency stays the same, so the wavelength falls."),
         o("It stays the same", why="v = f × λ. The speed changes and the frequency doesn't, so the wavelength must change.")],
        "Why?",
        [o("v = f × λ, and v falls while f stays the same.", True, sup="It decreases"),
         o("Glass is denser, so the light waves are squashed.", why="'Denser' on its own doesn't explain it, and examiners report answers like this scoring nothing. The reason is v = f × λ: the speed falls and f stays the same, so λ falls.", sup="It decreases"),
         o("The frequency is set by the source, so λ cannot change.", why="The frequency is set by the source, but the speed isn't: it falls in glass. v = f × λ, so λ falls too.", sup="It stays the same"),
         o("v = f × λ, so a slower wave has a longer λ.", why="In v = f × λ, if v gets smaller and f stays the same, λ must get smaller too: a slower wave with the same f has a shorter λ.", sup="It increases")],
        "When a wave crosses into a new material its frequency stays the same. v = f × λ, so if the speed falls, the wavelength falls in proportion.",
        ["wavelength", "wave speed", "frequency"], not_with=["S23-64", "S23-23"])

spot("S23-06", "P3.5", 2, "A wave on a wire has a frequency of 2.5 kHz and a wavelength of 0.12 m. A student works out its speed.",
     ["f = 2.5 kHz", "v = f × λ", "= 2.5 × 0.12", "= 0.30 m/s"], 2,
     [o("= 2500 × 0.12", True),
      o("= 2500 × 12", why="The frequency is now right, but 0.12 m is already in metres. Don't change it."),
      o("= 250 × 0.12", why="1 kHz is 1000 Hz, so 2.5 kHz is 2500 Hz (2.5 × 1000), not 250 Hz."),
      o("= 250 × 12", why="1 kHz is 1000 Hz, so 2.5 kHz is 2500 Hz; and 0.12 m is already in metres.")],
     "Change kHz to Hz before substituting.\nf = 2.5 × 1000\nf = 2500 Hz\nv = f × λ\nv = 2500 × 0.12\nv = 300 m/s\nNot converting kHz is the most common way to lose the mark.",
     ["wave speed", "frequency", "kilohertz"], carried=[3])

spot("S23-07", "P3.5", 2, "A water wave travels at 1.8 m/s with a frequency of 0.6 Hz. A student works out the wavelength.",
     ["v = f × λ", "1.8 = 0.6 × λ", "λ = 0.6 ÷ 1.8", "λ = 0.33 m"], 2,
     [o("λ = 1.8 ÷ 0.6", True),
      o("λ = 0.6 × 1.8", why="λ is multiplied by 0.6, so divide both sides of 1.8 = 0.6 × λ by 0.6, which gives 1.8 ÷ 0.6."),
      o("λ = 1.8 − 0.6", why="0.6 × λ is a multiplication, so undo it by dividing, not subtracting: λ = 1.8 ÷ 0.6."),
      o("λ = 1 ÷ 0.6", why="1 ÷ 0.6 gives the time period in seconds, not the wavelength. Divide both sides of 1.8 = 0.6 × λ by 0.6, which gives 1.8 ÷ 0.6.")],
     "v = f × λ\n1.8 = 0.6 × λ\nλ = 1.8 ÷ 0.6\nλ = 3.0 m\nExaminers advise substituting before rearranging.",
     ["wavelength", "rearranging"], carried=[3])

# ---------------- P3.6 f = 1 / T ----------------
v = []
for band, t, tu in [(0, 0.5, "s"), (0, 0.25, "s"), (0, 2, "s"), (0, 4, "s"), (0, 0.2, "s"), (0, 2.5, "s"),
                    (1, 5, "ms"), (1, 2, "ms"), (1, 20, "ms"), (1, 2.5, "ms"), (1, 0.5, "ms"), (1, 40, "ms"),
                    (2, 25, "µs"), (2, 50, "µs"), (2, 4, "µs"), (2, 200, "µs"), (2, 100, "µs"), (2, 2.5, "µs")]:
    T = t * {"s": 1, "ms": 1e-3, "µs": 1e-6}[tu]
    v.append({"band": band, "t": t, "ts": num(t), "tu": tu, "T": T, "answer": r6(1 / T)})
numeric("S23-09", "P3.6", 1, "A wave has a time period of {ts} {tu}. Calculate its frequency.", "Hz", v,
        "f = 1 ÷ T, with T in seconds for f in Hz. 1 ms is 0.001 s and 1 µs is 0.000 001 s.",
        ["frequency", "time period"], wrong_from=["1/t", "t", "T", "1/(T*1000)", "1000/T"])
split("S23-09", lambda v: v["band"], notes=("time period in s", "time period in ms", "time period in µs"))
work("S23-09", {"a": "f = 1 ÷ T\nf = 1 ÷ {ts}\nf = {xA} Hz",
                "b": "For f in Hz, T must be in seconds: 1 ms is 0.001 s, so divide by 1000.\nT = {ts} ÷ 1000\nT = {xT} s\nf = 1 ÷ T\nf = 1 ÷ {xTb}\nf = {xA} Hz",
                "c": "For f in Hz, T must be in seconds: 1 µs is 0.000 001 s, so divide by 1 000 000.\nT = {ts} ÷ 1 000 000\nT = {xT} s\nf = 1 ÷ T\nf = 1 ÷ {xTb}\nf = {xA} Hz"},
     lambda v: {"xT": wn(v["T"]), "xTb": "(%s)" % wn(v["T"]) if "×" in wn(v["T"]) else wn(v["T"])})

v = []
for band, f, fu, u in [(0, 4, "Hz", "s"), (0, 0.5, "Hz", "s"), (0, 20, "Hz", "s"), (0, 2.5, "Hz", "s"), (0, 0.2, "Hz", "s"), (0, 0.4, "Hz", "s"),
                       (1, 200, "Hz", "ms"), (1, 50, "Hz", "ms"), (1, 400, "Hz", "ms"), (1, 250, "Hz", "ms"), (1, 125, "Hz", "ms"), (1, 1000, "Hz", "ms"),
                       (2, 2.5, "kHz", "s"), (2, 4, "kHz", "s"), (2, 0.5, "kHz", "s"), (2, 20, "kHz", "s"), (2, 10, "kHz", "s"), (2, 1.25, "kHz", "s")]:
    F = f * (1000 if fu == "kHz" else 1)
    v.append({"band": band, "f": f, "fs": num(f), "fu": fu, "F": F, "u": u, "gw": " Give your answer in ms." if u == "ms" else "",
              "answer": r6(1 / F * (1000 if u == "ms" else 1))})
numeric("S23-10", "P3.6", 2, "A wave has a frequency of {fs} {fu}. Calculate its time period.{gw}", "{u}", v,
        "Change kHz to Hz first (× 1000). Then put the frequency into f = 1 ÷ T and rearrange to find T, in seconds; multiply by 1000 for ms.",
        ["time period", "frequency", "rearranging"], wrong_from=["f", "F", "1/f", "1/F", "1000/F", "F/1000"])
split("S23-10", lambda v: v["band"], notes=("answer in s", "answer in ms", "frequency in kHz"))
work("S23-10", {"a": "f = 1 ÷ T\n{fs} = 1 ÷ T\nT = 1 ÷ {fs}\nT = {xA} s",
                "b": "The time period comes out in seconds; multiply by 1000 for ms.\nf = 1 ÷ T\n{fs} = 1 ÷ T\nT = 1 ÷ {fs}\nT = {xT} s\nT = {xT} × 1000\nT = {xA} ms",
                "c": "Change kHz to Hz first: 1 kHz is 1000 Hz.\nf = {fs} × 1000\nf = {xF} Hz\nf = 1 ÷ T\n{xF} = 1 ÷ T\nT = 1 ÷ {xF}\nT = {xA} s"},
     lambda v: {"xF": wn(v["F"]), "xT": wn(1 / v["F"])})

v = []
for n, t in [(10, 25), (20, 8), (24, 6), (30, 45), (9, 27), (25, 20)]:
    v.append({"n": n, "t": t, "answer": r6(t / n)})
numeric("S23-11", "P3.6", 2, "A cork floats on a pond. Waves make it bob up and down {n} times in {t} s. Calculate the time period of the waves.", "s", v,
        "Each bob is one complete wave, so the time period is the total time ÷ the number of waves. Number of waves ÷ time gives the frequency instead; f = 1 ÷ T.",
        ["time period", "frequency"], wrong_from=["n/t", "n*t", "t/(n-1)", "t/(n+1)"], not_with=["S23-15"])
work("S23-11", "Each bob is one complete wave, so the time period is the total time ÷ the number of waves. Number of waves ÷ time gives the frequency instead.\n"
     "time period = {t} ÷ {n}\ntime period = {xA} s")

# A cork bobbing on ripples (or a buoy at sea): height against time, read the period, then f = 1 / T.
v = []
for T, A, m, ym, ys, xl, yl, who in [(0.4, 0.5, 2, 3, 0.5, "time in s", "height above the floor of the tank in cm", "A cork floats on ripples in a tank."),
                                     (0.8, 1, 3, 5, 1, "time in s", "height above the floor of the tank in cm", "A cork floats on ripples in a tank."),
                                     (0.2, 0.4, 1.5, 2.5, 0.5, "time in s", "height above the floor of the tank in cm", "A cork floats on ripples in a tank."),
                                     (2, 0.5, 2, 3, 0.5, "time in s", "height above the sea bed in m", "A buoy floats on the sea."),
                                     (4, 1, 3, 5, 1, "time in s", "height above the sea bed in m", "A buoy floats on the sea."),
                                     (1.6, 0.6, 2, 3, 0.5, "time in s", "height above the sea bed in m", "A buoy floats on the sea.")]:
    f = 1 / T
    vv = {"who": who, "xm": r6(3 * T), "xs": r6(T / 4), "ym": ym, "ys": ys, "xl": xl, "yl": yl, "T": T,
          "tmax": r6(f), "answer": r6(f)}   # tol = f ÷ 20: one small square (T ÷ 20) when reading the period
    sine_pts(vv, m, A, T, 3 * T, 48)
    v.append(vv)
numeric("S23-12", "P3.6", 2, "{who} The graph shows how its height changes as waves pass. Calculate the frequency of the waves.", "Hz", v,
        "Read the time period from crest to next crest (or across several waves and divide), then f = 1 ÷ T. Reading the time of one crest on its own does not give the period.",
        ["frequency", "time period"], wrong_from=["T", "1/(T*1.25)", "2/T", "4/T", "1/(T/2)"],
        graph=sine_graph(48, "{xl}", "{yl}"), tol={"abs_from_tmax": 20})
work("S23-12", "Read the time period from crest to next crest (or across several waves and divide): here one complete wave takes {T} s. Reading the time of one crest on its own does not give the period.\n"
     "f = 1 ÷ T\nf = 1 ÷ {T}\nf = {xA} Hz")

twotier("S23-13", "P3.6", 2, "Wave P has a frequency of 5 Hz. Wave Q has a frequency of 10 Hz.",
        "Which wave has the longer time period?",
        [o("Wave P", True),
         o("Wave Q", why="From f = 1 ÷ T, Q's period is 0.1 s (1 ÷ 10) and P's is 0.2 s (1 ÷ 5), which is longer."),
         o("They have the same time period", why="f = 1 ÷ T, and the frequencies are different, so the periods are different: P 0.2 s, Q 0.1 s.")],
        "Why?",
        [o("Wave P has the lower frequency, so each wave takes longer.", True, sup="Wave P"),
         o("Wave P has the lower frequency, so it travels more slowly.", why="The frequency doesn't tell you the speed, and the speed doesn't set the period. Fewer waves each second means each one takes longer: P's period is 0.2 s (1 ÷ 5).", sup="Wave P"),
         o("Wave Q has the higher frequency, so each wave takes longer.", why="More waves each second means each one takes less time, not more: 0.1 s for Q (1 ÷ 10), against 0.2 s for P.", sup="Wave Q"),
         o("Wave Q has the higher frequency, so it travels more slowly.", why="A higher frequency doesn't make a wave slower, and the period depends only on the frequency: f = 1 ÷ T gives 0.1 s for Q, the shorter one.", sup="Wave Q")],
        "Use f = 1 ÷ T for each wave.\nP: 5 = 1 ÷ T, so T is 0.2 s.\nQ: 10 = 1 ÷ T, so T is 0.1 s.\nThe lower the frequency, the longer each wave takes.",
        ["time period", "frequency"])

spot("S23-14", "P3.6", 2, "A wave has a time period of 4 ms. A student works out its frequency.",
     ["T = 4 ms", "= 0.4 s", "f = 1 ÷ T", "= 1 ÷ 0.4", "= 2.5 Hz"], 1,
     [o("= 0.004 s", True),
      o("= 0.04 s", why="That divides by 100. Milli means a thousandth, so divide by 1000: 4 ms = 0.004 s."),
      o("= 4000 s", why="A millisecond is a thousandth of a second, so divide by 1000: 4 ms = 0.004 s."),
      o("= 0.0004 s", why="That divides by 10 000. Milli means a thousandth, so divide by 1000: 4 ms = 0.004 s.")],
     "1 ms is 0.001 s.\nT = 4 ÷ 1000\nT = 0.004 s\nf = 1 ÷ T\nf = 1 ÷ 0.004\nf = 250 Hz\nWatch the power of ten with the milli prefix.",
     ["frequency", "time period", "millisecond"], carried=[3, 4])

spot("S23-15", "P3.6", 2, "A float bobs up and down 15 times in 6 s as waves pass. A student works out the frequency and time period.",
     ["f = 6 ÷ 15", "f = 0.4 Hz", "f = 1 ÷ T", "0.4 = 1 ÷ T", "T = 1 ÷ 0.4", "T = 2.5 s"], 0,
     [o("f = 15 ÷ 6", True),
      o("f = 15 × 6", why="Frequency is the number of waves each second: 15 waves ÷ 6 s, not ×."),
      o("T = 15 ÷ 6", why="15 ÷ 6 = 2.5 is the number of waves each second: that is the frequency, not the period."),
      o("T = 15 × 6", why="15 × 6 has no meaning here. Divide the number of waves by the time: f = 15 ÷ 6, which is 2.5 Hz.")],
     "Frequency is the number of waves each second.\nf = 15 ÷ 6\nf = 2.5 Hz\nf = 1 ÷ T\n2.5 = 1 ÷ T\nT = 1 ÷ 2.5\nT = 0.4 s\nEach bob takes 0.4 s.",
     ["frequency", "time period"], carried=[1, 3, 4, 5], not_with=["S23-11"])

# ---------------- P3.7 sound and electromagnetic waves ----------------
v = []
for band, what, f, fu in [(0, "radio wave", 500000, "Hz"), (0, "radio wave", 200000, "Hz"), (0, "radio wave", 600000, "Hz"),
                          (0, "radio wave", 1500000, "Hz"), (0, "radio wave", 300000, "Hz"), (0, "radio wave", 250000, "Hz"),
                          (1, "radio wave", 100, "MHz"), (1, "radio wave", 120, "MHz"), (1, "radio wave", 75, "MHz"),
                          (1, "radio wave", 60, "MHz"), (1, "radio wave", 150, "MHz"), (1, "radio wave", 50, "MHz"),
                          (2, "microwave", 2.5, "GHz"), (2, "microwave", 10, "GHz"), (2, "microwave", 6, "GHz"),
                          (2, "microwave", 1.5, "GHz"), (2, "microwave", 12, "GHz"), (2, "microwave", 5, "GHz")]:
    F = f * {"Hz": 1, "MHz": 1e6, "GHz": 1e9}[fu]
    cm = band == 2
    v.append({"band": band, "what": what, "x": f, "fs": num(f), "fu": fu, "F": F, "u": "cm" if cm else "m",
              "gw": " Give your answer in cm." if cm else "", "answer": r6(3e8 / F * (100 if cm else 1))})
numeric("S23-16", "P3.7", 1, "A {what} has a frequency of {fs} {fu}. Electromagnetic waves travel at 3.0 × 10⁸ m/s. Calculate the wavelength.{gw}", "{u}", v,
        "Change the frequency to Hz first: 1 MHz is 1 000 000 Hz and 1 GHz is 1 000 000 000 Hz. Then substitute into v = f × λ, with a speed of 3.0 × 10⁸ m/s for every electromagnetic wave, and divide 3.0 × 10⁸ by the frequency. The answer is in metres; multiply by 100 for cm.",
        ["wavelength", "frequency", "electromagnetic wave", "megahertz"],
        wrong_from=["300000000/x", "x/300000000", "F/300000000", "300000000*F", "300000000/F", "300000/x"])
split("S23-16", lambda v: v["band"], notes=("frequency in Hz", "frequency in MHz", "GHz, answer in cm"))
work("S23-16", {"a": "Every electromagnetic wave travels at 3.0 × 10⁸ m/s.\nv = f × λ\n3.0 × 10⁸ = {fs} × λ\nλ = 3.0 × 10⁸ ÷ {fs}\nλ = {xA} m",
                "b": "Change the frequency to Hz first: 1 MHz is 1 000 000 Hz.\nf = {fs} × 1 000 000\nf = {xF} Hz\nv = f × λ\n3.0 × 10⁸ = {xF} × λ\nλ = 3.0 × 10⁸ ÷ ({xF})\nλ = {xA} m",
                "c": "Change the frequency to Hz first: 1 GHz is 1 000 000 000 Hz. The answer comes out in metres; multiply by 100 for cm.\n"
                     "f = {fs} × 1 000 000 000\nf = {xF} Hz\nv = f × λ\n3.0 × 10⁸ = {xF} × λ\nλ = 3.0 × 10⁸ ÷ ({xF})\nλ = {xL} m\nλ = {xL} × 100\nλ = {xA} cm"},
     lambda v: {"xF": wn(v["F"]), "xL": wn(3e8 / v["F"])})

v = []
for band, what, l, e, nm in [(0, "green light", 5.0, -7, 0), (0, "x-rays", 1.0, -10, 0), (0, "ultraviolet radiation", 1.5, -7, 0),
                             (0, "red light", 7.5, -7, 0), (0, "infrared radiation", 1.2, -5, 0), (0, "gamma rays", 3.0, -12, 0),
                             (1, "orange light", 600, 0, 1), (1, "violet light", 400, 0, 1), (1, "green light", 500, 0, 1),
                             (1, "red light", 750, 0, 1), (1, "ultraviolet radiation", 300, 0, 1), (1, "ultraviolet radiation", 250, 0, 1)]:
    L = l * 10 ** e if not nm else l * 1e-9
    v.append({"band": band, "what": what, "x": l, "ls": sf(l, e) + " m" if not nm else num(l) + " nm", "L": L, "F": r6(3e8 / L), "answer": r6(3e8 / L)})
for what, F_m, F_e in [("orange light", 5.0, 14), ("violet light", 7.5, 14), ("green light", 6.0, 14), ("red light", 4.0, 14),
                       ("ultraviolet radiation", 1.0, 15), ("ultraviolet radiation", 1.2, 15)]:
    F = F_m * 10 ** F_e
    v.append({"band": 2, "what": what, "x": F_m, "fs": sf(F_m, F_e), "F": F, "L": r6(3e8 / F), "answer": r6(3e8 / F * 1e9)})
for vv in v:
    w = vv["what"][0].upper() + vv["what"][1:] + (" have" if vv["what"].endswith("s") else " has")
    if vv["band"] < 2:
        vv["q"] = "%s a wavelength of %s%s. Electromagnetic waves travel at 3.0 × 10⁸ m/s. Calculate the frequency." % (w, vv["ls"], " (1 nm = 10⁻⁹ m)" if vv["band"] == 1 else "")
        vv["u"] = "Hz"
    else:
        vv["q"] = "%s a frequency of %s Hz. Electromagnetic waves travel at 3.0 × 10⁸ m/s. Calculate the wavelength in nm (1 nm = 10⁻⁹ m)." % (w, vv["fs"])
        vv["u"] = "nm"
numeric("S23-17", "P3.7", 2, "{q}", "{u}", v,
        "",   # worked working for each band: work() below
        ["frequency", "wavelength", "electromagnetic wave", "standard form"],
        wrong_from=["L/300000000", "300000000*L", "300000000/x", "300000000/(x*0.000001)", "300000000/(x*0.001)", "300000000/F", "F/300000000", "300000000/F*1000000"])
split("S23-17", lambda v: v["band"], notes=("wavelength in m", "wavelength in nm", "answer in nm"), levels=(1, 2, 3))
work("S23-17", {"a": "v = f × λ\n3.0 × 10⁸ = f × {xL}\nf = 3.0 × 10⁸ ÷ ({xL})\nf = {xA} Hz\nCheck the power of ten: visible light is about 10¹⁴ Hz, and shorter wavelengths give higher frequencies.",
                "b": "Change nm to m first: 1 nm = 10⁻⁹ m.\nλ = {x} × 10⁻⁹\nλ = {xL} m\nv = f × λ\n3.0 × 10⁸ = f × {xL}\nf = 3.0 × 10⁸ ÷ ({xL})\nf = {xA} Hz\nCheck the power of ten: visible light is about 10¹⁴ Hz.",
                "c": "The wavelength comes out in metres. Then change m to nm: multiply by 10⁹.\nv = f × λ\n3.0 × 10⁸ = {fs} × λ\nλ = 3.0 × 10⁸ ÷ ({fs})\nλ = {xL} m\nλ = {xL} × 10⁹\nλ = {xA} nm\nLight has a wavelength of a few hundred nm."},
     lambda v: {"xL": v["ls"][:-2] if v["band"] == 0 else wn(v["L"])})

v = []
for band, sp, f, fu in [(0, 340, 170, "Hz"), (0, 340, 680, "Hz"), (0, 330, 110, "Hz"), (0, 340, 85, "Hz"), (0, 330, 1320, "Hz"), (0, 340, 500, "Hz"),
                        (1, 340, 1.7, "kHz"), (1, 330, 3.3, "kHz"), (1, 340, 2, "kHz"), (1, 330, 1.5, "kHz"), (1, 340, 3.4, "kHz"), (1, 330, 2.2, "kHz"),
                        (2, 340, 8.5, "kHz"), (2, 330, 5.5, "kHz"), (2, 340, 6.8, "kHz"), (2, 330, 11, "kHz"), (2, 340, 17, "kHz"), (2, 330, 2.75, "kHz")]:
    F = f * (1000 if fu == "kHz" else 1)
    cm = band == 2
    v.append({"band": band, "v": sp, "f": f, "fs": num(f), "fu": fu, "F": F, "u": "cm" if cm else "m",
              "gw": " Give your answer in cm." if cm else "", "answer": r6(sp / F * (100 if cm else 1))})
numeric("S23-18", "P3.7", 1, "A sound wave in air has a frequency of {fs} {fu}. The speed of sound in air is {v} m/s. Calculate the wavelength.{gw}", "{u}", v,
        "Change kHz to Hz first (× 1000). Then substitute into v = f × λ and divide the speed by the frequency. The answer is in metres (× 100 for cm).",
        ["wavelength", "frequency", "sound", "wave speed"], wrong_from=["f/v", "v*f", "v/f", "F/v", "v/F", "v/f*100"])
split("S23-18", lambda v: v["band"], notes=("frequency in Hz", "frequency in kHz", "kHz, answer in cm"))
work("S23-18", {"a": "v = f × λ\n{v} = {fs} × λ\nλ = {v} ÷ {fs}\nλ = {xA} m",
                "b": "Change kHz to Hz first: 1 kHz is 1000 Hz.\nf = {fs} × 1000\nf = {xF} Hz\nv = f × λ\n{v} = {xF} × λ\nλ = {v} ÷ {xF}\nλ = {xA} m",
                "c": "Change kHz to Hz first (× 1000). The answer comes out in metres; multiply by 100 for cm.\n"
                     "f = {fs} × 1000\nf = {xF} Hz\nv = f × λ\n{v} = {xF} × λ\nλ = {v} ÷ {xF}\nλ = {xL} m\nλ = {xL} × 100\nλ = {xA} cm"},
     lambda v: {"xF": wn(v["F"]), "xL": wn(v["v"] / v["F"])})

v = []
for sp, t in [(340, 1.5), (330, 0.8), (340, 2), (330, 1.2), (340, 0.5), (330, 3)]:
    v.append({"band": 0, "v": sp, "t": t, "ts": num(t), "d": 0, "u": "m", "answer": r6(sp * t / 2),
              "q": "A student stands in front of a cliff and claps once. The echo returns %s s later. The speed of sound in air is %d m/s. How far is the student from the cliff?" % (num(t), sp)})
for sp, d in [(340, 85), (330, 165), (340, 255), (330, 99), (340, 51), (330, 198)]:
    v.append({"band": 1, "v": sp, "t": 0, "d": d, "u": "s", "answer": r6(2 * d / sp),
              "q": "A student stands %d m from a large wall and claps once. The speed of sound in air is %d m/s. How long does the echo take to return?" % (d, sp)})
for sp, t in [(1500, 80), (1500, 120), (1500, 400), (1480, 50), (1500, 240), (1500, 40)]:
    v.append({"band": 2, "v": sp, "t": t, "d": 0, "u": "m", "answer": r6(sp * t / 1000 / 2),
              "q": "A ship sends a pulse of sound straight down to the sea bed. The echo returns %d ms later. The speed of sound in sea water is %s m/s. How deep is the sea bed below the ship?" % (t, num(sp))})
numeric("S23-19", "P3.7", 2, "{q}", "{u}", v,
        "An echo travels to the surface and back, so the sound covers twice the distance to it. Change ms to s first. Then speed = distance ÷ time: substitute the speed and the time (or the doubled distance), and rearrange.",
        ["echo", "speed of sound", "reflection"], wrong_from=["v*t", "v/t", "2*v*t", "d/v", "v/d", "d*v", "v*t/2", "v*t/1000"])
split("S23-19", lambda v: v["band"], notes=("distance to a cliff", "time for an echo", "sonar time in ms"), levels=(2, 2, 3))
work("S23-19", {"a": "An echo travels to the cliff and back, so the sound covers twice the distance to it.\n"
                     "speed = distance ÷ time\n{v} = distance ÷ {ts}\ndistance = {v} × {ts}\ndistance = {xD} m\nto the cliff = {xD} ÷ 2\nto the cliff = {xA} m",
                "b": "An echo travels to the wall and back, so the sound covers twice the distance to it.\n"
                     "distance = 2 × {d}\ndistance = {xD} m\nspeed = distance ÷ time\n{v} = {xD} ÷ time\ntime = {xD} ÷ {v}\ntime = {xA} s",
                "c": "Change ms to s first: divide by 1000. The echo travels down and back up, so the sound covers twice the depth.\n"
                     "time = {t} ÷ 1000\ntime = {xT} s\nspeed = distance ÷ time\n{v} = distance ÷ {xT}\ndistance = {v} × {xT}\ndistance = {xD} m\ndepth = {xD} ÷ 2\ndepth = {xA} m"},
     lambda v: {"xT": wn(v["t"] / 1000), "xD": wn(2 * v["d"] if v["band"] == 1 else 2 * v["answer"])})

cols("S23-20", "P3.7", 2, "A student sees a firework explode and hears the bang 2.0 s later. Choose one answer in each column.",
     [("The speed of light in air is about", [
         o("3 × 10⁸ m/s", True),
         o("340 m/s", why="340 m/s is the speed of sound in air. Light is almost a million times faster: about 3 × 10⁸ m/s."),
         o("1.5 × 10³ m/s", why="1.5 × 10³ m/s (1500 m/s) is about the speed of sound in water. Light travels far faster: about 3 × 10⁸ m/s, the speed of all electromagnetic waves."),
         o("34 m/s", why="That is about the speed of a fast car. Light travels at about 3 × 10⁸ m/s.")]),
      ("The speed of sound in air is about", [
         o("340 m/s", True),
         o("3 × 10⁸ m/s", why="That is the speed of light. If sound were that fast, the bang would arrive with the flash."),
         o("1.5 × 10³ m/s", why="1.5 × 10³ m/s (1500 m/s) is about the speed of sound in water. In air, sound is slower: about 340 m/s."),
         o("34 m/s", why="Sound is about ten times faster than that: about 340 m/s.")]),
      ("So the firework is about", [
         o("680 m away", True),
         o("170 m away", why="That is 340 ÷ 2. From speed = distance ÷ time, the distance is 340 × 2.0, which is 680 m."),
         o("340 m away", why="That halves 340 × 2.0 as if it were an echo. The bang travels one way only: 340 × 2.0 = 680 m."),
         o("6 × 10⁸ m away", why="That uses the speed of light. The 2.0 s delay is the time the sound takes: 340 × 2.0 = 680 m.")])],
     "Light (an electromagnetic wave) travels at about 3 × 10⁸ m/s, so the flash arrives almost at once. Sound in air travels at about 340 m/s, so the bang takes 2.0 s.\nspeed = distance ÷ time\n340 = distance ÷ 2.0\ndistance = 340 × 2.0\ndistance = 680 m",
     ["speed of light", "speed of sound"])

v = []
for f, fu in [(200, "kHz"), (250, "kHz"), (625, "kHz"), (500, "kHz"), (1, "MHz"), (1.25, "MHz")]:
    F = f * (1e6 if fu == "MHz" else 1e3)
    v.append({"f": f, "fu": fu, "F": F, "answer": r6(1 / F)})
numeric("S23-22", "P3.7", 3, "A radio station broadcasts at a frequency of {f} {fu}. Calculate the time period of its radio waves.", "s", v,
        "Change the frequency to Hz first: 1 kHz is 1000 Hz and 1 MHz is 1 000 000 Hz.\nf = {f} × {mul}\nf = {xF} Hz\nf = 1 ÷ T\n{xF} = 1 ÷ T\nT = 1 ÷ {xFb}\nT = {xA} s\nA tiny time is right for radio waves.",
        ["time period", "frequency", "megahertz", "standard form"], wrong_from=["1/f", "F", "1/(f*1000)", "1/(f*1000000)", "f*1000000", "300000000/F"])
work("S23-22", items[-1]["feedback"], lambda v: {"mul": "1 000 000" if v["fu"] == "MHz" else "1000", "xF": wn(v["F"]), "xFb": wb(v["F"])})

twotier("S23-23", "P3.7", 3, "A sound wave passes from air into water. Its speed rises from 340 m/s to 1500 m/s. Its frequency stays the same.",
        "What happens to its wavelength?",
        [o("It increases", True),
         o("It decreases", why="v = f × λ. The speed rises and the frequency stays the same, so the wavelength rises."),
         o("It stays the same", why="v = f × λ. The speed changes and the frequency doesn't, so the wavelength must change.")],
        "Why?",
        [o("v = f × λ: v gets bigger while f is unchanged.", True, sup="It increases"),
         o("The frequency is set by the source, so λ cannot change.", why="The frequency is set by the source, but the speed isn't: it rises in water. v = f × λ, so λ rises too.", sup="It stays the same"),
         o("Water is denser, so the waves are squashed together.", why="Sound travels faster in water than in air. With f fixed, v = f × λ means λ gets bigger.", sup="It decreases"),
         o("v = f × λ, so a faster wave has a shorter λ.", why="In v = f × λ, if v gets bigger and f stays the same, λ must get bigger too: a faster wave with the same f has a longer λ.", sup="It decreases")],
        "When a wave crosses into a new material its frequency stays the same. v = f × λ, so with f fixed a faster wave has a longer wavelength: in water, 1500 ÷ 340 ≈ 4.4 times longer.",
        ["wavelength", "wave speed", "frequency", "sound"], not_with=["S23-05"])

v = []
for sp, fk, F in [(340, "2", 2000), (330, "1.5", 1500), (340, "0.5", 500)]:
    v.append({"v": sp, "fk": fk, "F": num(F), "Fk": fk})
mcq("S23-24", "P3.7", 1, "A sound wave in air has a frequency of {fk} kHz. The speed of sound in air is {v} m/s. Which calculation gives its wavelength in metres?",
    [o("{v} ÷ {F}", True),
     o("{F} ÷ {v}", why="That is upside down. From {v} = {F} × λ, divide {v} by {F}."),
     o("{v} ÷ {Fk}", why="The frequency must be in Hz: {fk} kHz = {F} Hz."),
     o("{Fk} ÷ {v}", why="Two slips: that is upside down, and the frequency must be in Hz: {fk} kHz = {F} Hz.")],
    "Change the frequency to Hz: {fk} kHz = {F} Hz.\nv = f × λ\n{v} = {F} × λ\nλ = {v} ÷ {F}\nThe answer is in metres.",
    ["wavelength", "frequency", "sound", "rearranging"], variants=v, not_with=["S23-63", "S23-18"])

spot("S23-25", "P3.7", 2, "A radio station broadcasts at 100 MHz. A student works out the wavelength. Electromagnetic waves travel at 3.0 × 10⁸ m/s.",
     ["f = 100 × 10³", "f = 100 000 Hz", "v = f × λ", "3.0 × 10⁸ = 100 000 × λ", "λ = (3.0 × 10⁸) ÷ 100 000", "λ = 3000 m"], 0,
     [o("f = 100 × 10⁶", True),
      o("f = 100 ÷ 10⁶", why="Mega means a million times bigger, so multiply: 100 MHz = 100 × 10⁶ Hz."),
      o("f = 100 × 10⁹", why="10⁹ is giga. Mega is 10⁶: 100 MHz = 100 × 10⁶ Hz."),
      o("f = 100 ÷ 10⁹", why="Mega means multiply by 10⁶: 100 MHz = 100 × 10⁶ Hz.")],
     "1 MHz is 10⁶ Hz.\nf = 100 × 10⁶\nf = 1.0 × 10⁸ Hz\nv = f × λ\n3.0 × 10⁸ = (1.0 × 10⁸) × λ\nλ = (3.0 × 10⁸) ÷ (1.0 × 10⁸)\nλ = 3.0 m\nNot converting MHz is the most common way to lose the mark.",
     ["wavelength", "megahertz", "frequency"], carried=[1, 3, 4, 5])

spot("S23-26", "P3.7", 2, "A student claps in front of a cliff and hears the echo 1.2 s later. The speed of sound in air is 340 m/s. She works out the distance to the cliff.",
     ["Speed = distance ÷ time", "340 = distance ÷ 1.2", "Distance there and back = 340 × 1.2", "= 408 m", "Distance to cliff = 408 × 2", "= 816 m"], 4,
     [o("Distance to cliff = 408 ÷ 2", True),
      o("Distance to cliff = 340 ÷ 2", why="340 is the speed, not a distance. Halve the distance there and back: 408 ÷ 2."),
      o("Distance to cliff = 408 ÷ 1.2", why="408 ÷ 1.2 just gives the speed back. The sound went there and back, so halve 408."),
      o("Distance to cliff = 340 ÷ 1.2", why="That divides the speed by the time, which gives no distance. Halve the there-and-back distance: 408 ÷ 2.")],
     "The echo travels to the cliff and back, so the cliff is half of 408 m away: 204 m. A common mistake is forgetting to halve.",
     ["echo", "speed of sound", "reflection"], carried=[5])

spot("S23-27", "P3.7", 3, "Light has a wavelength of 6.0 × 10⁻⁷ m. Its speed is 3.0 × 10⁸ m/s. A student works out its frequency.",
     ["v = f × λ", "3.0 × 10⁸ = f × (6.0 × 10⁻⁷)", "f = (3.0 × 10⁸) ÷ (6.0 × 10⁻⁷)", "f = 5.0 Hz"], 3,
     [o("f = 5.0 × 10¹⁴ Hz", True),
      o("f = 5.0 × 10⁻¹⁵ Hz", why="Dividing by 10⁻⁷ is the same as multiplying by 10⁷, so the power goes up. 3.0 ÷ 6.0 is 0.5, and 0.5 × 10¹⁵ is 5.0 × 10¹⁴."),
      o("f = 2.0 × 10¹⁴ Hz", why="6.0 ÷ 3.0 = 2.0 is upside down. The line above divides 3.0 by 6.0, which gives 0.5."),
      o("f = 2.0 × 10⁻¹⁵ Hz", why="That is the wavelength ÷ the speed, upside down. The line above gives 5.0 × 10¹⁴ Hz.")],
     "f = (3.0 × 10⁸) ÷ (6.0 × 10⁻⁷)\nf = 0.5 × 10¹⁵\nf = 5.0 × 10¹⁴ Hz\nPut standard form into the calculator with the ×10ˣ key, and check the size: visible light is about 10¹⁴ Hz, not 5 Hz.",
     ["frequency", "standard form", "electromagnetic wave"], not_with=["S23-17"])

# ---------------- S23 Spot the error practice set ----------------
spot("S23-61", "P3.5", 2, "Ripples in a tank have a frequency of 6 Hz and a wavelength of 4 cm. A student works out their speed in m/s.",
     ["v = f × λ", "= 6 × 0.4", "= 2.4 m/s"], 1,
     [o("= 6 × 0.04", True),
      o("= 6 × 400", why="To go from cm to m, divide by 100: 4 cm = 0.04 m."),
      o("= 6 × 0.004", why="That divides by 1000, which is for mm. 4 cm is 0.04 m (4 ÷ 100)."),
      o("= 6 × 40", why="That multiplies 4 by 10. To go from cm to m, divide by 100: 4 cm = 0.04 m.")],
     "There are 100 cm in a metre.\nλ = 4 ÷ 100\nλ = 0.04 m\nv = f × λ\nv = 6 × 0.04\nv = 0.24 m/s\nRipples moving at 2.4 m/s would be fast for a tank.",
     ["wave speed", "wavelength", "units"], carried=[2], practice=True)

spot("S23-62", "P3.6", 2, "A wave has a time period of 0.5 ms. A student works out its frequency.",
     ["T = 0.5 ms", "= 0.0005 s", "f = 1 ÷ T", "f = 1 ÷ 0.0005", "= 200 Hz"], 4,
     [o("= 2000 Hz", True),
      o("= 20 000 Hz", why="1 ÷ 0.0005 is 2000. Check by multiplying back: 2000 × 0.0005 = 1."),
      o("= 0.002 Hz", why="That is 0.0005 × 4, not 1 ÷ 0.0005. Dividing 1 by a small number gives a big number: 2000 Hz."),
      o("= 500 Hz", why="500 Hz has a period of 0.002 s, not 0.0005 s. 1 ÷ 0.0005 = 2000 Hz.")],
     "f = 1 ÷ T\nf = 1 ÷ 0.0005\nf = 2000 Hz\nCheck: 2000 waves each lasting 0.0005 s fill exactly 1 s.",
     ["frequency", "time period", "millisecond"], practice=True)

spot("S23-63", "P3.7", 2, "A sound in air has a frequency of 1.7 kHz. The speed of sound in air is 340 m/s. A student works out its wavelength.",
     ["v = f × λ", "340 = 1.7 × λ", "λ = 340 ÷ 1.7", "λ = 200 m"], 1,
     [o("340 = 1700 × λ", True),
      o("1700 = 340 × λ", why="That swaps the speed and the frequency. In v = f × λ the speed, 340, goes on its own."),
      o("340 = 17 000 × λ", why="1 kHz is 1000 Hz, so 1.7 kHz is 1700 Hz, not 17 000 Hz."),
      o("17 000 = 340 × λ", why="Two slips: 1.7 kHz is 1700 Hz, and the speed, 340, goes on its own in v = f × λ.")],
     "Change kHz to Hz first.\nf = 1.7 × 1000\nf = 1700 Hz\nv = f × λ\n340 = 1700 × λ\nλ = 340 ÷ 1700\nλ = 0.20 m\nA sound wavelength of 200 m should look wrong.",
     ["wavelength", "kilohertz", "sound"], carried=[2, 3], practice=True, not_with=["S23-18", "S23-24"])

spot("S23-64", "P3.5", 2, "A student explains what happens to light as it enters a glass block.",
     ["Light travels from air into glass.", "Its speed falls.", "Its frequency stays the same.",
      "So its wavelength increases and its time period stays the same."], 3,
     [o("So its wavelength decreases and its time period stays the same.", True),
      o("So its wavelength decreases and its time period decreases.", why="The wavelength part is right. But f = 1 ÷ T and the frequency stays the same, so the time period stays the same too."),
      o("So its wavelength stays the same and its time period stays the same.", why="The time period part is right, but v = f × λ: with v falling and f fixed, λ must fall too."),
      o("So its wavelength stays the same and its time period decreases.", why="Both parts are wrong: in v = f × λ, λ falls as v falls with f fixed. T stays the same because f does (T is 1 ÷ f).")],
     "v = f × λ. The frequency stays the same, so when the speed falls the wavelength falls in proportion.\nf = 1 ÷ T, so the time period stays the same as well.",
     ["wavelength", "wave speed", "frequency", "time period"], practice=True)
