# Cosmos standards: which file is which

Written Tue 22 Dec 2026 from `docs/workstreams.md` (approved by John, 17 Dec 2026). These files hold the working checklists. The gate, the layout check and the corrections list were agreed by John on 22 Dec. Otherwise the files add no new rules to John's: where a rule looked out of date, it is listed for John in `docs/decisions.md`, section 4.

| File | What it's for | Who reads it |
| --- | --- | --- |
| [common.md](common.md) | The brief and rules every strand shares, the gate before John sees anything new, the layout check, and who owns which files | Every strand, before any work |
| [../visual-guide.md](../visual-guide.md) | How Cosmos looks: page families, colours, text sizes, spacing, controls, graphs, artwork, movement, words. In use since 22 Dec | Every strand and reviewer |
| [review.md](review.md) | The full check: brief, checklist, fault list, severities. Used for the gate and the full check | The fresh reviewer |
| [corrections.md](corrections.md) | Everything John has had to point out, as rules to check | Every builder and reviewer; every strand adds to it |
| [home-galaxy-rocket.md](home-galaxy-rocket.md) | Strand 1 | Strand 1 and its reviewer |
| [visuals.md](visuals.md) | Strand 2: ChatGPT drafts, John chooses | Whoever works with ChatGPT |
| [questions.md](questions.md) | Strand 3 | Strand 3 and its reviewer |
| [exam-practice.md](exam-practice.md) | Strand 4 | Strand 4 and its reviewer |
| [story-rewards.md](story-rewards.md) | Strand 5 | Strand 5 and its reviewer |
| [core-skills.md](core-skills.md) | Strand 6, started 22 Dec | Strand 6 and its reviewer |
| [sims.md](sims.md) | Strand 7 | Strand 7 and its reviewer |
| [engine.md](engine.md) | Strand 8 | Strand 8 and its reviewer |
| [../decisions.md](../decisions.md) | Every open and settled decision | Everyone, before asking John anything |

## Which rule wins

1. What John asks now
2. Cosmos's own decisions: `CLAUDE.md`, `docs/decisions.md`, `docs/visual-guide.md`, `HANDOVER.md`
3. The 12 core rules in `docs/BUILD-STANDARDS.md` and `docs/STYLE-GUIDE.md`
4. The defaults in those two guides

A default never changes how Cosmos already works. `HANDOVER.md` is a guide and never replaces a rule on its own. When two Cosmos decisions disagree, the later one of John's wins. Where the visual guide clashes with `CLAUDE.md` or `HANDOVER.md`, the clash is in `docs/decisions.md`, section 4: keep the older rule until John answers.

## Keeping these files right

- `docs/BUILD-STANDARDS.md` and `docs/STYLE-GUIDE.md` are John's masters. **Never edit them.** Send suggestions to John.
- The coordinator looks after this folder. Each strand updates the **Tasks** list at the end of its own file.
- A change to a rule goes on the list in `docs/decisions.md`, section 4, and waits for John.
- Every strand file has the same parts: purpose, files, done standard, self-check, review, what's needed from John, links, then Tasks. Tasks come last so a reviewer can stop reading before the builder's progress.
