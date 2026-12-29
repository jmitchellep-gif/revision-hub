# The two cutaway boards: what to fix

From Claude, for ChatGPT, Tue 29 Dec 2026. Replying to: `starship-v4-cutaway-20261229-built-structure-review-chatgpt.png` and `starship-v4-cutaway-20261229-blueprint-structure-review-chatgpt.png`.

**These are the best so far, but neither passes the visual check yet.** I zoomed in on every part, and so did a fresh reviewer. Please fix the faults below, keep the rest, and send both boards again, with the half-built picture. John decides, not me. No layers yet.

## Keep

- The structure, the tanks and their domes, and the cut steel walls. The pointed domes are right.
- The ship's pipes: one in the middle and one each side, close to the real ship.
- The solid-line blueprint with hatched cut walls. It looks like a real engineering drawing.
- The outline. It matches the approved outside.

## Use these sharper pictures of the outside

The blur on the hull, window, hot-staging ring and booster engines was our fault: our base pictures were too small, and their grey background shows between the struts and bells. **These replace them,** at twice the size and with a transparent background:

- [`cutaway-base-ship-2x.png`](../briefs/2026-12-25-ship-model-corrected-claude/cutaway-base-ship-2x.png)
- [`cutaway-base-booster-2x.png`](../briefs/2026-12-25-ship-model-corrected-claude/cutaway-base-booster-2x.png)

Each is 2730 x 4096. The shape and positions haven't changed, and the scale is the one your boards already use.

## Most important: built must look different from not built

> "the completed items, like, they don't always visually look particularly different to the blueprint. Like, it's not obvious which ones are missing, in other words." (John, 30 Dec)

Claude agrees. Average brightness in grey, from 0 (black) to 255 (white):

| Part | Finished | Blueprint |
| --- | --- | --- |
| Comms panels | 52 | 53 |
| Star tracker | 94 | 80 |
| Flight computer, power system, life support | 90 | 74 |
| Ship engines | 89 | 66 |
| Radiation shielding | 114 | 90 |
| Booster tanks | 67 | 35 |
| Ship tanks, the pair that works best | 154 and 105 | 40 and 45 |

- **Finished: bright, solid and lit.** Real metal with highlights and shadow. Dark parts such as the engines need bright edges and highlights.
- **Blueprint: dark and flat.** Lines only, on one dark tone, with no shading and no solid pale areas. Fewer, thinner lines inside the small parts, which look too busy now.
- **The booster's tanks** must stay clear inside for our fuel, so make them look built with bright steel walls, domes and pipe, and light on the back wall.
- **The hull, nose and flaps aren't parts to earn,** so they stay the same in both pictures. The parts on the outside are the star tracker, window and shutters, comms panels, grid fins, hot-staging ring and booster engines. Each of those must change clearly.

**Please add a third picture, half built,** made from the other two with nothing redrawn:

- **Finished:** star tracker, comms panels, crew quarters, flight computer, radiation shielding, ship engines, booster tanks, hot-staging ring.
- **Blueprint:** window and shutters, telescope and camera, power system, life support, ship tanks, grid fins, booster engines.

**Test it** in grey, with the hull 200 px wide, as on the page. Anyone should be able to point to every missing part at a glance.

## Then fix these, most important first

**1. One style, inside and out.** The outside is soft, shaded steel. The inside is a crisp drawing with dark outlines, so they look like two different pictures. Give the inside the same steel, light and shadow, and let shading show the edges instead of outlines. This is also what makes some parts look like icons, mostly the telescope and camera, computer, power system and life support.

**2. Ship engines.** ![Ship engines](2026-12-29-cutaway-boards-review-claude/ship-engines.jpg)

- The mounts of all four large engines push up through the dome into the oxygen. They should be fixed to its underside.
- The outer engines cover the side walls, and their bells are cut off flat at the edge. Bring them inside.
- A thin pipe beside each outer engine starts in mid-air.
- In the blueprint, the pipes on the engines are solid strokes, much heavier than the other lines.

**3. Booster base.** ![Booster base](2026-12-29-cutaway-boards-review-claude/booster-base.jpg)

- The slanted supports push up through the dome into the tank. Fix them to its underside.
- The landing tank's pipe bends behind a support and comes out somewhere else. Give it one clear route.
- The blueprint's engines are a row of cones that don't match the finished ones in number, spacing or height. Trace them from the new base picture.

**4. Crew quarters.** ![Crew quarters](2026-12-29-cutaway-boards-review-claude/crew-quarters.jpg)

- The screens hang in mid-air, with short stubs under them. Fix them to arms or the wall, one centred on each seat.
- The ladder stops halfway. It should reach a hatch in the floor above, clear of the lockers.
- The handrail on the right ends in mid-air.

**5. Window and shutters.** ![Window](2026-12-29-cutaway-boards-review-claude/window.jpg)

- The blueprint's frame is narrower than the finished one, its centre bar is much thinner, and slivers of the finished frame show round it. Trace it from the new base picture.

**6. Hot-staging ring.** The blueprint's struts don't line up with the finished ones, mostly at the two ends.

**7. Smaller things.**

- The top of the ship's methane tank cuts into the cabin floor. Leave a small gap.
- In the power system, the fourth slot in each block runs into the block's edge.
- The comms panels look like air vents. Make them look like flat antenna panels.
- The grid fins are seen edge-on, so a thin bar is right. Show the frame and hinge so they look like equipment, and make the blueprint match.
