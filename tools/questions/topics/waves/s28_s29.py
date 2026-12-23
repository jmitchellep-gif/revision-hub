# Waves stars S28 (Refraction and refractive index: P3.17, P3.18, P3.19) and S29 (Total internal reflection: P3.20, P3.21, P3.22).
# Exec'd by build_topic.py with the qlib helpers (o, mcq, multi, cols, typed, twotier, spot, numeric, split, items).
# Original questions; misconceptions from the private exam analysis (examiner comments). Rules: data/questions/README.md.
# Angles are always measured from the normal. The page can't draw ray diagrams, so stems describe them in words.
import math as _m
import json as _json
import re as _re


def _sin(d):
    return _m.sin(_m.radians(d))


def _asin(x):
    return _m.degrees(_m.asin(x))


def r6(x):
    return round(x, 6)


_WSUP = str.maketrans("0123456789-", "⁰¹²³⁴⁵⁶⁷⁸⁹⁻")


def wn(x, p=3):
    """A number for worked working, shown the way the page shows answers: 3 significant figures,
    standard form for very big or very small numbers, a space in numbers of 10 000 and over."""
    x = float("%.12g" % x)
    a = abs(x)
    if a and (a >= 1e6 or a < 1e-3):
        e = _m.floor(_m.log10(a))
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


def _s4(d):
    """sin d to 4 significant figures, as a student writes it down (3 can shift the last figure of the answer)."""
    return float("%.4g" % _sin(d))


def wn4(x):
    """A sine or a step to 4 significant figures, trailing zeros kept (0.7660)."""
    return "%#.4g" % x


def _same(x, v):
    """A step worked from rounded values must still give the answer as shown."""
    assert wn(x) == wn(v["answer"]), (wn(x), v)
    return x


def _far(v, keys):
    """Every common wrong method must land well away from the answer (more than 2%), or the variant is not used."""
    a = v["answer"]
    for k in keys:
        assert abs(v[k] - a) > 0.02 * abs(a), (v, k)
    return v


# =====================================================================
# S28 Refraction and refractive index
# =====================================================================

# ---------------- P3.17 practical: refraction in rectangular blocks, semicircular blocks and prisms ----------------
mcq("S28-01", "P3.17", 1, "A ray of light passes from air into a rectangular glass block. The angle of incidence is 40°. What happens to the ray as it enters the glass?",
    [o("It slows down and bends towards the normal.", True),
     o("It slows down and bends away from the normal.", why="It does slow down, but slowing down as it enters makes it bend towards the normal. It bends away from the normal when it speeds up leaving the glass."),
     o("It speeds up and bends towards the normal.", why="It does bend towards the normal, but light travels more slowly in glass than in air, so it slows down."),
     o("It speeds up and bends away from the normal.", why="That is what happens when light leaves glass. Going in, it slows down and bends towards the normal.")],
    "Going from air into glass, light slows down and bends towards the normal, so the angle of refraction is smaller than the angle of incidence.",
    ["refraction", "normal", "angle of incidence"], not_with=["S28-02"])

cols("S28-02", "P3.17", 2, "A ray of light enters one side of a rectangular glass block at an angle of incidence of 30°. It crosses the block and leaves through the opposite side into the air. Describe the ray at each side. Choose one answer in each column.",
     [("Where it enters the block", [o("Bends towards the normal", True),
                                     o("Bends away from the normal", why="Going into glass the light slows down, so it bends towards the normal."),
                                     o("Does not change direction", why="It would only go straight on if it travelled along the normal. At 30° it bends.")]),
      ("Where it leaves the block", [o("Bends away from the normal", True),
                                     o("Bends towards the normal", why="Leaving glass the light speeds up, so it bends away from the normal. Examiners often see rays drawn bending the wrong way here."),
                                     o("Does not change direction", why="It meets the far side at an angle to the normal, so it bends as it leaves.")])],
     "Into glass: slows down, bends towards the normal. Out of glass: speeds up, bends away from the normal. With parallel sides the ray comes out parallel to the ray that went in.",
     ["refraction", "normal"], not_with=["S28-01"])

twotier("S28-03", "P3.17", 2, "A ray of light meets the side of a rectangular glass block along the normal, so its angle of incidence is 0°.",
        "What happens to the ray as it enters the glass?",
        [o("It goes straight on", True),
         o("It bends towards the normal", why="It is already travelling along the normal, so there is no angle to bend through. It goes straight on."),
         o("It bends away from the normal", why="A ray along the normal doesn't change direction, whichever way it crosses the boundary.")],
        "Why?",
        [o("It slows down, and the ray is already along the normal.", True, sup="It goes straight on"),
         o("It keeps the same speed, so it goes straight along the normal.", why="It still slows down in glass. Only its direction stays the same.", sup="It goes straight on"),
         o("It slows down, so it must bend towards the normal.", why="Slowing down only changes the direction if the ray meets the boundary at an angle. Along the normal it goes straight on.", sup="It bends towards the normal"),
         o("It speeds up, so it must bend away from the normal.", why="Light slows down in glass. And a ray along the normal goes straight on.", sup="It bends away from the normal")],
        "A ray along the normal (angle of incidence 0°) still changes speed, but it doesn't change direction. Every other ray bends.",
        ["normal", "refraction", "angle of incidence"])

mcq("S28-04", "P3.17", 2, "A ray of light passes through a rectangular glass block. It enters one side at an angle of incidence of 50° and leaves through the opposite side, which is parallel. How does the ray that leaves compare with the ray that went in?",
    [o("It is parallel to the incident ray and shifted sideways.", True),
     o("It is parallel to the incident ray and in line with it.", why="The ray bends inside the block, so it comes out further along. It is parallel to the incident ray, but shifted sideways."),
     o("It is at an angle to the incident ray and shifted sideways.", why="The two sides are parallel, so the bend going out exactly undoes the bend going in. The ray comes out parallel to the incident ray."),
     o("It is at an angle to the incident ray and in line with it.", why="It comes out parallel to the incident ray (the sides are parallel), and shifted sideways (it bent inside the block).")],
    "With parallel sides, the ray bends towards the normal going in and away by the same amount coming out, so it leaves parallel to the incident ray but shifted sideways.",
    ["refraction", "rectangular block"])

cols("S28-05", "P3.17", 2, "A ray of light enters a semicircular glass block through its curved side, aimed at the centre of the flat side. It then leaves through the flat side into the air at a small angle of incidence. Describe the ray at each side. Choose one answer in each column.",
     [("At the curved side", [o("Does not change direction", True),
                              o("Bends towards the normal", why="Aimed at the centre, the ray travels along a radius, which is the normal to the curved side. So it doesn't bend there."),
                              o("Bends away from the normal", why="Aimed at the centre, the ray travels along a radius, which is the normal to the curved side. So it doesn't bend there.")]),
      ("At the flat side", [o("Bends away from the normal", True),
                            o("Bends towards the normal", why="Going from glass into air the light speeds up, so it bends away from the normal."),
                            o("Does not change direction", why="It meets the flat side at an angle to the normal, so it bends as it leaves.")])],
     "Aimed at the centre, the ray enters the curved side along a radius (the normal), so it doesn't bend. All the bending happens at the flat side, where it leaves the glass and bends away from the normal.",
     ["refraction", "semicircular block", "normal"], not_with=["S28-06"])

mcq("S28-06", "P3.17", 2, "A ray of light is aimed at the centre of the flat side of a semicircular glass block, entering through the curved side. Why doesn't the ray change direction at the curved side?",
    [o("It travels along a radius, which is the normal to the curved side.", True),
     o("It meets the curved side at a small angle, so it bends too little to see.", why="Aimed at the centre, its angle of incidence is exactly 0°, not just small: it travels along a radius, which is the normal, so it doesn't bend at all."),
     o("It slows down only at a flat side, never at a curved side.", why="Light slows down when it enters glass through any surface. It doesn't bend here because it travels along the normal."),
     o("Light bends as it leaves glass, not as it enters it.", why="Light bends going in as well as coming out, unless it travels along the normal.")],
    "The normal to a curved surface is the radius. A ray aimed at the centre travels along a radius, so its angle of incidence is 0° and it doesn't bend at the curved side.",
    ["semicircular block", "normal"], not_with=["S28-05"])

twotier("S28-07", "P3.17", 3, "A ray of light passes through a triangular glass prism. Inside the prism, it meets the second face at an angle of incidence of 20° and leaves into the air.",
        "What happens to the ray as it leaves the prism?",
        [o("It bends away from the normal", True),
         o("It bends towards the normal", why="Leaving glass the light speeds up, so it bends away from the normal. Examiners report most students drawing it bending the wrong way here."),
         o("It is totally internally reflected", why="At only 20° the angle of incidence is well below the critical angle of glass (about 42°), so the ray leaves the prism."),
         o("It goes straight on without bending", why="It meets the face at 20° to the normal, not along it, so it bends.")],
        "Why?",
        [o("It speeds up as it goes from glass into air.", True, sup="It bends away from the normal"),
         o("It slows down as it goes from glass into air.", why="Light is faster in air than in glass, so it speeds up as it leaves.", sup="It bends towards the normal"),
         o("Light inside glass reflects whenever it meets a face.", why="That only happens above the critical angle. At 20° the ray refracts out.", sup="It is totally internally reflected"),
         o("Its speed is the same inside the prism as in the air.", why="Light is slower in glass than in air. That change of speed is what makes it bend.", sup="It goes straight on without bending")],
        "In a prism the ray bends towards the normal as it enters and away from the normal as it leaves, so it comes out turned towards the thick end (the base) of the prism.",
        ["refraction", "prism", "normal"])

multi("S28-08", "P3.17", 2, "A student traces the path of a ray of light through a glass block. Which of these should she do? Choose all that apply.",
      [o("Draw round the block on the paper.", True),
       o("Mark the path of each ray with two crosses, far apart.", True),
       o("Draw the normal at 90° to the side where the ray enters.", True),
       o("Measure each angle between the ray and the side of the block.", why="Angles of incidence and refraction are measured from the normal, not from the side of the block. This is the commonest measuring mistake."),
       o("Use a torch with a wide beam so the light is easy to see.", why="A wide beam can't be traced accurately. Use a ray box with a narrow slit to give a thin ray."),
       o("Mark the rays with crosses after taking the block away.", why="Once the block is gone the ray goes straight, so there is nothing to trace. Mark the rays while the block is in place.")],
      "Draw round the block, mark each ray with two crosses far apart, take the block away and join the crosses, then draw the normal and measure the angles from it with a protractor.",
      ["normal", "ray box", "angle of incidence"])

