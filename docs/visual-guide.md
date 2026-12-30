# Cosmos visual guide

> **In use since Tue 22 Dec 2026, when John said yes.** ChatGPT led on images and visual style. Claude checked readability, physics, what can be built and John's decisions. This is Cosmos's own guide. John's masters, `docs/STYLE-GUIDE.md` and `docs/BUILD-STANDARDS.md`, are unchanged: their core rules always apply. Where this guide clashes with `CLAUDE.md`, `HANDOVER.md` or a master, the clash is listed for John in `docs/decisions.md`, section 4.

Cosmos is a physics revision website for Pearson Edexcel International GCSE Physics and Double Award students aged 14–16.

Dimensions are CSS pixels unless stated otherwise.

## 1. The visual idea

**Cosmos is a private observatory where a young scientist gradually discovers their own universe.**

It combines the atmosphere of an astronomical observatory, the precision of a scientific instrument and the extraordinary scale of space. The student gradually travels from a familiar place on Earth into a galaxy shaped by their own work.

1. Learning comes first. Every ordinary page has one obvious next action.
2. Progress visibly changes the environment. A static illustration with a changing score is insufficient.
3. Give beautiful things space. Remove competing information before reducing text or artwork.
4. Respect the student's age. Avoid childish characters, exaggerated praise and novelty effects.
5. Reward curiosity with real discoveries, instruments and human stories.
6. Every page belongs to the same website. Share components, terminology, colours and typography.
7. Nothing spills, overlaps, jumps unexpectedly or gets cut off.

## 2. The five page families

| Family | Intended feeling | Visual treatment |
|---|---|---|
| Story | Wonder and ownership | Illustrated environments, warm light and restrained controls |
| Study | Concentration | Solid midnight background, clear typography and generous working space |
| Lab | Experiment and discovery | Precise instruments, prominent experiments and dedicated controls |
| Teacher | Clarity and judgement | Compact tables, explicit labels and restrained colour |
| Story off | Calm efficiency | Direct navigation, conventional progress displays and minimal decoration |

1. Keep the student's location, identity and route home recognisable throughout.
2. Keep essential tools within reach during every task.
3. Use the same learning records and terminology across equivalent activities.
4. Story mode off removes fictional language and decorative rewards from the main workflow.
5. Historical quotations, discoveries and major story moments may occupy the entire screen.

## 3. Colour

### 3.1 Core palette

Keep every colour in `tokens.css`. Canvas drawing reads the same values through `palette.js`. No duplicated colour definitions.

| Token | Hex | Purpose |
|---|---|---|
| Background | `#03050D` | Main background |
| Surface | `#0E1429` | Cards and navigation |
| Raised surface | `#171F3E` | Secondary controls |
| Hover | `#222E55` | Hovered surfaces |
| Divider | `#303B5C` | Decorative divisions |
| Control edge | `#65749B` | Control boundaries |
| Text | `#F4F5FC` | Main text |
| Secondary text | `#BAC5DC` | Supporting text |
| Gold | `#F5B301` | Start and primary action |
| Gold ink | `#151107` | Text on gold |
| Selected | `#2C3F92` | Current tab or selection |
| Blue | `#0072B2` | Done, Save and correct: fills, icons and edges only, never text on dark |
| Vermillion | `#D55E00` | Incorrect and "not yet" |
| Orange | `#E69F00` | Warnings only, always with the warning icon |
| Link | `#8FD1FF` | Text links |
| Focus | `#A9DCFF` | Keyboard focus |

### 3.2 Topic colours

These colours belong to the painted galaxy. Keep their order and identity across the website.

