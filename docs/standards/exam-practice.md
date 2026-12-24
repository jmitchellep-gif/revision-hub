# Strand 4: Exam practice and guided marking

**Purpose.** Real released exam questions by star. The student answers, commits, then marks against the scheme in a way that teaches them how marks are won.

**Files.** `data/exam/**`, `tools/topic/gen_exam.py`, `tools/topic/check-exam.js`, `topic/*-exam.js`, and the shared topic page code: `topic/topic-page.js`, `topic/topic.css`, `topic/topic-views.js`, `topic/<topic>.html`.

**Read as well.** Project notes: exam-question-hub, radioactivity-topic, revision-activities.

## Done standard

**Parts**
- [ ] Every released part that can be used is on the right star and the right route; Paper 2P never shows on 4SD0
- [ ] No embargoed paper in any file (the generator stops if it finds one)
- [ ] No part that needs a figure appears without it; diagrams are not redrawn
- [ ] A part that uses an earlier answer shows that answer

**Marking**
- [ ] The scheme never shows before Commit
- [ ] Marks match the scheme for a right, half-right, misconception and blank answer
- [ ] One "Guided" switch on every marking screen, remembered per student. Off means tick boxes and Done
- [ ] Guided never blocks, never covers the answer, and can be ignored; Done is always one tap
- [ ] The Fix it rewrite is optional and never changes the score
- [ ] "How candidates did" uses the examiners' own words, never a ranking

**Calculations** (John, 21 Dec)
- [ ] Full marks only when the final answer is exactly a value the scheme gives or allows, in any notation
- [ ] Never for "Show that" questions
- [ ] Otherwise: show a clear scheme and let the student mark their own working
- [ ] Claiming full marks after a wrong answer asks "Give yourself full marks anyway?"

**Topic review**
- [ ] One of our own questions per spec point, plus about twice as many marks from exam parts; no hints
- [ ] Timer compulsory, at the real papers' ratio, about 1.1 minutes a mark (John, 24 Dec), 25% more for students who ticked "I get extra time"; unanswered parts score zero at time up
- [ ] The timer is optional everywhere else

**Topic pages**
- [ ] All eight use the shared code; a fix made once shows on all of them
- [ ] Parts not written yet open "Under construction"
- [ ] The page standard in `home-galaxy-rocket.md` is met, and pages work at 390 wide

## Self-check

```
python3 tools/topic/gen_exam.py                # report: parts per star, and the embargo check
node tools/topic/check-exam.js <topic>         # needs the server on 8765; run it for every topic you changed
```

After any change to the shared page code, run it for **all eight** topics, and look at the screenshots.

## Review

**Before John sees anything new**, it goes through the gate in `common.md`: layout check, `corrections.md`, then a fresh reviewer until its fault list is clear.

The reviewer answers 10 parts four ways each (right, half right, misconception, blank), with Guided on and off, and goes through the topic pages as in `review.md`.

## Needed from John

The figures file (`05_prototype_figures.zip`) · a check of the 20-keyword Electricity sample · the open exam decisions in `docs/decisions.md`.

## Links

Question bank (topic reviews, `mark.js`, Learn cards) · Home ("Proved in exams") · Core skills (long answers, command words) · Simulations (labs shown on star pages) · Engine (saving marks).

---

## Tasks

State on Tue 22 Dec. Goal: every released part usable in all eight topics.

Done: shared marking screen; every released part mapped to a star, including the 17 Physics-only stars; exam files and topic pages for all eight topics; the calculation rule; key words drafted for Electricity.

1. Count what's held back and why.
2. Show parts that use an earlier answer, with that answer.
3. List which part needs which figure, ready for the figures file.
4. Key words for the other topics, once John has checked the Electricity sample.
5. Later: result-to-star rules, whole-paper mode, and long answers shared with core skills.
