# ChatGPT's visual audit of Cosmos, 22 Dec 2026

Asked for by John. Written by ChatGPT from 37 screenshots and images, and kept in its own words below. Nothing in it is a decision until John picks it.

**Checked afterwards by Claude**

- Section 3, fault 2 (guided marking ticks on a wrong answer) is **real**. The page matches words, not meaning (`hasWord` and `kwFor` in `topic-views.js`). The mark box itself stays unticked.
- Section 3, fault 3 (Electricity Lab controls covering the circuit), and the milder Radioactivity Lab overlap, are **not real**. The browser taking the screenshots had paused drawing. When the page draws normally, the controls sit clear of the experiment.
- The rocket heading collision was seen in the first screenshots but didn't show again later the same day. Recheck it before fixing.
- Some advice goes against decisions John has already made. Check `docs/decisions.md` and `docs/standards/corrections.md` first.

---

# Cosmos — visual audit

## 1. Overall verdict

**Cosmos has the beginnings of something genuinely special.** The idea of building a personal galaxy through revision is compelling, and several screens have the atmosphere of a beautifully illustrated adventure game. The contrast between the empty observatory and the illuminated galaxy is particularly effective.

The learning material also looks substantial. There is a much more serious educational product underneath the artwork than the opening screens might suggest.

The biggest weakness is the gap in quality between the best and worst screens. The galaxy, observatory and artefacts look like parts of a premium product. Some of the dashboards, question pages and labs look like separate educational websites assembled at different times. Several phone layouts are completely broken.

I would protect the central creative idea, simplify almost everything surrounding it, and spend considerably more time on legibility, consistency and responsive layouts before adding further features.

| Area | Visual assessment |
|---|---:|
| Originality and identity | 9/10 |
| Story and atmosphere | 9/10 |
| Artwork at its best | 9/10 |
| Presentation of learning content | 7/10 |
| Laptop usability | 6/10 |
| Visual consistency | 5/10 |
| Teacher view | 7/10 |
| Phone usability | 3/10 |
| Overall visual polish | 6/10 |

These are judgements of the supplied still images. I cannot assess navigation behaviour, animation, loading times, actual touch targets or whether controls work.

---

# 2. Strengths — what must be kept

## 1. The galaxy is an exceptionally strong central idea

**Screens 6, 7, 8**

This is the most distinctive part of Cosmos.

Each topic having its own arm, each key idea having its own star, and the entire galaxy gradually becoming brighter gives revision a visible, cumulative purpose.

The difference between Leo's galaxy and Maya's galaxy is immediately apparent. Even without reading the numbers, I understand that Maya has accomplished something substantial.

The transition from an old astronomical chart to a richly coloured galaxy is particularly clever. It gives the launch a meaningful visual consequence.

**Keep the eight arms, the individual stars, the topic colours and the gradual transformation.** This should be the defining image of Cosmos.

## 2. The observatory is a place students could become attached to

**Screens 1–4, 37**

The stone terrace, telescope, illuminated cabin, distant launch tower and glass cases create a surprisingly convincing sense of place.

The warm light from the cabin against the cold night sky is excellent. The deck continues that combination of warmth, darkness, wood, brass and scientific instruments.

The glass cases are especially good. They turn progress into something physical that appears to belong to the student.

There is a quietness to these scenes that I would preserve. They feel more mature than the usual school reward system.

## 3. The opening has confidence and restraint

**Screens 1, 10**

The Sarah Williams quotation is an unusually good opening for a physics revision website.

The composition works because there is very little competing with it. The darkened environment, traditional lettering and small gold button establish a mood immediately.

The Pale Blue Dot moment is similarly effective. Leaving Earth as a tiny point in an enormous photograph demonstrates admirable restraint.

Keep these moments short, optional and visually spacious. They could become some of the most memorable parts of the experience.

## 4. There is a substantial learning product behind the story

**Screens 11–20**

The worked examples, specification references, common mistakes, practical simulations, exam questions and graph exercises give the website educational credibility.

The strongest examples are:

1. The explicit calculations in the graph-reading lesson, screen 19.
2. The combination of explanation, worked example and common mistake, screen 12.
3. Asking students to identify the first incorrect line of a solution, screen 14.
4. Connecting a simulation directly to a particular concept, screens 11 and 17.
5. Showing the student's original answer alongside the mark scheme, screen 15.

These make a much stronger case to teachers than a collection of ordinary multiple-choice quizzes would.

## 5. The gold primary action is easy to find

**Screens 2–5, 11, 13, 19, 24, 28**

Across much of the site, gold consistently identifies the action a student should take next.

This is particularly successful on the story Home pages. Despite considerable visual competition, my eye goes straight to **Start the check**.

Keep gold scarce and meaningful.

## 6. Story mode is optional

**Screens 3, 5, 28**

This is an important product decision for this age group.

Some students will enjoy the observatory and collecting objects. Others will want to revise a particular topic quickly, particularly near an exam.

Both approaches have a convincing reason to exist. The visual distinction between the modes is worth retaining, although they need to feel more closely related.

