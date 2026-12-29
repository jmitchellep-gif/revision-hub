/* Matter notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.
   Definitions agree with the mark points in data/definitions.json where it has the term; <mark> shows the key words. Mistakes come from released papers only. Built by tools/student/notes/matter.py: change the words there. */
(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{})[5]={name:"Matter",sections:[
 {
  "star": "S37",
  "definitions": [
   {
    "id": "density",
    "term": "Density",
    "q": "What is density?",
    "text": "The mass <mark>per unit volume</mark> of a material.",
    "eg": "water has a density of 1000 kg/m³, so each cubic metre has a mass of 1000 kg"
   }
  ],
  "formulas": [
   {
    "eq": "density = mass ÷ volume",
    "where": "ρ = m ÷ V"
   }
  ],
  "notes": [
   {
    "spec": [
     "5.3"
    ],
    "html": "Density compares materials fairly, because it uses the same volume of each one. A block of steel has more mass than a block of wood of the same size, so steel is denser."
   },
   {
    "spec": [
     "5.1",
     "5.3"
    ],
    "html": "Match the units. Kilograms and m³ give a density in kg/m³. Grams and cm³ give a density in g/cm³."
   }
  ],
  "diagrams": [],
  "example": {
   "spec": [
    "5.3"
   ],
   "ask": "A bottle has a mass of 60 g when empty and 180 g when it holds 150 cm³ of oil. Calculate the density of the oil.",
   "lines": [
    [
     "mass of oil",
     "180 − 60"
    ],
    [
     "",
     "120 g"
    ],
    [
     "ρ",
     "m ÷ V"
    ],
    [
     "",
     "120 ÷ 150"
    ],
    [
     "",
     "<b>0.80 g/cm³</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Using the mass of a full bottle as the mass of the liquid.",
    "right": "<b>Subtract</b> the mass of the empty bottle first."
   },
   {
    "wrong": "Giving kg/m³ as the unit when the mass is in g and the volume is in cm³.",
    "right": "Those units give <b>g/cm³</b>."
   }
  ],
  "name": "Density"
 },
 {
  "star": "S38",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "5.4"
    ],
    "html": "To find a density, measure the mass and the volume, then divide."
   },
   {
    "spec": [
     "5.4"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Object</th><th>How to find its volume</th></tr><tr><th>Regular solid</th><td>Measure its sides with a ruler or callipers, and calculate the volume.</td></tr><tr><th>Irregular solid</th><td>Put it in a displacement can. It pushes out its own volume of water.</td></tr><tr><th>Liquid</th><td>Pour it into a measuring cylinder.</td></tr></table>"
   }
  ],
  "diagrams": [],
  "practical": {
   "title": "Practical: what is the density of a stone?",
   "spec": [
    "5.4"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 198\" role=\"img\" aria-label=\"A displacement can full of water to the spout. A stone lowered in on a thread pushes water out into a measuring cylinder. The volume collected is the volume of the stone.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5canp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5cann\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5cane\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5cana\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M90 62V170Q90 176 96 176H194Q200 176 200 170V74L238 88V78L200 62Z\" fill=\"#D5E8F6\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M90 34V170Q90 176 96 176H194Q200 176 200 170V74L236 90\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M200 34V62L240 78\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M90 62L200 62\" stroke=\"#0072B2\" stroke-width=\"2\" fill=\"none\" /><path d=\"M122 150q-4 -22 16 -28q26 -6 34 12q8 22 -10 28q-34 6 -40 -12Z\" fill=\"#9AA6B8\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M146 122L146 16\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><path d=\"M243 90q10 8 10 40\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M236 112V186H276V112\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><rect x=\"237\" y=\"146\" width=\"38\" height=\"39\" rx=\"0\" fill=\"#D5E8F6\" stroke=\"none\" stroke-width=\"0\"/><path d=\"M236 112V186H276V112\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M276 124L266 124\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M276 136L266 136\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M276 148L266 148\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M276 160L266 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M276 172L266 172\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><text x=\"80\" y=\"110\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">full</text><text x=\"80\" y=\"136\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">to the</text><text x=\"80\" y=\"162\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">spout</text><text x=\"290\" y=\"150\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">volume of</text><text x=\"290\" y=\"176\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">the stone</text></svg>",
   "alt": "A displacement can full of water to the spout. A stone lowered in on a thread pushes water out into a measuring cylinder. The volume collected is the volume of the stone.",
   "steps": [
    "Check that the balance reads zero. Measure the mass of the dry stone.",
    "Fill the displacement can to the spout, and wait until the dripping stops.",
    "Put an empty measuring cylinder under the spout. Lower the stone in slowly on a thread until it is covered.",
    "Put the measuring cylinder on a level surface. Read the bottom of the curved water surface (the meniscus) at eye level.",
    "Divide the mass by the volume. Dry the stone, repeat, and find the mean."
   ]
  },
  "mistakes": [
   {
    "wrong": "Use a scale to measure the mass.",
    "right": "The instrument is a <b>balance</b>."
   },
   {
    "wrong": "“Avoid parallax”, and nothing more.",
    "right": "Say how: read the <b>bottom of the meniscus</b> at <b>eye level</b>."
   }
  ],
  "name": "Measuring density (practical)"
 },
 {
  "star": "S39",
  "definitions": [
   {
    "id": "pressure",
    "term": "Pressure",
    "q": "What is pressure?",
    "text": "The force <mark>per unit area</mark> acting at right angles to a surface. One pascal is one newton on each square metre."
   }
  ],
  "formulas": [
   {
    "eq": "pressure = force ÷ area",
    "where": "p = F ÷ A"
   }
  ],
  "notes": [
   {
    "spec": [
     "5.5"
    ],
    "html": "The same force on a smaller area gives more force on each square metre, so the pressure is larger. That is why a sharp knife cuts well, and why snowshoes stop you sinking."
   },
   {
    "spec": [
     "5.1",
     "5.5"
    ],
    "html": "One pascal (Pa) is one newton per square metre (N/m²). For an object standing on the ground, the force is its <b>weight</b>, W = m × g."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 180\" role=\"img\" aria-label=\"The same block stands on a large face and on a small face. The weight is the same, so the pressure is greater under the small face.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5areap\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5arean\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5areae\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5areaa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"38\" y=\"86\" width=\"96\" height=\"44\" rx=\"5\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"94\" y=\"74\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">weight</text><rect x=\"278\" y=\"34\" width=\"44\" height=\"96\" rx=\"5\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M4 130L416 130\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" /><text x=\"98\" y=\"160\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">large area</text><text x=\"312\" y=\"160\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">small area</text><text x=\"334\" y=\"100\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">weight</text><circle cx=\"86\" cy=\"108\" r=\"4\" fill=\"#B84E00\"/><path d=\"M86 108L86.0 161.0\" stroke=\"#B84E00\" stroke-width=\"4\" fill=\"none\" /><path d=\"M86 171L79.0 158.0L93.0 158.0Z\" fill=\"#B84E00\"/><circle cx=\"300\" cy=\"82\" r=\"4\" fill=\"#B84E00\"/><path d=\"M300 82L300.0 135.0\" stroke=\"#B84E00\" stroke-width=\"4\" fill=\"none\" /><path d=\"M300 145L293.0 132.0L307.0 132.0Z\" fill=\"#B84E00\"/></svg>",
    "alt": "The same block stands on a large face and on a small face. The weight is the same, so the pressure is greater under the small face.",
    "label": "One block, standing in two ways"
   }
  ],
  "example": {
   "spec": [
    "5.5"
   ],
   "ask": "A student of mass 48 kg stands on both feet. The total area of contact is 0.030 m². Calculate the pressure on the ground.",
   "lines": [
    [
     "W",
     "m × g"
    ],
    [
     "",
     "48 × 10"
    ],
    [
     "",
     "480 N"
    ],
    [
     "p",
     "F ÷ A"
    ],
    [
     "",
     "480 ÷ 0.030"
    ],
    [
     "",
     "<b>16 000 Pa</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Using the mass as the force.",
    "right": "Find the <b>weight</b> first: multiply the mass in kg by 10 N/kg."
   },
   {
    "wrong": "260 kPa = 260 Pa",
    "right": "One kilopascal is 1000 Pa: 260 kPa = <b>260 000 Pa</b>."
   },
   {
    "wrong": "A board of nails is safe because the pressure is spread out.",
    "right": "The <b>force</b> is spread over a larger area, so the pressure is smaller."
   }
  ],
  "name": "Pressure"
 },
 {
  "star": "S40",
  "definitions": [],
  "formulas": [
   {
    "eq": "pressure difference = height × density × g",
    "where": "p = h × ρ × g"
   }
  ],
  "notes": [
   {
    "spec": [
     "5.7"
    ],
    "html": "The deeper you go, the more liquid there is above you. Its weight pushes down, so the pressure increases with depth. The same depth of a denser liquid weighs more, so its pressure increases faster."
   },
   {
    "spec": [
     "5.6"
    ],
    "html": "In a liquid or gas at rest, the pressure at a point acts <b>equally in all directions</b>, because the particles move randomly in every direction."
   },
   {
    "spec": [
     "5.7"
    ],
    "html": "In the equation, h is the depth in metres, ρ is the density in kg/m³ and g is the gravitational field strength, 10 N/kg. It gives the pressure caused by the <b>liquid</b>. For the total pressure, add the pressure of the atmosphere at the surface."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 194\" role=\"img\" aria-label=\"A point at depth h in a tank of water. The pressure at the point is equal in all directions.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5depthp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5depthn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5depthe\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5deptha\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"120\" y=\"34\" width=\"180\" height=\"150\" rx=\"3\" fill=\"#D5E8F6\" stroke=\"none\" stroke-width=\"0\"/><path d=\"M120 14V178Q120 184 126 184H294Q300 184 300 178V14\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M120 34L300 34\" stroke=\"#0072B2\" stroke-width=\"2\" fill=\"none\" /><path d=\"M266.0 128.0L250.0 128.0\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M240.0 128.0L253.0 121.0L253.0 135.0Z\" fill=\"#0072B2\"/><path d=\"M255.5 153.5L244.2 142.2\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M237.1 135.1L251.2 139.3L241.3 149.2Z\" fill=\"#0072B2\"/><path d=\"M230.0 164.0L230.0 148.0\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M230.0 138.0L237.0 151.0L223.0 151.0Z\" fill=\"#0072B2\"/><path d=\"M204.5 153.5L215.8 142.2\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M222.9 135.1L218.7 149.2L208.8 139.3Z\" fill=\"#0072B2\"/><path d=\"M194.0 128.0L210.0 128.0\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M220.0 128.0L207.0 135.0L207.0 121.0Z\" fill=\"#0072B2\"/><path d=\"M204.5 102.5L215.8 113.8\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M222.9 120.9L208.8 116.7L218.7 106.8Z\" fill=\"#0072B2\"/><path d=\"M230.0 92.0L230.0 108.0\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M230.0 118.0L223.0 105.0L237.0 105.0Z\" fill=\"#0072B2\"/><path d=\"M255.5 102.5L244.2 113.8\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M237.1 120.9L241.3 106.8L251.2 116.7Z\" fill=\"#0072B2\"/><circle cx=\"230\" cy=\"128\" r=\"4\" fill=\"var(--lt-ink)\"/><path d=\"M152 34L152 128\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n5deptha)\" marker-end=\"url(#n5deptha)\"/><path d=\"M140 128L190 128\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><text x=\"137\" y=\"88\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">h</text><text x=\"312\" y=\"120\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">equal in all</text><text x=\"312\" y=\"146\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">directions</text></svg>",
    "alt": "A point at depth h in a tank of water. The pressure at the point is equal in all directions.",
    "label": "The pressure at a point in a liquid"
   }
  ],
  "example": {
   "spec": [
    "5.7"
   ],
   "ask": "A diver is 12 m below the surface of a lake. The density of water is 1000 kg/m³ and atmospheric pressure is 100 000 Pa. Calculate the total pressure on the diver.",
   "lines": [
    [
     "p",
     "h × ρ × g"
    ],
    [
     "",
     "12 × 1000 × 10"
    ],
    [
     "",
     "120 000 Pa"
    ],
    [
     "total",
     "120 000 + 100 000"
    ],
    [
     "",
     "<b>220 000 Pa</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Calling g “gravity” when you write the formula in words.",
    "right": "Its name is <b>gravitational field strength</b>."
   },
   {
    "wrong": "Using a depth in centimetres.",
    "right": "Change to metres first: 3.8 cm = <b>0.038 m</b>."
   },
   {
    "wrong": "Giving h × ρ × g as the total pressure.",
    "right": "<b>Add atmospheric pressure</b>, in the same unit."
   }
  ],
  "name": "Pressure in liquids and gases"
 },
 {
  "star": "S76",
  "only": "4PH1",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "5.10P"
    ],
    "html": "<table class=\"tn-t\"><tr><th>State</th><th>Arrangement</th><th>Motion</th></tr><tr><th>Solid</th><td>regular, close together</td><td>vibrate about fixed positions</td></tr><tr><th>Liquid</th><td>irregular, close together</td><td>slide past each other</td></tr><tr><th>Gas</th><td>irregular, far apart</td><td>move quickly in random directions</td></tr></table>"
   },
   {
    "spec": [
     "5.8P"
    ],
    "html": "Heating increases the energy stored in a material. Either the average speed of its particles increases, so the <b>temperature increases</b>, or the bonds between them weaken or break, so the <b>state changes</b>."
   },
   {
    "spec": [
     "5.8P",
     "5.9P"
    ],
    "html": "During a change of state the energy goes into the bonds, not into the kinetic energy of the particles. So the temperature <b>stays constant</b>. In melting, the regular pattern breaks up and the particles start to slide past each other. In boiling, they move far apart."
   },
   {
    "spec": [
     "5.9P"
    ],
    "html": "Evaporation happens at any temperature, but only at the surface. The fastest particles escape. Boiling happens at one temperature, throughout the liquid."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 160\" role=\"img\" aria-label=\"Particles in the three states. Solid: touching, in a regular pattern. Liquid: mostly touching, with no pattern. Gas: far apart and moving in all directions.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5statesp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5statesn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5statese\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5statesa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"12\" y=\"8\" width=\"120\" height=\"112\" rx=\"5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"72\" y=\"146\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">solid</text><rect x=\"150\" y=\"8\" width=\"120\" height=\"112\" rx=\"5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"210\" y=\"146\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">liquid</text><rect x=\"288\" y=\"8\" width=\"120\" height=\"112\" rx=\"5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"348\" y=\"146\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">gas</text><circle cx=\"25.5\" cy=\"111.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"44.1\" cy=\"111.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"62.7\" cy=\"111.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"81.3\" cy=\"111.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"99.9\" cy=\"111.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"118.5\" cy=\"111.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"25.5\" cy=\"92.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"44.1\" cy=\"92.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"62.7\" cy=\"92.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"81.3\" cy=\"92.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"99.9\" cy=\"92.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"118.5\" cy=\"92.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"25.5\" cy=\"73.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"44.1\" cy=\"73.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"62.7\" cy=\"73.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"81.3\" cy=\"73.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"99.9\" cy=\"73.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"118.5\" cy=\"73.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"25.5\" cy=\"55.2\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"44.1\" cy=\"55.2\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"62.7\" cy=\"55.2\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"81.3\" cy=\"55.2\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"99.9\" cy=\"55.2\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"118.5\" cy=\"55.2\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"25.5\" cy=\"36.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"44.1\" cy=\"36.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"62.7\" cy=\"36.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"81.3\" cy=\"36.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"99.9\" cy=\"36.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"118.5\" cy=\"36.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"160.7\" cy=\"109.3\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"160.7\" cy=\"90.9\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"259.3\" cy=\"109.3\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"179.1\" cy=\"109.3\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"259.3\" cy=\"90.9\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"197.5\" cy=\"109.3\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"240.9\" cy=\"109.3\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"215.9\" cy=\"109.3\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"188.3\" cy=\"93.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"228.4\" cy=\"95.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"206.7\" cy=\"93.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"219.2\" cy=\"79.9\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"242.3\" cy=\"83.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"197.5\" cy=\"77.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"257.0\" cy=\"72.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"175.6\" cy=\"80.1\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"184.8\" cy=\"64.1\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"160.7\" cy=\"69.2\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"210.0\" cy=\"63.9\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"233.1\" cy=\"67.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"169.9\" cy=\"53.3\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"247.8\" cy=\"56.7\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"223.9\" cy=\"51.9\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"238.6\" cy=\"40.8\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"160.7\" cy=\"37.4\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"197.3\" cy=\"50.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><circle cx=\"211.2\" cy=\"38.6\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M310 28L337.0 31.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5statesa)\"/><circle cx=\"310.0\" cy=\"28.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M374 46L347.0 58.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5statesa)\"/><circle cx=\"374.0\" cy=\"46.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M334 74L313.0 56.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5statesa)\"/><circle cx=\"334.0\" cy=\"74.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M304 102L313.0 69.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5statesa)\"/><circle cx=\"304.0\" cy=\"102.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M384 98L357.0 80.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5statesa)\"/><circle cx=\"384.0\" cy=\"98.0\" r=\"9\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/></svg>",
    "alt": "Particles in the three states. Solid: touching, in a regular pattern. Liquid: mostly touching, with no pattern. Gas: far apart and moving in all directions.",
    "label": "Particles in a solid, a liquid and a gas"
   },
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 218\" role=\"img\" aria-label=\"A temperature against time graph for a solid heated steadily. The line is flat while it melts and flat again while it boils.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5curvep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5curven\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5curvee\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5curvea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M56 186L56 12\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5curvea)\"/><path d=\"M56 186L410 186\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5curvea)\"/><path d=\"M56 172L110 128H196L262 58H346L392 30\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text transform=\"translate(28 96) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">temperature</text><text x=\"406\" y=\"210\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">time</text><text x=\"153\" y=\"152\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">melting</text><text x=\"304\" y=\"84\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">boiling</text><text x=\"66\" y=\"116\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">solid</text><text x=\"216\" y=\"84\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">liquid</text><text x=\"384\" y=\"62\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">gas</text></svg>",
    "alt": "A temperature against time graph for a solid heated steadily. The line is flat while it melts and flat again while it boils.",
    "label": "A solid heated at a steady rate"
   }
  ],
  "practical": {
   "title": "Practical: what happens to the temperature as ice melts?",
   "spec": [
    "5.11P"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 184\" role=\"img\" aria-label=\"A beaker of crushed ice with a thermometer in it, heated gently from below.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5beakerp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5beakern\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5beakere\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5beakera\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M130 132V142Q130 148 136 148H254Q260 148 260 142V132Z\" fill=\"#D5E8F6\" stroke=\"none\" stroke-width=\"0\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M130 30V142Q130 148 136 148H254Q260 148 260 142V30\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><rect x=\"140\" y=\"60\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" transform=\"rotate(8 152 70)\"/><rect x=\"172\" y=\"64\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" transform=\"rotate(-12 184 74)\"/><rect x=\"222\" y=\"62\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" transform=\"rotate(14 234 72)\"/><rect x=\"144\" y=\"90\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" transform=\"rotate(-8 156 100)\"/><rect x=\"216\" y=\"92\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" transform=\"rotate(6 228 102)\"/><rect x=\"148\" y=\"120\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" transform=\"rotate(5 160 130)\"/><rect x=\"180\" y=\"122\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" transform=\"rotate(-6 192 132)\"/><rect x=\"224\" y=\"121\" width=\"24\" height=\"20\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" transform=\"rotate(10 236 131)\"/><rect x=\"196\" y=\"10\" width=\"9\" height=\"106\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><rect x=\"199.2\" y=\"70\" width=\"2.6\" height=\"42\" rx=\"1\" fill=\"#B84E00\" stroke=\"none\" stroke-width=\"0\"/><path d=\"M196 172q-13 -10 0 -20q13 10 0 20Z\" fill=\"#F0B24A\" stroke=\"#B84E00\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M206 24L274 24\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"280\" y=\"31\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">thermometer</text><path d=\"M242 104L274 104\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"280\" y=\"111\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">crushed ice</text></svg>",
   "alt": "A beaker of crushed ice with a thermometer in it, heated gently from below.",
   "steps": [
    "Put crushed ice from a freezer in a beaker, with a thermometer in the middle.",
    "Record the temperature and start a stopwatch.",
    "Heat gently, and stir. Record the temperature every 30 s until the water is warm.",
    "Plot temperature against time. The line is <b>flat</b> at 0 °C while the ice melts."
   ]
  },
  "mistakes": [
   {
    "wrong": "The temperature increases steadily while ice melts.",
    "right": "It stays at <b>0 °C</b> until all the ice has melted."
   },
   {
    "wrong": "The particles gain kinetic energy during a change of state.",
    "right": "The energy weakens or breaks <b>bonds</b>. The kinetic energy stays the same."
   },
   {
    "wrong": "The particles in a liquid are far apart.",
    "right": "Most of them are still <b>touching</b>, but in no pattern."
   }
  ],
  "name": "Changes of state"
 },
 {
  "star": "S77",
  "only": "4PH1",
  "definitions": [
   {
    "id": "shc",
    "term": "Specific heat capacity",
    "q": "What is specific heat capacity?",
    "text": "The energy needed to change the temperature of <mark>1 kg</mark> of a substance by <mark>1 °C</mark>.",
    "eg": "it takes 4200 J to increase the temperature of 1 kg of water by 1 °C",
    "not": "“The heat needed to warm something up”",
    "only": "4PH1"
   }
  ],
  "formulas": [
   {
    "eq": "ΔQ = m × c × ΔT",
    "where": "ΔQ change in thermal energy, m mass"
   }
  ],
  "notes": [
   {
    "spec": [
     "5.2P",
     "5.12P"
    ],
    "html": "More energy is needed for a larger mass and for a larger temperature change, so they are multiplied. The specific heat capacity, c, depends on the material. Its unit is J/kg °C."
   },
   {
    "spec": [
     "5.12P"
    ],
    "html": "Water has a high value, 4200 J/kg °C. It stores a lot of energy for a small increase in temperature, so it cools slowly and is useful in heating systems."
   },
   {
    "spec": [
     "5.13P"
    ],
    "html": "ΔT is the <b>change</b> in temperature: the final temperature minus the initial temperature."
   }
  ],
  "diagrams": [],
  "example": {
   "spec": [
    "5.13P"
   ],
   "ask": "A heater transfers 42 000 J to 0.50 kg of water at 18 °C. Calculate the final temperature. c = 4200 J/kg °C.",
   "lines": [
    [
     "ΔQ",
     "m × c × ΔT"
    ],
    [
     "42 000",
     "0.50 × 4200 × ΔT"
    ],
    [
     "ΔT",
     "42 000 ÷ (0.50 × 4200)"
    ],
    [
     "",
     "20 °C"
    ],
    [
     "final",
     "18 + 20"
    ],
    [
     "",
     "<b>38 °C</b>"
    ]
   ],
   "end": ""
  },
  "practical": {
   "title": "Practical: what is the specific heat capacity of a metal?",
   "spec": [
    "5.14P"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 204\" role=\"img\" aria-label=\"A metal block, wrapped in insulation, with a heater and a thermometer in two holes. The heater is connected to a joulemeter.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5shcp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5shcn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5shce\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5shca\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"138\" y=\"68\" width=\"144\" height=\"124\" rx=\"10\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><rect x=\"150\" y=\"80\" width=\"120\" height=\"100\" rx=\"5\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><rect x=\"176\" y=\"50\" width=\"14\" height=\"92\" rx=\"3\" fill=\"#F3C38A\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><rect x=\"232\" y=\"30\" width=\"8\" height=\"112\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><rect x=\"234.4\" y=\"96\" width=\"3.2\" height=\"42\" rx=\"1\" fill=\"#B84E00\" stroke=\"none\" stroke-width=\"0\"/><path d=\"M180 50V24H64V60\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M186 50V36H92V60\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><rect x=\"20\" y=\"60\" width=\"100\" height=\"64\" rx=\"5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"70\" y=\"85\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">joule-</text><text x=\"70\" y=\"113\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">meter</text><path d=\"M244 44L290 44\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"296\" y=\"51\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">thermometer</text><text x=\"130\" y=\"156\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">heater</text><path d=\"M134 148L174 126\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><path d=\"M262 136L292 136\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"298\" y=\"143\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">metal block</text><path d=\"M276 180L292 180\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"298\" y=\"187\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">insulation</text></svg>",
   "alt": "A metal block, wrapped in insulation, with a heater and a thermometer in two holes. The heater is connected to a joulemeter.",
   "steps": [
    "Measure the mass of the block with a balance. Wrap the block in insulation.",
    "Put the heater and the thermometer in the holes. Record the starting temperature.",
    "Switch on for ten minutes. Read the energy supplied from the joulemeter.",
    "Switch off, and record the <b>highest</b> temperature reached.",
    "Calculate c = ΔQ ÷ (m × ΔT).",
    "For water, use an insulated cup with a lid, and stir. Subtract the mass of the empty cup."
   ]
  },
  "mistakes": [
   {
    "wrong": "“The energy needed to raise the temperature by 1 °C”, and nothing more.",
    "right": "Add “<b>of 1 kg</b>” of the substance."
   },
   {
    "wrong": "Giving ΔT as the final temperature.",
    "right": "<b>Add</b> it to the initial temperature."
   },
   {
    "wrong": "Repeating the experiment stops energy being wasted.",
    "right": "Use <b>insulation</b> and a <b>lid</b>, so less energy goes to the surroundings."
   }
  ],
  "name": "Specific heat capacity"
 },
 {
  "star": "S41",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "5.15"
    ],
    "html": "The molecules of a gas are in <b>random motion</b>: they move at different speeds in all directions. They keep colliding with the walls of the container."
   },
   {
    "spec": [
     "5.15"
    ],
    "html": "Each collision pushes on the wall. Many collisions every second give a steady <b>force</b> on the wall, and pressure is the force on each unit of <b>area</b>."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 178\" role=\"img\" aria-label=\"Gas molecules move randomly in a box. One hits a wall and pushes outwards on it.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5gasp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5gasn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5gase\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5gasa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"110\" y=\"14\" width=\"200\" height=\"150\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"3\"/><path d=\"M150 50L180 36\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5gasa)\"/><circle cx=\"150.0\" cy=\"50.0\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M190 120L166 146\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5gasa)\"/><circle cx=\"190.0\" cy=\"120.0\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M230 60L256 82\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5gasa)\"/><circle cx=\"230.0\" cy=\"60.0\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M180 84L148 78\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5gasa)\"/><circle cx=\"180.0\" cy=\"84.0\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M270 130L260 100\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5gasa)\"/><circle cx=\"270.0\" cy=\"130.0\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M222 140L250 148\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5gasa)\"/><circle cx=\"222.0\" cy=\"140.0\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M262 92L300 74\" stroke=\"var(--lt-soft)\" stroke-width=\"1.8\" fill=\"none\" stroke-dasharray=\"5 4\"/><path d=\"M300 74L276 46\" stroke=\"var(--lt-soft)\" stroke-width=\"1.8\" fill=\"none\" stroke-dasharray=\"5 4\"/><circle cx=\"300.0\" cy=\"74.0\" r=\"8\" fill=\"#F3C38A\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M312 74L352.0 74.0\" stroke=\"#B84E00\" stroke-width=\"4\" fill=\"none\" /><path d=\"M362 74L349.0 81.0L349.0 67.0Z\" fill=\"#B84E00\"/><text x=\"322\" y=\"106\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">force on</text><text x=\"322\" y=\"132\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">the wall</text></svg>",
    "alt": "Gas molecules move randomly in a box. One hits a wall and pushes outwards on it.",
    "label": "One molecule bouncing off a wall"
   }
  ],
  "mistakes": [
   {
    "wrong": "Gas pressure is caused by molecules colliding with each other.",
    "right": "It is caused by molecules colliding with the <b>walls</b>."
   },
   {
    "wrong": "“The molecules hit the walls”, and nothing more.",
    "right": "Finish the chain: each collision exerts a <b>force</b>, and pressure is <b>force ÷ area</b>."
   }
  ],
  "name": "Gas molecules and pressure"
 },
 {
  "star": "S42",
  "definitions": [
   {
    "id": "absolutezero",
    "term": "Absolute zero",
    "q": "What is absolute zero?",
    "text": "The <mark>lowest possible temperature</mark>, −273 °C or 0 K. At this temperature, the particles have the least possible kinetic energy."
   }
  ],
  "formulas": [
   {
    "eq": "temperature in K = temperature in °C + 273",
    "where": ""
   }
  ],
  "notes": [
   {
    "spec": [
     "5.16"
    ],
    "html": "As a gas cools, the average speed of its molecules decreases. They hit the walls less hard and less often, so the pressure decreases. A straight line through the results, continued backwards, reaches zero pressure at <b>−273 °C</b>. The molecules can’t have less kinetic energy than this, so nothing can be colder."
   },
   {
    "spec": [
     "5.17"
    ],
    "html": "The Kelvin scale starts at absolute zero: 0 K. One kelvin is the same size as one degree Celsius, so a <b>change</b> of 10 °C is a change of 10 K. There are no negative kelvin temperatures."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 224\" role=\"img\" aria-label=\"A graph of the pressure of a gas against its temperature in degrees Celsius. The straight line, continued backwards, reaches zero pressure at minus 273 degrees Celsius.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5zerop\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5zeron\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5zeroe\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5zeroa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M50 158L410 158\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5zeroa)\"/><path d=\"M266.6 158L266.6 14\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5zeroa)\"/><path d=\"M70.0 158L266.56 84.28999999999999\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" stroke-dasharray=\"7 6\"/><path d=\"M266.56 84.28999999999999L388.96 38.389999999999986\" stroke=\"#0072B2\" stroke-width=\"3.6\" fill=\"none\" /><path d=\"M70.0 152L70.0 164\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /><path d=\"M275.0 72.9l12 12m0 -12l-12 12\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M303.8 62.1l12 12m0 -12l-12 12\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M332.6 51.3l12 12m0 -12l-12 12\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M361.4 40.5l12 12m0 -12l-12 12\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"70.0\" y=\"184\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">−273</text><text x=\"266.56\" y=\"184\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">0</text><text x=\"406\" y=\"213\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">temperature (°C)</text><text x=\"252.56\" y=\"30\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">pressure</text></svg>",
    "alt": "A graph of the pressure of a gas against its temperature in degrees Celsius. The straight line, continued backwards, reaches zero pressure at minus 273 degrees Celsius.",
    "label": "A gas at constant volume"
   }
  ],
  "mistakes": [
   {
    "wrong": "Subtracting 273 to change °C to K.",
    "right": "<b>Add</b> 273: 15 °C = <b>288 K</b>."
   },
   {
    "wrong": "Absolute zero is the temperature at which gases become solids.",
    "right": "It is the <b>lowest possible temperature</b>."
   }
  ],
  "name": "Absolute zero and the Kelvin scale"
 },
 {
  "star": "S43",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "5.18"
    ],
    "html": "Heating a gas transfers energy to the kinetic stores of its molecules. Since KE = ½ × m × v², their <b>average speed</b> increases."
   },
   {
    "spec": [
     "5.19"
    ],
    "html": "The <b>kelvin</b> temperature is proportional to the <b>average kinetic energy</b> of the molecules. From 300 K to 600 K, the average kinetic energy doubles. This only works in kelvin."
   }
  ],
  "diagrams": [],
  "mistakes": [
   {
    "wrong": "“The motion of the particles decreases” when a gas cools.",
    "right": "Say what decreases: their <b>average speed</b>, or their kinetic energy."
   },
   {
    "wrong": "The temperature of a squashed gas increases because its pressure increases.",
    "right": "It increases because the <b>average kinetic energy</b> of its molecules increases."
   }
  ],
  "name": "Temperature and molecular speed"
 },
 {
  "star": "S44",
  "definitions": [],
  "formulas": [
   {
    "eq": "p₁ ÷ T₁ = p₂ ÷ T₂",
    "where": "constant volume, T in kelvin"
   },
   {
    "eq": "p₁ × V₁ = p₂ × V₂",
    "where": "constant temperature"
   }
  ],
  "notes": [
   {
    "spec": [
     "5.20",
     "5.21"
    ],
    "html": "For a <b>fixed mass</b> of gas <b>heated at constant volume</b>, the average speed of the molecules increases, so they hit the walls more often and harder. The pressure increases."
   },
   {
    "spec": [
     "5.20",
     "5.22"
    ],
    "html": "For a fixed mass of gas <b>squashed at constant temperature</b>, the molecules have the same average speed but less space, so they hit the walls more often. The pressure increases. Half the volume gives twice the pressure: 100 kPa becomes 200 kPa."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 186\" role=\"img\" aria-label=\"Two graphs. Pressure against kelvin temperature is a straight line through the origin. Pressure against volume is a curve that decreases as the volume increases.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n5lawsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n5lawsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n5lawse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n5lawsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M40 150L40 12\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5lawsa)\"/><path d=\"M40 150L200 150\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5lawsa)\"/><text transform=\"translate(26 80) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">pressure</text><path d=\"M248 150L248 12\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5lawsa)\"/><path d=\"M248 150L408 150\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n5lawsa)\"/><text transform=\"translate(234 80) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">pressure</text><path d=\"M40 150L176 38\" stroke=\"#0072B2\" stroke-width=\"3.6\" fill=\"none\" /><path d=\"M265.0 26.5L268.0 45.0L271.0 58.7L274.0 69.2L277.0 77.6L280.0 84.4L283.0 90.0L286.0 94.7L289.0 98.8L292.0 102.3L295.0 105.3L298.0 108.0L301.0 110.4L304.0 112.5L307.0 114.4L310.0 116.1L313.0 117.7L316.0 119.1L319.0 120.4L322.0 121.6L325.0 122.7L328.0 123.8L331.0 124.7L334.0 125.6L337.0 126.4L340.0 127.2L343.0 127.9L346.0 128.6L349.0 129.2L352.0 129.8L355.0 130.4L358.0 130.9L361.0 131.4L364.0 131.9L367.0 132.4L370.0 132.8L373.0 133.2L376.0 133.6L379.0 134.0L382.0 134.3L385.0 134.7L388.0 135.0L391.0 135.3L394.0 135.6L397.0 135.9\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"196\" y=\"174\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">temperature (K)</text><text x=\"404\" y=\"174\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">volume</text></svg>",
    "alt": "Two graphs. Pressure against kelvin temperature is a straight line through the origin. Pressure against volume is a curve that decreases as the volume increases.",
    "label": "A fixed mass of gas"
   }
  ],
  "example": {
   "spec": [
    "5.21"
   ],
   "ask": "A sealed can of gas is at 100 kPa and 27 °C. It is heated to 87 °C. Calculate the new pressure.",
   "lines": [
    [
     "T₁",
     "27 + 273"
    ],
    [
     "",
     "300 K"
    ],
    [
     "T₂",
     "87 + 273"
    ],
    [
     "",
     "360 K"
    ],
    [
     "p₁ ÷ T₁",
     "p₂ ÷ T₂"
    ],
    [
     "100 ÷ 300",
     "p₂ ÷ 360"
    ],
    [
     "p₂",
     "(100 ÷ 300) × 360"
    ],
    [
     "",
     "<b>120 kPa</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Using temperatures in °C in the pressure equation.",
    "right": "Change both to <b>kelvin</b> first by adding 273."
   },
   {
    "wrong": "“The particles hit the walls more”, and nothing more.",
    "right": "Say “more <b>often</b>” (or “more times per second”), and for a hotter gas “<b>harder</b>” too."
   }
  ],
  "name": "Gas laws"
 }
]};
