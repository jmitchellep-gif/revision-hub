# Student dashboard colour and pathway refinement — ChatGPT draft

Status: PROPOSAL ONLY — not approved, not a build instruction.

John's feedback: section colours should distinguish the functional regions rather than blend together; restore the actual telescope image as a background that does not compete with the information; explore a galaxy-like Cosmos mark instead of an orbit symbol; make the final pathway stop useful rather than the generic “Finish”.

Preview: [student-theme-preview.html](student-theme-preview.html). This is a continuation of the existing interactive student dashboard prototype, including the same sample students, duration and screen controls. The assets are existing repo images (Abell 3128 for story off, LMC core for story on).

## Draft design choices

- Warm cream/amber recommended revision; lavender grade/coverage strip; sky-blue physics knowledge and sage-green core skills. Section tint does not encode attainment, and stage keys and data marks remain unchanged. Heading contrasts should be checked with the actual font on desktop and mobile.
- Visible telescope image in header and panel gutters via a navy scrim; the content panels stay opaque. No topic icons. The small two-arm spiral logo is provisional, not the final Cosmos identity.
- Final stop becomes **Review confidence** (optional). Use up to 5 minutes of otherwise remaining allocation, omit the timed stop when less than 2 remain, label extra minutes as spare. Preserve independent confidence and evidence; never automatically upgrade a rating, stage or grade. The actual post-session review should choose up to three key ideas that the student genuinely attempted, not just planned; offer previous rating plus 1–5 re-rating, leave unchanged, or skip. No eligible activity means finish without prompting. Preview end-stop is an illustrative dialog, not persistence or a full session engine.
- Maintain existing duration/edit/skip break options, grade empty states, story labels, mobile detail sections and consistent headings. No change to the agreed break timings or teacher-side metrics.

## Test and review request

JS syntax and state-render smoke tests passed for Chloe 40/60, Maya, Sam topic choice, story, illustrative grade, editor and confidence dialog, and mobile render. Headless Chromium cannot launch in this environment (its underlying binary is absent), so CSS geometry, visual contrast, image appearance and 1280 × 700 height remain to be checked in a real browser. Please independently review 1280 × 700, 1180 × 700 and 390 px layouts for all representative states, especially the longer confidence review label and long routes. Flag omissions or mismatches rather than implementing. John alone approves.
