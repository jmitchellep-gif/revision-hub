/* Made by tools/topic/make-long-answers.py from data/exam/long-answers/source. Don't edit by hand. */
window.COSMOS_LONG = [
 {
  "id": "IG-PH-2P-2311-Q4b",
  "idea": "Transformers",
  "paper": "November 2023, Paper 2P, Question 4(b)",
  "star": "S79",
  "topic": 6,
  "only": "4PH1",
  "fig": "IG-PH-2P-2311/Q4-fig1",
  "alt": "An iron core with a primary coil, labelled 16 W a.c. input, and a secondary coil with two output terminals.",
  "q": [
   "The diagram shows a step-down transformer.",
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
  "after": "",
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
 }
];
