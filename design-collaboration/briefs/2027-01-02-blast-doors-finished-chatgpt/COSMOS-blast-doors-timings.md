# Cosmos — blast doors opening

## Playback
- 240 independent, straight-alpha WebP stills, 1920 × 1080, 30 fps, 8.000 seconds.
- Numbered `frames/frame-0000.webp` through `frames/frame-0239.webp`, in order. Frame index / 30 gives its presentation time in seconds. Do not loop.
- Each frame is a **moving-door-only overlay** in the same coordinate system as the supplied 1920 × 1080 window reference. No room, window trim, galaxy, captions or audio are included.
- Composite at (0, 0) above the clear-window/galaxy base (using the same crop transform as the supplied reference). Do not scale around the opening or crop away the transparent border. The static aperture is x=120–1799, y=144–943 in the original canvas, with clipped corners.
- Use frame 0000 as the persistent closed-door overlay. At the end, frame 0239 is fully transparent; the overlay can then be unmounted.
- The preview uses the supplied open-window frame with a black window. The production galaxy is intentionally not embedded.

## Timing

| Time | Frame span (approx.) | Action |
| --- | --- | --- |
| 0.00–0.22 s | 0000–0006 | Closed, still |
| 0.22–1.30 s | 0007–0039 | Outer lock ring rotates clockwise to align |
| 1.39–2.39 s | 0042–0072 | Middle ring rotates counterclockwise to align |
| 2.49–3.40 s | 0075–0102 | Central lock turns 90° to the vertical seam |
| 3.49–4.26 s | 0105–0128 | Two steel bolts withdraw into their left housings |
| 4.42–7.70 s | 0133–0231 | Both door leaves translate sideways at equal speed, with smooth acceleration and braking |
| 7.70–8.00 s | 0231–0239 | Completely clear; end hold |

No cuts, shaking, zooms, flashing, glow pulses, sound or galaxy effects. The lock's three independently animated components and the two steel tongues use the selected split bronze design. Door panels move as rigid planes behind the original octagonal opening. The fixed-room reference should not be animated.
