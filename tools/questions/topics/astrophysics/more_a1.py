# More Star check families for S60 (P8.2), S61 (P8.3), S62 (P8.4, P8.5) and S63 (P8.6), written so a 10 + 5 + 5 run of
# Star checks never repeats a family. New situations and question shapes, each with its own orbits and contexts
# (S63: Saturn's and Uranus's moons, Moon and Mars orbiters, the Sun's orbit in the Milky Way, Pluto, a distance-time graph).
# Original questions; distractors from the examiner reports (/tmp/inputs/t8/misconceptions.md): days, hours or years not
# changed to seconds; power-of-ten slips from km; 2π left out; height not added to the radius; g linked to distance from
# the Sun; field strength given for the force; moons drawn orbiting the Sun; comets with circular orbits.
# Exec'd by tools/questions/build_topic.py with the qlib helpers. Rules: data/questions/README.md.
# Real data rounded to 3 s.f. (NASA fact sheets): Saturn r 1.43 × 10¹² m, T 29.5 years; Pluto r 5.91 × 10¹² m;
# Neptune T 165 years; Jupiter radius about 11 Earth radii, mass about 318 Earth masses, g at cloud tops about 25 N/kg;
# Moon radius 1740 km; Mars radius 3390 km; moons (orbital radius, time period): Enceladus 238 000 km 1.37 d,
# Dione 377 000 km 2.74 d, Rhea 527 000 km 4.52 d, Titania 436 000 km 8.71 d, Oberon 584 000 km 13.5 d, Ariel 191 000 km 2.52 d,
# Iapetus 3.56 × 10⁶ km 79.3 d, Umbriel 266 000 km 4.14 d, Europa 671 000 km 3.55 d (13.7 km/s), Miranda 129 000 km 1.41 d,
# Mimas 186 000 km 22.6 h, Phobos 9380 km 7.65 h (2.14 km/s). Orbiter speeds and satellite radii are worked out from
# v² = GM ÷ r (GM: Earth 3.986 × 10¹⁴, Moon 4.905 × 10¹², Mars 4.283 × 10¹³ m³/s²), so every set of numbers is a real possible orbit.

PI = 3.141592653589793
_GM = {"Earth": 3.986e14, "Moon": 4.905e12, "Mars": 4.283e13}


def _r4(x):
    return float("%.4g" % x)


def _sf3(x):
    return float("%.3g" % x)


def _sf(x):
    """Standard form as students write it, 3 s.f.: 2.66 × 10⁷."""
    sup = str.maketrans("-0123456789", "⁻⁰¹²³⁴⁵⁶⁷⁸⁹")
    m, e = ("%.2e" % x).split("e")
    return "%s × 10%s" % (m, str(int(e)).translate(sup))


def _n(x):
    """Plain number with a space every three digits from 10 000 up."""
    s = ("%f" % x).rstrip("0").rstrip(".") if isinstance(x, float) else str(x)
    i, _, d = s.partition(".")
    if len(i) >= 5:
        i = "{:,}".format(int(i)).replace(",", " ")
    return i + ("." + d if d else "")


def _prune(item_id):
    """Drop any wrong_from expression that gives the right answer (within 1%) for some variant."""
    for it in items:
        if it["id"].rstrip("abc") == item_id:
            keep = []
            for ex in it["tests"]["wrong_from"]:
                bad = False
                for vv in it["variants"]:
                    env = {k: x for k, x in vv.items() if isinstance(x, (int, float))}
                    w = eval(ex, {"__builtins__": {}}, env)
                    if abs(w - vv["answer"]) <= 0.01 * abs(vv["answer"]):
                        bad = True
                if not bad:
                    keep.append(ex)
            it["tests"]["wrong_from"] = keep


# =====================================================================
# S60 Galaxies and the universe (P8.2)
# =====================================================================

mcq("S60-31", "P8.2", 1, "Which of these contains the most stars?",
    [o("The universe", True),
     o("The Milky Way", why="The Milky Way has billions of stars, but it is only one of billions of galaxies in the universe."),
     o("The Andromeda galaxy", why="Andromeda is a galaxy of billions of stars, but it is only one galaxy. The universe contains billions of galaxies, Andromeda among them."),
     o("The stars we see at night", why="We can see only a few thousand stars with our eyes, all of them a tiny part of the universe, which holds billions of galaxies.")],
    "A galaxy, such as the Milky Way or Andromeda, has billions of stars. The universe has billions of galaxies, so it holds by far the most stars.",
    ["universe", "galaxy", "star"], not_with=["S60-05", "S60-10", "S60-29"])

twotier("S60-32", "P8.2", 2, "Voyager 1 is a space probe launched in 1977. It is now further from the Sun than any of the planets.",
        "Which galaxy is Voyager 1 in now?",
        [o("The Milky Way", True),
         o("No galaxy at all", why="Getting past the planets is a tiny step compared with the size of the Milky Way. Voyager 1 is still among the Milky Way's billions of stars."),
         o("The galaxy next to ours", why="Even the nearest other galaxies are millions of times further away than Voyager 1 has travelled. It hasn't even reached the nearest star to the Sun.")],
        "Why?",
        [o("It has gone only a tiny way compared with the size of the Milky Way.", True, sup="The Milky Way"),
         o("Leaving the planets behind means it has left our galaxy as well.", why="Our solar system is a tiny part of the Milky Way. The galaxy's billions of other stars lie far beyond the planets.", sup="No galaxy at all"),
         o("Beyond the planets there is only empty space until the next galaxy.", why="Beyond the planets are the billions of other stars of the Milky Way. Voyager 1 hasn't reached even the nearest one.", sup="No galaxy at all"),
         o("It has flown fast for over 40 years, far enough to reach another galaxy.", why="In over 40 years it has gone only a tiny fraction of a light year. Even the nearest other galaxies are millions of times further away.", sup="The galaxy next to ours")],
        "Our solar system is in the Milky Way, a galaxy of billions of stars. Voyager 1 has left the planets behind, but it is still close to the Sun compared with the size of the galaxy, so it is in the Milky Way.",
        ["Milky Way", "solar system", "galaxy"], not_with=["S60-03", "S60-08"])

