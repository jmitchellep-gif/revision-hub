# John's style guide (all apps and resources)

Version 4.2, 16 Dec 2026. **Master copy.** Companion file: **`docs/BUILD-STANDARDS.md`** (John's build standards, v1.2), which covers how things get built, checked and handed over. This file covers how things look; where the two overlap on a visual rule, this file wins. Replaces "John's design philosophy" (School Tool project) and the general parts of the revision hub's style guide. Applies to every app, simulation, tool and teaching resource I make with AI. Each app picks its own **theme** (colours, fonts, artwork, mood). The **rules** below never change.

**How to use it**
- New app or project: put this file in the repo as `docs/STYLE-GUIDE.md` (with `docs/BUILD-STANDARDS.md` beside it) and paste the short block at the end into `CLAUDE.md`.
- Claude chat or Gemini project: paste the short block into the project instructions and upload this file.
- Fill in the "This app's theme" box (section 12) once per app. App-specific looks (Midnight & Marigold, labs dark, revision hub artwork) live in that app's own guide.

**About me.** Physics teacher (AQA by default, also Edexcel IGCSE). I am **colourblind**, so colour must never be the only signal. Users are teachers and students on school laptops.

**The standard.** "Nearly right" is not finished. A button a few pixels out of line, a word spilling from its box, or one extra click are all faults to fix. And **"looking good isn't good enough"**: aim for stunning, not just tidy. Clean on its own can drift towards plain.

---

## 1. What matters most

1. **Stunning and clean.** Something people would want to show someone else, with no clutter and nothing that isn't needed.
2. **Few clicks, little mouse travel.** A follow-up button appears where the mouse already is. Buttons that change the view never move.
3. **One consistent theme.** Things line up; fonts and sizes match unless a difference is deliberate.
4. **Nothing out of place.** Text never spills; nothing overlaps or is cut off, at any width.
5. **Safe to try.** Every step can be undone. Never lose people's work.
6. **Works for everyone.** Would still make sense with no colour at all.

## 2. Start from the jobs

- **List the few jobs** a person comes to do. Every page, panel and button serves one of them, or it goes.
- **Mock up the whole thing first** at real screen size, using the real parts. Agree the frame (overall layout) before the details; freeze new features while the frame changes.
- **Match what exists.** New parts use the existing icons, buttons, sizes and colours, never hand-drawn stand-ins.
- **Polish every screen.** Settings, lists and forms get the same care as the home page. Clean does not mean grey or bleak: a little colour, used by rule, makes a screen friendly.

## 3. A clean look

- **No visible instructions.** If a screen needs a sentence to explain it, redesign the screen. Hover names and hints inside empty boxes are fine; longer help sits behind a small info link.
- No example text filling boxes, no repeated headings, no duplicate buttons, no decorative emoji.
- No decoration that means nothing: no coloured side stripes, extra icons or effects just for looks.
- The main content gets the most space. Controls stay compact, at most two rows.
- Balanced: weight spread evenly so no side of a box feels heavy.
- **Artwork: real over generic.** Photography or realistic painting beats clip art and stock-looking graphics. Realism with rich colour, never grey or dull. One style across a whole set of images.
- **Special things look special.** Anything worth earning, keeping or showing off gets real craft, like a collectable card: a frame, a finish, a number, a sense of rarity.
- **Progress you can see grow.** When something stands for growth, it visibly changes and expands (a filling shape, a growing picture, a map that opens up), not a static picture with a number on it.
- **Text never sits straight on a busy image**: give it a panel or shading.
- **Still by default.** No twinkling, drifting or pulsing. Motion marks an event (appearing, unlocking, earning), is short, plays once and can be skipped. Honour `prefers-reduced-motion`.

## 4. Colour and accessibility

- **Never colour alone.** Pair every colour meaning with an icon, shape or word.
- **Never red against green** for right/wrong or good/bad. Use **blue / orange**.
- Reds, oranges, pinks and purples can look alike: separate them by brightness and an icon, not hue alone.
- **No pale tints carrying meaning.** Pale tints are background only; meaning needs a solid edge or fill plus an icon or word.
- **Soft colour for boxes, strong colour for action buttons.**
- **A colour means one thing** across the whole app (for example yellow = notes, nothing else).
- Use the **Okabe-Ito** palette for anything that must be told apart, and check every colour pair for colourblindness before showing it:

| Name | Hex | Typical use |
|---|---|---|
| Blue | `#0072B2` | Done / save, "correct" |
| Orange | `#E69F00` | Start / new, warning |
| Sky blue | `#56B4E9` | Information, second series |
| Vermillion | `#D55E00` | "Not yet", data series |
| Bluish green | `#009E73` | Extra series only |
| Reddish purple | `#CC79A7` | Extra series only |
| Yellow | `#F0E442` | Highlight on dark backgrounds only |
| Black | `#000000` | Text, outlines |

- **All colours live in one tokens file** (`tokens.css`, plus `palette.js` for canvas drawing). No hex codes anywhere else.
- Text contrast at least 4.5:1 (large text 3:1). Every control works by keyboard with a visible focus ring.

## 5. Buttons and controls

**Button roles (same meaning in every app).** Each theme sets the exact shades:

| Role | Colour | Used for |
|---|---|---|
| Main action / start | Amber / orange | Start, New, Add, Run |
| Finish | Blue `#0072B2` | Done, Save, Finish |
| Change | Navy (or the theme's dark neutral) | Edit, Reset (Reset always with the undo ↺ icon) |
| Delete | Soft, quiet style first; strong **red** only on the final confirm (theme sets the shade; always with bin icon and word) | Delete, Remove |
| Other | Plain outline or grey | Cancel, Close, Back |
| Selected | Solid navy fill (the theme's dark neutral), white text | The chosen option in a segmented box or tab row |

- **One obvious main action per screen**, styled differently from everything else.
- **Icons over words where the icon is clear**, with the name (and any shortcut) shown on hover. The main action, Done and Delete confirm always show a word.
- **Big enough to hit: about 48 px** for anything you press (44 px absolute minimum).
- **The right control for the choice:** on/off = a switch, label on its right. A few named options = a segmented box with equal-width buttons. Ticking items = checkboxes only. Dropdowns open below and close once picked.
- **Greyed, not hidden.** A control that can't be used yet stays put, greyed the same way everywhere; pressing it gives a short note why.
- **Click to place, as well as drag.** Anything that can be dragged can also be placed by clicking, and nothing ever overlaps.
- **Inputs that do the work:** typing beats picking (a time box that turns 230 into 14:30).
- **Settings in one place.** Each page keeps only switches for what you see right now.

## 6. Few clicks, little mouse travel

- **One editor per kind of thing.** Wherever that thing appears, clicking it opens the same editor, in place. No second versions with slightly different fields.
- **Edit where you see it.** Click a lesson, day or time to change it. Avoid page-wide edit modes; where one is unavoidable, one clear way in and one clear Done out.
- Go straight to the thing: no menus that only lead to another menu.
- **Keep the hand still.** When one click leads to another, the second button appears under the mouse (a confirm sits where the first button was).
- **Buttons stay put.** View, mode and page buttons never move, so they can be pressed again without looking.
- **Tools stay at hand** mid-task, not behind menus.
- **Keyboard too:** Enter confirms, Esc closes, Ctrl+Z / Ctrl+Y undo and redo, common actions have shortcuts. Show shortcuts as **Cmd** on a Mac and **Ctrl** elsewhere, in hover names too.
- **Remember the last choice** (filters, views), but always start the app on its home page.

## 7. Layout and fitting

- **Laptops first:** check at **1470, 1280 and 1180 px** wide, with real-looking data and with empty data. Phones only where the app's theme box says so.
- **Line everything up:** shared left edges, buttons in the same column, checkboxes level with their text.
- **Same sizes:** same width for the same kind of box; one font, one size and weight per kind of text, including inside inputs.
- **No spills, no overlaps, no sideways scroll.** Use grid or flexbox, never panels positioned over other content.
- **Fits without scrolling.** If space runs out, only the middle scrolls; the title and Done stay visible.
- **Share space fairly:** items squeezed into one row share the width equally and each shortens.
- **Nothing jumps** when switching tabs or modes: titles, text and the main button keep their place.
- **Text sizes come from the app's tokens file.** Teacher tools use School Tool's current sizes; student screens use at least 16 px body text. Fonts as `.woff2` files, not base64.
- **Fast on modest hardware:** compressed images, light drawing, nothing animating constantly. Design for the cheapest laptop in the room.

## 8. Pop-ups, saving and undo

- **One pop-up shell:** same size, look, header and close button everywhere. Closes on click outside, Esc, or the close button. Cancel on the left, Done on the right.
- **Quiet feedback.** No pop-ups for routine actions; a small note in place is enough.
- **Undo instead of "Are you sure?"** Undo and Redo sit side by side in one fixed place and are never hidden or covered.
- **Confirm only when saved work would be lost**, and then in an in-app box, never the browser's own pop-up.
- **One saving rule per app:** everything saves at once with Undo, or everything waits for Done. Never mix.
- **Say exactly what an action does** (adds, replaces, removes) before it happens, and say in one line what changed after a side effect ("Particles assessment moves to Fri 15 Jan. Undo").
- Updates keep saved data. Sort out storage before adding features. Offer an export (CSV or JSON).

## 9. Words and truth

- **Plain, short, friendly UK English.** No jargon, acronyms or developer terms. Use real names of things, not invented ones.
- **Same job, same words. One word, one meaning.** Once something has a name, use it everywhere (periods are always S1 to S6).
- Directions say exactly where to go: "Your data, then Download".
- Dates as **Fri 11 Dec** (year only when not this year). 24-hour times.
- **Truthful.** Facts and quotes checked; a near-miss is reworded until true. Visual metaphors must not teach something false; label any simplification in artwork. Progress measures real achievement, never time spent or logins.
- Physics notation: **stacked nuclide notation**, units with a space (5.0 m s⁻²), sensible sig figs.

## 10. Student-facing apps (games, revision, labs)

- **Engaging as well as clean:** curiosity and discovery bring people back; showing information or a score alone is not engaging.
- **Discovery over scores.** Uncovering, collecting and unlocking beat points and percentages. Mix predictable rewards, named achievements and occasional surprises. Rewards are worth having, never extra work dressed up as a prize.
- **Earned stays earned.** **No public ranking**, no leaderboards, no naming students.
- **Show what's next:** anything locked says what it needs and how close you are.
- **A plain view one tap away:** any rich or playful view has a simple list version.
- Story stays light and optional; the plain version works on its own.
- Images over video; a strong picture and short caption beat long text.

## 11. Teaching resources (slides, worksheets, quizzes)

- **AQA** by default, unless the course is named.
- **Short decks: under about 15 slides.** Big fonts, one idea per slide.
- **No "hook", "starter" or "must learn" labels.**
- **Group tasks** that let students work at their own pace.
- **Quiz questions quick to mark.**
- **Editable files only:** PowerPoint or Word (or Google Slides / Docs).
- Diagrams labelled with words, not colour alone.

## 12. This app's theme (fill in once per app)

```
App:            ___________________
Users:          teachers / students
Devices:        laptops (1470/1280/1180)  [+ phones?]
Theme name:     ___________________   (e.g. Midnight & Marigold, Labs dark, Revision hub)
Background:     ___  Surface: ___  Text: ___
Main/start:     ___  (amber family)
Done:           #0072B2 (or a darker blue on blue backgrounds)
Edit/reset:     ___  (navy / dark neutral)
Delete confirm: ___  (red)
Font:           ___________________
Artwork:        none / photos / painterly   (one style for the whole set)
Special layout: ___________________   (e.g. labs: run bar on top)
Merges with School Tool?  Yes -> Midnight & Marigold kit.  No -> own theme.
```

## 13. Privacy and sharing

- **Student data stays in Google** (school Workspace, Gemini). Never put student names or marks into Claude. Apps keep real data on the user's own computer; demos use made-up data.
- Staff data (names, codes, timetables) is fine for internal tools.
- **Copies for others are generic:** no visible credit and no school-specific names. (The hidden "Made by John" credit, five clicks on the title, is fine.)

## 14. How I like to work

- **Show me, don't describe:** mock-ups over the real app at real size, using real parts.
- **Bring a recommendation**, say what you guessed, rather than asking lots of questions.
- For new looks: **go wide first** (many varied ideas), score them, combine the best, then mock up the top few as working pages. Keep what already worked.
- **Do exactly what was asked.** No added features or panels; never remove anything without my clear OK.
- **One change, everywhere.** An agreed rule is applied across the whole app at once, then every page is compared.
- **List first, build after:** batch changes into one numbered list, build as one version, end with a short "What to test" list (3 to 6 clicks).
- Small tasks, one thread each; change only the files the task needs. No base64 photos; no version labels in code comments.

## Quick check before showing anything

1. Does every part serve a named job, and does the screen look clean?
2. Is it stunning, not just tidy? Do special things look special and does progress visibly grow?
3. Does it match the theme and line up, with no spills, overlaps or sideways scroll at 1470, 1280 and 1180?
4. Is there any text on screen explaining how to use it?
5. Could the job take fewer clicks or less mouse travel? Is there one editor for this thing, opened from everywhere it appears?
6. Can every step be undone?
7. Would it still make sense with no colour at all?

---

## Short block to paste into CLAUDE.md or project instructions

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
- This app's theme: [fill in, e.g. Midnight & Marigold / labs dark / revision hub].
```