## 7. The artefacts have real educational and emotional value

**Screens 21, 35**

Galileo's telescope is beautifully presented. The object has presence, the lighting is attractive, and the accompanying history gives the reward meaning.

The original quotation, location of the surviving instrument and accessible explanation are all good choices.

This is a far more interesting reward than a generic achievement badge.

## 8. The planner starts with a very good question

**Screen 24**

“How long have you got?” is exactly how a student might approach a revision session.

The time choices, scheduled activities, break and prominent Start button make the page understandable quickly.

It is one of the clearest examples of Cosmos helping a student make a decision.

## 9. The teacher view begins with potential interventions

**Screen 27**

“Worth a look” is a good organising principle.

A teacher can immediately see students whose confidence differs from their results, who have disappeared, or whose self-marking deserves attention.

The distinction between Physics and Double Award is also visible in the table.

Keep the focus on what teachers might do with the information.

## 10. Some of the phone layouts demonstrate that the visual identity can survive on a small screen

**Screens 34, 35**

The phone artefact page is particularly successful. The object is given space, the text is readable, and the composition becomes a natural vertical sequence.

The Star check page also retains its hierarchy reasonably well.

These two screens provide a useful starting point for the rest of the mobile work.

---

# 3. Weaknesses — most serious first

## Critical issues

### 1. Several phone pages are unusable

**Screens 29, 30, 32, 33**

This is the largest practical problem in the audit.

| Screen | Visible fault | Recommended change |
|---|---|---|
| 29. Story Home | Story mode, Galaxy and Collection overlap. The profile runs off the right edge. A further panel is partially visible at the bottom right. | Replace the desktop header with compact mobile navigation. Make the entire page a single vertical column. |
| 30. Plain Home | The dashboard has collapsed into narrow strips. Charts overlap, text is cut off and the main action is barely visible. | Rebuild the layout for phones. Stack the recommendation, topics and progress cards vertically. |
| 32. Rocket | The checklist occupies almost the entire screen. Only a sliver of the rocket is visible. The launch information is absent from the visible area. | Put a full-width rocket illustration and overall progress first, followed by expandable construction sections. |
| 33. Forces Lab | The right side of the interface is cut off. Tabs, graph headings, scene choices and controls extend beyond the screen. | Create a dedicated phone lab layout with one main experiment area and switchable graphs and controls. |

Screen 30 is the worst screen in the entire set. I would regard it as a release blocker for any version advertised as working on phones.

A student checking something on the bus or revising in bed should have access to the same fundamental learning activities as a student with a laptop.

**Do not solve this by shrinking the desktop interface further.** The phone needs a different arrangement of the same information.

### 2. The guided marking could give students false confidence

**Screen 15**

The student's answer says that 238 is the number of neutrons. That is incorrect.

Yet the second mark-scheme point visibly shows ticks beside **238**, **number**, **protons** and **neutrons**. Those highlighted words appear across the student's answer, even though the required relationship between them is missing.

The actual mark checkbox remains empty, but the visual suggestion is still dangerously misleading.

A student could reasonably conclude that the system has recognised the correct answer.

I would change this to show:

- **Your answer:** 238 is the number of neutrons.
- **Required idea:** 238 is the total number of protons and neutrons.
- **Check:** Did you include both particles in the total?

Use neutral highlighting for matching words. Reserve ticks and positive colours for confirmed correct ideas.

This issue deserves attention before the staff demo. A physics teacher may notice it immediately.

### 3. The Electricity Lab controls obscure the experiment

**Screen 18**

The component selector, supply voltage, resistance sliders and readings controls sit directly over the circuit and graph.

The resistor, connecting wires and part of the meter information are obscured. Some graph space is also covered.

The accompanying instruction asks students to watch both meters, making this particularly problematic.

Give the controls a dedicated horizontal strip below the experiment. Keep the complete circuit and graph visible at all times.

Screen 17 has a milder version of the same problem. The particle controls overlap the edge of the isotope card.

### 4. Too much important information is extremely small on laptops

**Screens 2–9, 16–18, 23, 25, 27**

A considerable amount of information is difficult to read at the supplied laptop size.

The worst examples are:

- The progress figures and confidence bars beneath the observatory, screens 2–4.
- The topic labels, small diamonds and status indicators on the plinths, screens 2–4.
- The astronomical chart key and secondary labels, screen 6.
- The faint individual star markers, screens 6–8.
- The construction indicators in the rocket summary, screen 9.
- The graph axes, experiment choices and lower controls in the labs, screens 16–18.
- The quote-card sources and earning conditions, screen 23.
- The densely packed specification and availability information, screen 25.
- Some of the supporting teacher-table information, screen 27.

This matters especially on school laptops, where students may have small screens, poor viewing angles or less than ideal lighting.

I would establish a minimum type scale and remove information whenever it cannot fit comfortably.

As a starting point:

| Purpose | Suggested size |
|---|---:|
| Main page heading | 28–34px |
| Section heading | 19–22px |
| Learning text | 16–18px |
| Buttons and navigation | 15–16px |
| Supporting information | 14px |
| Minor labels | 12–13px, used sparingly |

