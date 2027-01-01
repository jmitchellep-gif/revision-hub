# The pack arrives

The reward appears as a foreground object, floating directly in front of the glass of the main observation window, facing the student. It does not come from the album or rest on a shelf. Use the actual rendered window rectangle, not screen coordinates independent of the room camera.

## Placement and sequence

- Anchor the square animation stage to the window centre (desktop guide: approximately 53.3% across, 25.9% down of the uncropped room). Stage height: approximately 86% of the glass height / 0.58, capped at 65% of the visible room height and 85% of viewport width. The sealed pack occupies 450 × 626 of its 1080-square stage, so this leaves air around it. The actual image centre is (540,555); adjust the stage origin 15 source pixels upwards if centring the object rather than the canvas. On phone, recalculate from the visible window; constrain the animation stage to the usable screen so the moving card is never clipped.
- **0–0.93 s:** materialise in place with a small forward approach. Opacity 0 to 1 over the first 0.35 s, ease the uniform scale from 0.79 to 1, and the vertical offset from +3.75% of stage size to 0. No lateral travel, tilt, rotating pack, sparkles or bounce. This is a foreground reward overlay, not an object undergoing free fall.
- **0.93 s onwards:** hold perfectly facing the viewer, waiting for an intentional click or keyboard activation. Do not auto-open. Keep the room visible. A soft, modest background dim is optional if readability requires it, not a permanent change to the room. Do not add a shelf shadow.
- **On activation:** start opening-v4 at frame 0 using the exact same anchor, scale and art as the held state. No jump. Keep the camera locked. Do not start the arrival again or interrupt the reveal with extra UI. When the card turns, replace the blank front with the actual earned artwork using the supplied quadrilateral data.
- **After reveal:** hold the card front as long as the student wants. If a queue exists, reveal subsequent packs individually; don't obscure this one. Let the student close the card and return to Home. For reduced motion, show the sealed pack immediately, then reveal the front on activation.

`pack-arrival-hold.webp` is the unchanged v3 hold asset (same pack and source placement as opening v4 frame 0), 1080-square transparent. `pack-arrival-preview.webp` is a looping 1.2-second transparent review of the approach, not a loop to use on the live site: there, run the approach once, hold and wait for input. The entrance can be implemented with one CSS opacity/scale/translate animation on the hold asset; there is no need for another production frame sequence.

## V4 stage registration

Arrival is byte-for-byte unchanged (square hold and preview). Place the hold at the same top-left origin and scale as the top 1080 × 1080 region of the 1080 × 2400 opening stage, then replace it on activation without resizing or recentering. The extended transparent region lies below the original square.
