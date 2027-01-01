# Cosmos: project handover

Written 16 Dec 2026. This repository, `jmitchellep-gif/revision-hub`, is the source of truth for the project. It is pushed after every change, so what is on `main` is always the latest version. If this file and an older doc disagree, this file wins. Where a doc in `docs/` is newer than this file (check `git log`), the newer doc wins.

Live site (GitHub Pages, older mock-ups at mockups.html, not linked from the front page): https://jmitchellep-gif.github.io/revision-hub/

---

## 1. What Cosmos is

**Cosmos** (working name) is a revision **website** (always "website", never "app", in anything students read) for **Pearson Edexcel International GCSE Physics**:

- **4PH1**: separate Physics.
- **4SD0**: Science Double Award (physics content on paper 1P only).

The teacher and product owner is **John**, a physics teacher. Every design decision below is his unless marked as a proposal.

The idea: the course is a spiral **galaxy**. Each of the 8 topics is an arm, and each arm holds **stars**. A star is a small group of 2 to 5 related spec points (65 stars cover the 147 Double Award physics spec points). A star brightens through stages as the student **proves** they know its physics. Proof comes from checks, sims and exam questions, never from self-ratings alone. A story layer (a rocket, launch, an observation deck, rewards) wraps around this. Story mode can be switched off, and the site then becomes a plain, infographic-led revision dashboard with the same data underneath.

### Audience

- **Students** (14 to 16, IGCSE Physics, both routes). Laptops first; phones must work.
- **Staff**: a teacher view (minimal so far), plus the staff demo below.
- Separate-Physics-only content is shown **only** to 4PH1 students. Double Award (4SD0) students never see it.

### Dates

| When | What |
| --- | --- |
| **Tue 5 Jan 2027 (fixed)** | Staff demo, part of John's CPD on using AI to build real tools ("not slop"). Staff explore it visually; they don't answer questions. Unfinished areas are signposted "Under construction". |
| ~mid Jan 2027 | Bare-bones student version. |
| ~mid Feb 2027 | Complete site. |

**Demo must-haves for 5 Jan (John):** Home/dashboard to a very high standard; the interactive galaxy finished; the rocket view built; the rocket launch (ideally); some artefacts built and on show. Demo students and "Show me" moments are built (see section 6).

**Working style (John):** he works in creative bursts across many areas at once, on purpose, because that's where his ideas come from. Keep that, but make sure the demo must-haves keep moving alongside.

---

## 2. Architecture

- **Mock-ups (this repo):** static HTML, CSS and JS under `mockups/lightkeeper/`, served by GitHub Pages. All student state is per-browser `localStorage` (keys start `lk-`), so many staff can use the public demo at once. Made-up data only.
- **Planned live hub:** a Google Apps Script web app on one central Google Sheet, behind the school's Google Workspace sign-in, so student data stays in school Workspace. IT approval for Apps Script is done. A first test build (Sheet tabs: Config, Scale, Students, SpecPoints, Ratings and Results append-only, Resources, QuizQuestions, Exams, ExamQuestions, ExamMarks, PPQBank) exists outside this repo. It is not yet wired to the galaxy mock-ups. Planned engineering tasks after the demo: LockService on writes, caching, hosting sims on GitHub Pages with iframe + `postMessage` (origin check), then a pilot (1 class, 1 topic, 2 weeks).
- **No real student data ever goes into Claude or this repo.** Demos use made-up students.
- The old name **"Lightkeeper"** survives in folder names (`mockups/lightkeeper/`), code variables and some docs. It was Claude's name; John dislikes it. Never use it in student-facing text. Code names (`isBright`, `?bright=`, `lk-*` keys) are kept for stability.

---

## 3. Working rules (non-negotiable)