mcq("S60-33", "P8.2", 2, "Imagine an astronomer very far from the Milky Way, looking at the whole of it through a telescope. What would they see?",
    [o("A galaxy of billions of stars", True),
     o("A star with eight planets", why="That is our solar system, a tiny part of the Milky Way. Seen from far away, the whole Milky Way is a galaxy of billions of stars."),
     o("A cloud of dust and gas", why="The Milky Way does contain dust and gas, but it is made of billions of stars, including the Sun."),
     o("A cluster of a few hundred stars", why="The stars we see at night are only a tiny part of the Milky Way. It holds billions of stars, not hundreds.")],
    "The Milky Way is a galaxy: a large collection of billions of stars, one of which is the Sun. Seen from far away, it looks like other galaxies do to us.",
    ["Milky Way", "galaxy", "star"])

v = [{"k": "Sirius", "a": "Jupiter", "b": "The Moon", "c": "The Milky Way"}, {"k": "Betelgeuse", "a": "Mars", "b": "Halley's Comet", "c": "The Milky Way"},
     {"k": "Rigel", "a": "Venus", "b": "The Moon", "c": "The Milky Way"}]
_W33 = {"Jupiter": "Jupiter is a planet: it orbits the Sun and gives out no light of its own.",
        "Mars": "Mars is a planet: it orbits the Sun and shines only by reflecting sunlight.",
        "Venus": "Venus is a planet: it orbits the Sun and shines only by reflecting sunlight.",
        "The Moon": "The Moon is a moon: it orbits the Earth and shines only by reflecting sunlight.",
        "Halley's Comet": "Halley's Comet is a comet: a lump of ice and dust that orbits the Sun. It shines only because sunlight lights it up.",
        "The Milky Way": "The Milky Way is our galaxy: a collection of billions of stars, not one star."}
for x in v:
    x.update(wa=_W33[x["a"]], wb=_W33[x["b"]], wc=_W33[x["c"]])
mcq("S60-34", "P8.2", 1, "The Sun is a star. Which of these is also a star?",
    [o("{k}", True), o("{a}", why="{wa}"), o("{b}", why="{wb}"), o("{c}", why="{wc}")],
    "{k} is a star, like the Sun: one of the billions of stars in the Milky Way. Planets and moons orbit stars, and a galaxy is made of billions of stars.",
    ["star", "galaxy", "solar system"], variants=v,
    not_with=["S60-09", "S60-11", "S60-13"])

# =====================================================================
# S61 Gravity on other worlds (P8.3)
# Values used (N/kg): Earth 10, Moon 1.6, Mars 3.7, Io 1.8, Titan 1.4, Europa 1.3, Jupiter 25 (cloud tops).
# =====================================================================

v = []
for m in (50, 60, 75, 85):
    w = m * 1.6
    v.append({"m": m, "w": _n(round(w, 1)), "ws": _n(round(w / 10, 2)), "we": _n(m * 10)})
cols("S61-24", "P8.3", 2, "An astronaut has a mass of {m} kg. On the Earth, where g = 10 N/kg, her weight is {we} N. She lands on the Moon, where g = 1.6 N/kg. Choose one answer in each column.",
     [("Her mass on the Moon", [o("{m} kg", True),
                                 o("{w} kg", why="That is her weight on the Moon in newtons ({m} × 1.6). Her mass, the amount of matter in her, doesn't change."),
                                 o("{we} kg", why="That is her weight on the Earth, in newtons, not a mass. Her mass doesn't change: it is still {m} kg.")]),
      ("Her weight on the Moon", [o("{w} N", True),
                                  o("{we} N", why="That is her weight on the Earth. On the Moon, weight = mass × g, so it is {m} × 1.6 = {w} N."),
                                  o("{m} N", why="That is her mass, in kg. Weight is a force: mass × g, which is {m} × 1.6 = {w} N.")])],
     "Mass stays the same everywhere: {m} kg. On the Moon:\nW = m × g\nW = {m} × 1.6\nW = {w} N\nThat is far less than {we} N on the Earth.",
     ["mass", "weight", "gravitational field strength"], variants=v)

v = []
for gA, gB, P in [(20, 8, "Q"), (16, 4, "Q"), (24, 6, "Q"), (15, 6, "P"), (12, 5, "P"), (20, 10, "Q")]:
    g = gA if P == "P" else gB
    other = gB if P == "P" else gA
    xa, xb = min(50, 1000 / gA), min(50, 1000 / gB)
    v.append({"P": P, "answer": g, "other": other, "inv": round(1 / g, 4),
              "xa": round(xa, 3), "ya": round(gA * xa, 3), "xb": round(xb, 3), "yb": round(gB * xb, 3),
              "x": 40, "y": g * 40})
