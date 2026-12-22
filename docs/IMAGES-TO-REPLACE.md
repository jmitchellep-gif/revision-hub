# Images to replace

Placeholders made by Claude so the mock-up works. Replace each one with final art in the same style, then delete its line here.

| Image | Used for | What it is now | What the final art should show |
| --- | --- | --- | --- |
| `mockups/lightkeeper/img/books/foundation.png` | Book 7, Prelude to Foundation | The Foundation cover (planet-wide city under a galaxy) reused, since Prelude is also set on Trantor | Can stay, or remake for Prelude: Trantor's domed city and the Imperial Palace grounds |

Done (16 Dec 2026, ChatGPT "Create Sci Fi Covers" chat): final covers for We Are Legion, HPMOR and Northern Lights
(trimmed to 345 x 439 by removing plain cloth rows), the 8 shelf spines (`img/books/spines/`), and the open-book
template (`img/books/open/`, recoloured per book from `img/books/cloth/` swatches). Source images are in the project files
(`revision-hub/books/`).

## Book extracts still to paste in

The repository is public, so in-copyright extracts are not stored in it. `mockups/lightkeeper/books.js`
records where each one starts and ends. John pastes the full text into the live hub.

## Story, rewards and artefacts: images for another AI to make (list only, 22 Dec 2026)

Parked: John is not working on visuals for now (22 Dec). This list records what each page needs, so it can go to Gemini (create) and ChatGPT (upscale) later. One style per set; no text or numbers in any image unless listed.

### Plinth artefacts (`mockups/lightkeeper/img/artefacts/`, shown in `artefact.html` and on the Home plinths)

All 8: object alone on a **pure black background** (the page blends black away), centred, lit from above, realistic museum-object photo style, matching the current set. Current files are 418 × 471 px but the close-up shows them up to 600 px wide, so the finals need **at least 1,250 × 1,410 px** (same shape). No labels, captions or text on the object.

| File | Must show | Facts it must get right | Change from the current image |
| --- | --- | --- | --- |
| `curie-notebook.png` | Open 1890s laboratory notebook, handwritten pages and sketches | Radioactive paper does **not** glow. Nothing luminous on the page | **Repaint without the green glow** (physically wrong) |
| `hammer-feather.png` | Geological hammer and a falcon feather side by side | Apollo 15's hammer was an aluminium geological hammer (1.32 kg); the feather a falcon's | Current hammer is a modern blue-gripped rock pick: make it the Apollo-style hammer |
| `tesla-coil.png` | 1890s Tesla coil with sparks from the top | Sparks are violet-white streamers | None needed; upscale only |
| `galileo-telescope.png` | Galileo's telescope | The real one (Museo Galileo, inventory 2427) is a long thin tube of wood covered in paper, 1.27 m long, no brass fittings, no tripod | Current image is a short brass-and-wood spyglass on a stand: remake as the real long, plain tube |
| `heat-shield.png` | Parker Solar Probe's heat shield, one face scorched | Carbon-foam core between carbon plates; Sun-facing side painted white | None needed; upscale only |
| `depth-gauge.png` | Trieste's brass pressure/depth gauge | The dial must not contradict the dive: it read 37,800 feet at the bottom | Current dial runs 0 to 5,000: use an unnumbered dial, or one reaching 40,000 feet |
| `lodestone-compass.png` | A lodestone and an old brass compass | Lodestone is a dark, rough, naturally magnetic rock | None needed; upscale only |
| `golden-record.png` | Gold record half out of its engraved cover | 12-inch gold-plated copper disc; cover engraved with playing instructions | None needed; upscale only |

### Quote cards (`mockups/lightkeeper/quote-cards.html`)

These are drawn in CSS now as placeholders. Card size on screen 268 × 430 px, so make finals at 3× (**804 × 1,290 px**).

| Image | Must show | Notes |
| --- | --- | --- |
| Card frame, silver finish | Metal trading-card frame with a window for the photo and a panel for the quote | Same frame in 3 finishes: silver (common), rainbow foil (rare), gold (opening card and finale cards) |
| Card frame, rainbow foil and gold | As above, other finishes | Must match the silver frame exactly in shape |
| Card back | One back for every quote card | Night-sky theme; no website name, no text |
| Card pack | Foil trading-card pack, torn open at the top in the reveal | Pack on screen 310 × 490 px (make 930 × 1,470); one colour per running set: *Looking up*, *Discoverers*, *Leaving Earth* |

### Photos to find (real photos, not generated)

Quote cards use real photos (public domain or open licence, credit kept). Crop to 600 × 360 px, saved in `img/quotes/`. For the draft *Looking up* set of 8 (`docs/quote-sets.md`), these are missing:

