# Images to replace

**Which style each waiting picture needs (John, 30 Dec 2026).** This replaces any other look described below, such as "realistic museum-object photo style". What each picture must show, its size and its file name still hold.

| Pictures below | Style |
| --- | --- |
| Rocket, its 15 parts, launch, story Home, observation deck, shutters, big moment scenes | [Midnight Press](../design-collaboration/approved/midnight-press/README.md) |
| All nine plinth artefacts | Midnight Press |
| Card frames, backs and packs | Midnight Press (our reading) |
| People on the quote cards | The Radioactivity Lab's picture style. John said "might", so he sees one finished card before any others are made |
| Everything inside the simulations, all eight topics, and their story panels | The Radioactivity Lab's picture style (our reading; John said "potentially") |
| Crash pictures in the student notes | The Radioactivity Lab's picture style, as in their brief (our reading) |
| Space and rocketry cards, galaxies and nebulae | Real photos |
| Book covers | No change: real hardback covers |
| Book spines | **To be redrawn** (John, 30 Dec: "They don't look great"), each matching its cover; see Books, below |
| The galaxy painting on the Map | Stays. Not to be redrawn |

Pictures already on the site stay until John has approved their replacements.

Placeholders made by Claude so the mock-up works. Replace each one with final art in the same style, then delete its line here.

| Image | Used for | What it is now | What the final art should show |
| --- | --- | --- | --- |
| `mockups/lightkeeper/img/books/foundation.png` | Book 7, Prelude to Foundation | The Foundation cover (planet-wide city under a galaxy) reused, since Prelude is also set on Trantor | Can stay, or remake for Prelude: Trantor's domed city and the Imperial Palace grounds |

Made 16 Dec 2026 (ChatGPT "Create Sci Fi Covers" chat), **the spines now to be redrawn (30 Dec, see Books below)**: final covers for We Are Legion, HPMOR and Northern Lights
(trimmed to 345 x 439 by removing plain cloth rows), the 8 shelf spines (`img/books/spines/`), and the open-book
template (`img/books/open/`, recoloured per book from `img/books/cloth/` swatches). Source images are in the project files
(`revision-hub/books/`).

## Placeholder pictures (26 Dec 2026)

John, 26 Dec: put in placeholder pictures where final art is missing, "very obvious that they are placeholders... simple outlines, no details". Each one is a plain single-weight outline with a small "Placeholder" label, at the same size and file name as the picture that replaces it. All are made by `tools/art/make-placeholders.py` (colours `--ph-*` in `tokens.css`). The stand-ins they replaced are in git history (before this change). When final art arrives, save it over the file and delete its line here. The five big-moment pictures (moments/first-star, core, all-lit, all-main and rocket/l1-pad-dusk) carry no label, so students see no "Placeholder" word in a moment (31 Dec, for the demo).

| File | Page | Waits for |
| --- | --- | --- |
| `img/rocket/r1-starship-cutaway.jpg`, `r1-cut.png`, `r1-blueprint.png`, `r1-sil.png` | Rocket build page (`rocket.html`); part rectangles unchanged | ChatGPT's cutaway from the approved V4 model; then re-map the part rectangles |
| `img/rocket/parts/*.png` (15) | Rocket part pop-ups | ChatGPT's part pictures |
| `img/rocket/l1-pad-dusk.jpg`, `l2-ready.jpg`, `l3-liftoff.jpg`, `l4-staging.jpg`, `l5-booster-landing.jpg`, `l7-to-the-galaxy.jpg` | Launch sequence, "Rocket built" moment and its card, story Home before launch | ChatGPT's launch stills |
| `img/observatory-room.png` | Home after launch (`home-7.html?launched=1`); the window stays see-through | ChatGPT's deck (`home/deck-open.jpg`, `deck-closed.jpg`) |
| `img/moments/first-star.jpg`, `core.jpg`, `all-lit.jpg`, `all-main.jpg` | Big moments (`moment.html?m=...`), and the all-main card | ChatGPT's moment scenes (the real galaxy photos they used are kept for other pages) |
| `img/artefacts/hammer-feather.png`, `galileo-telescope.png`, `depth-gauge.png`, `silicon-sphere.png` | Artefact close-up and plinths | ChatGPT's corrected artefacts (set 3), and the new silicon sphere |

