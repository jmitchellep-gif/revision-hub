# Cosmos films — Stage 2 grey previs (review only)

**Stop here for John’s corrections. Nothing is approved, published to the site, or stage 3/final quality.** These are full-length silent moving previs files following the frozen [shot manifest](../shot-manifest.json) and authoritative [Claude brief](../../2026-12-31-launch-and-doors-films-claude.md). They review timing, flight directions, camera placement, spatial relationships, and notes, not finished lighting, texture, real smoke/fire, or finished design.

| Movie | Length | Frames | Purpose |
|---|---:|---:|---|
| [1A — launch and look back](cosmos-1A-grey-previs.mp4) | 1:20 | 1,920 | Launch through solar system, catches in split-screen, orbital/escape paths, look back |
| [1B — outward toward the new galaxy](cosmos-1B-grey-previs.mp4) | 0:32 | 768 | Exact matching source still, internal drive, logarithmic zoom and site painting |
| [2 — doors opening](cosmos-2-open-grey-previs.mp4) | 0:13 | 312 | Exact measured laptop room plate, zoom, unlocking/fold, tonal reveal, return |
| [2 — doors closing](cosmos-2-close-grey-previs.mp4) | 0:08 | 192 | Open Home, same linked panel mechanism reversed, dim and lock, Closed Home |

All four are 960 × 540 H.264 MP4, fast-start, silent, **12 newly rendered samples/sec** duplicated to 24fps playback. Total running time **2:13** (the pause/Sagan clip is not included). Total MP4 payload about 5.64 MB. No video generator, Flow dependency, music or additional-cost service was used.

## What is moving and what is schematic

- The original window-shut approved ship and 33-engine booster GLBs are rendered in their real proportions throughout. The original launch-site GLB establishes the 11 m stand and 169 m tower. Because the source catching arms were static, simplified hinged arm geometry is used for the open/close mechanism. It is shown open before ignition, and rotates shut below the grid fins at catch. The booster stack reaches tower clearance before pitching right. Engine nozzles are the actual models; plume shapes, deluge and steam are simple geometric proxies, not finished effects.
- Both the 1A launch shots and the brief 1.8-second escape ignition insert are deterministic fallbacks for Flow, not promises to use any current Flow clips. The left/right split remains until the booster is caught; the divider slides away left to keep the ship.
- Earth and planets are simple shaded bodies and the paths are analytic review diagrams, not textured art or an accurate flight integration. The near circular orbit uses a radius of 1.043 Earth radii. The predicted line first intersects Earth, then closes; escape uses a fixed pericentre and an eccentricity increasing through 1. The solar system diagram shows all eight planets, common clockwise motion and a Jupiter encounter, with intentionally compressed scales. The exact timing and path bends are for review; the diagrams are not scientific simulations. The seven educational notes appear in their manifest windows. Some diagram labels and notes are close to each other/near the edges of their bodies; refine the title-safe space during the next approved pass, particularly in orbit. The gap at hot staging and the 3-D ring exhaust could read more clearly in the grey pass, and the Milky Way point cloud is quite dark/low contrast when reduced to review size. These are visible issues to consider before an approved cinematic pass, not claims of final quality.
- The drive is a translucent cutaway and an axial ribbed chamber proxy, not a finished interior section. Star concentration is a simplified grey approximation of forward aberration; the final needs a carefully graded change in position/brightness and colour. The Milky Way is a continuous point-cloud zoom with a barred centre and the Sun at 0.52 of its radius. The final grayscale painting is exactly the supplied site art, ratio preserved.
- Door motion is actual grey 3D rigid panel geometry in four folding leaves per side. The site’s supplied laptop Home plate is used **only to preview the live compositing approach** at its measured aperture (31.1–75.4% x, 8.1–43.6% y), with a uniform tone shift simulating window illumination. The image is grayscale deliberately for this low-cost timing review. The actual reward will reveal the unchanged painting in full colour. The exact current open Home placement is retained, with a small 1.75:1 plate fit to 16:9, no stretch. The reverse clip uses the same opening mechanism with the shorter reverse timing; the end of each is the source identity state of the next. These are review MP4 composites, **not** the final window-relative alpha frames or live responsive integration. Student-specific earned items, tablet/phone camera mapping, dynamic light, and exact closed Home artwork are for the approved later pass.
- Temporary shot IDs, labels and notes are intentional in the launch previs. The final site adds its text; the actual film must reserve quiet space and contain no embedded words. The Pale Blue Dot pause and website's UI happen outside the film.

## Handoffs and QA

First/last source PNGs are supplied for inspection and matching. The source 1A end and 1B start are identical (same hash), as are the source opening end and closing start. The source last close matches opening first. H.264 compression can create minor per-pixel differences between independently compressed MP4 boundaries. Source PNGs are the authoritative exact review stills. The last frames of 1A and 1B settle into holds.

Contact sheets: [1A](cosmos-1A-grey-previs-contact.jpg), [1B](cosmos-1B-grey-previs-contact.jpg), [doors open](cosmos-2-open-grey-previs-contact.jpg), [doors close](cosmos-2-close-grey-previs-contact.jpg). [Technical checks](qa-results.json) record duration, frame count, resolution, codec, audio absence, SHA-256 hashes, and exact source and decoded handoff differences.

## Rerender

Files [renderer.py](renderer.py), [animate.py](animate.py), and [qa.py](qa.py) are the stage-2 reproducible source, not a final render project. The headless renderer uses OpenGL ES on Mesa llvmpipe (CPU) to draw the original GLB triangles in plain gray. The flight diagrams use straightforward procedural projection. Requires Python 3, NumPy, SciPy, Pillow, EGL/GLESv2 and FFmpeg. Copy the original brief assets (starship-ship-window-shut.glb, starship-booster.glb, launch-site.glb, ship-room.glb, plate-lit-4k.jpg, room-day-one.webp) to one folder. Set COSMOS_INPUTS to that directory; filenames exactly as listed. The frozen manifest is read from the parent directory. Run:

```sh
COSMOS_INPUTS=/path/to/source-assets COSMOS_PREVIS_FPS=12 python animate.py launch
COSMOS_INPUTS=/path/to/source-assets COSMOS_PREVIS_FPS=12 python animate.py doors
python qa.py
```

## For John's timing review

Please watch 1A then 1B, with or without the existing site pause, then both directions of the doors. The important checks are: launch speed/headroom, clarity of hot staging and the catch, the orbit-to-escape explanation, Jupiter's trajectory, the scale zoom, hold duration, and if the door reward feels heavy enough and gives enough time to see the galaxy. Send corrections before any expensive finished render. No stage-3 shot has been created.