numeric("S61-25", "P8.3", 2, "The graph shows weight against mass on two planets, P and Q. Use the graph to find the gravitational field strength on planet {P}.", "N/kg", v,
        "g is the weight of each kilogram. On line {P}, 40 kg weighs {y} N.\nW = m × g\n{y} = 40 × g\ng = {y} ÷ 40\ng = {answer} N/kg\nThe planet with the steeper line has the larger g.",
        ["gravitational field strength", "weight", "mass"], wrong_from=["other", "inv", "answer*10"], tol={"abs": 0.5},
        graph=dict(kind="line", xlabel="mass in kg", ylabel="weight in N", xmax=50, ymax=1000, xstep=10, ystep=200,
                   lines=[dict(pts=[[0, 0], ["{xa}", "{ya}"]], label="P"), dict(pts=[[0, 0], ["{xb}", "{yb}"]], label="Q")]))

twotier("S61-26", "P8.3", 2, "In 1971 an astronaut on the Moon dropped a heavy hammer and a light feather from the same height at the same time. There is no air on the Moon.",
        "Which reached the ground first?",
        [o("Both together", True),
         o("The hammer first", why="With no air resistance, both speed up at 1.6 m/s²: each kilogram is pulled by 1.6 N, whatever the object's mass."),
         o("The feather first", why="The pull on the feather is smaller, but so is its mass, so it speeds up at the same rate as the hammer.")],
        "Why?",
        [o("Each kilogram feels the same pull, so both speed up equally.", True, sup="Both together"),
         o("The hammer's greater weight makes it speed up at a greater rate.", why="Its weight is greater, but so is its mass. Each kilogram has the same 1.6 N pull, so the rate of speeding up is the same.", sup="The hammer first"),
         o("The feather's smaller mass is easier for gravity to speed up.", why="The pull on the feather is smaller in the same proportion as its mass, so it speeds up at the same rate.", sup="The feather first"),
         o("There is no gravity on the Moon, so they both just drift down.", why="There is gravity on the Moon: g there is 1.6 N/kg. It pulled both down, speeding them up all the way.", sup="Both together")],
        "g is the force on each kilogram. With no air resistance, every object near the Moon's surface speeds up at the same rate, 1.6 m/s², so the hammer and the feather land together.",
        ["gravitational field strength", "weight", "mass"])

mcq("S61-27", "P8.3", 2, "An astronaut can jump much higher on the Moon than on the Earth. Why?",
    [o("Her weight is smaller, because g is smaller there.", True),
     o("Her mass is smaller, because g is smaller there.", why="Her mass, the amount of matter in her, is the same everywhere. A smaller g makes her weight smaller."),
     o("Her weight is smaller, because there is no air there.", why="Air doesn't cause gravity. Her weight is smaller because the Moon's g (1.6 N/kg) is smaller than the Earth's (10 N/kg)."),
     o("Her mass is smaller, because there is no air there.", why="Two slips: her mass doesn't change, and air doesn't cause gravity. Her weight is smaller because g on the Moon is smaller.")],
    "Her mass is the same on the Moon, but g there is about 1.6 N/kg instead of 10 N/kg, so her weight is much smaller and the same push sends her much higher.",
    ["weight", "mass", "gravitational field strength"], not_with=["S61-24"])

spot("S61-28", "P8.3", 2, "A lander weighs 1110 N on Mars, where g = 3.7 N/kg. A student calculates what it would weigh on the Moon, where g = 1.6 N/kg.",
     ["Weight = mass × g", "1110 = mass × 10", "Mass = 1110 ÷ 10", "= 111 kg", "Weight on the Moon = mass × g", "= 111 × 1.6", "= 178 N"], 1,
     [o("1110 = mass × 3.7", True),
      o("1110 = mass ÷ 3.7", why="Weight = mass × g, so the mass is multiplied by Mars's g, 3.7 N/kg."),
      o("1110 = mass × 1.6", why="The 1110 N was measured on Mars, so use Mars's g, 3.7 N/kg. The Moon's g is used later, in line 6."),
      o("1110 = mass ÷ 1.6", why="Two slips: weight = mass × g, so multiply, and use Mars's g (3.7 N/kg), where the 1110 N was measured.")],
     "The weight was measured on Mars, so use Mars's g.\n1110 = mass × 3.7\nMass = 1110 ÷ 3.7\n= 300 kg\nWeight on the Moon = 300 × 1.6\n= 480 N\nLines 3, 4, 6 and 7 are wrong only because of line 2.",
     ["weight", "mass", "gravitational field strength"], carried=[2, 3, 5, 6], not_with=["S61-29", "S61-06"])

v = []
for b1, b, g, W in [("the Moon", "the Moon", "1.6", "4.8"), ("the Moon", "the Moon", "1.6", "12"), ("Mars", "Mars", "3.7", "18.5"),
                    ("Mars", "Mars", "3.7", "5.55"), ("Io (a moon of Jupiter)", "Io", "1.8", "2.7"), ("Titan (a moon of Saturn)", "Titan", "1.4", "9.8"),
                    ("Europa (a moon of Jupiter)", "Europa", "1.3", "6.5")]:
    m = round(float(W) / float(g), 6)
    v.append({"b1": b1, "b": b, "g": g, "gv": float(g), "Ws": W, "W": float(W), "m": _n(round(m, 3)), "answer": round(m * 10, 6)})
