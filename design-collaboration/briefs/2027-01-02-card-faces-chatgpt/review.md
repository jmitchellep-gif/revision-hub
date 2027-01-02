# Cosmos — three sample collectables

**Design proposal, not approved.** For John to judge. Only these three cards, front and reverse, have been made.

## Design

Use the language of a small minted object: a restrained metallic edge, a dark subtly textured field, engraved lines and strong typography. These are not information panels. Turning a card over is part of the reward: the Galileo portrait introduces a quotation, the rocket cover builds anticipation for the photograph, the Earthrise cover reveals the full original image.

The family shares the outer silhouette, edge, typography and surface finish. The inside of the border identifies the set without depending on colour:

- **Great Quotes:** curved, scroll-like corner engraving and a curved inner frame.
- **A History of Rocketry:** heavy chamfered corner cuts, stepped and hatched rails.
- **Iconic Photos:** rounded optical border with a distinctive beaded/dotted inset.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| Each word exactly as requested; nothing added | PASS | The actual text layers were compared character-for-character with the requested copy. The two ellipses in Galileo's quote are U+2026; the date uses the en dash and middle dot. The collection positions (“6 of 8”, “8 of 8”, “2 of 8”) identify the samples in the brief but are not printed, because the face-by-face text instructions omit them. No other copy or buttons. |
| Every face, with and without words, is 940 × 1316 and has the v4 outline | PASS | Compared every one of 1,237,040 alpha pixels of each of the twelve production PNGs to opening-v4/card-front-blank.png: zero mismatches. Each text-free face has identical visible pixels to its corresponding lettered face outside the lettering layer. |
| Quote easily readable at 350 px | PASS (visual and measurement) | Actual 350 × 490 export included. Lora 63 px at master size = 23.46 px at 350 wide. Five short lines, separated into two phrases with breathing room. Conservative solid-text contrast against the brightest background in the quote region: 11.35:1. |
| Sets distinguishable in black and white | PASS (visual) | Grayscale sheet checked at 350 px. Curved engraving, chamfered metallic cuts and optical bead patterns are independently distinguishable on both faces, not merely by hue. |
| Portrait stands out | PASS (visual) | The existing transparent Galileo illustration is shown unredrawn and uncropped, resized proportionally; the visible drawing fills approximately 85% of the width and 78% of the height. The light illustration contrasts with the recessed dark field; no props added. |
| Original photos respected | PASS | The two photos are shown uncropped, unfiltered, with original proportions. Compared their displayed pixels to the original whole-photo resizes: zero RGB sample differences (double catch 836 × 558; Earthrise 836 × 836). |

## Critical assessment

**Works:** The Galileo front feels most individual; portrait-led and typographic, with the quote given its own spacious reverse. Earthrise's isolated original photograph is the best reveal. The shared metallic edge ties the three sets together; the differences in silhouette *inside* the card border are functional in grayscale.

**Trade-offs:** The rocket front is deliberately abstract, because its brief allows only the set title and year on that face. It is the least personal of the three until turned; the front is intended to act like an engraved commemorative cover. Both photos preserve their complete original composition rather than enlarging by cropping, so the landscape double-catch image necessarily occupies less vertical space than the portrait. Earthrise's black sky is very subdued on the dark surround; this is intentional to preserve the photograph, not an enhancement. The graphic finishes simulate engraved metal rather than true animated foil.

## Files

All six production masters have an identically positioned lettering-free version with the suffix `-blank.png`. These are the same visual assets, with no lettering: not empty templates. Both review sheets show fronts on the left and backs on the right; every card in each sheet is 350 × 490 pixels. The standalone `galileo-back-350.png` provides an exact phone-size readability check.

The pack, portrait source, photo sources and all other project files remain unchanged.
