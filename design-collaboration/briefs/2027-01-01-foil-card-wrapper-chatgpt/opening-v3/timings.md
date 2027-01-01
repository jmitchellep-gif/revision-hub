# Cosmos foil pack opening v3

Review only. Existing v1 and v2 remain unchanged. **5.90 seconds, 30 fps, 177 frames, 1080 × 1080 transparent stage.** No audio. Original gold pack, notch and black/gold back are unchanged. The front face remains blank.

## Motion
| Time (s) | Action |
|---|---|
| 0–0.36 | Sealed pack held still. |
| 0.36–1.42 | Approved v2 tear, retained. The strip curls from the left notch. |
| 1.42–1.96 | Strip folds aside alongside the sleeve. The rear lip opens. |
| 1.72–3.13 | Card emerges through the mouth. Card and sleeve share one rotation and coordinate system; the rigid card slides only along the sleeve axis. The empty foil below the card collapses while the upper foil continues to grip the sides. |
| 3.13–3.77 | Card clears mouth and settles, foil lowers out of the stage. |
| 3.77–4.16 | Hold the card on its back; wrapper no longer competes for attention. |
| 4.16–5.10 | Slow 180-degree perspective flip with visible edge. |
| 5.10–5.90 | Front holds, ready for the earned card. |

## Integration
- Two 30 fps WebP sequences, each 177 transparent 1080 × 1080 frames. Extract all ZIPs into one directory; names are `foil-rear-0000.webp` through `foil-rear-0176.webp` and `foil-front-0000.webp` through `foil-front-0176.webp`.
- Layer order: rear foil, card edge, card face, front foil. The rear includes the inner lining and curled strip. The front includes the outer wrapper. No card pixels in either foil sequence. Both sequences include all transparent frames so their frame numbers always match.
- `card-back.png` / `card-front-blank.png`: exact approved 940 × 1316 transparent card assets. Replace blank face with the actual earned artwork at the same registration.
- `card-positions.json`: one record for each frame. Coordinates refer to top-left origin on the 1080-square stage. `quad_px` maps source corners top-left, top-right, bottom-right, bottom-left. Draw gold edge quads (#9c7336) first, then the face using a perspective transform and brightness, then the front foil. When visible=false skip the card. At the nearly edge-on instant, do not draw a degenerate face.
- Drive everything with a common elapsed clock; scale entire stage uniformly. For reduced motion, transition directly from pack to earned front.
- `pack-opening-v3-preview.webm`: alpha VP9, full 1080 × 1080, 5.90s; the smaller animated WebP is a convenient review preview, not the production card-specific animation.

## Motion design
The card remains rigid and cannot slip outside the side seam; the rear lip sits behind the moving card and the front lip occludes the card below the opening. The wrapping is texture-deformed artwork, not a full physical material simulation. The foil leaves behind the card, which is the reward rather than the wrapper.
