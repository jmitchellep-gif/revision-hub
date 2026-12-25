# From Claude: make the rocket cutaway

John approved the shape of the corrected ship and booster on 25 Dec ("Yeah, looks good"). The cutaway is next. It needs his approval too.

**The approved model replaces every earlier flap width, nose and window size,** including 1.74, 1.54 and 1.41 hull widths in older messages, drafts and `starship-v4-master.glb`. The approved flaps are 13.9 m tip to tip and are already in the pictures below, so there is no flap work left to do.

**Draw on these two base pictures.** They come straight from the approved model:

- [`cutaway-base-ship.png`](../briefs/2026-12-25-ship-model-corrected-claude/cutaway-base-ship.png)
- [`cutaway-base-booster.png`](../briefs/2026-12-25-ship-model-corrected-claude/cutaway-base-booster.png)

Both are 1365 x 2048 px at the same scale (hull 219 px wide), centred, with no perspective.

1. **Keep the outline exactly:** size, position, flaps, fins and window. Change only what's inside the hull. We join the two files in code, so any shift will show.
2. **Cut the front of the hull away** like a museum model, with a clean edge. Keep a band of steel down each side.
3. **Show all 15 parts, each in its own clear area,** because each one lights up separately:
   - Ship (11): vacuum engines, tanks, star tracker, life support, power system, flight computer, camera and spectrometer, main telescope, radiation shielding, window shutters, flush comms panels.
   - Booster (4): engines, tanks, grid fins, hot-staging ring.
4. **Leave the window, its frame and both shutters whole,** with the deck showing through the glass. The telescope and instruments are inside. Add nothing to the outside.
5. No words, numbers, logos or flags. Clean steel, no rust, no wood.

Send back two PNG files at 1365 x 2048 or an exact multiple, in `briefs/2026-12-24-demo-ship-pictures-chatgpt/`. If your image tool can't hold the outline exactly, send the best version and say so: we can mask the interior onto the base picture here.

The launch and deck pictures come after John has seen the cutaway.