| Topic | Colour | Hex | Icon |
|---|---|---|---|
| Forces | Orange | `#FF9F43` | Force arrow |
| Electricity | Yellow | `#FFD84A` | Lightning bolt |
| Waves | Blue | `#5ECBFF` | Wave |
| Energy | Green | `#7BED6F` | Transfer arrows |
| Matter | Pink | `#F78FB3` | Particle cluster |
| Magnetism | Violet | `#C58BFF` | Magnet |
| Radioactivity | Mint | `#5FF0C0` | Radiation symbol |
| Astrophysics | Periwinkle | `#A3A8FF` | Ringed planet |

Use topic colours for subject identity. Never use them to judge an answer.

### 3.3 Meaning and accessibility

1. Correct answers use blue, a tick and a clear result. Incorrect answers use vermillion, a cross and the correction. The words themselves stay in the main text colour. Keep vermillion out of data series.
2. Reserve ticks for confirmed achievements. Matching words alone never earn ticks.
3. Confidence is the sole red, amber and green exception. Buttons show numbers 1–5 only. Provide a separate labelled key.
4. Every colour meaning has a visible key or direct label. Essential distinctions also use words, shapes, patterns or symbols.
5. Progress indicators include numerical values. Distinguish review due from achievement already earned.
6. Use Okabe–Ito for data series. Its additional colours are `#56B4E9`, `#009E73`, `#CC79A7`, `#F0E442` and `#000000`. Choose combinations suitable for the background.
7. Maintain contrast of 4.5:1 for ordinary text and 3:1 for large text and essential graphics. Test colour-vision deficiencies and greyscale.

## 4. Typography

Use Exo 2 for headings, Nunito Sans for reading, interfaces and data, and IM Fell English for the astronomical chart and historical quotations. Use the same families in labs.

Supply fonts as `.woff2`. Use tabular numerals for measurements and tables.

### Type scale

**Not final.** Use these sizes for now. John will judge them on the real pages (22 Dec).

Values show size and line height.

| Role | Laptop | Phone | Weight |
|---|---|---|---:|
| Opening quotation | 38/52 | 28/38 | 400 |
| Page heading | 32/38 | 27/33 | 800 |
| Section heading | 24/30 | 22/28 | 700 |
| Card heading | 20/26 | 20/26 | 700 |
| Question | 20/30 | 20/30 | 700 |
| Lesson text | 19/29 | 19/29 | 400 |
| Worked equation | 20/32 | 20/32 | 400 |
| Interface text | 16/23 | 16/23 | 600 |
| Button | 17/23 | 17/23 | 700 |
| Caption | 14/20 | 14/20 | 400 |
| Teacher table | 15/22 | 15/22 | 400 |

1. Reserve 14px for captions. No smaller student text.
2. Keep reading lines between 45 and 70 characters where space permits.
3. Left-align teaching material. Use capitals only for short labels.
4. Never truncate topic names, instructions within exam questions, answers or results.
5. Give each specification point one concise statement without a second explanatory line.
6. Support text enlargement to 200% without lost content or controls.

## 5. Layout and spacing

### Grid

| Viewport | Content | Each margin | Columns | Gutter | Study sidebar |
|---|---:|---:|---:|---:|---:|
| 1470 | 1344 | 63 | 12 | 24 | 264 |
| 1280 | 1184 | 48 | 12 | 24 | 240 |
| 1180 | 1116 | 32 | 12 | 20 | 224 |
| 1024–1179 | Fluid | 24 | 12 | 20 | 224 |
| 768–1023 | Fluid | 24 | 8 | 16 | Drawer |
| 390 | 358 | 16 | 4 | 12 | Drawer |
| 320 | 288 | 16 | 4 | 12 | Drawer |

The sidebar sits inside the content width. Interpolate between laptop sizes. Below 768px use one main content column.

### Dimensions

- Use spacing of 4, 8, 12, 16, 24, 32, 48 and 64px.
- Use minimum header heights of 64px on laptops and 56px on phones.
- Give cards 24px padding on laptops and 16px on phones.
- Separate related controls by 8px and major sections by 32px.
- Limit reading columns to 760px.
- Collapse learning columns below 380px each and dashboard columns below 260px each.

