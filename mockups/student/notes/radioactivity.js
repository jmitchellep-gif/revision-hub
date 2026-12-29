/* Radioactivity notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.
   Definitions agree with the mark points in data/definitions.json where it has the term; <mark> shows the key words. Mistakes come from released papers only. Built by tools/student/notes/radioactivity.py: change the words there. */
(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{})[7]={name:"Radioactivity",sections:[
 {
  "star": "S51",
  "name": "Atoms and isotopes",
  "definitions": [
   {
    "id": "atomic-number",
    "term": "Atomic (proton) number",
    "q": "What is the atomic number?",
    "text": "The number of <mark>protons</mark> in the nucleus of an atom. All atoms of the same element have the same atomic number."
   },
   {
    "id": "mass-number",
    "term": "Mass (nucleon) number",
    "q": "What is the mass number?",
    "text": "The total number of <mark>protons and neutrons</mark> in the nucleus of an atom."
   },
   {
    "id": "isotopes",
    "term": "Isotopes",
    "q": "What are isotopes?",
    "text": "Atoms of the same element, with the same number of protons but a different number of <mark>neutrons</mark>.",
    "eg": "carbon‑12 (6 neutrons) and carbon‑14 (8 neutrons)",
    "not": "“The same element”, with nothing about neutrons"
   }
  ],
  "formulas": [
   {
    "eq": "neutrons = mass number − atomic number",
    "where": ""
   }
  ],
  "notes": [
   {
    "spec": [
     "7.2"
    ],
    "html": "An atom has a tiny nucleus of protons (charge +1) and neutrons (no charge). Electrons (charge −1) move around it. An atom is neutral because it has equal numbers of protons and electrons, so the charges cancel."
   },
   {
    "spec": [
     "7.2"
    ],
    "html": "Carbon‑14 has 6 protons, so it has <span class=\"tn-eq1\">14 − 6 = 8</span> neutrons."
   },
   {
    "spec": [
     "7.3"
    ],
    "html": "The number of protons decides the element. Carbon‑12 and carbon‑14 both have 6 protons, so both are carbon. They have different numbers of neutrons, so they are isotopes."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 156\" role=\"img\" aria-label=\"The symbol for carbon-14: mass number 14 at the top, atomic number 6 at the bottom\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7syp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7syn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7sye\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7sya\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><text x=\"272\" y=\"62\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"600\" font-size=\"34\">14</text><text x=\"272\" y=\"122\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"600\" font-size=\"34\">6</text><text x=\"278\" y=\"112\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"600\" font-size=\"84\">C</text><text x=\"196\" y=\"44\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\"><tspan font-weight=\"700\">mass number</tspan></text><text x=\"196\" y=\"72\" text-anchor=\"end\" fill=\"var(--lt-soft)\" font-weight=\"400\" font-size=\"20\">protons + neutrons</text><path d=\"M203 46L227 46\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"196\" y=\"106\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\"><tspan font-weight=\"700\">atomic number</tspan></text><text x=\"196\" y=\"134\" text-anchor=\"end\" fill=\"var(--lt-soft)\" font-weight=\"400\" font-size=\"20\">protons</text><path d=\"M203 110L246 110\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /></svg>",
    "alt": "The symbol for carbon-14: mass number 14 at the top, atomic number 6 at the bottom",
    "label": "The symbol for carbon-14"
   },
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 228\" role=\"img\" aria-label=\"Carbon-12 has 6 protons and 6 neutrons. Carbon-14 has 6 protons and 8 neutrons.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7isp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7isn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7ise\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7isa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"95.9\" cy=\"47.4\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M91.2 47.4h9.2M95.9 42.8v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"132.0\" cy=\"49.4\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M127.4 49.4h9.2M132.0 44.8v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"77.2\" cy=\"57.1\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M72.6 57.1h9.2M77.2 52.5v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"113.3\" cy=\"58.8\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"94.8\" cy=\"68.3\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"131.0\" cy=\"70.3\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"76.0\" cy=\"78.0\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M71.4 78.0h9.2M76.0 73.4v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"112.4\" cy=\"79.7\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"93.7\" cy=\"89.1\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"129.9\" cy=\"91.3\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M125.3 91.3h9.2M129.9 86.6v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"111.2\" cy=\"100.6\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"92.5\" cy=\"110.0\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M87.9 110.0h9.2M92.5 105.4v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"329.7\" cy=\"40.4\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M325.1 40.4h9.2M329.7 35.8v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"309.5\" cy=\"45.7\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M304.9 45.7h9.2M309.5 41.1v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"289.3\" cy=\"51.1\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"344.6\" cy=\"55.2\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"324.3\" cy=\"60.6\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"304.1\" cy=\"65.9\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"283.8\" cy=\"71.3\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M279.2 71.3h9.2M283.8 66.6v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"339.1\" cy=\"75.3\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M334.5 75.3h9.2M339.1 70.6v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"318.9\" cy=\"80.7\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"298.6\" cy=\"86.0\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"333.7\" cy=\"95.4\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"313.2\" cy=\"100.9\" r=\"11\" fill=\"url(#n7isn)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"292.9\" cy=\"106.0\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M288.3 106.0h9.2M292.9 101.4v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"328.1\" cy=\"115.5\" r=\"11\" fill=\"url(#n7isp)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M323.5 115.5h9.2M328.1 110.9v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><text x=\"105\" y=\"158\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">carbon-12</text><text x=\"105\" y=\"186\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">6 protons</text><text x=\"105\" y=\"214\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">6 neutrons</text><text x=\"315\" y=\"158\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">carbon-14</text><text x=\"315\" y=\"186\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">6 protons</text><text x=\"315\" y=\"214\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">8 neutrons</text></svg>",
    "alt": "Carbon-12 has 6 protons and 6 neutrons. Carbon-14 has 6 protons and 8 neutrons.",
    "label": "Two isotopes of carbon"
   }
  ],
  "mistakes": [
   {
    "wrong": "Isotopes have different numbers of electrons.",
    "right": "They have different numbers of <b>neutrons</b>. Changing the electrons makes an ion."
   },
   {
    "wrong": "Isotopes are “the same element”, and nothing more.",
    "right": "Say <b>the same number of protons</b> but <b>a different number of neutrons</b>."
   }
  ]
 },
 {
  "star": "S52",
  "name": "Alpha, beta, gamma and detection",
  "definitions": [
   {
    "id": "ionising",
    "term": "Ionising radiation",
    "q": "What is ionising radiation?",
    "text": "Radiation that can <mark>remove electrons</mark> from atoms (or molecules), turning them into ions.",
    "eg": "alpha, beta and gamma radiation",
    "not": "Saying that it adds electrons"
   },
   {
    "id": "alpha",
    "term": "Alpha particle (α)",
    "q": "What is an alpha particle?",
    "text": "A particle made of 2 protons and 2 neutrons, the same as a <mark>helium nucleus</mark>. It comes from an unstable nucleus.",
    "not": "“A helium atom”"
   },
   {
    "id": "beta",
    "term": "Beta particle (β⁻)",
    "q": "What is a beta particle?",
    "text": "A <mark>fast-moving electron</mark> from an unstable nucleus. It is made when a neutron turns into a proton and an electron."
   },
   {
    "id": "gamma",
    "term": "Gamma ray (γ)",
    "q": "What is gamma radiation?",
    "text": "A high-frequency <mark>electromagnetic wave</mark> from an unstable nucleus. It has no mass and no charge."
   },
   {
    "id": "background",
    "term": "Background radiation",
    "q": "What is background radiation?",
    "text": "Ionising radiation that is around us <mark>all the time</mark>, from sources in the environment.",
    "eg": "rocks, radon gas, cosmic rays, medical uses",
    "not": "“Natural radiation”"
   }
  ],
  "formulas": [
   {
    "eq": "corrected count = reading − background",
    "where": ""
   }
  ],
  "notes": [
   {
    "spec": [
     "7.4"
    ],
    "html": "Some nuclei are unstable. They give out radiation at random as they become more stable. Alpha, beta and gamma all ionise atoms."
   },
   {
    "spec": [
     "7.5"
    ],
    "html": "<table class=\"tn-t\"><tr><th></th><th>Charge</th><th>Ionising</th><th>Stopped by</th></tr><tr><th>Alpha</th><td>+2</td><td>most</td><td>paper, skin or a few cm of air</td></tr><tr><th>Beta</th><td>−1</td><td>medium</td><td>a few mm of aluminium</td></tr><tr><th>Gamma</th><td>0</td><td>least</td><td>reduced by thick lead or concrete</td></tr></table>"
   },
   {
    "spec": [
     "7.5"
    ],
    "html": "Alpha ionises the most, so it loses its energy in the shortest distance. That is why it is the least penetrating."
   },
   {
    "spec": [
     "7.9"
    ],
    "html": "A <b>Geiger-Müller tube</b> with a counter detects radiation. So does <b>photographic film</b>, which goes darker."
   },
   {
    "spec": [
     "7.10"
    ],
    "html": "Background radiation from Earth: radon gas, rocks and buildings, food and drink, and medical X‑rays. From space: cosmic rays."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 262\" role=\"img\" aria-label=\"Paper stops alpha. A few millimetres of aluminium stops beta. Thick lead only reduces gamma.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7pep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7pen\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7pee\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7pea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"166\" y=\"42\" width=\"5\" height=\"212\" rx=\"1.5\" fill=\"#FFFFFF\" stroke=\"var(--lt-edge)\" stroke-width=\"1.4\"/><rect x=\"240\" y=\"42\" width=\"18\" height=\"212\" rx=\"1.5\" fill=\"#D5DCE6\" stroke=\"var(--lt-edge)\" stroke-width=\"1.4\"/><rect x=\"312\" y=\"42\" width=\"56\" height=\"212\" rx=\"1.5\" fill=\"#7C8798\" stroke=\"#4C5666\" stroke-width=\"1.4\"/><text x=\"158\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">paper</text><text x=\"253\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">aluminium</text><text x=\"340\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">lead</text><path d=\"M46 74L163 74\" stroke=\"#B84E00\" stroke-width=\"3.2\" fill=\"none\" /><circle cx=\"163\" cy=\"74\" r=\"5.5\" fill=\"#B84E00\"/><circle cx=\"15.5\" cy=\"66.1\" r=\"8\" fill=\"url(#n7pep)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M12.1 66.1h6.7M15.5 62.7v6.7\" stroke=\"#3A2600\" stroke-width=\"1.4\"/><circle cx=\"30.6\" cy=\"67.9\" r=\"8\" fill=\"url(#n7pen)\" stroke=\"#fff\" stroke-width=\"0.6\"/><circle cx=\"21.4\" cy=\"80.1\" r=\"8\" fill=\"url(#n7pen)\" stroke=\"#fff\" stroke-width=\"0.6\"/><circle cx=\"36.5\" cy=\"81.9\" r=\"8\" fill=\"url(#n7pep)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M33.2 81.9h6.7M36.5 78.5v6.7\" stroke=\"#3A2600\" stroke-width=\"1.4\"/><text x=\"12\" y=\"114\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">alpha</text><path d=\"M36 144L247 144\" stroke=\"#0072B2\" stroke-width=\"3.2\" fill=\"none\" /><circle cx=\"247\" cy=\"144\" r=\"5.5\" fill=\"#0072B2\"/><circle cx=\"26.0\" cy=\"144.0\" r=\"7\" fill=\"url(#n7pee)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M22.9 144.0h6.3\" stroke=\"#fff\" stroke-width=\"1.7\"/><text x=\"12\" y=\"177\" text-anchor=\"start\" fill=\"#0072B2\" font-weight=\"700\" font-size=\"20\">beta</text><path d=\"M18 214q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0q4.0 14.4 8.0 0q4.0 -14.4 8.0 0\" fill=\"none\" stroke=\"#7A3E9D\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M314 214q4.0 -9.600000000000001 8.0 0q4.0 9.600000000000001 8.0 0q4.0 -9.600000000000001 8.0 0q4.0 9.600000000000001 8.0 0q4.0 -9.600000000000001 8.0 0q4.0 9.600000000000001 8.0 0q4.0 -9.600000000000001 8.0 0\" fill=\"none\" stroke=\"#E3C9F2\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M370 214q4.0 -5.760000000000001 8.0 0q4.0 5.760000000000001 8.0 0q4.0 -5.760000000000001 8.0 0q4.0 5.760000000000001 8.0 0q4.0 -5.760000000000001 8.0 0\" fill=\"none\" stroke=\"#7A3E9D\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"12\" y=\"246\" text-anchor=\"start\" fill=\"#7A3E9D\" font-weight=\"700\" font-size=\"20\">gamma</text></svg>",
    "alt": "Paper stops alpha. A few millimetres of aluminium stops beta. Thick lead only reduces gamma.",
    "label": "How far alpha, beta and gamma get through"
   }
  ],
  "practical": {
   "title": "Practical: how penetrating is the radiation?",
   "spec": [
    "7.6"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 240\" role=\"img\" aria-label=\"A source, an absorber and a Geiger-Müller tube in line, with the tube connected to a counter\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7prp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7prn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7pre\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7pra\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"35\" y=\"100\" width=\"6\" height=\"90\" fill=\"#8A93A6\"/><rect x=\"21\" y=\"184\" width=\"34\" height=\"6\" rx=\"2\" fill=\"#5E687B\"/><rect x=\"18\" y=\"82\" width=\"36\" height=\"28\" rx=\"4\" fill=\"#5E687B\"/><rect x=\"54\" y=\"90\" width=\"7\" height=\"12\" rx=\"1.5\" fill=\"#E69F00\"/><rect x=\"133\" y=\"140\" width=\"6\" height=\"50\" fill=\"#8A93A6\"/><rect x=\"119\" y=\"184\" width=\"34\" height=\"6\" rx=\"2\" fill=\"#5E687B\"/><rect x=\"131\" y=\"58\" width=\"10\" height=\"84\" rx=\"1.5\" fill=\"#D5DCE6\" stroke=\"#70809A\" stroke-width=\"1.4\"/><rect x=\"227\" y=\"106\" width=\"6\" height=\"84\" fill=\"#8A93A6\"/><rect x=\"213\" y=\"184\" width=\"34\" height=\"6\" rx=\"2\" fill=\"#5E687B\"/><rect x=\"180\" y=\"82\" width=\"110\" height=\"28\" rx=\"6\" fill=\"#39465C\"/><rect x=\"174\" y=\"85\" width=\"8\" height=\"22\" rx=\"2\" fill=\"#B9C8E2\"/><path d=\"M290 96C320 96 318 150 336 150\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"3\"/><rect x=\"334\" y=\"128\" width=\"78\" height=\"62\" rx=\"6\" fill=\"#39465C\"/><rect x=\"343\" y=\"138\" width=\"60\" height=\"28\" rx=\"3\" fill=\"#EAF1FC\"/><text x=\"373\" y=\"160\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"22\">250</text><circle cx=\"353\" cy=\"178\" r=\"4.5\" fill=\"#B9C8E2\"/><circle cx=\"373\" cy=\"178\" r=\"4.5\" fill=\"#B9C8E2\"/><rect x=\"4\" y=\"190\" width=\"412\" height=\"8\" rx=\"2\" fill=\"#C9B79C\"/><text x=\"38\" y=\"226\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"22\">source</text><text x=\"136\" y=\"226\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"22\">absorber</text><text x=\"373\" y=\"226\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"22\">counter</text><text x=\"250\" y=\"66\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"22\">Geiger-Müller tube</text></svg>",
   "alt": "A source, an absorber and a Geiger-Müller tube in line, with the tube connected to a counter",
   "steps": [
    "Take the source away. Measure the background count for a set time.",
    "Put the source close to the tube. Measure the count for the same time.",
    "Repeat with paper, then aluminium, then lead in between.",
    "Repeat each reading, find the mean, and subtract the background.",
    "Hold the source with tongs, never point it at anyone, and keep it in a lead-lined box."
   ],
   "variables": [
    [
     "Independent",
     "the absorber"
    ],
    [
     "Dependent",
     "the count"
    ],
    [
     "Control",
     "the distance and the time"
    ]
   ],
   "results": [
    [
     "Paper decreases the count",
     "alpha"
    ],
    [
     "Aluminium decreases it more than paper does",
     "beta"
    ],
    [
     "It is above background after aluminium, and thick lead decreases it",
     "gamma"
    ]
   ]
  },
  "mistakes": [
   {
    "wrong": "Alpha is stopped by paper, so the source is alpha.",
    "right": "<b>Use the results</b>: “Paper decreases the count a lot. Aluminium and lead make no more difference, so there is no beta or gamma.”"
   },
   {
    "wrong": "A higher count rate means a better absorber.",
    "right": "A better absorber gives a <b>lower</b> count rate, because less radiation gets through."
   },
   {
    "wrong": "Background radiation comes from alpha, beta and gamma.",
    "right": "Those are types of radiation. Name a <b>source</b>, such as radon gas."
   }
  ]
 },
 {
  "star": "S53",
  "name": "Nuclear equations",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "7.8"
    ],
    "html": "The top numbers count protons and neutrons, and the bottom numbers count charge. Neither total changes in a decay. So the top numbers <b>balance</b> on both sides of the arrow, and so do the bottom numbers."
   },
   {
    "spec": [
     "7.7"
    ],
    "html": "<table class=\"tn-t tn-dec\"><tr><th></th><th>Equation</th><th>What happens in the nucleus</th><th>Mass number</th><th>Atomic number</th></tr><tr><th>Alpha</th><td><span class=\"tn-eq\"><span class=\"tn-nu\"><span><i>226</i><i>88</i></span>Ra</span> → <span class=\"tn-nu\"><span><i>222</i><i>86</i></span>Rn</span> + <span class=\"tn-nu\"><span><i>4</i><i>2</i></span>α</span></span></td><td>It loses 2 protons and 2 neutrons.</td><td>decreases by 4</td><td>decreases by 2</td></tr><tr><th>Beta</th><td><span class=\"tn-eq\"><span class=\"tn-nu\"><span><i>14</i><i>6</i></span>C</span> → <span class=\"tn-nu\"><span><i>14</i><i>7</i></span>N</span> + <span class=\"tn-nu\"><span><i>0</i><i>−1</i></span>β</span></span></td><td>A neutron turns into a proton and an electron. The electron leaves.</td><td>stays the same</td><td>increases by 1</td></tr><tr><th>Gamma</th><td><span class=\"tn-eq\"><span class=\"tn-nu\"><span><i>99</i><i>43</i></span>Tc</span> → <span class=\"tn-nu\"><span><i>99</i><i>43</i></span>Tc</span> + <span class=\"tn-nu\"><span><i>0</i><i>0</i></span>γ</span></span></td><td>It loses energy only.</td><td>stays the same</td><td>stays the same</td></tr><tr><th>Neutron</th><td><span class=\"tn-eq\"><span class=\"tn-nu\"><span><i>13</i><i>4</i></span>Be</span> → <span class=\"tn-nu\"><span><i>12</i><i>4</i></span>Be</span> + <span class=\"tn-nu\"><span><i>1</i><i>0</i></span>n</span></span></td><td>It loses 1 neutron.</td><td>decreases by 1</td><td>stays the same</td></tr></table>"
   },
   {
    "spec": [
     "7.7"
    ],
    "html": "In beta decay, the new proton replaces the neutron, so the mass number stays the same. There is one more proton, so the atomic number increases by 1. The nucleus is now a different element."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 230\" role=\"img\" aria-label=\"In beta decay a neutron in carbon-14 turns into a proton and an electron. The electron leaves. The nucleus is now nitrogen-14.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7bep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7ben\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7bee\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7bea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"89.7\" cy=\"45.4\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M85.1 45.4h9.2M89.7 40.8v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"69.5\" cy=\"50.7\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M64.9 50.7h9.2M69.5 46.1v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"49.3\" cy=\"56.1\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"104.6\" cy=\"60.2\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"84.3\" cy=\"65.6\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"64.1\" cy=\"70.9\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"43.8\" cy=\"76.3\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M39.2 76.3h9.2M43.8 71.6v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"99.1\" cy=\"80.3\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M94.5 80.3h9.2M99.1 75.6v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"78.9\" cy=\"85.7\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"58.6\" cy=\"91.0\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"93.7\" cy=\"100.4\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"73.2\" cy=\"105.9\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"52.9\" cy=\"111.0\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M48.3 111.0h9.2M52.9 106.4v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"88.1\" cy=\"120.5\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M83.5 120.5h9.2M88.1 115.9v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"104.6\" cy=\"60.2\" r=\"15\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\"/><path d=\"M136 80L176 80\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7bea)\"/><circle cx=\"252.7\" cy=\"45.4\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M248.1 45.4h9.2M252.7 40.8v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"232.5\" cy=\"50.7\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M227.9 50.7h9.2M232.5 46.1v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"212.3\" cy=\"56.1\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"267.6\" cy=\"60.2\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M263.0 60.2h9.2M267.6 55.5v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"247.3\" cy=\"65.6\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"227.1\" cy=\"70.9\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"206.8\" cy=\"76.3\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M202.2 76.3h9.2M206.8 71.6v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"262.1\" cy=\"80.3\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M257.5 80.3h9.2M262.1 75.6v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"241.9\" cy=\"85.7\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"221.6\" cy=\"91.0\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"256.7\" cy=\"100.4\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"236.2\" cy=\"105.9\" r=\"11\" fill=\"url(#n7ben)\" stroke=\"#fff\" stroke-width=\"0.9\"/><circle cx=\"215.9\" cy=\"111.0\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M211.3 111.0h9.2M215.9 106.4v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"251.1\" cy=\"120.5\" r=\"11\" fill=\"url(#n7bep)\" stroke=\"#fff\" stroke-width=\"0.9\"/><path d=\"M246.5 120.5h9.2M251.1 115.9v9.2\" stroke=\"#3A2600\" stroke-width=\"1.9\"/><circle cx=\"267.6\" cy=\"60.2\" r=\"15\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.6\"/><text x=\"326\" y=\"89\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"26\">+</text><circle cx=\"372.0\" cy=\"80.0\" r=\"8\" fill=\"url(#n7bee)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M368.4 80.0h7.2\" stroke=\"#fff\" stroke-width=\"1.9\"/><text x=\"75\" y=\"160\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">carbon-14</text><text x=\"75\" y=\"188\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">6 protons</text><text x=\"75\" y=\"216\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">8 neutrons</text><text x=\"238\" y=\"160\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">nitrogen-14</text><text x=\"238\" y=\"188\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">7 protons</text><text x=\"238\" y=\"216\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">7 neutrons</text><text x=\"372\" y=\"160\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">beta</text><text x=\"372\" y=\"188\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">electron</text></svg>",
    "alt": "In beta decay a neutron in carbon-14 turns into a proton and an electron. The electron leaves. The nucleus is now nitrogen-14.",
    "label": "Beta decay: the ringed neutron becomes a proton"
   }
  ],
  "example": {
   "spec": [
    "7.8"
   ],
   "ask": "Uranium‑235 absorbs a neutron and splits. Find x, the number of neutrons given out.",
   "eq": "<span class=\"tn-eq\"><span class=\"tn-nu\"><span><i>235</i><i>92</i></span>U</span> + <span class=\"tn-nu\"><span><i>1</i><i>0</i></span>n</span> → <span class=\"tn-nu\"><span><i>141</i><i>56</i></span>Ba</span> + <span class=\"tn-nu\"><span><i>92</i><i>36</i></span>Kr</span> + x<span class=\"tn-nu\"><span><i>1</i><i>0</i></span>n</span></span>",
   "lines": [
    [
     "235 + 1",
     "141 + 92 + x"
    ],
    [
     "236",
     "233 + x"
    ],
    [
     "x",
     "<b>3</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Beta is written with 1 at the bottom.",
    "right": "It is <b>−1</b>, because an electron has a charge of −1."
   },
   {
    "wrong": "Alpha is written with 2 at the top and 4 at the bottom.",
    "right": "<b>4 at the top</b> (2 protons + 2 neutrons) and <b>2 at the bottom</b> (2 protons)."
   },
   {
    "wrong": "“A neutron turns into a proton”, when asked how the numbers change.",
    "right": "<b>Protons increase by 1</b> and <b>neutrons decrease by 1</b>. So the atomic number increases by 1 and the mass number stays the same."
   }
  ]
 },
 {
  "star": "S55",
  "name": "Activity and half-life",
  "definitions": [
   {
    "id": "random",
    "term": "Random decay",
    "q": "Radioactive decay is random. What does that mean?",
    "text": "It is <mark>not possible</mark> to know when a nucleus will decay, or which nucleus will decay next."
   },
   {
    "id": "activity",
    "term": "Activity",
    "q": "What is activity?",
    "text": "The number of nuclei that decay <mark>each second</mark> in a radioactive source, measured in becquerels (Bq).",
    "not": "Giving the unit as counts per second"
   },
   {
    "id": "half-life",
    "term": "Half-life",
    "q": "What does half-life mean?",
    "text": "The time taken for the activity of a radioactive sample to <mark>halve</mark>. It is also the time taken for half of its radioactive nuclei to decay.",
    "not": "“Half the time it takes to decay”"
   }
  ],
  "formulas": [
   {
    "eq": "number of half-lives = time ÷ half-life",
    "where": "time and half-life in the same unit"
   }
  ],
  "notes": [
   {
    "spec": [
     "7.11"
    ],
    "html": "As nuclei decay, fewer unstable nuclei are left. So fewer decay each second, and the activity decreases."
   },
   {
    "spec": [
     "7.12"
    ],
    "html": "Each radioactive isotope has its own half-life. It stays the same, however much of the isotope is left."
   },
   {
    "spec": [
     "7.13"
    ],
    "html": "<b>From a graph:</b> halve the starting activity, go across to the curve, then down to the time axis. Here 640 Bq halves to 320 Bq in 5 minutes, so the half-life is 5 minutes. From any other starting point, subtract the starting time."
   },
   {
    "spec": [
     "7.13"
    ],
    "html": "If the readings include background, subtract it before you halve."
   },
   {
    "spec": [
     "7.1"
    ],
    "html": "Units: activity in Bq, distance in cm, and time in s, min or h."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg class=\"tall\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 314\" role=\"img\" aria-label=\"Activity against time. It decreases from 640 to 320 becquerels in 5 minutes, to 160 in 10 minutes and to 80 in 15 minutes.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7grp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7grn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7gre\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7gra\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M84.0 29.28000000000003L84.0 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M99.8 29.28000000000003L99.8 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M115.6 29.28000000000003L115.6 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M131.4 29.28000000000003L131.4 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M147.2 29.28000000000003L147.2 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M163.0 29.28000000000003L163.0 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M178.8 29.28000000000003L178.8 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M194.60000000000002 29.28000000000003L194.60000000000002 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M210.4 29.28000000000003L210.4 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M226.20000000000002 29.28000000000003L226.20000000000002 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M242.0 29.28000000000003L242.0 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M257.8 29.28000000000003L257.8 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M273.6 29.28000000000003L273.6 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M289.4 29.28000000000003L289.4 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M305.20000000000005 29.28000000000003L305.20000000000005 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M321.0 29.28000000000003L321.0 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M336.8 29.28000000000003L336.8 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M352.6 29.28000000000003L352.6 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M368.40000000000003 29.28000000000003L368.40000000000003 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M384.2 29.28000000000003L384.2 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M400.0 29.28000000000003L400.0 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 252.0L400.0 252.0\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 238.08L400.0 238.08\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 224.16L400.0 224.16\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 210.24L400.0 210.24\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 196.32L400.0 196.32\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 182.4L400.0 182.4\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 168.48000000000002L400.0 168.48000000000002\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 154.56L400.0 154.56\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 140.64000000000001L400.0 140.64000000000001\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 126.72000000000001L400.0 126.72000000000001\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 112.80000000000001L400.0 112.80000000000001\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 98.88000000000002L400.0 98.88000000000002\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 84.96000000000001L400.0 84.96000000000001\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 71.04000000000002L400.0 71.04000000000002\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 57.120000000000005L400.0 57.120000000000005\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 43.20000000000002L400.0 43.20000000000002\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 29.28000000000003L400.0 29.28000000000003\" stroke=\"#DCE4F0\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M84.0 29.28000000000003L84.0 252.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><path d=\"M84.0 252.0L400.0 252.0\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><text x=\"84.0\" y=\"276.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">0</text><text x=\"163.0\" y=\"276.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">5</text><text x=\"242.0\" y=\"276.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">10</text><text x=\"321.0\" y=\"276.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">15</text><text x=\"400.0\" y=\"276.0\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">20</text><text x=\"77\" y=\"259.0\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">0</text><text x=\"77\" y=\"231.16\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">80</text><text x=\"77\" y=\"203.32\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">160</text><text x=\"77\" y=\"175.48000000000002\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">240</text><text x=\"77\" y=\"147.64000000000001\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">320</text><text x=\"77\" y=\"119.80000000000001\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">400</text><text x=\"77\" y=\"91.96000000000001\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">480</text><text x=\"77\" y=\"64.12\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">560</text><text x=\"77\" y=\"36.28000000000003\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">640</text><path d=\"M84.0 140.64000000000001L163.0 140.64000000000001\" stroke=\"#B84E00\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M163.0 140.64000000000001L163.0 252.0\" stroke=\"#B84E00\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 5\"/><circle cx=\"163.0\" cy=\"140.64000000000001\" r=\"5.5\" fill=\"#B84E00\"/><path d=\"M84.0 196.32L242.0 196.32\" stroke=\"#B84E00\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M242.0 196.32L242.0 252.0\" stroke=\"#B84E00\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 5\"/><circle cx=\"242.0\" cy=\"196.32\" r=\"5.5\" fill=\"#B84E00\"/><path d=\"M84.0 224.16L321.0 224.16\" stroke=\"#B84E00\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M321.0 224.16L321.0 252.0\" stroke=\"#B84E00\" stroke-width=\"2.4\" fill=\"none\" stroke-dasharray=\"6 5\"/><circle cx=\"321.0\" cy=\"224.16\" r=\"5.5\" fill=\"#B84E00\"/><path d=\"M84.0 29.3L87.2 35.4L90.3 41.3L93.5 47.1L96.6 52.7L99.8 58.1L103.0 63.4L106.1 68.6L109.3 73.6L112.4 78.5L115.6 83.2L118.8 87.8L121.9 92.3L125.1 96.7L128.2 100.9L131.4 105.1L134.6 109.1L137.7 113.0L140.9 116.8L144.0 120.5L147.2 124.1L150.4 127.6L153.5 131.0L156.7 134.3L159.8 137.5L163.0 140.6L166.2 143.7L169.3 146.6L172.5 149.5L175.6 152.3L178.8 155.1L182.0 157.7L185.1 160.3L188.3 162.8L191.4 165.2L194.6 167.6L197.8 169.9L200.9 172.2L204.1 174.3L207.2 176.5L210.4 178.5L213.6 180.5L216.7 182.5L219.9 184.4L223.0 186.2L226.2 188.0L229.4 189.8L232.5 191.5L235.7 193.1L238.8 194.8L242.0 196.3L245.2 197.8L248.3 199.3L251.5 200.8L254.6 202.2L257.8 203.5L261.0 204.9L264.1 206.1L267.3 207.4L270.4 208.6L273.6 209.8L276.8 211.0L279.9 212.1L283.1 213.2L286.2 214.2L289.4 215.3L292.6 216.3L295.7 217.2L298.9 218.2L302.0 219.1L305.2 220.0L308.4 220.9L311.5 221.7L314.7 222.6L317.8 223.4L321.0 224.2L324.2 224.9L327.3 225.7L330.5 226.4L333.6 227.1L336.8 227.8L340.0 228.4L343.1 229.1L346.3 229.7L349.4 230.3L352.6 230.9L355.8 231.5L358.9 232.0L362.1 232.6L365.2 233.1L368.4 233.6L371.6 234.1L374.7 234.6L377.9 235.1L381.0 235.6L384.2 236.0L387.4 236.4L390.5 236.9L393.7 237.3L396.8 237.7L400.0 238.1\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.4\"/><text x=\"242.0\" y=\"304\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">Time (minutes)</text><text transform=\"translate(22 140.64000000000001) rotate(-90)\" text-anchor=\"middle\" font-size=\"20\" fill=\"var(--lt-ink)\">Activity (Bq)</text></svg>",
    "alt": "Activity against time. It decreases from 640 to 320 becquerels in 5 minutes, to 160 in 10 minutes and to 80 in 15 minutes.",
    "label": "The activity halves every 5 minutes"
   }
  ],
  "example": {
   "spec": [
    "7.13"
   ],
   "ask": "A source has an activity of 800 Bq and a half-life of 6 hours. Find its activity after 18 hours.",
   "lines": [
    [
     "number of half-lives",
     "time ÷ half‑life"
    ],
    [
     "",
     "18 ÷ 6"
    ],
    [
     "",
     "3"
    ]
   ],
   "end": "800 → 400 → 200 → <b>100 Bq</b>"
  },
  "mistakes": [
   {
    "wrong": "Half-life is the time for one nucleus to decay.",
    "right": "It is the time for the <b>activity</b> to halve, or for <b>half</b> of the nuclei to decay."
   },
   {
    "wrong": "The half-life is the halved activity, such as 320.",
    "right": "That is an activity in Bq. The half-life is the <b>time</b> it takes to get there."
   },
   {
    "wrong": "The points are joined with straight lines.",
    "right": "Draw <b>one smooth curve</b>."
   },
   {
    "wrong": "Points off the curve are “human error”.",
    "right": "Decay is <b>random</b>, so the count varies."
   }
  ]
 },
 {
  "star": "S56",
  "name": "Uses and dangers",
  "definitions": [
   {
    "id": "irradiation",
    "term": "Irradiation",
    "q": "What is irradiation?",
    "text": "When an object is <mark>exposed</mark> to radiation from a source outside it. The object does not become radioactive.",
    "eg": "sterilising medical equipment with gamma rays",
    "not": "Saying that the object becomes radioactive"
   },
   {
    "id": "contamination",
    "term": "Contamination",
    "q": "What is contamination?",
    "text": "When radioactive material gets <mark>on or in</mark> an object or a person. It keeps giving out radiation until it is removed or it decays.",
    "eg": "breathing in radon gas"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "7.14"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Use</th><th>Type</th><th>Why it works</th></tr><tr><th>Medical tracer</th><td>gamma</td><td>It passes out of the body to a detector. A short half‑life means the activity in the body soon decreases.</td></tr><tr><th>Treating cancer</th><td>gamma</td><td>It kills cancer cells.</td></tr><tr><th>Sterilising</th><td>gamma</td><td>It passes through the packaging and kills bacteria on medical equipment or food.</td></tr><tr><th>Checking paper thickness</th><td>beta</td><td>Thicker paper absorbs more beta.</td></tr><tr><th>Smoke alarm</th><td>alpha</td><td>Smoke absorbs alpha, so the alarm sounds.</td></tr></table>"
   },
   {
    "spec": [
     "7.15"
    ],
    "html": "Irradiation stops when you move away from the source. It does not make an object radioactive. Contamination goes on until the material is removed or has decayed."
   },
   {
    "spec": [
     "7.16"
    ],
    "html": "Radiation ionises atoms in cells. This can kill cells, damage tissue or cause <b>mutations</b>, which can lead to cancer. Alpha is the most dangerous inside the body, because it is the most ionising. Outside the body it does little harm, because skin or a few cm of air stops it."
   },
   {
    "spec": [
     "7.16"
    ],
    "html": "To reduce the risk, use tongs, keep your distance, keep the time short and use shielding."
   },
   {
    "spec": [
     "7.16"
    ],
    "html": "Some nuclear waste stays radioactive for thousands of years. It is sealed in containers that don’t corrode, then stored deep underground, away from water supplies and people."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 244\" role=\"img\" aria-label=\"Gamma radiation from a source passes through a sealed pack with a syringe inside, and out of the other side\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7stp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7stn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7ste\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7sta\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"12\" y=\"40\" width=\"52\" height=\"134\" rx=\"6\" fill=\"#5E687B\"/><rect x=\"64\" y=\"50\" width=\"8\" height=\"114\" rx=\"2\" fill=\"#E69F00\"/><rect x=\"180\" y=\"14\" width=\"136\" height=\"188\" rx=\"8\" fill=\"#EAF1FC\" stroke=\"#70809A\" stroke-width=\"2\"/><rect x=\"191\" y=\"25\" width=\"114\" height=\"166\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#70809A\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\"/><path d=\"M78 51q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0\" fill=\"none\" stroke=\"#7A3E9D\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M78 104q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0\" fill=\"none\" stroke=\"#7A3E9D\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M78 157q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0q6.0 -11.200000000000001 12.0 0q6.0 11.200000000000001 12.0 0\" fill=\"none\" stroke=\"#7A3E9D\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><g transform=\"translate(248 112) rotate(90) scale(.86)\"><rect x=\"-52\" y=\"-13\" width=\"78\" height=\"26\" rx=\"3\" fill=\"#D9E6FA\" stroke=\"#5E687B\" stroke-width=\"2\"/><rect x=\"-26\" y=\"-12\" width=\"7\" height=\"24\" rx=\"1.5\" fill=\"#39465C\"/><rect x=\"-86\" y=\"-4\" width=\"60\" height=\"8\" fill=\"#8A93A6\"/><rect x=\"-92\" y=\"-15\" width=\"8\" height=\"30\" rx=\"2.5\" fill=\"#5E687B\"/><rect x=\"-57\" y=\"-20\" width=\"7\" height=\"40\" rx=\"2.5\" fill=\"#5E687B\"/><path d=\"M-10 -12v9\" stroke=\"#5E687B\" stroke-width=\"1.8\"/><path d=\"M0 -12v9\" stroke=\"#5E687B\" stroke-width=\"1.8\"/><path d=\"M10 -12v9\" stroke=\"#5E687B\" stroke-width=\"1.8\"/><path d=\"M20 -12v9\" stroke=\"#5E687B\" stroke-width=\"1.8\"/><path d=\"M26 -6L36 -3.500V3.500L26 6Z\" fill=\"#5E687B\"/><path d=\"M36 0H78\" stroke=\"#5E687B\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></g><text x=\"38\" y=\"198\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">gamma</text><text x=\"38\" y=\"222\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">source</text><text x=\"248\" y=\"232\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">syringe in a sealed pack</text></svg>",
    "alt": "Gamma radiation from a source passes through a sealed pack with a syringe inside, and out of the other side",
    "label": "Sterilising a syringe with gamma"
   }
  ],
  "mistakes": [
   {
    "wrong": "Contamination and irradiation are swapped.",
    "right": "Contamination: the <b>material</b> gets on or in you. Irradiation: only the <b>radiation</b> reaches you."
   },
   {
    "wrong": "“Gamma is very penetrating”, and nothing more.",
    "right": "Finish the reason: “so it passes <b>out of the body</b> and can be <b>detected</b>”."
   },
   {
    "wrong": "Wear a lab coat to stay safe.",
    "right": "Use <b>tongs</b>, or keep the source in a <b>lead-lined box</b>."
   }
  ]
 },
 {
  "star": "S57",
  "name": "Fission",
  "definitions": [
   {
    "id": "fission",
    "term": "Nuclear fission",
    "q": "What is nuclear fission?",
    "text": "A large nucleus <mark>splits</mark> into two smaller daughter nuclei, releasing neutrons and energy.",
    "not": "“Daughter cells”, or “atom” instead of “nucleus”"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "7.18"
    ],
    "html": "A uranium‑235 nucleus <b>absorbs</b> a neutron. This makes it unstable, so it <b>splits</b>."
   },
   {
    "spec": [
     "7.19"
    ],
    "html": "It makes two smaller <b>daughter nuclei</b>, which are radioactive, and two or three neutrons."
   },
   {
    "spec": [
     "7.18"
    ],
    "html": "The energy released is mostly in the <b>kinetic</b> energy store of these fission products."
   },
   {
    "spec": [
     "7.17"
    ],
    "html": "Fission, fusion and radioactive decay can all be a source of energy."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 250\" role=\"img\" aria-label=\"A uranium-235 nucleus absorbs a neutron, then splits into two daughter nuclei and three neutrons\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7fip\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7fin\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7fie\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7fia\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"16.0\" cy=\"110.0\" r=\"7\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M28 110L62 110\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7fia)\"/><circle cx=\"133.0\" cy=\"52.3\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"121.4\" cy=\"57.3\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"110.0\" cy=\"62.3\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"131.4\" cy=\"64.9\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"152.9\" cy=\"66.3\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"98.8\" cy=\"67.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"119.9\" cy=\"69.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"141.7\" cy=\"71.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"87.7\" cy=\"72.9\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"108.9\" cy=\"74.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"130.2\" cy=\"77.0\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"76.2\" cy=\"77.9\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"152.1\" cy=\"78.5\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"97.8\" cy=\"79.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"119.1\" cy=\"81.7\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"140.2\" cy=\"83.6\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"86.4\" cy=\"85.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"107.9\" cy=\"87.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"129.2\" cy=\"88.9\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"75.1\" cy=\"90.3\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"150.5\" cy=\"90.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"96.6\" cy=\"92.0\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"118.0\" cy=\"93.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"139.3\" cy=\"96.3\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"85.0\" cy=\"97.3\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"160.8\" cy=\"97.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"106.9\" cy=\"99.3\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"128.2\" cy=\"101.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"73.9\" cy=\"102.6\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"149.3\" cy=\"102.9\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"95.5\" cy=\"104.5\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"171.0\" cy=\"104.6\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"116.6\" cy=\"106.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"138.3\" cy=\"108.3\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"159.8\" cy=\"109.6\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"84.3\" cy=\"109.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"105.7\" cy=\"111.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"127.4\" cy=\"113.6\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"148.2\" cy=\"114.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"72.7\" cy=\"115.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"94.3\" cy=\"116.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"116.0\" cy=\"118.5\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"137.4\" cy=\"120.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"83.3\" cy=\"122.0\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"158.6\" cy=\"122.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"104.5\" cy=\"123.6\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"125.6\" cy=\"125.6\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"71.9\" cy=\"127.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"147.5\" cy=\"127.4\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"93.4\" cy=\"128.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"114.8\" cy=\"130.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"136.2\" cy=\"132.5\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"82.2\" cy=\"133.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"157.8\" cy=\"134.4\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"103.6\" cy=\"136.0\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"125.0\" cy=\"137.8\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"146.4\" cy=\"139.6\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"92.4\" cy=\"141.2\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"113.9\" cy=\"142.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"135.2\" cy=\"144.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"81.1\" cy=\"146.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"156.7\" cy=\"146.6\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"102.5\" cy=\"148.3\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"124.0\" cy=\"149.8\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"145.4\" cy=\"152.0\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"91.3\" cy=\"153.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"112.6\" cy=\"155.1\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"134.1\" cy=\"157.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"101.7\" cy=\"160.6\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"122.8\" cy=\"162.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><path d=\"M180 110L214 110\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7fia)\"/><circle cx=\"263.9\" cy=\"26.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"282.7\" cy=\"37.0\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"295.2\" cy=\"37.1\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"270.1\" cy=\"37.2\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"257.5\" cy=\"37.2\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"245.1\" cy=\"37.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"276.5\" cy=\"47.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"288.9\" cy=\"47.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"263.9\" cy=\"48.0\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"251.5\" cy=\"48.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"238.9\" cy=\"48.2\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"295.4\" cy=\"58.6\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"282.7\" cy=\"58.6\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"270.3\" cy=\"58.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"257.8\" cy=\"58.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"245.2\" cy=\"59.0\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"289.0\" cy=\"69.3\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"276.6\" cy=\"69.5\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"264.1\" cy=\"69.7\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"239.0\" cy=\"69.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"251.6\" cy=\"69.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"295.4\" cy=\"79.9\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"282.9\" cy=\"80.2\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"270.5\" cy=\"80.4\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"257.9\" cy=\"80.5\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"245.3\" cy=\"80.5\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"289.3\" cy=\"90.8\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"276.7\" cy=\"91.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"264.2\" cy=\"91.2\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"251.7\" cy=\"91.3\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"276.3\" cy=\"131.2\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"265.2\" cy=\"137.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"286.9\" cy=\"137.8\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"254.2\" cy=\"142.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"275.9\" cy=\"143.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"297.5\" cy=\"144.5\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"243.2\" cy=\"148.9\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"264.8\" cy=\"149.6\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"286.4\" cy=\"150.4\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"308.1\" cy=\"151.4\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"253.8\" cy=\"155.5\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"275.3\" cy=\"156.2\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"296.9\" cy=\"157.1\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"242.9\" cy=\"161.4\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"264.5\" cy=\"162.1\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"285.9\" cy=\"162.9\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"253.5\" cy=\"168.0\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"275.0\" cy=\"168.8\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"296.7\" cy=\"169.6\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"242.4\" cy=\"173.9\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"264.1\" cy=\"174.7\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"285.6\" cy=\"175.4\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"253.1\" cy=\"180.5\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"274.7\" cy=\"181.3\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"263.7\" cy=\"187.2\" r=\"6.6\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"285.3\" cy=\"188.0\" r=\"6.6\" fill=\"url(#n7fip)\" stroke=\"#fff\" stroke-width=\"0.5\"/><path d=\"M316 94.6L372 66\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7fia)\"/><circle cx=\"386.0\" cy=\"60.3\" r=\"7\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M316 110.0L372 110\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7fia)\"/><circle cx=\"386.0\" cy=\"110.0\" r=\"7\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M316 125.4L372 154\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7fia)\"/><circle cx=\"386.0\" cy=\"159.7\" r=\"7\" fill=\"url(#n7fin)\" stroke=\"#fff\" stroke-width=\"0.6\"/><text x=\"4\" y=\"40\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">neutron</text><path d=\"M16 47L16 100\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"118\" y=\"194\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">uranium-235</text><text x=\"118\" y=\"222\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">nucleus</text><text x=\"272\" y=\"232\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">daughter nuclei</text><text x=\"416\" y=\"196\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">neutrons</text></svg>",
    "alt": "A uranium-235 nucleus absorbs a neutron, then splits into two daughter nuclei and three neutrons",
    "label": "Fission of uranium-235"
   }
  ],
  "mistakes": [
   {
    "wrong": "The atom splits.",
    "right": "The <b>nucleus</b> splits."
   },
   {
    "wrong": "The neutron hits the nucleus.",
    "right": "The neutron is <b>absorbed</b> by the nucleus."
   },
   {
    "wrong": "Coal or gas is a nuclear fuel.",
    "right": "The fuel is <b>uranium‑235</b>."
   }
  ]
 },
 {
  "star": "S58",
  "name": "Chain reactions and reactors",
  "definitions": [
   {
    "id": "chain-reaction",
    "term": "Chain reaction",
    "q": "What is a chain reaction?",
    "text": "Neutrons released by one fission are <mark>absorbed</mark> by other uranium nuclei. These nuclei then undergo fission and release more neutrons, so the reaction keeps going."
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "7.20"
    ],
    "html": "One fission gives out two or three neutrons. If other uranium‑235 nuclei absorb them, those nuclei split too, and the reaction keeps going."
   },
   {
    "spec": [
     "7.21"
    ],
    "html": "The <b>fuel rods</b> contain uranium‑235, which undergoes fission."
   },
   {
    "spec": [
     "7.21"
    ],
    "html": "The <b>moderator</b> (water or graphite) <b>slows neutrons down</b>. Uranium‑235 absorbs slow neutrons more easily than fast ones."
   },
   {
    "spec": [
     "7.21"
    ],
    "html": "The <b>control rods</b> (boron) <b>absorb neutrons</b>. Lowering them leaves fewer neutrons to cause fission, so the rate of fission decreases."
   },
   {
    "spec": [
     "7.22"
    ],
    "html": "The <b>shielding</b> (thick concrete) <b>absorbs</b> neutrons and gamma rays, so they don’t escape from the reactor and harm people."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg class=\"tall\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 338\" role=\"img\" aria-label=\"A uranium-235 nucleus absorbs a neutron and splits into two daughter nuclei and three neutrons. Two of the neutrons are absorbed by other uranium-235 nuclei, which split in the same way.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7chp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7chn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7che\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7cha\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"12.0\" cy=\"150.0\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M20 150L34 150\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"90.1\" cy=\"121.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"80.2\" cy=\"122.3\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"70.3\" cy=\"122.9\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"60.5\" cy=\"123.5\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"50.6\" cy=\"124.1\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"85.5\" cy=\"130.5\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"75.7\" cy=\"131.0\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"65.9\" cy=\"131.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"56.1\" cy=\"132.2\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"46.2\" cy=\"132.9\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"91.0\" cy=\"138.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"81.2\" cy=\"139.3\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"71.4\" cy=\"140.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"61.5\" cy=\"140.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"51.8\" cy=\"141.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"42.0\" cy=\"141.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"96.6\" cy=\"146.7\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"86.7\" cy=\"147.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"76.8\" cy=\"148.1\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"67.1\" cy=\"148.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"57.3\" cy=\"149.2\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"47.6\" cy=\"149.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"92.2\" cy=\"155.5\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"82.4\" cy=\"156.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"72.5\" cy=\"156.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"62.6\" cy=\"157.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"52.8\" cy=\"157.8\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"43.0\" cy=\"158.5\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"87.8\" cy=\"164.3\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"77.9\" cy=\"164.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"68.2\" cy=\"165.3\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"58.4\" cy=\"165.9\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"48.5\" cy=\"166.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"38.8\" cy=\"167.5\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"83.4\" cy=\"173.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"73.5\" cy=\"173.5\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"63.7\" cy=\"174.2\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"53.9\" cy=\"174.9\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"79.0\" cy=\"181.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"69.1\" cy=\"182.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><path d=\"M103 150L119 150\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"151.2\" cy=\"111.4\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"142.1\" cy=\"111.6\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"133.0\" cy=\"111.9\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"156.1\" cy=\"119.1\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"146.9\" cy=\"119.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"137.8\" cy=\"119.7\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"128.7\" cy=\"119.9\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"151.7\" cy=\"127.1\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"142.6\" cy=\"127.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"133.5\" cy=\"127.7\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"124.3\" cy=\"128.0\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"147.4\" cy=\"135.1\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"138.3\" cy=\"135.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"129.2\" cy=\"135.7\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"143.2\" cy=\"143.2\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"134.0\" cy=\"143.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"131.8\" cy=\"161.2\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"140.8\" cy=\"163.0\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"149.7\" cy=\"164.8\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"125.8\" cy=\"168.1\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"134.8\" cy=\"169.9\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"143.7\" cy=\"171.6\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"152.6\" cy=\"173.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"128.7\" cy=\"176.7\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"137.7\" cy=\"178.5\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"146.6\" cy=\"180.3\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"155.6\" cy=\"182.0\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"131.7\" cy=\"185.4\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"140.6\" cy=\"187.1\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><path d=\"M162 140L196 92\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"202.0\" cy=\"83.0\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M208 76L217 69\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><path d=\"M166 150L196 150\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"207.0\" cy=\"150.0\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M162 160L196 216\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"202.0\" cy=\"225.0\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M208 232L217 239\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"248.0\" cy=\"22.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"272.9\" cy=\"29.7\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"263.1\" cy=\"30.2\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"253.2\" cy=\"31.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"243.4\" cy=\"31.6\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"233.9\" cy=\"32.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"224.1\" cy=\"33.2\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"278.4\" cy=\"37.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"268.5\" cy=\"38.5\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"258.8\" cy=\"39.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"249.0\" cy=\"39.7\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"239.4\" cy=\"40.5\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"229.6\" cy=\"41.3\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"219.7\" cy=\"42.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"274.0\" cy=\"46.5\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"264.1\" cy=\"47.3\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"254.6\" cy=\"48.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"245.0\" cy=\"48.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"235.2\" cy=\"49.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"225.3\" cy=\"50.2\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"215.6\" cy=\"51.1\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"279.5\" cy=\"54.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"269.7\" cy=\"55.4\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"259.9\" cy=\"56.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"250.3\" cy=\"56.9\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"240.6\" cy=\"57.6\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"230.9\" cy=\"58.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"221.2\" cy=\"59.2\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"275.1\" cy=\"63.6\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"265.4\" cy=\"64.3\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"255.7\" cy=\"65.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"245.9\" cy=\"65.9\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"236.3\" cy=\"66.4\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"226.5\" cy=\"67.5\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"270.9\" cy=\"72.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"261.0\" cy=\"73.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"251.1\" cy=\"74.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"241.3\" cy=\"74.8\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"266.4\" cy=\"81.2\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"256.6\" cy=\"82.2\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><path d=\"M284 52L301 52\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"313.3\" cy=\"11.8\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"322.3\" cy=\"13.5\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"331.2\" cy=\"15.2\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"307.3\" cy=\"18.6\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"316.3\" cy=\"20.3\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"325.2\" cy=\"22.1\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"334.1\" cy=\"23.8\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"310.2\" cy=\"27.2\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"319.2\" cy=\"28.9\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"328.1\" cy=\"30.7\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"337.1\" cy=\"32.5\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"313.2\" cy=\"35.8\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"322.1\" cy=\"37.5\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"331.1\" cy=\"39.3\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"316.1\" cy=\"44.4\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"325.1\" cy=\"46.2\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"320.1\" cy=\"58.6\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"327.1\" cy=\"64.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"318.5\" cy=\"67.6\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"334.1\" cy=\"70.2\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"309.9\" cy=\"70.7\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"325.5\" cy=\"73.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"317.0\" cy=\"76.6\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"332.5\" cy=\"79.2\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"308.4\" cy=\"79.7\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"324.0\" cy=\"82.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"315.4\" cy=\"85.6\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"331.0\" cy=\"88.2\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"322.5\" cy=\"91.3\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><path d=\"M346 40.1L388 18\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"401.0\" cy=\"11.2\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M346 52.0L388 52\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"401.0\" cy=\"52.0\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M346 63.9L388 86\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"401.0\" cy=\"92.8\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><circle cx=\"244.5\" cy=\"223.0\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"261.4\" cy=\"223.2\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"235.8\" cy=\"227.7\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"252.9\" cy=\"228.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"269.9\" cy=\"228.3\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"227.2\" cy=\"232.5\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"244.3\" cy=\"232.9\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"261.3\" cy=\"233.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"235.7\" cy=\"237.6\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"252.7\" cy=\"237.8\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"269.8\" cy=\"238.2\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"227.1\" cy=\"242.3\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"244.2\" cy=\"242.6\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"261.2\" cy=\"243.0\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"278.3\" cy=\"243.1\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"235.7\" cy=\"247.4\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"252.6\" cy=\"247.8\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"269.7\" cy=\"247.9\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"227.0\" cy=\"252.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"244.2\" cy=\"252.5\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"261.0\" cy=\"252.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"278.1\" cy=\"253.0\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"218.5\" cy=\"256.7\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"235.5\" cy=\"257.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"252.5\" cy=\"257.5\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"269.5\" cy=\"257.7\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"226.9\" cy=\"261.9\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"243.9\" cy=\"262.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"260.9\" cy=\"262.6\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"278.1\" cy=\"262.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"235.3\" cy=\"266.8\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"252.4\" cy=\"267.2\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"269.4\" cy=\"267.6\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"226.7\" cy=\"271.7\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"243.7\" cy=\"271.9\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"260.8\" cy=\"272.3\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"235.1\" cy=\"276.8\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"252.2\" cy=\"277.0\" r=\"5.2\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"243.6\" cy=\"281.8\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"260.6\" cy=\"282.1\" r=\"5.2\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><path d=\"M284 252L301 252\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"330.3\" cy=\"212.1\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"321.5\" cy=\"214.7\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"312.8\" cy=\"217.3\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"336.9\" cy=\"218.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"328.2\" cy=\"221.0\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"319.5\" cy=\"223.6\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"310.8\" cy=\"226.2\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"334.8\" cy=\"227.2\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"302.0\" cy=\"228.8\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"326.1\" cy=\"229.9\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"317.4\" cy=\"232.5\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"308.7\" cy=\"235.1\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"332.8\" cy=\"236.1\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"324.1\" cy=\"238.8\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"315.3\" cy=\"241.3\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"330.7\" cy=\"245.0\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"315.2\" cy=\"264.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"331.0\" cy=\"265.2\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"307.2\" cy=\"268.6\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"322.9\" cy=\"269.3\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"338.7\" cy=\"270.3\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"314.8\" cy=\"273.6\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"330.5\" cy=\"274.3\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"306.7\" cy=\"277.8\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"322.4\" cy=\"278.5\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"314.4\" cy=\"282.7\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"330.2\" cy=\"283.4\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"322.1\" cy=\"287.6\" r=\"4.8\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.5\"/><circle cx=\"329.8\" cy=\"292.4\" r=\"4.8\" fill=\"url(#n7chp)\" stroke=\"#fff\" stroke-width=\"0.5\"/><path d=\"M346 240.1L388 218\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"401.0\" cy=\"211.2\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M346 252.0L388 252\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"401.0\" cy=\"252.0\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><path d=\"M346 263.9L388 286\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7cha)\"/><circle cx=\"401.0\" cy=\"292.8\" r=\"7\" fill=\"url(#n7chn)\" stroke=\"#fff\" stroke-width=\"0.6\"/><text x=\"2\" y=\"100\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">neutron</text><path d=\"M12 107L12 140\" stroke=\"var(--lt-edge)\" stroke-width=\"1.6\" fill=\"none\" /><text x=\"70\" y=\"212\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">uranium-235</text><text x=\"280\" y=\"117\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">uranium-235</text><text x=\"264\" y=\"326\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">uranium-235</text><text x=\"416\" y=\"326\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">daughter nuclei</text></svg>",
    "alt": "A uranium-235 nucleus absorbs a neutron and splits into two daughter nuclei and three neutrons. Two of the neutrons are absorbed by other uranium-235 nuclei, which split in the same way.",
    "label": "A chain reaction"
   },
   {
    "after": 5,
    "svg": "<svg class=\"tall\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 345\" role=\"img\" aria-label=\"A nuclear reactor: fuel rods and control rods in the moderator, with thick concrete shielding around it\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7rep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7ren\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7ree\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7rea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M126 62H416V336H126Z\" fill=\"#B7BBC2\" stroke=\"#6E7683\" stroke-width=\"1.6\"/><path d=\"M160 92H398V306H160Z\" fill=\"#CFE6F7\" stroke=\"#5B7C98\" stroke-width=\"2\"/><rect x=\"204\" y=\"61\" width=\"18\" height=\"34\" fill=\"#E9EDF3\"/><rect x=\"250\" y=\"61\" width=\"18\" height=\"34\" fill=\"#E9EDF3\"/><rect x=\"296\" y=\"61\" width=\"18\" height=\"34\" fill=\"#E9EDF3\"/><rect x=\"342\" y=\"61\" width=\"18\" height=\"34\" fill=\"#E9EDF3\"/><rect x=\"182\" y=\"140\" width=\"16\" height=\"150\" rx=\"3\" fill=\"#E69F00\" stroke=\"#8A5F00\" stroke-width=\"1.3\"/><rect x=\"228\" y=\"140\" width=\"16\" height=\"150\" rx=\"3\" fill=\"#E69F00\" stroke=\"#8A5F00\" stroke-width=\"1.3\"/><rect x=\"274\" y=\"140\" width=\"16\" height=\"150\" rx=\"3\" fill=\"#E69F00\" stroke=\"#8A5F00\" stroke-width=\"1.3\"/><rect x=\"320\" y=\"140\" width=\"16\" height=\"150\" rx=\"3\" fill=\"#E69F00\" stroke=\"#8A5F00\" stroke-width=\"1.3\"/><rect x=\"366\" y=\"140\" width=\"16\" height=\"150\" rx=\"3\" fill=\"#E69F00\" stroke=\"#8A5F00\" stroke-width=\"1.3\"/><rect x=\"207\" y=\"14\" width=\"12\" height=\"190\" rx=\"2\" fill=\"#2B3446\"/><rect x=\"253\" y=\"14\" width=\"12\" height=\"190\" rx=\"2\" fill=\"#2B3446\"/><rect x=\"299\" y=\"14\" width=\"12\" height=\"190\" rx=\"2\" fill=\"#2B3446\"/><rect x=\"345\" y=\"14\" width=\"12\" height=\"190\" rx=\"2\" fill=\"#2B3446\"/><text x=\"2\" y=\"41\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">control rods</text><path d=\"M122 34L213 34\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"213\" cy=\"34\" r=\"4.5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"2\" y=\"125\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">moderator</text><path d=\"M110 118L174 118\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"174\" cy=\"118\" r=\"4.5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"2\" y=\"207\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">fuel rods</text><path d=\"M94 200L190 200\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"190\" cy=\"200\" r=\"4.5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><text x=\"2\" y=\"279\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">shielding</text><path d=\"M94 272L142 272\" stroke=\"var(--lt-ink)\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"142\" cy=\"272\" r=\"4.5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/></svg>",
    "alt": "A nuclear reactor: fuel rods and control rods in the moderator, with thick concrete shielding around it",
    "label": "Inside a reactor"
   }
  ],
  "mistakes": [
   {
    "wrong": "Control rods slow the neutrons down.",
    "right": "Control rods <b>absorb</b> neutrons. The <b>moderator</b> slows them."
   },
   {
    "wrong": "Shielding “protects people”.",
    "right": "Say how: it <b>absorbs</b> the <b>neutrons and gamma rays</b>."
   }
  ]
 },
 {
  "star": "S59",
  "name": "Fusion",
  "definitions": [
   {
    "id": "fusion",
    "term": "Nuclear fusion",
    "q": "What is nuclear fusion?",
    "text": "Two small nuclei <mark>join</mark> to make a larger nucleus, with a loss of mass and a release of energy.",
    "not": "“Atoms” instead of “nuclei”"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "7.24"
    ],
    "html": "The nuclei that are made have slightly less mass than the nuclei that joined. This loss of mass is released as energy."
   },
   {
    "spec": [
     "7.25"
    ],
    "html": "Fusion is the energy source for stars."
   },
   {
    "spec": [
     "7.26"
    ],
    "html": "Nuclei are positive, so they <b>repel</b> each other. At a very <b>high temperature</b> they move fast enough to get close and fuse. A very <b>high pressure</b> makes them collide more often."
   },
   {
    "spec": [
     "7.23"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Fission</th><th>Fusion</th></tr><tr><td>one large nucleus splits</td><td>small nuclei join</td></tr><tr><td>starts when a nucleus absorbs a neutron</td><td>needs very high temperature and pressure</td></tr><tr><td>makes radioactive daughter nuclei</td><td>makes helium, which is not radioactive</td></tr><tr><td>used in nuclear power stations</td><td>happens in stars</td></tr></table>"
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 206\" role=\"img\" aria-label=\"Two hydrogen nuclei join to make a helium nucleus and a neutron, and energy is released\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n7fup\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n7fun\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n7fue\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n7fua\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"27.1\" cy=\"39.5\" r=\"13\" fill=\"url(#n7fup)\" stroke=\"#fff\" stroke-width=\"1.0\"/><path d=\"M21.6 39.5h10.9M27.1 34.0v10.9\" stroke=\"#3A2600\" stroke-width=\"2.2\"/><circle cx=\"44.9\" cy=\"56.5\" r=\"13\" fill=\"url(#n7fun)\" stroke=\"#fff\" stroke-width=\"1.0\"/><circle cx=\"31.9\" cy=\"104.3\" r=\"13\" fill=\"url(#n7fun)\" stroke=\"#fff\" stroke-width=\"1.0\"/><circle cx=\"49.9\" cy=\"121.4\" r=\"13\" fill=\"url(#n7fun)\" stroke=\"#fff\" stroke-width=\"1.0\"/><circle cx=\"26.2\" cy=\"128.4\" r=\"13\" fill=\"url(#n7fup)\" stroke=\"#fff\" stroke-width=\"1.0\"/><path d=\"M20.7 128.4h10.9M26.2 122.9v10.9\" stroke=\"#3A2600\" stroke-width=\"2.2\"/><path d=\"M74 56L124 73\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7fua)\"/><path d=\"M74 110L124 93\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n7fua)\"/><circle cx=\"148.9\" cy=\"70.1\" r=\"13\" fill=\"url(#n7fup)\" stroke=\"#fff\" stroke-width=\"1.0\"/><path d=\"M143.4 70.1h10.9M148.9 64.6v10.9\" stroke=\"#3A2600\" stroke-width=\"2.2\"/><circle cx=\"173.4\" cy=\"73.1\" r=\"13\" fill=\"url(#n7fun)\" stroke=\"#fff\" stroke-width=\"1.0\"/><circle cx=\"158.6\" cy=\"92.9\" r=\"13\" fill=\"url(#n7fun)\" stroke=\"#fff\" stroke-width=\"1.0\"/><circle cx=\"183.1\" cy=\"95.8\" r=\"13\" fill=\"url(#n7fup)\" stroke=\"#fff\" stroke-width=\"1.0\"/><path d=\"M177.7 95.8h10.9M183.1 90.4v10.9\" stroke=\"#3A2600\" stroke-width=\"2.2\"/><text x=\"215\" y=\"90\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"24\">+</text><circle cx=\"252.0\" cy=\"83.0\" r=\"13\" fill=\"url(#n7fun)\" stroke=\"#fff\" stroke-width=\"1.0\"/><text x=\"289\" y=\"90\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"24\">+</text><text x=\"6\" y=\"166\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">hydrogen</text><text x=\"6\" y=\"194\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">nuclei</text><text x=\"162\" y=\"144\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">helium</text><text x=\"162\" y=\"172\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">nucleus</text><text x=\"254\" y=\"144\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">neutron</text><text x=\"310\" y=\"89\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">energy</text></svg>",
    "alt": "Two hydrogen nuclei join to make a helium nucleus and a neutron, and energy is released",
    "label": "Two hydrogen nuclei fuse"
   }
  ],
  "mistakes": [
   {
    "wrong": "Atoms or particles join.",
    "right": "<b>Nuclei</b> join."
   },
   {
    "wrong": "“Like charges repel”, and nothing more.",
    "right": "Say both: <b>nuclei are positive</b>, and like charges <b>repel</b>."
   },
   {
    "wrong": "Fusion needs “high energy”.",
    "right": "It needs a <b>high temperature</b>, so nuclei have enough <b>kinetic</b> energy to get close."
   }
  ]
 }
]};
