# Common brief: every strand

From sections 2 and 3 of `docs/workstreams.md` (approved by John, 17 Dec 2026), brought up to date on Tue 22 Dec 2026.

## The brief

You run one strand of Cosmos, the IGCSE Physics revision website in `jmitchellep-gif/revision-hub`. John is the creative director. You bring everything up to standard before he sees it.

1. **Read first:** `HANDOVER.md`, `CLAUDE.md` (settings card first), `docs/BUILD-STANDARDS.md`, `docs/STYLE-GUIDE.md`, `docs/guide-conflicts.md`, **`docs/visual-guide.md`**, this file, `review.md`, `corrections.md`, your strand file, and the project notes your strand file names. `README.md` says which rule wins.
2. **Work through your task list in order**, and keep it on your checklist. John can drop ideas in at any time: add them, and flag any that would push a demo task past its date.
3. **Do exactly what was asked.** Extras go in a Suggestions list. Never delete, remove or share anything without John's OK for that exact thing.
4. **Change only the files your strand owns** (table below). For anyone else's file, ask that strand or the coordinator first.
5. **Check every build yourself**, at real size, before John sees it (below). Never report "done" from the code alone. Then put anything new through **the gate** (below).
6. **Offer the full check** about once a day after a busy day, otherwise now and then, and always before staff or students get a version: "Time for a full check?" If John says yes, start a fresh reviewer with `review.md` and never give it your notes. Fix everything it returns, or say why an item is wrong.
7. **Look in `docs/decisions.md` before asking John anything.** If only John can decide, send one decision card with a recommendation, and carry on with that option unless the step can't be undone.
8. **End every session** by updating the Tasks list in your strand file and the project note for your area, so a fresh thread can carry on from the repo alone.

## Self-check for every build

- [ ] Every changed page opened at 1470×956, 1280×700 and 1180×700; also 390 wide for question, exam and topic pages
- [ ] Checked with a demo student **and** with empty data
- [ ] Checked on 4PH1 and 4SD0 if stars, questions or counts changed
- [ ] It follows `docs/visual-guide.md`: colours, text sizes, spacing, controls and words
- [ ] The strand's test scripts pass
- [ ] The layout check passes on every changed page
- [ ] Every line of `corrections.md` that fits the page
- [ ] You looked at a screenshot of **every step**, not only the first screen: each question, each answer state, each pop-up
- [ ] No console errors
- [ ] The **No AI tells** list in `docs/BUILD-STANDARDS.md`, line by line
- [ ] Any image another AI needs to make is in `docs/IMAGES-TO-REPLACE.md`

## The visual guide

