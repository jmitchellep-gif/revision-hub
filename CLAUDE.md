# Cosmos (revision hub)

## Project settings card (docs/BUILD-STANDARDS.md, Part 6)

```
Project:          Cosmos (working name), repo jmitchellep-gif/revision-hub
Type:             app: revision website for students (story on / story off), teacher view later
Course & board:   Pearson Edexcel International GCSE Physics 4PH1 + Science Double Award 4SD0 (physics, Paper 1P). Physics-only content shown to 4PH1 only. Not AQA.
Users & devices:  students 14-16 + teachers (staff demo Mon 4 Jan 2027) · laptops 1470x956, 1280, 1180 (~700 tall) · phones must work; 390 wide checked for question pages (guess)
Delivery:         Git repo (public, GitHub Pages) + push to main after every change. Live hub later: Google Apps Script + school Google Sheet
Old versions:     delete dead ends (Git history keeps the source)
Outputs:          HTML/CSS/JS mock-ups, data as CSV/JSON, plans in docs/ (no slides or worksheets)
Limits:           lesson/slides/pages n/a · pop-ups fit ~700 tall · demo Mon 4 Jan; no student rollout until John says it is complete
Answers on slides: n/a
Red/amber/green:  used for the 5-level confidence scale (red 1-2, amber 3, green 4-5), distinct shades (agreed exception, John 16 Dec)
Theme & palette:  Cosmos night-sky galaxy; Okabe-Ito based, all colours in mockups/lightkeeper/tokens.css + palette.js (style guide section 12 box not filled in yet)
Images:           ChatGPT leads and creates, from a brief that gives purpose and fixed facts; Claude checks; John approves and supplies some media
```

## John's standards (short block from both guides)

```
John's standards: docs/BUILD-STANDARDS.md (how to build) and docs/STYLE-GUIDE.md (how it looks). Read-only: never edit them; send suggestions to John.
Settings: see the project settings card above.
CORE (always):
- Stunning and clean; "nearly right" is not finished. No spills, overlaps, cut-offs or misalignment.
- Colourblind-friendly: colours clearly distinct, a key for any colour meaning, avoid red vs green.
- Consistent within this project: one theme, same words and same control for the same job.
- No AI tells: no explainer/instruction text, filler, gimmicky names, emoji icons or real-looking placeholders.
- Truthful: facts checked, nothing invented shown as real, guesses flagged.
- Physics: stacked nuclide notation; equations on one line; worked calculations aligned on =.
- Plain UK English.
- Do exactly what was asked; extras go in Suggestions; never delete or share without OK for that exact thing.
- Every build: check the real output at real size, then say where files are, what to test and what you guessed. Every few builds, and before staff/students get a version, prompt John to run the full check (all sizes + fresh reviewer).
- No real student data; embargoed papers never public.
FLEXIBLE: John can override any rule, core included, at any time; his current instruction always wins.
DEFAULTS: everything else in the two files is a default. Use it only where this project hasn't decided otherwise. Never change how this project works, or how you work with John, because of a default: list the difference and ask.
```

Order of precedence: what John asks now → this project's own rules (below, plus his decisions recorded in `HANDOVER.md` sections 3 and 4) → core rules → defaults. `HANDOVER.md` is a guide: it never replaces a rule on its own, and rule changes go to John first. Where Cosmos differs from the guides (awaiting John): `docs/guide-conflicts.md`.

## This project's own rules

Kept from the style-guide v4 block this project has worked to since 14 Dec, minus lines that now say the same as a core rule.

- Artwork: Midnight Press for the rocket, its parts, the launch, all artefacts and the site's other illustrations; the Radioactivity Lab's picture style for people, such as on the quote cards, and for everything inside the simulations; real photos where the real thing matters, such as galaxies and nebulae. The galaxy painting on the Map stays (John, 30 Dec; Midnight Press is in `design-collaboration/approved/midnight-press/`). One style per set. Special things look special (frame, finish, number, rarity). Progress visibly grows, not just numbers.
- Start from the jobs; mock up the whole thing at real size before building; match existing parts.
- Clean: no visible instructions (hover names, empty-box hints, small info link only), no decorative emoji or stripes, still by default (except the agreed twinkle on the whole galaxy view).
- Colour: never colour alone (the RAG confidence bands are the agreed exception); never red vs green (use blue/orange); no pale tints carrying meaning; one colour = one meaning; Okabe-Ito; all colours in tokens.css only.
- Button roles: amber = main/start, blue #0072B2 = Done, navy = edit/reset (reset with undo icon), delete soft until a red final confirm, selected = solid navy segment. One obvious main action. Icons with hover names where clear; main action/Done/Delete confirm show words. ~48px targets.
- One editor per thing, opened in place from everywhere; avoid edit modes. Follow-up buttons appear under the mouse; view buttons never move. Click to place as well as drag. Enter/Esc/Ctrl+Z work; show Cmd on Mac, Ctrl elsewhere.
- One pop-up shell, with no × button (John, 17 Dec): it closes on click outside, Esc or Done. The tools drawer opening at the side is a deliberate exception; Cancel left, Done right; title and Done always visible. Undo/Redo side by side, never hidden; Undo instead of "are you sure"; in-app confirm only when saved work would be lost. One saving rule per app. Say what changed in one line.
- Anything you can edit looks subtly clickable (John, 17 Dec): shared classes `.ed` (faint button look) and `.ed-hl` (keeps its own colour) in `mockups/lightkeeper/home.css`, colours `--ed-*` in tokens.css; hover highlight, edit pencil on hover only.
- Hover detail goes alongside the label already on screen, never in a pop-up that covers or repeats it.
- Laptops first: check 1470, 1280, 1180 px with real and empty data. Text sizes from tokens (students 16px+ body). Fast on modest hardware.
- Dates like "Fri 11 Dec"; 24-hour times; sensible sig figs, units with a space.
- Student apps: discovery over scores, earned stays earned, no public ranking, plain list view available.
- Demos use made-up students. Bring a recommendation; one change applied everywhere; end each build with a short "What to test" list.
- Theme: Cosmos night-sky galaxy. Exam board: Edexcel IGCSE 4PH1/4SD0, not AQA.
- Roles (John, 23 Dec): John has final approval, ChatGPT leads on design, Claude leads on development. Design briefs, reviews and approved mock-ups go through `design-collaboration/`. Claude challenges a brief where it has concerns, and builds only what John has approved. For images, ChatGPT leads the creative side: Claude gives the purpose and the facts that can't change, reports problems rather than solutions, and is the second eye (John, 30 Dec).
- Before John sees anything new, it goes through the gate in `docs/standards/common.md` ("The gate") and is checked against his past corrections in `docs/standards/corrections.md` (John, 22 Dec).
- Push to `main` after every change, with a plain-words commit message.
- "Website", never "app", and never "Lightkeeper", in anything students read (the name survives only in folder and code names).
