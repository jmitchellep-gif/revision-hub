# Cosmos quote pack · opening v2
John's review version; the original opening/ folder is unchanged.

**5.70 seconds · 30 fps · 171 frames · 1080 × 1080 transparent canvas.** No audio or background. The original notched foil, black/gold card back and blank front are retained. The preview is a composited demonstration, not the content-specific production animation.

## Motion
| Seconds | Action |
|---|---|
| 0.00–0.36 | Still sealed pack, give the reward a beat. |
| 0.36–1.42 | Tear progresses from the left notch across the top; loose foil curls, and the pack yields slightly under tension. |
| 1.42–1.96 | Released strip curls down beside the pack, rather than flying away. |
| 1.54–2.94 | Card emerges while the foil bends and compresses, with travelling crease highlights. |
| 2.86–3.72 | Lower the empty wrapper and strip together, out of the way; the card settles near the centre. |
| 3.48–4.06 | Hold the unobstructed black/gold back (already fully visible around 3.0 s). |
| 4.06–4.98 | Deliberate 180° turn about the vertical axis. Perspective, a slight pitch and a narrow gold edge give the card weight. |
| 4.98–5.70 | Hold the blank front; the site replaces it with the earned card and retains it afterward. |

## Integration
- Foil WebP frame sequence: full-size 1080 × 1080 RGBA, 30 fps, zero-indexed `foil-0000.webp` to `foil-0170.webp`. The strip and creases are already included; no card pixels. Unzip all the archives into one directory.
- `card-back.png` and `card-front-blank.png`: unchanged original 940 × 1316 RGBA card assets. Substitute the actual earned card for the blank front at the same size.
- `card-positions.json`: 171 records, one per frame. `time_s` is frame/30. Coordinates refer to the 1080-square canvas with top-left origin. `quad_px` maps the face's top-left, top-right, bottom-right, bottom-left corners in that order; apply the indicated face and brightness. Draw gold edge quads (#9c7336) first, then the indicated face over the edges, then the foil frame above them. Skip the card where visible=false. At the nearly edge-on instant, render only the edge if the face is degenerate. Do not crop assets or independently rescale the foil and card.
- `pack-opening-v2-preview.webm`: 1080-square VP9 WebM with alpha, 5.70 seconds. `pack-opening-v2-preview.webp`: smaller transparent animated review preview.
- All timing should use a common elapsed-time clock, not individual timers. Scale the entire 1080-square stage uniformly to fit the available room. Reduced motion: crossfade pack to card back, then front, keeping the final card available.

## Design note
The result is deliberately controlled motion, not a large flurry of scraps. Foil deformation and crease lighting are animated from the approved art; the card remains rigid and is projected in perspective. This is appropriate for the small on-site reward, although it is not a fully physically simulated foil close-up. Review on the room background before integration.
