# Starship v4 Midnight Press — relativistic drive review

**Status: ChatGPT review candidate; not approved.** [Review PNG](starship-v4-midnight-press-relativistic-drive-review-chatgpt.png) (2420 × 4120).

The selected design is a single centered, closed axial module immediately above the observation shutter and below the tracker. The former port and starboard communications assemblies are replaced with plain matching hull; all other artwork is unchanged. The drive is an externally visible fictional core for the sustained 1g story premise, not a validated engineering design or a depiction of the ship's complete propulsion architecture.

## Part 15 extraction handoff for Claude

Suggested replacement for part 15 in the current `tools/rocket/v4-cut.json`:

```json
{
  "boxes": [[563, 747, 699, 829]],
  "objects": true,
  "fill": "none"
}
```

Coordinates are source PNG pixels, with inclusive x0/y0 and exclusive x1/y1. The visible drive spans x567–694 and y751–826 inclusive. The existing extractor was tested and returns one connected component; a few seam pixels remain at the edges. No extractor/configuration or approved asset has been modified.

Compared with `starship-v4-midnight-press-full-corrected-chatgpt.png`, exactly 17,232 pixels differ, confined to the new module box above and the two former communications boxes `[503,1043,547,1185]` and `[707,1043,751,1185]`. There are zero changed pixels outside those boxes, and the alpha channel is identical.

PNG SHA-256: `26c66f553e8a18d448efc8a29bcf163715a2268964f75dae86e9cc371e4d3271`.
