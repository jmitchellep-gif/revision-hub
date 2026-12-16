# Cosmos: running the build as parallel workstreams

Plan for John to review. Version 3, Thu 17 Dec 2026: follows **`docs/BUILD-STANDARDS.md` v1.2** and **`docs/STYLE-GUIDE.md` v4.2**, with John's answers of 17 Dec 04:36. **Nothing here has started yet:** no new threads are opened until John says go.

Read with: `HANDOVER.md` (what Cosmos is, every decision so far, past corrections), `docs/BUILD-STANDARDS.md` (how things get built, checked and handed over) and `docs/STYLE-GUIDE.md` (how things look), both masters never edited here, `CLAUDE.md` (settings card + short rules), `docs/guide-conflicts.md` (where Cosmos differs from the guides, awaiting John), the status map (`docs/status-map/`).

---

## 1. The short version

- **8 strands of work**, each with a written brief, an ordered task list, a done standard and a review step.
- **Few threads at a time (usage is a requirement).** Only **3 threads run before the demo**: Home, galaxy and rocket (which also takes the demo's artefact and card tasks), Visuals, and Question bank. Story and rewards, Exam practice, Core skills, Simulations and the Engine start on or after Wed 6 Jan, and not all at once.
- **List first, build on "go".** Each thread's first reply is its numbered build list and all its questions at once, each with a best guess. It builds only when John says go, then runs to the end without stopping; minor calls are its own, listed as guesses in the handover.
- **No limit on builds a day** (John, 17 Dec). Work reaches John as soon as it has passed review.
- **Nothing reaches John until the independent review pass is done.** The reviewer is a **fresh subagent** that didn't build the work and never sees the builder's notes. It screenshots every changed page at 1470×956, 1280 and 1180 wide (~700 tall), runs the **No AI tells** list and "What finished means", answers questions as a student, and returns a numbered list until it's clear.
- **Graphics spec first.** No new image is made until John has agreed a short graphics spec. Then: Claude mocks the layout in code, Gemini creates, ChatGPT upscales, Claude places it and adds the labels.
- **`HANDOVER.md` is a guide, not a rulebook that overrides anything** (John, 17 Dec). Where old rules look superseded, they're listed for John to review; nothing is removed or changed until he has.
- **No scheduled or daily summary** (John, 17 Dec). Updates go to John when there's something worth reporting, however much or little that is on a given day.

### The strands at a glance

| # | Strand | Thread runs | Demo-critical? | Takes over from these threads |
| --- | --- | --- | --- | --- |
| 1 | Home, galaxy and rocket | Now | **Yes** (Home, galaxy, rocket, launch, artefacts on show) | Design the Home page; Plan the rocket build; Design the story-off dashboard; Set up demo students |
| 2 | Visuals (art pipeline) | Now | **Yes** (all final art) | Gemini work inside the Home and rocket threads |
| 3 | Question bank | Now | Partly (Radioactivity end to end) | Write the Radioactivity Star check questions; Finish Radioactivity star by star |
| 4 | Exam practice and guided marking | From Wed 6 Jan | No | Plan the exam question hub |
| 5 | Story, rewards and artefacts | From Wed 6 Jan (its demo tasks run in strand 1) | Partly | Write the story; Plan the rewards schedule; Find great excerpts |
| 6 | Core skills | From mid-Jan | No | Build the core skills builder |
| 7 | Simulations (links to the labs project) | From mid-Jan | No | none yet |
| 8 | Engine and teacher view | From Wed 6 Jan | No | Build first full version; Add version control |

---

## 2. How each strand works (same for all 8)

Every strand thread starts with the **common brief** below plus its own strand brief (section 5). Both are kept in the repo so the brief never drifts.

### Common brief (pasted at the top of every strand thread)

> You run the **[strand name]** strand of Cosmos, the IGCSE Physics revision website in `jmitchellep-gif/revision-hub`. John is the creative director; you bring everything up to standard before he sees it.
>
> **First reply (before any building)**
> 1. Read `HANDOVER.md`, `CLAUDE.md` (settings card first), `docs/BUILD-STANDARDS.md`, `docs/STYLE-GUIDE.md`, `docs/guide-conflicts.md`, `docs/standards/common.md`, `docs/standards/review.md`, your strand file `docs/standards/[strand].md`, and the memory notes it lists. List what each covers in one line.
> 2. Confirm the settings card, and say if any task will use a big share of the weekly limit.
> 3. Give your **numbered build list** (1.1, 1.2 …) for the next build, taken from your strand file's task list in order.
> 4. Ask **every** question you have, once, as one short numbered list, each with your best guess. List anything John must supply (photos, files, access).
> 5. Wait for "go". "Don't build yet" means keep listing.
>
> **After "go"**
> 6. Run to the end without stopping or re-asking. Minor calls are yours: decide, and list your guesses in the handover. "Make an executive choice" means decide.
> 7. Do exactly what's on the list. Extras go in a **Suggestions** list, not the build. Never delete or share anything without John's OK for that exact thing.
> 8. Change only the files your strand owns (`docs/standards/common.md`). For anyone else's file, message the coordinator.
> 9. `git pull --rebase` before every push; push to `main` after every change, in plain words.
> 10. Visuals: you mock layouts in code at real size and never draw final art. Image needs go to the Visuals strand with the mock-up, size and what it must show.
> 11. **One combined build per review.**
>
> **Before handover**
> 12. Self-check at real size (1470×956, 1280, 1180, ~700 tall) with demo **and** empty data, plus your strand's scripts, plus the **No AI tells** list.
> 13. Run the **independent review pass**: start a fresh subagent with `docs/standards/review.md`, giving it only the finished work, the standards files and the past corrections in `HANDOVER.md`, never your notes or opinion. Fix everything it finds (or say why an item is wrong) and repeat until its list is clear.
> 14. Handover to the coordinator: where the files are; What to test (3 to 6 clicks); your guesses; Suggestions (separate); that the review pass is done and anything left open; any change you made that wasn't asked for.
> 15. End every session by updating your strand file's task list and your memory note, so a fresh thread can pick up from the repo alone.

### What each strand file holds

`docs/standards/[strand].md`: purpose, files owned, ordered tasks (ticked as they finish), done standard, self-check, review focus, inputs from John, links to other strands. Section 5 is the first version of each.

---

## 3. How it's managed

### Roles

| Role | Who | Does | Doesn't |
| --- | --- | --- | --- |
| **John** | Creative director | Decides what to build and how it should feel; says "go" on each build list; answers each thread's one up-front question list; signs off ("this is good" approves only what he was shown) | Bring work up to standard; check for spills; chase threads |
| **Coordinator** | Project chat | Starts threads when John says so; routes requests; checks each handover says the review pass is done; passes reviewed work to John as it arrives; keeps `HANDOVER.md`, the status map and the strand files current; lists rules that look out of date for John to review | Build features; edit the master guides |
| **Strand thread** | One per active strand | Lists, asks once, builds on go, reviews, hands over | Edit files it doesn't own; show John unreviewed work; re-ask settled questions |
| **Reviewer** | Fresh subagent per handover | Checks the work against the guides and the strand's done standard; returns a numbered list | Fix the work; see the builder's notes |

### Cadence

| When | What | Where |
| --- | --- | --- |
| Start of each build | Thread posts its numbered list + questions; John says go (or edits the list) | Strand thread |
| End of each build | Handover to the coordinator, after the review pass | Strand thread |
| When there's something to report | Coordinator posts reviewed work, any batched questions and the demo must-haves status. **No schedule and no daily summary**: busy days bring more, quiet days less | Project chat |
| When John wants a reset | `HANDOVER.md` and status map refreshed; any rules that look out of date listed for John; next build lists prepared; long threads restarted from their strand file | Repo |
| Any time | John's bursts are welcome in any thread; the coordinator files each idea into the right strand's list | Any thread |

### Review gates

1. **Build** to the agreed list.
2. **Self-check** (real size, demo and empty data, scripts, No AI tells).
3. **Independent review pass**: a fresh subagent with only the work, the standards and the past corrections. Numbered list back, rated **Blocker / Must fix / Polish**.
4. **Fix and repeat** until the list is clear. Polish items that are left go in the handover as open items.
5. **Handover** to the coordinator in the standard form (section 2, step 14).
6. **Coordinator check**: the handover says the review was done and the open items are acceptable. Then John sees it.
7. If a piece is stuck after 3 review rounds, John gets one question with a recommendation (usually "the standard and the design disagree").

### How decisions reach John

- **Ask once, up front.** Each build's questions come together, numbered, each with a best guess, before "go". Nothing mid-build unless it truly blocks.
- **Easy to answer.** Batched so John can reply in a word ("keep / keep / delete"), led by a recommendation he can accept wholesale. Anything spatial comes with a picture (A/B/C diagram).
- **`HANDOVER.md` is the guide to decisions** (section 3 rules and agreed exceptions, section 4 decisions, plus a **Past corrections** list). It is a guide and doesn't override other rules on its own. When an old rule looks superseded, it goes on a **review list for John**; it is changed or removed only after he has reviewed it. Memory notes follow the same rule.
- **Don't re-ask** anything already decided. Don't call a rule John's unless he set it. Pasted outside reviews aren't his decisions.
- First job: the coordinator sorts the ~60 waiting decisions into needed before 5 Jan / before mid-Jan / can wait, and lists old rules that still appear in docs and memory after John changed them (for example "Young star", the wood deck, 15 core skills, skills building rocket parts) for John to review.

### Shared rules files (`docs/standards/`)

| File | Holds |
| --- | --- |
| `README.md` | What each file is; which wins: John's newest decision > settings card in `CLAUDE.md` > style guide on visual rules > build standards > these files > strand file |
| `common.md` | Common brief, file owners, git rules, privacy and embargo, visuals rule and graphics spec, Cosmos words (Star check, Igniting star, website not app; never "weak", "mastery", "dummy") |
| `review.md` | Reviewer brief, screenshot set-up, fault list format, severities |
| One file per strand | Section 5 below |
| `docs/art/graphics-spec.md` | The graphics spec (strand 2, agreed with John before the next image) |

There is **no separate decisions log**: `HANDOVER.md` is the guide to decisions. `data/questions/README.md` stays where it is; the questions file points to it.

### Files: who owns what

| Owner | Files |
| --- | --- |
| 1 Home, galaxy and rocket | `home-7.html`, `home-plain.html`, `home*.js`, `home.css`, `map.html`, `chart.html`, `rocket.html`, `moment.html`, `galaxy-layout.js`, `stars.js`, `student.js`, `demo.js`, `planner*`, root `index.html`; **shared code** `tokens.css`, `palette.js`, `app.css`, `tools.js`, `profile.js`; before Wed 6 Jan also `quote-cards.html`, `book-open.html`, `books.js`, `book-pages.js` |
| 2 Visuals | `mockups/lightkeeper/img/**`, `docs/IMAGES-TO-REPLACE.md`, `docs/art/` |
| 3 Question bank | `data/questions/**`, `tools/questions/**`, `mockups/lightkeeper/questions/**`, `topic/*.html` shells, `topic/*-learn.js`, `topic/*-stars.js` |
| 4 Exam practice | `data/exam/**`, `topic/*-exam.js`, `topic/topic-views.js`, `tools/topic/gen_*_exam.py`, the marking screen |
| 5 Story, rewards | from Wed 6 Jan: the card and book pages above, `docs/story.md`, `docs/rewards-plan.md`, `docs/welcome-and-why.md`, artefact and card data |
| 6 Core skills | new `mockups/lightkeeper/skills/`, `data/skill-*.csv`, `docs/core-skills-plan.md`, `docs/skill-ladders.md` |
| 7 Simulations | links and the results bridge; the Radioactivity Lab page until it moves to the labs project |
| 8 Engine | new `hub/` (Apps Script), the storage module, the fake-data generator, teacher view |
| Coordinator | `HANDOVER.md`, `docs/workstreams.md`, `docs/standards/**`, `docs/status-map/**`, `README.md`, `CLAUDE.md` |

---

## 4. The reviewer (independent review pass)

### Reviewer brief (`docs/standards/review.md`, given to every reviewer subagent)

> You are an independent reviewer for Cosmos. You did not build this work and you are not here to fix it. Find every fault before John sees it. "Nearly right" is not finished; "looking good isn't good enough"; nothing should feel wrong, rushed or AI-made.
>
> You get only the finished work, the standards files and the **Past corrections** in `HANDOVER.md`, never the builder's notes or opinion.
>
> Read `docs/BUILD-STANDARDS.md` (Part 0, Part 2 and the Part that fits the work), `docs/STYLE-GUIDE.md`, `docs/standards/common.md`, this file and the strand file named below, then the change: [pages, demo students, what changed].
>
> 1. Serve the repo locally. Screenshot every changed page at **1470×956, 1280×700 and 1180×700**, with each demo student that shows it (new, discovering, halfway, ready) and with empty data. Add 390 px for question pages. Pop-ups and panels must fit ~700 tall without scrolling. Note console errors.
> 2. Go line by line through the **No AI tells** list, Part 2 "What finished means", the style guide's Quick check, Part 4's interaction rules, and the strand's done standard.
> 3. Use it as a student would: every button, click outside, Esc, Enter, Undo, story on and off, route 4PH1 and 4SD0.
> 4. Questions: answer each one as a student **before seeing the key** (strong student, then typical student with the common misconceptions), then challenge the key (strand 3).
> 5. Images: lay the image over its code mock-up; check it against the graphics spec and the story it illustrates.
> 6. Return a numbered list: fault · where (page, width, student) · rule broken · severity (Blocker / Must fix / Polish) · screenshot. Or "Clear", with the screenshots. Don't soften findings; don't suggest new features.

### What the reviewer checks by kind of work

| Work | Method | Clear means |
| --- | --- | --- |
| Pages and UI | Screenshots at 3 widths × demo students × empty data; click-through; keyboard; story on/off; route switch; layout script | No AI tells; no spills, overlaps, cut-offs or sideways scroll; one main action; never colour alone; nothing jumps; click shows only that thing; no pop-up on a pop-up; no stand-in that looks real; no console errors |
| Questions | Blind answering ×2; key challenge; accept/reject challenge; guess test; spec and notation check; test script | Every key right and clear; not guessable (answer never the longest, no word repeated across options, not the most common option); parts don't answer each other; nothing tested before it's taught; hardest last or in the centre |
| Exam marking | 10 parts answered four ways (right, half right, misconception, blank), Guided on and off | Marks match the scheme; Guided never blocks; Done is one tap; no answer leaks; no embargoed series |
| Images | Overlay on mock-up; graphics spec; resolution; physical honesty | Same composition; consistent perspective; inside and outside match; one spike orientation; nothing on the rocket that wouldn't be there; fills the space and looks real |
| Quotes, excerpts | Source check; spoiler check | Real, exact, sourced; no spoilers; no AI-written story text |

### Keeping review affordable

- One review per combined build, not per edit.
- Questions: every distinct question plus 3 versions per template; the test script covers the rest.
- Re-review only the returned items plus a quick regression set.
- The reviewer subagent can run on a lighter model for screenshot and layout passes; question judgement uses the strongest model (see section 7).

---

## 5. The strands

Each strand below is written as it will appear in its `docs/standards/[strand].md` file. Task lists are the **order** of work; each build's exact numbered list is agreed with John before "go".

---

### Strand 1: Home, galaxy and rocket

**Purpose.** Everything staff see on 5 Jan: the Earth Home, the story-off Home, the galaxy and star chart, the rocket and launch, the shutters moment, demo students, and (before Wed 6 Jan) the artefacts and card set on show.

**Brief.**
> Your strand owns the demo. By Fri 1 Jan a staff member must be able to open the front page, pick a demo student, explore Home, the galaxy, the star chart and the rocket, watch a launch and the shutters opening, see an earned artefact and a card set, and reach every other area (unbuilt ones show a plain "Not available yet" card). It must feel like excellent professional software. Stand-in art is marked honestly or left out. Send image requests to Visuals with a mock-up. You own the shared code (`tokens.css`, `tools.js`, `profile.js`). Memory notes: home-observatory, home-story-off, rocket-plan, star-chart, constellations, demo-students, student-profile, quote-cards, book-opening.

**Tasks (in order).**

Already done (from the repo): Earth night Home with plinths, telescope and cabin; deck version (stand-in art); story-off Home v4; galaxy with focus view, twinkle, wave and flare, core ignition, finished-arm brightness; star chart; rocket view with 15 parts, fuel and launch sequence; demo students and Demo tab; `moment.html` (opening, shutters); profile and tools; stage names; old Homes deleted; quote card pack-opening demo; book opening animation.

1. **Demo path**: `docs/demo-path.md`, every page and moment and which student shows it. Part of the first build list for John's go.
2. **"Not available yet" card**: one plain design for every unbuilt area.
3. **Stage labels**: John picks under / line / left; remove the other two.
4. **Wording**: replace "Weakest" on student screens if John follows the guide (`guide-conflicts.md` item 6).
5. **Core brightness from core skills** on the galaxy.
6. **Earth Home** with the final upscaled plate; wider plinths.
7. **Story-off Home**: John's review of v4, then fixes.
8. **Rocket view** with final Starship art.
9. **Launch** with new stills; skippable; reduced-motion version.
10. **Shutters moment**: Pale Blue Dot with Sagan's reading over that image only, then the sharp colour galaxy, then deck Home.
11. **Deck Home** with final art.
12. **Artefact on show**: the Curie notebook earned on its plinth for the "ready" student, with a close-up that looks special (frame, finish, number).
13. **Card set and book** for the demo: one real Radioactivity card set (themes from John); book opening wired to the Radioactivity arm.
14. **Presenter controls** (light a star, jump 3 weeks, rescue a star, unlock a book, story toggle, launch).
15. **Front page**: one clear entry to try it as a student.
16. Optional: a "How this was built" page (John writes the words).

**Done standard.**
- Build standards Part 2 and No AI tells pass; style guide Quick check passes at 1470×956, 1280 and 1180 (~700 tall), all 4 demo students and empty data; no console errors.
- Every area in `HANDOVER.md` reachable in at most 2 clicks from Home; unbuilt ones show "Not available yet".
- Hover detail beside its label, never over it; click shows only that thing; no pop-up on a pop-up.
- Motion short, plays once, skippable, honours reduced motion; twinkle only on the whole galaxy (agreed exception, if John keeps it).
- Physically honest: one spike orientation, no rocket add-ons, inside and outside views match.
- Story off shows no game anywhere. Never "weak". Loads in under 3 s on a school laptop.

**Self-check.** Screenshot script over the demo path (3 widths × 4 students + empty), console log, reduced-motion pass.

**Review focus.** UI review per build; a whole demo-path review on Wed 30 Dec and again on Sun 3 Jan.

**Inputs from John.** Go on each build list; demo path OK; stage-label pick; story-off Home review; Earth and deck layout OK; card set themes; "How this was built" words if wanted.

**Links.** Visuals (all art); Question bank (star pages); Core skills (core brightness rules); Story and rewards (takes over the card and book pages on Wed 6 Jan).

---

### Strand 2: Visuals (art pipeline)

**Purpose.** Every final image, made the standing way: Claude mocks the layout in code → Gemini creates → ChatGPT upscales → Claude places it and adds labels. This strand runs the pipeline, keeps the graphics spec and prompt book, and checks every image against its mock-up and its story.

**Brief.**
> You turn image requests into finished art. **No new image is made until John has agreed the graphics spec** (`docs/art/graphics-spec.md`: style, perspective, mix of people where they appear, sizes). Each request comes with a code mock-up and a size. Write the Gemini prompt in `docs/art/prompts.md`, generate in the named Gemini chat (one chat per set), then upscale in ChatGPT. Use the built-in browser on John's computer where it reaches Gemini and ChatGPT; John clicks Save on downloads. Never draw final art in code. Rules: real images or realistic painting, never "a little bit PowerPoint"; one style per set; consistent perspective; inside and outside match; nothing on a rocket that wouldn't be there; no wood on the ship; covers are real cloth hardbacks; colours make sense; no text in images. Memory notes: rocket-plan, home-observatory, book-opening, quote-cards, star-chart.

**Tasks (in order).**

Already done: 4K galaxy plates, 18 discovery objects, old rocket set, crewed ship cutaway and parts, 8 plinth artefacts, 8 covers and spines, open-book template, Earth night plate v1, quote card photos (placeholders).

1. **Graphics spec** for the remaining Cosmos art, from what John has already decided (one page), for his OK before any new image.
2. **Prompt book** `docs/art/prompts.md`: every set, its Gemini chat, prompt history and status; fold in `IMAGES-TO-REPLACE.md`.
3. Earth night plate: wider plinths edit, then upscale.
4. Observation deck interior, then exterior, in the chat "Spacecraft Observation Deck".
5. Rocket pad cutaway and launch stills on Starship, in the same chat.
6. Shutters frames (closed, opening, open).
7. Quote card frame, card back and pack art.
8. Plinth artefacts checked against the final plates; redone where they clash.
9. After the demo: Prelude cover, destinations, core-skill and sim images.

**Done standard.** Matches its mock-up (overlay check) and the graphics spec; target size (4K for full plates); physically honest; checked against the story it illustrates; compressed web copy plus master; logged in the prompt book.

**Review focus.** Image review; John signs off each set once (taste is his call).

**Inputs from John.** Graphics spec OK; Save clicks; a step when a daily Gemini or ChatGPT limit is hit; layout OKs (through strand 1).

**Links.** Takes requests from strands 1, 5, 6 and 7. Never changes page code.

---

### Strand 3: Question bank

**Purpose.** Star check pools for all 8 topics, plus Spot the error practice and Learn cards, at a standard John would put his name to. **Questions must be excellent, not "okay".**

**Brief.**
> You write and maintain the Star check pools, Spot the error sets and Learn cards, topic by topic, to `data/questions/README.md`, build standards pattern 9 and Part 4 (student apps), and `docs/standards/questions.md`. Radioactivity is done and is your model. Every question is original (no Pearson text); misconceptions come from the exam analysis in `data/exam/`. Next topic: Electricity. **Bulk rules:** pilot 5 to 10 items first, measure the usage, then give John an estimate for the full topic before running it; save each item as soon as it's done; each run has a fixed cap and starts only when John says so; on a usage-limit error, save, note where you stopped and exit. Memory notes: star-check-questions, radioactivity-topic, revision-activities.

**Tasks (in order).**

Already done: Radioactivity, 9 stars: 375 items, 546+ versions (50+ per star), easy/medium/hard versions, typed answers with "Did you mean…?", 36 Spot the error practice items, 25 Learn cards, review page; 8,618 test checks and the layout check pass.

1. **Review pass on Radioactivity**: run the full question review on the finished pool, to prove the method and catch what John hasn't seen (he has looked at S51 and S55). Add the new option rule (no word repeated across options) to the test script and fix what fails.
2. **Shared builder**: one build script plus one content file per topic.
3. **Electricity pilot**: 5 to 10 items, measure usage, estimate the whole topic for John's go.
4. **Electricity** in full: stars, Star check pool, Spot the error set, Learn cards (Learn teaches first: teach the point, say what to look at, Ready or Look again, quick check). Review.
5. Electricity topic page, reusing Radioactivity's.
6. Remaining topics, one at a time, in the order John picks (Physics-only points marked so 4SD0 never sees them).
7. Topic review question sets (one own question per spec point).
8. Teacher list of typed answers marked wrong, one tap to accept (after the engine).

**Done standard.**
- At least 50 presentable versions per star; about 20 distinct families per star; easier, medium and harder as separate questions; hardest last or in the centre of any set.
- Not guessable: the answer is never the longest option, no word repeated across options, never the most common option, balanced features, no twins, no opposite pairs, isotopes as X, two-feature questions in columns.
- Multi-part questions never answer themselves; no answer leaks, even for a moment; Check can't be passed by button-mashing.
- Nothing tested that isn't taught in Learn; each topic's material can answer 1 to 2 real past-paper questions.
- Every listed wrong answer has its own feedback; key terms in feedback only.
- Typed answers by the agreed slip and "Did you mean…?" rules; numbers within 0.5%; units marked only when asked; stacked nuclide notation; equations never break across lines.
- Physics true, on-spec, exam-safe wording; never "mastery"; plain UK English. Both scripts pass at 1470, 1280, 1180 and 390.

**Self-check.** Both scripts; 10 random items in the review page at each width.

**Review focus (questions).** The reviewer gets the student view only, with no keys, and: (1) answers every distinct question as a strong student, then a typical one with the exam-analysis misconceptions; (2) challenges the key; (3) guess test without the physics, any success is a fault; (4) writes 5 plausible student answers per typed item, each one mis-marked is a fault and becomes a test; (5) checks each wrong-option note explains that mistake; (6) checks spec point, level and Physics-only flag.

**Inputs from John.** Go on each topic after its usage estimate; topic order; a look at one reviewed star per topic; Star check pass mark by target grade.

**Links.** Exam practice (topic reviews, shared marking engine); Home (star pages); Core skills (shared item rules); Engine (results).

---

### Strand 4: Exam practice and guided marking (from Wed 6 Jan)

**Purpose.** Real released past-paper parts, answered and then marked by the student against the mark scheme, with marking as a learning activity that never gets in the way.

**Brief.**
> You build exam practice: choose parts by star, answer, commit, then mark against the scheme with one "Guided" toggle (every marking screen, remembered per student). Radioactivity's 131 figure-free released parts are your model. **Embargoed series (Nov 2025, June 2026) never appear in the repo**; every generator asserts this. Bulk work (mapping parts to stars, key words per mark-scheme point) follows the bulk rules: pilot, measure, estimate, run on John's go, tag once then check low-confidence items plus a 10% sample for 90%+ agreement. Memory notes: exam-question-hub, radioactivity-topic, revision-activities.

**Tasks (in order).**

Already done: plan and flow; released bank in the repo with mark schemes, accepted and rejected answers, examiner comments; Radioactivity exam practice (commit, tick per point, Guided with key words and "Did you…?", examiner comment, optional Fix it); timed topic review.

1. The exam hub's open questions, cut to those needed before mid-Jan, asked once with best guesses.
2. Shared exam module lifted from Radioactivity, used by every topic page.
3. Map released parts to stars (pilot, estimate, run, second check).
4. Key words per mark-scheme point for Electricity (Claude drafts; John checks a sample of 20).
5. Electricity exam practice; then the other topics.
6. Topic review generalised.
7. Later: result-to-star rules; figure parts (page reference plus crop box, needs the figures zip); whole-paper mode; long-answer routine shared with core skills.

**Done standard.** Commit before the scheme shows; Done always one tap; Guided off = tick boxes and Done; Guided never blocks or covers the answer; marks match the scheme for right, part-right, misconception and blank answers; no embargoed series in any file; no figure part without its figure; page rules as strand 1.

**Review focus.** 10 parts answered four ways, Guided on and off.

**Inputs from John.** Answers to the question list; key-word sample check; the figures zip.

**Links.** Question bank; Core skills (long answers, command words); Engine (marks); Home ("Proved in exams" panel).

---

### Strand 5: Story, rewards and artefacts (from Wed 6 Jan)

**Purpose.** The story layer and everything collectable, and the schedule that decides when each arrives. Before Wed 6 Jan its demo tasks (one artefact, one card set, one book) are built by strand 1.

**Brief.**
> You own the content and rules of the story and rewards. Real, verified quotes only, with sources. **No AI-written story text**: if John's own words are used, John writes them. No spoilers. John supplies in-copyright passages. Rewards pay for evidence only; earned stays earned; no leaderboards. Plain names, no gimmicks: real stories and real objects. Memory notes: story, quote-cards, rewards-plan, book-excerpts, book-opening.

**Tasks (in order).**

Already done: opening quote as the first card; pack-opening demo; 8 reward books with covers, spines and opening; 8 plinth artefacts painted; rewards plan with 13 decisions; welcome and "Why" cards drafted.

1. Rewards schedule as one table: every reward, its trigger, which page shows it.
2. Welcome and "Why" cards: John's edits.
3. Remaining card sets, discoveries by sub-topic, destination visits, 100% finale.

**Done standard.** Every quote exact and sourced; no spoilers; no AI-written story text; every reward has an evidence trigger and can't be farmed; collectables look special; story off shows nothing but still tracks.

**Review focus.** Source and spoiler check, plus UI review for any page.

**Inputs from John.** His own words where used; in-copyright passages; book order; plinth list OK.

**Links.** Visuals; Home; Question bank (rescue rules that trigger rewards).

---

### Strand 6: Core skills (from mid-Jan)

**Purpose.** The four core skills (S1 Calculations, S2 Data and graphs, S3 Practical skills, S4 Exam technique) as rung ladders with Learn and Test, an adaptive diagnostic, and Mk I, II and III levels that brighten the galaxy core.

**Brief.**
> Build from `docs/core-skills-plan.md` and `docs/skill-ladders.md`. GCSE scope only. Learn teaches first (teach, say what to look at, Ready or Look again, quick check); never predict before teaching. A thorough Test lets strong students skip ahead and can't be button-mashed. Command-word hints in Learn only, never in Tests. Never "mastery". Start with S2 drawing graphs as a clickable mock-up at real size. Memory note: core-skills-builder.

**Tasks.** (1) The plan's open questions, asked once; (2) drawing graphs mock-up; (3) item bank for that ladder (question bank rules, bulk rules); (4) other S2 ladders, then S1, S4, S3; (5) diagnostic; (6) Mk levels feed the core brightness.

**Done standard.** Page standard as strand 1; question standard as strand 3; each rung visibly harder; no command-word hint in any Test.

**Inputs from John.** Answers to the question list; a look at the graphs mock-up. His KS3 graph lessons are approach only.

---

### Strand 7: Simulations (from mid-Jan)

**Purpose.** John's Physics Labs reachable from Cosmos: linked from star pages, results feeding star evidence and plinth gems.

**Brief.**
> Physics sims stay in John's labs project; Cosmos **links** to them rather than copying them in (build standards Part 4). You build the deep links, the "back to star" route and the results bridge (`postMessage` with an origin check). Changes to a lab itself (such as realigning the Radioactivity Lab to the 9 stars) are proposed to the labs project in a `HANDOFF.md`, never made here.

**Tasks.** (1) Move the Radioactivity Lab page to the labs project and link to it from Cosmos (see below); (2) deep links to the hosted labs; (3) results bridge to star evidence and plinth gems; (4) a `HANDOFF.md` for the labs project with the realignment request.

**The Radioactivity Lab page.** It is currently a page in this repo (`mockups/lightkeeper/sims/radioactivity-lab.html`), opened as another GitHub page. That works. The build standards say sims live in the labs project and other projects link to them. John (17 Dec): moving it is probably fine. So after the demo it moves to the labs project's own pages and Cosmos links there; nothing changes for students. Nothing is deleted from this repo until the linked copy works and John has OKed it.

**Done standard.** Every star links to the right section; results arrive origin-checked; John's lab design untouched.

**Inputs from John.** Where the labs project hosts its sims; the other labs' status.

---

### Strand 8: Engine and teacher view (from Wed 6 Jan)

**Purpose.** Turn the mock-ups into a working student website on the school's Google Workspace: sign-in, saving, a minimal teacher view, and a pilot with one class.

**Brief.**
> Connect Cosmos to the Apps Script web app and the central Google Sheet. **No real student data ever goes into Claude, any repo or any file.** Build storage before features: one storage module that every page uses (the mock-ups' `localStorage` moves behind it), saved progress survives every update, and every build runs a data round-trip test and a full-size fake-data test (a realistic class) from a fake-data generator kept in the repo. LockService on every write; caching for reads.

**Tasks.** (1) Apps Script code into the repo (`hub/`); (2) one storage module + round-trip test + fake-data generator; (3) star layer in the Sheet; (4) save ratings, Star checks and exam marks, tested with 30 saves at once; (5) caching, timed before and after; (6) teacher view minimum (percentages, real bars, hide results from only a few questions, misconceptions in full sentences, never "weak"); (7) pilot checklist.

**Done standard.** 30 simultaneous saves lose nothing; progress survives an update; pages load in under 3 s; no student data outside school Workspace.

**Inputs from John.** Sheet access on his school account; pilot class and dates; mark sheet headings; whether "extra time" should be teacher-only (build standards Part 7 treats it as SEN data; Cosmos currently lets students tick it).

---

## 6. Sequence

### To the demo (Tue 5 Jan): 3 threads

| Week | Strand 1 Home, galaxy, rocket | Strand 2 Visuals | Strand 3 Questions | Coordinator |
| --- | --- | --- | --- | --- |
| **Thu 17 – Sun 20 Dec** | Build list + questions → go; demo path; "Not available yet" card; stage labels; wording | Graphics spec for John's OK; prompt book; Earth plate upscale | Review pass on Radioactivity; shared builder | `docs/standards/`; list out-of-date rules for John's review; sort waiting decisions |
| **Mon 21 – Sun 27 Dec** | Core brightness; Earth Home final; rocket view; launch | Deck interior + exterior; rocket cutaway + launch stills | Electricity pilot + estimate → go; Electricity pool (part) | Reviewed work to John as it's ready |
| **Mon 28 Dec – Fri 1 Jan** | Shutters moment; deck Home; artefact + card set + book; presenter controls; front page | Shutters frames; card art; artefact checks | Electricity done + reviewed | **Whole demo-path review Wed 30 Dec** |
| **Sat 2 – Mon 4 Jan** | **Freeze**: fixes only | Last swaps | Freeze | **Second demo-path review Sun 3 Jan**; rehearsal script for John |

The weeks are a guide, not a timetable: John works in bursts and holiday days aren't fixed, so threads work when he can. **If time runs short** (protects the must-haves): first drop the presenter controls beyond launch and story toggle, then the book, then the deck Home (show the shutters moment only).

### To the bare-bones student version (~Fri 15 Jan)

Threads: strand 8 (engine), strand 4 (exam practice), strand 3 continues; strand 1 pauses or drops to fixes; strand 5 starts when strand 1 pauses. Work: storage module, star layer, saving ratings and Star checks, LockService, caching, teacher view minimum; one or two more topics' questions; figure-free exam practice for the finished topics; pilot checklist.

### To the complete site (~Fri 12 Feb)

All 8 topics' pools and exam practice; core skills S2 and S1 ladders and the diagnostic; sims linked from the labs project; rewards live (books, cards, discoveries); planner; figures for exam parts; accessibility pass; pilot run and fixes. Still at most 3 or 4 threads at once.

---

## 7. Usage plan (a requirement, not a nice-to-have)

John is on Claude Max with a weekly limit, and **Fable is the tight part**. Rough guide, not measured figures.

| Cost driver | Why it costs | What we do |
| --- | --- | --- |
| Number of live threads | Each active thread spends the weekly allowance | **3 threads before the demo**, 3 to 4 after; idle strands stop rather than wait |
| Long threads | Every turn re-reads the conversation | Strand files let a fresh thread pick up from the repo; restart long threads on Sundays |
| Redoing work | A rebuild costs as much as the build | List first, ask once, build on go; one combined build per review |
| Screenshots | Images are token-heavy | Only changed pages; 3 widths and the students that matter |
| Review pass | Roughly a third to a half again on top of the build (estimate) | One review per combined build; re-review only returned items |
| Bulk question and tagging runs | Thousands of items | Pilot 5 to 10 items, measure, estimate, then run only on John's go with a fixed cap; save each item as it's done |
| Browser image work | Screenshots of Gemini and ChatGPT, retries | Graphics spec first; prompts written in the prompt book first; one chat per set |

**Model choice.** Threads build on the standard model. **Fable only for judgement**: question review and the hardest question writing, if John agrees. Routine write-out (templated question versions, mapping parts to stars, screenshot passes) on a cheaper model.

**Big items flagged up front.** The full question bank (7 more topics, about 50+ versions per star) and the exam-part mapping are the largest uses of the weekly limit. Each topic gets its own usage estimate from its pilot before John says go.

---

## 8. John's answers (17 Dec) and what's still open

| Question | John's answer |
| --- | --- |
| Threads before the demo | Not objected to: 3 threads (Home/galaxy/rocket, Visuals, Question bank). John isn't worried about the date: "we'll be at a point where we're able to share it regardless". |
| Builds a day | **No limit.** |
| Daily summary | **Unscheduled, and not one-a-day**: report when there's something to report. |
| Decisions file | **`HANDOVER.md` is a guide; it doesn't automatically replace any rules.** Rules that might be edited go to John for review first. |
| Radioactivity Lab page | Moving it to the labs project is probably fine; it works now as another GitHub page. |
| Old threads | Close them when they're no longer needed. |
| Holiday cover | Not fixed: work when John can. |

**Still open:** John's review of the list of rules that look out of date (sent in the thread on 17 Dec), and his go to start strands 1 to 3. Then the coordinator writes `docs/standards/` and starts them. Each thread's first reply is its build list and questions, for John's go.
