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
    "no": "A step-down transformer decreases the current.",
    "yes": "A step-down transformer decreases the voltage.",
    "why": "When the voltage decreases, the current increases."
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
      "\"Electricity\" is too vague. Change it to \"decreases the **voltage**\"."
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
   "1": {
    "no": "Gravity acts on the ball.",
    "yes": "The weight of the ball acts downwards.",
    "why": "Always call this force weight, never gravity. “Gravitational force” is accepted too, but weight is the best word to use."
   },
   "2": {
    "report": "A common mistake was to say that the ball slows down as it falls. Its speed increases while its acceleration decreases, until the speed is constant."
   },
   "3": {
    "no": "There is air resistance on the ball.",
    "yes": "The air resistance increases as the ball speeds up.",
    "why": "Say that it increases. That is why the resultant force and the acceleration decrease."
   },
   "4": {
    "one": "The downward weight is constant but the upward drag increases, so the downward resultant force decreases and the acceleration decreases.",
    "for": "3, 4 and 5",
    "why": "The scheme doesn’t say that the weight is constant, but it is worth saying. That is why an increase in drag has to decrease the resultant force."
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
     "- This means that {4:the resultant force on the ball decreases}.",
     "- So {5:the acceleration decreases too}.",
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
    "teaches": "The ball doesn't slow down. Its acceleration decreases, but its speed is still increasing.",
    "text": [
     "When the ball is dropped, {1:its weight pulls it down}. At the start there is hardly any air resistance, because the ball isn't moving very fast yet. As it falls it hits more and more air, so {3:the air resistance increases}. A table tennis ball is very light, so the air resistance has a big effect on it. {x2:This makes the ball slow down as it falls.} The air keeps on slowing it down more and more until it reaches the ground, so its speed has to be less than 16 m/s. If there was no air then nothing would slow it down and it would reach 16 m/s."
    ],
    "why": [
     [
      [
       2
      ],
      "\"Slows down\" is rejected. \"The ball **accelerates**, but its acceleration decreases\" would score."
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
    "The weight is constant and acts downwards. The drag acts upwards and increases, so the downward resultant force decreases.",
    [
     4
    ]
   ],
   [
    "This means that the acceleration decreases. The speed is still increasing, but by less each second.",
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
    "yes": "From 10 m/s to 20 m/s, the thinking distance increases by 5 m but the braking distance increases by 18.5 m.",
    "why": "This point is about how much each one increases, not which one is bigger."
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
     "{1:The thinking distance increases as the initial speed increases.} The line is straight and starts at the origin, so {3:the thinking distance is directly proportional to the initial speed}. For example, {6:at 10 m/s it is 5 m and at 20 m/s it is 10 m, so when the speed doubles, the thinking distance doubles}. This happens because the driver's reaction time stays the same, so the car travels further in that time if it is going faster. {x2:The braking distance increases as well.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It has to compare them. \"The braking distance increases **by more than the thinking distance**\" would score."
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
      "It never compares how much each one increases. It didn't need this mark."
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
     "- {1:Both distances increase as the speed increases.}",
     "- The solid line is the thinking distance and the dashed line is the braking distance.",
     "- {x6:You can see this clearly on the graph.}",
     "- This is why it is more dangerous to drive fast."
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't say that one increases by more than the other."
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
    "The braking distance increases by more than the thinking distance for the same increase in speed.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2311-Q10bii",
  "idea": "Current, voltage and resistance in parallel circuits",
  "paper": "November 2023, Paper 1P, Question 10(b)(ii)",
  "star": [
   "S19"
  ],
  "topic": 2,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2311/Q10-fig2",
    "A circuit diagram labelled Diagram 2. A 5.8 V battery is connected to a 13 kΩ resistor. In parallel with the resistor is a second branch with an open switch and a 200 Ω resistor."
   ]
  ],
  "q": [
   "The diagram shows a 200 Ω resistor connected in parallel with a 13 kΩ resistor.",
   "",
   "@fig",
   "",
   "The switch in the circuit is closed.",
   "",
   "Explain what happens to the current in the 13 kΩ resistor and the current in the battery."
  ],
  "rule": "One mark for each point.",
  "after": [],
  "of": 5,
  "caps": [],
  "heads": {
   "1": "13 kΩ resistor",
   "3": "Battery"
  },
  "points": {
   "1": "voltage remains the same",
   "2": "so current stays the same (allow current is (still) 0.000446 A)",
   "3": "total voltage remains the same (allow current flows in 200 Ω resistor / additional path)",
   "4": "(circuit) resistance is reduced (allow (total) resistance = 197 Ω, allow current through battery is sum of 2 currents)",
   "5": "(therefore) current through battery increases (allow (new) current = 0.0294 A)"
  },
  "walk": {
   "1": {
    "no": "The current in the 13 kΩ resistor stays the same.",
    "yes": "The voltage across the 13 kΩ resistor stays the same.",
    "why": "The first one scores point 2, not this one. “Explain” means that you also have to give the reason."
   },
   "2": {
    "report": "Clear calculations could earn full marks too."
   },
   "4": {
    "report": "Some students thought that another resistor in parallel increases the total resistance. In parallel, the total is always less than the smallest resistor."
   },
   "5": {
    "one": "There is now an extra path for the current, so the total resistance decreases and the current in the battery increases.",
    "for": "3, 4 and 5"
   }
  },
  "er": "One of the hardest questions on its paper. Some thought that another resistor in parallel increases the total resistance.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 3,
    "penalty": 0,
    "teaches": "It is right about both currents, but it can't say why the battery current increases.",
    "text": [
     "13 kΩ resistor:",
     "- {1:The voltage across the 13 kΩ resistor is still 5.8 V.}",
     "- {2:So the current in it stays the same.}",
     "- Closing the switch makes no difference to this resistor.",
     "Battery:",
     "- {5:The current in the battery increases.}",
     "- {x4:This is because the battery has to work harder.}",
     "- It is a larger current than before the switch was closed."
    ],
    "why": [
     [
      [
       3
      ],
      "It never says that the battery's voltage stays the same, or that there is now another path for the current."
     ],
     [
      [
       4
      ],
      "\"Work harder\" isn't a reason. \"Because **the total resistance decreases**\" would score."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 5,
    "penalty": 0,
    "teaches": "A long answer where every sentence does a job. It takes the resistor first, then the battery, with a reason for each.",
    "text": [
     "Closing the switch connects the 200 Ω resistor in parallel with the 13 kΩ resistor. {1:The voltage across the 13 kΩ resistor stays at 5.8 V}, because it is still connected straight across the battery. Its resistance hasn't changed either, so {2:the current in it stays the same}. For the battery, {3:the total voltage is still 5.8 V, but there is now an extra path for the current}. This means that {4:the total resistance of the circuit decreases}. The voltage stays the same and the resistance decreases, so {5:the current in the battery increases}. It is now equal to the two resistor currents added together."
    ],
    "why": []
   },
   {
    "letter": "C",
    "mark": 1,
    "penalty": 0,
    "teaches": "\"More resistors means more resistance\" is only true in series. In parallel, the total resistance decreases.",
    "text": [
     "When the switch is closed there are two resistors in the circuit instead of one. {x4:More resistors always means more resistance, so the resistance of the circuit increases.} This makes it harder for the charge to flow, so {x5:the current in the battery decreases}. {1:The voltage across the 13 kΩ resistor doesn't change}, because the resistors are in parallel, but {x2:its current decreases too} because there is less current to go round."
    ],
    "why": [
     [
      [
       2
      ],
      "The voltage and the resistance are the same, so the current **stays the same**."
     ],
     [
      [
       3
      ],
      "It never says that the battery's voltage stays the same, or that there is another path for the current."
     ],
     [
      [
       4
      ],
      "In parallel, the total resistance **decreases**."
     ],
     [
      [
       5
      ],
      "Less resistance means that the battery current **increases**."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "13 kΩ resistor:",
    null
   ],
   [
    "The voltage across the 13 kΩ resistor stays the same, because it is still connected straight across the battery.",
    [
     1
    ]
   ],
   [
    "Its resistance hasn't changed, so the current in it stays the same.",
    [
     2
    ]
   ],
   [
    "Battery:",
    null
   ],
   [
    "The total voltage stays the same, but there is now an extra path for the current.",
    [
     3
    ]
   ],
   [
    "This reduces the total resistance of the circuit.",
    [
     4
    ]
   ],
   [
    "So the current in the battery increases.",
    [
     5
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2511-Q7c",
  "idea": "LDRs and thermistors in circuits",
  "paper": "November 2025, Paper 1P, Question 7(c)",
  "star": [
   "S17",
   "S18"
  ],
  "topic": 2,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2511/Q7-fig1",
    "A circuit diagram with a battery, a light dependent resistor and a resistor labelled R, all in series."
   ]
  ],
  "q": [
   "The diagram shows an electric circuit used to determine the brightness of the light in a room.",
   "",
   "@fig",
   "",
   "Explain why the voltage across the light dependent resistor (LDR) decreases if the brightness of the light in the room increases."
  ],
  "rule": "One mark for each point.",
  "after": [
   "Pearson also gives a second way to the same four marks: (1) the resistance of the LDR decreases, (2) it is a smaller fraction of the total resistance, (3) the battery voltage is shared between the LDR and the resistor, (4) voltage is proportional to resistance. Quoting V = I × R is ignored."
  ],
  "of": 4,
  "caps": [],
  "heads": {},
  "points": {
   "1": "resistance (of LDR / circuit) decreases (with increased brightness)",
   "2": "current increases",
   "3": "voltage of **fixed resistor** increases (allow R, or resistor R, for fixed resistor)",
   "4": "battery/total voltage remains constant (so voltage across LDR decreases) (allow circuit voltage for total voltage)"
  },
  "walk": {
   "1": {
    "report": "Many students thought that an LDR is a source of light. It is a resistor, and its resistance depends on how bright the light on it is."
   },
   "2": {
    "no": "V = I × R, so when the resistance decreases the voltage decreases.",
    "yes": "The resistance of the circuit decreases, so the current increases.",
    "why": "The first one only works if the current stays the same, and it doesn’t."
   },
   "3": {
    "one": "The current in the circuit increases, so the voltage across resistor R increases.",
    "for": "2 and 3"
   },
   "4": {
    "no": "The voltage across the LDR decreases.",
    "yes": "The battery voltage stays the same, so the voltage across the LDR decreases.",
    "why": "The first one is in the question. The mark is for the reason."
   }
  },
  "er": "Few students could explain it. Many used V = I × R and assumed that the current stays the same.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 3,
    "penalty": 0,
    "teaches": "An LDR is a resistor too, so \"the resistor\" isn't clear enough.",
    "text": [
     "- When the light gets brighter, {1:the LDR's resistance decreases}.",
     "- The total resistance of the circuit decreases, so {2:the current increases}.",
     "- This means that {x3:the voltage across the resistor increases}.",
     "- {4:The total voltage from the battery doesn't change}, so the voltage across the LDR decreases."
    ],
    "why": [
     [
      [
       3
      ],
      "It has to say which one. Change it to \"the voltage across the **fixed resistor**\" (or \"resistor R\")."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 1,
    "penalty": 0,
    "teaches": "The current is the same all the way round a series circuit, but that doesn't mean it can't change.",
    "text": [
     "{1:When the brightness increases, the resistance of the LDR decreases.} This is because light gives more electrons the energy to move. The circuit is a series circuit, and the current is the same everywhere in a series circuit, so {x2:the current doesn't change when the light gets brighter}. V = I × R, so the voltage across the LDR decreases."
    ],
    "why": [
     [
      [
       2
      ],
      "The total resistance decreases, so the current **increases**."
     ],
     [
      [
       3
      ],
      "It never mentions the fixed resistor."
     ],
     [
      [
       4
      ],
      "It never says that the battery voltage stays the same."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 4,
    "penalty": 0,
    "teaches": "Four short links in the right order. The question gives the end of the chain, so each step has to lead to it.",
    "text": [
     "- {1:The resistance of the LDR decreases} when the light is brighter.",
     "- So {2:the current in the circuit increases}.",
     "- So {3:the voltage across the fixed resistor increases}.",
     "- {4:The battery voltage stays the same}, so the voltage across the LDR decreases."
    ],
    "why": []
   }
  ],
  "perfect": [
   [
    "The resistance of the LDR decreases as the light gets brighter.",
    [
     1
    ]
   ],
   [
    "The total resistance of the circuit decreases, so the current increases.",
    [
     2
    ]
   ],
   [
    "The current in the fixed resistor increases and its resistance is constant, so the voltage across the fixed resistor increases.",
    [
     3
    ]
   ],
   [
    "The battery voltage stays the same and is shared between the two, so the voltage across the LDR decreases.",
    [
     4
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-1906-Q6aii",
  "idea": "Investigating current and voltage",
  "paper": "June 2019, Paper 1P, Question 6(a)(ii)",
  "star": [
   "S16"
  ],
  "topic": 2,
  "only": "",
  "figs": [],
  "q": [
   "A student investigates how current varies with voltage for a metal filament lamp.",
   "",
   "In part (i), the student draws a circuit with an ammeter, a voltmeter, the lamp and a variable power supply.",
   "",
   "Describe a method the student could use for their investigation."
  ],
  "rule": "Any four from these five.",
  "after": [],
  "of": 4,
  "caps": [],
  "heads": {},
  "points": {
   "1": "record ammeter and voltmeter reading (allow \"measure voltage and current\")",
   "2": "repeat readings (for each voltage) and find average",
   "3": "idea of changing the voltage / current (allow a described method, e.g. adding more cells, changing circuit resistance)",
   "4": "plot a graph of voltage and current",
   "5": "switch off current/circuit between readings (ignore \"let lamp cool between readings\")"
  },
  "walk": {
   "1": {
    "report": "Many students thought it was enough to write down the voltage of the supply. It has to be measured with a voltmeter."
   },
   "3": {
    "no": "Measure the voltage and the current several times.",
    "yes": "Increase the voltage by 1 V each time, and measure the voltage and the current.",
    "why": "A method has to say what you change, as well as what you measure."
   },
   "4": {
    "one": "Record the ammeter and voltmeter readings at 1 V, 2 V, 3 V, 4 V and 5 V, then plot a graph of current against voltage.",
    "for": "1, 3 and 4"
   },
   "5": {
    "no": "Leave the lamp to cool after each reading.",
    "yes": "Switch the circuit off after each reading, so that the lamp cools.",
    "why": "Cooling is the reason. The mark is for what you do."
   }
  },
  "er": "Many read the voltage from the power supply and didn't use a voltmeter.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 3,
    "penalty": 0,
    "teaches": "The idea about cooling is good, but the mark is for saying how you do it.",
    "text": [
     "- Connect the lamp in series with an ammeter and a variable power supply.",
     "- Connect a voltmeter across the lamp.",
     "- Set the power supply to 1 V.",
     "- {1:Write down the readings on the ammeter and the voltmeter.}",
     "- {x5:Let the lamp cool down.}",
     "- {3:Increase the voltage by 1 V} and take the next pair of readings.",
     "- Keep going until you get to 6 V.",
     "- {4:Plot a graph with voltage on the x-axis and current on the y-axis.}"
    ],
    "why": [
     [
      [
       2
      ],
      "Each voltage is only measured once."
     ],
     [
      [
       5
      ],
      "\"Let the lamp cool\" is ignored. \"**Switch off the circuit** between readings\" would score."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "Half of this describes a lamp and a circuit. The method is only a few lines, and it is missing the voltmeter.",
    "text": [
     "A lamp has a thin metal filament inside it that gets hot and gives out light when there is a current in it. The ammeter goes in series with the lamp, because the current is the same all the way round a series circuit. The wires should be made from a good conductor like copper so that the circuit works properly. {3:Turn the dial on the power supply to change the voltage}, starting at 1 V and going up to 6 V. {x1:Write down the number on the dial}, because the power supply tells you what the voltage is, and write down the number on the ammeter as well. When you have all of your numbers, {4:plot a graph of current against voltage}. Graphs are a good way of showing results because you can see the pattern."
    ],
    "why": [
     [
      [
       1
      ],
      "The voltage has to be measured across the lamp. \"Write down the readings on **the voltmeter** and the ammeter\" would score."
     ],
     [
      [
       2
      ],
      "There are no repeats and no average."
     ],
     [
      [
       5
      ],
      "It never switches the circuit off between readings."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 1,
    "penalty": 0,
    "teaches": "Three bullets for four marks can't be enough, and \"Repeat\" is only half a point.",
    "text": [
     "- {1:Measure the voltage and the current.}",
     "- {x2:Repeat.}",
     "- {x4:Write it all down in a table.}"
    ],
    "why": [
     [
      [
       2
      ],
      "Repeats need an average. Change it to \"Repeat **and find the average**\"."
     ],
     [
      [
       3
      ],
      "It never says that the voltage is changed."
     ],
     [
      [
       4
      ],
      "A table isn't enough. \"**Plot a graph** of current against voltage\" would score."
     ],
     [
      [
       5
      ],
      "It never switches the circuit off between readings."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Use the variable power supply to change the voltage, such as from 1 V to 6 V in steps of 1 V.",
    [
     3
    ]
   ],
   [
    "At each voltage, record the readings on the voltmeter and the ammeter.",
    [
     1
    ]
   ],
   [
    "Switch the circuit off between readings, so that heating from one reading doesn't affect the next.",
    [
     5
    ]
   ],
   [
    "Repeat the readings at each voltage and find the average current.",
    [
     2
    ]
   ],
   [
    "Plot a graph of current against voltage.",
    [
     4
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2001-Q4a",
  "idea": "Static electricity",
  "paper": "January 2020, Paper 2P, Question 4(a)",
  "star": [
   "S70",
   "S71"
  ],
  "topic": 2,
  "only": "4PH1",
  "figs": [
   [
    "IG-PH-2P-2001/Q4-fig1",
    "A funnel of powder leads into plastic tubing, which ends above a metal can. The can stands on a metal cap. A metal rod goes down from the cap through an insulator, with a thin piece of metal hanging from its side."
   ]
  ],
  "q": [
   "A student uses this apparatus to demonstrate the effect of electric charge.",
   "",
   "@fig",
   "",
   "He pours some fine powder into a funnel. The fine powder moves through a length of plastic tubing and falls into a metal can. The metal can rests on a metal cap. The metal cap is connected to a thin piece of metal via a metal rod.",
   "",
   "When the powder lands in the can, the thin piece of metal moves away from the metal rod.",
   "",
   "Explain why the thin piece of metal moves away from the metal rod."
  ],
  "rule": "Any four from these six.",
  "after": [],
  "of": 4,
  "caps": [],
  "heads": {},
  "points": {
   "1": "idea of friction/rubbing (between powder and funnel/plastic tubing)",
   "2": "powder becomes charged (ignore whether positive or negative charge)",
   "3": "metals are conductors",
   "4": "charge is transferred to/from metal rod and thin piece of metal (allow electrons transferred)",
   "5": "metal rod and thin piece of metal have the same charge",
   "6": "therefore they repel / eq"
  },
  "walk": {
   "1": {
    "no": "The powder becomes charged in the tubing.",
    "yes": "The powder rubs against the plastic tubing.",
    "why": "The first one scores point 2, not this one. This mark is for how the powder gets its charge."
   },
   "3": {
    "no": "The charge moves down the metal rod to the thin piece of metal.",
    "yes": "Metals are conductors, so the charge moves down the metal rod to the thin piece of metal.",
    "why": "The first one scores point 4. This mark is for saying why the charge can move."
   },
   "4": {
    "report": "How the rod and the thin piece of metal became charged was often unclear. In metals, only electrons are free to move, so never write that positive charges move through the rod."
   },
   "5": {
    "one": "The rod and the thin piece of metal have the same charge, so they repel each other.",
    "for": "5 and 6"
   }
  },
  "er": "Most knew that like charges repel. How the rod and the thin piece of metal became charged was often unclear.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "It starts well, then jumps from the can to the end. The steps in between are worth the other marks.",
    "text": [
     "- {1:The powder rubs against the plastic tubing as it moves through it.}",
     "- {2:This gives the powder a charge.}",
     "- The charged powder falls into the metal can.",
     "- {x6:This makes the thin piece of metal move away from the metal rod.}",
     "- It happens because of static electricity."
    ],
    "why": [
     [
      [
       3
      ],
      "It never says that metal is a conductor."
     ],
     [
      [
       4
      ],
      "The charge stops at the can. \"**The charge is transferred to the rod and the thin piece of metal**\" would score."
     ],
     [
      [
       5
      ],
      "It doesn't say what charge the rod and the thin piece of metal have."
     ],
     [
      [
       6
      ],
      "\"Moves away\" is in the question. \"They **repel**, because they have the same charge\" would score points 5 and 6."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 4,
    "penalty": 0,
    "teaches": "Four marks in four sentences, with nothing missing in the chain.",
    "text": [
     "{1:Friction between the powder and the plastic tubing} {2:makes the powder charged}. When the powder lands in the can, {4:charge is transferred through the metal to the rod and the thin piece of metal}. {5:They both have the same type of charge.} So {6:they repel each other}."
    ],
    "why": [
     [
      [
       3
      ],
      "It never says that metals are conductors. It didn't need this mark."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 1,
    "penalty": 0,
    "teaches": "Charge and magnetism aren't the same thing. There are no magnets or poles here.",
    "text": [
     "{1:There is friction between the powder and the plastic tubing.} {x2:This makes the powder magnetic}, so when it lands in the can it magnetises the metal. The rod then has a north pole and a south pole, and {x5:the thin piece of metal turns into a magnet as well}. {x6:The magnetic field makes the thin piece of metal move.}"
    ],
    "why": [
     [
      [
       2
      ],
      "Friction makes the powder **charged**, not magnetic."
     ],
     [
      [
       3
      ],
      "It never says that metal is a conductor."
     ],
     [
      [
       4
      ],
      "It is charge that passes to the rod and the thin piece of metal, not magnetism."
     ],
     [
      [
       5
      ],
      "They have **the same charge**, not poles."
     ],
     [
      [
       6
      ],
      "They move apart because **like charges repel**."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "There is friction between the powder and the plastic tubing.",
    [
     1
    ]
   ],
   [
    "Electrons are transferred between them, so the powder becomes charged.",
    [
     2
    ]
   ],
   [
    "The can, cap, rod and thin piece of metal are all metal, and metals are conductors.",
    [
     3
    ]
   ],
   [
    "When the powder lands in the can, charge is transferred to the metal rod and the thin piece of metal.",
    [
     4
    ]
   ],
   [
    "The rod and the thin piece of metal now have the same type of charge.",
    [
     5
    ]
   ],
   [
    "Like charges repel, so the thin piece of metal moves away from the rod.",
    [
     6
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2306-R-Q5",
  "idea": "The Doppler effect",
  "paper": "June 2023, Paper 1PR, Question 5",
  "star": [
   "S24"
  ],
  "topic": 3,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2306-R/Q5-fig1",
    "A person standing beside a road, and a car on the road with its driver inside."
   ]
  ],
  "q": [
   "A car is travelling in a straight line along a road. The car passes a person standing at the side of the road.",
   "@fig",
   "",
   "Before passing the person, the driver of the car presses the car's horn. The horn makes a loud sound of constant frequency.",
   "",
   "The horn continues to make a sound until after the car has passed the person.",
   "",
   "Discuss the differences in the frequencies of the sound heard by",
   "",
   "- the driver of the car",
   "- the person at the side of the road"
  ],
  "rule": "At least one mark must come from the driver, so the person at the side of the road can earn five at most.",
  "after": [],
  "of": 6,
  "caps": [
   [
    [
     3,
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ],
    5
   ]
  ],
  "heads": {
   "1": "In relation to the driver",
   "3": "In relation to the person at the side of the road (max. 5)"
  },
  "points": {
   "1": "(frequency) does not change (allow pitch does not change)",
   "2": "no (relative) movement between driver and horn, i.e. driver and car travelling at same speed / distance between car (horn) and driver constant",
   "3": "recognition that the Doppler effect applies",
   "4": "frequency heard by person at side of the road is different to that heard by driver (reject just \"different\")",
   "5": "frequency is higher as car approaches (allow pitch)",
   "6": "because wavefronts become closer together (allow wavelength decreases)",
   "7": "frequency is lower as car moves away (allow pitch)",
   "8": "because wavefronts become further apart (allow wavelength increases)",
   "9": "speed of sound remains constant",
   "10": "relevant mention of v = f × λ (must link to a previous point, not merely quoting the formula)"
  },
  "walk": {
   "1": {
    "report": "Marks were lost for leaving out the driver. If you only write about the person, the most you can get is 5 out of 6."
   },
   "2": {
    "no": "The driver is inside the car.",
    "yes": "The driver is always the same distance from the horn.",
    "why": "Say that the driver and the horn move together. That is why there is no Doppler effect for the driver."
   },
   "4": {
    "no": "The frequency that the person hears changes as the car goes past.",
    "yes": "The person hears a different frequency from the driver.",
    "why": "This mark is for comparing the two people."
   },
   "6": {
    "one": "As the car approaches, the wavefronts are closer together, so the person hears a higher frequency.",
    "for": "5 and 6"
   },
   "10": {
    "one": "The speed of the sound stays the same and v = f × λ, so when the wavelength decreases, the frequency increases.",
    "for": "9 and 10"
   }
  },
  "er": "Marks were lost for leaving out the driver, although the question asks for it. Fewer students remembered v = f × λ and that the speed of sound stays constant.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 3,
    "penalty": 0,
    "teaches": "The speed of sound doesn't change here. It is the wavelength that changes, and that changes the frequency.",
    "text": [
     "- {2:The driver moves along with the horn, so the distance between them never changes.}",
     "- {5:As the car comes towards the person, the frequency they hear is higher.}",
     "- {x6:This is because the sound travels faster when the car is coming towards them.}",
     "- {7:After the car has gone past, the frequency they hear is lower.}",
     "- {x8:This is because the sound travels more slowly when the car is going away.}"
    ],
    "why": [
     [
      [
       1
      ],
      "It never says what the driver hears. Add \"so the driver hears **the same frequency all the time**\"."
     ],
     [
      [
       3
      ],
      "It never names the Doppler effect."
     ],
     [
      [
       4
      ],
      "It never compares what the person hears with what the driver hears."
     ],
     [
      [
       6
      ],
      "The reason is that **the wavefronts are closer together**."
     ],
     [
      [
       8
      ],
      "The reason is that **the wavefronts are further apart**."
     ],
     [
      [
       9
      ],
      "It says the opposite. **The speed of sound stays constant.**"
     ],
     [
      [
       10
      ],
      "It never uses v = f × λ."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 5,
    "penalty": 0,
    "teaches": "Seven good points about the person, but they stop at five marks. One line about the driver would have made it six.",
    "text": [
     "{3:This is the Doppler effect.} The horn gives out sound waves with a constant frequency. {5:As the car comes towards the person, the frequency they hear is higher}, because {6:the wavefronts are closer together}. {7:As the car moves away, the frequency they hear is lower}, because {8:the wavefronts are further apart}. {9:The speed of sound stays constant} and v = f × λ, so {10:a shorter wavelength means a higher frequency}."
    ],
    "why": [
     [
      [
       1,
       2
      ],
      "The driver is never mentioned. \"**The driver hears the same frequency all the time**\" would score."
     ],
     [
      [
       4
      ],
      "It never compares the person with the driver. This part is already full anyway."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 2,
    "penalty": 0,
    "teaches": "\"Different\" isn't an answer. Say higher or lower. This says the same thing five times.",
    "text": [
     "- {3:This is an example of the Doppler effect.}",
     "- {x4:The frequency of the sound is different.}",
     "- {x5:When the car is coming, the frequency isn't the same as normal.}",
     "- {x7:When the car is going away, the frequency is different again.}",
     "- The sound waves change, so the sound that you hear changes.",
     "- You would notice this difference if you were standing at the side of the road.",
     "- {2:The driver is in the car, so they move at the same speed as the horn.}"
    ],
    "why": [
     [
      [
       1
      ],
      "It never says that the frequency the driver hears doesn't change."
     ],
     [
      [
       4
      ],
      "Just \"different\" is rejected. \"The person hears a different frequency **from the driver**\" would score."
     ],
     [
      [
       5
      ],
      "Different in what way? \"The frequency is **higher** as the car approaches\" would score."
     ],
     [
      [
       6,
       8
      ],
      "Nothing about the wavefronts or the wavelength."
     ],
     [
      [
       7
      ],
      "\"The frequency is **lower** as the car moves away\" would score."
     ],
     [
      [
       9,
       10
      ],
      "Nothing about the speed of sound or v = f × λ."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "The driver:",
    null
   ],
   [
    "The driver always hears the same frequency.",
    [
     1
    ]
   ],
   [
    "The driver moves with the horn, so the distance between them doesn't change.",
    [
     2
    ]
   ],
   [
    "The person at the side of the road:",
    null
   ],
   [
    "The person hears different frequencies from the driver, because of the Doppler effect.",
    [
     3,
     4
    ]
   ],
   [
    "As the car approaches, the person hears a higher frequency.",
    [
     5
    ]
   ],
   [
    "This is because the wavefronts are closer together, so the wavelength is shorter.",
    [
     6
    ]
   ],
   [
    "As the car moves away, the person hears a lower frequency.",
    [
     7
    ]
   ],
   [
    "This is because the wavefronts are further apart, so the wavelength is longer.",
    [
     8
    ]
   ],
   [
    "The speed of sound stays constant.",
    [
     9
    ]
   ],
   [
    "v = f × λ, so if v is constant, the frequency increases when the wavelength decreases.",
    [
     10
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2201-R-Q7a",
  "idea": "Refraction and refractive index",
  "paper": "January 2022, Paper 1PR, Question 7(a)",
  "star": [
   "S28"
  ],
  "topic": 3,
  "only": "",
  "figs": [],
  "q": [
   "Describe an experiment to determine the refractive index of a glass block.",
   "",
   "In your answer you should include",
   "",
   "- a labelled diagram",
   "- the apparatus needed",
   "- the method used"
  ],
  "rule": "Any five from 1 to 7, plus point 8.",
  "after": [
   "The exemplars are written answers with no diagram. In the exam, any of these points can be scored on a labelled diagram."
  ],
  "of": 6,
  "caps": [
   [
    [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    5
   ]
  ],
  "heads": {
   "1": "Apparatus",
   "3": "Method",
   "8": "Plus"
  },
  "points": {
   "1": "method of creating thin beam of light, e.g. laser, ray box etc. (ignore torch)",
   "2": "protractor",
   "3": "draw round the block",
   "4": "shine light into the block at an angle to the normal (however expressed)",
   "5": "mark incident and refracted rays",
   "6": "measure angles from the normal",
   "7": "repeat for different angles of incidence",
   "8": "graph of sin(i) and sin(r) with n found from gradient (allow simple use of n = sin(i)/sin(r))"
  },
  "walk": {
   "1": {
    "no": "Shine a torch at the block.",
    "yes": "Shine a ray box with a narrow slit at the block.",
    "why": "The beam from a torch is too wide to mark with a pencil line."
   },
   "4": {
    "no": "Shine the light straight into the front of the block.",
    "yes": "Shine the light into the block at 30° to the normal.",
    "why": "Light that goes in along the normal doesn’t change direction, so there would be no angles to measure."
   },
   "5": {
    "no": "Mark the point where the light goes in.",
    "yes": "Mark the rays going in and coming out, then take the block away and draw in the ray between them.",
    "why": "You can’t draw inside the glass. This is how you find the refracted ray."
   },
   "6": {
    "one": "Use a protractor to measure the angle between each ray and the normal.",
    "for": "2 and 6"
   },
   "8": {
    "no": "Use the two angles to calculate the refractive index.",
    "yes": "Calculate sin i ÷ sin r to find the refractive index.",
    "why": "You have to show how the angles are used."
   }
  },
  "er": "Most students did well. The best answers made it clear which angles were measured from the normal.",
  "off": false,
  "answers": [
   {
    "letter": "C",
    "mark": 4,
    "penalty": 0,
    "teaches": "Angles in refraction are always measured from the normal, never from the block.",
    "text": [
     "- {3:Draw round the glass block on a piece of paper.}",
     "- {x1:Use a torch as the light source.}",
     "- {4:Shine the light into the block at an angle to the normal.}",
     "- {5:Mark the path of the light going into the block and inside the block.}",
     "- {2:Use a protractor} to {x6:measure the angles between the rays and the side of the block}.",
     "- {x8:Use your angles to calculate the refractive index.}"
    ],
    "why": [
     [
      [
       1
      ],
      "A torch is ignored, because its beam is too wide. \"Use **a ray box**\" would score."
     ],
     [
      [
       6
      ],
      "Change it to \"the angles between the rays and **the normal**\"."
     ],
     [
      [
       7
      ],
      "There is only one angle of incidence."
     ],
     [
      [
       8
      ],
      "It has to say how. \"Use **n = sin i ÷ sin r**\" would score."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 6,
    "penalty": 0,
    "teaches": "A long method where every sentence is something you would really do.",
    "text": [
     "{3:Put the glass block on a sheet of paper and draw round it.} Draw a normal at 90° to one side of the block. {1:Use a ray box with a narrow slit to make a thin beam of light}, and {4:shine it into the block at an angle of 20° to the normal}. {5:Mark the ray going into the block and the ray coming out with small crosses}, then take the block away and join them up with a ruler to show the ray inside the block. {6:Measure the angle of incidence and the angle of refraction from the normal} {2:with a protractor}. {7:Do this again for angles of incidence of 30°, 40°, 50° and 60°.} {8:Plot a graph of sin i against sin r. The gradient is the refractive index.}"
    ],
    "why": []
   },
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "Two pieces of apparatus, then a method too thin to follow.",
    "text": [
     "- {1:Ray box.}",
     "- {2:Protractor.}",
     "- {x4:Shine the light at the block.}",
     "- {x6:Measure the angles.}",
     "- {x8:Work out the refractive index.}"
    ],
    "why": [
     [
      [
       3
      ],
      "It never draws round the block."
     ],
     [
      [
       4
      ],
      "It needs an angle. \"Shine the light into the block **at an angle to the normal**\" would score."
     ],
     [
      [
       5
      ],
      "It never marks where the rays go."
     ],
     [
      [
       6
      ],
      "Which angles? \"Measure the angles **between each ray and the normal**\" would score."
     ],
     [
      [
       7
      ],
      "There is only one angle of incidence."
     ],
     [
      [
       8
      ],
      "It has to say how. \"Use **n = sin i ÷ sin r**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Put the glass block on a sheet of paper and draw round it.",
    [
     3
    ]
   ],
   [
    "Draw a normal at 90° to the side where the light will go in.",
    []
   ],
   [
    "Use a ray box to shine a thin beam of light.",
    [
     1
    ]
   ],
   [
    "Shine it into the block at an angle to the normal.",
    [
     4
    ]
   ],
   [
    "Mark the ray going in and the ray coming out, then take the block away and join them up to show the ray inside the block.",
    [
     5
    ]
   ],
   [
    "Measure the angle of incidence i and the angle of refraction r from the normal.",
    [
     6
    ]
   ],
   [
    "Use a protractor to do this.",
    [
     2
    ]
   ],
   [
    "Repeat for at least five different angles of incidence.",
    [
     7
    ]
   ],
   [
    "Plot a graph of sin i on the y-axis against sin r on the x-axis. The gradient is the refractive index.",
    [
     8
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2206-R-Q2a",
  "idea": "The speed of sound",
  "paper": "June 2022, Paper 2PR, Question 2(a)",
  "star": [
   "S73"
  ],
  "topic": 3,
  "only": "4PH1",
  "figs": [],
  "q": [
   "Describe an investigation to determine the speed of sound.",
   "",
   "You may draw a diagram to help your answer."
  ],
  "rule": "Any five from these six.",
  "after": [],
  "of": 5,
  "caps": [],
  "heads": {},
  "points": {
   "1": "outlines a viable method, e.g. measuring time for a known distance, or measuring wavelength for a known frequency",
   "2": "realistic values suggested for experiment to work, e.g. at least 100 m for seeing and hearing a clap, at least 50 m for wall and echo, at least 1 m for microphones and an oscilloscope",
   "3": "suitable measuring instrument named, e.g. stopwatch, ruler, tape measure, oscilloscope, trundle wheel, timer",
   "4": "further detail of set-up, e.g. start timing when you see a clap and stop when you hear it, or \"there and back\" for an echo",
   "5": "idea of repeats **AND** average (allow repeats AND identifying anomalies)",
   "6": "correct formula for described method, e.g. speed = distance / time"
  },
  "walk": {
   "2": {
    "no": "The two people stand 20 m apart.",
    "yes": "The two people stand 200 m apart.",
    "why": "Sound travels 20 m in about 0.06 s, which is too quick to time by hand."
   },
   "3": {
    "report": "Some students used an oscilloscope like a stopwatch. In the wavelength method, it shows when the two microphones are one wavelength apart."
   },
   "4": {
    "no": "Time how long the sound takes to travel a known distance to the other person.",
    "yes": "Start the stopwatch when you see the clap, and stop it when you hear the clap.",
    "why": "The first one scores point 1. This mark is for the detail that makes it work."
   },
   "6": {
    "no": "For an echo, speed = distance to the wall ÷ time.",
    "yes": "For an echo, speed = 2 × distance to the wall ÷ time.",
    "why": "The equation has to fit your method. An echo travels to the wall and back."
   }
  },
  "er": "Some distances were too short for the experiment to work. At least 100 m is suitable for a clap.",
  "off": false,
  "answers": [
   {
    "letter": "C",
    "mark": 4,
    "penalty": 0,
    "teaches": "Repeats only count with an average. The distance is also too short to time by hand.",
    "text": [
     "Two people stand {x2:10 m apart}, and one of them claps. {1:Measure the time it takes for the sound to get to the other person.} {4:The other person starts timing when they see the clap and stops when they hear it}, {3:using a stopwatch}. {6:Divide the distance by the time to get the speed.} {x5:Repeat it three times to make it more reliable.}"
    ],
    "why": [
     [
      [
       2
      ],
      "Sound travels 10 m in about 0.03 s, which is far too quick to time by hand. \"**100 m** apart\" would score."
     ],
     [
      [
       5
      ],
      "It needs both parts. Change it to \"Repeat it three times **and find the average**\"."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 5,
    "penalty": 0,
    "teaches": "A realistic distance, a clear start and stop, and repeats with a mean. It makes all six points.",
    "text": [
     "- {1:Two people stand a long way apart and time how long a sound takes to travel between them.}",
     "- {2:They stand 200 m apart}, measured with a trundle wheel.",
     "- One person bangs two blocks of wood together.",
     "- The other person {4:starts timing when they see the blocks hit, and stops when they hear the sound}, {3:using a stopwatch}.",
     "- {5:Do this five times and work out the mean time.}",
     "- {6:Speed = distance ÷ time.}"
    ],
    "why": []
   },
   {
    "letter": "B",
    "mark": 2,
    "penalty": 0,
    "teaches": "This is a good plan in two sentences, but there are five marks. It leaves out the details that make it work.",
    "text": [
     "{3:Use a stopwatch} to {1:time how long a sound takes to travel a distance that you know}. {x6:Then work out the speed of sound from your results.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't suggest a distance. \"**At least 100 m**\" would score."
     ],
     [
      [
       4
      ],
      "It doesn't say when to start and stop the stopwatch."
     ],
     [
      [
       5
      ],
      "There are no repeats and no average."
     ],
     [
      [
       6
      ],
      "It has to say how. \"**Speed = distance ÷ time**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Two people stand a known distance apart, and time how long a sound takes to travel between them.",
    [
     1
    ]
   ],
   [
    "They stand at least 100 m apart. A longer distance, such as 300 m, is better because reaction time then has less effect.",
    [
     2
    ]
   ],
   [
    "Measure the distance with a trundle wheel, and the time with a stopwatch.",
    [
     3
    ]
   ],
   [
    "One person claps. The other starts the stopwatch when they see the clap, and stops it when they hear it.",
    [
     4
    ]
   ],
   [
    "Repeat this five times and calculate the mean time.",
    [
     5
    ]
   ],
   [
    "Calculate the speed using speed = distance ÷ time.",
    [
     6
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2511-Q4a",
  "idea": "Sound waves on an oscilloscope",
  "paper": "November 2025, Paper 2P, Question 4(a)",
  "star": [
   "S74"
  ],
  "topic": 3,
  "only": "4PH1",
  "figs": [],
  "q": [
   "This question is about sound waves.",
   "",
   "Describe an investigation to measure the frequency of a sound wave with an oscilloscope.",
   "",
   "You may draw a diagram to help your answer."
  ],
  "rule": "One mark each for 1 and 2, plus any three from 3 to 7.",
  "after": [],
  "of": 5,
  "caps": [
   [
    [
     3,
     4,
     5,
     6,
     7
    ],
    3
   ]
  ],
  "heads": {
   "3": "Plus any three from"
  },
  "points": {
   "1": "measure the **period** (allow \"time for one wave / cycle\" or \"time between two consecutive peaks/troughs\")",
   "2": "(determine frequency by using) f = 1/T",
   "3": "use of a mic(rophone)",
   "4": "reference to a steady trace / eq (allow idea of adjustment to a set number of waves)",
   "5": "(by) counting the squares (for at least one wave)",
   "6": "(and) multiplying number of squares by the time base / eq",
   "7": "for two or more waves and averaging, e.g. find time for multiple waves and divide by number of waves (unqualified \"repeat and average\" does not score)"
  },
  "walk": {
   "1": {
    "no": "Measure the wavelength on the screen.",
    "yes": "Measure the time for one complete wave on the screen.",
    "why": "The screen shows time from left to right, not distance, so you can’t measure a wavelength on it."
   },
   "2": {
    "one": "Find the time for one wave, T, then calculate the frequency using f = 1 ÷ T.",
    "for": "1 and 2"
   },
   "6": {
    "one": "Count the squares across one complete wave and multiply by the time for each square.",
    "for": "5 and 6"
   },
   "7": {
    "no": "Repeat it and take an average.",
    "yes": "Find the time for five waves and divide it by five.",
    "why": "One wave may be only a few squares wide. Five waves are easier to measure accurately."
   }
  },
  "er": "Most made a good attempt, but many lost marks through imprecise wording.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 3,
    "penalty": 0,
    "teaches": "The screen shows time across, not distance. So you measure the period, not the wavelength.",
    "text": [
     "- {3:Connect a microphone to the oscilloscope.}",
     "- Play the sound near the microphone.",
     "- {4:Adjust the oscilloscope until there is a steady trace on the screen.}",
     "- {5:Count how many squares one wave takes up.}",
     "- {x1:This tells you the wavelength of the sound.}",
     "- {x2:Use the wavelength to find the frequency.}"
    ],
    "why": [
     [
      [
       1
      ],
      "Change it to \"Use this to find the **period**, which is the time for one wave\"."
     ],
     [
      [
       2
      ],
      "It has to be **f = 1 ÷ T**, where T is the period."
     ],
     [
      [
       6
      ],
      "It never multiplies the squares by the time base."
     ],
     [
      [
       7
      ],
      "It only uses one wave. This part is already full anyway."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 5,
    "penalty": 0,
    "teaches": "The best method measures several waves at once. It also shows what to do with the numbers.",
    "text": [
     "{3:Connect a microphone to the oscilloscope} and play the note near it. {4:Adjust the oscilloscope until there is a steady trace with a few complete waves on the screen.} {5:Count the number of squares that four complete waves take up.} {6:Multiply this by the time base}, which is the time for each square, to get the time for four waves. {7:Divide by four} to find the {1:period, which is the time for one wave}. {2:Then use frequency = 1 ÷ period.} For example, if four waves take up 8 squares and the time base is 0.5 ms for each square, the four waves take 4 ms. The period is 1 ms, which is 0.001 s, so the frequency is 1 ÷ 0.001 = 1000 Hz."
    ],
    "why": []
   },
   {
    "letter": "B",
    "mark": 1,
    "penalty": 0,
    "teaches": "An oscilloscope doesn't tell you the frequency. You have to work it out from the screen.",
    "text": [
     "{3:Put a microphone near the sound and plug it into an oscilloscope.} The oscilloscope shows a picture of the sound wave on its screen. A loud sound makes tall waves and a quiet sound makes small ones. A high-pitched sound has its waves squashed closer together than a low-pitched one. {x2:The oscilloscope then tells you the frequency of the sound.} {x7:You should repeat this and take an average to make it more accurate.}"
    ],
    "why": [
     [
      [
       1
      ],
      "It never measures the period, which is the time for one wave."
     ],
     [
      [
       2
      ],
      "It has to say how. \"Use **frequency = 1 ÷ period**\" would score."
     ],
     [
      [
       4
      ],
      "It never sets up a steady trace."
     ],
     [
      [
       5,
       6
      ],
      "Nothing about counting squares or the time base."
     ],
     [
      [
       7
      ],
      "\"Repeat and average\" on its own doesn't score. \"**Time several waves and divide by the number of waves**\" would."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Connect a microphone to the oscilloscope and make the sound near it.",
    [
     3
    ]
   ],
   [
    "Adjust the oscilloscope until there is a steady trace with several complete waves on the screen.",
    [
     4
    ]
   ],
   [
    "Count the number of squares across several complete waves.",
    [
     5
    ]
   ],
   [
    "Multiply the number of squares by the time base, in seconds for each square, to find the total time.",
    [
     6
    ]
   ],
   [
    "Divide by the number of waves to get the mean time for one wave.",
    [
     7
    ]
   ],
   [
    "This is the period, T.",
    [
     1
    ]
   ],
   [
    "Calculate the frequency using f = 1 ÷ T.",
    [
     2
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2001-Q6",
  "idea": "Conduction, convection and radiation",
  "paper": "January 2020, Paper 1P, Question 6",
  "star": [
   "S32",
   "S33"
  ],
  "topic": 4,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2001/Q6-fig1",
    "A photograph of the cup, with its plastic lid and its shiny metal outer surface labelled."
   ],
   [
    "IG-PH-1P-2001/Q6-fig2",
    "A diagram of the inside of the cup. The sides have a shiny metal outer surface and a shiny metal inner surface, with a vacuum between them, and there is a plastic lid."
   ]
  ],
  "q": [
   "A teacher makes a hot drink. He puts the drink in a cup designed to keep the drink hot.",
   "",
   "@fig",
   "",
   "Explain how the design of the cup keeps the drink hot.",
   "",
   "Refer to methods of energy transfer in your answer."
  ],
  "rule": "Any six from these nine.",
  "after": [],
  "of": 6,
  "caps": [],
  "heads": {
   "2": "Relating to conduction",
   "5": "Relating to convection",
   "7": "Relating to radiation"
  },
  "points": {
   "1": "cup slows down/stops energy transfer to surroundings (allow idea that ++energy++ is trapped, ignore \"heat is trapped\")",
   "2": "vacuum contains no particles",
   "3": "reducing/stopping conduction (through the sides)",
   "4": "plastic (lid) is a poor conductor / good insulator",
   "5": "air is trapped by the lid",
   "6": "reducing/stopping convection (from the surface) (allow reducing/stopping evaporation)",
   "7": "(inner) shiny surface is poor absorber of infrared / radiation (allow idea that inner surface reflects heat)",
   "8": "(outer) shiny surface is poor emitter of infrared / radiation",
   "9": "energy transfer by radiation reduced/stopped"
  },
  "walk": {
   "1": {
    "report": "Many students treated heat as a type of energy. Heating is a way of transferring energy, so write that energy is transferred, not that heat is."
   },
   "2": {
    "report": "Some students wrote that a vacuum has “no medium”, or that it stops air. The answer needed was that it has no particles."
   },
   "3": {
    "one": "There are no particles in the vacuum, so there is no conduction through the sides.",
    "for": "2 and 3"
   },
   "6": {
    "one": "The lid traps the air above the drink, so convection decreases.",
    "for": "5 and 6"
   },
   "7": {
    "report": "Some students wrote that shiny metal is a good conductor, and left out radiation. Being shiny affects radiation, not conduction."
   },
   "8": {
    "no": "The shiny outer surface reflects infrared radiation.",
    "yes": "The shiny outer surface is a poor emitter of infrared radiation.",
    "why": "The energy is leaving through the outer surface, so what matters is how little it gives out."
   }
  },
  "er": "Some said that a vacuum has \"no medium\" or \"stops air\". The answer needed was that it has no particles. Some ignored radiation.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 4,
    "penalty": 0,
    "teaches": "\"No medium\" and \"keeps the heat in\" are nearly right. Say what is missing from the vacuum, and what the shiny surface does.",
    "text": [
     "- {1:The cup slows down the energy transfer to the surroundings.}",
     "- {x2:The sides have a vacuum in them, which has no medium.}",
     "- This means that {3:there is no conduction through the sides}.",
     "- {4:The lid is made of plastic, which is a good insulator.}",
     "- {5:The lid keeps a layer of air trapped above the drink.}",
     "- {x7:The metal surfaces are shiny, which is good for keeping the heat in.}"
    ],
    "why": [
     [
      [
       2
      ],
      "Change it to \"a vacuum, which has **no particles**\"."
     ],
     [
      [
       6
      ],
      "It doesn't say what the trapped air does. Add \"which **reduces convection**\"."
     ],
     [
      [
       7
      ],
      "It has to say what a shiny surface does. \"The shiny inner surface **reflects infrared radiation**\" would score."
     ],
     [
      [
       8
      ],
      "It doesn't say that the outer surface is a poor emitter."
     ],
     [
      [
       9
      ],
      "It never mentions radiation."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 6,
    "penalty": 0,
    "teaches": "Short bullets can get full marks, because each one gives a part of the cup and what it does.",
    "text": [
     "- The plastic {4:lid is a poor conductor}.",
     "- {2:There are no particles in the vacuum}, so {3:there is no conduction through the sides}.",
     "- {5:The lid traps air above the drink}, so {6:convection decreases}.",
     "- {7:The shiny inner surface is a poor absorber of infrared radiation.}",
     "- {8:The shiny outer surface is a poor emitter of infrared radiation.}"
    ],
    "why": [
     [
      [
       1
      ],
      "It never says that the whole cup slows down energy transfer. It didn't need this mark."
     ],
     [
      [
       9
      ],
      "It never says that less energy is transferred by radiation. It didn't need this one either."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 2,
    "penalty": 0,
    "teaches": "A long answer that says \"the heat is trapped\" four times. That is ignored every time.",
    "text": [
     "Nobody likes a cold drink, so it is important that a cup like this is designed well. The cup has a lid on the top, {x1:so the heat is trapped inside it}. The sides have a gap in them called a vacuum, so the heat is trapped by that as well. {2:There are no particles in a vacuum}, which is why it is used. {4:The lid is made of plastic because plastic is a good insulator.} {x7:The metal is shiny, and shiny metal is a good conductor}, and it also makes the cup look nice. All of these things work together so that the heat is trapped. This is why the drink stays hot for a long time, because the heat is trapped in the cup."
    ],
    "why": [
     [
      [
       1
      ],
      "\"Heat is trapped\" is ignored. \"The cup **slows down the transfer of energy to the surroundings**\" would score."
     ],
     [
      [
       3
      ],
      "It doesn't say what the vacuum does. Add \"so it **stops conduction**\"."
     ],
     [
      [
       5,
       6
      ],
      "It never says that air is trapped, or that convection is reduced."
     ],
     [
      [
       7
      ],
      "The shiny inner surface matters because it is **a poor absorber of infrared radiation**."
     ],
     [
      [
       8,
       9
      ],
      "It never mentions radiation."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "The cup slows down the transfer of energy from the drink to the surroundings.",
    [
     1
    ]
   ],
   [
    "The vacuum contains no particles.",
    [
     2
    ]
   ],
   [
    "So there is no conduction through the vacuum in the sides.",
    [
     3
    ]
   ],
   [
    "The plastic lid is a poor conductor.",
    [
     4
    ]
   ],
   [
    "The lid traps air above the drink.",
    [
     5
    ]
   ],
   [
    "This reduces convection and evaporation from the surface of the drink.",
    [
     6
    ]
   ],
   [
    "The shiny inner surface is a poor absorber of infrared radiation, and reflects it back towards the drink.",
    [
     7
    ]
   ],
   [
    "The shiny outer surface is a poor emitter of infrared radiation.",
    [
     8
    ]
   ],
   [
    "So less energy is transferred to the surroundings by radiation.",
    [
     9
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2506-R-Q9aii",
  "idea": "Energy stores and transfers",
  "paper": "June 2025, Paper 1PR, Question 9(a)(ii)",
  "star": [
   "S30"
  ],
  "topic": 4,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2506-R/Q9a-fig1",
    "Three diagrams of a spring hanging from a nail. Diagram 1: no weight. Diagram 2: longer, with a weight on it. Diagram 3: longest, with the weight pulled down."
   ]
  ],
  "q": [
   "The diagrams show a spring hanging from a nail.",
   "",
   "- diagram 1 shows the spring with no weight added",
   "- diagram 2 shows the spring stationary, after a weight has been added",
   "- diagram 3 shows the spring after the weight has been pulled down",
   "",
   "@fig",
   "",
   "The spring is released from the position shown in diagram 3.",
   "",
   "Describe the energy transfers that take place until the spring stops vibrating."
  ],
  "rule": "Any six from these eight.",
  "after": [
   "Points 1 to 3 can also be scored as: elastic energy converted to kinetic (on the way up), elastic energy converted to gravitational (on the way up), kinetic energy converted to gravitational (after the midway point)."
  ],
  "of": 6,
  "caps": [],
  "heads": {},
  "points": {
   "1": "elastic energy (store) decreases (on way up)",
   "2": "kinetic energy (store) increases (on way up)",
   "3": "gravitational (store) increases (on way up)",
   "4": "idea of process reversing as mass moves downwards",
   "5": "energy transferred mechanically",
   "6": "idea of amplitude of oscillations decreasing over time (allow \"slowing down\" to mean \"max speed decreasing\", allow reduction in total energy of mass/spring)",
   "7": "(eventually all) energy is transferred to thermal store of spring/surroundings (condone heat for thermal)",
   "8": "(mechanically) by friction between spring and surroundings"
  },
  "walk": {
   "1": {
    "no": "The stretched spring has energy in its elastic store.",
    "yes": "The energy in the elastic store decreases as the weight moves up.",
    "why": "A transfer is a change, so say whether the energy in the store increases or decreases."
   },
   "3": {
    "one": "As the weight moves up, energy is transferred from the elastic store to the kinetic store and the gravitational store.",
    "for": "1, 2 and 3"
   },
   "6": {
    "no": "The weight slows down as it gets near the top.",
    "yes": "The amplitude of the vibrations decreases over time.",
    "why": "The weight slows down near the top of every vibration, even the first. This point is about what changes from one vibration to the next."
   },
   "7": {
    "one": "Friction with the air transfers the energy to the thermal store of the surroundings.",
    "for": "7 and 8"
   }
  },
  "er": "The first three points were within everyone's reach. The later ones needed what happens over time.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 3,
    "penalty": 0,
    "teaches": "It describes the first trip up very well, then stops. The question says \"until the spring stops vibrating\".",
    "text": [
     "- At the bottom, the spring is stretched, so it has energy in its elastic store.",
     "- When it is let go, {1:the energy in the elastic store decreases}.",
     "- {2:The energy in the kinetic store increases}, because the weight starts to move.",
     "- {3:The energy in the gravitational store increases}, because the weight gets higher.",
     "- When the weight gets to the top it stops for a moment.",
     "- {x6:Later on, the spring stops vibrating.}"
    ],
    "why": [
     [
      [
       4
      ],
      "Nothing about the way down. \"**On the way down, the transfers happen in reverse**\" would score."
     ],
     [
      [
       5
      ],
      "It never says that the energy is transferred mechanically."
     ],
     [
      [
       6
      ],
      "\"Stops\" is in the question. \"The amplitude of the vibrations **decreases**\" would score."
     ],
     [
      [
       7,
       8
      ],
      "It doesn't say where the energy ends up, or mention friction."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 5,
    "penalty": 0,
    "teaches": "A very good answer that goes straight from vibrating to stopped. It never says that the amplitude of the vibrations decreases.",
    "text": [
     "{1:As the weight moves up, energy is transferred from the elastic store of the spring} {2:to the kinetic store of the weight} and {3:to its gravitational store}. {4:On the way back down, these transfers happen in reverse.} This happens again each time the spring vibrates. When the spring has stopped, {7:the energy has been transferred to the thermal store of the surroundings}."
    ],
    "why": [
     [
      [
       5
      ],
      "It never says that the energy is transferred mechanically."
     ],
     [
      [
       6
      ],
      "It needs what happens over time. Add \"**the amplitude of the vibrations decreases**\"."
     ],
     [
      [
       8
      ],
      "It never mentions friction."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 1,
    "penalty": 0,
    "teaches": "Two general facts about energy don't describe this spring.",
    "text": [
     "- {2:As the weight moves up, it gains kinetic energy.}",
     "- Energy can't be created or destroyed.",
     "- {x7:Some energy is always wasted.}",
     "- This is called the conservation of energy."
    ],
    "why": [
     [
      [
       1
      ],
      "It never says where the kinetic energy came from. \"**The energy in the elastic store decreases**\" would score."
     ],
     [
      [
       3
      ],
      "It never mentions the gravitational store."
     ],
     [
      [
       4
      ],
      "Nothing about the way down."
     ],
     [
      [
       5,
       8
      ],
      "It never says that the energy is transferred mechanically, or mentions friction."
     ],
     [
      [
       6
      ],
      "It never says that the amplitude of the vibrations decreases."
     ],
     [
      [
       7
      ],
      "Wasted isn't a store. \"Energy is transferred to **the thermal store of the surroundings**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "As the weight moves up, the energy in the elastic store of the spring decreases.",
    [
     1
    ]
   ],
   [
    "The energy in the kinetic store of the weight increases at first.",
    [
     2
    ]
   ],
   [
    "The energy in its gravitational store increases as it gets higher.",
    [
     3
    ]
   ],
   [
    "The energy is transferred mechanically, by forces.",
    [
     5
    ]
   ],
   [
    "As the weight moves back down, the transfers happen in reverse.",
    [
     4
    ]
   ],
   [
    "The amplitude of the vibrations decreases over time.",
    [
     6
    ]
   ],
   [
    "This is because of friction between the moving spring and the air.",
    [
     8
    ]
   ],
   [
    "In the end, all the energy from the vibrations has been transferred to the thermal store of the spring and the surroundings.",
    [
     7
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2511-Q11",
  "idea": "Convection",
  "paper": "November 2025, Paper 1P, Question 11",
  "star": [
   "S32"
  ],
  "topic": 4,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2511/Q11-fig1",
    "A box with two open tubes in the top, tube A and tube B. A lit candle is inside the box under tube B. Arrows show smoke moving down into the box through tube A."
   ]
  ],
  "q": [
   "The diagram shows apparatus that can be used to demonstrate convection currents.",
   "",
   "@fig",
   "",
   "The apparatus consists of a box with two tubes, A and B, that allow air to enter and leave the box.",
   "",
   "During the demonstration, a candle is placed inside the box directly underneath tube B.",
   "",
   "A source of smoke is placed above tube A.",
   "",
   "Using ideas about convection, explain why the smoke moves down into the box through tube A.",
   "",
   "You may add to the diagram to help your answer."
  ],
  "rule": "Any five from these six.",
  "after": [],
  "of": 5,
  "caps": [],
  "heads": {},
  "points": {
   "1": "idea that **air** is heated (by candle under tube B) (allow **air** particles move faster / gain KE, ignore smoke is heated)",
   "2": "(heated) **air** expands (allow **air** particles move further apart, ignore particles expand)",
   "3": "density of (heated) **air** decreases (ignore particle density decreases)",
   "4": "**hot air** rises through tube B",
   "5": "idea that **cool air** is drawn in (through tube A to replace air that has left box) (ignore smoke moving through tube A)",
   "6": "idea that the process repeats"
  },
  "walk": {
   "1": {
    "report": "Very often, students described the smoke and not the air. Some treated the smoke as the cause of the movement."
   },
   "2": {
    "no": "The air particles get bigger.",
    "yes": "The air expands, because its particles move further apart.",
    "why": "The particles stay the same size. Only the gaps between them increase."
   },
   "3": {
    "one": "The density of the heated air decreases, so the hot air rises through tube B.",
    "for": "3 and 4"
   },
   "6": {
    "report": "Only a small number of students said that the process repeats."
   }
  },
  "er": "Many described the smoke and not the air. Only a few said that the process repeats.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "It is the air that expands, and its density decreases. The particles stay the same size, and the smoke is only carried along.",
    "text": [
     "{1:The candle heats the air above it.} {x2:The particles expand} and {x3:the smoke becomes less dense}. {4:The hot air goes up and out through tube B.} {x5:Then the smoke goes down through tube A to fill the space that is left.}"
    ],
    "why": [
     [
      [
       2
      ],
      "Particles don't expand. Change it to \"**The air** expands\"."
     ],
     [
      [
       3
      ],
      "Change it to \"the density of **the air** decreases\"."
     ],
     [
      [
       5
      ],
      "The question already says the smoke goes down. \"**Cool air** is drawn in through tube A, and it carries the smoke with it\" would score."
     ],
     [
      [
       6
      ],
      "It never says that the process repeats."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 5,
    "penalty": 0,
    "teaches": "The whole cycle in four sentences, and every one of them is about the air.",
    "text": [
     "{1:The candle heats the air above it}, so {2:the air expands} and {3:its density decreases}. {4:The hot air rises through tube B.} {5:Cool air is drawn in through tube A to replace it}, and this carries the smoke down with it. {6:This keeps repeating while the candle is burning.}"
    ],
    "why": []
   },
   {
    "letter": "B",
    "mark": 3,
    "penalty": 0,
    "teaches": "\"Hot air rises\" is what happens, not why. The reason is the density.",
    "text": [
     "- {1:The candle heats the air in the box under tube B.}",
     "- {4:The hot air rises through tube B.}",
     "- {5:Cool air comes in through tube A to replace it.}",
     "- The cool air carries the smoke down with it.",
     "- This is how convection works."
    ],
    "why": [
     [
      [
       2
      ],
      "It never says that the hot **air expands**."
     ],
     [
      [
       3
      ],
      "It never says why the hot air rises. Add \"because **the hot air is less dense**\"."
     ],
     [
      [
       6
      ],
      "It never says that the process repeats."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "The candle heats the air under tube B.",
    [
     1
    ]
   ],
   [
    "The heated air expands.",
    [
     2
    ]
   ],
   [
    "So the density of the hot air decreases, and it is less dense than the cool air around it.",
    [
     3
    ]
   ],
   [
    "The hot air rises out of the box through tube B.",
    [
     4
    ]
   ],
   [
    "Cool, denser air is drawn in through tube A to replace it, and this carries the smoke down with it.",
    [
     5
    ]
   ],
   [
    "This air is heated by the candle in turn, so the process keeps repeating.",
    [
     6
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2406-Q3a",
  "idea": "Infrared radiation and surfaces",
  "paper": "June 2024, Paper 2P, Question 3(a)",
  "star": [
   "S33"
  ],
  "topic": 4,
  "only": "4PH1",
  "figs": [
   [
    "IG-PH-2P-2406/Q3a-fig1",
    "A photograph of a silver bottle, a black bottle, an infrared heater on a stand and two thermometers."
   ]
  ],
  "q": [
   "A student investigates how much infrared radiation is absorbed by different surfaces.",
   "",
   "The photograph shows some of the equipment available to the student.",
   "",
   "@fig",
   "",
   "The student pours some water into each bottle.",
   "",
   "Describe a method the student could use to investigate how the colour of the bottle affects the amount of infrared radiation absorbed by the bottle.",
   "",
   "You may draw a diagram to help your answer."
  ],
  "rule": "Any six from these eight.",
  "after": [],
  "of": 6,
  "caps": [],
  "heads": {},
  "points": {
   "1": "idea of equal volume of water in each bottle",
   "2": "place both bottles an equal distance from the heater",
   "3": "idea of same heater output for both bottles (condone have \"heater setting\" the same)",
   "4": "same starting temperature of water in both bottles (allow \"measure initial temp of water\")",
   "5": "measure temperature of water in both bottles after a given time (allow measure time for a given temperature change)",
   "6": "repeat investigation (more than once), i.e. the candidate has shown they understand that both bottles have been measured more than once",
   "7": "calculate a mean (condone average)",
   "8": "safety guidance to avoid the hazard of burn/scald/electrocution, e.g. take care to avoid burns from heater, clean up water spillages"
  },
  "walk": {
   "1": {
    "one": "Pour 200 cm³ of water at 20 °C into each bottle.",
    "for": "1 and 4"
   },
   "2": {
    "no": "Put both bottles close to the heater.",
    "yes": "Put both bottles 20 cm from the heater.",
    "why": "“Close” could be two different distances. Give one distance, or say that it is the same."
   },
   "5": {
    "no": "See which bottle gets hotter.",
    "yes": "After 10 minutes, measure the temperature of the water in both bottles.",
    "why": "Say what you measure and when."
   },
   "6": {
    "report": "Students who didn’t use both bottles couldn’t get the marks for repeats and a mean."
   },
   "8": {
    "no": "Be careful when you use the heater.",
    "yes": "Don’t touch the heater, because it could burn you.",
    "why": "Name the danger, and say how you would avoid it."
   }
  },
  "er": "Control variables were often missed. Without both bottles, the marks for repeats and a mean can't be scored.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 3,
    "penalty": 0,
    "teaches": "Saying the same thing four ways is still one point. Look for a different variable to control.",
    "text": [
     "- {1:Put the same amount of water in the black bottle and the silver bottle.}",
     "- Use a measuring cylinder so that they have equal volumes.",
     "- {x2:Put both of the bottles in front of the infrared heater.}",
     "- {3:Use the same heater setting for both bottles.}",
     "- It is important to keep the amount of water the same for both.",
     "- {5:Measure the temperature of the water in both bottles after 10 minutes.}",
     "- See which bottle has got hotter.",
     "- If one bottle had more water in it, it wouldn't be a fair test."
    ],
    "why": [
     [
      [
       2
      ],
      "It needs the distance. Change it to \"**the same distance** from the infrared heater\"."
     ],
     [
      [
       4
      ],
      "It never checks the starting temperature of the water."
     ],
     [
      [
       6,
       7
      ],
      "There are no repeats and no mean."
     ],
     [
      [
       8
      ],
      "There is no safety point."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 6,
    "penalty": 0,
    "teaches": "Fair, repeated and safe. It makes seven points, and six is the most it can score.",
    "text": [
     "- {1:Pour 200 cm³ of water into each bottle.}",
     "- {2:Place both bottles 20 cm from the heater.}",
     "- {4:Check that the water in both bottles starts at the same temperature.}",
     "- Switch on the heater, and {5:measure the temperature of the water in both bottles after 10 minutes}.",
     "- {6:Repeat the whole investigation twice more with both bottles}, and {7:calculate the mean temperature rise for each one}.",
     "- {8:Don't touch the heater, because it could burn you.}"
    ],
    "why": [
     [
      [
       3
      ],
      "It never says that the heater setting stays the same. It didn't need this mark."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 2,
    "penalty": 0,
    "teaches": "The question is about colour, so you need two colours. One bottle gives you nothing to compare.",
    "text": [
     "Fill the black bottle with water and put it 20 cm in front of the infrared heater. {4:Measure the temperature of the water at the start.} Switch the heater on for 10 minutes, and {x5:then measure the temperature of the water again}. If it has increased, this shows that the black bottle has absorbed infrared radiation. {x6:Do this three times and work out the mean.} {8:The heater gets very hot, so keep your hands away from it or you could get burned.}"
    ],
    "why": [
     [
      [
       1,
       2,
       3
      ],
      "There is only one bottle, so nothing is being kept the same for both."
     ],
     [
      [
       5
      ],
      "It has to be **both bottles**."
     ],
     [
      [
       6,
       7
      ],
      "Repeats and a mean only count if **both bottles** are tested."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Pour the same volume of water into each bottle.",
    [
     1
    ]
   ],
   [
    "Place both bottles the same distance from the heater.",
    [
     2
    ]
   ],
   [
    "Use the same heater setting for both bottles.",
    [
     3
    ]
   ],
   [
    "Make sure that the water in both bottles starts at the same temperature.",
    [
     4
    ]
   ],
   [
    "Measure the temperature of the water in both bottles after 10 minutes.",
    [
     5
    ]
   ],
   [
    "Repeat the whole investigation at least twice more with both bottles.",
    [
     6
    ]
   ],
   [
    "Calculate the mean temperature rise for each bottle.",
    [
     7
    ]
   ],
   [
    "Don't touch the heater when it is on or cooling down, because it could burn you.",
    [
     8
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2311-Q3a",
  "idea": "Specific heat capacity",
  "paper": "November 2023, Paper 2P, Question 3(a)",
  "star": [
   "S77"
  ],
  "topic": 5,
  "only": "4PH1",
  "figs": [
   [
    "IG-PH-2P-2311/Q3-fig1",
    "An electrical heater and a thermometer in a beaker of water, with a lid and insulating material round the beaker. The heater is connected to a 12 V supply with an ammeter and a voltmeter."
   ]
  ],
  "q": [
   "The diagram shows some apparatus that can be used to determine the specific heat capacity of water.",
   "",
   "@fig",
   "",
   "Describe how a student could use this apparatus to determine the specific heat capacity of water.",
   "",
   "Include details of any additional equipment needed in your answer."
  ],
  "rule": "Any five from 1 to 10, plus one from 11 and 12.",
  "after": [
   "For points 1 and 2, Pearson also allows measuring the volume of water with a measuring cylinder and multiplying by the density."
  ],
  "of": 6,
  "caps": [
   [
    [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ],
    5
   ],
   [
    [
     11,
     12
    ],
    1
   ]
  ],
  "heads": {
   "11": "And one from"
  },
  "points": {
   "1": "idea of mass of water = [mass of water and cup] − [mass of cup] (accept zeroing balance with cup present)",
   "2": "mass found on balance (condone \"weighing scales\" or \"scales\", reject \"scale\")",
   "3": "time measured on timer/stopwatch/stopclock (accept idea of a fixed amount of time)",
   "4": "idea of finding temperature change, e.g. final temp − initial temp (accept idea of a defined temperature change, i.e. stop heating after a temp change of 20 degrees)",
   "5": "energy supplied = voltmeter reading × ammeter reading × time (accept E = VIt, accept use of joulemeter)",
   "6": "**whole experiment** repeated and averaged, i.e. get several values of c",
   "7": "water stirred (throughout)",
   "8": "keep taking temperature after heater switched off for max temp",
   "9": "plot a graph of temperature against time",
   "10": "find gradient of temperature-time graph",
   "11": "use of equation \"gradient = power of heater / (m × c)\" or rearrangement",
   "12": "rearrangement of formula sheet equation, i.e. c = energy supplied/(m × temp change)"
  },
  "walk": {
   "1": {
    "report": "Some students only wrote “measure the mass of water”, without saying how."
   },
   "2": {
    "one": "Put the empty beaker on a balance, set it to zero, then pour in the water and read its mass.",
    "for": "1 and 2"
   },
   "4": {
    "no": "Measure the temperature of the water after 10 minutes.",
    "yes": "Take the starting temperature away from the final temperature.",
    "why": "The equation needs the temperature change, and one reading can’t give you that."
   },
   "8": {
    "no": "Read the thermometer as soon as you switch off the heater.",
    "yes": "Switch off the heater, then wait for the highest reading on the thermometer.",
    "why": "The heater is still hot, so the water keeps warming for a short time."
   },
   "11": {
    "one": "Plot a graph of temperature against time, find its gradient, then use gradient = power ÷ (m × c).",
    "for": "9, 10 and 11"
   }
  },
  "er": "Good answers named a balance, used E = V × I × t and showed how to calculate the specific heat capacity. \"Measure the mass\" doesn't say how.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 4,
    "penalty": 0,
    "teaches": "Repeating one reading isn't repeating the experiment. It also has to show how the results give the specific heat capacity.",
    "text": [
     "{1:Put the empty beaker on a balance and set it to zero.} Pour in the water and {2:read its mass from the balance}. Put the lid on, switch on the heater and {3:use a stopwatch to time 10 minutes}. Write down the readings on the voltmeter and the ammeter. {5:The energy supplied is voltage × current × time.} {x6:Read the thermometer three times and take an average so that the temperature is accurate.} {x12:Then use all of these results to work out the specific heat capacity.}"
    ],
    "why": [
     [
      [
       4
      ],
      "It never finds a temperature change. \"**Take the starting temperature away from the final temperature**\" would score."
     ],
     [
      [
       6
      ],
      "Change it to \"Repeat **the whole experiment** and find the average\"."
     ],
     [
      [
       7
      ],
      "It never stirs the water."
     ],
     [
      [
       8
      ],
      "It doesn't keep watching the thermometer after the heater is switched off."
     ],
     [
      [
       9,
       10
      ],
      "There is no graph."
     ],
     [
      [
       11,
       12
      ],
      "It has to show how. \"**c = energy ÷ (mass × temperature change)**\" would score."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 6,
    "penalty": 0,
    "teaches": "Long, but every sentence does a job.",
    "text": [
     "{2:Put the empty beaker on a balance} and write down its mass. Add the water, put the beaker back on the balance, and {1:subtract the two readings to find the mass of the water}. Put the lid and the insulating material on, and write down the starting temperature. Switch on the heater and {3:start a stopwatch}. {7:Stir the water all the time} so that it is all at the same temperature, and write down the readings on the voltmeter and the ammeter. After 10 minutes, switch off the heater but {8:keep watching the thermometer until it reaches its highest temperature}. {4:Take the starting temperature away from the highest temperature to find the temperature change.} {5:Calculate the energy supplied using E = V × I × t.} {12:Then c = energy supplied ÷ (mass × temperature change).} {6:Repeat the whole experiment and find the mean value of c.}"
    ],
    "why": [
     [
      [
       9,
       10,
       11
      ],
      "It doesn't use a graph. This is the other way to do it, so it didn't need these."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 2,
    "penalty": 0,
    "teaches": "A list of measurements isn't a method. Say what you measure with and what you do with it.",
    "text": [
     "- {x2:Find the mass of the water with a scale.}",
     "- {3:Time it with a stopwatch.}",
     "- {x4:Measure the temperature.}",
     "- {5:E = V × I × t.}",
     "- {x6:Repeat.}",
     "- {x12:Use the formula to find c.}"
    ],
    "why": [
     [
      [
       1
      ],
      "It doesn't say how to find the mass of the water on its own, without the beaker."
     ],
     [
      [
       2
      ],
      "\"A scale\" is rejected. Change it to \"**a balance**\"."
     ],
     [
      [
       4
      ],
      "\"Measure the temperature **at the start and at the end, and find the change**\" would score."
     ],
     [
      [
       6
      ],
      "\"Repeat **the whole experiment and find the mean**\" would score."
     ],
     [
      [
       7,
       8
      ],
      "It never stirs the water, or waits for the highest temperature."
     ],
     [
      [
       9,
       10
      ],
      "There is no graph."
     ],
     [
      [
       11,
       12
      ],
      "Which formula? \"**c = energy ÷ (mass × temperature change)**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Find the mass of the empty beaker, then the mass of the beaker and water, and subtract to get the mass of the water.",
    [
     1
    ]
   ],
   [
    "Use a balance for this.",
    [
     2
    ]
   ],
   [
    "Put the lid and the insulating material on, and record the starting temperature of the water.",
    []
   ],
   [
    "Switch on the heater and start a stopwatch. Record the readings on the voltmeter and the ammeter.",
    [
     3
    ]
   ],
   [
    "Stir the water throughout, so that it is all at the same temperature.",
    [
     7
    ]
   ],
   [
    "After 10 minutes, switch off the heater. Keep watching the thermometer until it reaches its highest temperature.",
    [
     8
    ]
   ],
   [
    "Temperature change = highest temperature − starting temperature.",
    [
     4
    ]
   ],
   [
    "Energy supplied = voltage × current × time.",
    [
     5
    ]
   ],
   [
    "c = energy supplied ÷ (mass × temperature change).",
    [
     12
    ]
   ],
   [
    "Repeat the whole experiment and calculate the mean value of c.",
    [
     6
    ]
   ],
   [
    "Another way to earn points 9, 10 and 11: plot a graph of temperature against time (9), find its gradient (10), then use gradient = power of heater ÷ (m × c) (11).",
    null
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2406-R-Q5a",
  "idea": "Density",
  "paper": "June 2024, Paper 1PR, Question 5(a)",
  "star": [
   "S38"
  ],
  "topic": 5,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2406-R/Q5-fig1",
    "A photograph of a pile of small rocks."
   ]
  ],
  "q": [
   "A student needs to determine the density of some small rocks that appear to all be made of the same material.",
   "",
   "@fig",
   "",
   "The student decides to measure the mass and the volume of each rock.",
   "",
   "Describe a method the student could use to accurately determine the mass and the volume of each rock.",
   "",
   "You may draw a diagram to help your answer."
  ],
  "rule": "One mark each for 1 and 2, plus any three from 3 to 11.",
  "after": [],
  "of": 5,
  "caps": [
   [
    [
     3,
     4,
     5,
     6,
     7,
     8,
     9,
     10,
     11
    ],
    3
   ]
  ],
  "heads": {
   "3": "Plus any three from"
  },
  "points": {
   "1": "use balance to measure mass (allow (weighing) scales, reject scale)",
   "2": "use of measuring cylinder to measure volume",
   "3": "ensure balance reads zero before placing rock",
   "4": "ensure balance is on a level surface",
   "5": "ensure rock is dry when measuring its mass (allow measure mass before volume)",
   "6": "recording volume before rock added to water (or fill displacement can to \"top\" or \"spout\" / eq)",
   "7": "finding difference in volume of water after rock added (or catch displaced volume when rock added)",
   "8": "ensure rock is fully submerged",
   "9": "ensure no water is spilt / all water collected by measuring cylinder",
   "10": "read measuring cylinder at eye level / on a level surface (ignore unqualified reference to \"avoid parallax\")",
   "11": "read to bottom of water meniscus"
  },
  "walk": {
   "2": {
    "no": "Put the rock in a full displacement can and collect the water that comes out.",
    "yes": "Put the rock in a full displacement can and collect the water that comes out in a measuring cylinder.",
    "why": "Name what you measure the volume with. Some students left it out."
   },
   "5": {
    "no": "Find the volume of the rock, then find its mass.",
    "yes": "Find the mass of the rock first, while it is dry.",
    "why": "Water left on the rock would make the mass too big."
   },
   "7": {
    "no": "Read the volume when the rock is in the water.",
    "yes": "Take the first volume away from the volume with the rock in.",
    "why": "The reading with the rock in is the volume of the water and the rock together."
   },
   "8": {
    "one": "Lower the rock in slowly on a thread until it is completely covered, so that no water splashes out.",
    "for": "8 and 9"
   }
  },
  "er": "Some left out the measuring cylinder, or gave only vague precautions such as avoiding parallax.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 4,
    "penalty": 0,
    "teaches": "\"Avoid parallax\" says what to avoid, not how. Say where to put your eye.",
    "text": [
     "- {2:Pour some water into a measuring cylinder.}",
     "- {6:Write down the volume of the water before you put the rock in.}",
     "- Put the rock in gently and write down the new volume.",
     "- {7:Take the first volume away from the second to get the volume of the rock.}",
     "- {x10:Avoid parallax when you do this.}",
     "- Then take the rock out and {1:find its mass on a balance}.",
     "- Do the same for all of the other rocks."
    ],
    "why": [
     [
      [
       3,
       4
      ],
      "It never says that the balance reads zero or is on a level surface."
     ],
     [
      [
       5
      ],
      "The rock is wet by now. Add \"**dry the rock first**\", or measure the mass before the volume."
     ],
     [
      [
       8
      ],
      "It never says that the rock is fully under the water."
     ],
     [
      [
       9,
       11
      ],
      "Nothing about spilling water or reading from the bottom of the meniscus."
     ],
     [
      [
       10
      ],
      "Change it to \"**Read the measuring cylinder at eye level**\"."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 2,
    "penalty": 0,
    "teaches": "The question asks how to measure the mass and the volume. Calculating the density comes later, and isn't asked for.",
    "text": [
     "Density tells you how much mass there is in each cubic centimetre of something. To work it out, you need the mass and the volume. {x2:First put the rock in some water to find its volume.} Then {1:find the mass of the rock using a balance}, and {3:make sure that the balance reads zero before you put the rock on it}. When you have both of the numbers, use density = mass ÷ volume. For example, if the mass is 50 g and the volume is 20 cm³, the density is 50 ÷ 20 = 2.5 g/cm³. If all of the rocks have the same density then they could be made of the same material. Water has a density of 1 g/cm³, so these rocks would sink."
    ],
    "why": [
     [
      [
       2
      ],
      "It never says what the volume is measured with. \"Put the rock in **a measuring cylinder** of water\" would score."
     ],
     [
      [
       4
      ],
      "It never says that the balance is on a level surface."
     ],
     [
      [
       5
      ],
      "The rock is wet when its mass is measured."
     ],
     [
      [
       6,
       7,
       8
      ],
      "It never says how the water gives you the volume. \"**Find the difference between the volume before and after**\" would score point 7."
     ],
     [
      [
       9,
       10,
       11
      ],
      "Nothing about spilling water, eye level or the meniscus."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 5,
    "penalty": 0,
    "teaches": "Two instruments, then the practical details. That is where three of the five marks are.",
    "text": [
     "- Dry the rock and {1:measure its mass on a balance}. {5:The rock must be dry} so that you don't include the mass of any water.",
     "- {2:Half fill a measuring cylinder with water} and {6:write down the volume}.",
     "- Lower the rock in on a thread {8:until it is completely under the water}.",
     "- {7:Write down the new volume, and subtract the first volume from it.}"
    ],
    "why": [
     [
      [
       3,
       4,
       9,
       10,
       11
      ],
      "These are all good details, but that part is already full."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Put the balance on a level surface.",
    [
     4
    ]
   ],
   [
    "Check that it reads zero before you put the rock on it.",
    [
     3
    ]
   ],
   [
    "Make sure that the rock is dry, and measure its mass before its volume.",
    [
     5
    ]
   ],
   [
    "Use the balance to measure the mass of the rock.",
    [
     1
    ]
   ],
   [
    "Part fill a measuring cylinder with water.",
    [
     2
    ]
   ],
   [
    "Record the volume of the water.",
    [
     6
    ]
   ],
   [
    "Lower the rock in gently on a thread, so that no water is spilt.",
    [
     9
    ]
   ],
   [
    "Make sure that the rock is fully under the water.",
    [
     8
    ]
   ],
   [
    "Record the new volume. The difference between the two volumes is the volume of the rock.",
    [
     7
    ]
   ],
   [
    "Read the measuring cylinder at eye level.",
    [
     10
    ]
   ],
   [
    "Read from the bottom of the meniscus.",
    [
     11
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2011-R-Q13b",
  "idea": "Pressure, volume and temperature of gases",
  "paper": "November 2020, Paper 1PR, Question 13(b)",
  "star": [
   "S43",
   "S44"
  ],
  "topic": 5,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2011-R/Q13-fig1",
    "Photograph 1: an open conical flask."
   ],
   [
    "IG-PH-1P-2011-R/Q13-fig2",
    "Photograph 2: a boiled egg without its shell, resting on top of the flask."
   ],
   [
    "IG-PH-1P-2011-R/Q13-fig3",
    "Photograph 3: the egg has moved part of the way down into the neck of the flask."
   ]
  ],
  "q": [
   "This question is about pressure in gases.",
   "",
   "Photograph 1 shows an open conical flask containing air. The air in the flask is heated to a temperature of 85 °C.",
   "",
   "Photograph 2 shows a boiled egg, without its shell, placed in the top of the conical flask containing hot air.",
   "",
   "The flask is no longer being heated. The egg seals the flask so that no air escapes.",
   "",
   "Photograph 3 shows the egg and the flask a short time later.",
   "",
   "@fig",
   "",
   "Explain why the egg moves down into the flask and then stops moving.",
   "",
   "Refer to ideas about pressure in your answer."
  ],
  "rule": "Any four from these nine.",
  "after": [],
  "of": 4,
  "caps": [],
  "heads": {},
  "points": {
   "1": "air in flask cools",
   "2": "molecules in flask slow down / kinetic energy of molecules reduces",
   "3": "pressure inside flask decreases (as temperature decreases)",
   "4": "pressure outside flask greater than inside / eq",
   "5": "resultant force (from air) pushes egg down the neck of the flask (allow \"stretches egg\")",
   "6": "volume of air in flask decreases as the egg moves down",
   "7": "(so) pressure inside flask increases (as volume decreases)",
   "8": "(eventually) pressure inside and outside balance (allow higher level arguments including weight of egg, friction with neck, etc.)",
   "9": "(so) resultant force is now zero (so egg stops moving down)"
  },
  "walk": {
   "3": {
    "report": "Many students ignored the line in the question that says no air escapes. The pressure decreases because the air cools, not because there is less air."
   },
   "5": {
    "no": "The low pressure in the flask sucks the egg in.",
    "yes": "The air outside pushes harder than the air inside, so there is a resultant force down on the egg.",
    "why": "Air can only push. The downward push of the air outside is constant, and the upward push of the air inside decreases as it cools."
   },
   "7": {
    "one": "As the egg moves in, the volume of the air in the flask decreases, so its pressure increases.",
    "for": "6 and 7"
   },
   "9": {
    "one": "The egg stops when the pressures inside and outside are equal, because there is then no resultant force on it.",
    "for": "8 and 9"
   }
  },
  "er": "Many ignored the line in the question that says no air escapes.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 2,
    "penalty": 0,
    "teaches": "It explains one step twice. It never says why the pressure is lower inside, or why the egg stops.",
    "text": [
     "{4:The pressure outside the flask is greater than the pressure inside it.} {5:This gives a resultant force on the egg, which pushes it down into the neck of the flask.} The egg is soft without its shell, so it can change shape and fit through the narrow part. It is the pressure difference that makes the egg move and not the heat. {x9:After a while the egg stops moving, because it has gone as far as it can.}"
    ],
    "why": [
     [
      [
       1,
       2,
       3
      ],
      "It doesn't say why the pressure inside is lower. \"**The air in the flask cools**, so its pressure decreases\" would score points 1 and 3."
     ],
     [
      [
       6,
       7
      ],
      "It never says that the volume of the air in the flask decreases."
     ],
     [
      [
       8,
       9
      ],
      "\"As far as it can\" isn't a reason. \"**The pressures balance**, so the resultant force is zero\" would score both."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 4,
    "penalty": 0,
    "teaches": "A chain of cause and effect: why it moves, then why it stops. It makes seven points, and four is the most it can score.",
    "text": [
     "{1:The air in the flask cools}, so {3:its pressure decreases}. {4:The pressure outside is now greater than the pressure inside}, so {5:there is a resultant force that pushes the egg down}. {6:As the egg moves in, the volume of the air in the flask decreases}, so {7:its pressure increases}. {9:The egg stops when the resultant force on it is zero.}"
    ],
    "why": [
     [
      [
       2
      ],
      "Nothing about the molecules. It didn't need this mark."
     ],
     [
      [
       8
      ],
      "It never says that the pressures balance. It didn't need this one either."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 1,
    "penalty": 0,
    "teaches": "Read the question again: no air escapes. Nothing is sucked either. The air outside pushes.",
    "text": [
     "- {1:The air in the flask cools down}, because it isn't being heated any more.",
     "- {x3:Some of the air escapes round the sides of the egg.}",
     "- This leaves an empty space inside the flask.",
     "- {x5:The empty space sucks the egg down into the flask.}",
     "- {x9:The egg stops moving when it has gone far enough.}"
    ],
    "why": [
     [
      [
       2
      ],
      "Nothing about the molecules slowing down."
     ],
     [
      [
       3
      ],
      "No air escapes. \"The air cools, so **its pressure decreases**\" would score."
     ],
     [
      [
       4
      ],
      "It never compares the pressures inside and outside."
     ],
     [
      [
       5
      ],
      "An empty space can't pull. \"The higher pressure outside gives **a resultant force that pushes the egg down**\" would score."
     ],
     [
      [
       6,
       7
      ],
      "It never says that the volume of the air in the flask decreases."
     ],
     [
      [
       8,
       9
      ],
      "\"Far enough\" isn't a reason. \"**The resultant force is now zero**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "The air in the flask cools.",
    [
     1
    ]
   ],
   [
    "The molecules of the air slow down, so they hit the walls less hard and less often.",
    [
     2
    ]
   ],
   [
    "So the pressure inside the flask decreases.",
    [
     3
    ]
   ],
   [
    "The pressure outside the flask is now greater than the pressure inside.",
    [
     4
    ]
   ],
   [
    "The downward force from the air outside is constant and the upward force from the air inside has decreased, so there is a resultant force downwards. This pushes the egg into the neck.",
    [
     5
    ]
   ],
   [
    "As the egg moves down, the volume of the air in the flask decreases.",
    [
     6
    ]
   ],
   [
    "This makes the pressure inside increase again.",
    [
     7
    ]
   ],
   [
    "The egg stops when the pressures inside and outside balance.",
    [
     8
    ]
   ],
   [
    "There is then no resultant force on it.",
    [
     9
    ]
   ],
   [
    "The weight of the egg and the friction with the neck also act on the egg, so the two pressures don't have to be exactly equal when it stops. You don't need this for the marks.",
    null
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2206-R-Q4d",
  "idea": "Particles in solids, liquids and gases",
  "paper": "June 2022, Paper 2PR, Question 4(d)",
  "star": [
   "S76"
  ],
  "topic": 5,
  "only": "4PH1",
  "figs": [],
  "q": [
   "When water boils, the liquid water becomes a gas called steam.",
   "",
   "Describe the changes in arrangement and motion of the molecules in liquid water and the molecules in steam."
  ],
  "rule": "One mark for each point. Allow \"particles\" for \"molecules\".",
  "after": [],
  "of": 4,
  "caps": [],
  "heads": {
   "1": "Arrangement (ignore random/irregular arrangement for liquid and gas)",
   "3": "Motion"
  },
  "points": {
   "1": "idea that liquid has molecules that are close together",
   "2": "idea that gas has (widely) spaced molecules",
   "3": "idea that liquid has molecules that move/slide past each other",
   "4": "idea that gas has molecules that move {faster/freely/randomly/straight lines}"
  },
  "walk": {
   "1": {
    "no": "The molecules in liquid water have a random arrangement.",
    "yes": "The molecules in liquid water are close together.",
    "why": "The arrangement is random in steam as well, so that doesn’t show a change."
   },
   "2": {
    "no": "The steam spreads out to fill its container.",
    "yes": "The molecules in steam are far apart.",
    "why": "The first one describes the steam. The question asks about its molecules."
   },
   "3": {
    "no": "The molecules in liquid water vibrate.",
    "yes": "The molecules in liquid water slide past each other.",
    "why": "Vibrating in one place describes a solid."
   },
   "4": {
    "no": "The molecules in steam collide with the walls of the container.",
    "yes": "The molecules in steam move freely in all directions.",
    "why": "Collisions explain gas pressure. This question asks how the molecules move."
   }
  },
  "er": "\"Surprisingly challenging.\" Many wrote about bonding, or described the substance instead of the molecules.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 1,
    "penalty": 0,
    "teaches": "It describes water and steam, not their molecules. Check the words in the question: arrangement and motion.",
    "text": [
     "When water boils it changes from a liquid into a gas. Liquid water has a fixed volume and takes the shape of the bottom of its container. {x2:Steam has no fixed shape or volume, so it fills the whole container.} Each water molecule is made of two hydrogen atoms and one oxygen atom, which are joined by bonds. These bonds aren't broken when water boils, so steam is still water. {x3:The molecules in the liquid vibrate}, and heating the water gives them more energy. {4:The molecules in steam move around freely.}"
    ],
    "why": [
     [
      [
       1
      ],
      "It never says how the molecules in the liquid are arranged. \"**They are close together**\" would score."
     ],
     [
      [
       2
      ],
      "That describes the steam, not its molecules. \"The molecules in steam are **far apart**\" would score."
     ],
     [
      [
       3
      ],
      "That describes a solid. \"They **slide past each other**\" would score."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 4,
    "penalty": 0,
    "teaches": "Two states, and two things to say about each. That is four marks.",
    "text": [
     "In liquid water, {1:the molecules are close together} and touching each other. {3:They move by sliding past each other.} In steam, {2:the molecules are spaced far apart}, with large gaps between them. {4:They move freely and at random}, in straight lines between collisions."
    ],
    "why": []
   },
   {
    "letter": "C",
    "mark": 2,
    "penalty": 0,
    "teaches": "Two good points about steam, but the question asks for both.",
    "text": [
     "- When water boils, it becomes a gas.",
     "- {2:The molecules in steam are very far apart.}",
     "- {4:They move quickly in random directions.}",
     "- There are almost no forces between them.",
     "- {x1:This is very different from the molecules in liquid water.}"
    ],
    "why": [
     [
      [
       1
      ],
      "Different in what way? \"In liquid water, the molecules are **close together**\" would score."
     ],
     [
      [
       3
      ],
      "It never says how molecules in a liquid move. \"They **slide past each other**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Arrangement:",
    null
   ],
   [
    "In liquid water, the molecules are close together.",
    [
     1
    ]
   ],
   [
    "In steam, the molecules are far apart.",
    [
     2
    ]
   ],
   [
    "Motion:",
    null
   ],
   [
    "In liquid water, the molecules slide past each other.",
    [
     3
    ]
   ],
   [
    "In steam, the molecules move freely and at random, in straight lines between collisions.",
    [
     4
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2506-Q5",
  "idea": "The motor effect",
  "paper": "June 2025, Paper 1P, Question 5",
  "star": [
   "S48"
  ],
  "topic": 6,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2506/Q5-fig1",
    "A coil between the poles of two magnets. The ends of the coil connect to a split-ring commutator, which touches two brushes. Arrows show direct current going into one brush and out of the other."
   ]
  ],
  "q": [
   "The diagram shows a simple direct current (d.c.) electric motor.",
   "",
   "@fig",
   "",
   "Explain why the coil turns continuously when the motor is connected to a direct current supply. You should refer to the brushes and the split-ring commutator in your answer."
  ],
  "rule": "Any six from these seven.",
  "after": [],
  "of": 6,
  "caps": [],
  "heads": {},
  "points": {
   "1": "current/coil has magnetic field (allow coil becomes an electromagnet, allow electromagnetic field)",
   "2": "interaction between (magnetic) fields (allow (magnetic) fields overlap, ignore cutting of field, ignore current interacting with field)",
   "3": "(produces a) force on coil",
   "4": "brushes allow (sliding) contact between split ring/commutator/coil and (connecting) wires (allow idea that brushes allow the coil to spin without tangling wires, allow idea that brushes prevent circuit being broken / allow a current to always flow)",
   "5": "split ring/commutator reverses the direction of the current (in the coil) (allow idea of swapping negative and positive charges / terminals)",
   "6": "(which) reverses the direction of the force on (each side of) the coil",
   "7": "current/force is reversed every half turn (when coil is vertical)"
  },
  "walk": {
   "2": {
    "report": "Some students mixed up the motor with electromagnetic induction and wrote about cutting field lines. That is how a generator works."
   },
   "3": {
    "one": "The magnetic field of the coil interacts with the field of the magnets, which produces a force on the coil.",
    "for": "1, 2 and 3"
   },
   "4": {
    "no": "The brushes help the coil to turn.",
    "yes": "The brushes keep the coil connected to the supply while it turns.",
    "why": "“Help” doesn’t say how. Without the brushes, the circuit would be broken or the wires would twist."
   },
   "5": {
    "report": "Some students said that the current changes, and not that it is reversed. A current that increases has changed too, but it hasn’t reversed."
   },
   "6": {
    "no": "The commutator keeps the coil turning the same way.",
    "yes": "The commutator reverses the current, so the force on each side of the coil reverses too.",
    "why": "The first one is the result. The marks are for how it happens."
   }
  },
  "er": "Many said that the current \"changes\" and not that it is reversed. Some explained a generator and not a motor.",
  "off": false,
  "answers": [
   {
    "letter": "C",
    "mark": 3,
    "penalty": 0,
    "teaches": "\"Changes\" isn't enough. The current could change by increasing. It has to be reversed.",
    "text": [
     "{1:The current in the coil gives the coil its own magnetic field.} {2:The magnetic field of the coil interacts with the magnetic field of the permanent magnets.} {x3:This makes the coil start to spin.} {4:The brushes keep the split ring connected to the power supply while it is spinning.} {x5:The split-ring commutator changes the current in the coil so that it doesn't stop.} This means that the coil turns continuously in the same direction."
    ],
    "why": [
     [
      [
       3
      ],
      "It never mentions a force. \"This **produces a force on the coil**, so it spins\" would score."
     ],
     [
      [
       5
      ],
      "Change it to \"**reverses the direction of** the current\"."
     ],
     [
      [
       6
      ],
      "It never says that the force reverses."
     ],
     [
      [
       7
      ],
      "It never says that this happens every half turn."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 6,
    "penalty": 0,
    "teaches": "The full chain, with both reversals: the current, and then the force.",
    "text": [
     "- When there is a current in the coil, {1:the coil has a magnetic field around it}.",
     "- {2:This field interacts with the field of the permanent magnets.}",
     "- {3:This produces a force on each side of the coil}, one side up and the other side down, so the coil turns.",
     "- {4:The brushes keep sliding contact with the split ring as it turns}, so the coil stays connected to the supply without the wires twisting.",
     "- {7:Every half turn, when the coil is vertical}, {5:the split-ring commutator reverses the direction of the current in the coil}.",
     "- {6:This reverses the direction of the force on each side of the coil}, so the coil keeps turning the same way."
    ],
    "why": []
   },
   {
    "letter": "A",
    "mark": 1,
    "penalty": 0,
    "teaches": "This explains a generator. In a motor, a current goes in and a force comes out.",
    "text": [
     "- {x1:The power supply gives the coil a direct current.}",
     "- {x2:The coil cuts the magnetic field lines, which induces a voltage in the coil.}",
     "- {3:There is a force on the coil}, so it turns.",
     "- {x4:The brushes are made of carbon and they stay still.}",
     "- {x5:The split-ring commutator is needed because the motor uses direct current.}",
     "- The coil has momentum, so it carries on turning."
    ],
    "why": [
     [
      [
       1
      ],
      "It never says that the current in the coil has a **magnetic field**."
     ],
     [
      [
       2
      ],
      "\"Cutting\" the field is ignored. \"The coil's field **interacts with the field of the magnets**\" would score."
     ],
     [
      [
       4
      ],
      "It has to say what they do. \"The brushes **keep the split ring connected to the supply**\" would score."
     ],
     [
      [
       5
      ],
      "It has to say what it does. \"The commutator **reverses the direction of the current** in the coil\" would score."
     ],
     [
      [
       6
      ],
      "It never says that the force reverses."
     ],
     [
      [
       7
      ],
      "It never says that this happens every half turn."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "The current in the coil produces a magnetic field around the coil.",
    [
     1
    ]
   ],
   [
    "This field interacts with the field of the permanent magnets.",
    [
     2
    ]
   ],
   [
    "This produces a force on each side of the coil, one up and one down, so the coil turns.",
    [
     3
    ]
   ],
   [
    "The brushes keep contact with the split ring as it turns, so there is always a connection to the supply.",
    [
     4
    ]
   ],
   [
    "The split-ring commutator reverses the direction of the current in the coil.",
    [
     5
    ]
   ],
   [
    "It does this every half turn, when the coil is vertical.",
    [
     7
    ]
   ],
   [
    "This reverses the direction of the force on each side of the coil, so the coil keeps turning the same way.",
    [
     6
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2111-Q7",
  "idea": "The motor effect",
  "paper": "November 2021, Paper 1P, Question 7",
  "star": [
   "S48"
  ],
  "topic": 6,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2111/Q7-fig1",
    "A coil of wire on a paper tube. The tube fits over the middle pole of a magnet, which is a south pole, with north poles above and below it. The tube is attached to the loudspeaker cone. The coil is connected to an a.c. power supply."
   ]
  ],
  "q": [
   "The diagram shows the construction of a simple loudspeaker.",
   "",
   "@fig",
   "",
   "A coil of wire is wrapped around a paper tube attached to the loudspeaker cone.",
   "",
   "When there is an alternating current (a.c.) in the coil, the cone moves.",
   "",
   "Explain how the loudspeaker produces a sound wave."
  ],
  "rule": "Any five from these seven.",
  "after": [],
  "of": 5,
  "caps": [],
  "heads": {},
  "points": {
   "1": "current in coil produces magnetic field (allow coil is magnetised / becomes an electromagnet)",
   "2": "direction of this magnetic field is (continuously) changing",
   "3": "field of coil interacts with field of magnet",
   "4": "producing a force on coil/wire",
   "5": "direction of the force changes",
   "6": "cone/coil/wire vibrates (allow cone moves in and out / backwards and forwards)",
   "7": "air particles (next to the cone) are made to vibrate"
  },
  "walk": {
   "2": {
    "no": "The current in the coil is alternating.",
    "yes": "The current keeps changing direction, so its magnetic field keeps changing direction too.",
    "why": "The question tells you that the current is alternating. Say what that does to the field."
   },
   "3": {
    "report": "Some students mixed this up with electromagnetic induction. Here the current comes first and causes the movement."
   },
   "4": {
    "one": "The current gives the coil a magnetic field, which interacts with the magnet’s field and produces a force on the coil.",
    "for": "1, 3 and 4"
   },
   "6": {
    "one": "The force keeps changing direction, so the cone moves backwards and forwards.",
    "for": "5 and 6"
   },
   "7": {
    "no": "The cone vibrates and makes a sound.",
    "yes": "The cone vibrates and makes the air next to it vibrate.",
    "why": "The first one scores point 6. The sound wave is the vibrating air, so the air has to be in your answer."
   }
  },
  "er": "Most got some marks but missed steps. Some explained electromagnetic induction and not the motor effect.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 3,
    "penalty": 0,
    "teaches": "The start is excellent. Then it jumps to the sound and misses the cone and the air.",
    "text": [
     "- {1:The current in the coil produces a magnetic field.}",
     "- {3:This field interacts with the field of the magnet.}",
     "- {4:This produces a force on the coil.}",
     "- {x5:The current in the coil is a.c.}",
     "- {x7:So you can hear a sound.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It never says that the direction of the field changes."
     ],
     [
      [
       5
      ],
      "The question already says it is a.c. Add \"so **the force keeps changing direction**\"."
     ],
     [
      [
       6
      ],
      "\"**The cone vibrates**\" would score."
     ],
     [
      [
       7
      ],
      "It has to say how. \"The cone **makes the air next to it vibrate**\" would score."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 5,
    "penalty": 0,
    "teaches": "From the current to the air in four sentences.",
    "text": [
     "{1:The current in the coil produces a magnetic field}, which {3:interacts with the field of the magnet}. {4:This produces a force on the coil.} The current is alternating, so {5:the force keeps changing direction} and {6:the cone vibrates}. {7:The cone makes the air next to it vibrate}, and this is the sound wave."
    ],
    "why": [
     [
      [
       2
      ],
      "It never says that the direction of the magnetic field changes. It didn't need this mark."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 2,
    "penalty": 0,
    "teaches": "A lot about loudspeakers, not much about how this one works. The two marks are hidden in the middle.",
    "text": [
     "Loudspeakers are used in phones, televisions and headphones, and without them we couldn't listen to music. The sound starts off as an electrical signal, which goes along the wires to the coil. {1:The coil turns into an electromagnet} when there is a current in it. If you turn the volume up then the current increases, so the sound is louder. High notes have a higher frequency than low notes. {6:The cone moves backwards and forwards} and {x7:this makes the music that you hear}. The cone is made of paper so that it is light. {x3:If there wasn't a magnet, there wouldn't be any sound.}"
    ],
    "why": [
     [
      [
       2
      ],
      "It never says that the direction of the field changes."
     ],
     [
      [
       3
      ],
      "It doesn't say what the magnet does. \"**The coil's field interacts with the magnet's field**\" would score."
     ],
     [
      [
       4,
       5
      ],
      "It never mentions a force."
     ],
     [
      [
       7
      ],
      "Add \"by **making the air vibrate**\"."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "The current in the coil produces a magnetic field around the coil.",
    [
     1
    ]
   ],
   [
    "The current is alternating, so the direction of this field keeps changing.",
    [
     2
    ]
   ],
   [
    "The coil's field interacts with the field of the magnet.",
    [
     3
    ]
   ],
   [
    "This produces a force on the coil.",
    [
     4
    ]
   ],
   [
    "The direction of the force keeps changing, because the current keeps changing direction.",
    [
     5
    ]
   ],
   [
    "This makes the coil and the cone vibrate.",
    [
     6
    ]
   ],
   [
    "The cone makes the air particles next to it vibrate, which produces a sound wave.",
    [
     7
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2506-Q7b",
  "idea": "Transformers",
  "paper": "June 2025, Paper 2P, Question 7(b)",
  "star": [
   "S79"
  ],
  "topic": 6,
  "only": "4PH1",
  "figs": [],
  "q": [
   "Explain how transformers are used in the efficient, large-scale transmission of electrical energy.",
   "",
   "You may draw a diagram to help your answer."
  ],
  "rule": "Any five from these seven. Allow ideas shown in a diagram.",
  "after": [],
  "of": 5,
  "caps": [],
  "heads": {},
  "points": {
   "1": "step-up transformer used before transmission",
   "2": "voltage is increased before transmission",
   "3": "current is reduced before transmission",
   "4": "less heating in transmission wires / cables",
   "5": "less energy wasted",
   "6": "step-down transformer used after transmission",
   "7": "voltage is decreased after transmission **for safety** (allow larger current required for some household devices)"
  },
  "walk": {
   "3": {
    "one": "Before transmission, a step-up transformer increases the voltage, so the current in the cables decreases.",
    "for": "1, 2 and 3"
   },
   "4": {
    "no": "Less energy is wasted in the cables.",
    "yes": "There is less heating in the cables.",
    "why": "The first one is true, but it scores point 5, not this one."
   },
   "5": {
    "report": "Very many students knew where each transformer is used. Some missed full marks because they left out the heating, the energy loss or the safety."
   },
   "7": {
    "no": "The voltage is decreased before the electricity reaches homes.",
    "yes": "The voltage is decreased before the electricity reaches homes, so that it is safer.",
    "why": "The very high voltage in the power lines would be dangerous in a home."
   }
  },
  "er": "To get full marks, some still needed the heating, the energy loss, or the reason for stepping the voltage down.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 4,
    "penalty": 0,
    "teaches": "It says what the step-down transformer does, but not why. Two small changes would each have made it 5.",
    "text": [
     "- {1:A step-up transformer is used before the electricity goes into the power lines.}",
     "- {2:This increases the voltage to 400 000 V.}",
     "- {3:When the voltage increases, the current decreases.}",
     "- {x5:This makes the transmission more efficient.}",
     "- {6:A step-down transformer is used at the other end.}",
     "- {x7:This lowers the voltage for homes.}"
    ],
    "why": [
     [
      [
       4
      ],
      "It never mentions the cables heating up."
     ],
     [
      [
       5
      ],
      "\"Efficient\" is in the question. Change it to \"This means that **less energy is wasted**\"."
     ],
     [
      [
       7
      ],
      "It needs the reason. Change it to \"lowers the voltage **for safety**\"."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 5,
    "penalty": 0,
    "teaches": "Five short bullets and five marks, because each one is the next step.",
    "text": [
     "- {1:A step-up transformer is used at the power station, before transmission.}",
     "- {2:It increases the voltage.}",
     "- {3:The current in the cables decreases.}",
     "- {4:So the cables heat up less.}",
     "- {5:So less energy is wasted.}"
    ],
    "why": [
     [
      [
       6,
       7
      ],
      "It never mentions the step-down transformer. It didn't need these marks."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 2,
    "penalty": 0,
    "teaches": "\"Efficient\" and \"large scale\" are the question again. The marks are for explaining why.",
    "text": [
     "Transformers are used in the National Grid to send electrical energy all over the country. {1:A step-up transformer is used at the power station}, because the electricity has to travel a long way. {x5:This makes it efficient, so it can be done on a large scale.} {6:At the other end, a step-down transformer is used near homes.} Without transformers, the large-scale transmission of electrical energy wouldn't be efficient, so they are very important."
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't say what a step-up transformer does. \"It **increases the voltage**\" would score."
     ],
     [
      [
       3
      ],
      "It never says that the current is reduced."
     ],
     [
      [
       4
      ],
      "It never mentions the cables heating up."
     ],
     [
      [
       5
      ],
      "Say what efficient means here: \"**less energy is wasted**\"."
     ],
     [
      [
       7
      ],
      "It doesn't say why the voltage is stepped down. \"To decrease the voltage **for safety**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "A step-up transformer is used at the power station, before transmission.",
    [
     1
    ]
   ],
   [
    "This increases the voltage.",
    [
     2
    ]
   ],
   [
    "The power is the same, so the current in the cables decreases.",
    [
     3
    ]
   ],
   [
    "The current is smaller, so there is less heating in the cables.",
    [
     4
    ]
   ],
   [
    "So less energy is wasted.",
    [
     5
    ]
   ],
   [
    "A step-down transformer is used after transmission, near homes.",
    [
     6
    ]
   ],
   [
    "This decreases the voltage for safety.",
    [
     7
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2011-Q10b",
  "idea": "Alpha, beta and gamma radiation",
  "paper": "November 2020, Paper 1P, Question 10(b)",
  "star": [
   "S52"
  ],
  "topic": 7,
  "only": "",
  "figs": [],
  "q": [
   "Technetium-98 and technetium-99 are isotopes of the element technetium.",
   "",
   "Describe an experiment that a scientist could use to demonstrate that the emission from technetium-99 is gamma radiation.",
   "",
   "Include details of a safety precaution in your answer."
  ],
  "rule": "Any four from 1 to 7, plus one safety precaution from 8 to 10.",
  "after": [],
  "of": 5,
  "caps": [
   [
    [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    4
   ],
   [
    [
     8,
     9,
     10
    ],
    1
   ]
  ],
  "heads": {
   "8": "Plus any safety precaution from"
  },
  "points": {
   "1": "use of GM tube + counter/GM tube/photographic film (allow Geiger counter)",
   "2": "measure count (rate) without source / find background count",
   "3": "measure count (rate) with source (allow \"reading\" for count rate)",
   "4": "(subtraction to) find corrected count (rate)",
   "5": "repeat readings to obtain mean",
   "6": "idea that paper / aluminium does not affect count / reading",
   "7": "idea that lead reduces count rate **significantly** (allow lead blocks (all) radiation)",
   "8": "idea of keeping distance from source, e.g. tongs/moving away from source",
   "9": "minimise exposure time",
   "10": "use of shielding, e.g. keeping source in lead-lined box, use of lead apron / gloves, working in a different room from source"
  },
  "walk": {
   "4": {
    "one": "Measure the count rate with no source, then with the source, and subtract the first from the second.",
    "for": "2, 3 and 4"
   },
   "6": {
    "no": "Put paper and then aluminium in front of the source.",
    "yes": "The count rate hardly changes with paper or aluminium in front of the source.",
    "why": "Give the result as well as the method. It shows that the radiation isn’t alpha or beta."
   },
   "7": {
    "report": "Some students mixed up the results for paper, aluminium and lead. Paper stops alpha, a few millimetres of aluminium stops beta, and it takes thick lead to reduce gamma a lot."
   },
   "8": {
    "no": "Handle the source safely.",
    "yes": "Hold the source with long tongs.",
    "why": "Say what you would do. The report says that some precautions were too vague."
   }
  },
  "er": "Some mixed up the results for paper, aluminium and lead. Some safety precautions were too vague.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 3,
    "penalty": 0,
    "teaches": "Lead reduces beta too. To show it is gamma, you need how much, and what paper and aluminium do.",
    "text": [
     "- {1:Use a GM tube and counter.}",
     "- {3:Measure the count rate with the source in front of the GM tube.}",
     "- {x6:Put a sheet of paper in front of the source, then aluminium, then lead.}",
     "- {x7:The lead reduces the count rate.}",
     "- This shows that it is gamma, because gamma is the most penetrating.",
     "- {8:Hold the source with tongs.}"
    ],
    "why": [
     [
      [
       2,
       4
      ],
      "It never measures the background, or subtracts it."
     ],
     [
      [
       5
      ],
      "There are no repeats and no mean."
     ],
     [
      [
       6
      ],
      "It needs the result. \"**The paper and aluminium don't change the count rate**\" would score."
     ],
     [
      [
       7
      ],
      "Change it to \"reduces the count rate **significantly**\"."
     ],
     [
      [
       9,
       10
      ],
      "It already has its one safety mark."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 5,
    "penalty": 0,
    "teaches": "The method, the results that prove it is gamma, and a precaution with a reason.",
    "text": [
     "{1:Set up a GM tube and a counter.} {2:First measure the count rate with no source}, which is the background. {3:Then put the technetium-99 in front of the tube and measure the count rate again.} {4:Subtract the background to get the corrected count rate.} {5:Take three readings each time and find the mean.} Do this with a sheet of paper between the source and the tube, then with 5 mm of aluminium, then with thick lead. {6:The paper and the aluminium make almost no difference to the count rate}, so it isn't alpha or beta. {7:The thick lead reduces the count rate significantly}, so it is gamma. {8:Hold the source with long tongs so that it is always kept away from your body.}"
    ],
    "why": [
     [
      [
       9,
       10
      ],
      "It already has its one safety mark."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 2,
    "penalty": 0,
    "teaches": "Knowing that radiation is dangerous isn't a safety precaution. Say what you would do about it.",
    "text": [
     "Radiation is very dangerous because it can damage your cells and cause cancer, so {x8:you have to be careful when you do this experiment}. There are three types of radiation, called alpha, beta and gamma. Alpha is the most ionising and gamma is the least ionising. Gamma is also an electromagnetic wave and travels at the speed of light. For the experiment, {1:point a Geiger counter at the technetium-99} and {3:write down the count rate}. {x6:Then put some different materials in the way and see if the radiation gets through.} Gamma can get through most things, which is why it is so dangerous, so if the radiation gets through the materials it must be gamma."
    ],
    "why": [
     [
      [
       2,
       4
      ],
      "It never measures the background, or subtracts it."
     ],
     [
      [
       5
      ],
      "There are no repeats and no mean."
     ],
     [
      [
       6,
       7
      ],
      "It never names the materials. \"**Paper and aluminium have no effect, but thick lead reduces the count rate significantly**\" would score both."
     ],
     [
      [
       8,
       9,
       10
      ],
      "\"Be careful\" isn't a precaution. \"**Hold the source with tongs**\" would score."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Use a GM tube and a counter.",
    [
     1
    ]
   ],
   [
    "Measure the background count rate with no source there.",
    [
     2
    ]
   ],
   [
    "Put the source in front of the tube and measure the count rate.",
    [
     3
    ]
   ],
   [
    "Subtract the background to get the corrected count rate.",
    [
     4
    ]
   ],
   [
    "Repeat each reading and calculate the mean.",
    [
     5
    ]
   ],
   [
    "Put a sheet of paper, then a few millimetres of aluminium, between the source and the tube. Neither one has much effect on the count rate, so it isn't alpha or beta.",
    [
     6
    ]
   ],
   [
    "Then use several centimetres of lead. This reduces the count rate significantly, so it is gamma.",
    [
     7
    ]
   ],
   [
    "Hold the source with long tongs to keep it away from your body.",
    [
     8
    ]
   ],
   [
    "You only need one safety precaution. You could also keep the time near the source short (9), or keep the source in a lead-lined box when it isn't being used (10).",
    null
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2111-Q4e",
  "idea": "Dangers of radiation",
  "paper": "November 2021, Paper 1P, Question 4(e)",
  "star": [
   "S56"
  ],
  "topic": 7,
  "only": "",
  "figs": [],
  "q": [
   "Cobalt-60 also emits gamma radiation.",
   "",
   "Cobalt-60 is produced in a nuclear reactor.",
   "",
   "Discuss the hazards involved and the precautions taken when disposing of cobalt-60."
  ],
  "rule": "Two marks at most for hazards, and two at most for precautions.",
  "after": [],
  "of": 4,
  "caps": [
   [
    [
     1,
     2,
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
     8,
     9,
     10,
     11
    ],
    2
   ]
  ],
  "heads": {
   "1": "Hazards (max. 2)",
   "6": "Precautions (max. 2)"
  },
  "points": {
   "1": "radiation from them can cause cancer / cell damage / damage to organisms / people",
   "2": "radiation is highly penetrating",
   "3": "risk of theft / eq",
   "4": "remain radioactive for some time",
   "5": "risk of contamination of land/water",
   "6": "need for shielding, e.g. lead, concrete etc.",
   "7": "use of machines to remove from reactor",
   "8": "need for security (to prevent public access / protect from hijacking / eq)",
   "9": "need to be suitably protected against damage, e.g. from earthquakes, overheating etc.",
   "10": "special facilities required, not landfill, e.g. stored underground/underwater, measures to avoid leakage",
   "11": "relatively short half-life means that very long-term storage is not necessary"
  },
  "walk": {
   "4": {
    "no": "Cobalt-60 is radioactive.",
    "yes": "Cobalt-60 stays radioactive for years.",
    "why": "The question already tells you that it emits radiation. The hazard is how long that lasts."
   },
   "5": {
    "one": "It could leak into the water supply, and its radiation could give people cancer.",
    "for": "1 and 5"
   },
   "8": {
    "no": "Keep it somewhere safe.",
    "yes": "Keep it behind a locked fence, so that the public can’t get to it.",
    "why": "“Safe” doesn’t say how."
   },
   "10": {
    "report": "Answers about using a source in a laboratory scored poorly. The question is about getting rid of it."
   },
   "11": {
    "no": "It has to be stored for thousands of years.",
    "yes": "Its half-life is only about 5 years, so it doesn’t have to be stored for thousands of years.",
    "why": "Some nuclear waste does need that long, but not cobalt-60."
   }
  },
  "er": "Answers about using a source in a school laboratory scored poorly. The question is about disposal.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "Four good hazards, but that half stops at two marks. The question also asks for precautions.",
    "text": [
     "- {1:The gamma radiation can damage cells and cause cancer.}",
     "- {2:Gamma radiation is very penetrating.}",
     "- {4:Cobalt-60 stays radioactive for years.}",
     "- {5:It could leak and contaminate the land or the water.}",
     "- A lot of people could be affected by this.",
     "- {x10:So it has to be disposed of very carefully.}"
    ],
    "why": [
     [
      [
       3
      ],
      "It never mentions theft. That part is already full anyway."
     ],
     [
      [
       6
      ],
      "It never mentions shielding."
     ],
     [
      [
       7,
       8,
       9
      ],
      "Nothing about machines, security or protection from damage."
     ],
     [
      [
       10
      ],
      "\"Carefully\" doesn't say how. \"**Store it deep underground**\" would score."
     ],
     [
      [
       11
      ],
      "Nothing about the half-life being quite short."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 4,
    "penalty": 0,
    "teaches": "Two of each, and then it stops. That is all four marks need.",
    "text": [
     "- Hazard: {1:the gamma radiation can cause cancer}.",
     "- Hazard: {5:it could leak and contaminate the water supply}.",
     "- Precaution: {6:store it in containers with thick lead or concrete round them, to absorb the gamma radiation}.",
     "- Precaution: {8:keep it somewhere with security, so that nobody can get to it}."
    ],
    "why": [
     [
      [
       2,
       3,
       4
      ],
      "It already has both of its hazard marks."
     ],
     [
      [
       7,
       9,
       10,
       11
      ],
      "It already has both of its precaution marks."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 1,
    "penalty": 0,
    "teaches": "This is about using a small source in a school laboratory. The question is about getting rid of waste from a reactor.",
    "text": [
     "{1:The radiation from cobalt-60 can cause cancer.} You should pick it up with tongs and point it away from people. Wear a lab coat and wash your hands afterwards. {x10:Put it back in its box when you have finished with it.}"
    ],
    "why": [
     [
      [
       2,
       3,
       4,
       5
      ],
      "There is only one hazard."
     ],
     [
      [
       6
      ],
      "It never mentions shielding. \"Keep it **in a thick concrete or lead container**\" would score."
     ],
     [
      [
       7,
       8,
       9
      ],
      "Nothing about machines, security or protection from damage."
     ],
     [
      [
       10
      ],
      "That isn't disposal. \"**Store it deep underground** in a special facility\" would score."
     ],
     [
      [
       11
      ],
      "Nothing about the half-life being quite short."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Hazards (any two):",
    null
   ],
   [
    "The radiation can damage cells and cause cancer.",
    [
     1
    ]
   ],
   [
    "Gamma radiation is highly penetrating.",
    [
     2
    ]
   ],
   [
    "Cobalt-60 stays radioactive for many years.",
    [
     4
    ]
   ],
   [
    "It could contaminate land or water if it leaks.",
    [
     5
    ]
   ],
   [
    "It could be stolen.",
    [
     3
    ]
   ],
   [
    "Precautions (any two):",
    null
   ],
   [
    "Use thick lead or concrete as shielding, to absorb the gamma radiation.",
    [
     6
    ]
   ],
   [
    "Use machines to remove it from the reactor, so that people stay away from it.",
    [
     7
    ]
   ],
   [
    "Keep the storage site secure, so that the public can't get to it.",
    [
     8
    ]
   ],
   [
    "Protect it from damage, such as from earthquakes or overheating.",
    [
     9
    ]
   ],
   [
    "Store it in a special facility, such as deep underground, and not in landfill.",
    [
     10
    ]
   ],
   [
    "Its half-life is quite short, so it doesn't need to be stored for thousands of years.",
    [
     11
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2311-Q9aii",
  "idea": "Nuclear fission",
  "paper": "November 2023, Paper 1P, Question 9(a)(ii)",
  "star": [
   "S57",
   "S58"
  ],
  "topic": 7,
  "only": "",
  "figs": [
   [
    "IG-PH-1P-2311/Q9-fig1",
    "Diagram 1: a nuclear power station. A reactor heats pressurised water, which flows through a pipe and heats more water to make steam. The steam goes to a turbine, which turns a generator connected to wires."
   ]
  ],
  "q": [
   "Diagram 1 shows some of the stages of electricity generation in a nuclear power station.",
   "",
   "@fig",
   "",
   "Nuclear fission takes place inside the reactor of the nuclear power station.",
   "",
   "Energy is released from the fuel in the reactor by nuclear fission.",
   "",
   "Describe the process of nuclear fission that takes place inside the reactor."
  ],
  "rule": "One mark for each point.",
  "after": [],
  "of": 4,
  "caps": [],
  "heads": {},
  "points": {
   "1": "neutron absorbed by (parent) nucleus",
   "2": "nucleus splits",
   "3": "releasing (daughter) nuclei / neutrons (allow named daughter nuclei, e.g. krypton, barium etc.)",
   "4": "fission process repeats (reject if reference to daughter nuclei splitting, allow idea that chain reaction occurs)"
  },
  "walk": {
   "1": {
    "no": "A neutron is fired at a uranium nucleus.",
    "yes": "A uranium nucleus absorbs a neutron.",
    "why": "A neutron can hit a nucleus without causing fission. The nucleus has to take it in."
   },
   "2": {
    "report": "Better answers wrote about the nucleus splitting, not the atom."
   },
   "3": {
    "one": "The nucleus splits into two daughter nuclei and releases two or three neutrons.",
    "for": "2 and 3"
   },
   "4": {
    "no": "The daughter nuclei go on to split as well.",
    "yes": "The neutrons are absorbed by other uranium nuclei, and the process repeats.",
    "why": "It is the neutrons that keep the reaction going."
   }
  },
  "er": "Better answers wrote about the nucleus, not the atom. Some described how a power station generates electricity.",
  "off": false,
  "answers": [
   {
    "letter": "B",
    "mark": 2,
    "penalty": 0,
    "teaches": "One word matters twice here. The neutron is absorbed, and it is the neutrons that carry on the reaction.",
    "text": [
     "- {x1:A neutron hits a uranium nucleus.}",
     "- {2:The nucleus splits into two smaller nuclei.}",
     "- {3:Two or three neutrons are released as well.}",
     "- A lot of energy is released.",
     "- {x4:The two daughter nuclei then split again, and this keeps on happening.}"
    ],
    "why": [
     [
      [
       1
      ],
      "It could bounce off. Change it to \"A neutron **is absorbed by** a uranium nucleus\"."
     ],
     [
      [
       4
      ],
      "Daughter nuclei splitting is rejected. \"**The neutrons are absorbed by other uranium nuclei**, so the process repeats\" would score."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 4,
    "penalty": 0,
    "teaches": "Four marks, four steps, four lines.",
    "text": [
     "- {1:A uranium-235 nucleus absorbs a neutron.}",
     "- {2:The nucleus splits.}",
     "- {3:It releases two daughter nuclei and two or three neutrons.}",
     "- {4:These neutrons are absorbed by other uranium nuclei, so the process repeats.}"
    ],
    "why": []
   },
   {
    "letter": "C",
    "mark": 1,
    "penalty": 0,
    "teaches": "This answers \"how does a power station work?\". Only the first sentence is about fission.",
    "text": [
     "{2:In the reactor, the uranium nuclei split} and this releases a lot of energy. The energy is used to heat water and turn it into steam. The steam is at a high pressure, and it turns a turbine. The turbine turns a generator, which has a coil and a magnetic field. This induces a voltage, and the electricity is then sent along wires to homes."
    ],
    "why": [
     [
      [
       1
      ],
      "It never says how the splitting starts. \"**A neutron is absorbed by** the nucleus\" would score."
     ],
     [
      [
       3
      ],
      "It doesn't say what is released, apart from energy. \"**Daughter nuclei and neutrons**\" would score."
     ],
     [
      [
       4
      ],
      "It never says that the process repeats, or that there is a chain reaction."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "A nucleus of uranium-235 absorbs a neutron.",
    [
     1
    ]
   ],
   [
    "This makes the nucleus unstable, so it splits.",
    [
     2
    ]
   ],
   [
    "It splits into two smaller daughter nuclei, and releases two or three neutrons and energy.",
    [
     3
    ]
   ],
   [
    "Some of these neutrons are absorbed by other uranium-235 nuclei, so the process repeats. This is a chain reaction.",
    [
     4
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2311-Q1b",
  "idea": "Nuclear fusion",
  "paper": "November 2023, Paper 2P, Question 1(b)",
  "star": [
   "S59"
  ],
  "topic": 7,
  "only": "4PH1",
  "figs": [],
  "q": [
   "This question is about nuclear reactions.",
   "",
   "In nuclear fusion, two positively charged nuclei must overcome the effects of the repulsive electrostatic force between them.",
   "",
   "Explain the two conditions needed to overcome the effects of this repulsive force and achieve nuclear fusion."
  ],
  "rule": "One mark each for 1, 2 and 3, plus one from 4 and 5. Ignore references to repulsion or attraction. Condone particles, atoms or molecules for nuclei.",
  "after": [],
  "of": 4,
  "caps": [
   [
    [
     4,
     5
    ],
    1
   ]
  ],
  "heads": {
   "4": "Plus one from"
  },
  "points": {
   "1": "high temperature",
   "2": "(so that) nuclei will have high(er) speed or high(er) kinetic energy",
   "3": "high pressure",
   "4": "(so that nuclei will be) closer together / eq, e.g. closely packed",
   "5": "(so that nuclei are) more likely to collide / eq, e.g. collide more frequently"
  },
  "walk": {
   "2": {
    "report": "“High energy” was too vague to score. It has to be kinetic energy, or speed."
   },
   "4": {
    "no": "A high pressure overcomes the repulsion between the nuclei.",
    "yes": "A high pressure pushes the nuclei closer together.",
    "why": "The first one repeats the question. Say what the pressure does to the nuclei."
   },
   "5": {
    "one": "At a high pressure the nuclei collide more often.",
    "for": "3 and 5"
   }
  },
  "er": "Many just repeated the question about repulsion. \"High energy\" on its own was ignored.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "Both conditions are right. But \"to overcome the repulsion\" is in the question, so it can't be the reason.",
    "text": [
     "Condition 1:",
     "- {1:A very high temperature.}",
     "- {x2:This is needed to overcome the repulsive force between the nuclei.}",
     "Condition 2:",
     "- {3:A very high pressure.}",
     "- {x4:This is also needed to overcome the repulsive force.}",
     "- Both nuclei are positively charged, so they repel each other."
    ],
    "why": [
     [
      [
       2
      ],
      "What does the temperature do to the nuclei? \"The nuclei have **more kinetic energy**\" would score."
     ],
     [
      [
       4,
       5
      ],
      "What does the pressure do to the nuclei? \"The nuclei are **closer together**\" would score."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 4,
    "penalty": 0,
    "teaches": "Two conditions, and what each one does to the nuclei.",
    "text": [
     "The first condition is {1:a very high temperature}. {2:This gives the nuclei a lot of kinetic energy, so they move very fast} and can get close enough to join before the repulsion pushes them apart. The second condition is {3:a very high pressure}. {4:This keeps the nuclei close together}, so {5:they collide more often}."
    ],
    "why": []
   },
   {
    "letter": "B",
    "mark": 3,
    "penalty": 0,
    "teaches": "One missing word costs a mark. Which energy?",
    "text": [
     "There needs to be {1:a very high temperature}, {x2:so that the nuclei have a high energy}. There also needs to be {3:a very high pressure}, {4:so that the nuclei are close together}."
    ],
    "why": [
     [
      [
       2
      ],
      "\"High energy\" is ignored. Change it to \"a high **kinetic** energy\"."
     ],
     [
      [
       5
      ],
      "It already has the mark for what high pressure does."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Condition 1:",
    null
   ],
   [
    "A very high temperature.",
    [
     1
    ]
   ],
   [
    "This gives the nuclei a lot of kinetic energy, so they move very fast and can get close enough to fuse.",
    [
     2
    ]
   ],
   [
    "Condition 2:",
    null
   ],
   [
    "A very high pressure.",
    [
     3
    ]
   ],
   [
    "This pushes the nuclei closer together.",
    [
     4
    ]
   ],
   [
    "So they are more likely to collide.",
    [
     5
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2301-Q8b",
  "idea": "The life cycle of stars",
  "paper": "January 2023, Paper 1P, Question 8(b)",
  "star": [
   "S65"
  ],
  "topic": 8,
  "only": "",
  "figs": [],
  "q": [
   "The table gives information about four stars.",
   "",
   "| Star | Colour | Mass in solar masses |",
   "|---|---|---|",
   "| Sirius | blue-white | 2 |",
   "| Polaris | yellow-white | 5 |",
   "| Betelgeuse | red | 17 |",
   "| Rigel | blue | 21 |",
   "",
   "Discuss the evolution of the stars Rigel and Sirius."
  ],
  "rule": "Any six from these ten.",
  "after": [],
  "of": 6,
  "caps": [],
  "heads": {
   "1": "For both stars",
   "4": "For Rigel",
   "8": "For Sirius"
  },
  "points": {
   "1": "both stars began in a nebula (allow gas/dust cloud for nebula)",
   "2": "both stars were protostars",
   "3": "both stars were/are main sequence stars",
   "4": "Rigel is a high mass star",
   "5": "Rigel is/will become a red supergiant (accept blue supergiant)",
   "6": "Rigel will become a supernova",
   "7": "Rigel will become a neutron star (condone black hole)",
   "8": "Sirius is a low mass star (allow Sirius has mass similar to the Sun)",
   "9": "Sirius will become a red giant",
   "10": "Sirius will (eventually) become a white dwarf"
  },
  "walk": {
   "1": {
    "report": "Many students never mentioned Rigel or Sirius. Use the names of the stars in your answer."
   },
   "2": {
    "no": "Gravity pulled the dust and gas together.",
    "yes": "Gravity pulled the dust and gas together, and Rigel and Sirius both became protostars.",
    "why": "Name the stage."
   },
   "4": {
    "no": "Rigel has a mass of 21 solar masses.",
    "yes": "Rigel is a high mass star.",
    "why": "The number is in the table. Say what it means."
   },
   "6": {
    "one": "Rigel will become a red supergiant, explode as a supernova and leave a neutron star.",
    "for": "5, 6 and 7"
   },
   "9": {
    "no": "Sirius will become a red supergiant.",
    "yes": "Sirius will become a red giant.",
    "why": "Only high mass stars become supergiants."
   }
  },
  "er": "Many never mentioned Rigel or Sirius. Weaker answers stopped once the stars had formed.",
  "off": false,
  "answers": [
   {
    "letter": "C",
    "mark": 4,
    "penalty": 0,
    "teaches": "Rigel's ending is perfect. The question also asks about Sirius, and Sirius is never mentioned.",
    "text": [
     "- {4:Rigel is a high mass star, with 21 times the mass of the Sun.}",
     "- When it runs out of hydrogen in its core, {5:it becomes a red supergiant}.",
     "- {6:Then it explodes as a supernova.}",
     "- {7:The core that is left becomes a neutron star.}",
     "- If the core has enough mass, it becomes a black hole instead."
    ],
    "why": [
     [
      [
       1,
       2,
       3
      ],
      "It starts too late. \"**Both stars began in a nebula**\" would score point 1."
     ],
     [
      [
       8,
       9,
       10
      ],
      "Nothing about Sirius. \"**Sirius will become a red giant and then a white dwarf**\" would score points 9 and 10."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 6,
    "penalty": 0,
    "teaches": "What they share, then each star in turn, by name. It makes nine points, and six is the most it can score.",
    "text": [
     "Rigel and Sirius {1:both began in a nebula} and {3:both became main sequence stars}. {4:Rigel has a very high mass}, so {5:it becomes a red supergiant}. {6:It then explodes as a supernova}, and {7:leaves behind a neutron star or a black hole}. {8:Sirius has a much lower mass}, so {9:it becomes a red giant} and then {10:ends as a white dwarf}."
    ],
    "why": [
     [
      [
       2
      ],
      "It never mentions protostars. It didn't need this mark."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 3,
    "penalty": 0,
    "teaches": "Everything here is right, but it stops halfway through their lives. The other marks are for what happens next.",
    "text": [
     "{1:Rigel and Sirius both started in a nebula}, which is a huge cloud of dust and gas. The force of gravity pulled the dust and gas together. As the cloud collapsed it got hotter and denser, and {2:both of them became protostars}. When the centre of each one was hot enough, hydrogen nuclei started to fuse to make helium nuclei, and this released a lot of energy. {3:Rigel and Sirius were then both main sequence stars.} In a main sequence star, the outward pressure from fusion balances the inward pull of gravity, so the star stays the same size for a very long time. {x4:What happens to them after this depends on their mass.}"
    ],
    "why": [
     [
      [
       4,
       8
      ],
      "It never says which is which. \"**Rigel is a high mass star**\" would score point 4, and \"**Sirius is a low mass star**\" would score point 8."
     ],
     [
      [
       5,
       6,
       7
      ],
      "Nothing about what happens to Rigel after the main sequence."
     ],
     [
      [
       9,
       10
      ],
      "Nothing about what happens to Sirius after the main sequence."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Both stars:",
    null
   ],
   [
    "Rigel and Sirius both began in a nebula, a cloud of dust and gas.",
    [
     1
    ]
   ],
   [
    "Gravity pulled the gas and dust together, and both became protostars.",
    [
     2
    ]
   ],
   [
    "When fusion started, both became main sequence stars.",
    [
     3
    ]
   ],
   [
    "Rigel:",
    null
   ],
   [
    "Rigel is a high mass star, with 21 times the mass of the Sun.",
    [
     4
    ]
   ],
   [
    "It will become a red supergiant.",
    [
     5
    ]
   ],
   [
    "It will then explode as a supernova.",
    [
     6
    ]
   ],
   [
    "It will leave behind a neutron star, or a black hole.",
    [
     7
    ]
   ],
   [
    "Sirius:",
    null
   ],
   [
    "Sirius is a low mass star, with 2 times the mass of the Sun.",
    [
     8
    ]
   ],
   [
    "It will become a red giant.",
    [
     9
    ]
   ],
   [
    "It will end as a white dwarf.",
    [
     10
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-1906-R-Q4",
  "idea": "The Hertzsprung-Russell diagram",
  "paper": "June 2019, Paper 2PR, Question 4",
  "star": [
   "S80",
   "S65"
  ],
  "topic": 8,
  "only": "4PH1",
  "figs": [
   [
    "IG-PH-2P-1906-R/Q4-fig1",
    "A Hertzsprung-Russell diagram. Absolute magnitude is up the side, from +15 at the bottom to -5 at the top, and colour is along the bottom, from blue to red. The main sequence runs from top left to bottom right. Red giants are at the top right. White dwarfs are at the bottom left."
   ]
  ],
  "q": [
   "A Hertzsprung-Russell diagram shows how different astronomical objects may be classified according to their colour and absolute magnitude.",
   "",
   "@fig",
   "",
   "The diagram shows three stages of evolution for stars of similar mass to the Sun.",
   "",
   "Describe the evolution of stars of similar mass to the Sun.",
   "",
   "You should refer to the temperature and brightness of the stars in your answer."
  ],
  "rule": "Any six from these ten.",
  "after": [],
  "of": 6,
  "caps": [],
  "heads": {},
  "points": {
   "1": "nebula collapses / forms protostar (allow \"contracts\")",
   "2": "**temperature / brightness** of nebula / protostar increases",
   "3": "(when temperature becomes hot enough) fusion starts and star becomes main sequence",
   "4": "**brightness / temperature** of main sequence star depends on its mass (allow \"size\" for mass)",
   "5": "(when hydrogen runs out) main sequence star becomes red giant",
   "6": "red giants are **brighter** (than main sequence)",
   "7": "red giants (surfaces) are **cooler** (than most main sequence stars)",
   "8": "red giant becomes white dwarf",
   "9": "white dwarfs are **less bright** (than red giant / main sequence stars)",
   "10": "white dwarfs are **hotter** (than red giant / most main sequence stars)"
  },
  "walk": {
   "2": {
    "no": "The size of the nebula decreases as it collapses.",
    "yes": "The nebula gets hotter as it collapses.",
    "why": "The question asks about temperature and brightness."
   },
   "6": {
    "report": "Many students thought that a more negative absolute magnitude means a dimmer star. It means a brighter one."
   },
   "7": {
    "no": "Red giants are red.",
    "yes": "The surface of a red giant is cooler than most main sequence stars.",
    "why": "Red does mean cooler, but you have to say it."
   },
   "10": {
    "one": "A white dwarf is hotter than a red giant, but it is less bright.",
    "for": "9 and 10"
   }
  },
  "er": "The stages and their order were mostly right. Brightness was often the wrong way round, because students thought a more negative magnitude means dimmer.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 4,
    "penalty": 0,
    "teaches": "Every stage is there, but the question also asks for temperature and brightness. \"Bigger\" isn't either of them.",
    "text": [
     "{1:A nebula collapses and forms a protostar.} {3:When fusion starts, it becomes a main sequence star.} When the hydrogen in its core runs out, {5:it becomes a red giant}. {x6:Red giants are a lot bigger than main sequence stars.} After this {8:the red giant becomes a white dwarf}, and {x9:white dwarfs are very small}."
    ],
    "why": [
     [
      [
       2
      ],
      "It doesn't say what happens to the temperature. \"The nebula **gets hotter** as it collapses\" would score."
     ],
     [
      [
       4
      ],
      "It never says what the brightness of a main sequence star depends on."
     ],
     [
      [
       6,
       7
      ],
      "Change it to \"**brighter** than main sequence stars\" or \"**cooler** than most main sequence stars\"."
     ],
     [
      [
       9,
       10
      ],
      "Change it to \"**less bright** than red giants\" or \"**hotter** than red giants\"."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 6,
    "penalty": 0,
    "teaches": "Each stage comes with its temperature and its brightness. It makes nine points, and six is the most it can score.",
    "text": [
     "- {1:A nebula collapses because of gravity, and forms a protostar.}",
     "- {2:The temperature of the protostar increases} as it collapses.",
     "- {3:When it is hot enough, fusion starts and it becomes a main sequence star.}",
     "- {5:When the hydrogen in its core runs out, it becomes a red giant.}",
     "- {6:The red giant is brighter than it was on the main sequence}, because it is much bigger.",
     "- {7:Its surface is cooler}, so it looks red.",
     "- {8:The red giant then becomes a white dwarf.}",
     "- {10:The white dwarf is hotter than the red giant}, but {9:it is less bright} because it is so small."
    ],
    "why": [
     [
      [
       4
      ],
      "It never says that the brightness of a main sequence star depends on its mass. It didn't need this mark."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 3,
    "penalty": 0,
    "teaches": "A more negative absolute magnitude means brighter. This has read the scale the wrong way round.",
    "text": [
     "- {3:When fusion starts, the star is on the main sequence.}",
     "- {5:When its hydrogen runs out, it becomes a red giant.}",
     "- {x6:Red giants are dimmer than most main sequence stars}, because their absolute magnitude is around 0 and that is a low number.",
     "- {8:Then the red giant becomes a white dwarf.}",
     "- {x9:White dwarfs are brighter than red giants}, because their absolute magnitude is more than +10."
    ],
    "why": [
     [
      [
       1
      ],
      "It starts too late. \"**A nebula collapses to form a protostar**\" would score."
     ],
     [
      [
       2,
       4
      ],
      "Nothing about the protostar getting hotter, or what the brightness of a main sequence star depends on."
     ],
     [
      [
       6
      ],
      "The magnitude scale goes backwards. Red giants are **brighter**."
     ],
     [
      [
       7
      ],
      "It never says that red giants have cooler surfaces."
     ],
     [
      [
       9
      ],
      "White dwarfs are **less bright**."
     ],
     [
      [
       10
      ],
      "It never says that white dwarfs are hotter."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "A nebula collapses because of gravity and forms a protostar.",
    [
     1
    ]
   ],
   [
    "As it collapses, its temperature and brightness increase.",
    [
     2
    ]
   ],
   [
    "When it is hot enough, fusion starts and it becomes a main sequence star.",
    [
     3
    ]
   ],
   [
    "The brightness and temperature of a main sequence star depend on its mass.",
    [
     4
    ]
   ],
   [
    "When the hydrogen in its core runs out, it becomes a red giant.",
    [
     5
    ]
   ],
   [
    "The red giant is brighter than it was on the main sequence.",
    [
     6
    ]
   ],
   [
    "The surface of the red giant is cooler.",
    [
     7
    ]
   ],
   [
    "The red giant then becomes a white dwarf.",
    [
     8
    ]
   ],
   [
    "The white dwarf is less bright than the red giant.",
    [
     9
    ]
   ],
   [
    "The surface of the white dwarf is hotter than the surface of the red giant.",
    [
     10
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-2P-2206-Q6b",
  "idea": "The Big Bang",
  "paper": "June 2022, Paper 2P, Question 6(b)",
  "star": [
   "S81",
   "S82"
  ],
  "topic": 8,
  "only": "4PH1",
  "figs": [],
  "q": [
   "The universe began with an event known as the Big Bang.",
   "",
   "Discuss two pieces of evidence that support the Big Bang theory."
  ],
  "rule": "Four marks at most for each piece of evidence.",
  "after": [],
  "of": 6,
  "caps": [
   [
    [
     1,
     2,
     3,
     4,
     5
    ],
    4
   ],
   [
    [
     6,
     7,
     8,
     9,
     10
    ],
    4
   ]
  ],
  "heads": {
   "1": "Cosmic microwave background radiation (max. 4)",
   "6": "Red-shift (max. 4). Condone \"star\" for \"galaxy\" in 7 to 10."
  },
  "points": {
   "1": "identification of cosmic (microwave) background radiation (CMBR)",
   "2": "CMBR appears to be the same in all directions / is everywhere",
   "3": "which implies all parts of the universe were in contact a long time ago (allow idea of coming from single point or singularity)",
   "4": "wavelength has increased as the universe has expanded (allow \"frequency has decreased as the universe has expanded\")",
   "5": "universe was (significantly) hotter long ago (allow RA)",
   "6": "identification of red shift **of galaxies**",
   "7": "the further the galaxy is (from Earth), the greater the red-shift",
   "8": "larger red-shift means faster movement of galaxies",
   "9": "(therefore) the further away, the faster the galaxy moves away (accept speed of galaxies increases (is directly proportional to) with increased distance)",
   "10": "galaxies moving apart from each other implies expansion from a single point or since the Big Bang (accept \"relationship between speed and distance\" for \"galaxies moving apart from each other\", allow singularity for single point)"
  },
  "walk": {
   "1": {
    "report": "Some students confused this with the background radiation from sources on Earth."
   },
   "3": {
    "one": "The cosmic microwave background radiation is the same in all directions, so everything in the universe must once have been in one place.",
    "for": "1, 2 and 3"
   },
   "6": {
    "no": "The light from stars is red-shifted.",
    "yes": "The light from distant galaxies is red-shifted.",
    "why": "Not all of the stars in our own galaxy are moving away from us. Distant galaxies are."
   },
   "7": {
    "report": "Some students explained the Doppler effect, and not how the red-shift changes with distance."
   },
   "9": {
    "one": "Galaxies that are further away have a bigger red-shift, and a bigger red-shift means a faster galaxy, so the furthest galaxies are moving away the fastest.",
    "for": "7, 8 and 9"
   }
  },
  "er": "Some mixed up the CMBR with ionising background radiation on Earth. Not all linked the CMBR being the same in all directions to the universe starting from one point.",
  "off": false,
  "answers": [
   {
    "letter": "A",
    "mark": 2,
    "penalty": 0,
    "teaches": "The evidence is the red-shift of galaxies, and the radiation is cosmic microwave background, not radiation from rocks.",
    "text": [
     "{x6:The first piece of evidence is the red-shift of stars.} The light from the stars is moved towards the red end of the spectrum, because its wavelength has increased. {7:The further away a star is, the bigger its red-shift is.} {10:The stars are all moving apart from each other, so they must have come from a single point}, and this was the Big Bang. {x1:The second piece of evidence is background radiation.} Background radiation comes from rocks like granite, and there is some in our food as well. You can measure it with a Geiger counter, even when there isn't a source in the room. The Big Bang was a huge explosion, and this is the radiation that was left over from it."
    ],
    "why": [
     [
      [
       1
      ],
      "It is the wrong radiation. \"**Cosmic microwave** background radiation\" would score."
     ],
     [
      [
       2,
       3
      ],
      "It never says that the CMBR is the same in all directions, or what this tells us."
     ],
     [
      [
       4,
       5
      ],
      "Nothing about its wavelength increasing, or the universe being hotter in the past."
     ],
     [
      [
       6
      ],
      "Change it to \"the red-shift **of galaxies**\"."
     ],
     [
      [
       8,
       9
      ],
      "It never links red-shift or distance to speed."
     ]
    ]
   },
   {
    "letter": "B",
    "mark": 6,
    "penalty": 0,
    "teaches": "Two pieces of evidence, and each one is linked back to the Big Bang.",
    "text": [
     "{6:Light from distant galaxies is red-shifted.} {7:The further away a galaxy is, the greater its red-shift.} {9:This shows that the furthest galaxies are moving away the fastest.} {10:The galaxies are moving apart, so the universe must have expanded from a single point.} The second piece of evidence is {1:cosmic microwave background radiation}. {2:It is almost the same in every direction}, {3:which suggests that all of the universe was once together in one place}. {4:Its wavelength has increased as the universe has expanded.}"
    ],
    "why": [
     [
      [
       5
      ],
      "It never says that the universe was much hotter long ago. It didn't need this mark."
     ],
     [
      [
       8
      ],
      "It never says directly that a bigger red-shift means a faster galaxy. It didn't need this one either."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 4,
    "penalty": 0,
    "teaches": "Five excellent points, but one piece of evidence can only earn four. The question asks for two.",
    "text": [
     "- {6:The light from galaxies is red-shifted.}",
     "- {7:Galaxies that are further away have a bigger red-shift.}",
     "- {8:A bigger red-shift means that the galaxy is moving away faster.}",
     "- So {9:the further away a galaxy is, the faster it is moving away}.",
     "- {10:The galaxies are all moving apart, so the universe must have expanded from a single point.}"
    ],
    "why": [
     [
      [
       1,
       2,
       3,
       4,
       5
      ],
      "There is no second piece of evidence. \"**Cosmic microwave background radiation is the same in all directions**\" would score points 1 and 2."
     ]
    ]
   }
  ],
  "perfect": [
   [
    "Red-shift:",
    null
   ],
   [
    "The light from distant galaxies is red-shifted.",
    [
     6
    ]
   ],
   [
    "The further away a galaxy is, the greater its red-shift.",
    [
     7
    ]
   ],
   [
    "A greater red-shift means that the galaxy is moving away faster.",
    [
     8
    ]
   ],
   [
    "So the further away a galaxy is, the faster it is moving away.",
    [
     9
    ]
   ],
   [
    "Galaxies are moving apart from each other, which implies that the universe expanded from a single point.",
    [
     10
    ]
   ],
   [
    "Cosmic microwave background radiation (CMBR):",
    null
   ],
   [
    "The CMBR is radiation left over from the early universe.",
    [
     1
    ]
   ],
   [
    "It is almost the same in all directions.",
    [
     2
    ]
   ],
   [
    "This implies that all parts of the universe were in contact a long time ago.",
    [
     3
    ]
   ],
   [
    "Its wavelength has increased as the universe has expanded.",
    [
     4
    ]
   ],
   [
    "It shows that the universe was much hotter long ago.",
    [
     5
    ]
   ]
  ]
 },
 {
  "id": "IG-PH-1P-2001-R-Q4",
  "idea": "The life cycle of stars",
  "paper": "January 2020, Paper 1PR, Question 4",
  "star": [
   "S65"
  ],
  "topic": 8,
  "only": "",
  "figs": [],
  "q": [
   "Betelgeuse is a red supergiant star.",
   "",
   "Betelgeuse has a mass that is much larger than the Sun.",
   "",
   "Describe the evolution of Betelgeuse through its entire life cycle."
  ],
  "rule": "One mark for each stage. One mark is taken off for any incorrect sequence.",
  "after": [],
  "of": 5,
  "caps": [],
  "heads": {},
  "points": {
   "1": "nebula / gas cloud",
   "2": "protostar",
   "3": "main sequence (then red supergiant)",
   "4": "supernova",
   "5": "neutron star / black hole"
  },
  "walk": {
   "2": {
    "report": "The protostar was the stage that students left out most often."
   },
   "3": {
    "no": "It became a red supergiant.",
    "yes": "It became a main sequence star, and then a red supergiant.",
    "why": "The question tells you that Betelgeuse is a red supergiant, so there is no mark for that stage."
   },
   "4": {
    "no": "It will explode.",
    "yes": "It will explode as a supernova.",
    "why": "The marks are for the names of the stages."
   },
   "5": {
    "report": "A few students ended with a white dwarf. That is how a star like the Sun ends."
   }
  },
  "er": "Done very well. The protostar was the stage most often left out. A few ended with a white dwarf.",
  "off": true,
  "answers": [
   {
    "letter": "B",
    "mark": 3,
    "penalty": 0,
    "teaches": "A white dwarf is how a star like the Sun ends. Betelgeuse has far too much mass for that.",
    "text": [
     "Betelgeuse began as {1:a nebula}, which was pulled together by gravity to make {2:a protostar}. It got hotter until fusion started, and then it was {3:a main sequence star} for millions of years. After that it swelled up to become a red supergiant, which is what it is now. {x4:In the end its outer layers will drift away into space} and {x5:the hot core that is left will be a white dwarf}."
    ],
    "why": [
     [
      [
       4
      ],
      "A star with a high mass explodes. \"It will explode in **a supernova**\" would score."
     ],
     [
      [
       5
      ],
      "Change it to \"**a neutron star or a black hole**\"."
     ]
    ]
   },
   {
    "letter": "C",
    "mark": 4,
    "penalty": 1,
    "teaches": "All five stages are here, but one is in the wrong place. That takes one mark off.",
    "text": [
     "- {1:Nebula.}",
     "- {3:Main sequence star.}",
     "- {2:Protostar.}",
     "- Red supergiant.",
     "- {4:Supernova.}",
     "- {5:Neutron star.}"
    ],
    "why": [
     [
      [
       0
      ],
      "The **protostar comes before the main sequence star**. Swap them and this is 5 out of 5."
     ]
    ]
   },
   {
    "letter": "A",
    "mark": 5,
    "penalty": 0,
    "teaches": "Five stages in the right order, with a little about each.",
    "text": [
     "- Betelgeuse started as {1:a nebula, which is a cloud of dust and gas}.",
     "- Gravity pulled the dust and gas together to make {2:a protostar}.",
     "- When fusion started, it became {3:a main sequence star}.",
     "- When it ran out of hydrogen in its core, it became a red supergiant. This is what it is now.",
     "- It will explode in {4:a supernova}.",
     "- What is left will be {5:a neutron star or a black hole}."
    ],
    "why": []
   }
  ],
  "perfect": [
   [
    "Betelgeuse began as a nebula, a cloud of dust and gas.",
    [
     1
    ]
   ],
   [
    "Gravity pulled the dust and gas together to form a protostar.",
    [
     2
    ]
   ],
   [
    "When it was hot enough, fusion of hydrogen started and it became a main sequence star.",
    [
     3
    ]
   ],
   [
    "When the hydrogen in its core ran out, it became a red supergiant. This is the stage it is at now.",
    []
   ],
   [
    "It will explode in a supernova.",
    [
     4
    ]
   ],
   [
    "It will leave behind a neutron star, or a black hole if the core has enough mass.",
    [
     5
    ]
   ]
  ]
 }
];
