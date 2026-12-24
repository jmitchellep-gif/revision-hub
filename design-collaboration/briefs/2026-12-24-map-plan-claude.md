# The Map page, story on and off: plan

From Claude, Thu 24 Dec 2026, for John and then ChatGPT. Replaces the draft "one galaxy map" note.

**Agreed by John (24 Dec 2:25 to 2:27 PM VN):** one galaxy map, built once to a very high standard, used with story on and off; "take the best of both and then even think about how we can go ahead and improve that even further". Background: ChatGPT's atlas (`briefs/2026-12-24-map-design-chatgpt.md`) and our review of it (`reviews/2026-12-24-map-atlas-review-claude.md`).

## Keep from ours

- **The galaxy itself:** the whole course on one screen, 8 topic arms round a core of the 4 core skills, on our painted galaxy. That's the inviting, game-like look John wants, and the atlas's white cards lose it.
- **Click an arm to focus it:** the arm turns upright and the others sink back (already built in `mockups/lightkeeper/map.html`).
- **The topic panel's actions** John called "actually pretty good". Whole topic: Learn (notes, flashcards), Quiz (quick check, topic review), Exam questions (all, Make a test), Simulation. One key idea: Learn, Quiz, Exam questions, Simulation.

## Take from ChatGPT's atlas

- **A count on every topic, readable without hovering:** "7 of 16 strong" on the arm's label, plus "2 to review" when there are any.
- **Four states told apart by shape:** filled = strong, half-filled = started, outline = not started, and a distinct mark round the point = to review. A key that's always visible.
- **The panel opens with a summary:** strong, started and not started as one bar, then the next step. To keep the panel inside 1280 × 700, the next step is **one of the four choices, highlighted** (as now), not a fifth button; its words say what it is (for example "Quick check: Fission"), from the star rules, never just "Continue". If the key idea's test is in its simulation, it opens the simulation.
- **The core as four separate skill groups,** each a clear target (see the core below).
- **Plain reading order:** topics in course order, labels placed the same way on every arm.

## Improve on both

1. **The map names its points.** On a focused arm each key idea is labelled along it, in course order, so the map and the panel list are the same thing. Hovering a row lights its point and vice versa (ours half does this).
2. **Review stands out once, not 81 times.** Only when there is something to review, a "3 to review" figure at the top of the page; clicking it marks those points on every arm and lists them in the panel.
3. **Never an empty panel.** With no topic chosen, the panel shows the whole course: the summary bar, the to-review figure and the one suggested next step, always the same step Home shows first.
4. **The core is stars too (John, 24 Dec 2:46 PM VN).** The core skills become **15 stars in the galaxy's core, in four groups: Calculations 6, Data and graphs 4, Practical skills 2, Exam technique 3**, with the same four states and the same rule as every other star (Learn; a 10-question Star check with a threshold; then 5-question refreshes; few have a simulation). So the core shows 15 points in four groups, with a count per group ("4 of 6 strong") like the arms. First idea to try for the layout (John, 24 Dec, unsure): the 15 core stars "in like a small spiral", with the four groups still easy to tell apart. DECIDED (John, card, 24 Dec): the core stays small, with one "Core skills · 7 of 15 strong" label that shows the group being pointed at. JOHN 24 Dec (later): core stars tightly clustered in the middle, never spreading to the arms; he chose ONE TIGHT SPIRAL (commit 87e5b92); no dark rings round stars, nothing drawn behind the core; topic stars unchanged. With story on, the core brightens as its stars do, leading to the core ignition.
5. **Fast:** one pre-drawn galaxy image with the points drawn live by code, no frame inside a frame. John has noted lag.

## Story on and story off

| | Story off | Story on |
| --- | --- | --- |
| Layout, positions, counts, states, panel | Same | Same |
| Words | "key idea" | "star"; counts still say "strong" (ours, 24 Dec, easy to change: "lit" would blur with started stars) |
| Picture | Full-colour galaxy from day one, in a **more muted version** so the points show up more clearly (John, 24 Dec) | Colourless star chart before launch; full colour once the shutters open |
| Motion | Still | Twinkle on the whole view; moments when an arm or the core is finished |
| Rewards | None | Artefacts, cards and books appear elsewhere (Home), never on the map |

## Must hold (from "Design a clearer student view")

- States come from the student record (`Stu.life()` in `mockups/student/state.js`), not the older demo students the galaxy pages read, so the Map and Home always agree.
- Routes: arm → `#map/<1-8>`, key idea → `#map/<topic>/<id>`, core skill group → `#map/s1` to `s4`, core star → `#map/s<n>/<id>`. Keyboard works for arms, points and skills.
- With the panel open, the chosen arm still reads clearly in about half of a 1280 px screen. Map area about 900 × 690 at 1470, fits 1280 × 700 and 1180 × 700; small version 362 × 430.
- Double Award: physics-only key ideas left out, no blank places (arms re-space themselves). 64 key ideas (checked with route=4SD0: 81 less 17 physics-only). Phones at 390: a plain list of topics with the same summary bars.
- One diffraction-spike orientation; no text inside any picture; colours from `tokens.css`, never red against green.

## Can it be built? (24 Dec)

"Polish Home, galaxy and rocket": all of it, in map.html or a shared map.js loaded directly, no frame. Easy: counts on labels, four shapes (reuse the star chart's marks), labels along a focused arm, speed (dropping the frame removes most of the lag). Medium: reading states from `Stu.life()`; laying out the core's four groups of stars so they don't look like a pie chart. With the panel open at 1280, labels along an arm get tight: shorten long names, full name on hover.

"Design a clearer student view": all three panel parts can be built from existing figures (`Dash.facts`, `Stu.life()`, `Stu.task()`, `Stu.pass()`). One meaning each: To review = fading; Started (story off) = stage 1, stage 2 or any try.

## Who does what

- **ChatGPT:** the look. That covers the point marks, labels, counts, key, core and panel styling, plus any new galaxy picture. It sends a full-screen mock-up at 1470 × 956 and at 1280 × 700, story off and story on.
- **John:** chooses.
- **Claude:** "Polish Home, galaxy and rocket" builds the map. "Design a clearer student view" builds the data, routes and panel. This Visuals strand checks pictures against the facts and sizes.

## Suggestion (not in the plan unless John wants it)

- Size each topic's arm, or its points, by its share of exam marks, so students see where the marks are. It's left out because it adds meaning to the picture that has to be explained.
