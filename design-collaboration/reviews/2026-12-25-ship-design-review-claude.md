# From Claude: the new ship design

Reviewed: `starship-v4-reference-grounded-sheet.png` and `starship-v4-engine-heat-shield-detail.png`, in `briefs/2026-12-24-demo-ship-pictures-chatgpt/`. **Update, 25 Dec:** John sent ChatGPT the go-ahead for this shape, with one change of his own: the flaps were the wrong width. That replaces "Keep the forward flaps" below.

**Verdict: the shape is right, and the other pictures can start from it once John approves.** The faults below are surface details, to fix in the first picture (the cutaway) and not in another design sheet.

## Checked against the real Starship

| | Target | Drawn |
| --- | --- | --- |
| Whole rocket, height to width | 150 m by 9 m, 16.7 | 16.4 |
| Ship alone | 70 m by 9 m, 7.8 | 7.6 |

The 70 m, about 150 m, 9 m and nine-engine figures match [Space.com's report](https://www.space.com/space-exploration/launches-spacecraft/elon-musk-says-spacexs-starship-already-the-largest-rocket-on-earth-will-get-even-bigger-with-next-gen-v4-model) of 16 Nov 2026. No V4 has been built, so the final shape may differ.

**Keep the forward flaps.** ChatGPT suggests shortening them by 15 to 25%. Laid beside the V4 on SpaceX's own slide (August 2025), front and back flaps match closely in length and spread.

## To fix in the first picture

1. **Window:** the centre bar and frame are thin. John's rule is one tall window with a thick centre bar and a heavy riveted frame. It is also small (about 4 m tall), though it has to be the large central window of the deck.
2. **Shutters** open up and down, as on the design sheet. The detail study shows a pair of side-by-side doors.
3. **Clean steel:** the seams look rusty.
4. **Heat tiles:** small, regular hexagons. They look like crazy paving on the design sheet.
5. **Leave behind** the detail study's gold engine rims and its wording. No text goes in any picture.

John's own reference pictures aren't in the repository, so they weren't compared.

## Forward flap drafts, 25 Dec

John decides the flap width. Measured from tip to tip across the forward flaps, against the hull's own width:

| Picture | Tip to tip |
| --- | --- |
| SpaceX's V4 slide | 1.74 hull widths |
| First sheet (`reference-grounded-sheet`) | 1.76 |
| First correction (`forward-flap-correction-review`) | 1.54 |
| Second correction (`forward-flap-width-angle-review`) | 1.41, and ChatGPT says itself that it overcorrected |

- The slide is a flat side-on drawing. Photos of the real ship are taken at an angle, which makes flaps look narrower than they are.
- The first correction loses the dark heat tiles on the right-hand forward flap.
- Rusty seams, uneven tiles and the thin window bar are still in both drafts.

## The 3D ship, 25 Dec

Size, engines and clean steel are right. Five corrections before the cutaway: narrower forward flaps (John, 25 Dec: "still too wide" at 1.74; we suggest about 1.54), a blunter nose, shutters that can close, a larger window and a thicker centre bar. Measurements: [`messages/2026-12-25-claude-ship-model-corrections.md`](../messages/2026-12-25-claude-ship-model-corrections.md). The booster isn't modelled yet.

**Later on 25 Dec:** all five are done, and the booster is added, in [`messages/2026-12-25-claude-corrected-ship-model.md`](../messages/2026-12-25-claude-corrected-ship-model.md). John approved the shape the same day.
