# Astrophysics Physics-only stars (4PH1): S80 Absolute magnitude and the HR diagram (P8.11, P8.12),
# S81 Red-shift (P8.15, P8.16, P8.17) and S82 The Big Bang (P8.13, P8.14, P8.18).
# Original questions. Distractors and Spot the error mistakes come from the examiner reports (/tmp/inputs/t8/misconceptions.md):
# the standard distance left out of absolute magnitude, or size or distance discussed instead of brightness; apparent magnitude
# given for absolute magnitude; a more negative absolute magnitude read as dimmer; the brighter-looking star not taken to be the
# closer one; the HR axes reversed or "brightness" given for absolute magnitude; "top left" for the hottest stars; black holes,
# nebulae, neutron stars and supernovae given places on the HR diagram; larger main sequence stars put in the wrong place;
# red-shift explained as galaxies being further away rather than moving away; the change in wavelength confused with the
# wavelength itself; the observed wavelength used as the reference wavelength; the change not added to find the new wavelength;
# km/s and power-of-ten slips; galaxies said to move away from the Earth rather than from each other; the single-point origin
# left out; cooling left out, or global warming linked to the universe; cosmic rays or ionising background radiation given as
# evidence; describing the evidence without saying how it supports the Big Bang.
# Star data are real, rounded values (absolute magnitudes and surface temperatures as given in standard star catalogues).
# Reference wavelengths are real lines rounded to 3 s.f. (hydrogen 656 nm, 486 nm and 434 nm; sodium 589 nm; calcium 393 nm;
# magnesium 518 nm). Red-shift data are chosen so every answer is exact.
# The HR diagram can't be drawn on the page, so positions are described in words: absolute magnitude up the vertical axis
# (brighter, more negative, at the top); surface temperature along the horizontal axis, decreasing to the right.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# The review page fills {placeholders} in stems, options, why and feedback text.

C = 3.0e8


def _r(x):
    """Round a computed answer so float noise never shows."""
    return float("%.10g" % x)


def _sf(x, d=2):
    """Standard form as students write it: 4.5 × 10⁶."""
    sup = str.maketrans("-0123456789", "⁻⁰¹²³⁴⁵⁶⁷⁸⁹")
    m, e = (("%." + str(d) + "e") % x).split("e")
    m = m.rstrip("0").rstrip(".") if "." in m and d > 1 else m
    return "%s × 10%s" % (m, str(int(e)).translate(sup))


def _n(x):
    """Plain number with a space every three digits from 10 000 up: 12 000, 669.12."""
    s = ("%.6f" % x).rstrip("0").rstrip(".") if isinstance(x, float) else str(x)
    i, _, d = s.partition(".")
    if len(i.lstrip("-")) >= 5:
        i = "{:,}".format(int(i)).replace(",", " ")
    return i + ("." + d if d else "")


def _split_by(item_id, notes, levels):
    """Split on the _b band index stored in each variant, then drop _b."""
    split(item_id, lambda v: v["_b"], notes=notes, levels=levels)
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            for v in it["variants"]:
                v.pop("_b", None)


def _set(item_id, **kw):
    for it in items:
        if it["id"] == item_id:
            it.update(kw)


def _prune(item_id):
    """Drop any wrong_from expression that gives the right answer (within 1%) for some variant of this item."""
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            keep = []
            for ex in it["tests"]["wrong_from"]:
                bad = False
                for vv in it["variants"]:
                    env = {k: x for k, x in vv.items() if isinstance(x, (int, float))}
                    w = eval(ex, {"__builtins__": {}}, env)
                    if abs(w - vv["answer"]) <= 0.006 * abs(vv["answer"]):
                        bad = True
                if not bad:
                    keep.append(ex)
            it["tests"]["wrong_from"] = keep


# =====================================================================
# S80 Absolute magnitude and the HR diagram
# P8.11 how the brightness of a star at a standard distance can be represented using absolute magnitude
# =====================================================================

mcq("S80-01", "P8.11", 1, "What does a star's absolute magnitude tell you?",
    [o("How bright it would look from a standard distance", True),
     o("How bright it looks from the Earth", why="That depends on how far away the star is as well as how much light it gives out. Absolute magnitude imagines every star at the same standard distance."),
     o("How large it would look from a standard distance", why="Absolute magnitude is about brightness, not size. It is how bright the star would look from a standard distance."),
     o("How large it looks from the Earth", why="Absolute magnitude is about brightness, not size, and it doesn't use the star's real distance from the Earth.")],
    "Absolute magnitude is the brightness a star would have if it were at a standard distance from us. Putting every star at the same distance lets astronomers compare the light the stars really give out.",
    ["absolute magnitude", "standard distance", "brightness"], not_with=["S80-02", "S80-61"])

typed("S80-02", "P8.11", 1, "Complete the sentence. Absolute magnitude is the brightness a star would have if it were at a ______ distance from the Earth.", "One word",
      ["standard", "fixed", "set", "same", "agreed", "standard distance", "fixed distance", "10 parsecs", "ten parsecs", "10 parsec", "32.6 light years",
       "32.6 light year", "32 light years", "the same", "a standard", "certain fixed", "10 pc", "10pc", "constant", "particular", "specific", "common", "uniform",
       "set distance", "given", "chosen", "certain", "certain distance", "equal", "equal distance"],
      ["close", "far", "large", "small", "short", "long", "known", "different", "great", "big", "near", "average", "real", "measured", "light year", "1 light year",
       "infinite", "huge", "closer", "further"],
      ["standard", "Standard", "standrad", "fixed", "set", "a set", "the same", "same", "10 parsecs", "ten parsecs", "32.6 light years", "standard distance", "agreed", "certain", "a certain distance", "equal",
       "standardised", "a standardised", "standardized"],
      ["close", "far", "large", "known", "different", "short", "near", "real", "average", "huge", "not standard", "light year"],
      "Absolute magnitude imagines every star at the same standard distance (10 parsecs, about 32.6 light years). Then differences in brightness come only from the light the stars give out.",
      ["absolute magnitude", "standard distance"],
      rw={"close": "The distance must be the same for every star: a standard distance.",
          "near": "The distance must be the same for every star: a standard distance.",
          "closer": "The distance must be the same for every star: a standard distance.",
          "far": "The distance must be the same for every star: a standard distance.",
          "further": "The distance must be the same for every star: a standard distance.",
          "large": "Any size of distance would do, as long as it is the same for every star: a standard distance.",
          "great": "Any size of distance would do, as long as it is the same for every star: a standard distance.",
          "big": "Any size of distance would do, as long as it is the same for every star: a standard distance.",
          "huge": "Any size of distance would do, as long as it is the same for every star: a standard distance.",
          "infinite": "Any size of distance would do, as long as it is the same for every star: a standard distance.",
          "small": "Any size of distance would do, as long as it is the same for every star: a standard distance.",
          "short": "Any size of distance would do, as long as it is the same for every star: a standard distance.",
          "long": "Any size of distance would do, as long as it is the same for every star: a standard distance.",
          "known": "Every star's real distance could be known and still differ. The key idea is one distance for all stars: a standard distance.",
          "measured": "Every star's real distance could be measured and still differ. The key idea is one distance for all stars: a standard distance.",
          "real": "At its real distance, a star's brightness depends on how far away it is. Absolute magnitude uses a standard distance.",
          "different": "The point is that the distance is the same for every star: a standard distance.",
          "average": "The distance isn't an average of real distances. It is one agreed, standard distance for every star.",
          "light year": "The standard distance is 10 parsecs, about 32.6 light years, not 1 light year. The word needed is standard.",
          "1 light year": "The standard distance is 10 parsecs, about 32.6 light years, not 1 light year. The word needed is standard."},
      accept_if=[["standard"], ["standardised"], ["standardized"], ["fixed"], ["same"], ["parsecs"], ["parsec"], ["32.6"], ["constant"], ["uniform"], ["specific"], ["particular"], ["certain"], ["equal"]],
      reject_words=["not", "different", "real"],
      not_with=["S80-01", "S80-61"])

_M3 = [{"k": "Rigel", "km": "−7.8", "d1": "Aldebaran", "m1": "−0.6", "d2": "The Sun", "m2": "+4.8", "d3": "Proxima Centauri", "m3": "+15.5"},
       {"k": "Betelgeuse", "km": "−5.9", "d1": "Vega", "m1": "+0.6", "d2": "Aldebaran", "m2": "−0.6", "d3": "Sirius B", "m3": "+11.2"},
       {"k": "Spica", "km": "−3.5", "d1": "Arcturus", "m1": "−0.3", "d2": "Alpha Centauri A", "m2": "+4.4", "d3": "Barnard's Star", "m3": "+13.2"},
       {"k": "Deneb", "km": "−8.4", "d1": "Antares", "m1": "−5.3", "d2": "The Sun", "m2": "+4.8", "d3": "Procyon B", "m3": "+13.0"}]
mcq("S80-03", "P8.11", 2, "Four stars have these approximate absolute magnitudes. Which star gives out the most light?",
    [o("{k}: {km}", True),
     o("{d1}: {m1}", why="On the magnitude scale, a lower (more negative) number means a brighter star. {k}'s {km} is lower than {m1}."),
     o("{d2}: {m2}", why="A lower (more negative) absolute magnitude means a brighter star. {k}'s {km} is lower than {m2}."),
     o("{d3}: {m3}", why="This has the largest number, so it is the dimmest of the four. On the magnitude scale, the lower the number, the brighter the star.")],
    "The lower (more negative) the absolute magnitude, the brighter the star at the standard distance, so the more light it gives out. {k}, at {km}, is the brightest of these four.",
    ["absolute magnitude", "brightness"], variants=_M3, not_with=["S80-12"])

cols("S80-04", "P8.11", 2, "Star P has an absolute magnitude of {p}. Star Q has an absolute magnitude of {q}. Choose one answer in each column.",
     [("Which star gives out more light?", [o("Star P", True),
                                          o("Star Q", why="Q has the larger number. On the magnitude scale a larger number means a dimmer star, so Q gives out less light."),
                                          o("Both the same", why="Different absolute magnitudes mean the stars would look different at the same distance, so they give out different amounts of light.")]),
      ("Distance from the Earth", [o("Star P is closer", why="Absolute magnitude imagines both stars at the same distance, so it tells you nothing about their real distances."),
                                   o("Star Q is closer", why="Absolute magnitude imagines both stars at the same distance, so it tells you nothing about their real distances."),
                                   o("Can't tell", True)])],
     "A lower absolute magnitude means a brighter star at the standard distance, so P gives out more light. Absolute magnitude puts every star at the same distance, so it says nothing about how far away each star really is.",
     ["absolute magnitude", "standard distance"],
     variants=[{"p": "−2", "q": "+8"}, {"p": "−6", "q": "+1"}, {"p": "+3", "q": "+12"}, {"p": "−4", "q": "−1"}])

twotier("S80-05", "P8.11", 2, "{s} has an absolute magnitude of about {m}. The Sun's absolute magnitude is about +4.8. A student says {s} must be dimmer than the Sun, because {m} is a smaller number than +4.8.",
        "At the same distance from us, which would look brighter?",
        [o("{s}", True),
         o("The Sun", why="The magnitude scale runs backwards: the lower (more negative) the number, the brighter the star."),
         o("Both the same", why="The two absolute magnitudes are different, so at the same distance the stars would look different.")],
        "Why?",
        [o("Lower absolute magnitudes mean brighter stars.", True, sup="{s}"),
         o("Smaller numbers on a scale mean less light.", why="That is the student's mistake. The magnitude scale runs backwards: lower, more negative values mean brighter stars.", sup="The Sun"),
         o("Negative values mean a star is moving away.", why="Absolute magnitude is about brightness, not movement. Lower means brighter.", sup="The Sun"),
         o("Stars at the same distance look equally bright.", why="Only if they give out the same light. Different absolute magnitudes mean they would look different at the same distance.", sup="Both the same")],
        "On the magnitude scale, lower (more negative) numbers mean brighter stars. At the same distance, {s} ({m}) would look far brighter than the Sun (+4.8).",
        ["absolute magnitude", "brightness"],
        variants=[{"s": "Rigel", "m": "−7.8"}, {"s": "Betelgeuse", "m": "−5.9"}, {"s": "Deneb", "m": "−8.4"}, {"s": "Spica", "m": "−3.5"}],
        not_with=["S80-11", "S80-12"])

mcq("S80-06", "P8.11", 2, "Astronomers compare stars using absolute magnitude, not how bright the stars look from the Earth. What does this take out of the comparison?",
    [o("Differences in the stars' distances", True),
     o("Differences in the stars' temperatures", why="A hotter star gives out more light, so temperature still affects absolute magnitude. What absolute magnitude takes out is distance."),
     o("Differences in the stars' sizes", why="A larger star gives out more light, so size still affects absolute magnitude. What absolute magnitude takes out is distance."),
     o("Differences in the stars' ages", why="A star's age can change the light it gives out, and absolute magnitude still shows that. What it takes out is distance.")],
    "A nearby dim star can look brighter than a distant bright one. Absolute magnitude imagines every star at the same standard distance, so the comparison shows only the light each star gives out.",
    ["absolute magnitude", "standard distance"])

twotier("S80-07", "P8.11", 3, "Stars {a} and {b} have the same absolute magnitude. Seen from the Earth, star {a} looks much brighter than star {b}.",
        "Which star is closer to the Earth?",
        [o("Star {a}", True),
         o("Star {b}", why="Both stars give out the same amount of light, so the one that looks dimmer must be further away."),
         o("You can't tell", why="The same absolute magnitude means they give out the same amount of light, so any difference in how bright they look comes from distance.")],
        "Why?",
        [o("They give out equal light, so the nearer one looks brighter.", True, sup="Star {a}"),
         o("A star that looks dimmer gives out more light, so it is nearer.", why="Both give out the same light: their absolute magnitudes are equal.", sup="Star {b}"),
         o("Absolute magnitude says nothing about the light a star gives out.", why="It does: it is the brightness at a standard distance, so equal values mean equal light given out.", sup="You can't tell"),
         o("Stars with equal absolute magnitudes are always equally far away.", why="Absolute magnitude imagines the stars at a standard distance; their real distances can be very different.", sup="You can't tell")],
        "Equal absolute magnitudes mean the stars give out the same amount of light. The one that looks brighter from the Earth must be closer.",
        ["absolute magnitude", "standard distance"], variants=[{"a": "P", "b": "Q"}, {"a": "X", "b": "Y"}, {"a": "Z", "b": "X"}],
        not_with=["S80-08", "S80-64"])

mcq("S80-08", "P8.11", 3, "Stars {a} and {b} look equally bright from the Earth. Star {a} has an absolute magnitude of {ma}. Star {b} has an absolute magnitude of {mb}. Which statement is correct?",
    [o("Star {a} is further away than star {b}.", True),
     o("Star {b} is further away than star {a}.", why="Star {b} has the higher absolute magnitude, so it gives out less light. To look as bright as {a}, it must be nearer."),
     o("Star {a} is hotter than star {b}.", why="Absolute magnitude and how bright a star looks don't tell you its surface temperature. Compare distances."),
     o("Star {b} is hotter than star {a}.", why="Absolute magnitude and how bright a star looks don't tell you its surface temperature. Compare distances.")],
    "Star {a} gives out more light (lower absolute magnitude) but looks no brighter, so it must be further away.",
    ["absolute magnitude", "standard distance"],
    variants=[{"a": "P", "b": "Q", "ma": "−4", "mb": "+2"}, {"a": "Z", "b": "X", "ma": "−1", "mb": "+5"}, {"a": "Y", "b": "X", "ma": "+1", "mb": "+9"}],
    not_with=["S80-07", "S80-64"])

mcq("S80-09", "P8.11", 3, "Star X has an absolute magnitude of {m}. Suppose star X were moved to twice its present distance from the Earth. What would happen to its absolute magnitude?",
    [o("It would stay the same, because it uses a standard distance", True),
     o("It would stay the same, because it would look just as bright", why="From twice as far away the star would look dimmer. Its absolute magnitude still stays {m}, because it is the brightness at a standard distance, not at its real distance."),
     o("It would become larger, because the star would look dimmer", why="The star would look dimmer from the Earth, but absolute magnitude always uses the same standard distance, so it stays {m}."),
     o("It would become smaller, because the star would look dimmer", why="Absolute magnitude doesn't depend on the star's real distance: it is the brightness at a standard distance, so it stays {m}.")],
    "Absolute magnitude imagines the star at a standard distance, so moving it doesn't change it: still {m}. Only how bright it looks from the Earth would change.",
    ["absolute magnitude", "standard distance"],
    variants=[{"m": "−1"}, {"m": "+3"}, {"m": "−4"}],
    not_with=["S80-10"])

mcq("S80-29", "P8.11", 3, "From the Earth, {n} looks brighter than {f}. Yet {f} has a much lower absolute magnitude (about {fm}) than {n} (about {nm}). What explains this?",
    [o("{n} is much closer to the Earth than {f}.", True),
     o("{n} gives out more light than {f}.", why="{f}'s lower absolute magnitude means it gives out far more light. {n} looks brighter only because it is much closer."),
     o("{n} is a much larger star than {f}.", why="{f} is far larger than {n}. {n} looks brighter only because it is much closer."),
     o("{f}'s absolute magnitude is measured from the Sun.", why="Absolute magnitude is the brightness at a standard distance for every star. {n} looks brighter because it is much closer.")],
    "{f} gives out far more light than {n} (lower absolute magnitude), but it is much further away, so from the Earth it looks dimmer.",
    ["absolute magnitude", "standard distance"],
    variants=[{"n": "Sirius A", "nm": "+1.4", "f": "Rigel", "fm": "−7.8"}, {"n": "Sirius A", "nm": "+1.4", "f": "Deneb", "fm": "−8.4"},
              {"n": "Alpha Centauri A", "nm": "+4.4", "f": "Antares", "fm": "−5.3"}],
    not_with=["S80-03", "S80-05"])

mcq("S80-10", "P8.11", 2, "Which of these would change a star's absolute magnitude?",
    [o("A change in the amount of light the star gives out", True),
     o("A change in the star's distance from the Earth", why="Absolute magnitude always imagines the star at the same standard distance, so its real distance doesn't change it."),
     o("A change in the telescope used to observe the star", why="Absolute magnitude belongs to the star. A different telescope doesn't change how much light the star gives out."),
     o("A change in the star's position in the night sky", why="Where a star appears in the sky doesn't change how much light it gives out.")],
    "Absolute magnitude depends only on the light the star gives out, because the distance is always the standard one. Moving the star nearer or further would change how bright it looks, not its absolute magnitude.",
    ["absolute magnitude", "standard distance"])

