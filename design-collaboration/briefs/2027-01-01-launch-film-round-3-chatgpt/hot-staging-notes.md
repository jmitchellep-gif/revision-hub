# Still 5 — hot staging (T+2:22, joined)

[Finished still for approval](hot-staging-still.jpg) — 1920×1080 JPEG. The two stages are still joined, the single ring is visible, and white translucent gas expands laterally from the ring. No gap flash, fireball, logos, real Flight 16 pixels or graphics appear here.

## How this was made

I rendered the approved Cosmos models in Blender Cycles from a new, completely external side view. The two model files were fetched from main and checked against the approved blob hashes:
- Ship: `d00db9601dbe823f008c3d9a17f4d66ba0293981` — 70 m ship, 61 original mesh nodes, window shut.
- Booster: `a195513381063762980c7582cac56dcb30b432e6` — 80 m booster, 81 original mesh nodes, exactly one actual `Hot-staging ring` spanning axial heights 77.2–80 m.

A rigid common transform places the ship's base at the booster ring's top (80 m): the two stages are joined with their actual hull, flaps and fins, with no gap and no extra ring. The camera shows the full stack; the selected viewing roll exposes steel and the dark ceramic heat-shield field. Hard directional sunlight, procedural metal/weld surface texture, faint five-central-engine nozzle glow, and a translucent shader volume at the ring provide the foundation. The generated Earth-only background is original and is an illustrative high-altitude view, not georegistered weather.

A single image-tool polish was then made from this exact-model rendering (NOT the real reference) to improve the gas turbulence, recover fine tiles, and give the stainless subtle realistic weld variation. It rendered at 1672×941 and was resized to the native 1920×1080 model frame. To avoid spacecraft morphing, I matted the polish into the actual model-derived alpha contour, preserved the original rendered ring, local booster fin geometry and nozzle structure, and admitted the polished gas only in the relevant vent and engine regions. The native 1080p model-render contour outside the ring was checked against the polish: all 4,926 sampled hard-alpha boundary pixels were within 4 pixels of a detected edge in the resized polish (median zero, 90th percentile one pixel). This verifies alignment, not the accuracy of every generated surface micro-detail. The visible ring lattice and key structures are from the original rendering, and both tips remain in frame.

The full resolution Cycles foreground used 96 maximum adaptive samples on six CPU threads and took 1 min 40 sec. The finish is a still-image composite, not a measured photographic BRDF, fluid simulation, or proof of temporally stable motion. The thin gas is improved over the first shader test, but the exact form of each wisp and the fine tile texture are artistic approximations. At a close look this is still a manufactured VFX image, not literally live footage. No paid Flow credit was used.

## Before motion

Prioritize the takeoff, hot staging, catch and orbit/escape narrative. Cut the redundant outside climb, show only a calm excerpt of the slow cold-gas turn, and preserve camera and engine-count continuity. The booster should visibly go 33→13→5 in the same staging shot before parting. Keep the gap flash for the following shot, not this joined frame; the near-vacuum ship exhaust is faint, wide and transparent. Maintain the actual single ring and five central booster engines through the turn. If using Flow, the hardest steam/fire ignition is the first trial, with landing ignition or staging effects next only if vehicle geometry and continuity survive; reject clips that morph the vehicle.

A full 115-second, 24 fps film is 2,760 frames. At this measured per-frame render cost, it would be roughly 76.7 hours of CPU render time alone, before effects development, staging the other cameras, compositing, edits and QA. Matching the still's polished details consistently across the whole film by Sunday midday is not a credible fixed promise in the current workflow. A shorter approved set of hero shots and simpler scientifically meaningful transitions is more realistic. No animation has been created.
