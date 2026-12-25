/* Forces notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.
   Definitions agree with the mark points in data/definitions.json where it has the term; <mark> shows the key words. Mistakes come from released papers only. Built by tools/student/notes/forces.py: change the words there. */
(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{})[1]={name:"Forces",sections:[
 {
  "star": "S1",
  "name": "Scalars and vectors",
  "definitions": [
   {
    "id": "scalar",
    "term": "Scalar quantity",
    "q": "What is a scalar quantity?",
    "text": "A quantity that has <mark>magnitude (size)</mark> but <mark>no direction</mark>.",
    "eg": "distance, speed, mass, time, energy, temperature"
   },
   {
    "id": "vector",
    "term": "Vector quantity",
    "q": "What is a vector quantity?",
    "text": "A quantity that has both <mark>magnitude (size)</mark> and <mark>direction</mark>.",
    "eg": "displacement, velocity, acceleration, force, weight",
    "not": "“It has a direction”, with nothing about size"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "1.13",
     "1.14"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Scalars</th><th>Vectors</th></tr><tr><td>distance</td><td>displacement</td></tr><tr><td>speed</td><td>velocity</td></tr><tr><td>mass</td><td>force, such as weight</td></tr><tr><td>energy, time, temperature</td><td>acceleration</td></tr></table>"
   },
   {
    "spec": [
     "1.13"
    ],
    "html": "Velocity is speed in a given direction. In calculations, one direction is positive and the opposite direction is negative."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 132\" role=\"img\" aria-label=\"Two cars with the same speed, 10 metres per second, moving in opposite directions. One has a velocity of plus 10 and the other of minus 10.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1vectorsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1vectorsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1vectorse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1vectorsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><g transform=\"translate(120 88) scale(-1 1)\"><path d=\"M4 -10V-24Q6 -30 22 -32L36 -48H66L80 -32Q96 -30 96 -22V-10Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M42 -33L46 -42H54V-33ZM58 -33V-42H64L72 -33Z\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"26\" cy=\"-10\" r=\"4\" fill=\"#fff\"/><circle cx=\"74\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"74\" cy=\"-10\" r=\"4\" fill=\"#fff\"/></g><g transform=\"translate(300 88)\"><path d=\"M4 -10V-24Q6 -30 22 -32L36 -48H66L80 -32Q96 -30 96 -22V-10Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M42 -33L46 -42H54V-33ZM58 -33V-42H64L72 -33Z\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"26\" cy=\"-10\" r=\"4\" fill=\"#fff\"/><circle cx=\"74\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"74\" cy=\"-10\" r=\"4\" fill=\"#fff\"/></g><path d=\"M10 88L410 88\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><path d=\"M130 58L186.0 58.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M196 58L183.0 65.0L183.0 51.0Z\" fill=\"#B84E00\"/><path d=\"M290 58L234.0 58.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M224 58L237.0 51.0L237.0 65.0Z\" fill=\"#0072B2\"/><text x=\"14\" y=\"122\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">velocity +10 m/s</text><text x=\"406\" y=\"122\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">velocity −10 m/s</text></svg>",
    "alt": "Two cars with the same speed, 10 metres per second, moving in opposite directions. One has a velocity of plus 10 and the other of minus 10.",
    "label": "The same speed, but different velocities"
   }
  ],
  "mistakes": [
   {
    "wrong": "Weight, velocity and acceleration are scalars.",
    "right": "They all have a direction, so they are <b>vectors</b>."
   },
   {
    "wrong": "A car going round a bend at a steady speed has a constant velocity.",
    "right": "Its <b>direction</b> changes, so its velocity changes."
   }
  ]
 },
 {
  "star": "S2",
  "name": "Speed",
  "definitions": [],
  "formulas": [
   {
    "eq": "average speed = distance moved ÷ time taken",
    "where": ""
   }
  ],
  "notes": [
   {
    "spec": [
     "1.1",
     "1.4"
    ],
    "html": "Speed says how many metres an object moves each second. It usually changes during a journey, so the total distance divided by the total time gives the <b>average</b> speed."
   }
  ],
  "diagrams": [],
  "example": {
   "spec": [
    "1.4"
   ],
   "ask": "A cyclist travels 2.4 km in 5 minutes. Calculate the average speed in m/s.",
   "lines": [
    [
     "distance",
     "2.4 × 1000"
    ],
    [
     "",
     "2400 m"
    ],
    [
     "time",
     "5 × 60"
    ],
    [
     "",
     "300 s"
    ],
    [
     "average speed",
     "distance ÷ time"
    ],
    [
     "",
     "2400 ÷ 300"
    ],
    [
     "",
     "<b>8 m/s</b>"
    ]
   ],
   "end": ""
  },
  "practical": {
   "title": "Practical: how fast does a toy car move?",
   "spec": [
    "1.5"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 194\" role=\"img\" aria-label=\"A toy car rolls down a ramp and along a track between two marks that are 1.0 metre apart, timed with a stopwatch.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1rampp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1rampn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1rampe\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1rampa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M10 60L150 138H10Z\" fill=\"var(--lt-mist)\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><g transform=\"translate(46 70) rotate(29) scale(.62)\"><g transform=\"translate(100 0) scale(-1 1)\"><path d=\"M4 -10V-24Q6 -30 22 -32L36 -48H66L80 -32Q96 -30 96 -22V-10Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M42 -33L46 -42H54V-33ZM58 -33V-42H64L72 -33Z\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"26\" cy=\"-10\" r=\"4\" fill=\"#fff\"/><circle cx=\"74\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"74\" cy=\"-10\" r=\"4\" fill=\"#fff\"/></g></g><path d=\"M10 138L410 138\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><g transform=\"translate(238 138) scale(-.62 .62)\"><path d=\"M4 -10V-24Q6 -30 22 -32L36 -48H66L80 -32Q96 -30 96 -22V-10Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M42 -33L46 -42H54V-33ZM58 -33V-42H64L72 -33Z\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"26\" cy=\"-10\" r=\"4\" fill=\"#fff\"/><circle cx=\"74\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"74\" cy=\"-10\" r=\"4\" fill=\"#fff\"/></g><path d=\"M170 138L170 90\" stroke=\"#B84E00\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M380 138L380 90\" stroke=\"#B84E00\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M276 160L172 160\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1rampa)\"/><path d=\"M276 160L378 160\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1rampa)\"/><text x=\"275\" y=\"182\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">1.0 m</text><text x=\"170\" y=\"82\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">start</text><text x=\"380\" y=\"82\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">stop</text><circle cx=\"275\" cy=\"42\" r=\"26\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><path d=\"M275 16v-8M275 42l12 -12\" stroke=\"var(--lt-ink)\" stroke-width=\"3\"/><text x=\"310\" y=\"40\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">stopwatch</text></svg>",
   "alt": "A toy car rolls down a ramp and along a track between two marks that are 1.0 metre apart, timed with a stopwatch.",
   "steps": [
    "Measure 1.0 m along the track with a metre ruler, and mark the start and the end.",
    "Let the car go from a marked height on the ramp. Don’t push it.",
    "Start the stopwatch when the front of the car passes the first mark. Stop it at the second mark.",
    "Repeat, leave out any anomalies, and find the mean time.",
    "Divide the distance by the mean time. Repeat for other heights."
   ],
   "variables": [
    [
     "Independent",
     "the height of the ramp"
    ],
    [
     "Dependent",
     "the average speed"
    ],
    [
     "Control",
     "the car, the surface and the distance"
    ]
   ]
  },
  "mistakes": [
   {
    "wrong": "Dividing kilometres by minutes for a speed in m/s.",
    "right": "Change to <b>metres</b> and <b>seconds</b> first."
   },
   {
    "wrong": "“Use light gates”, and nothing more.",
    "right": "Say what they do: connected to a timer, they <b>measure the time</b> the car takes between two points."
   }
  ]
 },
 {
  "star": "S3",
  "name": "Distance-time graphs",
  "definitions": [],
  "formulas": [
   {
    "eq": "speed = gradient",
    "where": "of a distance–time graph"
   }
  ],
  "notes": [
   {
    "spec": [
     "1.3"
    ],
    "html": "The gradient is the change in distance divided by the change in time, which is the speed. So a <b>steeper</b> line means a higher speed."
   },
   {
    "spec": [
     "1.3"
    ],
    "html": "A straight sloping line has a constant gradient, so the speed is constant. A flat line has a gradient of zero, so the object is not moving. A curve that gets steeper shows that the object is accelerating."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 214\" role=\"img\" aria-label=\"A distance–time graph. A straight sloping line shows constant speed, a flat line shows that the object is not moving, and a curve that gets steeper shows that it is getting faster.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1dtp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1dtn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1dte\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1dta\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M50 176L50 8\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1dta)\"/><path d=\"M50 176L408 176\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1dta)\"/><text transform=\"translate(34 96) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">Distance</text><text x=\"230\" y=\"204\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Time</text><path d=\"M50.0 176.0L150.0 104.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M150.0 104.0L256.0 104.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M256.0 104.0L260.0 103.9L264.0 103.6L268.0 103.2L272.0 102.5L276.0 101.7L280.0 100.7L284.0 99.5L288.0 98.1L292.0 96.6L296.0 94.8L300.0 92.9L304.0 90.8L308.0 88.5L312.0 86.1L316.0 83.4L320.0 80.6L324.0 77.5L328.0 74.3L332.0 70.9L336.0 67.4L340.0 63.6L344.0 59.7L348.0 55.6L352.0 51.3L356.0 46.8L360.0 42.1L364.0 37.2L368.0 32.2L372.0 27.0L376.0 21.6L380.0 16.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"112\" y=\"164\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">constant speed</text><text x=\"203\" y=\"92\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">not moving</text><text x=\"330\" y=\"120\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">getting faster</text></svg>",
    "alt": "A distance–time graph. A straight sloping line shows constant speed, a flat line shows that the object is not moving, and a curve that gets steeper shows that it is getting faster.",
    "label": "A distance–time graph"
   }
  ],
  "mistakes": [
   {
    "wrong": "“The line is a curve, so the speed changes”, and nothing more.",
    "right": "Say that the <b>gradient is the speed</b>, and that the gradient changes."
   },
   {
    "wrong": "A flat line on a velocity–time graph means that the object is not moving.",
    "right": "It means a <b>constant velocity</b>. Check the label on the axis first."
   }
  ]
 },
 {
  "star": "S4",
  "name": "Acceleration",
  "definitions": [
   {
    "id": "acceleration",
    "term": "Acceleration",
    "q": "What is acceleration?",
    "text": "The <mark>change in velocity</mark> of an object <mark>divided by the time taken</mark>. It tells you how much the velocity changes each second.",
    "not": "“Velocity ÷ time”"
   }
  ],
  "formulas": [
   {
    "eq": "acceleration = change in velocity ÷ time",
    "where": "a = (v − u) ÷ t"
   },
   {
    "eq": "v² = u² + (2 × a × s)",
    "where": "u initial speed, v final speed, s distance"
   }
  ],
  "notes": [
   {
    "spec": [
     "1.6"
    ],
    "html": "An acceleration of 3 m/s² means that the velocity increases by 3 m/s every second. If an object slows down, v is less than u, so the acceleration is <b>negative</b>."
   },
   {
    "spec": [
     "1.10"
    ],
    "html": "The second equation has no time in it. It is for questions that give or ask for a distance, when the acceleration is constant."
   }
  ],
  "diagrams": [],
  "example": {
   "spec": [
    "1.6",
    "1.10"
   ],
   "ask": "A car accelerates from 8.0 m/s to 20 m/s in 4.0 s. Calculate its acceleration and the distance it travels.",
   "lines": [
    [
     "a",
     "(v − u) ÷ t"
    ],
    [
     "",
     "(20 − 8.0) ÷ 4.0"
    ],
    [
     "",
     "<b>3.0 m/s²</b>"
    ],
    [
     "v²",
     "u² + (2 × a × s)"
    ],
    [
     "20²",
     "8.0² + (2 × 3.0 × s)"
    ],
    [
     "400",
     "64 + (6.0 × s)"
    ],
    [
     "s",
     "(400 − 64) ÷ 6.0"
    ],
    [
     "",
     "<b>56 m</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Using the final velocity as the change in velocity.",
    "right": "<b>Subtract</b> the initial velocity: v − u."
   },
   {
    "wrong": "Giving v² as the final speed.",
    "right": "Take the <b>square root</b> at the end."
   }
  ]
 },
 {
  "star": "S5",
  "name": "Velocity-time graphs",
  "definitions": [],
  "formulas": [
   {
    "eq": "acceleration = gradient",
    "where": "of a velocity–time graph"
   },
   {
    "eq": "distance = area",
    "where": "under a velocity–time graph"
   }
  ],
  "notes": [
   {
    "spec": [
     "1.7"
    ],
    "html": "A straight sloping line means a constant acceleration. A flat line means a constant velocity. A line that slopes down means that the object is slowing down."
   },
   {
    "spec": [
     "1.8"
    ],
    "html": "The gradient is the change in velocity divided by the time, which is the acceleration."
   },
   {
    "spec": [
     "1.9"
    ],
    "html": "Split the area under the line into triangles and rectangles, then add them."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 242\" role=\"img\" aria-label=\"A velocity–time graph. The velocity increases from 0 to 12 metres per second in 4 seconds, then stays at 12 metres per second until 10 seconds. The area under the line is a triangle and a rectangle.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1vtp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1vtn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1vte\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1vta\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M62 178.0L190 40.0V178.0Z\" fill=\"#D5E8F6\"/><path d=\"M190 178.0V40.0H382V178.0Z\" fill=\"#F9E3C2\"/><path d=\"M62 178.0L382 178.0\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"54\" y=\"185.0\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">0</text><path d=\"M62 132.0L382 132.0\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"54\" y=\"139.0\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">4</text><path d=\"M62 86.0L382 86.0\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"54\" y=\"93.0\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">8</text><path d=\"M62 40.0L382 40.0\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"54\" y=\"47.0\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">12</text><path d=\"M62 178.0L62 183.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"62\" y=\"203.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">0</text><path d=\"M126 178.0L126 183.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"126\" y=\"203.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">2</text><path d=\"M190 178.0L190 183.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"190\" y=\"203.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">4</text><path d=\"M254 178.0L254 183.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"254\" y=\"203.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">6</text><path d=\"M318 178.0L318 183.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"318\" y=\"203.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">8</text><path d=\"M382 178.0L382 183.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"382\" y=\"203.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">10</text><path d=\"M190 40.0L190 178.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\" stroke-dasharray=\"5 5\"/><path d=\"M62 178L62 14\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1vta)\"/><path d=\"M62 178L412 178\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1vta)\"/><path d=\"M62.0 178.0L190.0 40.0L382.0 40.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text transform=\"translate(20 100) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">Velocity (m/s)</text><text x=\"232\" y=\"230\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Time (s)</text><text x=\"151.6\" y=\"162\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">24 m</text><text x=\"286\" y=\"113.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">72 m</text></svg>",
    "alt": "A velocity–time graph. The velocity increases from 0 to 12 metres per second in 4 seconds, then stays at 12 metres per second until 10 seconds. The area under the line is a triangle and a rectangle.",
    "label": "The shaded area is the distance"
   }
  ],
  "example": {
   "spec": [
    "1.8",
    "1.9"
   ],
   "fig": 1,
   "ask": "Use the graph to find the acceleration in the first 4 s, and the distance travelled in 10 s.",
   "lines": [
    [
     "a",
     "(v − u) ÷ t"
    ],
    [
     "",
     "(12 − 0) ÷ 4"
    ],
    [
     "",
     "<b>3 m/s²</b>"
    ],
    [
     "triangle",
     "½ × 4 × 12"
    ],
    [
     "",
     "24 m"
    ],
    [
     "rectangle",
     "6 × 12"
    ],
    [
     "",
     "72 m"
    ],
    [
     "distance",
     "24 + 72"
    ],
    [
     "",
     "<b>96 m</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Multiplying a velocity by a time read from the graph.",
    "right": "That only works for a flat line. Find the <b>area under the line</b>."
   },
   {
    "wrong": "Finding only one part of the area.",
    "right": "Add <b>every</b> part, from the start time to the end time."
   }
  ]
 },
 {
  "star": "S6",
  "name": "Types of force and friction",
  "definitions": [
   {
    "id": "friction",
    "term": "Friction",
    "q": "What is friction?",
    "text": "A force that <mark>opposes motion</mark>. It acts between surfaces that rub together. It also acts on objects moving through a liquid or gas, where it is called drag.",
    "eg": "brakes rubbing on a wheel, air resistance on a parachutist (drag), water resistance on a swimmer (drag)"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "1.11"
    ],
    "html": "A force can change an object’s <b>speed</b>, <b>direction</b> or <b>shape</b>."
   },
   {
    "spec": [
     "1.12"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Force</th><th>Where it acts</th></tr><tr><th>Weight</th><td>on any mass, because of gravity</td></tr><tr><th>Electrostatic</th><td>between electric charges</td></tr><tr><th>Magnetic</th><td>between magnets, or on magnetic materials</td></tr><tr><th>Friction</th><td>between surfaces that rub</td></tr><tr><th>Drag, air resistance</th><td>on objects that move through a liquid or gas</td></tr><tr><th>Upthrust</th><td>upwards, on objects in a liquid or gas</td></tr><tr><th>Tension</th><td>in a stretched rope or spring</td></tr><tr><th>Normal reaction</th><td>at a right angle to a surface</td></tr></table>"
   },
   {
    "spec": [
     "1.16"
    ],
    "html": "Friction acts in the opposite direction to the motion, so it slows an object down and heats the surfaces."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 126\" role=\"img\" aria-label=\"A box is pushed to the right along the ground. Friction acts on it to the left.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1frictionp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1frictionn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1frictione\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1frictiona\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M160 44H260V110H160Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M10 110L410 110\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><path d=\"M84 62L146.0 62.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M156 62L143.0 69.0L143.0 55.0Z\" fill=\"#B84E00\"/><text x=\"116\" y=\"50\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">push</text><path d=\"M156 96L100.0 96.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M90 96L103.0 89.0L103.0 103.0Z\" fill=\"#0072B2\"/><text x=\"82\" y=\"99\" text-anchor=\"end\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">friction</text><path d=\"M170 24L250 24\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1frictiona)\"/><text x=\"262\" y=\"31\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">motion</text></svg>",
    "alt": "A box is pushed to the right along the ground. Friction acts on it to the left.",
    "label": "Friction acts against the motion"
   }
  ],
  "mistakes": [
   {
    "wrong": "Labelling the downward force “gravity”.",
    "right": "The force is called <b>weight</b>."
   }
  ]
 },
 {
  "star": "S7",
  "name": "Resultant force",
  "definitions": [
   {
    "id": "resultant",
    "term": "Resultant force",
    "q": "What is a resultant force?",
    "text": "The <mark>overall force</mark> on an object when <mark>all the forces</mark> acting on it are combined, taking their <mark>directions</mark> into account. If the forces are balanced, the resultant force is zero.",
    "eg": "8 N right and 5 N left gives a resultant force of 3 N right"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "1.15"
    ],
    "html": "Forces are vectors, so direction matters. <b>Add</b> forces in the same direction. <b>Subtract</b> forces in opposite directions. Give the size and the direction of the answer."
   },
   {
    "spec": [
     "1.15"
    ],
    "html": "If the resultant force is zero, the forces are <b>balanced</b>. The object stays still, or keeps moving at a constant velocity."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 218\" role=\"img\" aria-label=\"Three boxes. Forces of 5 newtons and 3 newtons to the right give 8 newtons to the right. 5 newtons right and 3 newtons left give 2 newtons right. 4 newtons each way give 0.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1resultantp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1resultantn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1resultante\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1resultanta\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><text x=\"410\" y=\"22\" text-anchor=\"end\" fill=\"var(--lt-soft)\" font-weight=\"400\" font-size=\"20\">Resultant</text><path d=\"M120 32H166V80H120Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M168 42L203.0 42.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M213 42L200.0 49.0L200.0 35.0Z\" fill=\"#B84E00\"/><path d=\"M168 70L185.0 70.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M195 70L182.0 77.0L182.0 63.0Z\" fill=\"#B84E00\"/><text x=\"221\" y=\"49\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">5 N</text><text x=\"203\" y=\"77\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">3 N</text><text x=\"410\" y=\"63\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">8 N right</text><path d=\"M120 98H166V146H120Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M168 122L203.0 122.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M213 122L200.0 129.0L200.0 115.0Z\" fill=\"#B84E00\"/><path d=\"M118 122L101.0 122.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M91 122L104.0 115.0L104.0 129.0Z\" fill=\"#0072B2\"/><text x=\"221\" y=\"129\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">5 N</text><text x=\"83\" y=\"129\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">3 N</text><text x=\"410\" y=\"129\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">2 N right</text><path d=\"M120 160H166V208H120Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M168 184L194.0 184.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M204 184L191.0 191.0L191.0 177.0Z\" fill=\"#B84E00\"/><path d=\"M118 184L92.0 184.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M82 184L95.0 177.0L95.0 191.0Z\" fill=\"#0072B2\"/><text x=\"212\" y=\"191\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">4 N</text><text x=\"74\" y=\"191\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">4 N</text><text x=\"410\" y=\"191\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">0 N</text></svg>",
    "alt": "Three boxes. Forces of 5 newtons and 3 newtons to the right give 8 newtons to the right. 5 newtons right and 3 newtons left give 2 newtons right. 4 newtons each way give 0.",
    "label": "Adding forces along a line"
   }
  ],
  "mistakes": [
   {
    "wrong": "Adding the sizes of all the forces.",
    "right": "<b>Subtract</b> forces that act in opposite directions."
   },
   {
    "wrong": "Drawing a longer forward arrow for a car at constant speed.",
    "right": "The forces are balanced, so the arrows are <b>the same length</b>."
   }
  ]
 },
 {
  "star": "S8",
  "name": "Force, mass and acceleration (F = ma)",
  "definitions": [],
  "formulas": [
   {
    "eq": "force = mass × acceleration",
    "where": "F = m × a"
   }
  ],
  "notes": [
   {
    "spec": [
     "1.17"
    ],
    "html": "F is the <b>resultant</b> force. An unbalanced force makes an object accelerate in the direction of the force."
   },
   {
    "spec": [
     "1.17"
    ],
    "html": "A larger force gives a larger acceleration. A larger mass is harder to accelerate, so the same force gives it a smaller acceleration."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 132\" role=\"img\" aria-label=\"A 1200 kilogram car. The driving force is 4000 newtons forwards. Air resistance and friction are 1600 newtons backwards.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1fmap\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1fman\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1fmae\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1fmaa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><g transform=\"translate(260 92) scale(-1 1)\"><path d=\"M4 -10V-24Q6 -30 22 -32L36 -48H66L80 -32Q96 -30 96 -22V-10Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M42 -33L46 -42H54V-33ZM58 -33V-42H64L72 -33Z\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"26\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"26\" cy=\"-10\" r=\"4\" fill=\"#fff\"/><circle cx=\"74\" cy=\"-10\" r=\"10\" fill=\"var(--lt-ink)\"/><circle cx=\"74\" cy=\"-10\" r=\"4\" fill=\"#fff\"/></g><path d=\"M10 92L410 92\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><path d=\"M268 62L342.0 62.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M352 62L339.0 69.0L339.0 55.0Z\" fill=\"#B84E00\"/><path d=\"M152 62L122.0 62.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M112 62L125.0 55.0L125.0 69.0Z\" fill=\"#0072B2\"/><text x=\"310\" y=\"46\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">4000 N</text><text x=\"128\" y=\"46\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">1600 N</text><text x=\"210\" y=\"122\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">1200 kg</text></svg>",
    "alt": "A 1200 kilogram car. The driving force is 4000 newtons forwards. Air resistance and friction are 1600 newtons backwards.",
    "label": "The forces on a car"
   }
  ],
  "example": {
   "spec": [
    "1.17"
   ],
   "fig": 1,
   "ask": "Calculate the acceleration of the car.",
   "lines": [
    [
     "resultant force",
     "4000 − 1600"
    ],
    [
     "",
     "2400 N"
    ],
    [
     "F",
     "m × a"
    ],
    [
     "2400",
     "1200 × a"
    ],
    [
     "a",
     "2400 ÷ 1200"
    ],
    [
     "",
     "<b>2.0 m/s²</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "An object needs a force to keep moving.",
    "right": "A force is needed to <b>change</b> its velocity. With no resultant force it keeps the same velocity."
   },
   {
    "wrong": "Putting kilonewtons into F = m × a.",
    "right": "Change to <b>newtons</b> first: 25 kN = 25 000 N."
   },
   {
    "wrong": "Using one of the forces when two act on the object.",
    "right": "Find the <b>resultant</b> force first."
   }
  ]
 },
 {
  "star": "S9",
  "name": "Weight and gravitational field strength",
  "definitions": [
   {
    "id": "weight",
    "term": "Weight",
    "q": "What is weight?",
    "text": "The <mark>force of gravity</mark> that acts on an object because of its mass. It acts downwards and is measured in newtons (N).",
    "eg": "on Earth, a 2 kg bag has a weight of 20 N",
    "not": "A mass in kilograms"
   }
  ],
  "formulas": [
   {
    "eq": "weight = mass × gravitational field strength",
    "where": "W = m × g"
   }
  ],
  "notes": [
   {
    "spec": [
     "1.18"
    ],
    "html": "Mass is the amount of matter in an object, in kilograms. It is the same everywhere. Weight is the pull of gravity on that mass, so it depends on the gravitational field strength, g. On Earth, g is 10 N/kg. On the Moon g is smaller, so your weight is smaller."
   }
  ],
  "diagrams": [],
  "example": {
   "spec": [
    "1.18"
   ],
   "ask": "Calculate the weight of a 250 g apple on Earth.",
   "lines": [
    [
     "m",
     "250 ÷ 1000"
    ],
    [
     "",
     "0.250 kg"
    ],
    [
     "W",
     "m × g"
    ],
    [
     "",
     "0.250 × 10"
    ],
    [
     "",
     "<b>2.5 N</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "The bin has a weight of 23 kg.",
    "right": "23 kg is its <b>mass</b>. Its weight is <b>230 N</b>."
   },
   {
    "wrong": "Putting grams into W = m × g.",
    "right": "Change to <b>kilograms</b> first."
   }
  ]
 },
 {
  "star": "S10",
  "name": "Falling objects and terminal velocity",
  "definitions": [
   {
    "id": "terminal-velocity",
    "term": "Terminal velocity",
    "q": "What is terminal velocity?",
    "text": "The <mark>constant velocity</mark> that a falling object reaches when the <mark>air resistance equals its weight</mark>, so the resultant force is zero.",
    "eg": "a parachutist falling at a steady speed"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "1.21"
    ],
    "html": "A falling object:<ol><li>At first only its <b>weight</b> acts, so it accelerates.</li><li>As it gets faster, the <b>air resistance</b> increases.</li><li>The <b>resultant force</b> decreases, so the acceleration decreases.</li><li>When air resistance equals weight, the resultant force is zero. It falls at a <b>constant velocity</b>, called terminal velocity.</li></ol>"
   },
   {
    "spec": [
     "1.21"
    ],
    "html": "<b>A parachute opens:</b> the larger area makes air resistance much larger than weight. The resultant force is upwards, so the parachutist slows down. Air resistance then decreases until it equals weight again, at a lower terminal velocity."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 248\" role=\"img\" aria-label=\"Three stages of a fall. At first there is only weight. Later, weight is larger than air resistance. At terminal velocity, air resistance and weight are equal.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1fallingp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1fallingn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1fallinge\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1fallinga\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"54\" cy=\"92\" r=\"8\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M46 102H62L60 126H48Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M54 129L54.0 167.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M54 177L47.0 164.0L61.0 164.0Z\" fill=\"#B84E00\"/><text x=\"54\" y=\"206\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">At first</text><text x=\"54\" y=\"234\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">a = 10 m/s²</text><circle cx=\"180\" cy=\"92\" r=\"8\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M172 102H188L186 126H174Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M180 80L180.0 66.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M180 56L187.0 69.0L173.0 69.0Z\" fill=\"#0072B2\"/><path d=\"M180 129L180.0 167.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M180 177L173.0 164.0L187.0 164.0Z\" fill=\"#B84E00\"/><text x=\"180\" y=\"206\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Then</text><text x=\"180\" y=\"234\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">a decreases</text><circle cx=\"332\" cy=\"92\" r=\"8\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M324 102H340L338 126H326Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M332 80L332.0 42.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M332 32L339.0 45.0L325.0 45.0Z\" fill=\"#0072B2\"/><path d=\"M332 129L332.0 167.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M332 177L325.0 164.0L339.0 164.0Z\" fill=\"#B84E00\"/><text x=\"332\" y=\"206\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Terminal velocity</text><text x=\"332\" y=\"234\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">a = 0</text><text x=\"68\" y=\"164\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">weight</text><text x=\"192\" y=\"58\" text-anchor=\"start\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">air resistance</text></svg>",
    "alt": "Three stages of a fall. At first there is only weight. Later, weight is larger than air resistance. At terminal velocity, air resistance and weight are equal.",
    "label": "The forces on a falling object"
   },
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 206\" role=\"img\" aria-label=\"A velocity–time graph for a parachutist. Velocity increases by less and less until it reaches terminal velocity, falls quickly when the parachute opens, then reaches a lower terminal velocity.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1chutep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1chuten\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1chutee\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1chutea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M50 170L50 8\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1chutea)\"/><path d=\"M50 170L410 170\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1chutea)\"/><text transform=\"translate(34 92) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">Velocity</text><text x=\"230\" y=\"198\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Time</text><path d=\"M50.0 170.0L51.2 163.9L52.3 158.0L53.5 152.4L54.6 147.1L55.8 142.0L57.0 137.2L58.1 132.6L59.3 128.2L60.4 124.0L61.6 120.0L62.8 116.2L63.9 112.5L65.1 109.1L66.2 105.8L67.4 102.6L68.6 99.6L69.7 96.7L70.9 94.0L72.0 91.4L73.2 88.9L74.4 86.6L75.5 84.3L76.7 82.1L77.8 80.1L79.0 78.1L80.2 76.3L81.3 74.5L82.5 72.8L83.6 71.2L84.8 69.6L86.0 68.2L87.1 66.8L88.3 65.4L89.4 64.1L90.6 62.9L91.8 61.8L92.9 60.7L94.1 59.6L95.2 58.6L96.4 57.6L97.6 56.7L98.7 55.9L99.9 55.0L101.0 54.2L102.2 53.5L103.4 52.8L104.5 52.1L105.7 51.4L106.8 50.8L108.0 50.2L109.2 49.6L110.3 49.1L111.5 48.6L112.6 48.1L113.8 47.6L115.0 47.2L116.1 46.7L117.3 46.3L118.4 46.0L119.6 45.6L120.8 45.2L121.9 44.9L123.1 44.6L124.2 44.3L125.4 44.0L126.6 43.7L127.7 43.4L128.9 43.2L130.0 42.9L131.2 42.7L132.4 42.5L133.5 42.3L134.7 42.1L135.8 41.9L137.0 41.7L138.2 41.5L139.3 41.4L140.5 41.2L141.6 41.1L142.8 40.9L144.0 40.8L145.1 40.7L146.3 40.5L147.4 40.4L148.6 40.3L149.8 40.2L150.9 40.1L152.1 40.0L153.2 39.9L154.4 39.8L155.6 39.7L156.7 39.7L157.9 39.6L159.0 39.5L160.2 39.4L161.4 39.4L162.5 39.3L163.7 39.2L164.8 39.2L166.0 39.1L167.2 39.1L168.3 39.0L169.5 39.0L170.6 38.9L171.8 38.9L173.0 38.8L174.1 38.8L175.3 38.8L176.4 38.7L177.6 38.7L178.8 38.7L179.9 38.6L181.1 38.6L182.2 38.6L183.4 38.6L184.6 38.5L185.7 38.5L186.9 38.5L188.0 38.5L189.2 38.4L190.4 38.4L191.5 38.4L192.7 38.4L193.8 38.4L195.0 38.3L196.2 38.3L197.3 38.3L198.5 38.3L199.6 47.1L200.8 55.0L202.0 62.2L203.1 68.7L204.3 74.5L205.4 79.9L206.6 84.7L207.8 89.0L208.9 93.0L210.1 96.5L211.2 99.7L212.4 102.7L213.6 105.3L214.7 107.7L215.9 109.9L217.0 111.8L218.2 113.6L219.4 115.2L220.5 116.6L221.7 117.9L222.8 119.1L224.0 120.2L225.2 121.2L226.3 122.0L227.5 122.8L228.6 123.6L229.8 124.2L231.0 124.8L232.1 125.3L233.3 125.8L234.4 126.3L235.6 126.6L236.8 127.0L237.9 127.3L239.1 127.6L240.2 127.9L241.4 128.1L242.6 128.3L243.7 128.5L244.9 128.7L246.0 128.9L247.2 129.0L248.4 129.2L249.5 129.3L250.7 129.4L251.8 129.5L253.0 129.6L254.2 129.6L255.3 129.7L256.5 129.8L257.6 129.8L258.8 129.9L260.0 129.9L261.1 130.0L262.3 130.0L263.4 130.1L264.6 130.1L265.8 130.1L266.9 130.1L268.1 130.2L269.2 130.2L270.4 130.2L271.6 130.2L272.7 130.2L273.9 130.3L275.0 130.3L276.2 130.4L277.4 130.4L278.5 130.4L279.7 130.4L280.8 130.4L282.0 130.4L283.2 130.4L284.3 130.4L285.5 130.4L286.6 130.4L287.8 130.4L289.0 130.4L290.1 130.4L291.3 130.4L292.4 130.4L293.6 130.4L294.8 130.4L295.9 130.4L297.1 130.4L298.2 130.4L299.4 130.4L300.6 130.4L301.7 130.4L302.9 130.4L304.0 130.4L305.2 130.4L306.4 130.4L307.5 130.4L308.7 130.4L309.8 130.4L311.0 130.4L312.2 130.4L313.3 130.4L314.5 130.4L315.6 130.4L316.8 130.4L318.0 130.4L319.1 130.4L320.3 130.4L321.4 130.4L322.6 130.4L323.8 130.4L324.9 130.4L326.1 130.4L327.2 130.4L328.4 130.4L329.6 130.4L330.7 130.4L331.9 130.4L333.0 130.4L334.2 130.4L335.4 130.4L336.5 130.4L337.7 130.4L338.8 130.4L340.0 130.4L341.2 130.4L342.3 130.4L343.5 130.4L344.6 130.4L345.8 130.4L347.0 130.4L348.1 130.4L349.3 130.4L350.4 130.4L351.6 130.4L352.8 130.4L353.9 130.4L355.1 130.4L356.2 130.4L357.4 130.4L358.6 130.4L359.7 130.4L360.9 130.4L362.0 130.4L363.2 130.4L364.4 130.4L365.5 130.4L366.7 130.4L367.8 130.4L369.0 130.4L370.2 130.4L371.3 130.4L372.5 130.4L373.6 130.4L374.8 130.4L376.0 130.4L377.1 130.4L378.3 130.4L379.4 130.4L380.6 130.4L381.8 130.4L382.9 130.4L384.1 130.4L385.2 130.4L386.4 130.4L387.6 130.4L388.7 130.4L389.9 130.4L391.0 130.4L392.2 130.4L393.4 130.4L394.5 130.4L395.7 130.4L396.8 130.4\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"140\" y=\"26\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">terminal velocity</text><path d=\"M199 40L199 170\" stroke=\"var(--lt-soft)\" stroke-width=\"1.6\" fill=\"none\" stroke-dasharray=\"5 5\"/><text x=\"209\" y=\"62\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">parachute opens</text><text x=\"412\" y=\"156\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">lower terminal velocity</text></svg>",
    "alt": "A velocity–time graph for a parachutist. Velocity increases by less and less until it reaches terminal velocity, falls quickly when the parachute opens, then reaches a lower terminal velocity.",
    "label": "Before and after a parachute opens"
   }
  ],
  "mistakes": [
   {
    "wrong": "The object slows down as its air resistance increases.",
    "right": "It is <b>still getting faster</b>. Its <b>acceleration</b> decreases."
   },
   {
    "wrong": "Just after the parachute opens, the two force arrows are equal.",
    "right": "The <b>air resistance</b> arrow is longer, because the parachutist is slowing down."
   }
  ]
 },
 {
  "star": "S11",
  "name": "Stopping distances",
  "definitions": [
   {
    "id": "thinking-distance",
    "term": "Thinking distance",
    "q": "What is thinking distance?",
    "text": "The <mark>distance</mark> a vehicle travels during the driver’s <mark>reaction time</mark>, between seeing the hazard and starting to brake."
   },
   {
    "id": "braking-distance",
    "term": "Braking distance",
    "q": "What is braking distance?",
    "text": "The <mark>distance</mark> a vehicle travels from when the <mark>brakes are applied</mark> until it <mark>stops</mark>."
   }
  ],
  "formulas": [
   {
    "eq": "stopping distance = thinking + braking distance",
    "where": ""
   }
  ],
  "notes": [
   {
    "spec": [
     "1.19",
     "1.20"
    ],
    "html": "<table class=\"tn-t\"><tr><th></th><th>Increases with</th></tr><tr><th>Thinking distance</th><td>a higher speed, or a longer reaction time: tiredness, alcohol, drugs, distractions</td></tr><tr><th>Braking distance</th><td>a higher speed, a larger mass, a wet or icy road, worn tyres or worn brakes</td></tr></table>"
   },
   {
    "spec": [
     "1.20"
    ],
    "html": "At twice the speed, the car travels twice as far in the reaction time, so the thinking distance <b>doubles</b>. With the same braking force, the braking distance becomes <b>four times</b> as long, because it depends on the initial speed squared: u² in <span class=\"tn-eq1\">v² = u² + (2 × a × s)</span>, with v = 0."
   },
   {
    "spec": [
     "1.20"
    ],
    "html": "A wet or icy road gives less friction between the tyres and the road, so the braking force is smaller and the <b>braking distance</b> increases."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 152\" role=\"img\" aria-label=\"Stopping distances. At 10 metres per second, 7 metres thinking and 8 metres braking. At 20 metres per second, 14 metres thinking and 32 metres braking.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1stoppingp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1stoppingn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1stoppinge\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1stoppinga\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><text x=\"10\" y=\"31\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">10 m/s</text><rect x=\"98\" y=\"10\" width=\"43.4\" height=\"30\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><rect x=\"141.4\" y=\"10\" width=\"49.6\" height=\"30\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"119.7\" y=\"32\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">7 m</text><text x=\"166.20000000000002\" y=\"32\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">8 m</text><text x=\"10\" y=\"79\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">20 m/s</text><rect x=\"98\" y=\"58\" width=\"86.8\" height=\"30\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><rect x=\"184.8\" y=\"58\" width=\"198.4\" height=\"30\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"141.4\" y=\"80\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">14 m</text><text x=\"284.0\" y=\"80\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">32 m</text><rect x=\"60\" y=\"114\" width=\"20\" height=\"20\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><text x=\"88\" y=\"131\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">thinking</text><rect x=\"258\" y=\"114\" width=\"20\" height=\"20\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\"/><text x=\"286\" y=\"131\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">braking</text></svg>",
    "alt": "Stopping distances. At 10 metres per second, 7 metres thinking and 8 metres braking. At 20 metres per second, 14 metres thinking and 32 metres braking.",
    "label": "Stopping distances for one car"
   }
  ],
  "mistakes": [
   {
    "wrong": "Alcohol and tiredness increase the braking distance.",
    "right": "They increase the <b>reaction time</b>, so they increase the <b>thinking</b> distance."
   },
   {
    "wrong": "“The mass of the van”, when asked what <b>increases</b> its braking distance.",
    "right": "Say which way it changes: “a <b>larger</b> mass”."
   }
  ]
 },
 {
  "star": "S12",
  "name": "Stretching and Hooke's law",
  "definitions": [
   {
    "id": "hookes-law",
    "term": "Hooke’s law",
    "q": "What is Hooke’s law?",
    "text": "The <mark>extension</mark> of a spring (or another object) is <mark>directly proportional</mark> to the <mark>force</mark> applied to it, up to the <mark>limit of proportionality</mark>.",
    "not": "Leaving out the limit of proportionality"
   },
   {
    "id": "elastic",
    "term": "Elastic behaviour",
    "q": "What is elastic behaviour?",
    "text": "The ability of a material to <mark>return to its original shape</mark> (or length) after the <mark>forces</mark> that changed its shape are <mark>removed</mark>.",
    "eg": "a rubber band goes back to its original length when you let go"
   }
  ],
  "formulas": [
   {
    "eq": "extension = new length − original length",
    "where": ""
   }
  ],
  "notes": [
   {
    "spec": [
     "1.23"
    ],
    "html": "A material that obeys Hooke’s law gives a <b>straight line through the origin</b> on a force–extension graph. Springs and metal wires obey it at first. Past the limit of proportionality, the line curves."
   },
   {
    "spec": [
     "1.23"
    ],
    "html": "A rubber band gives a curve, so it doesn’t obey Hooke’s law."
   },
   {
    "spec": [
     "1.24"
    ],
    "html": "Stretched too far, a spring passes its elastic limit. It doesn’t return to its original length when the load is removed."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 206\" role=\"img\" aria-label=\"Three graphs of force against extension. A spring gives a straight line through the origin, then curves after the limit of proportionality. A metal wire is similar, but the straight part is steeper and it then stretches a lot. A rubber band gives an S-shaped curve.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1stretchp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1stretchn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1stretche\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1stretcha\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M30 140L30 14\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1stretcha)\"/><path d=\"M30 140L142 140\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1stretcha)\"/><text x=\"84\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Extension</text><text transform=\"translate(20 78) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"19\">Force</text><path d=\"M30.0 140.0L90.0 62.0L92.0 58.9L94.0 56.2L96.0 53.9L98.0 51.8L100.0 49.9L102.0 48.3L104.0 46.8L106.0 45.6L108.0 44.4L110.0 43.4L112.0 42.6L114.0 41.8L116.0 41.1L118.0 40.5L120.0 40.0L122.0 39.5L124.0 39.1L126.0 38.7L128.0 38.4L130.0 38.1L132.0 37.9\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"84\" y=\"196\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Spring</text><path d=\"M166 140L166 14\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1stretcha)\"/><path d=\"M166 140L278 140\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1stretcha)\"/><text x=\"220\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Extension</text><text transform=\"translate(156 78) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"19\">Force</text><path d=\"M166.0 140.0L188.0 56.0L192.0 52.7L196.0 50.1L200.0 47.9L204.0 46.1L208.0 44.6L212.0 43.4L216.0 42.4L220.0 41.6L224.0 41.0L228.0 40.4L232.0 40.0L236.0 39.6L240.0 39.3L244.0 39.1L248.0 38.9L252.0 38.7L256.0 38.6L260.0 38.5L264.0 38.4\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"220\" y=\"196\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Metal wire</text><path d=\"M303 140L303 14\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1stretcha)\"/><path d=\"M303 140L415 140\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1stretcha)\"/><text x=\"357\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Extension</text><text transform=\"translate(293 78) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"19\">Force</text><path d=\"M303.0 140.0L304.9 134.4L306.8 129.6L308.7 125.4L310.6 121.7L312.5 118.6L314.4 115.8L316.3 113.4L318.2 111.4L320.1 109.5L322.0 108.0L323.9 106.6L325.8 105.4L327.7 104.3L329.6 103.3L331.5 102.4L333.4 101.6L335.3 100.9L337.2 100.2L339.1 99.5L341.0 98.8L342.9 98.2L344.8 97.5L346.7 96.8L348.6 96.1L350.5 95.3L352.4 94.5L354.3 93.6L356.2 92.7L358.1 91.7L360.0 90.5L361.9 89.3L363.8 88.0L365.7 86.6L367.6 85.1L369.5 83.4L371.4 81.6L373.3 79.6L375.2 77.5L377.1 75.2L379.0 72.7L380.9 70.1L382.8 67.2L384.7 64.2L386.6 60.9L388.5 57.4L390.4 53.6L392.3 49.6L394.2 45.4L396.1 40.9L398.0 36.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"357\" y=\"196\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Rubber band</text><circle cx=\"90\" cy=\"62\" r=\"5\" fill=\"#B84E00\"/><circle cx=\"188\" cy=\"56\" r=\"5\" fill=\"#B84E00\"/></svg>",
    "alt": "Three graphs of force against extension. A spring gives a straight line through the origin, then curves after the limit of proportionality. A metal wire is similar, but the straight part is steeper and it then stretches a lot. A rubber band gives an S-shaped curve.",
    "label": "The dots are the limit of proportionality"
   }
  ],
  "practical": {
   "title": "Practical: how does extension vary with force?",
   "spec": [
    "1.22"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 236\" role=\"img\" aria-label=\"Two springs hang from a clamp beside a ruler. One carries no load. The other carries a load and is longer. The extension is the difference in length.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1hookep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1hooken\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1hookee\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1hookea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M50 16L330 16\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" fill=\"none\" /><path d=\"M112.0 18.0L101.0 22.4L123.0 31.1L101.0 39.9L123.0 48.6L101.0 57.4L123.0 66.1L101.0 74.9L123.0 83.6L112.0 88.0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M112 88L112 100\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><path d=\"M220.0 18.0L209.0 26.4L231.0 43.1L209.0 59.9L231.0 76.6L209.0 93.4L231.0 110.1L209.0 126.9L231.0 143.6L220.0 152.0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M200 164H240V200H200Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M220 152L220 164\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><rect x=\"300\" y=\"26\" width=\"26\" height=\"196\" fill=\"#FFF7DF\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M300 35.8L308 35.8\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 45.6L308 45.6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 55.400000000000006L308 55.400000000000006\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 65.2L308 65.2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 75.0L313 75.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 84.80000000000001L308 84.80000000000001\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 94.60000000000001L308 94.60000000000001\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 104.4L308 104.4\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 114.2L308 114.2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 124.0L313 124.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 133.8L308 133.8\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 143.60000000000002L308 143.60000000000002\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 153.4L308 153.4\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 163.20000000000002L308 163.20000000000002\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 173.0L313 173.0\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 182.8L308 182.8\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 192.60000000000002L308 192.60000000000002\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 202.4L308 202.4\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M300 212.20000000000002L308 212.20000000000002\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><text x=\"338\" y=\"130\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">ruler</text><text x=\"250\" y=\"190\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">load</text><path d=\"M126 88L190 88\" stroke=\"var(--lt-soft)\" stroke-width=\"1.6\" fill=\"none\" stroke-dasharray=\"5 5\"/><path d=\"M130 152L206 152\" stroke=\"var(--lt-soft)\" stroke-width=\"1.6\" fill=\"none\" stroke-dasharray=\"5 5\"/><path d=\"M150 120L150 150\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1hookea)\"/><path d=\"M150 120L150 90\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1hookea)\"/><text x=\"140\" y=\"127\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">extension</text><text x=\"12\" y=\"60\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">no load</text></svg>",
   "alt": "Two springs hang from a clamp beside a ruler. One carries no load. The other carries a load and is longer. The extension is the difference in length.",
   "steps": [
    "Measure the original length of the spring with a ruler.",
    "Hang a known weight on it and measure the new length. Calculate the extension.",
    "Add more weights, one at a time, and measure the length each time.",
    "Read the ruler at eye level, to avoid parallax. Wear goggles.",
    "Plot force against extension. Repeat with a metal wire and a rubber band."
   ],
   "variables": [
    [
     "Independent",
     "the force"
    ],
    [
     "Dependent",
     "the extension"
    ],
    [
     "Control",
     "the spring"
    ]
   ]
  },
  "mistakes": [
   {
    "wrong": "“Extension is proportional to force”, and nothing more.",
    "right": "Add “<b>up to the limit of proportionality</b>”."
   },
   {
    "wrong": "An elastic material “returns to its original shape”, and nothing more.",
    "right": "Add “<b>when the force is removed</b>”."
   },
   {
    "wrong": "Past its elastic limit, the spring breaks.",
    "right": "It is <b>permanently stretched</b>, so it doesn’t return to its original length."
   }
  ]
 },
 {
  "star": "S66",
  "only": "4PH1",
  "name": "Momentum",
  "definitions": [
   {
    "id": "conservation-of-momentum",
    "term": "Conservation of momentum",
    "q": "What is the principle of conservation of momentum?",
    "text": "The <mark>total momentum before</mark> a collision (or an explosion) equals the <mark>total momentum after</mark> it, as long as no external forces act.",
    "not": "“Momentum is conserved”",
    "only": "4PH1"
   }
  ],
  "formulas": [
   {
    "eq": "momentum = mass × velocity",
    "where": "p = m × v"
   }
  ],
  "notes": [
   {
    "spec": [
     "1.25",
     "1.2"
    ],
    "html": "Momentum is measured in kg m/s. Velocity is a vector, so momentum is too. Momentum to the left is negative if right is positive."
   },
   {
    "spec": [
     "1.27"
    ],
    "html": "In a collision, one object gains the momentum that the other loses, so the <b>total stays the same</b>."
   },
   {
    "spec": [
     "1.27"
    ],
    "html": "If two objects at rest push apart, the total momentum before is zero. So afterwards their momentums are equal in size and opposite in direction."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 218\" role=\"img\" aria-label=\"Before: trolley A, 2.0 kilograms, moves right at 3.0 metres per second towards trolley B, 1.0 kilogram, which is not moving. After: they move right together at 2.0 metres per second.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1collisionp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1collisionn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1collisione\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1collisiona\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><text x=\"10\" y=\"22\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Before</text><path d=\"M70 82V48H154V82Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"112.0\" y=\"72\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">2.0 kg</text><circle cx=\"86\" cy=\"85\" r=\"7\" fill=\"var(--lt-ink)\"/><circle cx=\"138\" cy=\"85\" r=\"7\" fill=\"var(--lt-ink)\"/><path d=\"M270 82V48H342V82Z\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"306.0\" y=\"72\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">1.0 kg</text><circle cx=\"286\" cy=\"85\" r=\"7\" fill=\"var(--lt-ink)\"/><circle cx=\"326\" cy=\"85\" r=\"7\" fill=\"var(--lt-ink)\"/><path d=\"M10 92L410 92\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><path d=\"M84 34L142.0 34.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M152 34L139.0 41.0L139.0 27.0Z\" fill=\"#B84E00\"/><text x=\"162\" y=\"41\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">3.0 m/s</text><text x=\"306\" y=\"38\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">not moving</text><text x=\"10\" y=\"132\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">After</text><path d=\"M150 194V160H234V194Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"192.0\" y=\"184\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">2.0 kg</text><circle cx=\"166\" cy=\"197\" r=\"7\" fill=\"var(--lt-ink)\"/><circle cx=\"218\" cy=\"197\" r=\"7\" fill=\"var(--lt-ink)\"/><path d=\"M234 194V160H306V194Z\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"270.0\" y=\"184\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">1.0 kg</text><circle cx=\"250\" cy=\"197\" r=\"7\" fill=\"var(--lt-ink)\"/><circle cx=\"290\" cy=\"197\" r=\"7\" fill=\"var(--lt-ink)\"/><path d=\"M10 204L410 204\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><path d=\"M196 146L234.0 146.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M244 146L231.0 153.0L231.0 139.0Z\" fill=\"#B84E00\"/><text x=\"254\" y=\"153\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">2.0 m/s</text></svg>",
    "alt": "Before: trolley A, 2.0 kilograms, moves right at 3.0 metres per second towards trolley B, 1.0 kilogram, which is not moving. After: they move right together at 2.0 metres per second.",
    "label": "The trolleys join together"
   }
  ],
  "example": {
   "spec": [
    "1.27"
   ],
   "fig": 1,
   "ask": "Calculate the velocity, v, of the trolleys after the collision.",
   "lines": [
    [
     "total before",
     "total after"
    ],
    [
     "(2.0 × 3.0) + (1.0 × 0)",
     "(2.0 + 1.0) × v"
    ],
    [
     "6.0",
     "3.0 × v"
    ],
    [
     "v",
     "6.0 ÷ 3.0"
    ],
    [
     "",
     "<b>2.0 m/s</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "“Momentum is conserved.”",
    "right": "Say what that means: the total momentum <b>before</b> equals the total momentum <b>after</b>."
   },
   {
    "wrong": "Using a positive velocity for a ball that bounces back.",
    "right": "It moves the opposite way, so its velocity and momentum are <b>negative</b>."
   },
   {
    "wrong": "p = m × v with the mass in grams.",
    "right": "Change to <b>kilograms</b> first."
   }
  ]
 },
 {
  "star": "S67",
  "only": "4PH1",
  "name": "Momentum and safety",
  "definitions": [],
  "formulas": [
   {
    "eq": "force = change in momentum ÷ time",
    "where": "F = (mv − mu) ÷ t"
   }
  ],
  "notes": [
   {
    "spec": [
     "1.28"
    ],
    "html": "The same change in momentum over a longer time needs a smaller force."
   },
   {
    "spec": [
     "1.26"
    ],
    "html": "<b>Crumple zones, airbags, seat belts</b> and soft mats all work in the same way:<ol><li>They <b>increase the time</b> taken to stop.</li><li>The change in momentum is the same.</li><li>The <b>rate of change of momentum</b> decreases.</li><li>So the <b>force</b> on the person is smaller.</li></ol>"
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 206\" role=\"img\" aria-label=\"A graph of force against time for two crashes. Without an airbag the force is large and lasts a short time. With an airbag the force is smaller and lasts a longer time.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1impactp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1impactn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1impacte\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1impacta\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M50 170L50 8\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1impacta)\"/><path d=\"M50 170L410 170\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1impacta)\"/><text transform=\"translate(34 92) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">Force</text><text x=\"230\" y=\"198\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Time</text><path d=\"M60.0 169.9L62.0 169.8L64.0 169.7L66.0 169.5L68.0 169.1L70.0 168.5L72.0 167.5L74.0 166.1L76.0 164.0L78.0 161.0L80.0 156.9L82.0 151.5L84.0 144.5L86.0 135.9L88.0 125.7L90.0 113.9L92.0 101.0L94.0 87.4L96.0 73.8L98.0 61.0L100.0 49.9L102.0 41.3L104.0 35.9L106.0 34.0L108.0 35.9L110.0 41.3L112.0 49.9L114.0 61.0L116.0 73.8L118.0 87.4L120.0 101.0L122.0 113.9L124.0 125.7L126.0 135.9L128.0 144.5L130.0 151.5L132.0 156.9L134.0 161.0L136.0 164.0L138.0 166.1L140.0 167.5L142.0 168.5L144.0 169.1L146.0 169.5L148.0 169.7L150.0 169.8L152.0 169.9L154.0 170.0L156.0 170.0L158.0 170.0\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M80.0 169.9L84.0 169.9L88.0 169.8L92.0 169.8L96.0 169.7L100.0 169.6L104.0 169.5L108.0 169.3L112.0 169.2L116.0 168.9L120.0 168.7L124.0 168.3L128.0 167.9L132.0 167.4L136.0 166.9L140.0 166.2L144.0 165.4L148.0 164.6L152.0 163.6L156.0 162.5L160.0 161.2L164.0 159.8L168.0 158.4L172.0 156.8L176.0 155.1L180.0 153.3L184.0 151.4L188.0 149.5L192.0 147.6L196.0 145.6L200.0 143.8L204.0 142.0L208.0 140.3L212.0 138.7L216.0 137.3L220.0 136.2L224.0 135.2L228.0 134.6L232.0 134.1L236.0 134.0L240.0 134.1L244.0 134.6L248.0 135.2L252.0 136.2L256.0 137.3L260.0 138.7L264.0 140.3L268.0 142.0L272.0 143.8L276.0 145.6L280.0 147.6L284.0 149.5L288.0 151.4L292.0 153.3L296.0 155.1L300.0 156.8L304.0 158.4L308.0 159.8L312.0 161.2L316.0 162.5L320.0 163.6L324.0 164.6L328.0 165.4L332.0 166.2L336.0 166.9L340.0 167.4L344.0 167.9L348.0 168.3L352.0 168.7L356.0 168.9L360.0 169.2L364.0 169.3L368.0 169.5L372.0 169.6L376.0 169.7L380.0 169.8L384.0 169.8L388.0 169.9\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"134\" y=\"50\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">without airbag</text><text x=\"262\" y=\"120\" text-anchor=\"start\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">with airbag</text></svg>",
    "alt": "A graph of force against time for two crashes. Without an airbag the force is large and lasts a short time. With an airbag the force is smaller and lasts a longer time.",
    "label": "The same change in momentum"
   }
  ],
  "example": {
   "spec": [
    "1.28"
   ],
   "ask": "A 0.40 kg ball moves at 10 m/s. A goalkeeper stops it in 0.080 s. Calculate the force on the ball.",
   "lines": [
    [
     "F",
     "(mv − mu) ÷ t"
    ],
    [
     "",
     "((0.40 × 0) − (0.40 × 10)) ÷ 0.080"
    ],
    [
     "",
     "−4.0 ÷ 0.080"
    ],
    [
     "",
     "<b>−50 N</b>"
    ]
   ],
   "end": "The minus sign means that the force acts against the motion."
  },
  "mistakes": [
   {
    "wrong": "An airbag decreases the change in momentum.",
    "right": "The change is the same. The airbag decreases the <b>rate of change</b> of momentum."
   },
   {
    "wrong": "A carpet or crumple zone “absorbs the force”.",
    "right": "It <b>increases the time</b> of the impact, so the force is smaller."
   },
   {
    "wrong": "Using the velocity as the momentum.",
    "right": "<b>Multiply by the mass</b> first."
   }
  ]
 },
 {
  "star": "S68",
  "only": "4PH1",
  "name": "Newton's third law",
  "definitions": [
   {
    "id": "newton-3",
    "term": "Newton’s third law",
    "q": "What is Newton’s third law?",
    "text": "When object A exerts a force on object B, object B exerts a force on object A that is <mark>equal in size</mark> and <mark>opposite in direction</mark>. The two forces are the same type.",
    "eg": "a swimmer pushes the water back, and the water pushes the swimmer forward",
    "not": "“Every action has a reaction”",
    "only": "4PH1"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "1.29"
    ],
    "html": "Forces come in pairs. The two forces are the <b>same size</b>, in <b>opposite directions</b>, the <b>same type</b>, and act on <b>different objects</b>."
   },
   {
    "spec": [
     "1.29"
    ],
    "html": "They act on different objects, so they don’t cancel. If A has a smaller mass than B, the same size of force gives A a larger acceleration."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 150\" role=\"img\" aria-label=\"Two trolleys push each other apart. The force on A is 60 newtons to the left. The force on B is 60 newtons to the right.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1pairsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1pairsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1pairse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1pairsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M130 94V60H200V94Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"165.0\" y=\"84\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">A</text><circle cx=\"146\" cy=\"97\" r=\"7\" fill=\"var(--lt-ink)\"/><circle cx=\"184\" cy=\"97\" r=\"7\" fill=\"var(--lt-ink)\"/><path d=\"M220 94V60H290V94Z\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"255.0\" y=\"84\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">B</text><circle cx=\"236\" cy=\"97\" r=\"7\" fill=\"var(--lt-ink)\"/><circle cx=\"274\" cy=\"97\" r=\"7\" fill=\"var(--lt-ink)\"/><path d=\"M10 104L410 104\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><path d=\"M124 70L60.0 70.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M50 70L63.0 63.0L63.0 77.0Z\" fill=\"#0072B2\"/><path d=\"M296 70L360.0 70.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M370 70L357.0 77.0L357.0 63.0Z\" fill=\"#B84E00\"/><text x=\"84\" y=\"54\" text-anchor=\"middle\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">60 N</text><text x=\"336\" y=\"54\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">60 N</text><text x=\"84\" y=\"132\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">push of B on A</text><text x=\"330\" y=\"132\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">push of A on B</text></svg>",
    "alt": "Two trolleys push each other apart. The force on A is 60 newtons to the left. The force on B is 60 newtons to the right.",
    "label": "Two trolleys push each other apart"
   }
  ],
  "mistakes": [
   {
    "wrong": "“The forces are equal and opposite”, and nothing more.",
    "right": "Say what is equal and what is opposite: <b>equal in size, opposite in direction</b>."
   },
   {
    "wrong": "The weight of a book and the push of the table on it are a third law pair.",
    "right": "They are balanced forces on the <b>same object</b>. A third law pair acts on <b>two different</b> objects."
   }
  ]
 },
 {
  "star": "S69",
  "only": "4PH1",
  "name": "Moments",
  "definitions": [
   {
    "id": "moment",
    "term": "Moment",
    "q": "What is the moment of a force?",
    "text": "The <mark>turning effect</mark> of a force about a pivot. It is the <mark>force</mark> multiplied by the <mark>perpendicular distance</mark> from the pivot.",
    "only": "4PH1"
   },
   {
    "id": "principle-of-moments",
    "term": "Principle of moments",
    "q": "What is the principle of moments?",
    "text": "When an object is <mark>balanced</mark>, the <mark>sum of the clockwise moments</mark> about a pivot equals the <mark>sum of the anticlockwise moments</mark> about the same pivot.",
    "not": "Leaving out “balanced”",
    "only": "4PH1"
   },
   {
    "id": "centre-of-gravity",
    "term": "Centre of gravity",
    "q": "What is the centre of gravity?",
    "text": "The single <mark>point</mark> that the whole <mark>weight</mark> of an object seems to <mark>act through</mark>.",
    "only": "4PH1"
   }
  ],
  "formulas": [
   {
    "eq": "moment = force × perpendicular distance",
    "where": "from the pivot"
   }
  ],
  "notes": [
   {
    "spec": [
     "1.30",
     "1.2"
    ],
    "html": "A moment is measured in newton metres, N m. A force further from the pivot has a larger turning effect, which is why a long spanner makes a nut easier to turn."
   },
   {
    "spec": [
     "1.31"
    ],
    "html": "Draw the weight as one arrow, straight down from the <b>centre of gravity</b>."
   },
   {
    "spec": [
     "1.33"
    ],
    "html": "<b>A heavy block on a light beam:</b> two supports push up, and their forces add up to the weight of the block. As the block moves towards one support, the force from that support increases and the other decreases by the same amount."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 214\" role=\"img\" aria-label=\"A beam balanced on a pivot. A 300 newton force acts down 1.5 metres to the left of the pivot. A 500 newton force acts down at a distance d to the right.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1seesawp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1seesawn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1seesawe\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1seesawa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M210 104L190 142H230Z\" fill=\"var(--lt-mist)\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M30 92H390V104H30Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M60 42L60.0 78.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M60 88L53.0 75.0L67.0 75.0Z\" fill=\"#0072B2\"/><path d=\"M300 11L300.0 78.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M300 88L293.0 75.0L307.0 75.0Z\" fill=\"#B84E00\"/><text x=\"72\" y=\"56\" text-anchor=\"start\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">300 N</text><text x=\"312\" y=\"46\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">500 N</text><path d=\"M60 108L60 172\" stroke=\"var(--lt-soft)\" stroke-width=\"1.6\" fill=\"none\" stroke-dasharray=\"5 5\"/><path d=\"M210 146L210 172\" stroke=\"var(--lt-soft)\" stroke-width=\"1.6\" fill=\"none\" stroke-dasharray=\"5 5\"/><path d=\"M300 108L300 172\" stroke=\"var(--lt-soft)\" stroke-width=\"1.6\" fill=\"none\" stroke-dasharray=\"5 5\"/><path d=\"M135 162L62 162\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1seesawa)\"/><path d=\"M135 162L208 162\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1seesawa)\"/><path d=\"M255 162L212 162\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1seesawa)\"/><path d=\"M255 162L298 162\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n1seesawa)\"/><text x=\"135\" y=\"190\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">1.5 m</text><text x=\"255\" y=\"190\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">d</text><text x=\"262\" y=\"136\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">pivot</text></svg>",
    "alt": "A beam balanced on a pivot. A 300 newton force acts down 1.5 metres to the left of the pivot. A 500 newton force acts down at a distance d to the right.",
    "label": "A balanced beam"
   },
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 238\" role=\"img\" aria-label=\"A light beam supported at both ends with an 80 newton block on it. With the block in the middle each support pushes up with 40 newtons. With the block nearer the right, the supports push up with 20 and 60 newtons.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n1beamp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n1beamn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n1beame\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n1beama\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M50 40H370V50H50Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M193 10H227V40H193Z\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M60 94L60.0 64.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M60 54L67.0 67.0L53.0 67.0Z\" fill=\"#0072B2\"/><path d=\"M360 94L360.0 64.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M360 54L367.0 67.0L353.0 67.0Z\" fill=\"#0072B2\"/><text x=\"74\" y=\"84\" text-anchor=\"start\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">40 N</text><text x=\"346\" y=\"84\" text-anchor=\"end\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">40 N</text><text x=\"258\" y=\"30\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">80 N</text><path d=\"M50 150H370V160H50Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M268 120H302V150H268Z\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M60 184L60.0 174.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M60 164L67.0 177.0L53.0 177.0Z\" fill=\"#0072B2\"/><path d=\"M360 224L360.0 174.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M360 164L367.0 177.0L353.0 177.0Z\" fill=\"#0072B2\"/><text x=\"74\" y=\"194\" text-anchor=\"start\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">20 N</text><text x=\"346\" y=\"194\" text-anchor=\"end\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">60 N</text><text x=\"333\" y=\"140\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">80 N</text></svg>",
    "alt": "A light beam supported at both ends with an 80 newton block on it. With the block in the middle each support pushes up with 40 newtons. With the block nearer the right, the supports push up with 20 and 60 newtons.",
    "label": "The nearer support has the larger force"
   }
  ],
  "example": {
   "spec": [
    "1.32"
   ],
   "fig": 1,
   "ask": "The beam is balanced, so the clockwise and anticlockwise moments are equal. Calculate the distance d.",
   "lines": [
    [
     "clockwise",
     "anticlockwise"
    ],
    [
     "500 × d",
     "300 × 1.5"
    ],
    [
     "500 × d",
     "450"
    ],
    [
     "d",
     "450 ÷ 500"
    ],
    [
     "",
     "<b>0.90 m</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "“Clockwise moments equal anticlockwise moments”, and nothing more.",
    "right": "Add when it is true: when the object is <b>balanced</b>, or in equilibrium."
   },
   {
    "wrong": "Measuring the distance between the two forces.",
    "right": "Measure each distance <b>from the pivot</b>."
   },
   {
    "wrong": "The unit of a moment is N/m.",
    "right": "It is <b>N m</b>, because force is multiplied by distance."
   }
  ]
 }
]};