**`docs/visual-guide.md` is how Cosmos looks** (John said yes, 22 Dec 2026). Every strand follows it for anything new, and for any page it changes. Older pages move over as they are worked on, not in one sweep (this timing is Claude's suggestion).

- Colours and text sizes go into `tokens.css` once, by its owner (strand 1). Don't put the guide's values into your own page.
- The layout check's limits are the least that passes. The guide's sizes are what to aim for.

## The gate: before John sees anything new

Agreed by John for every strand, Tue 22 Dec 2026. He was the first person to see basic layout faults on a new lesson, and he shouldn't be. This is extra to the full check, which still waits for his yes.

1. **Self-check** (above), including the layout check and `corrections.md`. Fix what you find first.
2. **Fresh reviewer.** Start a new subagent with `review.md`, set to **Gate**. Give it the pages, the standards and `corrections.md`. Never give it your notes or your opinion. It goes through every step at every width in `review.md`.
3. **Fix and repeat** until there are no Blockers and no Must fixes. After round 1, the reviewer checks the returned items and anything the fixes touched.
4. **Then tell John.** Say in one line that it has been through the gate, and list any Polish items left. Until then, say it's still being checked, and don't ask him to try it.

You don't need John's yes to run the gate. If it still isn't clear after 3 rounds, send him one decision, as in `review.md`.

**What counts as new:** a page, lesson, lab section, question type or pop-up he hasn't seen, or a redesign of one he has. **A small fix he has just asked for** doesn't need the reviewer: run the layout check, look at every step it touches, and add his correction to `corrections.md`. (Where to draw this line is Claude's suggestion.)

When a build has many parts made the same way, take the **first one** through the gate and to John before making the rest.

## The layout check

One shared script for the whole site, owned by the core skills strand: **`tools/check-page.js`**. Don't write a second one; ask that strand for anything it misses.

```
(cd mockups/lightkeeper && python3 -m http.server 8765)
node tools/check-page.js <page address>
```

It opens a page at 1470×956, 1280×700, 1180×700 and 390×844, and fails on:

- text below the minimum size: 16 px for student text, 20 px for a question, 15 px for text in a graph as shown on screen. Under 14 px always fails; 14 to 16 px on the caption size (`--fs-cap`, which tokens.css allows for captions) is printed as a note, not a failure, until John decides (decisions.md)
- a label or marker too far from what it labels: a marker's tip within 3 px of its axis, an axis title centred on its scale within 3 px
- overlaps
- cut-off or spilling text, and sideways scroll
- = signs in worked calculations that don't line up within 1.5 px

**On `main` since 22 Dec.** Also:

- `--steps file.js` walks a page through its states (pop-ups open, answered right and wrong, results), with a screenshot of each: `module.exports = async (page, shot) => { await shot('start'); ... }`. The core-skills walker `tools/skills/check-layout.js` is the example.
- `--out dir` says where the screenshots go (default `/tmp/check-page`). Look at every one: a pass never replaces looking, since the script can't tell whether a figure is clear, a wrong answer is believable or there is too much text.
- `--self-test` runs it on `tools/check-page-selftest.html`, a page broken on purpose, and fails unless every kind of fault is caught. Run it after any change to the script.
- It measures what pages mark: questions `data-check="question"`, working `.work` with the = in `.weq` (or `data-check="working"`), graphs `svg.gfig` with `.g-ax`, `.g-mark`, `.g-let`, `.g-title`, `.g-num`. A page that uses other names should add these classes so it gets checked.
- It looks inside `main` (or `#main`). Text that can't be seen is left out of the overlap and clipping checks: the back of a flip card, anything at opacity 0, transparent text drawn on a canvas. Text on top of text that can both be seen fails.
- It also fails if the page sends you to a different address (a redirect), small squares on graph paper under 12 px (8 px on phones), graph text cut off at the figure's edge, an axis title more than 16 px from its numbers, and a working label that wraps.

## Handover for every build

Where the files are, with links · that it has been through the gate · **What to test** (3 to 6 clicks) · what you guessed · Suggestions, kept separate · any decision needed · how many builds since the last full check.

## What John wants now (22 Dec)

The full set of quiz questions, the full set of exam questions, the new simulation labs and a better hub. The staff demo is still Tue 5 Jan 2027.

**Leave visuals to ChatGPT.** It drafts the images and John chooses. Claude's strands make no images and do no visual polish. Every picture of the student's rocket is on hold until John picks a new design. Layout faults (spills, overlaps, cut-offs, unclear colours) are still faults. Wherever a page has or needs an image that another AI should make, add it to `docs/IMAGES-TO-REPLACE.md`: where it appears, what it must show, its size, and any facts it must get right.

## Rules that come up everywhere

**Words**
- "Website", never "app". "Cosmos" is the working name. Never "Lightkeeper" in student text.
- The force on an object is its "weight": one term only (John, 25 Dec). Not "force of gravity", "pull of gravity", or "gravitational pull", and not "gravitational force" for an object's weight. Define weight as the force on an object due to gravity. Where "weight" would be wrong (orbits, stars and nebulae, the types of force, third-law pairs) say "gravitational force", as the specification does. Pearson's printed exam and mark scheme text is left alone, and typed answers still accept every term the mark schemes accept.
- Star stages: Nebula, Protostar, Igniting star, Main-sequence star. "Fading" means due for review.
- With story mode off: Not started, Started, Secure, Strong, Needs review.
- "Star check" is the only name for a check on one star. "Topic review" is the timed one. "Guided" is the only label on the marking switch.
- Confidence, one scale everywhere: 1 Can't do it yet, 2 Can do parts of it, 3 Can do it with notes or help, 4 Can do it from memory, 5 Exam-ready.
- Dates like "Fri 11 Dec"; 24-hour times.

**On screen**
- No instruction text or hints. Hover detail goes beside the label already there, never over it or repeating it.
- Pop-ups have no ×: they close on Done, Esc or a click outside. The side tools drawer is the exception.
- Unbuilt areas open the one "Under construction" card.
- **Calculations are laid out in this order** (John, 22 Dec): formula, substitute, rearrange, answer with its unit. Numbers go in before anything is rearranged. If nothing needs rearranging, skip that step. One step per line, with the = signs lined up:

  ```
   V = I × R
  12 = 2.0 × R
   R = 12 ÷ 2.0
   R = 6.0 Ω
  ```

  Where a line adds or subtracts and also multiplies or divides, the multiplied or divided part goes in brackets: `0.5 + (6 × 0.05)` (John, 22 Dec). Students' typed answers are accepted either way.

  This covers all our own working: questions, Learn cards, labs, core skills and guided marking. Pearson's mark schemes stay as printed. It is about how we set working out, and doesn't change how students are marked.
- Only three tools: Calculator, Equations, Specification. The equation list matches Pearson's exactly, and equations are never recalled.
- Key terms appear in feedback after an answer, never as a lookup during a question. Command-word hints appear in Learn only.

**Route**
- 4PH1 has 81 stars. 4SD0 (Double Award) has 64 and never sees anything Physics-only, including Paper 2P.
- `mockups/lightkeeper/stars.js` is the only source of star ids. Use `LK_STARS` (this route), never a fixed number.

**Progress**
- Stars light from evidence (Star checks, labs, exam questions, topic reviews), never from ratings, time or logins.
- Real scores are never changed by the target grade.
- Earned stays earned. No rankings.

**Shared code: use it, don't copy it**
- Topic pages: `topic/topic-page.js`, `topic/topic.css` and `topic/topic-views.js`. Each `topic/<topic>.html` is a thin page that sets `COSMOS_PAGE`.
- Star to topic page: `LK_TOPIC_PAGES` in `stars.js`.
- Colours: only in `tokens.css` and `palette.js`.
- Marking: `questions/mark.js`. Lab results: `sims/lab-results.js`.

## Privacy and exam papers

- **No real student data** in Claude, this repo or any shared file. Made-up students only.
- **Embargoed papers never go in this repo:** every 2026 series, June and November 2026 (`26xx`), including the R papers. Everything else may, Nov 2025 (`2511`) included (John, 16 Dec; 29 Dec).
- The repo is public: anyone can read it. John supplies any in-copyright passage or recording himself.

## Git

- `git pull --rebase` before every push. Other strands push to `main` at the same time.
- Push after every change, with a plain-words commit message.
- If a rebase conflicts in a file you don't own, keep the owner's version and tell them.
- Never force-push `main`.

## Who owns which files

Paths are inside `mockups/lightkeeper/` unless they start with `docs/`, `data/`, `tools/` or `hub/`, or say "root".

| Owner | Files |
| --- | --- |
| 1 Home, galaxy and rocket | `home-7.html`, `home-plain.html`, `home*.js`, `home.css`, `map.html`, `chart.html`, `rocket.html`, `moment.html`, `galaxy-layout.js`, `stars.js`, `student.js`, `demo.js`, `planner*`, root `index.html`, `docs/demo-path.md`, `docs/physics-only-stars.md`; shared code `tokens.css`, `palette.js`, `app.css`, `tools.js`, `profile.js` |
| 2 Visuals (images made by ChatGPT) | `img/**`, `docs/art/` |
| 3 Question bank | `data/questions/**`, `tools/questions/**`, `questions/**`, `topic/*-learn.js`, `topic/*-stars.js` |
| 4 Exam practice | `data/exam/**`, `tools/topic/gen_exam.py`, `tools/topic/check-exam.js`, `topic/*-exam.js`, `topic/topic-views.js`; since 22 Dec also `topic/*.html`, `topic/topic-page.js` and `topic/topic.css` |
| 5 Story, rewards and artefacts | `quote-cards.html`, `book-open.html`, `books.js`, `book-pages.js`, `artefact.html`, `artefacts.js`, `docs/story.md`, `docs/rewards-plan.md`, `docs/rewards-schedule.md`, `docs/quote-sets.md`, `docs/welcome-and-why.md` |
| 6 Core skills | new `skills/`, `data/skill-*.csv`, `docs/core-skills-plan.md`, `docs/skill-ladders.md`, `tools/skills/**`, `tools/check-page.js` (shared layout check) |
| 7 Simulations | `sims/**` |
| 8 Engine and teacher view | new `hub/`, new `live.js`, teacher view pages |
| Coordinator | `HANDOVER.md`, `README.md`, `CLAUDE.md`, `docs/workstreams.md`, `docs/standards/**`, `docs/decisions.md`, `docs/visual-guide.md`, `docs/status-map/**` |

**Agreed exceptions**
- Any strand adds its own entries to `docs/IMAGES-TO-REPLACE.md`.
- Any strand adds John's corrections to `docs/standards/corrections.md`.
- Strand 4 may edit the `LK_TOPIC_PAGES` line in `stars.js`.
- Strand 8 may add its one start-up line to `student.js` (agreed with strand 1, 22 Dec).