typed("S28-09", "P3.17", 1, "A student traces rays through a glass block. Which instrument does she use to measure the angle of incidence and the angle of refraction?", "One word",
      ["protractor", "protractors", "a protractor and a ruler", "ruler and protractor", "protractor and ruler", "a 360 degree protractor", "360 protractor", "180 degree protractor"],
      ["ruler", "metre rule", "metre ruler", "compass", "compasses", "set square", "angle measurer", "angle meter", "tape measure", "pencil", "ray box", "trundle wheel", "calculator"],
      ["protractor", "Protractor", "a protractor", "protracter", "protactor", "protracktor", "pro tractor", "Protractor.", "protractor and ruler", "a protractor to measure the angles", "set square and protractor"],
      ["ruler", "set square", "compass", "angle measurer", "metre rule"],
      "Angles are measured with a protractor, from the normal. Examiners accept any recognisable spelling of protractor.",
      ["protractor", "angle of incidence", "angle of refraction"],
      rw={"ruler": "A ruler measures lengths and draws the normal. Angles are measured with a protractor.",
          "metre rule": "A metre rule measures lengths. Angles are measured with a protractor.",
          "metre ruler": "A metre rule measures lengths. Angles are measured with a protractor.",
          "compass": "Compasses draw circles. Angles are measured with a protractor.",
          "compasses": "Compasses draw circles. Angles are measured with a protractor.",
          "set square": "A set square helps draw a line at 90°, but it can't measure other angles. Use a protractor.",
          "angle measurer": "Give the name of the instrument: a protractor. Examiners accepted only protractor here.",
          "angle meter": "Give the name of the instrument: a protractor.",
          "tape measure": "A tape measure measures lengths. Angles are measured with a protractor.",
          "pencil": "A pencil is used to mark the rays. Angles are measured with a protractor.",
          "ray box": "The ray box makes the ray. Angles are measured with a protractor.",
          "trundle wheel": "A trundle wheel measures long distances. Angles are measured with a protractor.",
          "calculator": "A calculator works out sines. Angles are measured with a protractor."},
      accept_if=[["protractor"]], reject_words=["not", "without"])

mcq("S28-10", "P3.17", 1, "Why does a student use a narrow ray from a ray box, rather than a wide beam from a torch, to trace refraction through a glass block?",
    [o("So the middle of the ray can be marked accurately.", True),
     o("So the angles can be read straight off the ray box.", why="A ray box has no scale. The angles are measured on the tracing with a protractor. A thin ray is used because its centre can be marked accurately."),
     o("So the ray is bright enough to see through the glass.", why="A narrow slit lets through less light, so the ray is dimmer, not brighter. That is why a darkened room helps. A thin ray is used because its centre can be marked accurately."),
     o("So less of the light is reflected by the glass.", why="A narrow ray reflects in the same way. It is used because its path can be marked accurately.")],
    "A thin ray has a clear centre line, so its path can be marked accurately with crosses. A darkened room helps for the same reason.",
    ["ray box", "accuracy"])

v = []
for s in [50, 62, 35, 71, 48, 25]:
    v.append(_far({"s": s, "answer": 90 - s, "w1": s, "w2": 180 - s}, ["w1", "w2"]))
numeric("S28-11", "P3.17", 1, "On a student's tracing, the incident ray makes an angle of {s}° with the side of the glass block. What is the angle of incidence?", "°", v,
        "Angles are measured from the normal, which is at 90° to the side. Angle of incidence = 90° − the angle to the side.",
        ["angle of incidence", "normal"], wrong_from=["w1", "w2"])
work("S28-11", "Angles are measured from the normal, which is at 90° to the side.\nangle of incidence = 90° − {s}°\nangle of incidence = {xA}°")

# ---------------- P3.18 n = sin i / sin r ----------------
v = []
for i, r, mat, m in [(40, 25, "a glass block", "glass"), (50, 30, "a glass block", "glass"), (60, 35, "a glass block", "glass"),
                     (50, 35, "a tank of water", "water"), (40, 26, "a Perspex block", "Perspex"), (30, 19, "a glass block", "glass")]:
    a = _sin(i) / _sin(r)
    v.append(_far({"i": i, "r": r, "mat": mat, "m": m, "how": "The angle of incidence is {}° and the angle of refraction is {}°.".format(i, r), "band": 0,
                   "answer": r6(a), "w1": i / r, "w2": _sin(r) / _sin(i), "w3": _sin(90 - i) / _sin(90 - r)}, ["w1", "w2", "w3"]))
for si, sr, mat, m in [(50, 65, "a glass block", "glass"), (55, 68, "a glass block", "glass"), (30, 55, "a glass block", "glass"),
                       (45, 62, "a glass block", "glass"), (40, 55, "a tank of water", "water")]:
    i, r = 90 - si, 90 - sr
    a = _sin(i) / _sin(r)
    v.append(_far({"i": i, "r": r, "mat": mat, "m": m, "band": 1,
                   "how": "The incident ray makes an angle of {}° with the surface, and the refracted ray makes an angle of {}° with the surface.".format(si, sr),
                   "answer": r6(a), "w1": _sin(si) / _sin(sr), "w2": si / sr, "w3": i / r}, ["w1", "w2", "w3"]))
for g, ai, mat, m in [(25, 40, "a glass block", "glass"), (31, 52, "a glass block", "glass"), (19, 30, "a glass block", "glass"),
                      (28, 45, "a glass block", "glass"), (32, 45, "a tank of water", "water")]:
    a = _sin(ai) / _sin(g)
    v.append(_far({"i": ai, "r": g, "mat": mat, "m": m, "band": 2,
                   "how": "The ray makes an angle of {}° with the normal inside the {}, and {}° with the normal in the air.".format(g, m, ai),
                   "answer": r6(a), "w1": _sin(g) / _sin(ai), "w2": ai / g, "w3": g / ai}, ["w1", "w2", "w3"]))
for x in v:
    x["dir"] = "from {} into air".format(x["mat"]) if x["band"] == 2 else "from air into {}".format(x["mat"])
numeric("S28-12", "P3.18", 1, "A ray of light passes {dir}. {how} Calculate the refractive index of the {m}. Give your answer to 3 significant figures.", "", v,
        "n = sin i ÷ sin r, where i is the angle in air and r is the angle in the {m}, both measured from the normal. Use the sines of the angles, not the angles themselves.",
        ["refractive index", "angle of incidence", "angle of refraction"], wrong_from=["w1", "w2", "w3"])
split("S28-12", lambda x: x["band"], notes=("angles from the normal", "angles given to the surface", "ray leaving the material"))
_N = "n = sin i ÷ sin r\nn = sin {i}° ÷ sin {r}°\nn = {xsi} ÷ {xsr}\nn = {xA}"
work("S28-12", {"a": "i is the angle in air and r is the angle in the {m}, both measured from the normal. Use the sines of the angles, not the angles themselves.\n" + _N,
                "b": "Angles are measured from the normal, which is at 90° to the surface. Then use the sines of the angles, not the angles themselves.\n"
                     "i = 90° − {gi}°\ni = {i}°\nr = 90° − {gr}°\nr = {r}°\n" + _N,
                "c": "i is always the angle in air and r the angle in the {m}, even when the ray is leaving the {m}. Use the sines of the angles, not the angles themselves.\n" + _N},
     lambda v: {"gi": 90 - v["i"], "gr": 90 - v["r"], "xsi": wn4(_s4(v["i"])), "xsr": wn4(_s4(v["r"])), "_": _same(_s4(v["i"]) / _s4(v["r"]), v)})

v = []
for n, i, mat, m in [(1.50, 40, "a glass block", "glass"), (1.50, 60, "a glass block", "glass"), (1.52, 30, "a glass block", "glass"),
                     (1.33, 45, "water", "water"), (1.49, 50, "a Perspex block", "Perspex"), (1.50, 70, "a glass block", "glass")]:
    sr = _sin(i) / n
    v.append(_far({"n": "%.2f" % n, "i": i, "mat": mat, "m": m, "band": 0,
                   "q": "passes from air into {} (refractive index {:.2f}). The angle of incidence is {}°. Calculate the angle of refraction.".format(mat, n, i),
                   "answer": r6(_asin(sr)), "w1": i / n, "w2": sr, "w3": i * n}, ["w1", "w2", "w3"]))
for n, si, mat, m in [(1.50, 55, "a glass block", "glass"), (1.50, 35, "a glass block", "glass"), (1.33, 40, "water", "water"),
                      (1.52, 25, "a glass block", "glass"), (1.49, 30, "a Perspex block", "Perspex")]:
    i = 90 - si
    sr = _sin(i) / n
    v.append(_far({"n": "%.2f" % n, "i": i, "mat": mat, "m": m, "band": 1,
                   "q": "passes from air into {} (refractive index {:.2f}). The incident ray makes an angle of {}° with the surface. Calculate the angle of refraction.".format(mat, n, si),
                   "answer": r6(_asin(sr)), "w1": _asin(_sin(si) / n), "w2": i / n, "w3": si / n}, ["w1", "w2", "w3"]))
for n, g, mat, m in [(1.50, 20, "a glass block", "glass"), (1.50, 25, "a glass block", "glass"), (1.50, 35, "a glass block", "glass"),
                     (1.33, 30, "water", "water"), (1.52, 38, "a glass block", "glass")]:
    sa = n * _sin(g)
    v.append(_far({"n": "%.2f" % n, "i": g, "mat": mat, "m": m, "band": 2,
                   "q": "inside {} (refractive index {:.2f}) meets the surface and passes out into the air. Inside the {}, it makes an angle of {}° with the normal. Calculate the angle between the ray and the normal in the air.".format(mat, n, m, g),
                   "answer": r6(_asin(sa)), "w1": _asin(_sin(g) / n), "w2": g * n, "w3": sa}, ["w1", "w2", "w3"]))
numeric("S28-13", "P3.18", 2, "A ray of light {q} Give your answer to 3 significant figures.", "°", v,
        "n = sin i ÷ sin r, with i the angle in air and r the angle in the material. Rearrange for the sine you need, then use sin⁻¹ (shift sin) to get the angle. The angle in air is always the bigger one.",
        ["refractive index", "angle of refraction", "angle of incidence"], wrong_from=["w1", "w2", "w3"])
split("S28-13", lambda x: x["band"], notes=("angle of incidence given", "angle to the surface given", "ray leaving the material"), levels=(2, 2, 3))
_R = "n = sin i ÷ sin r\n{n} = sin {i}° ÷ sin r\nsin r = sin {i}° ÷ {n}\nsin r = {xsi} ÷ {n}\nsin r = {xsr}\nr = sin⁻¹ {xsr}\nr = {xA}°"
work("S28-13", {"a": "i is the angle in air and r the angle in the {m}. Substitute, rearrange for sin r, then use sin⁻¹ (shift sin) to get the angle.\n" + _R,
                "b": "Angles are measured from the normal, which is at 90° to the surface. Then substitute, rearrange for sin r, and use sin⁻¹ (shift sin).\n"
                     "i = 90° − {gi}°\ni = {i}°\n" + _R,
                "c": "i is always the angle in air, here the unknown, and r the angle in the {m}. Substitute, rearrange for sin i, then use sin⁻¹ (shift sin). The angle in air is always the bigger one.\n"
                     "n = sin i ÷ sin r\n{n} = sin i ÷ sin {i}°\nsin i = {n} × sin {i}°\nsin i = {n} × {xsi}\nsin i = {xsr}\ni = sin⁻¹ {xsr}\ni = {xA}°"},
     lambda v: {"gi": 90 - v["i"], "xsi": wn4(_s4(v["i"])),
                "xsr": wn4(_s4(v["i"]) * float(v["n"]) if v["band"] == 2 else _s4(v["i"]) / float(v["n"])),
                "_": _same(_asin(float(wn4(_s4(v["i"]) * float(v["n"]) if v["band"] == 2 else _s4(v["i"]) / float(v["n"])))), v)})

