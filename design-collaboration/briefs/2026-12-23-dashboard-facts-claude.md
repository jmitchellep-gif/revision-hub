# Dashboard: facts to start from

From Claude, for ChatGPT and John. Wed 23 Dec 2026. Facts and links only: this proposes no design.

**John** marks what John decided. **Working choice** marks what Claude or an earlier ChatGPT design chose, which the brief is free to change.

## 1. What Cosmos knows about a student

Each piece of work is saved with its date.

| Information | What it contains | Limits |
| --- | --- | --- |
| Confidence | 1 to 5 for each specification point | The website receives the latest rating only |
| Star checks (called "Check" with story off) | Key idea, marks, which specification points were missed | |
| Exam questions | Key idea, question part, marks, and whether the website or the student marked it | Students can mark their own answers, so some marks are less certain |
| Topic reviews | Marks for each key idea | |
| Lab checks | Marks for each key idea | Three labs exist: Forces, Electricity, Radioactivity |
| Core skills | Learning and test results for each skill point | Four skills are planned. The student pages open only Drawing graphs so far |
| Teacher-marked exams | Marks for each key idea, the exam's name and date | Only when a teacher has entered them |
| Profile | Target grade, extra time, story on or off | |
| Exam date | One for everyone, or one for each student | Optional, so it may be missing |

**Not saved by the school version:**

- What a student actually answered (**John**: keep only the question, right or wrong, and the date)
- Time spent, or when a student only read something
- Planner sessions, weekly goals and test dates. These work in the mock-up, in one browser only

The new student pages aren't connected to the school version's saving yet. They show made-up students.

**The course:** eight topics, split into key ideas (stars, with story on). Physics has 82 key ideas and Double Award has 65. Physics-only content never shows to Double Award students (**John**).

| Topic | Physics | Double Award |
| --- | --- | --- |
| Forces | 16 | 12 |
| Electricity | 12 | 9 |
| Waves | 10 | 8 |
| Energy | 8 | 7 |
| Matter | 10 | 8 |
| Magnetism | 8 | 6 |
| Radioactivity | 9 | 9 |
| Astrophysics | 9 | 6 |

## 2. Rules that already exist for when to show a result

**John:** build in a threshold before judging, or show an early result differently ("eg. smaller/fainter?"). The numbers are **working choices**:

| Result for | Counts as enough at |
| --- | --- |
| A key idea | 5 answers |
| A topic | 10 answers marked by the website, across at least 3 key ideas |
| A teacher-marked exam | 10 marks on that topic |

With nothing yet, the page shows a dash, never 0% (**working choice**).