spot("S80-11", "P8.11", 2, "Star P has an absolute magnitude of −3 and star Q has an absolute magnitude of +6. A student compares them.",
     ["Absolute magnitude is how bright a star would look from a standard distance.",
      "The larger the absolute magnitude, the brighter the star.",
      "So star Q gives out more light than star P."], 1,
     [o("The lower the absolute magnitude, the brighter the star.", True),
      o("The lower the absolute magnitude, the dimmer the star.", why="That says the same as the student's line, the other way round. On the magnitude scale, lower (more negative) means brighter."),
      o("The lower the absolute magnitude, the closer the star.", why="Absolute magnitude imagines every star at the same distance, so it doesn't show how close a star is. A lower value means a brighter star."),
      o("The larger the absolute magnitude, the hotter the star.", why="Absolute magnitude is about brightness, not temperature. A lower value means a brighter star.")],
     "Line 2 has the scale backwards: the lower (more negative) the absolute magnitude, the brighter the star. So star P, at −3, gives out more light than star Q, at +6.",
     ["absolute magnitude", "brightness"], carried=[2], not_with=["S80-05", "S80-12"])

multi("S80-12", "P8.11", 2, "Which of these statements about absolute magnitude are true? Choose all that apply.",
      [o("At the same distance, a star of absolute magnitude −2 looks brighter than one of +3.", True),
       o("It compares stars as if they were all the same distance away.", True),
       o("A star's absolute magnitude changes as the Earth moves around the Sun.", why="Absolute magnitude uses a standard distance, so the Earth's movement doesn't change it."),
       o("At the same distance, a star of absolute magnitude +10 looks brighter than one of +1.", why="The magnitude scale runs backwards: +1 is brighter than +10."),
       o("At the same distance, a star of absolute magnitude −5 looks brighter than one of −1.", True),
       o("It is the brightness of a star seen from the Earth.", why="That depends on distance too. Absolute magnitude is the brightness at a standard distance.")],
      "Absolute magnitude is the brightness a star would have at a standard distance. The lower (more negative) the number, the brighter the star.",
      ["absolute magnitude", "standard distance"], not_with=["S80-03", "S80-05", "S80-11"])

# =====================================================================
# P8.12 the main components of the Hertzsprung-Russell (HR) diagram
# =====================================================================

_AX = ["Absolute magnitude", "Surface temperature", "Distance from the Earth", "Mass"]
cols("S80-13", "P8.12", 1, "What is plotted on each axis of an HR diagram? Choose one answer in each column.",
     [("Vertical axis", [o(_AX[0], True), o(_AX[1], why="Surface temperature goes along the horizontal axis."),
                         o(_AX[2], why="Distance isn't plotted: absolute magnitude imagines every star at the same distance."),
                         o(_AX[3], why="Mass isn't plotted on an HR diagram.")]),
      ("Horizontal axis", [o(_AX[0], why="Absolute magnitude goes up the vertical axis."), o(_AX[1], True),
                           o(_AX[2], why="Distance isn't plotted: absolute magnitude imagines every star at the same distance."),
                           o(_AX[3], why="Mass isn't plotted on an HR diagram.")])],
     "An HR diagram plots absolute magnitude (up the vertical axis) against surface temperature (along the horizontal axis, hottest on the left).",
     ["HR diagram", "absolute magnitude", "surface temperature"], not_with=["S80-62"])

typed("S80-14", "P8.12", 1, "On an HR diagram, on which side are the stars with the hottest surfaces?", "A short phrase",
      ["left", "left hand side", "left side", "the left", "on the left", "left-hand side", "lhs", "left hand", "the left hand side", "towards the left", "far left",
       "left of the diagram", "on the left hand side", "to the left"],
      ["right", "top left", "top", "bottom", "bottom left", "right hand side", "top right", "bottom right", "middle", "centre", "upper left", "lower left"],
      ["left", "Left", "left-hand side", "on the left", "the left side", "left hand", "LHS", "to the left", "lefft", "far left"],
      ["right", "top left", "top", "bottom", "bottom left", "right hand side", "middle", "upper left", "not left"],
      "Surface temperature decreases from left to right on an HR diagram, so the hottest stars are on the left-hand side, from the top (bright blue stars) to the bottom (white dwarfs).",
      ["HR diagram", "surface temperature"],
      rw={"right": "Temperature decreases to the right, so the coolest stars are on the right. The hottest are on the left.",
          "right hand side": "Temperature decreases to the right, so the coolest stars are on the right. The hottest are on the left.",
          "top right": "Top right is where cool, bright red giants are. The hottest stars are on the left.",
          "bottom right": "Bottom right is where cool, dim red stars are. The hottest stars are on the left.",
          "top left": "In the exam, 'top left' lost this mark: hot stars run down the whole left-hand side, including the white dwarfs at the bottom. Give the side: the left.",
          "upper left": "In the exam, 'top left' lost this mark: hot stars run down the whole left-hand side, including the white dwarfs at the bottom. Give the side: the left.",
          "bottom left": "Hot stars run down the whole left-hand side, from the top down to the white dwarfs. Give the side: the left.",
          "lower left": "Hot stars run down the whole left-hand side, from the top down to the white dwarfs. Give the side: the left.",
          "top": "The top is where the brightest stars are, which can be hot or cool. Temperature runs across: the hottest are on the left.",
          "bottom": "The bottom is where the dimmest stars are. Temperature runs across: the hottest are on the left.",
          "middle": "Temperature runs across the diagram, decreasing to the right. The hottest stars are on the left.",
          "centre": "Temperature runs across the diagram, decreasing to the right. The hottest stars are on the left."},
      accept_if=[["left"]], reject_words=["right", "top", "bottom", "upper", "lower", "not"],
      not_with=["S80-15", "S80-25", "S80-62"])

_RG = ["Top left", "Top right", "Bottom left", "Bottom right", "A band from top left to bottom right"]
cols("S80-15", "P8.12", 1, "Where on an HR diagram is each group of stars? Choose one answer in each column.",
     [("Main sequence", [o(_RG[0], why="Only the hottest, brightest main sequence stars are there. The main sequence is a band running from top left to bottom right."),
                         o(_RG[1], why="Top right is where cool, very bright stars are: red giants."),
                         o(_RG[2], why="Bottom left is where hot, dim stars are: white dwarfs."),
                         o(_RG[3], why="Only the coolest, dimmest main sequence stars are there. The main sequence is a band from top left to bottom right."),
                         o(_RG[4], True)]),
      ("Red giants", [o(_RG[0], why="Top left stars are hot and bright. Red giants are cool, so they are on the right."),
                      o(_RG[1], True),
                      o(_RG[2], why="Bottom left is where hot, dim stars are: white dwarfs. Red giants are cool and bright."),
                      o(_RG[3], why="Bottom right stars are cool and dim. Red giants are cool but very bright, so they are near the top."),
                      o(_RG[4], why="That band is the main sequence, where stars like the Sun are.")]),
      ("White dwarfs", [o(_RG[0], why="Top left stars are hot and very bright. White dwarfs are hot but dim, so they are at the bottom."),
                        o(_RG[1], why="Top right is where cool, very bright stars are: red giants."),
                        o(_RG[2], True),
                        o(_RG[3], why="Bottom right stars are cool and dim. White dwarfs are dim but hot, so they are on the left."),
                        o(_RG[4], why="That band is the main sequence, where stars like the Sun are.")])],
     "The main sequence runs from top left (hot, bright) to bottom right (cool, dim). Red giants are top right: cool but very bright. White dwarfs are bottom left: hot but dim.",
     ["HR diagram", "main sequence", "red giant", "white dwarf"],
     not_with=["S80-14", "S80-16", "S80-17", "S80-18", "S80-21", "S80-22", "S80-23", "S80-26", "S80-27", "S80-62", "S80-63"])

twotier("S80-16", "P8.12", 2, "Star {s} is plotted in the bottom left of an HR diagram.",
        "What type of star is it?",
        [o("A white dwarf", True),
         o("A red giant", why="Red giants are in the top right: cool but very bright."),
         o("A main sequence star like the Sun", why="The Sun is in the middle of the main sequence band, not the bottom left corner.")],
        "Why is it there?",
        [o("It has a hot surface but is very dim.", True, sup="A white dwarf"),
         o("It has a cool surface but is very bright.", why="Cool, bright stars are top right. Bottom left means hot (left) and dim (bottom).", sup="A red giant"),
         o("It has a cool surface and is very dim.", why="Cool, dim stars are bottom right. The left side is the hot side.", sup="A main sequence star like the Sun"),
         o("It is fusing hydrogen in its core, like the Sun.", why="That is true of main sequence stars, which lie along the band. Bottom left means hot and dim: a white dwarf.", sup="A main sequence star like the Sun")],
        "Left on an HR diagram means hot; bottom means dim. A hot, dim star is a white dwarf: the small, hot core left behind by a star like the Sun.",
        ["HR diagram", "white dwarf"], variants=[{"s": "P"}, {"s": "X"}, {"s": "W"}],
        not_with=["S80-15", "S80-18", "S80-21", "S80-27", "S80-63"])

cols("S80-17", "P8.12", 2, "Compare a red giant with the Sun. Choose one answer in each column.",
     [("Surface temperature of the red giant", [o("Hotter than the Sun", why="A red giant's red colour shows a cooler surface than the yellow Sun."),
                                                o("Cooler than the Sun", True),
                                                o("About the same as the Sun", why="A red giant is red, the Sun is yellow: different colours mean different surface temperatures.")]),
      ("Absolute magnitude of the red giant", [o("Lower than the Sun's", True),
                                               o("Higher than the Sun's", why="A higher absolute magnitude would mean dimmer. Red giants are much brighter than the Sun."),
                                               o("About the same as the Sun's", why="Red giants are much brighter than the Sun, so their absolute magnitude is lower.")])],
     "A red giant is cooler than the Sun but much brighter, because it is huge. So on the HR diagram it is up (lower absolute magnitude) and to the right (cooler) of the Sun.",
     ["red giant", "absolute magnitude", "surface temperature"], not_with=["S80-15", "S80-26"])

cols("S80-18", "P8.12", 2, "Compare a white dwarf with the Sun. Choose one answer in each column.",
     [("Surface temperature of the white dwarf", [o("Hotter than the Sun", True),
                                                  o("Cooler than the Sun", why="A white dwarf is the hot core left behind by a star. Its surface is hotter than the yellow Sun's."),
                                                  o("About the same as the Sun", why="A white dwarf's surface is hotter than the Sun's: that is why it is on the left.")]),
      ("Absolute magnitude of the white dwarf", [o("Lower than the Sun's", why="A lower absolute magnitude would mean brighter. White dwarfs are tiny and much dimmer than the Sun."),
                                                 o("Higher than the Sun's", True),
                                                 o("About the same as the Sun's", why="White dwarfs are tiny and much dimmer than the Sun, so their absolute magnitude is higher.")])],
     "A white dwarf is hotter than the Sun but far dimmer, because it is tiny. So on the HR diagram it is down (higher absolute magnitude) and to the left (hotter) of the Sun.",
     ["white dwarf", "absolute magnitude", "surface temperature"], not_with=["S80-15", "S80-16", "S80-27"])

mcq("S80-19", "P8.12", 3, "Star M is a main sequence star with much more mass than the Sun. Where is it on an HR diagram, compared with the Sun?",
    [o("Further up and further left", True),
     o("Further up and further right", why="Up and right is cooler and brighter: the red giants. A massive main sequence star is hotter than the Sun, so it is further left."),
     o("Further down and further left", why="Down and left is hotter but dimmer. A massive main sequence star is brighter than the Sun, so it is higher."),
     o("Further down and further right", why="That is where smaller main sequence stars are: cooler and dimmer than the Sun.")],
    "Along the main sequence, the more massive the star, the hotter and brighter it is. So a main sequence star with more mass than the Sun is further up and to the left.",
    ["main sequence", "HR diagram"], not_with=["S80-23"])

multi("S80-20", "P8.12", 2, "Which of these can be plotted on an HR diagram? Choose all that apply.",
      [o("A red giant", True),
       o("A white dwarf", True),
       o("The Sun", True),
       o("A black hole", why="A black hole gives out no light of its own, so it has no absolute magnitude or surface temperature to plot."),
       o("A nebula", why="A nebula is a cloud of dust and gas, not a star. The HR diagram plots stars."),
       o("A supernova", why="A supernova is a short-lived explosion, not a stage with a steady place on the HR diagram.")],
      "An HR diagram plots stars: main sequence stars such as the Sun, giants and white dwarfs. Nebulae, supernovae and black holes have no place on it.",
      ["HR diagram", "main sequence", "red giant", "white dwarf"], not_with=["S80-21"])

mcq("S80-21", "P8.12", 2, "Why can {b} not be plotted on an HR diagram?",
    [o("It is not a star and only reflects sunlight.", True),
     o("It is too close to the Earth for its distance to be measured.", why="Absolute magnitude imagines every object at the same distance, so being close isn't the problem. {B} is not a star: it only reflects sunlight."),
     o("It is too small to be seen without a telescope.", why="We can see {b} easily in the night sky. The problem is that it only reflects sunlight; it isn't a star."),
     o("It has a surface too cool to give out any radiation.", why="Cool stars are plotted on the right, and every object gives out some radiation. {B} can't be plotted because it is not a star: the light we see from it is reflected sunlight.")],
    "An HR diagram plots stars by the light they give out. {B} is not a star: the light we see from it is reflected from the Sun, so it has no place on the diagram.",
    ["HR diagram"], not_with=["S80-20"],
    variants=[{"b": "the Moon", "B": "The Moon"}, {"b": "Jupiter", "B": "Jupiter"}, {"b": "Mars", "B": "Mars"}])

_POS = ["Near the middle of the main sequence", "Near the top left of the main sequence", "Near the bottom right of the main sequence", "Among the red giants"]
mcq("S80-22", "P8.12", 1, "Where is the Sun on an HR diagram?",
    [o(_POS[0], True),
     o(_POS[1], why="Top left is for main sequence stars much hotter and brighter than the Sun, such as Spica."),
     o(_POS[2], why="Bottom right is for small main sequence stars, cooler and dimmer than the Sun, such as Proxima Centauri."),
     o(_POS[3], why="The Sun is a main sequence star now. It will become a red giant much later in its life.")],
    "The Sun is a main sequence star with an average surface temperature and brightness, so it sits near the middle of the main sequence band.",
    ["main sequence", "HR diagram"], not_with=["S80-23", "S80-24", "S80-26", "S80-15"])

mcq("S80-23", "P8.12", 2, "Proxima Centauri is a small red main sequence star. Its surface temperature is about 3000 K and its absolute magnitude is about +15.5. Where is it on an HR diagram?",
    [o(_POS[2], True),
     o(_POS[1], why="Top left is for main sequence stars that are hot and bright. Proxima Centauri is cool and very dim."),
     o(_POS[0], why="The middle is for stars like the Sun (about 5800 K, about +4.8). Proxima Centauri is cooler and much dimmer."),
     o(_POS[3], why="Red giants are cool but very bright. With an absolute magnitude of +15.5, Proxima Centauri is very dim.")],
    "Cool means right; dim (high absolute magnitude) means bottom. Proxima Centauri is at the bottom right end of the main sequence.",
    ["main sequence", "HR diagram"], not_with=["S80-22", "S80-19", "S80-15"])

_ST = ["White dwarf", "Red giant", "Main sequence"]
cols("S80-24", "P8.12", 3, "Three stars have these data. Star P: surface temperature about {tp} K, absolute magnitude {mp}. Star Q: about {tq} K, absolute magnitude {mq}. "
     "Star R: about {tr} K, absolute magnitude {mr}. Which region of the HR diagram is each star in? Choose one answer in each column.",
     [("Star P", [o(_ST[0], True), o(_ST[1], why="Red giants are cool and bright. Star P is hot ({tp} K) and dim ({mp})."),
                  o(_ST[2], why="A main sequence star this hot would be very bright. Star P is hot but dim ({mp}): a white dwarf.")]),
      ("Star Q", [o(_ST[0], why="White dwarfs are hot and dim. Star Q is cool ({tq} K) and bright ({mq})."), o(_ST[1], True),
                  o(_ST[2], why="A main sequence star this cool would be dim. Star Q is cool but bright ({mq}): a red giant.")]),
      ("Star R", [o(_ST[0], why="White dwarfs are far dimmer: about +10 or more. Star R is like the Sun."),
                  o(_ST[1], why="Red giants are cooler and much brighter. Star R's values are like the Sun's."),
                  o(_ST[2], True)])],
     "Hot and dim (left, bottom): white dwarf. Cool and bright (right, top): red giant. A Sun-like temperature and absolute magnitude: main sequence.",
     ["HR diagram", "main sequence", "red giant", "white dwarf"],
     variants=[{"tp": "25 000", "mp": "+11.2", "tq": "3900", "mq": "−0.6", "tr": "5800", "mr": "+4.8"},
               {"tp": "16 000", "mp": "+11.5", "tq": "4300", "mq": "−0.3", "tr": "5800", "mr": "+4.4"},
               {"tp": "20 000", "mp": "+10.5", "tq": "4000", "mq": "−1.0", "tr": "5300", "mr": "+5.7"}],
     not_with=["S80-22"])

spot("S80-25", "P8.12", 2, "A student describes the axes of an HR diagram.",
     ["The vertical axis shows absolute magnitude.",
      "The brightest stars are at the top.",
      "Surface temperature increases from left to right.",
      "So red giants, which are cool and bright, are in the top left."], 2,
     [o("Surface temperature decreases from left to right.", True),
      o("Surface temperature decreases from right to left.", why="That says the same as the student's line: hottest on the right. Temperature decreases from left to right, with the hottest stars on the left."),
      o("Surface temperature decreases from top to bottom.", why="Temperature runs across the diagram, not up and down it: it decreases from left to right."),
      o("Absolute magnitude increases from right to left.", why="Absolute magnitude is on the vertical axis. Temperature runs across, decreasing to the right.")],
     "Line 3 is backwards: surface temperature decreases from left to right, with the hottest stars on the left. So the cool, bright red giants are in the top right.",
     ["HR diagram", "surface temperature", "red giant"], carried=[3], not_with=["S80-14", "S80-15", "S80-26", "S80-62"])

twotier("S80-26", "P8.12", 3, "Later in its life, the Sun will become a red giant.",
        "How will the Sun's position on the HR diagram move?",
        [o("Up and to the right", True),
         o("Up and to the left", why="Left means hotter. As a red giant, the Sun's surface will be cooler, so it moves right."),
         o("Down and to the right", why="Down means dimmer. A red giant is far brighter than the Sun is now, so it moves up."),
         o("Down and to the left", why="That is the later move, when the red giant becomes a white dwarf: hotter but dimmer.")],
        "Why?",
        [o("Its surface will be cooler, but it will be much brighter.", True, sup="Up and to the right"),
         o("Its surface will be hotter, and it will be much brighter.", why="A red giant's surface is cooler than the Sun's now: red is cooler than yellow.", sup="Up and to the left"),
         o("Its surface will be cooler, and it will be much dimmer.", why="A red giant is huge, so it gives out far more light than the Sun does now.", sup="Down and to the right"),
         o("Its surface will be hotter, but it will be much dimmer.", why="That describes a white dwarf, the stage after the red giant.", sup="Down and to the left")],
        "A red giant is cooler (moves right) and much brighter (moves up) than the Sun now. Later, as a white dwarf, it will move down and to the left: hotter but much dimmer.",
        ["red giant", "HR diagram", "absolute magnitude"], not_with=["S80-17", "S80-15", "S80-22", "S80-25"])