mcq("S28-14", "P3.18", 1, "A ray of light passes from air into a glass block. The angle of incidence is 55° and the angle of refraction is 33°. Which calculation gives the refractive index of the glass?",
    [o("sin 55° ÷ sin 33°", True),
     o("55 ÷ 33", why="Divide the sines of the angles, not the angles themselves. Examiners often see this mistake: 55 ÷ 33 gives 1.67, but n is 1.50."),
     o("sin 33° ÷ sin 55°", why="That is upside down: it gives less than 1. The angle in air (i, 55°) goes on top: n = sin i ÷ sin r."),
     o("33 ÷ 55", why="Two slips: divide the sines, not the angles, and the angle in air (i, 55°) goes on top: n = sin 55° ÷ sin 33°.")],
    "n = sin i ÷ sin r\n= sin 55° ÷ sin 33°\n= 0.819 ÷ 0.545\n= 1.50\nA refractive index is always more than 1.",
    ["refractive index"], not_with=["S28-18"])

mcq("S28-15", "P3.18", 3, "A ray of light passes from air into a glass block with an angle of incidence of 40° and an angle of refraction of 25°. A student works out the refractive index of the glass as 0.657. What mistake has the student made?",
    [o("Dividing sin r by sin i", True),
     o("Dividing i by r", why="40 ÷ 25 = 1.6, not 0.657. The student did use sines, but the wrong way up."),
     o("Dividing sin i by sin r", why="That is the right method: sin 40° ÷ sin 25° = 1.52, not 0.657. The student turned it upside down."),
     o("Dividing r by i", why="25 ÷ 40 = 0.625, not 0.657. The student did use sines, but the wrong way up.")],
    "The sines were divided the wrong way up: sin 25° ÷ sin 40° gives 0.657.\nn = sin i ÷ sin r\nn = sin 40° ÷ sin 25°\nn = 0.643 ÷ 0.423\nn = 1.52\nA refractive index less than 1 is a sign of this mistake.",
    ["refractive index"], not_with=["S28-12"])

twotier("S28-16", "P3.18", 2, "The same ray of light enters two blocks made of different clear materials, X and Y. The angle of incidence is 45° each time. In block X the angle of refraction is 28°. In block Y it is 32°.",
        "Which block has the larger refractive index?",
        [o("Block X", True),
         o("Block Y", why="Y has the bigger angle of refraction, so the ray bends less in Y. Less bending means a smaller refractive index."),
         o("They have the same refractive index", why="Both have the same angle of incidence, but the angles of refraction are different, so the refractive indices are different.")],
        "Why?",
        [o("For X, sin r is smaller, so sin i ÷ sin r is bigger.", True, sup="Block X"),
         o("Light slows down less in X, so it bends more.", why="Bending more means the light slows down more, not less.", sup="Block X"),
         o("Y has the bigger angle of refraction, so its n is bigger.", why="n = sin i ÷ sin r: a bigger angle of refraction gives a smaller n.", sup="Block Y"),
         o("The angles of incidence match, so n is the same.", why="n depends on both angles. The angles of refraction differ, so n differs.", sup="They have the same refractive index")],
        "n = sin i ÷ sin r. For the same i, a smaller angle of refraction (more bending) gives a larger n.\nX: sin 45° ÷ sin 28° = 1.51.\nY: sin 45° ÷ sin 32° = 1.33.",
        ["refractive index", "angle of refraction"])

multi("S28-17", "P3.18", 2, "Which statements about the refractive index of a material are true? Choose all that apply.",
      [o("It has no unit.", True),
       o("For glass, it is about 1.5.", True),
       o("A larger value means light bends more as it enters from air at the same angle.", True),
       o("It equals the angle of incidence divided by the angle of refraction.", why="It is the sine of one divided by the sine of the other: n = sin i ÷ sin r. Dividing the angles gives the wrong value."),
       o("It is the same for every transparent material.", why="Each material has its own value: about 1.33 for water and about 1.5 for glass."),
       o("For glass, it is less than 1.", why="Light bends towards the normal going into glass, so sin i is bigger than sin r and n is more than 1.")],
      "n = sin i ÷ sin r. It is a ratio, so it has no unit. Light bends towards the normal going into any material from air, so n is always more than 1: about 1.33 for water and 1.5 for glass.",
      ["refractive index"])

spot("S28-18", "P3.18", 2, "A ray of light passes from air into a glass block. The angle of incidence is 50° and the angle of refraction is 30°. A student calculates the refractive index of the glass.",
     ["n = sin i ÷ sin r", "= 50 ÷ 30", "= 1.67"], 1,
     [o("= sin 50° ÷ sin 30°", True),
      o("= sin 30° ÷ sin 50°", why="That is upside down: it gives 0.653, less than 1. The angle in air, 50°, goes on top."),
      o("= sin (50° ÷ 30°)", why="Take the sine of each angle first, then divide."),
      o("= sin (30° ÷ 50°)", why="Two slips: take the sine of each angle separately, and the angle in air, 50°, goes on top.")],
     "The first line is right, but the student divided the angles, not their sines.\nn = sin 50° ÷ sin 30°\n= 0.766 ÷ 0.500\n= 1.53",
     ["refractive index"], carried=[2], not_with=["S28-14", "S28-12"])

spot("S28-19", "P3.18", 3, "A ray of light passes from air into a glass block with a refractive index of 1.50. The angle of incidence is 40°. A student calculates the angle of refraction.",
     ["n = sin i ÷ sin r", "1.50 = sin 40° ÷ sin r", "sin r = 1.50 × sin 40°", "sin r = 0.964", "r = 74.6°"], 2,
     [o("sin r = sin 40° ÷ 1.50", True),
      o("sin r = 1.50 ÷ sin 40°", why="That gives 2.33 (1.50 ÷ 0.643), and no sine can be more than 1. Rearranging 1.50 = sin 40° ÷ sin r makes sin r equal to sin 40° ÷ 1.50."),
      o("r = sin 40° ÷ 1.50", why="sin 40° ÷ 1.50 gives sin r, not r. You then need sin⁻¹ to find the angle."),
      o("r = 1.50 ÷ sin 40°", why="Two slips: this is upside down, and it gives sin r, not r.")],
     "n = sin i ÷ sin r\n1.50 = sin 40° ÷ sin r\nsin r = sin 40° ÷ 1.50\nsin r = 0.643 ÷ 1.50\nsin r = 0.429\nr = sin⁻¹ 0.429\nr = 25.4°\nAn angle of refraction bigger than the angle of incidence should look wrong for light entering glass.",
     ["refractive index", "angle of refraction", "rearranging"], carried=[3, 4], not_with=["S28-13"])

# ---------------- P3.19 practical: refractive index of glass ----------------
GR = lambda x, y: dict(kind="line", xlabel="sin r", ylabel="sin i", xmax=0.8, xstep=0.1, ymax=1.0, ystep=0.1, lines=[dict(pts=[[0, 0], ["{hx}", "{hy}"], ["{x}", "{y}"]])])
v = []
for x, y in [(0.6, 0.9), (0.5, 0.8), (0.5, 0.7), (0.54, 0.9), (0.4, 0.7)]:
    v.append(_far({"x": x, "y": y, "hx": round(x / 2, 2), "hy": round(y / 2, 2), "answer": r6(y / x), "w1": x / y, "w2": y}, ["w1", "w2"]))
numeric("S28-20", "P3.19", 3, "A student measures the angle of refraction for several angles of incidence. The graph shows her line of best fit for sin i against sin r. Use the graph to find the refractive index of the glass.", "", v,
        "n = sin i ÷ sin r, so on a graph of sin i (up) against sin r (across) the gradient is n.\nUse a big triangle: gradient = change in sin i ÷ change in sin r.",
        ["refractive index", "gradient"], wrong_from=["w1", "w2"], tol=dict(abs=0.04), graph=GR(0, 0), not_with=["S28-22", "S28-21"])
work("S28-20", "n = sin i ÷ sin r, so on a graph of sin i (up) against sin r (across) the gradient is n. Use a big triangle, from the origin to a point far along the line such as ({x}, {y}).\n"
     "gradient = change in sin i ÷ change in sin r\ngradient = {y} ÷ {x}\ngradient = {xA}\nn = {xA}")

v = []
for x, y in [(0.9, 0.6), (0.8, 0.5), (0.9, 0.54), (0.7, 0.5), (0.7, 0.44)]:
    v.append(_far({"x": x, "y": y, "hx": round(x / 2, 2), "hy": round(y / 2, 2), "answer": r6(x / y), "w1": y / x, "w2": x}, ["w1", "w2"]))
numeric("S28-21", "P3.19", 3, "A student measures the angle of refraction for several angles of incidence. She plots sin r up the graph and sin i across it. The graph shows her line of best fit. Use the graph to find the refractive index of the glass.", "", v,
        "With sin r up and sin i across, the gradient is sin r ÷ sin i, which is 1 ÷ n. So n = 1 ÷ gradient. A refractive index is always more than 1.",
        ["refractive index", "gradient"], wrong_from=["w1", "w2"], tol=dict(abs=0.05),
        graph=dict(kind="line", xlabel="sin i", ylabel="sin r", xmax=1.0, xstep=0.1, ymax=0.8, ystep=0.1, lines=[dict(pts=[[0, 0], ["{hx}", "{hy}"], ["{x}", "{y}"]])]),
        not_with=["S28-22", "S28-20"])
work("S28-21", "With sin r up and sin i across, the gradient is sin r ÷ sin i, which is 1 ÷ n. Use a big triangle, from the origin to a point far along the line such as ({x}, {y}). A refractive index is always more than 1.\n"
     "gradient = change in sin r ÷ change in sin i\ngradient = {y} ÷ {x}\ngradient = {xg}\ngradient = 1 ÷ n\n{xg} = 1 ÷ n\nn = 1 ÷ {xg}\nn = {xA}",
     lambda v: {"xg": wn(v["y"] / v["x"]), "_": _same(1 / float(wn(v["y"] / v["x"])), v)})

