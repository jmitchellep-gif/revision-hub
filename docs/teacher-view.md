# Teacher view: what is on it, and why

22 Dec 2026. For us, not for the page. Anything that doesn't help a teacher decide something is left out. The page states what the results show and leaves the decision to the teacher: no advice, no next steps (John, 23 Dec: "It kind of feels like we're telling the teacher what to do, and I don't want that"). Choices here are Claude's unless marked John.

## Getting around
Class, then student, then topic. The trail at the top left (11B > Dina > Waves) is the one way back. The class picker is always in the same place. Clicking a topic heading on the class page sorts the class by that topic, lowest first, and shows a button that opens the topic for the whole class (11B > Waves).

Going back, with the trail or the browser, returns to the page as it was left: same class or All classes, same sort, same scroll position.  It survives a page refresh, until the tab is closed.

## Class page
| On the page | The decision it helps with |
|---|---|
| Class picker, and All classes grouped by class (John) | Which class am I planning for? |
| **Class overview, on the right** (John, 23 Dec). Last 7 days: how many worked, beside the week before | Is the class keeping up? |
| Class averages: each topic's average score beside its average confidence. Opens the topic | Which topics is the class weak in, or wrongly sure of? |
| No work for 2 weeks: names, with when they last worked. Left out if there are none | Who has stopped? |
| One row per student, one solid box per taught topic (John liked this) | Who goes in which group? |
| Sort by name, lowest first, or by a topic | Who is weakest at this? |

Topics the teacher hasn't ticked as taught aren't shown, so there are no empty columns.

## Topic page, for the class
| On the page | The decision it helps with |
|---|---|
| Students against the key ideas in that topic, lowest key idea first | Who is finding this bit hard? |

## Student page
| On the page | The decision it helps with |
|---|---|
| One line: the two lowest key ideas, with their scores | What do I tell them, or their parents? |
| Each taught topic: last teacher mark with its date, exam questions, stars lit, average confidence (John) | Which topic do we talk about? |
| A topic opened: every key idea by name, weakest first, with the same measures (John) | Which key idea do we go over together? |
| A test's marks, such as "18 of 50 marks", beside its percentage and date | How much is this score worth? |
| When they last worked | Is the problem effort or understanding? |

## How the class overview is worked out
- Worked: at least one answer on the website in the last 7 days. Teacher-marked papers don't count. It covers every topic, whatever is ticked as taught. Stars lit and answers given were tried and left out: a test lights a whole class's stars at once, and neither number means much alone.
- An average score uses only students with enough answers in that topic. If that is under half the class, the box says how many scores there are instead ("7 scores").
- Average confidence is the average of each student's own average for the topic.
- Nothing here repeats the table: the table shows one student at a time, and has no confidence, activity or class average.

## What a box's colour means
Red under 40%, dark blue from 40%, light blue from 60%, green from 80%. It uses the latest teacher mark until there is enough newer work on that topic to judge it, then the newer work. Work the student marked themselves doesn't count towards the colour. Work not done is a dash, never a coloured 0%. The cut-offs are guesses to test with real results.

## Too few answers: an early result
John, 22 Dec: "we build in a threshold", showing "not enough answers yet" instead of an early judgement, "or at least show it differently (eg. smaller/fainter?)". The numbers are ours, the same in the student view, and live only in `RULES.judge` in `mockups/lightkeeper/star-rules.js`.
- A key idea (star): 5 answers.
- A topic: 10 answers across at least 3 stars.
- Teacher-marked work: one piece with 10 or more marks on a topic colours that topic by itself, however many stars it covers. With fewer, its marks and date still show, but the box still looks early.

An answer means a question, or a mark on a longer question. Work the student marked themselves doesn't count. Below the threshold the box keeps its size but is plain white, with small grey words ("4 answers") and a small dot in its usual colour. Coloured outlines were tried, and reviewers read them as alarms. If there are 10 or more answers but on fewer than 3 key ideas, it says "2 ideas" instead, so the box always names what is short. Not "4 of 10", which reads as a score. It fills in solid once there are enough. No answers at all is a dash. The class averages, the lowest scores and the "Confident, but" note use only stars and topics that have passed it.

