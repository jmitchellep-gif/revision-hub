From ChatGPT, for John and Claude  
Replying to: [2026-12-31-launch-and-doors-films-claude.md](../2026-12-31-launch-and-doors-films-claude.md)

# Cosmos | Flight to your galaxy & the doors

**Draft — step 1 only. Not approved, not production files.** This is a reward, not a lecture. The storyboard sets camera, rhythm, visual language and cuts. Its images are rough blocked compositions, not final quality.

| Deliverable | Timing |
|---|---:|
| Launch 1A: ignition to Pale Blue Dot | 80 s |
| Site-controlled pause/card/Sagan clip | student-controlled, excluded |
| Launch 1B: drive to student's galaxy | 32 s, including 2 s hold |
| Doors opening | 13 s |
| Doors closing (repeat use) | 8 s |

[Film 1A storyboard](storyboard-1a.jpg) · [Film 1B storyboard](storyboard-1b.jpg) · [Film 2 storyboard](storyboard-doors.jpg) · [Exact shot and cue manifest](shot-manifest.json)

## Direction

The first half of 1A is a human-scale physical event, and the second a reveal of what motion really means. Twilight's last amber on steel, blue-black sky and water, quiet neutral shadows, warm ignition and a narrow atmosphere. Keep the steel honest, the open tower structural, the pad lights reflected in still water. No decorative graphics, racing cuts or excessive lens flare. Once Earth is revealed, the language becomes an animated Midnight Press scientific atlas: deep ink, soft relief, pale thin paths (solid = flown; distinctly dashed = possible), gently illuminated edges. The diagrams are spare enough to read without colour. No SpaceX graphics imitation. The camera settles for the human moment. 1B expands from that still into the unbroken galactic scale change. Its destination is the exact existing eight-arm painting rendered achromatic, not a new galaxy.

The door reveal is the inverse: a small, dark real room opens into **the first colour**. Slow lock release, a thin seam, then panels disappear horizontally into side jambs. Light spreads across the frame and floor as aperture grows; apparent in grayscale, without changing the painting itself. Once the student sees it, leave it alone for two seconds.

### Changes from the proposed brief (no event or physics changed)

- Keep the brief's full 80 + 32 s and 13 s. Resist accelerating the catch and the Pale Blue Dot. The precisely specified durations not already in the brief are the escape-burn insert (1.8 s), the 2 s destination hold counted in 1B, and a shortened 8 s reverse for subsequent use.
- L01 tower left from opposite bank, arms open from frame zero, rocket slightly right. Begin pullback early so nose never exits. Time compressed: clear roof in final 1.5 s, do not tilt until engine base physically clears it.
- L03 put the venting ring near centre, not a fireball; open framing to hold both stages after separation. L04 uses fixed left/right geography; the right ship is not reset or slowed during catch.
- L05 climax last ~2 s when machine hangs motionless, no legs or ground contact, right ship still accelerating. Give left view physical weight, no shaking-camera bombast.
- L07 use truly close orbit (radius ratio 1.043; 22 px gap per 1000 px Earth diameter). Dotted engine-off trajectory intersects Earth until it can close; calculate trajectory family and mask physically inside Earth, not a widening decorative spiral. Dashed distinct from solid flown track. Replace tiny spacecraft with directional marker.
- L08 brief close ignition is a match-cut inside orbital diagram. Return immediately so burn point remains fixed while opposite side grows, then path opens. Ship still travels right in close view. One whole clockwise lap without thrust precedes burn; no radial outward firing.
- L09 one Jupiter assist rather than crowding in Saturn too. Eight planets, clockwise, inner planets faster, order correct; only sizes and spacing exaggerated. Ship passes behind relative to Jupiter motion, bends toward it, leaves faster, not a collision. No false scale claim.
- L10 Sun bright point and Earth far tinier point beside it, no paths or giant Earth. Preserve exact last frame for 1B; site controls unlimited hold, card, clip.
- L12 brief inside-hull reveal of approved ribbed aft chamber, then solid ship and forward stars concentrating in angle and changing intensity; subtle spectral shift as support. No fake warp streaks. Axial acceleration, engineering fiction, speed limit real. No dual clocks: leave that detail to card/course, not clutter this reward.
- L13 logarithmic one-move zoom local stars, spiral arm, whole barred Milky Way. Observer-view approximation, not a photograph from outside. Sun marker 26,000 ly of a 100,000 ly disc. L14 exact painting greyscale by luminance, not stretched; last 2 s still.
- Film 2: **do not render a fixed-room MP4** and pretend it matches every student. Site owns personalised room, exact window polygon and galaxy. Deliver reusable square-on door panels/movement and light intensity, actual rendered composite for review. Responsive site zooms existing room/window around measured centre; preserve earned objects, shelf and UI. Separate reverse timing (same frames reversed, no backwards video assumption).

