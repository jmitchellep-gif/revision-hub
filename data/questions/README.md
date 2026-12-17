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
- Spelling by sound (John agreed, 16 Dec): if a typed answer sounds like an accepted one (e.g. "nootron", "bekerel") and not like a rejected word or another physics word (fission/fusion, neutron/neutral...), the student sees "Did you mean neutron?". Yes marks it right and shows the correct spelling. No spelling bank is needed; the tests check that no rejected or look-alike physics word can trigger the prompt. Later: a teacher list of typed answers marked wrong, with one tap to accept.
- Numbers: accepted within 0.5% (so 3 s.f. or more is right); commas, `1.6 × 10^3`, `1.6e3` all read. Units marked only when the item asks; then number and unit must both be right.
- Spot the error: right line and right correction.

## Writing choice questions that can't be guessed from their pattern (John, 16 Dec)

Students look for patterns before they think about physics. Every choice question follows these rules, and `test-questions.js` checks the ones a script can catch (marked *):

- **Split two-feature questions into columns** (`type: "columns"`): for example what the nucleus contains on the left and its charge on the right. Each column is marked on its own, so 4 × 3 options make a 1 in 12 guess.
- **Balance the features.** If the options are built from parts, each part appears equally often, so the answer is never the option that shares the most with the rest.*
- **No twins.** The answer must not be one of only two near-identical options, which turns the question into a 50-50.*
- **Same shape and length.** Every option uses the same sentence pattern; the answer is never clearly the longest.*
- **No giveaway symbols.** Isotope questions show every nucleus as X in place of its element symbol (John, 16 Dec: different letters would wrongly suggest different elements), so only the numbers can identify isotopes.* In "choose two", each option belongs to exactly one look-alike pair.
- **Hide the count.** Where it fits, "Choose all that apply" instead of "Choose two".
- **Multi-part questions must not answer themselves** (John, 16 Dec). In a two-part question, the part-2 reasons point to *different* part-1 answers (each reason carries `sup`; no more than half may point to the right one, checked at build). Part 2 appears only after part 1 is locked with "Next part". Spot the error works the same way: the line is locked before the corrections appear, because the corrections would show which line is wrong.
- **Spot the error: "In which line was the error made?"** (John, 16 Dec): the student taps the line where the error was made. Later lines that are wrong only because of it are listed in `carried` and shown as "Wrong because of the error above" after answering. Working is set out as students should write it: equals signs lined up down the page, the answer on its own line with its unit. A correction replaces just that line (no final "= answer" when the next line holds it).
- **No opposite pairs** (one option saying the reverse of another), because one of the two must be true.
- **Typed or numeric where it's natural** (e.g. complete a nuclide symbol by typing its two numbers).

## Easier, medium and harder versions

One idea can be asked at three levels. Each version is a **separate question** with its own ID and level (`S51-03a`, `S51-03b`, `S51-03c`), not one question with mixed numbers, so the level is always true and results stay meaningful per version. Templated numbers are split into bands (`band` says which), e.g. mass numbers up to 40, 41-99 and 100+; 2, 3 and 4+ half-lives. A Star check never uses two versions of the same question, and can prefer the level that suits the student's target grade.

## Layout rules checked every time (John, 16 Dec)

- A nuclear equation never breaks across lines, at any screen size. The page wraps every chain of symbols joined by + and → in one unbreakable span. On a narrow phone it scrolls sideways rather than wrapping.
- Every typing box must take typing when clicked.
- Run `node tools/questions/check-layout.js` (with a local server on port 8765 serving `mockups/lightkeeper`) after any change to questions or the page. It checks both rules at 1470, 1280, 1180 and 390 px.

## Lessons from the Radioactivity reviews (17 Dec)

Three blind review rounds (reviewers answered every question as students before seeing the keys) found these faults most often. Check every new item against this list before review.