typed("S80-27", "P8.12", 1, "On an HR diagram, what type of star is found in the bottom left corner?", "Two words",
      ["white dwarf", "white dwarfs", "a white dwarf", "white dwarf stars", "white dwarf star", "whitedwarf", "white dwarves", "white drawf", "white drawfs"],
      ["red giant", "red giants", "red dwarf", "dwarf", "main sequence", "neutron star", "black hole", "blue giant", "supergiant", "red supergiant", "dwarf star",
       "brown dwarf", "white giant", "blue dwarf", "white star"],
      ["white dwarf", "White dwarfs", "white dwarves", "white dwarf stars", "whit dwarf", "white dwarff", "a white dwarf", "white drawf", "white drawfs"],
      ["red giant", "red dwarf", "dwarf", "main sequence", "neutron star", "black hole", "white giant", "blue dwarf", "white star"],
      "Bottom left on an HR diagram means hot (left) but dim (bottom): white dwarfs, the small hot cores left by stars like the Sun.",
      ["white dwarf", "HR diagram"],
      rw={"red giant": "Red giants are top right: cool and bright. Bottom left is hot and dim.",
          "red giants": "Red giants are top right: cool and bright. Bottom left is hot and dim.",
          "red dwarf": "Small red stars are at the bottom right: cool and dim. Bottom left is hot and dim: white dwarfs.",
          "dwarf": "Which kind of dwarf? Bottom left is hot and dim: white dwarfs.",
          "dwarf star": "Which kind of dwarf? Bottom left is hot and dim: white dwarfs.",
          "brown dwarf": "Bottom left is hot and dim: white dwarfs.",
          "blue dwarf": "Bottom left is hot and dim: white dwarfs.",
          "white star": "Which kind of white star? Bottom left is hot and dim: white dwarfs.",
          "white giant": "Giants are bright, near the top. Bottom left is hot and dim: white dwarfs.",
          "main sequence": "The main sequence is the band from top left to bottom right. The bottom left corner, off the band, has the white dwarfs.",
          "neutron star": "Neutron stars aren't plotted on the HR diagram. Bottom left has the white dwarfs.",
          "black hole": "Black holes give out no light, so they aren't plotted. Bottom left has the white dwarfs.",
          "blue giant": "Giants are bright, near the top. Bottom left is hot and dim: white dwarfs.",
          "supergiant": "Supergiants are the brightest stars, along the top. Bottom left is hot and dim: white dwarfs.",
          "red supergiant": "Supergiants are the brightest stars, along the top. Bottom left is hot and dim: white dwarfs."},
      accept_if=[["white", "dwarf"], ["white", "dwarfs"], ["white", "dwarves"], ["white", "drawf"]], reject_words=["red", "not", "brown", "blue", "giant"],
      not_with=["S80-15", "S80-16", "S80-18", "S80-63"])

typed("S80-28", "P8.12", 1, "Most stars, including the Sun, lie in a band running from the top left to the bottom right of an HR diagram. What is this band called?", "Two words",
      ["main sequence", "the main sequence", "main sequence stars", "main-sequence", "mainsequence", "main sequence band", "main sequence star"],
      ["red giant", "white dwarf", "sequence", "main band", "main stage", "milky way", "galaxy", "star sequence", "life cycle", "main stream", "main series", "giant branch",
       "stable stars", "stable stage"],
      ["main sequence", "Main Sequence", "main-sequence", "main sequance", "mian sequence", "main sequence stars", "the main sequence"],
      ["red giant", "white dwarf", "sequence", "main band", "main stage", "milky way", "main series", "life cycle"],
      "The band from top left (hot, bright) to bottom right (cool, dim) is the main sequence, where stars spend most of their lives, fusing hydrogen.",
      ["main sequence", "HR diagram"],
      rw={"red giant": "Red giants are in the top right, above the band.",
          "white dwarf": "White dwarfs are in the bottom left, below the band.",
          "sequence": "Give its full name: the main sequence.",
          "star sequence": "Give its full name: the main sequence.",
          "main band": "Give its name: the main sequence.",
          "main stage": "Give its name: the main sequence.",
          "main stream": "Give its name: the main sequence.",
          "main series": "Give its name: the main sequence.",
          "giant branch": "Giants are above the band. The band itself is the main sequence.",
          "stable stars": "Main sequence stars are stable, but name the band: the main sequence.",
          "stable stage": "Main sequence stars are stable, but name the band: the main sequence.",
          "milky way": "The Milky Way is our galaxy. The band on the HR diagram is the main sequence.",
          "galaxy": "The band on the HR diagram is the main sequence.",
          "life cycle": "The band on the HR diagram is the main sequence."},
      accept_if=[["main", "sequence"]], reject_words=["not", "giant", "dwarf"],
      not_with=["S80-15", "S80-22", "S80-23"])

typed("S80-30", "P8.12", 1, "On an HR diagram, which type of star is found in the top right: cool, but very bright?", "Two words",
      ["red giant", "red giants", "a red giant", "red giant stars", "red giant star", "giants", "giant", "red supergiant", "red supergiants", "supergiants",
       "supergiant", "red super giant", "red super giants", "giant stars"],
      ["white dwarf", "white dwarfs", "main sequence", "red dwarf", "dwarf", "blue giant", "neutron star", "black hole", "red star", "sun", "nebula", "red stars"],
      ["red giant", "Red giants", "red gaint", "red giants", "giants", "red supergiants", "red super giant", "a red giant", "red giant stars"],
      ["white dwarf", "main sequence", "red dwarf", "dwarf", "blue giant", "neutron star", "black hole", "red star", "not red giant"],
      "Top right on an HR diagram means cool (right) but very bright (top): red giants, and the even brighter red supergiants above them. They are bright because they are huge.",
      ["red giant", "HR diagram"],
      rw={"white dwarf": "White dwarfs are bottom left: hot but dim.",
          "white dwarfs": "White dwarfs are bottom left: hot but dim.",
          "main sequence": "The main sequence runs from top left to bottom right. Cool, bright stars sit above it: red giants.",
          "red dwarf": "Small red stars are cool but dim: bottom right. Cool and bright means red giants.",
          "dwarf": "Dwarfs are dim. Cool and very bright means red giants.",
          "blue giant": "Blue stars are hot, on the left. Cool and bright means red giants.",
          "neutron star": "Neutron stars aren't plotted on the HR diagram. Cool and bright means red giants.",
          "black hole": "Black holes give out no light, so they aren't plotted. Cool and bright means red giants.",
          "red star": "Which kind of red star? Small red stars are dim. Cool and very bright means red giants.",
          "red stars": "Which kind of red star? Small red stars are dim. Cool and very bright means red giants.",
          "sun": "The Sun is in the middle of the main sequence. Cool and very bright means red giants.",
          "nebula": "A nebula is a cloud of gas, not a star, so it isn't plotted. Cool and very bright means red giants."},
      accept_if=[["giant"], ["giants"], ["supergiant"], ["supergiants"]], reject_words=["white", "blue", "dwarf", "not", "neutron"],
      not_with=["S80-15", "S80-17", "S80-26", "S80-24"])

# ---- S80 Spot the error practice set ----
spot("S80-61", "P8.11", 1, "A student explains absolute magnitude.",
     ["Absolute magnitude is how bright a star looks from the Earth.",
      "A lower absolute magnitude means a brighter star.",
      "So it lets us compare how much light stars give out."], 0,
     [o("Absolute magnitude is how bright a star would look from a standard distance.", True),
      o("Absolute magnitude is how bright a star would look from the Sun.", why="That still depends on each star's real distance. Absolute magnitude uses a standard distance."),
      o("Absolute magnitude is how large a star would look from a standard distance.", why="Absolute magnitude is about brightness, not size."),
      o("Absolute magnitude is how large a star would look from the Sun.", why="Absolute magnitude is about brightness, not size, and it uses a standard distance.")],
     "How bright a star looks from the Earth depends on its distance too, so it can't fairly compare the light stars give out. Absolute magnitude is the brightness at a standard distance.",
     ["absolute magnitude", "standard distance"], practice=True)

spot("S80-62", "P8.12", 2, "A student describes an HR diagram.",
     ["The horizontal axis shows surface temperature.",
      "The hottest stars are on the left.",
      "The vertical axis shows the distance of each star from the Earth.",
      "The brightest stars are at the top."], 2,
     [o("The vertical axis shows the absolute magnitude of each star.", True),
      o("The vertical axis shows the size of each star compared with the Sun.", why="Size isn't plotted on an HR diagram."),
      o("The vertical axis shows the colour of each star seen from the Earth.", why="Colour goes with surface temperature, which is already on the horizontal axis."),
      o("The vertical axis shows the age of each star in billions of years.", why="Age isn't plotted on an HR diagram.")],
     "The vertical axis is absolute magnitude: brightness at a standard distance, brightest at the top. Distance isn't plotted at all.",
     ["HR diagram", "absolute magnitude"], practice=True)

spot("S80-63", "P8.12", 2, "A student describes where three types of star are on an HR diagram.",
     ["The main sequence runs from the top left to the bottom right.",
      "White dwarfs are in the bottom right, because they are hot and dim.",
      "Red giants are in the top right, because they are cool and bright."], 1,
     [o("White dwarfs are in the bottom left, because they are hot and dim.", True),
      o("White dwarfs are in the bottom left, because they are hot and bright.", why="White dwarfs are dim, not bright: they are small, so they give out little light. That is why they are at the bottom."),
      o("White dwarfs are in the top left, because they are hot and dim.", why="The top is where the brightest stars are. Dim stars are at the bottom."),
      o("White dwarfs are in the top left, because they are hot and bright.", why="Hot, bright stars are in the top left, but white dwarfs are dim, so they are at the bottom left.")],
     "Hot means left and dim means bottom, so white dwarfs are in the bottom left. The top right is for cool, bright red giants.",
     ["HR diagram", "white dwarf", "red giant"], practice=True)

spot("S80-64", "P8.11", 3, "Star P has an absolute magnitude of −3. Star Q has an absolute magnitude of +2. From the Earth, they look equally bright. A student compares them.",
     ["Absolute magnitude is the brightness at a standard distance.",
      "P has the lower absolute magnitude, so P gives out less light than Q.",
      "P and Q look equally bright from the Earth.",
      "So P must be closer than Q."], 1,
     [o("P has the lower absolute magnitude, so P gives out more light than Q.", True),
      o("P has the higher absolute magnitude, so P gives out less light than Q.", why="−3 is lower than +2, so P has the lower absolute magnitude. Lower means brighter: P gives out more light."),
      o("P has the lower absolute magnitude, so P gives out the same light as Q.", why="Different absolute magnitudes mean different amounts of light given out. Looking equally bright comes from their different distances."),
      o("P has the higher absolute magnitude, so P gives out more light than Q.", why="−3 is lower than +2, so P has the lower absolute magnitude, not the higher. A lower absolute magnitude is why P gives out more light.")],
     "The magnitude scale runs backwards: P's lower value (−3) means it gives out more light than Q. To look only as bright as Q, P must be further away, so line 4 is wrong because of line 2.",
     ["absolute magnitude", "standard distance"], carried=[3], practice=True)


# =====================================================================
# S81 Red-shift
# P8.15 a moving wave source changes the observed frequency and wavelength
# =====================================================================

_CH = ["Longer", "Shorter", "No change"]
_FR = ["Higher", "Lower", "No change"]
cols("S81-01", "P8.15", 1, "{src} is moving away from an observer. Compared with the waves given out, what does the observer detect? Choose one answer in each column.",
     [("Wavelength", [o(_CH[0], True),
                      o(_CH[1], why="Shorter waves are detected when the source moves towards the observer. Moving away stretches the waves out."),
                      o(_CH[2], why="When the source moves, the observed waves change. Moving away stretches them, so the wavelength is longer.")]),
      ("Frequency", [o(_FR[0], why="A higher frequency is detected when the source moves towards the observer. Moving away lowers it."),
                     o(_FR[1], True),
                     o(_FR[2], why="When the source moves, the observed frequency changes. Moving away means fewer waves arrive each second.")])],
     "A source moving away stretches its waves: the observer detects a longer wavelength and a lower frequency. For light, the shift to longer wavelengths is called red-shift.",
     ["red-shift", "wavelength", "frequency"],
     variants=[{"src": "A galaxy giving out light"}, {"src": "An ambulance sounding its siren"}, {"src": "A star giving out light"}],
     not_with=["S81-03", "S81-09", "S81-63"])

cols("S81-02", "P8.15", 2, "{src} is moving towards an observer. Compared with the waves given out, what does the observer detect? Choose one answer in each column.",
     [("Wavelength", [o(_CH[0], why="Longer waves are detected when the source moves away. Moving towards the observer squashes the waves together."),
                      o(_CH[1], True),
                      o(_CH[2], why="When the source moves, the observed waves change. Moving towards the observer squashes them, so the wavelength is shorter.")]),
      ("Frequency", [o(_FR[0], True),
                     o(_FR[1], why="A lower frequency is detected when the source moves away. Moving towards the observer raises it."),
                     o(_FR[2], why="When the source moves, the observed frequency changes. Moving towards the observer means more waves arrive each second.")])],
     "A source moving towards an observer squashes its waves together: the observer detects a shorter wavelength and a higher frequency. For light this is called blue-shift.",
     ["blue-shift", "wavelength", "frequency"],
     variants=[{"src": "A galaxy giving out light"}, {"src": "A train sounding its horn"}, {"src": "A star giving out light"}],
     not_with=["S81-03", "S81-10"])

typed("S81-03", "P8.15", 2, "The Andromeda galaxy is moving towards the Milky Way. What happens to the wavelength of its light, as observed from the Earth?", "A short phrase",
      ["shorter", "it gets shorter", "decreases", "it decreases", "smaller", "it gets smaller", "less", "reduced", "it is reduced", "blue shift", "blue shifted",
       "it is blue shifted", "shortened", "it shortens", "compressed", "squashed", "decreased", "goes down", "wavelength decreases", "the wavelength gets shorter",
       "shorter wavelength", "blueshift", "blue-shift"],
      ["longer", "increases", "red shift", "red shifted", "stays the same", "no change", "same", "stretched", "bigger", "it gets longer", "nothing", "it increases",
       "larger", "redshift"],
      ["shorter", "it gets shorter", "decreases", "It decreases", "shortr", "blue shift", "blue-shifted", "blueshift", "gets smaller", "compressed", "squashed together",
       "the wavelength decreases", "shorter wavelength", "it is reduced", "decreases (blue-shift)"],
      ["longer", "increases", "red shift", "red-shift", "redshift", "stays the same", "no change", "stretched", "it gets longer", "not shorter", "longer, red shift"],
      "A source moving towards us squashes its waves together, so we detect a shorter wavelength (and a higher frequency). For light this is blue-shift.",
      ["blue-shift", "wavelength"],
      rw={"longer": "Longer wavelengths are detected from a source moving away. Andromeda is moving towards us, so its light is squashed: shorter.",
          "it gets longer": "Longer wavelengths are detected from a source moving away. Andromeda is moving towards us, so its light is squashed: shorter.",
          "increases": "The wavelength increases for a source moving away. Andromeda is moving towards us: shorter.",
          "it increases": "The wavelength increases for a source moving away. Andromeda is moving towards us: shorter.",
          "bigger": "That happens for a source moving away. Andromeda is moving towards us: shorter.",
          "larger": "That happens for a source moving away. Andromeda is moving towards us: shorter.",
          "stretched": "Waves are stretched when the source moves away. Andromeda is moving towards us, so they are squashed: shorter.",
          "red shift": "Red-shift comes from a source moving away. Andromeda is moving towards us: its light is blue-shifted.",
          "red shifted": "Red-shift comes from a source moving away. Andromeda is moving towards us: its light is blue-shifted.",
          "redshift": "Red-shift comes from a source moving away. Andromeda is moving towards us: its light is blue-shifted.",
          "stays the same": "A moving source changes the observed wavelength. Moving towards us makes it shorter.",
          "no change": "A moving source changes the observed wavelength. Moving towards us makes it shorter.",
          "same": "A moving source changes the observed wavelength. Moving towards us makes it shorter.",
          "nothing": "A moving source changes the observed wavelength. Moving towards us makes it shorter."},
      accept_if=[["shorter"], ["decrease"], ["decreases"], ["smaller"], ["blue"], ["reduced"], ["compressed"], ["squashed"], ["shortened"]],
      reject_words=["longer", "increase", "increases", "red", "not", "same", "stretched", "bigger", "larger"],
      not_with=["S81-01", "S81-02", "S81-10"], model="It gets shorter")

mcq("S81-04", "P8.15", 1, "Light from a distant galaxy is red-shifted. What causes this red-shift?",
    [o("The galaxy is moving away from the Earth.", True),
     o("The galaxy is a long way from the Earth.", why="Distance alone doesn't shift the wavelength. Red-shift happens because the galaxy is moving away."),
     o("The galaxy is made mostly of red stars.", why="Red-shift isn't about the colour of the stars. All the galaxy's lines are moved to longer wavelengths because it is moving away."),
     o("The galaxy's light is slowed down by dust.", why="Light reaching us from space travels at the speed of light. Red-shift happens because the galaxy is moving away.")],
    "Red-shift is caused by movement, not distance: a galaxy moving away from us stretches its light to longer wavelengths.",
    ["red-shift"], not_with=["S81-09", "S81-63"])

twotier("S81-05", "P8.15", 3, "Light from a galaxy that is moving away from the Earth is red-shifted.",
        "Compared with light from a source that isn't moving, what is the speed of this light when it reaches the Earth?",
        [o("Same", True),
         o("Lower", why="The light's wavelength and frequency change, but light from any source travels at the same speed."),
         o("Higher", why="Light from any source travels at the same speed. Only its wavelength and frequency change.")],
        "Why?",
        [o("Only its wavelength and frequency change.", True, sup="Same"),
         o("The moving galaxy pulls back on its light.", why="The speed of light doesn't depend on the movement of its source.", sup="Lower"),
         o("Longer waves always travel more slowly.", why="For light, a longer wavelength comes with a lower frequency. The speed stays the same.", sup="Lower"),
         o("Red light travels faster than blue light.", why="All colours of light travel at the same speed in space.", sup="Higher")],
        "Light from a moving source still travels at the speed of light. What changes is the observed wavelength (longer) and frequency (lower).",
        ["red-shift", "wavelength", "frequency"])