### Home

1. Both Home modes fit laptop screens without scrolling at normal text size.
2. Lead with one recommendation. Allow two secondary “Or” choices.
3. Show progress, exam practice, labs and skills without duplicating recommendations.
4. Keep the illustrated Home recommendation within 344px width and permanent panels within 35% of the scene.
5. Protect the central sky, telescope and display cases. Extend artwork to every edge.
6. Move detailed statistics into Progress.

### Phones

**When we come to the mobile version, simplify each page by hiding elements behind buttons** (John, 22 Dec). Keep the next action in view.

1. Stack content vertically. Replace desktop navigation with compact navigation and a menu.
2. Put the next action before statistics.
3. Place a named topic list beneath the galaxy.
4. Stack the rocket, progress and construction tasks.
5. Show one principal experiment area at a time.
6. Prevent page-wide horizontal scrolling. Give maps and tables their own contained scrolling area. An equation that is too wide gets smaller, down to 16px, before it gets one.

## 6. Components and interaction

1. Give every pressable control a 48px target. Keep controls in consistent positions.
2. Use gold for Start, blue for Done and Save, navy for editing, and outlines for Back and Cancel.
3. Show words on primary actions, Done and deletion confirmations. Reset includes the undo arrow. Delete includes the bin symbol.
4. Use a switch for on/off, equal-width segments for a few choices, and checkboxes for ticks. Give each switch one label on its right.
5. Keep unavailable controls visible and greyed. Give the reason on activation.
6. Allow click placement wherever dragging is available.

### Component dimensions

| Component | Specification |
|---|---|
| Primary button | 48px minimum height, 20px horizontal padding, 12px radius |
| Secondary button | 48px minimum height, 16px horizontal padding, 10px radius |
| Input | 48px minimum height, 10px radius |
| Card | 16px radius, 1px border |
| Icon | 24px, 2px stroke |
| Checkbox | 24px inside a 48px target |
| Focus ring | 3px outline, 3px offset |
| Pop-up | 480px width, 85% maximum viewport height, 16px phone margins |

Use one outline icon family. Limit nested panels to two levels.

### States

- Hover brightens the surface. Place extra detail beside its existing label.
- Pressed controls darken without moving.
- Selected controls use indigo, white text and a visible boundary.
- Loading preserves dimensions.
- Editable items have a subtle boundary. Show pencils on hover only.
- Every control works by keyboard and displays focus.

### Pop-ups and saving

Use one centred shell. No close cross. Close through Done, Escape or clicking outside. Put Cancel left and Done right. Restore focus afterwards.

Prefer Undo to confirmation. Keep Undo and Redo together. Confirm only when saved work would be lost or an assessment rule requires confirmation.

Use one saving model throughout. Show routine feedback quietly in place.

## 7. Graphs, diagrams and physics

1. Give the figure the available space. Axes, labels and readings must remain visible throughout an experiment.
2. A marker touches the point or scale it identifies. Nothing intervenes.
3. Centre axis titles beneath or beside their scales. Write `Height (cm)`.
4. Preserve mathematical scale when resizing. Differentiate series through symbols and line patterns.
5. Put simulation controls in dedicated strips outside the scientific drawing.
6. Use consistent particle representations and label simplified models.

### Graph dimensions

Use 16px axis titles and tick labels, 2.5px data lines and 8px markers. Give a laptop graph at least 320 × 220px. On phones use the full available width and at least 220px height.

### Equations and assessment

1. Keep every equation on one line, including word equations and nuclides. Stack mass and atomic numbers correctly.
2. Align every equals sign vertically. Use one equals sign per line. Show the formula, substitute, rearrange if needed, then the answer with its unit, in that order (John, 22 Dec).
3. Use correct significant figures and a space between value and unit.
4. In isotope comparisons use X for every nucleus.
5. Make wrong options plausible and independent. No visual or wording clues give away the answer.
6. Spot the error identifies the first mistake and distinguishes its consequences.
7. Separate student answers, mark-scheme ideas and confirmed marks. Accept minor spelling slips without accepting different physics terms.
8. Follow the course's marking rules for calculations and “Show that” questions.