These are proposed design sizes. The screenshots alone do not establish the current CSS values.

---

## Major design problems

### 5. Home is trying to do too much at once

**Screens 2, 3, 4**

The observatory is beautiful, but the interface surrounding it is excessively busy.

At the same time, a student is presented with:

- A greeting and exam countdown.
- Story mode and five other header controls.
- A recommended task.
- Advice from Vega.
- Two alternative tasks.
- Three further warnings or recommendations.
- Eight topic plinths.
- Multiple visual indicators on each plinth.
- A progress dashboard with three tabs.
- Confidence comparisons.

There is enough material here for several separate pages.

The most important recommendation is also repeated in the “Needs you” area.

I would reduce Home to four main elements:

1. A compact header.
2. One clear recommendation with an estimated duration.
3. The observatory and its eight topics.
4. A small summary of today's progress.

Move detailed progress, weaknesses and alternative activities into a deliberate secondary panel.

Give the artwork room to do its job.

### 6. The background integration looks unfinished

**Screens 2–4, 37**

The Earth background on its own is considerably stronger than its presentation on Home.

On screen 2 there is a large, flat black area beneath the header, with a conspicuous horizontal boundary where the artwork begins.

Screens 3 and 4 have a related problem. The black area across the top interrupts the observatory dome, making it feel as though the scene has been fitted into a rectangular opening.

The left and bottom edges of some scenes also feel artificial.

I would extend the artwork to fill the viewport and use carefully controlled gradients behind the interface. Compose the scene specifically around the intended position of the navigation and recommendation.

The observatory should feel like the environment the student is standing in.

### 7. Several pages contain obvious text collisions or truncation

**Screens 3–5, 9, 16, 17, 29–34**

| Screen | Problem |
|---|---|
| 3 | “Weight and gravitational fiel...” and “Falling objects and terminal vel...” lose important parts of their names. |
| 4 | “Absolute magnitude and the H...” is incomplete. |
| 5 | The recommendation ends with an ellipsis despite ample empty space beneath it. Radioactivity and Astrophysics are visibly cut short. |
| 9 | “Your rocket” collides with “On the launch pad”. |
| 16 | Several experiment labels and supporting controls are exceptionally cramped. |
| 17 | The controls encroach on the carbon-12 information card. |
| 29 | Navigation labels overlap each other and the profile is cut off. |
| 30 | Widespread clipping affects nearly every section. |
| 32 | The rocket scene extends off the right edge. |
| 33 | Graph headings and several controls are clipped. |
| 34 | The neighbouring topic choices are only partially visible. This may be intentional horizontal scrolling, but the presentation is awkward. |

The rocket heading collision is an easy and worthwhile demo fix.

Long physics topic names are normal. The components need to accommodate them naturally, usually through two-line labels and flexible heights.

### 8. The plain Home looks more complicated than the story Home

**Screen 5**

This is an important missed opportunity.

The student turning story mode off receives eight circular charts, a large collection of statistics, a history graph, a simulation grid and several segmented skill bars.

Almost everything is competing for attention.

The recommendation card also has a large empty middle while its description is truncated.

I would make the plain Home substantially calmer:

1. Today's most useful activity.
2. A simple topic list showing progress and reviews.
3. Recent results.
4. A link to detailed progress.

Screen 28 is a much better starting point for this layout. Its information density is more controlled and its primary task is easier to understand.

### 9. The star system requires too much interpretation

**Screens 2–8, 11, 13, 28, 31**

Students encounter quite a large vocabulary:

- Nebula.
- Protostar.
- Igniting star.
- Main-sequence star.
- Fading star.
- Lit.
- Secure.
- Rescue.
- Relight.
- Review.
- Proven in exams.

There are also stars, dots, diamonds, warning triangles, coloured rings and numerical fractions.

The individual pieces are understandable with explanation. Together they create a considerable learning burden.

Screen 28 has the best visible key. The coloured galaxy on screens 7 and 8 would benefit from an equally accessible explanation.

I would make the learning states the foundation:

| Student-facing meaning | Story equivalent |
|---|---|
| Not started | Nebula |
| Learning | Protostar |
| Passed a check | Lit star |
| Strong understanding | Main-sequence star |
| Review due | Fading star |

Keep other achievements separate from that sequence.

There is also a visible tension between the relatively low thresholds for lighting a star on screen 13 and the use of “secure” on screen 5. If those figures represent different achievements, the distinction needs to be unmistakable.

### 10. The galaxy is spectacular but difficult to read as a working map

**Screens 6–8, 31**

The galaxy makes an excellent visual reward. Its usability as a revision selector is less convincing.

The individual stars are small. Some are hard to distinguish from the surrounding decorative light. The bright centre competes with the actual progress markers. There is considerable distance between topic names and their relevant stars.

On screen 31, the galaxy is squeezed into the middle of a tall phone screen. There is a great deal of unused space above and below, while labels crowd the artwork.