mcq("S81-06", "P8.15", 3, "A star moves in a circular orbit around a companion. The Earth is a long way away, level with the plane of the orbit. At which point is the red-shift of the star's light largest?",
    [o("Where its motion is directly away from the Earth", True),
     o("Where its motion is across our line of sight", why="Moving sideways, across our line of sight, the star is neither moving away nor towards us, so there is no shift."),
     o("Where its distance to the Earth is greatest", why="Red-shift depends on how fast the star moves away, not on how far away it is. At its furthest point it is moving sideways."),
     o("Where its distance to the Earth is smallest", why="Red-shift depends on how fast the star moves away, not on distance. At its closest point it is moving sideways.")],
    "The red-shift is largest where the star is moving away from us fastest: where its motion points directly away from the Earth. At the nearest and furthest points it moves sideways, with no shift.",
    ["red-shift"], not_with=["S81-04"])

mcq("S81-07", "P8.15", 2, "A {veh} sounds its {sound} at a steady frequency as it passes a person standing by the road. How does the frequency the person hears change?",
    [o("Higher than given out as it comes closer, then lower as it moves away", True),
     o("Lower than given out as it comes closer, then the same as it moves away", why="Waves from a source moving towards you are squashed: higher frequency. Moving away stretches them: lower frequency."),
     o("Higher than given out as it comes closer, then the same as it moves away", why="Moving away also changes the frequency: it stretches the waves, so the frequency is lower."),
     o("Lower than given out as it comes closer, then higher as it moves away", why="That is the wrong way round. Coming closer squashes the waves: higher frequency. Moving away stretches them: lower frequency.")],
    "A source moving towards you squashes its waves (higher frequency); moving away stretches them (lower frequency). Light from galaxies behaves the same way.",
    ["frequency", "wavelength"],
    variants=[{"veh": "train", "sound": "horn"}, {"veh": "police car", "sound": "siren"}, {"veh": "ambulance", "sound": "siren"}])

multi("S81-08", "P8.15", 2, "Which observations show that a galaxy is moving away from the Earth? Choose all that apply.",
      [o("Lines in its spectrum are at longer wavelengths than in a laboratory.", True),
       o("Lines in its spectrum are at lower frequencies than in a laboratory.", True),
       o("Lines in its spectrum are brighter than in a laboratory.", why="How bright the lines are depends on how much light reaches us, not on movement. Moving away shifts the lines to longer wavelengths."),
       o("The galaxy looks dimmer than galaxies near it in the sky.", why="Looking dim could mean it is far away or gives out less light. It says nothing about movement."),
       o("Lines in its spectrum are wider than in a laboratory.", why="Moving away shifts every line to a longer wavelength; it doesn't make the lines wider."),
       o("The galaxy's light reaches us more slowly than light from the Sun.", why="Light from every source travels at the same speed.")],
      "A galaxy moving away shows red-shift: every line in its spectrum is at a longer wavelength and lower frequency than the same line measured in a laboratory.",
      ["red-shift", "wavelength", "frequency"], not_with=["S81-05"])

spot("S81-09", "P8.15", 2, "A student explains red-shift.",
     ["Red-shift happens when a galaxy is a long way from the Earth.",
      "The light we detect has a longer wavelength than the light given out.",
      "It also has a lower frequency than the light given out."], 0,
     [o("Red-shift happens when a galaxy is moving away from the Earth.", True),
      o("Red-shift happens when a galaxy's light passes through dust.", why="Dust can dim light, but it doesn't shift every line to a longer wavelength. Red-shift is caused by the galaxy moving away."),
      o("Red-shift happens when a galaxy contains mostly red stars.", why="Red-shift isn't about the colour of the stars. It is caused by the galaxy moving away."),
      o("Red-shift happens when a galaxy is close to the Earth.", why="Red-shift isn't about distance at all. It is caused by the galaxy moving away.")],
     "Red-shift is caused by movement away from us, not by distance. Lines 2 and 3 correctly describe what is observed.",
     ["red-shift", "wavelength", "frequency"], not_with=["S81-01", "S81-04"])

v = [{"L0": "656.3", "x": "655.9", "y": "662.8"}, {"L0": "486.1", "x": "485.8", "y": "490.3"}, {"L0": "393.4", "x": "393.1", "y": "398.6"}]
cols("S81-10", "P8.15", 2, "A spectral line has a wavelength of {L0} nm when measured in a laboratory. In the light from galaxy X the same line is at {x} nm. From galaxy Y it is at {y} nm. "
     "How is each galaxy moving, compared with the Earth? Choose one answer in each column.",
     [("Galaxy X", [o("Towards the Earth", True),
                    o("Away from the Earth", why="X's line is at a shorter wavelength than in the laboratory: blue-shift, so X is moving towards us."),
                    o("Not moving", why="X's line has moved, so X is moving. A shorter wavelength means towards us.")]),
      ("Galaxy Y", [o("Towards the Earth", why="Y's line is at a longer wavelength than in the laboratory: red-shift, so Y is moving away."),
                    o("Away from the Earth", True),
                    o("Not moving", why="Y's line has moved, so Y is moving. A longer wavelength means away from us.")])],
     "Compare each line with the laboratory value. Shorter (X, blue-shift): moving towards us. Longer (Y, red-shift): moving away.",
     ["red-shift", "blue-shift", "wavelength"], variants=v, not_with=["S81-02", "S81-03"])

# =====================================================================
# P8.16 change in wavelength ÷ reference wavelength = velocity of a galaxy ÷ speed of light
# Reference wavelengths: real lines rounded to 3 s.f. Every answer exact.
# =====================================================================

_LINE = {656: "a hydrogen line", 486: "a hydrogen line", 434: "a hydrogen line", 589: "a sodium line", 393: "a calcium line", 518: "a magnesium line"}
_CS = "Take the speed of light as 3.0 × 10⁸ m/s."

# ---- S81-11 find v: change given / both wavelengths given / answer in km/s ----
v = []
for L0, z, b in [(656, 0.045, 0), (486, 0.015, 0), (589, 0.02, 0), (393, 0.04, 0), (434, 0.02, 0), (656, 0.015, 0),
                 (656, 0.025, 1), (486, 0.03, 1), (589, 0.03, 1), (393, 0.05, 1), (434, 0.025, 1), (518, 0.04, 1),
                 (656, 0.035, 2), (486, 0.045, 2), (393, 0.06, 2), (589, 0.04, 2), (518, 0.05, 2), (434, 0.03, 2)]:
    D = _r(L0 * z)
    L = _r(L0 + D)
    vv = _r(z * C)
    if b == 0:
        q = "In a laboratory, %s has a wavelength of %d nm. In the light from a distant galaxy, this line is red-shifted by %s nm. %s Calculate the velocity of the galaxy." % (_LINE[L0], L0, _n(D), _CS)
    else:
        q = "In a laboratory, %s has a wavelength of %d nm. In the light from a distant galaxy, the same line has a wavelength of %s nm. %s Calculate the velocity of the galaxy." % (_LINE[L0], L0, _n(L), _CS)
    v.append({"q": q, "L0": L0, "D": D, "L": L, "C": C, "answer": _r(vv / 1000) if b == 2 else vv, "_b": b})
numeric("S81-11", "P8.16", 1, "{q}", "m/s", v,
        "Use change in wavelength ÷ reference wavelength = velocity ÷ speed of light. The reference wavelength is the laboratory value. Put the numbers in, then multiply both sides by c to find v.",
        ["red-shift", "reference wavelength", "speed of light"],
        wrong_from=["D*C", "L0/D*C", "D/L0", "D/(L0+D)*C", "L/L0*C", "D*1e-9/L0*C", "D/L0*C/1000", "D/L0*C*1000", "L/L0*C/1000", "D/L*C/1000", "D/L0*C/1e6", "(L+L0)/L0*C"])
_split_by("S81-11", notes=("change in wavelength given", "find the change in wavelength first", "both wavelengths given, answer in km/s"), levels=(1, 2, 3))
_prune("S81-11")
_set("S81-11c", unit={"show": "km/s"})
for it in items:
    if it["id"] == "S81-11c":
        for vv in it["variants"]:
            vv["q"] = vv["q"].replace("Calculate the velocity of the galaxy.", "Calculate the velocity of the galaxy in km/s.")

# ---- S81-12 find the change / the observed wavelength / v given in km/s ----
v = []
for L0, z, b in [(656, 0.01, 0), (486, 0.02, 0), (589, 0.005, 0), (393, 0.03, 0), (434, 0.04, 0), (518, 0.015, 0),
                 (656, 0.06, 1), (486, 0.07, 1), (589, 0.05, 1), (393, 0.08, 1), (434, 0.06, 1), (518, 0.07, 1),
                 (656, 0.05, 2), (486, 0.05, 2), (589, 0.01, 2), (393, 0.02, 2), (434, 0.015, 2), (518, 0.01, 2)]:
    D = _r(L0 * z)
    L = _r(L0 + D)
    vv = _r(z * C)
    vk = _r(vv / 1000)
    if b == 2:
        q = "In a laboratory, %s has a wavelength of %d nm. A galaxy is moving away from the Earth at %s km/s. %s Calculate the change in wavelength of this line in the light from the galaxy." % (_LINE[L0], L0, _n(vk), _CS)
    else:
        q = "In a laboratory, %s has a wavelength of %d nm. A galaxy is moving away from the Earth at %s m/s. %s Calculate the %s." % (
            _LINE[L0], L0, _sf(vv, 1), _CS, "change in wavelength of this line in the light from the galaxy" if b == 0 else "wavelength of this line in the light from the galaxy")
    v.append({"q": q, "L0": L0, "D": D, "L": L, "V": vv, "VK": vk, "C": C, "answer": L if b == 1 else D, "_b": b})
numeric("S81-12", "P8.16", 2, "{q}", "nm", v,
        "Δλ ÷ λ₀ = v ÷ c, with v in m/s (km/s × 1000). Put the numbers in, then multiply both sides by λ₀ to find Δλ. A galaxy moving away has red-shift, so the wavelength we detect is λ₀ + Δλ.",
        ["red-shift", "reference wavelength", "speed of light", "rearranging"],
        wrong_from=["C*L0/V", "V/C", "V/(C*L0)", "L0-D", "L0*V/C", "L0", "L", "L0+L0*VK/C", "L0*VK/C", "L0*VK*1000/C", "L0-L0*VK*1000/C", "L0*C/V", "L0+V/C"])
_split_by("S81-12", notes=("find the change in wavelength", "add the change to find the new wavelength", "velocity in km/s, then find the change in wavelength"), levels=(2, 2, 3))
_prune("S81-12")
_set("S81-12a", level=1)
# The new wavelength (420-700 nm) hides a shift of 26-40 nm, so 0.5% of it (2-3.5 nm) would pass wrong shifts.
# Mark it to 0.5 nm instead: a fair 3 s.f. answer is still right, and the shift itself must be right to about 1-2%.
_set("S81-12b", tol={"abs": 0.5})

v = []
for L0, z in [(656, 0.02), (486, 0.025), (589, 0.03), (393, 0.04), (434, 0.035), (518, 0.05)]:
    D = _r(L0 * z)
    v.append({"line": _LINE[L0], "L0": L0, "Ls": _n(_r(L0 + D)), "L": _r(L0 + D), "D": D, "answer": z})
numeric("S81-13", "P8.16", 1, "In a laboratory, {line} has a wavelength of {L0} nm. In the light from a galaxy, the same line has a wavelength of {Ls} nm. "
        "Calculate the change in wavelength ÷ reference wavelength for this line.", "(no unit)", v,
        "Change in wavelength = {Ls} − {L0} nm. Divide it by the reference (laboratory) wavelength, {L0} nm. Both are in nm, so the answer has no unit.",
        ["red-shift", "reference wavelength"], wrong_from=["D/L", "L/L0", "L0/D", "D", "L0/L"])

v = []
for L0, z in [(656, 0.015), (486, 0.01), (589, 0.02), (393, 0.05), (434, 0.03), (518, 0.025)]:
    D = _r(L0 * z)
    v.append({"Ds": _n(D), "D": D, "Vs": _sf(z * C, 1), "V": _r(z * C), "C": C, "answer": L0})
numeric("S81-14", "P8.16", 3, "A line in the spectrum of a galaxy is red-shifted by {Ds} nm. The galaxy is moving away from the Earth at {Vs} m/s. "
        + _CS + " Calculate the reference wavelength of this line.", "nm", v,
        "Δλ ÷ λ₀ = v ÷ c. Put the numbers in and work out v ÷ c. Then rearrange to find λ₀: divide the change in wavelength by that value.",
        ["reference wavelength", "red-shift", "rearranging"], wrong_from=["D*V/C", "V/(D*C)", "D*V", "D*C/V+D", "C/(D*V)"])

v = [{"d": 200, "D": 8, "As": "4.8 × 10⁶", "answer": 4.8e6}, {"d": 400, "D": 16, "As": "9.6 × 10⁶", "answer": 9.6e6},
     {"d": 600, "D": 24, "As": "1.44 × 10⁷", "answer": 1.44e7}, {"d": 800, "D": 32, "As": "1.92 × 10⁷", "answer": 1.92e7}]
for x in v:
    x["C"] = C
numeric("S81-15", "P8.16", 3, "The graph shows the change in wavelength of a spectral line in light from galaxies at different distances. The line's reference wavelength is 500 nm. "
        + _CS + " Use the graph to find the velocity of a galaxy {d} million light years away.", "m/s", v,
        "Read the change in wavelength at {d} million light years: {D} nm.\nΔλ ÷ λ₀ = v ÷ c\n{D} ÷ 500 = v ÷ (3.0 × 10⁸)\nv = {D} ÷ 500 × 3.0 × 10⁸\nv = {As} m/s",
        ["red-shift", "reference wavelength", "speed of light"], wrong_from=["D*C", "d/500*C", "500/D*C", "D/500", "D/500*C/1000"],
        graph=dict(kind="line", xlabel="distance in millions of light years", ylabel="change in wavelength in nm", xmax=1000, ymax=40, xstep=100, ystep=5,
                   lines=[dict(pts=[[0, 0], [1000, 40]])]),
        tol=dict(abs=6e5), not_with=["S81-25"])

mcq("S81-16", "P8.16", 2, "A spectral line with a reference wavelength of 500 nm is red-shifted by 10 nm. " + _CS + " A student writes Δλ ÷ λ₀ = v ÷ c, then 10 ÷ 500 = v ÷ (3.0 × 10⁸). What should the next line be?",
    [o("v = 10 × 3.0 × 10⁸ ÷ 500", True),
     o("v = 500 × 3.0 × 10⁸ ÷ 10", why="That is upside down. Multiply both sides of 10 ÷ 500 = v ÷ (3.0 × 10⁸) by 3.0 × 10⁸."),
     o("v = 10 × 500 ÷ (3.0 × 10⁸)", why="Multiply both sides by 3.0 × 10⁸, don't divide: v = 10 × 3.0 × 10⁸ ÷ 500."),
     o("v = 3.0 × 10⁸ ÷ (10 × 500)", why="The 500 divides the 10, so it stays underneath: v = 10 × 3.0 × 10⁸ ÷ 500.")],
    "Multiply both sides by 3.0 × 10⁸.\n10 ÷ 500 = v ÷ (3.0 × 10⁸)\nv = 10 × 3.0 × 10⁸ ÷ 500\nv = 6.0 × 10⁶ m/s",
    ["rearranging", "red-shift"])

mcq("S81-17", "P8.16", 2, "In the equation Δλ ÷ λ₀ = v ÷ c, what is the reference wavelength λ₀?",
    [o("The wavelength of the line measured from a source that isn't moving", True),
     o("The wavelength of the line measured in the light from the galaxy", why="That is the observed, red-shifted wavelength. λ₀ is measured from a source that isn't moving, such as one in a laboratory."),
     o("The difference between the two wavelengths of the line", why="That is the change in wavelength, Δλ. λ₀ is the wavelength from a source that isn't moving."),
     o("The wavelength of the line in light from the nearest galaxy", why="Every galaxy moves, so its light is shifted. λ₀ comes from a source that isn't moving, such as one in a laboratory.")],
    "λ₀ is the reference wavelength: the line from a source that isn't moving, measured in a laboratory. Using the galaxy's own (observed) wavelength instead is a common mistake.",
    ["reference wavelength", "red-shift"])

twotier("S81-18", "P8.16", 3, "Galaxy X: a hydrogen line with a reference wavelength of 656 nm is red-shifted by {da} nm. Galaxy Y: a hydrogen line with a reference wavelength of 486 nm is red-shifted by {db} nm.",
        "Which galaxy is moving away faster?",
        [o("Same speed", True),
         o("X is faster", why="X's change in wavelength is bigger, but so is its reference wavelength. Δλ ÷ λ₀ is the same for both."),
         o("Y is faster", why="Y's line has a shorter wavelength, but Δλ ÷ λ₀ is the same for both, so the speeds are equal.")],
        "Why?",
        [o("Δλ ÷ λ₀ is the same for both galaxies.", True, sup="Same speed"),
         o("X's line has the larger change in wavelength.", why="Speed depends on Δλ ÷ λ₀, not on Δλ alone.", sup="X is faster"),
         o("X's light has the longer wavelength.", why="Speed depends on the fraction Δλ ÷ λ₀, not on the wavelength itself.", sup="X is faster"),
         o("Y's line is shifted by a smaller amount.", why="Speed depends on the fraction Δλ ÷ λ₀, not on the change alone.", sup="Y is faster")],
        "Δλ ÷ λ₀ = v ÷ c\nX: {da} ÷ 656 = {z}\nY: {db} ÷ 486 = {z}\nThe fractions are equal, so the galaxies move away at the same speed.",
        ["red-shift", "reference wavelength"],
        variants=[{"da": "6.56", "db": "4.86", "z": "0.01"}, {"da": "13.12", "db": "9.72", "z": "0.02"}, {"da": "3.28", "db": "2.43", "z": "0.005"}])

spot("S81-19", "P8.16", 2, "In a laboratory, a hydrogen line has a wavelength of 656 nm. In light from a galaxy, the line is at 682.24 nm. " + _CS + " A student calculates the galaxy's velocity.",
     ["Δλ = 682.24 − 656", "= 26.24 nm", "Δλ ÷ λ₀ = v ÷ c", "26.24 ÷ 682.24 = v ÷ (3.0 × 10⁸)", "v = 26.24 ÷ 682.24 × 3.0 × 10⁸", "v = 1.15 × 10⁷ m/s"], 3,
     [o("26.24 ÷ 656 = v ÷ (3.0 × 10⁸)", True),
      o("682.24 ÷ 656 = v ÷ (3.0 × 10⁸)", why="Use the change in wavelength, 26.24 nm, on top, not the observed wavelength. This gives a speed faster than light."),
      o("656 ÷ 26.24 = v ÷ (3.0 × 10⁸)", why="That is upside down: Δλ goes on top, λ₀ underneath. This gives a speed faster than light."),
      o("26.24 ÷ 682.24 = v × (3.0 × 10⁸)", why="Two slips: λ₀ is the reference wavelength, 656 nm, not the observed 682.24 nm, and the right-hand side is v ÷ c.")],
     "λ₀ is the reference (laboratory) wavelength, 656 nm, not the observed 682.24 nm.\n26.24 ÷ 656 = v ÷ (3.0 × 10⁸)\nv = 26.24 ÷ 656 × 3.0 × 10⁸\nv = 1.2 × 10⁷ m/s",
     ["reference wavelength", "red-shift"], carried=[4, 5], not_with=["S81-11", "S81-13"])