typed("S28-22", "P3.19", 2, "A student plots sin i on the y-axis against sin r on the x-axis. The points lie on a straight line through the origin. Which feature of the line gives the refractive index of the glass?", "One word",
      ["gradient", "slope", "the gradient of the line", "gradient of the graph", "slope of the line", "steepness", "the gradient of the line of best fit", "gradient of line of best fit",
       "rise over run", "rise ÷ run", "rise divided by run", "change in y ÷ change in x", "change in y over change in x", "change in y divided by change in x",
       "change in sin i ÷ change in sin r", "change in sin i over change in sin r", "change in sin i divided by change in sin r"],
      ["y intercept", "intercept", "x intercept", "area", "area under the line", "length", "length of the line", "1 ÷ gradient", "1 over gradient", "inverse of the gradient", "highest point", "origin", "y value"],
      ["gradient", "Gradient", "the gradient", "slope", "gradiant", "graident", "the slope of the line", "gradient of the line of best fit", "Gradient.", "its gradient", "slope of graph", "steepness of the line",
       "how steep it is", "how steep the line is", "steep", "rise over run", "change in y ÷ change in x", "change in y over change in x", "rise ÷ run"],
      ["intercept", "area under the line", "1 ÷ gradient", "area", "y-intercept", "1/gradient", "inverse of gradient", "one over the gradient"],
      "n = sin i ÷ sin r, which is (y-value) ÷ (x-value) for every point on the line: the gradient. Using the whole line averages out the error in single readings.",
      ["gradient", "refractive index"],
      rw={"y intercept": "The line passes through the origin, so the intercept is 0. n = sin i ÷ sin r, which is the gradient.",
          "intercept": "The line passes through the origin, so the intercept is 0. n = sin i ÷ sin r, which is the gradient.",
          "x intercept": "The line passes through the origin, so the intercept is 0. n = sin i ÷ sin r, which is the gradient.",
          "area": "The area under the line has no meaning here. n = sin i ÷ sin r, which is the gradient.",
          "area under the line": "The area under the line has no meaning here. n = sin i ÷ sin r, which is the gradient.",
          "length": "The length of the line depends on how far you drew it. n is the gradient.",
          "length of the line": "The length of the line depends on how far you drew it. n is the gradient.",
          "1 ÷ gradient": "That is for the axes the other way round. With sin i on the y-axis, n is the gradient itself.",
          "1 over gradient": "That is for the axes the other way round. With sin i on the y-axis, n is the gradient itself.",
          "inverse of the gradient": "That is for the axes the other way round. With sin i on the y-axis, n is the gradient itself.",
          "highest point": "One point gives one value. n is the gradient of the whole line.",
          "origin": "Every line of this kind passes through the origin. n is the gradient.",
          "y value": "A y-value alone is sin i. n = sin i ÷ sin r: the gradient."},
      accept_if=[["gradient"], ["slope"], ["steepness"], ["steep"]], reject_words=["1", "one", "inverse", "over", "reciprocal", "intercept", "area", "not", "divided"],
      not_with=["S28-20", "S28-21"])

multi("S28-23", "P3.19", 3, "A student wants a more accurate value for the refractive index of a glass block. Which of these would help? Choose all that apply.",
      [o("Measure the angle of refraction for a range of angles of incidence.", True),
       o("Plot sin i against sin r and find the gradient of the line.", True),
       o("Use a ray box with a narrow slit, in a darkened room.", True),
       o("Measure the angles from the side of the block instead.", why="Angles must be measured from the normal. Angles from the side give the wrong value of n."),
       o("Use a different glass block for each reading.", why="Different blocks may be different glass, with different refractive indices. Keep the same block: it is a control variable."),
       o("Draw the rays with a thick pen so they are easier to see.", why="A thick line hides exactly where the ray is, so the angles can't be measured precisely. Use a sharp pencil.")],
      "Take readings at several angles of incidence, then plot sin i against sin r and use the gradient. A narrow ray in a dark room makes each ray easier to mark accurately.",
      ["refractive index", "gradient", "accuracy"])

cols("S28-24", "P3.19", 1, "A student shines a ray into a glass block at different angles of incidence and measures the angle of refraction each time. Choose one answer in each column.",
     [("Independent variable", [o("Angle of incidence", True), o("Angle of refraction", why="The angle of refraction is what she measures: the dependent variable."),
                                o("Type of glass", why="She uses the same block, so the type of glass stays the same: it is a control variable.")]),
      ("Dependent variable", [o("Angle of refraction", True), o("Angle of incidence", why="She chooses the angle of incidence: it is the independent variable."),
                              o("Type of glass", why="She uses the same block, so the type of glass stays the same: it is a control variable.")]),
      ("Control variable", [o("Type of glass", True), o("Angle of incidence", why="She changes the angle of incidence on purpose: it is the independent variable."),
                            o("Angle of refraction", why="She measures the angle of refraction: it is the dependent variable.")])],
     "Independent variable: what you change (angle of incidence). Dependent variable: what you measure (angle of refraction). Control variable: what you keep the same (the type of glass, by using the same block).",
     ["independent variable", "dependent variable", "control variable"])

v = []
for vals, bad in [((1.48, 1.52, 1.71, 1.50), 2), ((1.55, 1.36, 1.57, 1.53), 1), ((1.47, 1.45, 1.49, 1.29), 3), ((1.62, 1.60, 1.64, 1.42), 3), ((1.68, 1.49, 1.51, 1.53), 0)]:
    good = [x for k, x in enumerate(vals) if k != bad]
    v.append(_far({"a": "%.2f" % vals[0], "b": "%.2f" % vals[1], "c": "%.2f" % vals[2], "d": "%.2f" % vals[3],
                   "answer": r6(sum(good) / 3), "w1": sum(vals) / 4, "w2": vals[bad]}, ["w1", "w2"]))
numeric("S28-25", "P3.19", 2, "A student calculates the refractive index of a glass block at four different angles of incidence. Her values are {a}, {b}, {c} and {d}. What is the best value for the refractive index from her results?", "", v,
        "One value is anomalous: it is far from the others. Leave it out, then find the mean of the other three.",
        ["refractive index", "anomalous", "mean"], wrong_from=["w1", "w2"])
work("S28-25", "One value, {xbad}, is anomalous: it is far from the others. Leave it out, then find the mean of the other three.\n"
     "mean = ({g1} + {g2} + {g3}) ÷ 3\nmean = {xS} ÷ 3\nmean = {xM}",
     lambda v: (lambda g, b: {"g1": g[0], "g2": g[1], "g3": g[2], "xbad": b, "xS": "%.2f" % sum(float(x) for x in g), "xM": "%.2f" % v["answer"]})(
         [x for x in (v["a"], v["b"], v["c"], v["d"]) if x != "%.2f" % v["w2"]], "%.2f" % v["w2"]))

spot("S28-26", "P3.19", 2, "A student writes a method for measuring the refractive index of a glass block.",
     ["Place the block on paper and draw round it.", "Shine a narrow ray from a ray box at one side of the block.", "Mark the rays with crosses, then remove the block and join them.",
      "Draw the normal where the ray enters the block.", "Measure the angles between the rays and the side of the block."], 4,
     [o("Measure the angles between the rays and the normal.", True),
      o("Measure the angles between the rays and the far side of the block.", why="That still measures from the block's side. Angles of incidence and refraction are measured from the normal."),
      o("Measure the angle between the incident ray and the refracted ray.", why="That is how much the ray turns, not either angle in n = sin i ÷ sin r. Measure each ray from the normal."),
      o("Measure the angles between the normal and the side of the block.", why="The normal is at 90° to the side, so this is always 90°. Measure each ray from the normal.")],
     "Angles of incidence and refraction are always measured from the normal. Measuring from the side of the block is the mistake examiners see most.",
     ["normal", "angle of incidence", "angle of refraction"])

# =====================================================================
# S29 Total internal reflection
# =====================================================================

# ---------------- P3.20 total internal reflection in optical fibres and prisms ----------------
multi("S29-01", "P3.20", 2, "Light travelling in a glass block can be totally internally reflected at its surface. Which conditions are needed for this? Choose all that apply.",
      [o("It is going from glass towards air.", True),
       o("The angle of incidence is greater than the critical angle.", True),
       o("The surface of the glass is coated with silver.", why="Total internal reflection needs no coating: it happens at a clear glass-air boundary."),
       o("The light meets the boundary along the normal.", why="Along the normal the angle of incidence is 0°, which is below the critical angle, so the light passes straight out."),
       o("The light is a single colour from a laser.", why="Any light can be totally internally reflected. What matters is the materials and the angle of incidence.")],
      "Two conditions: the light is travelling in the material with the higher refractive index (glass) towards one with a lower refractive index (air), and the angle of incidence is greater than the critical angle.",
      ["total internal reflection", "critical angle"])

typed("S29-02", "P3.20", 1, "Light can travel along a bent glass fibre without escaping through its sides. What is the name of the process that keeps the light in?", "Three words, or the letters for them",
      ["TIR", "T.I.R."],
      ["reflection", "refraction", "internal reflection", "internal refraction", "diffraction", "total reflection", "dispersion", "partial reflection"],
      ["total internal reflection", "Total internal reflection", "TIR", "T.I.R", "total internal reflections", "totel internal reflection", "total internal relfection",
       "totally internally reflected", "it is totally internally reflected", "total internal reflection (TIR)", "Total Internal Reflection.", "totally internal reflection", "it undergoes total internal reflection"],
      ["total internal refraction", "reflection", "refraction", "internal reflection", "totally internally refracted", "total internal refractions", "diffraction"],
      "The light is totally internally reflected: it meets the inside of the surface at more than the critical angle, so none of it escapes.",
      ["total internal reflection", "optical fibre"],
      rw={"reflection": "Give the full name, total internal reflection: all of the light is reflected at the inside surface. Examiners don't credit just reflection here.",
          "refraction": "Refraction would let the light escape. It stays in because of total internal reflection.",
          "internal reflection": "Say total: all of the light is reflected, none escapes. Total internal reflection.",
          "internal refraction": "Refraction would let the light escape. The name is total internal reflection.",
          "diffraction": "Diffraction is spreading through a gap. The light stays in the fibre by total internal reflection.",
          "total reflection": "Say where it happens too: total internal reflection.",
          "dispersion": "Dispersion splits light into colours. The light stays in the fibre by total internal reflection.",
          "partial reflection": "If only part of the light reflected, the rest would escape. It is total internal reflection."},
      accept_if=[["total", "internal", "reflection"], ["totally", "internally", "reflected"], ["total", "internal", "reflected"], ["totally", "internal", "reflection"]],
      reject_words=["refraction", "refracted", "refracts", "refract", "not", "partial", "partly"], model="total internal reflection")

mcq("S29-03", "P3.20", 2, "An optical fibre has a glass core, surrounded by a layer of a different glass. Why must the core have a higher refractive index than the layer around it?",
    [o("So light can be totally internally reflected at the side of the core.", True),
     o("So light in the core travels faster than light in the outer layer.", why="A higher refractive index means light travels more slowly, not faster. The point is that light in the core can be totally internally reflected."),
     o("So light in the core bends towards the normal as it meets the boundary.", why="Light going into a material with a lower refractive index bends away from the normal. Above the critical angle it is totally internally reflected."),
     o("So light in the outer layer is totally internally reflected into the core.", why="Light reaching the outer layer has already left the core. Total internal reflection happens to light in the core, the material with the higher refractive index, where it meets the outer layer.")],
    "Total internal reflection only happens when light is in the material with the higher refractive index. So the core must have a higher refractive index than the layer around it. Very few students give this point.",
    ["optical fibre", "refractive index", "total internal reflection"])