I would add:

- A clear selected-topic state.
- A visible indication of the next recommended star.
- A compact topic list that can accompany or replace the map.
- A simple legend.
- Larger, distinct markers for stars requiring attention.

For phones, I would initially show the galaxy with a topic list underneath. Selecting an arm could bring that arm into focus.

### 11. The rocket screen looks like a separate, less polished product

**Screens 9, 32**

The rocket itself is quite attractive. The surrounding presentation lets it down.

The left checklist is lengthy and administrative. The four gold panels on the right look heavy. The construction tower is visually thin, and the dark lower portion of the scene feels unfinished.

There is also a large amount of vacant space between the rocket and the right panel.

The overall effect is a checklist with a rocket beside it.

I would reverse the visual emphasis:

- Make the rocket larger and more dramatic.
- Give it believable lighting and a launch structure.
- Identify the next missing component directly on the illustration.
- Show one clear next task.
- Collapse completed checklist sections.
- Show one overall construction figure and one fuel figure.

The student should feel excited about completing the machine.

### 12. The study pages lose much of the personality of Cosmos

**Screens 11–15, 19, 20, 25**

The transition from the observatory to a study page is abrupt.

Suddenly the student is in a nearly black document interface with a sidebar, borders and text panels. Most signs of their personal journey have disappeared.

The concentration-friendly background is appropriate. The lack of visual continuity is the problem.

I would retain a restrained connection through:

- The current topic colour.
- A small, distinctive topic illustration.
- A consistent star and progress indicator.
- A persistent header.
- A clear route back to the relevant place in the galaxy.

The learning screens should remain calm. They do not need full-screen space backgrounds.

### 13. The Star check start page wastes space and overexplains the rules

**Screens 13, 34**

Screen 13 contains a lot of dense procedural information at the top and an enormous empty area below.

The paragraph explains question selection, repetition, early termination, first checks, review checks and three different score thresholds.

This is a poor use of the student's attention immediately before answering questions.

I would present a compact central card:

> **Activity and half-life**  
> 10 questions · About 6 minutes  
> Covers activity, half-life and calculations.
>
> **Start check**

Below that, provide a smaller explanation of what the student can achieve and an optional “How checks work” link.

Screen 34 would benefit from the same simplification.

### 14. The star page contains too much technical inventory

**Screen 11**

The page gives equal visual weight to the student's next step, learning material, laboratory and detailed question-bank statistics.

Students are told there are 23 different questions, 89 number versions, multiple question formats and a specific first-check length.

Most of this is information about the construction of the website.

I would keep:

- What the student needs to understand.
- How they are doing.
- What to do next.
- How long each activity takes.

The detailed question inventory could live behind an information button or in the teacher view.

### 15. The topic map looks like an internal production tracker

**Screen 25**

“Content ready, screen or link to build”, “To write or build”, “Written” and “Linked” are development statuses.

They are accompanied by extensive question counts, version counts and release information.

For a student, this is confusing. It gives the impression that they are looking at a content-management system.

A student-facing topic map should show something closer to:

| Key idea | Understanding | Next step |
|---|---|---|
| Atoms and isotopes | Strong | Exam practice |
| Alpha, beta and gamma | Strong | Review next week |
| Detection and background radiation | Review due | Start check |
| Uses and dangers | Not started | Learn |

Keep the detailed production map for internal use.

### 16. The labs have a different visual language from the rest of Cosmos

**Screens 16–18**

These clearly belong to a family of simulations. They are less obviously members of the Cosmos family.

The heavily bevelled controls, blue-grey gradients, condensed lettering, glowing dots and dense sidebars create an industrial instrument-panel appearance.

The Radioactivity Lab is the strongest of the three. Its broader typography and simpler central scene are easier to read.

The Forces Lab is the weakest visually. Its large number of tiny controls and very narrow lettering make it feel dated.

I would use the Radioactivity Lab as the starting point for a common lab design, with the same typography, buttons and navigation as the wider site.

The scientific instrument character can remain in the experiment itself.

### 17. The learning pages are excessively text-heavy in places

**Screens 11, 12, 14, 15, 25**

Screen 12 is well organised, but the page about atoms and isotopes contains no substantial illustration of an atom.

A student has to process definitions, nuclear notation, worked calculations and misconceptions through text alone.

This is an obvious opportunity given the excellent atom model already visible on screen 17.

I would add:

- A labelled atomic diagram.
- A visual comparison of two isotopes.
- Consistent colour for protons, neutrons and electrons.
- A very short retrieval question after each explanation.

On screen 14, I would give the active error-spotting problem more room and reduce the prominence of the next problem until the first has been completed.

### 18. The teacher view needs a clearer hierarchy of urgency

**Screen 27**

There is valuable information here, but the table is dense and the four warning categories have broadly equal weight.

A teacher scanning the page needs to know who requires immediate attention and why.

Short progress bars of similar colour are also difficult to compare across the table. A dash could mean a topic has not been taught, attempted or included.

I would introduce:

1. A short class summary.
2. Prioritised students requiring attention.
3. Clearly defined empty states.
4. A topic heatmap with numerical values.
5. A compact indicator for each student's course.
6. More neutral wording for suspected self-marking discrepancies.

“Marks their own answers high” is quite accusatory. “Self-marking differs from checked results” is fairer and more informative.

### 19. Some of the recommendations sound discouraging

**Screens 2–4, 29**

The student is greeted by several negative messages:

- Rescue.
- Starting to slip.
- Needs you.
- Rated too high.
- Your weakest skill.

Maya is performing very well in screen 4, yet the Home page still leads with problems. Even a skill score of 79% is presented through the student's weakness.

I would introduce a more encouraging balance.

| Current wording | Suggested wording |
|---|---|
| Rescue I-V graphs | Keep I-V graphs strong |
| Needs you | Worth a look |
| Rated too high | Check your confidence |
| Your weakest skill | A skill to improve |
| It's starting to slip | A quick review will help it stick |

The design should recognise what the student has already achieved, particularly late in the course.

### 20. The reward book visibly contains placeholder material

**Screen 22**

The book itself is attractive, but the page explicitly says “The full extract goes here”.

The right page is almost entirely empty. The page counter says “Pages 1 of 1”, and the navigation arrows appear inactive.

This immediately breaks the illusion of receiving a reward.

For the demo, complete one short reading experience properly. An original or appropriately licensed passage would be sufficient to demonstrate the concept.

### 21. The quote cards need editorial and visual consistency

**Screen 23**

The cards have potential, but the different crop heights and text lengths make the set feel uneven.

The Feynman portrait is awkwardly cut through the face. Several quotes are cramped. The small supporting text is difficult to read. The thick pale frames are visually dominant.

The repeated collection of quotations beneath the cards also adds considerable length.

I would standardise the card proportions and image treatment, shorten the visible quotation where appropriate, and provide a large reading view for each card.

### 22. The front page exposes too much of the development process

**Screen 26**

As an internal index, this is useful.

As the opening of a staff demonstration, it diminishes the impact of the product. “Every mock-up”, references to an older name, repeated Demo badges and descriptions of incomplete work make the site feel less coherent than its strongest pages deserve.

I would give staff a dedicated demonstration entrance with four student profiles, a teacher profile and a short introduction.

Keep the full development index available separately.

---

# 4. How well it holds together as one site

## Overall assessment

Cosmos currently has four recognisable visual styles.

| Area | Visual character | Cohesion |
|---|---|---|
| Story | Cinematic astronomy, brass, wood, warm light | Strong |
| Study | Dark revision dashboard with blue panels | Reasonable |
| Labs | Industrial simulation software | Weakest connection |
| Teacher | Compact analytical dashboard | Appropriate but generic |

There is enough common colour and typography to connect many of the pages. The underlying design rules still need consolidating.

## 1. Colour

The navy, gold and soft white combination works very well.

The topic colours are also successful. They give the galaxy structure and help communicate progress.

The problem is the number of slightly different shades of blue, black, gold and grey used for similar purposes.

I would establish a small shared palette.

| Role | Suggested direction |
|---|---|
| Main background | Midnight navy `#060914` |
| Main panel | Deep navy `#0E1429` |
| Raised panel | Indigo navy `#171F3E` |
| Primary action | Warm gold `#F5BB38` |
| Selected item | Indigo `#394C99` |
| Main text | Soft white `#F4F5FC` |
| Secondary text | Pale blue-grey `#B9C3DC` |
| Positive result | Mint `#71DDB5` |
| Review due | Amber `#FFBC64` |
| Incorrect answer | Soft coral `#FF897D` |

These are starting colours for testing, rather than measured samples from the screenshots.

Reserve topic colours for navigation, subject identity and diagrams. Use semantic colours consistently for learning feedback.

## 2. Typography

The rounded, heavy headings have personality and suit a site for teenagers.

They become less effective when used repeatedly at small sizes. Some headings are so heavy that they lose clarity.

The serif lettering on the opening, astronomical chart and historical quotations is an excellent contrast.

I would use three clear typographic roles:

1. A distinctive display face for major headings.
2. A highly readable sans serif for explanations, buttons and data.
3. A traditional serif for quotations, historical material and the astronomical chart.

Remove the additional condensed lab typography.

Mathematical notation, superscripts and subscripts should receive particular attention. Several nuclear symbols are visually tiny relative to the surrounding text.

## 3. Spacing

Spacing is one of the least consistent elements.

Screen 13 has an enormous unused area. Screens 2–5 have almost no breathing room in their information panels. Screen 19 feels much closer to the right balance.

I would use a shared spacing system based on multiples of 4 and 8 pixels.

- 8px between closely related items.
- 16px between controls or paragraphs.
- 24px inside substantial cards.
- 32px between major sections.

Responsive layouts should rearrange content before reducing text size or padding.

## 4. Buttons

The gold primary action is a strength.

Secondary buttons vary considerably between dark blue rectangles, outlined pills, gradient controls, underlined links and small icon buttons.