spot("S81-20", "P8.16", 3, "In a laboratory, a calcium line has a wavelength of 393 nm. A galaxy is moving away from the Earth at 3000 km/s. " + _CS + " A student calculates the wavelength of the line in light from the galaxy.",
     ["v = 3000 × 1000", "= 3.0 × 10⁶ m/s", "Δλ ÷ λ₀ = v ÷ c", "Δλ ÷ 393 = 3.0 × 10⁶ ÷ (3.0 × 10⁸)", "Δλ = 393 × 3.0 × 10⁶ ÷ (3.0 × 10⁸)", "Δλ = 3.93 nm", "λ = 393 − 3.93", "= 389.07 nm"], 6,
     [o("λ = 393 + 3.93", True),
      o("λ = 393 + 0.01", why="0.01 is v ÷ c, which has no unit. Add the change in wavelength, 3.93 nm."),
      o("λ = 3.93", why="3.93 nm is the change in wavelength, not the new wavelength. Add it to the reference wavelength: 393 + 3.93."),
      o("λ = 393 − 0.01", why="0.01 is v ÷ c, which has no unit, and the galaxy is moving away, so the wavelength gets longer: add 3.93 nm.")],
     "Lines 1 to 6 are right. The galaxy is moving away, so its light is red-shifted to a longer wavelength: add the change.\nλ = 393 + 3.93\nλ = 396.93 nm",
     ["red-shift", "reference wavelength"], carried=[7], not_with=["S81-12"])

# =====================================================================
# P8.17 red-shift in light from galaxies at different distances from the Earth
# =====================================================================

mcq("S81-21", "P8.17", 1, "How does the red-shift of light from galaxies depend on how far away they are?",
    [o("The greater the distance, the larger the red-shift.", True),
     o("The greater the distance, the smaller the red-shift.", why="Measurements show the opposite: more distant galaxies have larger red-shifts."),
     o("The greater the distance, the larger the blue-shift.", why="Distant galaxies show red-shift, not blue-shift: they are moving away. Only a few nearby galaxies, such as Andromeda, show blue-shift."),
     o("The greater the distance, the smaller the blue-shift.", why="Distant galaxies show red-shift, not blue-shift, and the red-shift is larger the further away they are.")],
    "Light from more distant galaxies is more red-shifted. This means the more distant a galaxy, the faster it is moving away from us.",
    ["red-shift", "distance"], not_with=["S81-22", "S81-23", "S81-27", "S81-28"])

twotier("S81-22", "P8.17", 2, "Galaxy {f} is about {nf} times further from the Earth than galaxy {n}.",
        "Which galaxy's light shows the larger red-shift?",
        [o("Galaxy {f}", True),
         o("Galaxy {n}", why="Nearer galaxies have smaller red-shifts. The more distant galaxy, {f}, has the larger red-shift."),
         o("Both the same", why="Red-shift depends on how fast a galaxy moves away, and more distant galaxies move away faster.")],
        "Why?",
        [o("Speed away from us increases with distance.", True, sup="Galaxy {f}"),
         o("Nearby galaxies are moving away fastest.", why="It is the other way round: the most distant galaxies are moving away fastest.", sup="Galaxy {n}"),
         o("Distant galaxies contain redder stars.", why="Red-shift isn't about the colour of the stars. It shows how fast a galaxy is moving away.", sup="Galaxy {f}"),
         o("Every galaxy moves away at one shared speed.", why="Measurements show the more distant a galaxy, the faster it moves away.", sup="Both the same")],
        "More distant galaxies have larger red-shifts, which shows they are moving away from us faster.",
        ["red-shift", "distance"], variants=[{"f": "P", "n": "Q", "nf": "three"}, {"f": "Y", "n": "X", "nf": "ten"}, {"f": "R", "n": "P", "nf": "five"}],
        not_with=["S81-21", "S81-23", "S81-27", "S81-28"])

cols("S81-23", "P8.17", 2, "Galaxy {f} is much further from the Earth than galaxy {n}. Compared with galaxy {n}, what is true of galaxy {f}? Choose one answer in each column.",
     [("Its red-shift", [o("Smaller", why="More distant galaxies show larger red-shifts, not smaller."),
                         o("The same", why="Red-shift depends on how fast a galaxy moves away, and more distant galaxies move away faster."), o("Larger", True)]),
      ("Its speed away from us", [o("Slower", why="The most distant galaxies are moving away fastest."),
                                  o("The same", why="The further away a galaxy is, the faster it is moving away."), o("Faster", True)])],
     "The further away a galaxy is, the faster it is moving away from us, and so the larger its red-shift.",
     ["red-shift", "distance"], variants=[{"f": "P", "n": "Q"}, {"f": "Y", "n": "X"}, {"f": "R", "n": "P"}],
     scale=True, not_with=["S81-21", "S81-22", "S81-27", "S81-28"])

v = []
for order, far, s in [("PQR", "Q", {"P": "662.6", "Q": "675.7", "R": "659.3"}), ("PQR", "R", {"P": "669.1", "Q": "660.6", "R": "682.2"}),
                      ("PQR", "P", {"P": "692.1", "Q": "664.5", "R": "671.7"})]:
    near = min(s, key=lambda k: float(s[k]))
    mid = [k for k in "PQR" if k not in (far, near)][0]
    v.append({"tab": "Galaxy P: %s nm. Galaxy Q: %s nm. Galaxy R: %s nm." % (s["P"], s["Q"], s["R"]), "far": far, "near": near, "mid": mid,
              "fw": s[far], "nw": s[near], "mw": s[mid]})
mcq("S81-24", "P8.17", 2, "A hydrogen line has a wavelength of 656.3 nm in a laboratory. In light from three galaxies, the same line has these wavelengths. {tab} Which galaxy is most likely to be the furthest from the Earth?",
    [o("Galaxy {far}", True),
     o("Galaxy {near}", why="Galaxy {near} has the smallest red-shift ({nw} nm is closest to 656.3 nm), so it is moving away slowest and is most likely the nearest."),
     o("Galaxy {mid}", why="Galaxy {mid}'s red-shift is smaller than galaxy {far}'s. The largest red-shift means the fastest-moving, most distant galaxy."),
     o("You can't tell without a measured distance", why="Red-shift increases with distance, so the galaxy with the largest red-shift is most likely the furthest away.")],
    "The largest change from 656.3 nm is galaxy {far}'s ({fw} nm). The largest red-shift means the galaxy moving away fastest, which is the most distant.",
    ["red-shift", "distance"], variants=v)

v = []
for d1, D1, k, L0 in [(200, 7.2, 3, 500), (300, 11.7, 2, 543), (400, 14.4, 2.5, 500), (250, 9.0, 4, 500), (150, 5.4, 6, 500), (500, 23.6, 1.5, 656)]:
    v.append({"d1": d1, "D1": D1, "d2": _n(int(d1 * k)), "k": k, "L0": L0, "answer": _r(D1 * k)})
numeric("S81-26", "P8.17", 3, "The change in wavelength of a spectral line is directly proportional to a galaxy's distance from the Earth. "
        "For a galaxy {d1} million light years away, a line with a reference wavelength of {L0} nm is shifted by {D1} nm. "
        "Calculate the shift of the same line for a galaxy {d2} million light years away.", "nm", v,
        "{d2} million light years is {k} times as far as {d1} million light years, so the shift is {k} times as big: {D1} × {k}. More distant galaxies move away faster, so their red-shift is larger.",
        ["red-shift", "distance"], wrong_from=["D1/k", "D1+k", "D1*k+L0", "D1", "L0+D1/k"])

mcq("S81-25", "P8.17", 2, "The graph shows the change in wavelength of one spectral line in light from galaxies at different distances. What does it show?",
    [o("The change in wavelength is directly proportional to distance.", True),
     o("The change in wavelength gets smaller as distance increases.", why="The line slopes upwards: more distant galaxies have larger changes in wavelength."),
     o("The change in wavelength is the same at every distance.", why="A flat line would show that. This line rises, so more distant galaxies have larger changes."),
     o("The change in wavelength only begins beyond a certain distance.", why="The line starts at zero and rises steadily from the origin: every galaxy shows a change in proportion to its distance.")],
    "A straight line through the origin shows the change in wavelength (red-shift) is directly proportional to distance: twice as far, twice the red-shift, so twice the speed away from us.",
    ["red-shift", "distance"],
    graph=dict(kind="line", xlabel="distance in millions of light years", ylabel="change in wavelength in nm", xmax=1000, ymax=40, xstep=100, ystep=5,
               lines=[dict(pts=[[0, 0], [1000, 36]])]),
    not_with=["S81-15"])

typed("S81-27", "P8.17", 2, "Galaxy X is twice as far from the Earth as galaxy Y, and its light shows a larger red-shift. What does this tell you about how galaxy X is moving, compared with galaxy Y?", "A short phrase",
      ["faster", "moving away faster", "it is moving away faster", "it is moving faster", "moving faster", "greater speed", "higher speed", "faster away from us",
       "it moves away faster", "moving away more quickly", "it is receding faster", "twice as fast", "moving away twice as fast", "faster than y", "greater velocity",
       "higher velocity", "quicker", "more quickly", "it moves away at twice the speed", "twice the speed", "double the speed", "moving away at double the speed",
       "twice the velocity"],
      ["slower", "moving slower", "same speed", "further away", "it is further away", "moving towards us", "towards us", "closer", "bigger", "older", "hotter",
       "moving away slower", "it is further", "red"],
      ["faster", "Moving away faster", "fastr", "it moves away faster", "it's moving away faster than Y", "higher speed", "greater speed away from us",
       "moving away more quickly", "twice as fast", "faster away from us", "it is receding faster", "it moves away at twice the speed",
       "double the speed", "moving away at twice the velocity", "it is going away at double speed", "it is moving away from us more rapidly",
       "moving away more rapidly", "it is receding more rapidly", "it moves away more rapidly than Y"],
      ["slower", "same speed", "it is further away", "towards us", "closer", "older", "not faster", "moving away slower", "moving towards us faster"],
      "A larger red-shift means a galaxy is moving away faster. More distant galaxies show larger red-shifts, so they are moving away from us faster.",
      ["red-shift", "distance"],
      rw={"slower": "A larger red-shift means faster movement away, not slower.",
          "moving slower": "A larger red-shift means faster movement away, not slower.",
          "moving away slower": "A larger red-shift means faster movement away, not slower.",
          "same speed": "Different red-shifts mean different speeds. The larger red-shift means faster.",
          "further away": "That is given in the question. Red-shift tells you about movement: X is moving away faster.",
          "it is further away": "That is given in the question. Red-shift tells you about movement: X is moving away faster.",
          "it is further": "That is given in the question. Red-shift tells you about movement: X is moving away faster.",
          "moving towards us": "Red-shift means moving away. A larger red-shift means moving away faster.",
          "towards us": "Red-shift means moving away. A larger red-shift means moving away faster.",
          "closer": "X is further away, and red-shift shows it is moving away faster.",
          "bigger": "Red-shift tells you about movement, not size: X is moving away faster.",
          "older": "Red-shift tells you about movement: X is moving away faster.",
          "hotter": "Red-shift tells you about movement, not temperature: X is moving away faster.",
          "red": "Say how it is moving: away from us, faster than Y."},
      accept_if=[["faster"], ["quicker"], ["quickly"], ["rapidly"], ["rapid"], ["speedier"], ["greater", "speed"], ["higher", "speed"], ["greater", "velocity"], ["higher", "velocity"], ["twice", "fast"], ["twice", "speed"], ["twice", "velocity"],
                 ["double", "speed"], ["double", "velocity"], ["double", "fast"]],
      reject_words=["slower", "not", "towards", "same", "less", "lower"],
      not_with=["S81-21", "S81-22", "S81-23", "S81-28"], model="It is moving away faster")

spot("S81-28", "P8.17", 2, "A student describes what astronomers find when they measure red-shift.",
     ["Light from most galaxies is red-shifted.",
      "So most galaxies are moving away from us.",
      "Nearer galaxies have larger red-shifts than distant ones.",
      "So nearer galaxies are moving away faster."], 2,
     [o("Distant galaxies have larger red-shifts than nearer ones.", True),
      o("Distant galaxies have larger blue-shifts than nearer ones.", why="Line 1 is right: light from most galaxies is red-shifted, not blue-shifted. Distant galaxies have the larger red-shifts."),
      o("Nearer galaxies have larger blue-shifts than distant ones.", why="Nearer galaxies are red-shifted too, just by less. Only a few very close galaxies, such as Andromeda, show blue-shift."),
      o("Nearer galaxies have the same red-shifts as distant ones.", why="Red-shift increases with distance.")],
     "The more distant the galaxy, the larger its red-shift. So the most distant galaxies are moving away fastest, not the nearest.",
     ["red-shift", "distance"], carried=[3], not_with=["S81-21", "S81-22", "S81-23", "S81-27"])

# ---- S81 Spot the error practice set ----
spot("S81-61", "P8.16", 2, "In a laboratory, a sodium line has a wavelength of 589 nm. In light from a galaxy it is red-shifted by 14.725 nm. " + _CS + " A student calculates the galaxy's velocity.",
     ["v ÷ c = λ₀ ÷ Δλ", "v ÷ (3.0 × 10⁸) = 589 ÷ 14.725", "v = 589 ÷ 14.725 × 3.0 × 10⁸", "v = 1.2 × 10¹⁰ m/s"], 0,
     [o("v ÷ c = Δλ ÷ λ₀", True),
      o("v × c = Δλ ÷ λ₀", why="The equation is a ratio: v ÷ c, not v × c."),
      o("v × c = λ₀ ÷ Δλ", why="The left side should be v ÷ c, and the right side is still upside down: Δλ ÷ λ₀ = v ÷ c."),
      o("v ÷ c = λ₀ × Δλ", why="Both sides are ratios: change in wavelength ÷ reference wavelength = velocity ÷ speed of light.")],
     "Δλ ÷ λ₀ = v ÷ c\n14.725 ÷ 589 = v ÷ (3.0 × 10⁸)\nv = 14.725 ÷ 589 × 3.0 × 10⁸\nv = 7.5 × 10⁶ m/s\nThe student's answer is faster than light, a sign the equation was upside down.",
     ["red-shift", "reference wavelength", "speed of light"], carried=[1, 2, 3], practice=True)

spot("S81-62", "P8.16", 3, "In a laboratory, a hydrogen line has a wavelength of 486 nm. In light from a galaxy, the line is at 490.86 nm. " + _CS + " A student calculates the velocity in km/s.",
     ["Δλ = 490.86 − 486", "= 4.86 nm", "Δλ ÷ λ₀ = v ÷ c", "4.86 ÷ 486 = v ÷ (3.0 × 10⁸)", "v = 4.86 ÷ 486 × 3.0 × 10⁸", "= 3.0 × 10⁶ km/s"], 5,
     [o("= 3000 km/s", True),
      o("= 3.0 × 10⁹ km/s", why="To change m/s to km/s, divide by 1000, don't multiply."),
      o("= 30 km/s", why="3.0 × 10⁶ ÷ 1000 = 3000, not 30."),
      o("= 3.0 × 10³ m/s", why="The answer from line 5 is 3.0 × 10⁶ m/s. In km/s it is 3000 km/s.")],
     "Line 5 gives the velocity in m/s, because c was in m/s: 3.0 × 10⁶ m/s. In km/s, divide by 1000: 3000 km/s.",
     ["red-shift", "speed of light"], practice=True)

spot("S81-63", "P8.15", 2, "A student explains what an observer detects from a star moving away.",
     ["The star is moving away from the observer.", "So its light waves are stretched out.", "The observer detects a longer wavelength.",
      "The observer detects a higher frequency."], 3,
     [o("The observer detects a lower frequency.", True),
      o("The observer detects a lower wave speed.", why="Light from a moving source still travels at the same speed. It is the frequency that drops."),
      o("The observer detects a higher wave speed.", why="Light from a moving source still travels at the same speed. It is the frequency that drops."),
      o("The observer detects the same frequency.", why="Stretched waves mean fewer waves arrive each second: a lower frequency.")],
     "Lines 1 to 3 are right. Stretched waves mean a longer wavelength and fewer waves arriving each second: a lower frequency.",
     ["red-shift", "wavelength", "frequency"], practice=True)

spot("S81-64", "P8.16", 2, "In a laboratory, a magnesium line has a wavelength of 518 nm. A galaxy is moving away at 4.5 × 10⁶ m/s. " + _CS + " A student calculates the line's wavelength in light from the galaxy.",
     ["Δλ ÷ λ₀ = v ÷ c", "Δλ ÷ 518 = 4.5 × 10⁶ ÷ (3.0 × 10⁸)", "Δλ = 518 × 4.5 × 10⁶ ÷ (3.0 × 10⁸)", "= 0.777 nm", "λ = 518 + 0.777", "= 518.8 nm"], 3,
     [o("= 7.77 nm", True),
      o("= 77.7 nm", why="That is 10 times too big. 4.5 × 10⁶ ÷ (3.0 × 10⁸) is 0.015, and 518 × 0.015 = 7.77 nm."),
      o("= 0.0777 nm", why="That is 100 times too small. 4.5 × 10⁶ ÷ (3.0 × 10⁸) is 0.015, and 518 × 0.015 = 7.77 nm."),
      o("= 777 nm", why="That is 100 times too big: a change larger than the wavelength itself. 4.5 × 10⁶ ÷ (3.0 × 10⁸) is 0.015, and 518 × 0.015 = 7.77 nm.")],
     "Line 4 has a power-of-ten slip.\nΔλ = 518 × 4.5 × 10⁶ ÷ (3.0 × 10⁸)\nΔλ = 518 × 0.015\nΔλ = 7.77 nm\nλ = 518 + 7.77\nλ = 525.8 nm",
     ["red-shift", "reference wavelength"], carried=[4, 5], keep_values=True, practice=True)


# =====================================================================
# S82 The Big Bang
# P8.13 the past evolution of the universe and the main arguments for the Big Bang theory
# =====================================================================

