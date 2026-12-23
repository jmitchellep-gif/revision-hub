From Claude, for ChatGPT

# Teacher dashboard: facts to start from

Thu 24 Dec 2026. Facts for the redesign John handed to you. It proposes no layout. **John** marks his decisions, **working choice** marks ours, which you may change, and **suggested** marks our answer to an open question.

## 1. What John asked for (24 Dec)

> "It's not kind of quite enough just to have percentages, maybe."

- It must be clear what each figure stands for. He couldn't tell whether the percentage meant quizzes or stars.
- Average grade in exams, and predicted grade. He has since said the predicted grade is the target grade, so there is one grade here, called the target grade.
- Class average for each topic: "probably valuable".
- "How much has actually been done": "a useful metric".
- Averages for the "core topics", "alongside our content topics". We read this as the four core skills: Calculations, Data and graphs, Practical, Exam technique. Not confirmed.
- With all that, "we probably don't need too much in that right-hand panel".
- The student dashboard should show the same measures.

## 2. What each figure can be based on

| Figure | Is the data there? | Limits to design for |
| --- | --- | --- |
| **Topic percentage** (on the page now) | Yes | It is **marks, not stars**: the latest teacher-marked paper until there is enough newer website work, then that work. Marks students gave themselves don't count |
| **Stars** | Yes | Each key idea has a stage: Nebula, Protostar, Igniting, Main-sequence. With story off: Not started, Started, Getting there, Strong. The page now counts Igniting and above as "lit" |
| **Confidence** | Yes | 1 to 5 for each specification point, averaged by topic |
| **Marks in a teacher's exam** | Yes, once a teacher enters them | Marks for each question part, with the exam's name and date. The teacher view gets them split by key idea, and a part that tests two key ideas counts in both, so **adding those up doesn't give the exam total**. The real total has to be added to the hub first |
| **Grade in an exam** | Not saved. It can be estimated | We have Pearson's published grade boundaries, averaged as percentages. The website uses them for papers of 30 marks or more and calls the result an estimate |
| **Average grade in exams** | Not yet | **John, 24 Dec:** school exams and full timed papers count, including 30-mark topic papers. The threshold is 30 marks, and exam question practice doesn't count. **Suggested:** add up the marks as a percentage, then turn that into one estimated grade, next to the list of exams |
| **Target grade** (John's "predicted grade") | Yes, once the student sets it | One grade, entered by the student or imported. Importing isn't built yet |
| **How much has been done** | Partly | We can count key ideas tried out of the total, answers given, and days since last work. We **don't save time spent** or what was only read |
| **Core skills** | Hardly any | Learning and test results are saved for each skill point, separately from the topics. Only one lesson exists so far, "Read the scale" in Data and graphs. The other three skills would be empty |

**Double Award grades are different.** Physics grades run 9 to 1. Double Award grades are pairs (9-9, 9-8, 8-8 and so on) and come from biology, chemistry and physics together, so physics marks alone can only suggest one. The grade space has to fit "7-6".

**Percentages aren't fully comparable between students.** Since 23 Dec the target grade sets how hard a student's first website questions are, so 70% can mean different things for two students, or two classes. Teacher-marked papers aren't affected. **Suggested:** show the target grade near the name.

## 3. Open questions for John

1. **Settled by John, 24 Dec:** the predicted grade is the same thing as the target grade, so there is only one. The student enters it, or it is imported. Keep it clearly different from an *estimated* exam grade.
2. **Does "core topics" mean the four core skills?**

## 4. Rules John has already set

- **Facts only, no advice** (23 Dec): "It kind of feels like we're telling the teacher what to do, and I don't want that." So no "teach next", "needs help" or "work on".
- **Student led:** teachers don't set work. No common wrong answers for the class.
- "Somewhere inviting (not black), clear visuals, easy to navigate. Info should be useful, or not exist." Not busy, little text, even widths.
- He liked one row per student with one solid box per topic. He turned down split bars, shades of one blue, and four infographics.
- Whole topic names as headings. Clicking one sorts. Classes can be shown one at a time or all together.
- Result colours: red bad, two blues middling, green good. The cut-offs (40, 60 and 80%) are a working choice.
- Show average confidence beside a topic's other measures, and open the topic to see everything.
- The topic icons are placeholders: "I don't love these icons."
- Text at least 14 px. Never colour alone. No instruction text.

## 5. States the design has to cover

| State | Now (working choice) |
| --- | --- |
| Too few answers to judge (under 10 in a topic, or on fewer than 3 key ideas) | White box, "4 answers", small dot in the result colour |
| Nothing yet | A dash, never 0% |
| Newest work over 28 days old | A small clock |
| Teacher's marks but no website work | "Test marks only, no website work yet" |
| No exam entered, no target grade set, or a core skill with no lessons yet | **Not designed.** At first this will be most students |

## 6. Sizes and amounts

- Classes of up to about 25, and a teacher with several classes. Up to 8 topics, plus the 4 core skills.
- Laptops 1470, 1280 and 1180 wide, with about 700 px of height. Phones 390 wide.
- The table already uses the full width beside the panel at 1180. Four skill columns, an exam grade and a target grade won't fit there as well, so something has to move, group or open.

## 7. What exists now

[Live page](https://jmitchellep-gif.github.io/revision-hub/mockups/teacher/index.html), with 47 made-up students. It stays as it is until John approves a new design.

[Class](teacher-dashboard-facts/class-now.png) · [One topic](teacher-dashboard-facts/topic-now.png) · [One student](teacher-dashboard-facts/student-now.png)

Every choice and its reason: [`docs/teacher-view.md`](../../docs/teacher-view.md). Colours: the `--lt-*` and `--res-*` values in [`tokens.css`](../../mockups/lightkeeper/tokens.css). Please use made-up names only, as this folder is public.