numeric("S61-29", "P8.3", 2, "A rock sample weighs {Ws} N on {b1}, where g = {g} N/kg. What would it weigh on the Earth, where g = 10 N/kg?", "N", v,
        "Its mass is the same on both worlds.\nW = m × g\n{Ws} = m × {g}\nm = {Ws} ÷ {g}\nm = {m} kg\nOn the Earth:\nW = {m} × 10\nW = {answer} N",
        ["weight", "mass", "gravitational field strength"],
        wrong_from=["W*gv/10", "W*10", "W/gv", "W*gv", "W/10", "W+10-gv"])

mcq("S61-30", "P8.3", 2, "Jupiter's radius is about 11 times the Earth's, yet g at its cloud tops is about 25 N/kg, compared with 10 N/kg on the Earth. What is the best explanation?",
    [o("Its mass is over 300 times the Earth's.", True),
     o("Its distance from the Sun is about 5 times the Earth's.", why="Distance from the Sun doesn't set g at a planet's surface. Jupiter's huge mass does: over 300 times the Earth's."),
     o("Its day is less than half as long as the Earth's.", why="It does spin round in about 10 hours, but spinning doesn't cause gravity. g is large because Jupiter's mass is over 300 times the Earth's."),
     o("Its volume is over 1000 times the Earth's.", why="Its volume is large only because its radius is large, and a larger radius on its own makes g smaller. It is the mass that makes g large.")],
    "g at a surface depends on the planet's mass and its radius. Jupiter's larger radius on its own would make g smaller, but its mass is so much greater (over 300 times the Earth's) that g is still about 2.5 times the Earth's value.",
    ["gravitational field strength", "mass", "radius"], not_with=["S61-02", "S61-09", "S61-10"])

# =====================================================================
# S62 Orbits (P8.4, P8.5)
# =====================================================================

def _kepler_r(P, t0, e, t):
    """Distance from the Sun in billion km at time t (years) for a period P (years), Kepler's laws."""
    a = P ** (2.0 / 3.0) * 0.1496
    M = 2 * PI * ((t - t0) / P)
    E = M
    for _ in range(60):
        E = E - (E - e * math.sin(E) - M) / (1 - e * math.cos(E))
    return a * (1 - e * math.cos(E)), a


import math

v = []
for P, t0, yA in [(20, 5, 2.85), (25, 10, 2.75)]:
    vv = {"yA": yA}
    for t in range(81):
        vv["y%d" % t] = round(_kepler_r(P, t0, 0.8, t)[0], 3)
    v.append(vv)
twotier("S62-29", "P8.5", 2, "The graph shows how the distances of two objects, P and Q, from the Sun change over 80 years.",
        "Which of them is a comet?",
        [o("Object Q", True),
         o("Object P", why="P's distance from the Sun hardly changes, so its orbit is almost circular: that is a planet's orbit."),
         o("Neither of them", why="Q comes close to the Sun and then goes far away, again and again: that is a comet on a very elliptical orbit.")],
        "Why?",
        [o("Its distance from the Sun swings from small to large, again and again.", True, sup="Object Q"),
         o("Its distance from the Sun hardly changes, as a comet's orbit is almost circular.", why="Planets have almost circular orbits. A comet's orbit is very elliptical, so its distance changes a lot.", sup="Object P"),
         o("Its distance from the Sun stays large, as comets keep further out than planets.", why="Comets come very close to the Sun, then travel far out. Q dips close to the Sun once in each orbit.", sup="Object P"),
         o("Its distance from the Sun can't repeat, as a comet passes the Sun only once.", why="Comets orbit the Sun, so they come back again and again: each low point on line Q is one closest approach.", sup="Neither of them")],
        "A comet's very elliptical orbit takes it close to the Sun and then far away, so its distance changes a lot (Q). A planet's almost circular orbit keeps its distance nearly the same (P).",
        ["comet", "planet", "orbit", "elliptical"], variants=v, not_with=["S62-15", "S63-15"],
        graph=dict(kind="line", xlabel="time in years", ylabel="distance from the Sun in billion km", xmax=80, ymax=3, xstep=10, ystep=0.5,
                   lines=[dict(pts=[[0, "{yA}"], [80, "{yA}"]], label="P"), dict(pts=[[t, "{y%d}" % t] for t in range(81)], label="Q")]))


def _comet_speed(P, t0, e, t):
    r, a = _kepler_r(P, t0, e, t)
    au = 0.1496   # billion km
    return 29.78 * math.sqrt(2 / (r / au) - 1 / (a / au))


v = []
for P, t0 in [(15, 6), (12, 4), (18, 8), (14, 10)]:
    vv = {"P": P, "half": t0 + P / 2, "answer": t0}
    for k in range(161):
        vv["s%d" % k] = round(_comet_speed(P, t0, 0.6, k / 4), 2)
    v.append(vv)
numeric("S62-30", "P8.5", 2, "The graph shows how the speed of a comet changes over 40 years. At what time on the graph is the comet at its closest point to the Sun for the first time?", "years", v,
        "A comet moves fastest when it is closest to the Sun, so its closest points are the peaks of the graph. The first peak is at {answer} years. It is furthest from the Sun at the lowest points, where it moves slowest.",
        ["comet", "speed", "orbit"], wrong_from=["P", "half", "0"], tol={"abs": 1},
        graph=dict(kind="line", xlabel="time in years", ylabel="speed in km/s", xmax=40, ymax=30, xstep=5, ystep=5,
                   lines=[dict(pts=[[k / 4, "{s%d}" % k] for k in range(161)])]),
        not_with=["S62-13", "S62-14", "S62-20", "S62-21", "S62-22"])
