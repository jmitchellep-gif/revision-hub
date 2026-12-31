# The working hub: sign-in, saved progress, teacher view

Strand 8. First build Tue 22 Dec 2026. Try it with a made-up class: https://jmitchellep-gif.github.io/revision-hub/hub/demo.html (add `?as=chloe.test@example.test` to sign in as a student, `?reset=1` to start again). That page runs the real hub code against a pretend Google Sheet kept in your browser.

## How it fits together

1. A student opens the school link, a Google Apps Script web app that only the school domain can open. Google says who they are. Always give out the form of the link with the school's domain in it, `script.google.com/a/macros/<school domain>/s/<id>/exec`: it asks for the school account. The plain `/macros/s/` form can say "the file cannot be opened" on a phone that uses a personal Google account (John's phone, 28 Dec). The domain itself stays out of this public repo.
2. That page shows the Cosmos website (GitHub Pages) in a frame and hands it the student's own saved work. The website gets a first name, class, course and results. It never gets an email address or anyone else's work.
3. As the student rates, answers and marks, the website queues each change and the school page saves it to the `CosmosLog` tab. Nothing leaves the queue until the Sheet confirms it, so a dropped connection loses nothing. Sending twice saves once. If the Sheet turns a result down, the browser keeps it, Home says it isn't saved, and it is tried again at the next sign-in. Work that arrives late from another laptop never undoes newer work, and times are corrected if a laptop's clock is wrong.
4. A teacher sees the teacher view instead. It is served by Google and never goes through GitHub, so students' names stay inside the school's Google account.

| File | What it does |
| --- | --- |
| `hub/script/Code.js` | Sign-in, saving, reading, teacher view data (Apps Script) |
| `hub/script/Index.html` | The page Google serves a student: the website's frame. Also a teacher who opens a student's website |
| `hub/script/Teacher.html`, `TeacherData.js` | The teacher view, and what works out its numbers. Made from `mockups/teacher` and `hub/teacher` by `node hub/tools/make-teacher-page.js`: change those, never these |
| `mockups/lightkeeper/star-rules.js` | The star rules, used by the website and the teacher view. `hub/script/Stars.js` is a copy for Google |
| `hub/script/StarList.js` | The 81 stars, made from `stars.js` by `node hub/tools/make-star-list.js`. Run that after changing `stars.js` or `star-rules.js`; it copies both |
| `hub/script/TestData.js` | Made-up results for students whose address ends `@example.test` |
| `hub/start.html` | The website's first page. It stores what the Sheet sent, then opens the student site |
| `mockups/student/hub.js` | Puts the signed-in student in place of the made-up one on the student site, and hands on new work each time it is kept (**The student site**, below) |
| `mockups/lightkeeper/live.js` | Inside the hub, swaps the demo student for the signed-in one and queues saves. Does nothing on the public site |
| `hub/demo.html`, `hub/test/` | The try-it page, the pretend Sheet and the tests: `node hub/test/hub.test.js` (rules, saving, access) `node hub/test/saving.test.js` (each kind of page saves its work, in a browser) and `node hub/test/student.test.js` (the student site: everything is saved once and comes back) |

The December test build's code is in the Git history (`hub/script/`, first commit). Its Sheet tabs are used as they are; only `CosmosLog` is new.

