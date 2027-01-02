# Great Quotes — portrait completion

Two production assets only: `carl-sagan.png` and `sarah-williams.png`, each 1086 × 1448 RGBA, transparent, with no lettering or props. The eight-card views are review pictures, not replacement cards.

| Check | Result | Evidence |
|---|---|---|
| 1. Same visual family beside Feynman and Wilde, colour and monochrome | PASS (visual) | The entire set was rendered at exactly 350 px/card, checked in colour and greyscale. The two share the closed curved bust, ivory field, burgundy contours and small amber accents of the approved references. |
| 2. Line weight, detail and dark area | PASS (visual + pixel sample) | Flat ink treatment and stroke density compared to Wilde/Feynman. Opaque pixels meeting the same dark ink threshold (R < 190, G < 110, B < 155): Feynman 19.61%, Wilde 31.36%, five approved portraits 10.33–31.36%; prior Sagan 42.40%; new Sagan 28.78%, Williams 29.12%. Amber sample coverage 1.02% and 0.68%, respectively. No visible tonal shading or texture at card size. |
| 3. Recognisable Sagan and rear-facing woman looking up | PASS (visual) | Sagan retains his swept hair, eyes, slender face and natural slight closed-mouth smile. The anonymous Victorian woman's tilted-up head, extended neck, low braided chignon and period day dress suggest stargazing; no eye, nose or mouth is shown or invented. Her gaze is expressed by posture, without adding a star or other prop. |
| 4. Nothing cut off | PASS | Both dimensions verified. At alpha > 10, Sagan bounds (18,38)–(1067,1405); Williams (28,52)–(1069,1420), inclusive. Exactly zero nontransparent pixels on the four outer edges of either file. The entire closed shoulder outline is visible. |

The new portrait is based on the existing Sagan likeness, Feynman, Wilde and Clarke; the Sarah Williams image is an original interpretive portrait in the same style, not an authenticated likeness or inspired by the other artist's painting.

The comparison uses the supplied Jocelyn Bell Burnell artwork (`2027-01-02-quote-portraits-claude/style/j06.webp`), the five approved portraits unchanged, and the two new transparent drawings. The small “No known photograph” label appears only on the Sarah review card, not inside her production PNG. The pose deliberately looks up and away so the absence of a photograph is respected.

- `all-eight-in-a-row.png` — eight 350 × 490 cards in one continuous row.
- `all-eight-350.png` — same review in a more convenient 4 × 2 arrangement.
- `all-eight-grayscale-350.png` — same card-size comparison without colour.

The designs are for John to review. No existing files are changed.