twotier("S29-04", "P3.20", 2, "Light travelling along a glass optical fibre meets its side at an angle of incidence of {i}°. The critical angle at the side is {c}°.",
        "What happens to the light?",
        [o("It is totally internally reflected", True),
         o("It refracts out of the fibre's side", why="It would only refract out if the angle of incidence were less than the critical angle."),
         o("It travels along the boundary", why="That happens only when the angle of incidence equals the critical angle.")],
        "Why?",
        [o("{i}° is more than {c}°, so none of the light can refract out.", True, sup="It is totally internally reflected"),
         o("Light inside glass always reflects at its surface, so none escapes.", why="Below the critical angle most light refracts out. It is reflected here only because {i}° is above the critical angle, {c}°.", sup="It is totally internally reflected"),
         o("The light bends away from the normal at the side, so it escapes.", why="It would only bend out if {i}° were less than the critical angle, {c}°. Above it, all of the light is reflected back into the fibre.", sup="It refracts out of the fibre's side"),
         o("{i}° is close to 90°, so the light skims along the side.", why="Light travels along the boundary only at exactly the critical angle. Above it, the light is totally internally reflected.", sup="It travels along the boundary")],
        "When light in glass meets the surface at an angle of incidence greater than the critical angle, it is totally internally reflected. This happens again and again along an optical fibre.",
        ["total internal reflection", "critical angle", "optical fibre"],
        variants=[{"i": 70, "c": 42}, {"i": 75, "c": 41}, {"i": 64, "c": 42}, {"i": 80, "c": 43}], not_with=["S29-14"])

multi("S29-05", "P3.20", 1, "Which of these use total internal reflection? Choose all that apply.",
      [o("Optical fibres carrying internet signals", True),
       o("An endoscope for seeing inside the body", True),
       o("Prisms in binoculars", True),
       o("Prisms in a periscope", True),
       o("A flat bathroom mirror", why="A mirror reflects light from its silvered back. It isn't total internal reflection, which needs no coating."),
       o("A magnifying glass", why="A magnifying glass works by refraction: light bends as it passes through the lens."),
       o("Lenses in reading glasses", why="Lenses in glasses work by refraction: light passes through and bends.")],
      "Optical fibres (communications and endoscopes) and prisms (binoculars and periscopes) use total internal reflection. Mirrors use ordinary reflection; lenses use refraction.",
      ["total internal reflection", "optical fibre", "prism"])

twotier("S29-06", "P3.20", 3, "A periscope uses two right-angled glass prisms. In each prism, light meets the long face at an angle of incidence of 45° and is totally internally reflected. A student suggests making the prisms from a clear material with a critical angle of 48°.",
        "Would the periscope still work?",
        [o("No", True), o("Yes", why="45° is less than the material's critical angle of 48°, so the light would not be totally internally reflected.")],
        "Why?",
        [o("45° is less than 48°, so the light would refract out.", True, sup="No"),
         o("48° is close to 45°, so the light would still be totally internally reflected.", why="Close is not enough. Total internal reflection needs the angle of incidence to be greater than the critical angle, and 45° is less than 48°.", sup="Yes"),
         o("Any clear material totally internally reflects light at 45°.", why="It depends on the material: glass has a critical angle of about 42°, below 45°. This material's is 48°, above 45°.", sup="Yes"),
         o("Light would speed up in the material and pass straight through it.", why="Speed isn't the reason. Compare the angle of incidence with the critical angle: 45° is below 48°.", sup="No")],
        "Total internal reflection needs the angle of incidence to be greater than the critical angle. Glass (critical angle about 42°) works at 45°; this material (48°) does not.",
        ["total internal reflection", "critical angle", "prism"], not_with=["S29-08"])

mcq("S29-07", "P3.20", 2, "Good binoculars use glass prisms instead of mirrors to turn the light round. What is the advantage of using a prism?",
    [o("All of the light is reflected, so the image is brighter.", True),
     o("The light is refracted at both faces, so the image is clearer.", why="Inside the prism the light meets the faces above the critical angle, so it is reflected there, not refracted. The advantage is that all of it is reflected, so the image is brighter."),
     o("The prism focuses the light, so the image is sharper.", why="A prism has flat faces, so it doesn't focus light: the lenses do that. The advantage is that all of the light is reflected."),
     o("The prism magnifies the light, so the image is bigger.", why="The lenses magnify the image. Total internal reflection doesn't. Its advantage is that all of the light is reflected.")],
    "Total internal reflection reflects all of the light. A mirror absorbs some of it, so prisms give a brighter image.",
    ["total internal reflection", "prism"])

cols("S29-08", "P3.20", 2, "Right-angled glass prisms are used to reflect light. Through what angle is the light turned by each prism? Choose one answer in each column.",
     [("One prism in a periscope", [o("90°", True), o("180°", why="A periscope prism turns the light through a right angle, so it can go down the tube and then out sideways to the eye."),
                                    o("45°", why="The light meets the long face at 45°, but it is turned through 90°: angle of incidence + angle of reflection.")]),
      ("One prism in binoculars", [o("180°", True), o("90°", why="In binoculars the light enters and leaves through the long face, reflecting twice, so it is sent back the way it came: 180°."),
                                   o("45°", why="Each reflection turns the light through 90°, and there are two, so it is turned through 180°.")])],
     "Periscope prism: one total internal reflection turns the light through 90°. Binocular (and bicycle reflector) prism: two reflections turn it through 180°, back the way it came.",
     ["total internal reflection", "prism"], not_with=["S29-06"])

typed("S29-09", "P3.20", 1, "An endoscope lets a doctor see inside a patient's body. It contains a bundle of thin, flexible strands that carry light along their length, even round bends. What is the name of these strands?", "Two words",
      ["optical fibres", "optical fibre", "optical fibers", "optical fiber", "optic fibres", "optic fibre", "optic fibers", "optic fiber", "fibre optics", "fiber optics",
       "fibre optic cables", "fibre optic cable", "fiber optic cables", "optical fibre cables", "fibre optic", "fiber optic", "fibre optic strands", "optical strands"],
      ["glass fibres", "fibres", "cables", "wires", "copper wires", "copper cables", "endoscopes", "lenses", "mirrors", "prisms", "nerves", "light rays"],
      ["optical fibres", "Optical fibre", "optical fibers", "fibre optics", "fibre optic cables", "optical fybres", "optical fibre cable", "optic fibres", "Optical fibres."],
      ["glass fibres", "copper wires", "cables", "wires", "prisms", "lenses"],
      "They are optical fibres: light travels along them by total internal reflection. Bundles of them carry light in and the image out.",
      ["optical fibre", "total internal reflection"],
      rw={"glass fibres": "That describes what they can be made of. Give their name: optical fibres.",
          "fibres": "Which kind of fibre? Say optical fibres.",
          "cables": "Name the strands that carry light: optical fibres.",
          "wires": "Wires carry electric current. Strands that carry light are optical fibres.",
          "copper wires": "Copper wires carry electric current. Strands that carry light are optical fibres.",
          "copper cables": "Copper cables carry electric current. Strands that carry light are optical fibres.",
          "endoscopes": "The endoscope is the whole instrument. The strands inside it are optical fibres.",
          "lenses": "Lenses bend light but can't carry it round bends. The strands are optical fibres.",
          "mirrors": "Mirrors can't carry light round bends. The strands are optical fibres.",
          "prisms": "Prisms are blocks of glass. The flexible strands are optical fibres.",
          "nerves": "Nerves are in the body. The strands in an endoscope are optical fibres.",
          "light rays": "Light rays are what they carry. The strands are optical fibres."},
      accept_if=[["optical", "fibre"], ["optic", "fibre"], ["optical", "fiber"], ["optic", "fiber"], ["optical", "cable"]], reject_words=["not"])

typed("S29-10", "P3.20", 2, "Complete the sentence. For total internal reflection, light must be travelling towards a material with a ________ refractive index than the material it is in.", "One word",
      ["lower", "smaller", "less", "lesser", "lower refractive index", "smaller refractive index"],
      ["higher", "greater", "bigger", "larger", "more", "same", "equal", "different", "denser", "lower density", "less dense"],
      ["lower", "Lower", "smaller", "less", "lowerr", "smaler", "LOWER.", "lower refractive index"],
      ["higher", "greater", "bigger", "larger", "more", "same", "lower density", "less dense", "a less dense", "lower density material"],
      "Total internal reflection can only happen when light is going from a higher refractive index to a lower one, such as glass to air. Examiners often see this condition left out.",
      ["total internal reflection", "refractive index"],
      rw={"higher": "Light going into a material with a higher refractive index bends towards the normal and always gets in. It must be going towards a lower one.",
          "greater": "Light going into a material with a greater refractive index bends towards the normal and always gets in. It must be going towards a lower one.",
          "bigger": "Light going into a material with a bigger refractive index bends towards the normal and always gets in. It must be going towards a smaller one.",
          "larger": "Light going into a material with a larger refractive index bends towards the normal and always gets in. It must be going towards a smaller one.",
          "more": "It must be going towards a material with a lower refractive index, such as from glass towards air.",
          "same": "With the same refractive index the light doesn't bend or reflect at all. It must be going towards a lower one.",
          "equal": "With an equal refractive index the light doesn't bend or reflect at all. It must be going towards a lower one.",
          "different": "Which way? It must be lower, such as from glass towards air.",
          "denser": "The word needed is about the refractive index: lower.",
          "lower density": "Density is not refractive index. The material must have a lower refractive index.",
          "less dense": "Density is not refractive index. The material must have a lower refractive index."},
      accept_if=[["lower"], ["smaller"], ["less"], ["lesser"]],
      reject_words=["higher", "greater", "bigger", "larger", "more", "same", "not", "density", "dense", "denser"], not_with=["S29-01", "S29-03"])

mcq("S29-11", "P3.20", 3, "An optical fibre is bent very sharply. Some light escapes through the side of the fibre at the bend. Why?",
    [o("Its angle of incidence falls below the critical angle, so some refracts out.", True),
     o("The light meets the side along the normal, so it passes straight out.", why="It would have to hit the side head-on for that. At a sharp bend the angle of incidence gets smaller, and once it is below the critical angle some light refracts out."),
     o("The glass at the bend has a lower refractive index, so light escapes.", why="Bending the fibre doesn't change the glass, so its refractive index stays the same. What changes is the angle at which the light meets the side."),
     o("The light is going too fast to follow the bend, so it carries straight on.", why="Light isn't steered round a bend: it stays in only by total internal reflection. At a sharp bend the angle of incidence falls below the critical angle, so some refracts out.")],
    "At a sharp bend, light meets the side at a smaller angle of incidence. If this is less than the critical angle, the light is no longer totally internally reflected and some refracts out.",
    ["critical angle", "optical fibre", "total internal reflection"])

