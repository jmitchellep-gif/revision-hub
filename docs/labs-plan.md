# Simulation labs: order and plan

22 Dec 2026. John: "There are no other labs" (only Radioactivity, and Forces as a first draft), so the other six are built from scratch.
The order and the sections below are Claude's proposal. John has not agreed them yet.

Marks are the released exam marks tagged to each topic's stars in `data/exam/parts-per-star.csv`.

| Order | Lab | Marks | State | Why here |
|---|---|---|---|---|
| done | Radioactivity | 407 | Complete, results reach the star pages. The website uses John's version 39 (December 2026), with the website's own layout, marking and wording fixes added. His own copy is untouched | |
| done | Forces | 743 | John's first draft, corrected and linked to its 16 stars and two Astrophysics stars | |
| 1 | Electricity | 598 | Three sections built: Current and voltage (S15, S16), Series and parallel (S18, S19), Charge and energy (S13, S14, S20) | One circuit model serves seven stars |
| 2 | Waves | 641 | Not started | Most marks left, but needs several separate models |
| 3 | Energy resources and energy transfers | 555 | Not started | |
| 4 | Solids, liquids and gases | 545 | Four of ten stars built (S37 to S40) | |
| 5 | Magnetism and electromagnetism | 424 | Not started | Transformers alone carry 125 marks |
| 6 | Astrophysics | 398 | Two stars covered by the Forces Lab | Fewest marks |

## The standard for every new lab

John, 23 Dec 2026: his Radioactivity Lab (version 39, live at `sims/radioactivity-lab.html`) is the model. "That's the overall layout we're going to use, and that's the expected level of quality." The labs need not share its look, and need not be dark. The list below is Claude's reading of what makes it good. Check a new lab against it, side by side, before John sees it.

**Layout**
- Title and the Physics and level menus top left. Explore, Learn and Check across the top. Sections down the left.
- One large stage, about two thirds of the width, with a run bar above it: speed, time, one gold button, Reset.
- A panel on the right for the words: numbered idea cards in Explore, the step in Learn, the question in Check.

