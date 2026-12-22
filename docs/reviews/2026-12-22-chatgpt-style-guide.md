# ChatGPT's own style guide for Cosmos, 22 Dec 2026

**For the record only: don't build from this.** ChatGPT wrote it from the visual audit, before seeing John's guide, so that the two could be compared. `docs/STYLE-GUIDE.md` still applies.

---

# Cosmos
## Visual style guide

**Version 1.0 — independent creative direction**

For designers, developers, illustrators and content authors working on Cosmos.

This guide is based on the 37 supplied images. It deliberately establishes a common design standard across the product.

**Values marked P are proposals.** Where a table or section is marked P, all its numerical specifications and colour values are proposed. They have been chosen to work together and have not been measured from the existing website.

---

# 1. The visual idea

**Cosmos is a private observatory where a young scientist gradually discovers their own universe.**

It combines the warmth of an old scientific library, the precision of a modern instrument and the extraordinary scale of space.

It should feel intelligent, quietly exciting and appropriate for a sixteen-year-old. A student should be proud to show someone their galaxy.

### Principles

1. **Learning comes first.** Every ordinary page has one obvious next action.
2. **Progress changes the world.** Students see the consequences of their work in the environment.
3. **Give beautiful things space.** Remove competing information before reducing the size of important elements.
4. **Reward curiosity.** Use real discoveries, instruments and human stories.
5. **Respect the student's age.** Avoid childish mascots, exaggerated praise and toy-like decoration.
6. **Keep the experience calm.** A struggling student should feel welcome.
7. **Build one product.** Every page uses the same underlying colours, typography, controls and spacing.

The opening quotation, Earth observatory, coloured galaxy and Galileo artefact are the principal visual references.

---

# 2. The five kinds of page

Each page must belong to one of these families.

| Family | Intended feeling | Visual treatment |
|---|---|---|
| Story | Wonder and ownership | Full-bleed illustration, warm light, restrained floating controls |
| Study | Concentration | Solid midnight background, readable text, generous working space |
| Lab | Experiment and discovery | Clear instruments, precise diagrams, dedicated control areas |
| Teacher | Clarity and judgement | Compact tables, restrained colour, explicit labels |
| Story off | Calm efficiency | Plain dashboard, direct navigation, conventional progress indicators |

### Shared rules

1. Use the same component library throughout.
2. Keep the student's identity, current location and route home recognisable.
3. Use gold for the principal action.
4. Preserve the same topic colours and learning states.
5. Keep essential learning activities available in both story settings.
6. Carry one subtle visual connection into study pages, such as the current topic's icon or colour.

Historical quotations, discoveries and major story moments may temporarily occupy the entire screen.

Story mode off removes fictional terminology, atmospheric scenes and decorative rewards from the main workflow.

---

# 3. Colour

## 3.1 Core palette — P

Use named colour tokens. Developers must not introduce local variations without adding them to the shared palette.

| Token | Hex | Purpose |
|---|---|---|
| `background` | `#060914` | Main page background |
| `surface` | `#0E1429` | Cards and navigation |
| `surface-raised` | `#171F3E` | Secondary controls and overlays |
| `surface-hover` | `#222E55` | Hovered surfaces |
| `border` | `#303B5C` | Decorative divisions |
| `border-control` | `#65749B` | Essential control boundaries |
| `text` | `#F4F5FC` | Headings and body |
| `text-secondary` | `#BAC5DC` | Supporting text |
| `text-muted` | `#96A5C5` | Minor metadata |
| `gold` | `#F5BB38` | Primary action and earned highlights |
| `gold-hover` | `#FFD166` | Primary hover |
| `gold-pressed` | `#DDA128` | Primary pressed |
| `ink` | `#151107` | Text on gold |
| `selected` | `#394C99` | Selected navigation and tabs |
| `link` | `#8FD1FF` | Text links |
| `focus` | `#A9DCFF` | Keyboard focus |

White text must never appear on the primary gold button.

## 3.2 Topic colours — P

The galaxy establishes the order and relationship of the colours.

| Topic | Colour | Hex | Icon |
|---|---|---|---|
| Forces | Orange | `#FFAA68` | Arrow |
| Electricity | Yellow | `#FFD65F` | Lightning bolt |
| Waves | Blue | `#75C5FF` | Wave |
| Energy | Green | `#99DF78` | Energy transfer arrows |
| Matter | Pink | `#F29CBE` | Particle cluster |
| Magnetism | Violet | `#C4A0FF` | Magnet |
| Radioactivity | Mint | `#76E3C0` | Radiation symbol |
| Astrophysics | Periwinkle | `#A9B8FF` | Ringed planet |