# ---------------- P3.21 meaning of critical angle ----------------
mcq("S29-12", "P3.21", 2, "Light travels inside a glass block towards the boundary with air. Which statement describes the critical angle?",
    [o("The angle of incidence that gives an angle of refraction of 90°", True),
     o("The angle of refraction that gives an angle of incidence of 90°", why="That is the wrong way round. The critical angle is an angle of incidence, inside the glass. Examiners say many students don't make this clear."),
     o("The angle of refraction that gives an angle of incidence of 0°", why="That describes a ray along the normal, where both angles are 0°. The critical angle is the angle of incidence that gives an angle of refraction of 90°."),
     o("The angle of incidence that gives an angle of refraction of 0°", why="An angle of refraction of 0° happens only when the light travels along the normal. At the critical angle, the angle of refraction is 90°.")],
    "The critical angle is the angle of incidence (in the material with the higher refractive index) for which the angle of refraction is 90°: the refracted ray travels along the boundary.",
    ["critical angle", "angle of incidence"], not_with=["S29-13", "S29-14", "S29-16", "S29-17"])

numeric("S29-13", "P3.21", 1, "Light inside a glass block meets the boundary with air at the critical angle. What is the angle of refraction?", "°",
        [{"answer": 90, "w1": 0, "w2": 42, "w3": 45, "w4": 180}],
        "At the critical angle the refracted ray travels along the boundary, so the angle of refraction is 90°.",
        ["critical angle", "angle of refraction"], wrong_from=["w1", "w2", "w3", "w4"], not_with=["S29-12", "S29-14", "S29-16", "S29-17"])

mcq("S29-14", "P3.21", 1, "Light inside a glass block meets the boundary with air. The angle of incidence is equal to the critical angle. Where does the refracted ray go?",
    [o("Along the boundary between the glass and the air", True),
     o("Back into the glass, at the same angle to the normal", why="That is total internal reflection, which happens above the critical angle. At the critical angle the refracted ray travels along the boundary."),
     o("Out into the air, along the normal", why="A ray leaves along the normal only if it meets the boundary along the normal. At the critical angle it travels along the boundary."),
     o("Out into the air, bending towards the normal", why="Going from glass into air, light bends away from the normal. At the critical angle it bends so far that it travels along the boundary.")],
    "At the critical angle, the angle of refraction is 90°: the refracted ray travels along the boundary. Any bigger angle of incidence and the light is totally internally reflected.",
    ["critical angle", "angle of refraction"], not_with=["S29-12", "S29-13", "S29-17", "S29-04"])

twotier("S29-15", "P3.21", 2, "Light inside a glass block meets the boundary with air at an angle of incidence of {i}°. The critical angle for the glass is {c}°.",
        "What happens to most of the light?",
        [o("It refracts out into the air", True),
         o("It is totally internally reflected", why="Total internal reflection needs an angle of incidence greater than the critical angle. {i}° is less than {c}°. Examiners often see TIR drawn when the angle is below the critical angle."),
         o("It travels along the boundary", why="That happens only at exactly the critical angle, {c}°.")],
        "Why?",
        [o("{i}° is less than {c}°, so most of it passes into the air.", True, sup="It refracts out into the air"),
         o("Below the critical angle, all of the light is reflected back.", why="It is the other way round: above the critical angle, all of the light is reflected.", sup="It is totally internally reflected"),
         o("{i}° is close to {c}°, so the ray travels along the boundary.", why="Only exactly {c}° sends the ray along the boundary. {i}° is below it, so most of the light refracts out.", sup="It travels along the boundary"),
         o("Light inside glass is trapped, so none of it gets out.", why="Light can leave glass: it does whenever the angle of incidence is less than the critical angle.", sup="It is totally internally reflected")],
        "Below the critical angle, light leaving glass refracts out, bending away from the normal (a little is reflected too). At the critical angle it travels along the boundary. Above it, all of it is reflected.",
        ["critical angle", "refraction", "total internal reflection"],
        variants=[{"i": 35, "c": 42}, {"i": 30, "c": 41}, {"i": 38, "c": 42}, {"i": 20, "c": 43}], not_with=["S29-04"])

multi("S29-16", "P3.21", 2, "Which statements about the critical angle are true? Choose all that apply.",
      [o("It is an angle of incidence.", True),
       o("It is measured from the normal.", True),
       o("It is smaller for a material with a larger refractive index.", True),
       o("It is the angle at which light enters glass from air.", why="There is no critical angle for light going into glass: it bends towards the normal and always gets in. The critical angle is for light leaving glass."),
       o("All of the light is reflected at any angle smaller than it.", why="It is the other way round: all of the light is reflected at angles bigger than the critical angle."),
       o("It is the same for glass and for water.", why="It depends on the refractive index: about 42° for glass and about 49° for water.")],
      "The critical angle is an angle of incidence, measured from the normal, for light leaving a material. sin c = 1 ÷ n, so a larger refractive index gives a smaller critical angle.",
      ["critical angle", "angle of incidence", "refractive index"], not_with=["S29-12", "S29-13", "S29-22"])

typed("S29-17", "P3.21", 2, "Light inside a glass block meets the boundary with air. The angle of incidence is exactly equal to the critical angle. Describe the path of the refracted ray.", "A short phrase",
      ["along the boundary", "along the surface", "along the edge", "along the face", "it travels along the boundary", "it goes along the surface", "parallel to the surface",
       "parallel to the boundary", "along the boundary between glass and air", "along the surface of the glass", "at 90 degrees to the normal", "along the glass air boundary"],
      ["along the normal", "back into the glass", "it is reflected", "reflected", "total internal reflection", "straight through", "towards the normal",
       "away from the normal", "straight out", "into the air", "not along the boundary", "it is not along the boundary", "it does not go along the boundary",
       "it does not travel along the boundary", "not along the surface", "it is not along the surface", "it doesn't go along the boundary", "it doesnt go along the boundary"],
      ["along the boundary", "Along the surface", "it travels along the boundary between the glass and air", "goes along the edge of the block", "parallel to the surface",
       "along the bounduary", "it refracts at 90° to the normal along the surface", "angle of refraction is 90°", "it is refracted at 90 degrees", "skims along the surface",
       "at right angles to the normal", "perpendicular to the normal", "it grazes the surface", "it grazes along the boundary", "at 90° to the normal", "it travels at right angles to the normal along the boundary",
       "along the boundary, not back into the glass", "travels along the side", "along the side of the block", "parallel to the side", "it goes along the boundary and does not leave the glass"],
      ["along the normal", "back into the glass", "it is reflected", "reflected back into the block", "straight through", "away from the normal", "towards the normal", "it is not along the boundary",
       "at right angles to the surface", "perpendicular to the boundary", "perpendicular to the surface", "it reflects back", "not along the boundary", "it goes back into the glass",
       "it is not along the boundary", "it does not go along the boundary", "it doesnt go along the boundary", "it does not travel along the boundary", "not along the surface", "it is not along the surface"],
      "At the critical angle the angle of refraction is 90°, so the refracted ray travels along the boundary between the glass and the air.",
      ["critical angle", "angle of refraction"],
      rw={"along the normal": "Along the normal is an angle of refraction of 0°. At the critical angle it is 90°: along the boundary.",
          "back into the glass": "That is total internal reflection, which happens above the critical angle. At the critical angle the ray goes along the boundary.",
          "it is reflected": "That happens above the critical angle. At the critical angle the refracted ray travels along the boundary.",
          "reflected": "That happens above the critical angle. At the critical angle the refracted ray travels along the boundary.",
          "total internal reflection": "That happens above the critical angle. At the critical angle the refracted ray travels along the boundary.",
          "straight through": "Light leaving glass at an angle bends. At the critical angle it bends so far that it travels along the boundary.",
          "towards the normal": "Leaving glass, light bends away from the normal. At the critical angle it travels along the boundary.",
          "away from the normal": "It does bend away from the normal, as far as it can. Say where it ends up: along the boundary.",
          "straight out": "Light leaving glass at an angle bends. At the critical angle it travels along the boundary.",
          "into the air": "Say which way it goes: at the critical angle it travels along the boundary.",
          "not along the boundary": "At the critical angle the refracted ray does travel along the boundary: the angle of refraction is 90°.",
          "it is not along the boundary": "At the critical angle the refracted ray does travel along the boundary: the angle of refraction is 90°.",
          "it does not go along the boundary": "At the critical angle the refracted ray does travel along the boundary: the angle of refraction is 90°.",
          "it does not travel along the boundary": "At the critical angle the refracted ray does travel along the boundary: the angle of refraction is 90°.",
          "not along the surface": "At the critical angle the refracted ray does travel along the boundary: the angle of refraction is 90°.",
          "it doesn't go along the boundary": "At the critical angle the refracted ray does travel along the boundary: the angle of refraction is 90°.",
          "it doesnt go along the boundary": "At the critical angle the refracted ray does travel along the boundary: the angle of refraction is 90°.",
          "it is not along the surface": "At the critical angle the refracted ray does travel along the boundary: the angle of refraction is 90°."},
      accept_if=[["along", "boundary"], ["along", "surface"], ["along", "edge"], ["along", "face"], ["parallel", "surface"], ["parallel", "boundary"],
                 ["parallel", "edge"], ["parallel", "face"], ["90", "normal"], ["refraction", "90"], ["refracted", "90"], ["refracts", "90"], ["skims", "surface"],
                 ["skims", "boundary"], ["along", "interface"], ["right", "angles", "normal"], ["right", "angle", "normal"],
                 ["perpendicular", "normal"], ["grazes", "surface"], ["grazes", "boundary"], ["grazes", "edge"], ["skims", "edge"],
                 ["along", "side"], ["parallel", "side"], ["skims", "side"], ["grazes", "side"]],
      reject_words=["reflected", "reflects", "reflection", "towards"], not_with=["S29-12", "S29-13", "S29-14"])

v = []
for f in [48, 49, 46, 51, 50, 52]:
    v.append(_far({"f": f, "answer": 90 - f, "w1": f, "w2": 180 - f}, ["w1", "w2"]))
numeric("S29-18", "P3.21", 2, "A student shines a ray into a semicircular glass block through its curved side, aimed at the centre of the flat side. She turns the block until the ray leaving the flat side just travels along it. Inside the block, the ray now makes an angle of {f}° with the flat side. What is the critical angle for the glass?", "°", v,
        "The critical angle is an angle of incidence, so it is measured from the normal, not from the flat side. Critical angle = 90° − the angle to the flat side.",
        ["critical angle", "normal", "semicircular block"], wrong_from=["w1", "w2"], not_with=["S29-63"])
work("S29-18", "The critical angle is an angle of incidence, so it is measured from the normal, not from the flat side. The normal is at 90° to the flat side.\n"
     "critical angle = 90° − {f}°\ncritical angle = {xA}°")

