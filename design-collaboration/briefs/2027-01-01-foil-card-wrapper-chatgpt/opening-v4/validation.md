# Opening v4 — acceptance checks

**Review only.** Measured on the decoded, saved 1080 × 2400 lossless foil sequences, composited with the original card assets and unchanged card quadrilaterals. Frame numbers are zero-based at 30 fps. `measurements.csv` contains the actual per-frame measurements from frame 51 (1.70 s) through 176.

| John's check | Result | Rendered-frame measurement |
|---|---|---|
| 1. Both sides keep their post-tear length within 2% until first clipping. | **PASS** | Measured between the upper and lower alpha-mask contour along the sleeve's own rotated axis, in 8-pixel bands 8% and 92% across its width. Baseline f60: 561.27 / 559.11 px (left/right). f51–115 maximum deviation under 0.3% on each side. |
| 2. Once falling, down every frame, never slowing or stopping. | **PASS** | Alpha-weighted front-sleeve centroid f51–115: successive Δy 0.120 to 69.191 px/frame; minimum increase in Δy +0.086 px/frame. When clipped, measured the top of the combined foil mask (still uncut): f116–123 Δy = 70, 74, 77, 78, 82, 84, 86, 87 px/frame. |
| 3. Only cut at y=2400, completely gone at end. | **PASS** | First bottom contact f116 (3.867 s); every truncated frame f116–123 ends exactly at the exclusive y=2400 edge. Last f123 mask y=2367–2399; no foil alpha pixels whatsoever at f124–176. No top/left/right stage-edge contact during the fall. Independently compared clipped masks with a translation and bottom crop of f115: 98.18–99.97% intersection-over-union (integer-aligned; subpixel raster position accounts for small discrepancy). |
| 4. No card outside side seams or bottom when inside. | **PASS** | Tested visible card mask against the actual front mask below the local upper lip, with a 2 px mouth antialias allowance. Every overlapping frame f52–86: 0 leaked pixels at alpha >128, minimum projected side clearance 24.07 px, minimum bottom clearance 9.00 px. |
| 5. No jumps. | **PASS** | Contact sheet reviewed at full stage, enlarged mouth/seams checked through tear-to-fall and separation, and all frame records compared. f59→60 centroid +7.998 px, f60→61 +8.513 px (smooth handover); maximum full-sleeve change of downward speed +2.40 px/frame². Actual card frame records identical to v3; two foil layers always use the same rigid pose after f60. |

Contact sheet: every third frame f51–123, plus first fully clear f124. Critique: the package remains full length through the release, with no lower-half fold or cut at y=1080, card exits through the open lip rather than a side or bottom, the gold strip remains attached, and the exit is uninterrupted. At f123 only the narrow lip is visible at the bottom — not hidden by a mask or fade. Preview and production frame sequences are separate.

The arrival hold, arrival preview, card back and card front are byte-identical copies of v3. Original foil frames 0–51 visible RGBA values are retained exactly, padded below to the required canvas. The lossless sequence ZIPs are larger than v3 (split into numbered parts), deliberately avoiding any new generation loss of the approved original art. No other change is proposed.

**Awaiting John's approval.** Do not replace v3 in production yet.
