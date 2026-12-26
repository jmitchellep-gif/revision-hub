# One frame for every page (preview)

John, 26 Dec 2026: one frame for every page is "the right direction". It must stay in the same place on every page, and may look a little different in places such as the galaxy. This folder is a preview of that. No live page is changed by it.

Open: `mockups/frame/?as=leo` (or `sam`, `chloe`, `maya`, `ella`).

| File | What it does |
| --- | --- |
| `index.html` | The outer page: the menu, and two inner frames. Keep it tiny. |
| `frame.css` | **Where the menu sits and how it looks.** Restyle it here only: the `--fr-*` values at the top, then one block each for the side, top or bottom, and phones. |
| `frame.js` | The menu, the address, the browser's Back button, and which inner frame shows. |
| `inside.css` | What each page leaves out inside the frame (its own top bar, extra Home links) and the one style of back button. Added to each page as it opens. |

## How it works

- The student dashboard stays loaded in the first inner frame. The menu moves it by its own address (`#home`, `#map/2/S15`).
- The second inner frame loads only when it is needed: exam questions, core skills, simulations and story mode.
- The outer address says where you are, so Back, reload and links work: `#map/2/S15`, or `#~lightkeeper/topic/electricity.html?…#S15/exam` for a page of its own.
- `data-tone` is set for each page: ordinary, `galaxy` (the Map and story mode) or `quiet` (a question is on screen, so nothing sits behind it). `data-theme="dark"` is room for a light and dark choice; nothing sets it yet.
- Where it sits (John, 26 Dec 2026): left on laptops and on a tablet held sideways, bottom on a tablet held upright and on phones. Phones show Home, Map, Exams, My results and More. The top of each page is then free for that page's own controls.
- To change the laptop position, set `data-side` in `index.html`.

## Before it goes live

- `live.js` must save straight to the school page, and only one inner page may send the queue. The hub thread will do this once John has approved the preview.
- The dashboard's addresses, `#bar` with its `data-act` names, and `--bar` are what the frame relies on.

## The Map inside the frame

From 901 px of page width the galaxy fills the page and the side panel is hidden until a topic, key idea, core skill group, "3 to review" or "All topics" is chosen (John, 26 Dec). Empty sky or Esc closes it. "All topics" (the plain list) is ours, added by `mapButton()` in `frame.js`. The Map's own files are unchanged; the layout is in `inside.css`.

## Behind a pop-up

The quiet background is one rule at the end of `../lightkeeper/tokens.css` (copy for the simulations, which don't load it: `../lightkeeper/sims/core/quiet.css`). The frame quietens the menu, and a page a menu pop-up is shown over, with the class `dim`; it also sets `fr-quiet` on that page so a simulation holds still.
