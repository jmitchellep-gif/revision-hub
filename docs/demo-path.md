# Demo path (staff demo, Mon 4 Jan 2027)

Strand 1, version 4, Fri 25 Dec 2026 (late; version 3 earlier that day). Priya is now Chloe, the same made-up student as on the dashboard. **Draft for John's OK.** Rehearsed end to end on Fri 25 Dec at commit 3dab2e6: every step below opened and worked; what is still unfinished is listed in section 5. What a staff member sees, in order, and which made-up student shows each part. The "Today" column is what the site does now; each gap names the strand-1 task that fixes it.

Two ways it gets used on the day:

- **Presenter walk-through** (about 10 minutes): John drives, following the route below.
- **Staff explore on their own**: they open the front page, pick any student, and click around. Every area must be reachable in at most 2 clicks from Home; unbuilt areas show the "Under construction" card.

## 1. The route (presenter walk-through)

One student per chapter of the story, switched with the Demo tab on the right edge. Choosing a student starts that student clean, so the order can be repeated.

| # | Student | Page | What staff see | Click | Today |
| --- | --- | --- | --- | --- | --- |
| 1 | none | Staff entrance (`index.html`) | Cosmos title, Student website (four students, each with Story on or Story off), Teacher website, The whole galaxy | Sam | Works. The full list of mock-ups is `mockups.html`, opened by its address only |
| 2 | Sam (brand new) | Opening (`moment.html?m=opening`) | Sarah Williams quote over the night launch site, then the welcome | Continue | Works |
| 3 | Sam | Choose a target grade (profile pop-up) | What the target does and doesn't change | Pick a grade | Works |
| 4 | Sam | Earth Home (`home-7.html`) | Night launch site: empty pad, dark plinths, telescope, field cabin | Rocket on the pad | Works: the rocket opens `rocket.html`, and "Back to Earth" returns |
| 5 | Chloe (term 1) | Earth Home | Four topics fully lit, a fading star on the main card (a 3 minute, 5-question quick check: four of five right keeps it bright), rocket over half built, "Labs tried 1/8" | Telescope or Galaxy | Works (25 Dec): "Start the check" opens the 5-question quick check. The Practice tab has all eight lab rings, each opening its lab |
| 6 | Chloe | Star chart (`chart.html`) | White points on black, explored arms brighter, one fading star | A Radioactivity star (opens the arm), then the same star again, or the arm's name | Works (24 Dec: the second click opens the star the name box shows) |
| 7 | Chloe | Radioactivity star page (`topic/radioactivity.html`) | The star's Learn, Quiz and Exam questions. Its Star check is 10 questions in the Radioactivity Lab (John, 24 Dec) | Back | Works. "Start the check" opens the 10-question check in the Radioactivity Lab |
| 8 | Chloe | Rocket (`rocket.html`) | 15 tasks, one part each (John, 26 Dec): first steps, then revision; Chloe has 13. The tanks fill with each lit star | Demo: Fuelled, then Launch | Works. Every part opens a card that links to where it is earned. Stand-in launch pictures |
| 9 | Chloe | Launch | Lift-off to orbit, then the launch's quote card (Sagan, Pale Blue Dot), then on board | Play the reading, Done, Done | Works (25 Dec): about 16 seconds of launch (Skip still gives the card), then the card; "Play the reading" plays Sagan's voice over the faint Voyager photo; then "You're on board". Sound plays only after Play is pressed. Every big moment can be watched again from the Collection's Moments shelf |
| 10 | Leo (launched) | Shutters (`moment.html?m=shutters`) | The shutters part on the colour galaxy | Done | Works (the Pale Blue Dot moved to the launch, John 22 Dec) |
| 11 | Leo | Deck Home (`home-7.html?launched=1`) | On board: big window on his own galaxy, 4 plinths with their artefacts (an artefact is found with an arm's first lit star) | Window | **Stand-in art** (wooden observatory room; task 10, Visuals) |
| 12 | Leo | Colour galaxy (`map.html`) | His own galaxy in colour, Forces and Radioactivity fully lit; click an arm to focus it (an arm at full brightness is shown with Maya next) | Back | Works |
| 13 | Maya (exam-ready) | Colour galaxy | Five arms finished, core bright from her core skills | Demo: Master a topic | Works; moment ends on the book that topic earns (John, 25 Dec: a book comes when every star in a topic is Main-sequence; Finish a topic, every star lit, earns a space image and stays on the map) |
| 14 | Maya | Collection (field cabin / Collection) | 5 books, 8 artefacts (John's 25 Dec rules; space images and rocketry cards once their shelves are built) | A book | Shelf, books and artefacts open. Each book opens at John's chosen passage; a quote card opens an "Under construction" card |
| 15 | Maya | Story off: the student dashboard (`mockups/student/dashboard.html?as=maya`) | Turning Story mode off on Home opens the dashboard as the same student (John, 24 Dec: it replaces the old story-off Home). A suggested revision session, every topic and the core skills on one page, with Map, Exams and My results tabs | The Story switch (back to Home), or "Front page" in the student's menu (the round letter button, top right) | Works both ways, and it is the same Maya: 16 of 16 Forces stars strong, seven topics finished or nearly so, 14 of 15 core skills strong, 2 stars to review, target grade 8 (25 Dec) |
| 15a | Maya or Chloe | Dashboard tour (`dashboard.html?as=chloe`) | Map tab: the galaxy with a panel beside it; click a topic, then a key idea, then Simulation. Exams tab: questions by topic and a timed test built only from what has been covered in school | Tabs along the top | Works on a computer and on a phone (the phone shows the Map as a list) |
| 16 | Teacher | Teacher view (`hub/demo.html`) | Two made-up classes: every topic, core skill and exam | A student's name, then the arrow back to the class; "Front page" at the top right | Works: a name opens a page for that one student (25 Dec). The page has no link to the front page |
| 17 | none | Closing (`moment.html?m=closing`) | A finished galaxy in full colour, then the Pale Blue Dot, then the Cosmos name | Continue | Works; ends on the Cosmos name with "Back to the start" |

## 2. Everything else, within 2 clicks of Home

| Area | Reached from | Today | Demo plan |
| --- | --- | --- | --- |
| Galaxy: the one Map, in colour at every stage (John, 2 Jan 2027) | Sky galaxy and Open Map on the ground, the big window on board, any plinth, Map in the menu | Works | Keep |
| Rocket | Rocket on the pad | Works | Keep |
| Collection and tools | Collection button on the ground; the album and bookshelf on board | Works | Keep |
| Tools (calculator, equations, specification) | Tools button | Works | Keep |
| Plan (revision planner) | Plan button | Opens the planner pop-up | Keep; full planner after the demo (task 14) |
| Profile and target grade | Name, top right | Works | Keep |
| Star pages (Radioactivity) | Next step, Needs you, map stars | Works | Keep |
| Star pages (other topics) | Same | Works: all eight topics have star pages (25 Dec) | Keep |
| Exam practice, sims, core skills | Needs you, the rocket's task cards, star pages | Works. The Practice tab on Home shows three labs and they don't open from there | Keep; the eight labs open from star pages and from the dashboard |
| Story mode off | Story mode switch | Works | Keep |

## 3. My reading of earlier decisions (guesses flagged)

- **Replaced 2 Jan 2027: the Map is in colour at every stage; only the shutter-opening animation is grey.** Before that: before launch the galaxy is the star chart, never the colour map (memory: "no colour until the shutters open"; John preferred the white-on-black night look). The grainy colour view (`map.html?see=1`) stays in the code but leaves the demo path. *Guess:* the telescope and the Galaxy button both open the star chart.
- **Four students, one per chapter**, rather than one student jumping forward with presenter controls. Presenter controls (task 11) become extras for questions from the floor. *Recommendation, on John's card.*
- Staff use the public GitHub Pages site on their own laptops; nothing needs a school sign-in.

## 4. Gaps in route order

1. Rocket not linked from Home; no way back from the rocket. **Fixed in build 1.**
2. Telescope and Galaxy open the grainy colour map before launch. **Fixed in build 1.**
3. Unbuilt areas show "In the real hub this opens..." messages. **Fixed in build 3:** one "Under construction" card (Home, story-off Home, Collection, map clicks).
4. Core brightness from core skills. **Done in build 4** (demo students: Sam none, Chloe Mk II in Calculations and Mk I in Practical, Leo II/I/I/I, Maya III/III/II/III).
5. Earth Home final art, wider plinths (task 5, Visuals).
6. Rocket and launch stills with the final Starship art (tasks 7, 8, Visuals).
7. Shutters: Sagan's reading over the Pale Blue Dot (task 9; the recording is John's to supply).
8. Deck Home art (task 10, Visuals).
9. Front page: a student website and a teacher website (done 26 Dec); the older mock-ups are not linked.

## 5. Rehearsal, Fri 25 Dec 2026

Every step of the route was opened in a browser at 1280 by 700, as each made-up student, with no page errors and no missing files.

Still unfinished, and whether it says so:

| What | Says "Under construction"? |
| --- | --- |
| Reward books: first line only | Yes, on the page |
| Quote cards | Yes, a card |
| Launch, deck and Home pictures (stand-ins until ChatGPT's art) | No, and it needn't: they look finished enough to present |
| Teacher view: no link back to the front page | Fixed 26 Dec: "Front page" at the top right |