Use topic colours for headings, icons, graph series, small accents and galaxy arms. Keep ordinary reading text neutral.

## 3.3 Learning feedback — P

| Meaning | Colour | Additional identifier |
|---|---|---|
| Correct | `#71DDB5` | Tick and “Correct” |
| Incorrect | `#FF9189` | Cross and explanation |
| Review due | `#FFC46B` | Clock or warning triangle |
| Information | `#8FD1FF` | Information icon |
| Unattempted | `#96A5C5` | Hollow circle or explicit label |

1. Never communicate meaning through colour alone.
2. Use different shapes, labels and line patterns alongside colour.
3. Confidence uses numbered choices 1–5 with verbal descriptions. Selection uses indigo.
4. Progress bars show a numerical value alongside the fill.
5. Reserve ticks for confirmed achievements. Matching words in exam answers receive neutral underlining.
6. Meet WCAG AA contrast. Normal text requires 4.5:1, large text 3:1 and essential interface graphics 3:1. Test actual combinations, including overlays on illustrations.

---

# 4. Typography

## 4.1 Font families — P

| Role | Typeface | Fallback |
|---|---|---|
| Display and headings | Barlow, 700–800 | Arial Bold |
| Interface and reading | Inter, 400–700 | Arial |
| Quotations and historical material | EB Garamond | Georgia |
| Mathematics | STIX Two Math | Compatible mathematical font |

Load only the weights required. Use tabular numerals for scores, measurements and tables.

## 4.2 Type scale — P

Sizes are CSS pixels, shown as font size / line height.

| Role | Laptop | Phone | Weight |
|---|---|---|---:|
| Opening quotation | 38/52 | 27/38 | 600 |
| Page heading | 32/38 | 26/32 | 800 |
| Section heading | 24/30 | 21/27 | 700 |
| Card heading | 19/25 | 18/24 | 700 |
| Learning text | 17/27 | 17/26 | 400 |
| Interface text | 15/22 | 16/23 | 400–600 |
| Primary button | 16/22 | 16/22 | 700 |
| Supporting text | 14/20 | 14/20 | 400 |
| Minor label | 12/17 | 13/18 | 600 |
| Worked equation | 19/30 | 18/28 | 400 |

### Reading rules

1. Keep learning text between 45 and 75 characters per line where space permits.
2. Left-align explanations and questions.
3. Reserve capitals for short labels of up to four words.
4. Never truncate a topic name, instruction, question or answer.
5. Allow headings and buttons to grow vertically.
6. Support text enlargement to 200% without losing content or controls.

---

# 5. Spacing and layout

## 5.1 Grid — P

Use a 4px base unit. Standard spacing values are **4, 8, 12, 16, 24, 32, 48 and 64px**.

| Viewport | Content width | Outer margins | Columns | Gutter | Study sidebar |
|---|---:|---:|---:|---:|---:|
| 1470px | 1344px | 63px | 12 | 24px | 264px |
| 1280px | 1184px | 48px | 12 | 24px | 240px |
| 1180px | 1116px | 32px | 12 | 20px | 224px |
| 768–1023px | Fluid | 24px | 8 | 16px | Drawer |
| 390px | 358px | 16px | 4 | 12px | Drawer |
| 320px | 288px | 16px | 4 | 12px | Drawer |

The sidebar sits inside the content width. Intermediate widths use fluid columns.

### Standard dimensions — P

- Laptop header 64px minimum.
- Phone header 56px minimum.
- Page heading to content 24px.
- Card padding 24px laptop, 16px phone.
- Related controls 8px apart.
- Major sections 32px apart.
- Reading column maximum 760px.
- Two-column learning cards require at least 380px each.
- Dashboard cards require at least 260px each.

Collapse columns before reaching their minimum width.

## 5.2 Story Home — P

1. Fill the viewport with the illustrated environment.
2. Reserve the upper-left area for one recommendation, maximum width 344px.
3. Keep permanent interface panels within 35% of the visible scene area on laptops.
4. Show no more than two secondary recommendations.
5. Keep the central sky, telescope and display cases unobstructed.
6. Move detailed statistics into Progress.

## 5.3 Phones

1. Use a single vertical content flow.
2. Replace the desktop header with compact navigation and a menu.
3. Put the recommended action before statistics.
4. Use a labelled topic list beneath the galaxy.
5. Stack rocket, progress and construction tasks vertically.
6. Show one principal experiment area at a time in labs.
7. Prevent page-level horizontal scrolling. Maps, graphs and large tables may have clearly identified local scrolling.

