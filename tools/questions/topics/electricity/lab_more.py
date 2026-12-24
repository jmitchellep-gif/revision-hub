# New question families for the simulation tests (24 Dec): a retake of a star's lab test should be mostly fresh.
# Only kinds the labs can use: mcq, multi, numeric, columns (columns: 2 or 3 short answers each). Each is its own family.
# Exec'd by build_topic.py with the qlib helpers. Rules: data/questions/README.md.


def _g(x):
    return "%g" % x


# ---------------- S15 Resistance and V = IR ----------------
mcq("S15-30", "P2.13", 1, "Which of these is the same as 1 ohm (1 Ω)?",
    [o("1 volt per ampere", True),
     o("1 ampere per volt", why="That is upside down. A 1 Ω resistor has 1 V across it for each 1 A through it.", cause="knowledge"),
     o("1 joule per coulomb", why="That is 1 volt: the energy transferred by each coulomb.", cause="knowledge"),
     o("1 coulomb per second", why="That is 1 ampere: the charge passing each second.", cause="knowledge")],
    "V = I × R. A 1 Ω resistor has 1 V across it for each 1 A through it, so 1 Ω is 1 volt per ampere.",
    ["resistance", "ohm"], not_with=["S15-13"])

v = []
for dV, dI in [("3.0", "0.25"), ("2.0", "0.40"), ("1.5", "0.050"), ("4.0", "0.20"), ("6.0", "0.12"), ("2.4", "0.20")]:
    R = float(dV) / float(dI)
    v.append({"dV": dV, "dI": dI, "dVn": float(dV), "dIn": float(dI), "ans": _g(round(R, 6)), "answer": round(R, 6)})
numeric("S15-31", "P2.13", 3, "The voltage across a resistor goes up by {dV} V. The current through it goes up by {dI} A. Its resistance stays the same. What is its resistance?", "Ω", v,
        "V = I × R\n{dV} = {dI} × R\nR = {dV} ÷ {dI}\nR = {ans} Ω\nThe rises fit V = I × R because R stays the same.",
        ["resistance", "voltage", "current"], wrong_from=["dVn*dIn", "dIn/dVn", "dVn-dIn"])

mcq("S15-32", "P2.13", 3, "Resistor X has twice the resistance of resistor Y. The current in X is half the current in Y. How does the voltage across X compare with Y?",
    [o("The same as Y's", True),
     o("Twice Y's", why="That would be true with the same current. X's current is only half, so V = I × R is the same.", cause="application"),
     o("Half Y's", why="That would be true with the same resistance. X's resistance is twice Y's, which makes up for the smaller current.", cause="application"),
     o("Four times Y's", why="Twice the resistance raises V, but half the current lowers it. Multiply the factors: 2 × ½ = 1.", cause="application")],
    "V = I × R. For X, the resistance is 2 times bigger and the current is ½ as big, so V changes by 2 × ½ = 1: the voltage is the same.",
    ["voltage", "current", "resistance"])

# ---------------- S19 Parallel circuits and junctions ----------------
cols("S19-30", "P2.17", 3, "Four wires meet at a junction. 0.6 A and 0.4 A flow in along two. 0.3 A flows out along the third. What is the current in the fourth?",
     [("Size", [o("0.7 A", True),
                o("1.3 A", why="That adds every current. The currents in (0.6 + 0.4 = 1.0 A) equal the currents out, so the fourth carries 1.0 − 0.3.", cause="application"),
                o("0.1 A", why="That takes 0.3 A from only one current in (0.4 − 0.3). Add both currents in first: 0.6 + 0.4 = 1.0 A. Then 1.0 − 0.3 = 0.7 A.", cause="application")]),
      ("Direction", [o("Out of the junction", True),
                     o("Into the junction", why="1.0 A flows in but only 0.3 A flows out so far. The other 0.7 A must flow out along the fourth wire.", cause="application")])],
     "No charge is lost or gained at a junction, so the total current in equals the total current out. In: 0.6 + 0.4 = 1.0 A. Out so far: 0.3 A, so 0.7 A flows out along the fourth wire.",
     ["junction", "current", "charge"])

