# The long-answer page: plan

**Status, 29 Dec 2026.** John: the transformer question is "now excellent. That's the exact style we should be using for this"; roll it out to the other 31. The list is live, opened by the "Long answers" button on "Explanations and extended answers" (K12), and a topic is added as it passes its check. The list shows each student's own course.

**The first plan.** Agreed with the other threads: the saved row (docs/hub.md, "Long-answer practice"), the K12 button, and the shared parts. Changed while building: the key to the mark scheme is its own short step the first time only, "Stop for now" is on every step, and "Where we agree" starts closed. John's flow (28 Dec) is settled. The rest is our proposal.

**Changed after John tried it (29 Dec).** This replaces steps 3 to 10 in the table below where they differ:

1. "Write your first draft", then "Save first draft".
2. This question's whole mark scheme at once, laid out like Pearson's own (John, 29 Dec). A point has a note only if the note tells students something the scheme doesn't: two answers compared, one sentence that scores several points, or what the examiners' report says (WALK> in the source file). A yellow round button marks those points; a click opens the note, a yellow slip in our own print, and closes the one before. The first starts open. They can go on to marking at any time. The same scheme, with a tick box beside each point, is there when they mark the answers and their own.
3. Two answers to mark, then a choice: "Improve my draft" or "Mark another answer". The number is `FIRST` in `long-answer.js`; the order is `order=` on the SITE> line (B, D, then A, C here).
4. The perfect answer, "Improve your draft", "Save final answer", then the final mark.
5. "Leave" on every step until the final mark: it says it won't count as completed, and coming back offers "Carry on" or "Start again". Only the final mark saves a row.
6. "Clear all", with "Undo", on both writing boxes.

## Where it is

- Address: `mockups/lightkeeper/skills/long-answer.html`, inside the one menu like the other skills pages. No hash is the list. `#2P-2311-Q4b` is one question.
- It opens from "Explanations and extended answers" (K12), as a "Long answers" button in its Learn section. Nothing else links to it.
- Double Award students see 21 questions, and separate Physics students see all 32. The skills pages have no route filter, so this page needs its own, read from the profile.

## The list

Grouped by topic. Each line has the idea, the marks, the student's own confidence and latest quiz for that idea, and their last result here. Three ideas have two questions each (the motor effect, transformers, life cycle of stars), so they show as "Transformers 1" and "Transformers 2". The question itself never shows.

## One question, step by step

| Step | On screen | Main button |
|---|---|---|
| 1. Start | the idea, marks, confidence, latest quiz | Have a go (Revise first beside it) |
| 2. Revise first (optional) | the site's own notes for that idea, then a blurt with the notes closed | Have a go |
| 3. Have a go | the question with its picture, and a box to write in, or "I answered on paper" | Done |
| 4. How to read a mark scheme | first time only | Mark the answers |
| 5. Mark the answers | one answer at a time beside the mark scheme; tap a point to give it; the total adds up and stops at each limit | Done |
| 6. How our marking compares | the same answer with the scoring words highlighted and numbered, near misses with a dashed line; points where we differ come first | Next answer |
| 7. The perfect answer | the perfect answer, with point numbers | Improve my answer |
| 8. Improve my answer | their own answer to edit, with the perfect answer closed | Mark it |
| 9. Mark it | their answer beside the scheme, and the perfect answer one tap away | Done |
| 10. Result | their mark, first and final versions side by side | Next question |

- Steps 5 and 6 repeat for each of the 3 or 4 answers.
- The student's place is saved after every step, because a whole question is too long for some sittings.
- Notes and the mark scheme stay shut while they write.
- Laptops: answer on the left, scheme on the right, each scrolling if it has to. Phones: the same two as tabs, with the total and Done always in view.
- Highlights always carry a point number, so nothing depends on colour.

## What we reuse

The exam pages' question pictures, tick list, "How to read this" key, "What the examiners said" and "Words that keep earning marks"; the topic notes; the saved answers (`lk-answers`). No new visual style, so no new design is needed before the first version.

## The data

`tools/topic/make-long-answers.py` already checks every total. It would also write one data file for the page, so the page and the .md files can't differ. The transformer question moves into the same source, and its answers stay word for word as John approved them.

## What is saved

- One row in `lk-skills-results`: `{star: "K12", kind: "Long answer", part, got, of, auto: false, t, date, who}`, from the final mark only.
- **It shows beside the star but doesn't change its stage.** It is self-marked, after seeing the perfect answer, so it would be too easy a way to a strong star. The Star check still decides that.
- It doesn't count towards the topic, a grade or the exam question totals (John, 28 Dec: it is the extended answer that we're evaluating).
- How closely the student's marking matched ours shows on the page and isn't saved as a score.
- The blurt isn't counted as revision.

## Who has to agree

- **Build a better working hub:** accept the new kind "Long answer", keep it out of the star rule, and show it under Core skills in the teacher view.
- **Build the core skills builder:** the button on K12, and the join.
- **Build exam practice and guided marking:** sharing the tick list, key and pictures without copying them.

## Build order

1. The transformer question from start to finish, because John has approved its content. Nothing in the menu links to it yet.
2. Our own checks: the gate, `docs/standards/corrections.md`, 1470, 1280, 1180 and phone sizes, and a fresh reviewer working through it as a student.
3. John tries that one question.
4. The other 31, the list, the K12 button and the hub row.
