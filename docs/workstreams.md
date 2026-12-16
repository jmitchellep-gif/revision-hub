# Cosmos: running the build as parallel workstreams

Plan for John to review. Written Thu 17 Dec 2026. **Nothing here has started yet:** no new threads are opened until John says go.

Read with: `HANDOVER.md` (what Cosmos is and every decision so far), `docs/BUILD-STANDARDS.md` (John's build standards v1.2: how things get built, checked and handed over) and `docs/STYLE-GUIDE.md` (John's style guide v4.2: how things look), both masters that are never edited here, `CLAUDE.md` (settings card + short rules), the status map (`docs/status-map/`).

---

## 1. The short version

- **8 workstreams ("strands")**, each run by its own thread, each with a written brief, an ordered task list, a "done" standard and a named reviewer step.
- **5 start now, 3 wait for the demo.** Before Tue 5 Jan, only the strands that feed the demo run. Core skills, simulations and the engine start on Wed 6 Jan.
- **Nothing reaches John until an independent reviewer has passed it.** The reviewer is a fresh thread that didn't build the work. It screenshots every changed page at 1470, 1280 and 1180 px, checks it against the build standards (including the **No AI tells** list), the style guide and the strand's done standard, answers questions as a student, and sends the work back with a numbered list until it passes.
- **Visuals rule (standing):** Claude writes code and mocks up layouts only. Gemini creates every image and ChatGPT upscales it. The reviewer checks the image matches the mock-up.
- **The coordinator (project chat) runs it:** one daily summary at 07:00 Malaysia time, decisions to John only as cards with a recommendation, and the demo must-haves checked every day.
- **Rules live in the repo** (`docs/standards/`) so any thread, or any other AI John hands the repo to, follows the same rules.

### The strands at a glance

| # | Strand | Starts | Demo-critical? | Replaces these existing threads |
| --- | --- | --- | --- | --- |
| 1 | Home, galaxy and rocket | Now | **Yes** (3 of 5 must-haves) | Design the Home page; Plan the rocket build; Design the story-off dashboard; Set up demo students |
| 2 | Visuals (art pipeline) | Now | **Yes** (all final art) | Gemini work currently inside the Home and rocket threads |
| 3 | Question bank | Now | Partly (Radioactivity shown end to end) | Write the Radioactivity Star check questions; Finish Radioactivity star by star |
| 4 | Exam practice and guided marking | Now (light) | Partly | Plan the exam question hub |
| 5 | Story, rewards and artefacts | Now | **Yes** ("some artefacts on show") | Write the story; Plan the rewards schedule; Find great excerpts |
| 6 | Core skills | Wed 6 Jan | No (one map effect is in strand 1) | Build the core skills builder |
| 7 | Simulations | Wed 6 Jan | No | (none yet) |
| 8 | Engine and teacher view | Wed 6 Jan | No | Build first full version; Add version control |

Two standing roles sit across all strands: **Coordinator** (section 3) and **Reviewer** (section 4).

---

## 2. How each strand works (same for all 8)

Every strand thread is started with the **common brief** below plus its own strand brief (section 5). Both are kept in the repo so the brief never drifts.

### Common brief (pasted at the top of every strand thread)

