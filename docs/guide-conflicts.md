# Where Cosmos differs from John's two guides

Rewritten Wed 16 Dec 2026 for `docs/BUILD-STANDARDS.md` v1.7 and `docs/STYLE-GUIDE.md` v4.6; checked again against v1.9 and v4.8 the same evening. Only the 12 core rules apply automatically; everything else in the guides is a default, and Cosmos's own decisions win. **Nothing has been changed for any item here.** John answers: core items "fix it" or "exception"; defaults "keep ours" (the default answer) or "switch". Answers then move into `CLAUDE.md` and this file is deleted.

## (a) Core rules Cosmos may break

| # | Core rule | Where Cosmos falls short | Recommended fix |
| --- | --- | --- | --- |
| A1 | 3. Colourblind-friendly: any colour meaning has a key | RAG confidence colours and topic colours: not every view has been checked for a key or labels | Check each RAG and topic-colour view for a key or on-screen labels; add one where missing |
| A2 | 7. Worked calculations aligned on the = sign, one step per line | Feedback and Spot the error lines in the Star check pool show calculations as plain text lines, not aligned on = | Align worked calculations on = in the question renderer (`mark.js` and the review page) |
| A3 | 10. Real-size check on every build; every few builds, and before staff or students get a version, Claude prompts John for the full check (all sizes + fresh reviewer) | No full check has been run yet, and the staff demo (Tue 5 Jan) counts as staff getting a version | Prompt John for a full check about every 3 builds, and always before the 5 Jan demo |

## (b) Defaults that differ from how Cosmos works

| # | What Cosmos does now | What the default says | Recommendation |
| --- | --- | --- | --- |
| B1 | Stars twinkle on the whole galaxy view; still when focused (John, 16–17 Dec) | Still by default, nothing animating constantly | **Keep ours.** Already stops under reduced motion |
| B2 | Mock-ups save in per-browser `localStorage`; live hub will save to the Google Sheet | IndexedDB through one storage layer | **Keep ours** until the Sheet wiring, then one storage module |
| B3 | Star check can be taken on a dark star before any Learn step | Teach first; nothing tested before it's taught | **Keep ours.** Content is already taught in class |
| B4 | Student screens say "Weakest" | Never label anything "weak" | **Keep ours** is the default answer; I'd lean to "switch" to something like "Needs most work" |
| B5 | Released past papers and report on the public repo | Check the licence before publishing exam content publicly | **Keep ours** (John's choice, 16 Dec). Embargoed series stay off |
| B6 | Live hub behind the school Google sign-in | Students need a way in without a login | **Keep ours.** It's the sign-in they already use |
| B7 | Ideation rounds aren't held to the style guide (John, 15 Dec) | Bring everything up to standard before John sees it | **Keep ours**, for marked "go wide" rounds only |
| B8 | Claude builds straight through in creative bursts and pushes every change | List first, build on "go" | **Keep ours** |
| B9 | No limit on builds a day; no scheduled or daily summary (John, 17 Dec) | v1.9 now says several builds a day are fine | **No longer differs.** Nothing to decide |
| B10 | Delete dead-end versions | Keep numbered source and a deletions note | **Keep ours.** Git history keeps the source |
| B11 | Image rules spread across project notes, no single graphics spec | Agree a short graphics spec before the first image | **Keep ours** is the default answer; I'd lean to "switch" for the next Gemini series |
| B12 | Pop-ups have a × close button (Home tools drawer, planner, tool pop-ups), and the tools drawer opens at the side | Pop-ups centred on screen, no × button; close on outside click, Esc or Done | **Keep ours** is the default answer; I'd lean to "switch", as it's your newest preference. Switching means changing every pop-up at once |
| B13 | No rule yet for how editable things (ratings, target grade, planner blocks) look; not checked page by page (guess) | Anything editable looks subtly clickable (faint button style, hover highlight); edit icons on hover only | **Keep ours** is the default answer; I'd lean to "switch". It's a small style change in `tokens.css` and the shared code |
