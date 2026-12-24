# New question families for the simulation tests (24 Dec): a retake of a star's lab test should be mostly fresh.
# Only kinds the labs can use: mcq, multi, numeric, columns (columns: 2 or 3 short answers each). Each is its own family.
# Exec'd by build_topic.py with the qlib helpers. Rules: data/questions/README.md.


PI = 3.141592653589793


def _sf(x):
    """Standard form as students write it, 3 s.f.: 6.80 × 10⁶."""
    sup = str.maketrans("-0123456789", "⁻⁰¹²³⁴⁵⁶⁷⁸⁹")
    m, e = ("%.2e" % x).split("e")
    return "%s × 10%s" % (m, str(int(e)).translate(sup))


def _n(x):
    """Plain number with a space every three digits from 10 000 up."""
    s = "%g" % x if isinstance(x, float) else str(x)
    i, _, d = s.partition(".")
    if len(i) >= 5:
        i = "{:,}".format(int(i)).replace(",", " ")
    return i + ("." + d if d else "")


# ---------------- S63 Orbital speed ----------------
mcq("S63-34", "P8.6", 2, "Satellites P and Q have the same orbital speed. P's orbital radius is larger. Which has the longer time period?",
    [o("Satellite P", True),
     o("Satellite Q", why="Q has a smaller orbit, so it has less distance to cover at the same speed. It takes less time.", cause="application"),
     o("Their time periods are the same", why="Same speed, but P has further to go round, so P takes longer.", cause="application"),
     o("You need their masses to tell", why="v = 2 × π × r ÷ T has no mass in it. The larger r gives the longer T.", cause="knowledge")],
    "In one orbit a satellite travels 2 × π × r. At the same speed, the bigger orbit takes longer to go round, so P has the longer time period.",
    ["orbital speed", "orbital radius", "time period"])

mcq("S63-35", "P8.6", 2, "A student puts r in km and T in s into v = 2πr ÷ T. What unit is her answer in?",
    [o("km/s", True),
     o("m/s", why="The radius was in km, so the distance round is in km. Her speed is in km per second.", cause="technique"),
     o("km/h", why="The time was in seconds, not hours, so her speed is in km per second.", cause="technique"),
     o("km", why="A distance divided by a time gives a speed, so the unit is a distance per time.", cause="knowledge")],
    "The unit of the answer comes from the units put in: a distance in km divided by a time in s gives km/s. For m/s, put r in m.",
    ["orbital speed", "unit"], not_with=["S63-26", "S63-62"])

mcq("S63-37", "P8.6", 2, "Four moons orbit different planets. Which moon travels the furthest in one orbit?",
    [o("r = 5.0 × 10⁸ m, T = 12 days", True),
     o("r = 3.0 × 10⁸ m, T = 40 days", why="A longer time period doesn't mean a longer path. The distance in one orbit is 2 × π × r.", cause="application"),
     o("r = 1.0 × 10⁸ m, T = 1 day", why="This moon is the fastest, but its orbit is the smallest. The distance in one orbit is 2 × π × r.", cause="application"),
     o("r = 2.0 × 10⁸ m, T = 20 days", why="Its orbit is smaller than the one with r = 5.0 × 10⁸ m, so its path round is shorter.", cause="application")],
    "In one orbit a moon goes once round a circle, a distance of 2 × π × r. Only the radius matters: the largest r gives the longest path, whatever the time period.",
    ["orbital radius", "orbit", "time period"], not_with=["S63-04"])