| Card | Photo to find | Licence to check |
| --- | --- | --- |
| Looking up 2: Hopkins, "The Starlight Night" | Portrait of Gerard Manley Hopkins, or a starry night sky | Portrait: public domain (19th century) |
| Looking up 4: Whitman, "When I Heard the Learn'd Astronomer" | Portrait of Walt Whitman (e.g. Mathew Brady studio) | Public domain |
| Looking up 7: Jocelyn Bell Burnell, "stardust in your veins" | The Crab Nebula (its pulsar is the kind she discovered), e.g. Hubble | NASA/ESA: public domain or CC BY 4.0, credit needed |

The *Discoverers* and *Leaving Earth* sets will need 8 photos each once John agrees their quotes.

### Books

The 8 covers, spines and open-book images are final (see above). Only the Prelude to Foundation cover is still borrowed from Foundation.

## Home, galaxy, star chart, rocket, launch and opening (strand 1, 22 Dec 2026)

Every image another AI still has to make for these pages (Gemini creates, ChatGPT upscales). Nothing is being made yet: this is the list.
Files live in `mockups/lightkeeper/img/`. "Prompt" says whether `docs/art/prompts.md` already has one (by its section number).
Gemini's full size is 1344 × 756, so every full-screen image also needs the ChatGPT upscale to 3840 × 2160.

| Image | Where it appears | What it must show | Size | Prompt |
| --- | --- | --- | --- | --- |
| `home/earth-night.jpg` (replaces `home/earth-night-v1.jpg`) | Home before launch (`home-7.html`), and behind the opening (`moment.html?m=opening`) | Earth at night, simple and low horizon: empty launch pad + tower (the rocket is layered by code), ground telescope, field cabin, 8 plinths on a terrace wall, each wider with a blank brass front plate | 16:9, 3840 × 2160 | Yes, 1 (edit of v1) |
| `home/deck-open.jpg` (replaces stand-in `observatory-room.png`) | Home after launch (`home-7.html?launched=1`) | Ship observation deck: one big rounded window split by a thick centre bar, shutters folded open, black behind the glass, 8 pedestals, no wood | 16:9, 3840 × 2160 | Yes, 2 (v2 ready) |
| `home/deck-closed.jpg` | Home after launch, before the shutters open | The same deck with the blast shutters closed | 16:9, 3840 × 2160 | Yes, 2b |
| `rocket/ship-exterior.jpg` | Rocket page after launch (not wired yet) | Upper stage alone in space, side-on, window lit and looking into the same deck | 16:9, 3840 × 2160 | Yes, 3 |
| `rocket/r1-starship-cutaway.jpg` nose (and the `r1-cut`, `r1-blueprint`, `r1-sil` cut-outs made from it in code) | Rocket build page (`rocket.html`) | Current Starship cutaway with the nose redone: the deck from 2 seen behind the one window | 756 × 1673 now; upscale 2× | Yes, 4 |
| 15 part images `rocket/parts/*.png` | Rocket page: the pop-up for each part | Each part on black in the Starship style. Now from the old pre-Starship rocket; `gold-mirror` and `solar-dish` show outside add-ons John ruled out (16 Dec) | 448 × 378 cells now; 2× | **No.** Needs a prompt: one part sheet per system, same chat as 2 to 4 |
| `rocket/l2-ready.jpg` | Launch sequence frame 1 | Starship on the pad pre-dawn beside the tower and chopsticks, venting, shutters closed | 16:9, 3840 × 2160 | Yes, 4 (l2) |
| `rocket/l3-liftoff.jpg` | Launch frame 2 | Just clear of the tower on a column of flame, steam across the pad | 16:9 | Yes, 4 (l3) |
| `rocket/l4-staging.jpg` | Launch frame 3 | Upper stage lights its engines as the booster with its hot-staging ring falls away | 16:9 | Yes, 4 (l4) |
| `rocket/l5-booster-landing.jpg` | Launch frame 4 | Super Heavy booster caught by the tower chopsticks (now the old rocket) | 16:9 | **No.** Needs an l5 line in section 4 |
| `rocket/l4b-earth-night.jpg` | Launch, after staging (not wired yet) | Earth at night from orbit, city lights, thin airglow, ship small in a corner | 16:9 | Yes, 4 (l4b) |
| `rocket/l7-to-the-galaxy.jpg` | Launch last frame | Upper stage heading away towards a distant spiral galaxy | 16:9 | Yes, 4 (l7) |
| `moments/shutters-1..3.jpg` | Shutters moment (`moment.html?m=shutters`), before the Pale Blue Dot | Deck camera: closed, half open with a thin line of starlight, fully open on black | 16:9, 3840 × 2160 | Yes, 5 |

Kept as they are (no new art planned): `moments/pale-blue-dot.jpg` (NASA/JPL Voyager 1 photo); the colour galaxy `plate-lit-4k.jpg` / `plate-dark-4k.jpg` (`map.html`, already 4K); the star chart (`chart.html`), which is drawn in code; the 18 discovery-card images `disc/*.png` and 8 artefacts `artefacts/*.png` on Home (those belong to the story and rewards strand; `curie-notebook.png` repaint is prompt 7b).
