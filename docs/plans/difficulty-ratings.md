# Difficulty ratings for exam questions (plan, 28 Dec 2026)

John is having every sub-question of the released past papers rated from 1 (easiest) to 5 (hardest), with the examiner reports as the main evidence. He agreed three uses (thumbs up, 28 Dec). Nothing students see changes until the real ratings are in. June 2026 ratings never go on the site or in the public repo.

## What we store now

| Measure | Where | Covers | Used for |
|---|---|---|---|
| Examiners' band ("over 75", "50 to 75", "25 to 50", "under 25", "partial only") = how many candidates got full marks | `er.band` on each part, from the bank | 850 of 2,063 parts (1,213 "not stated") | "What the examiners said" line; easiest first for target 5 or below (`runOrder`, `BAND_EASE`) |
| Ease by type of question (multiple choice easiest, extended response hardest), plus marks | `TYPE_EASE` in `topic-views.js` | every part | the fallback where there's no band |
| Star check levels (recall / apply / stretch, by target grade) | `star-rules.js`, question pools | Star checks only, not exam questions | unaffected |

## How the ratings fit

- John's rating becomes the one difficulty measure for exam questions. Where a part has one, it replaces the band and the type guess in every ordering. The band stays on screen as the examiners' own words.
- Where a part has no rating, the old guess stays: band, then type. The two use the same 1 to 5 scale: band over 75 = 1, 50 to 75 = 2, 25 to 50 = 3, partial only = 3.5, under 25 = 4, and the type guess maps the same way. So mixed data still sorts sensibly.
- A test for John's file: if his ratings and the bands disagree by 2 or more on the same part, list those parts for him rather than pick one quietly.

## The plumbing (ready, 28 Dec)

1. `tools/topic/match_difficulty.py ratings.md` reads labels such as "Jun 2023 1P Q4(b)(ii) | 3" (also "June 2023 Paper 1PR Q4bii: 3"). It writes `data/exam/difficulty.json`, `{part id: {d, from, why}}`, and lists:
   - lines with no rating;
   - labels that match nothing;
   - ratings it averaged (several smaller parts for one of ours);
   - our parts left without a rating, by paper.
   A rating for a whole question goes on each of its parts that has no rating of its own. June 2026 lines are counted and dropped, and the script refuses to write any.
2. `gen_exam.py` reads `difficulty.json` when it exists and adds `d` (1 to 5) to each part in the `*-exam.js` files. Without the file, the output is unchanged (checked 28 Dec).

## The three uses (to build once the ratings are in)

1. **Made tests: a proper spread, or a challenge.**
   - A fair paper aims at the spread of the real papers: the share of marks at each rating across all released papers, matched within about one question.
   - A new choice, "Challenge", leans to ratings 4 and 5 for the topics chosen. It shows a grade on screen but isn't recorded, like the other one-sided tests.
   - Where it goes (ours): one more option beside Fair paper / My weak spots / Reattempt questions, so it stays one row of choices.
2. **Revision plans: "easier marks first" (rule 13).**
   - `runOrder` and the planner sort untried questions by `d` for a target of 5 or below, instead of the band/type guess.
   - Questions rated 5 are offered only once the key idea is lit; a student can still choose them.
   - The student view thread's planner reads the same `d`.
3. **Practice: choose a difficulty, or move up.**
   - A key idea's exam questions can be filtered to Easier (1 to 2), Middle (3) and Harder (4 to 5), with All as the default.
   - After two full-mark answers at one level, the next question offered comes from the level above. A low mark doesn't move anyone down; the next question simply stays at that level.
   - The labels are words, never colour alone.

## Settled

- Settled for now (coordinator, 28 Dec, in docs/decisions.md; John can change either): the hard test is "Challenge"; questions rated 5 are never locked, but suggestions offer them only once the key idea is lit.