---

# 6. Components

## 6.1 Buttons — P

| Type | Appearance | Height | Radius |
|---|---|---:|---:|
| Primary | Gold, dark text | 48px | 12px |
| Secondary | Raised navy, white text | 44px | 10px |
| Tertiary | Transparent, visible outline | 44px | 10px |
| Icon | Square, labelled accessibly | 44px | 10px |

Use 20px horizontal padding for primary buttons and 16px for secondary buttons.

One primary action per active working area.

### States — P

- **Hover:** brighten the surface and strengthen the boundary.
- **Pressed:** darken the surface.
- **Focus:** 3px focus outline with 3px offset.
- **Selected:** indigo fill, contrasting border and selected indicator.
- **Disabled:** muted surface, readable label and reason where necessary.
- **Loading:** preserve dimensions and show progress wording.

All interactive targets should provide at least 44 × 44px of activation area.

## 6.2 Cards and inputs — P

- Standard card radius 16px, border 1px.
- Input height 48px minimum, radius 10px.
- Checkboxes 22px square within a larger clickable label.
- Avoid more than two nested panel levels.
- Use visible form labels. Place error messages immediately beneath their fields.
- Use shadows for floating elements and overlays only.

## 6.3 Icons — P

Use one shared outline icon family with rounded joins.

Standard size 20px, navigation 24px, stroke 1.75–2px.

Pair unfamiliar icons with words. Every icon-only control needs an accessible name and visible explanatory tooltip on laptop.

## 6.4 Pop-ups — P

- Standard width 480px, large width 720px.
- Maximum height 85% of the viewport.
- Phone margin 16px.
- Background scrim `#030611` at 75% opacity.
- Provide a heading, close control and clear action.
- Support Escape, contain keyboard focus and restore focus on closing.

---

# 7. Graphs, diagrams and worked examples

**The scientific information must remain fully visible while the student operates the experiment.**

## Graphs — P

1. Give each graph at least 320 × 220px on laptops. On narrow phones use the available width and at least 220px height.
2. Use 14px axis labels and 13px minimum tick labels.
3. Use 2.5px data lines and 7px minimum plotted markers.
4. Distinguish series with line patterns and marker shapes.
5. Label axes with quantity and unit, such as `Current (A)`.
6. Use visible major gridlines and quieter minor subdivisions.
7. Preserve the mathematical scale when resizing.
8. Provide an accessible table of plotted values where relevant.

## Diagrams

- Give labels dedicated space.
- Keep wires, arrows and measuring instruments unobstructed.
- Use consistent particle colours across every lesson and lab.
- Label simplified models and diagrams that are not to scale.
- Position simulation controls outside the scientific drawing.

## Equations and examples

1. Render mathematics as accessible, scalable notation.
2. Align successive equals signs.
3. Show the principle, substitution, calculation and answer in sequence.
4. Include units throughout where appropriate.
5. Keep superscripts, subscripts and nuclear notation clearly legible.
6. Separate the student's answer, correct answer and explanation visually.

Use a common lesson sequence where appropriate.

**Key idea → diagram → worked example → common mistake → your turn**

---

# 8. Artwork

## 8.1 Creative direction

The world combines an astronomical observatory, a scientific museum and a working spacecraft.

Use believable materials, atmospheric depth and purposeful objects.

**Earth** uses cold coastal darkness, stone, weathered timber and warm cabin light.

**The ship** uses polished wood, aged brass, glass, instruments and the immense coloured sky.

**The galaxy** uses luminous astronomical clouds, fine stars and restrained colour gradients.

**The collection** uses museum lighting, dark surroundings and carefully rendered individual objects.

## 8.2 Lighting and composition

1. Establish one dominant light source and a believable secondary reflection.
2. Keep highlights on important objects.
3. Preserve shadow detail.
4. Leave quiet areas for text and navigation.
5. Provide separate landscape and portrait compositions.
6. Keep interactive objects on separate layers where possible.
7. Never bake interface text, scores or controls into artwork.

Avoid excessive bloom, generic futuristic dashboards, neon everywhere, cartoon mascots, floating decorative clutter and historically implausible scientific instruments.

## 8.3 Asset specifications — P

| Asset | Master dimensions |
|---|---:|
| Landscape environment | 3840 × 2160px |
| Portrait environment | 2160 × 3840px |
| Galaxy | 4096 × 4096px |
| Individual artefact | 2400 × 2400px |
| Discovery illustration | 1600 × 1200px |
| Quote-card artwork | 1200 × 1600px |
| Topic icon | Vector SVG |

