# Teacher view: what is on it, and why

For us, not for the page. Anything that doesn't help a teacher decide something is left out. The page states what the results show and leaves the decision to the teacher: no advice, no next steps (John, 23 Dec: "It kind of feels like we're telling the teacher what to do, and I don't want that"). Choices here are Claude's unless marked John.

**Where it is:** [the teacher version](https://jmitchellep-gif.github.io/revision-hub/hub/demo.html), from the front page: the real hub code with two made-up classes, so students' own websites, Feedback and saving work too. The same pages with bigger made-up classes, for design work: `mockups/teacher/class.html`. `mockups/teacher/index.html` was the first version (23 Dec) and now only sends people on; the old page is in the Git history.

## Getting around
Class, then student, then a topic or skill opened over the page. The class links are always at the top left. The arrow beside a student's name, or the browser's Back, returns to the class as it was left: same sort, same place. Clicking a column heading sorts by it. **Open their website**, on a student's page, shows the website as that student sees it. **Feedback** lists what students sent from the website's Feedback box, one block for each question or page. **Front page** is only on this public copy, not in the school's hub. Topics not ticked in **Topics taught** aren't shown.

## What is on the pages
John approved the class page on 26 Dec: "the teacher view looks right for the moment. I think we can roll that out." He looked at the student page the same day: "pretty tidy, looks pretty good". Both are `mockups/teacher/class.html` (`#11B`, `#all`, `#11B/11b-dina`), started from [ChatGPT's draft](../design-collaboration/briefs/teacher-dashboard-chatgpt-draft.html).
- Kept from ChatGPT: topics and core skills in one row for each student, target and average exam grade beside the name, class averages directly above their columns, no overall ranking.
- Changed (ours): "how much has been done" is key ideas tried, not how many students have worked; text is 14 px or more; no advice, notes or footnotes on the page.
- "Tried" counts key ideas with any result, a teacher's exam included, as on the student's own dashboard, so a teacher and a student see the same number (ours, 26 Dec; it was website work only).
- Too few results (John, 26 Dec, on the student page: "we might as well show that data, even if it's like provisional"): the percentage shows in its usual place, with its own colour faded and striped and no edge, and the key says "Provisional". Stripes muted on 27 Dec (John: "just too busy with the stripes like that. We can mute the colors a little, still maintain the stripes"), so the solid boxes stand out. Both pages and the pop-up. The class average does the same when under half the class has a firm score, and then averages every score in the column.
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

## What a box's colour means
Red under 40%, dark blue from 40%, light blue from 60%, green from 80%. It uses the latest teacher mark until there is enough newer work on that topic to judge it, then the newer work. Work the student marked themselves doesn't count towards the colour. Work not done is a dash, never a coloured 0%. The cut-offs are guesses to test with real results.

## Too few answers: a provisional result
John, 22 Dec: "we build in a threshold", or "at least show it differently (eg. smaller/fainter?)". John, 26 Dec: show the percentage anyway, marked as provisional. The numbers are ours, the same in the student view, and live only in `RULES.judge` in `mockups/lightkeeper/star-rules.js`. The box is striped until there are enough:
- a key idea: 5 marks
- a topic: 10 marks across at least 3 key ideas
- one teacher-marked paper: 10 marks on a topic, however many key ideas they cover.

Work the student marked themselves doesn't count. No checked work at all is a dash.

## Older results
A topic score is marked with a small clock when the newest work behind it is more than 28 days old (ours; 28 days was ChatGPT's suggestion). It keeps its colour. Opened, the topic gives the date. Only whole topics are marked, so the grids stay calm. The number is `OLD` in `mockups/teacher/rules.js` and `teacher-data.js`.

## Left out
- John, 22 and 23 Dec: advice of any kind ("Teach next"), setting work ("too much teacher led", the website is student led; changed by John on 31 Dec, being built switched off, `docs/set-work.md`), common wrong answers, and each answer a student gave.
- Ours: one overall average across topics, total stars, league tables, time logged in, rewards.
- In the first version, and not on the pages John approved: a topic's key ideas for the whole class, the "Confident, but scoring" note, lowered targets, and the note on students who mark themselves high.

## Not built, and John's to decide
- A topic opened for the whole class: every student against its key ideas.
- A target grade as a pair (7-6) for Double Award. The profile stores one number.

## John's notes on the 23 Dec version: ChatGPT redesigns the page
John handed the redesign to ChatGPT ("I suggest we actually hand this one over to chat along with the notes"). His notes cover the teacher and student dashboards:
- Percentages alone aren't enough.
- It isn't clear what the percentage stands for: "the quizzes" or "the number of stars. I don't know which one this is actually representing". A new design must make that plain. Today it is marks: the latest teacher-marked paper until there is enough newer website work (Star checks, simulation quizzes and automarked exam questions), then that work. It is not stars.
- Show the average grade in exams beside the target grade, on the teacher version too.
- With those added, "we probably don't need too much in that right-hand panel". Keep the class average for each topic, which "is probably valuable", and "how much has actually been done", which is "a useful metric".
- Averages for the "core topics" are missing and matter, "alongside our content topics". *Our reading:* the four core skills (Calculations, Data and graphs, Practical, Exam technique).

Settled (John, 24 Dec): predicted grade and target grade are the same thing, so there is only one. The student enters it, or it is imported. We keep the name "target grade" (our choice).

For the design to allow for (ours, from the scoring change of 23 Dec): the target grade now sets how hard a student's first questions are, so the same website percentage can mean different things for two students. Suggested, as facts only: the target grade beside the name, and stretch questions right, such as "4 of 6" (`CosmosStars.stretch` counts them).

## Tasks for the reviewer, with no guidance
On `mockups/teacher/class.html`, which has these students.
1. Who scores lowest in Waves? 2. Which topic is 11B weakest in? 3. Has anyone stopped working? 4. A parent asks how Dina is doing in Electricity. 5. Has Beth improved since the mock? 6. Get back to the class. 7. Switch to 10A.

**Where a mark came from (26 Dec, from the outside review).** The three bars on a student's page show website work only. When the percentage comes from a teacher's exam, the row names that exam: in place of the bars with its marks if all three are empty, or under them if they aren't.

**Where and why marks are lost (John, 26 Dec: "I think it's a good idea for the teacher to be able to see where students are losing marks... we need to be really, really sensible and considerate about how we're going to use that data").** The rest is ours.
- One student: a topic or skill's pop-up shows, for each key idea, the marks lost on the website's exam questions and how many were put down to Knowledge, Application or Exam technique.
- A class: the Class average boxes open the same table for the whole class, with no names. It counts students, not marks, so that one who does far more questions doesn't outweigh the rest.
- Counts, never a verdict. Above the table: how much of what was lost has a reason, and how much of that the students chose themselves (the website works out the rest).
- The last try at each question counts, so a later right answer takes the lost marks away. School exams have no reasons, so they aren't in the table.
- No individual answers, and no advice.

**Clean-up after John's first look inside Google (26 Dec).** A plain light background, no galaxy picture (John: "the teacher version, we don't need the background"). The names' column widens to fit the longest name, up to a limit, then uses two lines. A class's "tried" counts only its own course's key ideas; All classes shows a percentage instead, because the two courses differ. Google drops empty values on the way to the page, so the page treats a missing value and an empty one alike, and hub/test/fake-google.js does the same. The page opens from a kept copy of the classes if Google sends one, then swaps in newer work without moving anything. Test thin classes as well as full ones: hub/test/teacher.test.js does.

## Usage tab (John, 31 Dec; built, on the try-it teacher view with made-up use)
A second tab on a student's page: totals so far, activities and active time week by week, days used, and what the work was by type and topic. For teachers only, not students, for now. What it shows and what each word means: `design-collaboration/briefs/2026-12-31-usage-tab-claude.md`. ChatGPT designed it (`design-collaboration/briefs/2026-12-31-usage-tab-chatgpt/`), John liked it ("now really good as well"), and what the build changed is in `design-collaboration/reviews/2026-12-31-usage-tab-review-claude.md`. The adding up is `usage()` in `teacher-data.js`; the made-up use is `usage-demo.js`. **On the real hub the tab stays hidden until `forTeacher_` sends `days`**, planned for after Mon 4 Jan. Then the stand-in in `hub/demo.html` can go. It reads the activity and daily records the hub is adding, plus the results already saved.

**Its data, agreed with the hub thread (31 Dec).** Once the screen is approved, `api_studentPage` passes three more fields for one student, from a ready copy that can be up to an hour old: `acts` `[{t, act, how, topic, star, item, got, of}]`, `days` `[{d, min, paper, marks, visits}]` (Malaysian dates) and `recorded` (the time recording began), plus `learned` `[{star, t}]`, which the hub already has. For a class, `days` for the last two weeks is enough: a day of 10 active minutes then counts as work, so nobody is listed under "No work for 2 weeks" who only read notes. `act` keeps the words in the Sheet, and `topic` is 1 to 8, 9 for core skills, 0 for none. When adding up:
- Finished quizzes, exam questions, papers and lessons come only from the results already saved. `started` rows are never counted.
- "Blurt in a lesson" is part of a lesson that has its own row, so it isn't counted again.
- Flashcards opened and finished in one visit count once.
- A simulation used and its quiz finished on the same day count once.
- "Video" is only a click, so it isn't counted.