1. **Typed answers marked too strictly.** Accept everything a fair examiner would credit: plurals, "the", extra correct detail ("2 neutrons", "radon gas from rocks"), synonyms ("electrostatic repulsion", "repulsive force"), symbol or name ("Bq", "becquerel (Bq)"). Put each in `tests.right`. Reject vague answers with a `reject_why` that says what's missing ("Which nuclei? Say undecayed nuclei").
2. **A real word one letter from the answer** ("neutrinos" for neutrons, "modulator" for moderator) must never count as a slip: reject it (engine list `NOT_A_SLIP` in `mark.js`).
3. **Guessable options:** the key the longest, the only one with a reason, the only one without "only", the only one with a different first word, the option sharing most words with the others, a twin pair, an opposite pair, a word echoed from the stem. Build options as a balanced grid (2 × 2 of features) where you can.
4. **Spot the error:** the right correction must not be the only "plain reverse" of the faulty line; give other corrections that reverse or change other parts of it. Every correction must be a line a real student might write. Corrections replace just the line (the build drops a trailing "= value" when later lines are carried), so the fix must still visibly fix the error.
5. **A second true answer:** a distractor that is also true (often a "partly true" reason in a two-part item). If its feedback starts "True, but...", it is a second key: replace it.
6. **Items that show each other's answers** (one stem prints the particle another asks for): list them in `not_with` so a Star check never draws both. Near-duplicate questions in one star: make them a/b/c versions or rewrite one.
7. **Off-spec content** (how a Geiger-Müller tube works inside, neutron-proton ratio, sieverts) and non-exam wording ("top/bottom number" for mass/atomic number): use the spec's own terms.
8. **Numbers:** real nuclides and real decay modes only; no variant where a common wrong method gives the right answer (add it to `wrong_from`); the stem must match every variant (e.g. "atom or ion").
9. **Feedback** (`why`) must explain that particular wrong choice, be true, and not just restate the key.

## New topics: shared builder

`tools/questions/build_topic.py <topic>` builds a topic from the content files in `tools/questions/topics/<topic>/` using the helpers in `qlib.py` (`mcq`, `multi`, `cols`, `typed`, `twotier`, `spot`, `numeric`, `split`, `o`). `--only NAME` builds just the files whose name contains NAME into `/tmp/qbuild/` so writers can test their stars alone: `node tools/questions/test-questions.js /tmp/qbuild/<file>.json`. Review page: `questions/index.html?topic=<topic>`. Physics-only spec points are tagged `route: "4PH1"` automatically from the master spec list.

Blind review export: `python3 tools/questions/export_review.py data/questions/<topic>.json OUTDIR` writes the student view (no keys, options shuffled) for reviewers.

## Key-word marking for typed answers (17 Dec)

A typed item may carry `accept_if` and `reject_words` as well as `accept`/`reject`:

```json
"accept_if": [["same"], ["equal"]],
"reject_words": ["not", "different", "half"]
```

`accept_if` is a list of word sets: the answer is right if every word of ANY set appears in it (plurals and letter slips allowed, never for NOT_A_SLIP words). `reject_words` vetoes the key-word route when any of those words appears. Listed `reject` answers are still checked first, so their reject_why feedback still shows. Use this for explanation answers where students phrase the same idea many ways; keep exact `accept` lists for single-term answers.

## Lessons from the Electricity reviews (17 Dec)

Two more blind rounds (Electricity) added these to the Radioactivity list:

10. **Explanation answers need key-word marking** (`accept_if` / `reject_words`): a fixed phrase list always misses fair phrasings ("they're equal", "same as the supply"). Use veto words for answers that go the wrong way ("not", "less", "different").
11. **Spot the error "hub" sets:** when every wrong correction is the key with one thing changed, the key is the option sharing most with the others. Build corrections as a 2 × 2 grid of two independent choices.
12. **Numbers students round:** choose data whose answers are exact or clearly 3 s.f., so a student giving 2 s.f. from 2 s.f. data isn't marked wrong.
13. **Easier/medium/harder versions must differ by a real step** (a conversion, a rearrangement, an extra stage), not just bigger numbers.
14. **Lines in Spot the error start with a capital letter** and are laid out as a student writes them.

## Line graphs (17 Dec)

Any item can carry a graph students read: `graph=dict(kind="line", xlabel="time in s", ylabel="distance in m", xmax=40, ymax=200, xstep=5, ystep=20, lines=[dict(pts=[[0,0],[20,"{d}"],[40,"{d}"]], label="A")])`. Axes start at 0; labelled every step, 5 small squares per step; straight segments join the points (give more points for a curve). One line, or two labelled lines (the second is dashed). Values can be `{variant}` fills. For a reading, set `tol=dict(abs=...)` to one small square. The build checks every point lies on the axes.

`either_sign: true` on a numeric item accepts the answer with either sign (for "deceleration" or "size of" questions where Edexcel condones the sign).
