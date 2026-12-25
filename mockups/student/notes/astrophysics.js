/* Astrophysics notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.
   Definitions agree with the mark points in data/definitions.json where it has the term; <mark> shows the key words. Mistakes come from released papers only. Built by tools/student/notes/astrophysics.py: change the words there. */
(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{})[8]={name:"Astrophysics",sections:[
 {
  "star": "S60",
  "definitions": [
   {
    "id": "galaxy",
    "term": "Galaxy",
    "q": "What is a galaxy?",
    "text": "A large <mark>collection of billions of stars</mark>, held together by gravity.",
    "eg": "our galaxy, the Milky Way"
   },
   {
    "id": "universe",
    "term": "Universe",
    "q": "What is the universe?",
    "text": "A large <mark>collection of billions of galaxies</mark>, with the space between them. It is everything that exists."
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "8.2"
    ],
    "html": "From smallest to largest: planet, star, Solar System, galaxy, universe. Our <b>Solar System</b> is the Sun and everything that orbits it. It is in a galaxy called the <b>Milky Way</b>."
   }
  ],
  "diagrams": [],
  "mistakes": [
   {
    "wrong": "Billions of stars together make a universe.",
    "right": "They make a <b>galaxy</b>. The universe is billions of galaxies."
   },
   {
    "wrong": "The galaxy that contains the Sun is called the Solar System.",
    "right": "The galaxy is the <b>Milky Way</b>. The Solar System is the Sun and the objects that orbit it."
   }
  ],
  "name": "Galaxies and the universe"
 },
 {
  "star": "S61",
  "definitions": [],
  "formulas": [
   {
    "eq": "W = m × g",
    "where": "W weight, m mass"
   }
  ],
  "notes": [
   {
    "spec": [
     "8.3"
    ],
    "html": "Gravitational field strength, g, is the force on each kilogram at the surface. It depends on the planet itself. If two planets have the <b>same radius</b>, the one with the larger mass pulls harder, so its g is larger. If they have the <b>same mass</b>, the one with the larger radius has a smaller g, because its surface is further from its centre."
   },
   {
    "spec": [
     "8.1",
     "8.3"
    ],
    "html": "On Earth g is about 10 N/kg, and on the Moon it is about 1.6 N/kg, because the Moon has a much smaller mass. An astronaut has the <b>same mass</b> in both places, but <b>less weight</b> on the Moon. Weight is in N and mass is in kg. An object that falls freely on the Moon accelerates at 1.6 m/s²."
   }
  ],
  "diagrams": [],
  "mistakes": [
   {
    "wrong": "“The Earth is bigger than the Moon”, as the reason g is larger on Earth.",
    "right": "Say what is larger: the Earth has a larger <b>mass</b>."
   },
   {
    "wrong": "A planet far from the Sun has a small g because it is far from the Sun.",
    "right": "g at the surface depends on the planet’s own <b>mass</b> and <b>radius</b>."
   },
   {
    "wrong": "The unit of gravitational field strength is N.",
    "right": "It is <b>N/kg</b>."
   }
  ],
  "name": "Gravity on other worlds"
 },
 {
  "star": "S62",
  "definitions": [
   {
    "id": "year",
    "term": "Year",
    "q": "What is one year?",
    "text": "The <mark>time taken</mark> for the <mark>Earth to orbit the Sun once</mark>, about 365 days."
   },
   {
    "id": "day",
    "term": "Day",
    "q": "What is one day?",
    "text": "The <mark>time taken</mark> for the <mark>Earth to rotate once</mark> on its axis, about 24 hours."
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "8.4"
    ],
    "html": "An object in orbit keeps changing direction, so it needs a force towards the centre. That force is <b>gravitational force</b>. The star pulls its planets and comets. A planet pulls its moons and its artificial satellites."
   },
   {
    "spec": [
     "8.5"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Object</th><th>Orbits</th><th>Shape of orbit</th><th>Speed</th></tr><tr><th>Planet</th><td>a star</td><td>almost circular</td><td>almost constant</td></tr><tr><th>Moon</th><td>a planet</td><td>almost circular</td><td>almost constant</td></tr><tr><th>Comet</th><td>a star</td><td>a long ellipse</td><td>changes</td></tr></table>"
   },
   {
    "spec": [
     "8.5"
    ],
    "html": "The Sun is near <b>one end</b> of a comet’s orbit. As the comet falls towards the Sun, its gravitational store decreases and its kinetic store increases. So it moves <b>fastest when it is closest</b> to the Sun."
   }
  ],
  "diagrams": [
   {
    "after": 0,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 184\" role=\"img\" aria-label=\"A planet in a circular orbit around a star. The gravitational force on the planet points towards the star.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n8pullp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n8pulln\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n8pulle\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n8pulla\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><ellipse cx=\"112\" cy=\"98\" rx=\"78\" ry=\"78\" fill=\"none\" stroke=\"var(--lt-edge)\" stroke-width=\"2\" /><circle cx=\"112\" cy=\"98\" r=\"20\" fill=\"#F2B632\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"112\" y=\"142\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">star</text><path d=\"M173.5 50.0L145.1 72.2\" stroke=\"#B84E00\" stroke-width=\"4\" fill=\"none\" /><path d=\"M137.2 78.3L143.1 64.8L151.8 75.8Z\" fill=\"#B84E00\"/><circle cx=\"173.5\" cy=\"50.0\" r=\"10\" fill=\"#0072B2\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"191.46483878132432\" y=\"51.97840492459866\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">planet</text><path d=\"M153.46483878132432 71.97840492459866L214 112\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"218\" y=\"118\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">gravitational force</text><text x=\"218\" y=\"146\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">towards the star</text></svg>",
    "alt": "A planet in a circular orbit around a star. The gravitational force on the planet points towards the star.",
    "label": "The force that keeps a planet in orbit"
   },
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 224\" role=\"img\" aria-label=\"The orbit of a comet is a long ellipse. The Sun is near one end of the ellipse, not at the centre. The comet moves fastest when it is closest to the Sun.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n8cometp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n8cometn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n8comete\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n8cometa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><ellipse cx=\"234\" cy=\"106\" rx=\"170\" ry=\"92\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2.4\" /><circle cx=\"91.0\" cy=\"106\" r=\"13\" fill=\"#F2B632\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M333.3 36.4L379.3 29.3L371.5 4.5L329.7 24.9Z\" fill=\"#D5E8F6\" stroke=\"#0072B2\" stroke-width=\"1.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"331.5\" cy=\"30.6\" r=\"7\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"117.04546177193254\" y=\"113\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Sun</text><text x=\"317.50799417967784\" y=\"60.638011925412755\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">comet</text><path d=\"M65 114L46 198\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><path d=\"M403 114L390 198\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"8\" y=\"216\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">fastest</text><text x=\"412\" y=\"216\" text-anchor=\"end\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">slowest</text></svg>",
    "alt": "The orbit of a comet is a long ellipse. The Sun is near one end of the ellipse, not at the centre. The comet moves fastest when it is closest to the Sun.",
    "label": "The orbit of a comet"
   }
  ],
  "mistakes": [
   {
    "wrong": "Gravitational field strength keeps the Moon in orbit.",
    "right": "Name the force: <b>gravitational force</b>, or gravity."
   },
   {
    "wrong": "The force on a star in a circular orbit points the way it is moving.",
    "right": "It points to the <b>centre</b> of the orbit."
   },
   {
    "wrong": "Drawing the star at the centre of a comet’s orbit.",
    "right": "Draw the star near <b>one end</b> of the ellipse."
   },
   {
    "wrong": "“A comet’s orbit is an ellipse”, as the difference from a planet’s orbit.",
    "right": "Compare both: a comet’s orbit is a long ellipse, <b>but a planet’s is almost circular</b>."
   }
  ],
  "name": "Orbits"
 },
 {
  "star": "S63",
  "definitions": [
   {
    "id": "orbitalradius",
    "term": "Orbital radius",
    "q": "What is orbital radius?",
    "text": "The <mark>distance from the centre of the orbit</mark> to the object that is moving round it. For a planet, it is the distance from the centre of the Sun."
   },
   {
    "id": "timeperiodorbit",
    "term": "Time period of an orbit",
    "q": "What is the time period of an orbit?",
    "text": "The <mark>time taken</mark> for an object to make <mark>one complete orbit</mark>.",
    "eg": "one year for the Earth going round the Sun"
   }
  ],
  "formulas": [
   {
    "eq": "v = (2 × π × r) ÷ T",
    "where": "v speed, r radius, T time period"
   }
  ],
  "notes": [
   {
    "spec": [
     "8.6"
    ],
    "html": "Speed is distance ÷ time. In one orbit, the distance is the circumference of the circle, 2 × π × r. The time is T, the time period."
   },
   {
    "spec": [
     "8.1",
     "8.6"
    ],
    "html": "Change the time to <b>seconds</b>. With r in metres the speed is in m/s, and with r in kilometres it is in km/s."
   },
   {
    "spec": [
     "8.6"
    ],
    "html": "The radius is measured from the <b>centre</b> of the planet or star. For a satellite, r = Earth’s radius + height."
   },
   {
    "spec": [
     "8.6"
    ],
    "html": "To find the others, rearrange: T = (2 × π × r) ÷ v, and r = (v × T) ÷ (2 × π). Planets further from the Sun move <b>more slowly</b>."
   }
  ],
  "diagrams": [],
  "example": {
   "spec": [
    "8.6"
   ],
   "ask": "The Moon orbits the Earth once every 27 days. The radius of its orbit is 380 000 km. Calculate its orbital speed in km/s.",
   "lines": [
    [
     "T",
     "27 × 24 × 60 × 60"
    ],
    [
     "",
     "2 332 800 s"
    ],
    [
     "v",
     "(2 × π × r) ÷ T"
    ],
    [
     "",
     "(2 × π × 380 000) ÷ 2 332 800"
    ],
    [
     "",
     "<b>1.0 km/s</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Putting the time in days or hours into the formula.",
    "right": "Change it to seconds first. One day is 24 × 60 × 60 s."
   },
   {
    "wrong": "Giving the orbital radius as the height of a satellite.",
    "right": "<b>Subtract</b> the radius of the Earth."
   },
   {
    "wrong": "Using the diameter of the orbit as r.",
    "right": "<b>Halve</b> the diameter first."
   }
  ],
  "name": "Orbital speed"
 },
 {
  "star": "S64",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "8.7",
     "8.8"
    ],
    "html": "A star’s colour depends on its <b>surface temperature</b>, so colour can be used to classify stars. Red stars are the coolest and blue stars are the hottest. The Sun is a yellow star, so it is in between."
   }
  ],
  "diagrams": [
   {
    "after": 0,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 122\" role=\"img\" aria-label=\"Star colours in order of surface temperature, from the coolest to the hottest: red, orange, yellow, white, blue.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n8coloursp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n8coloursn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n8colourse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n8coloursa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"44\" cy=\"30\" r=\"22\" fill=\"#D9482B\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"44\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">red</text><circle cx=\"127\" cy=\"30\" r=\"22\" fill=\"#F08A24\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"127\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">orange</text><circle cx=\"210\" cy=\"30\" r=\"22\" fill=\"#F7CF46\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"210\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">yellow</text><circle cx=\"293\" cy=\"30\" r=\"22\" fill=\"#FFFFFF\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"293\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">white</text><circle cx=\"376\" cy=\"30\" r=\"22\" fill=\"#7FB6F0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"376\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">blue</text><path d=\"M112 104L308 104\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8coloursa)\"/><text x=\"100\" y=\"111\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">coolest</text><text x=\"320\" y=\"111\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">hottest</text></svg>",
    "alt": "Star colours in order of surface temperature, from the coolest to the hottest: red, orange, yellow, white, blue.",
    "label": "Colour and surface temperature"
   }
  ],
  "mistakes": [
   {
    "wrong": "Red stars are hot and blue stars are cold.",
    "right": "It is the other way round: red is the <b>coolest</b> and blue is the <b>hottest</b>."
   },
   {
    "wrong": "A blue-white star is hotter than a blue star.",
    "right": "Blue is at the hot end, so the <b>blue</b> star is hotter."
   }
  ],
  "name": "Star colour and temperature"
 },
 {
  "star": "S65",
  "definitions": [
   {
    "id": "nebula",
    "term": "Nebula",
    "q": "What is a nebula?",
    "text": "A large <mark>cloud of gas and dust</mark> in space. Stars form when gravity pulls the gas and dust together."
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "8.9",
     "8.10"
    ],
    "html": "Gravitational force pulls the gas in a <b>nebula</b> together. Its gravitational store decreases and its thermal store increases, so it becomes a hot <b>protostar</b>. When the core is hot enough, hydrogen nuclei fuse into helium and it is a <b>main sequence</b> star."
   },
   {
    "spec": [
     "8.9",
     "8.10"
    ],
    "html": "When the hydrogen in the core runs out, fusion there stops. The core <b>contracts</b> and gets hotter, until fusion of <b>helium</b> into heavier elements starts. The outer layers <b>expand and cool</b>. What happens next depends on the star’s <b>mass</b>."
   },
   {
    "spec": [
     "8.9"
    ],
    "html": "<b>Mass similar to the Sun:</b> it becomes a <b>red giant</b>. Its surface is cooler, but it is much larger, so it is brighter. When helium fusion ends, the outer layers drift away and leave a small, hot <b>white dwarf</b>, which cools slowly."
   },
   {
    "spec": [
     "8.10"
    ],
    "html": "<b>Mass much larger than the Sun:</b> it becomes a <b>red supergiant</b>, where fusion makes even heavier elements. When this fusion stops, the core collapses suddenly and the star explodes as a <b>supernova</b>. This leaves a <b>neutron star</b> or, for the most massive stars, a <b>black hole</b>."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg class=\"tall\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 336\" role=\"img\" aria-label=\"All stars go from nebula to protostar to main sequence. A star of mass similar to the Sun then becomes a red giant and a white dwarf. A star of much larger mass becomes a red supergiant, then a supernova, then a neutron star or a black hole.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n8lifep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n8lifen\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n8lifee\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n8lifea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"4\" y=\"4\" width=\"88\" height=\"34\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"48.0\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">nebula</text><path d=\"M94 21L122 21\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><rect x=\"126\" y=\"4\" width=\"102\" height=\"34\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"177.0\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">protostar</text><path d=\"M230 21L258 21\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><rect x=\"262\" y=\"4\" width=\"154\" height=\"34\" rx=\"6\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"339.0\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">main sequence</text><path d=\"M339 40L339 54\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" /><path d=\"M98 54L339 54\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" /><path d=\"M98 54L98 72\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><path d=\"M308 54L308 72\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><text x=\"98\" y=\"92\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">mass similar</text><text x=\"98\" y=\"118\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">to the Sun</text><text x=\"308\" y=\"92\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">mass much larger</text><text x=\"308\" y=\"118\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">than the Sun</text><path d=\"M98 126L98 142\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><rect x=\"28\" y=\"144\" width=\"140\" height=\"34\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"98.0\" y=\"168\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">red giant</text><path d=\"M98 180L98 206\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><rect x=\"28\" y=\"208\" width=\"140\" height=\"34\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"98.0\" y=\"232\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">white dwarf</text><path d=\"M308 126L308 142\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><rect x=\"228\" y=\"144\" width=\"160\" height=\"34\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"308.0\" y=\"168\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">red supergiant</text><path d=\"M308 180L308 206\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><rect x=\"228\" y=\"208\" width=\"160\" height=\"34\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"308.0\" y=\"232\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">supernova</text><path d=\"M308 244L308 270\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n8lifea)\"/><rect x=\"228\" y=\"272\" width=\"160\" height=\"60\" rx=\"6\" fill=\"#D8E0EC\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"308.0\" y=\"296\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">neutron star</text><text x=\"308.0\" y=\"322\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">or black hole</text></svg>",
    "alt": "All stars go from nebula to protostar to main sequence. A star of mass similar to the Sun then becomes a red giant and a white dwarf. A star of much larger mass becomes a red supergiant, then a supernova, then a neutron star or a black hole.",
    "label": "What happens to a star"
   }
  ],
  "mistakes": [
   {
    "wrong": "The Sun will end as a supernova.",
    "right": "It will become a <b>red giant</b>, then a <b>white dwarf</b>."
   },
   {
    "wrong": "The next stage depends on the size of the star.",
    "right": "It depends on its <b>mass</b>, compared with the Sun."
   },
   {
    "wrong": "When hydrogen fusion stops, the core expands.",
    "right": "The core <b>contracts</b>. The outer layers expand."
   },
   {
    "wrong": "A very massive star ends as a white dwarf.",
    "right": "After the supernova it is a <b>neutron star</b> or a <b>black hole</b>."
   }
  ],
  "name": "Life cycles of stars"
 },
 {
  "star": "S80",
  "only": "4PH1",
  "definitions": [
   {
    "id": "absmag",
    "term": "Absolute magnitude",
    "q": "What is absolute magnitude?",
    "text": "A measure of the <mark>brightness</mark> of a star at a <mark>standard distance</mark>, so that stars at different distances can be compared fairly.",
    "not": "“How bright the star looks from Earth”",
    "only": "4PH1"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "8.11P"
    ],
    "html": "A star can look bright because it is close to us. To compare stars fairly, we use the brightness each one would have at the <b>same distance</b>. The scale runs backwards: the <b>lower</b> or more negative the number, the <b>brighter</b> the star."
   },
   {
    "spec": [
     "8.12P"
    ],
    "html": "The Hertzsprung-Russell (HR) diagram plots absolute magnitude against surface temperature. Temperature increases to the <b>left</b>, and brightness increases <b>upwards</b>."
   },
   {
    "spec": [
     "8.12P"
    ],
    "html": "Most stars are on the <b>main sequence</b>, from hot and bright to cool and dim. <b>Red giants</b> are cool but bright, because they are large. <b>White dwarfs</b> are hot but dim, because they are small."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg class=\"tall\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 292\" role=\"img\" aria-label=\"The Hertzsprung-Russell diagram. Surface temperature decreases from left to right, and absolute magnitude goes from plus at the bottom to minus at the top. The main sequence runs from top left to bottom right. Red giants and supergiants are at the top right, and white dwarfs are at the bottom left.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n8hrp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n8hrn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n8hre\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n8hra\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M78 12V226H414\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M78 226L78 233\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><text x=\"78\" y=\"254\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">40 000</text><path d=\"M241 226L241 233\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><text x=\"241\" y=\"254\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">10 000</text><path d=\"M322 226L322 233\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><text x=\"322\" y=\"254\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">5000</text><path d=\"M71 22L78 22\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><text x=\"67\" y=\"29\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">−10</text><path d=\"M71 102L78 102\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><text x=\"67\" y=\"109\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">0</text><path d=\"M71 182L78 182\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><text x=\"67\" y=\"189\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">+10</text><path d=\"M94 48C150 84 220 100 305 142S370 184 392 204\" fill=\"none\" stroke=\"#A9CBE8\" stroke-width=\"24\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><ellipse cx=\"272\" cy=\"40\" rx=\"76\" ry=\"17\" fill=\"#F7D9C4\" stroke=\"#B84E00\" stroke-width=\"1.6\" /><ellipse cx=\"347\" cy=\"92\" rx=\"54\" ry=\"17\" fill=\"#F7D9C4\" stroke=\"#B84E00\" stroke-width=\"1.6\" /><ellipse cx=\"184\" cy=\"198\" rx=\"68\" ry=\"17\" fill=\"#D8E0EC\" stroke=\"var(--lt-soft)\" stroke-width=\"1.6\" /><circle cx=\"305\" cy=\"142\" r=\"6\" fill=\"#F2B632\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M302.0488283637429 148L292.0488283637429 168\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"289.0488283637429\" y=\"185\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Sun</text><text x=\"272\" y=\"47\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">supergiants</text><text x=\"347\" y=\"99\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">red giants</text><text x=\"184\" y=\"205\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">white dwarfs</text><text x=\"92\" y=\"130\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">main</text><text x=\"92\" y=\"156\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">sequence</text><path d=\"M138 120L166 92\" stroke=\"var(--lt-ink)\" stroke-width=\"1.5\" fill=\"none\" /><text x=\"238\" y=\"282\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Surface temperature (K)</text><text transform=\"translate(19 119) rotate(-90)\" text-anchor=\"middle\">Absolute magnitude</text></svg>",
    "alt": "The Hertzsprung-Russell diagram. Surface temperature decreases from left to right, and absolute magnitude goes from plus at the bottom to minus at the top. The main sequence runs from top left to bottom right. Red giants and supergiants are at the top right, and white dwarfs are at the bottom left.",
    "label": "The HR diagram"
   }
  ],
  "mistakes": [
   {
    "wrong": "“How bright a star is”, and nothing more.",
    "right": "Add “at a <b>standard distance</b>”."
   },
   {
    "wrong": "A star with a more negative absolute magnitude is dimmer.",
    "right": "It is <b>brighter</b>."
   },
   {
    "wrong": "Two stars with the same absolute magnitude always look equally bright.",
    "right": "The <b>nearer</b> one looks brighter."
   },
   {
    "wrong": "Labelling a region of the HR diagram “supernova” or “black hole”.",
    "right": "The regions are the main sequence, red giants, supergiants and white dwarfs."
   }
  ],
  "name": "Absolute magnitude and the HR diagram"
 },
 {
  "star": "S81",
  "only": "4PH1",
  "definitions": [
   {
    "id": "redshift",
    "term": "Red-shift",
    "q": "What is red-shift?",
    "text": "An <mark>increase in the wavelength</mark> of light because its source is <mark>moving away from the observer</mark>.",
    "eg": "light from distant galaxies",
    "only": "4PH1"
   }
  ],
  "formulas": [
   {
    "eq": "Δλ ÷ λ₀ = v ÷ c",
    "where": "v speed of galaxy, c speed of light"
   }
  ],
  "notes": [
   {
    "spec": [
     "8.15P"
    ],
    "html": "When a wave source moves away from you, each wave has further to travel than the last, so the waves are stretched. The <b>wavelength increases</b> and the <b>frequency decreases</b>. When it moves towards you, the wavelength decreases and the frequency increases."
   },
   {
    "spec": [
     "8.16P"
    ],
    "html": "λ₀ is the <b>reference wavelength</b>, measured from a source on Earth. Δλ is the change: the observed wavelength minus the reference wavelength. The speed of light is 3.0 × 10⁸ m/s."
   },
   {
    "spec": [
     "8.17P"
    ],
    "html": "Starlight has dark lines at certain wavelengths. In light from most galaxies, these lines are moved towards red, so the galaxies are moving away. The <b>further</b> away a galaxy is, the <b>greater</b> its red-shift, so the <b>faster</b> it is moving."
   }
  ],
  "diagrams": [
   {
    "after": 0,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 194\" role=\"img\" aria-label=\"A wave source moving to the right. The waves behind it are stretched, with a longer wavelength. The waves in front are closer together, with a shorter wavelength.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n8dopplerp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n8dopplern\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n8dopplere\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n8dopplera\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><ellipse cx=\"233\" cy=\"88\" rx=\"19\" ry=\"19\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2\" /><ellipse cx=\"224\" cy=\"88\" rx=\"38\" ry=\"38\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2\" /><ellipse cx=\"215\" cy=\"88\" rx=\"57\" ry=\"57\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2\" /><ellipse cx=\"206\" cy=\"88\" rx=\"76\" ry=\"76\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2\" /><circle cx=\"242\" cy=\"88\" r=\"8\" fill=\"#F2B632\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"4\" y=\"62\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">longer</text><text x=\"4\" y=\"88\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">wavelength</text><text x=\"312\" y=\"62\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">shorter</text><text x=\"312\" y=\"88\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">wavelength</text><text x=\"230\" y=\"184\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">source moves this way</text><path d=\"M344 178L386.0 178.0\" stroke=\"#B84E00\" stroke-width=\"3.6\" fill=\"none\" /><path d=\"M396 178L383.0 185.0L383.0 171.0Z\" fill=\"#B84E00\"/></svg>",
    "alt": "A wave source moving to the right. The waves behind it are stretched, with a longer wavelength. The waves in front are closer together, with a shorter wavelength.",
    "label": "Waves from a moving source"
   },
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 178\" role=\"img\" aria-label=\"Two spectra. The dark lines in the light from a distant galaxy are all moved towards the red end, where the wavelength is longer.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n8shiftp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n8shiftn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n8shifte\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n8shifta\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><defs><linearGradient id=\"n8shiftsp\"><stop offset=\"0\" stop-color=\"#6A4FB3\"/><stop offset=\".22\" stop-color=\"#3B74D1\"/><stop offset=\".45\" stop-color=\"#3FA66B\"/><stop offset=\".65\" stop-color=\"#F2D13E\"/><stop offset=\".82\" stop-color=\"#EE8A2E\"/><stop offset=\"1\" stop-color=\"#C73A2B\"/></linearGradient></defs><rect x=\"20\" y=\"30\" width=\"380\" height=\"34\" fill=\"url(#n8shiftsp)\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><text x=\"20\" y=\"21\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">light source on Earth</text><path d=\"M176 30L176 64\" stroke=\"#0D1424\" stroke-width=\"4.5\" fill=\"none\" /><path d=\"M228 30L228 64\" stroke=\"#0D1424\" stroke-width=\"4.5\" fill=\"none\" /><path d=\"M312 30L312 64\" stroke=\"#0D1424\" stroke-width=\"4.5\" fill=\"none\" /><rect x=\"20\" y=\"106\" width=\"380\" height=\"34\" fill=\"url(#n8shiftsp)\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><text x=\"20\" y=\"97\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">distant galaxy</text><path d=\"M209 106L209 140\" stroke=\"#0D1424\" stroke-width=\"4.5\" fill=\"none\" /><path d=\"M264 106L264 140\" stroke=\"#0D1424\" stroke-width=\"4.5\" fill=\"none\" /><path d=\"M352 106L352 140\" stroke=\"#0D1424\" stroke-width=\"4.5\" fill=\"none\" /><path d=\"M176 68L207 102\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#n8shifta)\"/><path d=\"M228 68L262 102\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#n8shifta)\"/><path d=\"M312 68L350 102\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#n8shifta)\"/><text x=\"20\" y=\"166\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">short wavelength</text><text x=\"400\" y=\"166\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">long wavelength</text></svg>",
    "alt": "Two spectra. The dark lines in the light from a distant galaxy are all moved towards the red end, where the wavelength is longer.",
    "label": "Dark lines moved towards red"
   }
  ],
  "example": {
   "spec": [
    "8.16P"
   ],
   "ask": "Hydrogen on Earth emits light of wavelength 650 nm. In light from a galaxy it is 663 nm. Calculate the speed of the galaxy.",
   "lines": [
    [
     "Δλ",
     "663 − 650"
    ],
    [
     "",
     "13 nm"
    ],
    [
     "Δλ ÷ λ₀",
     "v ÷ c"
    ],
    [
     "13 ÷ 650",
     "v ÷ (3.0 × 10⁸)"
    ],
    [
     "v",
     "(13 ÷ 650) × 3.0 × 10⁸"
    ],
    [
     "",
     "<b>6.0 × 10⁶ m/s</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Red-shift means that a galaxy is further away.",
    "right": "It means the galaxy is <b>moving</b> away, so the wavelength increases."
   },
   {
    "wrong": "Dividing by the observed wavelength.",
    "right": "Divide by the <b>reference</b> wavelength, λ₀."
   },
   {
    "wrong": "Giving Δλ as the wavelength that is observed.",
    "right": "<b>Add</b> it to the reference wavelength."
   }
  ],
  "name": "Red-shift"
 },
 {
  "star": "S82",
  "only": "4PH1",
  "definitions": [
   {
    "id": "cmb",
    "term": "Cosmic microwave background (CMB)",
    "q": "What is the cosmic microwave background?",
    "text": "<mark>Microwave radiation</mark> that reaches us from <mark>all directions</mark> in space. It was released when the universe was young and hot, and is evidence for the Big Bang.",
    "only": "4PH1"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "8.13P"
    ],
    "html": "The Big Bang theory says that the universe began about 14 billion years ago as a very small, <b>hot, dense</b> point. It has been <b>expanding</b> and <b>cooling</b> ever since."
   },
   {
    "spec": [
     "8.14P",
     "8.18P"
    ],
    "html": "<b>Evidence 1: red-shift.</b> Light from most galaxies is red-shifted, so they are moving away. The further galaxies have a <b>greater red-shift</b>, so they are moving faster. This shows that the galaxies are all moving away from each other and the universe is <b>expanding</b>. Going back in time, everything was closer together, so it all began at a <b>single point</b>."
   },
   {
    "spec": [
     "8.14P"
    ],
    "html": "<b>Evidence 2: CMB.</b> The radiation is the same in <b>all directions</b>, so all parts of the universe were once close together. It started with a very short wavelength, when the universe was hot. As the universe expanded, the wavelength was <b>stretched</b> to microwaves."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 112\" role=\"img\" aria-label=\"Two galaxies moving away from Earth. The further galaxy has the longer arrow, because it is moving faster.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n8awayp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n8awayn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n8awaye\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n8awaya\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"30\" cy=\"60\" r=\"13\" fill=\"#0072B2\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"30\" y=\"100\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Earth</text><g transform=\"rotate(-20 128 60)\"><ellipse cx=\"128\" cy=\"60\" rx=\"22\" ry=\"9.24\" fill=\"#C9C2E6\" stroke=\"#5B4B9A\" stroke-width=\"1.8\" /><ellipse cx=\"128\" cy=\"60\" rx=\"7.699999999999999\" ry=\"4.84\" fill=\"#fff\" stroke=\"#5B4B9A\" stroke-width=\"1\" /></g><g transform=\"rotate(-20 270 60)\"><ellipse cx=\"270\" cy=\"60\" rx=\"22\" ry=\"9.24\" fill=\"#C9C2E6\" stroke=\"#5B4B9A\" stroke-width=\"1.8\" /><ellipse cx=\"270\" cy=\"60\" rx=\"7.699999999999999\" ry=\"4.84\" fill=\"#fff\" stroke=\"#5B4B9A\" stroke-width=\"1\" /></g><path d=\"M156 60L180.0 60.0\" stroke=\"#B84E00\" stroke-width=\"4\" fill=\"none\" /><path d=\"M190 60L177.0 67.0L177.0 53.0Z\" fill=\"#B84E00\"/><path d=\"M298 60L366.0 60.0\" stroke=\"#B84E00\" stroke-width=\"4\" fill=\"none\" /><path d=\"M376 60L363.0 67.0L363.0 53.0Z\" fill=\"#B84E00\"/><text x=\"128\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">nearer galaxy</text><text x=\"280\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">further galaxy</text><text x=\"150\" y=\"100\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">slower</text><text x=\"320\" y=\"100\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">faster</text></svg>",
    "alt": "Two galaxies moving away from Earth. The further galaxy has the longer arrow, because it is moving faster.",
    "label": "Speed increases with distance"
   }
  ],
  "mistakes": [
   {
    "wrong": "“Red-shift and background radiation”, and nothing more.",
    "right": "Say red-shift <b>of galaxies</b>, and <b>cosmic microwave</b> background radiation."
   },
   {
    "wrong": "CMB is the background radiation from rocks and radon gas.",
    "right": "That is ionising radiation. CMB is <b>microwaves</b> left from the early universe."
   },
   {
    "wrong": "“The universe has expanded since the Big Bang”, and nothing more.",
    "right": "It began as a <b>hot, dense</b> point, and it has also <b>cooled</b>."
   },
   {
    "wrong": "“The galaxies are moving away from Earth”, and nothing more.",
    "right": "They are all moving away <b>from each other</b>, so the universe is expanding."
   }
  ],
  "name": "The Big Bang"
 }
]};