mcq("S82-01", "P8.13", 1, "According to the Big Bang theory, how did the universe begin?",
    [o("From a single tiny point that was extremely hot and dense", True),
     o("From a huge cloud of cold gas that slowly collapsed", why="That is how a star forms from a nebula. The universe began from a single tiny, extremely hot, dense point."),
     o("From the explosion of one giant star at the centre of space", why="An exploding star is a supernova. The Big Bang wasn't a star exploding: the whole universe began from a tiny, hot, dense point."),
     o("From two galaxies colliding and spreading their stars out", why="Galaxies formed long after the start. The universe began from a single tiny, extremely hot, dense point.")],
    "The Big Bang theory says the universe began about 13.8 billion years ago from a single tiny point that was extremely hot and dense. It has been expanding and cooling ever since.",
    ["Big Bang", "expanding"], not_with=["S82-08", "S82-06", "S82-61"])

cols("S82-02", "P8.13", 1, "{st}",
     [("Size", [o("Increased", True), o("Stayed the same", why="The universe has been expanding since the Big Bang: galaxies are still moving apart."),
                o("Decreased", why="The universe has been expanding since the Big Bang, so it is now much bigger.")]),
      ("Temperature", [o("Increased", why="As the universe expanded, it cooled. It started extremely hot."),
                       o("Stayed the same", why="The universe began extremely hot and has cooled as it expanded."),
                       o("Decreased", True)])],
     "Since the Big Bang, the universe has expanded and cooled. Many students remember the expansion but forget that it has cooled too.",
     ["Big Bang", "expanding", "cooling"], not_with=["S82-03", "S82-05", "S82-06", "S82-62"],
    variants=[{"st": "Since the Big Bang, how have the size and the temperature of the universe changed? Choose one answer in each column."}, {"st": "Over the 13.8 billion years since the Big Bang, how have the size and the temperature of the universe changed? Choose one answer in each column."}], scale=True)

typed("S82-03", "P8.13", 1, "The universe has been expanding since the Big Bang. What has happened to its average temperature over that time?", "A short phrase",
      ["decreased", "it has decreased", "cooled", "it has cooled", "cooled down", "it has cooled down", "got colder", "it got colder", "it has got colder", "fallen",
       "it has fallen", "dropped", "it has dropped", "gone down", "it has gone down", "lower", "colder", "decreased a lot", "cooled a lot", "become colder",
       "it is lower", "reduced", "it decreased", "it cooled", "less hot", "it is less hot", "it has got less hot", "not as hot", "it is not as hot",
       "it is not as hot now", "not as hot as it was", "it is not as hot as it was", "its not as hot", "its not as hot now", "it isnt as hot", "isnt as hot", "not as hot now"],
      ["increased", "it has increased", "risen", "got hotter", "hotter", "warmed", "warmed up", "stayed the same", "the same", "no change", "nothing", "global warming",
       "it has risen", "heated up", "higher"],
      ["decreased", "It has cooled", "cooled down", "coolled", "decresed", "got colder", "it has fallen", "dropped", "gone down", "it has cooled as it expanded",
       "it decreased because it expanded", "much colder", "less hot", "it is not as hot", "it's not as hot now", "it isn't as hot", "not as hot as it was"],
      ["increased", "risen", "got hotter", "warmed up", "stayed the same", "no change", "global warming", "not cooled", "heated up", "it has increased"],
      "The universe began extremely hot and has cooled as it has expanded. Its temperature has decreased ever since the Big Bang.",
      ["Big Bang", "cooling"],
      rw={"increased": "The universe began extremely hot and has cooled as it expanded, so its temperature has decreased.",
          "it has increased": "The universe began extremely hot and has cooled as it expanded, so its temperature has decreased.",
          "risen": "The universe began extremely hot and has cooled as it expanded, so its temperature has decreased.",
          "it has risen": "The universe began extremely hot and has cooled as it expanded, so its temperature has decreased.",
          "higher": "The universe began extremely hot and has cooled as it expanded, so its temperature is now lower.",
          "got hotter": "It started extremely hot and has cooled as it expanded.",
          "hotter": "It started extremely hot and has cooled as it expanded.",
          "heated up": "It started extremely hot and has cooled as it expanded.",
          "warmed": "It started extremely hot and has cooled as it expanded.",
          "warmed up": "It started extremely hot and has cooled as it expanded.",
          "stayed the same": "As the universe expanded, it cooled: its temperature has decreased.",
          "the same": "As the universe expanded, it cooled: its temperature has decreased.",
          "no change": "As the universe expanded, it cooled: its temperature has decreased.",
          "nothing": "As the universe expanded, it cooled: its temperature has decreased.",
          "global warming": "Global warming is about the Earth's atmosphere, not the universe. The universe has cooled as it expanded."},
      accept_if=[["decreased"], ["decrease"], ["decreases"], ["cooled"], ["cooler"], ["colder"], ["cool"], ["fallen"], ["fell"], ["dropped"], ["lower"], ["down"], ["reduced"], ["less", "hot"]],
      reject_words=["increased", "increase", "hotter", "warmer", "risen", "not", "same", "warming", "up"],
      not_with=["S82-02", "S82-05", "S82-62"], model="It has decreased")

mcq("S82-04", "P8.13", 1, "About how long ago does the Big Bang theory say the universe began?",
    [o("13.8 billion years ago", True),
     o("13.8 million years ago", why="That is far too recent: there have been stars and galaxies for billions of years. The universe began about 13.8 billion years ago."),
     o("4.6 billion years ago", why="That is about when the Sun and the Earth formed. The universe is about three times older: about 13.8 billion years."),
     o("4.6 million years ago", why="That is far too recent: the Earth alone is about 4.6 billion years old. The universe began about 13.8 billion years ago.")],
    "The universe began about 13.8 billion years ago. The solar system formed much later, about 4.6 billion years ago.",
    ["Big Bang"])

multi("S82-05", "P8.13", 2, "Compared with the universe today, what was the early universe like, soon after the Big Bang? Choose all that apply.",
      [o("Much hotter", True),
       o("Much denser", True),
       o("Much smaller", True),
       o("Full of galaxies like those today", why="Galaxies formed much later, once the universe had expanded and cooled."),
       o("Spread over a much larger volume", why="The universe has been expanding since the Big Bang, so the early universe was much smaller."),
       o("Much colder", why="The universe started extremely hot and has cooled as it expanded.")],
      "Soon after the Big Bang, the universe was much smaller, hotter and denser than it is today. It has expanded and cooled ever since.",
      ["Big Bang", "expanding", "cooling"], not_with=["S82-02", "S82-03", "S82-06"])

spot("S82-06", "P8.13", 2, "A student describes the history of the universe.",
     ["The universe began about 13.8 billion years ago.",
      "It started from a single tiny point that was extremely hot and dense.",
      "Since then it has been expanding and getting hotter."], 2,
     [o("Since then it has been expanding and cooling.", True),
      o("Since then it has been expanding and getting denser.", why="Expanding spreads the same matter through more space, so the universe gets less dense. It also cools."),
      o("Since then it has been contracting and cooling.", why="Cooling is right, but red-shift shows that the universe is expanding, not contracting."),
      o("Since then it has been contracting and getting denser.", why="A shrinking universe would get denser, but red-shift shows the universe is expanding. As it expands it gets less dense, and it cools.")],
     "Lines 1 and 2 are right. As the universe has expanded, it has cooled, not got hotter.",
     ["Big Bang", "expanding", "cooling"], not_with=["S82-01", "S82-02", "S82-05", "S82-08"])

mcq("S82-07", "P8.13", 2, "Which list puts these events in the order they happened, from earliest to most recent?",
    [o("The Big Bang; the universe expands and cools; galaxies form; the Sun forms", True),
     o("The Big Bang; galaxies form; the universe expands and cools; the Sun forms", why="Galaxies could only form after the universe had expanded and cooled for a long time."),
     o("The Big Bang; the universe expands and cools; the Sun forms; galaxies form", why="The Sun is a star in the Milky Way galaxy, so galaxies formed before the Sun."),
     o("The Big Bang; the Sun forms; the universe expands and cools; galaxies form", why="The Sun formed only about 4.6 billion years ago, long after the first galaxies.")],
    "After the Big Bang, the universe expanded and cooled. Galaxies formed, and much later the Sun formed in the Milky Way, about 4.6 billion years ago.",
    ["Big Bang", "expanding", "cooling"])

typed("S82-08", "P8.13", 1, "{st}", "One word",
      ["point", "tiny point", "single point", "small point", "singularity", "region", "tiny region", "small region", "dot", "spot", "speck",
       "point in space", "one point", "very small point", "area", "tiny area", "small area", "very small area", "place", "tiny place", "small place",
       "location", "single location", "small space", "tiny space"],
      ["explosion", "star", "galaxy", "nebula", "cloud", "atom", "sun", "black hole", "gas", "bang", "planet", "big bang", "supernova", "fireball", "ball", "rock"],
      ["point", "Point", "piont", "singularity", "a tiny point", "small region", "one point", "dot", "spot", "single point", "speck",
       "area", "tiny area", "small area", "place", "location", "a tiny place"],
      ["explosion", "star", "galaxy", "nebula", "cloud", "atom", "black hole", "gas", "supernova", "not a point"],
      "The Big Bang theory says the universe began from a single point, extremely hot and dense, and has been expanding and cooling ever since.",
      ["Big Bang"],
      rw={"explosion": "The Big Bang is often called an explosion, but the question asks what the universe started from: a single point.",
          "bang": "The question asks what the universe started from: a single point.",
          "big bang": "The question asks what the universe started from: a single point.",
          "fireball": "The question asks what the universe started from: a single point.",
          "ball": "The question asks what the universe started from: a single point.",
          "star": "Stars formed much later. The universe started from a single point.",
          "sun": "The Sun formed much later. The universe started from a single point.",
          "galaxy": "Galaxies formed much later. The universe started from a single point.",
          "planet": "Planets formed much later. The universe started from a single point.",
          "rock": "Rocks formed much later. The universe started from a single point.",
          "nebula": "A nebula is a cloud of dust and gas where stars form. The universe started from a single point.",
          "cloud": "A cloud of gas is where stars form. The universe started from a single point.",
          "gas": "A cloud of gas is where stars form. The universe started from a single point.",
          "supernova": "A supernova is an exploding star. The universe started from a single point.",
          "black hole": "A black hole forms from a collapsed massive star. The universe started from a single point.",
          "atom": "Atoms formed later, as the universe cooled. The universe started from a single point."},
      accept_if=[["point"], ["singularity"], ["region"], ["dot"], ["spot"], ["speck"], ["area"], ["place"], ["location"]], reject_words=["not", "star", "galaxy", "explosion", "big", "huge", "large"],
      not_with=["S82-01", "S82-06", "S82-61"],
    variants=[{"st": "Complete the sentence. The Big Bang theory says the whole universe started from a single, extremely hot and dense ______."}, {"st": "Complete the sentence. Galaxies are moving apart today. Run backwards in time, everything in the universe would come together at a single ______."}])

# =====================================================================
# P8.14 evidence for the Big Bang: red-shift and cosmic microwave background (CMB) radiation
# =====================================================================

typed("S82-09", "P8.14", 1, "The red-shift of light from distant galaxies is one piece of evidence for the Big Bang. Name the other main piece of evidence.", "A short phrase",
      ["cosmic microwave background radiation", "cosmic microwave background", "cmb", "cmbr", "cmb radiation", "microwave background radiation", "cosmic background radiation",
       "cosmic microwave radiation", "microwave background", "the cmb", "cosmic microwave background radiation cmbr", "cosmic microwave background radiation cmb",
       "the cosmic microwave background", "background microwave radiation", "cosmic microwaves", "microwave radiation from space", "ratio of hydrogen to helium",
       "amount of helium", "the amount of helium in the universe"],
      ["background radiation", "cosmic rays", "radiation", "microwaves", "blue shift", "red shift", "gamma rays", "radioactivity", "dark matter", "black holes",
       "supernova", "light from stars", "ionising radiation", "infrared radiation", "doppler effect", "expansion", "radio waves"],
      ["cosmic microwave background radiation", "CMB", "CMBR", "cmb radiation", "cosmic microwave background", "cosmic background radiation", "microwave background radiation",
       "cosmic microwave radiation", "comsic microwave background radiation", "cosmic microwave backround radiation", "the CMB", "Cosmic Microwave Background (CMB)"],
      ["background radiation", "cosmic rays", "radiation", "microwaves", "blue shift", "gamma rays", "dark matter", "ionising radiation", "radio waves", "background radiation from rocks"],
      "The two main pieces of evidence are the red-shift of light from distant galaxies and cosmic microwave background (CMB) radiation, coming from every direction in space.",
      ["cosmic microwave background radiation", "Big Bang", "red-shift"],
      rw={"background radiation": "Say which background radiation: the cosmic microwave background (CMB). Background radiation on Earth, from rocks and buildings, is something else.",
          "ionising radiation": "Ionising background radiation on Earth is something else. The evidence is the cosmic microwave background (CMB) radiation.",
          "cosmic rays": "Cosmic rays are fast particles from space; they aren't evidence for the Big Bang. The evidence is cosmic microwave background radiation.",
          "radiation": "Which radiation? The cosmic microwave background (CMB) radiation.",
          "microwaves": "Be specific: the cosmic microwave background (CMB) radiation, reaching us from every direction in space.",
          "radio waves": "The evidence is the cosmic microwave background (CMB) radiation.",
          "gamma rays": "The evidence is the cosmic microwave background (CMB) radiation.",
          "infrared radiation": "The evidence is the cosmic microwave background (CMB) radiation.",
          "light from stars": "The evidence is the cosmic microwave background (CMB) radiation.",
          "blue shift": "Most galaxies show red-shift, not blue-shift. The other evidence is cosmic microwave background radiation.",
          "red shift": "Red-shift is given in the question. The other evidence is cosmic microwave background radiation.",
          "doppler effect": "That is red-shift again, given in the question. The other evidence is cosmic microwave background radiation.",
          "expansion": "Expansion is what red-shift shows. The other evidence is cosmic microwave background radiation.",
          "radioactivity": "The evidence is the cosmic microwave background (CMB) radiation.",
          "dark matter": "The evidence in your course is the cosmic microwave background (CMB) radiation.",
          "black holes": "The evidence is the cosmic microwave background (CMB) radiation.",
          "supernova": "The evidence is the cosmic microwave background (CMB) radiation."},
      accept_if=[["cmb"], ["cmbr"], ["cosmic", "microwave"], ["microwave", "background"], ["cosmic", "background"], ["helium"]],
      reject_words=["not", "rays", "rocks", "ionising"],
      not_with=["S82-10", "S82-16", "S82-63"])

multi("S82-10", "P8.14", 1, "Which of these are evidence for the Big Bang theory? Choose all that apply.",
      [o("Red-shift of light from distant galaxies", True),
       o("Cosmic microwave background radiation", True),
       o("Cosmic rays reaching the Earth from space", why="Cosmic rays are fast particles from the Sun and other sources. They aren't evidence for the Big Bang."),
       o("Background radiation from rocks on the Earth", why="That ionising background radiation comes from radioactive substances around us, not from the early universe."),
       o("Blue-shift of light from the Andromeda galaxy", why="Andromeda is a nearby galaxy moving towards us. The evidence is red-shift from distant galaxies."),
       o("Light from stars in the Milky Way", why="Our own galaxy's stars don't show the universe expanding. The evidence is red-shift from distant galaxies and CMB radiation.")],
      "The two main pieces of evidence for the Big Bang are the red-shift of light from distant galaxies and cosmic microwave background (CMB) radiation.",
      ["Big Bang", "red-shift", "cosmic microwave background radiation"], not_with=["S82-09", "S82-16"])

mcq("S82-11", "P8.14", 1, "What is cosmic microwave background (CMB) radiation?",
    [o("Microwave radiation reaching us from every direction in space", True),
     o("Ionising radiation reaching us from rocks and buildings", why="That is ionising background radiation on Earth. CMB radiation comes from every direction in space."),
     o("Microwave radiation reaching us from the Sun's surface", why="CMB radiation comes from every direction in space, not from the Sun. It was left over from the early universe."),
     o("Ionising radiation reaching us from the centre of the galaxy", why="CMB radiation is microwave radiation, and it comes from every direction in space, not one place.")],
    "CMB radiation is microwave radiation reaching us from every direction in space. It is left over from the hot early universe.",
    ["cosmic microwave background radiation"], not_with=["S82-12", "S82-13"])

mcq("S82-12", "P8.14", 2, "How does CMB radiation support the Big Bang theory?",
    [o("It was given out when the universe was very hot and dense.", True),
     o("It was given out when the Sun was very hot and dense.", why="CMB comes from every direction in space, not from the Sun. It is left over from the hot, dense early universe."),
     o("It is given out today by very hot and dense stars.", why="CMB radiation doesn't come from stars. It is left over from the early universe, when everything was hot and dense."),
     o("It is given out today by the hot and dense Sun.", why="CMB comes evenly from every direction in space, not from the Sun.")],
    "CMB radiation reaches us from every direction. The Big Bang theory explains it: it is radiation left over from the hot, dense early universe, stretched to microwave wavelengths as the universe expanded.",
    ["cosmic microwave background radiation", "Big Bang"], not_with=["S82-11", "S82-13"])

twotier("S82-13", "P8.14", 3, "{st}",
        "What does this suggest?",
        [o("The universe was once hot, dense and tiny", True),
         o("The Earth is at the centre of the universe", why="Every observer in any galaxy would measure the same, so it doesn't put the Earth at the centre."),
         o("The radiation is all coming from the Sun", why="The Sun is in one direction only. CMB radiation comes evenly from every direction.")],
        "Why?",
        [o("Radiation from one early event would now fill all of space.", True, sup="The universe was once hot, dense and tiny"),
         o("Only an observer at the centre would see it the same everywhere.", why="Being the same in every direction doesn't single out the Earth: it is what any observer anywhere would see.", sup="The Earth is at the centre of the universe"),
         o("Sunlight is spread out evenly by the Earth's atmosphere.", why="CMB is measured by satellites above the atmosphere, and it isn't sunlight.", sup="The radiation is all coming from the Sun"),
         o("The Sun gives out microwaves in every direction.", why="CMB reaches us evenly from every direction in space, including directions away from the Sun.", sup="The radiation is all coming from the Sun")],
        "CMB radiation coming evenly from every direction fits the idea that the whole universe was once a single hot, dense point. The radiation left over from that time now fills all of space.",
        ["cosmic microwave background radiation", "Big Bang"], not_with=["S82-11", "S82-12"],
    variants=[{"st": "CMB radiation is almost exactly the same whichever direction in space it is measured from."}, {"st": "Satellites above the Earth's atmosphere find that CMB radiation reaches them almost equally from every direction in space."}])