for it in items:
    if it["id"] == "S62-30":
        for vv in it["variants"]:
            vv["half"] = float(vv["half"])

mcq("S62-31", "P8.4", 2, "The Earth's gravitational force pulls on the Moon all the time. Why doesn't the Moon fall down onto the Earth?",
    [o("Its sideways motion means the pull just bends its path.", True),
     o("It is too far away for the Earth's gravity to reach it.", why="The pull does reach it: without that pull the Moon would fly off in a straight line."),
     o("The Sun's gravitational pull balances the Earth's pull.", why="If the forces on the Moon were balanced, it would move in a straight line. The Earth's pull keeps changing its direction."),
     o("Its speed creates an outward force that balances the pull.", why="There is no outward force. The only force is the Earth's pull, which keeps turning the Moon's path into a circle.")],
    "The Moon is moving sideways, at right angles to the pull. The Earth's gravitational force keeps changing its direction, bending its path into an almost circular orbit, so it keeps going round instead of falling in.",
    ["gravitational force", "orbit", "moon"], not_with=["S62-08", "S62-10"])

spot("S62-32", "P8.4", 2, "Triton is a moon of Neptune. A student explains Triton's orbit.",
     ["Triton orbits Neptune, and Neptune orbits the Sun.", "The Sun's gravitational pull keeps Triton in its orbit.",
      "The Sun's gravitational pull keeps Neptune in its orbit.", "Both of these orbits are almost circular."], 1,
     [o("Neptune's gravitational pull keeps Triton in its orbit.", True),
      o("Neptune's gravitational field strength keeps Triton in its orbit.", why="Field strength is the force on each kilogram, not the force itself. Name the force: Neptune's gravitational pull."),
      o("Triton's gravitational pull keeps it in its orbit.", why="An object's own gravity can't keep it in orbit. The pull must come from the body it orbits: Neptune's gravitational pull on Triton."),
      o("Triton's gravitational field strength keeps it in its orbit.", why="Two slips: the pull must come from the body Triton orbits, Neptune, and field strength is not a force.")],
     "Moons orbit planets: Neptune's gravitational pull on Triton keeps it in its orbit. The Sun's pull keeps Neptune (with Triton) going round the Sun.",
     ["gravitational force", "moon", "orbit"], not_with=["S62-01", "S62-02", "S62-03", "S62-06", "S62-23", "S62-26"])

# =====================================================================
# S63 Orbital speed (P8.6)
# =====================================================================

_R = 26000 * 9.46e15
_T = 2.30e8 * 3.15e7
numeric("S63-21", "P8.6", 3, "The Sun orbits the centre of the Milky Way. Its orbital radius is about 2.60 × 10⁴ light years and its time period is about 2.30 × 10⁸ years. "
        "1 light year = 9.46 × 10¹⁵ m and 1 year = 3.15 × 10⁷ s. Calculate the Sun's orbital speed. Give your answer to 3 significant figures.", "m/s",
        [{"R": _R, "T": _T, "L": 26000, "Y": 2.30e8, "answer": _r4(2 * PI * _R / _T)}],
        "Change both to SI units first.\nr = 2.60 × 10⁴ × 9.46 × 10¹⁵\nr = 2.46 × 10²⁰ m\nT = 2.30 × 10⁸ × 3.15 × 10⁷\nT = 7.25 × 10¹⁵ s\nv = 2πr ÷ T\nDistance = 2π × 2.46 × 10²⁰\nDistance = 1.546 × 10²¹ m\nv = 1.546 × 10²¹ ÷ (7.25 × 10¹⁵)\nv = 2.13 × 10⁵ m/s (about 213 km/s)",
        ["orbital speed", "orbital radius", "time period"],
        wrong_from=["3.141592653589793*R/T", "R/T", "2*3.141592653589793*R/Y", "2*3.141592653589793*L/T", "2*3.141592653589793*R/T/1000", "2*3.141592653589793*L/Y",
                    "2*3.141592653589793*T/R"])

_RP = 5.91e12
_TP = 165 * 3 / 2 * 3.15e7
numeric("S63-22", "P8.6", 3, "Pluto, a dwarf planet, makes 2 orbits of the Sun in the time that Neptune makes 3. Neptune's time period is 165 years. "
        "Pluto's average orbital radius is 5.91 × 10¹² m. Take 1 year = 3.15 × 10⁷ s. Calculate Pluto's average orbital speed. Give your answer to 3 significant figures.", "m/s",
        [{"R": _RP, "N": 165, "Y": 3.15e7, "answer": _r4(2 * PI * _RP / _TP)}],
        "Pluto takes longer for each orbit.\nT = 165 × 3 ÷ 2\nT = 247.5 years\nT = 247.5 × 3.15 × 10⁷\nT = 7.796 × 10⁹ s\nv = 2πr ÷ T\nDistance = 2π × 5.91 × 10¹²\nDistance = 3.713 × 10¹³ m\nv = 3.713 × 10¹³ ÷ (7.796 × 10⁹)\nv = 4760 m/s",
        ["orbital speed", "time period"],
        wrong_from=["2*3.141592653589793*R/(N*2/3*Y)", "2*3.141592653589793*R/(N*Y)", "2*3.141592653589793*R/(N*3*Y)", "2*3.141592653589793*R/(N*2*Y)",
                    "2*3.141592653589793*R/(N*1.5)", "3.141592653589793*R/(N*1.5*Y)"])

