# Art prompt book

Owned by the Visuals strand. Every final image goes **code mock-up → Gemini creates → ChatGPT upscales** (John's standing rule). One Gemini chat per set, so a set stays consistent. John clicks Save on each download in the Claude app's browser pane.

Status key: **Done** · **Next** · **Waiting** (on a limit, a layout OK or another set) · **Later** (after the demo).

## Shared rules (every prompt)

- Real images and realistic painting, rich colour, one style per set; special things look special.
- Physical honesty: one diffraction-spike orientation; no add-ons on the ship (no dish, antennae, gold mirror or outside telescope; comms are flush panels); in-space views show the upper stage only; **no wood on the ship**; the deck window seen from outside looks into the same room as the interior.
- No text, numbers, logos, flags or watermarks in any image.
- Book covers: real hardcover cloth or embossed boards, no dust jacket.
- Each final image: a full-size master plus a compressed web copy; listed below with its file name.

**Ship style line** (add to every ship prompt): *Photorealistic, like a real near-future crewed spacecraft (SpaceX Starship HLS crew version crossed with an ISS module): brushed stainless steel, fine weld seams, flush panels, no wood, rich natural colour, cinematic light, high detail. No people, no text, no numbers, no logos, no flags.*

**One window spec** (inside and outside must agree): one tall window with rounded corners on the nose side of the ship, split down the middle by one thick vertical structural bar, set in a heavy riveted steel frame; blast shutters fold up and down (open = thick steel plates above and below the glass).

## Sets

| # | Set | Gemini chat | Files (repo `mockups/lightkeeper/img/`) | Status |
| --- | --- | --- | --- | --- |
| 1 | Earth night plate | "Silent Observatory Night" | `home/earth-night-v1.jpg` (1344×756) → `home/earth-night.jpg` + 4K master | v1 done; **wider plinths edit next**, then upscale |
| 2 | Observation deck interior | "Spacecraft Observation Deck" (gemini.google.com/app/dc7936456d2067e1) | `home/deck-open.jpg`, `home/deck-closed.jpg` | v1 made (window too small, cold, off-centre); v2 **waiting on Gemini limit** |
| 3 | Ship exterior hero (upper stage, window lit) | same chat as 2 | `rocket/ship-exterior.jpg` | Waiting on 2 |
| 4 | Pad cutaway nose + launch stills on Starship | same chat as 2 | `rocket/r1-*`, `rocket/l2…l7-*.jpg` | Waiting on 3 |
| 5 | Shutters moment frames (closed, opening, open) | same chat as 2 | `moments/shutters-1..3.jpg` | Waiting on 2 |
| 6 | Quote card frame, card back, pack art | new chat "Cosmos Quote Cards" | `quotes/card-frame.png`, `quotes/card-back.jpg`, `quotes/pack.png` | Next while Gemini allows |
| 7 | Plinth artefacts checked against final plates | "Rocket Cutaway Render" / artefact chat | `artefacts/*` | After 1 and 2 |
| 7b | Curie notebook artefact repaint (no glow) | the chat that made the 8 artefacts (find it; else new chat with the old image attached) | `artefacts/curie-notebook.png` | Queued (story strand request, 16 Dec) |
| 8 | Prelude to Foundation cover, discovery placements, destinations, core-skill and sim images | tbc | | Later |

## 1. Earth night plate: wider plinths (Gemini edit of v1, attach `earth-night-v1.jpg`)

> Keep this image exactly the same (camera, sky, horizon, launch tower, empty pad, ground telescope and cabin, lighting) and change only the eight display plinths on the terrace wall: make each plinth about 60% wider, keep their height and their positions along the same gentle arc, and give each a flat, plain brass plate across its front face (blank, no writing), large enough for a small label. Same materials and light as now. No text anywhere.

Then ChatGPT: *"Upscale this image to 3840×2160 without changing anything: same composition, colours, objects and lighting; sharpen detail only; no added text."*

## 2. Observation deck interior

v1 prompt (16 Dec): see chat. **v2 prompt (ready to send):**

> Make a new version with these changes. Camera: dead centre and symmetrical, facing the window straight on. The window is the hero: much bigger, filling most of the top-centre of the image (about half the image width, from near the top down to about 60% of the height): one window with rounded corners split by one thick vertical centre bar, heavy riveted steel frame, blast shutters folded open as thick plates above and below. Pure black behind the glass. Eight identical display pedestals in a gentle symmetrical arc centred under the window, evenly spaced, the same size, a little space between each. Keep the round hatch on the left wall and the stowage lockers on the far right. Warmer, more inviting light: warm white strips, a soft amber glow, a few small coloured status lights, a calm place to study, not a clinical lab. 16:9. [Ship style line]

**2b. Shutters closed** (same chat, attach v2): *Exactly the same image, but the blast shutters are closed over the window: two thick riveted steel plates meeting at the centre bar, no glass visible. Everything else unchanged.*

## 3. Ship exterior hero (same chat)

> Now show the same spacecraft from outside, in deep space, after the booster has separated: only the stainless-steel upper stage, seen side-on from slightly in front, its nose to the right. Through the one tall rounded window near the nose (thick vertical centre bar, riveted frame, blast shutters folded open) we see into the same warm-lit observation deck as the interior image: the pedestals and the warm light. A band of dark solar cells around the hull below the deck; six engines at the base, three small and three large, with nothing below them. No antennae, no dishes, no mirrors, no fins or flaps, no heat tiles. Earth's curved night side small in the lower left, sharp stars, one spike orientation. 16:9. [Ship style line]

## 4. Pad cutaway nose and launch stills (same chat, after 3)

Reuse the existing Starship cutaway (`rocket/r1-starship-cutaway-raw.jpg`, attach it) and the exterior from 3. Redo only the nose: the cutaway shows the deck from 2 behind the one window. Stills, 16:9, each "same ship as the attached images, closed, no cutaway, no add-ons":
- l2 Ready: on the pad pre-dawn, beside the tower and chopsticks, vapour venting, shutters closed.
- l3 Lift-off: just clear of the tower on a column of flame, steam and smoke across the pad.
- l4 Staging: high above Earth, the upper stage lights its engines as the booster (with its hot-staging ring) falls away.
- l4b Earth at night from orbit (John's ISS idea): city lights and a thin blue airglow line, the ship small in the upper corner.
- l6 Shutters open: the upper stage alone in space, shutters folding open, warm light spilling from the window.
- l7 To the galaxy: the upper stage heading away towards a distant spiral galaxy, engines lit.

## 5. Shutters moment (same chat, attach 2 and 2b)

Three frames, same camera as the interior: closed / half open (a thin bright line of starlight at the centre, plates moving apart) / fully open on black (code puts the Pale Blue Dot, then the galaxy, behind the glass).

## 6. Quote cards (new chat "Cosmos Quote Cards")

Card size 268×430 (portrait, about 5:8). The mock-up is `mockups/lightkeeper/quote-cards.html`.
- **Frame:** *A collectable card frame, portrait 5:8, on pure black: an engraved dark-metal border with fine star-chart linework and a thin gold inner edge, a large plain dark window in the top 55% for a photo and a plain dark panel below for text, both completely empty. Rich, real metal and foil; no text, no numbers, no symbols.*
- **Back:** *The back of the same card: dark navy with a fine engraved spiral galaxy at the centre, gold foil linework, a narrow plain border. No text.*
- **Pack:** *A sealed foil trading-card pack, portrait, on pure black: crinkled metallic foil in a single deep colour, a perforated tear strip across the top, a faint embossed spiral galaxy on the front. No text, no logos.*
The set colour is applied in code (hue shift) so one pack image serves every set.

## 7b. Curie notebook repaint (attach `artefacts/curie-notebook.png`)

> Keep this image exactly the same in style, composition, lighting and background, but remove the green glow from the notebook page completely: the paper looks like ordinary aged paper in normal light. Radium-contaminated paper does not glow. If any light is shown at all, it is only a very faint bluish glow from a tiny glass vial of radium salt beside the notebook, barely visible. No text added.

## Upscales (ChatGPT)

Only once John has signed off the Gemini version. Prompt: *"Upscale this image to [3840×2160 / 2× size] without changing anything: same composition, colours and lighting; add fine detail only; no text."* Save the master to the project files and a compressed web copy (JPEG q≈82, ≤600 KB for full plates) to the repo.
