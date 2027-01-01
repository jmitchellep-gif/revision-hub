# Cosmos foil pack opening v4

Review only — for John to approve. V3 and every other repository file remain unchanged. **5.90 seconds, 30 fps, 177 frames, 1080 × 2400 transparent stage.** No audio. Original gold pack, notch, black/gold back, and blank front retained.

The sole motion correction is the sleeve's fall: the whole torn wrapper, including the rear lip and strip, retains its shape and travels through the bottom of the extended canvas. The original card's complete 177-frame position, orientation, brightness, and face data are unchanged. Frames 0–51 use the original foil pixels at the original source coordinates. Frames 54, 56, and 59 receive translations of -0.10, -0.10 and -0.12 px vertically respectively to eliminate tiny reversals in measured fall acceleration; the tear artwork is unchanged. Starting immediately after frame 60 (2.00 s), the two foil layers are rigidly translated/rotated as one object; no height scaling. The original image is held at its original scale, with no vertical recentering.

## Motion
| Time (s) | Action |
|---|---|
| 0–0.36 | Sealed pack held still, unchanged. |
| 0.36–1.42 | Original tear, unchanged. |
| 1.42–2.00 | Original strip curl and opening; same card emergence path. |
| 2.00–2.93 | Card follows the original v3 coordinates; rigid sleeve descends with nondecreasing speed, following the card's roll while it is inside. Card fully clears the rear lip by frame 88 (2.93 s). |
| 2.93–4.13 | Entire empty sleeve accelerates downward, first hitting the bottom at frame 116 (3.87 s), last visible at 123 (4.10 s), totally gone at 124 (4.13 s). |
| 3.13–4.16 | Original card settle/hold (unchanged); sleeve finishes exiting during the hold. |
| 4.16–5.10 | Original slow 180° perspective flip with edge. |
| 5.10–5.90 | Front holds, ready for earned artwork. |

## Integration
- Extract the front and rear ZIP parts into one directory. Each sequence comprises 177 lossless transparent 1080 × 2400 WebP files, named `foil-rear-0000.webp` ... `foil-rear-0176.webp` and `foil-front-0000.webp` ... `foil-front-0176.webp`. Each layer is entirely transparent from frame 124.
- Layer order: rear foil → card edge → card face → front foil. No card pixels in either foil sequence.
- The original `card-back.png` and `card-front-blank.png` assets are retained byte-for-byte. Substitute the earned art at the same registration.
- In `card-positions.json`, only `version` and `canvas_px` differ from v3. The top-left origin, source coordinate scale and *every* frame record are unchanged. Draw edge quads (#9c7336) before the perspective-transformed face. Skip hidden/degenerate faces.
- **Keep the same 1080-pixel width scale and top origin as the original 1080-square overlay:** the tall stage extends downward by 1320 source pixels. Do not fit the tall canvas by its height or center it about the window; that would shrink/reposition the card. Allow the stage to overflow downward until it reaches the screen's bottom; do not clip at the old square or window panel. In the review preview the defined clip is y=2400.
- One common elapsed clock. For reduced motion, transition directly from pack to earned front.
- `pack-opening-v4-preview.webm`: full-size alpha VP9; `pack-opening-v4-preview.webp`: half-resolution animated review composite (540 × 1200). No audio. Both use the blank front and are not card-specific production sequences.
- `contact-sheet.jpg` shows every third source-resolved frame from 1.70 s through the last visible foil, plus first fully clear frame. See `validation.md` and `measurements.csv` for rendered-frame checks.
