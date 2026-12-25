/* Waves notes: definitions, formulae, notes, diagrams and common mistakes, one section per star. One copy, read by the notes page and the topic notes map.
   Definitions agree with the mark points in data/definitions.json where it has the term; <mark> shows the key words. Mistakes come from released papers only. Built by tools/student/notes/waves.py: change the words there. */
(window.COSMOS_TOPIC_NOTES=window.COSMOS_TOPIC_NOTES||{})[3]={name:"Waves",sections:[
 {
  "star": "S22",
  "definitions": [
   {
    "id": "transverse",
    "term": "Transverse wave",
    "q": "What is a transverse wave?",
    "text": "A wave whose <mark>vibrations</mark> are <mark>at right angles (perpendicular)</mark> to the <mark>direction the wave travels</mark>.",
    "eg": "light and all other electromagnetic waves",
    "not": "“Perpendicular to the motion”"
   },
   {
    "id": "longitudinal",
    "term": "Longitudinal wave",
    "q": "What is a longitudinal wave?",
    "text": "A wave whose <mark>vibrations</mark> are <mark>parallel</mark> to the <mark>direction the wave travels</mark>.",
    "eg": "sound"
   },
   {
    "id": "amplitude",
    "term": "Amplitude",
    "q": "What is the amplitude of a wave?",
    "text": "The <mark>maximum displacement</mark> of a point on the wave from its <mark>rest position</mark>. On a diagram, it is the height from the middle line to a crest."
   },
   {
    "id": "wavelength",
    "term": "Wavelength",
    "q": "What is the wavelength of a wave?",
    "text": "The <mark>distance</mark> from one point on a wave to the <mark>same point on the next wave</mark>.",
    "eg": "from one crest to the next crest",
    "not": "“The length of the wave”"
   },
   {
    "id": "frequency",
    "term": "Frequency",
    "q": "What is the frequency of a wave?",
    "text": "The <mark>number of waves</mark> that pass a point <mark>each second</mark>, measured in hertz (Hz)."
   },
   {
    "id": "period",
    "term": "Time period",
    "q": "What is the time period of a wave?",
    "text": "The <mark>time taken</mark> for <mark>one complete wave</mark> to pass a point, measured in seconds."
   },
   {
    "id": "wavefront",
    "term": "Wavefront",
    "q": "What is a wavefront?",
    "text": "A line that <mark>joins points at the same stage</mark> of a wave. It is at right angles to the direction the wave travels.",
    "eg": "all the points along one crest of a water wave"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "3.4"
    ],
    "html": "A wave transfers <b>energy</b> and <b>information</b> from place to place. It does not transfer matter: each particle vibrates about the same position while the wave moves on."
   },
   {
    "spec": [
     "3.2",
     "3.3"
    ],
    "html": "Light and waves on the surface of water are transverse. Sound is longitudinal: the particles are close together in a <b>compression</b> and spread out in a <b>rarefaction</b>."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 176\" role=\"img\" aria-label=\"A transverse wave. The vibrations are up and down, at right angles to the direction the wave travels. The wavelength is from one crest to the next. The amplitude is from the middle to a crest.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3transversep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3transversen\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3transversee\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3transversea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M20 96L330 96\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M20.0 96.0L22.0 91.9L24.0 87.9L26.0 84.0L28.0 80.2L30.0 76.5L32.0 73.0L34.0 69.7L36.0 66.7L38.0 63.9L40.0 61.4L42.0 59.3L44.0 57.5L46.0 56.1L48.0 55.0L50.0 54.3L52.0 54.0L54.0 54.1L56.0 54.6L58.0 55.5L60.0 56.7L62.0 58.4L64.0 60.3L66.0 62.6L68.0 65.2L70.0 68.1L72.0 71.3L74.0 74.7L76.0 78.3L78.0 82.1L80.0 85.9L82.0 89.9L84.0 94.0L86.0 98.0L88.0 102.1L90.0 106.1L92.0 109.9L94.0 113.7L96.0 117.3L98.0 120.7L100.0 123.9L102.0 126.8L104.0 129.4L106.0 131.7L108.0 133.6L110.0 135.3L112.0 136.5L114.0 137.4L116.0 137.9L118.0 138.0L120.0 137.7L122.0 137.0L124.0 135.9L126.0 134.5L128.0 132.7L130.0 130.6L132.0 128.1L134.0 125.3L136.0 122.3L138.0 119.0L140.0 115.5L142.0 111.8L144.0 108.0L146.0 104.1L148.0 100.1L150.0 96.0L152.0 91.9L154.0 87.9L156.0 84.0L158.0 80.2L160.0 76.5L162.0 73.0L164.0 69.7L166.0 66.7L168.0 63.9L170.0 61.4L172.0 59.3L174.0 57.5L176.0 56.1L178.0 55.0L180.0 54.3L182.0 54.0L184.0 54.1L186.0 54.6L188.0 55.5L190.0 56.7L192.0 58.4L194.0 60.3L196.0 62.6L198.0 65.2L200.0 68.1L202.0 71.3L204.0 74.7L206.0 78.3L208.0 82.1L210.0 85.9L212.0 89.9L214.0 94.0L216.0 98.0L218.0 102.1L220.0 106.1L222.0 109.9L224.0 113.7L226.0 117.3L228.0 120.7L230.0 123.9L232.0 126.8L234.0 129.4L236.0 131.7L238.0 133.6L240.0 135.3L242.0 136.5L244.0 137.4L246.0 137.9L248.0 138.0L250.0 137.7L252.0 137.0L254.0 135.9L256.0 134.5L258.0 132.7L260.0 130.6L262.0 128.1L264.0 125.3L266.0 122.3L268.0 119.0L270.0 115.5L272.0 111.8L274.0 108.0L276.0 104.1L278.0 100.1L280.0 96.0L282.0 91.9L284.0 87.9L286.0 84.0L288.0 80.2L290.0 76.5L292.0 73.0L294.0 69.7L296.0 66.7L298.0 63.9L300.0 61.4L302.0 59.3L304.0 57.5L306.0 56.1L308.0 55.0L310.0 54.3L312.0 54.0L314.0 54.1L316.0 54.6L318.0 55.5L320.0 56.7L322.0 58.4L324.0 60.3L326.0 62.6L328.0 65.2L330.0 68.1\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M52.5 38L182.5 38\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3transversea)\" marker-end=\"url(#n3transversea)\"/><text x=\"117\" y=\"28\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">wavelength</text><path d=\"M312.5 94L312.5 56\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3transversea)\" marker-end=\"url(#n3transversea)\"/><text x=\"312\" y=\"40\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">amplitude</text><path d=\"M20 60L20 132\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3transversea)\" marker-end=\"url(#n3transversea)\"/><text x=\"12\" y=\"162\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">vibrations</text><path d=\"M250 155L338 155\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3transversea)\"/><text x=\"346\" y=\"162\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">travels</text></svg>",
    "alt": "A transverse wave. The vibrations are up and down, at right angles to the direction the wave travels. The wavelength is from one crest to the next. The amplitude is from the middle to a crest.",
    "label": "A transverse wave"
   },
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 160\" role=\"img\" aria-label=\"A longitudinal wave. The vibrations are backwards and forwards, parallel to the direction the wave travels. The wavelength is from one compression to the next.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3longitudinalp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3longitudinaln\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3longitudinale\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3longitudinala\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M24 44L24 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M34.4 44L34.4 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M41.9 44L41.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M47.5 44L47.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M52.0 44L52.0 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M55.8 44L55.8 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M59.4 44L59.4 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M62.8 44L62.8 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M66.2 44L66.2 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M69.9 44L69.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M74.0 44L74.0 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M78.7 44L78.7 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M84.5 44L84.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M91.6 44L91.6 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M100.8 44L100.8 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M112.5 44L112.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M126.5 44L126.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M140.9 44L140.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M153.1 44L153.1 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M162.1 44L162.1 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M168.6 44L168.6 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M173.6 44L173.6 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M177.8 44L177.8 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M181.5 44L181.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M184.9 44L184.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M188.3 44L188.3 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M191.8 44L191.8 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M195.7 44L195.7 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M200.0 44L200.0 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M205.2 44L205.2 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M211.5 44L211.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M219.5 44L219.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M229.8 44L229.8 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M242.6 44L242.6 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M257.1 44L257.1 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M270.9 44L270.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M281.6 44L281.6 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M289.3 44L289.3 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M295.0 44L295.0 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M299.6 44L299.6 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M303.5 44L303.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M307.0 44L307.0 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M310.4 44L310.4 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M313.9 44L313.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M317.5 44L317.5 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M321.6 44L321.6 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M326.2 44L326.2 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M331.9 44L331.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M338.9 44L338.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M347.9 44L347.9 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M359.3 44L359.3 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M373.1 44L373.1 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M387.6 44L387.6 104\" stroke=\"#0072B2\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M60 30L184 30\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3longitudinala)\" marker-end=\"url(#n3longitudinala)\"/><text x=\"122\" y=\"20\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">wavelength</text><text x=\"308\" y=\"126\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">compression</text><text x=\"122\" y=\"126\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">rarefaction</text><path d=\"M12 146L72 146\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3longitudinala)\" marker-end=\"url(#n3longitudinala)\"/><text x=\"82\" y=\"153\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">vibrations</text><path d=\"M250 146L338 146\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3longitudinala)\"/><text x=\"346\" y=\"153\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">travels</text></svg>",
    "alt": "A longitudinal wave. The vibrations are backwards and forwards, parallel to the direction the wave travels. The wavelength is from one compression to the next.",
    "label": "A longitudinal wave"
   }
  ],
  "mistakes": [
   {
    "wrong": "Measuring the amplitude from the top of a crest to the bottom of a trough.",
    "right": "Measure from the <b>middle</b> to a crest. Crest to trough is twice the amplitude."
   },
   {
    "wrong": "“A longitudinal wave moves parallel, and a transverse wave moves at right angles.”",
    "right": "It is the <b>vibrations</b> that are parallel, or at right angles, to the direction the wave travels."
   }
  ],
  "name": "Wave basics"
 },
 {
  "star": "S23",
  "definitions": [],
  "formulas": [
   {
    "eq": "wave speed = frequency × wavelength",
    "where": "v = f × λ"
   },
   {
    "eq": "frequency = 1 ÷ time period",
    "where": "f = 1 ÷ T"
   }
  ],
  "notes": [
   {
    "spec": [
     "3.5",
     "3.7"
    ],
    "html": "The frequency is the number of waves each second, and the wavelength is the length of each one. Multiply them to find how far the wave travels each second, which is its speed. This works for every wave, including sound and light."
   },
   {
    "spec": [
     "3.1",
     "3.6"
    ],
    "html": "Use hertz (Hz), metres (m) and seconds (s). Angles are in degrees (°). If one wave takes 0.1 s, there are 10 waves each second, so f = 1 ÷ T."
   },
   {
    "spec": [
     "3.3"
    ],
    "html": "Read the axis label first. One complete wave along a <b>distance</b> axis is the wavelength. Along a <b>time</b> axis it is the time period."
   }
  ],
  "diagrams": [
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 170\" role=\"img\" aria-label=\"Two graphs of the same wave. When the horizontal axis is distance, one complete wave is the wavelength. When the axis is time, one complete wave is the period.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3graphsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3graphsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3graphse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3graphsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><text transform=\"translate(22 86) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">displacement</text><path d=\"M34 140L34 10\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3graphsa)\"/><path d=\"M34 86L204 86\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3graphsa)\"/><text x=\"206\" y=\"110\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">distance</text><path d=\"M34.0 86.0L36.0 79.1L38.0 72.4L40.0 66.3L42.0 60.9L44.0 56.4L46.0 53.0L48.0 50.8L50.0 50.0L52.0 50.5L54.0 52.3L56.0 55.4L58.0 59.6L60.0 64.8L62.0 70.8L64.0 77.4L66.0 84.3L68.0 91.2L70.0 97.9L72.0 104.3L74.0 109.9L76.0 114.6L78.0 118.3L80.0 120.7L82.0 121.9L84.0 121.7L86.0 120.2L88.0 117.5L90.0 113.5L92.0 108.5L94.0 102.7L96.0 96.3L98.0 89.5L100.0 82.5L102.0 75.7L104.0 69.3L106.0 63.5L108.0 58.5L110.0 54.5L112.0 51.8L114.0 50.3L116.0 50.1L118.0 51.3L120.0 53.7L122.0 57.4L124.0 62.1L126.0 67.7L128.0 74.1L130.0 80.8L132.0 87.7\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M50 134L115 134\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3graphsa)\" marker-end=\"url(#n3graphsa)\"/><path d=\"M50 50L50 134\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M115 50L115 134\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><text x=\"84\" y=\"160\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">wavelength</text><text transform=\"translate(232 86) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">displacement</text><path d=\"M243 140L243 10\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3graphsa)\"/><path d=\"M243 86L413 86\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3graphsa)\"/><text x=\"415\" y=\"110\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">time</text><path d=\"M243.0 86.0L245.0 79.1L247.0 72.4L249.0 66.3L251.0 60.9L253.0 56.4L255.0 53.0L257.0 50.8L259.0 50.0L261.0 50.5L263.0 52.3L265.0 55.4L267.0 59.6L269.0 64.8L271.0 70.8L273.0 77.4L275.0 84.3L277.0 91.2L279.0 97.9L281.0 104.3L283.0 109.9L285.0 114.6L287.0 118.3L289.0 120.7L291.0 121.9L293.0 121.7L295.0 120.2L297.0 117.5L299.0 113.5L301.0 108.5L303.0 102.7L305.0 96.3L307.0 89.5L309.0 82.5L311.0 75.7L313.0 69.3L315.0 63.5L317.0 58.5L319.0 54.5L321.0 51.8L323.0 50.3L325.0 50.1L327.0 51.3L329.0 53.7L331.0 57.4L333.0 62.1L335.0 67.7L337.0 74.1L339.0 80.8L341.0 87.7\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M259 134L324 134\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3graphsa)\" marker-end=\"url(#n3graphsa)\"/><path d=\"M259 50L259 134\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M324 50L324 134\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><text x=\"293\" y=\"160\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">time period</text></svg>",
    "alt": "Two graphs of the same wave. When the horizontal axis is distance, one complete wave is the wavelength. When the axis is time, one complete wave is the period.",
    "label": "One complete wave on two different graphs"
   }
  ],
  "example": {
   "spec": [
    "3.5",
    "3.6",
    "3.7"
   ],
   "ask": "A sound wave has a time period of 0.0020 s and travels at 340 m/s. Calculate its frequency and its wavelength.",
   "lines": [
    [
     "f",
     "1 ÷ T"
    ],
    [
     "",
     "1 ÷ 0.0020"
    ],
    [
     "",
     "<b>500 Hz</b>"
    ],
    [
     "v",
     "f × λ"
    ],
    [
     "340",
     "500 × λ"
    ],
    [
     "λ",
     "340 ÷ 500"
    ],
    [
     "",
     "<b>0.68 m</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Using 40 in the equation for a frequency of 40 kHz.",
    "right": "Change to hertz first: 40 kHz = <b>40 000 Hz</b>."
   },
   {
    "wrong": "Using a wavelength in centimetres for a speed in m/s.",
    "right": "Change to metres first: 2.0 cm = <b>0.020 m</b>."
   }
  ],
  "name": "Wave equations"
 },
 {
  "star": "S24",
  "definitions": [
   {
    "id": "doppler",
    "term": "Doppler effect",
    "q": "What is the Doppler effect?",
    "text": "The <mark>change in the observed frequency</mark> and <mark>wavelength</mark> of a wave when its <mark>source moves relative to the observer</mark>.",
    "eg": "the siren of an ambulance has a higher observed frequency as it comes towards you, and a lower one as it moves away"
   },
   {
    "id": "refraction",
    "term": "Refraction",
    "q": "What is refraction?",
    "text": "The <mark>change in speed</mark> of a wave when it passes from <mark>one material into another</mark>. The wave usually <mark>changes direction</mark> too.",
    "eg": "light passing from air into glass"
   }
  ],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "3.8"
    ],
    "html": "A moving source follows the wavefronts it sends forwards, so the wavefronts in front are closer together. The wavelength there is shorter. The <b>wave speed does not change</b>, and v = f × λ, so the observed frequency is higher."
   },
   {
    "spec": [
     "3.8"
    ],
    "html": "Behind the source, the wavefronts are further apart. The wavelength is longer, so the observed frequency is lower."
   },
   {
    "spec": [
     "3.9"
    ],
    "html": "All waves can be <b>reflected</b> and <b>refracted</b>. When a wave crosses into a material where it is slower, its frequency stays the same, so its wavelength decreases. If it arrives at an angle, one end of each wavefront slows down first, as when water waves reach shallow water. That turns the wave towards the normal."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 218\" role=\"img\" aria-label=\"Circular wavefronts from a siren that moves to the right. The wavefronts are close together in front of it and spread out behind it.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3dopplerp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3dopplern\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3dopplere\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3dopplera\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><circle cx=\"246\" cy=\"106\" r=\"14\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2.2\"/><circle cx=\"232\" cy=\"106\" r=\"38\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2.2\"/><circle cx=\"218\" cy=\"106\" r=\"62\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2.2\"/><circle cx=\"204\" cy=\"106\" r=\"86\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2.2\"/><circle cx=\"252\" cy=\"106\" r=\"7\" fill=\"#B84E00\"/><path d=\"M262 106L290.0 106.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M300 106L287.0 113.0L287.0 99.0Z\" fill=\"#B84E00\"/><text x=\"20\" y=\"180\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">longer</text><text x=\"20\" y=\"206\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">wavelength</text><text x=\"400\" y=\"180\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">shorter</text><text x=\"400\" y=\"206\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">wavelength</text><text x=\"308\" y=\"112\" text-anchor=\"start\" fill=\"#B84E00\" font-weight=\"700\" font-size=\"20\">moves</text></svg>",
    "alt": "Circular wavefronts from a siren that moves to the right. The wavefronts are close together in front of it and spread out behind it.",
    "label": "Wavefronts from a moving siren"
   },
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 200\" role=\"img\" aria-label=\"Water waves pass from deep to shallow water. The wavefronts get closer together and the direction of travel bends towards the normal.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3frontsp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3frontsn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3frontse\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3frontsa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M10 10L410 10L410 96L10 96Z\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M10 96L410 96L410 190L10 190Z\" fill=\"#E9F3FB\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M122 96L198.6 31.7\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M122 96L31.4 138.3\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M174 96L250.6 31.7\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M174 96L83.4 138.3\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M226 96L302.6 31.7\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M226 96L135.4 138.3\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M278 96L354.6 31.7\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M278 96L187.4 138.3\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M330 96L406.6 31.7\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M330 96L239.4 138.3\" stroke=\"#0072B2\" stroke-width=\"2.6\" fill=\"none\" /><path d=\"M200 28L200 176\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M143.4 28.6L200 96\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M176.9 68.4L162.5 62.2L173.2 53.2Z\" fill=\"#B84E00\"/><path d=\"M200 96L237.2 175.8\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M222.0 143.1L209.7 133.4L222.4 127.5Z\" fill=\"#B84E00\"/><text x=\"20\" y=\"34\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">deep: faster</text><text x=\"400\" y=\"180\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">shallow: slower</text></svg>",
    "alt": "Water waves pass from deep to shallow water. The wavefronts get closer together and the direction of travel bends towards the normal.",
    "label": "Water waves refract as the water gets shallower"
   }
  ],
  "mistakes": [
   {
    "wrong": "The wave travels faster when the source moves towards you.",
    "right": "The wave speed is <b>constant</b>. The wavelength is shorter, so the frequency is higher."
   },
   {
    "wrong": "The Doppler effect happens because the source is close.",
    "right": "It happens because the source is <b>moving</b> relative to the observer."
   },
   {
    "wrong": "“Refraction is when a wave bends”, and nothing more.",
    "right": "Say when it happens: as the wave passes <b>from one material into another</b>."
   }
  ],
  "name": "Doppler, reflection and refraction"
 },
 {
  "star": "S25",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "3.10"
    ],
    "html": "Light is one part of a continuous spectrum of <b>electromagnetic waves</b>. They are all transverse, and they all travel at the <b>same speed</b> in free space (a vacuum)."
   },
   {
    "spec": [
     "3.11"
    ],
    "html": "Every one has the same speed in a vacuum, and v = f × λ. So a shorter wavelength means a higher frequency. Radio waves have the longest wavelength and gamma rays have the highest frequency."
   },
   {
    "spec": [
     "3.11"
    ],
    "html": "The colours of visible light, from the longest wavelength to the shortest, are red, orange, yellow, green, blue, indigo and violet. Infrared is just beyond red, and ultraviolet is just beyond violet."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 232\" role=\"img\" aria-label=\"The electromagnetic spectrum in order: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Along this order the wavelength decreases and the frequency increases. Visible light goes from red to violet.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3spectrump\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3spectrumn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3spectrume\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3spectruma\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"14\" y=\"60\" width=\"56\" height=\"64\" fill=\"#E3E9F3\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"42.0\" y=\"146\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">radio</text><rect x=\"70\" y=\"60\" width=\"56\" height=\"64\" fill=\"#D3DDEC\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"98.0\" y=\"46\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">microwave</text><rect x=\"126\" y=\"60\" width=\"56\" height=\"64\" fill=\"#F6D9C6\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"154.0\" y=\"146\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">infrared</text><rect x=\"182.0\" y=\"60\" width=\"8.4\" height=\"64\" fill=\"#D55E00\"/><rect x=\"190.0\" y=\"60\" width=\"8.4\" height=\"64\" fill=\"#E8892B\"/><rect x=\"198.0\" y=\"60\" width=\"8.4\" height=\"64\" fill=\"#F0E442\"/><rect x=\"206.0\" y=\"60\" width=\"8.4\" height=\"64\" fill=\"#2E9E5B\"/><rect x=\"214.0\" y=\"60\" width=\"8.4\" height=\"64\" fill=\"#3D8FD1\"/><rect x=\"222.0\" y=\"60\" width=\"8.4\" height=\"64\" fill=\"#3F51B5\"/><rect x=\"230.0\" y=\"60\" width=\"8.4\" height=\"64\" fill=\"#7E3F98\"/><rect x=\"182\" y=\"60\" width=\"56\" height=\"64\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"210.0\" y=\"46\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">visible</text><rect x=\"238\" y=\"60\" width=\"56\" height=\"64\" fill=\"#DCCBEA\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"266.0\" y=\"146\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">ultraviolet</text><rect x=\"294\" y=\"60\" width=\"56\" height=\"64\" fill=\"#C9D6EE\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"322.0\" y=\"46\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">X-ray</text><rect x=\"350\" y=\"60\" width=\"56\" height=\"64\" fill=\"#B4C3E2\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"378.0\" y=\"146\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">gamma</text><path d=\"M16 176L220 176\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3spectruma)\"/><text x=\"232\" y=\"183\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">higher frequency</text><path d=\"M16 212L220 212\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3spectruma)\"/><text x=\"232\" y=\"219\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">shorter wavelength</text></svg>",
    "alt": "The electromagnetic spectrum in order: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Along this order the wavelength decreases and the frequency increases. Visible light goes from red to violet.",
    "label": "The electromagnetic spectrum"
   }
  ],
  "mistakes": [
   {
    "wrong": "Purple light has the shortest wavelength in the visible spectrum.",
    "right": "The colour is called <b>violet</b>."
   },
   {
    "wrong": "Infrared and visible light have different wavelengths.",
    "right": "Say <b>how</b> they differ: infrared has a <b>longer</b> wavelength and a <b>lower</b> frequency."
   },
   {
    "wrong": "All electromagnetic waves are harmful.",
    "right": "What they share is that they travel at the <b>same speed in a vacuum</b>."
   }
  ],
  "name": "The EM spectrum"
 },
 {
  "star": "S26",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "3.12",
     "3.13"
    ],
    "html": "<table class=\"tn-t\"><tr><th>Wave</th><th>Uses</th><th>Harm from too much</th></tr><tr><th>Radio</th><td>broadcasting, communications</td><td>–</td></tr><tr><th>Microwave</th><td>cooking, satellite transmissions</td><td>internal heating of body tissue</td></tr><tr><th>Infrared</th><td>heaters, night vision equipment</td><td>skin burns</td></tr><tr><th>Visible</th><td>optical fibres, photography</td><td>–</td></tr><tr><th>Ultraviolet</th><td>fluorescent lamps</td><td>damage to surface cells, blindness</td></tr><tr><th>X‑ray</th><td>seeing inside bodies and objects</td><td>cancer</td></tr><tr><th>Gamma</th><td>sterilising food and medical equipment</td><td>cancer, mutation</td></tr></table>"
   },
   {
    "spec": [
     "3.13"
    ],
    "html": "To reduce the risk, use a <b>barrier</b>, keep your <b>distance</b> or limit the <b>time</b>. Metal in a microwave oven’s door reflects the microwaves back inside. Sun cream and sunglasses absorb ultraviolet. Lead shielding absorbs X‑rays and gamma rays."
   }
  ],
  "diagrams": [],
  "mistakes": [
   {
    "wrong": "Microwaves cause cancer.",
    "right": "They cause <b>internal heating</b> of body tissue."
   },
   {
    "wrong": "“Burns”, as the harm from infrared.",
    "right": "Say what is burned: <b>skin burns</b>."
   },
   {
    "wrong": "Fluorescent lamps use infrared.",
    "right": "They use <b>ultraviolet</b>. Infrared is for heaters and night vision."
   }
  ],
  "name": "Uses and dangers of EM waves"
 },
 {
  "star": "S27",
  "definitions": [
   {
    "id": "normal",
    "term": "Normal",
    "q": "What is the normal in a ray diagram?",
    "text": "A line drawn <mark>at right angles to the surface</mark>, at the point where the ray meets it. Angles in ray diagrams are measured from the normal."
   },
   {
    "id": "incidence",
    "term": "Angle of incidence",
    "q": "What is the angle of incidence?",
    "text": "The <mark>angle between</mark> the <mark>incident ray</mark> (the ray arriving at the surface) and the <mark>normal</mark>.",
    "not": "“The angle between the ray and the mirror”"
   }
  ],
  "formulas": [
   {
    "eq": "angle of incidence = angle of reflection",
    "where": "i = r"
   }
  ],
  "notes": [
   {
    "spec": [
     "3.14",
     "3.23"
    ],
    "html": "<b>Light</b> is a transverse wave and <b>sound</b> is a longitudinal wave. Both can be reflected and refracted. An echo is reflected sound."
   },
   {
    "spec": [
     "3.15",
     "3.16"
    ],
    "html": "To draw a reflected ray, draw the normal first as a dashed line. Measure the angle of incidence from the normal, and mark the same angle on the other side. Use a ruler, and put an arrow on every ray."
   }
  ],
  "diagrams": [
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 172\" role=\"img\" aria-label=\"A ray reflecting from a mirror. The angle of incidence i and the angle of reflection r are equal, and both are measured from the normal.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3reflectionp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3reflectionn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3reflectione\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3reflectiona\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M60 150L360 150\" stroke=\"var(--lt-ink)\" stroke-width=\"4\" fill=\"none\" /><path d=\"M70 150L62 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M84 150L76 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M98 150L90 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M112 150L104 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M126 150L118 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M140 150L132 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M154 150L146 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M168 150L160 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M182 150L174 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M196 150L188 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M210 150L202 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M224 150L216 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M238 150L230 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M252 150L244 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M266 150L258 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M280 150L272 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M294 150L286 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M308 150L300 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M322 150L314 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M336 150L328 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M350 150L342 160\" stroke=\"var(--lt-ink)\" stroke-width=\"1.4\" fill=\"none\" /><path d=\"M210 150L210 20\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M109.6 38.5L210 150\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M170.2 105.8L155.6 100.1L166.0 90.7Z\" fill=\"#B84E00\"/><path d=\"M210 150L310.4 38.5\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M270.6 82.7L266.4 97.8L256.0 88.5Z\" fill=\"#B84E00\"/><path d=\"M179.2 115.8A46 46 0 0 1 210.0 104.0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M210.0 104.0A46 46 0 0 1 240.8 115.8\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"192\" y=\"96\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">i</text><text x=\"228\" y=\"96\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">r</text><text x=\"218\" y=\"28\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">normal</text><text x=\"96\" y=\"96\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">incident</text><text x=\"96\" y=\"122\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">ray</text><text x=\"326\" y=\"96\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">reflected</text><text x=\"326\" y=\"122\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">ray</text></svg>",
    "alt": "A ray reflecting from a mirror. The angle of incidence i and the angle of reflection r are equal, and both are measured from the normal.",
    "label": "A ray reflected by a mirror"
   }
  ],
  "mistakes": [
   {
    "wrong": "Measuring the angle of incidence from the surface of the mirror.",
    "right": "Measure it from the <b>normal</b>."
   },
   {
    "wrong": "Sound is a transverse wave.",
    "right": "Sound is <b>longitudinal</b>."
   }
  ],
  "name": "Light, sound and ray diagrams"
 },
 {
  "star": "S28",
  "definitions": [],
  "formulas": [
   {
    "eq": "refractive index = sin i ÷ sin r",
    "where": "n = sin i ÷ sin r"
   }
  ],
  "notes": [
   {
    "spec": [
     "3.16",
     "3.18"
    ],
    "html": "Light travels more slowly in glass than in air. So a ray bends <b>towards</b> the normal as it enters glass, and <b>away</b> from the normal as it leaves. A ray along the normal does not bend."
   },
   {
    "spec": [
     "3.18"
    ],
    "html": "The angle i is in the air and r is in the glass. A higher refractive index means that light is slower in the material, so it bends more. Refractive index has no unit."
   },
   {
    "spec": [
     "3.17"
    ],
    "html": "In a triangular prism, white light splits into colours, because each colour has a slightly different refractive index. Red bends least and violet bends most."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 212\" role=\"img\" aria-label=\"A ray passing through a rectangular glass block. It bends towards the normal as it enters the glass and away from the normal as it leaves, so it leaves parallel to the way it came in.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3blockp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3blockn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3blocke\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3blocka\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M40 62L330 62L330 154L40 154Z\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M150 8L150 128\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M204.64780225202568 98L204.64780225202568 204\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M88.7 10.6L150 62\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M116.3 33.7L101.1 30.1L110.1 19.4Z\" fill=\"#B84E00\"/><path d=\"M150 62L204.6 154\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M184.1 119.5L171.0 111.0L183.0 103.9Z\" fill=\"#B84E00\"/><path d=\"M204.6 154L258.3 199.0\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M240.3 183.9L225.0 180.3L234.0 169.5Z\" fill=\"#B84E00\"/><path d=\"M122.4 38.9A36 36 0 0 1 150.0 26.0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"131\" y=\"22\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">i</text><path d=\"M172.5 99.8A44 44 0 0 1 150.0 106.0\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><text x=\"167\" y=\"128\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">r</text><text x=\"322\" y=\"114\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">glass</text><text x=\"322\" y=\"48\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">air</text></svg>",
    "alt": "A ray passing through a rectangular glass block. It bends towards the normal as it enters the glass and away from the normal as it leaves, so it leaves parallel to the way it came in.",
    "label": "A ray through a rectangular glass block"
   },
   {
    "after": 3,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 204\" role=\"img\" aria-label=\"White light enters a triangular prism and splits into colours. Red refracts the least and violet refracts the most.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3prismp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3prismn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3prisme\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3prisma\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M200 18L118 160L282 160Z\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M20 128L155 96\" stroke=\"var(--lt-ink)\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M102.0 108.6L90.0 118.6L86.8 105.0Z\" fill=\"var(--lt-ink)\"/><path d=\"M155 96L240.4 88.0\" stroke=\"#D55E00\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M240.4 88.0L400 100.0\" stroke=\"#D55E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M155 96L242.4 91.4\" stroke=\"#E8892B\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M242.4 91.4L400 111.5\" stroke=\"#E8892B\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M155 96L244.3 94.8\" stroke=\"#F0E442\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M244.3 94.8L400 123.0\" stroke=\"#F0E442\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M155 96L246.3 98.2\" stroke=\"#2E9E5B\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M246.3 98.2L400 134.5\" stroke=\"#2E9E5B\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M155 96L248.3 101.6\" stroke=\"#3D8FD1\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M248.3 101.6L400 146.0\" stroke=\"#3D8FD1\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M155 96L250.2 105.0\" stroke=\"#3F51B5\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M250.2 105.0L400 157.5\" stroke=\"#3F51B5\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M155 96L252.2 108.4\" stroke=\"#7E3F98\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M252.2 108.4L400 169.0\" stroke=\"#7E3F98\" stroke-width=\"2.8\" fill=\"none\" /><text x=\"14\" y=\"112\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">white</text><text x=\"404\" y=\"92\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">red</text><text x=\"404\" y=\"196\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">violet</text></svg>",
    "alt": "White light enters a triangular prism and splits into colours. Red refracts the least and violet refracts the most.",
    "label": "White light through a triangular prism"
   }
  ],
  "example": {
   "spec": [
    "3.18"
   ],
   "ask": "A ray enters a glass block. The angle of incidence is 50° and the angle of refraction is 31°. Calculate the refractive index.",
   "lines": [
    [
     "n",
     "sin i ÷ sin r"
    ],
    [
     "",
     "sin 50° ÷ sin 31°"
    ],
    [
     "",
     "0.766 ÷ 0.515"
    ],
    [
     "",
     "<b>1.5</b>"
    ]
   ],
   "end": ""
  },
  "practical": {
   "title": "Practical: what is the refractive index of glass?",
   "spec": [
    "3.17",
    "3.19"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 220\" role=\"img\" aria-label=\"A graph of sin i against sin r is a straight line through the origin, and its gradient is the refractive index.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3sinesp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3sinesn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3sinese\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3sinesa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M120 186L120 14\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3sinesa)\"/><path d=\"M120 186L350 186\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" marker-end=\"url(#n3sinesa)\"/><path d=\"M120 186L262.6 34.03800000000004\" stroke=\"#0072B2\" stroke-width=\"3\" fill=\"none\" /><path d=\"M153.1 137.5l12 12m0 -12l-12 12\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><path d=\"M189.9 98.3l12 12m0 -12l-12 12\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><path d=\"M212.9 75.4l12 12m0 -12l-12 12\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><path d=\"M231.3 54.2l12 12m0 -12l-12 12\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><path d=\"M245.1 37.8l12 12m0 -12l-12 12\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><text transform=\"translate(104 100) rotate(-90)\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-size=\"20\">sin i</text><text x=\"346\" y=\"212\" text-anchor=\"end\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">sin r</text><text x=\"246\" y=\"112\" text-anchor=\"start\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">gradient = n</text></svg>",
   "alt": "A graph of sin i against sin r is a straight line through the origin, and its gradient is the refractive index.",
   "steps": [
    "Put a rectangular glass block on paper and draw round it. Draw a normal at one side.",
    "Shine a thin ray from a ray box at the point where the normal meets the block.",
    "Mark the ray going in and the ray coming out with small crosses.",
    "Take the block away. Join the crosses with a ruler, and join the two points on the block to show the ray inside.",
    "Measure i and r from the normal with a protractor. Repeat for other angles.",
    "Plot sin i against sin r. The gradient of the straight line is the refractive index."
   ],
   "variables": [
    [
     "Independent",
     "the angle of incidence"
    ],
    [
     "Dependent",
     "the angle of refraction"
    ],
    [
     "Control",
     "the block and the colour of the light"
    ]
   ]
  },
  "mistakes": [
   {
    "wrong": "n = i ÷ r",
    "right": "Use the <b>sine</b> of each angle: n = sin i ÷ sin r."
   },
   {
    "wrong": "A ray bends towards the normal when it leaves the glass.",
    "right": "It speeds up, so it bends <b>away</b> from the normal."
   },
   {
    "wrong": "Measuring i and r from the surface of the block.",
    "right": "Measure both from the <b>normal</b>."
   }
  ],
  "name": "Refraction and refractive index"
 },
 {
  "star": "S29",
  "definitions": [
   {
    "id": "critical",
    "term": "Critical angle",
    "q": "What is the critical angle?",
    "text": "The <mark>angle of incidence</mark> that gives an <mark>angle of refraction of 90°</mark>, when light travels towards a material with a lower refractive index. Above this angle, the light is totally internally reflected.",
    "not": "“The angle where total internal reflection happens”"
   },
   {
    "id": "tir",
    "term": "Total internal reflection",
    "q": "What is total internal reflection?",
    "text": "<mark>All the light is reflected</mark> back inside a material. It happens when light travels towards a material with a <mark>lower refractive index</mark>, at an angle of incidence <mark>greater than the critical angle</mark>."
   }
  ],
  "formulas": [
   {
    "eq": "sin c = 1 ÷ n",
    "where": "c critical angle, n refractive index"
   }
  ],
  "notes": [
   {
    "spec": [
     "3.17",
     "3.21"
    ],
    "html": "A ray leaving glass bends away from the normal. As the angle of incidence increases, the refracted ray gets closer to the surface. At the <b>critical angle</b> it travels along the surface, so its angle of refraction is 90°. A semicircular block shows this well: a ray aimed at the centre of the flat side enters the curved side along a normal, so it doesn’t bend there."
   },
   {
    "spec": [
     "3.20"
    ],
    "html": "An <b>optical fibre</b> has a higher refractive index than the material around it. Light meets the edge at more than the critical angle each time, so it is totally internally reflected all the way along. Pulses of light carry information, such as phone calls and internet data. A <b>prism</b> can turn light through 90° in the same way, as in a periscope."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 186\" role=\"img\" aria-label=\"Three rays inside a semicircular glass block. Below the critical angle the ray refracts out. At the critical angle it travels along the boundary. Above the critical angle it reflects back inside.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3criticalp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3criticaln\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3criticale\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3criticala\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M14 66A56 56 0 0 0 126 66Z\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M70 20L70 110\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M35.7 139.6L70 66\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M56.2 95.5L56.7 111.2L44.0 105.3Z\" fill=\"#B84E00\"/><path d=\"M70 66L106.8 21.1\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M100.8 28.4L97.3 43.7L86.5 34.8Z\" fill=\"#B84E00\"/><text x=\"70\" y=\"176\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">below c</text><path d=\"M154 66A56 56 0 0 0 266 66Z\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M210 20L210 110\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M155.9 126.5L210 66\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M188.3 90.3L184.2 105.4L173.7 96.1Z\" fill=\"#B84E00\"/><path d=\"M210 66L272 65\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M261.4 65.2L247.5 72.4L247.3 58.4Z\" fill=\"#B84E00\"/><text x=\"210\" y=\"176\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">at c</text><path d=\"M294 66A56 56 0 0 0 406 66Z\" fill=\"#D5E8F6\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M350 20L350 110\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M281.1 109.0L350 66\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M322.4 83.3L314.2 96.6L306.8 84.8Z\" fill=\"#B84E00\"/><path d=\"M350 66L411.7 104.6\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M393.8 93.4L378.2 91.9L385.7 80.0Z\" fill=\"#B84E00\"/><text x=\"350\" y=\"176\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">above c</text></svg>",
    "alt": "Three rays inside a semicircular glass block. Below the critical angle the ray refracts out. At the critical angle it travels along the boundary. Above the critical angle it reflects back inside.",
    "label": "Light meeting the edge of a glass block from inside"
   },
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 162\" role=\"img\" aria-label=\"Light travels along an optical fibre by reflecting inside it again and again.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3fibrep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3fibren\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3fibree\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3fibrea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M10 60H410V120H10Z\" fill=\"#D5E8F6\" stroke=\"none\"/><path d=\"M10 60L410 60\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M10 120L410 120\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" fill=\"none\" /><path d=\"M10 90L64 60\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M46.7 69.6L37.9 82.5L31.1 70.3Z\" fill=\"#B84E00\"/><path d=\"M64 60L172 120\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M130.4 96.9L114.8 96.2L121.6 84.0Z\" fill=\"#B84E00\"/><path d=\"M172 120L280 60\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M238.4 83.1L229.6 96.0L222.8 83.8Z\" fill=\"#B84E00\"/><path d=\"M280 60L388 120\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M346.4 96.9L330.8 96.2L337.6 84.0Z\" fill=\"#B84E00\"/><path d=\"M388 120L410 107.8\" stroke=\"#B84E00\" stroke-width=\"2.8\" fill=\"none\" /><path d=\"M64 60L64 104\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M280 60L280 104\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><text x=\"210\" y=\"44\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">lower refractive index outside</text><text x=\"210\" y=\"150\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">higher refractive index inside</text></svg>",
    "alt": "Light travels along an optical fibre by reflecting inside it again and again.",
    "label": "Light in an optical fibre"
   }
  ],
  "example": {
   "spec": [
    "3.22"
   ],
   "ask": "A glass block has a refractive index of 1.5. Calculate its critical angle.",
   "lines": [
    [
     "sin c",
     "1 ÷ n"
    ],
    [
     "",
     "1 ÷ 1.5"
    ],
    [
     "",
     "0.667"
    ],
    [
     "c",
     "sin⁻¹(0.667)"
    ],
    [
     "",
     "<b>42°</b>"
    ]
   ],
   "end": ""
  },
  "mistakes": [
   {
    "wrong": "Total internal reflection can happen when light goes from air into glass.",
    "right": "The light must be going from a <b>higher</b> to a <b>lower</b> refractive index, at more than the critical angle."
   },
   {
    "wrong": "Calling it total internal refraction.",
    "right": "It is total internal <b>reflection</b>: all the light is reflected back inside."
   },
   {
    "wrong": "Critical angle = 1 ÷ refractive index",
    "right": "It is the <b>sine</b> of the critical angle that equals 1 ÷ n."
   }
  ],
  "name": "Total internal reflection"
 },
 {
  "star": "S73",
  "only": "4PH1",
  "definitions": [],
  "formulas": [],
  "notes": [
   {
    "spec": [
     "3.24P"
    ],
    "html": "Humans can hear frequencies from <b>20 Hz to 20 000 Hz</b>. Sound above 20 000 Hz is called ultrasound."
   },
   {
    "spec": [
     "3.25P"
    ],
    "html": "Sound travels at about 340 m/s in air. An echo travels to the wall <b>and back</b>, so the sound covers twice the distance to the wall."
   },
   {
    "spec": [
     "3.25P"
    ],
    "html": "You can measure the speed of sound with a stopwatch. Stand at least 100 m from a person with two blocks of wood, and measure the distance with a tape. Start the stopwatch when you <b>see</b> the blocks hit, and stop it when you <b>hear</b> them. Over a long distance, your reaction time matters less."
   }
  ],
  "diagrams": [],
  "example": {
   "spec": [
    "3.25P"
   ],
   "ask": "A student claps 85 m from a wall and hears the echo 0.50 s later. Calculate the speed of sound.",
   "lines": [
    [
     "distance",
     "2 × 85"
    ],
    [
     "",
     "170 m"
    ],
    [
     "speed",
     "distance ÷ time"
    ],
    [
     "",
     "170 ÷ 0.50"
    ],
    [
     "",
     "<b>340 m/s</b>"
    ]
   ],
   "end": ""
  },
  "practical": {
   "title": "Practical: how fast is sound in air?",
   "spec": [
    "3.25P"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 196\" role=\"img\" aria-label=\"A loudspeaker makes a sound that passes microphone 1 and then microphone 2, which are 1.0 metre apart. A timer measures the time between them.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3speedp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3speedn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3speede\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3speeda\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><path d=\"M12 56L30 56L50 36L50 96L30 76L12 76Z\" fill=\"#F9E3C2\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M58 46q12 20 0 40\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><path d=\"M70 40q15 26 0 52\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><path d=\"M82 34q18 32 0 64\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"2.4\"/><rect x=\"131\" y=\"51\" width=\"18\" height=\"30\" rx=\"9\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M140 81L140 110\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" fill=\"none\" /><text x=\"140\" y=\"40\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">mic 1</text><rect x=\"351\" y=\"51\" width=\"18\" height=\"30\" rx=\"9\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M360 81L360 110\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" fill=\"none\" /><text x=\"360\" y=\"40\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">mic 2</text><path d=\"M140 124L360 124\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3speeda)\" marker-end=\"url(#n3speeda)\"/><text x=\"250\" y=\"146\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">1.0 m</text><path d=\"M140 110L140 176\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" /><path d=\"M360 110L360 176\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" /><path d=\"M140 176L206 176\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" /><path d=\"M294 176L360 176\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\" fill=\"none\" /><rect x=\"206\" y=\"158\" width=\"88\" height=\"34\" rx=\"5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><text x=\"250\" y=\"182\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">timer</text></svg>",
   "alt": "A loudspeaker makes a sound that passes microphone 1 and then microphone 2, which are 1.0 metre apart. A timer measures the time between them.",
   "steps": [
    "Put two microphones at least 1.0 m apart, in line with a loudspeaker. Measure the distance between them with a metre ruler.",
    "Connect both microphones to a timer that starts when the sound reaches the first one and stops when it reaches the second.",
    "Make a short, loud sound and record the time. Repeat, and find the mean.",
    "Divide the distance by the mean time. Repeat for other distances."
   ]
  },
  "mistakes": [
   {
    "wrong": "Using the distance to the wall for an echo.",
    "right": "<b>Double</b> it, because the sound goes there and back."
   },
   {
    "wrong": "Timing a sound over a few metres with a stopwatch.",
    "right": "The time is far too short. Use <b>at least 100 m</b>, or two microphones and a timer."
   },
   {
    "wrong": "“The sound is too low to hear”, and nothing more.",
    "right": "Give the limit: humans can’t hear frequencies below <b>20 Hz</b>."
   }
  ],
  "name": "Sound and hearing"
 },
 {
  "star": "S74",
  "only": "4PH1",
  "definitions": [],
  "formulas": [
   {
    "eq": "time period = squares × time base",
    "where": "squares for one wave"
   }
  ],
  "notes": [
   {
    "spec": [
     "3.26P"
    ],
    "html": "A microphone changes sound into an electrical signal. An oscilloscope shows this signal as a graph, with <b>time</b> along the horizontal axis."
   },
   {
    "spec": [
     "3.28P",
     "3.29P"
    ],
    "html": "The <b>pitch</b> depends on the frequency at which the source vibrates. A higher frequency gives a higher pitch, and more waves on the screen. The <b>loudness</b> depends on the amplitude of the vibrations. A larger amplitude gives a louder sound, and a taller trace."
   }
  ],
  "diagrams": [
   {
    "after": 1,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 204\" role=\"img\" aria-label=\"An oscilloscope screen with squares. One complete wave is 4 squares wide, and the time base is 0.50 milliseconds per square.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3scopep\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3scopen\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3scopee\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3scopea\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"122\" y=\"10\" width=\"176\" height=\"132\" rx=\"6\" fill=\"#FFFFFF\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><path d=\"M144 10L144 142\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M166 10L166 142\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M188 10L188 142\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M210 10L210 142\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M232 10L232 142\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M254 10L254 142\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M276 10L276 142\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M122 32L298 32\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M122 54L298 54\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M122 76L298 76\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M122 98L298 98\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M122 120L298 120\" stroke=\"var(--lt-edge)\" stroke-width=\"1\" fill=\"none\" /><path d=\"M122.0 76.0L124.0 69.7L126.0 63.6L128.0 57.7L130.0 52.2L132.0 47.2L134.0 42.7L136.0 39.0L138.0 36.0L140.0 33.8L142.0 32.4L144.0 32.0L146.0 32.4L148.0 33.8L150.0 36.0L152.0 39.0L154.0 42.7L156.0 47.2L158.0 52.2L160.0 57.7L162.0 63.6L164.0 69.7L166.0 76.0L168.0 82.3L170.0 88.4L172.0 94.3L174.0 99.8L176.0 104.8L178.0 109.3L180.0 113.0L182.0 116.0L184.0 118.2L186.0 119.6L188.0 120.0L190.0 119.6L192.0 118.2L194.0 116.0L196.0 113.0L198.0 109.3L200.0 104.8L202.0 99.8L204.0 94.3L206.0 88.4L208.0 82.3L210.0 76.0L212.0 69.7L214.0 63.6L216.0 57.7L218.0 52.2L220.0 47.2L222.0 42.7L224.0 39.0L226.0 36.0L228.0 33.8L230.0 32.4L232.0 32.0L234.0 32.4L236.0 33.8L238.0 36.0L240.0 39.0L242.0 42.7L244.0 47.2L246.0 52.2L248.0 57.7L250.0 63.6L252.0 69.7L254.0 76.0L256.0 82.3L258.0 88.4L260.0 94.3L262.0 99.8L264.0 104.8L266.0 109.3L268.0 113.0L270.0 116.0L272.0 118.2L274.0 119.6L276.0 120.0L278.0 119.6L280.0 118.2L282.0 116.0L284.0 113.0L286.0 109.3L288.0 104.8L290.0 99.8L292.0 94.3L294.0 88.4L296.0 82.3L298.0 76.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><path d=\"M144 160L232 160\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" marker-start=\"url(#n3scopea)\" marker-end=\"url(#n3scopea)\"/><path d=\"M144 32L144 160\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><path d=\"M232 32L232 160\" stroke=\"var(--lt-soft)\" stroke-width=\"1.7\" fill=\"none\" stroke-dasharray=\"6 5\"/><text x=\"188\" y=\"188\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">1 wave = 4 squares</text></svg>",
    "alt": "An oscilloscope screen with squares. One complete wave is 4 squares wide, and the time base is 0.50 milliseconds per square.",
    "label": "Counting the squares for one wave"
   },
   {
    "after": 2,
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 142\" role=\"img\" aria-label=\"Three oscilloscope traces. Compared with the first, the second has a larger amplitude and is louder. The third has more waves on the screen and is higher pitched.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3pitchp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3pitchn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3pitche\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3pitcha\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"8\" y=\"8\" width=\"124\" height=\"96\" rx=\"5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M8 56L132 56\" stroke=\"var(--lt-edge)\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M8.0 56.0L10.0 52.4L12.0 48.9L14.0 45.7L16.0 43.0L18.0 40.7L20.0 39.1L22.0 38.2L24.0 38.0L26.0 38.6L28.0 39.8L30.0 41.8L32.0 44.3L34.0 47.3L36.0 50.6L38.0 54.2L40.0 57.8L42.0 61.4L44.0 64.7L46.0 67.7L48.0 70.2L50.0 72.2L52.0 73.4L54.0 74.0L56.0 73.8L58.0 72.9L60.0 71.3L62.0 69.0L64.0 66.3L66.0 63.1L68.0 59.6L70.0 56.0L72.0 52.4L74.0 48.9L76.0 45.7L78.0 43.0L80.0 40.7L82.0 39.1L84.0 38.2L86.0 38.0L88.0 38.6L90.0 39.8L92.0 41.8L94.0 44.3L96.0 47.3L98.0 50.6L100.0 54.2L102.0 57.8L104.0 61.4L106.0 64.7L108.0 67.7L110.0 70.2L112.0 72.2L114.0 73.4L116.0 74.0L118.0 73.8L120.0 72.9L122.0 71.3L124.0 69.0L126.0 66.3L128.0 63.1L130.0 59.6L132.0 56.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"70\" y=\"130\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">first sound</text><text x=\"70\" y=\"158\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\"></text><rect x=\"148\" y=\"8\" width=\"124\" height=\"96\" rx=\"5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M148 56L272 56\" stroke=\"var(--lt-edge)\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M148.0 56.0L150.0 47.9L152.0 40.2L154.0 33.1L156.0 27.0L158.0 22.1L160.0 18.5L162.0 16.5L164.0 16.1L166.0 17.3L168.0 20.1L170.0 24.4L172.0 29.9L174.0 36.6L176.0 44.0L178.0 52.0L180.0 60.0L182.0 68.0L184.0 75.4L186.0 82.1L188.0 87.6L190.0 91.9L192.0 94.7L194.0 95.9L196.0 95.5L198.0 93.5L200.0 89.9L202.0 85.0L204.0 78.9L206.0 71.8L208.0 64.1L210.0 56.0L212.0 47.9L214.0 40.2L216.0 33.1L218.0 27.0L220.0 22.1L222.0 18.5L224.0 16.5L226.0 16.1L228.0 17.3L230.0 20.1L232.0 24.4L234.0 29.9L236.0 36.6L238.0 44.0L240.0 52.0L242.0 60.0L244.0 68.0L246.0 75.4L248.0 82.1L250.0 87.6L252.0 91.9L254.0 94.7L256.0 95.9L258.0 95.5L260.0 93.5L262.0 89.9L264.0 85.0L266.0 78.9L268.0 71.8L270.0 64.1L272.0 56.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"210\" y=\"130\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">louder</text><text x=\"210\" y=\"158\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\"></text><rect x=\"288\" y=\"8\" width=\"124\" height=\"96\" rx=\"5\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M288 56L412 56\" stroke=\"var(--lt-edge)\" stroke-width=\"1.2\" fill=\"none\" /><path d=\"M288.0 56.0L290.0 48.9L292.0 43.0L294.0 39.1L296.0 38.0L298.0 39.8L300.0 44.3L302.0 50.6L304.0 57.8L306.0 64.7L308.0 70.2L310.0 73.4L312.0 73.8L314.0 71.3L316.0 66.3L318.0 59.6L320.0 52.4L322.0 45.7L324.0 40.7L326.0 38.2L328.0 38.6L330.0 41.8L332.0 47.3L334.0 54.2L336.0 61.4L338.0 67.7L340.0 72.2L342.0 74.0L344.0 72.9L346.0 69.0L348.0 63.1L350.0 56.0L352.0 48.9L354.0 43.0L356.0 39.1L358.0 38.0L360.0 39.8L362.0 44.3L364.0 50.6L366.0 57.8L368.0 64.7L370.0 70.2L372.0 73.4L374.0 73.8L376.0 71.3L378.0 66.3L380.0 59.6L382.0 52.4L384.0 45.7L386.0 40.7L388.0 38.2L390.0 38.6L392.0 41.8L394.0 47.3L396.0 54.2L398.0 61.4L400.0 67.7L402.0 72.2L404.0 74.0L406.0 72.9L408.0 69.0L410.0 63.1L412.0 56.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><text x=\"350\" y=\"130\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"700\" font-size=\"20\">higher pitch</text><text x=\"350\" y=\"158\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\"></text></svg>",
    "alt": "Three oscilloscope traces. Compared with the first, the second has a larger amplitude and is louder. The third has more waves on the screen and is higher pitched.",
    "label": "Three traces with the same settings"
   }
  ],
  "example": {
   "spec": [
    "3.27P"
   ],
   "ask": "One wave covers 4 squares, and each square is 0.50 ms. Calculate the frequency.",
   "lines": [
    [
     "T",
     "4 × 0.50"
    ],
    [
     "",
     "2.0 ms"
    ],
    [
     "",
     "0.0020 s"
    ],
    [
     "f",
     "1 ÷ T"
    ],
    [
     "",
     "1 ÷ 0.0020"
    ],
    [
     "",
     "<b>500 Hz</b>"
    ]
   ],
   "end": ""
  },
  "practical": {
   "title": "Practical: what is the frequency of a sound?",
   "spec": [
    "3.27P"
   ],
   "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 192\" role=\"img\" aria-label=\"A microphone connected to an oscilloscope, which shows the sound as a wave on its screen.\" font-family=\"inherit\" font-size=\"20\" fill=\"var(--lt-ink)\"><defs><radialGradient id=\"n3setupp\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#FFD98A\"/><stop offset=\".55\" stop-color=\"#E69F00\"/><stop offset=\"1\" stop-color=\"#B57800\"/></radialGradient>\n<radialGradient id=\"n3setupn\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#E9EFF8\"/><stop offset=\".55\" stop-color=\"#8FA6C6\"/><stop offset=\"1\" stop-color=\"#5F7699\"/></radialGradient>\n<radialGradient id=\"n3setupe\" cx=\".35\" cy=\".3\" r=\".8\"><stop offset=\"0\" stop-color=\"#8CCBF2\"/><stop offset=\".6\" stop-color=\"#0072B2\"/><stop offset=\"1\" stop-color=\"#004C78\"/></radialGradient>\n<marker id=\"n3setupa\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5L0 10z\" fill=\"var(--lt-ink)\"/></marker></defs><rect x=\"186\" y=\"14\" width=\"224\" height=\"128\" rx=\"8\" fill=\"#E9F0FA\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><rect x=\"200\" y=\"28\" width=\"132\" height=\"100\" rx=\"4\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"1.8\"/><path d=\"M200.0 78.0L202.0 70.1L204.0 62.9L206.0 56.8L208.0 52.5L210.0 50.3L212.0 50.3L214.0 52.5L216.0 56.8L218.0 62.9L220.0 70.1L222.0 78.0L224.0 85.9L226.0 93.1L228.0 99.2L230.0 103.5L232.0 105.7L234.0 105.7L236.0 103.5L238.0 99.2L240.0 93.1L242.0 85.9L244.0 78.0L246.0 70.1L248.0 62.9L250.0 56.8L252.0 52.5L254.0 50.3L256.0 50.3L258.0 52.5L260.0 56.8L262.0 62.9L264.0 70.1L266.0 78.0L268.0 85.9L270.0 93.1L272.0 99.2L274.0 103.5L276.0 105.7L278.0 105.7L280.0 103.5L282.0 99.2L284.0 93.1L286.0 85.9L288.0 78.0L290.0 70.1L292.0 62.9L294.0 56.8L296.0 52.5L298.0 50.3L300.0 50.3L302.0 52.5L304.0 56.8L306.0 62.9L308.0 70.1L310.0 78.0L312.0 85.9L314.0 93.1L316.0 99.2L318.0 103.5L320.0 105.7L322.0 105.7L324.0 103.5L326.0 99.2L328.0 93.1L330.0 85.9L332.0 78.0\" fill=\"none\" stroke=\"#0072B2\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\" /><circle cx=\"370\" cy=\"46\" r=\"13\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M370 46L370 35\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><circle cx=\"370\" cy=\"86\" r=\"13\" fill=\"#fff\" stroke=\"var(--lt-ink)\" stroke-width=\"2\"/><path d=\"M370 86L370 75\" stroke=\"var(--lt-ink)\" stroke-width=\"2\" fill=\"none\" /><circle cx=\"370\" cy=\"122\" r=\"6\" fill=\"var(--lt-ink)\"/><rect x=\"61\" y=\"57\" width=\"18\" height=\"30\" rx=\"9\" fill=\"#C9DDF0\" stroke=\"var(--lt-ink)\" stroke-width=\"2.2\"/><path d=\"M70 87L70 116\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\" fill=\"none\" /><text x=\"70\" y=\"46\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\"></text><path d=\"M70 116L70 156L370 156L370 128\" fill=\"none\" stroke=\"var(--lt-ink)\" stroke-width=\"2.4\"/><text x=\"70\" y=\"40\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">microphone</text><text x=\"298\" y=\"180\" text-anchor=\"middle\" fill=\"var(--lt-ink)\" font-weight=\"400\" font-size=\"20\">oscilloscope</text></svg>",
   "alt": "A microphone connected to an oscilloscope, which shows the sound as a wave on its screen.",
   "steps": [
    "Connect a microphone to an oscilloscope, and play a steady note near the microphone.",
    "Change the time for each square (the time base) until a few complete waves fit on the screen.",
    "Count the squares across several waves, and divide by the number of waves.",
    "Multiply the squares for one wave by the time base. This is the time period.",
    "Calculate the frequency: f = 1 ÷ T."
   ]
  },
  "mistakes": [
   {
    "wrong": "Using 2.0 ms as 2.0 s.",
    "right": "Change milliseconds to seconds: 2.0 ms = <b>0.0020 s</b>."
   },
   {
    "wrong": "Using the full width of the screen as the time period.",
    "right": "Count the squares for <b>one complete wave</b>."
   },
   {
    "wrong": "A louder sound has more waves on the screen.",
    "right": "A louder sound has a <b>larger amplitude</b>. More waves means a higher pitch."
   },
   {
    "wrong": "The horizontal axis shows the time period.",
    "right": "It shows <b>time</b>. The time period is the time for one complete wave."
   }
  ],
  "name": "Oscilloscope traces"
 }
]};