Retain editable masters. Supply responsive AVIF or WebP exports and transparent assets where required.

## 8.4 Brief and approval

Every artwork brief must specify:

- Page and purpose.
- Scientific or historical reference.
- Camera position and principal subject.
- Lighting and materials.
- Interface exclusion areas.
- Required crops and layers.
- Whether the image is documentary, illustrative or fictional.
- Source, attribution and usage rights.

Approve artwork inside the actual page at laptop and phone sizes. Check scientific accuracy, recognisable objects, text contrast and crop safety.

---

# 9. Progress, rewards and movement

## 9.1 Star states

Use the same visual vocabulary everywhere.

| Learning state | Story name | Symbol |
|---|---|---|
| Not started | Nebula | Dotted circle |
| Learning | Protostar | Ring with central dot |
| Check passed | Igniting star | Four-point star |
| Strong understanding | Main-sequence star | Eight-point star |
| Review due | Fading star | Star with dashed outer ring |

Review status must remain distinguishable from attainment. A student retains visible credit for previous work.

Keep exam evidence and confidence separate from star achievement.

## 9.2 Rewards

1. State exactly what was earned and why.
2. Show the resulting change in the student's world.
3. Give each major object a scientific or historical explanation.
4. Make rewards revisitable.
5. Never remove earned objects as punishment.

## 9.3 Movement — P

| Movement | Duration |
|---|---:|
| Hover or press | 120ms |
| Panel opening | 220ms |
| Page transition | 300ms |
| Star lighting | 800ms |
| Artefact reveal | 1200ms |
| Major story transition | 3–6 seconds |

Use gentle ease-out transitions. Keep ordinary navigation responsive.

Major sequences must offer Skip. Respect reduced-motion preferences with immediate state changes or short fades. Avoid flashing, compulsory camera movement and looping distractions during study.

---

# 10. Words on screen

**Speak like a knowledgeable, encouraging physics teacher.**

1. Lead with what the student can do.
2. Use plain UK English and sentence case.
3. Give specific feedback.
4. Explain unfamiliar story language on first use.
5. Keep primary button labels to four words where possible.
6. Use full topic names.
7. Remove development terminology and question-bank administration from student pages.
8. Avoid guilt, exaggerated excitement and judgement.

| Avoid | Use |
|---|---|
| Rescue I-V graphs | Review I-V graphs |
| Your weakest skill | A skill to improve |
| Rated too high | Check your confidence |
| Not this one | Count all ten small squares |
| Blueprint | Still to build |
| Start Star check | Start the check |
| 89 with number versions | Practise with different values |

Use `6 min`, `14 Jan`, `3 of 8` and `4.0 m/s` consistently.

---

# 11. Teacher pages

**Help a teacher decide what to do next within one glance.**

1. Put significant misconceptions and students needing attention first.
2. Show the class, course, reporting period and last update.
3. Distinguish Physics and Double Award totals explicitly.
4. Separate unattempted, unavailable and missing data.
5. Pair every coloured indicator with a value or label.
6. Use neutral language for confidence and marking discrepancies.
7. Keep decorative story elements out of analytical pages.

### Table specifications — P

- Body text 14–15px.
- Row height 48px minimum.
- Header height 44px minimum.
- Cell padding 12px horizontal.
- Fixed header and student-name column for larger tables.
- Maximum four priority groups above the table.
- Expandable detail for individual students.

On phones, prioritise student name, concern and next action. Provide the wider table as a secondary view.

---

# 12. Before anyone is shown a page

Every page must pass this check.

- [ ] The main action is immediately obvious.
- [ ] The page works at 1470, 1280, 1180, 768, 390 and 320px wide.
- [ ] No important text is clipped, obscured or overlapping.
- [ ] Long topic names and enlarged text fit.
- [ ] All colours, fonts and components follow shared definitions.
- [ ] Correctness and progress remain understandable without colour.
- [ ] Keyboard focus is visible and controls are reachable.
- [ ] Graphs, equations and scientific diagrams are legible.
- [ ] Artwork survives both landscape and portrait crops.
- [ ] Empty, loading, incorrect, complete and review-due states have been checked.
- [ ] Reduced motion is supported.
- [ ] No placeholders, development notes or unintended demo controls remain.
- [ ] A physics teacher has checked the scientific content and feedback.

**The final creative test:** remove anything that competes with the student's next useful action. Keep everything that makes them curious enough to return.