mcq("S29-19", "P3.21", 3, "Why is there no critical angle for light going from air into glass?",
    [o("The ray bends towards the normal, so its angle of refraction never reaches 90°.", True),
     o("The ray bends away from the normal, so its angle of refraction never reaches 90°.", why="Going into glass, light bends towards the normal. That is why the angle of refraction never gets to 90°."),
     o("The ray bends towards the normal, so all of it is reflected back.", why="Light going into glass always gets in: none of it is trapped. Its angle of refraction never reaches 90°."),
     o("The ray bends away from the normal, so all of it is reflected back.", why="Going into glass, light bends towards the normal and always gets in.")],
    "Going from air into glass, the angle of refraction is always smaller than the angle of incidence, so it never reaches 90°. A critical angle only exists for light going from a higher refractive index to a lower one.",
    ["critical angle", "refraction"])

# ---------------- P3.22 sin c = 1 / n ----------------
v = []
for n, mat in [(1.50, "glass"), (1.33, "water"), (2.42, "diamond"), (1.60, "a dense glass"), (1.49, "Perspex"), (1.46, "the core of an optical fibre")]:
    c = _asin(1 / n)
    v.append(_far({"n": "%.2f" % n, "mat": mat, "band": 0, "q": "The refractive index of {} is {:.2f}. Calculate the critical angle for light going from {} into air. Give your answer to 3 significant figures.".format(mat, n, {"a dense glass": "this glass", "the core of an optical fibre": "the core"}.get(mat, mat)),
                   "u": "°", "answer": r6(c), "w1": 1 / n, "w2": 90 - c, "w3": n}, ["w1", "w2", "w3"]))
for c, mat in [(42, "a glass block"), (49, "water"), (24.4, "diamond"), (39, "a glass block"), (37, "a dense glass"), (43, "a quartz block")]:
    n = 1 / _sin(c)
    v.append(_far({"band": 1, "q": "The critical angle for light going from {} into air is {}°. Calculate the refractive index. Give your answer to 3 significant figures.".format(mat, c),
                   "u": "", "answer": r6(n), "w1": _sin(c), "w2": 1 / c, "w3": 1 / _sin(90 - c)}, ["w1", "w2", "w3"]))
for i, r in [(50, 29), (44, 28), (60, 33), (33, 21), (50, 34)]:
    n = _sin(i) / _sin(r)
    c = _asin(1 / n)
    v.append(_far({"band": 2, "i": i, "r": r, "q": "A ray of light passes from air into a block of a clear material. The angle of incidence is {}° and the angle of refraction is {}°. Calculate the critical angle for the material. Give your answer to 3 significant figures.".format(i, r),
                   "u": "°", "answer": r6(c), "w1": _asin(r / i), "w2": 90 - c, "w3": 1 / n}, ["w1", "w2", "w3"]))
numeric("S29-20", "P3.22", 1, "{q}", "{u}", v,
        "sin c = 1 ÷ n. To find c, work out 1 ÷ n, then use sin⁻¹ (shift sin). To find n, substitute sin c first, then rearrange. A refractive index is always more than 1.",
        ["critical angle", "refractive index"], wrong_from=["w1", "w2", "w3"])
split("S29-20", lambda x: x["band"], notes=("critical angle from n", "n from the critical angle", "n from i and r first"))
def _crit(v):
    if v["band"] == 0:
        s1 = float(wn4(1 / float(v["n"])))
        return {"xs": wn4(s1), "_": _same(_asin(s1), v)}
    if v["band"] == 1:
        c = _asin(1 / v["answer"])
        s1 = _s4(c)
        return {"c": wn(c), "xs": wn4(s1), "_": _same(1 / s1, v)}
    n = float(wn4(_s4(v["i"]) / _s4(v["r"])))
    s1 = float(wn4(1 / n))
    return {"xsi": wn4(_s4(v["i"])), "xsr": wn4(_s4(v["r"])), "xn": wn4(n), "xs": wn4(s1), "_": _same(_asin(s1), v)}


work("S29-20", {"a": "Substitute n, work out 1 ÷ n, then use sin⁻¹ (shift sin) to get the angle.\nsin c = 1 ÷ n\nsin c = 1 ÷ {n}\nsin c = {xs}\nc = sin⁻¹ {xs}\nc = {xA}°",
                "b": "Substitute the critical angle first, then rearrange. A refractive index is always more than 1.\nsin c = 1 ÷ n\nsin {c}° = 1 ÷ n\n{xs} = 1 ÷ n\nn = 1 ÷ {xs}\nn = {xA}",
                "c": "First find n from the angles in air and in the material, then use sin c = 1 ÷ n.\n"
                     "n = sin i ÷ sin r\nn = sin {i}° ÷ sin {r}°\nn = {xsi} ÷ {xsr}\nn = {xn}\nsin c = 1 ÷ n\nsin c = 1 ÷ {xn}\nsin c = {xs}\nc = sin⁻¹ {xs}\nc = {xA}°"},
     _crit)

twotier("S29-21", "P3.22", 3, "Light travels inside a block of {m} with a refractive index of {n}. It meets the boundary with air at an angle of incidence of {i}°.",
        "Is the light totally internally reflected?",
        [o("Yes", True), o("No", why="Work out the critical angle from sin c = 1 ÷ {n}: it is {c}°. The angle of incidence, {i}°, is bigger than this.")],
        "Why?",
        [o("The critical angle is {c}°, which is less than {i}°.", True, sup="Yes"),
         o("Light inside {m} is always reflected at its surface.", why="Only above the critical angle. Below it, most light refracts out. Here c = {c}°, which is less than {i}°.", sup="Yes"),
         o("sin c is {c1}, which is less than sin {i}°, so it refracts out.", why="A smaller sine means a smaller angle: c = {c}°, which is less than {i}°. So the light is totally internally reflected.", sup="No"),
         o("Light going from {m} into air always refracts out.", why="Not above the critical angle. Here c = {c}°, and {i}° is bigger, so the light is totally internally reflected.", sup="No")],
        "sin c = 1 ÷ n gives the critical angle. If the angle of incidence is bigger than the critical angle, the light is totally internally reflected.",
        ["critical angle", "refractive index", "total internal reflection"],
        variants=[{"m": m, "n": "%.2f" % n, "i": i, "c": "%.1f" % _asin(1 / n), "c1": ("%.3f" % (1 / n)).rstrip("0"), "w": "%.1f" % (90 - _asin(1 / n))}
                  for m, n, i in [("glass", 1.75, 40), ("glass", 1.56, 45), ("dense glass", 1.90, 35), ("glass", 1.70, 40), ("glass", 1.58, 42)]],
        not_with=["S29-22"])

cols("S29-22", "P3.22", 3, "Material A has a refractive index of 1.30. Material B has a refractive index of 1.70. In each material, light meets the boundary with air at an angle of incidence of 45°. What happens to the light? Choose one answer in each column.",
     [("In material A", [o("Refracts out into the air", True),
                         o("Totally internally reflected", why="For A, sin c = 1 ÷ 1.30, so c is 50.3°. 45° is less than this, so the light refracts out."),
                         o("Travels along the boundary", why="That needs exactly the critical angle. For A, c = 50.3°, not 45°.")]),
      ("In material B", [o("Totally internally reflected", True),
                         o("Refracts out into the air", why="For B, sin c = 1 ÷ 1.70, so c is 36.0°. 45° is more than this, so the light is totally internally reflected."),
                         o("Travels along the boundary", why="That needs exactly the critical angle. For B, c = 36.0°, not 45°.")])],
     "Find each critical angle with sin c = 1 ÷ n: A 50.3°, B 36.0°. Total internal reflection happens only where 45° is bigger than the critical angle: in B. The larger refractive index gives the smaller critical angle.",
     ["critical angle", "refractive index", "total internal reflection"], not_with=["S29-21", "S29-16", "S29-23"])

twotier("S29-23", "P3.22", 2, "Diamond has a refractive index of 2.42. Glass has a refractive index of 1.50.",
        "How does the critical angle of diamond compare with the critical angle of glass?",
        [o("Diamond's is smaller", True),
         o("Diamond's is larger", why="sin c = 1 ÷ n: a larger n gives a smaller sin c, so a smaller critical angle. Diamond has the larger n."),
         o("They are the same", why="The critical angle depends on the refractive index, and these are different: sin c = 1 ÷ n.")],
        "Why?",
        [o("sin c = 1 ÷ n, so a larger n gives a smaller sin c.", True, sup="Diamond's is smaller"),
         o("A larger n means light bends less, so c is larger.", why="A larger refractive index means light bends more, not less. And sin c = 1 ÷ n, so c is smaller.", sup="Diamond's is larger"),
         o("The critical angle depends only on the angle of incidence.", why="The critical angle is a property of the material: sin c = 1 ÷ n.", sup="They are the same"),
         o("Light travels faster in diamond, so c is larger.", why="Light travels more slowly in diamond. And sin c = 1 ÷ n gives diamond the smaller critical angle.", sup="Diamond's is larger")],
        "sin c = 1 ÷ n, so the larger refractive index gives the smaller sin c and the smaller critical angle. Diamond's small critical angle traps light inside it, which is why it sparkles.",
        ["critical angle", "refractive index"], not_with=["S29-22"])

mcq("S29-24", "P3.22", 2, "A type of glass has a refractive index of 1.45. Which calculation gives its critical angle?",
    [o("sin⁻¹ (1 ÷ 1.45)", True),
     o("sin (1 ÷ 1.45)", why="sin c = 1 ÷ n, so you need the inverse sine, sin⁻¹, not sin."),
     o("sin⁻¹ (1.45)", why="No angle has a sine of 1.45: a sine can't be more than 1. Use sin⁻¹ (1 ÷ 1.45)."),
     o("sin (1.45)", why="Two slips: sin c is 1 ÷ n, not n, and to get the angle you need the inverse sine: sin⁻¹ (1 ÷ 1.45).")],
    "sin c = 1 ÷ n\nsin c = 1 ÷ 1.45\nc = sin⁻¹ (1 ÷ 1.45)\nc = 43.6°\nUsing sin instead of sin⁻¹, or n instead of 1 ÷ n, are the common slips.",
    ["critical angle", "refractive index"], not_with=["S29-25"])

spot("S29-25", "P3.22", 2, "The refractive index of a glass is 1.52. A student calculates its critical angle.",
     ["sin c = 1 ÷ n", "= 1 ÷ 1.52", "= 0.658", "c = 0.658°"], 3,
     [o("c = 41.1°", True),
      o("c = 33.3°", why="That is tan⁻¹ 0.658: the wrong button. sin c is 0.658, so c is sin⁻¹ 0.658, which is 41.1°."),
      o("c = 0.718°", why="That is sin⁻¹ 0.658 with the calculator set to radians. In degrees, sin⁻¹ 0.658 = 41.1°."),
      o("c = 48.9°", why="That is cos⁻¹ 0.658: the wrong button. sin c is 0.658, so c is sin⁻¹ 0.658, which is 41.1°.")],
     "The first three lines are right: sin c = 0.658. The last step needs sin⁻¹ (shift sin).\nc = sin⁻¹ 0.658\nc = 41.1°",
     ["critical angle", "refractive index"], not_with=["S29-24"])