## 8. Artwork

**Every set must share a recognisable visual world.** Which style goes where (John, 30 Dec, after seeing [both styles side by side](../design-collaboration/briefs/2026-12-30-cosmos-style-comparison-chatgpt/cosmos-style-comparison-review-board.png)):

1. **[Midnight Press](../design-collaboration/approved/midnight-press/README.md)** for the rocket, its parts, the launch, all artefacts and the site's other illustrations.
2. **The Radioactivity Lab's picture style** for people, such as on the quote cards: bold purple outlines, orange accents, ivory fill. John said "might" about the cards, so he sees one finished card with a person before any others are made. The same style for everything inside the simulations, in all eight topics, and their stories (Claude's reading; John said "potentially").
3. **Real photos** where the real thing matters, such as galaxies and nebulae.

One exception: the galaxy painting on the Map stays as it is.

### Environments

- **Earth.** Show the coastal observatory at night. Use stone, glass, amber cabin light, a distant launch site and a deep blue-black sky.
- **Ship.** Use satin metal, glass, dark instrument housings and restrained warm lighting. No wood anywhere, the deck included (John, 22 Dec). Give the galaxy uninterrupted prominence.
- **Rocket.** Keep the approved exterior intact. Use an illustrated environment without a photographic backdrop.

Preserve shadow detail. Keep interfaces off busy artwork unless supported by shading or a panel.

### Galaxy

**The galaxy painting on the Map stays as it is, a named exception to Midnight Press. Nobody redraws it.** John, 30 Dec: "even if it's a bit of an exception to the rule, I think it's so central to the theme and I like it. So yeah, we'll keep it."

1. Before launch, use white stars on black with greys only. Never reveal the coloured galaxy early.
2. Place stars on the brightest part of their own arm. Align every diffraction spike.
3. Draw no trails, constellation lines, bubbles, dark halos or lighthouse beams over the painting.
4. Show individual names only for the selected arm.
5. Every discovery depicts the named object in our galaxy.

### Image production

| Asset | Working size |
|---|---|
| Landscape environment | 1280 × 720 |
| Portrait environment | 720 × 1280 |
| Galaxy | 1180 × 1180 |
| Artefact | 1100 × 1100 |
| Discovery | 1100 × 825 |
| Quote card | 720 × 1080 |

These are composition targets. Retain the largest available original. Never enlarge an image merely to meet a nominal master size. Inspect detailed scenes at their largest displayed size.

Supply separate portrait compositions where cropping loses important objects. Keep interface text outside artwork. Use compressed WebP or AVIF exports and transparency where required.

### Brief and approval

The brief supplies purpose, context, scientific references, existing assets, interface exclusions, crops, format and attribution requirements.

The visual lead chooses composition, lighting, treatment and prompt. Claude checks physics, dimensions, format and John's rules. John approves the result in its actual page.

Keep an approved picture sheet of the recurring places, instruments and materials, and give it with every brief so that a set stays recognisable.

## 9. Progress, rewards and movement

| State | Symbol | Meaning |
|---|---|---|
| Nebula | Dotted circle | Not started |
| Protostar | Central dot | Learning |
| Igniting star | Four-point star | Check passed at the student's target-grade score |
| Main-sequence star | Eight-point star | One pass at 90% |
| Fading | Dashed review marker | Review due |

Use these symbols in lists and keys. On the painted galaxy use the approved star artwork without additional rings.

1. Earned stays earned. Never introduce leaderboards.
2. Show what unlocks an item and progress towards it.
3. Collectables are rewards, never tasks. Give them carefully finished materials and collection numbers.
4. Books are cloth hardbacks without dust jackets. Open excerpts at their proper position.
5. Use verified quotations or John's own story text. Avoid spoilers.
6. Play Sagan's Pale Blue Dot reading only over that photograph.