**The experiment**
- It is big, and it looks like the real thing. Settings sit on or beside what they change.
- **One picture style in every lab (John, 23 Dec).** "I know I said they don't need to be identical, but there needs to be some consistency." Draw objects the way the Radioactivity Lab draws its apparatus: flat shapes, cream bodies, plum outlines, amber details, grey metal, on a quiet dark background, with clear labels. No near-photographic or painted pictures. The colours are `MOP` in `sims/forces/motion.js`.
- Check a real object before drawing it: its size, where its parts are, how it moves (John's booster, 23 Dec).
- The right answer to a challenge is never at the end of a slider. There is room to miss in both directions.
- Settings are put away while a run is under way, with a Reset in their place, so nobody restarts a run by accident.
- Every setting changes something a student can see. Numbers are real, with real randomness where the physics has it.
- Graphs are large, draw live, have small squares and can be clicked to read a value. Earlier runs stay in grey, with a key and a way to clear them.
- What happens in the picture and on the graph is linked: click one and the other shows the same moment.

**Learn**
- Each step goes: do one thing, look, answer. The parts not in use go quiet; nothing glows (his design guide).
- Teach first: never ask about something the step hasn't taught. Predicting before teaching "makes them feel stupid" (John).
- The look comes before the question, with the experiment in view, and Look again goes back to it.
- Feedback names the student's answer, says why it was wrong, then gives the idea in two or three lines.
- Steps vary: choose, type a number (two tries), drag, plot, set up a run. Each one builds on the last.
- Easier has smaller steps, worked examples and simple numbers. It is not Standard with fewer questions.

**Check**
- Ten questions, some on a picture or graph and some that use the experiment, with Stuck?, Pass and a score.
- Each wrong option is a mistake students really make, with its own feedback.
- Nothing on the screen gives the answer away: not the settings, the other graph or the title.

**Ours to add** (John's rules since version 39): students record and plot for themselves (22 Dec); working goes formula, numbers, answer, with the = signs in line; text is 16 px or more; nobody scrolls to answer.

First section built to it: Motion graphs, on its own page for now (`sims/motion-lab.html`, `sims/forces/motion.js`). The Forces Lab changes only when John says so.

## One simulation and one quiz for each star (John, 23 Dec)

- Aim for one simulation for each star, where the star suits one, with its own quiz of 10 questions. The quiz counts exactly like a Star check: it raises the star or renews it (marks in `mockups/lightkeeper/star-rules.js`).
- `sims/lab-results.js` splits a quiz by star. A star needs 3 questions to count and 5 to reach Main-sequence, so a quiz spread over several stars gives little or nothing. **All 10 questions are on one star** (ours, to match his decision).
- **One simulation is one star** (John, 23 Dec: "ideally every individual simulation should be equivalent to 1 star"). Radioactivity is done; the other labs follow later, when John says.
- **On hold (John, 23 Dec, evening):** it may go to a different project. No edits to the Radioactivity Lab unless he asks. Unfinished work is on the branch `unfinished-lab-changes`; its redrawn smoke alarm must not be used.
- **Read his design guide first** ("Radioactivity Lab design choices", John, 23 Dec; in the project's files under `labs/`). Every choice in it stays unless he says otherwise. The purple, ivory and orange drawings are his house style. Claude never draws new pictures for this lab, and nothing is taken out without his OK for that exact thing.
- He wants eight, not nine: Penetration takes detection and background radiation back in. The stars are joined already (S54 is now part of S52: 7.4, 7.5, 7.6, 7.9 and 7.10). The live lab still has both simulations, and S52 links to both.
- Radioactivity's nine as they are live now, in star order: Atom (S51), Penetration (S52), Decay (S53), Detection (S52), Half-life (S55), Uses and dangers (S56), Fission (S57), Chain (S58), Fusion (S59). Detection is new and Fission is split from Fusion.
- The split is in two files loaded by the lab: `sims/radioactivity/nine.js` (the simulations and Learn steps) and `sims/radioactivity/nine-questions.js` (which question belongs to which star, the 27 new questions, and the ones left out of the quizzes with the reason). John's own copy of the lab is untouched.
- Ions, coins and dice, and power stations are not in the spec points, so they are in Explore and Learn only, never in a quiz.
- Each star needs at least 15 question types at each level, so that a repeated quiz is mostly fresh. New numbers each time; the last quiz's questions come last.
- The end message follows the same scale: 9 or 10 is excellent, 5 to 8 good.
- **Each simulation test covers one star only** (John, 24 Dec), and it is that star's Star check: 10 questions, saved as one row `{star, kind: "Lab check", got, of: 10}`. Stop opens the same choices as the website's quizzes (John, 24 Dec): Pause and leave, Submit now (scored out of 10, unanswered questions score nothing) and Reset (saves nothing). Built for Forces, Electricity and Orbit in `sims/core/star-tests.js`; where a simulation covers several stars, a menu picks the test, and `#sim=motion&mode=check&from=S3` opens it.
- Its questions: the simulation's own for that star (its star list, `COSMOS_LAB_MAP`, and the lab's own tags), then about 150 from the website's bank, chosen by id in `tools/labs/make_star_bank.py`. **Run that again after changing any Forces, Electricity or S63 question.** Pairs that must not meet in one test are in `APART`.
- `COSMOS_LAB_TESTS` in `sims/lab-map.js` lists the stars whose test is ready; the student website sends their check to the simulation.
- S1 (Scalars and vectors) repeats most, about 7 of 10 on a retake; S2, S5, S8, S9, S15, S19, S63 and S67 repeat about 5. More questions for these come first. `motion-lab.html` (preview) still has the old mixed test.
- The groups in "Proposed sections" below are to be split by star before each lab is built.
- Radioactivity: review and proposal, waiting for John. Nothing in his lab changes before he says so.

## Proposed sections

- **Electricity:** Current and voltage (S15, S16, built); Series and parallel circuits (S18, S19, built); Charge and energy (S13, S14, S20, built); LDRs and thermistors (S17, built); Static electricity (S70 to S72, Physics only, built); Mains safety (S21, built).
- **Waves:** one simulation for each star: Wave basics (S22, built); Wave equations (S23, built); Doppler, reflection and refraction (S24, built); Light, sound and ray diagrams (S27, built); Refraction and refractive index (S28, built); Total internal reflection (S29, built); The EM spectrum (S25, built); Uses and dangers of EM waves (S26, built); Sound and hearing (S73, Physics only, built); Oscilloscope traces (S74, Physics only, built).
- **Energy:** one simulation for each star: Energy stores and conservation (S30, built); Efficiency and Sankey diagrams (S31, built); Conduction, convection and radiation (S32, built); Radiation and insulation (S33, built); Work done (S34, built); GPE and KE (S35, built); Power (S36, built); Power stations (S75, Physics only, built).
- **Energy:** Energy stores and efficiency (S30, S31); Conduction, convection and radiation (S32, S33); Work, GPE, KE and power (S34 to S36); Power stations (S75).
- **Solids, liquids and gases:** one simulation for each star: Density (S37, built); Measuring density (S38, built); Pressure (S39, built); Pressure in liquids and gases (S40, built); Changes of state (S76) and Specific heat capacity (S77), Physics only; Gas molecules and pressure (S41); Absolute zero (S42); Temperature and molecular speed (S43); Gas laws (S44).
- **Magnetism:** Magnetic fields (S45 to S47, S78); The motor effect (S48); Induced voltage and generators (S49, S50); Transformers (S79).
- **Astrophysics:** Stars and the HR diagram (S64, S65, S80); Red-shift and the Big Bang (S81, S82); Galaxies and gravity on other worlds (S60, S61).

## How a lab is built

- `mockups/lightkeeper/sims/<topic>-lab.html` is a short page. The shared frame is `sims/core/labs.css` and `labs.js`.
- Those two files are generated from `forces-lab.html`. Never edit them: change the Forces Lab, then run `python3 tools/labs/make_core.py`.
- Each section is one file in `sims/<topic>/` with Explore, Learn (steps) and Check (questions). Every Check question names its star.
- `sims/lab-map.js` says which section each star page opens. `sims/lab-results.js` saves finished Check rounds to the star pages.
- `../live.js` is the first script in every lab page.
- Pictures are never made here. They go on `docs/IMAGES-TO-REPLACE.md`.

## Phones

- `sims/core/phone.css` and `phone.js` give every lab one column at 760 px wide or less: question or step, picture, controls, notes. Load `phone.js` last, before `labStart`.
- The numbers box (`roBox`) and the live graph (`miniGraph`) move to a strip above the picture. When a section has both, a switch picks one.
- A section that needs a taller picture on a phone gives `phoneH()` (or `tallOn()` in an Electricity section). Two panels side by side come from `eSplit`, which stacks them on a phone.

## Detection's own scene (23 Dec 2026)

John: Penetration and Detection "are visually identical". Penetration is unchanged. Detection now has its own scene (`sims/radioactivity/detect.js`): one counter is carried between five places, then a source or film is used in the classroom.

Background count rates in the lab, in counts/min. Classroom is the lab's own 24 from John's version. **The others are our estimates**, scaled from published readings, because no single source measured all five with one counter.

| Place | Space | Earth | Total | Based on |
|---|---|---|---|---|
| Classroom | 8 | 16 | 24 | John's lab. The split is an estimate: about a third cosmic |
| At sea | 9 | 1 | 10 | Water shields the radiation from the sea bed, so offshore monitors record only the cosmic part (German Federal Office for Radiation Protection, odlinfo.bfs.de) |
| Granite house | 8 | 32 | 40 | British Geological Survey: gamma from the ground over granite is about 1.6 times the average for Great Britain (78 against 49 nGy/h). Doubled here because granite walls surround you |
| Cellar | 5 | 47 | 52 | Estimate only. Radon collects in cellars, but a GM tube picks up little of its alpha, so the rise is kept small |
| Plane | 700 | 0 | 700 | Geiger counter on a flight: 12 counts/min on the ground, about 360 at 35,000 ft, 30 times more (blackcatsystems.com). Fourmilab's flight readings show about the same factor |

A hospital is left out on purpose: its corridors have ordinary background, and medical radiation comes from a patient's own X-rays and scans. The world averages chart covers it.

After a fresh review (23 Dec): the quiz always asks at least one question on where background radiation comes from; three new questions (GSN8, GSN9, GEN6) ask about the plane and the sea; PS18, PE12 and PS22 (ruler, tongs, lead) moved to Penetration. Known and left alone: PE22, John's gap-fill, prints the total its first gap asks for.

## Radioactivity Lab preview (24 Dec 2026)

`sims/radioactivity-lab-preview.html` with `sims/radioactivity/v40/` holds the changes John agreed on 24 Dec. The live lab is untouched until he says yes. Eight simulations, one for each star; "Chain" is now "Reactor"; "increases" and "decreases" for quantities; every equation on one line (`core/equations.js`, now in the Motion, Forces and Electricity labs too); the stories are switched off and listed in `labs-stories-saved.md`. ChatGPT is reviewing the pictures: `design-collaboration/briefs/2026-12-24-radioactivity-lab-pictures-claude.md`.

## Radioactivity Lab: version 40 is live (24 Dec 2026)

John said yes on 24 Dec. `sims/radioactivity-lab.html` is now the same as the preview: eight simulations, one per star, stories left out, equations on one line. Fission and Fusion stay separate (John, 24 Dec).

- **To put the old lab back:** `git revert` the commit named "Radioactivity Lab: version 40 goes live". Nothing else is in that commit, and the old lab's own files (`nine.js`, `nine-questions.js`, `detect.js`) are still here.
- New changes go on `radioactivity-lab-preview.html` first, for John's yes. The two pages share `radioactivity/v40/` and `core/`, so a change there reaches the live lab straight away.
- Old links and results for Detection open and count for Penetration (S52).

## Motion graphs: the booster and its fuel (24 Dec 2026)

- The engines hold the booster up as well as slow it, so the fuel burns at a rate set by g + a, with the mass taken as fixed and g = 10 N/kg. The load is a tenth more than the right catch needs. This is our own simple model and is never tested, because it is not in the specification.
- John, 25 Dec: stop too high and it does not hover. The acceleration stays the same, so it stops for an instant and goes back up (one straight velocity–time line, through 0) until the fuel is gone; then only its weight acts, so it slows and falls again. If it gets back to its starting height first, the run ends there. Down is positive on both graphs.
- Learn: work out the deceleration, then test it. Check: find the value and type it.

## Motion graphs: light gates and dragged graphs (John, 25 Dec 2026)

- Turning on the light gates swaps the distance–time graph for a table: speed at A, speed at B, distance and time, with a new row for each run. It fills itself in, because light gates and a data logger do; the student does the calculation.
- In Learn and Check the settings, the car's speed and the velocity–time graph are put away while the readings are used, and the time is left out where v² = u² + 2as is the point.
- v² = u² + 2as is specification point 1.10, on both routes. A 2022 paper used two gates that each record a speed, with the time between them.
- The points on the Journey graph are round handles with an arrow up and down, so they look draggable with no instruction. They become plain points while the car is moving or the graph is part of a question.
- The page has one simulation, so its list on the left is hidden and the three scenes are always visible on a laptop.
- Not done: gates that can be moved, to collect speeds over several distances.

## Placeholder pictures tag (John, 25 Dec 2026)

- Every lab except Radioactivity shows a small "Still under construction" note in the top bar (John, 31 Dec; it was a dashed "Placeholder pictures" tag), off the picture and the controls (`sims/core/placeholder.js`). It hides on a phone while a question is open. When a lab's final pictures are in, take that script line out of its page.
- The code-drawn pictures stay as they are: nearly all show the physics or are read, moved or measured. What is only scenery (hills, the lab wall and bench) is already plain, and is on the picture brief for ChatGPT.

## Key terms after an answer (25 Dec 2026)

- One line at the end of the feedback in every Check, "Key terms: …", only once the question is answered (John, 16 Dec). The quiz player will use the same look. Not in the Radioactivity Lab, which has its own copy of the frame.
- Quiz questions carry their own `key_terms`. For the labs' own questions, `keyTerms()` in `forces-lab.html` picks the words from the simulation's Key words, or from the lab's other words, that the question or its reason uses. About 1 in 30 has none (the new Motion graphs page about 1 in 3) and shows no line.

## On the preview, waiting for John

- Fusion: the fast particles streaming past are gone (John, 24 Dec). The glass stripes are gone too (John, 24 Dec). The slider shows the temperature with no word such as "Low" beside it.
- ChatGPT's first new pictures (24 Dec), in `sims/radioactivity/v41/` (loaded by the preview only): particles on the alpha, beta and gamma cards; one source and one GM tube in every question and scene; the Fission icon; a blank dial on the counter.
- Penetration has a short background step in Learn: at sea about 10, granite house about 40, plane about 700 counts/min (our estimates, sources above). Quiz questions GSN8, GSN9 and GEN6 need it, so they are on the preview only.
- `radioactivity/img/j73` to `j78` are the saved story drawings. The new pictures have their own folder, `v41/img/`.
- Still old: the grey box that tips out radioactive dust (two apples). A sealed source would be the wrong picture there.
- Question pictures that gave the answer away or didn't match the question: DS11, DE9, DS34, DE28, DS12, DE29, DS23 to 25, PS27, UE18, UE24, FE21, AS21, AE32, HE7, CE23 (`v41/question-pictures.js`). Only the pictures changed. PS29 was fine as it was.
- John, 24 Dec: Atom is the standard. Atom, Half-life and Decay's nucleus stay. Penetration, Uses and dangers and Reactor get new pictures from ChatGPT after Tue 29 Dec, so don't polish their old art.
- The website's Learn questions are in the lab's Learn, live since 24 Dec: `v41/learn-data.js` (48 of the 54; the six graph ones, S55-L4, are left out) and `v41/learn-questions.js`. Decay: the typing step takes one alpha, beta, gamma and neutron decay, and the two chain steps take new numbers each time through. Half-life: two steps take new numbers, and there is one new step, how long it takes. The lab's own numbers always come first. A set counts as used only when its step is finished.
- Number boxes on the picture keep the cursor while a student types (`renderOv` in the preview). The live lab has this too since 24 Dec.
- LIVE 24 Dec (John's yes), without the new pictures. Done as follows. On the live page: add `learn-change.js`, `learn-data.js` and `learn-questions.js` (in that order) before the script that starts the page, as on the preview, and copy the two number-box lines in `renderOv`. Nothing else. Tried on a copy of the live page, 24 Dec: works, and no other simulation's Learn changes. The background radiation step and its three quiz questions stay on the preview with the pictures.
- Nine more Check questions, live 24 Dec (John read them all and said yes): NSN3 to 5 (Fission), CSN4 to 6 (Reactor), FSN5 to 7 (Fusion), in `v40/eight-questions.js`. Of the repulsion questions (FS16, FS18, FSN6, FSN7, NSN3, NSN5) at most one is in a quiz. A code counts only in the FIRST list of `SAME` that holds it, so put codes that share a partner in one list. Retakes now repeat about 2 (Fission) or 3 (Reactor, Fusion) of the 10.

## LDRs and thermistors (S17, 24 Dec 2026)

`sims/electricity/ldr-thermistor.js`, section `ts` of the Electricity Lab. Built and through a fresh review.

- Models (ours, typical of the parts schools buy): LDR 9.0 kΩ at 10 lux, falling as light level to the power 0.68; thermistor 4.0 kΩ at 25 °C, B = 3500 K. 6.00 V battery, with a 1.0 kΩ fixed resistor if wanted. The specification asks only for the direction of each change; "not linear" and sharing a voltage come from past papers.
- Students record and plot their own readings. The readings of the LDR and the thermistor are kept apart.
- The lamp, LDR, water bath and meters are stand-ins for ChatGPT to replace (`IMAGES-TO-REPLACE.md`).
- Shared changes that came out of the review, in the Forces and Electricity labs only: on a phone, what the lab says about a wrong answer now opens over the question; one Look again button, which keeps the graph; cards stay in place after a first miss; `tell:true` on a step shows its explanation even after a right first answer. A test never asks two questions from one `APART` group (`core/star-tests.js`); `QSET` has no effect in a one-star test.
- Known: on a phone, the first question of a test that uses a graph needs a short scroll, because the lab's heading is above it.

## Static electricity (S70 to S72, Physics only, 24 Dec 2026)

`sims/electricity/charging.js` (section `rub`), `charges.js` (`chf`) and `static-uses.js` (`use`) in the Electricity Lab, one star each. The helpers for charges and rods are in `charging.js`, so it loads first. Built, and through two fresh reviews.

- Charging by friction: four rods, a count of protons and electrons, paper, and a coulombmeter whose readings students record and plot. Forces between charges: a hanging ball and an electroscope that can be earthed. Dangers and uses: refuelling, inkjet printer, photocopier, and a paint sprayer picture in Learn.
- Models (ours, chosen to be clear, not measured): the charge after n rubs, the ball's swing, a spark at 40 microcoulombs (2000 litres), and where an ink drop lands. The notes at the top of each file say what they are. Electrons are drawn a few at a time.
- In Learn, a step's `glow` unlocks the controls the step needs. A slider is `[data-k="..."]`, a button is `[data-set="..."]`: with the wrong one the step can't be done. Test Learn with real clicks.
- Drag questions with two cards that say the same thing now accept either card in either place.
- The end of every Forces and Electricity test names the star, and its main button goes back to that star's page. Only answers that are right first time count.

## Mains safety (S21, 24 Dec 2026)

- `electricity/mains-safety.js`, section `safe`, question codes NS. For both courses.
- Explore: three appliances (toaster and lamp with metal cases, hair dryer with a plastic one), two faults (live touches case, too much current), earth wire connected or broken, 5 A fuse, 13 A fuse or 6 A breaker, and a person who can touch the case. After a cut-off the fuse has to be replaced or the breaker reset, and it cuts off again if the fault is still there.
- The numbers are ours and are listed at the top of the file: 200 A to earth, 12 A for the other fault, 0.10 A through a person. On screen the cut-off is slowed down. Checked against sources on 24 Dec 2026 (listed at the top of the file): the old cut-off times, 0.10 s for a fuse and 0.01 s for a breaker at 200 A, had no source and a real plug fuse is faster than that, so they were taken out. One question compares a 13 A fuse (0.15 s) with a breaker (0.01 s) at 100 A.
- Choosing a fuse with P = I × V stays in Charge and energy (S20).
- Changed for the Forces and Electricity labs: a star test now starts from a question that uses the simulation, wherever the simulation has one for that star (`poolFor` in `core/star-tests.js`).
- Two fresh reviews; nothing serious left. Known: on a phone the picture can be off screen while you tap the buttons, as in the other simulations.

## Waves Lab (from 24 Dec 2026)

- `waves-lab.html`; shared pictures and graphs in `waves/common.js` (it also loads `electricity/circuits.js` for `eSec` and the control boxes). `wvSec` is `eSec` for a section that runs by itself; Pause stops it so that students can measure.
- **Wave basics (S22)**, `waves/basics.js`, codes BS. Rope, spring and pond, with frequency and amplitude, and a graph against distance or time. All three waves travel at 1.2 m/s (ours), so wavelengths fit the 3 m picture.
- **Wave equations (S23)**, `waves/equations.js`, codes ES. Ripple tank (0.30 m/s), sound (340 m/s) and radio waves (3.0 × 10⁸ m/s): record and plot wavelength against frequency, and read time periods from a graph. The pictures are in slow motion.
- **Doppler, reflection and refraction (S24)**, `waves/doppler.js`, codes FS. A boat that makes ripples (5.0 Hz, 30 cm/s) with the water height at A and B; straight waves meeting a wall, or the edge of shallow water (20 cm/s, ours). `dpBeam` and `dpTank` draw the question pictures too.
- **Light, sound and ray diagrams (S27)**, `waves/rays.js`, codes GS. A mirror, a water surface (refractive index 1.33) and an echo from a building (340 m/s). In Learn and Check the student draws the ray: drag its end or use the slider (`pen`, `mine`), within 2.5°.
- **Refraction and refractive index (S28)**, `waves/refraction.js`, codes HS. A ray box, a protractor and a block from above: rectangle, semicircle or prism (top angle 40°, ours), in glass (1.50), water (1.33) or block X (1.70, ours). Students record i and r, then plot sin i against sin r themselves; the gradient is the refractive index.
- **Total internal reflection (S29)**, `waves/reflection.js`, codes JS. Light inside a semicircular block, an optical fibre and a 45° prism. Critical angles are whole degrees (glass 42°, water 49°, diamond 24°) so that the slider can stop exactly on them; the shares of light come from the Fresnel equations.
- **The EM spectrum (S25)**, `waves/spectrum.js`, codes KS. One slider through the seven parts (each part takes the same width, spread evenly on powers of ten), a prism with a thermometer and a fluorescent card, and a race from the Moon or the Sun. Where one part ends and the next begins is ours, because books differ. The thermometer readings are ours; their order follows Herschel's (highest just beyond red).
- **Uses and dangers of EM waves (S26)**, `waves/uses.js`, codes OS. Eight jobs and seven waves: each pair says whether it works and why. Dangers shows skin and tissue with exposure and a shield. The three risk steps and which shield stops which wave are simplified and ours. The harms use the mark schemes' words.
- **Sound and hearing (S73)**, `waves/hearing.js`, codes VS. A loudspeaker with a person, dog or elephant listening; two people in a field; two microphones and a timer. The field stopwatch runs in real time and the student stops it, so the readings hold their own reaction time. Learn's mean and speed steps use another student's fixed readings. The speed of sound is 340 m/s.
- **Oscilloscope traces (S74)**, `waves/oscilloscope.js`, codes WS. Frequency, amplitude, timebase and height scale on a 10 by 8 screen, and two tuning forks of unknown frequency (250 Hz and 400 Hz). Compare keeps the present trace as a dashed line.
- The names on the left have no icons in this lab on a laptop, so that ten sections fit at 700 px tall.
- On a phone, a row of three short buttons stays in one row during a question (`.tiles.one3`, `core/phone-check.css`).
- Changed for every lab except Radioactivity: Learn's "right first time" no longer counts a second try; `APART` in `core/star-tests.js` can name a whole family of quiz questions (S23-10) or one version (S23-10b).
- Known: at 0.5 Hz the wavelength arrow moves between crests, troughs and the middle line, because only one wave fits.

## Wave basics, new version (LIVE 25 Dec 2026)

**John, 24 Dec 20:21Z: "very, very good to start with"**, except that the names "suddenly disappear in one place and reappear somewhere else". Fixed: names stay still while the wave passes (rule for every simulation: a name never jumps; it stays put, rides on what it names, or fades). The wavelength is marked between two places that move in step. A fresh reviewer cleared the physics; its 18 points are dealt with. `waves/basics.js` is the old version, no longer loaded.

John, 24 Dec: the Radioactivity Lab is good and the other simulations "are nowhere near good enough yet". Get one right, then copy the format. This is that one: `waves-lab-preview.html#sim=wav` (`waves/wave-basics.js`, pictures in `waves/wave-bench.js`). 

The format, to copy to the other simulations:
- One scene fills the lab bench. No boxes round the picture. A graph opens under the picture, lined up with it, only when chosen.
- Things move by dragging in the picture (the amber marker, two measuring lines). A small tag with ↔ and the value shows what can be dragged.
- Measure and Slow are buttons above the picture, as ×1, ×10 and ×60 are in Penetration.
- It starts at rest. The wave leaves the motor and travels, and a counter shows how many waves pass the marker.
- 8 information cards, each with its own small drawing. The Learn pop-ups use the same drawings.
- 14 Learn steps (it was 10), with things to drag and measure. The value asked for is hidden from the sliders.
- The Radioactivity Lab's text and colours, sentence case, and a side list with icons and short names (the full star name is the hover name).
Ours: the choices above; all waves at 1.2 m/s; frequency in steps of 0.1 Hz; the count starts again when the wave or the marker changes; no results table here, because Wave equations is where students record and plot.
Waiting for ChatGPT: motor, stand and rail, water tank, duck. Not done: an Easier level, which only the Radioactivity Lab has.
On a phone an answer choice must not contain bold words: each piece of text becomes its own column.

## Questions on a phone (24 Dec 2026)

- `core/phone-check.css` and `core/phone-check.js`, used by every lab except Radioactivity. During a Check question the order is question, picture, answers; the lab's name, sections and test menu go underneath, and a picture takes only the height that is left. Cards with no picture behind them (`boardB0`) lose the board.
- Almost every question with its own picture or cards fits a 390 × 844 screen without scrolling. Questions that use the simulation itself (2 or 3 in each test) still need it on a phone: question, simulation, controls, then Submit.
- A Learn card or a result card leaves Explore, Learn, Check and Home free to tap.
- Long word equations do not fit on one line of a phone, so say them as a sentence ("the sum of the clockwise moments equals the sum of the anticlockwise moments") or keep them under about 40 characters.

## Finished Learn (24 Dec 2026)

`sims/core/learned.js` adds `{id, star, t}` to `lk-learned` when a student reaches the end of a Learn, one row for each star of that simulation. Nothing is saved if half the steps or more were skipped. In the Forces, Electricity, Waves and Energy labs. Not in the Radioactivity Lab until John says yes; it would need only the script line, after `lab-map.js` and the lab's own script.

## Energy Lab (from 24 Dec 2026)

- `energy-lab.html`; shared pictures and the bar scale in `energy/common.js` (it also loads `electricity/circuits.js` and `waves/common.js`).
- **Energy stores and conservation (S30)**, `energy/stores.js`, codes QS. Six scenes (falling ball, toy car, braking, gas burner, torch, magnets) with a time slider and a bar for each store. The numbers shown are rounded so that they always add up to the total. The shares that go to thermal stores are ours (see the top of the file).
- **Efficiency and Sankey diagrams (S31)**, `energy/efficiency.js`, codes XS. Five devices with a Sankey diagram to scale, a diagram the student draws with two sliders, and a motor test (energy supplied at six voltages, made up) to record and plot. Efficiencies are typical round values (ours).
- **Conduction, convection and radiation (S32)**, `energy/transfer.js`, codes YS. Four metal bars in hot water, a tank with a heater in three places, and a hot ball with three thermometers in air or a vacuum. Times and temperatures are made up to show the right order and pattern.
- **Radiation and insulation (S33)**, `energy/insulation.js`, codes ZS. Three cans near a heater, a cube of hot water with three surfaces, and a cooling beaker with a lid, wool and foil (record and plot). Emission is worked out from the temperature; emissivities and cooling rates are typical round values (ours).
- **Work done (S34)**, `energy/work.js`, codes QWS. A crate pulled along the ground, a bag lifted, carried or held, and a load pulled up a ramp (record and plot). The ramp's pull includes a steady 10 N of friction, and the crate's friction is 60 N (both ours).
- **GPE and KE (S35)**, `energy/gpe-ke.js`, codes QGS. A load lifted on Earth or the Moon, a car with a kinetic energy graph, and a cart on a track with a light gate (record and plot). The cart waits for a moment at the light gate. The rough track turns 40% of the energy into thermal energy (ours).
- **Power (S36)**, `energy/power.js`, codes QPS. Two lamps with an energy and time graph, a heater with a joulemeter (record and plot; the gradient is the power), and a student climbing 3.0 m of stairs. Climbing times are ours.
- **Power stations (S75)**, `energy/stations.js`, codes QRS. Seven stations with their stores and transfers, their pros and cons, and a town's day: demand, wind, solar, an upper lake and gas. The day is made up (ours): the lake is filled by spare wind and solar power and released from 17:00.
- **Radioactivity Lab, 24 Dec (John's yes):** it now records a finished Learn too (`core/learned.js`), as the other four labs do.
- While a run plays, the settings are put away (`enPut` in `energy/common.js`, correction F9).

## Feedback and saved questions (25 Dec 2026)

- Every lab opens the website's one Feedback box from the link on the answer card, the Learn answer card and the score page. It replaces "Suggest a change" (John, 24 Dec). `core/feedback-here.js` says what is on screen: a question's id is its bank id (`S22-08`) or the lab and its code (`waves-BS14`).
- A lab's test now saves which questions were asked and which were right (`asked`, docs/hub.md). The option chosen isn't saved yet.
- **Radioactivity Lab too** (John's yes, 24 Dec 20:18Z): only the link changed. Suggestions saved before can still be downloaded from its score page. Tried in `hub/demo.html`: a comment on a question reached the teacher view.
- Teacher view: a lab question shows as "Question 1 of 10, Atom" with no **Open the question** link yet. Its id (such as `radioactivity-AS15`) is in the Sheet.

## Matter Lab (from 24 Dec 2026)

- `matter-lab.html`; shared pictures, tables and question helpers in `matter/common.js` (it also loads `electricity/circuits.js`, `waves/common.js` and `energy/common.js`).
- **Density (S37)**, `matter/density.js`, codes QDS. **Measuring density (S38, the practical)**, `matter/measuring.js`, codes QMS: a balance, a ruler, a measuring cylinder and a displacement can; students take the readings themselves.
- **Pressure (S39)**, `matter/pressure.js`, codes QES. A box on foam, a drawing pin and footwear on snow. How far things sink is ours and only shows the order.
- **Pressure in liquids and gases (S40)**, `matter/fluids.js`, codes QLS. A sensor turned in all directions, a sensor lowered in three liquids (record and plot), and a bottle with holes.
- `core/plot.js`: a graph axis can carry a `short` name, used only when its table column is too narrow for the full one.

## The whole Waves Lab in the new format (LIVE 25 Dec 2026)

All ten Waves simulations now follow "Wave basics, new version". Each group went through a fresh review; every Blocker, Must fix and Should fix was dealt with.

- **What every section shares:** one scene fills the bench with no boxes round it; readings go in a row under the picture; amber dots mark what can be dragged; 7 or 8 information cards, each with its own small drawing, which Learn uses again (`pic(n)`).
- **EM spectrum (S25):** drag along the spectrum, or drag the thermometer or the fluorescent card; the readings stay beside each colour. `wvVals()` draws a row of values under any picture.
- **Uses and dangers (S26):** one line under the picture says whether the wave does the job, and why.
- **Refraction (S28), Total internal reflection (S29):** drag the ray box, or the light round the block. The angle labels sit just outside the protractor.
- **Hearing (S73):** drag along the scale, the second person or the second microphone. `haRow()` draws the readings.
- **Oscilloscope (S74):** Measure puts two lines on the screen and counts squares; two new Learn steps (mark one wave; several waves for a more accurate period).
- **Lesson:** a section with its own `pointer()` that can also plot must start with `if(this.plot) return this.plot.pointer(e, x, y);`.
- **Ours, easy to change:** indigo is named as a colour but not drawn as its own band in the prism picture.


## Matter in the new format: Changes of state and Specific heat capacity (LIVE 25 Dec 2026)

- S76 (`chs`, sims/matter/changes.js) and S77 (`shc`, sims/matter/heat-capacity.js), Physics only. Each has 7 information cards, 13 to 14 Learn steps and 18 questions, plus about 23 from the question bank. A fresh reviewer's 17 points were all corrected.
- The helpers shared by every new-format simulation (card drawings, row of values, table of readings, amber dot) now live in `sims/core/cards.js`.
- Our choices, easy to change: ice 0.10 kg at -20 °C with a 200 W heater; stearic acid as the cooling liquid, freezing at 69 °C; a 50 W heater for the blocks; the thermometer runs a little behind the block, so students must wait for the highest reading.
- All pictures are stand-ins.

## Matter: the four gas simulations (LIVE 25 Dec 2026)

- S41 (`gmp`, sims/matter/gas-pressure.js), S42 (`abz`, absolute-zero.js), S43 (`tms`, molecular-speed.js), S44 (`gsl`, gas-laws.js). The moving molecules are shared (`matter/gas.js`). 5 to 6 information cards, 12 to 14 Learn steps and 18 questions each, plus 23 to 26 from the question bank. A fresh reviewer's 27 points were all corrected. All ten Matter stars now have a simulation.
- Our choices, easy to change: 2.5 kPa for each molecule drawn and walls of 0.010 m² (S41); two flasks at 100 kPa and 60 kPa at 0 °C (S42); nitrogen, 476 m/s and 6.21 × 10⁻²¹ J at 300 K, colour from blue (slow) to orange (fast) (S43); a syringe with pV = 6000 kPa cm³ and a sealed can at 100 kPa at 300 K (S44).
- In S41 the arrows near the gauge are left out, so that they never cross its label.
- When a reading is hidden for a question, the gauge has no needle and the graph that would show it is not offered.
- All pictures are stand-ins.

## Magnetism Lab: the first four (LIVE 25 Dec 2026)

- `magnetism-lab.html`, sims/magnetism/: S45 (`mgm`, magnets.js), S46 (`mgf`, patterns.js), S47 (`mgw`, wire.js), S78 (`mge`, electromagnets.js, Physics only). Shared: `field.js` works out the field of any set of pole faces and wires, follows field lines, and draws magnets, compasses, filings and wires end-on. Each has 6 information cards, 11 to 14 Learn steps and 15 to 17 questions, plus 18 to 27 from the question bank. A fresh reviewer's 26 points were all corrected.
- Spec 6.8 (S47, Double Award too) asks only that a current produces a field. The circles are shown there, but the questions about their shape are in S78 (6.10P, Physics only).
- Our choices, easy to change: two magnets 2.0 N at a gap of 10 mm; an iron nail holds six clips; about 60 mT at the end of a bar magnet; the field of a wire is 200 µT × current in A ÷ distance in mm; an electromagnet holds turns × current ÷ 20 clips; the moving particle has the charge and mass of a proton, whatever the sign of its charge.
- The magnetic field of the Earth is left out, except that compasses point north when the current is off.
- On a phone, a Learn step that uses the picture now scrolls back to the picture (`core/cards.js`).
- All pictures are stand-ins.

## Magnetism Lab: the last four (LIVE 25 Dec 2026)

- S48 (`mot`, motor.js), S49 (`idv`, induction.js), S50 (`gtr`, generators.js), S79 (`tfm`, transformers.js, Physics only). `field.js` also holds the 3D view of the poles and the turning coil (`mgP`, `mgPole`, `mgTurn`).
- One fresh review, 22 points, all corrected. The directions were checked with the left-hand rule: battery signs in the motor, dots and crosses in the loudspeaker.
- Our choices, easy to change: 50 mm of wire in the field; motor speed = 50 × current × field strength; the loudspeaker is shown 200 times slower; the straight wire gives 0.05 mV at 10 cm/s; the transformer's lamp is 12 Ω at any brightness; the grid sends 100 MW through cables of 2 Ω.
- Physics only simulations are now hidden from Double Award students in every lab: S73, S74, S75, S76, S77, S78 and S79 were still listed before.
- All pictures are stand-ins.

## Astrophysics Lab: the first four (LIVE 25 Dec 2026)

Files: `sims/astrophysics-lab.html`, `sims/astro/` (space.js holds the shared sky, stars, planets and galaxies). Orbit (S62, S63) stays in the Forces Lab: in `lab-map.js` its entries carry their own `file`, and every page that builds a link reads `x.file || lab.file`.

- **Galaxies and the universe (S60):** six pictures, each much wider than the last, then a count of galaxies in one square to estimate a whole photograph.
- **Gravity on other worlds (S61):** four real worlds (weigh a mass, drop a ball), then a planet whose mass, radius and distance from its star can be changed. g = 10 × M / R² in units of the Earth.
- **Star colour and temperature (S64):** one star from 3000 K to 30 000 K, and eight real stars seen through a telescope. Red below 3700 K, orange to 5200 K, yellow to 6500 K, white to 10 000 K, blue above (rounded edges, ours).
- **Life cycles of stars (S65):** 1, 10 and 30 times the mass of the Sun. Sizes are not to scale. "Forces" shows gravity inwards and pressure outwards, the same length when they balance.

One fresh review: 11 must-fix points and most of the smaller ones corrected; the corrections were checked by us, not by a second reviewer.

## Astrophysics Lab: the last three, Physics only (LIVE 25 Dec 2026)

- **Absolute magnitude and the HR diagram (S80):** five real stars as they look and at the standard distance (same size, brightness shown by the glow), then a star that can be dragged round the diagram. Groups follow real positions; the small stars are made up.
- **Red-shift (S81):** a galaxy from 15 000 km/s towards us to 30 000 km/s away, hydrogen lines at 434, 486 and 656 nm, and five made-up galaxies to plot. The simple equation of the course is used at every speed.
- **The Big Bang (S82):** the expansion is worked out for a universe 13.8 billion years old. The picture is always full, so that it never looks like an explosion with a centre. From a galaxy: every other galaxy moves away. CMB: the same from every direction.

One fresh review: 20 points, all corrected; the corrections were checked by us, not by a second reviewer. Every Astrophysics star now has a simulation.

## Energy Lab in the new format (LIVE 25 Dec 2026)

- All eight simulations (S30 to S36, S75): one picture fills the bench, the graph sits on a dark board beside it (under it on a phone), and a row of readings goes under the picture. `enBench()` and `enBoard()` in `energy/common.js` do this; a scene drawn with `enFit()` paints its background out to the edges when its box has `full`.
- 50 information cards (it was 31), most with a small drawing; the Learn pop-ups use some of them (`nPic`). The Learn steps and questions are the ones reviewed before.
- Fresh review: 23 points, all corrected; the corrections were checked by us, not by a second reviewer.
- Our choices, easy to change: while a car brakes or a band launches the toy, the row names the two stores and the method; at rest it names only the store that holds the energy. The work done on the ramp shows only in Explore, because Learn asks for it.

## Matter Lab: the four older simulations in the new format (LIVE 25 Dec 2026)
Density (S37), Measuring density (S38), Pressure (S39) and Pressure in liquids and gases (S40): one picture fills the bench, graph or table on a dark board, readings under the picture, six cards each, most with a small drawing. Learn steps and questions unchanged.
- Reviewed once by a fresh reviewer; 14 of 16 points corrected and tested again. Left: the eye close to the cylinder's base for a very small pour, and board questions with no picture (13 of them) show a nearly empty board.
- Ours: the foam and the snow always sink by the true amount, even when the pressure is hidden, because the same box sinking less or more is what the student is meant to see. The number stays hidden.
- Ours: the stone or bolt is on the balance first, then on a thread, when the balance reads 0.0 g and the mass stays written under it.
- Ours: the tank is 6.5 m deep and the sensor goes to 5 m, so there is water under it at every setting.


## Electricity Lab in the new format (LIVE 25 Dec 2026)

- All eight simulations (S13 to S21, S70 to S72): one picture fills the bench, graph, table or close-up on a dark board, a row of readings under the picture, 49 information cards, most with a small drawing. `electricity/bench.js` holds the circuit drawings for the cards.
- Every Learn step and all 203 Check questions run at laptop and phone size. One fresh review: 22 points, all corrected; the corrections were checked by us, not by a second reviewer.
- Every worked answer in this lab now follows John's order: formula, substitute, rearrange, answer.
- Ours: near an uncharged ball only the electrons move, the protons stay evenly spread. "Make the current exactly" no longer shows the current before Submit. The paint sprayer can now be opened in Explore.

## Forces Lab in the new format (LIVE 25 Dec 2026)

- Ten of the eleven simulations. The new Motion graphs joined it on 26 Dec.
- `forces/format.js` sets the layout: the picture on top, one row of readings under it, then the controls. `forces/cards.js` holds the small drawings on the information cards. `forces/pictures.js` holds stand-in pictures until the ones on the image list (F44 to F53) are made.
- While a student has to work a number out, the force diagram and the Numbers button are hidden (`masked` in `format.js`), because they would show the answer.
- One fresh review: 23 points, all corrected; the corrections were checked by us, not by a second reviewer. Every Learn step passes with real clicks at laptop and phone size.
- Questions put right: two F = ma questions could not be answered with the sliders, and four stopping distance questions had no picture.
- Ours: arrows for weights and supports in one picture share one scale. A collision pauses while its pair of forces shows. Distances along the road start where the ball appears.

## Right answers stand out (LIVE 25 Dec 2026)

- John, 25 Dec: it must be very visible that an answer is right. In every lab (Radioactivity too, with his yes the same evening: `sims/radioactivity/right.css`) a right answer is now a solid green box with a white tick: the result card, the chosen option, the feedback box, the Learn pop-up, the dragged cards and the score dots. Wrong stays orange with a cross.
- An answer the student was shown, not got right, keeps the quiet blue box.
- The styles are at the end of the first style block in `forces-lab.html`; `make_core.py` copies them to the other labs. The Radioactivity Lab has its own copy and is unchanged, awaiting John.

## Second physics check (25 Dec)

- Falling: "Weight = air resistance" and "Resultant: 0 N" only appear when the two forces read the same. The last 1% of the way to terminal velocity closes in about two seconds.
- `minus()` in forces-lab.html gives every number drawn or shown on a slider a proper minus sign, and turns −0 into 0.
- Total internal reflection: critical angles stay whole degrees, but below them the angles and shares come from the refractive index shown (`tiN`).
- A Learn step with a number to type must not also have a `test`: the test finishing shows the answer. Four old Motion graphs steps did this. With light gates on, Learn and Check hide the car's speed.

## After the outside review (26 Dec)

- A question with no picture is real text on the board (`#boardQ` in core/star-tests.js), not drawn. Check pictures get a description made from their own labels. Not in the Radioactivity Lab.
- A score of 4 or less: "Go back over it in Learn" is the main button and starts Learn from step 1 (`data-cact="relearn"`).
- Explore, Learn and Check are written the same way in every lab.
- Phones: pinning the picture above the sliders was tried and doesn't fit, because most pictures are 530 to 730 px tall. It needs a phone layout with the picture at about half the screen, and the graph or table under a switch.

## Phone layout try-out (26 Dec, preview only)

- `sims/electricity-lab-phone-preview.html` with `core/phone-half.js`; `sims/phone-compare.html` shows it beside the present page. Only Current and voltage uses it (`half` names its two pictures). The live labs don't load it.
- The picture takes half the screen and stays at the top, with a switch between circuit and graph (or table). The sliders, then the readings, sit under it. The sections are one row that slides. In Learn and Check the task shows above the picture once its panel is scrolled away.
- Fresh review: better than the present page; its three main points are corrected. Not tried on a real phone. Waiting for John before it is copied to other sections.

## Motion graphs in the Forces Lab (26 Dec, John: "they look significantly better")

- The new Motion graphs (`forces/motion.js`, with `core/plot.js`) is now the section in `forces-lab.html`. The first draft is in Git history (last in commit 8a547bb). `motion-lab.html` only sends old links on.
- S2 to S5 each have their own 10-question test on it, with the same question numbers as before plus 37 to 45.
- `lookFirst:true` on a section means Learn goes do, look, answer.
- Easier is offered in Learn only. A star's test is the same for everyone (`lvlHas` in core/star-tests.js). The Easier check questions stay in the file, unused.
- The old section's "Fly it" booster game went with the first draft. Its code (`GM9.catch`) is still in the lab, but its picture doesn't fit the new layout, so it isn't in a menu.

## Radioactivity Lab, two changes John approved (26 Dec)

- Reactor: the core stays at 20 °C until nuclei split, instead of warming to 120 °C. It then warms with the fission rate as before (about 250 to 600 °C in a steady run, shutdown at 1000 °C). After a run it settles at up to 120 °C, because the used fuel's nuclei go on decaying.
- A score of 4 or less: "Go back over it in Learn" is the main button, as in the other labs. Both changes are in the live page and the preview.

## Phone layout try-out, second version (26 Dec, still preview only)

John: "definitely looks like an improvement", needs more time. Changed: the lab's name, route, sound and way back sit at the foot of the page; Explore has the same one-line header as Learn and Check; the switches and Reset are under the controls. The whole picture, its readings and the first slider now fit on a 390 x 664 screen with no scrolling. In Check the fixed task line shows only once the question itself is off the screen. For a section with a Start button, the run bar will need a place near the picture.

- Fresh review of that version: nothing blocking, 12 points, all acted on. The picture is now about 42% of the screen height; the components are one short row above the sliders; Record sits right under them; in Learn, controls locked for a step are put away and the step opens with its slider on the screen; in Check the answer and Submit stay at the bottom of the screen; the task line stays while plotting. Buttons are at least 44 px. These corrections were tested by script, not reviewed again. Not tried on a real phone, in Safari or sideways.

## Upright tablets (26 Dec 2026)

- `core/tablet.css` (loaded last, after `phone.css`) covers 761 to 1100 px wide when the screen is upright. The three columns left the picture about 330 px, so its controls overlapped. Now the list is on top, the picture has the full width, and the cards are underneath in two columns. In Learn and Check the picture shrinks (never under 500 px) so the question and its answers share the screen, and the list moves below.
- Checked at 768 x 954, 768 x 1024 and 820 x 1180, and in the menu bar preview. Laptops and phones are unchanged.
- The Radioactivity Lab has the same fault and needs John's yes first.
- On the Radioactivity preview page only, `core/tablet.css` is linked for John to look at.

## Out by a power of ten (26 Dec 2026)

A wrong typed answer in a lab's Check that is right apart from a power of ten now says so (`tenOut` in `forces-lab.html`; same rule and words as `powerOfTen` in `questions/mark.js`). The mark doesn't change, a question's own message for that slip comes first, and answers with no unit are skipped as counts. Not in the Radioactivity Lab.

## Phones: the new layout in every lab (26 Dec 2026, John: "Definitely go with the new layout for phone simulation")

- `core/phone-half.js` (after `phone-check.js`) is in all seven labs, 760 px wide or less. Explore, Learn and Check stay along the top; one button drops down the lab's own list of simulations (at the foot of the page during a question); the picture stays on the screen while the controls scroll under it; Start and the answer box wait at the bottom; the lab's name, route and sound are at the foot.
- A section says how it fits with `half`: `true` = one picture; two names = two pictures with a switch (a function can give either). `halfH()` asks for a taller picture. `short` is the name used beside a switch. `cutY` (set in `draw`) is where a second panel starts, for a section that draws both on one stage. `halfFit` and `halfTall` (forces/format.js) are for the Forces Lab, whose small graph is in the strip above.
- Motion graphs keeps its three pictures one above the other, because changing one graph changes the others. It has the rest of the layout.
- Plotting with a finger: a tap places a cross, a short hold moves it, a swipe up or down scrolls. The reading to plot is named beside the task. A swipe that starts on a slider leaves the slider as it was.
- Learn: the yellow ring is on the choice the words ask for (`glowChoice`), or round the whole row if the words name none; a control that the step uses is never dimmed (`.may`).
- Simulations hold still behind any pop-up and carry on from the same place (`still` in `frame`), with `core/quiet.css`.
- Two fresh reviews (Electricity in full, then the others by sampling); corrected after each. A few long questions still scroll 10 to 45 px on a short phone; LS7 (label the rocket's forces) about 110 px.
- Radioactivity: live since John's yes on 26 Dec (phone, upright tablet, holding still behind pop-ups), without ChatGPT's new pictures, which stay on the preview page. The word beside Fusion's temperature (Low to Very high) went too: John asked for "low" to go. `halfNat` keeps John's drawings at their own height, or down to 85% of it where the screen is short; Atom is never made shorter. Half-life and Reactor have a switch.
- A phone on its side is wider than 760 px, so it used to get a squashed laptop layout. `phone-half.js` now lays the page out 740 px wide there and the browser scales it up. This doesn't work inside a frame, where the frame's own page sets the width: check it when the one-frame site goes live.
- 28 Dec, a third fresh review (Radioactivity Lab): Half-life's list and buttons were behind the picture upright, and the picture slid over the speed buttons sideways (all labs). Corrected: a section whose controls are a single list keeps them under the picture; sideways, picture and controls are two columns of a grid, so the picture never leaves its own area. Zoom steps sit under the picture upright, beside it sideways. The two menus at the foot open upwards. Tablets: nothing on the buttons under 15 px.
- Test to run after any change here: scroll each page in steps and check that every button is on top at its centre somewhere (3,000 or so buttons and sliders, eight labs, upright and sideways). A click from a script presses a covered button, so it proves nothing.
- A new question always opens at its top, in Learn and Check (John, 28 Dec, after trying Half-life on his own phone). Learn used to scroll itself down to the controls.
- Radioactivity question pictures (John's yes, 29 Dec): 14 corrected and live (`radioactivity/v41/question-pictures.js`). A hidden alpha particle shows its symbol α, never a question mark. The trail of ions questions (DS23 to DS25) are redrawn with three trails to compare (`v41/trail-question.js`), live 29 Dec in John's wording.
- Left from that review: tapping close together on the Half-life graph makes the readouts overlap; a few ordering and label questions need a short scroll.
- Known, not from this work: reopening the Radioactivity Lab at another simulation straight after leaving Penetration's counting step shows its results table for a moment.