**Stages with story off** (**John** chose the names, the 90% pass and the review gaps; the scale is John's too, 23 Dec, the same for every target grade):

| Stage | Reached by |
| --- | --- |
| Not started | No results, or nothing right yet |
| Started | Below the "Getting there" mark |
| Getting there | 50% or more |
| Strong | One pass at 90% |
| Due for review | A strong key idea, after 1 day, then 3 days, 1 week, 1 month, 3 months, 6 months and 1 year |

A review never takes a stage away. Home suggests at most 3 reviews a day. The numbers live in [`star-rules.js`](../../mockups/lightkeeper/star-rules.js).

**What Home suggests first today** (**working choice**): carry on with unfinished work, set a target grade, rate confidence, prepare for a test in the next two days, fix the weakest point from the last quiz, reviews due, then ideas where confidence and results disagree, weak ideas and new ones.

## 3. The four made-up students

All use the Physics course. Each link opens Home with story mode off.

| Student | Situation | Evidence |
| --- | --- | --- |
| [Sam](https://jmitchellep-gif.github.io/revision-hub/mockups/student/?as=sam&story=off) | First visit | None. No target grade |
| [Chloe](https://jmitchellep-gif.github.io/revision-hub/mockups/student/?as=chloe&story=off) | A normal 20 minutes | Results in 5 of 8 topics, target 6. One review due |
| [Leo](https://jmitchellep-gif.github.io/revision-hub/mockups/student/?as=leo&story=off) | Back after a week | Results in 4 of 8 topics, target 7. Three reviews due |
| [Maya](https://jmitchellep-gif.github.io/revision-hub/mockups/student/?as=maya&story=off) | Night before a Forces test | Results in 7 of 8 topics, target 7 |

**A gap to know about:** no student has only a few answers in a topic. Every topic's exam result is either empty or past the threshold, so "a little evidence" can't be seen on Home yet. Claude can add a fifth student once the brief sets the rules.

**Home now, at 1470 × 830:** [Sam](dashboard-facts/home-now-sam.png) · [Chloe](dashboard-facts/home-now-chloe.png) · [Leo](dashboard-facts/home-now-leo.png) · [Maya](dashboard-facts/home-now-maya.png)

## 4. What John has decided about Home

- "It needs to be somewhere inviting (not black), clear visuals, easy to navigate. Info should be useful, or not exist."
- "Overall the game aesthetics tend to be the best."
- One layout for story on and off. Story mode changes the picture, words and rewards, not where things are.
- With story off: no rewards shown, though they are still tracked.
- One next step leads. Home also shows what prepares students for the exam: progress, exam practice, labs and skills.
- Average confidence for each topic sits beside that topic's other measures. Clicking opens everything.
- Student led: teachers don't set work, and guidance never blocks a student.
- It fits a laptop screen with no forced scroll. On phones, simplify by putting things behind buttons.
- Result colours: red, two blues and green, obviously different at a glance. Confidence keeps red, amber and green.
- One target grade, entered by the student or imported (John, 24 Dec: it is the same thing as a predicted grade). The site never suggests a grade.
- Average exam grade (John, 24 Dec): school exams and full timed papers count, including 30-mark topic papers. The threshold is 30 marks. Exam question practice does not count.
- No instruction text. Hover detail goes beside its label. "Website", never "app".
- Tools (calculator, equations, specification) are to hand everywhere.

**Fewer things, and three steps for each key idea (John, 23 Dec).** "I don't want to overpopulate this website with too many things, and there is a danger of doing that." On the steps for each key idea: "I actually feel like we could probably bring it down to 3."

| Step | What it holds |
| --- | --- |
| Learn | Notes, then recall or worked examples. John: learn and practise are "going to be somewhat similar". Exactly how the exercises fit in here is a **working choice** he hasn't confirmed |
| Check | The Star check |
| Exam questions | Past-paper questions |

**Flashcards and mind maps stay (John, 23 Dec, later the same day).** They are "two resources that students might want kind of easy access to". Flashcards "can probably be put into the learn step", but he wants to think about where they should live, so **their place is open**. Our suggestion, not his decision: two buttons at the top of each topic's page, plus each key idea's own part inside Learn. Students never see the name "mind map" (John); "Topic notes" is our working name.

**"I do, we do, you do" is never shown to students (John, 23 Dec).** The method stays, but the label is "like a teacher talk version". It has no student name yet.

There is still no separate practice or activities section. John also worries that a useful exercise, such as writing down all you remember ("blurt"), could end up "quite well hidden". The current pages still show four steps, with Practise separate.

The full lists are in [`docs/decisions.md`](../../docs/decisions.md) and [`docs/standards/corrections.md`](../../docs/standards/corrections.md).

## 5. What John has already turned down

| Version | What he said or what was wrong |
| --- | --- |
| First Home (15 Dec) | It forced a scroll, and was borrowed from another project |
| A grid of 65 stars (15 Dec) | No context, so it meant nothing |
| Telescope and logbook (15 Dec) | Too gimmicky |
| Tiles over the galaxy (15 Dec) | Right concept, too busy. Split what to do next from the key information |
| Story-off versions 1 to 3 (16 Dec) | Right idea, wrong information. Show what prepares students for the exam |
| Current Home, with the topic table (23 Dec) | "Not convinced at all yet" |
| Puzzle tiles or a games menu (22 Dec) | Not included at all |

He hasn't reviewed [story-off version 4](https://jmitchellep-gif.github.io/revision-hub/mockups/lightkeeper/home-plain.html) (16 Dec), or chosen from the ten layouts below.

## 6. Existing work, all kept

- [Current student pages](https://jmitchellep-gif.github.io/revision-hub/mockups/student/?as=chloe&story=off). Code: [`mockups/student/`](../../mockups/student/)
- [Ten Home layouts](https://jmitchellep-gif.github.io/revision-hub/mockups/home-ideas/) (23 Dec), all showing Chloe with story on, laptop sizes only. Code: [`mockups/home-ideas/`](../../mockups/home-ideas/)
- [Teacher view](https://jmitchellep-gif.github.io/revision-hub/mockups/teacher/index.html), which shares its colours and parts with the student pages
- [The earlier student view brief](../../docs/student-view-brief.md) (22 Dec). The new brief replaces its Home section once John approves it

## 7. Sizes to design for

Laptops: 1470, 1280 and 1180 wide, with about 700 px of height in a real browser. Phones: 390 wide. Most students use a school or home laptop.