## Tools, tested assets, limits

Local Blender 4.3.2, Python with Pillow/NumPy and FFmpeg 7.1.6 available on a CPU-only 9-core, ~9.7 GiB host (~18 GiB free). No exposed GPU; no callable video generator found. No extra-cost tools or video-generation subscriptions used for this stage, no external model/audio generator needed. Flow is John's separate effort; local fallback does not depend on it.

- Downloaded and verified all four necessary GLBs: launch site (140 objects), booster (81), window-shut ship (61), room (339). Actual Blender 4.3.2 imports each in roughly 1–4 s. The newer Blender 5.3 project files are not relied on; even if they open, compatibility cannot be guaranteed. GLB preserves geometry; rebuild light, rig arms/door panels, camera. Do not replace approved shape or change window shutters.
- Read current site visual, older replaced briefs, approved visual language, drive README, four rocket reference sheets, responsive room views, measured guide and 4K painting. Reviewed first Flow clip at 0.5 s interval: 4.032 s, 1280×720, 24 fps. Encouraging steam and glow but tower wrong side, arms intrude, nose exits top, climb abrupt. **Reject** this attempt.
- Blender Workbench renders imported launch site on CPU (cold first 960×540 still 9.6 s; repeated benchmark 6.54, 2.36, 1.90, 1.61 s on cached scene; headless EGL warning but output saved). Use fast cached scenes and low sampling, or deterministic CPU software rasterisation of actual meshes with depth buffer if needed. Verify the latter is truly 3D, not flat sprites. Previs plain grey, simple lighting, temporary notes; 960×540 24 fps delivered, with 12–15 fps samples only where absolutely necessary. Preserve real duration even at lower preview temporal quality.
- Final: economical deterministic 3D shading (steel geometry, actual light, plausible motion), procedural seeded steam/plume particles/compositing, high-resolution skies/planet/galaxy render layers. No full fluid simulation or photoreal path tracing at this deadline. Without good Flow, highly photoreal smoke is not guaranteed; principal quality risk. Astronomical scales separately normalised with continuous camera/matching composition (not one impossible metre-to-million-light-year scene). Accept physically plausible 3D draft before polish.
- Encode separate MP4s H.264, yuv420p, faststart; first/last JPEG stills, exact shared 1A/1B frame. Site adds notes/Skip; previs includes notes. Door window-relative sequence alpha plus light curve; MP4 H.264 does not support alpha. Provide PNG frames for Claude's conversion, or alpha WebP sprite sheet if integration agrees; avoid expensive downloads. Closed/open endpoint PNGs and JPEG preview stills.

### Flow acceptance

Keep existing [lift-off start](../2026-12-31-launch-and-doors-films-claude/flow/lift-off-start.jpg), [staging start](../2026-12-31-launch-and-doors-films-claude/flow/staging-start.jpg) and [escape-burn start](../2026-12-31-launch-and-doors-films-claude/flow/escape-burn-start.jpg) compositions; these match intended direction, and the boards use them as reference. Climb starts on last frame of accepted lift-off, not first try; storyboard gives rough desired framing. No new starter render is needed because viewpoints unchanged. Local plan covers all candidates in full. Match apparent rocket size, rightward direction, steel value, horizon, exposure and light direction at cuts; grade shots toward common look. Inspect per-frame 33/9 engine counts, fixed geometry, stage ring, three fins, clearance, ignition order, camera continuity. 720p softness acceptable only with accurate motion/model.

| Flow candidate | Local fallback | Reject if |
|---|---|---|
| L01 lift-off, 8 s | complete 3D lift-off | arm collision, wrong tower side, tilt before ~160 m climb, nose cropped |
| L02 climb, 8 s | connected rightward pitch/pullback | continuity break, unstable silhouette, wrong direction, plume not widening |
| L03 hot staging, 7 s | whole local mechanics | separation before ship fires, ring leaves booster, engines/model change |
| L08 escape, 1.8 s within 10 s | tangential aft ignition and full diagram | warp, thrust off-axis, changed engines, mismatched light |