I would define four standard types:

1. **Primary** — gold, one obvious next action.
2. **Secondary** — solid indigo.
3. **Tertiary** — understated text or outline.
4. **Selected** — consistent indigo fill, clear border and readable label.

Use a comfortable minimum height of around 44–48px for major touch controls.

## 5. Icons

The simple line icons in the main navigation work well.

The collection of stars, sparkles, diamonds, dots, circles, flags and warning triangles needs more discipline.

Use the same icon for the same meaning everywhere. In particular, establish one shared set of star states across the galaxy, sidebar, topic map and signed-in Home.

Important information should remain understandable without relying entirely on colour.

## 6. Panels and borders

There are too many boxes within boxes.

This is particularly noticeable on screens 2–5, 11, 15 and 16–18.

The content itself often provides sufficient structure. Reduce borders, use spacing to separate sections, and reserve strong outlines for selected or interactive elements.

Gold borders should feel special. At present they appear frequently enough to lose some of their value.

## 7. Navigation between different parts

The navigation changes considerably.

A student moves from Galaxy, Collection, Plan and Tools to a Cosmos breadcrumb, then to a different question header, then into a lab with its own controls.

I would keep a common compact header across every student area, containing:

- Cosmos or Home.
- Current topic and activity.
- Return to the previous learning context.
- Essential tools.
- Student profile.

Labs may need a smaller version, but the student should always recognise where they are.

The teacher view can remain more restrained while sharing the same underlying typography, buttons and colours.

---

# 5. Artwork — creative direction

## My recommendation

**Make Cosmos feel like a private astronomical observatory belonging to a young scientist.**

The best imagery already points towards this. It combines Victorian scientific instruments, contemporary astronomy, historical discovery and the student's own progress.

That is a rich enough visual identity to support the whole product.

I would avoid gradually introducing unrelated science-fiction styles as new pages are created.

## 1. Keep and build around the Earth observatory

**Screens 1, 2, 37**

**Verdict: excellent.**

The standalone Earth background is one of the strongest assets in the set.

Its strengths are:

- The believable horizon and depth.
- The distant launch tower.
- The amber cabin light.
- The beautifully restrained night sky.
- The physical arrangement of the glass display cases.
- The sense that something is about to happen.

I would commission or prepare alternative compositions for different screen shapes, especially portrait phones.

The important objects need to remain visible when navigation and task cards are present.

## 2. Keep the galaxy, with more control over its brightest areas

**Screens 7, 8**

**Verdict: distinctive and commercially strong.**

The coloured spiral is the strongest promotional image for Cosmos.

The finished version is genuinely impressive. The different arm colours are clear, and the gradual accumulation of stars makes the transformation satisfying.

The central white region is slightly overpowering. Some of the colours become very intense in screen 8.

I would reduce the brightest central glow, retain more detail in the coloured clouds, and ensure the interactive stars have a distinct visual treatment.

The galaxy should look equally convincing when only a handful of stars are lit.

## 3. Preserve the antique astronomical chart

**Screen 6**

**Verdict: excellent concept, needs legibility work.**

The fine grid, compass, frame, engraved lettering and monochrome galaxy make a convincing historical object.

This is a beautifully appropriate precursor to the coloured galaxy.

I would increase the visibility of the labels, simplify the astronomical key and give the chart slightly warmer ivory markings.

The contrast between chart and galaxy is a major creative asset.

## 4. Refine the ship's deck

**Screens 3, 4**

**Verdict: very good, slightly overworked.**

The warm wooden room and immense circular aperture are effective. Seeing the galaxy from inside makes the student's progress feel tangible.

The scene becomes quite crowded around the display cases. The brightly coloured indicators and gold labels compete with the richly detailed woodwork.

I would simplify the base of the scene, improve the integration of the dome at the top, and make the artefact labels look more convincingly attached to their cases.

I would also consider carrying a few recognisable items from the original Earth observatory onto the ship. That would strengthen the sense of continuity.

## 5. Keep the museum-style artefacts

**Screens 21, 35**

**Verdict: excellent presentation.**

Dark backgrounds, directed lighting, fine materials and a concise information panel are exactly right.

One concern is historical fidelity. The illustrated telescope appears to be an ornate wooden and brass instrument on a stand, while the accompanying description refers to a long paper-covered tube.

The existing “Artist's impression” label helps, but educational objects should correspond as closely as possible to their descriptions.

I would establish a consistent museum catalogue style across all eight artefacts.

## 6. Develop the discovery illustrations into a coherent collection

**Screen 36**

**Verdict: good enough to use, with art direction.**

The illustrations are visually attractive. The comet, pulsar and ringed planet are particularly effective.

The black backgrounds make them easy to imagine within Cosmos. The silhouettes are clear and the luminous treatment suits the galaxy.

There is some variation between painterly illustration, realistic astronomical rendering and diagram-like effects.

I would standardise:

- The direction and intensity of lighting.
- How much glow surrounds objects.
- Their apparent scale within each card.
- The background treatment.
- The relationship between artistic interpretation and scientific explanation.