## The teacher view
The class page John approved on 26 Dec, and the student page that goes with it (`mockups/teacher/class.html`, designed in "Design a useful teacher dashboard"; why each thing is there: `docs/teacher-view.md`). Needs the next deploy.
- **Which page opens:** `page_` in `Code.js`. A student gets `Index.html`; a teacher gets `Teacher.html`; `?student=<code>` is a teacher opening that student's website. It only picks the page: every `api_` function checks who is asking.
- **What reaches the browser:** first names (`Jo S` where two in a class are both Jo), scores and a code for each student. No address, no answers, nothing they typed. A student's own page has their full name. The code is the one that keeps one student's unsent work apart from another's (`key_`), so no address is ever in a link.
- **`hub/teacher/source.js`** takes the place of `class-demo.js`: `api_classes` for every class at once, `api_studentPage` for one student, `api_taught` for the topics taught. It also draws Feedback. **Open their website** puts the student's page (`Index.html`, from `api_site`) over the teacher view, so there is no address to reload. What a page needs to start goes in a script of its own at the top (`withData_` in `Code.js`), never into a marked comment: Google takes comments out of the pages it serves, so in versions 10 and 11 the page didn't know which student was picked (John, 29 Dec). `fake-google.js` takes them out too. **Open the question** goes to `questions/index.html?topic=…&back=…#S55/one/S55-19/2` in the same tab: that one question in the version the student saw, nothing saved, and a link back to Feedback. `back` is followed only to this website or `script.google.com`.
- **Topics taught** go in a `Classes` tab, made by the first tick: one row a class, with the topics by name, which a teacher can also edit there. A class with none listed shows all eight. A tick shows at once and is saved behind it; if it can't be saved, the page says so.
- **A class on both courses** takes the course most of its students are on. Each student is judged on their own.
- **Exams** are real totals from `ExamQuestions` and `ExamMarks`. A blank beside a question counts as 0 if the student has any other mark on that exam (John, 25 Dec: a blank is taken as not answered or can't answer); all blank means they were away, and so does a word such as "absent". Paper 2P questions are left out for Double Award, as on their own website. Papers sat on the website are listed too, but count towards the average grade only if they were timed and at least half answered.
- **Left out of the approved page,** and so gone from the hub: Key ideas for a whole class, lowered targets, and the note on students who mark themselves high. The code is in the Git history.
- Tests: `node hub/test/teacher.test.js` (browser), and the "teacher view" ones in `hub.test.js`.

## What is saved

One row per event in `CosmosLog`, never changed or deleted: confidence ratings (per spec point), Star checks, simulation quizzes, the diagnostic test, exam questions (mark and who marked it), topic reviews, target grade, extra time and Story mode. Written exam answers have a tab of their own once the later update is in ("Written answers", below). Teacher-marked exams are read from the `Exams`, `ExamQuestions` and `ExamMarks` tabs.

**Dated history** (John, 23 Dec: "we might at some point choose to look at progress over time"). Nothing is overwritten. Each result, confidence rating, target grade change and test date is its own row with **Done at**, so progress can be worked out later, though no page shows it yet. The option chosen or number typed is kept too (**Answers**, below).

**Finished lessons:** a page adds `{id, star, t}` to the list in `lk-learned` each time a Learn lesson is finished (`id` 8 to 40 letters, numbers or hyphens). It saves a `Lesson` row with the star and the date, nothing else. It never changes a star's stage.

**Test dates:** a page keeps them in `lk-tests`, as `[{id, topic, date}]`: topic 1 to 8, or 0 for the whole course, and a date like `2027-01-12`. Each needs its own fixed `id`. Adding, changing or removing one saves a row with **What** = `Test date` and the date and topic under **Details**. Past ones stay, even if a page drops them from its list; to delete one the student really doesn't want, write it once with `gone: true`. The student side is "Revise for a test" (`mockups/student/test-plan.js`), which writes the whole list every time a test changes. Everything else about a test (times, marks, key ideas) stays in the student's own planner, not here.

**Exam results a student adds** (John, 28 Dec): `lk-added`, as `[{id: "ADD-...", name, paper, topic, day: "2026-12-20", got, of, by: "school" or "self", full, gone}]`; `full` = timed, with no notes. Each one added, changed or deleted (`gone: true`) saves an `Added exam` row, and the newest wins. Which ones count in the average exam grade is worked out in one place, `CosmosStars.added` (`star-rules.js`), for the student and the teacher: 30 marks or more; timed with no notes, which is asked only about one the student marked themselves; and not when the teacher has an exam with the same marks and total within 7 days (each teacher's exam stands for one added result only). The teacher sees them in the student's exams, marked as added by the student, and it says so when one isn't counted because the teacher has the same result. Live since version 11 (29 Dec): show the button only while `COSMOS_HUB.canAdd()` is true.

**Answers** (John, 24 Dec, replacing his 23 Dec rule: "We can save the answers if we think it's going to be useful... it's going to help us actually review the questions at a later date"). The option chosen or the number typed, inside the result row that is saved anyway. Nothing written in words.

| Row | Where the answer goes |
| --- | --- |
| Checks, mixed practice, diagnostic, simulation quizzes | third in each `asked` entry: `["S51-03#2", 0, "1"]` |
| One exam part | `ans` on the row: `{part, got, of, ..., ans: "4.2 m/s"}` |
| A paper | fourth in each `parts` entry: `["part id", 1, 2, "4.2 m/s"]` |

`LKMark.savedAnswer(item, resp)` in `mark.js` makes these for every question from the bank. Options are numbered from 0 **in the order they have in the data file, not the shuffled order on screen**, so the same number always means the same option:

| Question type | Saved as | Example |
| --- | --- | --- |
| One option | its number | `"2"` |
| Several options | numbers with commas | `"0,3"` |
| Two tiers, or columns | one number each, `-` for none | `"1,0"` |
| Put in order | statement numbers in the order given | `"2,0,1"` |
| Spot the error | line, then fix, both counted from 0 (`L2` is the third line). The diagnostic test asks for the line only: `"L2"` | `"L2 F1"` |
| Typed number | as typed, with its unit if they typed one | `"0.25 m/s"` |
| Nuclide symbol | mass number, then proton number | `"4/2"` |
| Skipped, or typed words | leave it out | |

The script keeps an answer only if it holds a digit, is 24 characters or fewer and has at most 5 letters, which is enough for a unit but not for a sentence. Answers stay in the Sheet: they never come back to the website or show in the teacher view. If a question's options are later reordered, use the row's date and Git history to see what the numbers meant. **Size:** about 130 more characters for a 10-question check, no extra rows or cells, and nothing extra to open or keep ready.

**Why marks were lost, and corrections still to do** (John said yes to reasons, 24 Dec: "we can use that data to help us kind of create better revision strategies and revision plans for them"): a page keeps `lk-lost`, one entry for each exam part: `[{part, star, why, by, fix}]`.

- `why`: `knowledge`, `application`, `technique`, or empty for none.
- `by`: `site` where the website worked it out from the answer (John, 24 Dec: "if we're able to do it, we should"), or `student`.
- `fix`: `to do` for a correction there was no time for, `done` once it's finished, or left out. It needs no reason.
- To take a reason off, set `why` to empty with `by: "student"`. It comes back that way, so the website knows not to set it again. Empty with `by: "site"` means no reason yet.
- Set a whole paper's entries in **one** write to `lk-lost`, keeping every other entry in the list (one left out is cleared): that saves one `Lost marks` row, with all of them under Details. A later change adds a row, and the newest counts for each part. It changes no marks, stages or "last worked".

Switched on, 25 Dec 2026 (`KEEP_REASONS` in `live.js`).

**Papers not finished** (John, 25 Dec: "What we don't want to do is have them answer 1 or 2, have to go off somewhere and thus kind of record that as a mark"): a student can set a flagged paper aside so that it doesn't count, and put it back.

- **A sitting** is the start of its rows' ids: `pp-` and the time in base 36, such as `pp-mfz2k1ab`. `lk-papers` has it as `sit`.
- **Flagged** = the `Paper ...` name ends in ` few` (under half the marks answered: no grade either way) or ` early` (handed in before time with blanks, half or more answered: it counts, unless set aside). Only these can be set aside. `Code.js` (`aside_`) checks this as well as `live.js`, so a low mark on a finished paper always counts.
- **To set one aside,** a page writes `lk-not-counted` = `{"pp-mfz2k1ab": true}`, keeping the other entries, then reloads. Leave the entry out to put it back. Hide the control when `COSMOS_HUB.setsAside()` is false (a script too old to keep it, or a teacher looking at a real student).
- **What happens:** `live.js` moves the paper's rows from `lk-<topic>-results` to `lk-set-aside`, so no page has to leave them out itself. In `lk-papers` it stays, with `aside: true` and `counts: false`. Stars, averages, core skills and the teacher view all leave it out.
- **In the Sheet** it is one `Not counted` row, `{"sit": ..., "off": true}`. The newest row for a sitting wins. The paper's own rows are never changed or deleted. Teachers' exams can't be set aside.

**Questions to come back to** (John, 26 Dec: "we flag an exam question they've done poorly on ... or even where a student chooses to flag a question they want to revisit later"): `lk-flags` is a list with one entry for each exam part, `{part, star, by: "site" or "student", t, who, got, of, done}`. `t` is when it was flagged and `done` when it was cleared, or null. `got` and `of` are null for a question not answered yet. Write the whole list each time: only what changed is sent, as one `Come back to` row with part ids and marks, never answers. The newest counts for each part, and nothing is deleted. It changes no marks or stages. `COSMOS_HUB` keeps it only for that visit with a script older than 26 Dec.

**The year of their exams** (John, 26 Dec: "it might not only be year 11 using this"): `examYear` in `lk-profile`, a whole year from 2026 to 2040, meaning that summer. Saved like the target grade. `Exam date` in the Sheet stays, but for a student whose year is different it is left out of the star rule, the website and the teacher view.

**Exam parts inside a paper:** a `Paper ...` row may carry `parts: [[part id, marks, out of], ...]`, up to 40, so those marks can count towards the core skills each part tests (`part-skills.js`). Ids and marks only.

To save a new kind of result, a page adds `{star, kind, got, of, auto, date}` to its topic's results list in localStorage, as the Star check page does. `kind` must be in `KINDS` in `Code.js`; the labs use `Lab check`, through `sims/lab-results.js`.

**The 15 core skill stars** (John, 24 Dec: "we'll have the same rule") are K1 to K15, with the same rules as any star.

- **The list:** `mockups/lightkeeper/skill-stars.js` (`LK_SKILL_STARS`) and `COSMOS_CORE` on the Google side. Both are made from `data/skill-spec-points.csv` by `node hub/tools/make-star-list.js`; don't edit them. The number is the topic's in the rungs, so rung 8.3 is on K8. `pts` are skill points: S1.3 is a skill point, S13 is a topic star.
- **A check** is a row in `lk-skills-results`: `{id, t, star: "K8", kind: "Star check", got, of, auto: true, asked}`, with `of` 10 for the Check and 5 for a quick check. Question ids start with the skill point (`S1.10-to`), so `asked` shows how each point is going. The number after `#` is the seed: `COSMOS_CHECK.remake('S1.10-three#48213')` makes the exact question again. An option is saved by its place in the question's own list, so `0` is the right one. The exception is questions about lettered points on a graph (`S2.7-anom`, and those from rungs 8.3 and 8.4): A is 0.
- **A finished Learn section** goes in `lk-learned` with the K id. **Confidence** in a skill point goes in `lk-rate5` with its id.
- They come back in their own list, so they never mix with the 81 topic stars or the Star check percentage. `COSMOS_HUB.read().core` gives `{stars, results, state}` on a page that loads `skill-stars.js`. The teacher view counts them under Core skills.
- Rows from before 24 Dec (`Skill learn`, `Skill test`) stay in the Sheet and light nothing.

**Long-answer practice** (29 Dec): a row in `lk-skills-results`, `{star: "K12", kind: "Long answer", part: "IG-PH-2P-2311-Q4b", got, of, auto: false, t, who}`. Core skill stars only. The student marks it after seeing a perfect answer, so it is kept but never moves a star, a percentage, "tried" or a grade (`noted` in `star-rules.js`, `open` in `teacher-data.js`). The teacher sees it under Latest website work as "Long answer practice". Needs the script after version 13, which sends `student.long`; with an older one the row lasts for the visit only.

## Tests made another way

A made test's id ends with its kind: `TEST-7-32-ab1`, then `-weak` (my weak spots) `-redo` (reattempt) or `-challenge` (the hardest questions), then `-long` (long answers only) or `-calc` (calculations only), then `-notes` (John, 26 Dec). A fair test counts towards the average grade. A weak spots test counts only once the student presses **Add to my record**, and can be taken off again. One with notes on, of one type of question, a reattempt or a challenge never counts. The rule is in three places: `paperCounts` (`topic-views.js`), `countable` (`live.js`) and `counts_` (`Code.js`, since version 11).

Marks earned with the notes open count nowhere but in the list of papers: not on stars, topic percentages, the exam question bar or lost marks (`CosmosStars.noted` in `star-rules.js`; `noted` in `teacher-data.js`). They still count as work done that day.

**Add to my record** (`lk-on-record`) is saved as a `Not counted` row for the sitting with `rec` after it: `off: false` = on the record, `off: true` = taken off. That way version 9 keeps it with no update.

## Written answers

John, 26 Dec: the site may keep them, so that a reattempt can show the old answer beside the new one. Pages write `lk-answers`: `{exam part: [{t, who, sit, text}]}`, newest last, up to 1,500 characters each, and the last two of each part stay in the tab. `live.js` sends what is new to a tab called **Answers** (with the script before this update, version 10, they last for the visit only). They don't come with the student's work when the website opens. A page asks for the ones it needs, with `COSMOS_HUB.answers(parts, before, done)`: the last answer to each part from before that time goes into `lk-answers`, then `done(true)`, or `done(false)` if they can't be had. No teacher page gets them, and a teacher looking at a real student's website is given none; whoever can open the Sheet can read the tab.

Room: 1,914 written question parts. A student who answered every one of them once, at about 100 characters each, writes about 0.2 MB, so 150 students (a guess at a year group) about 35 MB, in at most 1.7 million cells of the 10 million a Google Sheet holds.

## How much they work

John, 31 Dec 2026: "we need a way to measure how much work they're doing on the site", with idle time deleted and time on paper kept apart; then "let's collect the data we need to make all of that and anything else possible" (comparing active students with others, streaks, goals, weak areas, a graph over time). **No page shows any of it yet.** Later on 31 Dec John asked for a Usage tab for teachers when they open a student ("although we won't yet share this data with students, it's going to be useful for teachers to see"): it waits for its design and a later update. Goes live with update 14. A teacher looking at a real student's website adds nothing.

**Already in `CosmosLog`, a dated row each:** quizzes, simulation quizzes, diagnostics, exam questions, papers and topic reviews (with each part's marks), lessons, long answers, confidence ratings, target grade. Star stages aren't stored: they can be worked out for any date by running those rows through `star-rules.js`. Core skills are K1 to K15 in the same rows.

**Tab `Activities`,** a dated row for each activity with no row in `CosmosLog`: event ID, student, time, activity, how, topic, star, which one, score, max, opened from.

| How | Which |
| --- | --- |
| finished | Flashcards (known, out of the cards seen), Blurt and Blurt in a lesson (points remembered), Mind map from memory (no topic offers it now), Practice and Improve |
| opened | After 2 active minutes, once a visit: Simulation, Mind map, Topic notes, Flashcards, Practical, Core skill lesson, Mark scheme guide. Video: at the click, because it plays on YouTube and we can't see it |
| started | Quiz, Mixed quiz, Diagnostic test, Lesson, Practice, Improve, Paper, Topic review. One with no result after it was left |

"Opened from" is the last of Home, Plan, Map, Resources, Exams or My results the student was on. Home and Plan suggest work, so it hints at suggested or own choice; it doesn't prove it. A page adds a row with `COSMOS_HUB.did({what, how, topic, star, item, got, of})` (`live.js`), always behind `if (window.COSMOS_HUB && COSMOS_HUB.did)`.

**Tab `Activity by day`,** one row a student a day (Malaysian dates): active minutes, the same by area, paper minutes, paper marks, videos, visits.

- **Active time** is the gaps between one action and the next while the page is on screen. A gap over 5 minutes is taken off whole (John). Ours: if it ends with an answer to the open question it counts, up to 1.1 minutes a mark or 5 minutes, whichever is more; and gaps may be 10 minutes while a timed paper's clock runs. Two tabs never count the same minute twice.
- **Paper time** is 1.1 minutes a mark (ours, from the real papers' 180 marks in 195 minutes) for questions marked as done on paper, less the time that question already had on screen.
- Each visit sends its own totals so far and the largest is kept, so a repeat does no harm.
- **Not seen:** a long think in a simulation's own quiz isn't credited, because those don't use `LKMark.markItem`.

**Room in the Sheet** (worked out, not tried): Google allows 10 million cells. 100 students doing 25 recorded things a day, 4 days a week for 40 weeks, is about 5 million a year over the three tabs. Move old rows to another Sheet each summer.

Made-up students (`@example.test`) are recorded too: leave them out of any analysis. Tests: `hub/test/work.test.js` and two in `hub.test.js`.

## Feedback

One small box for the whole website (John, 23 Dec: "general feedback or feedback specific to whatever they're looking at the time. So if they are on a question, then we should link it to that question"). On the student pages now, as a mock-up.

- **Files:** `mockups/lightkeeper/feedback.js` and `feedback.css`. `mockups/student/feedback-here.js` puts it on the student pages.
- **Better box** (John, 26 Dec: "The better feedback box, I definitely think we do"): Too hard, Unclear and Wrong; a question's difficulty from 1 to 5; and **Point to the spot**. Ours: keeping Not displaying properly as a fourth reason, difficulty on questions only, and the spot being a place on the page, not a picture, so no name or answer is captured.
- **A spot** is `what|path|across|down`, such as `option|f:one:2|30|50`. Answer options keep their own number, because each student sees them in a different order. In a question only the question, its options, graph and answer boxes get a pin, because the teacher opens it on `questions/index.html`; anywhere else in it, the comment just says what was pointed at. Opening a page with `?spot=` shows the pin. Without a name, only a spot on a question is kept.
- **Which script:** one that sends `student.box` = 2 keeps difficulty and spot in their own columns, to the right of any the teacher added. Version 9 doesn't, so `live.js` puts them in words at the front of the comment. Test: `hub/test/feedback.test.js`.
- **To add it to a page:** load both files, put `data-feedback` on a button, and say what is on screen with `CosmosFeedback.here(...)`. The top of `feedback.js` has an example. A page with a dark background also puts `data-feedback-theme="dark"` on `<html>`. Give the exact question or part id, `#n` for the version of its numbers, and a plain name the student will recognise.
- **What it saves:** the question or page, the reasons ticked, what the student typed (500 characters at most), the page address without anything after `?`, the screen size and who sent it. Never what the student answered.
- **Send without my name** (John, 24 Dec: "give them the option to be anonymous"): off unless ticked, each time. The row then has no name, email or student id, only the month, no version of the question's numbers, no "Question 3 of 10", and Phone or Laptop in place of the screen size. It waits in the script's own store and goes into the Sheet, shuffled with any others, when a teacher next opens **Feedback**, because the Sheet's version history would otherwise show the minute it arrived. So look in the teacher view, not the tab, for new ones.
- **Not a promise that nobody could ever guess.** The question's id is kept, because that is what makes the comment useful, and results list the questions each student had. If only one student has had that question, it can be worked out. What they write can give them away too. So the box says "without my name", never "anonymous"
- **Where it goes:** the `Feedback` tab of the school Sheet, made by the first comment. Never GitHub, because students may type names. Outside the hub nothing is sent, and the box says so.
- **Reading it:** teacher view, **Feedback**. One block for each question or page, most comments first, with a link that opens the question. **Done** fills the Done column and moves the block out of the way; **Show done** brings it back. Try it with made-up comments: `hub/demo.html?reset=1`. Leave the tab's columns where they are; new ones go on the right.
- **Ours, not John's:** the line saying who it goes to, keeping only the month for comments without a name, and Done.

## Star rules used

John, 22 to 24 Dec 2026 (`docs/decisions.md`, "Lighting a star"; it replaces the marks and gaps in `docs/revision-activities-plan.md`):

- **One scale for checks, simulation quizzes and exam marks** (John, 23 Dec). Out of 10: 0 is a nebula, 1 to 4 a protostar, 5 to 8 igniting, 9 or 10 main-sequence. **A check reaches main-sequence** (24 Dec), or all three right on the diagnostic test, or all five on a quick check. After the diagnostic the first review is 7 to 12 days later, spread by star number (`RULES.settle`), then 1 month and on. Exam marks and teachers' exams stop at igniting (ours; `RULES.strongBy`). A star that has been tried with nothing right stays a nebula.
- **The marks are the same for every target grade.** The target grade sets how hard the first questions on a star are. `CosmosStars.mix(results, target)` gives easier, middle or harder for a star's next questions: a main-sequence score moves it one step harder, a score below half one step easier. It is worked out from the saved results, so nothing new is stored. `mixOf(name, n)` turns it into numbers of recall, apply and stretch questions.
- **Percentages aren't comparable between students once Checks use the mix:** two students on 70% may have answered questions of different difficulty, and so may two classes. Teacher-marked papers aren't affected.
- **Stretch results:** `CosmosStars.stretch(results, COSMOS_STRETCH)` counts the level 3 questions a student has got right, from the saved question ids, each question once by its latest answer. The list, `mockups/lightkeeper/stretch-questions.js`, is made by the same `make-star-list.js` run, so run it after adding questions. It isn't on the Google side yet.
- **A star's check is the ten-question test in its simulation** (John, 24 Dec), saved as `Lab check` out of 10. A star with no simulation test has the same check by itself, saved as `Star check` out of 10. A simulation's test always counts, whatever else was done that day. The hub's one percentage for Star checks includes them.
- **A quick check is five questions, afterwards** (`Star check` out of 5). 4 out of 5 restores a fading star. All five right, on a later day than the check, makes a star main-sequence. Quick checks open once the star has 5 out of 10 on its check; below that the check is taken again (John, 24 Dec; the figure is ours, `RULES.open`).
- **The diagnostic test** asks three questions a star (`RULES.diagnostic.each`, John, 24 Dec). All three right makes a main-sequence star or restores a fading one. Anything less changes nothing, and the star's `tested` is true, so with the story off it says Started. It doesn't use up the two a day. Like any check, its score does move the question mix.
- **It fades after 1 day, then 3 days, 1 week, 1 month, 3 months, 6 months and 1 year.** It fades at midnight, so work done on Monday evening is due from Tuesday morning. A review at 80% (4 out of 5) restores it and moves it to the next gap; a failed one takes it back a gap.
- **Reviewing late changes nothing** (John): the next gap depends on how many reviews the student has passed, not how long they were away.
- **Exam date:** a star that would next fade after the exam fades 3 weeks before it instead. Set it in `Config` as `Exam date`, or per student in an `Exam date` column in `Students`. Both are optional.
- **Home** offers at most 3 fading stars a day and never counts them. The teacher view doesn't show fading stars.

Every number is in `RULES` at the top of `mockups/lightkeeper/star-rules.js`. After changing it, run `node hub/tools/make-star-list.js`. Two checks a day count for one star, except reviews of a fading star and tests in a simulation, which always count; Home stops offering a star once its two are used, and a third check says it's practice. A check on a main-sequence star before it fades is practice too. Self-marked answers can restore a fading star but never light one or make it main-sequence (like any answer, one marked right can turn a nebula into a protostar). Exam questions count once a star has 3 marks within 7 days.

**Guesses John hasn't agreed:** the exam and 3-a-day rules above; 80% to restore; diagnostic and exam marks stopping at igniting; igniting stars don't fade; "rated high, scored low" = rated 4 or 5 with results 10 points or more below 70% (at grade 6); "marks their own answers high" = 20 points above the site's marking, with at least 10 marks of each.

## Putting it on the test Sheet

Made-up students only. About 15 minutes. It replaces the December test build at the same link; to go back, do step 5 and pick the older version. Only the Sheet's owner can do steps 3 and 4.

**Load the code (Claude can do this on John's Mac, once John says go ahead)**

1. Copy every file in `hub/script/` (ten) over the ones in `~/revision-hub-script` on John's Mac, then run `clasp push` there. Nothing changes for anyone yet. (Without the Mac: open the Sheet, **Extensions → Apps Script**, and paste each file over its namesake, adding script files `Stars`, `StarList`, `TeacherData`, `TestData` and `Timing`, and HTML files `Teacher` and `TimingPage`.)

**Set up the Sheet (John)**

2. Open **Revision Hub - central Sheet (TEST, dummy data)**, then **Extensions → Apps Script**. Click the file **Code**.
3. In the bar at the top, choose **setupCosmos** next to **Debug**, and click **Run**. Google asks for permission: **Review permissions →** your school account **→ Allow**. The log at the bottom should say "Ready. Students: 8" (or however many are in the Students tab). If it lists missing headings instead, send that line to Claude.
4. Click the file **TestData**, choose **addTestData**, and click **Run**. It fills in made-up results, and only for addresses ending `@example.test`.

**Put it live at the test link (John)**

5. **Deploy → Manage deployments → pencil → Version: New version → Deploy.** Check it says "Execute as: Me" and that only your school can open it. The link stays the same.
6. Open the link. You should see the teacher view with the made-up class. Click a student, then **Open their website**.
7. If it says "Cosmos isn't set up for this link", it gives an address ending `script.googleusercontent.com`. Send that address to Claude, who puts it in `SCHOOL` in `hub/start.html`. Only that address can then start the website. The number before "lu" in it may be any: it may change when a browser has several Google accounts. (Done for John's link on 22 Dec.)

**Keep students' work ready (John, once)**

8. In Apps Script, click the clock (**Triggers**) on the left, then **Add Trigger**. Choose **keepReady**, **Head**, **Time-driven**, **Hour timer**, **Every hour**, and **Save**. Without it everything still works, but a student's first visit of the day takes about 3 s longer.

**Check it works**

9. As a made-up student, rate one star and answer one question. Look for the new rows at the bottom of the `CosmosLog` tab, then go back to the teacher view.
10. Real sign-in can't be tested with made-up addresses. Add a second staff account to the Students tab and ask them to open the link. If they also get "isn't set up for this link", send Claude the address they see.
11. Time 30 made-up students at once: open the script's test link (Deploy → Test deployments) with `?time=1` on the end in three tabs, within 20 seconds, as the Sheet's owner. After about a minute and a half each tab shows the waits (`hub/script/Timing.js`). It needs no new deployment.

If you change or delete rows in `CosmosLog` by hand, run **forgetCopies** (in **Code**) afterwards. Otherwise students keep seeing the old rows until the next hourly run. When a student leaves, set Active to N rather than deleting their row, then run it.

It no longer asks for Drive access, because the labs now come from the website.

### After an update: tabs left open

**The website's own files** (31 Dec): a browser opens its saved copy first and fetches a new version behind it. The new one is used at once if nothing has been touched, otherwise at the next choice from the menu (`mockups/frame/frame.js`). Before that change it waited for the next visit, so the first visit after update 14 recorded nothing. Recording was then seen working on the real Sheet.
A tab opened before an update can go on running the old version without saying so (John, 29 Dec: version 12 looked broken until the old tabs were closed). Close every Cosmos tab before testing an update.

Since version 13 (live 29 Dec), the student page and the teacher view notice it. Tabs opened on version 12 or earlier still don't. Not yet seen inside real Google: the first chance is the update after version 13.
- `VERSION` in `Code.js` is the update's own number, sent with each page. `hub/version.json` on the website holds the number of the update that is live. When someone comes back to the tab, at most once a minute, the page reads that file. If it is behind, one line says "Cosmos has been updated", with **Reload**. It never reloads by itself.
- Reload waits up to 4 seconds for unsaved work. If it can't be saved, the page stays and says so.
- **For each update:** add 1 to `VERSION` before loading it. Once it is confirmed live, put the same number in `hub/version.json` and push. Never before: people would be told to reload for nothing.
- Test: `hub/test/update.test.js`.

## The student site

Signed in, a student gets the one menu for the whole website (`mockups/frame`, John, 28 Dec), with `mockups/student/dashboard.html` as Home inside it (24 Dec). Whether work is saved shows in the menu. There is no way to use the website without signing in, other than the demo's made-up students (John, 28 Dec). In tests, `hub/test/inside.js` finds the page on show inside the menu. Outside the hub it still runs on the five made-up students, and nothing about them has changed.

- **Coming in:** `hub.js` runs just before `state.js`. It fills `Stu.mine` from the Sheet: results, ratings, core skill ratings, finished lessons, target grade, extra time and tests. `Stu.base` holds only the teacher's exams. Each part of a paper or topic review becomes its own exam question there, with `sat`, the time it was sat; `star-rules.js` puts those back together, so a star has the same stage on the student site, in the hub and in the teacher view.
- **Going out:** each `Stu.save()` passes on what is new: results to `lk-<topic>-results`, ratings to `lk-rate5`, lessons to `lk-learned`, and so on. A new kind of work in `Stu.mine` isn't saved until `hub.js` knows about it, so tell the hub thread before adding or renaming a field.
- **Papers** are rebuilt from their rows at sign-in: one sitting = the same `Paper ...` name and time. ` few` at the end of the name means under half the marks were answered, so it doesn't count towards the average grade.
- **Planner and half-finished quizzes:** kept in one row for each student in a tab called `Planner`, at most once a minute and when the page is left. Only the parts that changed are sent, each with its time, so two laptops changing different things keep both, and for the same thing the newest wins. The answer being typed, unfinished lessons and unfinished papers are not kept. **This needs the next deploy.** Until then they last while the tab is open. `keepReady` and `forgetCopies` cover it.
- **Covered in school** (`school`, John, 25 Dec) is one of the planner's parts: `{"3": {from: "2026-11-03", to: "2026-12-10", ideas: {"S22": "2026-11-05"}}}`, by topic. `to` means finished, and is empty when they don't know the day; `ideas` are the key ideas ticked while it is part-way, with the day each was ticked. It never touches a star, mark or rating. Like the planner, it needs the next deploy to last between visits.
- Everything the website opens stays in the same tab, because a new tab is outside the hub and can't save. Videos still open their own.
- The course comes from the Sheet, so it can't be changed there. The Story switch is there once story mode can run (next section).

## Story mode

The story pages (Home, rocket, launch, moments, map, star chart, Collection) run on the signed-in student's own saved work. `mockups/lightkeeper/story-live.js` fills `LK_STUDENT`, in the shape `student.js` makes for the made-up students, from what the Sheet has: stars, core skills, labs, exam marks, next steps (chosen by `CosmosStars.nextSteps`) and rocket parts. No page needed its own version.

- **On to start with** (John), and the student can turn it off from either Home. The choice is saved on their profile and kept between visits. Story on: `home-7.html` is Home. Story off: the student site's dashboard.
- **What is kept besides results:** things that happen once, such as the launch, the shutters, each tool first used and each moment seen. Each is its own part in the `Planner` tab (`storylaunched`, `storyuseflash`, `storymomentopening` and so on, with the time), and none is ever taken back, so an old laptop can't undo a launch. `storyseen` is the stage each star had when the map was last seen.
- **Rocket parts** follow `rocket-parts.js`. Saved work shows most of them. A page can also call `LK_STUDENT.used(key)` at the moment a task is done, which is the only sign of a round of flashcards or a blurt. It is kept with the story off too. The launch is only saved with all 15 parts and 15 lit stars.
- **No change to the Google script.** It needs the `Planner` tab, so it can only start after the update that adds it.
- **Turned off at the school for now.** `STORY_LIVE` in `live.js` is false, so only the try-it page has it. Setting it to true and pushing starts it at the school, with no deploy.
- Drives after the launch follow the draft rules in `docs/rocket-plan.md`.
- Test: `node hub/test/story.test.js`.

**A teacher opening a student's website** (31 Dec) goes straight to that student's Home: the opening and the big moments don't play (`COSMOS_HUB.looking()`, from `teacher` in what `Index.html` sends). True on the try-it page now; at the school from update 15, and it matters there only once `STORY_LIVE` is on.

## Bringing back missed questions

A result may carry `asked`: a list of `[question id, 1 or 0 for right]`, with `#n` after the id for the version of the numbers used (`S1-03#2`). It goes in Details and comes back in `lk-<topic>-results` when the student signs in, so the question bank can offer the same question with new numbers. Exam questions already save their own id and mark. The answer itself may follow (**Answers**, above).

## Speed

- Page changes: `live.js` fetches what the next pages need while the student reads, so a suggested page opens in about 0.2 s instead of 0.75 s (150 ms connection). The star chart's glow is blurred once at quarter size: 1.4 s instead of 11.9 s on a machine with no graphics card.
- Opening the link: the website starts loading while Google looks the student up. A teacher's page comes with the classes already in it, from the ready copy; a student's website opened by a teacher comes with the student's work the same way.
- Ready work: reading the Sheet takes about 3 s, so each student's work is kept ready in Google's own cache (never on the laptop) and sent inside the page. `keepReady` makes everyone's copies each hour, and every save updates the student's own. A copy that is missing or may have missed a row isn't used; the Sheet is read instead. The rules are at the top of the cache section in `Code.js`.
- Saving: only one save can write to the Sheet at a time, about 0.9 s each, so with 30 at once the last waited 27 s (John's test, 24 Dec). Saves that arrive together are now written as one group (`together_` in `Code.js`). **Built and tested on the pretend Sheet; not on Google yet.** Google also allows only 30 calls at once under the owner's account, so a long queue would have kept other students out.
- New students, class changes and exam marks reach students within an hour. A student taken off the list can still open their own work for that hour. To send changes at once, run **forgetCopies**. The teacher view shows its ready copy at once, then reads the Sheet behind the page and changes what is different.
- **Targets** (John, 26 Dec: "unbelievably quick", 10 times faster): `node hub/test/speed.test.js` opens seven main pages as a laptop and as a slow phone, first and later visits, and fails if one goes over its time or size. Run it after changing what a page loads, and lower a target whenever a page gets quicker.
- Joined files: a page may join its scripts into one deferred file, `live.js` and `star-rules.js` included. How is at the top of `live.js`; `node hub/test/student.test.js joined` tests it. Not for the story pages.
- The opening page starts fetching the student Home at once, so that most of it is there when Google answers.
- Google's own time is in the Apps Script tab, under **Executions**.

## Tried on Google

Tue 22 Dec 2026, by John with made-up students: set-up, teacher view, opening a student's website, and saving (Test Student 04 went from 16 rated to 17, and last worked moved to that day).

Thu 24 Dec 2026, by John: 30 made-up students at once, on the version now live (version 7). Least, middle and longest waits: opening with work ready 1.1, 1.4 and 2.3 s; opening from the Sheet 2.1, 2.7 and 4.0 s; saving 1.8, 14.1 and 27.1 s. No errors, and all 30 rows were in the Sheet, each once.

Fri 25 Dec 2026, by John: version 8 live, and the same test with group saving. Least, middle and longest waits: opening with work ready 1.1, 1.4 and 2.4 s; opening from the Sheet 2.8, 3.5 and 4.5 s; saving 3.7, 4.7 and 5.2 s (27.1 s at worst before). No errors, and all 30 rows were in the Sheet, each once. The hourly `keepReady` timer is running.

Tue 29 Dec 2026, by John: version 13 live. "Open their website" opens a made-up student from the teacher view, and a confidence rating changed there is still there when the site is reopened.

## Not done yet

- Real student sign-in still has to be tried on Google.
- **Waiting for the next deploy:** the planner and half-finished quizzes (`saveKept_` in `Code.js`, and `kept` in `Index.html`). The website starts sending them by itself once that version is live, and `FORMAT` stays the same. The same deploy brings the teacher view, topics covered in school and papers set aside as not finished.
- A paper left half way lasts only while the tab is open, because its written answers are never saved.
- **Tried on Google only by the speed test so far:** Feedback, finished lessons, exam parts in papers, answers, reasons for lost marks, corrections still to do and core skill stars. Each needs one try as a made-up student on the live link.
- **When `FORMAT` in `Code.js` changes, run `forgetCopies` straight after deploying** (script editor, choose it in the list at the top, Run): copies made between loading and deploying can miss work saved in between.
- **Going back to version 7** is safe for marks and stages, but not tidy: it would show lessons and lost-marks rows as empty results, and send students' own saved answers to their page and the teacher view. Better to fix and deploy again.
- Story mode at the school: built and tested on the try-it page, off at the school until `STORY_LIVE` is true ("Story mode").
- Teachers can't yet read or change marks on students' written answers.
