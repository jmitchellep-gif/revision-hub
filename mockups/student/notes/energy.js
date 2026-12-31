/* Energy notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.
   Definitions agree with the mark points in data/definitions.json where it has the term; <mark> shows the key words. Mistakes come from released papers only. Built by tools/student/notes/energy.py: change the words there. */
(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{})[4]={name:"Energy",sections:[
 {
  "star": "S30",
  "definitions": [
   {
    "id": "conservation",
    "term": "Conservation of energy",
    "q": "What is the principle of conservation of energy?",
    "text": "Energy cannot be <mark>created or destroyed</mark>. It can only be transferred from one store to another, so the total amount of energy stays the same.",
    "not": "“Energy cannot be lost”"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "4.2"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Energy store</th><th>It changes when</th></tr><tr><th>Chemical</th><td>a fuel burns or a battery charges</td></tr><tr><th>Kinetic</th><td>an object’s speed increases or decreases</td></tr><tr><th>Gravitational</th><td>an object is raised or lowered</td></tr><tr><th>Elastic</th><td>an object is stretched or squashed</td></tr><tr><th>Thermal</th><td>an object’s temperature increases or decreases</td></tr><tr><th>Magnetic</th><td>two magnets are moved apart or together</td></tr><tr><th>Electrostatic</th><td>two charges are moved apart or together</td></tr><tr><th>Nuclear</th><td>fission or fusion happens</td></tr></table>"
   },
   {
    "spec": [
     "4.2"
    ],
    "html": "Energy is transferred from store to store in four ways: <b>mechanically</b> (by a force), <b>electrically</b>, <b>by heating</b> and <b>by radiation</b> (light and sound)."
   },
   {
    "spec": [
     "4.1",
     "4.3"
    ],
    "html": "As a ball falls, its weight transfers energy <b>mechanically</b> from its gravitational store to its kinetic store. When it lands, the kinetic store empties and the thermal stores fill."
   },
   {
    "spec": [
     "4.1",
     "4.3"
    ],
    "html": "The total energy, in joules (J), never changes. So if one store decreases, others must increase by the same total amount."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 224\" role=\"img\" aria-label=\"A falling ball. Energy is transferred mechanically from the gravitational store of the ball to its kinetic store, then to the thermal stores of the ground and the surroundings when it lands.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4chainp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4chainn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4chaine\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4chaina\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"8\" y=\"10\" width=\"146\" height=\"72\" rx=\"10\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"81.0\" y=\"40\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">gravitational</text><text x=\"81.0\" y=\"68\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">store</text><path d=\"M158 46L266 46\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n4chaina)\"/><text x=\"212\" y=\"34\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">falls</text><rect x=\"270\" y=\"10\" width=\"142\" height=\"72\" rx=\"10\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"341.0\" y=\"40\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">kinetic</text><text x=\"341.0\" y=\"68\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">store</text><path d=\"M341 84L341 138\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n4chaina)\"/><text x=\"330\" y=\"118\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">hits the ground</text><rect x=\"270\" y=\"144\" width=\"142\" height=\"72\" rx=\"10\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"341.0\" y=\"174\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">thermal</text><text x=\"341.0\" y=\"202\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">store</text></svg>",
    "alt": "A falling ball. Energy is transferred mechanically from the gravitational store of the ball to its kinetic store, then to the thermal stores of the ground and the surroundings when it lands.",
    "label": "The energy stores of a ball that falls and lands"
   }
  ],
  "mistakes": [
   {
    "wrong": "The energy is lost when the ball lands.",
    "right": "It is not lost. It is transferred to the <b>thermal store</b> of the ground and the surroundings."
   },
   {
    "wrong": "A rocket’s gravitational store decreases as it rises.",
    "right": "It <b>increases</b>. The energy comes from the chemical store of the fuel."
   }
  ],
  "name": "Energy stores and conservation"
 },
 {
  "star": "S31",
  "definitions": [
   {
    "id": "efficiency",
    "term": "Efficiency",
    "q": "What is efficiency?",
    "text": "The proportion of the total energy supplied that is <mark>transferred usefully</mark>.",
    "eg": "an efficiency of 15% means that 15% of the total energy is transferred usefully, and 85% is wasted",
    "not": "“15% of the energy is lost”"
   }
  ],
  "formulas": [
   {
    "eq": "efficiency = (useful ÷ total) × 100%",
    "where": ""
   }
  ],
  "notes": [
   {
    "spec": [
     "4.4"
    ],
    "html": "Useful and total both mean energy output, in joules. Almost every machine transfers some energy to stores where it isn’t useful, often the thermal store of the surroundings. So its efficiency is <b>less than 100%</b>. A heater can reach 100%, because heating is its useful output. Energy is conserved, so the total energy is the useful energy added to the wasted energy."
   },
   {
    "spec": [
     "4.5"
    ],
    "html": "In a <b>Sankey diagram</b>, the width of each arrow shows the amount of energy. The useful energy goes straight on and the wasted energy turns away. The widths of the outputs add up to the width of the input."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 222\" role=\"img\" aria-label=\"A Sankey diagram. The input arrow of 400 joules splits into a narrow useful arrow of 100 joules that goes straight on and a wide wasted arrow of 300 joules that turns down.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4sankeyp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4sankeyn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4sankeye\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4sankeya\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M20 40H340V32L372 52.0L340 72V64H190A92 92 0 0 1 282 156V168H296L246.0 206L196 168H210V156A20 20 0 0 0 190 136H20Z\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"105\" y=\"82\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">input</text><text x=\"105\" y=\"108\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">400 J</text><text x=\"408\" y=\"104\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">useful 100 J</text><text x=\"318\" y=\"178\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">wasted</text><text x=\"318\" y=\"204\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">300 J</text></svg>",
    "alt": "A Sankey diagram. The input arrow of 400 joules splits into a narrow useful arrow of 100 joules that goes straight on and a wide wasted arrow of 300 joules that turns down.",
    "label": "A motor that is supplied with 400 J"
   }
  ],
  "example": {
   "spec": [
    "4.4"
   ],
   "ask": "A motor is supplied with 400 J. It transfers 100 J usefully. Calculate its efficiency and the energy wasted.",
   "lines": [
    [
     "efficiency",
     "(useful ÷ total) × 100%"
    ],
    [
     "",
     "(100 ÷ 400) × 100%"
    ],
    [
     "",
     "<b>25%</b>"
    ],
    [
     "wasted",
     "400 − 100"
    ],
    [
     "",
     "<b>300 J</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Using the wasted energy as the useful energy.",
    "right": "Useful energy is what the machine is <b>for</b>, such as lifting a load."
   },
   {
    "wrong": "Drawing every arrow of a Sankey diagram the same width.",
    "right": "Draw the widths <b>to scale</b>, and label every arrow."
   }
  ],
  "name": "Efficiency and Sankey diagrams"
 },
 {
  "star": "S32",
  "definitions": [
   {
    "id": "conduction",
    "term": "Conduction",
    "q": "What is conduction?",
    "text": "The transfer of energy through a material by <mark>vibrating particles</mark> that pass on their vibrations to their neighbours. In metals, free electrons also carry the energy.",
    "eg": "energy passing along a metal spoon in a hot drink"
   },
   {
    "id": "convection",
    "term": "Convection",
    "q": "What is convection?",
    "text": "The transfer of energy by the movement of a liquid or gas. The warmer part expands, becomes <mark>less dense</mark> and rises, and cooler liquid or gas takes its place.",
    "eg": "warm air rising above a heater"
   },
   {
    "id": "radiation",
    "term": "Thermal radiation",
    "q": "What is thermal radiation?",
    "text": "The transfer of energy by <mark>infrared waves</mark>. It does not need particles, so it can travel through a vacuum.",
    "eg": "energy from the Sun reaching the Earth"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "4.6"
    ],
    "html": "Energy is transferred by heating from a <b>hotter</b> place to a <b>colder</b> one. The bigger the difference in temperature, the faster the transfer."
   },
   {
    "spec": [
     "4.6"
    ],
    "html": "In <b>conduction</b>, the particles at the hot end vibrate more, collide with their neighbours and make them vibrate more too. Metals also have free electrons, which move through the metal and carry energy quickly, so metals are the best conductors. Gases are poor conductors because their particles are far apart."
   },
   {
    "spec": [
     "4.6",
     "4.7"
    ],
    "html": "In <b>convection</b>, a liquid or gas is heated, so it expands. That makes it less dense, so it rises. Cooler, denser liquid or gas sinks to take its place, and the cycle repeats. This is how one radiator warms a whole room."
   },
   {
    "spec": [
     "4.7"
    ],
    "html": "On a sunny day the temperature of the land increases faster than the temperature of the sea. Air above the land is heated and rises, and cooler air moves in from the sea. This is a sea breeze."
   },
   {
    "spec": [
     "4.9"
    ],
    "html": "To see convection, put a purple crystal of potassium manganate(VII) at the bottom of a beaker of water and heat gently below it. The colour follows the current."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 138\" role=\"img\" aria-label=\"Particles close together in a metal bar. They are all vibrating, and they vibrate more at the hot end. The vibrations are passed on towards the cold end.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4conductionp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4conductionn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4conductione\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4conductiona\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"12\" y=\"44\" width=\"396\" height=\"34\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><circle cx=\"30\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M20.0 28L40.0 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M17.0 28L22.0 24V32Z\" fill=\"#B84E00\"/><path d=\"M43.0 28L38.0 24V32Z\" fill=\"#B84E00\"/><circle cx=\"60\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M50.42 28L69.58 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M47.4 28L52.4 24V32Z\" fill=\"#B84E00\"/><path d=\"M72.6 28L67.6 24V32Z\" fill=\"#B84E00\"/><circle cx=\"90\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M80.84 28L99.16 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M77.8 28L82.8 24V32Z\" fill=\"#B84E00\"/><path d=\"M102.2 28L97.2 24V32Z\" fill=\"#B84E00\"/><circle cx=\"120\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M111.26 28L128.74 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M108.3 28L113.3 24V32Z\" fill=\"#B84E00\"/><path d=\"M131.7 28L126.7 24V32Z\" fill=\"#B84E00\"/><circle cx=\"150\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M141.68 28L158.32 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M138.7 28L143.7 24V32Z\" fill=\"#B84E00\"/><path d=\"M161.3 28L156.3 24V32Z\" fill=\"#B84E00\"/><circle cx=\"180\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M172.1 28L187.9 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M169.1 28L174.1 24V32Z\" fill=\"#B84E00\"/><path d=\"M190.9 28L185.9 24V32Z\" fill=\"#B84E00\"/><circle cx=\"210\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M202.52 28L217.48 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M199.5 28L204.5 24V32Z\" fill=\"#B84E00\"/><path d=\"M220.5 28L215.5 24V32Z\" fill=\"#B84E00\"/><circle cx=\"240\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M232.94 28L247.06 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M229.9 28L234.9 24V32Z\" fill=\"#B84E00\"/><path d=\"M250.1 28L245.1 24V32Z\" fill=\"#B84E00\"/><circle cx=\"270\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M263.36 28L276.64 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M260.4 28L265.4 24V32Z\" fill=\"#B84E00\"/><path d=\"M279.6 28L274.6 24V32Z\" fill=\"#B84E00\"/><circle cx=\"300\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M293.78 28L306.22 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M290.8 28L295.8 24V32Z\" fill=\"#B84E00\"/><path d=\"M309.2 28L304.2 24V32Z\" fill=\"#B84E00\"/><circle cx=\"330\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M324.2 28L335.8 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M321.2 28L326.2 24V32Z\" fill=\"#B84E00\"/><path d=\"M338.8 28L333.8 24V32Z\" fill=\"#B84E00\"/><circle cx=\"360\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M354.62 28L365.38 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M351.6 28L356.6 24V32Z\" fill=\"#B84E00\"/><path d=\"M368.4 28L363.4 24V32Z\" fill=\"#B84E00\"/><circle cx=\"390\" cy=\"61\" r=\"13\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M385.04 28L394.96 28\" stroke=\"#B84E00\" stroke-width=\"2\" fill=\"none\" /><path d=\"M382.0 28L387.0 24V32Z\" fill=\"#B84E00\"/><path d=\"M398.0 28L393.0 24V32Z\" fill=\"#B84E00\"/><text x=\"12\" y=\"106\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">hot end</text><text x=\"408\" y=\"106\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">cold end</text><path d=\"M128 100L276.0 100.0\" stroke=\"#B84E00\" stroke-width=\"3\" fill=\"none\" /><path d=\"M286 100L273.0 107.0L273.0 93.0Z\" fill=\"#B84E00\"/><text x=\"207\" y=\"128\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">energy</text></svg>",
    "alt": "Particles close together in a metal bar. They are all vibrating, and they vibrate more at the hot end. The vibrations are passed on towards the cold end.",
    "label": "Particles vibrate more at the hot end of a metal bar"
   },
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 228\" role=\"img\" aria-label=\"A convection current in a beaker heated at the bottom on one side. Warm water rises above the flame and cooler water sinks on the other side.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4convectionp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4convectionn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4convectione\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4convectiona\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M110 44H310V176Q310 184 302 184H118Q110 184 110 176Z\" fill=\"#D5E8F6\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M110 22V176Q110 184 118 184H302Q310 184 310 176V22\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M150 192q-14 18 0 28q14 -10 0 -28Z\" fill=\"#F0B24A\" stroke=\"#B84E00\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M150 164L150.0 86.0\" stroke=\"#B84E00\" stroke-width=\"3.4\" fill=\"none\" /><path d=\"M150 76L157.0 89.0L143.0 89.0Z\" fill=\"#B84E00\"/><path d=\"M172 62L242.0 62.0\" stroke=\"var(--lt-ink)\" stroke-width=\"3\" fill=\"none\" /><path d=\"M252 62L239.0 69.0L239.0 55.0Z\" fill=\"var(--lt-ink)\"/><path d=\"M274 76L274.0 154.0\" stroke=\"#0072B2\" stroke-width=\"3.4\" fill=\"none\" /><path d=\"M274 164L267.0 151.0L281.0 151.0Z\" fill=\"#0072B2\"/><path d=\"M252 168L182.0 168.0\" stroke=\"var(--lt-ink)\" stroke-width=\"3\" fill=\"none\" /><path d=\"M172 168L185.0 161.0L185.0 175.0Z\" fill=\"var(--lt-ink)\"/><text x=\"98\" y=\"100\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">warm:</text><text x=\"98\" y=\"126\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">rises</text><text x=\"322\" y=\"100\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">cool:</text><text x=\"322\" y=\"126\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">sinks</text></svg>",
    "alt": "A convection current in a beaker heated at the bottom on one side. Warm water rises above the flame and cooler water sinks on the other side.",
    "label": "A convection current in water"
   }
  ],
  "practical": {
   "title": "Practical: which material conducts best?",
   "spec": [
    "4.9"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 212\" role=\"img\" aria-label=\"Three rods of the same size, copper, iron and glass, touch a heater at one end. A coin is stuck under the other end of each rod with wax.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4rodsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4rodsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4rodse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4rodsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"14\" y=\"34\" width=\"50\" height=\"142\" rx=\"6\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"39\" y=\"24\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">heater</text><rect x=\"64\" y=\"48\" width=\"220\" height=\"12\" rx=\"3\" fill=\"#E0A070\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><ellipse cx=\"276\" cy=\"64\" rx=\"7\" ry=\"4\" fill=\"#F0E442\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><rect x=\"262\" y=\"68\" width=\"28\" height=\"7\" rx=\"3\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"304\" y=\"62\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">copper</text><rect x=\"64\" y=\"98\" width=\"220\" height=\"12\" rx=\"3\" fill=\"#C3CAD6\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><ellipse cx=\"276\" cy=\"114\" rx=\"7\" ry=\"4\" fill=\"#F0E442\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><rect x=\"262\" y=\"118\" width=\"28\" height=\"7\" rx=\"3\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"304\" y=\"112\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">iron</text><rect x=\"64\" y=\"148\" width=\"220\" height=\"12\" rx=\"3\" fill=\"#DCEBF5\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><ellipse cx=\"276\" cy=\"164\" rx=\"7\" ry=\"4\" fill=\"#F0E442\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><rect x=\"262\" y=\"168\" width=\"28\" height=\"7\" rx=\"3\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"304\" y=\"162\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">glass</text><text x=\"276\" y=\"202\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">coin held on with wax</text></svg>",
   "alt": "Three rods of the same size, copper, iron and glass, touch a heater at one end. A coin is stuck under the other end of each rod with wax.",
   "steps": [
    "Use wax to fix a coin at the same distance along each rod.",
    "Put the other ends of the rods against the same heater, and start a stopwatch.",
    "Record the time for each coin to fall.",
    "Repeat, and find the mean time for each material. The <b>shortest</b> time shows the best conductor.",
    "Draw a bar chart, because the material is a categoric variable."
   ],
   "variables": [
    [
     "Independent",
     "the material"
    ],
    [
     "Dependent",
     "the time for the coin to fall"
    ],
    [
     "Control",
     "the size of the rods, the mass of the coins and of the wax"
    ]
   ]
  },
  "mistakes": [
   {
    "wrong": "Particles expand when a gas is heated.",
    "right": "The <b>gas</b> expands. Its particles stay the same size and move <b>further apart</b>."
   },
   {
    "wrong": "Particles in a solid start to vibrate when it is heated.",
    "right": "They are always vibrating. Heating makes them vibrate <b>more</b>."
   },
   {
    "wrong": "Energy reaches the Earth from the Sun by conduction.",
    "right": "Space has <b>no particles</b>, so the energy can only arrive by <b>radiation</b>."
   }
  ],
  "name": "Conduction, convection and radiation"
 },
 {
  "star": "S33",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "4.8"
    ],
    "html": "All objects emit and absorb infrared radiation. A hotter object emits more each second."
   },
   {
    "spec": [
     "4.8"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Surface</th><th>Absorbing</th><th>Emitting</th></tr><tr><th>Dull, black</th><td>good</td><td>good</td></tr><tr><th>Shiny, white or silver</th><td>poor, because it reflects</td><td>poor</td></tr></table>"
   },
   {
    "spec": [
     "4.10"
    ],
    "html": "To keep something hot, reduce each kind of transfer. A <b>vacuum</b> has no particles, so it stops conduction and convection. <b>Shiny</b> surfaces are poor emitters and reflect radiation. A <b>lid</b> reduces convection and evaporation."
   },
   {
    "spec": [
     "4.10"
    ],
    "html": "Wool, loft insulation and double glazing <b>trap air</b>. Air is a poor conductor, and trapped air can’t move far enough to form a convection current."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 222\" role=\"img\" aria-label=\"A vacuum flask holding a hot drink. It has a lid, two shiny walls and a vacuum between the walls.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4flaskp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4flaskn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4flaske\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4flaska\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M150 54V186Q150 208 172 208H220Q242 208 242 186V54\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M166 54V178Q166 192 180 192H212Q226 192 226 178V54\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><rect x=\"144\" y=\"24\" width=\"104\" height=\"30\" rx=\"6\" fill=\"#0072B2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M254 39L292 39\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"298\" y=\"46\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">lid</text><path d=\"M234 96L292 96\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"298\" y=\"103\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">vacuum</text><path d=\"M227 150L292 150\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"298\" y=\"157\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">shiny</text><text x=\"298\" y=\"183\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">surfaces</text><text x=\"196\" y=\"130\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">hot</text><text x=\"196\" y=\"156\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">drink</text></svg>",
    "alt": "A vacuum flask holding a hot drink. It has a lid, two shiny walls and a vacuum between the walls.",
    "label": "A vacuum flask"
   }
  ],
  "practical": {
   "title": "Practical: which surface absorbs radiation best?",
   "spec": [
    "4.9"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 216\" role=\"img\" aria-label=\"A dull black can and a shiny silver can of water stand the same distance from a heater, each with a thermometer in it.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4cansp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4cansn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4canse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4cansa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M100 16L100 70\" stroke=\"var(--lt-ink)\" stroke-width=\"3.2\" fill=\"none\" /><path d=\"M100 26L100 60\" stroke=\"#B84E00\" stroke-width=\"1.4\" fill=\"none\" /><rect x=\"70\" y=\"56\" width=\"60\" height=\"84\" rx=\"5\" fill=\"#1F2A3C\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"100\" y=\"174\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">dull black</text><path d=\"M320 16L320 70\" stroke=\"var(--lt-ink)\" stroke-width=\"3.2\" fill=\"none\" /><path d=\"M320 26L320 60\" stroke=\"#B84E00\" stroke-width=\"1.4\" fill=\"none\" /><rect x=\"290\" y=\"56\" width=\"60\" height=\"84\" rx=\"5\" fill=\"#F4F7FB\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"320\" y=\"174\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">shiny silver</text><rect x=\"186\" y=\"60\" width=\"48\" height=\"76\" rx=\"5\" fill=\"#F3C38A\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"210\" y=\"46\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">heater</text><path d=\"M144 78q6 -7 12 0t12 0\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M250 78q6 -7 12 0t12 0\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M144 98q6 -7 12 0t12 0\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M250 98q6 -7 12 0t12 0\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M144 118q6 -7 12 0t12 0\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M250 118q6 -7 12 0t12 0\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M132 148L186 148\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n4cansa)\" marker-end=\"url(#n4cansa)\"/><path d=\"M234 148L288 148\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n4cansa)\" marker-end=\"url(#n4cansa)\"/><text x=\"210\" y=\"204\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">equal distances</text></svg>",
   "alt": "A dull black can and a shiny silver can of water stand the same distance from a heater, each with a thermometer in it.",
   "steps": [
    "Pour equal volumes of cold water into a dull black can and a shiny silver can of the same size.",
    "Measure the starting temperature of the water in each can.",
    "Put the cans the same distance from a heater.",
    "Record both temperatures every minute for ten minutes.",
    "Repeat, and plot temperature against time. The temperature of the water in the black can increases faster."
   ],
   "variables": [
    [
     "Independent",
     "the surface of the can"
    ],
    [
     "Dependent",
     "the temperature of the water"
    ],
    [
     "Control",
     "the volume of water, the starting temperature and the distance"
    ]
   ]
  },
  "mistakes": [
   {
    "wrong": "A black car warms up faster because black is a better conductor.",
    "right": "Black is a better <b>absorber of infrared radiation</b>."
   },
   {
    "wrong": "“Insulation traps heat.”",
    "right": "It traps <b>air</b>, which is a poor conductor and can’t form a convection current."
   }
  ],
  "name": "Radiation and insulation"
 },
 {
  "star": "S34",
  "definitions": [
   {
    "id": "work",
    "term": "Work done",
    "q": "What is work done?",
    "text": "The <mark>energy transferred</mark> when a force moves an object. It is the force multiplied by the distance moved in the direction of the force."
   }
  ],
  "formulas": [
   {
    "eq": "work done = force × distance moved",
    "where": "W = F × d"
   }
  ],
  "notes": [
   {
    "spec": [
     "4.11"
    ],
    "html": "The distance must be in the <b>direction of the force</b>. To lift a box you pull up, so use the height it rises, not how far it moves sideways."
   },
   {
    "spec": [
     "4.12"
    ],
    "html": "Work done is <b>equal to</b> the energy transferred, so both are in joules. When you push a box, energy goes from your chemical store to its kinetic store, and to thermal stores because of friction."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 132\" role=\"img\" aria-label=\"A box is pushed by a force F and moves a distance d in the direction of the force.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4workp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4workn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4worke\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4worka\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M10 92L410 92\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" fill=\"none\" /><rect x=\"96\" y=\"42\" width=\"62\" height=\"50\" rx=\"6\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M30 67L82.0 67.0\" stroke=\"#B84E00\" stroke-width=\"4\" fill=\"none\" /><path d=\"M92 67L79.0 74.0L79.0 60.0Z\" fill=\"#B84E00\"/><text x=\"58\" y=\"52\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">F</text><rect x=\"306\" y=\"42\" width=\"62\" height=\"50\" rx=\"6\" fill=\"none\" stroke=\"var(--lt-soft)\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/><path d=\"M158 112L368 112\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n4worka)\" marker-end=\"url(#n4worka)\"/><path d=\"M158 92L158 118\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M368 92L368 118\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><text x=\"232\" y=\"80\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">d</text></svg>",
    "alt": "A box is pushed by a force F and moves a distance d in the direction of the force.",
    "label": "Work done by a force"
   }
  ],
  "example": {
   "spec": [
    "4.11"
   ],
   "ask": "A motor does 30 kJ of work to pull a truck 12 m. Calculate the force on the truck.",
   "lines": [
    [
     "work done",
     "30 × 1000"
    ],
    [
     "",
     "30 000 J"
    ],
    [
     "W",
     "F × d"
    ],
    [
     "30 000",
     "F × 12"
    ],
    [
     "F",
     "30 000 ÷ 12"
    ],
    [
     "",
     "<b>2500 N</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Using 41 in the equation for 41 kJ of work.",
    "right": "Change to joules first: 41 kJ = <b>41 000 J</b>."
   },
   {
    "wrong": "Using centimetres for the distance.",
    "right": "Change to metres first: 24 cm = <b>0.24 m</b>."
   }
  ],
  "name": "Work done"
 },
 {
  "star": "S35",
  "definitions": [],
  "formulas": [
   {
    "eq": "GPE = mass × g × height",
    "where": "GPE = m × g × h"
   },
   {
    "eq": "KE = ½ × mass × speed²",
    "where": "KE = ½ × m × v²"
   }
  ],
  "notes": [
   {
    "spec": [
     "4.13"
    ],
    "html": "GPE is gravitational potential energy, KE is kinetic energy, and g is the gravitational field strength, which is 10 N/kg on Earth."
   },
   {
    "spec": [
     "4.13"
    ],
    "html": "Lifting an object at a steady speed needs a force equal to its weight, m × g. Multiply that by the height to find the work done, which is the energy gained by the gravitational store."
   },
   {
    "spec": [
     "4.14"
    ],
    "html": "The speed is squared, so <b>twice</b> the speed gives <b>four times</b> the kinetic energy."
   },
   {
    "spec": [
     "4.15"
    ],
    "html": "As an object falls, energy is transferred from its gravitational store to its kinetic store. If air resistance is small enough to ignore, <b>GPE lost = KE gained</b>. If not, some energy goes to thermal stores, so the KE gained is less than the GPE lost."
   }
  ],
  "diagrams": [
   {
    "after": 4,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 216\" role=\"img\" aria-label=\"A ball falls from height h. At the top all its energy is in the gravitational store, halfway down half is in the gravitational store and half in the kinetic store, and just before it lands all of it is in the kinetic store.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4fallp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4falln\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4falle\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4falla\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M20 201L180 201\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" /><text x=\"208\" y=\"30\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">GPE</text><text x=\"322\" y=\"30\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">KE</text><circle cx=\"70\" cy=\"52\" r=\"12\" fill=\"#B84E00\"/><rect x=\"208\" y=\"43\" width=\"84\" height=\"18\" rx=\"3\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><rect x=\"208\" y=\"43\" width=\"84.0\" height=\"18\" rx=\"3\" fill=\"#0072B2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><rect x=\"322\" y=\"43\" width=\"84\" height=\"18\" rx=\"3\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><circle cx=\"70\" cy=\"120\" r=\"12\" fill=\"#B84E00\"/><rect x=\"208\" y=\"111\" width=\"84\" height=\"18\" rx=\"3\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><rect x=\"208\" y=\"111\" width=\"42.0\" height=\"18\" rx=\"3\" fill=\"#0072B2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><rect x=\"322\" y=\"111\" width=\"84\" height=\"18\" rx=\"3\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><rect x=\"322\" y=\"111\" width=\"42.0\" height=\"18\" rx=\"3\" fill=\"#E8A33D\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><circle cx=\"70\" cy=\"188\" r=\"12\" fill=\"#B84E00\"/><rect x=\"208\" y=\"179\" width=\"84\" height=\"18\" rx=\"3\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><rect x=\"322\" y=\"179\" width=\"84\" height=\"18\" rx=\"3\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><rect x=\"322\" y=\"179\" width=\"84.0\" height=\"18\" rx=\"3\" fill=\"#E8A33D\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><path d=\"M70 70L70.0 90.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M70 100L63.0 87.0L77.0 87.0Z\" fill=\"var(--lt-ink)\"/><path d=\"M70 138L70.0 158.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M70 168L63.0 155.0L77.0 155.0Z\" fill=\"var(--lt-ink)\"/><path d=\"M130 64L130 200\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n4falla)\" marker-end=\"url(#n4falla)\"/><text x=\"142\" y=\"134\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">h</text></svg>",
    "alt": "A ball falls from height h. At the top all its energy is in the gravitational store, halfway down half is in the gravitational store and half in the kinetic store, and just before it lands all of it is in the kinetic store.",
    "label": "A ball falling without air resistance"
   }
  ],
  "example": {
   "spec": [
    "4.13",
    "4.14",
    "4.15"
   ],
   "ask": "A ball of mass 200 g falls 1.8 m. Calculate the GPE it loses and its speed just before it lands. Ignore air resistance.",
   "lines": [
    [
     "mass",
     "200 ÷ 1000"
    ],
    [
     "",
     "0.20 kg"
    ],
    [
     "GPE",
     "m × g × h"
    ],
    [
     "",
     "0.20 × 10 × 1.8"
    ],
    [
     "",
     "<b>3.6 J</b>"
    ],
    [
     "KE",
     "½ × m × v²"
    ],
    [
     "3.6",
     "½ × 0.20 × v²"
    ],
    [
     "v²",
     "3.6 ÷ 0.10"
    ],
    [
     "v",
     "√36"
    ],
    [
     "",
     "<b>6.0 m/s</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "KE = ½ × m × v",
    "right": "<b>Square</b> the speed: KE = ½ × m × v². To find v, take the <b>square root</b> at the end."
   },
   {
    "wrong": "Using a mass in grams.",
    "right": "Change to kilograms first: 5.5 g = <b>0.0055 kg</b>."
   },
   {
    "wrong": "A marble gains gravitational potential energy as it falls.",
    "right": "It <b>loses</b> GPE and gains KE."
   }
  ],
  "name": "GPE and KE"
 },
 {
  "star": "S36",
  "definitions": [
   {
    "id": "power",
    "term": "Power",
    "q": "What is power?",
    "text": "The <mark>rate</mark> of energy transfer (or the rate of doing work). One watt is one joule transferred each second.",
    "not": "“The amount of energy in a given time”"
   }
  ],
  "formulas": [
   {
    "eq": "power = work done ÷ time taken",
    "where": "P = W ÷ t"
   }
  ],
  "notes": [
   {
    "spec": [
     "4.16"
    ],
    "html": "One watt (W) is one joule per second (J/s). A 60 W lamp transfers 60 J every second. In P = W ÷ t, W means the work done or the energy transferred, not watts."
   }
  ],
  "diagrams": [],
  "example": {
   "spec": [
    "4.17"
   ],
   "ask": "A 2.0 kW kettle is on for 3.0 minutes. Calculate the energy it transfers.",
   "lines": [
    [
     "power",
     "2.0 × 1000"
    ],
    [
     "",
     "2000 W"
    ],
    [
     "time",
     "3.0 × 60"
    ],
    [
     "",
     "180 s"
    ],
    [
     "P",
     "W ÷ t"
    ],
    [
     "2000",
     "W ÷ 180"
    ],
    [
     "W",
     "2000 × 180"
    ],
    [
     "",
     "<b>360 000 J</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Power is the amount of energy transferred in a given time.",
    "right": "Power is the <b>rate</b> of energy transfer: the energy transferred <b>per second</b>."
   },
   {
    "wrong": "Using a time in hours.",
    "right": "Change to seconds first, by multiplying by 3600: 2.5 hours = <b>9000 s</b>."
   }
  ],
  "name": "Power"
 },
 {
  "star": "S75",
  "only": "4PH1",
  "definitions": [
   {
    "id": "renewable",
    "term": "Renewable energy resource",
    "q": "What is a renewable energy resource?",
    "text": "An energy resource that will <mark>not run out</mark>, because it is replaced naturally.",
    "eg": "wind, solar, waves, tides, hydroelectric, geothermal",
    "not": "“It can be re-used”",
    "only": "4PH1"
   },
   {
    "id": "nonrenewable",
    "term": "Non-renewable energy resource",
    "q": "What is a non-renewable energy resource?",
    "text": "An energy resource that <mark>will run out</mark>, because it cannot be replaced once it is used.",
    "eg": "coal, oil, natural gas, nuclear fuel",
    "not": "“It cannot be renewed”",
    "only": "4PH1"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "4.18P"
    ],
    "html": "In most power stations, moving steam, water or air transfers energy <b>mechanically</b> to the kinetic store of a <b>turbine</b>. The turbine turns a <b>generator</b>, which transfers energy <b>electrically</b>."
   },
   {
    "spec": [
     "4.18P"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Resource</th><th>Where the energy comes from</th></tr><tr><th>Fossil fuels</th><td>The <b>chemical</b> store of coal, oil or gas. Burning it heats water to make steam.</td></tr><tr><th>Nuclear</th><td>The <b>nuclear</b> store of uranium. Fission heats water to make steam.</td></tr><tr><th>Geothermal</th><td>The <b>thermal</b> store of hot rocks. They heat water to make steam.</td></tr><tr><th>Wind</th><td>The <b>kinetic</b> store of moving air.</td></tr><tr><th>Water</th><td>The <b>gravitational</b> store of water behind a dam or tidal barrier, or the <b>kinetic</b> store of waves.</td></tr><tr><th>Solar heating</th><td>Radiation from the Sun. It heats water for homes.</td></tr><tr><th>Solar cells</th><td>Light from the Sun. The cells transfer energy electrically, with no turbine.</td></tr></table>"
   },
   {
    "spec": [
     "4.19P"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Resource</th><th>Advantage</th><th>Disadvantage</th></tr><tr><th>Fossil fuels</th><td>output can change to meet demand</td><td>non-renewable; carbon dioxide causes global warming</td></tr><tr><th>Nuclear</th><td>no carbon dioxide</td><td>non-renewable; waste stays radioactive for a long time</td></tr><tr><th>Geothermal</th><td>works all the time; renewable</td><td>only possible in some places</td></tr><tr><th>Wind</th><td>renewable; no carbon dioxide</td><td>no output when there is no wind; noisy</td></tr><tr><th>Hydroelectric</th><td>renewable; output can change to meet demand</td><td>needs hills, and floods land</td></tr><tr><th>Tidal</th><td>renewable; tides can be predicted</td><td>can harm wildlife; only possible in some places</td></tr><tr><th>Waves</th><td>renewable; no carbon dioxide</td><td>no output when the sea is calm</td></tr><tr><th>Solar</th><td>renewable; no carbon dioxide</td><td>no output at night; takes up a lot of space</td></tr></table>"
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 194\" role=\"img\" aria-label=\"Fuel heats water in a boiler to make steam, and the steam turns a turbine. Wind or moving water turns a turbine directly. The turbine turns a generator, which transfers energy electrically.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n4stationp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n4stationn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n4statione\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n4stationa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"8\" y=\"12\" width=\"100\" height=\"42\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"58.0\" y=\"40\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">fuel</text><path d=\"M58 56L58 84\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n4stationa)\"/><rect x=\"8\" y=\"88\" width=\"100\" height=\"42\" rx=\"6\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"58.0\" y=\"116\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">boiler</text><path d=\"M110 109L154 109\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n4stationa)\"/><rect x=\"158\" y=\"88\" width=\"100\" height=\"42\" rx=\"6\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"208.0\" y=\"116\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">turbine</text><path d=\"M260 109L304 109\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n4stationa)\"/><rect x=\"308\" y=\"88\" width=\"104\" height=\"42\" rx=\"6\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"360.0\" y=\"116\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">generator</text><rect x=\"132\" y=\"12\" width=\"152\" height=\"42\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"208.0\" y=\"40\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">wind or water</text><path d=\"M208 56L208 84\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n4stationa)\"/><text x=\"133\" y=\"154\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">steam</text><path d=\"M360 132L360 162\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n4stationa)\"/><text x=\"360\" y=\"184\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">electricity</text></svg>",
    "alt": "Fuel heats water in a boiler to make steam, and the steam turns a turbine. Wind or moving water turns a turbine directly. The turbine turns a generator, which transfers energy electrically.",
    "label": "From the energy resource to electricity"
   }
  ],
  "mistakes": [
   {
    "wrong": "“It is expensive”, as a disadvantage of solar cells.",
    "right": "Set-up cost isn’t credited. Say something about solar itself: there is <b>no output at night</b>."
   },
   {
    "wrong": "Natural gas is a renewable resource.",
    "right": "It is a <b>fossil fuel</b>, so it will run out."
   },
   {
    "wrong": "Nuclear fuel is a fossil fuel.",
    "right": "Uranium is non-renewable, but the fossil fuels are <b>coal, oil and natural gas</b>."
   }
  ],
  "name": "Power stations"
 }
]};
