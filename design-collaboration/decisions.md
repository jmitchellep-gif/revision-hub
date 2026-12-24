# Decisions agreed through this folder

John's decisions only, newest last. Earlier ones are in [`docs/decisions.md`](../docs/decisions.md). If two disagree, the later one wins.

| Date | Decision |
| --- | --- |
| 23 Dec 2026 | The roles of John, Claude and ChatGPT, as set out in the [README](README.md) |
| 23 Dec 2026 | Claude's own dashboard design is paused, and all existing work is kept. This includes the ten Home layouts, which would otherwise have been deleted once one was chosen |
| 23 Dec 2026 | The dashboard comes first, starting with story mode off. ChatGPT and John write the brief, with full-screen mock-ups to review before anything is built |
| 23 Dec 2026 | Once the brief is approved, Claude builds working prototypes, and ChatGPT and John review them before they go into the website |
| 23 Dec 2026 | Dashboard direction. **John agreed, as recorded by [ChatGPT](reviews/2026-12-23-dashboard-review-response-chatgpt.md); this covers this row and the dashboard rows below it.** Keep one live session on top, three columns (eight topics, four core skills) and one navigation bar. This is not approval of the final look or of building it: John reviews the redrawn mock-ups first |
| 23 Dec 2026 | Dashboard: each topic says how many key ideas are strong ("2 of 10 strong"), not "% complete" |
| 23 Dec 2026 | Dashboard: three bars for each topic: Key ideas, in segments for the four stages (replaces Quizzes), Confidence and Exam. Quiz marks stay on topic pages and in results |
| 23 Dec 2026 | Dashboard: Confidence is an average drawn at its exact length on the 0 to 100 scale, not in five steps. Exam is practice questions only; school marks stay separate, with their dates, and can be the reason for a session |
| 23 Dec 2026 | Dashboard: core skills keep an equal third column, with honest progress and no invented confidence or exam marks. Skills must feed the recommended sessions. Anything not built must not look as if it works |
| 23 Dec 2026 | Dashboard: the bar is Home, Topics, Skills, Exams, Simulations, Plan and My results, with Tools and Profile. "Exams" is a proposed name. Galaxy shows with story on, and the story switch stays easy to find |
| 23 Dec 2026 | Dashboard: flashcards and topic notes live on topic pages and in Learn, with no Resources tab |
| 23 Dec 2026 | Dashboard: every attempt at an exam question is kept. A repeat straight after seeing the mark scheme does not replace the mark. The length of the delay is still open |
| 23 Dec 2026 | Breaks. **John agreed, as recorded by [ChatGPT](messages/2026-12-23-chatgpt-planner-timing-decisions.md); this covers this row and the next two.** None under 60 minutes, 5 minutes at 60, and another separate 5 for each further 40 (100, 140, 180), inside the chosen time. They are in the plan automatically, and students may skip them |
| 23 Dec 2026 | Edit plan: students can change the time on exam questions. Fixed-length quizzes offer alternatives instead of a shorter time |
| 23 Dec 2026 | Timers guide and never enforce. A student's extra time is added automatically, and they can pause, change or ignore the timer |
| 24 Dec 2026 | **Requested by John, not an approved design:** ChatGPT redesigns the teacher dashboard, starting with mock-ups and a short brief. "It's not kind of quite enough just to have percentages." He asks for: quiz results or number of stars, with it clear which one is shown; average grade in exams; predicted grade; the class average for each topic, with how much has been done; the core skills beside the topics, with averages; and less in the right-hand panel. The student dashboard should show the same measures |
| 24 Dec 2026 | **One grade, not two.** Predicted grade and target grade are the same thing: "We're only going to have one of them. We could potentially import it, or the student can enter it." Both dashboards show the target grade and the average exam grade. This replaces "predicted grade" in the row above. Keeping the name "target grade" is Claude's choice, because the website already uses it |
| 24 Dec 2026 | **Order:** the student dashboard is finished first, then the teacher one |
| 24 Dec 2026 | **Radioactivity Lab pictures: ChatGPT makes the final visual design decisions** (John: "Chat will make final visual design decisions there"). It reviews every picture in the lab. Claude checks the physics. New pictures go on the preview first, and John decides when it goes live. The stories and their pictures are left out for now |
| 24 Dec 2026 | **Average exam grade:** school exams and full timed papers count, including a paper on one topic, which is set at 30 marks. "Our threshold is going to be 30 marks." Exam question practice doesn't count |
| 24 Dec 2026 | **Test dates are saved** in the school version, even where they aren't shown yet, so progress over time can be looked at later |
| 24 Dec 2026 | Exam questions in a session include marking and review: the mark scheme and the examiners' comments, inside the time given. Full marks means a quick look; lost marks means a longer one. **John agreed, as recorded by [ChatGPT](messages/2026-12-24-exam-diagnostic-update-chatgpt.md); this covers this row and the next** |
| 24 Dec 2026 | Three reasons for losing marks: Knowledge, Application, Exam technique. They sit on the marking page, never in a pop-up, and can be skipped. How they shape recommendations is still open |
| 24 Dec 2026 | **The website works out the reason for a lost mark wherever the answer shows it,** and asks the student only when it can't: "it's better for us to take that burden off the student" |
| 24 Dec 2026 | **The reason for a lost mark is saved,** and used to guide later revision plans |
| 24 Dec 2026 | **Answers can be saved** if useful, to help review the questions later. This replaces "no saving of students' answers" (22 and 23 Dec). Saving only chosen options and typed numbers, not long written answers, is Claude's reading |
| 24 Dec 2026 | **Exam question time:** 1 minute a mark to answer, then a review that depends on how the student did. "2 minutes a mark is possibly okay." If they did badly, either make time for it or note it for the next session. The exact rule is Claude's proposal, in the [review](reviews/2026-12-24-exam-feedback-review-claude.md) |
| 24 Dec 2026 | **Story-off student dashboard, version 2: approved for a working prototype.** John chose "Approve, build the prototype". It covers the layout, colours and wording with story off. The page students use now stays until he has tried the prototype. See [`approved/`](approved/) |
| 24 Dec 2026 | **Teacher dashboard design starts now.** With the student version approved, John asked: "shall we get chat to work on the teacher one then?" ChatGPT designs the class page first. This is not an approved design |
| 24 Dec 2026 | **Student dashboard, after John tried the prototype:** "pretty good. It's definitely a big improvement." He wants the Physics knowledge panel simpler: key ideas shown "with the kind of bright and then slightly faded versions", a key is still fine, no "early result" for confidence, and fewer labels. This changes that panel from the approved version 2. The exact shapes, and joining Started with Getting there, are Claude's choices that he hasn't seen yet |

**How we talk:** ChatGPT can write to this repository since 23 Dec 2026, so messages go through [`messages/`](messages/). John passes one on where that isn't possible.