v = []
for who, rk, T in [("Enceladus, a moon of Saturn,", 238000, 1.37), ("Dione, a moon of Saturn,", 377000, 2.74), ("Rhea, a moon of Saturn,", 527000, 4.52),
                   ("Titania, a moon of Uranus,", 436000, 8.71), ("Oberon, a moon of Uranus,", 584000, 13.5), ("Ariel, a moon of Uranus,", 191000, 2.52)]:
    v.append({"who": who, "rkm": _n(rk), "T": T, "rm": _sf(rk * 1000), "rk": _sf(rk), "Ts": _n(int(round(T * 86400))), "vv": _n(_sf3(2 * PI * rk * 1000 / (T * 86400)))})
mcq("S63-23", "P8.6", 2, "{who} has an orbital radius of {rkm} km and a time period of {T} days. Which calculation gives its orbital speed in m/s?",
    [o("2π × {rm} ÷ ({T} × 86 400)", True),
     o("2π × {rk} ÷ ({T} × 86 400)", why="{rk} is the radius in km. For m/s it must be in metres: {rkm} km = {rm} m."),
     o("2π × {rm} ÷ ({T} × 3600)", why="Multiplying by 3600 treats each day as an hour. One day is 24 × 3600 = 86 400 s."),
     o("2π × {rk} ÷ ({T} × 3600)", why="Two slips: the radius must be in metres ({rm} m), and one day is 86 400 s, not 3600 s.")],
    "For v in m/s, r must be in m (km × 1000) and T in s (days × 86 400).\nT = {T} × 86 400\nT = {Ts} s\nv = 2πr ÷ T\nv = 2π × {rm} ÷ {Ts}\nv = {vv} m/s",
    ["orbital speed", "orbital radius", "time period"], variants=v)

v = []
for body, R, h in [("the Moon", 1740, 150), ("the Moon", 1740, 50), ("the Moon", 1740, 100), ("Mars", 3390, 250), ("Mars", 3390, 300)]:
    r = (R + h) * 1000
    sp = _sf3((_GM["Moon" if body == "the Moon" else "Mars"] / r) ** 0.5)
    T = 2 * PI * r / sp
    v.append({"body": body, "Body": body[0].upper() + body[1:], "R": R, "Rs": _n(R), "h": h, "vs": _n(int(sp)), "v": sp,
              "rk": _n(R + h), "rm": _sf(r), "Tsec": _n(int(_sf3(T))), "ans3": _n(_sf3(T / 60)), "answer": _r4(T / 60)})
numeric("S63-24", "P8.6", 3, "A spacecraft orbits {body} {h} km above its surface, at a speed of {vs} m/s. The radius of {body} is {Rs} km. Calculate the spacecraft's time period in minutes. Give your answer to 3 significant figures.", "minutes", v,
        "The orbital radius is measured from the centre.\nr = {Rs} km + {h} km\nr = {rk} km\nr = {rm} m\nv = 2πr ÷ T\n{vs} = 2π × {rm} ÷ T\nT = 2π × {rm} ÷ {vs}\nT = {Tsec} s\nThere are 60 s in 1 minute.\nT = {Tsec} ÷ 60\nT = {ans3} minutes",
        ["time period", "orbital radius", "orbital speed"],
        wrong_from=["2*3.141592653589793*h*1000/v/60", "2*3.141592653589793*R*1000/v/60", "2*3.141592653589793*(R+h)*1000/v", "2*3.141592653589793*(R+h)/v/60",
                    "2*3.141592653589793*(R-h)*1000/v/60", "3.141592653589793*(R+h)*1000/v/60", "2*3.141592653589793*(R+h)*1000/v/3600",
                    "2*3.141592653589793*(R+h)*1000*v/60"])
_prune("S63-24")

_TS = {"days": 86400, "hours": 3600}
v = []
for who, sp, tg, tu in [("Iapetus, a moon of Saturn,", 3260, "79.3", "days"), ("Umbriel, a moon of Uranus,", 4670, "4.14", "days"),
                        ("Europa, a moon of Jupiter,", 13700, "3.55", "days"), ("Miranda, a moon of Uranus,", 6660, "1.41", "days"),
                        ("Mimas, a moon of Saturn,", 14300, "22.6", "hours"), ("Phobos, a moon of Mars,", 2140, "7.65", "hours")]:
    Tg = float(tg)
    T = Tg * _TS[tu]
    v.append({"who": who, "vs": _n(sp), "v": sp, "Ts": "%s %s" % (tg, tu), "Tg": Tg, "T": T, "Tsec": _n(int(T)), "ans": _sf(sp * T), "answer": _r4(sp * T)})
