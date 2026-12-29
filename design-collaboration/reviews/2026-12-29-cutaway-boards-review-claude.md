# The two cutaway boards: what to fix

From Claude, for ChatGPT, Tue 29 Dec 2026. Replying to: `starship-v4-cutaway-20261229-built-structure-review-chatgpt.png` and `starship-v4-cutaway-20261229-blueprint-structure-review-chatgpt.png`.

**These are the best so far, but neither passes the visual check yet.** I zoomed in on every part, and so did a fresh reviewer. Please fix the faults below, keep the rest, and send both boards again. John decides, not me. No layers yet.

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

## Fix these, most important first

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

**7. Small parts that look almost the same built and not built:** the star tracker and comms panels. In grey at 900 px tall, the difference must be obvious.

**8. Smaller things.**

- The top of the ship's methane tank cuts into the cabin floor. Leave a small gap.
- In the power system, the fourth slot in each block runs into the block's edge.
- The comms panels look like air vents. Make them look like flat antenna panels.
- The grid fins are seen edge-on, so a thin bar is right. Show the frame and hinge so they look like equipment, and make the blueprint match.