v = []
for V, I, R1 in [(12, 1.5, 12), (6, 0.9, 10), (9, 0.75, 18), (12, 2.0, 24), (6, 1.5, 6), (4.5, 0.75, 9)]:
    I1 = V / R1
    I2 = round(I - I1, 6)
    R2 = round(V / I2, 6)
    v.append({"V": _g(V), "I": _g(I), "R1": _g(R1), "Vn": V, "In": I, "R1n": R1, "I1": _g(round(I1, 6)), "I2": _g(I2), "R2": _g(R2), "answer": R2})
numeric("S19-31", "P2.18", 3, "A {V} V battery supplies a current of {I} A to two resistors in parallel. One resistor is {R1} Ω. What is the resistance of the other?", "Ω", v,
        "V = I × R\nEach branch has the full {V} V across it.\n{V} = I × {R1}\nI = {V} ÷ {R1}\nI = {I1} A\nOther branch = {I} − {I1}\nOther branch = {I2} A\n{V} = {I2} × R\nR = {V} ÷ {I2}\nR = {R2} Ω",
        ["parallel", "voltage", "junction", "resistance"],
        wrong_from=["Vn/In", "Vn/(In+Vn/R1n)", "Vn/In-R1n", "R1n*In", "Vn/(Vn/R1n)"])

# ---------------- S13 Current and charge (24 Dec) ----------------
mcq("S13-33", "P2.15", 2, "The same charge flows through lamp X in 10 s and through lamp Y in 20 s. How does the current in X compare with Y?",
    [o("Twice the current in Y", True),
     o("Half the current in Y", why="X takes less time for the same charge, so more charge passes each second: twice as much.", cause="application"),
     o("The same as in Y", why="Q = I × t. With the same charge in half the time, X has twice the current.", cause="application"),
     o("Four times the current in Y", why="Q = I × t, so for the same charge, half the time means only twice the current.", cause="application")],
    "Q = I × t. The charge is the same and X takes half the time, so the current in X must be twice the current in Y.",
    ["current", "charge", "time"], not_with=["S13-05", "S13-12", "S13-83"])

mcq("S13-34", "P2.15", 2, "60 C flows through a lamp in 2 minutes. A student says the current is 30 A. What went wrong?",
    [o("She used minutes, not seconds", True),
     o("She multiplied instead of dividing", why="60 ÷ 2 gives 30, so she did divide. The time must be in seconds: 2 minutes is 120 s.", cause="technique"),
     o("She should have multiplied 60 by 2", why="Q = I × t, so the current is the charge ÷ the time. Her mistake is the time: 2 minutes is 120 s.", cause="application"),
     o("Nothing: 30 A is right", why="2 minutes is 120 s, so the current is 60 ÷ 120, which is 0.5 A.", cause="technique")],
    "Q = I × t, with t in seconds.\nt = 2 × 60\nt = 120 s\n60 = I × 120\nI = 60 ÷ 120\nI = 0.5 A",
    ["current", "charge", "seconds"], not_with=["S13-07", "S13-10", "S13-61"])

v = []
for I1, t1, I2, t2 in [(3, 20, 1, 40), (2, 30, 4, 15), (0.5, 60, 1.5, 20), (5, 10, 2, 35), (1.2, 50, 0.4, 80), (6, 15, 3, 20)]:
    Q1, Q2 = I1 * t1, I2 * t2
    v.append({"I1": _g(I1), "t1": t1, "I2": _g(I2), "t2": t2, "Q1": _g(round(Q1, 6)), "Q2": _g(round(Q2, 6)), "ans": _g(round(Q1 + Q2, 6)),
              "I1n": I1, "I2n": I2, "answer": round(Q1 + Q2, 6)})
numeric("S13-35", "P2.15", 3, "A current of {I1} A flows through a heater for {t1} s. Then a current of {I2} A flows for {t2} s. How much charge flows in total?", "C", v,
        "Q = I × t\nFirst: Q = {I1} × {t1}\nFirst: Q = {Q1} C\nThen: Q = {I2} × {t2}\nThen: Q = {Q2} C\nTotal = {Q1} + {Q2}\nTotal = {ans} C",
        ["charge", "current", "time"], wrong_from=["(I1n+I2n)*(t1+t2)", "I1n*t1", "I2n*t2", "(I1n+I2n)/2*(t1+t2)"], not_with=["S13-06", "S13-09"])
