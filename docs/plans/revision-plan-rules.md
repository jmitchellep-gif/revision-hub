# Rules for revision plans (agreed, 26 Dec 2026)

**Status:** John agreed rules 1 to 12 on a card, 26 Dec 2026, with big ideas first, and rule 13 on a second card the same day. Rules 1 to 12 are built in `mockups/student/plan-rules.js` (figures at the top, `R`), except the question order in rule 5, which the exam pages own. Rules 13 and 14 are live since 26 Dec (70ef111) and the easiest exam questions come first within an idea (24bb78d). The figures in them are ours and easy to change. The version John read, with the trial's results and limits: https://claude.ai/artifact/XPi33KbBZyxaAdFzJy6fjS. The student website thread owns the planner and builds this.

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
13. Easier marks first when time is short or the target is lower (John, second card):
    - Under an hour and a half a week, start with the biggest quarter of ideas in every topic, then the next quarter, instead of halves (changes rule 3).
    - Target grade 5 or below: within an idea, exam questions most students got right come first (`er.band`, or the type of question where there is no band). Harder ones wait. Rule 5 still applies: flagged or badly answered ones come back first.

**14. Three groups for targets of 5 or below** (John, 26 Dec). It replaces rules 1 and 3, and the quarters in rule 13, for these students, whatever their weekly time. Know very well comes first and each idea comes back until 8 out of 10, no more than three part-learned at once, with reviews going to this group first. Worth a go gets one pass, moving on at 5. In sessions of 30 minutes or more, once every first-group idea has been passed, any last scored under 8 comes back before a second-group idea, with its lesson if there is no corrections page; in the last four weeks a session starts with up to two of them, then mixed exam questions (a24be62). Leave until last waits until the rest is done, but is always open and counts in a school test. Lists and reasons: [`lower-target-ideas.md`](lower-target-ideas.md).

**The aim (John, 26 Dec):** "how can we get the best grade possible with that amount of time", not everything to mastery. Big ideas first matters most for students looking at lower grades.

**Why rule 13:** a weaker made-up student with an hour a week covers 33% of the marks and opens about 4 of 8 topics by 25 May; with quarters, 41% and nearly all 8. At two hours a week quarters do worse (48% against 57%), so it is only for little time. Ranking ideas by their easier marks was tried and gains too little. The second part, on exam questions, is not in the trial. To try quarters: `R: {tiers: 4}` in `run.js`.

**In the trial:** rules 1 to 4, 6, 7 and 9, and 5 without flagged questions. Rule 8 was tried separately (`test()` in `rules.js`). Rules 10 to 12 are not in it.

**Run it:** `tools/student/plan-trial/compare.js`. `run.js` follows the live planner or the trial rules day by day with a made-up student (`student.js`). Its quiz scores and forgetting are assumptions.

**Faults it found in today's planner:** exam questions on an idea can be planned beyond the number of released marks it has; an idea at 5 to 8 out of 10 holds up new ideas until a quick check is 5 out of 5; one-week test plans can have no exam questions.
