# John's style guide (all apps and resources)

Version 4.8, 17 Dec 2026. **Master copy.** Companion file: **`docs/BUILD-STANDARDS.md`** (John's build standards, v1.9), which covers how things get built, checked and handed over. This file covers how things look; where the two overlap on a visual rule, this file wins. Replaces "John's design philosophy" (School Tool project) and the general parts of the revision hub's style guide. Applies to every app, simulation, tool and teaching resource I make with AI. Each app picks its own **theme** (colours, fonts, artwork, mood). Only the **core rules** below are fixed for every project; everything else is a default that a project's own decisions override.

**How to use it**
- New app or project: put this file in the repo as `docs/STYLE-GUIDE.md` (with `docs/BUILD-STANDARDS.md` beside it) and paste the short block at the end into `CLAUDE.md`.
- Claude chat or Gemini project: paste the short block into the project instructions and upload this file.
- Fill in the "This app's theme" box (section 12) once per app. App-specific looks (Midnight & Marigold, labs dark, revision hub artwork) live in that app's own guide.

**About me.** Physics teacher: AQA at A level (moving to Edexcel International A level from next school year) and Edexcel International GCSE at KS4. Each project names its own course and board. I am **colourblind**: I can see colours, but they must be clearly distinct, and every colour meaning needs a key. Users are teachers and students on school laptops.

**The standard.** "Nearly right" is not finished. A button a few pixels out of line, a word spilling from its box, or one extra click are all faults to fix. And **"looking good isn't good enough"**: aim for stunning, not just tidy. Clean on its own can drift towards plain.

---

## How to read these rules: core, defaults and examples

Not every rule here applies to every project. Many came from a decision in one app, and they shouldn't spread to projects where John never asked for them. So every rule is one of three kinds:

| Kind | What it means | How a project treats it |
| --- | --- | --- |
| **Core** | True for everything John makes. The short list below, and nothing else. | Always follow. |
| **Default** | A good starting point that came from one or more projects. Everything not on the core list is a default. | Use only where the project hasn't already decided something. **Never change how a project already works, or how it works with John, because of a default.** List the difference and ask him. |
| **Example** | Something one project decided (marked "e.g.", "Example" or with a project name). | Context only. Never an instruction. |

**Everything is flexible.** These rules are a starting point, not a cage. John can go against any of them, core rules included, at any time, for a whole project or for one screen or slide. When he does, that's a decision, not a mistake: follow it, and don't argue for the rule again.

**Order of precedence:** what John asks now → this project's own decisions (its CLAUDE.md, handover, instructions or settings card) → core rules → defaults. Examples never instruct.

### The core rules (the same in both files)

1. **Stunning and clean.** "Nearly right" is not finished. Aim for stunning, not just tidy, with nothing that isn't needed.
2. **Nothing out of place.** No spills, overlaps, cut-off text or misalignment, at the sizes this project uses.
3. **Colourblind-friendly.** Colours are clearly distinct, and any colour meaning has a key (legend or labels). Avoid red against green.
4. **Consistent within the project.** One theme, the same words for the same job, and the same control for the same job. (Different projects can look completely different.)
5. **No AI tells.** No explainer or instruction text, filler, gimmicky names, emoji used as icons, or placeholders that look real.
6. **Truthful.** Facts checked. Nothing invented is presented as real. Say when something is a guess.
7. **Correct physics notation.** Stacked nuclide notation. Equations on one line, never wrapped. Worked calculations aligned on the = sign, one step per line.
8. **Plain UK English.** Short and friendly, with no jargon or developer terms.
9. **Do exactly what was asked.** Extras go in a suggestions list. Never delete, remove or share anything without John's OK for that exact thing.
10. **Check it before John sees it.** Look at the real output at real size on every build. Every few builds, and before staff or students get a version, prompt John to run the full check (all sizes plus a fresh reviewer). Hand over with where the files are, what to test and what you guessed.
11. **No real student data** in Claude, any repo or any shared file. Embargoed exam papers never go anywhere public.
12. **John's master files are read-only.** Never edit the style guide or build standards in a project. Send suggestions to John instead.

---

## 1. What matters most

> Items 1, 3, 4 and 6 are core. Items 2 and 5 are defaults for apps.

1. **Stunning and clean.** Something people would want to show someone else, with no clutter and nothing that isn't needed.
2. **Few clicks, little mouse travel.** A follow-up button appears where the mouse already is. Buttons that change the view never move.
3. **One consistent theme.** Things line up; fonts and sizes match unless a difference is deliberate.
4. **Nothing out of place.** Text never spills; nothing overlaps or is cut off, at any width.
5. **Safe to try.** Every step can be undone. Never lose people's work.
6. **Works for everyone.** Colours are clearly distinct for colourblind eyes, and every colour meaning has a key.

## 2. Start from the jobs

> **Defaults from here to section 14**, except where they restate a core rule. Use them where the project hasn't decided otherwise. Never change how a project already works because of them: list the difference and ask John. Anything marked "e.g.", "Example" or with a project name is an example, not a rule.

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

- **Colour may carry meaning on its own if the colours are clearly distinct and there's a key** (a legend, or labels on screen). No key, no colour-only meaning: then pair it with an icon, shape or word.
- **Never red against green** for right/wrong or good/bad. Use **blue / orange**.
- Reds, oranges, pinks and purples can look alike: separate them by brightness and an icon, not hue alone.
- **No pale tints carrying meaning.** Pale tints are background only; meaning needs a solid edge or fill plus an icon or word.
- **Soft colour for boxes, strong colour for action buttons.**
- **A colour means one thing** across the whole app (for example yellow = notes, nothing else).
- **Each app picks its own palette.** Apps don't have to share colours, and John doesn't want them all the same. Inside one app, colours stay consistent everywhere.
- Whatever the palette, it must be **colourblind-friendly**: check every colour pair that must be told apart (for example with a colour-vision simulator) before showing it. Proven palettes to start from: **Okabe-Ito** (below), Paul Tol's palettes, IBM's colourblind-safe set, and viridis or cividis for scales. A custom palette is fine if it passes the same checks.
- Okabe-Ito, for reference (School Tool and the labs use it):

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

**Button roles.** Every app has these roles. **Each app chooses its own colour for each role** in its theme box (section 12). Within that app, every button of a role looks the same, and the roles look clearly different from each other, by brightness and style as well as hue. The colours below are **School Tool's** choices, given as an example, not a rule for other apps:

| Role | Used for | School Tool's choice (example) |
|---|---|---|
| Main action / start | Start, New, Add, Run | Amber |
| Finish | Done, Save, Finish | Blue `#0072B2` |
| Change | Edit, Reset (Reset always with the undo ↺ icon) | Navy |
| Delete | Delete, Remove: soft, quiet style first; a strong warning colour only on the final confirm, always with bin icon and word | Soft red, then red confirm |
| Other | Cancel, Close, Back | Plain outline or grey |
| Selected | The chosen option in a segmented box or tab row | Solid navy, white text |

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
- **Edit where you see it.** Click a lesson, day or time to change it. **Anything you can edit must look subtly clickable**: a faint button style and a highlight on hover. Any edit (pencil) icon appears only on hover, never permanently, because rows of icons look messy. Avoid page-wide edit modes; where one is unavoidable, one clear way in and one clear Done out.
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
- **Text sizes come from the app's tokens file.** For example, School Tool's teacher screens use its own current sizes, and student screens elsewhere have used at least 16 px body text. Fonts as `.woff2` files, not base64.
- **Fast on modest hardware:** compressed images, light drawing, nothing animating constantly. Design for the cheapest laptop in the room.

## 8. Pop-ups, saving and undo

- **One pop-up shell:** same size, look and header everywhere, **centred on screen** by default. No × close button: it closes on a click outside, Esc or Done. Cancel on the left, Done on the right.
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
- **Equations always sit on one line.** They never wrap onto a second line at any width; shrink the box or move it, never break the equation.
- **Worked calculations are vertically aligned on the = sign**, one step per line, the way a student should write it: equation, substitution, answer with unit. For example:
  ```
       v = f × λ
         = 50 × 0.2
         = 10 m/s
  ```

## 10. Student-facing apps (games, revision, labs)

> **Ideas, not rules.** These came mostly from one game (Cosmos). They're a starting point for the next student app, and any of them can be dropped or reversed for a different game.

- **Engaging as well as clean:** curiosity and discovery bring people back; showing information or a score alone is not engaging.
- **Discovery over scores.** Uncovering, collecting and unlocking beat points and percentages. Mix predictable rewards, named achievements and occasional surprises. Rewards are worth having, never extra work dressed up as a prize.
- **Earned stays earned.** **No public ranking**, no leaderboards, no naming students.
- **Show what's next:** anything locked says what it needs and how close you are.
- **A plain view one tap away:** any rich or playful view has a simple list version.
- Story stays light and optional; the plain version works on its own.
- Images over video; a strong picture and short caption beat long text.

## 11. Teaching resources (slides, worksheets, quizzes)

- **Course and board named per project** (AQA A level now, Edexcel International A level from next school year, Edexcel IGCSE, KS3). No default.
- **Short decks: under about 15 slides.** Big fonts, one idea per slide.
- **No "hook", "starter" or "must learn" labels.**
- **Group tasks** that let students work at their own pace.
- **Quiz questions quick to mark.**
- **Editable files only:** PowerPoint or Word (or Google Slides / Docs).
- Diagrams labelled with words, or colours with a key.

## 12. This app's theme (fill in once per app)

```
App:            ___________________
Users:          teachers / students
Devices:        laptops (1470/1280/1180)  [+ phones?]
Theme name:     ___________________   (e.g. Midnight & Marigold, Labs dark, Revision hub)
Background:     ___  Surface: ___  Text: ___
Palette:        ___  (colourblind-checked; e.g. Okabe-Ito, Paul Tol, custom)
Main/start:     ___
Done:           ___
Edit/reset:     ___
Delete confirm: ___  (strong warning colour)
Selected:       ___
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
7. Are the colours clearly distinct for colourblind eyes, with a key for every colour meaning?

---

## Short block to paste into CLAUDE.md or project instructions

The same block as in BUILD-STANDARDS.md. It covers both files, and holds only the core rules plus the instruction about defaults.

```
John's standards: docs/BUILD-STANDARDS.md (how to build) and docs/STYLE-GUIDE.md (how it looks). Read-only: never edit them; send suggestions to John.
Settings: [paste this project's settings card]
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