cols("S82-14", "P8.14", 3, "{st}",
     [("What has happened to its wavelength?", [o("Stretched", True), o("Shortened", why="1 mm is about 1000 times longer than 0.001 mm: the wavelength has been stretched."),
                                               o("Unchanged", why="0.001 mm has become about 1 mm: the wavelength is about 1000 times longer.")]),
      ("What does this show?", [o("The universe has expanded", True),
                                o("The universe has contracted", why="A contracting universe would squash the waves to shorter wavelengths. Longer waves show expansion."),
                                o("The radiation has slowed down", why="Radiation still travels at the speed of light. The longer wavelength shows that space has expanded.")])],
     "The wavelength of CMB radiation has been stretched about 1000 times. This shows the universe has expanded since the radiation was given out, as the Big Bang theory predicts.",
     ["cosmic microwave background radiation", "expanding", "wavelength"],
    variants=[{"st": "When CMB radiation was first given out, early in the universe, its typical wavelength was about 0.001 mm. Today its typical wavelength is about 1 mm. Choose one answer in each column."}, {"st": "CMB radiation was given out early in the universe with a typical wavelength of about 1 micrometre (0.000 001 m). Today its typical wavelength is about 1 millimetre (0.001 m). Choose one answer in each column."}])

mcq("S82-15", "P8.14", 2, "How does the red-shift of light from distant galaxies support the Big Bang theory?",
    [o("Galaxies are moving apart, so they were once closer together.", True),
     o("Galaxies are moving closer, so they were once further apart.", why="Red-shift shows galaxies moving away, not closer."),
     o("Galaxies are getting cooler, so they were once much hotter.", why="Red-shift is about movement, not temperature. It shows galaxies moving apart."),
     o("Galaxies are getting redder, so they were once much bluer.", why="Red-shift doesn't mean galaxies change colour. It shows they are moving apart.")],
    "Red-shift shows distant galaxies are moving apart. Running time backwards, they were once closer together, all the way back to a single point: the Big Bang.",
    ["red-shift", "Big Bang", "expanding"], not_with=["S82-18", "S82-20", "S82-21", "S82-25"])

spot("S82-16", "P8.14", 2, "A student lists the evidence for the Big Bang theory.",
     ["Light from distant galaxies is red-shifted.",
      "Background radiation from rocks reaches us from every direction.",
      "Both of these support the Big Bang theory."], 1,
     [o("Microwave radiation from space reaches us from every direction.", True),
      o("Microwave radiation from the Sun reaches us from every direction.", why="The Sun is in one direction only. CMB radiation comes from every direction in space."),
      o("Cosmic rays from space reach us from every direction.", why="Cosmic rays aren't evidence for the Big Bang. The evidence is microwave radiation from space: CMB."),
      o("Cosmic rays from the Sun reach us from every direction.", why="Cosmic rays aren't evidence for the Big Bang. The evidence is microwave radiation from space: CMB.")],
     "Line 2 confuses background radiation on Earth (from rocks) with cosmic microwave background (CMB) radiation, which comes from every direction in space.",
     ["cosmic microwave background radiation", "red-shift", "Big Bang"], not_with=["S82-09", "S82-10", "S82-11"])

typed("S82-17", "P8.14", 2, "In which part of the electromagnetic spectrum is the CMB radiation detected today?", "One word",
      ["microwave", "microwaves", "microwave region", "the microwave region", "microwave radiation", "micro waves", "micro wave"],
      ["radio", "radio waves", "infrared", "visible", "visible light", "light", "ultraviolet", "x rays", "gamma", "gamma rays", "ir", "uv", "heat"],
      ["microwaves", "Microwave", "micro waves", "microwave radiation", "mircowaves", "the microwave region"],
      ["radio waves", "infrared", "visible light", "gamma rays", "x rays", "ultraviolet", "light", "not microwaves"],
      "CMB radiation is now detected as microwaves. It was given out at much shorter wavelengths and has been stretched as the universe expanded.",
      ["cosmic microwave background radiation"],
      rw={"radio": "Close in the spectrum, but CMB is detected mainly as microwaves: that is the M in CMB.",
          "radio waves": "Close in the spectrum, but CMB is detected mainly as microwaves: that is the M in CMB.",
          "infrared": "It was given out at shorter wavelengths, but it has been stretched: today it is detected as microwaves.",
          "ir": "It was given out at shorter wavelengths, but it has been stretched: today it is detected as microwaves.",
          "heat": "Name the part of the spectrum: microwaves.",
          "visible": "It has been stretched by the expansion of the universe: today it is detected as microwaves.",
          "visible light": "It has been stretched by the expansion of the universe: today it is detected as microwaves.",
          "light": "It has been stretched by the expansion of the universe: today it is detected as microwaves.",
          "ultraviolet": "CMB radiation has long wavelengths today: microwaves.",
          "uv": "CMB radiation has long wavelengths today: microwaves.",
          "x rays": "CMB radiation has long wavelengths today: microwaves.",
          "gamma": "CMB radiation has long wavelengths today: microwaves.",
          "gamma rays": "CMB radiation has long wavelengths today: microwaves."},
      accept_if=[["microwave"], ["microwaves"]], reject_words=["not", "radio", "infrared"],
      not_with=["S82-11", "S82-12"])

# =====================================================================
# P8.18 why the red-shift of galaxies is evidence for the expansion of the universe
# =====================================================================

mcq("S82-18", "P8.18", 1, "{st}",
    [o("It is expanding.", True),
     o("It is contracting.", why="A contracting universe would make galaxies move closer: their light would be blue-shifted."),
     o("It is staying the same size.", why="If the universe weren't changing size, distant galaxies wouldn't all be moving away from us."),
     o("It is spinning.", why="Spinning would make galaxies on one side move towards us and on the other side away. Almost all are moving away.")],
    "Red-shift shows almost all distant galaxies are moving away, and the more distant ones move faster. The galaxies are moving apart: the universe is expanding.",
    ["red-shift", "expanding"], not_with=["S82-15", "S82-20", "S82-24", "S82-25"],
    variants=[{"st": "Light from almost all distant galaxies is red-shifted. What does this show about the universe?"}, {"st": "Whichever direction astronomers look, light from distant galaxies is red-shifted. What does this show about the universe?"}, {"st": "Spectral lines in light from distant galaxies are at longer wavelengths than in a laboratory. What does this show about the universe?"}])

twotier("S82-19", "P8.18", 3, "{st}",
        "Is the student right?",
        [o("No", True),
         o("Yes", why="Galaxies moving away from us doesn't put us at the centre: they are moving away from each other too."),
         o("Only if the red-shifts are all equal", why="Equal or not, the galaxies are moving away from each other, so there is no centre.")],
        "Why?",
        [o("From any galaxy, nearly all others look to be moving away.", True, sup="No"),
         o("Only the Milky Way sees every galaxy moving away.", why="An observer in any galaxy would see the same thing: almost all distant galaxies moving away.", sup="Yes"),
         o("Galaxies near the Milky Way move away fastest.", why="It is the most distant galaxies that move away fastest, and any galaxy would see the same pattern.", sup="Yes"),
         o("Galaxies moving away at equal speeds would mark a centre.", why="Galaxies move away faster the further they are, as seen from any galaxy, so there is no centre.", sup="Only if the red-shifts are all equal")],
        "Galaxies are moving away from each other, not just from us. An observer in any galaxy would see almost all distant galaxies moving away, the more distant ones faster, so the Milky Way isn't at the centre.",
        ["red-shift", "expanding"], not_with=["S82-20", "S82-23"],
    variants=[{"st": "A student says: 'Almost all distant galaxies are moving away from us. So the Milky Way must be at the centre of the universe.'"}, {"st": "A student says: 'Distant galaxies in every direction are red-shifted. So the Milky Way must be at the centre of the universe.'"}, {"st": "A student says: 'Every distant galaxy we measure is moving away from us. So the Milky Way must be at the centre of the universe.'"}])

typed("S82-20", "P8.18", 2, "{st}",
      "A short phrase",
      ["moving apart", "they are moving apart", "moving away from each other", "they are moving away from each other", "spreading out", "they are spreading out",
       "getting further apart", "getting further away from each other", "moving away from one another", "separating", "drifting apart", "moving further apart",
       "the distance between them is increasing", "spreading apart", "moving apart from each other", "receding from each other", "diverging", "they are diverging"],
      ["moving away from us", "moving away from earth", "moving away from the earth", "moving towards each other", "moving closer", "getting closer", "colliding",
       "nothing", "staying still", "moving away", "spinning", "orbiting", "orbiting each other", "expanding", "moving together"],
      ["moving apart", "They are moving apart", "moving away from each other", "moving away from one another", "spreading out", "getting further apart",
       "moving apart from each other", "seperating", "moveing apart", "they are getting further apart from each other", "all moving away from each other", "diverging",
       "moving away from all other galaxies", "they are receding from one another", "receding from each other", "each galaxy is moving away from the other galaxies"],
      ["moving away from us", "moving away from earth", "moving towards each other", "getting closer", "colliding", "staying still", "moving away", "not moving apart",
       "orbiting each other"],
      "The galaxies are moving apart, away from each other, not just away from us. This shows the universe is expanding.",
      ["red-shift", "expanding"],
      rw={"moving away from us": "Say what they are doing relative to each other: moving apart. Every galaxy sees the others moving away.",
          "moving away from earth": "Say what they are doing relative to each other: moving apart. Every galaxy sees the others moving away.",
          "moving away from the earth": "Say what they are doing relative to each other: moving apart. Every galaxy sees the others moving away.",
          "moving away": "Say from what: they are moving away from each other.",
          "expanding": "The universe is expanding. Say what the galaxies are doing relative to each other: moving apart.",
          "moving towards each other": "Red-shift shows galaxies moving away. They are moving apart.",
          "moving together": "Red-shift shows galaxies moving away. They are moving apart.",
          "moving closer": "Red-shift shows galaxies moving away. They are moving apart.",
          "getting closer": "Red-shift shows galaxies moving away. They are moving apart.",
          "colliding": "Red-shift shows galaxies moving away. They are moving apart.",
          "nothing": "Red-shift shows galaxies moving away. They are moving apart.",
          "staying still": "Red-shift shows galaxies moving. They are moving apart.",
          "spinning": "Red-shift shows galaxies moving apart.",
          "orbiting": "Red-shift shows galaxies moving apart.",
          "orbiting each other": "Red-shift shows galaxies moving apart."},
      accept_if=[["apart"], ["away", "each", "other"], ["away", "one", "another"], ["away", "all", "other"], ["away", "other", "galaxies"], ["receding", "one", "another"],
                 ["receding", "each", "other"], ["spreading"], ["separating"], ["further", "each", "other"], ["distance", "increasing"]],
      reject_words=["not", "towards", "closer", "together", "colliding"],
      not_with=["S82-15", "S82-18", "S82-19", "S82-21", "S82-23", "S82-25"],
    variants=[{"st": "Red-shift shows that distant galaxies are moving away from us, and the further away they are, the faster they move. What does this tell you the galaxies are doing relative to each other?"}, {"st": "An astronomer in any galaxy would see almost all other galaxies red-shifted, the more distant ones more strongly. What does this tell you the galaxies are doing relative to each other?"}], model="They are moving apart")

mcq("S82-21", "P8.18", 2, "Galaxies are moving apart today. What does this suggest about the universe long ago?",
    [o("All the matter in it was once together at a single point.", True),
     o("All the matter in it was once spread much more widely.", why="Galaxies moving apart now means they were closer together in the past, not further apart."),
     o("All the matter in it was once moving inwards.", why="Red-shift shows galaxies moving apart, not together. Run backwards, they were once together at a single point."),
     o("All the matter in it was once arranged as it is today.", why="If galaxies are moving apart now, they must have been closer together in the past.")],
    "If galaxies are moving apart now, they were closer together in the past. Running time backwards, everything came from a single point: the Big Bang.",
    ["expanding", "Big Bang"], not_with=["S82-15", "S82-20", "S82-23", "S82-25"])

mcq("S82-22", "P8.18", 3, "{set} From any one of the {dots}, all the others move away, and those further away move away faster. What does this model?",
    [o("Galaxies moving apart as the universe expands", True),
     o("Galaxies moving closer as the universe shrinks", why="The {dots} move apart as the {thing} grows, like galaxies moving apart as the universe expands."),
     o("Stars moving apart as a nebula expands", why="Stars form as a nebula collapses, pulling material together. The growing {thing} models the expanding universe."),
     o("Stars moving closer as a nebula shrinks", why="The {dots} move apart, not closer. The growing {thing} models galaxies moving apart as the universe expands.")],
    "Each of the {dots} sees the others moving away, with further ones moving faster, and none of them is the centre. In the same way, galaxies move apart as the universe expands.",
    ["expanding", "red-shift"],
    variants=[{"set": "Dots are drawn on a balloon, which is then blown up.", "dots": "dots", "thing": "balloon"},
              {"set": "A loaf of raisin bread rises in the oven.", "dots": "raisins", "thing": "loaf"},
              {"set": "Knots are tied along an elastic cord, which is then stretched.", "dots": "knots", "thing": "cord"}])

spot("S82-23", "P8.18", 3, "A student explains why red-shift is evidence for the Big Bang.",
     ["Light from distant galaxies is red-shifted, so they are moving away.",
      "More distant galaxies have larger red-shifts, so they move away faster.",
      "So distant galaxies are all moving away from the Earth, which is the centre.",
      "So long ago, everything started from a single point."], 2,
     [o("So almost all distant galaxies are moving away from each other: the universe is expanding.", True),
      o("So almost all distant galaxies are moving away from each other: the Milky Way is the centre.", why="If every galaxy is moving away from every other, no galaxy is the centre, not even ours. An observer in any galaxy sees the same."),
      o("So almost all distant galaxies are moving away from the Sun: the universe is expanding.", why="The Sun is not a centre either. Galaxies are moving away from each other, as seen from any galaxy."),
      o("So almost all distant galaxies are moving away from the Milky Way: it is the centre.", why="No galaxy is the centre: an observer in any galaxy would see the others moving away.")],
     "Almost all distant galaxies are moving away from each other, not from a centre at the Earth. That means the universe is expanding, so long ago everything was at a single point.",
     ["red-shift", "expanding", "Big Bang"], not_with=["S82-19", "S82-20", "S82-21", "S82-25"])

multi("S82-24", "P8.18", 3, "A student explains how red-shift shows the universe is expanding. Which steps belong in a correct explanation? Choose all that apply.",
      [o("Distant galaxies show red-shift, so they are moving away.", True),
       o("Further galaxies show larger red-shifts, so they move faster.", True),
       o("So galaxies are moving apart: the universe is expanding.", True),
       o("Further galaxies show larger red-shifts, so they are hotter.", why="Red-shift shows movement, not temperature."),
       o("Distant galaxies show red-shift, so they are moving towards us.", why="Red-shift means moving away. Moving towards us gives blue-shift."),
       o("So galaxies are moving away from the Earth: it is the centre.", why="Galaxies move away from each other. Every galaxy would see the others moving away, so there is no centre.")],
      "Red-shift: galaxies moving away. Larger red-shift further away: more distant galaxies move faster. So galaxies are moving apart from each other, and the universe is expanding.",
      ["red-shift", "expanding"], not_with=["S82-18", "S82-19", "S82-20", "S82-23", "S82-25"])

twotier("S82-25", "P8.18", 3, "{st}",
        "What does this show about the universe?",
        [o("It is expanding", True),
         o("It is contracting", why="Red-shift shows galaxies moving away. Contraction would bring galaxies closer: blue-shift."),
         o("It has a centre at the Milky Way", why="Every galaxy would see the same pattern, so it doesn't put the Milky Way at the centre.")],
        "Why?",
        [o("Galaxies are moving apart, the furthest ones fastest.", True, sup="It is expanding"),
         o("Larger red-shift means a galaxy is moving closer.", why="Red-shift means moving away. A larger red-shift means moving away faster.", sup="It is contracting"),
         o("Galaxies further away are being pulled back in.", why="Red-shift shows galaxies moving away, and faster the further they are.", sup="It is contracting"),
         o("All the galaxies are moving away from us only.", why="Galaxies are moving away from each other. Any galaxy would see the same pattern.", sup="It has a centre at the Milky Way")],
        "Larger red-shifts at larger distances mean more distant galaxies move away faster. So the galaxies are moving apart and the universe is expanding, as if from a single point long ago.",
        ["red-shift", "expanding", "Big Bang"], not_with=["S82-15", "S82-18", "S82-20", "S82-21", "S82-23", "S82-24"],
    variants=[{"st": "Astronomers find that the further away a galaxy is, the larger the red-shift of its light."}, {"st": "Astronomers find that a galaxy twice as far away shows about twice the red-shift."}])

mcq("S82-26", "P8.13", 2, "The universe began extremely hot and has been cooling ever since. Why has it cooled?",
    [o("Its energy has spread out as it has expanded.", True),
     o("Its energy has leaked out beyond its edge.", why="Energy doesn't leak out of the universe. It cooled because its energy spread out as it expanded."),
     o("Its energy has been used up by the stars.", why="Stars give out energy; they don't use up the universe's heat. The universe cooled because its energy spread out as it expanded."),
     o("Its energy has been trapped in black holes.", why="The universe cooled because its energy spread out through a bigger and bigger space as it expanded.")],
    "As the universe expanded, the same energy was spread through more and more space, so its temperature fell.",
    ["Big Bang", "expanding", "cooling"], not_with=["S82-02", "S82-03", "S82-62"])

typed("S82-36", "P8.13", 2, "{st}", "A short phrase",
      ["decreased", "it has decreased", "less dense", "it is less dense", "it has become less dense", "lower", "got lower", "it has got lower", "gone down", "fallen",
       "dropped", "reduced", "it has reduced", "decreases", "lower density", "got less dense", "become less dense", "much less dense"],
      ["increased", "denser", "more dense", "got denser", "higher", "stayed the same", "the same", "no change", "heavier", "lighter", "smaller", "bigger", "nothing"],
      ["decreased", "It has decreased", "less dense", "it's less dense now", "decresed", "gone down", "fallen", "lower density", "it has got less dense as it expanded"],
      ["increased", "denser", "more dense", "stayed the same", "no change", "not less dense", "heavier", "smaller"],
      "Expanding spreads the same matter through more space, so the density of the universe has decreased since the Big Bang. The early universe was extremely dense.",
      ["Big Bang", "expanding"],
      rw={"increased": "Expanding spreads the same matter through more space, so the density has decreased.",
          "denser": "Expanding spreads the same matter through more space, so the universe has become less dense.",
          "more dense": "Expanding spreads the same matter through more space, so the universe has become less dense.",
          "got denser": "Expanding spreads the same matter through more space, so the universe has become less dense.",
          "higher": "Expanding spreads the same matter through more space, so the density is lower.",
          "stayed the same": "The universe started extremely dense; expanding has made it less dense.",
          "the same": "The universe started extremely dense; expanding has made it less dense.",
          "no change": "The universe started extremely dense; expanding has made it less dense.",
          "nothing": "The universe started extremely dense; expanding has made it less dense.",
          "heavier": "Density isn't weight. Expanding spreads matter out, so the density has decreased.",
          "lighter": "Say what has happened to the density: it has decreased.",
          "smaller": "The universe has got bigger, and its density has decreased.",
          "bigger": "That is its size. Its density has decreased."},
      accept_if=[["decreased"], ["decrease"], ["decreases"], ["less", "dense"], ["lower"], ["down"], ["fallen"], ["dropped"], ["reduced"]],
      reject_words=["not", "increased", "increase", "denser", "more", "higher", "same"],
      variants=[{"st": "Soon after the Big Bang the universe was extremely dense. As it has expanded, what has happened to its density?"},
                {"st": "The same matter has been spread through more and more space as the universe expanded. What has happened to the universe's density?"}],
      not_with=["S82-05", "S82-06", "S82-62"], model="It has decreased")