Left as they are on purpose: the labs (a "Still under construction" note in the top bar, `sims/core/placeholder.js`, labs thread, 26 Dec), the Radioactivity Lab, real photos, finished ChatGPT art, exam pictures, Earth at night on the story Home (`home/earth-night-v1.jpg`), and rocketry card 4 (needs a real photo or John's choice; rewards thread).

## Book extracts still to paste in

The repository is public, so in-copyright extracts are not stored in it. `mockups/lightkeeper/books.js`
records where each one starts and ends. John pastes the full text into the live hub.

## Story, rewards and artefacts: images for ChatGPT to make (22 Dec 2026)

ChatGPT is drafting images from this list and John chooses (22 Dec). It has creative control; how it works is in `docs/art/prompts.md`. Claude's strands only keep the list right. One style per set; no text or numbers in any image unless listed.

### Plinth artefacts (`mockups/lightkeeper/img/artefacts/`, shown in `artefact.html` and on the Home plinths)

All 9: object alone on a **pure black background** (the page blends black away), centred, lit from above, realistic museum-object photo style, matching the current set. Current files are 418 × 471 px but the close-up shows them up to 600 px wide, so the finals need **at least 1,250 × 1,410 px** (same shape). No labels, captions or text on the object.

| File | Must show | Facts it must get right | Change from the current image |
| --- | --- | --- | --- |
| `curie-notebook.png` | Open 1890s laboratory notebook, handwritten pages and sketches | Radioactive paper does **not** glow. Nothing luminous on the page | **DONE 22 Dec**: ChatGPT repaint with no glow, approved by John. Now on the site (836 × 941, black margin added so the case's mask doesn't clip it). The ChatGPT original is 1,182 × 1,331, a little under the 1,250 × 1,410 asked for |
| `hammer-feather.png` | Geological hammer and a falcon feather side by side | Apollo 15's hammer was an aluminium geological hammer (1.32 kg); the feather a falcon's | Current hammer is a modern blue-gripped rock pick: make it the Apollo-style hammer |
| `tesla-coil.png` | 1890s Tesla coil with sparks from the top | Sparks are violet-white streamers | No change to what it shows; a larger version only |
| `galileo-telescope.png` | Galileo's telescope | The real one (Museo Galileo, inventory 2427) is a long thin tube of wood covered in paper, 1.27 m long, no brass fittings, no tripod | Current image is a short brass-and-wood spyglass on a stand: remake as the real long, plain tube |
| `heat-shield.png` | Parker Solar Probe's heat shield, one face scorched | Carbon-foam core between carbon plates; Sun-facing side painted white | No change to what it shows; a larger version only |
| `depth-gauge.png` | Trieste's brass pressure/depth gauge | The dial must not contradict the dive: it read 37,800 feet at the bottom | Current dial runs 0 to 5,000: use an unnumbered dial, or one reaching 40,000 feet |
| `lodestone-compass.png` | A lodestone and an old brass compass | Lodestone is a dark, rough, naturally magnetic rock | No change to what it shows; a larger version only |
| `silicon-sphere.png` (new 28 Dec, placeholder outline now) | The Avogadro project's silicon-28 sphere AVO28-S5, the core skills artefact | A plain, mirror-polished grey ball of single-crystal silicon, about 94 mm across (fits in a hand), perfectly round, with no markings or text. Silicon is dark grey and shiny like metal, not clear like glass. It is usually shown resting on a small three-point holder | New: none yet |
| `golden-record.png` | Gold record half out of its engraved cover | 12-inch gold-plated copper disc; cover engraved with playing instructions | No change to what it shows; a larger version only |

### Quote cards (`mockups/lightkeeper/quote-cards.html`)

These are drawn in CSS now as placeholders. Card size on screen 268 × 430 px, so make finals at 3× (**804 × 1,290 px**).

| Image | Must show | Notes |
| --- | --- | --- |
| Card frame, silver finish | Metal trading-card frame with a window for the photo and a panel for the quote | Same frame in 3 finishes: silver (common), rainbow foil (rare), gold (opening card and finale cards) |
| Card frame, rainbow foil and gold | As above, other finishes | Must match the silver frame exactly in shape |
| Card back | One back for every quote card | Night-sky theme; no website name, no text |
| Card pack | Foil trading-card pack, torn open at the top in the reveal | Pack on screen 310 × 490 px (make 930 × 1,470); one colour per running set: *Looking up*, *Discoverers*, *Leaving Earth* |

### Photos to find (real photos, not generated)

**Portraits wait** for John's look at one finished card with a drawn person (30 Dec). Otherwise, quote cards use real photos (public domain or open licence, credit kept). Crop to 600 × 360 px, saved in `img/quotes/`. For the draft *Looking up* set of 8 (`docs/quote-sets.md`), these are missing:

| Card | Photo to find | Licence to check |
| --- | --- | --- |
| Looking up 2: Hopkins, "The Starlight Night" | Portrait of Gerard Manley Hopkins, or a starry night sky | Portrait: public domain (19th century) |
| Looking up 4: Whitman, "When I Heard the Learn'd Astronomer" | Portrait of Walt Whitman (e.g. Mathew Brady studio) | Public domain |
| Looking up 7: Jocelyn Bell Burnell, "stardust in your veins" | The Crab Nebula (its pulsar is the kind she discovered), e.g. Hubble | NASA/ESA: public domain or CC BY 4.0, credit needed |

The *Discoverers* and *Leaving Earth* sets will need 8 photos each once John agrees their quotes.

### Books

**All 8 spines are to be redrawn; the 8 covers are final.** John, 30 Dec 2026, about the spines on the ship's shelf: "These book covers are just placeholders I assume. They don't look great." The open-book pages stay. The Prelude to Foundation cover is still borrowed from *Foundation*, as before.

| File in `img/books/spines/` (same name as its cover in `img/books/`) | Book |
| --- | --- |
| `hitchhikers-guide.png` | *The Hitchhiker's Guide to the Galaxy*, Douglas Adams |
| `all-systems-red.png` | *All Systems Red*, Martha Wells |
| `the-martian.png` | *The Martian*, Andy Weir |
| `we-are-legion.png` | *We Are Legion (We Are Bob)*, Dennis E. Taylor |
| `enders-game.png` | *Ender's Game*, Orson Scott Card |
| `hpmor.png` | *Harry Potter and the Methods of Rationality*, Eliezer Yudkowsky |
| `foundation.png` | *Prelude to Foundation*, Isaac Asimov (the present cover was made for *Foundation*) |
| `northern-lights.png` | *Northern Lights*, Philip Pullman |

- **John's rules:** real hardback bindings in cloth or embossed boards, no dust jackets, no copied cover art, no spoilers.
- **Where they're seen:** standing together on the ship's bookshelf, about 17 px wide and 72 px tall each on a laptop (30 Dec try-out page).
- **What John saw:** the try-out page has plain, blank stand-in books, part of the room picture. They aren't the spines in this folder, and don't match the covers.
- **Problems with the spines in this folder:** all eight are the same design in a different colour, with nearly the same size. The cover picture is shrunk to a speck and none has a title, so at shelf size only colour tells them apart.

## Home, galaxy, star chart, rocket, launch and opening (strand 1, 22 Dec 2026)

Every image another AI still has to make for these pages (ChatGPT makes them, with creative control: `docs/art/prompts.md`). ChatGPT is drafting from this list and John chooses.

**On hold: every picture of the student's rocket**, marked below. John, 22 Dec: "the rocket is going to change. I want to go with a predicted future version of starship." Don't draft these until John has picked the design. The deck isn't on hold, but its window may need to match the new ship.

Files live in `mockups/lightkeeper/img/`. "Prompt" says whether `docs/art/prompts.md` already has one (by its section number).
The sizes are the space to fill, not a promise: keep the largest original ChatGPT gives, check its real size, and don't enlarge it just to reach a number.

| Image | Where it appears | What it must show | Size | Prompt |
| --- | --- | --- | --- | --- |
| `home/earth-night.jpg` (replaces `home/earth-night-v1.jpg`) | Home before launch (`home-7.html`), and behind the opening (`moment.html?m=opening`) | Earth at night, simple and low horizon: empty launch pad + tower (the rocket is layered by code), ground telescope, field cabin, 8 plinths on a terrace wall, each wider with a blank brass front plate | 16:9, 3840 × 2160 | Yes, 1 (edit of v1) |
| `home/deck-open.jpg` (replaces stand-in `observatory-room.png`) | Home after launch (`home-7.html?launched=1`) | Ship observation deck: one big rounded window split by a thick centre bar, shutters folded open, black behind the glass, 8 pedestals, no wood | 16:9, 3840 × 2160 | Yes, 2 (v2 ready) |
| `home/deck-closed.jpg` | Home after launch, before the shutters open | The same deck with the blast shutters closed | 16:9, 3840 × 2160 | Yes, 2b |
| **On hold.** `rocket/ship-exterior.jpg` | Rocket page after launch (not wired yet) | Upper stage alone in space, side-on, window lit and looking into the same deck | 16:9, 3840 × 2160 | Yes, 3 |
| **On hold.** `rocket/r1-starship-cutaway.jpg` nose (and the `r1-cut`, `r1-blueprint`, `r1-sil` cut-outs made from it in code) | Rocket build page (`rocket.html`) | Current Starship cutaway with the nose redone: the deck from 2 seen behind the one window | 756 × 1673 now; larger if possible | Yes, 4 |
| **On hold.** 15 part images `rocket/parts/*.png` | Rocket page: the pop-up for each part | Each part on black in the Starship style. Now from the old pre-Starship rocket; `gold-mirror` and `solar-dish` show outside add-ons John ruled out (16 Dec) | 448 × 378 cells now; 2× | **No.** Needs a prompt: one part sheet per system, same chat as 2 to 4 |
| **On hold.** `rocket/l2-ready.jpg` | Launch sequence frame 1 | Starship on the pad pre-dawn beside the tower and chopsticks, venting, shutters closed | 16:9, 3840 × 2160 | Yes, 4 (l2) |
| **On hold.** `rocket/l3-liftoff.jpg` | Launch frame 2 | Just clear of the tower on a column of flame, steam across the pad | 16:9 | Yes, 4 (l3) |
| **On hold.** `rocket/l4-staging.jpg` | Launch frame 3 | Upper stage lights its engines as the booster with its hot-staging ring falls away | 16:9 | Yes, 4 (l4) |
| **On hold.** `rocket/l5-booster-landing.jpg` | Launch frame 4 | Super Heavy booster caught by the tower chopsticks (now the old rocket) | 16:9 | **No.** Needs an l5 line in section 4 |
| **On hold.** `rocket/l4b-earth-night.jpg` | Launch, after staging (not wired yet) | Earth at night from orbit, city lights, thin airglow, ship small in a corner | 16:9 | Yes, 4 (l4b) |
| **On hold.** `rocket/l7-to-the-galaxy.jpg` | Launch last frame | Upper stage heading away towards a distant spiral galaxy | 16:9 | Yes, 4 (l7) |
| `moments/shutters-1..3.jpg` | Shutters moment (`moment.html?m=shutters`), before the Pale Blue Dot | Deck camera: closed, half open with a thin line of starlight, fully open on black | 16:9, 3840 × 2160 | Yes, 5 |

Kept as they are (no new art planned): `moments/pale-blue-dot.jpg` (NASA/JPL Voyager 1 photo); the colour galaxy `plate-lit-4k.jpg` / `plate-dark-4k.jpg` (`map.html`, already 4K); the star chart (`chart.html`), which is drawn in code; the 18 discovery-card images `disc/*.png` and 8 artefacts `artefacts/*.png` on Home (those belong to the story and rewards strand; `curie-notebook.png` repaint done 22 Dec).

## Forces Lab (`mockups/lightkeeper/sims/forces-lab.html`, strand 7, 22 Dec 2026)

ChatGPT drafts from this list and John chooses (22 Dec). The Starship pictures here show the real rocket for physics, so they aren't part of the hold on the student's rocket. John's lab already numbers its missing pictures (F44, F45 …); the same numbers are used here. The arrows, graphs, scales and labels stay drawn in code, so **no arrows, numbers or words in any image** unless listed.

### Objects and scenes in the simulations

Objects: alone on a transparent background, side-on, lit evenly, in one shared style. Sizes are twice the largest drawn size.

| Number | Where it appears | What it is now | What it must show, and what the physics needs | Size |
| --- | --- | --- | --- | --- |
| F44 | Lift-off, Air resistance, the hover and launch games, Check questions | Dashed outline | Starship on its Super Heavy booster, whole, upright, no flame (the flame is separate). True proportions: 123 m tall, 9 m wide | 160 × 2,190 |
| F45 | Air resistance, Coming home | Dashed outline | Dragon capsule, blunt heat shield at the bottom (it falls base first), no trunk | 400 × 400 |
| F46 | Air resistance, Coming home | Dashed outline | Two small drogue parachutes, open, lines meeting at the bottom | 600 × 700 |
| F47 | Air resistance, Coming home | Dashed outline | Four big main parachutes, open, orange and white; clearly much more area than F46 | 1,200 × 900 |
| F48 | Orbit | Plain blue disc | The Earth as a round disc from space, edge exactly circular and centred (the orbit is drawn round it), no atmosphere glow outside the edge | 1,200 × 1,200 |
| F50 | Motion graphs (booster catch), Momentum (separation), catch game | Dashed outline | Super Heavy booster alone, upright, grid fins at the top, 71 m by 9 m, no flame | 160 × 1,260 |
| F51 | Momentum (docking) | Dashed box | International Space Station, docking port facing left at mid height | 1,400 × 700 |
| F52 | F = ma, Orbit, Momentum (docking) | Dashed outline | Dragon with its trunk, side-on, nose to the right, nose cone open | 700 × 360 |
| F53 | Momentum (separation) | Dashed outline | Starship upper stage alone, lying nose right, 52 m by 9 m (same scale as F50) | 1,260 × 220 |
| no number | Lift-off, Motion graphs (booster catch), catch game | Lattice drawn in code | Launch tower with two catch arms, taller than F44 (about 146 m), arms at the height the booster is caught | 500 × 2,600 |
| no number | Lift-off | Sunset, sea and pad drawn in code | Launch site on a flat coast at dusk, wide, empty pad on the right, horizon low and level; plain sky above so the numbers stay readable | 2,560 × 1,440 |
| no number | Coming home | Clouds drawn in code | Two skies: high (dark blue, thin cloud) and low (clouds, sea at the bottom) that join top to bottom | 2,560 × 2,880 |
| no number | Motion graphs, Stopping distances, Resultant force questions, Momentum | Blue car drawn in code | One modern car side-on, facing right; wheels as separate pictures so they can turn. The crash also needs a version with the front crumpled and the passenger space unharmed | 800 × 300 |
| no number | Motion graphs | Hills and track drawn in code | Running track side-on with distant hills, wide, repeating left to right; no distance marks | 3,840 × 900 |
| no number | Stopping distances | Flat colour | Three straight roads side-on, same view: dry, wet (shine, puddles), icy (frost). No skid marks | 3,840 × 500 each |
| no number | Resultant force, F = ma | Crate drawn in code | Wooden crate, square, front-on, blank plate for the mass | 600 × 600 |
| no number | Resultant force | Colour strips | Four floor surfaces that repeat: ice, wood, carpet, smooth air table. They must look clearly more or less slippery | 1,200 × 300 each |
| no number | F = ma (weight) | Coloured backgrounds | Ground and sky for the Earth, the Moon, Mars and Jupiter. The Moon has a black sky; Jupiter has no solid ground, so cloud tops only | 2,560 × 1,440 each |
| no number | F = ma (weight) | Drawn in code | Newtonmeter with a blank scale and hook (the pointer and numbers stay in code) | 300 × 900 |
| no number | Coming home, Check questions | Stick figure | Skydiver in two poses: spread out flat, and head down; plus an open parachute. Same person, same scale | 800 × 800 each |
| no number | Springs | Drawn in code | Clamp stand, mass hanger and 100 g slotted masses. The spring, rubber band, wire and ruler stay in code because they stretch and are measured | 600 × 1,600 |
| no number | Momentum | Coloured blocks | Two air-track gliders (same length, one blue, one orange) and a level air track | 600 × 300; track 2,560 × 200 |
| no number | Momentum (push off) | Simple figures | Two astronauts in spacesuits, side-on, facing each other, hands out, not touching anything else | 600 × 900 each |
| no number | Moments | Drawn in code | Triangular pivot, wooden beam (uniform, no marks), hanging weights; and a flat bridge deck with two end supports and a lorry side-on | 2,000 × 200 beam; lorry 900 × 450 |
| no number | Resultant force, Springs, Momentum, Moments | Wall, lamps and bench drawn in code | School physics laboratory wall and bench, dim and plain in the middle so arrows stay readable | 2,560 × 1,440 |
| no number | Check questions | Drawn in code | Small objects: spanner on a nut, door from above, tennis ball and racket, book on a table, hanging lamp, tower crane with counterweight, hammer and feather | 800 × 600 each |

### Story panels ("Beyond the spec")

**Hidden from students since 29 Dec** until the pictures are drawn (`docs/labs-stories-saved.md`). Not needed for January.

One comic style for the whole set (the pages already use comic lettering). 124 panels are empty. Panels are cropped to between 256 × 316 and 420 × 316, and the caption covers the top quarter, so make each **1,260 × 950** with the subject in the middle and quiet space at the top. Real people need a likeness checked by John. Panel 72 is the only picture already in the file.

| Panel | Story | What it must show | What it must get right |
| --- | --- | --- | --- |
| 1 | 9.58 seconds | Berlin stadium at night, eight sprinters in the blocks |  |
| 2 | 9.58 seconds | Young Bolt as a cricket fast bowler, Jamaica |  |
| 3 | 9.58 seconds | The gun fires, Bolt rising out of the blocks |  |
| 4 | 9.58 seconds | Bolt at full speed, mid-stride, crowd a blur |  |
| 5 | 9.58 seconds | Bolt across the line, the clock reads 9.58 |  |
| 6 | Still coasting | Rocket launch, Florida, 1977 |  |
| 7 | Still coasting | Voyager 1 passing Jupiter | Voyager 1 has one large white dish and a long thin boom |
| 8 | Still coasting | Voyager 1 alone in the dark, dish towards a tiny Sun | No flame or thrust: it is coasting |
| 9 | Still coasting | Small thrusters puffing on the probe |  |
| 10 | Still coasting | The golden record and its cover |  |
| 11 | Still coasting | A faint distant star far ahead of the probe |  |
| 12 | The hammer and the feather | Ancient Greek teacher with students, a stone and a leaf |  |
| 13 | The hammer and the feather | Galileo with a ramp and rolling balls |  |
| 14 | The hammer and the feather | David Scott on the Moon holding a hammer and a feather | No air: no dust hanging, black sky, sharp shadows |
| 15 | The hammer and the feather | Hammer and feather side by side in the grey dust | Lying on the ground, already landed |
| 16 | The hammer and the feather | The lunar module Falcon on the Moon |  |
| 17 | From the edge of space | Joe Kittinger stepping out of an open gondola, 1960 |  |
| 18 | From the edge of space | Huge thin balloon rising at dawn, capsule below |  |
| 19 | From the edge of space | Older Kittinger at a mission control desk with a headset |  |
| 20 | From the edge of space | Baumgartner standing on the capsule step, Earth curving below |  |
| 21 | From the edge of space | Tiny figure falling against a black sky | No parachute yet |
| 22 | From the edge of space | Parachute open over the New Mexico desert |  |
| 23 | The trains that stopped themselves | Coastline of north-east Japan, the sea calm, 2:46 pm |  |
| 24 | The trains that stopped themselves | Bullet train at speed through the countryside |  |
| 25 | The trains that stopped themselves | Seismometer in a box by the shore, needle jumping |  |
| 26 | The trains that stopped themselves | Train slowing, sparks under the wheels, power lines dark |  |
| 27 | The trains that stopped themselves | Passengers safe in a stopped train, phones out |  |
| 28 | Hooke’s secret code | Robert Hooke from behind at a workbench of springs (no confirmed portrait of him survives) |  |
| 29 | Hooke’s secret code | Printed page with the jumbled letters |  |
| 30 | Hooke’s secret code | Pocket watch opened to show its spiral balance spring |  |
| 31 | Hooke’s secret code | Christiaan Huygens frowning at a letter |  |
| 32 | Hooke’s secret code | Spring scales, car springs, a trampoline |  |
| 33 | The fastest man on Earth | Desert test track, a rocket sled on rails, 1950s |  |
| 34 | The fastest man on Earth | John Stapp strapped into the sled seat, helmet on |  |
| 35 | The fastest man on Earth | Sled blasting along the track in a cloud of smoke |  |
| 36 | The fastest man on Earth | Water brakes throwing up a wall of spray | Spray in front of and beside the sled, sled slowing |
| 37 | The fastest man on Earth | Car seat belt clicking shut, an air bag behind |  |
| 38 | Saving the Leaning Tower | Medieval builders on the first three floors, ground sinking |  |
| 39 | Saving the Leaning Tower | The tower half built, upper floors bending back |  |
| 40 | Saving the Leaning Tower | The tower in 1990, closed, tape across the door |  |
| 41 | Saving the Leaning Tower | Lead blocks stacked at the foot of the high side |  |
| 42 | Saving the Leaning Tower | Engineers drilling soil out from under the high side |  |
| 43 | Saving the Leaning Tower | Tourists climbing the tower again |  |
| 54 | The rocket that came back | Old rocket stages tumbling into the sea |  |
| 55 | The rocket that came back | Falcon 9 booster tipping over on a drone ship at sea |  |
| 56 | The rocket that came back | Falcon 9 lifting off at night, Cape Canaveral |  |
| 57 | The rocket that came back | Booster turning round high above the Earth, engines lit |  |
| 58 | The rocket that came back | Booster coming down on one engine, legs out, at night | Flame points down; the booster is falling more slowly, not rising |
| 59 | The rocket that came back | Booster standing on the landing pad, floodlit |  |
| 60 | Caught! | Starship lifting off from Starbase, Texas, early morning |  |
| 61 | Caught! | Super Heavy booster falling back, engines first |  |
| 62 | Caught! | Close-up of the grid fins at the top of the booster | Four lattice (waffle) grid fins |
| 63 | Caught! | Booster hovering beside the tower on a column of flame |  |
| 64 | Caught! | The tower’s two arms closing round the booster |  |
| 65 | Caught! | Booster hanging from the arms, smoke clearing |  |
| 66 | Splashdown | Behnken and Hurley in white suits, walking out to the rocket |  |
| 67 | Splashdown | Dragon undocked, the space station behind it |  |
| 68 | Splashdown | Dragon re-entering, heat shield glowing | Blunt base first; glow on the base, not the nose |
| 69 | Splashdown | Dragon under four big orange and white parachutes | Four main parachutes |
| 70 | Splashdown | Dragon floating in the sea, recovery boats coming |  |
| 71 | Splashdown | The two astronauts waving beside the capsule on the ship |  |
| 73 | Hari Raya in orbit | Soyuz rocket lifting off from Baikonur |  |
| 74 | Hari Raya in orbit | The space station over the Earth at sunrise |  |
| 75 | Hari Raya in orbit | Sheikh Muszaphar Shukor floating at a window, the Earth below |  |
| 76 | Hari Raya in orbit | Sharing satay with the crew in weightlessness |  |
| 77 | Hari Raya in orbit | Working at an experiment rack on the station |  |
| 78 | Hari Raya in orbit | Soyuz capsule under its parachute over the Kazakh steppe |  |
| 79 | A car in space | Falcon Heavy on the pad: three boosters side by side |  |
| 80 | A car in space | Red sports car with a spacesuit dummy, the Earth behind |  |
| 81 | A car in space | Two side boosters landing side by side |  |
| 82 | A car in space | Splash in the sea beside a drone ship |  |
| 83 | A car in space | The car and the dummy far from Earth, tiny Sun | No flame from the car |
| 84 | A car in space | Orbit of the car round the Sun, past the orbit of Mars | The orbit is an ellipse crossing past Mars’s orbit, Sun at one focus |
| 85 | Docking | Dragon approaching the space station, nose cone open |  |
| 86 | Docking | Dragon and the station above the Earth, a small gap between |  |
| 87 | Docking | Hurley and Behnken watching touch screens inside Dragon |  |
| 88 | Docking | Dragon’s docking ring touching the station’s port |  |
| 89 | Docking | Close-up of hooks locking the two together |  |
| 90 | Docking | Astronauts hugging at the open hatch |  |
| 91 | The bellyflop | Starship prototype SN8 standing on its pad at Boca Chica, Texas, late afternoon |  |
| 92 | The bellyflop | Starship climbing on three engines |  |
| 93 | The bellyflop | Starship tipping over on to its side, high up |  |
| 94 | The bellyflop | Starship falling flat, belly down, four flaps out | Flat, belly to the ground; no engine flame |
| 95 | The bellyflop | Starship swinging upright just above the ground, engines relit | Flames down |
| 96 | The bellyflop | A fireball on the landing pad |  |
| 97 | The bellyflop | Starship SN15 standing on the pad after landing, a little smoke at its base |  |
| 98 | Dropping the empty stage | Saturn V on the pad at dawn, July 1969 |  |
| 99 | Dropping the empty stage | Five huge F-1 engines at full power, seen from below |  |
| 100 | Dropping the empty stage | Saturn V high in the sky, a long flame behind |  |
| 101 | Dropping the empty stage | Three Apollo astronauts pressed back into their seats |  |
| 102 | Dropping the empty stage | The empty first stage falling away, the second stage lighting | Gap between the stages; first stage engines off |
| 103 | Dropping the empty stage | The tiny command module alone, the Earth behind |  |
| 104 | The fastest thing ever built | Parker Solar Probe on top of its rocket, night launch, 2018 |  |
| 105 | The fastest thing ever built | The probe swinging past Venus |  |
| 106 | The fastest thing ever built | The probe diving towards a huge Sun, heat shield in front | Heat shield faces the Sun |
| 107 | The fastest thing ever built | Close-up: white heat shield glowing, instruments in its shadow |  |
| 108 | The fastest thing ever built | Mission control, one green signal on a screen |  |
| 109 | The fastest thing ever built | The probe’s long thin orbit round the Sun, with Venus | Long thin ellipse with the Sun near one end, not in the middle |
| 110 | Seven minutes to stop | Capsule streaking into the orange sky of Mars, heat shield glowing | Heat shield first |
| 111 | Seven minutes to stop | Huge striped parachute open above the capsule |  |
| 112 | Seven minutes to stop | Heat shield dropping away, the rover folded inside |  |
| 113 | Seven minutes to stop | Rocket-powered descent stage firing its engines above the crater | Flames down, clear of the wheels |
| 114 | Seven minutes to stop | Rover hanging on cables under the hovering descent stage | Cables straight and vertical |
| 115 | Seven minutes to stop | Wheels touching the dust of Jezero Crater |  |
| 116 | Seven minutes to stop | Mission control at JPL cheering, masks on, Swati Mohan at her desk |  |
| 117 | Weighing an astronaut | Astronaut floating above bathroom scales that read zero | Feet not pressing on the scales |
| 118 | Weighing an astronaut | Astronaut gripping the Russian body-mass device, like a pogo stick |  |
| 119 | Weighing an astronaut | A spring pushing an astronaut along a guide rail (the NASA device) |  |
| 120 | Weighing an astronaut | Stopwatch and a spring bouncing a small mass and a big mass | Same spring; the bigger mass must look bigger |
| 121 | Weighing an astronaut | A 1960s test rig: a tray on springs bouncing with a weight on it |  |
| 122 | Weighing an astronaut | Doctor checking an astronaut’s chart on Earth |  |
| 123 | Steering a rocket | Rocket balanced on a finger, like a broomstick |  |
| 124 | Steering a rocket | Close-up of a rocket engine tilted on its mount |  |
| 125 | Steering a rocket | Rocket with its flame angled to one side, nose starting to turn | Flame angled the opposite way to how the tail is pushed: tail pushed one way, nose turns the other |
| 126 | Steering a rocket | Saturn V engines: four outer ones tilted, the centre one fixed |  |
| 127 | Steering a rocket | Rocket arcing over from straight up towards the horizon |  |
| 128 | Steering a rocket | Super Heavy booster with its centre engines tilted as it lines up with the tower | Only the centre engines tilt |
| 129 | Nudging an asteroid | Telescope dome at night, an asteroid dot circled on a screen |  |
| 130 | Nudging an asteroid | DART spacecraft with two long solar panels |  |
| 131 | Nudging an asteroid | Two asteroids: big Didymos and its small moon Dimorphos |  |
| 132 | Nudging an asteroid | Last camera view: the boulder-covered surface filling the frame |  |
| 133 | Nudging an asteroid | A bright plume of dust spraying from the small asteroid | Dust sprays back the way DART came from |
| 134 | Nudging an asteroid | Astronomers comparing two orbit timings on a screen |  |
| 135 | Nudging an asteroid | The Earth, safe, with a tiny asteroid passing far away |  |

Forces Lab stand-ins (25 Dec): rocket, capsule, Dragon, parachutes, space station and Earth are drawn in code in `sims/forces/pictures.js` until F44 to F53 are made. The small drawings on the information cards (`sims/forces/cards.js`) can stay.

## Electricity Lab (`mockups/lightkeeper/sims/electricity-lab.html`)

Circuits use the standard exam symbols and graphs are drawn by the page, so these need no pictures. LDRs and thermistors needs five, in the labs' picture style (cream bodies, plum outlines, amber details, grey metal), side on, with a clear background. The page adds every number, label, ray and bubble.

| Picture | Where | Now | Must stay right | Status |
| --- | --- | --- | --- | --- |
| Bench lamp | LDRs and thermistors, left | Stand-in drawn in code (`ltLamp`) | Shines down onto the LDR. Send it unlit: the page draws the beam, which gets brighter | For ChatGPT, after 29 Dec |
| LDR on a small block | Under the lamp | Stand-in (`ltLamp`) | A pale disc with a zigzag track, facing up into the light, with two leads | For ChatGPT, after 29 Dec |
| Beaker of water on a hot plate | LDRs and thermistors, left | Stand-in (`ltBath`) | Glass must be see-through. The page adds the water, ice, bubbles and steam | For ChatGPT, after 29 Dec |
| Thermistor bead and thermometer | In the beaker | Stand-in (`ltBath`) | The bead and its two leads are one file, the empty thermometer another. The bulb and the bead are under the water. The page draws the liquid | For ChatGPT, after 29 Dec |
| Meter with a blank screen | Light meter, thermometer, ohmmeter | Stand-in (`ltMeter`) | No numbers or words on it | For ChatGPT, after 29 Dec |

Static electricity (S70 to S72, 24 Dec) needs these, in the same style. The page adds every charge and label.

| Picture | Where | Now | Notes | Who |
| --- | --- | --- | --- | --- |
| Hand and rod (four rods) | Charging by friction, left and right | Stand-in drawn in code (`rbHand`, `rbRod`, `rbPaper`) | Rods plain, so charges can be read on top | For ChatGPT, after 29 Dec |
| Woollen cloth | Under the rod | Stand-in drawn in code (`rbRod`) | Plain; moves with each rub | For ChatGPT, after 29 Dec |
| Clamp stand and metal ball | Forces between charges | Stand-in drawn in code (in `draw`, `chBall`) | The page draws the thread and the charges | For ChatGPT, after 29 Dec |
| Electroscope, leaf separate | Forces between charges | Stand-in drawn in code (`chScope`) | The leaf turns about its top end | For ChatGPT, after 29 Dec |
| Aircraft and tanker lorry | Static: dangers and uses | Stand-in drawn in code (`suPlane`) | One ground line; the page draws the hose, earth wire and spark | For ChatGPT, after 29 Dec |
| Ink nozzle | Static: dangers and uses | Stand-in drawn in code (`suInk`) | The page draws the plates, drop, path and scale | For ChatGPT, after 29 Dec |
| Photocopier parts: drum, charging wire, toner box, hot rollers | Static: dangers and uses | Stand-in drawn in code (`suCopier`) | Separate pieces; the drum turns | For ChatGPT, after 29 Dec |
| Spray gun and metal gate | Static: dangers and uses, Learn and Check | Stand-in drawn in code (`suSpray`) | The page draws the drops | For ChatGPT, after 29 Dec |

Mains safety (S21, 24 Dec) needs these, in the same style. The page adds every wire, label and reading.

| Picture | Where | Now | Notes | Who |
| --- | --- | --- | --- | --- |
| Toaster, desk lamp and hair dryer, cut open | Mains safety | Stand-in drawn in code (`msScene`) | Two metal cases and one plastic case with two layers; plain dark inside | For ChatGPT, after 29 Dec |
| Person, two poses | Mains safety | Stand-in drawn in code (`msScene`) | Hand down, and hand reaching left to the case | For ChatGPT, after 29 Dec |
| Table and supply box | Mains safety | Stand-in drawn in code (`msScene`) | The page writes Live, Neutral and Earth on the box | For ChatGPT, after 29 Dec |
| Fuse and circuit breaker, close up | Mains safety | Stand-in drawn in code (`msDevice`) | Each working, and after a fault | For ChatGPT, after 29 Dec |

Waves Lab (24 Dec) needs these, in the same style. The page draws every wave, arrow, label, reading and scale.

| What | Where | Now | What it needs | Status |
| --- | --- | --- | --- | --- |
| Motor with a moving arm | Wave basics | Stand-in drawn in code (`wvScene`) | Seen from the side; the arm is a separate piece that the page moves | For ChatGPT, after 29 Dec |
| Stand, rail and water tank | Wave basics, new version | Stand-in drawn in code (`wbRope`, `wbSpring`, `wbPond` in `waves/wave-bench.js`) | Stand and rail from the side; a glass tank seen from slightly above. The page draws the rope, the spring and all the water | For ChatGPT, after 29 Dec |
| Duck, side view and from above | Wave basics | Stand-in drawn in code (`wvDuck`) | Two pictures of the same toy duck; the waterline is level in the side view | For ChatGPT, after 29 Dec |
| Metre rule | Wave basics, Wave equations | Stand-in drawn in code (`wvRule`) | Blank rule; the page adds the marks and numbers | For ChatGPT, after 29 Dec |
| Ripple tank frame and dipper | Wave equations | Stand-in drawn in code (`weScene`) | Seen from above; plain water, no ripples | For ChatGPT, after 29 Dec |
| Loudspeaker and radio mast | Wave equations | Stand-in drawn in code (`weScene`) | Side view, both on the left, sending waves to the right | For ChatGPT, after 29 Dec |
| Toy boat from above | Doppler, reflection and refraction | Stand-in drawn in code (`dpBoat`) | From straight above, pointing right; the page moves it and draws the ripples | For ChatGPT, after 29 Dec |
| Car, train and person at the roadside | Doppler, reflection and refraction | Stand-in drawn in code (`person` in `waves/doppler.js`) | Car and train from above; two question pictures | For ChatGPT, after 29 Dec |
| Torch | Light, sound and ray diagrams | Stand-in drawn in code (`ryTorch`) | Side view, pointing right; the page turns it and draws the ray | For ChatGPT, after 29 Dec |
| Flat mirror | Light, sound and ray diagrams | Stand-in drawn in code (`ryScene`) | Seen edge-on, a long thin strip with its back shaded | For ChatGPT, after 29 Dec |
| Person clapping two blocks, and a tall building | Light, sound and ray diagrams | Stand-in drawn in code (`ryEcho`) | Side view, two separate pieces; the page moves the building | For ChatGPT, after 29 Dec |
| Ship and fish | Light, sound and ray diagrams | Stand-in drawn in code (`rySea`) | Side view, waterline level; echo questions | For ChatGPT, after 29 Dec |
| Ray box | Refraction and refractive index | Stand-in drawn in code (`rxBox`) | From straight above, light leaving to the right; the page turns it and draws the ray | For ChatGPT, after 29 Dec |
| Clear blocks: rectangle, semicircle, prism | Refraction and refractive index | Stand-in drawn in code (`rxScene`) | From straight above on white paper; the outline must stay exactly the shape the page draws, because the rays are worked out from it | For ChatGPT, after 29 Dec |
| Protractor | Refraction, Light and ray diagrams | Stand-in drawn in code (`rxPro`, `ryPro`) | Clear plastic, no numbers; the page adds marks and numbers | For ChatGPT, after 29 Dec |
| Semicircular block, length of optical fibre, right-angled prism | Total internal reflection | Stand-in drawn in code (`tiBlock`, `tiFibre`, `tiPrism`) | Glass look on a dark bench, exact outlines, no light drawn in | For ChatGPT, after 29 Dec |
| Lamp, prism, thermometer and fluorescent card | The EM spectrum | Stand-in drawn in code (`emPrism`) | Separate pieces on a dark bench, the prism an exact triangle; the page draws the light and the colours | For ChatGPT, after 29 Dec |
| Sun, Moon and Earth | The EM spectrum | Stand-in drawn in code (`emRace`) | Three round pictures for the ends of the race | For ChatGPT, after 29 Dec |
| Eight jobs: radio mast, hill and house; satellite and dishes; oven and food; night camera and person; optical fibre; fluorescent lamp; arm with a broken bone and its X-ray picture; syringes in a sealed packet | Uses and dangers of EM waves | Stand-ins drawn in code (`euScene`) | One simple scene each, side view, source on the left; the page draws the waves and what changes | For ChatGPT, after 29 Dec |
| Skin and body tissue, with four shields | Uses and dangers of EM waves | Stand-in drawn in code (`euBody`) | A cut through skin and tissue; clothes, metal mesh and thick lead as separate pieces; the page draws the waves and the damage | For ChatGPT, after 29 Dec |
| Loudspeaker, and the heads of a person, a dog and an elephant | Sound and hearing | Stand-ins drawn in code (`haHead`) | Side view, all facing the loudspeaker on the left, ears easy to see; the page draws the sound | For ChatGPT, after 29 Dec |
| Person hitting two blocks, and person with a stopwatch | Sound and hearing | Stand-ins drawn in code (`haMan`, `haField`) | Side view, facing each other, in a field; the blocks apart and together as two pictures | For ChatGPT, after 29 Dec |
| Two microphones on stands and an electronic timer | Sound and hearing | Stand-ins drawn in code (`haMics`) | Side view, separate pieces; the page moves microphone 2 and writes the reading | For ChatGPT, after 29 Dec |
| Oscilloscope case, tuning fork, microphone | Oscilloscope traces | Stand-ins drawn in code (`ocScreen`, `ocBench`) | The case is a frame round an empty screen of 10 by 8 squares; the page draws the squares and the trace | For ChatGPT, after 29 Dec |

## Reward cards: rocketry and space photos (strand 5, updated 25 Dec 2026)

Done 25 Dec: 15 of the 16 cards now use the real photo from its agency, saved at most 1600 px in `mockups/lightkeeper/img/cards/`. The credit and source page for each are in `rewards.js` (`LK_SLOTS`), and `card.html?c=<id>` shows them. These are photos, not pictures to make: only the card's frame, wrapper and binder go to ChatGPT (brief `design-collaboration/briefs/2026-12-25-quote-cards-claude.md`).

| Card | Photo | Source | Status |
| --- | --- | --- | --- |
| Rocketry 4: Gagarin and Tereshkova, 1961 and 1963 | `img/cards/gagarin-tereshkova.jpg` (ChatGPT's matched pair, our line and names) | John's choice (2 Jan 2027) of two Soviet-era press portraits. Owner and licence NOT confirmed, source not traced. Faces checked unchanged against his originals | **Swap if rights are questioned** |
| Rocketry 2: V-2 | A 1946 US Army launch at White Sands, not the 1944 flight | NASA image 9131496 | Done; the photo's caption says so |
| Rocketry 3: Sputnik 1 | A full-size model at the Paris Air Show, 1975 | NASA image S76-22361 | Done; the caption says it's a model |
| All the others | Goddard 1926, Apollo 11 AS11-40-5903, Voyager 1 launch PIA21747, Falcon 9 SES-10 (SpaceX, CC0), Starship Flight 16 ship catch (SpaceX; John, 1 Jan 2027: SpaceX photos are fine); Blue Marble, Earthrise, Saturn PIA17172, Pluto PIA19952, Pillars Webb 2022 (weic2216a), Roman Milky Way heart, M87* (eso1907a, CC BY 4.0), Webb's First Deep Field | NASA, ESA/Hubble, ESO, SpaceX | Done |
| Rocketry slides' flags | Russian flags on the Soviet missions | Don't reuse: the missions were Soviet, not Russian | Dropped |

## Radioactivity Lab (`mockups/lightkeeper/sims/radioactivity-lab.html`, version 39, 22 Dec 2026)

John's lab numbers its own pictures; the same numbers are used here. These 13 are the ones not drawn yet: the stories show a numbered box in their place. They must match the comic style of the 108 already in the lab. The apparatus, nuclei, graphs and scales are drawn by the lab and stay.

| Number | Story | What it must show |
|---|---|---|
| 109 | The poisoned teapot | Hotel bar at night: Litvinenko, two men in shadow, a teapot |
| 110 | The poisoned teapot | Doctor holds a Geiger counter to an arm: zero |
| 111 | The poisoned teapot | Inside the body: short alpha tracks among cells |
| 112 | The poisoned teapot | A scientist at night, a graph with one tiny spike |
| 113 | The poisoned teapot | Investigators in white suits sweep a hotel room |
| 114 | The poisoned teapot | Night map of London with a plane |
| 115 | The poisoned teapot | The 2016 inquiry room: judge from behind, files |
| 116 | The poisoned teapot | A white china teapot |
| 117 | Added to the other stories | Children walk to school, the plant on the horizon |
| 118 | Added to the other stories | A worker’s shoes set off an alarm, Sweden |
| 119 | Added to the other stories | Lines of buses leave the town |
| 120 | Added to the other stories | Doctors find her bones are radioactive |
| 121 | Added to the other stories | Steel helmet: many holes, thin beams meeting |

Detection's scene (23 Dec 2026) is drawn in code in the same flat style, in `sims/radioactivity/detect.js`. Wanted from ChatGPT, one flat style for all, with nothing important in the middle or the bottom fifth, where the counter stands:

| Picture | What it must show |
|---|---|
| Classroom | Window, whiteboard, shelf |
| At sea | Boat rail, open water, no land in sight |
| Granite house | Speckled granite walls, small window on to a moor, fireplace |
| Cellar | Stone walls, steps up to daylight, barrels |
| Plane | Cabin windows, curved cloud tops far below, dark blue sky |
| Counter with GM tube | A counter with a digital display and a meter; a GM tube in a clamp pointing down at a small source |
| Film badge and developed film | Badge held above the source; the developed film large, its darkness set by the lab |

## Trial light lab page (`mockups/lightkeeper/sims/trial/motion.html`, 22 Dec 2026)

Both pictures are cut out of ChatGPT's small page designs, so they are soft on a big screen. Needed only if John chooses this look.

| File | What it is | Needed instead |
|---|---|---|
| `sims/trial/img/car.webp` | Blue hatchback, side view, 415 px wide | The same car on its own, clear background, wheels level, about 1200 px wide |
| `sims/trial/img/road-view.webp` | Mountains, pines and the observatory at sunset, patched where the car and road were | The same view with no car or road, wide enough to slide past (about 3200 × 680) |

## Motion graphs lab (`mockups/lightkeeper/sims/motion-lab.html`, 23 Dec 2026)

Brief for ChatGPT: `design-collaboration/briefs/2026-12-23-lab-road-art-claude.md`. Everything is now drawn in code in the Radioactivity Lab's flat style (John, 23 Dec: no near-photographic pictures).

| Where | Now | Wanted |
|---|---|---|
| Car | Drawn in code, wheels turn | Car side view, 1200 px, with separate wheels |
| Scenery | Two flat hill shapes drawn in code | A far layer and a near layer with edges that join |
| Road, light gates | Drawn in code | Road surface and a light gate |
| Booster scene | Booster, tower, arms and sky drawn in code | One picture each |
| Check: trolley, ramp, falling ball | Drawn in code | One style with the rest, after the lab scenes |

## Energy Lab (`mockups/lightkeeper/sims/energy-lab.html`, 24 Dec 2026)

Everything is drawn in code as a stand-in. One flat style with the other labs: cream bodies, plum outlines, amber details, grey metal. Parts that move must be separate pictures.

| Where | Now | Wanted |
|---|---|---|
| Energy stores: falling ball | Student on a tower, ball, 5.0 m arrow | Student, tower, ball; the student's whole head must show on a phone |
| Energy stores: toy car, braking car | Drawn in code, wheels turn and glow | Toy car with rubber-band launcher; car side view with separate wheels |
| Energy stores: gas burner | Gas bottle, burner, tripod, beaker, thermometer | One set, with the flame and the water separate |
| Energy stores: torch, magnets | Drawn in code | Torch cut away to show the battery and lamp; two bar magnets with hands that leave N and S clear |
| Efficiency: motor test | Power supply, joulemeter, motor, pulley, 1.0 kg load on a bench | One set in the same style as the Electricity Lab's meters |
| Conduction, convection and radiation | Bars in hot water, tank and heater, ball in a dome: drawn in code | Four metal bars with a temperature strip each; glass tank with a separate heater; hot ball on a stand with a rod; the particles stay in code |
| Radiation and insulation | Three cans, heater, cube, beaker: drawn in code | One can and one cube in matt black, dull grey and shiny silver; infrared heater; beaker with lid, wool and foil as separate pieces; the waves stay in code |
| Work done | Crate, person with a bag, trolley on a ramp: drawn in code | Crate on a rough floor and on ice; one student, side view, lifting, carrying and holding a bag; trolley and ramp as separate pieces (the ramp's slope changes in code); arrows stay in code |
| GPE and KE | Load on a hoist, car, cart on a curved track: drawn in code | Hoist and load on Earth and on the Moon; one car, side view, wheels separate; cart and light gate; the track stays in code so its height is exact |
| Power | Two lamps, heater with meters, student on stairs: drawn in code | One lamp off and on; heater in a metal block, joulemeter and stopwatch with empty displays; student in two climbing poses; a flight of 12 stairs, side view |
| Power stations | Seven simple power stations: drawn in code | Boiler, reactor, hot rocks, mirrors and tower, two lakes, wind turbine and solar cells in one style; turbine blades, generator and pylon as separate pieces; no words |

## Matter Lab (`mockups/lightkeeper/sims/matter-lab.html`, 24 Dec 2026)

Everything is drawn in code as a stand-in. Same flat style as the other labs: cream bodies, plum outlines, amber details, grey metal. Parts that move must be separate pictures.

| Where | Now | Wanted |
|---|---|---|
| Density | Blocks and cubes of metals, balance: drawn in code | One set of blocks in clearly different metals; a top-pan balance with an empty display |
| Measuring density | Ruler, balance, measuring cylinder, displacement can, stone: drawn in code | One set of apparatus, side view, with no readings or scales in the picture (scales stay in code so they are exact) |
| Pressure | Box on foam, drawing pin and thumb, student on snow: drawn in code | Box in three positions; thumb and pin; one student, side view, with snowshoes, boots and heels as separate pieces |
| Pressure in liquids and gases | Tank, pressure sensor, bottle with holes on a stand: drawn in code | Glass tank and sensor (the sensor turns); bottle on a stand; water jets stay in code |
| Changes of state | Beaker, ice, heater, thermometer: drawn in code | Beaker, ice cubes, electric heater plate, each separate; the thermometer's liquid and scale stay in code |
| Specific heat capacity | Metal block, heater, joulemeter: drawn in code | Blocks of aluminium, copper and iron, each with two holes; immersion heater; insulating jacket; joulemeter with an empty display |
| Pressure in a gas | Gas box and gauge: drawn in code | Gas box with thick glass walls and a loose lid; pressure gauge with an empty dial and a separate needle |
| Absolute zero | Sealed box of gas in a chamber, gauge: drawn in code | Sealed glass flask inside a chamber that heats and cools it (it goes down to −273 °C, so never a water bath); the same gauge on a pipe |
| Molecular speed | Gas box and thermometer: drawn in code | The same gas box; the thermometer stays in code |
| Gas laws | Gas syringe, sealed can, gauge: drawn in code | Gas syringe with its piston separate (it slides straight along the tube); sealed can; the same gauge |

In all six, the page draws every molecule, reading, scale and graph. The brief for these is section 11 of `design-collaboration/briefs/2026-12-24-lab-pictures-chatgpt-brief.md`.

The other six Matter simulations (changes of state, specific heat capacity, gas molecules and pressure, absolute zero, molecular speed, gas laws) also show stand-ins. What to draw is in section 11 of `design-collaboration/briefs/2026-12-24-lab-pictures-chatgpt-brief.md`.

## Student notes (`mockups/student/img/`)

`passenger-airbag.webp` and `passenger-no-airbag.webp` (momentum) show different moments of a crash. Redraw them as a matching pair: section 15 of the same brief.

## Magnetism Lab (`mockups/lightkeeper/sims/magnetism-lab.html`, 25 Dec 2026)

Everything is drawn in code as a stand-in. Same flat style as the other labs. N is orange and S is blue everywhere. Field lines, filings, compass needles and arrows stay in code, because they are worked out. Parts that move must be separate pictures.

| Where | Now | Wanted |
|---|---|---|
| Magnets and materials | Two bar magnets, eight blocks, a nail on a stand, paper clips: drawn in code | One bar magnet (both ways round), blocks of clearly different metals and plastic, an iron nail and a steel nail, one paper clip |
| Magnetic field patterns | Bar magnets and large flat magnets seen from above, plotting compass: drawn in code | The same magnets from above, a sheet of paper as the background, a compass case with no needle |
| Magnetic field of a current | A copper wire through a card, small compasses: drawn in code | Card on a stand with a hole, thick copper wire in two pieces (above and below the card), compass case lying flat |
| Electromagnets and fields | Coil cut through, electromagnet over a tray of clips, a space with crosses or dots: drawn in code | A coil on a cardboard tube, iron and steel cores as separate pieces, a stand, a power supply with an empty display |
| The motor effect | Two poles, a wire, a coil on an axle with a split ring, a loudspeaker cut through: drawn in code | The two poles in the same 3D view, a square coil that can turn, split ring and full rings as separate pieces, brushes, battery, a loudspeaker cut through the middle with a separate cone and coil |
| Induced voltage | A coil, a bar magnet, a voltmeter with zero in the middle: drawn in code | The coil in two layers (front and back, so the magnet can go inside), the same bar magnet, the voltmeter with no needle |
| Generators | A coil with slip rings and a handle, a magnet beside a coil on an iron core: drawn in code | The motor pieces again with two slip rings and a handle, an iron core with a coil, a short bar magnet on an axle |
| Transformers | An iron core with two coils, a lamp, a power station, pylons and homes: drawn in code | The core with no coils, one turn of wire that can be repeated, a lamp (off and lit), a landscape with a power station, two pylons, two transformers and homes; the cables stay in code |

## Astrophysics Lab (`mockups/lightkeeper/sims/astrophysics-lab.html`, 25 Dec 2026)

Everything is drawn in code as a stand-in. All scenes share one dark sky. Star colours, arrows, orbits and scales stay in code. Parts that move must be separate pictures.

| Where | Now | Wanted |
|---|---|---|
| Galaxies and the universe | Six pictures from the Earth to a field of galaxies, a patch of sky with 20 squares: drawn in code | Earth, Solar System, a spiral galaxy from above, small galaxies of several shapes on a clear background (the number in each square is counted, so code places them) |
| Gravity on other worlds | A stand with a newtonmeter, a ball and a ruler on four worlds, a rover, a planet with its star: drawn in code | Ground and sky for the Moon, Mars, Venus and the Earth in one style; a newtonmeter with no scale; one rover, side view; three or four plain planets |
| Star colour and temperature | One glowing star, a night sky with a telescope view: drawn in code | A star surface in white that code can colour; a telescope ring |
| Life cycles of stars | Nebula, protostar, red giant, white dwarf, supernova, neutron star, black hole: drawn in code | One picture for each stage on a clear background, all from the same angle, so that one can fade into the next |
| Absolute magnitude and the HR diagram | Five stars with a glow, the diagram: drawn in code | Nothing for the diagram (it is worked out). The star surface from Star colour and temperature is enough |
| Red-shift | The Earth, a spiral galaxy, two spectra: drawn in code | The same galaxies as in Galaxies and the universe; spectra stay in code |
| The Big Bang | Glowing gas, many small galaxies, a dish on a stand: drawn in code | A texture of glowing gas with no edge and no centre; a microwave dish on a stand as two pieces, so that it turns |
