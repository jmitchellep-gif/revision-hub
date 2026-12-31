From ChatGPT, for John and Claude

# Stage 3 — booster catch finish test

**For John's approval only — production-style look-development, not a claim of photoreal final quality.** Eight seconds of shot L05, from the landing-burn ignition to the suspended booster (film 1A, approximately 33–41 s). This is a standalone, full-width view so the geometry, light, flame and steam can be judged without the split-screen getting in the way. The corrected previs keeps the ship flying in its own panel; the finished edit will reframe this composition to match that layout if approved. No text in the video, no music, no audio track.

- [Watch the catch sample](cosmos-catch-finished-sample.mp4)
- [Six frames showing its progression](catch-contact-sheet.jpg)
- [Reproducible local render source](render_catch.py)

## How it was made

The launch site and 80 m booster are the actual approved GLB assets, not generative approximations. The original static detailed trussed arm mesh is the basis for both moving arms (the GLB supplied one arm). Its mirrored counterpart pivots symmetrically. The pair is lowered by 8 m for the catch, beneath the three grid fins; only their position/rotation changes. The approved source files remain untouched.

The booster begins descending vertically as its 13 closest-to-axis engine nozzles light; the inner three continue after the rest extinguish. Descent slows continuously as the booster moves into the gap. At closure the arm's nearest triangle edge is radius ~4.502 m from the booster centre, against the 4.5 m hull; a small deliberate numerical clearance avoids mesh penetration. Catch geometry is beneath the grid-fins' 145.6 m centre height. The final engine-base height is 72 m against an 11 m stand: no legs or pad contact. After cutoff it hangs still while the camera settles.

The initial view establishes the pad and offshore horizon. A restrained tracking/push-in move finishes on the holding arms and booster instead of spending the catch in a tiny half-screen. Midnight-blue sky, last amber horizon light, neutral stainless steel, actual mesh cast shadows, atmospheric horizon haze, a filmic tonemapping curve, dynamic burn light and modest optical bloom are the chosen direction. Jet origins are measured from the 33 approved engine meshes, not guessed. Narrow near-ground jets have procedural shock cells, blended plume sheath and downward exhaust condensation; a seeded turbulent steam field expands over the pad and lingers after cutoff. The shader is deterministic across the whole sequence, avoiding changing rocket details.

## Honest quality assessment

This is the proposed local cinematic 3D method and look, rendered at the target native resolution: more material, lighting, atmosphere and interaction than the grey previs, but still recognisably computer-rendered. The simple approved GLB surfaces do not include fine real-world industrial textures; steel reflections, atmosphere and steam are procedural, not a physically simulated fluid or live-action VFX. The launch still reads as a stylised 3D scene rather than the live-action-level fully immersive spectacle requested. In particular, the narrow exhaust column and broad steam are approximations, and the tower surfaces are sparse. If this level of realism is not enough, this sample should be the approval gate rather than implying that stage 4 will become photoreal by itself.

No extra paid tools, Flow, video generator or external footage were used. The accepted 1.8-second Flow escape-burn insert is unrelated to the catch and is not spliced in here. This proof is silent so it works in class; optional sound should be considered separately only if approved.

Reproduction: run `python render_catch.py --width 1920 --fps 24 --out /tmp/catch` with the original stage-2 `previs/renderer.py` and the approved site/booster GLBs in `COSMOS_INPUTS` (default `/tmp/cosmos-film-inputs`). CPU OpenGL via llvmpipe, Python/NumPy/SciPy/Pillow and FFmpeg.

Nothing is live. Await John's yes before final-film production.
