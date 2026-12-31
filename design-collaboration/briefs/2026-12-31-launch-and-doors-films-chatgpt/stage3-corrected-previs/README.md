# Stage 3 — corrected full-length grey previs

**For John’s review; not approved, not published, not a finished film. Stop here.** The separate finished-quality booster-catch test is the other Stage 3 deliverable. These four videos revise Stage 2 using [Claude’s review](../../../reviews/2027-01-01-films-previs-review-claude.md) and the authoritative [film guide](../../2026-12-31-launch-and-doors-films-claude.md), with no change to the overall timings. The earlier Stage 2 folder and shot manifest are unchanged.

| Video | Length | Contact sheet |
|---|---:|---|
| [1A — launch, orbit, Jupiter, look back](cosmos-1A-grey-previs.mp4) | 80 s | [Frames](cosmos-1A-grey-previs-contact.jpg) |
| [1B — new drive and galaxy zoom](cosmos-1B-grey-previs.mp4) | 32 s | [Frames](cosmos-1B-grey-previs-contact.jpg) |
| [2 — opening](cosmos-2-open-grey-previs.mp4) | 13 s | [Frames](cosmos-2-open-grey-previs-contact.jpg) |
| [2 — closing](cosmos-2-close-grey-previs.mp4) | 8 s | [Frames](cosmos-2-close-grey-previs-contact.jpg) |

960 × 540, silent H.264, 24 fps playback with 12 independently rendered samples per second. Exact first/last source stills and the decoded contact sheets provide review checkpoints. 1A was assembled at exact shot boundaries from independently rerendered corrected sections and then normalized to constant 24 fps; the source can render it in a single pass. No paid generation service was used.

## Review corrections

| Review point | Revised treatment / where to look |
|---|---|
| Jupiter turns away and has a corner (65–75 s) | 1A 69.6–71.5: Jupiter moves clockwise; ship passes behind it, curves around it, exits down-left toward its direction of motion. A smooth moving-frame close approach has matched tangent velocities at both joins; a faster exit is visibly indicated by the marker's travel and arrow on Jupiter. This is a schematic assist, not a simulated mission or to-scale astrodynamics. |
| Engine-off path never meets Earth (43–51 s) | 1A 43–50: solid path plus separate dashed projected osculating ellipse, initially intersecting Earth with a visible impact ring. As eccentricity reduces, the angular range of the landing point advances; the line eventually clears Earth near 51 s and closes. Final orbit radius is 1.043 Earth radii. The Earth and note do not overlap. |
| Sun in front, Earth lost (75–80 s) | 1A 75–80: the right-facing ship moves away from the Sun placed to its left, with one isolated adjacent point of Earth; no labels, paths or orbital graphics. The view holds still. Exact source still carries into 1B. |
| Earth is too curved (11–43 s) | In close views the small apparent planet has been removed. Earth is a shallow projected limb, with progressively more of the curvature visible only during the 43–55 s pullback. |
| Rocket leaves frame, pad vanishes (9–11 s) | 1A 8–16: camera tracks and widens from lift-off, retaining the nose and pad/island together through the early climb. The actual pad recedes below while the rocket shrinks, pitches right after clearance and the sky darkens. |
| Orbit transition flips direction (43–45 s) | 1A 42.9–45: same right-facing model, Earth below; close ship is the actual projected model progressively shrinking on an analytic camera pullback, then replaced by a marker. No directional dissolve. |
| Ship side static; catch too small (23–41 s) | 1A 23–43: starboard ship moves ahead, trail and framing evolve. As the booster falls, divider expands the left catch panel to 77% width (ship remains visible right); then slides out left. Original detailed trussed catching arm mesh is mirrored, shifted down 8 m, articulated to 9.33° closure (mesh-clearance check), and matched to the Stage 3 companion catch geometry. Landing descent eases monotonically to zero speed before the arms close. |
| Galaxy zoom almost empty (1B 9–18 s) | 1B 8–23: nearby stars, denser regional stars, luminous arm, barred spiral, continuous nested zoom. Sun remains marked on the arm at radius 0.52 of the Milky Way disc. The scale label remains separate from the note. This is a schematic grey point cloud, not the finished photo-real galaxy. |
| Drive acceleration unclear (1B 5–8 s) | 1B 5.2–8: the ship draws away and shrinks; an isotropic spherical distribution of star directions transforms by relativistic aberration, crowding toward its forward heading with forward brightening. No warp streaks. |
| Final galaxy rectangular edges (1B 26–30 s) | 1B 24–30: a soft feather gradually resolves into the exact supplied painting in monochrome, rather than a hard-edged rectangle. The last two seconds hold the exact full plate composition. |
| Doors too fast (2-open 5–7.5 s) | 2-open 3–8: unlock, then projected aperture expands smoothly over the whole remainder of five seconds; rigid folding panels continue to move into jambs until near the end. Two-second reveal hold retained. The inverse uses the same mechanism in 2-close. |
| Notes/legend obscured | Fixed key on a reserved opaque background, Earth pulled above the bottom note, galaxy width label set apart from note. All seven original educational notes retained in exact manifest timing. |

## Flow decision and final handoff (later; only if John approves)

- The accepted **~1.8 s Flow escape ignition** slot stays at **58.6–60.4 s of 1A** (manifest L08 local 3.6–5.4). The grey movie explicitly labels the temporary deterministic 3D placeholder; this is NOT the final Flow clip. No other Flow footage is planned. The 3D footage will carry the rest of the film.
- This is still a grey timing review, not the photoreal treatment. The horizon and trajectories are intentionally simplified; in the diagrams distances, planet sizes, and time are compressed. Actual GLBs are unchanged: exact approved ship and booster and original launch site, with mirrored animated source arm.
- Still no text or sound in the finished film itself; on-screen explanatory text in this previs is for review only. Ship-room overlays are an example laptop composition of the supplied plate, not live responsive integration. Film 2 final needs transparent door frames, student-specific live room light, full-colour exact painting, and phone/tablet alignment; the opening image in this grey review remains monochrome for timing review.
- The older source/renderer are retained separately. No website deployment, new final shots, or step 4 production is approved here.

## Rerender and QA

Use [animate.py](animate.py), [renderer.py](renderer.py), [qa.py](qa.py). Original assets: `starship-ship-window-shut.glb`, `starship-booster.glb`, `launch-site.glb`, `ship-room.glb`, `plate-lit-4k.jpg`, `room-day-one.webp`. Same source assets and manifest as Stage 2; local OpenGL ES/Mesa llvmpipe with NumPy/Pillow/SciPy/FFmpeg. Set `COSMOS_INPUTS` to the asset folder.

```sh
COSMOS_INPUTS=/path/to/assets COSMOS_PREVIS_FPS=12 python animate.py launch
COSMOS_INPUTS=/path/to/assets COSMOS_PREVIS_FPS=12 python animate.py doors
python qa.py
```

[Technical checks](qa-results.json) record the duration, frame count, codec, resolution, audio absence, SHA-256 hashes, and bookend comparisons. [Correction motion checks](correction-checks.json) (generated by [verification.py](verification.py)) record the initial/final predicted orbit impact angle and door projected aperture timing.