mcq("S82-27", "P8.14", 3, "CMB radiation was given out at much shorter wavelengths than microwaves. Why is it detected as microwaves today?",
    [o("The expansion of the universe has stretched its wavelength.", True),
     o("The expansion of the universe has slowed the radiation down.", why="Radiation crosses space at the speed of light. The expansion has stretched its wavelength."),
     o("Dust in space has stretched its wavelength.", why="Dust can absorb some radiation, but it doesn't stretch the wavelength. The expansion of the universe did that."),
     o("Dust in space has slowed the radiation down.", why="Radiation crosses space at the speed of light. Its wavelength has been stretched by the expansion of the universe.")],
    "As the universe expanded, the radiation's wavelength was stretched, from short wavelengths to microwaves. This fits the Big Bang theory.",
    ["cosmic microwave background radiation", "expanding", "wavelength"], not_with=["S82-14", "S82-17", "S82-12"])

_EV = ["Red-shift of galaxies", "CMB radiation", "Cosmic rays"]
cols("S82-28", "P8.14", 2, "Which piece of evidence shows each of these? Choose one answer in each column.",
     [("Galaxies are moving apart", [o(_EV[0], True),
                                     o(_EV[1], why="CMB radiation shows the universe was once very hot and dense. Red-shift shows galaxies moving apart."),
                                     o(_EV[2], why="Cosmic rays are fast particles from space; they aren't evidence for the Big Bang.")]),
      ("The universe was once very hot", [o(_EV[0], why="Red-shift shows galaxies moving apart. Radiation left over from a hot early universe is the CMB."),
                                          o(_EV[1], True),
                                          o(_EV[2], why="Cosmic rays are fast particles from space; they aren't evidence for the Big Bang.")])],
     "Red-shift of galaxies shows they are moving apart, so the universe is expanding. CMB radiation is left over from when the universe was very hot and dense.",
     ["red-shift", "cosmic microwave background radiation", "Big Bang"], not_with=["S82-09", "S82-10", "S82-16"])

twotier("S82-29", "P8.14", 2, "A student says: 'CMB radiation is the same as the {bg} we measure with a Geiger-Müller tube.'",
        "Is the student right?",
        [o("No", True),
         o("Yes", why="They are different. Background radiation from {src} is ionising; CMB is microwave radiation from space."),
         o("Only on some days", why="They are always different. CMB is microwave radiation from every direction in space.")],
        "Why?",
        [o("It is microwave radiation from every direction in space.", True, sup="No"),
         o("Both are kinds of radiation that surround us.", why="Being all around us doesn't make them the same. CMB is microwaves from space; {bg} is ionising.", sup="Yes"),
         o("Both come from radioactive substances in the Earth.", why="CMB comes from every direction in space, left over from the early universe.", sup="Yes"),
         o("CMB is detected only when the Sun is overhead.", why="CMB comes evenly from every direction, day and night.", sup="Only on some days")],
        "Background radiation on Earth is ionising radiation from {src}. CMB radiation is microwave radiation reaching us from every direction in space, left over from the early universe.",
        ["cosmic microwave background radiation"],
        variants=[{"bg": "background radiation", "src": "rocks, buildings and the air"}, {"bg": "background count", "src": "rocks, buildings and the air"}],
        not_with=["S82-11", "S82-16"])

multi("S82-32", "P8.14", 2, "Which of these describe CMB radiation? Choose all that apply.",
      [o("It reaches the Earth from every direction in space.", True),
       o("It is in the microwave part of the spectrum today.", True),
       o("It is left over from the early universe.", True),
       o("It is given out by radioactive rocks on the Earth.", why="That is ionising background radiation on Earth, not CMB."),
       o("It reaches the Earth only from the direction of the Sun.", why="CMB comes from every direction in space, not from the Sun."),
       o("It is a stream of fast particles called cosmic rays.", why="Cosmic rays are particles, not CMB. CMB is microwave radiation.")],
      "CMB radiation is microwave radiation reaching us from every direction in space. It is left over from the hot, dense early universe, and is evidence for the Big Bang.",
      ["cosmic microwave background radiation"], not_with=["S82-11", "S82-12", "S82-13", "S82-17", "S82-29"])

mcq("S82-30", "P8.18", 3, "An astronomer in a very distant galaxy measures light from the Milky Way. What would she most likely find?",
    [o("Red-shifted: the Milky Way is moving away from her", True),
     o("Blue-shifted: the Milky Way is moving towards her", why="Galaxies are moving apart, so from her galaxy the Milky Way is moving away: red-shift."),
     o("Not shifted: the Milky Way is at the centre", why="There is no centre. From any galaxy, distant galaxies, including ours, are moving away."),
     o("Red-shifted: the Milky Way contains red stars", why="Red-shift is caused by movement away, not by the colour of the stars."),
     o("Blue-shifted: the Milky Way contains blue stars", why="The shift is caused by movement, not the colour of the stars. Galaxies are moving apart, so she sees red-shift.")],
    "Galaxies are moving apart from each other, so an observer in any distant galaxy sees ours red-shifted, just as we see theirs. There is no centre.",
    ["red-shift", "expanding"], not_with=["S82-19", "S82-23", "S82-25"])

typed("S82-31", "P8.18", 2, "{st}", "A short phrase",
      ["smaller", "they were smaller", "much smaller", "shorter", "they were shorter", "less", "closer together", "they were closer together", "closer",
       "galaxies were closer together", "nearer", "nearer together", "the galaxies were closer", "smaller than today", "much shorter", "less far apart",
       "not as far apart", "they were not as far apart", "not as big", "they were not as big", "not as long", "they were not as long", "very small", "all at one point",
       "everything was at a single point"],
      ["bigger", "larger", "greater", "longer", "further apart", "the same", "same", "no change", "increasing", "increased", "decreasing", "decreased",
       "they were moving apart", "moving apart", "expanding", "bigger than today", "further", "more"],
      ["smaller", "They were smaller", "smallr", "shorter", "closer together", "galaxies were much closer together", "the distances were smaller", "less far apart",
       "they were not as far apart", "much smaller than today", "nearer each other", "everything was together at one point", "closer"],
      ["bigger", "larger", "further apart", "the same", "no change", "increasing", "decreasing", "expanding", "moving apart", "not smaller", "longer", "more"],
      "Galaxies are moving apart now, so the distances between them are growing. Run time backwards and the distances shrink: long ago galaxies were much closer together, and before that everything was at a single point.",
      ["expanding", "red-shift", "Big Bang"],
      rw={"bigger": "Galaxies are moving apart now, so in the past they were closer together: the distances were smaller.",
          "larger": "Galaxies are moving apart now, so in the past they were closer together: the distances were smaller.",
          "greater": "Galaxies are moving apart now, so in the past they were closer together: the distances were smaller.",
          "longer": "Galaxies are moving apart now, so in the past they were closer together: the distances were smaller.",
          "further apart": "Galaxies are moving apart now, so in the past they were closer together.",
          "further": "Galaxies are moving apart now, so in the past they were closer together.",
          "more": "Galaxies are moving apart now, so in the past the distances were smaller.",
          "bigger than today": "Galaxies are moving apart now, so in the past the distances were smaller.",
          "the same": "If galaxies are moving apart, the distances between them were smaller in the past.",
          "same": "If galaxies are moving apart, the distances between them were smaller in the past.",
          "no change": "If galaxies are moving apart, the distances between them were smaller in the past.",
          "increasing": "That is what they are doing now. Compared with today, the distances long ago were smaller.",
          "increased": "That is what they have done since. Compared with today, the distances long ago were smaller.",
          "decreasing": "Compare the distances long ago with today's: say they were smaller.",
          "decreased": "Compare the distances long ago with today's: say they were smaller.",
          "they were moving apart": "That is true, but say how the distances then compare with today: smaller.",
          "moving apart": "That is true, but say how the distances then compare with today: smaller.",
          "expanding": "The universe is expanding, but say how the distances long ago compare with today: smaller."},
      accept_if=[["smaller"], ["shorter"], ["closer"], ["nearer"], ["less", "far"], ["one", "point"], ["single", "point"], ["less", "apart"],
                 ["decreasing", "back"], ["decrease", "back"], ["shrink", "back"]],
      reject_words=["not", "bigger", "larger", "greater", "longer", "further", "same", "more", "increasing", "increased"],
      variants=[{"st": "Distant galaxies in every direction show red-shift, and the more distant they are, the larger it is. Compared with today, what were the distances between galaxies like billions of years ago?"},
                {"st": "Red-shift shows that galaxies are moving apart today. Compared with today, what were the distances between galaxies like billions of years ago?"}],
      not_with=["S82-20", "S82-24", "S82-22", "S82-21", "S82-08", "S82-37", "S82-23"], model="They were smaller")

mcq("S82-34", "P8.18", 3, "{st}",
    [o("Light from distant galaxies is blue-shifted.", True),
     o("Light from distant galaxies is not shifted.", why="No shift would mean galaxies neither moving apart nor closer. Contraction would show as blue-shift: galaxies moving closer."),
     o("Light from distant galaxies is less red-shifted.", why="Any red-shift, however small, means moving away. Contraction would show as blue-shift: galaxies moving closer."),
     o("Light from distant galaxies is dimmer.", why="Dimmer light could just mean further away. Contraction would show as blue-shift: galaxies moving closer.")],
    "If the universe were contracting, galaxies would be moving closer together and their light would be blue-shifted. We observe red-shift, so it is expanding.",
    ["blue-shift", "red-shift", "expanding"], not_with=["S82-18"],
    variants=[{"st": "Which observation would show that the universe is contracting?"},
              {"st": "Suppose the universe were getting smaller. What would astronomers observe in light from distant galaxies?"}])

mcq("S82-37", "P8.18", 3, "The more distant a galaxy, the faster it is moving away. Why does this fit the idea that all galaxies started from one point?",
    [o("Faster galaxies have covered more distance in the same time.", True),
     o("Faster galaxies were pushed harder by the Milky Way.", why="Every galaxy sees the same pattern, so the Milky Way isn't pushing them. Faster galaxies have simply gone further in the same time."),
     o("More distant galaxies formed first and are the oldest.", why="The point is about speed and time: if all started together, the fastest would now be furthest away."),
     o("More distant galaxies feel a weaker pull from us.", why="The point is about speed and time: if all started together, the fastest would now be furthest away.")],
    "If all galaxies started from one point at the same time, the fastest-moving ones would by now have travelled furthest. That is exactly the pattern red-shift shows.",
    ["red-shift", "expanding", "Big Bang"], not_with=["S82-21", "S82-15", "S82-25"])

# ---- S82 Spot the error practice set ----
spot("S82-61", "P8.13", 1, "A student describes the start of the universe.",
     ["The universe began from one giant star exploding.",
      "This happened about 13.8 billion years ago.",
      "Since then the universe has been expanding and cooling."], 0,
     [o("The universe began from a single tiny, hot, dense point.", True),
      o("The universe began from a single huge, cold, dense cloud.", why="A cold cloud collapsing is how stars form. The universe began from a tiny, hot, dense point."),
      o("The universe began from a single tiny, cold, empty point.", why="The early universe was extremely hot and dense, not cold and empty."),
      o("The universe began from a single huge, hot, empty cloud.", why="The universe began tiny, hot and dense.")],
     "An exploding star is a supernova. The Big Bang theory says the whole universe began from a single tiny point that was extremely hot and dense.",
     ["Big Bang"], practice=True)

spot("S82-62", "P8.13", 2, "A student describes how the universe has changed since the Big Bang.",
     ["The universe started extremely hot and dense.", "Since then it has been expanding.", "As it expanded, it got denser.", "Today it is much bigger and cooler."], 2,
     [o("As it expanded, its density decreased.", True),
      o("As it expanded, its mass decreased.", why="Expanding doesn't remove matter. The same mass spread through more space means its density decreased."),
      o("As it expanded, its mass increased.", why="Expanding doesn't add matter. The same mass spread through more space means its density decreased."),
      o("As it expanded, its density stayed the same.", why="The same matter spread through a bigger space means a lower density: its density decreased.")],
     "Expanding spreads the same matter through a bigger space, so the universe has become less dense as well as cooler.",
     ["Big Bang", "expanding", "cooling"], practice=True)

spot("S82-63", "P8.14", 2, "A student explains how CMB radiation supports the Big Bang.",
     ["CMB radiation reaches us from every direction in space.", "It is left over from when the universe was very hot and dense.",
      "As the universe expanded, the wavelength of the radiation got shorter.", "So today it is detected as microwaves."], 2,
     [o("As the universe expanded, the wavelength of the radiation got longer.", True),
      o("As the universe expanded, the frequency of the radiation got higher.", why="Stretched waves have a longer wavelength and a lower frequency, not a higher one."),
      o("As the universe cooled, the wavelength of the radiation got shorter.", why="Shorter waves couldn't become microwaves, which have longer wavelengths. Expansion stretched the radiation to longer wavelengths."),
      o("As the universe contracted, the wavelength of the radiation got shorter.", why="The universe has been expanding since the Big Bang, not contracting. The expansion stretched the radiation to longer wavelengths.")],
     "Expansion stretches the radiation to longer wavelengths. That is why radiation given out at short wavelengths is now detected as microwaves.",
     ["cosmic microwave background radiation", "expanding", "wavelength"], practice=True)

spot("S82-64", "P8.18", 3, "A student explains what red-shift tells us.",
     ["Light from distant galaxies is red-shifted.", "So the galaxies are moving towards us.",
      "Galaxies further away have larger red-shifts.", "So galaxies are moving apart: the universe is expanding."], 1,
     [o("So the galaxies are moving away from us.", True),
      o("So the galaxies are not moving.", why="Light from a galaxy that isn't moving isn't shifted. Red-shift means moving away."),
      o("So the galaxies are cooler than nearby galaxies.", why="Red-shift is about movement, not temperature."),
      o("So the galaxies are older than nearby galaxies.", why="Red-shift is about movement, not age.")],
     "Red-shift is caused by movement away from us. Moving towards us would give blue-shift. Larger red-shifts further away then show the universe is expanding.",
     ["red-shift", "expanding"], practice=True)


# ---- extra not_with pairs: items whose stem or options print another item's answer ----
def _nw(a, *bs):
    for it in items:
        if it["id"].rstrip("abc") == a:
            nw = it.setdefault("not_with", [])
            for b in bs:
                if b not in nw:
                    nw.append(b)


for _a, _bs in {"S80-02": ["S80-11", "S80-12"], "S80-14": ["S80-16"], "S80-27": ["S80-20", "S80-24"],
                "S80-28": ["S80-16", "S80-19", "S80-24"], "S80-30": ["S80-16", "S80-20", "S80-25"], "S80-03": ["S80-05"],
                "S81-03": ["S81-08", "S81-21"], "S81-19": ["S81-12"], "S81-18": ["S81-12"], "S81-14": ["S81-11"],
                "S82-03": ["S82-06", "S82-07"], "S82-08": ["S82-21", "S82-23", "S82-37"],
                "S82-09": ["S82-11", "S82-12", "S82-13", "S82-14", "S82-17", "S82-27", "S82-29", "S82-32"],
                "S82-17": ["S82-27", "S82-29", "S82-32", "S82-10", "S82-16"], "S82-20": ["S82-22", "S82-28"], "S82-31": ["S82-02"]}.items():
    _nw(_a, *_bs)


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

_RS = "Δλ ÷ λ₀ = v ÷ c"
_C3 = "(3.0 × 10⁸)"
_F11 = _RS + "\n{Ds} ÷ {L0} = v ÷ " + _C3 + "\n{zs} = v ÷ " + _C3 + "\nv = {zs} × 3.0 × 10⁸\nv = {vm} m/s"
_DL = "The change in wavelength:\nΔλ = {Ls} − {L0}\nΔλ = {Ds} nm\n"
_wk("S81-11", {"a": "The reference wavelength is the laboratory value.\n" + _F11, "b": _DL + _F11,
               "c": _DL + _F11 + "\nThere are 1000 m in 1 km.\nv = ({vm}) ÷ 1000\nv = {xA} km/s"},
    lambda v: {"Ds": _n(v["D"]), "Ls": _n(v["L"]), "zs": _n(_r(v["D"] / v["L0"])), "vm": _wn(_r(v["D"] / v["L0"] * C)), "xA": _wn(v["answer"])})

_F12 = _RS + "\nΔλ ÷ {L0} = {Vb} ÷ " + _C3 + "\nΔλ ÷ {L0} = {zs}\nΔλ = {zs} × {L0}\nΔλ = {Ds} nm"
_wk("S81-12", {"a": _F12, "b": _F12 + "\nThe galaxy is moving away, so the wavelength we detect is longer.\nλ = {L0} + {Ds}\nλ = {xA} nm",
               "c": "{VKs} km/s is {Vs} m/s.\n" + _F12},
    lambda v: {"Vs": _sf(v["V"], 1), "Vb": "(" + _sf(v["V"], 1) + ")", "VKs": _n(v["VK"]), "zs": _n(_r(v["V"] / C)), "Ds": _n(v["D"]),
               "xA": _wn(v["L"], 4) if v["answer"] == v["L"] else _n(v["D"])})

_wk("S81-13", "Δλ = {Ls} − {L0}\nΔλ = {Ds} nm\nDivide by the reference (laboratory) wavelength.\nΔλ ÷ λ₀ = {Ds} ÷ {L0}\nΔλ ÷ λ₀ = {xA}\n"
    "Both wavelengths are in nm, so the answer has no unit.",
    lambda v: {"Ds": _n(v["D"]), "xA": _n(v["answer"])})

_wk("S81-14", _RS + "\n{Ds} ÷ λ₀ = ({Vs}) ÷ " + _C3 + "\n{Ds} ÷ λ₀ = {zs}\nλ₀ = {Ds} ÷ {zs}\nλ₀ = {xA} nm",
    lambda v: {"zs": _n(_r(v["V"] / C))})

_wk("S81-26", "The change in wavelength is directly proportional to the distance.\nNumber of times as far = {d2} ÷ {d1}\nNumber of times as far = {ks}\n"
    "Δλ = {D1s} × {ks}\nΔλ = {xA} nm\nMore distant galaxies move away faster, so their red-shift is larger.",
    lambda v: {"ks": _n(v["k"]), "D1s": _n(v["D1"]), "xA": _wn(v["answer"])})
