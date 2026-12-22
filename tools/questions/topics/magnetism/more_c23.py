# Added 23 Dec after ChatGPT's coverage check.
_PAT = ["Lines run straight across the gap", "Lines curve away, leaving a point with no field", "Lines go into both poles from the gap"]
cols("S46-51", "P6.6", 2, "A student uses a plotting compass to map the field in a short gap between two bar magnets, first with like poles facing, then with unlike poles facing. Choose one answer in each column.",
     [("North pole facing north pole", [o(_PAT[0], why="Lines run from north to south. With two north poles facing, they push away from each other and curve aside."),
                                        o(_PAT[1], True),
                                        o(_PAT[2], why="Field lines leave a north pole. With two north poles facing, the lines leave both and curve away from each other.")]),
      ("North pole facing south pole", [o(_PAT[0], True),
                                        o(_PAT[1], why="That pattern is for like poles. Unlike poles attract, and the lines run straight across from north to south."),
                                        o(_PAT[2], why="Field lines leave the north pole and go into the south pole, running straight across the gap.")])],
     "Field lines run from north to south. Between unlike poles they run straight across the gap. Between two north poles they curve away from each other, leaving a point midway with no field.",
     ["magnetic field", "field lines", "neutral point"])
