# Revision hub

**Start with [HANDOVER.md](HANDOVER.md)**: the current overview, decisions, status and plans (16 Dec 2026). Some of this README describes an older mock-up.

A GCSE physics revision hub for Pearson Edexcel International GCSE Physics (4PH1), Double Award. The live hub is a Google Apps Script web app on a Google Sheet. For now, its code history is kept on the teacher's own computer, not in this repository.

This repository holds the design mock-ups. They use made-up student data only.

## mockups/lightkeeper

A clickable mock-up of every view of the student dashboard, in the "Lightkeeper" theme, plus one teacher view. It uses the real 147 Double Award physics spec points and made-up results for one student.

In Lightkeeper, students relight a dark galaxy. Each spec point is a star, and a star lights only from evidence: quiz, sim and exam results, never self-ratings. Lit stars unlock parts for the student's ship (`tech.js`). There are 28 parts, each tied to the physics of its topic. Silver and Gold evidence upgrades a part to Mk II or Mk III. Bonuses change only how the ship looks or what it shows. They never change evidence or lock teacher content away, and there are no leaderboards.

Story mode can be switched off with the pill at the top of the dashboard or in Settings (it is saved in the browser as `lk-game`). With it off, the galaxy map, ship, rewards and story words are hidden, and the dashboard becomes a plain list of topics, spec points, reviews and sims. The student's evidence is the same either way. Add `?story=off` to the address to open it with story mode off.

The galaxy map grows as the student works. Each topic is a coloured branch that grows out from the core, and its spec points light up as stars along it. Only explored space is shown: each branch is charted a little beyond its last lit star, with a dotted frontier leading on into the dark. The view widens as more is explored. When the map opens in the dashboard, it plays the journey so far in about 3 seconds, once per visit and never with reduced motion. "Replay my journey" plays it week by week.

Every section has something you can try, and what you do is saved in this browser only (Settings has a reset button):

- **My confidence** (`#confidence-N`): rate every spec point in a topic on the hub's 5-level scale (1 Not learnt yet, 2 Seen it but can't do it yet, 3 Can do it with notes or help, 4 Can do it from memory, 5 Exam-ready), the same levels as the Sheet's Scale tab. Every change is kept, and the spec point page shows the history.
- **Teaching timeline** (teacher view): set when lessons on each topic started and when the unit was complete. Students see a tag (Not taught yet, Being taught, Unit complete) on My confidence. The History chart marks both dates, and each rating change notes whether it was before lessons, during lessons or after the unit.
- **One at a time**: on a first pass through a topic, My confidence shows one spec point at a time (number, then the next one appears). Students can switch to the whole list.
- **History** (`#history`, `#history-N`): confidence over 12 weeks against results, and a dated list of rating changes and results.
- **Quick quiz** (`#quiz-P7.3`): 3 questions on a spec point; the result is added to its evidence.
- **Exam questions** (`#paper-0`, `#paper-1`, `#paper-2`): exam-style questions written for the mock-up, with a figure, answer boxes, a mark scheme to self-mark against, and results saved per spec point as past-paper evidence.
- **Half-life lab** (`#lab`): a mini sim with 5 questions out of 10; the best score sets the sim stars.
- **Skills drills** (`#drill-eq`, `#drill-units`, `#drill-form`, `#drill-prac`, `#drill-graph`): 4 auto-marked questions each.

Buttons follow one rule: gold is the main next step, navy is any other action, and a sky-blue outline shows what is selected.

To view it, serve the folder and open `index.html`, for example:

    cd mockups/lightkeeper && python3 -m http.server 8000

- `index.html` is the dashboard. Routes: `#bridge`, `#chart`, `#realm-N`, `#star-P7.13`, `#quest`, `#sims`, `#skills`, `#tech` (ship upgrades), `#tech-fus`, `#missions`, `#codex`, `#replay`, `#settings`, `#teacher`.
- `galaxy.html` is the canvas galaxy and hangar. The dashboard embeds it with `?embed=1`. Hashes: `#hangar`, `#unlock-<part id>` (the unlock moment, for example `#unlock-fus`), `#branch-N`, `#earth`, `#replay`. Adding `&rm=1` turns on reduced motion.
- `tech.js` is the tech tree and its unlock rules.
- `data.js` is the made-up student data.
- `img/` holds images from NASA's Nancy Grace Roman Space Telescope. Credit: NASA, STScI, Caltech/IPAC.
- `src/` holds the parts the pages are built from. Edit the parts, then run `sh build.sh` in `src/` to rebuild the pages.
  - `index.html` is `a_head.html`, `b_body.html`, `c_app.js` and `d_demo.js` joined.
  - `galaxy.html` is the files in `src/galaxy/` joined in this order: head, main, ship, hangar, launch, realms, tail.
  - `python3 gen.py` rebuilds `data.js` from `data/master-spec-points.csv`.

## data/master-spec-points.csv

The master spec-point list for biology (4BI1), chemistry (4CH1) and physics (4PH1): 553 statements in all, with Double Award and paper flags. Every statement has an ID that is unique across the three subjects, such as P7.13. It was taken from Pearson's current specifications (Issue 3 or 4, September 2024).

Design and review notes are in the project's design doc, in the "Mock-up strategy" and "Graphics and unlocks" tabs.
