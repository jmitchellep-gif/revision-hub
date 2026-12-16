# Cosmos (revision hub)

## Project settings card (docs/BUILD-STANDARDS.md, Part 6)

```
Project:          Cosmos (working name), repo jmitchellep-gif/revision-hub
Type:             app: revision website for students (story on / story off), teacher view later
Course & board:   Pearson Edexcel International GCSE Physics 4PH1 + Science Double Award 4SD0 (physics, Paper 1P). Physics-only content shown to 4PH1 only. Not AQA.
Users & devices:  students 14-16 + teachers (staff demo Tue 5 Jan 2027) · laptops 1470x956, 1280, 1180 (~700 tall) · phones must work; 390 wide checked for question pages (guess)
Delivery:         Git repo (public, GitHub Pages) + push to main after every change. Live hub later: Google Apps Script + school Google Sheet
Old versions:     delete dead ends (Git history keeps the source)
Outputs:          HTML/CSS/JS mock-ups, data as CSV/JSON, plans in docs/ (no slides or worksheets)
Limits:           lesson/slides/pages n/a · pop-ups fit ~700 tall · demo 5 Jan, bare-bones mid Jan, complete mid Feb
Answers on slides: n/a
Red/amber/green:  used for the 5-level confidence scale (red 1-2, amber 3, green 4-5), distinct shades (agreed exception, John 16 Dec)
Theme:            Cosmos night-sky galaxy; colours in mockups/lightkeeper/tokens.css + palette.js (style guide section 12 box not filled in yet)
Images:           Claude mocks the layout in code → Gemini creates → ChatGPT upscales; John supplies some media
```

Open conflicts between these guides and earlier project rules, awaiting John: `docs/guide-conflicts.md`. Project decisions and agreed exceptions: `HANDOVER.md` (sections 3 and 4).

## How to build (short block from docs/BUILD-STANDARDS.md)

```
Follow docs/BUILD-STANDARDS.md (how to build) and docs/STYLE-GUIDE.md (how it looks).
Settings: see the project settings card above.
- John is the creative director; Claude brings everything up to standard before he sees it.
- Read every supplied file first and list what each covers. Ask all questions once, numbered, with best guesses. Build only on "go".
- Do exactly what was asked; extras go in a Suggestions list. Never delete or share without OK for that exact thing.
- Before handing over: screenshot the exact file at 1470/1280/1180 (~700 tall), sample + empty data, and review it against both guides and past corrections.
- I am colourblind: never colour alone, no red vs green, Okabe-Ito, keys and labels.
- Interaction: click shows only that thing; no pop-up on a pop-up; close on outside click/Esc; no on-screen instructions; nothing moves or jumps; per-page Undo.
- Nothing invented may look real: show "not available yet". Check facts; tell me when I'm wrong.
- Student apps: teach before testing; Check can't be button-mashed; MCQs pattern-free; no answer leaks.
- Fake data only. Saved progress survives updates. Keep HANDOVER/decisions file current; remove superseded rules.
- No AI tells: no explainer text, hints, filler, gimmicky names, emoji icons or real-looking placeholders.
- Before every handover, a fresh subagent (not anchored on your notes) reviews it against both guides; fix what it finds.
- Hand over: where files are, What to test (3-6 steps), guesses, suggestions.
```

## How it looks (short block from docs/STYLE-GUIDE.md)

```
Follow docs/STYLE-GUIDE.md (John's style guide, v4.2) for how things look, and docs/BUILD-STANDARDS.md for how to build and check. Key style rules:
- Standard: "nearly right" is not finished, and "looking good isn't good enough": aim for stunning, not just tidy. No spills, overlaps, misalignment or extra clicks.
- Artwork: real images (photos, realistic painting) over clip art, realism with rich colour, one style per set. Special things look special (frame, finish, number, rarity). Progress visibly grows, not just numbers.
- Start from the jobs; mock up the whole thing at real size before building; match existing parts.
- Clean: no visible instructions (hover names, empty-box hints, small info link only), no decorative emoji or stripes, still by default.
- I am colourblind: never colour alone; never red vs green (use blue/orange); no pale tints carrying meaning; one colour = one meaning; Okabe-Ito; all colours in tokens.css only.
- Button roles: amber = main/start, blue #0072B2 = Done, navy = edit/reset (reset with undo icon), delete soft until a red final confirm, selected = solid navy segment. One obvious main action. Icons with hover names where clear; main action/Done/Delete confirm show words. ~48px targets.
- One editor per thing, opened in place from everywhere; avoid edit modes. Follow-up buttons appear under the mouse; view buttons never move. Click to place as well as drag. Enter/Esc/Ctrl+Z work; show Cmd on Mac, Ctrl elsewhere.
- One pop-up shell; closes on click outside, Esc or ×; Cancel left, Done right; title and Done always visible. Undo/Redo side by side, never hidden; Undo instead of "are you sure"; in-app confirm only when saved work would be lost. One saving rule per app. Say what changed in one line.
- Laptops first: check 1470, 1280, 1180 px with real and empty data. Text sizes from tokens (teacher tools match School Tool; students 16px+ body). Fast on modest hardware.
- Plain UK English; same job, same words; dates like "Fri 11 Dec"; 24-hour times; stacked nuclide notation; facts checked and true.
- Student apps: discovery over scores, earned stays earned, no public ranking, plain list view available.
- Resources: AQA default, decks under ~15 slides, big fonts, no hook/starter/must-learn labels, self-paced group tasks, quick-to-mark quizzes, editable PPT/Word only.
- No student data in Claude; demos use fake data. Do exactly what was asked; bring a recommendation; one change applied everywhere; end each build with a short "What to test" list.
- This app's theme: Cosmos night-sky galaxy (revision hub). Exam board: Edexcel IGCSE 4PH1/4SD0, not AQA.
```

## Cosmos-only rules

- Never edit `docs/BUILD-STANDARDS.md` or `docs/STYLE-GUIDE.md`. They are John's masters, kept in his AI pathway project; send suggested changes to John.
- Push to `main` after every change, with a plain-words commit message.
- "Website", never "app", and never "Lightkeeper", in anything students read (the name survives only in folder and code names).
- Embargoed exam papers never go on GitHub.
