# Strand 3: Question bank

**Purpose.** Star check questions for all 81 stars, Spot the error practice and Learn cards, at a standard John would put his name to. The questions must be truly excellent.

**Files.** `data/questions/**`, `tools/questions/**`, `mockups/lightkeeper/questions/**`, `topic/*-learn.js`, `topic/*-stars.js`.

**Read as well.** `data/questions/README.md` holds the full writing and marking rules, with the lessons from every review so far. This page is the checklist; that page is the detail. Project notes: star-check-questions, radioactivity-topic, revision-activities.

## Done standard

**The pool**
- [ ] At least 50 versions per star, from about 20 different question families, so retries stay fresh
- [ ] Easier, medium and harder versions are separate questions, and each step up is a real step, not just bigger numbers
- [ ] A Star check never uses two versions of one question, or two questions that answer each other
- [ ] Every question is original, on the specification, tagged to its spec point, and marked 4PH1-only where it should be

**Choice questions**
- [ ] The answer can't be found from the pattern: not the longest, not the one sharing most with the others, no twins, no opposite pairs, no word echoed from the question
- [ ] Two-feature questions are split into columns
- [ ] Isotope questions show every nucleus as X
- [ ] Every wrong option is believable, is actually wrong, and has feedback for that mistake

**Multi-part and Spot the error**
- [ ] Part 2 appears only after part 1 is answered, and doesn't give part 1 away. In a two-part question part 1 can still be changed until it is checked (John, 24 Dec)
- [ ] Spot the error marks the line first, shows the line that is really wrong, and then asks everyone for the correction, whether or not they found it. Right means both are right. The diagnostic test asks for the line only, because it marks nothing until the end (24 Dec, a proposal John is trying)
- [ ] Spot the error asks "In which line was the error made?", with working set out as a student should write it, aligned on =, in the order formula, substitute, rearrange, answer with its unit
- [ ] Later lines that are wrong only because of the first are marked as carried

**Typed and number answers**
- [ ] Everything a fair examiner would credit is accepted
- [ ] Letter slips are allowed. "Did you mean…?" never appears for another physics word
- [ ] Numbers are right within 0.5%. Units are marked only when the question asks for them
- [ ] No common wrong method gives the right answer

**Always**
- [ ] Physics true, wording exam-safe, plain UK English
- [ ] Nuclides stacked; an equation never breaks across lines
- [ ] Key terms appear only in feedback, after the answer
- [ ] Nothing asks a student to recall an equation

## Self-check

```
python3 tools/questions/build_topic.py <topic>     # Radioactivity: build_radioactivity.py
node tools/questions/test-questions.js             # every pool
node tools/questions/check-layout.js               # 1470, 1280, 1180 and 390; needs the server on 8765
```

Then open 10 random questions in the review page (`questions/index.html?topic=<topic>`) at each width.

## Review

**Before John sees anything new**, it goes through the gate in `common.md`: layout check, `corrections.md`, then a fresh reviewer until its fault list is clear.

Make the student view with `python3 tools/questions/export_review.py data/questions/<topic>.json OUTDIR`. The reviewer gets that file and **no keys**, then:

1. Answers every distinct question as a strong student, then as a typical student with the misconceptions in `data/exam/4PH1-past-papers-full-report.md`.
2. Opens the keys and challenges each one.
3. Tries to guess without the physics. Any success is a fault.
4. Writes 5 likely student answers for each typed question. Each one marked wrongly is a fault, and becomes a test.
5. Checks that each wrong option's feedback explains that mistake.
6. Checks spec point, level and route.

A pool goes to students only after a full check that John has agreed to.

## Needed from John

A look at one reviewed star per topic · the Star check pass mark by target grade · whether Learn cards should tell students to learn equations (all in `docs/decisions.md`).

## Links

Exam practice (topic reviews and topic pages) · Simulations (lab questions follow these rules) · Core skills (same question standard) · Engine (saving results).

---

## Tasks

State on Tue 22 Dec. Goal: every one of the 81 stars finished and reviewed.

| Topic | Stars | Blind review |
| --- | --- | --- |
| Radioactivity | S51–S59 | 3 rounds, fixed |
| Electricity | S13–S21 | 3 rounds, fixed |
| Forces | S1–S12 | 2 rounds, fixed |
| Waves | S22–S29 | 2 rounds, fixed; last spot check to do |
| Energy | S30–S36 | 2 rounds, fixed; last spot check to do |
| Matter S37–S42, and Physics-only S66–S77 | | Round 1 fixed; round 2 to do |
| Matter S43–S44, Magnetism S45–S50 and S78–S79, Astrophysics S60–S65 and S80–S82 | | Round 1 done; fixes under way |

1. Finish the round 1 fixes, then a second blind review of the changed questions.
2. Review the Learn cards for the newer stars, then turn each topic's cards into `topic/<topic>-learn.js`. Only Radioactivity has one so far; the other seven open "Under construction".
3. Last spot checks on Waves and Energy.
4. Topic review questions: one of our own per spec point, for every topic.
5. Later, with the engine: a list for the teacher of typed answers marked wrong, one tap to accept.
