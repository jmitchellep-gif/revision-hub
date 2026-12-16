# Star check questions

`radioactivity.json` is the question pool for the Radioactivity stars (S51-S59). It is **generated**: edit
`tools/questions/build_radioactivity.py`, then run

    python3 tools/questions/build_radioactivity.py   # writes the JSON and mockups/lightkeeper/questions/radioactivity-data.js
    node tools/questions/test-questions.js            # marks every item against right and wrong test answers

Review page: `mockups/lightkeeper/questions/index.html` (Review, Try each, Star check). Link one question with `#S55/try/S55-19`.

All questions are original. Misconceptions come from the private exam analysis; no Pearson question text is used.

## Item fields

| Field | Meaning |
| --- | --- |
| `id`, `star`, `spec` | e.g. `S55-13`, `S55`, `P7.13` (master spec list ID) |
| `type` | `mcq`, `multi` (choose two), `twotier` (answer + reason), `typed`, `numeric`, `spot` (Spot the error) |
| `level` | 1 Recall, 2 Apply, 3 Stretch (for the target-grade mix) |
| `use` | `check` and/or `fix` |
| `stem`, `options[].t` | text; `[[A|Z|X]]` = stacked nuclide; `{name}` filled from a variant |
| `options[].ok`, `options[].why` | key, and the refutation shown when that option is picked |
| `accept`, `reject`, `answer_hint` | typed answers |
| `variants[]` | values for templated items; numeric variants carry a precomputed `answer` |
| `unit` | `{show: "Bq"}` printed after the box, or `{ask: true, ...}` the student types it |
| `tol`, `sf` | numeric tolerance (default 0.5%), graph items one small square; `sf` only when the item asks for it |
| `lines`, `wrong`, `fix` | Spot the error: the worked lines, the faulty line, the correction options |
| `feedback`, `key_terms` | shown after answering (never during) |
| `tests` | extra right/wrong answers the test script checks |

## Marking rules (one set for every item)

- Multiple choice: options shuffled each time. Choose two: exactly both. Two-part: both parts right.
- Typed: case, spaces, punctuation and a leading the/a/an ignored. Letter slips allowed per word: 1 for 4-7 letters, 2 for 8+, none for short words or numbers. A not-accepted answer always wins over a slip match. The test script also checks that no rejected answer sits within a slip of an accepted one.
- Numbers: accepted within 0.5% (so 3 s.f. or more is right); commas, `1.6 × 10^3`, `1.6e3` all read. Units marked only when the item asks; then number and unit must both be right.
- Spot the error: right line and right correction.
