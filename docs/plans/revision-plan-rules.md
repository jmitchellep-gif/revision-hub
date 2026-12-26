# Rules for revision plans (agreed, 26 Dec 2026)

**Status:** John agreed all 12 rules on a card, 26 Dec 2026, with big ideas first. Not built yet. The figures in them are ours and easy to change. The version John read, with the trial's results and limits: https://claude.ai/artifact/XPi33KbBZyxaAdFzJy6fjS. The student website thread owns the planner and builds this.

**Covered** (one key idea) = at least 5 out of 10 on its check, and at least 5 marks of exam questions tried. **Share of the marks** = the covered ideas' share of `exam-marks.js`. **Still remembered** = covered, strong and not due. **On pace** = the forecast at the student's hours a week.

1. Move on at 5 out of 10. Exam questions come in a later session, Strong comes through reviews.
2. Two low scores in a row: leave the idea for a week.
3. Big ideas first: the half of each topic's ideas with most exam marks, across all topics, then the rest. A chosen topic wins. (John chose this over one topic at a time.)
4. About a quarter of the time on reviews.
5. No exam question again until the others on that idea are used. Flagged or badly answered ones come back first.
6. Last four weeks: mostly mixed exam questions, a timed paper in a week with a long enough session, and big ideas not yet covered.
7. A core skill about every three hours, whatever the session length (today: only from 50 minutes).
8. Before a school test, at least a quarter of the time is exam questions. Ideas already passed go straight to questions.
9. New ideas only from topics taught in school (`mine.school`). If it's empty, ask.
10. Exams over a year away: cover what has been taught, then use spare time to make ideas strong. Rule 6 waits for the exam year.
11. No exam year given: no forecast and no final four weeks.
12. Worked out again after every session. It says what won't fit and what more time would do. No blame for missed days.

**In the trial:** rules 1 to 4, 6, 7 and 9, and 5 without flagged questions. Rule 8 was tried separately (`test()` in `rules.js`). Rules 10 to 12 are not in it.

**Run it:** `tools/student/plan-trial/compare.js`. `run.js` follows the live planner or the trial rules day by day with a made-up student (`student.js`). Its quiz scores and forgetting are assumptions.

**Faults it found in today's planner:** exam questions on an idea can be planned beyond the number of released marks it has; an idea at 5 to 8 out of 10 holds up new ideas until a quick check is 5 out of 5; one-week test plans can have no exam questions.