1. **Two master guides (16 Dec):** `docs/BUILD-STANDARDS.md` v1.9 (how things get built, checked and handed over) and `docs/STYLE-GUIDE.md` v4.8 (how things look). Both are John's own, shared by all his projects. Only their 12 core rules apply automatically; everything else in them is a default, and Cosmos's own decisions win over defaults. **Never edit them.** Send suggested changes to John. `CLAUDE.md` carries the project settings card, the short block and the project's own rules; open conflicts are in `docs/guide-conflicts.md`. Highlights: aim for stunning, not tidy; John is colourblind (never colour alone, never red vs green except the agreed RAG exception below, Okabe-Ito, all colours as tokens in `mockups/lightkeeper/tokens.css`); laptops first (check 1470, 1280 and 1180 px); plain UK English; dates like "Fri 11 Dec"; 24-hour times.
2. **RAG exception:** the red/amber/green confidence colours are a conscious exception to "never red vs green". Keep them, always with a second cue (icons ▲■▼ or text).
3. **UI rules (repeated by John):** no unnecessary instruction text or hints (for example no "Show this arm's stars"). Hover detail goes **alongside** the label already on screen, never in a pop-up that covers or repeats it.
4. **Ideation vs build:** when exploring ideas (for example 5 Home concepts), don't be limited by the style guide. Apply it to the idea John picks.
5. **Image workflow:** ChatGPT leads and creates, from a brief that gives purpose and fixed facts; Claude checks; John approves and supplies some media.
6. **Physical honesty in visuals:** diffraction spikes come from the camera, so every spike shares one orientation. Instruments only appear where they make physical sense.
7. **Story text:** real, verified quotes only, with sources. If John's own words are used, **John writes them himself**. No AI-written story text.
8. **No spoilers** in book excerpts or quote cards. Whole scenes beat one-liners; a card may scroll.
9. **Exam-safe names:** star stage names must not teach anything wrong that a student might write in an exam (this is why "Young star" was rejected).
10. **Embargoed exam papers never go on GitHub.** Everything else (released papers' question data, the exam report minus embargoed sections, the teacher summary) may be in this public repo (John, 16 Dec). Embargoed series: every 2026 series, June and November 2026 (`IG-PH-*-26xx`, `-R` variants). Nov 2025 (`2511`) may be included (John, 29 Dec).
11. **Copyright media:** John has chosen to host some in-copyright media here (for example Sagan's Pale Blue Dot reading) for his own and staff access, knowing the repo is public. He supplies those files.
12. **Push after every change** to `main`. Commit messages say what changed in plain words.
13. **Equations are never recalled.** Students get Pearson's equation sheet; the site's copy must match it exactly.
14. **Do exactly what was asked, and bring a recommendation.** End each build with a short "What to test" list.

---

## 4. Key decisions and why

All by John, 7 to 16 Dec 2026.

### Course model

| Decision | Why |
| --- | --- |
| Spec points are grouped into **65 stars** (2 to 5 points each, within sub-topics); stars are the main unit for the map, checks, exam questions and sims, with per-point data kept underneath. | 147 single points is too many to show or test one by one; groups match how content is taught. |
| 23 Dec: *Detection and background radiation* (S54) joined *Alpha, beta and gamma* (S52), so there are now **64 shared stars plus 17 Physics-only, 81 in all**. | John: combine them, because the two simulations looked the same. |
| Master spec list comes from the **current Pearson specs** (Issue 4, Sept 2024) for physics, chemistry and biology (`data/master-spec-points.csv`, 553 statements, IDs unique across subjects such as P7.13). Physics is built first; other subjects stay switched off. | The old tracker was out of date; unique IDs let all three sciences share one system later. |
| Each point has **official wording** and **student wording** ("Key idea" + "What this means", without giving the answer). | Students need plain wording; full answer notes would just get copied as revision notes, so those are teacher-only. |
| **Star stages:** Nebula → Protostar → Igniting star → Main-sequence star. **Fading** is the review flag. | Exam-safe, physically real sequence. "Young star" was dropped in case students wrote it in an exam. Igniting star must look clearly different from main-sequence (small, soft, warm, no spikes). |
| **Confidence:** one 5-level scale everywhere: 1 Can't do it yet, 2 Can do parts of it, 3 Can do it with notes or help, 4 Can do it from memory, 5 Exam-ready. RAG bands red 1–2, amber 3, green 4–5. Rate per star; amber or "Not sure, show me the points" expands to per-point ratings. All past ratings kept. | One scale avoids confusion; rating per star keeps it quick, with detail only where unsure. Quizzes confirm or overturn ratings. |
| **One editable target grade** (1–9). It sets game thresholds, starting points and next-step priorities. It **never changes real scores** (60% shows as 60%; teacher view is always real). Lowering = warning + teacher flag; raising = light confirm. The site never suggests a grade. Clear entry dialog says it is not a prediction. | Lets stretch and support differ without a visible "easy track" or distorted data. |
| **Profile:** name, class, route (4PH1/4SD0), exam board, target grade, story switch, "I get extra time" (self-ticked, 25% assumed). Route + board shown in the top bar. | Route controls content; extra time needs no teacher gate because there is no motive to cheat. |

### Revision activities

| Decision | Why |
| --- | --- |
| **Star check** (one name only): questions from that star only. The check is 10 questions, in the star's simulation where it has a test of its own; a 5-question quick check comes afterwards (John, 24 Dec). Stop early once a pass is impossible. | Short, focused retrieval; interleaving is kept for topic reviews. |
| Failed check → learning mode → Star check at the end; a pass relights **at once** but fades within 24 h; a fresh **next-day** check makes it stick. Always worded positively ("Lit! One more look tomorrow keeps it bright."), never as a penalty. | Delayed retrieval is what makes learning stick (spacing effect). |
| Rewards pay for **rescues** (fail, fix, pass the delayed check), never for re-checking stars that are already bright and not due. | Stops quiz farming. |
| **Spot the error** is a core activity (flawed calculation, wrong explanation, mislabelled diagram, misconception, wrong graph). Asks for the *first* mistake. | John and his students enjoy it; it targets common exam errors. |
| **Topic review:** always available and can light dark stars, but much harder: one own question per spec point + about twice as many marks from exam parts, no hints, ~40 min, **compulsory timer** (~1 min per mark, unanswered = 0). Pass mark follows target grade. | A genuine bypass for strong students without being an easy route. |
| **One timer** in the site: compulsory in topic reviews, optional for exam questions. | Exam timing practice without pressure everywhere. |
| Home gives **one clear next step** from the data, plus two "Or" options. | Students should be able to just go straight through. |
| Question-writing rules (from the Radioactivity pool): MCQs not guessable from option patterns; multi-part questions don't give away earlier parts; nuclear equations never break across lines; spelling tolerance with "Did you mean X?" for sound-alikes but never for confusable physics words; every listed wrong answer carries specific feedback; easier/medium/harder versions are separate questions. At least 50 presentable versions per star. | John spotted guessable patterns early; end-of-topic tests also draw from these banks. |

### Exam questions

| Decision | Why |
| --- | --- |
| Real past-paper parts (released papers only) with mark schemes, examiner comments and error types are the core of exam practice. | The past-paper analysis shows where marks are lost. |
| Marking is a **learning activity**, but guidance must never get in the way: one toggle labelled **"Guided"**, on every marking screen, remembered per student. Off = tick boxes + Done. | Students don't mark well alone, but forced steps annoy them. |
| AI marking: later, not now. Drawing answers: on paper. | Scope. |
| Skill-tagging of the question bank was handed to a separate project (`data/exam/skill-tags/HANDOVER-NOTES.md`). | Scope. |

### Core skills

| Decision | Why |
| --- | --- |
| **Four core skills:** S1 Calculations, S2 Data and graphs, S3 Practical skills, S4 Exam technique (includes Precise language and command words). The earlier 15 skills are now topics inside them. Skill spec points S1.1–S4.9 in `data/skill-spec-points.csv`. | Four is graspable; the exam analysis shows these skills carry many marks. |
| Each skill topic is a **rung ladder**; every rung has Learn (rule + hook, worked example, recognise, spot the error, do it) or a thorough Test that lets strong students skip ahead. An adaptive diagnostic suggests starting points only. Mk I / Mk II / Mk III levels. | Build from real basics, let the able skip, protect test integrity. |
| **Core skills brighten the galaxy CORE from day one**; **core ignition** (all arms finished) is the finale. | Avoids a jarring switch from "skills build the rocket" to "skills light the core". Arms = content, core = skills. |
| Command words are taught as lessons; a small hint appears in Learn mode only, never in tests. Key terms appear in feedback after answers, never as a lookup during questions. | Retrieval, not lookup. |
| GCSE scope only (axes usually printed, titles never tested; scale choice is examined). | Matches the exam, not KS3. |

### Story, rocket and Home

| Decision | Why |
| --- | --- |
| **Before launch, Home is an Earth night scene:** the rocket being built on the pad, a ground telescope giving a **grainy** galaxy view, and a hand-drawn-style **star chart** (white points on black, no colour). Nothing is gated: every arm is open from day one. | Honest reason for blur (seeing through air); colour is saved for the shutters moment. |
| **Rocket: 15 parts from setup and first-try admin tasks** (profile + target, course + board, rate every star, find a spec point, use the equation sheet, use the calculator, explore a topic arm, set exam dates, open a sim, mark an exam question, Spot the error, look through the telescope, a core-skill rung, a Star check, weekly revision times). A first try counts, never a pass mark. | Fast early wins that teach students their way around the site. |
| **Fuel (John, 24 Dec):** launch needs all 15 parts plus full tanks. Each lit star adds fuel, and **15 stars in any topics** fill the tanks, shown as "9 of 15 stars". No topic or fading rule. | Keeps students grounded for about 2–3 weeks of real revision (John likes them being grounded a while). |
| Telescope upgrades on Earth at whichever comes first: 7 stars or 4 parts / 13 stars or 8 parts / 20 stars or 12 parts. Each raises clarity and slightly magnification. | All three always arrive before launch. |
| The rocket is a **predicted future Starship** (John, 22 Dec), 150 m tall: an 80 m booster and a 70 m ship. The ship has flaps, and heat tiles on one side only (John, 1 Jan: keep them, though it never returns to Earth). Background is a flat, stylised pre-dawn scene, not photoreal. **No outside add-ons** (mirrors, dishes, antennae); comms are flush panels; telescope is inside the nose. In-space views show the upper stage only. | Physical honesty and a clean look. |
| **After launch the student is on board**; Home becomes the ship's **observation deck**, with real spaceship styling (**no wood**). One tall rounded window on the nose side, heavy vertical centre bar, riveted frame, shutters folding up/down. Inside and outside views must show the same room. | Story continuity. |
| Launch and **shutters opening are two separate moments.** The shutters open after launch when the student has **one topic fully lit and passes its timed topic review**. **Pale Blue Dot** (Voyager 1) plays first, with Sagan's reading over that image only, then the sharp, colour galaxy. | Opening the window is a real achievement; the Sagan text is about Earth, so it never plays over the galaxy. |
| **Propulsion ladder** after launch (chemical → ion → solar sail → fusion → relativistic drive (replaced warp, John 22 Dec), badged Real / Theoretical / "allowed by known physics, but nobody can build one") unlocks set **destinations only**: each is a ~1-minute visit with a real image, 2–3 lines of physics and an optional evidence question. It **never gates revision**. | Reward without a side game. |
| Ship interior improves through artefacts and rewards after launch. | Skills now drive the core instead. |
| **Constellations dropped.** When every star on an arm is at the top stage, the whole arm goes to **full brightness**. Twinkle on the whole galaxy view; still when focused. Clicking an arm **focuses** it: the arm turns to hang down from the core (core at top), others mute, and its stars are listed down the side with leader lines. Finishing an arm plays **wave + flare**; finishing everything plays **core ignition**. | Lines bunched stars and hid steady progress. |
| **Opening quote:** Sarah Williams, "The Old Astronomer" (1867): "Though my soul may set in darkness, it will rise in perfect light; / I have loved the stars too fondly to be fearful of the night." It becomes the student's first collected card. | John's pick; public domain. |
| **Quote cards** come in running themed sets (themes and number **not decided yet**), revealed by a physical **pack-opening** animation. Current Radioactivity set "Looking up" (Wilde, Van Gogh, Feynman, Sagan, Cox) is a placeholder. | Sets that tell a story together are more collectable. |
| Story mode off = no game, no rewards shown (still tracked), plain stage words. | Some students and staff want a plain tool. |

### Tools and rewards

| Decision | Why |
| --- | --- |
| **Only 3 tools:** Calculator, **Equations** (must match Pearson's 4PH1 equation list exactly, wording and formatting; our Units and prefixes is a tab inside), **Specification** (views: grouped by star (default), simplified, Edexcel wording; editable ratings beside each). Rule: a tool = something students have in the exam, or a map of the course. Tools are always available inside tasks, never unlocked. | Mirrors exam conditions. |
| Three reward kinds: structured completion, named achievements, semi-random surprises. Evidence only. Earned stays earned. No leaderboards. | Motivation without farming or comparison. |
| **8 reward books** (one per arm, arriving at about half the arm's stars lit), opening to a chosen passage: Hitchhiker's, All Systems Red, The Martian, We Are Legion, Ender's Game, HPMOR, Prelude to Foundation, Northern Lights. Covers look like real hardcover bindings (no dust jackets). In-copyright passages are not stored in the repo. | Reading for pleasure; passages chosen to make students want to read. |
| **8 plinth artefacts**, one per arm, when all its stars are lit (Apollo 15 hammer + feather, Tesla coil, Voyager Golden Record, Parker heat shield, Trieste depth gauge, lodestone compass, Curie notebook, Galileo telescope). Plinth light grows with the arm's top-stage share; sim results show as gems on the plinth front (gold at 10/10). | Visible, physical progress. |
| Discoveries are objects found in our galaxy, viewed on the map. | Keeps rewards in-world. |

### Focus

| Decision | Why |
| --- | --- |
| **Radioactivity is the first end-to-end topic.** | Its simulation (the Radioactivity Lab) is the only complete one. |
| The lab's sections don't line up with our stars. **Realigning the lab to the stars comes after the demo.** For now each star page links to the whole relevant lab section. | Not worth the risk before 5 Jan. |

---

## 5. Build status (16 Dec 2026)

The status map (`docs/status-map/index.html`, live on Pages) gives % per area; last snapshot ~54% overall, ~63 decisions waiting. Rough picture:

| Area | State |
| --- | --- |
| Galaxy map (`map.html`) | Strong. Fitted spiral arms, stars on each arm's brightest ridge, focus view, twinkle, wave+flare and core-ignition moments, finished-arm brightness. Core brightness from skills **not drawn yet**. |
| Star chart (`chart.html`) | Built: night look, layers (Arms, Stars, Topics, Star names, Spec points). |
| Earth Home (`home-7.html`) | Earth night scene (Gemini plate `img/home/earth-night-v1.jpg`) is the default; plinths, telescope → grainy map, field cabin = collection and tools. Deck version exists with a stand-in image. Awaiting John's layout OK, then upscale. |
| Story-off Home, replaced on 24 Dec by the student dashboard (`mockups/student/dashboard.html`); `home-plain.html` forwards there | v4: left rail, Today, topic rings, "Proved in exams", exam practice, sims, core skills. John said earlier versions showed the wrong info; v4 follows his list. |
| Rocket view (`rocket.html`) | Built: task list builds parts, tower plaques, fuel gauge, demo states, launch sequence. Uses Starship cutaway art. |
| Launch | Sequence wired, but **stills show the old rocket** (redo needed). |
| Radioactivity pathway | Topic map + 9 star pages (`topic/radioactivity.html`); Star check pool complete (339 items, 546 versions, all 9 stars, tests pass); links from Home, map and chart. Still to do: Learn cards per spec point, lab deep links, Spot-the-error practice set, guided marking screen. |
| Simulation labs (22 Dec) | Radioactivity, Forces and the first section of Electricity are in `mockups/lightkeeper/sims/`; order, status and how to build one: `docs/labs-plan.md`. |
| Quote cards (`quote-cards.html`) | Pack-opening demo built; art and set themes placeholders. |
| Books (`book-open.html`) | Covers + spines done; opening animation built. Prelude cover still reuses Foundation. |
| Profile, tools | `profile.js`, `tools.js` built (equation sheet copied from Pearson's booklet). |
| Planner (`planner.html`) | Mock-up, awaiting John's review. |
| Demo students + moments | Built: `student.js` (Sam new, Chloe term 1, Leo launched, Maya exam-ready, plus Ella (student=evidence, only from the dashboard); Chloe, Leo and Maya have the same stars as on the dashboard), Demo tab on every page, `moment.html` (opening, shutters). |
| Core skills builder | Plan + ladders written (docs); no UI yet. |
| Exam question hub | Plan in design doc; not built. Bank data in `data/exam/`. |
| Teacher view, Sheet wiring, LockService, caching, sim hosting, pilot | Not started (after the demo). |

### In flight right now

1. **Radioactivity pathway**: finishing star pages (Learn cards, lab links, marking).
2. **Observation deck redesign in Gemini** (chat "Spacecraft Observation Deck"): interior first, then the exterior hero, in one chat, real spaceship look, no wood. Hit Gemini's usage limit on 16 Dec.
3. **Rocket exterior redo**: once the deck chat is done, redo the pad cutaway nose and launch stills in that same chat so window and room match.
4. **Stage-label comparison**: SETTLED: John chose "under the name" (21 Dec).
5. **Card art**: Gemini frame + card back + pack art, then ChatGPT upscale. Set themes decided (John, 16 Dec): 3 running sets of about 8, Looking up, Discoverers, Leaving Earth (draft in `docs/quote-sets.md`).
6. **Old launch stills** (`img/rocket/l1`–`l7`) show the pre-Starship rocket: to replace.

### Open questions for John (main ones)

- Earth Home and deck layout OK before final art.
- Target-grade thresholds per grade (proposed: Igniting 40+5(t−6), Main-sequence 70+5(t−6), clamped).
- Star check pass mark by target (proposed 60/70/80%).
- Review timing ladder (proposed 1/7/14/30/60/90 days, cap 2 checks/day suggested).
- Shutters/"every star lit" finale details; 100% completion reward.
- Revision planner review; core skills rung details; exam hub's 14 decisions.
- Full list: design doc tab "Decisions to make" (below) and the status map.

---

## 6. Plans: what's next

**To 5 Jan (demo):**
1. Home (Earth scene and deck) to a very high standard; final art via Gemini → ChatGPT upscale.
2. Galaxy: draw core brightness from skills; settle stage labels.
3. Rocket view polish; launch with new Starship stills; shutters moment with Pale Blue Dot.
4. Some artefacts and a card set on show.
5. Radioactivity shown end to end with the demo students.
6. Unbuilt areas reachable with "Under construction" cards. Optional "How this was built" page.

**6 Jan to ~mid Jan (bare-bones student version):** wire to the Google Sheet (ratings, results, Star checks); exam question hub with released, figure-free parts; LockService and caching; Star check pools for more topics; teacher view minimum; pilot with one class.

**To ~mid Feb (complete):** all 8 topics' question pools; core skills builder (start with the Data and graphs ladder); realign the Radioactivity Lab to stars and add deep links (`#sim=..&mode=..`); host sims on Pages; rewards schedule, books, cards, discoveries; planner; figures for exam parts; polish and accessibility checks.

---

## 7. File map

```
HANDOVER.md            this file
README.md              short overview, points here
CLAUDE.md              settings card + short rules for AI agents (points to both guides)
index.html             front page on GitHub Pages: student website and teacher website
docs/
  BUILD-STANDARDS.md   John's build standards v1.9: MASTER, never edit
  STYLE-GUIDE.md       John's style guide v4.8: MASTER, never edit
  guide-conflicts.md   Cosmos rules that differ from the two guides, awaiting John
  workstreams.md       parallel workstreams plan (awaiting John's OK)
  rocket-plan.md       rocket, fuel, launch, shutters, propulsion ladder
  rewards-plan.md      reward kinds, stages, books, artefacts
  revision-activities-plan.md  Star checks, rescues, topic reviews, timing
  core-skills-plan.md, skill-ladders.md  core skills and rung ladders
  story.md             quotes, sources, opening
  welcome-and-why.md   welcome text + "Why it's built this way" cards
  constellations/      finished-arm notes (constellations dropped)
  status-map/          spider status map (% per area, decisions, demo band)
  IMAGES-TO-REPLACE.md placeholder images still to replace
data/
  master-spec-points.csv       553 spec statements (B, C, P), unique IDs
  skill-spec-points*.csv       core-skill spec points (S1–S4) + old-to-new map
  questions/radioactivity.json Star check pool (format rules in its README)
  exam/                        released-paper question bank (bank/*.json, parts_index.csv),
                               exam report (embargoed parts removed), teacher summary PDF,
                               skill-tags drafts (not final)
mockups/lightkeeper/   the site mock-ups (folder name is historical)
  home-7.html          story Home (Earth scene default; ?launched=1 deck)
  home-plain.html      forwards to ../student/dashboard.html (story-off Home)
  map.html             colour galaxy (focus, moments, ?see=1 grainy, ?celebrate=)
  chart.html           pre-launch star chart
  rocket.html          rocket build + launch
  moment.html          ?m=opening, ?m=shutters
  topic/radioactivity.html  topic map + star pages
  questions/           Star check review page + marking engine (mark.js)
  quote-cards.html, book-open.html, planner.html, task-demo.html
  index.html           earlier full dashboard v2 (Observatory, tool chest)
  home.js, home-charts.js, home-plan.js, home.css   shared Home code
  src/gen.py           rebuilds data.js from data/master-spec-points.csv
  student.js           demo students (?student=new|discovering|halfway|ready)
  profile.js, tools.js, stars.js, galaxy-layout.js, tokens.css (all colours)
  img/                 art: rocket/, home/, moments/, quotes/, books/, artefacts/, disc/
mockups/brainstorm/    early map/unlock concepts and star groupings (star-groups.csv)
tools/                 generators: galaxy/ (arm map fit), questions/ (build + tests), topic/
```

### Useful commands

```
python3 -m http.server 8000            # from repo root, then open /index.html
node tools/questions/test-questions.js # Star check pool tests
node tools/questions/check-layout.js   # layout check (Playwright, server on :8765)
python3 tools/questions/build_radioactivity.py  # rebuild the Radioactivity pool
```

---

## 8. Other sources

- **Design doc** (main planning document, tabs: Decisions to make, Rocket plan, Story, Welcome and why, Core skills builder + Skill ladders + Skill spec points, Rewards plan, Book excerpts, Revision activities, Revision planner, Exam question hub, Observatory room art, Graphics and unlocks): https://claude.ai/artifact/4XvHbxJCKqaGNwV9zpKqVX (private to John; repo copies in `docs/` where they exist).
- **Status map**: `docs/status-map/index.html`.
- Exam analysis: `data/exam/4PH1-past-papers-full-report.md` and the teacher summary PDF.