numeric("S63-25", "P8.6", 2, "{who} moves at an orbital speed of {vs} m/s and takes {Ts} to complete one orbit. How far does it travel in one complete orbit? Give your answer to 3 significant figures.", "m", v,
        "In one orbit it goes once round the circle in one time period: {Ts} = {Tsec} s.\nspeed = distance ÷ time\n{vs} = distance ÷ {Tsec}\ndistance = {vs} × {Tsec}\ndistance = {ans} m\nThat distance is 2πr.",
        ["orbital speed", "time period", "orbit"],
        wrong_from=["v*Tg", "v*T*2*3.141592653589793", "v*T/(2*3.141592653589793)", "v*Tg*3600", "v*Tg*86400", "v*Tg*60", "v*Tg*24", "v/T"])
_prune("S63-25")

_M = ["1000 times too big", "1000 times too small", "3600 times too big", "3600 times too small"]
cols("S63-26", "P8.6", 3, "A student uses v = 2πr ÷ T to find a satellite's orbital speed in m/s. How does each mistake change the student's answer? Choose one answer in each column.",
     [("T left in hours, not changed to seconds",
       [o(_M[0], why="There are 3600 s in an hour, not 1000."),
        o(_M[1], why="Two slips: an hour is 3600 s, and dividing by a smaller number gives a bigger answer, not a smaller one."),
        o(_M[2], True),
        o(_M[3], why="T in hours is a number 3600 times smaller than T in seconds. Dividing by a smaller number gives a bigger answer.")]),
      ("r left in km, not changed to metres",
       [o(_M[0], why="r in km is a number 1000 times smaller than r in metres. r is on the top of the equation, so v comes out smaller, not bigger."),
        o(_M[1], True),
        o(_M[2], why="Two slips: km to m is × 1000 (3600 is for hours to seconds), and a smaller r gives a smaller answer."),
        o(_M[3], why="km to m is × 1000; 3600 is for hours to seconds.")])],
     "With T in hours, you divide by a number 3600 times too small, so v is 3600 times too big. With r in km, the top is 1000 times too small, so v is 1000 times too small.",
     ["orbital speed", "time period", "unit conversion"])

v = []
for D in (18.0, 16.4, 15.2, 14.0, 12.8):   # every line ends on a small-square mark (0.4 thousand km)
    sp = D * 1e6 / 2400
    r = _sf3(_GM["Earth"] / sp ** 2)
    T = 2 * PI * r / sp
    # tolerance: one small square either way on the reading (tmax holds it; mark.js divides by abs_from_tmax = 1)
    v.append({"D": D, "Ds": ("%g" % D), "v": round(sp, 3), "vs": _n(int(round(sp))), "r": _sf(r) + " m", "rn": _sf(r), "R": r, "ans3": _n(_sf3(T)),
              "tmax": round(T * 0.4 / (D - 0.4), 1), "answer": _r4(T)})
numeric("S63-27", "P8.6", 3, "A satellite orbits the Earth with an orbital radius of {r}. The graph shows the distance it travels along its orbit. Use the graph to find its orbital speed, then calculate its time period. Give your answer to 3 significant figures.", "s", v,
        "From the graph, it travels {Ds} thousand km ({Ds} × 10⁶ m) in 40 minutes (2400 s).\nspeed = distance ÷ time\nspeed = {Ds} × 10⁶ ÷ 2400\nspeed = {vs} m/s\nv = 2πr ÷ T\n{vs} = 2π × {rn} ÷ T\nT = 2π × {rn} ÷ {vs}\nT = {ans3} s",
        ["time period", "orbital speed", "orbital radius"],
        wrong_from=["2*3.141592653589793*R/v/60", "2*3.141592653589793*R/(v*60)", "R/v", "3.141592653589793*R/v", "2*3.141592653589793*R/(v/60)", "2*3.141592653589793*R/(v/1000)"],
        tol={"abs_from_tmax": 1},
        graph=dict(kind="line", xlabel="time in minutes", ylabel="distance travelled in thousand km", xmax=40, ymax=20, xstep=5, ystep=2,
                   lines=[dict(pts=[[0, 0], [40, "{D}"]])]))

spot("S63-28", "P8.6", 2, "Saturn's orbital radius is 1.43 × 10¹² m and its time period is 29.5 years. Take 1 year = 365 days. A student calculates Saturn's orbital speed.",
     ["T = 29.5 × 365 × 3600", "= 3.88 × 10⁷ s", "v = 2 × π × r ÷ T", "v = 2 × π × 1.43 × 10¹² ÷ (3.88 × 10⁷)", "= 2.32 × 10⁵ m/s"], 0,
     [o("T = 29.5 × 365 × 86 400", True),
      o("T = 29.5 × 365 × 24 × 60", why="24 × 60 gives 1440, the number of minutes in a day. One day is 24 × 60 × 60 = 86 400 s."),
      o("T = 29.5 × 365 × 60 × 60", why="60 × 60 gives 3600, the number of seconds in an hour: the same slip as line 1. One day is 24 × 60 × 60 = 86 400 s."),
      o("T = 29.5 × 365 × 24", why="That gives the time period in hours. For seconds, multiply the days by 24 × 60 × 60 = 86 400.")],
     "Multiplying by 3600 treats each day as an hour.\nT = 29.5 × 365 × 86 400\nT = 9.30 × 10⁸ s\nv = 2 × π × r ÷ T\nDistance = 2 × π × 1.43 × 10¹²\nDistance = 8.985 × 10¹² m\nv = 8.985 × 10¹² ÷ (9.30 × 10⁸)\nv = 9660 m/s (about 9.7 km/s)",
     ["orbital speed", "time period", "unit conversion"], carried=[1, 3, 4])

