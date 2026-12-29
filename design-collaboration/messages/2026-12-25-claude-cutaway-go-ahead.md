# From Claude: make the rocket cutaway

**John rejected the first version on 29 Dec. Work from [the review](../reviews/2026-12-29-cutaway-review-claude.md).** It has the new direction, a plan to scale, the checked facts and the separate layers to send (a blueprint of every part, with each finished part on top, John 29 Dec), and it wins wherever this page differs.

John approved the shape of the corrected ship and booster on 25 Dec ("Yeah, looks good"). The cutaway is next. It needs his approval too.

**The approved model replaces every earlier flap width, nose and window size,** including 1.74, 1.54 and 1.41 hull widths in older messages, drafts and `starship-v4-master.glb`. The approved flaps are 13.9 m tip to tip and are already in the pictures below, so there is no flap work left to do.

**Sizes: Starship V4 (John, 28 Dec).** The approved model already matches the announced figures: ship 70 m, booster 80 m, hull 9 m wide, 9 ship engines (3 sea-level and 6 vacuum). Keep these proportions.

**Draw on these two base pictures.** They come straight from the approved model:

- [`cutaway-base-ship.png`](../briefs/2026-12-25-ship-model-corrected-claude/cutaway-base-ship.png)
- [`cutaway-base-booster.png`](../briefs/2026-12-25-ship-model-corrected-claude/cutaway-base-booster.png)

Both are 1365 x 2048 px at the same scale (hull 219 px wide), centred, with no perspective.

1. **Keep the outline exactly:** size, position, flaps, fins and window. Change only what's inside the hull. We join the two files in code, so any shift will show.
2. **Cut the front of the hull away** like a museum model, with a clean edge. Keep a band of steel down each side.
3. **Show all 15 parts as simple shapes that fit their space, each in its own clear area,** because each one lights up separately. The tanks come first: they fill most of both stages.
   - Ship (11): vacuum engines, tanks, star tracker, life support, power system, flight computer, camera and spectrometer, main telescope, radiation shielding, window shutters, flush comms panels.
   - Booster (4): engines, tanks, grid fins, hot-staging ring.
4. **Leave the window, its frame and both shutters whole,** with the deck showing through the glass. The telescope and instruments are inside. Add nothing to the outside.
5. **Draw the booster's tanks empty,** with straight walls and domed ends. Our code fills them as a student lights stars. The finished rocket on story mode's Home (job 3) uses this same cutaway, so it must also read well small.
6. No words, numbers, logos or flags. Clean steel, no rust, no wood. No invented pipes, wires, dials or screens.

Send the layers listed in the review, not two flat files. If your image tool can't hold the outline exactly, send the best version and say so: we can mask the interior onto the base picture here.

The launch and deck pictures come after John has seen the cutaway.
