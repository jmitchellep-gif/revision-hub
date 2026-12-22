# Plan: missed questions, the improving page and mixed practice

Question bank strand, 22 Dec 2026. A plan for John to react to: nothing below is built yet, except the record of which questions a student was asked (commit b62bfda).

What John has said yes to (22 Dec): missed questions come back as the same question with changed numbers; straight after a quiz, an improving page built from what the student got wrong; mixed practice merged with star recovery, borrowing from Khan Academy's Mastery Challenge; every question marked by the website, none self-marked and no paragraphs; "explain" tested in steps (put in order, choose the relevant statements, spot the misconception), not one guessable tap.

## 1. Missed questions come back with new numbers

- **What the bank already keeps.** Every finished Star check now saves `asked: [["S56-17", 1], ["S56-21#2", 0], ...]`: each question, the version shown and right (1) or not (0). It never saves what the student typed (John said no to that).
- **Same question, new numbers.** 656 of the 2,664 Star check questions have their numbers changed safely already: each has several versions with realistic values, a sensible answer and wrong options worked out from real mistakes for those numbers. A missed one comes back as the same id with a version the student hasn't seen.
- **No numbers to change.** The other 2,008 come back as a *sister question*: the same spec point and the same kind (definition, calculation, graph, explain or practical), never one the student has seen, never one listed in its `not_with`. Every spec point has at least three Star check questions, so there is always a sister.
- **When.** Not the same day (the answer is still in short-term memory). My suggestion: two days or more later, inside the next mixed practice set or the star's next review. *Guess, for John: 2 days.*

## 2. The improving page (straight after a quiz)

"Design a clearer student view" designs the page (step 6 of `docs/student-view-brief.md`). For the one spec point that lost the most marks, the bank supplies:

| Needed | What the bank has now |
| --- | --- |
| The key idea | A Learn card for all 185 spec points |
| A worked example | On about 160 of the 185 (estimate from the Learn files; the rest are listed before building) |
| Two or three practice questions on that point | Every point has three or more |
| The missed question with new numbers, or a sister | As in part 1 |

Answers on this page are practice: they never light, restore or lower a star. The bank will offer one function, `LKMark.improveSet(items, star, spec, seen)`, that returns these in order, so the page never chooses questions itself.

## 3. Mixed practice, merged with star recovery

As John was shown twice (coordinator, 22 Dec):

- **One set reviews up to three fading stars at once:** 5 questions from each, 15 in all, shuffled together. The length is one setting (`mixPerStar` in `star-rules.js`), so it is easy to shorten.
- **Which stars:** the most overdue first, then the weakest (Khan Academy's rule: time since review and weakness).
- **No star label on a question**, so a student can't tell which idea is being tested (Khan Academy).
- **A separate result for each star**, counted exactly as that star's own review: 4 of its 5 right restores it; a star that falls short stays fading and goes back one review gap, as a failed review does now, and its improving page is offered. The same five questions count the same way in a review or a mix, so there is no second rule. Mixed results save to the school sheet only after John's next deploy, so the page goes live after it.
- **At most one set a day** (Khan Academy). Fewer than three fading stars: the set is filled with stars already learned, as practice that can't harm them.
- **Where we differ from Khan Academy:** their challenge can drop a skill a whole level. Ours never takes a star's stage away (earned stays earned); a miss only brings its next review closer, as a failed review does now. Their sets are mostly one question type; ours mix kinds (part 4).

The rule lives in `star-rules.js`, owned by "Polish Home, galaxy and rocket"; the page belongs to "Design a clearer student view". The bank supplies `LKMark.buildMix(items, stars, seen)`: 5 per star, never two from one family, spread across kinds.

## 4. Question kinds in a mixed set

Five kinds, all marked by the website:

| Kind | How it's asked | Bank now |
| --- | --- | --- |
| Definition | Choose the definition that would score, or type the missing key word | Typed (282) and multiple choice |
| Calculation | Typed number, set out formula, substitute, rearrange, answer | 652 calculations; 11 stars have none (all qualitative: S6, S21, S26, S33, S45, S46, S60, S65, S71, S72, S80) |
| Graph or data | Read, compare or choose from a graph or table | 41 stars have no graph question |
| Explain, in steps | Two steps (which, then why); choose the statements that score; put in order; spot the misconception | 268 two-step, 180 choose-several, about 120 text Spot the error; put in order is new |
| Practical | Choose or order the method, spot the error in a method, read a result | Not tagged yet: needs a tag on each question |

- Each star's five cover at least three kinds where the star allows (an Astrophysics star with no calculation uses the other four).
- At most one single-tap multiple choice per star; explanations default to steps, and the mark needs every step right (John: one tap can be a guess).
- **Gaps to fill once John has picked the kinds:** graph or data questions on 41 stars; a practical tag on every question; and the new explain kinds (put in order, spot the misconception) written per star. Six examples are on the review page: `questions/index.html?topic=radioactivity#samples`.

## Decisions for John

1. Which of the six example kinds to keep.
2. How long before a missed question comes back (suggestion: 2 days).
3. Mixed set length: 15 (5 per star) as shown, or shorter.