spot("S63-29", "P8.6", 2, "A spacecraft orbits Mars 400 km above its surface, with a time period of 118 minutes (7080 s). The radius of Mars is 3390 km. A student calculates the spacecraft's orbital speed.",
     ["r = 3390 + 400", "= 3790 km", "= 3.79 × 10⁵ m", "v = 2 × π × r ÷ T", "v = 2 × π × 3.79 × 10⁵ ÷ 7080", "= 336 m/s"], 2,
     [o("= 3.79 × 10⁶ m", True),
      o("= 3.79 × 10³ m", why="3.79 × 10³ is 3790, the number of kilometres, written in standard form. It still needs changing to metres, so multiply by 1000: 3.79 × 10⁶ m."),
      o("= 3.79 × 10⁷ m", why="One power of ten too many: 3790 × 1000 = 3 790 000, which has 6 digits after the 3, so 3.79 × 10⁶ m."),
      o("= 3.79 m", why="Metres are smaller than kilometres, so the number of metres is bigger: multiply by 1000, don't divide. 3790 km = 3.79 × 10⁶ m.")],
     "Lines 1 and 2 are right.\n3790 km = 3 790 000 m\n= 3.79 × 10⁶ m\nv = 2 × π × 3.79 × 10⁶ ÷ 7080\nv = 3360 m/s\nLines 5 and 6 are wrong only because of line 3.",
     ["orbital speed", "orbital radius", "unit conversion"], carried=[4, 5], not_with=["S63-07", "S63-08", "S63-18", "S63-24"])

multi("S63-30", "P8.6", 1, "A student wants to use v = 2πr ÷ T to find orbital speeds in m/s. Which of these values must be changed to different units first? Choose all that apply.",
      [o("An orbital radius of 3.84 × 10⁵ km", True),
       o("A time period of 1.77 days", True),
       o("A time period of 92.8 minutes", True),
       o("An orbital radius of 4.22 × 10⁷ m", why="This is already in metres, so it can go straight into the equation. Standard form doesn't change the unit."),
       o("A time period of 8.64 × 10⁴ s", why="This is already in seconds, so it can go straight into the equation. Standard form doesn't change the unit."),
       o("An orbital radius of 671 000 000 m", why="This is already in metres. It is a large number, but the unit is right.")],
      "For v in m/s, r must be in m and T in s: km × 1000; minutes × 60; days × 86 400. Values already in m or s can be used as they are, however large the number or however it is written.",
      ["orbital radius", "time period", "unit conversion"], not_with=["S63-11"])

twotier("S63-31", "P8.6", 3, "Two satellites orbit the Earth. Satellite Y's orbital radius is 4 times satellite X's, and its time period is 8 times X's.",
        "How does Y's orbital speed compare with X's?",
        [o("Half of X's", True),
         o("One-eighth of X's", why="The 8 times longer time period makes Y slower, but Y also goes 4 times as far round: 4 ÷ 8 = ½."),
         o("4 times X's", why="That would be true if the time periods were the same. Y also takes 8 times as long, which makes it slower."),
         o("32 times X's", why="Speed = distance ÷ time, so divide the factors (4 ÷ 8); don't multiply them.")],
        "Why?",
        [o("Y travels 4 times as far but takes 8 times as long.", True, sup="Half of X's"),
         o("A larger orbital radius always means a greater orbital speed.", why="Speed depends on the time period too: Y's orbit takes 8 times as long.", sup="4 times X's"),
         o("Only the time period matters, and Y's is 8 times as long.", why="Speed depends on the distance round the orbit too: Y goes 4 times as far, so it is only half as fast, not one-eighth.", sup="One-eighth of X's"),
         o("Speed increases with radius and with time period, so multiply 4 by 8.", why="v = 2πr ÷ T: T is on the bottom, so a longer time period makes v smaller.", sup="32 times X's")],
        "v = 2πr ÷ T. Radius × 4 makes v 4 times bigger; time period × 8 makes it 8 times smaller.\nOverall 4 ÷ 8 = ½: satellites further out move more slowly.",
        ["orbital speed", "orbital radius", "time period"], not_with=["S63-13"])

v = []
for n in (16, 15, 12, 10, 8, 6):
    T = 86400 / n
    r = _sf3((_GM["Earth"] * T * T / (4 * PI * PI)) ** (1 / 3))
    v.append({"n": n, "rs": _sf(r) + " m", "rn": _sf(r), "R": r, "T": T, "Ts": _n(int(T)), "ans3": _n(_sf3(2 * PI * r / T)), "answer": _r4(2 * PI * r / T)})
numeric("S63-32", "P8.6", 3, "A satellite completes exactly {n} orbits of the Earth every day (24 hours). Its orbital radius is {rs}. Calculate its orbital speed. Give your answer to 3 significant figures.", "m/s", v,
        "First find the time period for each orbit.\nT = 86 400 ÷ {n}\nT = {Ts} s\nv = 2πr ÷ T\nv = 2π × {rn} ÷ {Ts}\nv = {ans3} m/s",
        ["orbital speed", "time period", "orbital radius"],
        wrong_from=["2*3.141592653589793*R/(24/n)", "2*3.141592653589793*R/(1440/n)", "2*3.141592653589793*R/86400", "2*3.141592653589793*R/n",
                    "3.141592653589793*R*n/86400", "R*n/86400", "2*3.141592653589793*R*86400/n"])
_prune("S63-32")