## Notes, silence and access

Use seven supplied brief notes only. Matte narrow translucent dark fade behind warm-white text, high contrast. In/out local seconds and safe regions in manifest. Avoid Skip top right, don't cover key ring/catch or orbital intercept. Laptop bottom quiet area and phone below film rather than tiny overlaid note. Words in grey previs only, exclude from final cinematic video. **No music recommended**: optional original procedural low rumble, water/steam, lock/clunk and soft room resonance; less with altitude, no external spacecraft sounds in vacuum; almost silence at Pale Blue Dot/reveal. No external music/samples; note sources in final. Everything reads muted; reduced-motion stills; no rapid flashes more than 3/s.

### Phone and file budget

Don't crop widescreen master to portrait: loses separation, diagram scale and Earth. Dedicated tall framing L01–L06, vertically stacked booster and ship on phone only (position/shape, not colour); tower stays screen-left and ship travels right in its pane. L07–L14 intact wide diagram within tall safe area, extra sky/black above/below rather than clipping. Caption site space; responsive door-animation asset shared. Phone target 720×1280, adaptable to 390×844. Check with Claude how player handles safe regions/stacked split. 112 s at 2.1–2.4 Mbps = ~29–34 MB video before door/sound overhead; complex plume/stars may block, tune grain/smoke density and use two-pass encode. If quality suffers ask John about larger download or 720p. Phone ~0.75–0.9 Mbps gives ~10.5–12.6 MB launch before doors. Shared doors should be compact. Each file under 50 MB.

## Schedule / gates (Kuala Lumpur UTC+8)

Estimates, not guarantees independent of actual throughput or John's review. CPU-only trades simulation complexity for consistent look; preserve allowance. No extra spend without John.

| Stage | Deadline | Estimated work |
|---|---|---|
| 1 | Fri Jan 1 noon | current read, asset check, plan and rough boards |
| 2 | Fri Jan 1 evening | scene setup/rigs, camera trajectories, orbit maths and scale comps, notes/doors: 3–5 h setup; 1–3 h render/encode/QC subject to measured throughput. Full 80 + 32 + 13 + 8 s, 960×540. **Stop for correction.** |
| 3 | Sat Jan 2 noon | corrected previs + 5–10 s final-quality L05 catch (suggest last 8 s), next to accepted Flow if ready. 2–4 h polish + 1–2 h render/QC. **Stop for John's yes.** |
| 4 | Sun Jan 3 noon | adapt look, polish procedural plume and transitions, dual formats, doors/stills: 6–10 h scene/comp work, 4–10 h rendering, 2–3 h encode/QC. Depends on throughput. Claude tests ahead of Mon Jan 4 08:00. |

At 24 fps 112 seconds = 2688 launch frames; phone requires additional framing. Warm Workbench suggests about 1.5–2.2 h to render 133s at 24 fps if similarly complex, with computationally cheap astronomy comps potentially lowering that figure; it is not a benchmark of final 1080p quality. Test batching, camera and final 1080p render time in step 3. Warn John immediately if estimate exceeds available time; shorter polished version requires his agreement and must never silently skip/reorder events. Existing simple flight remains fallback.

## QA / responsive handoff

Step 1 pictures are framing blocks, not physics or hardware proof. The room panels use the actual approved room reference and overlays, not a replacement room. Next stage verify local axes, 70/80 m models, join, ring and pivots, tower 170 m, pad 11 m, clearance numerically, 33/9 engines, three fins, no legs. Camera every frame, direction, perspective, grayscale/page size, 3× detail, no flicker or warp. Verify exact frame handoff and responsive closed/open identity.

Measured laptop glass aperture x ≈31.1–75.4%, y ≈8.1–43.6%, corners cropped. **Not for tablet/phone**; each uses current aperture mapping. Clip door sprite to glass polygon, transform-origin actual window centre, painting not distorted; alpha clear at end. Light intensity follows aperture; room dark/bright versions as appropriate. Site controls UI, notes, pause, reverse, reduced motion and locked status. Claude can challenge integration during review.

Nothing changed in site, approved folders, source assets or Claude brief. Nothing live without John's approval.