Each discovery should have a clear identity even when shown as a small thumbnail.

## 7. Rework the rocket environment

**Screen 9**

**Verdict: below the standard of the observatory.**

The rocket has interesting surface detail. The surrounding tower, horizon and interface feel comparatively flat.

This should be one of the most exciting scenes in the product.

I would create a fully illustrated launch complex at twilight, with floodlights, substantial structures, distant buildings and atmospheric depth.

The same location should be recognisable from the Earth Home background.

## 8. Improve the presentation of the books and quote cards

**Screens 22, 23**

**Verdict: promising, unfinished.**

The physical book, decorated covers and aged paper fit the observatory beautifully.

The quote-card frames are less successful. They look like a separate digital collection.

I would draw on antique scientific publications, archival photographs, engraved borders, dark cloth covers, gold foil and museum labels.

The collection should look as though it belongs in the cabin or ship's library.

## 9. Bring scientific accuracy into the art direction

The website makes real scientific and historical claims. The artwork therefore needs an editorial standard alongside its visual standard.

I would distinguish consistently between:

1. Real astronomical photographs.
2. Historical photographs and reproductions.
3. Artist's impressions.
4. Simplified scientific models.
5. Fictional progress imagery.

Screen 10 already demonstrates good practice by identifying the photograph and its source.

---

# 6. New ideas — best first

## 1. Give every student a personal record of their journey

**Page: Galaxy and Home**

Add a way to revisit the galaxy at earlier dates.

A student could compare:

- Their first day.
- Their first completed topic.
- Launch day.
- Last month.
- Today.

The most powerful reward may be seeing how far they have come.

This would make the galaxy useful even for students who are already close to completing everything.

## 2. Make every completed session visibly change the observatory

**Page: Home and session completion**

After a successful revision session, show exactly what has changed in the student's world.

For example:

> **You strengthened Electricity**  
> Two stars reviewed. One new star lit.  
> Your telescope has gained a new lens.

Then return the student to the relevant part of the observatory.

The essential idea is a clear connection between the physics they just learnt and the reward they received.

## 3. Introduce a genuinely simple focus mode

**Page: Home, Learn, questions and labs**

Offer a prominent option such as:

> **I've got 10 minutes. Give me something useful.**

The student enters a clean sequence containing one explanation, a few questions and a brief review.

Hide the wider dashboards, collection, galaxy and detailed statistics until the session is finished.

This would be particularly valuable on phones and for students who find large dashboards overwhelming.

## 4. Turn the telescope into a scientific discovery tool

**Page: Earth Home and Galaxy**

Let students use the telescope to investigate the objects in screen 36.

A student could discover a pulsar, binary star or comet, then encounter a short physics question connected to it.

Examples:

- Why does a pulsar appear to flash?
- What keeps two stars in orbit?
- Why does a comet's tail point away from the Sun?
- How do astronomers work out a star's temperature?

This gives the telescope a meaningful role and creates opportunities to apply curriculum physics beyond exam questions.

## 5. Give each topic arm a distinct destination

**Page: Galaxy**

When a student selects a topic, move from the whole galaxy to a detailed view of its arm.

The arm could contain individual named stars, the student's next recommendation, relevant experiments and the artefact they are working towards.

For example:

> **Radioactivity**  
> 7 of 9 key ideas secured  
> 1 review due · 2 ideas remaining  
> Next destination — Nuclear fission

This would also solve much of the current map's legibility problem.

## 6. Create an intelligent mistake collection

**Page: Study and exam practice**

Collect actual misconceptions in a personal revision notebook.

For example:

> **I confused mass number with neutron number.**  
> Mass number counts protons and neutrons together.
>
> **Try a similar question**

Group mistakes by concept and show when the student has subsequently corrected them.

This could become one of the strongest educational features on the site.

## 7. Let students see the difference between confidence and evidence

**Page: Progress**

Create a simple chart comparing how confident the student feels with what their recent work demonstrates.

Divide ideas into four understandable groups:

- Strong and confident.
- Better than you think.
- Worth checking.
- Still learning.

This would be a more constructive presentation of the current confidence warnings.

## 8. Give the teacher a class-wide misconception view

**Page: Teacher view**

A teacher should be able to see something like:

> **11 students counted neutrons incorrectly this week.**  
> Most used mass number without subtracting atomic number.

Then show one representative anonymous response and a suggested example to teach.

This would turn the teacher dashboard into a particularly useful lesson-planning tool.

## 9. Make the labs generate evidence students can keep

**Page: Labs and collection**

Allow a completed experiment to produce a page in a personal laboratory notebook.

It could contain:

- The student's hypothesis.
- A diagram of the apparatus.
- Their readings.
- Their graph.
- Their conclusion.
- One exam-style interpretation question.

The existing Forces and Electricity experiments are particularly well suited to this.

## 10. Create a calm final-weeks mode

**Page: Home and planner**

As exams approach, offer a simplified view concentrating on:

