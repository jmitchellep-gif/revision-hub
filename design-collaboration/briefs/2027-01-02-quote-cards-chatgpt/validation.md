# Marie Curie collectible — review for John

**Status:** design proposal, awaiting John's approval. One finished front only; Feynman is a layout proof, not a finished card.

## Pass / fail

| Point | Result | Evidence from the delivered files |
|---|---|---|
| 1. Exact wording, no additions | PASS | The quote, name and source were set as separate typeset text, not generated within the portrait. Joined line strings were checked against John's supplied text character for character (including both U+2026 ellipses). Full-size and 350 px raster were visually read back and OCR-checked (OCR reports ellipses as three periods; the typeset input is U+2026). No other wording, statistics, rarity, or numbers were added. |
| 2. Recognisable Marie Curie; natural face and hands | PASS (visual check) | Original illustrated portrait compared with the 1911 Nobel photographic portrait and the Library of Congress photograph linked below. The swept-up hair, high forehead, eye/nose/mouth proportions, thoughtful expression and period dress are consistent with the references; face and neck are anatomically plausible. Deliberate head-and-shoulders composition, so no hands are shown. |
| 3. Easy to read at 350 px | PASS (visual check) | Actual 350 × 490 PNG inspected, not merely zoomed full-size art. Quote: Lora Regular 49 px at master size = 18.24 px at 350; leading 58 px = 21.60 px; six lines. Name: Cormorant Garamond Bold, 77 px = 28.67 px; source: DM Sans 34 px = 12.66 px. Conservative quote contrast against the brightest blank background in the text region: 16.47:1; source contrast 10.88:1. |
| 4. 940 × 1316; same shape and corners as v4; belongs with back | PASS | Both master fronts are exactly 940 × 1316. Comparing all 1,237,040 alpha pixels to v4's blank front and back individually: zero differences. Visible pixels in the outer 45 px perimeter: zero differences from the blank front. Original black/gold frame retained; orbital portrait motif echoes the card back. |
| 5. Works in black and white | PASS (visual check) | Actual grayscale 350 × 490 derivative inspected: silhouette, portrait, quote, title, attribution, frame and orbital motif retain their hierarchy without relying on hue. |
| 6. Longest Feynman quote fits the layout | PASS | Feynman rough uses every word of the `all-main` record in `mockups/lightkeeper/rewards.js`, at the identical 49 px body size and 58 px leading. The quote fits in 13 lines within the same 836 px available text width, with the longest measured line 819.42 px; bottom baseline, source area and rules remain aligned. Portrait zone contracts from 603 to 197 px high. Existing repository photo is used only as a placeholder in this rough; it is not a proposed final Feynman illustration. |

## Deliverables

- `marie-curie-front.png` — finished card front, 940 × 1316.
- `marie-curie-portrait.png` — standalone transparent original drawing (1287 × 1222), no lettering.
- `marie-curie-front-350.png` — phone-size card, 350 × 490.
- `marie-curie-grayscale-350.png` — grayscale check, 350 × 490.
- `feynman-layout-rough.png` — layout proof, 940 × 1316.
- `feynman-layout-rough-350.png` — phone-size proof, 350 × 490.
- `review.html` — all three 350 px previews together.

## Reference photographs (likeness check)

- [Marie Curie, 1911 Nobel Prize portrait](https://commons.wikimedia.org/wiki/File:Marie_Curie_(Nobel-Chem).jpg).
- [Marie Curie, Library of Congress, Bain News Service](https://www.loc.gov/pictures/item/2014686346/).
- Drawing style: existing Radioactivity Lab illustrations (cream, burgundy and a restrained amber accent); the finished portrait is newly drawn, not a photograph. Hair detail is slightly finer than the full-body lab illustrations to suit the large portrait.

The family layout deliberately flexes portrait height rather than shrinking the quote font for longer text. The back, card blank, site, and all other repository files remain unchanged. No other cards have been completed. John alone approves.
