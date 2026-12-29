/* Electricity notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.
   Definitions agree with the mark points in data/definitions.json where it has the term; <mark> shows the key words. Mistakes come from released papers only. Built by tools/student/notes/electricity.py: change the words there. */
(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{})[2]={name:"Electricity",sections:[
 {
  "star": "S13",
  "name": "Charge, current, a.c. and d.c.",
  "definitions": [
   {
    "id": "electric-current",
    "term": "Electric current",
    "q": "What is electric current?",
    "text": "The <mark>rate of flow</mark> of charge: how much charge passes a point each second.",
    "not": "Leaving out “rate”"
   },
   {
    "id": "dc",
    "term": "Direct current (d.c.)",
    "q": "What is direct current?",
    "text": "A current that passes in <mark>one direction</mark> only.",
    "eg": "the current from a cell or a battery",
    "not": "“A constant current”"
   },
   {
    "id": "ac",
    "term": "Alternating current (a.c.)",
    "q": "What is alternating current?",
    "text": "A current that keeps <mark>changing direction</mark>.",
    "eg": "the current from the mains supply"
   }
  ],
  "formulas": [
   {
    "eq": "charge = current × time",
    "where": "Q = I × t"
   }
  ],
  "notes": [
   {
    "spec": [
     "2.1"
    ],
    "html": "<table class=\"tn-t\"><tr><th></th><th>Unit</th><th></th><th>Unit</th></tr><tr><th>Charge</th><td>coulomb, C</td><td>Energy</td><td>joule, J</td></tr><tr><th>Current</th><td>ampere, A</td><td>Power</td><td>watt, W</td></tr><tr><th>Voltage</th><td>volt, V</td><td>Time</td><td>second, s</td></tr><tr><th>Resistance</th><td>ohm, Ω</td><td></td><td></td></tr></table>"
   },
   {
    "spec": [
     "2.14",
     "2.15"
    ],
    "html": "A current of 1 A means that 1 C of charge passes a point every second. So the charge that passes is the current multiplied by the time."
   },
   {
    "spec": [
     "2.16"
    ],
    "html": "In a metal, some electrons are free to move. Electrons are negative, so the negative side of the battery repels them and the positive side attracts them. The current is this flow of electrons, from negative to positive. The arrows on a circuit diagram show conventional current, which goes the other way, from positive to negative."
   },
   {
    "spec": [
     "2.6"
    ],
    "html": "A cell or battery supplies direct current. The mains supplies alternating current."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 198\" role=\"img\" aria-label=\"Two graphs of current against time. The direct current is a flat line above zero. The alternating current is a wave that goes above and below zero.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2tracesp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2tracesn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2tracese\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2tracesa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><text transform=\"translate(22 112) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">Current</text><text x=\"112\" y=\"20\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Direct (d.c.)</text><path d=\"M36 190L36 34\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2tracesa)\"/><path d=\"M36 114L196 114\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2tracesa)\"/><text x=\"192\" y=\"140\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Time</text><path d=\"M36.0 68.0L168.0 68.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"326\" y=\"20\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Alternating (a.c.)</text><path d=\"M250 190L250 34\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2tracesa)\"/><path d=\"M250 114L410 114\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2tracesa)\"/><text x=\"406\" y=\"140\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Time</text><path d=\"M250.0 114.0L251.0 110.4L252.0 106.9L253.0 103.4L254.0 99.9L255.0 96.5L256.0 93.2L257.0 90.0L258.0 87.0L259.0 84.0L260.0 81.3L261.0 78.6L262.0 76.2L263.0 74.0L264.0 71.9L265.0 70.1L266.0 68.5L267.0 67.2L268.0 66.0L269.0 65.1L270.0 64.5L271.0 64.1L272.0 64.0L273.0 64.1L274.0 64.5L275.0 65.1L276.0 66.0L277.0 67.2L278.0 68.5L279.0 70.1L280.0 71.9L281.0 74.0L282.0 76.2L283.0 78.6L284.0 81.3L285.0 84.0L286.0 87.0L287.0 90.0L288.0 93.2L289.0 96.5L290.0 99.9L291.0 103.4L292.0 106.9L293.0 110.4L294.0 114.0L295.0 117.6L296.0 121.1L297.0 124.6L298.0 128.1L299.0 131.5L300.0 134.8L301.0 138.0L302.0 141.0L303.0 144.0L304.0 146.7L305.0 149.4L306.0 151.8L307.0 154.0L308.0 156.1L309.0 157.9L310.0 159.5L311.0 160.8L312.0 162.0L313.0 162.9L314.0 163.5L315.0 163.9L316.0 164.0L317.0 163.9L318.0 163.5L319.0 162.9L320.0 162.0L321.0 160.8L322.0 159.5L323.0 157.9L324.0 156.1L325.0 154.0L326.0 151.8L327.0 149.4L328.0 146.7L329.0 144.0L330.0 141.0L331.0 138.0L332.0 134.8L333.0 131.5L334.0 128.1L335.0 124.6L336.0 121.1L337.0 117.6L338.0 114.0L339.0 110.4L340.0 106.9L341.0 103.4L342.0 99.9L343.0 96.5L344.0 93.2L345.0 90.0L346.0 87.0L347.0 84.0L348.0 81.3L349.0 78.6L350.0 76.2L351.0 74.0L352.0 71.9L353.0 70.1L354.0 68.5L355.0 67.2L356.0 66.0L357.0 65.1L358.0 64.5L359.0 64.1L360.0 64.0L361.0 64.1L362.0 64.5L363.0 65.1L364.0 66.0L365.0 67.2L366.0 68.5L367.0 70.1L368.0 71.9L369.0 74.0L370.0 76.2L371.0 78.6L372.0 81.3L373.0 84.0L374.0 87.0L375.0 90.0L376.0 93.2L377.0 96.5L378.0 99.9L379.0 103.4L380.0 106.9L381.0 110.4L382.0 114.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></svg>",
    "alt": "Two graphs of current against time. The direct current is a flat line above zero. The alternating current is a wave that goes above and below zero.",
    "label": "Direct and alternating current"
   }
  ],
  "example": {
   "spec": [
    "2.15"
   ],
   "ask": "A battery supplies a current of 1.5 A. How many minutes does it take to transfer 1800 C?",
   "lines": [
    [
     "Q",
     "I × t"
    ],
    [
     "1800",
     "1.5 × t"
    ],
    [
     "t",
     "1800 ÷ 1.5"
    ],
    [
     "",
     "1200 s"
    ],
    [
     "",
     "<b>20 minutes</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "The unit of current is I.",
    "right": "<b>I</b> is the symbol for current. Its unit is the ampere, <b>A</b>."
   },
   {
    "wrong": "Putting milliseconds or minutes straight into Q = I × t.",
    "right": "Change the time to <b>seconds</b> first: 1 ms = 0.001 s."
   },
   {
    "wrong": "Direct current has one constant value.",
    "right": "Direct current passes in <b>one direction</b>. Its size can change."
   }
  ]
 },
 {
  "star": "S14",
  "name": "Voltage and energy",
  "definitions": [
   {
    "id": "voltage",
    "term": "Voltage",
    "q": "What is voltage?",
    "text": "The energy transferred <mark>per unit charge</mark> that passes between two points in a circuit. One volt is one joule per coulomb.",
    "not": "“Current × resistance”, or only “joules per coulomb”"
   }
  ],
  "formulas": [
   {
    "eq": "energy transferred = charge × voltage",
    "where": "E = Q × V"
   }
  ],
  "notes": [
   {
    "spec": [
     "2.20"
    ],
    "html": "Charge transfers energy as it passes through a component. The voltage says how much energy each coulomb transfers."
   },
   {
    "spec": [
     "2.20"
    ],
    "html": "One volt is one joule per coulomb. With 6 V across a lamp, each coulomb that passes transfers 6 J to the lamp."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 188\" role=\"img\" aria-label=\"Circuit symbols: Cell, Battery, a.c. supply, Switch, Fuse, Lamp, Ammeter, Voltmeter.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2symbolsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2symbolsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2symbolse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2symbolsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M13 34L49 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(53 34)\"><path d=\"M-4 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M4 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M57 34L93 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"53\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Cell</text><path d=\"M118 34L138 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(158 34)\"><path d=\"M-20 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-11 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-8 0H8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"3 5\"/><path d=\"M11 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M20 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M178 34L198 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"158\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Battery</text><path d=\"M223 34L233 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(263 34)\"><path d=\"M-18.5 0A5.5 5.5 0 1 1 -29.5 0A5.5 5.5 0 1 1 -18.5 0M29.5 0A5.5 5.5 0 1 1 18.5 0A5.5 5.5 0 1 1 29.5 0M-11 0Q-5.5 -12 0 0T11 0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M293 34L303 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"263\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">a.c. supply</text><path d=\"M328 34L348 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(368 34)\"><path d=\"M-20 0L16 -15\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"-20\" cy=\"0\" r=\"3\" fill=\"var(--lt-ink)\"/><circle cx=\"20\" cy=\"0\" r=\"3\" fill=\"var(--lt-ink)\"/></g><path d=\"M388 34L408 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"368\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Switch</text><path d=\"M13 122L26 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(53 122)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-27 0H27\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M80 122L93 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"53\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Fuse</text><path d=\"M118 122L141 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(158 122)\"><path d=\"M17 0A17 17 0 1 1 -17 0A17 17 0 1 1 17 0M-12 -12L12 12M12 -12L-12 12\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M175 122L198 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"158\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Lamp</text><path d=\"M223 122L245 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M281 122A18 18 0 1 1 245 122A18 18 0 1 1 281 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"263\" y=\"129\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">A</text><path d=\"M281 122L303 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"263\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Ammeter</text><path d=\"M328 122L350 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M386 122A18 18 0 1 1 350 122A18 18 0 1 1 386 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"368\" y=\"129\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">V</text><path d=\"M386 122L408 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"368\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Voltmeter</text></svg>",
    "alt": "Circuit symbols: Cell, Battery, a.c. supply, Switch, Fuse, Lamp, Ammeter, Voltmeter.",
    "label": "Circuit symbols"
   },
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 188\" role=\"img\" aria-label=\"Circuit symbols: Resistor, Variable resistor, LDR, Thermistor, Diode, LED.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2symbols2p\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2symbols2n\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2symbols2e\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2symbols2a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M30 34L43 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(70 34)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M97 34L110 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"70\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Resistor</text><path d=\"M170 34L183 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(210 34)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-24 22L24 -22\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2symbols2a)\"/></g><path d=\"M237 34L250 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"210\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Variable resistor</text><path d=\"M310 34L323 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(350 34)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-24 -34L-10 -14\" stroke=\"var(--lt-ink)\" stroke-width=\"1.7\" fill=\"none\" marker-end=\"url(#n2symbols2a)\"/><path d=\"M-8 -34L6 -14\" stroke=\"var(--lt-ink)\" stroke-width=\"1.7\" fill=\"none\" marker-end=\"url(#n2symbols2a)\"/></g><path d=\"M377 34L390 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"350\" y=\"78\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">LDR</text><path d=\"M30 122L43 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(70 122)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-26 20H-13L22 -22\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M97 122L110 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"70\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Thermistor</text><path d=\"M170 122L197 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(210 122)\"><path d=\"M-13 0H13M-11 -13V13L11 0ZM11 -13V13\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M223 122L250 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"210\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Diode</text><path d=\"M310 122L337 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(350 122)\"><path d=\"M-13 0H13M-11 -13V13L11 0ZM11 -13V13\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M3 -15L14 -30\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#n2symbols2a)\"/><path d=\"M14 -13L25 -28\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" marker-end=\"url(#n2symbols2a)\"/></g><path d=\"M363 122L390 122\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"350\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">LED</text></svg>",
    "alt": "Circuit symbols: Resistor, Variable resistor, LDR, Thermistor, Diode, LED.",
    "label": "Resistors and diodes"
   }
  ],
  "example": {
   "spec": [
    "2.21"
   ],
   "ask": "A charge of 0.0050 C passes through a voltage of 1.7 kV. Calculate the energy transferred.",
   "lines": [
    [
     "V",
     "1.7 × 1000"
    ],
    [
     "",
     "1700 V"
    ],
    [
     "E",
     "Q × V"
    ],
    [
     "",
     "0.0050 × 1700"
    ],
    [
     "",
     "<b>8.5 J</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Voltage is current multiplied by resistance.",
    "right": "That is how to calculate it. Voltage means the <b>energy transferred per unit charge</b>."
   },
   {
    "wrong": "Putting 1.7 into the equation for 1.7 kV.",
    "right": "Change kilovolts to volts first: 1.7 kV = <b>1700 V</b>."
   },
   {
    "wrong": "E = C × V",
    "right": "The symbol for charge is <b>Q</b>. C is its unit, the coulomb."
   }
  ]
 },
 {
  "star": "S15",
  "name": "Resistance and V = IR",
  "definitions": [
   {
    "id": "resistance",
    "term": "Resistance",
    "q": "What is resistance?",
    "text": "A measure of how <mark>difficult</mark> it is for current to pass through a component. It is the voltage across the component divided by the current in it."
   }
  ],
  "formulas": [
   {
    "eq": "voltage = current × resistance",
    "where": "V = I × R"
   }
  ],
  "notes": [
   {
    "spec": [
     "2.10"
    ],
    "html": "In a wire, electrons collide with the metal ions, which makes it harder for the charge to flow. So for the same voltage, a larger resistance gives a smaller current."
   },
   {
    "spec": [
     "2.10"
    ],
    "html": "A longer wire has more ions for the electrons to collide with, so it has a larger resistance."
   },
   {
    "spec": [
     "2.13"
    ],
    "html": "An ammeter goes in series, so the same current passes through it. A voltmeter goes in parallel, across the component."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 226\" role=\"img\" aria-label=\"A battery, an ammeter reading 20 mA and a resistor in one loop. A voltmeter reading 6.0 V is connected across the resistor.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2metersp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2metersn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2meterse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2metersa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M80 30L190 30\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(210 30)\"><path d=\"M-20 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-11 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-8 0H8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"3 5\"/><path d=\"M11 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M20 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M230 30L326 30\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M326 30L326 62\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M344 80A18 18 0 1 1 308 80A18 18 0 1 1 344 80\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"326\" y=\"87\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">A</text><path d=\"M326 98L326 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M80 30L80 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M80 130L183 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(210 130)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M237 130L326 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M150 130L150 190\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M270 190L270 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M150 190L192 190\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M228 190A18 18 0 1 1 192 190A18 18 0 1 1 228 190\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"210\" y=\"197\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">V</text><path d=\"M228 190L270 190\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"150\" cy=\"130\" r=\"4.5\" fill=\"var(--lt-ink)\"/><circle cx=\"270\" cy=\"130\" r=\"4.5\" fill=\"var(--lt-ink)\"/><text x=\"352\" y=\"87\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">20 mA</text><text x=\"238\" y=\"218\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">6.0 V</text><text x=\"210\" y=\"110\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">R</text></svg>",
    "alt": "A battery, an ammeter reading 20 mA and a resistor in one loop. A voltmeter reading 6.0 V is connected across the resistor.",
    "label": "Where the meters go"
   }
  ],
  "example": {
   "spec": [
    "2.13"
   ],
   "fig": 1,
   "ask": "The meters read 20 mA and 6.0 V. Calculate the resistance.",
   "lines": [
    [
     "I",
     "20 ÷ 1000"
    ],
    [
     "",
     "0.020 A"
    ],
    [
     "V",
     "I × R"
    ],
    [
     "6.0",
     "0.020 × R"
    ],
    [
     "R",
     "6.0 ÷ 0.020"
    ],
    [
     "",
     "<b>300 Ω</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Putting 20 into the equation for 20 mA.",
    "right": "Change milliamps to amps first: 20 mA = <b>0.020 A</b>."
   },
   {
    "wrong": "Using the battery’s voltage to find the resistance of one component in a series circuit.",
    "right": "Use the voltage <b>across that component</b>."
   }
  ]
 },
 {
  "star": "S16",
  "name": "I-V graphs",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "2.9"
    ],
    "html": "<b>Wire or resistor</b> at a constant temperature: the resistance stays the same, so the graph is a straight line through the origin. The current is directly proportional to the voltage. This is <b>Ohm’s law</b>."
   },
   {
    "spec": [
     "2.9"
    ],
    "html": "<b>Filament lamp:</b> as the current increases, the temperature of the filament increases. The metal ions vibrate more, so electrons collide with them more often and the resistance increases. The current still increases with voltage, but by less each time, so the graph curves."
   },
   {
    "spec": [
     "2.9"
    ],
    "html": "<b>Diode:</b> the resistance is very high in the reverse direction, so almost no current passes. In the forward direction the current increases steeply once the voltage is large enough."
   }
  ],
  "diagrams": [
   {
    "after": 0,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 214\" role=\"img\" aria-label=\"Three graphs of current against voltage. A resistor gives a straight line through the origin. A filament lamp gives a curve whose gradient decreases. A diode has no current until the voltage is forwards, then the current increases steeply.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2ivp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2ivn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2ive\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2iva\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M70 178L70 38\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" /><path d=\"M12 108L128 108\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" /><path d=\"M18.0 164.1L19.3 162.7L20.6 161.3L21.9 159.9L23.2 158.5L24.5 157.1L25.8 155.7L27.1 154.3L28.4 152.9L29.7 151.5L31.0 150.1L32.3 148.7L33.6 147.3L34.9 145.9L36.2 144.5L37.5 143.1L38.8 141.7L40.1 140.3L41.4 138.9L42.7 137.5L44.0 136.1L45.3 134.6L46.6 133.2L47.9 131.8L49.2 130.4L50.5 129.0L51.8 127.6L53.1 126.2L54.4 124.8L55.7 123.4L57.0 122.0L58.3 120.6L59.6 119.2L60.9 117.8L62.2 116.4L63.5 115.0L64.8 113.6L66.1 112.2L67.4 110.8L68.7 109.4L70.0 108.0L71.3 106.6L72.6 105.2L73.9 103.8L75.2 102.4L76.5 101.0L77.8 99.6L79.1 98.2L80.4 96.8L81.7 95.4L83.0 94.0L84.3 92.6L85.6 91.2L86.9 89.8L88.2 88.4L89.5 87.0L90.8 85.6L92.1 84.2L93.4 82.8L94.7 81.4L96.0 80.0L97.3 78.5L98.6 77.1L99.9 75.7L101.2 74.3L102.5 72.9L103.8 71.5L105.1 70.1L106.4 68.7L107.7 67.3L109.0 65.9L110.3 64.5L111.6 63.1L112.9 61.7L114.2 60.3L115.5 58.9L116.8 57.5L118.1 56.1L119.4 54.7L120.7 53.3L122.0 51.9\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"70\" y=\"206\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Resistor</text><path d=\"M210 178L210 38\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" /><path d=\"M152 108L268 108\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" /><path d=\"M158.0 166.3L159.3 165.6L160.6 164.9L161.9 164.2L163.2 163.5L164.5 162.7L165.8 161.9L167.1 161.1L168.4 160.2L169.7 159.4L171.0 158.5L172.3 157.6L173.6 156.6L174.9 155.7L176.2 154.6L177.5 153.6L178.8 152.5L180.1 151.4L181.4 150.2L182.7 149.1L184.0 147.8L185.3 146.5L186.6 145.2L187.9 143.8L189.2 142.4L190.5 140.9L191.8 139.3L193.1 137.7L194.4 136.0L195.7 134.2L197.0 132.3L198.3 130.4L199.6 128.4L200.9 126.3L202.2 124.0L203.5 121.7L204.8 119.2L206.1 116.7L207.4 113.9L208.7 111.0L210.0 108.0L211.3 105.0L212.6 102.1L213.9 99.3L215.2 96.8L216.5 94.3L217.8 92.0L219.1 89.7L220.4 87.6L221.7 85.6L223.0 83.7L224.3 81.8L225.6 80.0L226.9 78.3L228.2 76.7L229.5 75.1L230.8 73.6L232.1 72.2L233.4 70.8L234.7 69.5L236.0 68.2L237.3 66.9L238.6 65.8L239.9 64.6L241.2 63.5L242.5 62.4L243.8 61.4L245.1 60.3L246.4 59.4L247.7 58.4L249.0 57.5L250.3 56.6L251.6 55.7L252.9 54.9L254.2 54.1L255.5 53.3L256.8 52.5L258.1 51.8L259.4 51.1L260.7 50.4L262.0 49.7\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"210\" y=\"206\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Filament lamp</text><path d=\"M346 178L346 38\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" /><path d=\"M288 108L404 108\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\" fill=\"none\" /><path d=\"M294.0 108.0L295.3 108.0L296.6 108.0L297.9 108.0L299.2 108.0L300.5 108.0L301.8 108.0L303.1 108.0L304.4 108.0L305.7 108.0L307.0 108.0L308.3 108.0L309.6 108.0L310.9 108.0L312.2 108.0L313.5 108.0L314.8 108.0L316.1 108.0L317.4 108.0L318.7 108.0L320.0 108.0L321.3 108.0L322.6 108.0L323.9 108.0L325.2 108.0L326.5 108.0L327.8 108.0L329.1 108.0L330.4 108.0L331.7 108.0L333.0 108.0L334.3 108.0L335.6 108.0L336.9 108.0L338.2 108.0L339.5 108.0L340.8 108.0L342.1 108.0L343.4 108.0L344.7 108.0L346.0 108.0L347.3 108.0L348.6 108.0L349.9 108.0L351.2 108.0L352.5 108.0L353.8 108.0L355.1 108.0L356.4 108.0L357.7 108.0L359.0 108.0L360.3 108.0L361.6 108.0L362.9 108.0L364.2 108.0L365.5 108.0L366.8 108.0L368.1 108.0L369.4 108.0L370.7 107.9L372.0 107.7L373.3 107.2L374.6 106.5L375.9 105.6L377.2 104.4L378.5 103.0L379.8 101.2L381.1 99.2L382.4 96.9L383.7 94.4L385.0 91.5L386.3 88.3L387.6 84.8L388.9 81.0L390.2 76.9L391.5 72.4L392.8 67.7L394.1 62.6L395.4 57.2L396.7 51.4L398.0 45.3\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"346\" y=\"206\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">Diode</text><text x=\"70\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Current</text><text x=\"107\" y=\"132\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Voltage</text><text x=\"210\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Current</text><text x=\"247\" y=\"132\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Voltage</text><text x=\"346\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Current</text><text x=\"383\" y=\"132\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"19\">Voltage</text></svg>",
    "alt": "Three graphs of current against voltage. A resistor gives a straight line through the origin. A filament lamp gives a curve whose gradient decreases. A diode has no current until the voltage is forwards, then the current increases steeply.",
    "label": "How current varies with voltage"
   }
  ],
  "practical": {
   "title": "Practical: how does current vary with voltage?",
   "spec": [
    "2.9"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 226\" role=\"img\" aria-label=\"A battery, a switch, a variable resistor, an ammeter and the component in one loop. A voltmeter is connected across the component.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2ivcircuitp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2ivcircuitn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2ivcircuite\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2ivcircuita\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M70 34L120 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(140 34)\"><path d=\"M-20 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-11 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-8 0H8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"3 5\"/><path d=\"M11 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M20 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M160 34L190 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(210 34)\"><path d=\"M-20 0L16 -15\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"-20\" cy=\"0\" r=\"3\" fill=\"var(--lt-ink)\"/><circle cx=\"20\" cy=\"0\" r=\"3\" fill=\"var(--lt-ink)\"/></g><path d=\"M230 34L258 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(285 34)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-24 22L24 -22\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2ivcircuita)\"/></g><path d=\"M312 34L350 34\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M350 34L350 66\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M368 84A18 18 0 1 1 332 84A18 18 0 1 1 368 84\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"350\" y=\"91\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">A</text><path d=\"M350 102L350 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M70 34L70 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M70 130L183 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(210 130)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M237 130L350 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M150 130L150 192\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M270 192L270 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M150 192L192 192\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M228 192A18 18 0 1 1 192 192A18 18 0 1 1 228 192\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"210\" y=\"199\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">V</text><path d=\"M228 192L270 192\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"150\" cy=\"130\" r=\"4.5\" fill=\"var(--lt-ink)\"/><circle cx=\"270\" cy=\"130\" r=\"4.5\" fill=\"var(--lt-ink)\"/><text x=\"210\" y=\"112\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Component</text></svg>",
   "alt": "A battery, a switch, a variable resistor, an ammeter and the component in one loop. A voltmeter is connected across the component.",
   "steps": [
    "Connect the circuit. Record the current and the voltage.",
    "Adjust the variable resistor and take at least six pairs of readings.",
    "Open the switch between readings, so that a wire or resistor stays at the same temperature.",
    "Reverse the battery and repeat, for negative values.",
    "Repeat each reading, find the mean, and plot current against voltage."
   ],
   "variables": [
    [
     "Independent",
     "the voltage"
    ],
    [
     "Dependent",
     "the current"
    ],
    [
     "Control",
     "the component and the room temperature"
    ]
   ]
  },
  "mistakes": [
   {
    "wrong": "The variable resistor is there to change the resistance.",
    "right": "Say what that does: it <b>varies the current and the voltage</b> of the component."
   },
   {
    "wrong": "Connecting the voltmeter in series.",
    "right": "A voltmeter goes <b>in parallel</b>, across the component."
   },
   {
    "wrong": "The lamp’s current decreases at higher voltages.",
    "right": "The current <b>still increases</b>, but by less for each extra volt."
   }
  ]
 },
 {
  "star": "S17",
  "name": "LDRs and thermistors",
  "definitions": [
   {
    "id": "ldr",
    "term": "Light-dependent resistor (LDR)",
    "q": "What happens to the resistance of an LDR when the light intensity increases?",
    "text": "An LDR is a resistor whose resistance <mark>decreases</mark> when the light intensity increases (brighter light)."
   },
   {
    "id": "thermistor",
    "term": "Thermistor",
    "q": "What happens to the resistance of a thermistor when its temperature increases?",
    "text": "A thermistor is a resistor whose resistance <mark>decreases</mark> when its temperature increases."
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "2.11"
    ],
    "html": "Light or heat frees more electrons inside the component. More charge can flow, so the resistance decreases. Both graphs are curves, so the relationship is <b>non-linear</b>."
   },
   {
    "spec": [
     "2.11"
    ],
    "html": "<b>A thermistor in series with a fixed resistor.</b> The temperature of the room decreases, so:<ol><li>the resistance of the thermistor increases</li><li>the total resistance increases, so the current decreases</li><li>the voltage across the fixed resistor decreases, because V = I × R and R is fixed</li><li>the voltage across the thermistor increases, because the two add up to the battery’s voltage.</li></ol>"
   }
  ],
  "diagrams": [
   {
    "after": 0,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 194\" role=\"img\" aria-label=\"Two graphs. The resistance of an LDR decreases along a curve as the light intensity increases. The resistance of a thermistor decreases along a curve as the temperature increases.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2sensorsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2sensorsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2sensorse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2sensorsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M34 160L34 32\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2sensorsa)\"/><path d=\"M34 160L186 160\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2sensorsa)\"/><text x=\"107.0\" y=\"184\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Light intensity</text><text transform=\"translate(24 99.0) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">Resistance</text><path d=\"M40.0 46.0L41.0 48.4L42.0 50.7L43.0 52.9L44.0 55.1L45.0 57.2L46.0 59.3L47.0 61.4L48.0 63.3L49.0 65.3L50.0 67.2L51.0 69.0L52.0 70.9L53.0 72.6L54.0 74.3L55.0 76.0L56.0 77.7L57.0 79.3L58.0 80.9L59.0 82.4L60.0 83.9L61.0 85.3L62.0 86.8L63.0 88.2L64.0 89.5L65.0 90.9L66.0 92.2L67.0 93.4L68.0 94.7L69.0 95.9L70.0 97.0L71.0 98.2L72.0 99.3L73.0 100.4L74.0 101.5L75.0 102.5L76.0 103.6L77.0 104.6L78.0 105.5L79.0 106.5L80.0 107.4L81.0 108.3L82.0 109.2L83.0 110.1L84.0 110.9L85.0 111.7L86.0 112.6L87.0 113.3L88.0 114.1L89.0 114.9L90.0 115.6L91.0 116.3L92.0 117.0L93.0 117.7L94.0 118.4L95.0 119.0L96.0 119.6L97.0 120.3L98.0 120.9L99.0 121.5L100.0 122.0L101.0 122.6L102.0 123.1L103.0 123.7L104.0 124.2L105.0 124.7L106.0 125.2L107.0 125.7L108.0 126.2L109.0 126.7L110.0 127.1L111.0 127.6L112.0 128.0L113.0 128.4L114.0 128.8L115.0 129.2L116.0 129.6L117.0 130.0L118.0 130.4L119.0 130.8L120.0 131.1L121.0 131.5L122.0 131.8L123.0 132.1L124.0 132.5L125.0 132.8L126.0 133.1L127.0 133.4L128.0 133.7L129.0 134.0L130.0 134.3L131.0 134.5L132.0 134.8L133.0 135.1L134.0 135.3L135.0 135.6L136.0 135.8L137.0 136.1L138.0 136.3L139.0 136.5L140.0 136.8L141.0 137.0L142.0 137.2L143.0 137.4L144.0 137.6L145.0 137.8L146.0 138.0L147.0 138.2L148.0 138.4L149.0 138.5L150.0 138.7L151.0 138.9L152.0 139.1L153.0 139.2L154.0 139.4L155.0 139.5L156.0 139.7L157.0 139.8L158.0 140.0L159.0 140.1L160.0 140.3L161.0 140.4L162.0 140.5L163.0 140.7L164.0 140.8L165.0 140.9L166.0 141.0L167.0 141.1L168.0 141.3L169.0 141.4L170.0 141.5L171.0 141.6L172.0 141.7L173.0 141.8L174.0 141.9L175.0 142.0L176.0 142.1L177.0 142.2L178.0 142.3L179.0 142.3\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(138 62)\"><path d=\"M-38 0L-27 0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M27 0L38 0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-24 -34L-10 -14\" stroke=\"var(--lt-ink)\" stroke-width=\"1.7\" fill=\"none\" marker-end=\"url(#n2sensorsa)\"/><path d=\"M-8 -34L6 -14\" stroke=\"var(--lt-ink)\" stroke-width=\"1.7\" fill=\"none\" marker-end=\"url(#n2sensorsa)\"/></g><path d=\"M254 160L254 32\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2sensorsa)\"/><path d=\"M254 160L406 160\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2sensorsa)\"/><text x=\"327.0\" y=\"184\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Temperature</text><text transform=\"translate(244 99.0) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">Resistance</text><path d=\"M260.0 46.0L261.0 48.4L262.0 50.7L263.0 52.9L264.0 55.1L265.0 57.2L266.0 59.3L267.0 61.4L268.0 63.3L269.0 65.3L270.0 67.2L271.0 69.0L272.0 70.9L273.0 72.6L274.0 74.3L275.0 76.0L276.0 77.7L277.0 79.3L278.0 80.9L279.0 82.4L280.0 83.9L281.0 85.3L282.0 86.8L283.0 88.2L284.0 89.5L285.0 90.9L286.0 92.2L287.0 93.4L288.0 94.7L289.0 95.9L290.0 97.0L291.0 98.2L292.0 99.3L293.0 100.4L294.0 101.5L295.0 102.5L296.0 103.6L297.0 104.6L298.0 105.5L299.0 106.5L300.0 107.4L301.0 108.3L302.0 109.2L303.0 110.1L304.0 110.9L305.0 111.7L306.0 112.6L307.0 113.3L308.0 114.1L309.0 114.9L310.0 115.6L311.0 116.3L312.0 117.0L313.0 117.7L314.0 118.4L315.0 119.0L316.0 119.6L317.0 120.3L318.0 120.9L319.0 121.5L320.0 122.0L321.0 122.6L322.0 123.1L323.0 123.7L324.0 124.2L325.0 124.7L326.0 125.2L327.0 125.7L328.0 126.2L329.0 126.7L330.0 127.1L331.0 127.6L332.0 128.0L333.0 128.4L334.0 128.8L335.0 129.2L336.0 129.6L337.0 130.0L338.0 130.4L339.0 130.8L340.0 131.1L341.0 131.5L342.0 131.8L343.0 132.1L344.0 132.5L345.0 132.8L346.0 133.1L347.0 133.4L348.0 133.7L349.0 134.0L350.0 134.3L351.0 134.5L352.0 134.8L353.0 135.1L354.0 135.3L355.0 135.6L356.0 135.8L357.0 136.1L358.0 136.3L359.0 136.5L360.0 136.8L361.0 137.0L362.0 137.2L363.0 137.4L364.0 137.6L365.0 137.8L366.0 138.0L367.0 138.2L368.0 138.4L369.0 138.5L370.0 138.7L371.0 138.9L372.0 139.1L373.0 139.2L374.0 139.4L375.0 139.5L376.0 139.7L377.0 139.8L378.0 140.0L379.0 140.1L380.0 140.3L381.0 140.4L382.0 140.5L383.0 140.7L384.0 140.8L385.0 140.9L386.0 141.0L387.0 141.1L388.0 141.3L389.0 141.4L390.0 141.5L391.0 141.6L392.0 141.7L393.0 141.8L394.0 141.9L395.0 142.0L396.0 142.1L397.0 142.2L398.0 142.3L399.0 142.3\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(358 62)\"><path d=\"M-38 0L-27 0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M27 0L38 0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-26 20H-13L22 -22\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g></svg>",
    "alt": "Two graphs. The resistance of an LDR decreases along a curve as the light intensity increases. The resistance of a thermistor decreases along a curve as the temperature increases.",
    "label": "An LDR and a thermistor"
   },
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 196\" role=\"img\" aria-label=\"A battery, a thermistor and a fixed resistor in one loop, with a voltmeter across the fixed resistor.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2dividerp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2dividern\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2dividere\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2dividera\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M64 30L195 30\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(215 30)\"><path d=\"M-20 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-11 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-8 0H8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"3 5\"/><path d=\"M11 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M20 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M235 30L372 30\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M64 30L64 120\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M372 30L372 120\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M64 120L111 120\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(138 120)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-26 20H-13L22 -22\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M165 120L248 120\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(275 120)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M302 120L372 120\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M220 120L220 172\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M330 172L330 120\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M220 172L257 172\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M293 172A18 18 0 1 1 257 172A18 18 0 1 1 293 172\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"275\" y=\"179\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">V</text><path d=\"M293 172L330 172\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"220\" cy=\"120\" r=\"4.5\" fill=\"var(--lt-ink)\"/><circle cx=\"330\" cy=\"120\" r=\"4.5\" fill=\"var(--lt-ink)\"/><text x=\"138\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Thermistor</text><text x=\"275\" y=\"98\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Fixed resistor</text></svg>",
    "alt": "A battery, a thermistor and a fixed resistor in one loop, with a voltmeter across the fixed resistor.",
    "label": "The voltmeter is across the fixed resistor"
   }
  ],
  "mistakes": [
   {
    "wrong": "“The resistance increases when it gets colder.”",
    "right": "Say <b>which</b> resistance: “the resistance of the <b>thermistor</b> increases”."
   },
   {
    "wrong": "The resistance decreases, so the current decreases.",
    "right": "A lower resistance gives a <b>larger</b> current."
   },
   {
    "wrong": "Resistance is inversely proportional to light intensity.",
    "right": "Say that it <b>decreases</b>, and that the relationship is <b>non-linear</b>."
   }
  ]
 },
 {
  "star": "S18",
  "name": "Series circuits",
  "definitions": [],
  "formulas": [
   {
    "eq": "total resistance = R₁ + R₂",
    "where": ""
   },
   {
    "eq": "supply voltage = V₁ + V₂",
    "where": ""
   }
  ],
  "notes": [
   {
    "spec": [
     "2.8"
    ],
    "html": "There is only one path, so the <b>current is the same</b> everywhere. A larger supply voltage gives a larger current. Adding a component increases the total resistance, so the current decreases."
   },
   {
    "spec": [
     "2.19"
    ],
    "html": "The charge transfers some of its energy in each component, so the <b>voltages add up</b> to the supply voltage. The current is the same in both resistors, so the larger resistance has the larger voltage."
   },
   {
    "spec": [
     "2.12"
    ],
    "html": "A lamp or an LED lights when there is a current in it. So it can show that a circuit is working. An LED only lets current pass one way."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 192\" role=\"img\" aria-label=\"A 12 V battery in series with a 20 ohm and a 40 ohm resistor. The current is 0.20 A everywhere. The voltages are 4.0 V and 8.0 V.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2seriesp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2seriesn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2seriese\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2seriesa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M84 48L190 48\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(210 48)\"><path d=\"M-20 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-11 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-8 0H8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"3 5\"/><path d=\"M11 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M20 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M230 48L336 48\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M84 48L84 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M336 48L336 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M84 130L121 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(148 130)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M175 130L245 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(272 130)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M299 130L336 130\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"210\" y=\"22\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">12 V</text><text x=\"148\" y=\"110\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">20 Ω</text><text x=\"272\" y=\"110\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">40 Ω</text><text x=\"148\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">4.0 V</text><text x=\"272\" y=\"166\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">8.0 V</text><path d=\"M84 98L77 84L91 84Z\" fill=\"#B84E00\"/><path d=\"M336 80L343 94L329 94Z\" fill=\"#B84E00\"/><text x=\"72\" y=\"96\" text-anchor=\"end\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">0.20 A</text><text x=\"348\" y=\"96\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">0.20 A</text></svg>",
    "alt": "A 12 V battery in series with a 20 ohm and a 40 ohm resistor. The current is 0.20 A everywhere. The voltages are 4.0 V and 8.0 V.",
    "label": "Two resistors in series"
   }
  ],
  "example": {
   "spec": [
    "2.19"
   ],
   "ask": "A 20 Ω and a 40 Ω resistor are in series with a 12 V battery. Calculate the current, and the voltage across the 40 Ω resistor.",
   "lines": [
    [
     "total resistance",
     "20 + 40"
    ],
    [
     "",
     "60 Ω"
    ],
    [
     "V",
     "I × R"
    ],
    [
     "12",
     "I × 60"
    ],
    [
     "I",
     "12 ÷ 60"
    ],
    [
     "",
     "<b>0.20 A</b>"
    ],
    [
     "V across 40 Ω",
     "I × R"
    ],
    [
     "",
     "0.20 × 40"
    ],
    [
     "",
     "<b>8.0 V</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Current is the same in a series circuit, so adding a component doesn’t change it.",
    "right": "The current is the same at every <b>point</b>. Adding a component increases the resistance, so the current <b>decreases</b> everywhere."
   },
   {
    "wrong": "Each resistor in series has the full battery voltage.",
    "right": "They <b>share</b> it. Add the resistances, find the current, then use V = I × R for each one."
   },
   {
    "wrong": "The LED measures the current.",
    "right": "It only shows that there <b>is</b> a current."
   }
  ]
 },
 {
  "star": "S19",
  "name": "Parallel circuits and junctions",
  "definitions": [],
  "formulas": [
   {
    "eq": "current in = current out",
    "where": "at a junction"
   }
  ],
  "notes": [
   {
    "spec": [
     "2.18"
    ],
    "html": "Each branch is connected directly across the supply, so the <b>voltage is the same</b> across every branch."
   },
   {
    "spec": [
     "2.17"
    ],
    "html": "Charge can’t be lost or stored at a junction. So the current into a junction equals the current out of it. Here <span class=\"tn-eq1\">1.5 A = 0.5 A + 1.0 A</span>."
   },
   {
    "spec": [
     "2.18"
    ],
    "html": "Another branch gives the charge another path. The total current increases, so the total resistance <b>decreases</b>."
   },
   {
    "spec": [
     "2.7"
    ],
    "html": "<b>Parallel for lights in a house:</b> each lamp gets the full mains voltage and has its own switch. If one lamp breaks, the others stay on."
   },
   {
    "spec": [
     "2.7"
    ],
    "html": "<b>Series</b> suits a circuit where one switch controls everything. The lamps share the voltage, so they are dimmer, and if one breaks they all go out."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 228\" role=\"img\" aria-label=\"A 6.0 V battery with a 12 ohm and a 6.0 ohm resistor in parallel. 1.5 A leaves the battery and splits into 0.5 A and 1.0 A, then joins again.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2parallelp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2paralleln\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2parallele\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2parallela\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M70 48L180 48\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(200 48)\"><path d=\"M-20 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-11 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-8 0H8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"3 5\"/><path d=\"M11 -17V17\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M20 -8V8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M220 48L330 48\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M70 48L70 188\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M330 48L330 188\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M70 118L173 118\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(200 118)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M227 118L330 118\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M70 188L173 188\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(200 188)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M227 188L330 188\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"70\" cy=\"118\" r=\"4.5\" fill=\"var(--lt-ink)\"/><circle cx=\"330\" cy=\"118\" r=\"4.5\" fill=\"var(--lt-ink)\"/><text x=\"200\" y=\"22\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">6.0 V</text><text x=\"200\" y=\"100\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">12 Ω</text><text x=\"200\" y=\"221\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">6.0 Ω</text><path d=\"M70 92L63 78L77 78Z\" fill=\"#B84E00\"/><path d=\"M330 74L337 88L323 88Z\" fill=\"#B84E00\"/><text x=\"342\" y=\"90\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">1.5 A</text><text x=\"58\" y=\"90\" text-anchor=\"end\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">1.5 A</text><path d=\"M286 118L272 111L272 125Z\" fill=\"#B84E00\"/><text x=\"278\" y=\"104\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">0.5 A</text><path d=\"M286 188L272 181L272 195Z\" fill=\"#B84E00\"/><text x=\"278\" y=\"174\" text-anchor=\"middle\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">1.0 A</text></svg>",
    "alt": "A 6.0 V battery with a 12 ohm and a 6.0 ohm resistor in parallel. 1.5 A leaves the battery and splits into 0.5 A and 1.0 A, then joins again.",
    "label": "Two resistors in parallel"
   }
  ],
  "mistakes": [
   {
    "wrong": "Two resistors in parallel share the battery’s voltage.",
    "right": "Each one has the <b>full</b> voltage of the battery."
   },
   {
    "wrong": "“The current is shared” at a junction.",
    "right": "Say that current is <b>conserved</b>: the current in equals the total current out."
   },
   {
    "wrong": "Adding a resistor in parallel increases the resistance.",
    "right": "It <b>decreases</b> the total resistance, because there is an extra path."
   },
   {
    "wrong": "“Each lamp can be switched separately”, and nothing more.",
    "right": "Give the reason too: the lamps are <b>in parallel</b>."
   }
  ]
 },
 {
  "star": "S20",
  "name": "Heating effect, power and energy",
  "definitions": [
   {
    "id": "electrical-power",
    "term": "Power",
    "q": "What is power?",
    "text": "The <mark>rate</mark> of energy transfer (or the rate of doing work). One watt is one joule transferred each second."
   }
  ],
  "formulas": [
   {
    "eq": "power = current × voltage",
    "where": "P = I × V"
   },
   {
    "eq": "energy transferred = current × voltage × time",
    "where": "E = I × V × t"
   }
  ],
  "notes": [
   {
    "spec": [
     "2.3"
    ],
    "html": "Electrons moving through a resistor collide with its metal ions. The collisions transfer energy to the ions, so they vibrate more and the temperature of the resistor increases. Kettles, toasters, irons and electric heaters use this."
   },
   {
    "spec": [
     "2.4"
    ],
    "html": "<b>Choosing a fuse:</b> calculate the normal current, then choose the next size up from 3 A, 5 A and 13 A. A smaller fuse would melt in normal use. A much larger one would let too much current pass."
   }
  ],
  "diagrams": [
   {
    "after": 0,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 232\" role=\"img\" aria-label=\"Electrons moving through rows of vibrating metal ions in a wire.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2heatingp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2heatingn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2heatinge\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2heatinga\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"14\" y=\"22\" width=\"392\" height=\"160\" rx=\"14\" fill=\"var(--lt-mist)\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\"/><circle cx=\"60.0\" cy=\"52.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M53.3 52.0h13.4M60.0 45.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M39 43Q34 52 39 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M81 43Q86 52 81 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"135.0\" cy=\"52.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M128.3 52.0h13.4M135.0 45.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M114 43Q109 52 114 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M156 43Q161 52 156 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"210.0\" cy=\"52.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M203.3 52.0h13.4M210.0 45.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M189 43Q184 52 189 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M231 43Q236 52 231 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"285.0\" cy=\"52.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M278.3 52.0h13.4M285.0 45.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M264 43Q259 52 264 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M306 43Q311 52 306 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"360.0\" cy=\"52.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M353.3 52.0h13.4M360.0 45.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M339 43Q334 52 339 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M381 43Q386 52 381 61\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"60.0\" cy=\"102.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M53.3 102.0h13.4M60.0 95.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M39 93Q34 102 39 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M81 93Q86 102 81 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"135.0\" cy=\"102.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M128.3 102.0h13.4M135.0 95.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M114 93Q109 102 114 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M156 93Q161 102 156 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"210.0\" cy=\"102.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M203.3 102.0h13.4M210.0 95.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M189 93Q184 102 189 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M231 93Q236 102 231 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"285.0\" cy=\"102.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M278.3 102.0h13.4M285.0 95.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M264 93Q259 102 264 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M306 93Q311 102 306 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"360.0\" cy=\"102.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M353.3 102.0h13.4M360.0 95.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M339 93Q334 102 339 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M381 93Q386 102 381 111\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"60.0\" cy=\"152.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M53.3 152.0h13.4M60.0 145.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M39 143Q34 152 39 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M81 143Q86 152 81 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"135.0\" cy=\"152.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M128.3 152.0h13.4M135.0 145.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M114 143Q109 152 114 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M156 143Q161 152 156 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"210.0\" cy=\"152.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M203.3 152.0h13.4M210.0 145.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M189 143Q184 152 189 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M231 143Q236 152 231 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"285.0\" cy=\"152.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M278.3 152.0h13.4M285.0 145.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M264 143Q259 152 264 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M306 143Q311 152 306 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><circle cx=\"360.0\" cy=\"152.0\" r=\"16\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.3\"/><path d=\"M353.3 152.0h13.4M360.0 145.3v13.4\" stroke=\"#3A2600\" stroke-width=\"2.7\"/><path d=\"M339 143Q334 152 339 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M381 143Q386 152 381 161\" fill=\"none\" stroke=\"#B84E00\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M110 76L144 76\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2heatinga)\"/><circle cx=\"98.0\" cy=\"76.0\" r=\"8\" fill=\"url(#n2heatinge)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M94.4 76.0h7.2\" stroke=\"#fff\" stroke-width=\"1.9\"/><path d=\"M184 128L218 128\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2heatinga)\"/><circle cx=\"172.0\" cy=\"128.0\" r=\"8\" fill=\"url(#n2heatinge)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M168.4 128.0h7.2\" stroke=\"#fff\" stroke-width=\"1.9\"/><path d=\"M259 76L293 76\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2heatinga)\"/><circle cx=\"247.0\" cy=\"76.0\" r=\"8\" fill=\"url(#n2heatinge)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M243.4 76.0h7.2\" stroke=\"#fff\" stroke-width=\"1.9\"/><path d=\"M334 128L368 128\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2heatinga)\"/><circle cx=\"322.0\" cy=\"128.0\" r=\"8\" fill=\"url(#n2heatinge)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M318.4 128.0h7.2\" stroke=\"#fff\" stroke-width=\"1.9\"/><circle cx=\"44.0\" cy=\"212.0\" r=\"12\" fill=\"url(#n2heatingp)\" stroke=\"#fff\" stroke-width=\"1.0\"/><path d=\"M39.0 212.0h10.1M44.0 207.0v10.1\" stroke=\"#3A2600\" stroke-width=\"2.0\"/><text x=\"64\" y=\"219\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">vibrating metal ion</text><circle cx=\"276.0\" cy=\"212.0\" r=\"8\" fill=\"url(#n2heatinge)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M272.4 212.0h7.2\" stroke=\"#fff\" stroke-width=\"1.9\"/><text x=\"292\" y=\"219\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">electron</text></svg>",
    "alt": "Electrons moving through rows of vibrating metal ions in a wire.",
    "label": "Electrons colliding with metal ions"
   }
  ],
  "example": {
   "spec": [
    "2.4",
    "2.5"
   ],
   "ask": "A 920 W toaster is connected to the 230 V mains for 2 minutes. Choose a fuse, 3 A, 5 A or 13 A, and calculate the energy transferred.",
   "lines": [
    [
     "P",
     "I × V"
    ],
    [
     "920",
     "I × 230"
    ],
    [
     "I",
     "920 ÷ 230"
    ],
    [
     "",
     "4.0 A, so the <b>5 A fuse</b>"
    ],
    [
     "t",
     "2 × 60"
    ],
    [
     "",
     "120 s"
    ],
    [
     "E",
     "I × V × t"
    ],
    [
     "",
     "4.0 × 230 × 120"
    ],
    [
     "",
     "<b>110 000 J</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Putting 2.8 into the equation for 2.8 kW.",
    "right": "Change kilowatts to watts first: 2.8 kW = <b>2800 W</b>."
   },
   {
    "wrong": "Putting hours into E = I × V × t.",
    "right": "Change the time to <b>seconds</b>: 2.5 hours = 9000 s."
   },
   {
    "wrong": "Friction makes the wire hot.",
    "right": "<b>Electrons collide with ions</b> in the wire, so the ions vibrate more."
   }
  ]
 },
 {
  "star": "S21",
  "name": "Mains safety",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "2.2"
    ],
    "html": "<table class=\"tn-t\"><tr><th></th><th>How it protects</th></tr><tr><th>Insulation</th><td>The wires are covered in plastic, which doesn’t conduct. So touching them can’t give you an electric shock.</td></tr><tr><th>Double insulation</th><td>The wires are insulated and the case doesn’t conduct, so the case can’t become live. No earth wire is needed.</td></tr><tr><th>Earth wire</th><td>It joins a metal case to the ground. If the live wire touches the case, a very large current passes through the low-resistance earth wire. This melts the fuse, so the case can’t give you a shock.</td></tr><tr><th>Fuse</th><td>If the current is larger than the fuse’s rating, the thin wire in it melts. This breaks the circuit.</td></tr><tr><th>Circuit breaker</th><td>If the current is too large, a switch opens. It is faster than a fuse and can be reset.</td></tr></table>"
   },
   {
    "spec": [
     "2.2"
    ],
    "html": "The fuse and the switch go in the <b>live</b> wire, so the appliance is disconnected from the live wire when the circuit breaks."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 226\" role=\"img\" aria-label=\"A heater in a metal case. The live wire has a fuse in it. The earth wire joins the metal case. The neutral wire completes the circuit.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2mainsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2mainsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2mainse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2mainsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"244\" y=\"34\" width=\"160\" height=\"112\" rx=\"8\" fill=\"var(--lt-mist)\" stroke=\"var(--lt-ink)\" stroke-width=\"3.6\"/><text x=\"324\" y=\"22\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Metal case</text><text x=\"6\" y=\"71\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Live</text><text x=\"6\" y=\"123\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Neutral</text><text x=\"6\" y=\"185\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Earth</text><path d=\"M64 64L92 64\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(112 64)\"><path d=\"M-20 0L16 -15\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"-20\" cy=\"0\" r=\"3\" fill=\"var(--lt-ink)\"/><circle cx=\"20\" cy=\"0\" r=\"3\" fill=\"var(--lt-ink)\"/></g><path d=\"M132 64L163 64\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(190 64)\"><path d=\"M-27 -10H27V10H-27Z\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M-27 0H27\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /></g><path d=\"M217 64L300 64\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M84 116L300 116\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M300 64L300 116\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><g transform=\"translate(300 90) rotate(90)\"><path d=\"M-18 -9H18V9H-18Z\" fill=\"var(--lt-mist)\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/></g><text x=\"318\" y=\"97\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Heater</text><path d=\"M66 178L324 178L324 146\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"324\" cy=\"146\" r=\"4.5\" fill=\"var(--lt-ink)\"/><text x=\"112\" y=\"42\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Switch</text><text x=\"190\" y=\"42\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Fuse</text><text x=\"324\" y=\"204\" text-anchor=\"middle\" fill=\"var(--lt-soft)\" font-weight=\"400\" font-size=\"20\">joined to the case</text></svg>",
    "alt": "A heater in a metal case. The live wire has a fuse in it. The earth wire joins the metal case. The neutral wire completes the circuit.",
    "label": "A heater with an earthed metal case"
   }
  ],
  "mistakes": [
   {
    "wrong": "A fuse melts when the current increases.",
    "right": "It melts when the current is <b>larger than the fuse’s rating</b>."
   },
   {
    "wrong": "A fuse protects the appliance by preventing an electric shock.",
    "right": "It protects the appliance from <b>too large a current</b>, which melts the fuse and <b>breaks the circuit</b>."
   },
   {
    "wrong": "The fuse goes in the earth wire.",
    "right": "It goes in the <b>live</b> wire."
   },
   {
    "wrong": "A circuit breaker is “safer” than a fuse.",
    "right": "It is <b>faster</b> and it can be <b>reset</b>."
   }
  ]
 },
 {
  "star": "S70",
  "only": "4PH1",
  "name": "Charging by friction",
  "definitions": [
   {
    "id": "conductor",
    "term": "Electrical conductor",
    "q": "What is an electrical conductor?",
    "text": "A material that charge can flow through <mark>easily</mark>. Some of its electrons are free to move.",
    "eg": "copper, aluminium, iron, and other metals",
    "only": "4PH1"
   },
   {
    "id": "insulator",
    "term": "Electrical insulator",
    "q": "What is an electrical insulator?",
    "text": "A material that charge <mark>can’t flow</mark> through easily, because its electrons are not free to move.",
    "eg": "plastic, rubber, glass",
    "only": "4PH1"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "2.22"
    ],
    "html": "Metals conduct because they have electrons that are free to move. Insulators don’t, so charge stays where it is put."
   },
   {
    "spec": [
     "2.24"
    ],
    "html": "Rubbing two insulators together moves electrons from one to the other. The one that <b>gains</b> electrons becomes negative. The one that <b>loses</b> electrons becomes positive. The protons don’t move."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 202\" role=\"img\" aria-label=\"A cloth rubs a polythene rod. Electrons move from the cloth to the rod, so the rod becomes negative and the cloth becomes positive.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2frictionp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2frictionn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2frictione\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2frictiona\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M150 100Q180.0 86 210.0 96T270 94L266 158Q234.0 150 204.0 160T154 156Z\" fill=\"#F4E3C3\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><rect x=\"30\" y=\"40\" width=\"360\" height=\"26\" rx=\"13\" fill=\"#DCE6F2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M64 53h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M104 53h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M144 53h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M184 53h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M224 53h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M264 53h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M304 53h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M344 53h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M166 120h12M172 114v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M204 126h12M210 120v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M242 120h12M248 114v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M184 144h12M190 138v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M224 146h12M230 140v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M190 106L190.0 82.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M190 72L197.0 85.0L183.0 85.0Z\" fill=\"#0072B2\"/><path d=\"M230 106L230.0 82.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M230 72L237.0 85.0L223.0 85.0Z\" fill=\"#0072B2\"/><text x=\"30\" y=\"24\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Polythene rod gains electrons</text><text x=\"210\" y=\"190\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Cloth loses electrons</text></svg>",
    "alt": "A cloth rubs a polythene rod. Electrons move from the cloth to the rod, so the rod becomes negative and the cloth becomes positive.",
    "label": "Charging a polythene rod"
   }
  ],
  "practical": {
   "title": "Practical: charging insulators by friction",
   "spec": [
    "2.23"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 214\" role=\"img\" aria-label=\"Seen from above. A charged rod hangs from a thread at its middle. A second rod with the same charge is held close to one end, and the hanging rod turns away from it.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2rodsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2rodsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2rodse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2rodsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><g transform=\"rotate(-9 150 92)\"><rect x=\"30\" y=\"79\" width=\"240\" height=\"26\" rx=\"13\" fill=\"#DCE6F2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M194 92h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M218 92h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M242 92h12\" stroke=\"#0072B2\" stroke-width=\"3\"/></g><circle cx=\"150\" cy=\"92\" r=\"4.5\" fill=\"var(--lt-ink)\"/><path d=\"M150 92L118 38\" stroke=\"var(--lt-soft)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"12\" y=\"30\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Thread</text><rect x=\"196\" y=\"140\" width=\"208\" height=\"26\" rx=\"13\" fill=\"#DCE6F2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M210 153h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M234 153h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M258 153h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M290 66L290.0 38.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M290 28L297.0 41.0L283.0 41.0Z\" fill=\"#B84E00\"/><text x=\"304\" y=\"54\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">turns away</text><text x=\"300\" y=\"194\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Rod held close</text><text x=\"20\" y=\"150\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Rod free to turn</text></svg>",
   "alt": "Seen from above. A charged rod hangs from a thread at its middle. A second rod with the same charge is held close to one end, and the hanging rod turns away from it.",
   "steps": [
    "Rub a polythene rod with a dry cloth, and hang it from a thread so that it can turn.",
    "Rub a second polythene rod and hold it close to one end of the first.",
    "Repeat with a rubbed acetate rod in place of the second one.",
    "Hold each rubbed rod near small pieces of paper."
   ],
   "results": [
    [
     "Two polythene rods repel",
     "same charge"
    ],
    [
     "Polythene and acetate attract",
     "opposite charges"
    ],
    [
     "The paper is attracted",
     "the rod is charged"
    ]
   ]
  },
  "mistakes": [
   {
    "wrong": "Positive charge moves from the rod to the cloth.",
    "right": "Only <b>electrons</b> move. The cloth loses electrons, so it becomes positive."
   }
  ]
 },
 {
  "star": "S71",
  "only": "4PH1",
  "name": "Forces between charges",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "2.25"
    ],
    "html": "Like charges <b>repel</b>. Opposite charges <b>attract</b>."
   },
   {
    "spec": [
     "2.26"
    ],
    "html": "<b>A charged balloon sticks to a wall.</b> The balloon is negative, so it repels electrons in the wall. They move slightly away, so the surface of the wall is positive. Opposite charges attract, so the balloon sticks."
   },
   {
    "spec": [
     "2.26"
    ],
    "html": "<b>A spark or a shock.</b> Charge builds up on an object, so the voltage between it and the ground increases. When the voltage is large enough, electrons jump through the air."
   }
  ],
  "diagrams": [
   {
    "after": 0,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 178\" role=\"img\" aria-label=\"Two positive charges push apart. Two negative charges push apart. A positive and a negative charge pull together.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2forcesp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2forcesn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2forcese\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2forcesa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M92 28L48 28\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" marker-end=\"url(#n2forcesa)\"/><path d=\"M208 28L252 28\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" marker-end=\"url(#n2forcesa)\"/><circle cx=\"118\" cy=\"28\" r=\"21\" fill=\"#F9DFCF\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M112 28h12M118 22v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><circle cx=\"182\" cy=\"28\" r=\"21\" fill=\"#F9DFCF\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M176 28h12M182 22v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><text x=\"300\" y=\"35\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">repel</text><path d=\"M92 88L48 88\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" marker-end=\"url(#n2forcesa)\"/><path d=\"M208 88L252 88\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" marker-end=\"url(#n2forcesa)\"/><circle cx=\"118\" cy=\"88\" r=\"21\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M112 88h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><circle cx=\"182\" cy=\"88\" r=\"21\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M176 88h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><text x=\"300\" y=\"95\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">repel</text><path d=\"M88 148L132 148\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" marker-end=\"url(#n2forcesa)\"/><path d=\"M212 148L168 148\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\" fill=\"none\" marker-end=\"url(#n2forcesa)\"/><circle cx=\"62\" cy=\"148\" r=\"21\" fill=\"#F9DFCF\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M56 148h12M62 142v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><circle cx=\"238\" cy=\"148\" r=\"21\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M232 148h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><text x=\"300\" y=\"155\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">attract</text></svg>",
    "alt": "Two positive charges push apart. Two negative charges push apart. A positive and a negative charge pull together.",
    "label": "Forces between charges"
   },
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 212\" role=\"img\" aria-label=\"A negative balloon next to a wall. Electrons in the wall move away from the balloon, so the surface of the wall nearest the balloon is positive.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2inducedp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2inducedn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2inducede\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2induceda\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"250\" y=\"10\" width=\"150\" height=\"150\" fill=\"var(--lt-mist)\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M62 85a62 62 0 0 1 124 0c0 36 -34 58 -62 62c-28 -4 -62 -26 -62 -62z\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M162 62h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M162 85h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M162 108h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M118 50h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M118 85h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M118 120h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M262 35h12M268 29v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M262 60h12M268 54v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M262 85h12M268 79v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M262 110h12M268 104v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M262 135h12M268 129v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M328 35h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M328 60h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M328 85h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M328 110h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M328 135h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><path d=\"M284 60L310.0 60.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M320 60L307.0 67.0L307.0 53.0Z\" fill=\"#0072B2\"/><path d=\"M284 110L310.0 110.0\" stroke=\"#0072B2\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M320 110L307.0 117.0L307.0 103.0Z\" fill=\"#0072B2\"/><text x=\"124\" y=\"186\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Negative balloon</text><text x=\"325\" y=\"186\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Neutral wall</text></svg>",
    "alt": "A negative balloon next to a wall. Electrons in the wall move away from the balloon, so the surface of the wall nearest the balloon is positive.",
    "label": "Electrons in the wall are repelled"
   }
  ],
  "mistakes": [
   {
    "wrong": "A charged ball moves towards a rod because “opposite poles attract”.",
    "right": "Poles are for magnets. Say that the ball and the rod have <b>opposite charges</b>, so they attract."
   },
   {
    "wrong": "Charged droplets spread out because “they repel”, and nothing more.",
    "right": "Give the reason too: they all have the <b>same charge</b>, so they repel."
   },
   {
    "wrong": "A charged object repels a stream of water.",
    "right": "It <b>attracts</b> water, just as it attracts small pieces of paper."
   }
  ]
 },
 {
  "star": "S72",
  "only": "4PH1",
  "name": "Static: dangers and uses",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "2.27"
    ],
    "html": "<b>Fuelling an aircraft:</b> fuel rubs against the pipe, so charge builds up. This can cause a <b>spark</b>, which can ignite the fuel vapour and cause a fire or an explosion."
   },
   {
    "spec": [
     "2.27"
    ],
    "html": "<b>Earthing</b> connects the aircraft and the tanker to the ground with a conductor. Charge flows away through it, so none builds up and there is no spark."
   },
   {
    "spec": [
     "2.28"
    ],
    "html": "<b>Inkjet printer:</b> each drop of ink is charged. A voltage between two plates pulls the drops towards one plate, so changing the voltage changes where they land."
   },
   {
    "spec": [
     "2.28"
    ],
    "html": "<b>Paint spraying:</b> the drops of paint all have the same charge, so they repel and spread into an even coat."
   },
   {
    "spec": [
     "2.28"
    ],
    "html": "<b>Photocopier:</b> light from the white parts of the page removes the charge from parts of a charged drum. Toner has the opposite charge, so it is attracted to the parts that are still charged. It is then moved to the paper and heated so that it stays there."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 214\" role=\"img\" aria-label=\"Ink drops are given a negative charge, then pass between a positive and a negative plate. They bend towards the positive plate and land on the paper.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n2inkjetp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n2inkjetn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n2inkjete\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n2inkjeta\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M10 92H66L84 104V116L66 128H10Z\" fill=\"var(--lt-mist)\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"12\" y=\"82\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Nozzle</text><circle cx=\"106\" cy=\"110\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><rect x=\"126\" y=\"92\" width=\"32\" height=\"36\" rx=\"4\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><circle cx=\"142\" cy=\"110\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><path d=\"M138 110h8\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><text x=\"142\" y=\"152\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">charged</text><circle cx=\"206\" cy=\"108\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><path d=\"M202 108h8\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><circle cx=\"234\" cy=\"101\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><path d=\"M230 101h8\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><circle cx=\"262\" cy=\"90\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><path d=\"M258 90h8\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><circle cx=\"290\" cy=\"77\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><path d=\"M286 77h8\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><circle cx=\"318\" cy=\"64\" r=\"8\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\"/><path d=\"M314 64h8\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><rect x=\"196\" y=\"34\" width=\"112\" height=\"14\" fill=\"#F9DFCF\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><rect x=\"196\" y=\"146\" width=\"112\" height=\"14\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M246 41h12M252 35v12\" stroke=\"#B84E00\" stroke-width=\"2.6\"/><path d=\"M246 153h12\" stroke=\"#0072B2\" stroke-width=\"3\"/><text x=\"252\" y=\"24\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">positive plate</text><text x=\"252\" y=\"186\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">negative plate</text><rect x=\"362\" y=\"20\" width=\"12\" height=\"160\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M330 58L358 47\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n2inkjeta)\"/><text x=\"368\" y=\"206\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Paper</text></svg>",
    "alt": "Ink drops are given a negative charge, then pass between a positive and a negative plate. They bend towards the positive plate and land on the paper.",
    "label": "Inside an inkjet printer"
   }
  ],
  "mistakes": [
   {
    "wrong": "Static is dangerous when fuelling because of electric shocks.",
    "right": "Say that a <b>spark</b> could cause a <b>fire or an explosion</b>."
   },
   {
    "wrong": "Earthing “makes it safe”.",
    "right": "It <b>stops charge building up</b>, so there is <b>no spark</b>."
   },
   {
    "wrong": "“Painting a bicycle” as a use of static.",
    "right": "Name the process: <b>electrostatic spray painting</b>, an inkjet printer or a photocopier."
   }
  ]
 }
]};
