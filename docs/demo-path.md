# Demo path (staff demo, Tue 5 Jan 2027)

Strand 1, version 2, Thu 24 Dec 2026 (version 1: Thu 17 Dec). **Draft for John's OK.** What a staff member sees, in order, and which made-up student shows each part. The "Today" column is what the site does now; each gap names the strand-1 task that fixes it.

Two ways it gets used on the day:

- **Presenter walk-through** (about 10 minutes): John drives, following the route below.
- **Staff explore on their own**: they open the front page, pick any student, and click around. Every area must be reachable in at most 2 clicks from Home; unbuilt areas show the "Under construction" card.

## 1. The route (presenter walk-through)

One student per chapter of the story, switched with the Demo tab on the right edge. Choosing a student starts that student clean, so the order can be repeated.

| # | Student | Page | What staff see | Click | Today |
| --- | --- | --- | --- | --- | --- |
| 1 | none | Staff entrance (`index.html`) | Cosmos title, one purpose line, four students, Teacher view, The whole galaxy | Sam | Works (22 Dec). The full list of mock-ups moved to `mockups.html`, linked small at the foot |
| 2 | Sam (brand new) | Opening (`moment.html?m=opening`) | Sarah Williams quote over the night launch site, then the welcome | Continue | Works |
| 3 | Sam | Choose a target grade (profile pop-up) | What the target does and doesn't change | Pick a grade | Works |
| 4 | Sam | Earth Home (`home-7.html`) | Night launch site: empty pad, dark plinths, telescope, field cabin | Rocket on the pad | **Gap:** rocket shows a "real hub" message, doesn't open (this build fixes it) |
| 5 | Priya (3 weeks in) | Earth Home | A few plinths lit, a fading star in Needs you (a 5-question quick check), rocket half built | Telescope or Galaxy | Works. The quick check opens the question page until the new one is linked |
| 6 | Priya | Star chart (`chart.html`) | White points on black, explored arms brighter, one fading star | A Radioactivity star (opens the arm), then the same star again, or the arm's name | Works (24 Dec: the second click opens the star the name box shows) |
| 7 | Priya | Radioactivity star page (`topic/radioactivity.html`) | The star's Learn, Quiz and Exam questions. Its Star check is 10 questions in the Radioactivity Lab (John, 24 Dec) | Back | Strand 3 owns the page; its "Start the check" opens the 10-question check in the lab wherever a lab covers the star |
| 8 | Priya | Rocket (`rocket.html`) | Task list builds parts, tower plaques, fuel gauge | Demo: Fuelled, then Launch | Works, **but** no way back to Home (this build), old launch stills (tasks 7, 8) |
| 9 | Priya | Launch | Lift-off to orbit, then looking back: the Pale Blue Dot (photo, Sagan's words, his reading), then on board | Continue, Done | Works with the old rocket art; Sagan's text and recording wait for John (`pale-blue-dot.js`, LINES and AUDIO) |
| 10 | Leo (launched) | Shutters (`moment.html?m=shutters`) | The shutters part on the colour galaxy | Done | Works (the Pale Blue Dot moved to the launch, John 22 Dec) |
| 11 | Leo | Deck Home (`home-7.html?launched=1`) | On board: big window on his own galaxy, 7 plinths with their artefacts (an artefact is found with an arm's first lit star) | Window | **Stand-in art** (wooden observatory room; task 10, Visuals) |
| 12 | Leo | Colour galaxy (`map.html`) | Radioactivity arm at full brightness; click an arm to focus it | Back | Works |
| 13 | Maya (exam-ready) | Colour galaxy | Five arms finished, core bright from her core skills | Demo: Finish a topic | Works; moment ends on the book that arm earns (a book comes when every star on an arm is lit) |
| 14 | Maya | Collection (field cabin / Collection) | 7 books, 8 artefacts, quote cards earned | A book | Shelf works; book opening and card packs owned by strand 5 |
| 15 | Maya | Story mode off (`home-plain.html`) | Same student as a plain revision tool, no game | Story mode on | Works |
| 15a | Chloe | New student dashboard (`mockups/student/dashboard.html?as=chloe`, "Student dashboard" on the front page) | The newer student view: a suggested revision session, every topic and the core skills on one page, with Map, Exams and My results tabs | "Front page" in the student's menu (the round letter button, top right) | Works (the student view strand owns it). Whether it replaces Home or story off is John's decision |
| 16 | Teacher | Teacher view (`hub/demo.html`) | A made-up class: each student's progress by topic, who needs a look | Back | Works (strand 8 owns it) |
| 17 | none | Closing (`moment.html?m=closing`) | A finished galaxy in full colour, then the Pale Blue Dot, then the Cosmos name | Continue | Works; Sagan's words and reading appear once John supplies them |

## 2. Everything else, within 2 clicks of Home

| Area | Reached from | Today | Demo plan |
| --- | --- | --- | --- |
| Galaxy (before launch: star chart; after: colour map) | Telescope, sky, Galaxy button, any plinth | Grainy colour map before launch | Star chart before launch (this build) |
| Rocket | Rocket on the pad | Message only | Opens `rocket.html` (this build) |
| Collection and tools | Field cabin, Collection button | Works | Keep |
| Tools (calculator, equations, specification) | Tools button | Works | Keep |
| Plan (revision planner) | Plan button | Opens the planner pop-up | Keep; full planner after the demo (task 14) |
| Profile and target grade | Name, top right | Works | Keep |
| Star pages (Radioactivity) | Next step, Needs you, map stars | Works | Keep |
| Star pages (other topics) | Same | "Real hub" message | Under construction card (task 2) |
| Exam practice, sims, core skills | Floor strip tabs, Needs you | Mixed: some messages | Under construction card where unbuilt (task 2) |
| Story mode off | Story mode switch | Works | Keep |

## 3. My reading of earlier decisions (guesses flagged)

- **Before launch the galaxy is the star chart**, never the colour map (memory: "no colour until the shutters open"; John preferred the white-on-black night look). The grainy colour view (`map.html?see=1`) stays in the code but leaves the demo path. *Guess:* the telescope and the Galaxy button both open the star chart.
- **Four students, one per chapter**, rather than one student jumping forward with presenter controls. Presenter controls (task 11) become extras for questions from the floor. *Recommendation, on John's card.*
- Staff use the public GitHub Pages site on their own laptops; nothing needs a school sign-in.

## 4. Gaps in route order

1. Rocket not linked from Home; no way back from the rocket. **Fixed in build 1.**
2. Telescope and Galaxy open the grainy colour map before launch. **Fixed in build 1.**
3. Unbuilt areas show "In the real hub this opens..." messages. **Fixed in build 3:** one "Under construction" card (Home, story-off Home, Collection, map clicks).
4. Core brightness from core skills. **Done in build 4** (demo students: Sam none, Priya Mk I in Calculations, Leo II/I/I/I, Maya III/III/II/III).
5. Earth Home final art, wider plinths (task 5, Visuals).
6. Rocket and launch stills with the final Starship art (tasks 7, 8, Visuals).
7. Shutters: Sagan's reading over the Pale Blue Dot (task 9; the recording is John's to supply).
8. Deck Home art (task 10, Visuals).
9. Front page: one clear "Try it as a student" entry, mock-up links grouped below (task 12).
