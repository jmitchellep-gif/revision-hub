# Cosmos: running the build as parallel workstreams

**Approved by John, Thu 17 Dec 2026.** Version 6, Thu 17 Dec 2026. Follows the **12 core rules** in `docs/BUILD-STANDARDS.md` v1.9 and `docs/STYLE-GUIDE.md` v4.8 and John's answers of 17 Dec. **Defaults from the guides are not applied** unless John asks for them; they're listed in section 9 as options. Strands 1 to 5 start now; if usage limits bite, drop to 3 (John, 17 Dec).

Read with: `HANDOVER.md` (what Cosmos is and every decision so far; a guide, not a rulebook), `CLAUDE.md` (settings card and Cosmos's own rules), `docs/BUILD-STANDARDS.md` and `docs/STYLE-GUIDE.md` (John's masters, never edited here), `docs/guide-conflicts.md` (where Cosmos differs from the guides, awaiting John), the status map (`docs/status-map/`).

**Which rule wins** (from the guides): what John asks now → Cosmos's own decisions (`CLAUDE.md`, `HANDOVER.md`, `docs/decisions.md`, the settings card) → the 12 core rules → the guides' defaults. A default never changes how Cosmos already works; any difference is listed for John.

---

## 1. The short version

- **8 workstreams ("strands")**, each run by its own thread, each with a written brief, an ordered task list, a "done" standard and a review step.
- **5 start now, 3 wait for the demo.** Before Tue 5 Jan, only the strands that feed the demo run (exam practice lightly). Core skills, simulations and the engine start on Wed 6 Jan.
- **Every build gets a real-size check by its builder** (core rule 10): the changed pages at the settings-card sizes (1470×956, 1280 and 1180 wide, ~700 tall), demo and empty data, and the **No AI tells** list. **The full check** (all sizes plus a fresh reviewer **subagent** that never sees the builder's notes) is suggested **about once a day after a busy day, otherwise just now and then**, and always before staff or students get a version. It runs only when Claude asks John "Time for a full check?" and he says yes. A separate full review thread runs now and then, with no fixed dates (John, 17 Dec).
- **Visuals rule (standing):** Claude writes code and mocks up layouts only. Gemini creates every image and ChatGPT upscales it. The reviewer checks the image matches the mock-up.
- **No limit on builds a day, and no scheduled or daily summary** (John, 17 Dec). Work reaches John as soon as its builder has checked it; updates come when there's something worth reporting.
- **Decisions reach John as cards with a recommendation**; the thread keeps working on the recommended option meanwhile, unless the step can't be undone.
- **`HANDOVER.md` is a guide** (John, 17 Dec). It never replaces a rule on its own. Rules that look out of date are listed for John; nothing is changed or removed until he has reviewed them.
- **Rules live in the repo** (`docs/standards/`) so any thread, or any other AI John hands the repo to, follows the same rules.

### The strands at a glance

| # | Strand | Starts | Demo-critical? | Takes over from these threads |
| --- | --- | --- | --- | --- |
| 1 | Home, galaxy and rocket | Now | **Yes** (3 of 5 must-haves) | Design the Home page; Plan the rocket build; Design the story-off dashboard; Set up demo students |
| 2 | Visuals (art pipeline) | Now | **Yes** (all final art) | Gemini work inside the Home and rocket threads |
| 3 | Question bank | Now | Partly (Radioactivity end to end) | Write the Radioactivity Star check questions; Finish Radioactivity star by star |
| 4 | Exam practice and guided marking | Now (light) | Partly | Plan the exam question hub |
| 5 | Story, rewards and artefacts | Now | **Yes** ("some artefacts on show") | Write the story; Plan the rewards schedule; Find great excerpts |
| 6 | Core skills | Wed 6 Jan | No (one galaxy effect is in strand 1) | Build the core skills builder |
| 7 | Simulations (links to the labs project) | Wed 6 Jan | No | none yet |
| 8 | Engine and teacher view | Wed 6 Jan | No | Build first full version; Add version control |

Old threads are closed once their strand thread has taken over their open items (John, 17 Dec). Nothing is lost: memory notes and the repo carry over.

---

## 2. How each strand works (same for all 8)

Every strand thread starts with the **common brief** below plus its own strand brief (section 5). Both are kept in the repo so the brief never drifts.

### Common brief (pasted at the top of every strand thread)

> You run the **[strand name]** strand of Cosmos, the IGCSE Physics revision website in `jmitchellep-gif/revision-hub`. John is the creative director; you bring everything up to standard before he sees it.
>
> 1. Before any work, read `HANDOVER.md`, `CLAUDE.md` (settings card first), `docs/BUILD-STANDARDS.md`, `docs/STYLE-GUIDE.md`, `docs/guide-conflicts.md`, `docs/standards/common.md`, `docs/standards/review.md` and your strand file `docs/standards/[strand].md`, plus the memory notes it lists. Where they disagree: what John asks now, then Cosmos's own decisions, then the 12 core rules, then the guides' defaults. A default never changes how Cosmos already works. Ask the coordinator if unsure.
> 2. Work through the task list in your strand file **in order**. Put the list on your checklist. John may drop ideas in at any time: add them to the list, and flag any that would push a demo task past its date.
> 3. **Do exactly what was asked.** Extras go in a **Suggestions** list, not the build. Never delete, remove or share anything without John's OK for that exact thing.
> 4. **Change only the files your strand owns** (ownership table in `docs/standards/common.md`). For a change to someone else's file, message the coordinator.
> 5. `git pull --rebase` before every push. Push to `main` after every change, with a plain-words commit message.
> 6. **Visuals:** you write code and mock layouts at real size. You never draw final art in code. Anything needing an image goes to the Visuals strand as an image request (mock-up link + size + what it must show).
> 7. **Every build:** run your strand file's self-check at real size, with demo **and** empty data, plus the **No AI tells** list. Never report "done" from the code alone.
> 8. After a busy day (about once a day at most), or before staff or students get a version, ask John "Time for a full check?" in your handover; on quiet days, only now and then. If he says yes, start a fresh reviewer subagent with `docs/standards/review.md`, giving it only the work, the standards and John's past corrections, never your notes; fix everything it returns (or say why an item is wrong) until its list is clear.
> 9. Handover to the coordinator: where the files are; What to test (3 to 6 clicks); what you guessed; Suggestions (separate); builds since the last full check, and if one ran, that it's done and anything left open.
> 10. A choice only John can make: post one decision card with your recommendation, and carry on with the recommended option unless the step can't be undone.
> 11. End every working session by updating your strand file's task list (done / next) and the memory note for your area, so a fresh thread can pick up from the repo alone.

### What each strand file holds

`docs/standards/[strand].md`: purpose, files owned, ordered tasks (ticked as they finish), done standard, self-check, review method, inputs from John, links to other strands. Section 5 below is the first version of each.

---

## 3. How it's managed

### Roles

| Role | Who | Does | Doesn't |
| --- | --- | --- | --- |
| **John** | Creative director | Makes the calls only he can make (taste, teaching, anything changing an agreed decision, anything public); creative bursts in any strand; says yes or no when a full check is offered; signs off what he's shown | Chase threads, check for spills, bring work up to standard |
| **Coordinator** | Project chat | Starts threads when John says so; routes requests between strands; runs review gates; keeps `docs/decisions.md`, the status map and `HANDOVER.md` current; lists rules that look out of date for John to review | Build features; edit the master guides; change a rule without John's review |
| **Strand thread** | One per strand | Builds its task list to its done standard | Edit files it doesn't own; show John work it hasn't checked at real size |
| **Reviewer** | Fresh subagent per full check (when John says yes); a full review thread now and then | Checks the work since the last full check against the standards; returns a numbered fault list or "Clear" | Fix the work; see the builder's notes; review its own work |

### Cadence

| When | What | Where |
| --- | --- | --- |
| When there's something to report | Coordinator posts what's been built and checked (with links and What to test), what's blocked, any decision cards, and the demo must-haves status. **No schedule and no daily summary**: busy days bring more, quiet days less | Project chat |
| End of each thread session | Strand file task list and memory note updated | Repo + memory |
| When John wants a reset, or a thread gets long | Status map and `HANDOVER.md` refreshed; out-of-date rules listed for John; long threads restarted from their strand file | Repo |
| Any time | John's bursts are welcome in any thread; the coordinator files each idea into the right strand | Any thread |

### Review gates

```
Every build:   Build  →  Real-size self-check + No AI tells  →  Handover  →  John sees it

About once a day after a busy day (otherwise now and then), and before staff or students get a version:
               "Time for a full check?"  ─ John: yes →  Fresh subagent  →  Clear?  ─ yes →  Handover
                                                            ↑                │
                                                            └── Fix list ← no┘   (max 3 rounds, then John decides)
```

1. **Every build: self-check.** The builder looks at every changed page at real size (the settings-card widths, demo and empty data), runs its strand's scripts and the No AI tells list, and fixes what it finds. Never "done" from the code alone.
2. **Handover.** What it is, link, What to test (3 to 6 clicks), guesses, Suggestions, any decision, and how many builds since the last full check. The coordinator passes it to John.
3. **Offer the full check.** About once a day after a busy day, otherwise just now and then, and always before staff or students get a version (the demo on Tue 5 Jan, the pilot class), the handover asks John "Time for a full check?". It runs only if he says yes.
4. **Full check.** The strand thread starts a fresh reviewer **subagent** with the reviewer brief (section 4). Now and then, with no fixed dates, the coordinator runs a full review thread across strands instead. It gets only the work, the standards and John's past corrections, never the builder's reasoning. It covers everything built since the last full check.
5. **Verdict.** "Clear", or faults rated **Blocker / Must fix / Polish**. Clear = no Blockers or Must-fixes left. Polish items go on the strand's list and in the handover as open items.
6. **Round limit.** If it fails 3 rounds, John gets one decision (usually "the standard and the design disagree").

### How decisions reach John

- Only questions **only John can answer** reach him. Everything else the strand decides, writes down as a guess in the handover, and moves on.
- Each is **one decision card** with a recommendation. The strand keeps working on the recommended option while it waits (unless it can't be undone). Cards are grouped by strand and sent when they're ready, not on a timetable.
- All open and settled decisions are listed in **`docs/decisions.md`** (one table: date, strand, question, recommendation, John's answer). The coordinator keeps it; it replaces hunting through the design doc's "Decisions to make" tab and the status map counts.
- **`HANDOVER.md` is a guide** (John, 17 Dec). It summarises the rules and decisions but doesn't replace any rule by itself. When an old rule looks superseded (in a doc, a memory note or the code), it goes on a **review list for John**; it is changed or removed only after he has reviewed it.
- About 60 decisions are waiting (status map). First job: the coordinator sorts them into "needed before 5 Jan", "needed before mid-Jan" and "can wait"; only the first group goes to John now.

### Shared rules files (`docs/standards/`)

| File | Holds |
| --- | --- |
| `README.md` | What each file is; which wins (what John asks now → Cosmos's own decisions → core rules → defaults) |
| `common.md` | The common brief, file ownership table, git rules, privacy and embargo rules, visuals rule, UI rules John has repeated (no instruction text; hover detail beside the label, never over it), words list (Star check, Igniting star, website not app) |
| `review.md` | The reviewer brief, screenshot set-up, fault list format, severity rules |
| `questions.md`, `exam-practice.md`, `home-galaxy-rocket.md`, `visuals.md`, `story-rewards.md`, `core-skills.md`, `sims.md`, `engine.md` | One per strand: section 5 below |
| `docs/decisions.md` | The decisions log (coordinator) |

`data/questions/README.md` stays where it is; `questions.md` points to it rather than copying it.

### Files: who owns what

Parallel threads pushing to one `main` only works if each file has one owner.

| Owner | Files |
| --- | --- |
| 1 Home, galaxy and rocket | `home-7.html`, `home-plain.html`, `home*.js`, `home.css`, `map.html`, `chart.html`, `rocket.html`, `moment.html`, `galaxy-layout.js`, `stars.js`, `student.js`, `demo.js`, `planner*`, root `index.html`; **shared code** `tokens.css`, `palette.js`, `app.css`, `tools.js`, `profile.js` |
| 2 Visuals | `mockups/lightkeeper/img/**`, `docs/IMAGES-TO-REPLACE.md`, `docs/art/` (prompt book) |
| 3 Question bank | `data/questions/**`, `tools/questions/**`, `mockups/lightkeeper/questions/**`, `topic/*.html` shells, `topic/*-learn.js`, `topic/*-stars.js` |
| 4 Exam practice | `data/exam/**`, `topic/*-exam.js`, `topic/topic-views.js`, `tools/topic/gen_*_exam.py`, the marking screen |
| 5 Story, rewards | `quote-cards.html`, `book-open.html`, `books.js`, `book-pages.js`, `docs/story.md`, `docs/rewards-plan.md`, `docs/welcome-and-why.md`, artefact and card data |
| 6 Core skills | new `mockups/lightkeeper/skills/`, `data/skill-*.csv`, `docs/core-skills-plan.md`, `docs/skill-ladders.md` |
| 7 Simulations | links and the results bridge; the Radioactivity Lab page until it moves to the labs project |
| 8 Engine | new `hub/` (Apps Script), teacher view pages |
| Coordinator | `HANDOVER.md`, `docs/workstreams.md`, `docs/standards/**`, `docs/decisions.md`, `docs/status-map/**`, `README.md`, `CLAUDE.md` |

A change to a shared file (for example a new colour token) is requested from its owner through the coordinator, so one change is applied everywhere at once.

---

## 4. The reviewer (full check)

### Reviewer brief (`docs/standards/review.md`, given to every full-check reviewer, subagent or thread)

> You are an independent reviewer for Cosmos. You did not build this work and you are not here to fix it. Find every fault before staff or students see it. "Nearly right" is not finished; "looking good isn't good enough"; nothing should feel wrong, rushed or AI-made.
>
> You get only the finished work, the standards files and John's past corrections (in `HANDOVER.md` and the project notes), never the builder's notes or opinion.
>
> Read `docs/BUILD-STANDARDS.md` (the core rules, No AI tells, Part 2 "What finished means"), `docs/STYLE-GUIDE.md`, `docs/standards/common.md`, this file and the strand file named below, then the change: [commit range, pages, demo student, what changed].
>
> 1. Serve the repo locally. Screenshot every changed page at **1470×956, 1280 and 1180 wide (~700 tall)**, with each demo student that shows it (new, discovering, halfway, ready) and with empty data. Add 390 px for question pages. Note any console errors.
> 2. Go line by line through the **No AI tells** list, Part 2 "What finished means", the style guide's Quick check, and the strand's done standard.
> 3. Use it as a student would: every button, click outside, Esc, Enter, Undo, story on and off, route 4PH1 and 4SD0.
> 4. Questions: answer each one as a student **before seeing the key** (strong student, then typical student with the common misconceptions), then challenge the key (strand 3).
> 5. Images: lay the image over its code mock-up; check composition, size and physical honesty.
> 6. Return a numbered list: fault · where (page, width, student) · rule broken · severity (Blocker / Must fix / Polish) · screenshot. Or "Clear", with the screenshots. Don't soften findings; don't suggest new features.

### What the reviewer checks by kind of work

| Work | Method | Clear means |
| --- | --- | --- |
| Pages and UI | Screenshots at 3 widths × demo students × empty data; click-through; keyboard; story on/off; route switch; `check-layout.js` where it applies | No AI tells; no spills, overlaps, cut-offs or sideways scroll; one main action; colour never alone and every colour meaning keyed; buttons stay put; no stand-in that looks real; no console errors |
| Questions | Blind answering ×2 personas; key challenge; accept/reject challenge; pattern-guess test; spec and notation check; test script | Every key right and unambiguous; not guessable from patterns; parts don't answer each other; all plausible right answers accepted; every wrong option has specific feedback |
| Exam marking | 10 parts answered four ways (right, half right, misconception, blank); Guided on and off | Marks match the scheme; Guided never blocks; Done is one tap; no answer leaks; no embargoed series anywhere |
| Images | Overlay on mock-up; style matches the set; resolution; physical honesty | Same composition as the mock-up; one spike orientation; no add-ons; no text in the image; right size and resolution |
| Story text, quotes, excerpts | Source check of every quote; spoiler check | Real and exact; sourced; no spoilers; no AI-written story text |

### Cost control for reviews

- A full check covers **everything built since the last one**, not each commit, and runs only when John says yes.
- Questions: review **every distinct question** and **3 versions of each template**; the test script covers the rest.
- Re-reviews check **only the returned items** plus a quick regression screenshot set.

---

## 5. The strands

Each strand below is written as it will appear in its `docs/standards/[strand].md` file.

---

### Strand 1: Home, galaxy and rocket

**Purpose.** Everything a staff member sees on 5 Jan: the Earth Home, the story-off Home, the galaxy and star chart, the rocket and its launch, the shutters moment, demo students and presenter moments. Three of the five demo must-haves live here.

**Brief.**
> Your strand owns the demo. By Fri 1 Jan a staff member must be able to open the front page, pick a demo student, explore Home, the galaxy, the star chart and the rocket, watch a launch and the shutters opening, and reach every other area (unbuilt ones show a clean "Under construction" card). Quality bar: excellent professional software that staff would want to show someone else. Stand-in art is marked honestly or left out until Visuals delivers; send image requests to Visuals with a mock-up for each. You own the shared code (`tokens.css`, `tools.js`, `profile.js`): other strands ask you for changes. Memory notes: home-observatory, home-story-off, rocket-plan, star-chart, constellations, demo-students, student-profile.

**Tasks (in order).**

Already done (from the repo): Earth night Home with plinths, telescope and cabin (`home-7.html`); deck version with stand-in art; story-off Home v4 (`home-plain.html`); galaxy with focus view, twinkle, wave and flare, core ignition, finished-arm brightness (`map.html`); star chart (`chart.html`); rocket view with 15 parts, fuel gauge and launch sequence (`rocket.html`); demo students and Demo tab (`student.js`); `moment.html` (opening, shutters); profile and tools drawer; stage names; old Home versions deleted.

1. **Demo path** (`docs/demo-path.md`): the exact route a staff member takes, every page and moment, which demo student shows what. Agree it with John (one card).
2. **"Under construction" card**: one design, used on every unbuilt area, reachable from Home. No instruction text.
3. **Stage labels**: John picks under / line / left on the focus list; apply it and remove the other two (with his OK).
4. **Core brightness from core skills** on `map.html` (Mk I/II/III per skill brightens the core; demo students show different levels).
5. **Earth Home final**: the final upscaled Earth plate from Visuals; wider plinths.
6. **Story-off Home**: John's review of v4, then fixes.
7. **Rocket view** with final Starship art; tower plaques; fuel rule as decided.
8. **Launch** with new stills; skippable; reduced-motion version.
9. **Shutters moment**: Pale Blue Dot with Sagan's reading over that image only, then the sharp colour galaxy, then deck Home (`?launched=1`).
10. **Deck Home** with final deck art.
11. **Presenter controls** (light a star, jump 3 weeks, rescue a star, unlock a book, story toggle, launch).
12. **Front page**: one clear "Try it as a student" entry; mock-up links grouped.
13. Optional: a **"How this was built"** page for the CPD angle (John writes the words; we lay it out).
14. After the demo: revision planner (9 decisions), getting started flow, folding the old dashboard v2 pages in.

If John decides to change "Weakest" (`docs/guide-conflicts.md` B4), the wording change is added here.

**Done standard.**
- Core rules met: No AI tells and Part 2 pass; style guide Quick check passes at 1470×956, 1280 and 1180 (~700 tall) for all 4 demo students and empty data; no console errors.
- Every area named in `HANDOVER.md` reachable in at most 2 clicks from Home; unbuilt ones show the "Under construction" card.
- No instruction text on screen; hover detail sits beside its label, never over it.
- Every motion short, plays once, can be skipped, honours reduced motion; the galaxy twinkles only on the whole view (`guide-conflicts.md` B1: kept).
- Physical honesty: one spike orientation; no outside add-ons on the rocket; grainy view only before launch; deck window matches the exterior.
- Story off shows no game anywhere. Loads in under 3 s on a school laptop.

**Self-check.** Screenshot script over the demo path at 3 widths × 4 students + empty; console error log; reduced-motion pass.

**Review.** Real-size self-check every build; full check when John says yes; before the demo, offer John a **whole demo-path full check** (no fixed date; it depends how much has been built).

**Inputs from John.** Demo path OK; stage-label pick; story-off Home v4 review; Earth and deck layout OK before final art; "How this was built" words if wanted.

**Links.** Visuals (all final art); Story and rewards (artefacts, cards, books shown on Home and plinths); Question bank and Exam practice (Radioactivity star pages linked from Home and map); Core skills (core brightness rules).

---

### Strand 2: Visuals (art pipeline)

**Purpose.** Every final image, made by the standing rule: **Claude mocks the layout in code → Gemini creates → ChatGPT upscales**. This strand runs the pipeline, keeps the prompt book, and makes sure each image matches its mock-up and its set.

**Brief.**
> You turn image requests into finished art. For each request you get a code mock-up and a size. Write the Gemini prompt into `docs/art/prompts.md`, generate in the named Gemini chat (one chat per set, so the set stays consistent), then upscale in ChatGPT. Use the built-in browser on John's computer where it can reach Gemini and ChatGPT; John clicks Save on downloads. You never draw final art in code. Check each image against its mock-up before handing it back. Rules (John's, from the project notes): real images and realistic painting over clip art; one style per set; special things look special; physical honesty (one spike orientation, no rocket add-ons, no wood on the ship); covers are real hardcover cloth bindings, no dust jackets; no text inside images. Memory notes: rocket-plan, home-observatory, book-opening, quote-cards, star-chart.

**Tasks (in order).**

Already done: 4K galaxy plates, 18 discovery objects, old rocket set, crewed ship cutaway and parts, 8 plinth artefacts, 8 covers and spines, open-book template, Earth night plate v1, quote card photos (placeholders).

1. **Prompt book** `docs/art/prompts.md`: every set, its Gemini chat, prompt history and status; fold in `docs/IMAGES-TO-REPLACE.md`.
2. **Earth night plate**: wider plinths edit, then ChatGPT upscale.
3. **Observation deck interior** (chat "Spacecraft Observation Deck"): real spaceship look, tall window, riveted frame, shutters. Then the **exterior** in the same chat.
4. **Rocket pad cutaway and launch stills** redone on Starship in the same chat, so window and room match.
5. **Shutters frames** (closed, opening, open).
6. **Quote card frame, card back and pack art**, then upscale.
7. **Plinth artefacts** checked against the final Earth and deck plates (lighting and scale), redone where they clash.
8. After the demo: Prelude to Foundation cover, discovery placements, destination images, core-skill images, simulation thumbnails.

**Done standard.** Matches its mock-up (overlay check) at target size (4K for full plates); one style across the set, colour rich; physically honest; no text, logos or watermarks; compressed web copy plus a full-size master; listed in the prompt book.

**Self-check.** Overlay the image on the mock-up screenshot; view it in the page at 3 widths.

**Review.** Image review (section 4). John signs off each set once (taste is his call).

**Inputs from John.** Save clicks on downloads; a step when a daily Gemini or ChatGPT limit is hit; taste sign-off per set; layout OKs (through strand 1).

**Links.** Takes requests from strands 1, 5, 6 and 7. Never changes page code.

---

### Strand 3: Question bank

**Purpose.** Star check pools for all 8 topics, plus Spot the error practice and Learn cards, at a standard John would put his name to. **The questions must be truly excellent.**

**Brief.**
> You write and maintain the Star check pools, Spot the error sets and Learn cards, topic by topic, to the rules in `data/questions/README.md` and `docs/standards/questions.md`. Radioactivity is done and is your model. Every question is original (no Pearson text); misconceptions come from the exam analysis in `data/exam/`. Next topic: **Electricity** (the pilot topic). Each pool is generated by a build script in `tools/questions/` and must pass `test-questions.js` and `check-layout.js`. A pool goes to students only after a full check (offered to John) in which a fresh reviewer has answered every question as a student and passed it. Memory notes: star-check-questions, radioactivity-topic, revision-activities.

**Tasks (in order).**

Already done: Radioactivity, 9 stars: 375 items, 546+ versions (50+ per star), easy/medium/hard versions, typed answers with "Did you mean…?", 36 Spot the error practice items, 25 Learn cards, review page; 8,618 test checks and the layout check pass.

1. **Full check on Radioactivity** (offered to John, since staff will see it): the full question review on the finished pool, to prove the method and catch anything John hasn't seen (he has looked at S51 and S55). Fix what comes back.
2. **Shared builder**: `build_topic.py` plus one content file per topic, so new topics don't copy code.
3. **Electricity** (pilot topic): stars, Star check pool (50+ versions per star), Spot the error set, Learn cards. Review.
4. **Topic page** for Electricity (`topic/electricity.html`), reusing Radioactivity's.
5. **Forces**, then **Waves**, **Energy**, **Matter**, **Magnetism**, **Astrophysics** (order to agree with John; Physics-only points marked so 4SD0 never sees them).
6. **Topic review question sets** per topic (one own question per spec point).
7. Teacher list of typed answers marked wrong, one tap to accept (after the engine).

**Done standard** (John's rules, 16 Dec).
- At least **50 presentable versions per star**; about 20 distinct families per star so retries stay fresh; easier / medium / harder as separate questions.
- **Not guessable from patterns:** balanced features, no twins, same shape and length, isotopes as X, no opposite pairs, count hidden where it fits, two-feature questions in columns.
- **Multi-part questions never answer themselves**; part 2 only after part 1 is locked.
- **Spot the error** asks "In which line was the error made?", working laid out as students should write it (aligned on the = sign), carried lines marked.
- Every listed wrong answer carries **specific feedback**; key terms in feedback only.
- Typed answers: slips allowed by the agreed rule; "Did you mean…?" never for a confusable physics word.
- Numbers within 0.5%; units marked only when asked; stacked nuclide notation; equations never break across lines.
- Physics true, on-spec, exam-safe wording, plain UK English. Both scripts pass at 1470, 1280, 1180 and 390.

**Self-check.** Both scripts; 10 random items in the review page at each width.

**Review (questions).** The reviewer gets the **student view only** (no keys) and: (1) answers every distinct question as a strong student, then a typical one with the exam-analysis misconceptions; (2) challenges the key; (3) guess test without the physics, any success is a fault; (4) writes 5 plausible student answers per typed item, each one mis-marked is a fault and becomes a test; (5) checks each wrong-option note explains that mistake; (6) checks spec point, level and Physics-only flag.

**Inputs from John.** Topic order after Electricity; a look at one reviewed star per topic; decision 3 (Star check pass mark by target grade).

**Links.** Exam practice (topic reviews, `mark.js`); Home (star pages and evidence); Core skills (shared skill tags); Engine (results to the Sheet).

---

### Strand 4: Exam practice and guided marking (light until the demo)

**Purpose.** Real released past-paper parts, answered and then marked by the student against the mark scheme, with marking as a learning activity that never gets in the way.

**Brief.**
> You build exam practice: choose parts by star, answer, commit, then mark against the scheme with one "Guided" toggle (every marking screen, remembered per student). Radioactivity's 131 figure-free released parts are your model (`topic/radioactivity-exam.js`, `topic-views.js`). Extend to every topic from the released bank in `data/exam/`. **Embargoed series (Nov 2025, June 2026) never appear anywhere in the repo**; every generator asserts this. Memory notes: exam-question-hub, radioactivity-topic, revision-activities.

**Tasks (in order).**

Already done: plan and flow; released bank in the repo with mark schemes, accepted and rejected answers, examiner comments; Radioactivity exam practice (commit, tick per point, Guided with key words and "Did you…?", examiner comment, optional Fix it); timed topic review.

1. **Decisions clear-out**: the exam hub's open decisions, cut to those needed before mid-Jan (one batch of cards).
2. **Shared exam module** lifted from Radioactivity, used by every topic page.
3. **Map released parts to stars** for all topics (script + spot checks); report parts per star.
4. **Key words per mark-scheme point** for Electricity (Claude drafts; John checks a sample of 20).
5. **Electricity exam practice** on its topic page.
6. **Topic review** generalised.
7. After the demo: whole figure-free bank by topic; result-to-star rules; figure parts (needs the figures zip); whole-paper mode; long-answer routine shared with core skills S4.

**Done standard.** Commit before the scheme shows; Done always one tap; Guided off = tick boxes and Done; Guided never blocks or covers the answer; marks match the scheme for right, part-right, misconception and blank answers; calculations: right final value = full marks, wrong = self-mark the method; no embargoed series in any file; no figure part without its figure; page rules as strand 1.

**Self-check.** Embargo assertion; part-count report per star; marking screenshots at 3 widths.

**Review.** 10 parts answered four ways, Guided on and off.

**Inputs from John.** The decisions batch; key-word sample check; the figures zip when he can.

**Links.** Question bank (topic reviews, `mark.js`); Core skills (long answers, command words); Engine (marks); Home ("Proved in exams" panel).

---

### Strand 5: Story, rewards and artefacts

**Purpose.** The story layer and everything collectable: opening, quote cards, reward books, plinth artefacts, discoveries, welcome and "Why it's built this way" cards, and the rewards schedule that decides when each arrives.

**Brief.**
> You own the content and rules of the story and rewards: what is earned, when, and what it says. **Real, verified quotes only, with sources. No AI-written story text: if John's own words are used, John writes them.** No spoilers; whole scenes beat one-liners. In-copyright passages: John supplies them. Rewards pay for evidence only; earned stays earned; no leaderboards. Visual work goes to Visuals with a mock-up. For the demo: some artefacts and one card set on show. Memory notes: story, quote-cards, rewards-plan, lightkeeper-rewards-plan, book-excerpts, book-opening.

**Tasks (in order).**

Already done: opening quote (Sarah Williams) as the first card; quote card pack-opening demo; 8 reward books with covers, spines and opening; 8 plinth artefacts painted; rewards plan with 13 decisions; welcome and "Why" cards drafted.

1. **Demo set**: card set themes and how many sets, with John; then one real set for Radioactivity.
2. **Artefact on show**: the Curie notebook earned on its plinth for the "ready" demo student, with a close-up that looks special (frame, finish, number).
3. **Book opening** wired to the Radioactivity arm for a demo student.
4. **Rewards schedule** as one table: every reward, its trigger, which page shows it.
5. Welcome and "Why" cards: John's edits.
6. After the demo: remaining card sets, discoveries by sub-topic, destination visits, 100% finale.

**Done standard.** Every quote exact and sourced (link or edition + page); no spoilers; no AI-written story text; every reward has an evidence trigger and can't be farmed; collectables look special; story off shows nothing but still tracks.

**Self-check.** Source list complete; trigger table matches the demo students' states.

**Review.** Source and spoiler check, plus UI review for any page.

**Inputs from John.** Card set themes; his own words where used; in-copyright passages; book order; plinth list OK.

**Links.** Visuals; Home (plinths, cabin, deck); Question bank (rescue rules that trigger rewards).

---

### Strand 6: Core skills (starts Wed 6 Jan)

**Purpose.** The four core skills (S1 Calculations, S2 Data and graphs, S3 Practical skills, S4 Exam technique) as rung ladders with Learn and Test, an adaptive diagnostic, and Mk I, II and III levels that brighten the galaxy core.

**Brief.**
> Build from `docs/core-skills-plan.md` and `docs/skill-ladders.md`. GCSE scope only. Each rung: rule + hook, worked example, recognise, spot the error, do it; or a thorough Test that lets strong students skip ahead. Start with **S2 drawing graphs** as a clickable mock-up at real size. Command-word hints in Learn only, never in Tests. Questions follow the question bank's rules and review. Memory note: core-skills-builder.

**Tasks.** (1) John's outstanding plan decisions as one batch; (2) drawing graphs mock-up, all rungs; (3) item bank for that ladder; (4) other S2 ladders, then S1, S4, S3; (5) diagnostic (3 short sittings, suggests a start only); (6) Mk levels feed the core brightness (data contract with strand 1).

**Done standard.** Page standard as strand 1; question standard as strand 3; each rung visibly harder; no command-word hint in any Test; skip-ahead Test is thorough.

**Inputs from John.** Plan decisions; a look at the graphs mock-up. His KS3 graph lessons are approach only.

---

### Strand 7: Simulations (starts Wed 6 Jan)

**Purpose.** John's Physics Labs reachable from Cosmos: linked from star pages, results feeding star evidence and plinth gems.

**Brief.**
> The Radioactivity Lab is currently a page in this repo (`mockups/lightkeeper/sims/radioactivity-lab.html`) with deep links (`#sim=…&mode=…&from=S5x`), opened as another GitHub page. That works for the demo. Don't redesign John's labs without his OK: change only what's needed to link and report results.

**Tasks.** (1) Get the other labs' status from John; (2) move the Radioactivity Lab page to the labs project and link to it (see below); (3) realign its sections to the 9 stars (agreed for after the demo); (4) results bridge (`postMessage` with origin check) to star evidence and plinth gems; (5) each further lab: deep links, results, review.

**The Radioactivity Lab page.** John (17 Dec): moving it to the labs project is probably fine; it works now as another GitHub page. So after the demo it moves to the labs project's own pages and Cosmos links there; nothing changes for students. Nothing is deleted from this repo until the linked copy works and John has OKed that deletion.

**Done standard.** Runs clean at 3 widths on a school laptop; every star links to the right section; results arrive origin-checked; John's design kept.

**Inputs from John.** Where the labs project hosts its sims; the other labs; OK on any change to how a lab looks.

---

### Strand 8: Engine and teacher view (starts Wed 6 Jan)

**Purpose.** Turn the mock-ups into a working student website on the school's Google Workspace: sign-in, saving, a minimal teacher view, and a pilot with one class.

**Brief.**
> Connect Cosmos to the Apps Script web app and the central Google Sheet (test build exists outside this repo; IT approval done). **No real student data ever goes into Claude, any repo or any shared file.** First put the Apps Script code in the repo (`hub/`), then add the star layer to the Sheet, then wire ratings, Star check results and exam marks. LockService on every write; caching for reads. Teacher view minimum: class overview by star, "rated high, scored low" flags, moderation queue.

**Tasks.** (1) Apps Script code into the repo (`hub/`); (2) star layer in the Sheet (65 stars, stages, route flags); (3) save ratings, Star checks and exam marks, tested with 30 saves at once; (4) caching, timed before and after; (5) teacher view minimum; (6) pilot checklist (1 class, 1 topic, 2 weeks).

**Done standard.** 30 simultaneous saves lose nothing; saved progress survives updates; pages load in under 3 s; no student data outside school Workspace; teacher view matches School Tool text sizes.

**Inputs from John.** Sheet access on his school account; pilot class and dates; mark sheet headings.

---

## 6. Sequence

### To the demo (Tue 5 Jan)

| Week | 1 Home, galaxy, rocket | 2 Visuals | 3 Questions | 4 Exam practice | 5 Story, rewards | Coordinator |
| --- | --- | --- | --- | --- | --- | --- |
| **Thu 17 – Sun 20 Dec** | Demo path; Under construction card; stage labels; core brightness | Prompt book; Earth plate upscale; deck interior + exterior | Offer full check on Radioactivity; shared builder | Decisions batch; shared exam module | Card set themes; Curie artefact on show | `docs/standards/`, `docs/decisions.md`; decisions clear-out; out-of-date rules listed for John |
| **Mon 21 – Sun 27 Dec** | Earth Home final; rocket view; launch with new stills | Rocket cutaway + launch stills; shutters frames | Electricity pool (half) | Parts mapped to stars; Electricity key words | Demo card set; book opening wired | Reviewed work to John as it's ready |
| **Mon 28 Dec – Fri 1 Jan** | Shutters moment; deck Home; presenter controls; front page | Card frame, back, pack; artefact checks | Electricity done + reviewed | Electricity exam practice | Artefact close-up | Offer John a whole demo-path full check before the freeze |
| **Sat 2 – Mon 4 Jan** | **Freeze**: fixes only | Last swaps | Freeze | Freeze | Freeze | Rehearsal script for John |

The weeks are a guide, not a timetable: John works in bursts and holiday days aren't fixed, so threads work when he can (John, 17 Dec). **Cut order if time runs short** (protects the must-haves): first drop Electricity exam practice from the demo, then presenter controls beyond launch and story toggle, then the deck Home (show the shutters moment only).

### To the bare-bones student version (~Fri 15 Jan)

Strand 8 starts: code in repo, star layer, saving ratings and Star checks, LockService, caching, teacher view minimum. Strand 3: Forces + one more topic. Strand 4: figure-free bank for all topics. Strand 6: graphs mock-up. Strand 7: Radioactivity Lab moved and realigned. Pilot checklist ready.

### To the complete site (~Fri 12 Feb)

All 8 topics' pools and exam practice; core skills S2 and S1 ladders + diagnostic; other sims linked; rewards live (books, cards, discoveries); planner; figures for exam parts; accessibility pass; pilot run and fixes.

---

## 7. Token and cost trade-offs

Rough guide, not measured figures.

| Cost driver | Why it costs | What we do about it |
| --- | --- | --- |
| **Number of live threads** | Each active thread uses John's allowance; 5 in parallel uses it about 5 times as fast | **5 build threads now** (John, 17 Dec); drop to 3 if the usage limit is hit too fast; idle strands pause rather than poll |
| **Long threads** | Every turn re-reads the whole conversation | Strand files let us **restart a thread cheaply** from the file alone |
| **Screenshots** | Images are token-heavy | Only changed pages; 3 widths × the students that matter |
| **Full check** | Roughly a third to a half again on top of the builds it covers (estimate) | Subagents, not threads; about once a day after a busy day, only on John's yes; re-review only returned items |
| **Question review** | Thousands of versions | Every distinct question + 3 versions per template; scripts check the rest |
| **Browser image work** | Screenshots of Gemini/ChatGPT and retries | One chat per set; prompts written in the prompt book first; John runs steps when a daily limit is hit |
| **Re-reading the repo** | Each new thread loads `HANDOVER.md`, the guides and its strand file | Keep them short and current; strand files under about 4 pages |

**Model choice.** Question writing, question review and design work need the strongest model. Mechanical work (scripts, screenshots, mapping parts to stars, file moves) can run on a lighter model if John wants to save allowance; the coordinator can suggest this per task.

**Where the money is best spent.** Questions and review: they're what students use, and errors there cost trust. Where to save: re-reviews, repeat screenshots, old threads kept alive.

---

## 8. John's answers (17 Dec) and what's still open

| Question | John's answer |
| --- | --- |
| Demo date | Not worried: "we'll be at a point where we're able to share it regardless". |
| Builds a day | **No limit.** |
| Daily summary | **Unscheduled, not one a day**: report when there's something to report. |
| `HANDOVER.md` | **A guide; it doesn't automatically replace any rules.** Rule changes go to John for review first. |
| Radioactivity Lab page | Moving it to the labs project is probably fine; it works now as another GitHub page. |
| Old threads | Close them when they're no longer needed. |
| Holiday cover | Not fixed: work when John can. |
| Go on the plan | **Yes** (17 Dec). |
| Number of threads | **Start with the 5**; drop to 3 only if the usage limit is hit too fast. |
| Reviewer | **Subagents for now**; a full review thread now and then, **no fixed dates**. |
| Full check frequency | **Suggest about once a day after a busy day**; otherwise just now and then. |
| Out-of-date rules | **Update all 4** (rewards plan and status map stage names and name; rocket plan skills-build-ship text; story doc title and card; project notes). |

**Still open for John:** any of the optional defaults in section 9 (number 3, reviewer as a subagent, is now adopted).

The coordinator writes `docs/standards/` and `docs/decisions.md` from this plan and starts strands 1 to 5 with their briefs.

---

## 9. Optional defaults from the guides (not applied; John's call)

Version 2 of this plan applied these from the guides. They are **defaults**, not core rules, and John didn't ask for them, so versions 4 and 5 leave them out. Any of them can go back in if John wants it.

| # | Default | What it would change | Note |
| --- | --- | --- | --- |
| 1 | **List first, build on "go"** | Each thread's first reply is a numbered build list; nothing is built until John says go | `guide-conflicts.md` B8: Cosmos builds straight through in bursts |
| 2 | **Ask every question once, up front**, each with a best guess | Replaces decision cards as they come up | Fewer interruptions; slower start |
| 3 | **Reviewer as a subagent** inside the strand thread, not a separate review thread | Cheaper and quicker; the guide's review section names this first | **Adopted** (John, 17 Dec) |
| 4 | **Fewer threads before the demo** (3: Home/galaxy/rocket, Visuals, Questions) | Saves usage; strands 4 and 5 wait to Wed 6 Jan, strand 1 takes the demo artefact, card set and book | Fallback if the usage limit bites (John) |
| 5 | **Graphics spec** (`docs/art/graphics-spec.md`) agreed before the next image | One page on style, perspective, sizes | `guide-conflicts.md` B11 |
| 6 | **Bulk-run rules**: pilot 5 to 10 items, measure usage, estimate, run on John's go with a cap | For question pools and part tagging | |
| 7 | **Question defaults**: no word repeated across options; nothing tested before it's taught; hardest last or in the centre; each topic answers 1 to 2 real past-paper questions | Adds to the strand 3 done standard and test script | Teach first is `guide-conflicts.md` B3 |
| 8 | **One storage module** (IndexedDB) and a **fake-data generator** with round-trip tests | Strand 8 builds storage before features | `guide-conflicts.md` B2 |
| 9 | **Extra time as teacher-only data** (treated as SEN data) | Students could no longer tick it themselves | |
| 10 | **Never "Weakest" or "mastery"** on student screens | Wording change in Home, planner and demo pages | `guide-conflicts.md` B4 |
| 11 | **A "Past corrections" list** in `HANDOVER.md` | Every correction John makes is written down for reviewers | |
| 12 | **Strongest model for judgement only** (question review, hardest writing); routine write-out on a cheaper model | Saves usage | |
| 13 | **"Not available yet"** wording on unbuilt areas | Replaces "Under construction" | "Under construction" is John's own wording |
