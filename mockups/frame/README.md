# One frame for every page (preview)

John, 26 Dec 2026: one frame for every page is "the right direction". It must stay in the same place on every page, and may look a little different in places such as the galaxy. This folder is a preview of that. No live page is changed by it.

Open: `mockups/frame/?as=leo` (or `sam`, `chloe`, `maya`, `ella`).

| File | What it does |
| --- | --- |
| `source.html` | The outer page: the menu, and two inner frames. Keep it tiny. |
| `index.html` | Made from it by `tools/quick/build.js`. Never edit it. |
| `frame.css` | **Where the menu sits and how it looks.** Restyle it here only: the `--fr-*` values at the top, then one block each for the side, top or bottom, and phones. |
| `frame.js` | The menu, the address, the browser's Back button, and which inner frame shows. |
| `god.js`, `god.css` | God mode, for demos only (below). Fetched only when that student is chosen. |
| `inside.css` | What each page leaves out inside the frame (its own top bar, extra Home links) and the one style of back button. Added to each page as it opens. |

## How it works

- The student dashboard stays loaded in the first inner frame. The menu moves it by its own address (`#home`, `#map/2/S15`).
- The second inner frame loads only when it is needed: exam questions, core skills, simulations and story mode.
- A revision step that opens a new tab outside the frame (exam questions, core skills, simulations) opens in the second inner frame here. Plan, where Done is, is the way back.
- The outer address says where you are, so Back, reload and links work: `#map/2/S15`, or `#~lightkeeper/topic/electricity.html?…#S15/exam` for a page of its own.
- `data-tone` is set for each page: ordinary, `galaxy` (the Map and story mode) or `quiet` (a question is on screen, so nothing sits behind it). `data-theme="dark"` is room for a light and dark choice; nothing sets it yet.
- Where it sits (John, 26 Dec 2026): left on laptops and on a tablet held sideways, bottom on a tablet held upright and on phones. Phones show Home, Map, Exams, My results and More. The top of each page is then free for that page's own controls.
- To change the laptop position, set `data-side` in `source.html` and in `tools/quick/build.js`.

## Going live (John's yes, 28 Dec 2026)

- **Public pages:** the front page links to `mockups/frame/?as=leo&story=on` (or `off`; asked for once, then the Story switch decides). `dashboard.html`, `home-7.html`, the topic pages, `paper.html`, `test.html` and `skills/index.html` have one line at the top of their head that sends an old link or bookmark to the same place inside the menu. It does nothing on localhost, inside a frame, or with `?alone` in the address. Simulations and the Star check question list still open by themselves, because teachers use them that way.
- **Signed in:** `hub/start.html` opens this page. It loads `live.js` itself and is then the page that sends work to the Sheet; the pages inside only tell it there is something new. The menu says Saved, Saving… or Not saved yet. Story shows only when `COSMOS_HUB.canStory()`.
- **To switch back:** `git revert` the commit called "The one menu replaces the old ones" and push (public pages), and cb07005 (signed in). Each works without the other.
- The dashboard's addresses, `#bar` with its `data-act` names, and `--bar` are what the frame relies on.

## Change student (demo only; John, 2 Jan 2027)

The student's name (More on a phone) opens the menu with the five made-up students at the top, and what each one's Home shows. `CAST` in `frame.js` has the words. A different student starts clean: `change()` marks the tab, and `arrive()` clears that student's work, every `lk-*` setting and the tab's `lk-ship-home` before any page opens. The student already open just goes Home, with their work kept, except First visit (Sam), which is new every time. With no student in the address, the website opens on the last one used in that browser, or on Sam if there is none.

## God mode (John, 28 Dec 2026)

Put away for now (John, 2 Jan 2027). To bring it back: `GOD` to true in `frame.js` and in the top `index.html`, and its link in the Demo tab in `lightkeeper/student.js`. Until then its address opens Leo.

`?as=god`: a sixth made-up student whose grades, stars, confidence, marks, core skills and rocket can all be changed in a panel beside the page. It is never offered when signed in (`COSMOS_HUB`).

- It starts as a copy of one of the five made-up students (`StudentDemo.copy()` in `student/demo.js`). The settings are kept in this browser only, as `cs-god-set`, so the five never change. Reset goes back to the student it was copied from.
- `StudentDemo.god()` turns the settings into the same kind of rows a real student has, so every page uses its ordinary rules. `lightkeeper/student.js` reads the same settings for story mode.
- The panel sits beside the page from 1240 px, over it below that, and fills the screen on phones.

## The Map inside the frame

From 901 px of page width the galaxy fills the page and the side panel is hidden until a topic, key idea, core skill group, "3 to review" or "All topics" is chosen (John, 26 Dec). Empty sky or Esc closes it. "All topics" (the plain list) is ours, added by `mapButton()` in `frame.js`. The Map's own files are unchanged; the layout is in `inside.css`.

## Behind a pop-up

The quiet background is one rule at the end of `../lightkeeper/tokens.css` (copy for the simulations, which don't load it: `../lightkeeper/sims/core/quiet.css`). The frame quietens the menu, and a page a menu pop-up is shown over, with the class `dim`; it also sets `fr-quiet` on that page so a simulation holds still.

## Why it opens quickly

- `node tools/quick/build.js` joins the ordinary files into a few small ones: `index.html` here, `student/fast*` for the dashboard, and `sw.js` with `quick-files.json` in the repo's top folder. Edit the ordinary files, never these. GitHub runs it after every push to main (`.github/workflows/quick-build.yml`) and commits what it changes, so pull before your next push.
- On your own computer `index.html` opens `source.html`, so changes show at once. Add `&built` to the address to see the quick version.
- `tools/quick/shell.html` is the outline of Home that shows before any script has arrived. Change it when Home's layout changes.
- `sw.js` (from `tools/quick/worker.js`) keeps the site's own files on the student's computer, only for pages inside the one menu. It never keeps anything a student has done, and never touches `hub/`. A new version arrives as a complete set, and is used at once if nothing has been clicked, otherwise the next time the site opens.
- To switch that off for everyone: add an empty file `tools/quick/OFF`, and push.
- Targets are in `hub/test/speed.test.js`, the "One menu" rows.

## Simulations on a phone held sideways

Their sideways layout asks for a page 740 wide with a viewport tag, which does nothing inside a frame. `fit()` in `frame.js` makes the frame 740 wide and scales it instead.