spot("S29-26", "P3.22", 2, "A student finds that the critical angle for a glass block is 40°. She calculates the refractive index of the glass.",
     ["sin c = 1 ÷ n", "sin 40° = 1 ÷ n", "n = sin 40°", "n = 0.643"], 2,
     [o("n = 1 ÷ sin 40°", True),
      o("n = 1 ÷ 40", why="Keep the sine: n = 1 ÷ sin 40°. 1 ÷ 40 gives 0.025, which can't be a refractive index."),
      o("n = sin⁻¹ (1 ÷ 40)", why="sin⁻¹ turns a sine into an angle, but n is not an angle. Swap sin 40° and n in sin 40° = 1 ÷ n to get 1 ÷ sin 40° for n."),
      o("n = sin⁻¹ 40", why="sin⁻¹ turns a sine into an angle, but 40° is already an angle and n is not one. sin⁻¹ 40 doesn't even exist. n = 1 ÷ sin 40°.")],
     "sin c = 1 ÷ n\nsin 40° = 1 ÷ n\nn = 1 ÷ sin 40°\nn = 1 ÷ 0.643\nn = 1.56\nA refractive index of 0.643 (less than 1) should look wrong.",
     ["refractive index", "critical angle", "rearranging"], carried=[3])

# =====================================================================
# Spot the error practice (never in a Star check)
# =====================================================================
spot("S28-61", "P3.17", 1, "A student describes a ray of light passing through a rectangular glass block.",
     ["The ray enters the block from the air at an angle.", "It bends away from the normal as it enters.", "It bends away from the normal as it leaves.", "It leaves parallel to the ray that went in."], 1,
     [o("It slows down and bends towards the normal as it enters.", True),
      o("It slows down and bends away from the normal as it enters.", why="It does slow down, but slowing down makes it bend towards the normal, not away."),
      o("It speeds up and bends towards the normal as it enters.", why="It does bend towards the normal, but light is slower in glass than in air, so it slows down."),
      o("It speeds up and bends away from the normal as it enters.", why="That is what happens as it leaves the glass. Going in, it slows down and bends towards the normal.")],
     "Going into glass, light slows down and bends towards the normal. Coming out, it speeds up and bends away from the normal.",
     ["refraction", "normal"], practice=True)

spot("S28-62", "P3.18", 2, "On a student's tracing, the incident ray makes an angle of 55° with the side of a glass block, and the refracted ray makes an angle of 69° with the side. She calculates the refractive index.",
     ["i = 55°", "r = 21°", "n = sin i ÷ sin r", "n = sin 55° ÷ sin 21°", "= 2.29"], 0,
     [o("i = 35°", True),
      o("i = 145°", why="That adds 90° instead of taking it away: i is 90° − 55°, which is 35°."),
      o("i = 69°", why="69° is the refracted ray's angle to the side. The incident ray's angle to the normal is 90° − 55° = 35°."),
      o("i = 125°", why="That is 180° − 55°. The normal is at 90° to the side, so i is 90° − 55°, which is 35°.")],
     "Angles are measured from the normal. The student did this for r (90° − 69° = 21°) but not for i.\ni = 90° − 55°\ni = 35°\nn = sin i ÷ sin r\nn = sin 35° ÷ sin 21°\nn = 1.60\nA value of 2.29 for glass should look wrong.",
     ["angle of incidence", "normal", "refractive index"], carried=[3, 4], practice=True)

spot("S28-63", "P3.19", 2, "A student plots sin i on the y-axis against sin r on the x-axis. She uses her straight line to find the refractive index of the glass.",
     ["The line passes through the origin.", "It also passes through the points (0.30, 0.45) and (0.60, 0.90).", "Gradient = 0.60 ÷ 0.90", "= 0.67", "So the refractive index is 0.67."], 2,
     [o("Gradient = 0.90 ÷ 0.60", True),
      o("Gradient = 0.30 ÷ 0.45", why="That is still change across ÷ change up, just from the other point, so it gives 0.67 again. Gradient = change up ÷ change across: 0.90 ÷ 0.60."),
      o("Gradient = 0.45 ÷ 0.60", why="That takes the value up from one point and the value across from the other. Use one point on a line through the origin: 0.90 ÷ 0.60."),
      o("Gradient = 0.90 ÷ 0.30", why="That takes the value up from one point and the value across from the other, giving 3.0. Use one point on a line through the origin: 0.90 ÷ 0.60.")],
     "Gradient = change up ÷ change across\n= 0.90 ÷ 0.60\n= 1.5\nThat is the refractive index. A value below 1 should look wrong.",
     ["gradient", "refractive index"], carried=[3, 4], practice=True)

spot("S28-64", "P3.17", 2, "A student describes a ray of light passing through a triangular glass prism.",
     ["The ray enters the first face and bends towards the normal.", "Inside the prism, the ray travels in a straight line.", "It meets the second face at a small angle of incidence.",
      "It leaves the prism and bends towards the normal."], 3,
     [o("It speeds up and bends away from the normal as it leaves.", True),
      o("It slows down and bends away from the normal as it leaves.", why="It does bend away from the normal, but light is faster in air than in glass, so it speeds up."),
      o("It speeds up and bends towards the normal as it leaves.", why="It does speed up, but speeding up makes it bend away from the normal, not towards it."),
      o("It slows down and bends towards the normal as it leaves.", why="That is what happens as light enters glass. Leaving, it speeds up and bends away from the normal.")],
     "Leaving glass, light speeds up and bends away from the normal. Examiners report that only a quarter of students draw this correctly for a prism.",
     ["refraction", "prism", "normal"], practice=True)

spot("S29-61", "P3.20", 2, "A student explains how light travels along an optical fibre.",
     ["Light travels along the glass core of the fibre.", "The core has a lower refractive index than the material around it.", "The light meets the side at more than the critical angle.",
      "So the light is totally internally reflected."], 1,
     [o("The core has a higher refractive index than the material around it.", True),
      o("The material around the core has a higher refractive index than the core.", why="That says the same as the student's line: the core still has the lower refractive index. Light can be totally internally reflected only if the core has the higher one."),
      o("The core has a higher density than the material around it.", why="Density (mass per volume) is not what matters. Light can be totally internally reflected only if the core has the higher refractive index."),
      o("The material around the core has a higher density than the core.", why="Density (mass per volume) is not what matters. Light can be totally internally reflected only if the core has the higher refractive index.")],
     "Total internal reflection needs light to be in the material with the higher refractive index. So the core must have a higher refractive index than the material around it.",
     ["optical fibre", "refractive index", "total internal reflection"], practice=True)

spot("S29-62", "P3.21", 1, "A student explains what the critical angle is.",
     ["The critical angle is an angle of incidence.", "It is measured from the normal.", "It is for light going from glass into air.",
      "At the critical angle, the refracted ray travels along the normal."], 3,
     [o("At the critical angle, the refracted ray travels along the boundary.", True),
      o("At the critical angle, the refracted ray travels back into the glass.", why="Light going back into the glass is reflected, not refracted. At the critical angle the refracted ray travels along the boundary."),
      o("At the critical angle, the refracted ray bends towards the normal.", why="Leaving glass, light bends away from the normal. At the critical angle it bends so far it travels along the boundary."),
      o("At the critical angle, the refracted ray travels straight on.", why="The ray bends as it leaves. At the critical angle the angle of refraction is 90°: along the boundary.")],
     "The critical angle is the angle of incidence for which the angle of refraction is 90°: the refracted ray travels along the boundary.",
     ["critical angle", "angle of refraction"], practice=True)

spot("S29-63", "P3.22", 2, "A student finds the critical angle of a glass block. When the ray leaving the flat side just travels along it, the ray inside makes an angle of 48° with the flat side. She calculates the refractive index.",
     ["sin c = 1 ÷ n", "sin 48° = 1 ÷ n", "n = 1 ÷ sin 48°", "n = 1.35"], 1,
     [o("sin 42° = 1 ÷ n", True),
      o("sin 132° = 1 ÷ n", why="The normal is at 90° to the flat side, so c is 90° − 48°, which is 42°, not 180° − 48°. sin 132° = sin 48°, so this still gives 1.35."),
      o("sin 42° = n", why="The angle is right, but sin c = 1 ÷ n: sin 42°, which is 0.669, is 1 ÷ n, not n. A refractive index less than 1 should look wrong."),
      o("sin 132° = n", why="Two slips: c is 90° − 48°, not 180° − 48°, and sin c = 1 ÷ n, not n.")],
     "The critical angle is measured from the normal.\nc = 90° − 48°\nc = 42°\nsin c = 1 ÷ n\nsin 42° = 1 ÷ n\nn = 1 ÷ sin 42°\nn = 1.49",
     ["critical angle", "refractive index", "normal"], carried=[2, 3], practice=True, not_with=["S29-18"])

spot("S29-64", "P3.20", 2, "A student explains how a right-angled glass prism in a periscope reflects light. The critical angle of the glass is 42°.",
     ["Light enters the prism along the normal, so it bends towards the normal.", "It meets the long face at an angle of incidence of 45°.",
      "This is greater than the critical angle of the glass.", "So the light is totally internally reflected through 90°."], 0,
     [o("Light enters the prism along the normal, so it does not change direction.", True),
      o("Light enters the prism along the normal, so it bends away from the normal.", why="A ray along the normal doesn't bend either way."),
      o("Light enters the prism along the normal, so it is totally internally reflected.", why="Light going from air into glass is never totally internally reflected. Along the normal it goes straight in."),
      o("Light enters the prism along the normal, so it reflects back out of the prism.", why="It goes into the prism: along the normal it goes straight in without bending.")],
     "A ray along the normal doesn't change direction. It then meets the long face at 45°, more than the critical angle of 42°, so it is totally internally reflected through 90°.",
     ["total internal reflection", "prism", "normal"], practice=True)


# ---------------- not_with for typed items whose answer other items print ----------------
def _shown(it):
    """Text a student sees before answering (stem, options, worked lines), not the feedback."""
    parts = [it.get("stem", "")]
    for k in ("options",):
        parts += [x["t"] for x in it.get(k, [])]
    for c in it.get("columns", []):
        parts += [c["q"]] + [x["t"] for x in c["options"]]
    for t in ("tier1", "tier2"):
        if t in it:
            parts += [it[t]["q"]] + [x["t"] for x in it[t]["options"]]
    parts += it.get("lines", [])
    if "fix" in it:
        parts += [x["t"] for x in it["fix"]["options"]]
    return " ".join(parts).lower()


for _fid, _pat in [("S28-09", r"protractor"), ("S29-02", r"total internal reflection|totally internally reflected"),
                   ("S29-09", r"optical fibre"), ("S28-22", r"gradient")]:
    _it = next(x for x in items if x["id"] == _fid)
    _nw = set(_it.get("not_with", []))
    for _x in items:
        _fam = _x["id"].rstrip("abc")
        if _x["star"] == _it["star"] and _fam != _fid and "check" in _x["use"] and _re.search(_pat, _shown(_x)):
            _nw.add(_fam)
    _it["not_with"] = sorted(_nw)