## Older results
A topic score is marked with a small clock when the newest work behind it is more than 28 days old (ours; 28 days was ChatGPT's suggestion). It keeps its colour. Opened, the topic gives the date. Only whole topics are marked, so the grids stay calm. The number is `OLD` in `mockups/teacher/rules.js`.

## Left out
John took out "Teach next" on 23 Dec, because it told the teacher what to do. "Check in with" and "Work on first" went with it for the same reason (ours).

John said no on 22 Dec to teachers setting work ("too much teacher led", the website is student led), to showing common wrong answers, and to saving each answer a student gives.

One overall average across topics, total stars, share automarked, core skills and lab scores (too little yet), league tables, time logged in, rewards.

## John's notes on the 23 Dec version: ChatGPT redesigns the page
John handed the redesign to ChatGPT ("I suggest we actually hand this one over to chat along with the notes"). **The built page stays as it is until John approves a new design.** His notes cover the teacher and student dashboards:
- Percentages alone aren't enough.
- It isn't clear what the percentage stands for: "the quizzes" or "the number of stars. I don't know which one this is actually representing". A new design must make that plain. Today it is marks: the latest teacher-marked paper until there is enough newer website work (Star checks, simulation quizzes and automarked exam questions), then that work. It is not stars.
- Show the average grade in exams beside the target grade, on the teacher version too.
- With those added, "we probably don't need too much in that right-hand panel". Keep the class average for each topic, which "is probably valuable", and "how much has actually been done", which is "a useful metric".
- Averages for the "core topics" are missing and matter, "alongside our content topics". *Our reading:* the four core skills (Calculations, Data and graphs, Practical, Exam technique).

Settled (John, 24 Dec): predicted grade and target grade are the same thing, so there is only one. The student enters it, or it is imported. We keep the name "target grade" (our choice).

For the design to allow for (ours, from the scoring change of 23 Dec): the target grade now sets how hard a student's first questions are, so the same website percentage can mean different things for two students. Suggested, as facts only: the target grade beside the name, and stretch questions right, such as "4 of 6" (`CosmosStars.stretch` counts them).

## The new teacher view: class page and student page
John approved the class page on 26 Dec: "the teacher view looks right for the moment. I think we can roll that out." He looked at the student page the same day: "pretty tidy, looks pretty good". Both are `mockups/teacher/class.html` (`#11B`, `#all`, `#11B/11b-dina`), started from [ChatGPT's draft](../design-collaboration/briefs/teacher-dashboard-chatgpt-draft.html). The page described above stays as it is until this one replaces it in the hub.
- Kept from ChatGPT: topics and core skills in one row for each student, target and average exam grade beside the name, class averages directly above their columns, no overall ranking.
- Changed (ours): "how much has been done" is key ideas tried, not how many students have worked; text is 14 px or more; no advice, notes or footnotes on the page.
- "Tried" counts website work only, because one test would mark a whole topic as tried.
- Too few results (John, 26 Dec, on the student page: "we might as well show that data, even if it's like provisional"): the percentage shows in its usual place, with its own colour faded and striped and no edge, and the key says "Provisional". Both pages and the pop-up. The class average does the same when under half the class has a firm score, and then averages every score in the column. This replaces the white box described below.
- Percentages key: off the student page (John, 26 Dec), because each box says its number. Off the class page too, for the same reason (ours, 26 Dec).
- Student page: the marks box from the class page, with the three bars of the student's own dashboard (confidence, quizzes, exam questions). A bar needs 10 exam marks; below that the bar is provisional, with "3 of 5 marks" beside it. Exams with their grades, and the latest website work. A topic or skill opens to its key ideas.
- Core skills: the 15 core skill stars, scored from their quizzes and from website exam questions (`part-skills.js` says which skill points each part tests). A question on several key ideas counts for each of them, and its marks count once. Same thresholds as topics, except a skill with two key ideas needs only two (ours).
- An exam or website paper counts towards the average grade from 30 marks.
- 10A is shown as Double Award, to try grades such as 7-6. Its target is still one number, because that is what the profile stores.

### Joining it to the hub
| File | What it does |
|---|---|
| `rules.js`, `teacher-data.js` | Work out every number, with no page needed, so they can run on the Google side. Test: `node tools/teacher/test-data.js` |
| `class.js`, `class.css` | Draw the page, and nothing else |
| `class-demo.js` | Made-up students, and `TeacherSource`. The hub replaces this file |

`TeacherSource` has three functions: `classes(fn)`, `student(id, fn)` and `taught(class, list, fn)`. The students handed to `TeacherData` need:
- `results`: website rows and teacher-exam rows in one list. Teacher-exam rows need `parts` (`[[question, marks, out of]]`), so a question on two key ideas counts once.
- `exams`: the real totals, never a sum over key ideas, plus the website papers that count towards a grade.
- `lessons`: when each lesson was finished, so a student who only did lessons isn't listed as having done no work.
- A name for each website paper row (`name`), for "Latest website work".
- Topics taught, saved for each class.

## Needs building before it is real
- Saving the topics taught for each class.
- A star that is already lit stays lit after a bad teacher mark, so stars never set a box's colour.

## Tasks for the reviewer, with no guidance
1. Who scores lowest in Waves? 2. Which topic is 11B weakest in, and which are they surest of? 3. Has anyone stopped working? 4. A parent asks how Dina is doing in Electricity. 5. Has Beth improved since the mock? 6. Get back to the class. 7. Switch to 10A.

## The visual test, before John sees it
John, 22 Dec: our interfaces "always start with something so visually weak". So the page is built only from ChatGPT's finished design and its parts, never from a sketch of ours. A fresh reviewer then sees our page at real size beside that design two or three of the best real dashboards, and two or three well-designed game interfaces (John: "game aesthetics tend to be the best"), and says whether ours looks weaker and why. If it does, it is fixed first.
