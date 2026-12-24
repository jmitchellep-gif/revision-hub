# Student paths — ChatGPT's independent answer

24 December 2026 · Design discussion, not an approved design

I read Parts 1–3 first and wrote the following before reading Claude's thinking in Part 4.

## 1. What students arrive wanting, and what they need

Most students arrive with a purpose, not a preferred revision method: “I have an Electricity test”, “I don't understand circuits”, “I want to see how I'm doing”, “I've got 20 minutes”, or “I need exam practice”. Some are unsure where to start. They need help turning these intentions into useful work: find the right content, recall it without looking, identify gaps, practise applying it and revisit errors later. Feeling confident is helpful, but it isn't proof of understanding. The site should use quiz attempts, exam-question marks, recency and confidence together to suggest work, while treating missing evidence as unknown, not weak.

## 2. Paths and navigation

Make Home the starting place when the student has no specific task, and the Map the starting place when they know the topic. Home offers one recommended, editable session; avoid a second catalogue of revision choices there. On the Map, the eight branches and core provide a small, predictable set of destinations. Keep Skills available for deliberate practice of the four core skills; skills are also exercised inside curriculum questions, not a wholly separate course. Each topic opens a single topic space: key ideas (Learn → Check → Exam questions), Topic notes/flashcards, whole-topic quiz, topic review, and make an exam-question test for that topic. Keep these choices close to the topic and give them plain, distinct labels. Exams is the direct destination for question-bank browsing, test construction and whole past papers, including printing. Confidence, My results, Simulations and Plan each do a distinct job. A student should never have to complete Learn or Check to get to exam questions.

## 3. Guidance without taking away control

Recommend the next helpful action, with a short reason such as “You missed two circuit questions last week; practise circuits again”, not an unexplained score or a mandatory sequence. New Sam could start with a small diagnostic or a key idea they choose; returning Chloe can resume or act on recent evidence. Give the student the ability to edit, skip or replace suggested work, and change time or scope. Gaps identified in a quiz can lead to specific review and later retrieval; reviewing missed exam questions should include the mark scheme and examiner report when available. Confidence can inform suggestions but should not override performance or force a confidence rating after every activity. Report progress through real attempts and observed evidence, showing when there is insufficient evidence. If a student chooses something different, respect that decision and adapt the plan.

## 4. Several doors to the same destination

Use multiple contextual entry points to shared activities rather than build duplicate versions.

- **Topic:** from the Map, Home's planned session, topic-related results, or an upcoming-test plan.
- **Key idea:** from its topic, a missed question or recommendation, or a planned task.
- **Exam questions:** from a key idea (filtered accordingly), topic (topic test), Skills (skill-filtered), Exams (full bank), or Plan (prescribed scope, editable).
- **Simulations:** from the relevant key idea and the Simulations library.
- **Revision of errors:** from My results, quiz/test feedback and recommended plan tasks.
- **Topic notes and flashcards:** from the topic, and linked where a planned or review task calls for refresher material.

The door sets context; the activity and saved attempt history are the same. Retain the breadcrumb/scope and provide an obvious way back. Do not copy every door into the main navigation.

## 5. Exam practice

In Exams, give the three main choices: browse the complete question bank, make a test, or open a whole past paper (do online or print). Browsing should allow topic, key idea and core-skill filtering, including the ability to clear filters; students should see the coverage, marks and relevant paper information. From a key idea or section, “Exam questions” should take them directly to matching questions; from Electricity, “Make an exam test” should preselect Electricity. In the test builder, start with sensible defaults and let students select one or several topics/key ideas, duration or target marks, and optionally focus on a skill or questions not yet attempted. Show the resulting estimated time/marks and let them start, adjust, or print. A topic review is a distinct, known timed assessment of the topic; a generated test is custom practice. Don't conflate them. Respect how linked question parts depend on each other, specification coverage (4PH1 vs 4SD0), and available question supply. After an attempt, show earned marks, the mark scheme and examiner report if available, with options to revisit related ideas and retry later. No invented grades or claims that completing a test guarantees mastery.

## 6. Revise for an upcoming test

Yes: add it as a lightweight option in Plan (also accessible through Edit plan), not another top-level destination or a compulsory wizard. Ask for the test date, topic(s) or relevant key ideas, and realistically available time on one or more days. Allow “not sure” about exact coverage, optional teacher-specified scope, weekend constraints and a choice to use current results; default to the course's known specification. Don't make students guess their ability or fill in a detailed timetable up front.

