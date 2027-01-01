# Quote card opening

**3.2 seconds, 30 fps; 1080 × 1080 transparent VP9 WebM preview.** An additional 540 × 540 animated WebP preview plays once for review. No sound. The sealed gold pack is unchanged except for its small left V-notch.

## Assets

| File | Dimensions | Registration |
|---|---:|---|
| pack-notched.png | 1064 × 1479 | Complete unopened wrapper |
| pack-body.png | 1064 × 1479 | Same origin and canvas; remaining wrapper below the torn edge |
| torn-seal.png | 1064 × 1479 | Same origin and canvas; upper strip only |
| card-back.png | 940 × 1316 | Black/gold Cosmos back; transparent rounded corners |
| card-front-blank.png | 940 × 1316 | Blank dark face; substitute the actual earned card here |

No independent foil scraps: one clean tear, starting from the notch. The body and seal can be stacked at the same scale and origin (the torn edge is ~140 px down on the source canvas). Avoid cropping either layer before registration. The front face deliberately lacks picture or copy; the pack can reveal any card. Use the actual awarded art on the front, not a baked video.

## Motion

All times in seconds, ease smoothly in and out unless stated. 1080-square reference canvas; scale to the available viewport.

| Time | Action |
|---|---|
| 0–0.22 | Hold sealed pack, centred at x=540, top y=232, displayed ~430 × 598. |
| 0.22–0.79 | Tear upper strip from left to right, lifting the released end up to ~72 px; right end stays attached until the tear completes. |
| 0.79–1.25 | Detach strip; move it up/right and rotate ~30 degrees, out of frame. |
| 0.74–1.82 | Card back behind body, rising slightly; body slides down and away (970 px). The body occludes the portion of the card still inside. |
| 1.29–1.88 | Back grows gently to ~430 × 602; centre it at (540,540). |
| 1.91–2.48 | Flip card 180° around the vertical axis with perspective; swap from back to front at 90°. Gold paper edge visible at mid-flip. |
| 2.48–3.20 | Hold front face; leave actual card visible afterwards. |

For reduced motion, reveal the back briefly and crossfade directly to the awarded front, without the flip. Do not use the preview as the final content-specific card: animate the separate assets in the site.
