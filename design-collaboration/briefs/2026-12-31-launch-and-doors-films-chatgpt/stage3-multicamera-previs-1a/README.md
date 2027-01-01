# Film 1A — multi-camera grey previs (John's review)

**Review only — stop here for approval.** Silent 101-second grey timing cut. Film 1A only; no finished footage, other film, website edits, music, or paid generation. This is a new additive version; previous approved assets and earlier review versions are untouched. The student site adds the countdown, clock, information boxes, names and key; there is no text in the MP4.

[Review MP4](cosmos-1A-multicamera-grey-previs.mp4) · [Own mission-clock contact strip](mission-clock-contact.jpg) · [Quarter-second timing and label anchors](timing-1a.json) · [Technical QA](qa-results.json)

## John’s latest shot decisions

| Film time | Camera / event |
|---|---|
| 0–9 | Exact Home plate, tower on right; still rocket and moving white frost vapour; site countdown room, deluge, ignition, slow rise. |
| 9–14 | Elevated near-engine camera tracks down stack; ice shedding until tower clearance. |
| 14–18 | Wider tracking climb, upright to slight lean only after tower. |
| 18–23 | Onboard look aft along the hull. |
| 23–27 | External three-quarter full stack; measured lean and increasingly open exhaust. |
| 27–37 | One continuous oblique hot staging: five central engines, ship lights while joined, ring vents, gap, visible central-engine deflection, tail and nose turn. Nine seconds from ship ignition to pointing back. |
| 37–43 | Primary booster, continuous boostback 33 → 13 → 3 → off; small Starship picture-in-picture (John's newest preference). Dotted excursion from the measured position table. |
| 43–47 | Booster coasts through apex and tips nose upright during descent; Starship inset continues. |
| 47–49 | Added true-scale wide landing ignition: tower and coast in the same primary image; the booster is tiny at a little over 2km, intentionally not enlarged. Camera dynamically tightens as it descends. |
| 49–54 | Close tracking of engine end; 13 then five exhausts, before tower approach. |
| 54–63 | Nine-second elevated, oblique catch: slide from about 60m, lean up to 10°, ease upright to articulated arms. Exhaust off only when caught. |
| 63–65 | Starship inset expands smoothly to full frame, replacing the former divider exit. |
| 65–77 | Continuous pullback to orbit, table-driven dotted projected track and close-up of approved ship silhouette. |
| 77–84 | Cut ahead to escape burn; 79.0–80.8 is silent 1.8s grey 3D placeholder for the previously agreed future Flow insert, **not** the finished clip. |
| 84–96 | Solar-system view follows planet/ship coordinate table; Jupiter assist, no arrows or text. |
| 96–101 | Look back toward bright nearby-paired Sun and Earth points, correctly behind the ship. |

## Source and fidelity notes

- Authoritative correction page: [2027-01-01 launch-film corrections](../../2027-01-01-launch-film-corrections-claude.md). Mission calculations read its four [flight-path CSV files](../../2026-12-31-launch-and-doors-films-claude/flight-path/). Stage/catch timing explicitly follows John's subsequent shot-length and picture-in-picture requests.
- Original approved models are not remodelled: the source GLBs are the ship with shut window (70m), 80m booster with original 33 engine geometry, and exact launch-site geometry with articulated mirrored catch arms, original stand, tower, platform, plus calibrated original Home background plate. Flight data drives position/height/lean at a common mission clock. The opening plate is the site's own image, greyscaled; none of the privately uploaded Flight 16 footage or stills appear in this delivery.
- The model's view changes between cuts; the stage-turn and orbit pullback are uninterrupted. The previsualization is simplified grey rather than photoreal; plume/steam/ice particles, coast/terrain and Earth shading are schematic. Post-stage absolute ship trajectory is not available from the supplied flight tables, so the continuing ship's framing is illustrative. Brightness is increased at true scale in the wide landing shot to make the tiny booster and tower readable. The tower is photographed from another side during catch, not relocated.
- In the narrative corrections five central engines hold through the turn, although the CSV briefly reports 13 at staging; likewise the late landing table briefly says 3, but the correction asks for five through to catch. The **drawn** plumes use five until the respective transition. Timing file follows numeric telemetry for measured position, speed, and height, preserving blanks for unknown quantities. Stack speed is shared before separation; separate ship-specific altitude is not supplied and left blank. The provided table reports 1 km/h at the catch row (rounded), so metadata preserves it rather than inventing zero. Later mission clock and ship telemetry are blank except the supplied orbit-speed series and final orbit height. The solar path uses all eight planet positions from each exact synchronized row (time/distance compressed by that source). No independent physics simulation of the real ship is claimed.
- Quiet area is described per shot in the JSON. Inset occupies upper right (37–63); upper left and the bottom are preferred for site graphics. The landing ignition wide frame uses the actual altitude and ratio, so it cannot be a detailed inspection shot; the next shot is close tracking.
- The optional extra clean/path-only alpha-layer export is deferred to avoid unnecessary time on unapproved previs; this single MP4 contains the synchronized paths but absolutely no text. No source footage or reference stills committed.

## Re-render

Use [animate.py](animate.py) and [renderer.py](renderer.py). These read the original GLBs and Home plate via `COSMOS_INPUTS` and the authoritative CSVs from their existing repository folder. Dependencies: Mesa headless EGL/OpenGL ES, NumPy, SciPy, Pillow, FFmpeg. Independent 12fps grey render samples normalized to silent 24fps H.264, 960×540.

Asset names / verified Git blob SHAs at main `2ad8e0eb8aa784bee7816ccd19a1e50348adc615`:

- `starship-ship-window-shut.glb` — `d00db9601dbe823f008c3d9a17f4d66ba0293981`
- `starship-booster.glb` — `a195513381063762980c7582cac56dcb30b432e6`
- `launch-site.glb` — `0631a8d2f20996b48b18adf2dfd29144ab0296d2`
- `laptop.webp` — `a386c422bb7e5f55ea5f0a0298c442b80b680aca`

```sh
COSMOS_INPUTS=/path/to/assets COSMOS_PREVIS_FPS=12 python animate.py parts A01 A02 A03 A04 A05 A06 A07 A08 A09 A10 A11 A12 A13 A14 A15 A16
COSMOS_INPUTS=/path/to/assets COSMOS_PREVIS_FPS=12 python animate.py merge
```

This is an approval checkpoint only.
