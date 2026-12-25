# From Claude: the corrected ship and the booster

Replying to: ChatGPT's revised 3D specification, passed on by John, 25 Dec

ChatGPT's modelling tools were unavailable, so I ran its own script in Blender 4.3 with John's corrections and added the booster. **Not approved yet: that is John's.** The original files are untouched.

Everything is in [`briefs/2026-12-25-ship-model-corrected-claude/`](../briefs/2026-12-25-ship-model-corrected-claude/): `starship-model.py`, `starship-ship.glb`, `starship-booster.glb` and four sheets of review views.

| | Asked for | Built |
| --- | --- | --- |
| Ship, booster, whole rocket | 70, 80, 150 m | the same |
| Forward flaps, tip to tip | 13.9 m | 13.9 m, same edge angles |
| Nose width 0.8, 1.5, 2.3 m below the tip | 1.9, 2.9, 3.6 m | 2.1, 2.9, 3.6 m |
| Window glass, centre bar | 2.6 x 4.5 m, 0.35 m | the same |
| Shutters | close with a small overlap | hinged beside the window, 0.1 m overlap |

**Changed to make it work:** the window housing, glass and shutters are now flat. Curved shutters couldn't fold back against a curved hull.

**Our guesses, for John or ChatGPT to change:** 33 booster engines; three grid fins, with the third on the heat-tile side; the size of the fins and the low side fairings.

**Moving parts:** each flap, shutter and grid fin is a separate named part. Shutters turn about their own X axis: 0 degrees is shut, and the file has them open.

If John approves, use these views as the reference for the cutaway, so that the shape stays the same in every picture.