1. Frequent mistakes.
2. Unfinished specification points.
3. Timed exam practice.
4. Targeted reviews.
5. A realistic workload for the remaining days.

The galaxy can remain available as a record of accomplishment.

The tone should become increasingly reassuring as exams approach.

## 11. Make completing a topic a significant scientific event

**Page: Galaxy and story moments**

Each completed arm could unlock a beautifully presented real scientific observation.

For example:

- Forces — an orbital manoeuvre.
- Electricity — an extraordinary electrical discharge.
- Waves — a gravitational-wave observation.
- Radioactivity — a medical tracer image.
- Astrophysics — the Pale Blue Dot.

A brief explanation could connect what the student has learnt to the observation.

Screen 10 provides an excellent visual template.

## 12. Introduce a student-friendly end-of-session summary

**Page: Planner and Star check completion**

A calm final screen could answer three questions:

- What did I improve?
- What still needs attention?
- What should I do next time?

Include a small visual of the stars affected and a definite stopping point.

Students should be able to close the website feeling that they have done enough for today.

---

# 7. The five changes that would most improve the staff demo on 5 January

With relatively little time before the demo, I would concentrate on a small number of highly visible improvements.

## 1. Fix the guided marking example

**Screen 15**

This is the highest priority because it affects educational credibility.

Remove misleading keyword ticks, present the actual misconception clearly, and demonstrate a student correcting it.

The demonstration should make teachers think, “That would help my students mark their work more accurately.”

A visually impressive galaxy will struggle to recover the room if the marking appears unreliable.

## 2. Simplify and polish the three story Home screens

**Screens 2–4**

These are likely to appear repeatedly during the demonstration.

- Remove the black background boundaries.
- Reduce the recommendation panel.
- Remove duplicated warnings.
- Fix truncated topic names.
- Enlarge the topic and progress information.
- Give the observatory more space.
- Make Maya's Home acknowledge her substantial progress.

Show Priya, Leo and Maya in succession so the audience can appreciate the transformation.

## 3. Prepare one completely polished learning journey

**Screens 11–20**

I would choose Radioactivity and demonstrate:

1. A recommendation on Home.
2. A selected star.
3. A short illustrated explanation.
4. The atom or half-life simulation.
5. A misconception exercise.
6. A real exam question.
7. Accurate guided marking.
8. The resulting change in progress.

Make these pages share a consistent header, typography, button treatment and topic identity.

One convincing end-to-end learning experience will communicate more than a tour of twenty partially finished features.

## 4. Fix the most conspicuous layout failures on laptop and phone

**Screens 5, 9, 18, 29, 30, 32, 33**

For the demo, prioritise:

- The rocket heading collision.
- Controls covering the Electricity Lab.
- The broken Story Home navigation on phones.
- The collapsed plain Home dashboard.
- The phone lab overflow.
- The inaccessible-looking phone rocket composition.

At minimum, have a genuinely convincing phone journey from Home to a study activity and back.

If parts remain unfinished, identify them honestly during the demonstration. Do not present the entire mobile experience as ready.

## 5. Create a dedicated staff demonstration entrance and ending

**Screens 1, 6–8, 10, 21–23, 26–28**

Replace the mock-up directory as the demonstration entrance.

Open with a clean Cosmos title and a brief purpose statement. Provide clearly labelled student stages and a separate teacher view.

Remove visible placeholder copy and development statuses from the intended demonstration route.

I would structure the demonstration in this order:

| Stage | What to show |
|---|---|
| Opening | The quotation and empty Earth observatory |
| Motivation | Priya's early progress and rocket |
| Transformation | The astronomical chart becoming the coloured galaxy |
| Learning | One complete Radioactivity journey |
| Personalisation | Leo and Maya's different progress |
| Practical use | Story mode off and the revision planner |
| Teacher value | Class overview and students requiring attention |
| Closing | The completed galaxy and Pale Blue Dot |

Finish on the strongest emotional image rather than the development index.

---

# 8. Priorities after the demo

| Deadline | Priority |
|---|---|
| **5 January — staff demo** | Educational credibility, polished Home screens, one complete learning journey, visible layout fixes and a coherent demonstration. |
| **Mid January — basic student version** | Reliable phone layouts, clear navigation, readable learning content, trustworthy marking, straightforward progress and accessible controls. |
| **Mid February — full version** | Consistent visual system, refined labs, finished artwork, complete collections, stronger teacher tools and a fully integrated story experience. |

I would avoid spending the period before 5 January producing large quantities of additional reward artwork. There is already enough excellent imagery to establish the concept.

## Final judgement

The biggest danger for Cosmos is feature overload. The screenshots show an enormous amount of thought and ambition, and almost every screen contains another idea.

The strongest moments are the simplest ones. The opening quotation. The empty observatory. The gradually illuminated galaxy. The telescope against darkness. The tiny photograph of Earth.

Those moments give Cosmos its identity.

**Make the surrounding interface quieter, the learning clearer and the progress easier to understand.** If the rest of the website reaches the standard of its best artwork and educational ideas, Cosmos could become a remarkably distinctive revision platform.