### Motion

| Event | Duration |
|---|---:|
| Control feedback | 120ms |
| Panel opening | 220ms |
| Page transition | 300ms |
| Star lighting | 800ms |
| Artefact reveal | 1200ms |
| Major story transition | 4 seconds |

Keep scenes still between events, except that stars twinkle gently on the whole-galaxy view and stop when an arm is selected. Motion plays once. Allow story sequences to be skipped. Honour reduced motion with immediate state changes.

## 10. Words

1. Use plain, friendly UK English and scientifically accurate names.
2. Remove interface instructions, hints, repeated explanations and filler.
3. Use **Review**, **Start the check**, **Guided** and **website** consistently.
4. Describe the work objectively. Avoid judgement about the student's ability.
5. Keep dates in `Fri 11 Dec` format and times in 24-hour format.
6. Never expose development notes, placeholder passages or production statistics.

## 11. Teacher pages

1. Show priority misconceptions and students requiring attention first.
2. Identify class, course, reporting period and last update.
3. Distinguish Physics and Double Award totals, missing data and unattempted work.
4. Use neutral wording such as “Self-marking differs from checked results”.
5. Keep names and headings visible in large tables. Use 48px minimum rows and 12px horizontal cell padding.
6. Use fictional student data for demonstrations and shared development material.

## 12. Before anyone sees a page

- Check real output at 1470 × 956, 1280 × 720, 1180 × 720, 390 and 320px wide, including empty and full data.
- Check the galaxy with the fewest and the most stars lit. Earned stars stand out against the brightest clouds.
- Check alignment, text enlargement, longest names and every control state.
- Check keyboard access, colour vision, contrast and reduced motion.
- Check equations, marks, graphs and scientific accuracy.
- Check artwork crops, loading and performance on modest hardware.
- Check that the main action is obvious and nothing unnecessary remains.
- Obtain a fresh review before staff or student release.

---

# What this adds to John's style guide

1. **Five kinds of page** (story, study, lab, teacher, story off), so that strands building separately make pages that match.
2. **Set text sizes:** 19px lessons, 20px questions, 16px for controls, 14px for captions only. Not final.
3. **Set spacing, column widths and button sizes**, where John's guide leaves them open.
4. **Phones count from the start.** John's guide puts laptops first and phones only where an app says so.
5. **Limits on Home**, so that panels don't crowd out the observatory.
6. **Ticks only for ideas confirmed as correct**, never for matching words.
7. **The labs use the same fonts as the rest of the site.**
8. **One picture direction** for Earth, the ship, the rocket and the collection, with a reference sheet.
9. **Shared timings for movement.**

# How we settled the differences

| Subject | ChatGPT first said | Claude said | Agreed |
|---|---|---|---|
| Right and wrong | Mint and coral | Blue and orange | Blue and vermillion, with a tick or cross. Plain orange was too close to the gold Start button |
| Fonts | Three new ones | Keep the site's | Keep the site's: a swap gains too little |
| Lesson text | 17px | 18px or more | 19px, which one lesson already uses |
| Smallest text | 12px | 14px | 14px |
| Topic colours | Softer versions | Keep the galaxy's | Keep the galaxy's |
| Colour with a key but no second sign | Not enough | Already this project's rule | A second sign every time |
| Close cross on pop-ups | Yes | No | No: John's decision |
| Ship | Polished wood and brass | No wood | Metal and glass: no wood, the deck included (John, 22 Dec) |
| Image masters | 3840px | About 1200px is what the tool makes | Keep the largest original, and check it at its real size on the page |
| Home | Cut it down hard | Keep progress, practice, labs and skills | Keep all four, but move the detailed figures to their own pages |

Nothing is left that the two couldn't agree on.