> You run the **[strand name]** strand of Cosmos, the IGCSE Physics revision website in `jmitchellep-gif/revision-hub`.
>
> 1. Before any work, read `HANDOVER.md`, `CLAUDE.md` (settings card first), `docs/BUILD-STANDARDS.md`, `docs/STYLE-GUIDE.md`, `docs/standards/common.md`, `docs/standards/review.md` and your strand file `docs/standards/[strand].md`, plus the project memory notes it lists. Where these disagree, the newest dated decision by John wins; ask the coordinator if unsure.
> 2. Work through the task list in your strand file **in order**. Put the list on your checklist. John may drop ideas in at any time: add them to the list, and flag any that would push a demo task past its date.
> 3. **Change only the files your strand owns** (ownership table in `docs/standards/common.md`). For a change to someone else's file, message the coordinator.
> 4. `git pull --rebase` before every push. Push to `main` after every change, with a plain-words commit message.
> 5. **Visuals:** you write code and mock layouts at real size. You never draw final art in code. Anything needing an image goes to the Visuals strand as an image request (mock-up link + size + what it must show).
> 6. When a piece is finished, run your own checks (section "Self-check" in your strand file) and the **No AI tells** check in `docs/BUILD-STANDARDS.md`, then tell the coordinator it is **ready for review** (the build standards' **independent review pass**, run as in section 4), with the commit range, the pages and what changed. Do **not** present it to John as finished.
> 7. Fix everything the reviewer returns, then ask for re-review of those items only.
> 8. A choice only John can make: post one decision card with your recommendation, and carry on with the recommended option unless the step can't be undone.
> 9. End every working session by updating your strand file's task list (done / next) and the project memory note for your area, so a fresh thread can pick up from the repo alone.

### What each strand file holds

`docs/standards/[strand].md`: purpose, files owned, ordered tasks (ticked as they finish), done standard, self-check, review method, inputs from John, links to other strands. Section 5 below is the first version of each.

---

## 3. How it's managed

### Roles

| Role | Who | Does | Doesn't |
| --- | --- | --- | --- |
| **John** | Product owner | Makes the calls only he can make (taste, teaching, anything changing an agreed decision, anything public); creative bursts in any strand | Chase threads, check for spills, read unreviewed work (unless he wants to) |
| **Coordinator** | Project chat | Starts threads, routes requests between strands, runs review gates, keeps the decisions log, status map and `HANDOVER.md` current, writes the daily summary | Build features itself |
| **Strand thread** | One per strand | Builds its task list to its done standard | Edit files it doesn't own; show John unreviewed work |
| **Reviewer** | Fresh thread per review | Checks one piece against the standards, returns a numbered fault list or a pass | Fix the work itself; review its own work |

### Cadence

| When (Malaysia time) | What | Where |
| --- | --- | --- |
| **Daily, 07:00** | **Daily summary** (scheduled task, under 200 words): what passed review yesterday (with links), what's in review, what's blocked, decisions waiting (as cards), the demo must-haves line ("Home 70% / Galaxy 85% / Rocket 70% / Launch 40% / Artefacts 30%, on track / at risk") | Project chat |
| End of each thread session | Strand file task list and memory note updated | Repo + memory |
| **Sunday** | Weekly reset: status map updated, `HANDOVER.md` refreshed, each strand's next week agreed, any thread whose context is long restarted from its strand file | Repo |
| When John asks | Anything, at any time. Bursts are welcome; the coordinator files each idea into the right strand | Any thread |

### Review gates

```
Build  →  Self-check  →  Review (fresh thread)  →  Pass?  ─ yes →  Coordinator shows John
                               ↑                       │
                               └──── Fix the list ← no ┘   (max 3 rounds, then John decides)
```

1. **Self-check.** The builder runs its strand's self-check (scripts + own screenshots).
2. **Review request.** Builder tells the coordinator: commit range, pages/URLs, what changed, which demo student shows it.
3. **Review.** Coordinator opens a fresh reviewer thread with the reviewer brief (section 4). The reviewer never gets the builder's reasoning, only the work and the standards.
4. **Verdict.** Pass, or a numbered list of faults rated **Blocker / Must fix / Polish**. Pass = no Blockers or Must-fixes left. Polish items go on the strand's list.
5. **Round limit.** If a piece fails 3 rounds, it goes to John as a decision (usually "the standard and the design disagree").
6. **John sees it.** The coordinator posts one short message: what it is, link, "What to test" (3 to 6 clicks), and any decision.

### How decisions reach John

- Only questions **only John can answer** reach him. Everything else the strand decides, writes down, and moves on.
- Each is **one decision card** with a recommendation. The strand keeps working on the recommended option while it waits (unless it can't be undone).
- All open and settled decisions are listed in **`docs/decisions.md`** (one table: date, strand, question, recommendation, John's answer). The coordinator keeps it; it replaces hunting through the design doc's "Decisions to make" tab and the status map counts.
- **Batched:** no more than about 5 cards a day, grouped by strand, sent with the daily summary unless urgent.
- About 60 decisions are waiting right now (status map). Week 1 includes a **decisions clear-out**: the coordinator sorts them into "needed before 5 Jan", "needed before mid-Jan" and "can wait", and only the first group goes to John now.

### Shared rules files (`docs/standards/`)

| File | Holds |
| --- | --- |
| `README.md` | What each file is; which wins when they disagree (John's newest decision > settings card in `CLAUDE.md` > style guide on visual rules > build standards > these standards > strand file) |
| `common.md` | The common brief, file ownership table, git rules, privacy and embargo rules, visuals rule, UI rules John has repeated (no instruction text; hover detail beside the label, never over it), words list (Star check, Igniting star, website not app…) |
| `review.md` | The reviewer brief, screenshot set-up, fault list format, severity rules |
| `questions.md`, `exam-practice.md`, `home-galaxy-rocket.md`, `visuals.md`, `story-rewards.md`, `core-skills.md`, `sims.md`, `engine.md` | One per strand: section 5 below |
| `docs/decisions.md` | The decisions log (coordinator) |

`data/questions/README.md` stays where it is; `questions.md` points to it rather than copying it.

### Files: who owns what

Parallel threads pushing to one `main` only works if each file has one owner.

| Owner | Files |
| --- | --- |
| 1 Home, galaxy and rocket | `home-7.html`, `home-plain.html`, `home*.js`, `home.css`, `map.html`, `chart.html`, `rocket.html`, `moment.html`, `galaxy-layout.js`, `stars.js`, `student.js`, `demo.js`, `planner*`, root `index.html`, **shared code**: `tokens.css`, `palette.js`, `app.css`, `tools.js`, `profile.js` |
| 2 Visuals | `mockups/lightkeeper/img/**`, `docs/IMAGES-TO-REPLACE.md`, `docs/art/` (prompt book) |
| 3 Question bank | `data/questions/**`, `tools/questions/**`, `mockups/lightkeeper/questions/**`, `topic/*.html` shells, `topic/*-learn.js`, `topic/*-stars.js` |
| 4 Exam practice | `data/exam/**`, `topic/*-exam.js`, `topic/topic-views.js`, `tools/topic/gen_*_exam.py`, the marking screen |
| 5 Story, rewards | `quote-cards.html`, `book-open.html`, `books.js`, `book-pages.js`, `docs/story.md`, `docs/rewards-plan.md`, `docs/welcome-and-why.md`, artefact and card data |
| 6 Core skills | new `mockups/lightkeeper/skills/`, `data/skill-*.csv`, `docs/core-skills-plan.md`, `docs/skill-ladders.md` |
| 7 Simulations | `mockups/lightkeeper/sims/**` |
| 8 Engine | new `hub/` (Apps Script), teacher view pages |
| Coordinator | `HANDOVER.md`, `docs/workstreams.md`, `docs/standards/**`, `docs/decisions.md`, `docs/status-map/**`, `README.md`, `CLAUDE.md` |

A change to a shared file (for example a new colour token) is requested from its owner through the coordinator, so one change is applied everywhere at once.

---

## 4. The reviewer

### Reviewer brief (given to every review thread)

> You are an independent reviewer for Cosmos. You did not build this work, and you are not here to fix it. Your job is to find every fault before John sees it. "Nearly right" is not finished; "looking good isn't good enough".
>
> You get only the finished work, the standards files and John's past corrections, never the builder's notes or opinion, so you aren't anchored on them.
>
> Read `docs/BUILD-STANDARDS.md` (Part 0, Part 2 and the Part that fits the work), `docs/STYLE-GUIDE.md`, `docs/standards/common.md`, `docs/standards/review.md` and the strand file named below, then the change: [commit range, pages, demo student, what changed].
>
> 1. Serve the repo locally. For every changed page, screenshot at **1470, 1280 and 1180 px wide** (830 px tall), with **each demo student** that shows it (new, discovering, halfway, ready) and with empty data. Add 390 px for question pages. Note any console errors.
> 2. Go through the style guide's **Quick check** (7 questions), the build standards' **No AI tells** list and Part 2 ("What finished means"), and the strand's **done standard**, line by line.
> 3. Use it as a student would: every button, Esc, Enter, Undo, story on and off, route 4PH1 and 4SD0.
> 4. For questions: answer each one **as a student, before seeing the key** (once as a strong student, once as a typical one who holds the common misconceptions), then compare with the key and challenge it (section 5, strand 3).
> 5. For images: lay the image over its code mock-up and check composition, size and physical honesty.
> 6. Return a numbered list: **Fault · Where (page, width, student) · Rule broken · Severity (Blocker / Must fix / Polish) · Screenshot**. Or "Pass", with the screenshots attached.
>
> Do not soften findings. Do not suggest new features.

### What the reviewer checks by kind of work

| Work | Method | Pass means |
| --- | --- | --- |
| Pages and UI | Screenshots at 3 widths × demo students × empty data; click-through; keyboard; story on/off; route switch; `check-layout.js` where it applies | No spills, overlaps, cut-offs or sideways scroll; no instruction text; one main action; colour never alone; buttons stay put; no console errors |
| Questions | Blind answering ×2 personas; key challenge; accept/reject challenge; pattern-guess test; spec and notation check; test script | Every key right and unambiguous; not guessable from patterns; parts don't answer each other; all plausible right answers accepted; every wrong option has specific feedback |
| Exam marking | Answer 10 parts as a student with varied answers (right, half right, misconception, blank); mark with Guided on and off | Marks match the scheme; Guided never blocks; Done is one tap; no embargoed series anywhere |
| Images | Overlay on mock-up; check style matches the set; resolution; physical honesty | Same composition as the mock-up; one spike orientation; no add-ons; no text in the image; right size and resolution |
| Story text, quotes, excerpts | Source check of every quote (primary source or reliable reprint); spoiler check | Real and exact; sourced; no spoilers; no AI-written story text |

### Cost control for reviews

- Review **by piece, not by page edit**: a review covers one finished piece (for example "Electricity Star check pool" or "Launch sequence"), not every commit.
- Questions: review **every distinct question** and **3 versions of each template**; the test script covers the rest of the versions.
- Re-reviews check **only the returned items** plus a quick regression screenshot set.

---

## 5. The strands

Each strand below is written as it will appear in its `docs/standards/[strand].md` file.

---

### Strand 1: Home, galaxy and rocket

**Purpose.** Everything a staff member sees on 5 Jan: the Earth Home, the story-off Home, the galaxy and star chart, the rocket and its launch, the shutters moment, demo students and "Show me" moments. Three of the five demo must-haves live here.

**Brief.**
> Your strand owns the demo. By Fri 1 Jan, a staff member must be able to open the front page, pick a demo student, and explore Home, the galaxy, the star chart and the rocket, watch a launch and the shutters opening, and reach every other area (unbuilt ones show a clean "Under construction" card). Quality bar: something staff would want to show someone else. Use the stand-in art until the Visuals strand delivers final art, and send image requests to it with a mock-up for each. Your files include the shared code (`tokens.css`, `tools.js`, `profile.js`): other strands ask you for changes. Memory notes: home-observatory, home-story-off, rocket-plan, star-chart, constellations, demo-students, student-profile.

**Tasks (in order).**

Already done (from the repo): Earth night Home with plinths, telescope and cabin (`home-7.html`); deck version with stand-in art; story-off Home v4 (`home-plain.html`); galaxy map with focus view, twinkle, wave + flare, core ignition, finished-arm brightness (`map.html`); star chart (`chart.html`); rocket build view with 15 parts, fuel gauge and launch sequence (`rocket.html`); demo students and Demo tab (`student.js`); `moment.html` (opening, shutters); profile and tools drawer; stage names renamed; old Home versions deleted.

1. **Demo path walk-through.** Write `docs/demo-path.md`: the exact route a staff member takes, every page and moment, which demo student shows what. Agree it with John (one card).
2. **Under construction card**: one design, used on every unbuilt area, reachable from Home. No instruction text.
3. **Stage labels**: John picks under / line / left on the focus list; apply it and remove the other two.
4. **Core brightness from core skills** on `map.html` (Mk I/II/III per skill brightens the core; demo students show different levels).
5. **Earth Home final**: fit the final upscaled Earth plate (from Visuals); wider plinths; check at 3 widths.
6. **Story-off Home**: John's review of v4, then fixes.
7. **Rocket view polish** with final Starship art; tower plaques; fuel rule as decided.
8. **Launch sequence** with new stills (from Visuals); skippable; reduced-motion version.
9. **Shutters moment**: Pale Blue Dot with the Sagan reading over that image only, then the sharp colour galaxy; then deck Home (`?launched=1`).
10. **Deck Home** with final deck art.
11. **Presenter "Show me" controls** (light a star, jump 3 weeks, rescue a star, unlock a book, story toggle, launch).
12. **Front page** tidy: one clear "Try it as a student" entry; mock-up links grouped.
13. Optional: **"How this was built"** page for the CPD angle (John writes the words; we lay it out).
14. After the demo: revision planner (9 decisions), getting started / sign-up flow, folding the old dashboard v2 pages in.

**Done standard.**
- Passes the style guide Quick check at 1470, 1280 and 1180 px, for all 4 demo students and empty data; no console errors.
- Every area named in `HANDOVER.md` is reachable in at most 2 clicks from Home; unbuilt ones show the Under construction card.
- No instruction text on screen; hover detail sits beside its label, never over it.
- Every motion is short, plays once, can be skipped, and honours reduced motion; the galaxy twinkles only on the whole view.
- Physical honesty: one spike orientation; no outside add-ons on the rocket; grainy view only before launch.
- Same room inside and outside (deck window matches the exterior).
- Story off shows no game anywhere.
- Loads in under 3 s on a school laptop (images compressed, nothing animating constantly).

**Self-check.** Playwright screenshot script over the demo path at 3 widths × 4 students; console error log; reduced-motion pass.

**Review.** Full UI review (section 4) per piece; a **whole demo-path review** on Wed 30 Dec and again on Sun 3 Jan.

**Inputs from John.** Demo path OK (task 1); stage-label pick; story-off Home v4 review; Earth and deck layout OK before final art; "How this was built" words if wanted.

**Links.** Visuals (all final art); Story and rewards (artefacts, cards, books shown on Home and plinths); Question bank and Exam practice (Radioactivity star pages linked from Home and map); Core skills (core brightness rules).

---

### Strand 2: Visuals (art pipeline)

**Purpose.** Every final image in Cosmos, made by the standing rule: **Claude mocks the layout in code → Gemini creates → ChatGPT upscales**. This strand runs the pipeline, keeps the prompt book, and makes sure each image matches its mock-up and its set.

**Brief.**
> You turn image requests into finished art. For each request you get a code mock-up and a size. Write the Gemini prompt into `docs/art/prompts.md`, generate in the named Gemini chat (one chat per set, so the set stays consistent), then upscale in ChatGPT. Use the built-in browser on John's computer where it can reach Gemini and ChatGPT; John clicks Save on downloads. You never draw final art in code. Check each image against its mock-up before handing it back. Rules: real images and realistic painting over clip art; one style per set; special things look special; physical honesty (one spike orientation, no rocket add-ons, no wood on the ship); covers are real hardcover cloth bindings, no dust jackets; no text inside images. Memory notes: rocket-plan, home-observatory, book-opening, quote-cards, star-chart.

**Tasks (in order).**

Already done: galaxy plates (4K), 18 discovery objects, rocket set (old rocket), crewed ship cutaway and parts, 8 plinth artefacts, 8 book covers + spines + open-book template, Earth night plate v1, quote card photos (placeholders).

1. **Prompt book**: `docs/art/prompts.md` with every set, its Gemini chat name, prompt history and status. Fold in `docs/IMAGES-TO-REPLACE.md`.
2. **Earth night plate**: wider plinths edit, then ChatGPT upscale.
3. **Observation deck interior** (chat "Spacecraft Observation Deck"): real spaceship look, tall window, centre bar, riveted frame, shutters. Then the **exterior** in the same chat.
4. **Rocket pad cutaway and launch stills** (`img/rocket/l1`–`l7`) redone on Starship in the same chat, so window and room match.
5. **Shutters opening frames** (closed, opening, open) on the deck.
6. **Quote card frame, card back and pack art**, then upscale.
7. **Plinth artefacts** checked against the final Earth and deck plates (lighting and scale), redone where they clash.
8. After the demo: Prelude to Foundation cover, discovery placements, destination images, core-skill images, simulation thumbnails.

**Done standard.**
- Matches its code mock-up's composition (overlay check), at the target size and resolution (4K for full plates).
- One style across the set; colour rich, never grey.
- Physically honest; no text, logos or watermarks in the image.
- Compressed web copy plus a full-size master; source kept in project files.
- Listed in the prompt book with its prompt and chat.

**Self-check.** Overlay the image on the mock-up screenshot; view it in the page at 3 widths.

**Review.** Image review (section 4). John signs off each set once (taste is his call).

**Inputs from John.** Clicking Save on downloads; Gemini/ChatGPT limits (he may need to run a step when a daily limit is hit); taste sign-off per set; layout OKs (via strand 1).

**Links.** Gets requests from strands 1, 5, 6, 7. Never changes page code.

---

### Strand 3: Question bank

**Purpose.** The Star check pools for all 8 topics, plus Spot the error practice and Learn cards, at a standard John would put his name to. **The questions must be truly excellent.**

**Brief.**
> You write and maintain the Star check question pools, Spot the error practice sets and Learn cards, topic by topic, to the rules in `data/questions/README.md` and `docs/standards/questions.md`. Radioactivity is done and is your model. Every question is original (no Pearson text); misconceptions come from the exam analysis in `data/exam/`. Next topic: **Electricity** (the pilot topic). Each pool is generated by a build script in `tools/questions/` and must pass `test-questions.js` and `check-layout.js`. A pool is finished only when an independent reviewer has answered every question as a student and passed it. Memory notes: star-check-questions, radioactivity-topic, revision-activities.

**Tasks (in order).**

Already done: Radioactivity (9 stars): 375 items, 546+ versions, 50+ per star, easy/medium/hard versions, typed answers with "Did you mean…?", 36 Spot the error practice items, 25 Learn cards, review page; tests (8,618 checks) and layout check pass.

1. **Reviewer trial on Radioactivity**: send the finished Radioactivity pool through the full question review first, to prove the method and catch anything John hasn't seen (he has only looked at S51 and S55). Fix what comes back.
2. **Pool template**: turn the Radioactivity build into a shared builder (`build_topic.py` + one content file per topic) so new topics don't copy code.
3. **Electricity** (pilot topic): stars, Star check pool (50+ versions per star), Spot the error set, Learn cards. Review.
4. **Topic page shell** for Electricity (`topic/electricity.html`), reusing Radioactivity's.
5. **Forces**, then **Waves**, **Energy**, **Matter**, **Magnetism**, **Astrophysics** (order to agree with John; Physics-only points marked so 4SD0 never sees them).
6. **Topic review question sets** per topic (one own question per spec point).
7. Teacher list of typed answers marked wrong, one tap to accept (after the engine is wired).

**Done standard** (from John's rules, 16 Dec).
- At least **50 presentable versions per star**; about 20 distinct question families per star so retries stay fresh; easier / medium / harder as separate questions.
- **Not guessable from patterns:** balanced features, no twins, same shape and length, no giveaway symbols (isotopes as X), no opposite pairs, count hidden where it fits, two-feature questions split into columns.
- **Multi-part questions never answer themselves**; part 2 only after part 1 is locked.
- **Spot the error** asks "In which line was the error made?", working laid out as students should write it, carried lines marked.
- Every listed wrong answer carries **specific feedback**; key terms in feedback only, never during the question.
- Typed answers: slips allowed by the agreed rule; "Did you mean…?" never for a confusable physics word.
- Numbers within 0.5%; units marked only when asked; stacked nuclide notation; nuclear equations never break across lines.
- Physics true, on-spec, exam-safe wording, plain UK English.
- `test-questions.js` and `check-layout.js` pass (1470, 1280, 1180, 390 px).

**Self-check.** Both scripts; open 10 random items in the review page at each width.

**Review (questions).** The reviewer gets the **student view only** (exported without keys) and:
1. Answers every distinct question as a **strong student**, then as a **typical student** using the misconceptions listed in the exam analysis.
2. Compares with the key: flags wrong keys, two defensible answers, or a question the strong student found unclear.
3. **Guess test**: tries to get each choice question right without the physics (longest option, odd one out, shared wording). Any success is a fault.
4. **Accept/reject challenge**: writes 5 plausible student answers per typed item (right in other words, right with a slip, wrong but close). Every one marked wrongly is a fault, and is added to the item's `tests`.
5. **Feedback check**: does each wrong-option note explain *that* mistake?
6. Spec and level check: right spec point, level label true, Physics-only flagged.

**Inputs from John.** Topic order after Electricity; a look at one reviewed star per topic (not every question); decision 3 (Star check pass mark by target grade).

**Links.** Exam practice (topic reviews mix own questions with exam parts; same marking engine `mark.js`); Home (star pages and evidence); Core skills (calculation and graph items share skill tags); Engine (results to the Sheet).

---

### Strand 4: Exam practice and guided marking

**Purpose.** Real released past-paper parts, answered and then marked by the student against the mark scheme, with marking as a learning activity that never gets in the way.

**Brief.**
> You build exam practice: choosing parts by star, answering, committing, then marking against the mark scheme with one "Guided" toggle (on every marking screen, remembered per student). Radioactivity's 131 figure-free released parts are your working model (`topic/radioactivity-exam.js`, `topic-views.js`). Extend to every topic from the released bank in `data/exam/`. **Embargoed series (Nov 2025, June 2026) never appear anywhere in the repo**; every generator asserts this. Memory notes: exam-question-hub, radioactivity-topic, revision-activities.

**Tasks (in order).**

Already done: plan and flow (design doc tab); bank in the repo (released papers only) with mark schemes, accepted/rejected, examiner comments; Radioactivity: 131 parts, commit then tick per point, Guided toggle with key words, "Did you…?", examiner comment, optional Fix it rewrite; timed topic review.

1. **Decisions clear-out**: the exam hub's open decisions, cut to the ones needed before mid-Jan (one batch of cards).
2. **Shared exam module**: lift the Radioactivity exam view into a topic-independent module used by every topic page.
3. **Map released parts to stars** for all topics (script + spot checks); report parts per star.
4. **Key words per mark-scheme point** for Electricity (Claude drafts; John checks a sample of 20).
5. **Electricity exam practice** live on its topic page.
6. **Topic review** generalised (own questions + about twice as many marks of exam parts, compulsory timer, extra time).
7. After the demo: whole figure-free bank by topic; result-to-star rules (once John decides the review timing); figures for figure parts (needs the figures zip); whole-paper mode; long-answer routine shared with core skills S4.

**Done standard.**
- Commit before the mark scheme shows; Done is always one tap; Guided off = tick boxes + Done.
- Guided steps never block, never pop up over the answer.
- Marks match the scheme for right, partly right, misconception and blank answers.
- Calculations: right final value = full marks; wrong → self-mark the method.
- No embargoed series in any file (script check in CI-style test); no figure-dependent part shown without its figure.
- Same page rules as strand 1 (3 widths, no instruction text).

**Self-check.** Embargo assertion; part-count report per star; screenshot of marking at 3 widths.

**Review.** Exam marking review (section 4): 10 parts answered four ways, Guided on and off.

**Inputs from John.** The decisions batch (task 1); key-word sample check; the figures zip (`05_prototype_figures.zip`) when he can.

**Links.** Question bank (topic reviews, `mark.js`); Core skills (long-answer routine, command words); Engine (marks to the Sheet, teacher moderation); Home ("Proved in exams" panel).

---

### Strand 5: Story, rewards and artefacts

**Purpose.** The story layer and everything collectable: opening, quote cards, reward books, plinth artefacts, discoveries, welcome and "Why it's built this way" cards, and the rewards schedule that decides when each arrives.

**Brief.**
> You own the content and the rules of the story and rewards: what is earned, when, and what it says. **Real, verified quotes only, with sources. No AI-written story text: if John's own words are used, John writes them.** No spoilers; whole scenes beat one-liners. In-copyright passages: John supplies them. Rewards pay for evidence only, earned stays earned, no leaderboards. Visual work goes to the Visuals strand with a mock-up. For the demo: some artefacts and one card set on show. Memory notes: story, quote-cards, rewards-plan, lightkeeper-rewards-plan, book-excerpts, book-opening.

**Tasks (in order).**

Already done: opening quote (Sarah Williams) as first card; quote card pack-opening demo with the "Looking up" placeholder set; 8 reward books with covers, spines and opening animation; 8 plinth artefacts painted; rewards plan with 13 decisions; welcome and "Why" cards drafted.

1. **Demo set**: decide with John the card set themes and how many sets (open question), then make one real set for Radioactivity.
2. **Artefacts on show for the demo**: the Radioactivity artefact (Curie notebook) earned and shown on its plinth for the "ready" demo student; an artefact close-up view (special things look special: frame, finish, number).
3. **Book opening** wired to the Radioactivity arm (half its stars lit) for a demo student.
4. **Rewards schedule** as one table: every reward, its trigger, which strand shows it.
5. Welcome and "Why" cards: John's edits.
6. After the demo: remaining card sets, discoveries placed by sub-topic, propulsion-ladder destination visits, 100% finale.

**Done standard.**
- Every quote exact and sourced (link or edition + page), checked by the reviewer.
- No spoilers; no AI-written story text.
- Every reward has a clear evidence trigger; nothing can be farmed (rescues pay, re-checking bright stars doesn't).
- Collectables look special: frame, finish, number, rarity.
- Story off: nothing shown, everything still tracked.

**Self-check.** Source list complete; trigger table matches the demo students' states.

**Review.** Source and spoiler check (section 4) plus UI review for any page.

**Inputs from John.** Card set themes; his own words where used; in-copyright passages; the book order (fixed or chosen); plinth list OK.

**Links.** Visuals (all art); Home (plinths, cabin collection, deck); Question bank (rescue rules that trigger rewards).

---

### Strand 6: Core skills (starts Wed 6 Jan)

**Purpose.** The four core skills (S1 Calculations, S2 Data and graphs, S3 Practical skills, S4 Exam technique) as rung ladders with Learn and Test, an adaptive diagnostic, and Mk I/II/III levels that brighten the galaxy core.

**Brief.**
> You build the core skills builder from `docs/core-skills-plan.md` and `docs/skill-ladders.md`. GCSE scope only. Each rung: rule + hook, worked example, recognise, spot the error, do it; or a thorough Test that lets strong students skip ahead. Start with **S2 Data and graphs, drawing graphs** as a clickable mock-up at real size. Command-word hints appear in Learn only, never in Tests. Questions follow the question bank's rules and go through the same question review. Memory note: core-skills-builder.

**Tasks (in order).**

Already done: plan, 4 skills, 48 skill spec points (S1.1–S4.9), rung ladders drafted with an exam "error to spot" each, long-answer routine, diagnostic rules agreed.

1. John's outstanding decisions on the plan (graph split, 5-step rung pattern, Mk structure) as one batch.
2. **Drawing graphs mock-up** (skill 8), all rungs, at real size.
3. Rung item bank for that ladder (question bank rules).
4. Remaining S2 ladders, then S1 Calculations, S4 Exam technique, S3 Practical.
5. Diagnostic (3 short sittings, suggests a start only).
6. Mk levels feed the core brightness (data contract with strand 1).

**Done standard.** Same page standard as strand 1; same question standard as strand 3; each rung visibly harder than the last; no command-word hint in any Test; skip-ahead Test is thorough (no guessing route).

**Review.** UI review + question review.

**Inputs from John.** Plan decisions; a look at the graphs mock-up; his KS3 graph lessons are approach only (never reused).

**Links.** Home (core brightness); Question bank (shared engine and rules); Exam practice (long answers, command words).

---

### Strand 7: Simulations (starts Wed 6 Jan)

**Purpose.** John's Physics Labs inside Cosmos: hosted on Pages, deep-linked from star pages, results feeding star evidence and plinth gems.

**Brief.**
> You own the simulations. The Radioactivity Lab (v19) is in the repo at `mockups/lightkeeper/sims/radioactivity-lab.html` with deep links (`#sim=…&mode=…&from=S5x`). First realign it to the 9 Radioactivity stars (agreed for after the demo). Then bring in the other labs as John shares them. Don't redesign John's labs without his OK: change what's needed to link, report results and meet the style guide's colour rules.

**Tasks (in order).**

Already done: Radioactivity Lab copied in, all 7 sims × 3 modes run clean, deep links and back-to-star button.

1. Get the other labs from John (status map: only Radioactivity found anywhere).
2. Realign the Radioactivity Lab sections to the stars; tag its check questions to stars.
3. Results contract: `postMessage` with origin check → star evidence and plinth gems.
4. Each further lab: host, deep links, results, review.

**Done standard.** Runs clean at 3 widths on a school laptop; every star links to the right section; results arrive with origin checked; colour rules met; John's own design kept.

**Review.** UI review plus a physics check of each sim's numbers.

**Inputs from John.** The other lab files; OK on any change to how a lab looks.

**Links.** Home (plinth gems); Question bank (lab checks vs Star checks); Engine (results to the Sheet).

---

### Strand 8: Engine and teacher view (starts Wed 6 Jan)

**Purpose.** Turn the mock-ups into a working student website on the school's Google Workspace: real sign-in, real saving, a minimal teacher view, and a pilot with one class.

**Brief.**
> You connect Cosmos to the Apps Script web app and the central Google Sheet (test build already exists outside this repo; IT approval done). **No real student data ever goes into Claude or this repo.** First put the Apps Script code in the repo (`hub/`), then add the star layer to the Sheet, then wire ratings, Star check results and exam marks. LockService on every write; caching for reads. Teacher view minimum: class overview by star, "rated high, scored low" flags, moderation queue.

**Tasks (in order).**

Already done: test build (12 Sheet tabs, fake students, web app v4 behind school sign-in), move guide.

1. Apps Script code into the repo (`hub/`).
2. Star layer in the Sheet (65 stars, stages, route flags).
3. Save ratings, Star check results, exam marks (LockService, tested with 30 saves at once).
4. Caching; time reads before and after.
5. Teacher view minimum.
6. Pilot checklist (1 class, 1 topic, 2 weeks) and what to watch.

**Done standard.** 30 simultaneous saves lose nothing; page loads under 3 s; no student data outside school Workspace; teacher view matches School Tool text sizes.

**Review.** Load test + UI review + a privacy check.

**Inputs from John.** Sheet access on his school account; pilot class and dates; mark sheet headings for teacher marks import.

**Links.** Every strand's data (ratings, results, marks, rewards state).

---

## 6. Sequence

### To the demo (Tue 5 Jan)

| Week | Strand 1 Home, galaxy, rocket | 2 Visuals | 3 Questions | 4 Exam practice | 5 Story, rewards | Coordinator |
| --- | --- | --- | --- | --- | --- | --- |
| **Thu 17 – Sun 20 Dec** | Demo path agreed; Under construction card; stage labels; core brightness | Prompt book; Earth plate upscale; deck interior + exterior | Reviewer trial on Radioactivity; shared builder | Decisions batch; shared exam module | Card set themes; Curie artefact on show | Standards folder; decisions log + clear-out; first daily summary |
| **Mon 21 – Sun 27 Dec** | Earth Home final; rocket polish; launch with new stills | Rocket cutaway + launch stills; shutters frames | Electricity pool (half) | Parts mapped to stars; Electricity key words | Demo card set; book opening wired | Reviews of each piece |
| **Mon 28 Dec – Fri 1 Jan** | Shutters moment; deck Home; Show me controls; front page | Card frame, back, pack; artefact checks | Electricity pool done + reviewed | Electricity exam practice | Artefact close-up | **Whole demo-path review Wed 30 Dec** |
| **Sat 2 – Mon 4 Jan** | **Freeze**: fixes only | Last swaps | Freeze | Freeze | Freeze | **Second demo-path review Sun 3 Jan**; rehearsal script for John |

**Cut order if time runs short** (protects the must-haves): first drop Electricity exam practice from the demo, then Show me controls beyond launch and story toggle, then the deck Home (show the shutters moment only).

### To the bare-bones student version (~Fri 15 Jan)

Strand 8 starts: code in repo, star layer, saving ratings and Star checks, LockService, caching, teacher view minimum. Strand 3: Forces + one more topic. Strand 4: figure-free bank for all topics. Strand 6: graphs mock-up. Strand 7: Radioactivity Lab realigned. Pilot checklist ready.

### To the complete site (~Fri 12 Feb)

All 8 topics' pools and exam practice; core skills S2 and S1 ladders + diagnostic; other sims hosted; rewards schedule live (books, cards, discoveries); planner; figures for exam parts; accessibility pass; pilot run and fixes.

---

## 7. Token and cost trade-offs

Rough guide, not measured figures.

| Cost driver | Why it costs | What we do about it |
| --- | --- | --- |
| **Number of live threads** | Each active thread uses John's usage allowance; 5 in parallel uses it about 5 times as fast | At most **5 build threads before the demo**, 6 to 7 after; idle strands pause rather than poll |
| **Long threads** | Every turn re-reads the whole conversation, so a thread gets more expensive the longer it runs | Strand files in the repo let us **restart a thread cheaply** each Sunday (or sooner) from the file alone |
| **Screenshots** | Images are token-heavy | Review only changed pages; 3 widths × the students that matter, not every combination |
| **Independent review** | Roughly adds a third to a half again on top of building (estimate) | Review by finished piece, not per edit; re-review only returned items |
| **Question review** | Answering thousands of versions | Every distinct question + 3 versions per template; scripts check the rest |
| **Browser-driven image work** | Screenshots of Gemini/ChatGPT pages and retries | One chat per set; prompts written in the prompt book first; John runs steps when a daily limit is hit |
| **Re-reading the repo** | Each new thread loads `HANDOVER.md`, style guide and strand file | Keep them short and current; strand files under about 4 pages |

**Model choice.** Question writing, question review and design work need the strongest model. Mechanical work (running scripts, generating screenshots, mapping parts to stars, file moves) can run on a lighter, cheaper model if John wants to save allowance; the coordinator can suggest this per task.

**Where the money is best spent.** Questions and review: they're what students actually use, and errors there cost trust. Where to save: re-reviews, repeat screenshots, and keeping old threads alive.

---

## 8. What John needs to decide to start

1. **The 8 strands**, and that strands 6, 7 and 8 wait until Wed 6 Jan. (Recommended.)
2. **Reviewer as a fresh thread per finished piece** (more independent, a little more cost) rather than one standing reviewer thread. (Recommended.)
3. **Daily summary at 07:00 Malaysia time** in the project chat.
4. **Old threads**: each is closed once its strand thread has taken over its open items (nothing lost: memory notes and repo carry over).
5. **Holiday cover**: which days over Christmas and New Year John is around to answer cards and click Save on images (the Visuals strand depends on it most).

Once John says go, the coordinator: writes `docs/standards/` and `docs/decisions.md` from this plan, then starts strands 1 to 5 with their briefs.