**Electricity test tomorrow, 40 minutes available:** 5 minutes recall or a short check; 10 minutes on a weak key idea (e.g. circuit quantities); 15 minutes of targeted and mixed exam questions; 10 minutes mark-scheme/examiner-report review and correction. If new or struggling, spend more of this time on essential content and worked understanding instead. If the test covers a narrow section, use only that scope. With two days, finish the first session with one or two things to recheck and use the second for closed-book retrieval and a timed mixed set, plus corrections. Don't try to fit a 55-minute review into a 40-minute session.

**Electricity test in two weeks, say six 30–40-minute slots:** establish which key ideas are covered and check understanding in the first slot; spread key-idea retrieval, targeted gaps and application across the middle slots, returning to earlier material with spacing; then do a mixed timed set or the 55-minute whole-topic review if time and scope fit, review errors and close with brief retrieval before the test. Embed core skills (e.g. interpreting graphs, working with equations) as relevant. Rebuild remaining tasks based on actual attempts, not merely ticked boxes; if time shrinks, show the trade-off and prioritise rather than pretend everything fits.

For John’s Electricity example, the shortest paths are Map → Electricity → choice of task when the student knows what they want, and Plan → Upcoming test → Electricity and available time when the student wants guidance. Home can offer the next session from that plan. The same topic, results and question bank underpin both.

**Design principle:** one sensible recommendation, a few intelligible choices in the right context, and multiple doors that converge on the same work. No new dashboard widgets simply to expose every possible route.

---

## Comparison after reading Part 4

There is substantial independent agreement. Both answers take student intentions rather than site sections as the starting point; recommend one reasoned next step without blocking choice; put the full exam bank, custom tests and past papers together; share destinations behind contextual doors; and make the upcoming-test feature an extension of the existing adaptive plan. Neither of us has validated these arrival intentions with students. Claude's click-through observations are useful extra evidence; I haven't inspected the mockups.

My differences and additions:

- **Estimated grade:** I disagree with showing an estimated grade merely because a generated test reaches 30 marks. A custom set is not necessarily representative of a whole qualification; breadth, difficulty, paper balance and the relevant grade boundaries all matter. Show the actual marks and evidence by idea/skill. Reserve a clearly qualified grade estimate for a suitably complete, defined assessment with an applicable boundary, if the site supports this.
- **Four formats:** keep only three whole-topic formats students need to recognise: quick quiz (recall/check), topic review (a defined timed assessment), and make a test (custom exam practice). Use the quick quiz diagnostically when beginning a plan; do not make “diagnostic test” a fourth competing destination. If the diagnostic needs sampling across key ideas, make that a purpose of the quiz, not another menu item.
- **A short deadline:** I agree on focusing weak ideas, but would not recommend an identical pattern for every student. If test coverage is unclear or the student is new, briefly check breadth first; if reliable evidence already identifies gaps, start there. Include time to mark and correct exam practice, with the mark scheme and available examiner report. A whole-topic quiz is useful only if it matches the forthcoming test and time permits.
- **Adapting after missed days:** I agree on recalculating. Don't simply spread all missed work over the remaining days; if available time is insufficient, reduce or reprioritise scope and make the consequence visible. Let students alter constraints.
- **Exam errors:** I like Claude's distinction between missing knowledge, application and exam technique. But the system must not claim to know the cause from a lost mark alone. Where uncertain, invite the student's assessment or offer evidence-linked alternatives. Directly link relevant core skills, too.
- **Doors:** Claude adds genuinely useful doors to Confidence (topic/session end), Today's plan (Home/Plan) and upcoming tests (Edit plan/exam dates). I would include these and a Skills-to-exam-practice door, plus feedback/results-to-error-review and relevant notes. Confidence updates should be optional in context, even though the dedicated tab exists.
- **One suggestion:** yes, test a small actionable recommendation after work, with a reason; after a demanding timed assessment the next sensible action may be correction or finishing the session. Avoid persistent popups, mandatory prompts or a suggestion that obscures the student's normal choices. We don't yet know whether students will find it useful.

The biggest decision I would ask John to make is whether the upcoming-test option is worth prioritising as a small extension to Plan. My recommendation is yes: it directly serves a common intention (Electricity tomorrow) without creating another place to manage revision. The first usability check should see whether a new and a returning student can reach their desired Electricity activity, or build a scoped plan, without instructions. Treat the proposals and estimated times here as design judgments to test, not results of student research.
