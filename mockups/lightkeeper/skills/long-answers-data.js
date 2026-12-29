/* Made by tools/topic/make-long-answers.py from data/exam/long-answers/source. Don't edit by hand. */
window.COSMOS_LONG = [
 {
  "id": "IG-PH-2P-2311-Q4b",
  "idea": "Transformers",
  "paper": "November 2023, Paper 2P, Question 4(b)",
  "star": [
   "S79"
  ],
  "topic": 6,
  "only": "4PH1",
  "figs": [
   [
    "IG-PH-2P-2311/Q4-fig1",
    "An iron core with a primary coil, labelled 16 W a.c. input, and a secondary coil with two output terminals."
   ]
  ],
  "q": [
   "The diagram shows a step-down transformer.",
   "@fig",
   "",
   "**Explain how a transformer works.**",
   "",
   "In your answer, include reasons for using",
   "",
   "- two coils",
   "- the iron core",
   "- an a.c. power supply"
  ],
  "rule": "Any six from these nine.",
  "after": [],
  "of": 6,
  "caps": [],
  "heads": {},
  "points": {
   "1": "it steps up or steps down the **voltage** (allow increases, decreases or changes)",
   "2": "current in (primary) coil **produces** magnetic field",
   "3": "current is changing/alternating",
   "4": "causing a (changing) magnetic field **in the core**",
   "5": "the core strengthens the magnetic field (allow concentrates)",
   "6": "iron is a soft magnetic material: it can gain and lose its magnetism easily",
   "7": "field lines interact with (secondary) coil, or the core links the two coils with a magnetic field",
   "8": "which **induces** a voltage in the secondary coil (condone induces a current)",
   "9": "transformer won't work with (steady) d.c. (ignore \"works with a.c.\", because it repeats the question)"
  },
  "walk": {
   "1": {
    "no": "A step-down transformer makes the current smaller.",
    "yes": "A step-down transformer makes the voltage smaller.",
    "why": "When the voltage is stepped down, the current gets bigger."
   },
   "4": {
    "one": "The alternating current in the primary coil produces a changing magnetic field in the core.",
    "for": "2, 3 and 4"
   },
   "6": {
    "no": "Iron is used because it makes the field stronger.",
    "yes": "Iron is used because it gains and loses its magnetism easily.",
    "why": "The first one is true, but it scores point 5, not this one."
   },
   "7": {
    "report": "The main mistake was saying that current travels through the iron core to the secondary coil. The coils aren't connected. Only the magnetic field goes through the core."
   },
   "8": {
    "no": "The voltage passes to the secondary coil.",
    "yes": "The changing field induces a voltage in the secondary coil.",
    "why": "Voltage can't travel from coil to coil. The changing field makes a new one."
   },
   "9": {
    "no": "A transformer works with a.c.",
    "yes": "A transformer doesn't work with d.c.",
    "why": "With a steady d.c. the field doesn't change, so no voltage is induced."
   }
  },
  "er": "The main wrong idea was that current from the primary coil travels through the iron core into the secondary coil.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 4,
    "penalty": 0,
    "teaches": "The right ideas without the bold words. Any two of the three small changes would have made it 6.",
    "text": [
     "- {x1:A step-down transformer makes the electricity smaller.}",
     "- The {3:a.c. in the primary coil keeps changing direction}.",
     "- {2:This produces a magnetic field} {x4:around the primary coil}, which keeps changing too.",
     "- The iron core is there to {5:make the magnetic field stronger}.",
     "- {7:The magnetic field lines cut through the secondary coil.}",
     "- {x8:This gives the secondary coil a voltage.}"
    ],
    "why": [
     [
      [
       1
      ],
      "\"Electricity\" is too vague. Change it to \"makes the **voltage** smaller\"."
     ],
     [
      [
       4
      ],
      "The field has to be in the core. Add \"and **in the core**\"."
     ],
     [
      [
       6
      ],
      "It never says why iron is chosen."
     ],
     [
      [
       8
      ],
      "It has to be induced. Change it to \"This **induces** a voltage in the secondary coil\"."
     ],
     [
      [
       9
      ],
      "It never says what would happen with d.c."
     ]
    ]
   },
   {
    "letter": "D",
    "mark": 6,
    "penalty": 0,
    "teaches": "A short paragraph can get full marks. It makes seven points, and six is the most it can score.",
    "text": [
     "The {3:alternating current} in the primary coil {2:produces a magnetic field} that is always changing. {7:The iron core links the two coils}, so there is {4:a changing magnetic field in the core}. Iron is used because {6:it can gain and lose its magnetism easily}. The changing field goes through the secondary coil and {8:induces a voltage in it}. {9:With d.c.} the field would stay the same, so {9:the transformer wouldn't work}."
    ],
    "why": [
     [
      [
       1
      ],
      "It never says that a transformer changes the voltage. It didn't need the mark."
     ],
     [
      [
       5
      ],
      "It never says that the core makes the field stronger. It didn't need this one either."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "A long answer isn't a good answer. The first two sentences earn nothing.",
    "text": [
     "Transformers are really important because they are used all over the country in the National Grid, and without them we couldn't get electricity to our homes. A transformer has two coils, which are called the primary coil and the secondary coil, and they are both wrapped around an iron core. The current goes into the primary coil and then {x7:it travels through the iron core to the secondary coil}. Iron is used because {x6:it is a good conductor}, so the electricity can get across easily. The coils have different numbers of turns, so {1:the voltage that comes out is different from the voltage that goes in}. It has to be an a.c. power supply because {9:a transformer doesn't work with d.c.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It never says the current produces a magnetic field."
     ],
     [
      [
       3
      ],
      "It never says the current changes or alternates."
     ],
     [
      [
       4,
       5
      ],
      "There is no magnetic field anywhere in this answer."
     ],
     [
      [
       6
      ],
      "Iron is used because it gains and loses its magnetism easily, not because it conducts."
     ],
     [
      [
       7
      ],
      "Only the magnetic field goes through the core. No current passes across."
     ],
     [
      [
       8
      ],
      "It never says how the secondary coil gets its voltage."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 1,
    "penalty": 0,
    "teaches": "Bullet points still need enough in them. These are labels.",
    "text": [
     "- Two coils: primary and secondary.",
     "- Iron core: {x6:it is magnetic}.",
     "- A.c. supply: {x9:a transformer works with a.c.}",
     "- {x2:There is a magnetic field.}",
     "- It {1:steps the voltage up or down}."
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't say where the field comes from. \"The current in the primary coil **produces** a magnetic field\" would score."
     ],
     [
      [
       3
      ],
      "It never says the current changes or alternates."
     ],
     [
      [
       4,
       5
      ],
      "It doesn't say the field is in the core, or that the core makes it stronger."
     ],
     [
      [
       6
      ],
      "\"Magnetic\" isn't enough. \"It gains and loses its magnetism easily\" would score."
     ],
     [
      [
       7,
       8
      ],
      "Nothing about what happens at the secondary coil."
     ],
     [
      [
       9
      ],
      "\"Works with a.c.\" repeats the question. \"It doesn't work with d.c.\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "A transformer changes the size of an alternating voltage. A step-down transformer decreases it.",
    [
     1
    ]
   ],
   [
    "The current in the primary coil is alternating, so it keeps changing direction.",
    [
     3
    ]
   ],
   [
    "This current produces a magnetic field that keeps changing too.",
    [
     2
    ]
   ],
   [
    "The iron core becomes magnetised, so there is a changing magnetic field in the core.",
    [
     4
    ]
   ],
   [
    "The core makes the magnetic field stronger.",
    [
     5
    ]
   ],
   [
    "Iron is used because it gains and loses its magnetism easily, so its magnetic field can keep changing as the current changes.",
    [
     6
    ]
   ],
   [
    "The core carries the changing field through the secondary coil. No current passes from one coil to the other.",
    [
     7
    ]
   ],
   [
    "The changing field induces a voltage across the secondary coil.",
    [
     8
    ]
   ],
   [
    "With a steady d.c. supply the field wouldn't change, so no voltage would be induced and the transformer wouldn't work.",
    [
     9
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2101-Q6",
  "idea": "Planning an investigation: bouncing balls",
  "paper": "January 2021, Paper 1P, Question 6",
  "star": [],
  "topic": 1,
  "only": "",
  "figs": [],
  "q": [
   "When a rubber ball is dropped it hits the floor and bounces.",
   "",
   "Design an investigation to determine how the temperature of the rubber ball affects the maximum height the ball reaches after it bounces.",
   "",
   "In your answer, refer to",
   "",
   "- how to change the temperature of the ball",
   "- the variables that need to be controlled",
   "- how to obtain high-quality data",
   "",
   "You may draw a labelled diagram to support your answer."
  ],
  "rule": "Two marks at most from each part.",
  "after": [],
  "of": 6,
  "caps": [
   [
    [
     1,
     2
    ],
    2
   ],
   [
    [
     3,
     4,
     5
    ],
    2
   ],
   [
    [
     6,
     7,
     8
    ],
    2
   ]
  ],
  "heads": {
   "1": "Changing the temperature (max. 2)",
   "3": "Control variables (max. 2). Ignore \"same ball\".",
   "6": "High-quality data (max. 2)"
  },
  "points": {
   "1": "suitable method of heating (or cooling) the ball, e.g. water bath, oven, freezer",
   "2": "thermometer used to measure temperature (allow temperature sensor and data logger)",
   "3": "height ball is dropped from",
   "4": "bouncing surface",
   "5": "ball dropped from rest each time (allow idea of no force being used to drop the ball)",
   "6": "suitable method to give good accuracy of bounce height measurement, e.g. viewing at eye level, or recording with a camera and viewing in slow motion",
   "7": "at least five different temperatures tested (can be inferred from the method)",
   "8": "repeats and average"
  },
  "walk": {
   "1": {
    "report": "Some students heated the ball with a Bunsen burner, or by throwing it down. Neither is a suitable method."
   },
   "4": {
    "no": "Drop the ball onto a hard floor.",
    "yes": "Drop the ball onto the same hard floor each time.",
    "why": "It has to be clear that the surface never changes."
   },
   "6": {
    "no": "Measure the height of the bounce with a metre rule.",
    "yes": "Film the bounce in front of a metre rule and play it back in slow motion.",
    "why": "The ball is at the top for only a moment, so a rule on its own isn’t accurate enough."
   },
   "7": {
    "no": "Test the ball when it is hot, warm and cold.",
    "yes": "Test the ball at 10 °C, 20 °C, 30 °C, 40 °C and 50 °C.",
    "why": "Listing five temperatures is enough. You don’t have to write “at least five”."
   }
  },
  "er": "Many students described energy changes and didn't realise they had to design an investigation.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 2,
    "penalty": 0,
    "teaches": "Bullets still need the detail. Most of these are the right idea with the \"how\" left out.",
    "text": [
     "- {x1:Heat the ball up.}",
     "- Drop it from {3:1 metre every time}.",
     "- {4:Use the same floor every time.}",
     "- {x6:Measure how high it bounces.}",
     "- {x8:Repeat it.}",
     "- {x7:Do it at different temperatures.}"
    ],
    "why": [
     [
      [
       1
      ],
      "It has to say how. \"Heat the ball **in a water bath**\" would score."
     ],
     [
      [
       2
      ],
      "It never measures the temperature. \"Use a **thermometer**\" would score."
     ],
     [
      [
       5
      ],
      "It doesn't say the ball is let go without a push. That part is already full anyway."
     ],
     [
      [
       6
      ],
      "It needs a way to measure the height accurately. Add \"**by filming it and playing it back in slow motion**\"."
     ],
     [
      [
       7
      ],
      "It has to be at least five. \"Do it at **five** different temperatures\" would score."
     ],
     [
      [
       8
      ],
      "Repeats need an average. Change it to \"Repeat it **and find the mean**\"."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 6,
    "penalty": 0,
    "teaches": "One clear method can cover all three parts. It makes three good points about the data, but that part stops at two marks.",
    "text": [
     "{1:Put the ball in a water bath} at 10 °C for ten minutes, so that all of the rubber reaches that temperature. {2:Check the temperature of the water with a thermometer.} Take the ball out and straight away {3:drop it from a height of 1.0 m} {4:onto the same hard floor each time}. Film the bounce next to a metre rule and {6:play the video back in slow motion} to read the maximum height. {8:Do this three times and find the mean height.} {7:Then repeat everything with the water bath at 20 °C, 30 °C, 40 °C and 50 °C.}"
    ],
    "why": [
     [
      [
       5
      ],
      "It doesn't say the ball is let go without a push. It didn't need this one, because the control variables part is already full."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 3,
    "penalty": 0,
    "teaches": "Explaining the result isn't the same as planning the investigation. The first half earns nothing.",
    "text": [
     "When a rubber ball is warmer, its molecules have more kinetic energy, so they move around faster. When the ball hits the floor it gets squashed, and energy is transferred to its elastic store and then back to its kinetic store. A cold ball transfers more of its energy to its thermal store when it is squashed, so there is less left for the bounce. A warm ball transfers less, so I think that it will reach a greater height. To test this I would {1:put the ball in a freezer}, and later on I would warm it up in an oven. I would {2:check its temperature with a thermometer}. I would {3:drop it from the same height both times}. {x4:I would use the same ball so that it is a fair test.} {x6:Then I would look at how high it bounces} to see if my idea is right."
    ],
    "why": [
     [
      [
       4
      ],
      "\"The same ball\" is ignored. \"Drop it on **the same surface**\" would score."
     ],
     [
      [
       5
      ],
      "It doesn't say the ball is let go without a push."
     ],
     [
      [
       6
      ],
      "Looking isn't accurate. \"**Film it** next to a ruler and play it back in slow motion\" would score."
     ],
     [
      [
       7
      ],
      "There are only two temperatures, and it needs at least five."
     ],
     [
      [
       8
      ],
      "There are no repeats and no average."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Put the ball in a water bath for ten minutes, so that all of it reaches the same temperature.",
    [
     1
    ]
   ],
   [
    "Measure the temperature of the water with a thermometer.",
    [
     2
    ]
   ],
   [
    "Drop the ball from the same height each time, such as 1.0 m.",
    [
     3
    ]
   ],
   [
    "Drop it onto the same hard surface each time.",
    [
     4
    ]
   ],
   [
    "Let go of the ball without pushing it, so that it always starts from rest.",
    [
     5
    ]
   ],
   [
    "Film the bounce next to a metre rule, and play it back in slow motion to read the maximum height.",
    [
     6
    ]
   ],
   [
    "Do this three times at each temperature and calculate the mean height.",
    [
     8
    ]
   ],
   [
    "Repeat the method at five or more temperatures, such as 10 °C, 20 °C, 30 °C, 40 °C and 50 °C.",
    [
     7
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2206-Q11a",
  "idea": "Planning an investigation: how far a ball travels",
  "paper": "June 2022, Paper 1P, Question 11(a)",
  "star": [],
  "topic": 1,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2206/Q11-fig1",
    "A launcher on a table fires a steel ball along a curved path to the floor. The height is from the floor to the top of the table, and the range is the distance along the floor."
   ]
  ],
  "q": [
   "A steel ball is fired from a launcher on an adjustable table.",
   "",
   "A student investigates how the range of the steel ball varies with the height of the table.",
   "",
   "@fig",
   "",
   "Describe a method for the student's investigation.",
   "",
   "Your answer should include details of",
   "",
   "- the variables in the investigation",
   "- how the investigation will be valid (a fair test)",
   "- how the range will be measured accurately"
  ],
  "rule": "Two marks at most from 1 to 3, two at most from 4 to 6, then one each for 7 and 8.",
  "after": [],
  "of": 6,
  "caps": [
   [
    [
     1,
     2,
     3
    ],
    2
   ],
   [
    [
     4,
     5,
     6
    ],
    2
   ],
   [
    [
     7,
     8
    ],
    2
   ]
  ],
  "heads": {
   "1": "Any two from",
   "4": "With any two from",
   "7": "And"
  },
  "points": {
   "1": "height is the ++independent variable++",
   "2": "at least five different heights tested",
   "3": "range is the ++dependent variable++",
   "4": "one control variable named, e.g. launch speed or launch force, angle of launch, same ball",
   "5": "second control variable named",
   "6": "idea of repeating the process at each height to find the mean (allow repeating to identify anomalies)",
   "7": "ruler used to measure height / range (allow tape measure, condone metre stick)",
   "8": "suitable method to see where the ball lands, e.g. record a video, cover the ball in paint, material on the floor to show the landing point"
  },
  "walk": {
   "1": {
    "one": "The independent variable is the height of the table, which I would set to 0.2 m, 0.4 m, 0.6 m, 0.8 m and 1.0 m.",
    "for": "1 and 2"
   },
   "4": {
    "report": "Many students wrote that they would use the same launcher. That didn’t score."
   },
   "5": {
    "no": "Keep the launch speed the same, and keep everything else the same too.",
    "yes": "Keep the launch speed the same, and keep the launch angle the same too.",
    "why": "“Everything else” doesn’t name a variable, so the first answer scores only one of the two marks."
   },
   "6": {
    "no": "Fire the ball three times at each height.",
    "yes": "Fire the ball three times at each height and calculate the mean range.",
    "why": "Repeating isn’t enough on its own. Say that it is to find a mean, or to spot anomalies."
   },
   "8": {
    "no": "Measure the distance to where the ball lands.",
    "yes": "Put carbon paper on the floor, so that the ball leaves a mark where it lands.",
    "why": "The ball lands too quickly to see the exact place, so you have to say how you would find it."
   }
  },
  "er": "Many said \"the same launcher\", which wasn't credited. Fewer said how they would see where the ball lands.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 5,
    "penalty": 0,
    "teaches": "A control variable has to be a quantity or a property. \"The same launcher\" isn't one.",
    "text": [
     "{1:The height of the table is the independent variable} and {3:the range is the dependent variable}. {x4:I would use the same launcher every time so that it is a fair test.} Set the table to a height of 0.20 m and fire the ball. {8:Put a tray of sand on the floor so that the ball leaves a mark where it lands.} {7:Measure the distance to the mark with a tape measure.} {6:Do this three times at each height and work out the mean range.} Then raise the table and do it all again."
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't say how many heights. That part is already full anyway."
     ],
     [
      [
       4,
       5
      ],
      "The same launcher could fire at different speeds. Change it to \"the same **launch speed**\"."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 3,
    "penalty": 0,
    "teaches": "Saying \"accurately\" or \"carefully\" doesn't tell anyone what to do.",
    "text": [
     "- {1:Change the height of the table. This is the independent variable.}",
     "- {3:Measure the range each time. This is the dependent variable.}",
     "- Fire the ball {4:at the same angle every time}.",
     "- {x5:Keep everything else the same so that the investigation is valid.}",
     "- {x7:Make sure that you measure the range accurately.}",
     "- {x8:Look carefully at where the ball lands.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't say how many heights. That part is already full anyway."
     ],
     [
      [
       5
      ],
      "\"Everything else\" doesn't name anything. \"Keep **the launch speed** the same\" would score."
     ],
     [
      [
       6
      ],
      "There are no repeats and no mean."
     ],
     [
      [
       7
      ],
      "It has to say what with. \"Measure the range **with a tape measure**\" would score."
     ],
     [
      [
       8
      ],
      "The ball moves too fast to see exactly. \"**Film it and play it back in slow motion**\" would score."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 4,
    "penalty": 0,
    "teaches": "A longer list doesn't earn more. The control variables stop at two marks, so three of these five earn nothing.",
    "text": [
     "- {1:The height of the table is the independent variable.}",
     "- {3:The range of the ball is the dependent variable.}",
     "- {4:Keep the launch speed the same.}",
     "- {5:Keep the angle of the launcher the same.}",
     "- Use the same steel ball each time.",
     "- Fire the ball in the same room each time so there isn't any wind.",
     "- Keep the floor the same as well.",
     "- All of these must be controlled so that the investigation is valid.",
     "- {x7:Then change the height and find the range each time.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't say how many heights. That part is already full anyway."
     ],
     [
      [
       6
      ],
      "There are no repeats, but this part is already full too."
     ],
     [
      [
       7
      ],
      "It has to say what you measure with. Add \"**using a tape measure**\"."
     ],
     [
      [
       8
      ],
      "It never says how you would know where the ball landed. \"**Put a tray of sand on the floor so the ball leaves a mark**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "The height of the table is the independent variable.",
    [
     1
    ]
   ],
   [
    "The range is the dependent variable.",
    [
     3
    ]
   ],
   [
    "Test at least five heights, such as 0.20 m, 0.40 m, 0.60 m, 0.80 m and 1.00 m.",
    [
     2
    ]
   ],
   [
    "Keep the launch speed the same each time.",
    [
     4
    ]
   ],
   [
    "Keep the launch angle and the ball the same as well.",
    [
     5
    ]
   ],
   [
    "Put a tray of sand on the floor so that the ball leaves a mark where it lands.",
    [
     8
    ]
   ],
   [
    "Measure the range with a tape measure, from the point directly below the launcher to the mark.",
    [
     7
    ]
   ],
   [
    "Fire the ball three times at each height and calculate the mean range.",
    [
     6
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2001-R-Q5b",
  "idea": "Resultant forces in free fall",
  "paper": "January 2020, Paper 1PR, Question 5(b)",
  "star": [
   "S10"
  ],
  "topic": 1,
  "only": "",
  "figs": [],
  "q": [
   "A table tennis ball is a very light plastic ball filled with air. A student drops the ball from a height of 13 m.",
   "",
   "In part (a), the student works out that the ball would reach the ground at about 16 m/s if there was no air resistance.",
   "",
   "The student suggests that the ball will reach the ground with a speed that is less than 16 m/s because of air resistance.",
   "",
   "Use ideas about forces to justify the student's suggestion."
  ],
  "rule": "Any five from these seven.",
  "after": [],
  "of": 5,
  "caps": [],
  "heads": {},
  "points": {
   "1": "ball has weight (allow \"has gravitational force\", REJECT \"has gravity\")",
   "2": "ball accelerates (REJECT \"ball slows down\")",
   "3": "drag increases (while accelerating) (allow \"air resistance\" for \"drag\")",
   "4": "resultant force decreases",
   "5": "(so) acceleration decreases",
   "6": "drag = weight / resultant = 0 / forces balanced",
   "7": "terminal velocity / constant speed / acceleration = 0"
  },
  "walk": {
   "2": {
    "report": "A common mistake was to say that the ball slows down as it falls. It speeds up, but by less and less, until its speed is constant."
   },
   "3": {
    "no": "There is air resistance on the ball.",
    "yes": "The air resistance increases as the ball speeds up.",
    "why": "Say that it increases. That is why the resultant force and the acceleration change."
   },
   "4": {
    "one": "The drag increases, so the resultant force gets smaller and the acceleration gets smaller too.",
    "for": "3, 4 and 5"
   },
   "6": {
    "no": "The ball reaches terminal velocity.",
    "yes": "The drag becomes equal to the weight.",
    "why": "The first one is true, but it scores point 7, not this one."
   }
  },
  "er": "A common mistake was to say that the ball slows down as it falls.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 4,
    "penalty": 0,
    "teaches": "A weak opening word can lose the easiest mark. \"Gravity\" isn't a force that the ball has.",
    "text": [
     "- {x1:The ball has gravity.}",
     "- {2:It accelerates towards the ground.}",
     "- As it speeds up, {3:the air resistance on it increases}.",
     "- This means that {4:the resultant force on the ball gets smaller}.",
     "- So {5:the acceleration gets smaller too}.",
     "- It isn't speeding up as quickly, so it reaches the ground at less than 16 m/s."
    ],
    "why": [
     [
      [
       1
      ],
      "\"Has gravity\" is rejected. Change it to \"The ball has **weight**\"."
     ],
     [
      [
       6,
       7
      ],
      "It never says that the forces balance or that the ball reaches terminal velocity. Either one would have made it 5."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "The ball doesn't slow down. Its acceleration gets smaller, but it is still speeding up.",
    "text": [
     "When the ball is dropped, {1:its weight pulls it down}. At the start there is hardly any air resistance, because the ball isn't moving very fast yet. As it falls it hits more and more air, so {3:the air resistance gets bigger}. A table tennis ball is very light, so the air resistance has a big effect on it. {x2:This makes the ball slow down as it falls.} The air keeps on slowing it down more and more until it reaches the ground, so its speed has to be less than 16 m/s. If there was no air then nothing would slow it down and it would reach 16 m/s."
    ],
    "why": [
     [
      [
       2
      ],
      "\"Slows down\" is rejected. \"The ball **accelerates**, but by less and less\" would score."
     ],
     [
      [
       4
      ],
      "It never mentions the resultant force."
     ],
     [
      [
       5
      ],
      "It never says the acceleration decreases."
     ],
     [
      [
       6,
       7
      ],
      "It never says the forces balance or that the speed becomes constant."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 5,
    "penalty": 0,
    "teaches": "Three tight sentences can cover everything. It makes seven points, and five is the most it can score.",
    "text": [
     "{1:The ball's weight} makes {2:it accelerate downwards}. {3:As its speed increases, so does the drag}, so {4:the resultant force decreases} and {5:the acceleration decreases}. {6:If the drag becomes equal to the weight}, {7:the ball falls at a constant speed, its terminal velocity}, which is less than 16 m/s."
    ],
    "why": []
   }
  ],
  "perfect": [
   [
    "The ball has weight, which acts downwards.",
    [
     1
    ]
   ],
   [
    "At first the weight is much greater than the drag, so the ball accelerates downwards.",
    [
     2
    ]
   ],
   [
    "As the ball speeds up, the drag on it increases.",
    [
     3
    ]
   ],
   [
    "The drag acts upwards, so the resultant force decreases.",
    [
     4
    ]
   ],
   [
    "This means that the acceleration decreases. The ball is still speeding up, but by less each second.",
    [
     5
    ]
   ],
   [
    "The ball is very light, so the drag soon becomes equal to its weight and the resultant force is zero.",
    [
     6
    ]
   ],
   [
    "The ball then falls at a constant speed, called its terminal velocity, which is less than 16 m/s.",
    [
     7
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2011-R-Q11b",
  "idea": "Stopping distances",
  "paper": "November 2020, Paper 1PR, Question 11(b)",
  "star": [
   "S11"
  ],
  "topic": 1,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2011-R/Q11-fig1",
    "A graph of distance in m, from 0 to 80, against initial speed in m/s, from 0 to 35. Thinking distance is a solid straight line from the origin: 5 m at 10 m/s, 10 m at 20 m/s, 15 m at 30 m/s. Braking distance is a dashed curve that gets steeper: 7.5 m at 10 m/s, 15 m at 15 m/s, 26 m at 20 m/s, 58 m at 30 m/s."
   ]
  ],
  "q": [
   "The graph shows how the thinking distance and braking distance of a car vary with its initial speed.",
   "",
   "@fig",
   "",
   "",
   "Evaluate how the thinking distance and the braking distance vary for different values of initial speed.",
   "",
   "Refer to information from the graph in your answer."
  ],
  "rule": "Any five from these seven.",
  "after": [],
  "of": 5,
  "caps": [],
  "heads": {},
  "points": {
   "1": "thinking distance OR braking distance increases as (initial) speed increases",
   "2": "braking distance increases by a greater amount than thinking distance for the same increase in (initial) speed, e.g. gradient of braking distance graph is larger",
   "3": "thinking distance is (directly) proportional to (initial) speed",
   "4": "braking distance has a non-linear relationship with (initial) speed",
   "5": "idea that braking distance is proportional to (initial) speed squared, e.g. when initial speed doubles, the braking distance is four times greater",
   "6": "suitable use of data to justify thinking distance relationship, e.g. two values of initial speed, showing both increase by the same factor",
   "7": "suitable use of data to justify braking distance relationship, e.g. two values of initial speed, showing they do not increase by the same factor"
  },
  "walk": {
   "2": {
    "no": "The braking distance is bigger than the thinking distance.",
    "yes": "From 10 m/s to 20 m/s, the thinking distance goes up by 5 m but the braking distance goes up by 18.5 m.",
    "why": "This point is about how much each one goes up, not which one is bigger."
   },
   "3": {
    "no": "The thinking distance graph is a straight line.",
    "yes": "The thinking distance graph is a straight line through the origin, so it is directly proportional to the speed.",
    "why": "A straight line isn’t enough. It has to go through the origin as well."
   },
   "6": {
    "no": "At 20 m/s the thinking distance is 10 m.",
    "yes": "The thinking distance is 5 m at 10 m/s and 10 m at 20 m/s, so both of them double.",
    "why": "One reading can’t show a relationship. Use two, and say what they show."
   },
   "7": {
    "one": "When the speed doubles from 15 m/s to 30 m/s, the braking distance goes from 15 m to 58 m, which is about four times as far.",
    "for": "5 and 7"
   }
  },
  "er": "Nearly everyone got the first mark. Far fewer used data from the graph, although the question asks for it.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 3,
    "penalty": 0,
    "teaches": "Two distances means two halves. Thinking distance is perfect, but braking distance only gets a mention.",
    "text": [
     "{1:The thinking distance increases as the initial speed increases.} The line is straight and starts at the origin, so {3:the thinking distance is directly proportional to the initial speed}. For example, {6:at 10 m/s it is 5 m and at 20 m/s it is 10 m, so when the speed doubles, the thinking distance doubles}. This happens because the driver's reaction time stays the same, so the car travels further in that time if it is going faster. {x2:The braking distance goes up as well.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It has to compare them. \"The braking distance goes up **by more than the thinking distance**\" would score."
     ],
     [
      [
       4
      ],
      "It doesn't describe the shape. \"The braking distance graph is **a curve**, so it isn't proportional\" would score."
     ],
     [
      [
       5
      ],
      "Nothing about speed squared."
     ],
     [
      [
       7
      ],
      "There is no data for braking distance."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 5,
    "penalty": 0,
    "teaches": "Both distances, both shapes and data for each. That is everything the question asks for.",
    "text": [
     "- {1:Both distances increase as the initial speed increases.}",
     "- {3:The thinking distance is directly proportional to the initial speed}, because the graph is a straight line through the origin.",
     "- {6:It goes from 5 m at 10 m/s to 10 m at 20 m/s, so it doubles when the speed doubles.}",
     "- {4:The braking distance isn't proportional to the speed, because its graph is a curve.}",
     "- {7:It goes from 26 m at 20 m/s to 58 m at 30 m/s, so it more than doubles even though the speed doesn't double.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It never compares how much each one goes up. It didn't need this mark."
     ],
     [
      [
       5
      ],
      "It never says the braking distance depends on speed squared. It didn't need this one either."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 1,
    "penalty": 0,
    "teaches": "One true sentence and three that say nothing. No shape and no numbers.",
    "text": [
     "- {1:Both distances go up as the speed goes up.}",
     "- The solid line is the thinking distance and the dashed line is the braking distance.",
     "- {x6:You can see this clearly on the graph.}",
     "- This is why it is more dangerous to drive fast."
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't say that one goes up by more than the other."
     ],
     [
      [
       3
      ],
      "It doesn't say that thinking distance is proportional to speed."
     ],
     [
      [
       4,
       5
      ],
      "Nothing about the curve or speed squared."
     ],
     [
      [
       6,
       7
      ],
      "\"You can see this on the graph\" isn't data. \"**5 m at 10 m/s and 10 m at 20 m/s, so it doubles**\" would score point 6."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Both distances increase as the initial speed increases.",
    [
     1
    ]
   ],
   [
    "The thinking distance is directly proportional to the speed, because its graph is a straight line through the origin.",
    [
     3
    ]
   ],
   [
    "For example, it is 5 m at 10 m/s and 10 m at 20 m/s, so it doubles when the speed doubles.",
    [
     6
    ]
   ],
   [
    "The braking distance isn't proportional to the speed, because its graph is a curve.",
    [
     4
    ]
   ],
   [
    "It is 15 m at 15 m/s and 58 m at 30 m/s, so it is about four times as far when the speed doubles.",
    [
     7
    ]
   ],
   [
    "This suggests that the braking distance is proportional to the speed squared.",
    [
     5
    ]
   ],
   [
    "The braking distance goes up by more than the thinking distance for the same increase in speed.",
    [
     2
    ]
   ]
  ]
 }
];
