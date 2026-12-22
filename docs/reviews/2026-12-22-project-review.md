# ChatGPT's review of the whole project, 22 Dec 2026

Asked for by John. Written by ChatGPT from a read-only copy of the public repo (commit `fa80090`) and 75 screenshots, and kept in its own words below. Nothing in it is a decision until John picks it.

**Checked afterwards by Claude, by reading the code (not by running it)**

| Section | Claim | Checked |
|---|---|---|
| 3.1 | A low score counts as "Secure" with story mode off | True. 40% at target grade 6, and as low as 25% (`star-rules.js`, `RULES.light` and `PLAIN`) |
| 3.2 | Guided marking ticks matching words on a wrong answer | True. The mark box stays unticked |
| 3.4 | A result the server refuses leaves the queue with no warning | True (`live.js`, the `saved` message handler) |
| 3.8 | A check stops after two wrong answers at the start | True (`mark.js`, `shouldStop`). This doesn't match John's 16 Dec decision, "stop early once a pass is impossible": 8 out of 10 is still possible |
| 3.9 | Units: lower case and upper case count as the same | True (`mark.js`, `markNumeric`), so mW and MW match wherever either is the expected unit |
| 8, fault 1 | Any unit typed after a number is ignored in core skills | True (`skills.js`, `readNum`). The unit is printed beside the box, so Claude rates it Must fix, not Blocker |
| 8, fault 2 | A blank answer can be submitted and lock the Test until tomorrow | True (`skills.js`, `tnext` and `test`) |
| 3.14 | The rocket heading overlaps | Seen in the first screenshots, but not when rechecked. Recheck before fixing |

The other claims haven't been checked. Some of the advice goes against decisions John has already made: check `docs/decisions.md` first.

---

# Cosmos — independent project review

**22 December 2026 | For John**

## 1. Verdict

Cosmos is an unusually promising educational project. The combination of real exam analysis, short targeted practice, interactive physics, spaced revision and a genuinely distinctive visual world could make it considerably more useful than a conventional revision website.

**Its greatest risk is that it becomes an extraordinary demonstration of what AI can build, but an unreliable measure of what students have learnt.** The distinction between attempting something, understanding it, remembering it and being able to earn marks in an examination needs considerably more work.

I would proceed with the staff demonstration on 5 January. I would run a controlled student pilot in January. I would reconsider the commitment to a full release in February.

The most valuable work between now and January is integration, marking accuracy, mobile usability and testing with actual students. Cosmos already has enough impressive features.

---

## 2. What works and must be protected

### 2.1 The project starts with the examination

The existence of a structured examination bank, examiner comments, specification mapping, common mistakes, generated questions and separate skills teaching gives Cosmos a substantial advantage.

The January 2020 uranium question, for example, has its actual mark points, acceptable wording and examiner commentary recorded in `data/exam/bank/IG-PH-2P-2001.json:2671–2706`.

This is much more valuable than simply generating thousands of plausible GCSE questions.

Protect the connection between **what examiners actually require and what students practise**. It should determine priorities across the project.

### 2.2 The underlying teaching sequence is excellent

The combination of:

- a concise explanation;
- a worked example;
- recognition of the correct method;
- diagnosis of someone else's mistake;
- independent practice;
- a subsequent test;

is one of the strongest aspects of the entire project.

The core skills lesson shows this particularly well. Spot the error deserves special protection. It forces students to inspect reasoning that they might otherwise copy without understanding.

### 2.3 The site recommends something specific to do

Screenshots 02–05 and 28 answer an important question immediately. A student arriving tired after school can see a particular task, why it matters and approximately how long it will take.

Many revision resources expect students to diagnose their own weaknesses and design their own programme. Cosmos could remove a significant barrier here.

### 2.4 The artistic direction is exceptional

The transition from the restrained astronomical chart in 06 to the coloured galaxy in 07–08 is particularly effective. The observatory, the telescope and the opening quotation have a coherent character.

The early Earth scene looks like somewhere a student might want to return to. The visual improvement as knowledge grows is meaningful.

I would retain the astronomical theme, the opening, the launch and the eventual reveal of the galaxy, even if the associated rewards programme were substantially reduced.

### 2.5 Story mode is optional

This is an important decision. A 16-year-old revising for an examination tomorrow may want immediate access to past-paper questions. Another student may need the imaginative reason to return.

Both are legitimate users. They should have exactly the same educational opportunities.

### 2.6 There is already serious engineering behind the mock-ups

I found actual marking logic, generated question pools, test scripts, shared star rules, school Google account identification, a save queue, duplicate-event handling and teacher reporting.

The eight question JSON files contain **2,994 items**, before counting numerical variants. That represents substantial work.

The project is considerably further advanced than its collection of mock-ups initially suggests.

---

## 3. Flaws, most serious first

I distinguish **confirmed** findings from **risks**, where the evidence warrants investigation but does not establish that a failure has occurred.

File references below use `LK/` for `mockups/lightkeeper/`.

### 3.1 “Secure” currently makes a claim the evidence cannot support

**Confirmed. Needed for the demo.**

`LK/star-rules.js:12–28,52–63` sets the ignition threshold at 40% for a grade 6 target, varying between 25% and 55%. The plain description for this stage is “Secure”.

`hub/script/Code.js:284–290` includes this stage in the teacher's lit totals. Screenshots 05 and 27 describe these totals as secure knowledge.

A student can therefore get six answers wrong out of ten and be shown as secure. A student with a sufficiently low target can do considerably worse.

I disagree with this decision. Getting a star to ignite at a relatively low threshold is defensible as encouragement. Describing the resulting knowledge as secure is educationally misleading.

There is a second problem. When the target grade changes, the star calculation applies the current target to historical results. The patient's temperature should not change when someone changes the treatment goal.

**Change it.** Keep accessible ignition thresholds if desired. Use four educational descriptions such as *Not attempted, Practising, Developing, Secure*. Require a common standard for secure knowledge, including successful retrieval on a later day. Report independent exam evidence separately.

### 3.2 Guided marking can reinforce a misconception

**Confirmed. Needed for the demo.**

Screenshot 15 is the most concerning teaching screenshot.

The student writes that 238 is the number of neutrons. This is wrong. The interface nevertheless ticks “238”, “number”, “protons” and “neutrons” against the second mark point.

The mark scheme in `data/exam/bank/IG-PH-2P-2001.json:2690–2694` is clear. The answer earns one mark out of two.

The highlighting appears to find relevant words across the answer without establishing the relationship between them. The mark checkboxes remain unticked, so I have **not** established that the system automatically awards the second mark. The visual guidance itself is misleading.

**Change it.** Remove positive ticks from individual word matches wherever meaning depends on their relationship. Show the relevant clause beside each mark point. In this example, ask whether the student explicitly said that 238 counts protons **and** neutrons.

Use this exact response as a permanent regression test.

### 3.3 The phone experience fails on several principal pages

**Confirmed. Needed before January student use.**

| Screenshot | Finding |
|---|---|
| 29 | The navigation overlaps and extends beyond the screen. |
| 30 | The plain dashboard is effectively unusable. Charts, headings and controls collide. |
| 31 | The galaxy is compressed into a small area, with crowded labels and substantial unused space. |
| 32 | The rocket checklist occupies almost the entire view. The rocket and other controls extend outside it. |
| 33 | The simulation loses major controls and explanations beyond the right edge. |
| 34–35 | The question page and artefact demonstrate that much better mobile layouts are achievable. |

These are structural problems. Reducing font sizes will make them worse.

**Change it.** Build a common single-column phone layout with a compact navigation bar, one next task, an expandable topic list and ordinary vertical scrolling. Give simulations a dedicated mobile arrangement or a clearly supported landscape layout.

I disagree with applying the no-scroll Home rule in `docs/standards/corrections.md:58` to phones. A readable page that scrolls is considerably preferable to screenshot 30.

### 3.4 A rejected save can disappear from the student's queue

**Confirmed code behaviour. Needed before January student use.**

The server returns accepted and refused events separately in `hub/script/Code.js:186–208`.

`LK/live.js:97–101` combines both sets of IDs, removes them from the queue and clears the problem indicator. The displayed save status depends on the remaining queue at lines 72–75.

An ordinary network failure receives retry treatment. A refused event can disappear without a corresponding warning.

**Change it.** Distinguish saved, waiting and rejected events. Retain failed work for recovery, record a useful reason and give the student a quiet but unmistakable warning. Test the result after signing out and reopening on another device.

### 3.5 The public examination bank needs a rights decision

**Confirmed publication. Permission unverified. Needed now.**

`data/exam/README.md:3–8` describes the released papers, examination text, mark schemes and commentary held in the repository. The actual paper JSON confirms that this includes substantial verbatim material.

I found evidence that embargoed material has deliberately been excluded. That is good practice. Public release of a paper does not itself establish permission to redistribute its contents through a public website and repository.

The book in screenshot 22 also explicitly anticipates an extract from a modern copyrighted novel.

**Change it.** Obtain a documented decision covering Pearson material, quotations, books, photographs and generated artwork. Keep a rights register. Until the position is clear, demonstrate original questions and appropriately licensed material, or direct students to authorised copies.

I am identifying a rights risk, not concluding that an infringement has occurred.

### 3.6 The school data system needs a formal readiness test

**Confirmed design, unverified operational risk. Needed before January student use.**

`hub/script/Code.js:17,60–66,92–116,126–134` shows that the system handles identifiable pupils, email addresses, results, ratings, targets and activity.

There are sensible protections, including school account identification, roster checks and teacher checks. The save queue is also keyed by student.

However, `LK/live.js:19–31,72–86` combines session storage, persistent browser storage and an interception of browser storage methods. This makes shared devices, account switching and interrupted sessions particularly important to test.

**Change it.** Require school approval for the actual deployment, a data inventory, retention and deletion arrangements, named access responsibilities and a recovery procedure. Test two students using the same laptop successively, a removed student, a teacher viewing a student and a connection failure during submission.

Do not introduce real pupil records into public demonstration files.

### 3.7 A student can pass a star while missing an essential part of it

**Confirmed in the shared stage calculation. Needed before January student use.**

`LK/star-rules.js:39–63,79–95` calculates stages principally from aggregate marks. The results structure can carry missed specification points, but the stage calculation does not require success on each of them.

The Radioactivity star in screenshot 11 includes activity, half-life definitions and calculations. A student may be good at calculations while misunderstanding what activity measures.

The current threshold can conceal that distinction.

**Change it.** Require evidence from each essential specification point before declaring a star secure. Keep the total result but identify a specific gap underneath it. A good student should receive targeted practice rather than a complete repeat.

### 3.8 The early-stop rule can abandon a recoverable check

**Confirmed. Needed before January student use.**

Screenshot 13 and `LK/questions/mark.js:280–281` stop after two wrong answers at the beginning.

For a ten-question check with a 40% or 45% threshold, eight correct answers remain available. Passing is still entirely possible.

A weak student may have made two slips, encountered two unusually difficult questions or misunderstood just one specification point.

**Change it.** Offer a short worked example after two errors and allow the student to continue. Stop automatically only when there is a defined educational reason. Record an incomplete diagnostic separately from a failed full check.

### 3.9 Numerical marking is inconsistent across the website

**Confirmed. Needed before January student use.**

The core skills parser in `LK/skills/skills.js:40–49` removes any trailing letters and several unit characters. A correct numerical value accompanied by an incorrect unit can therefore pass. It also accepts a relative difference of 0.5%.

The main question marker in `LK/questions/mark.js:164–180` handles units separately but lowercases unit symbols. This loses physically important distinctions in SI notation.

Real examples include the speed question S2-06 in `data/questions/forces.json:3941` and the charge question S13-09 in `data/questions/electricity.json:1682`.

**Change it.** Use a shared numerical marking library. Accept recognised alternative spellings and equivalent units deliberately. Preserve case where it changes meaning. Distinguish exact readings, rounding, significant figures and experimental tolerances.

### 3.10 The teacher dashboard overinterprets some evidence

**Confirmed. Needed before January student use.**

The warning “Marks their own answers high” in screenshot 27 compares results from self-marked examination questions with those from automatically marked examination questions.

`hub/script/Code.js:316–323` requires at least ten marks of each and a difference of 20 percentage points.

These may be completely different kinds of question. A pupil might genuinely be stronger at written explanations than numerical calculations.

**Change it.** Call this “Self-marked and automatically marked results differ”. Show sample sizes and the actual questions. Reserve conclusions about marking accuracy for answers independently marked twice.

Similarly, a lowered target warrants a conversation. It should not automatically be treated as a problem.

### 3.11 The rocket risks turning preparation into administration

**Confirmed. Needed for the demo.**

Screenshot 09 requires activities including rating every star, finding a specification point, using a calculator and setting revision times. Some have little connection with learning physics.

The requirement to try a core skill rung also contradicts `docs/standards/core-skills.md:21`, which says skills should not build the rocket or delay launch.

I disagree with requiring a new student to rate an entire course before progressing. Students who know least are often least equipped to judge their own knowledge.

**Change it.** Build the rocket through a small number of authentic learning actions. Let the rest become optional discoveries. Confidence ratings can accumulate naturally as students visit topics.

### 3.12 The story is beginning to crowd out the task

**Confirmed. Demo polish, then January improvement.**

Screenshots 02–04 combine a recommendation, guidance, alternatives, three further warnings, eight plinths, progress statistics, navigation and the illustrated scene.

A student who is already behind receives several indications of failure immediately. The heading “Rescue Detection and background radiation” is also awkward English.

**Change it.** Put the task first in natural language. For example, “Review background radiation”, followed by “Five questions · About six minutes”. Make the other concerns available under one expandable heading.

Retain the scene. Give it more room to breathe.

### 3.13 The simulations risk teaching students to watch

**Confirmed presentation, educational risk. January improvement.**

Screenshot 16 has a good physical model, adjustable variables and linked graphs. It also has an enormous control surface, eleven experiment selectors and explanatory text beside the animation.

The instruction says to press Start while the visible button says Pause.

`LK/sims/lab-results.js:1–12` sensibly distinguishes first-time correct answers and requires several questions before contributing evidence.

**Change it.** Introduce a prediction before important experiments. Ask students to choose a graph, commit to an outcome, run the experiment, and explain any discrepancy. Make the instructional text respond to the current simulation state.

### 3.14 The student can see the machinery of development

**Confirmed. Needed for the demo.**

Screenshot 25 includes “Content ready, screen or link to build”, “Written” and “Linked”. Screenshot 19 discusses placeholder artwork. Screenshot 22 contains an instruction for inserting the eventual extract. The rocket heading overlaps in 09.

**Change it.** Create a separate demonstration route containing only finished student-facing screens. Keep the development catalogue, status map and simulated profiles available to staff behind a separate entry point.

---

## 4. The process

### What helps

The project has several practices I would retain.

- One owner per file reduces accidental interference.
- John's correction register captures mistakes that would otherwise recur.
- The question generators separate much of the content from the interface.
- The shared star calculation is a sound architectural decision.
- Independent review is particularly valuable when several AI assistants are producing large volumes of work.
- The staged demonstration students are an effective way of reviewing different states.

`tools/questions/build_topic.py:1–10` and `tools/questions/test-questions.js:1–20` show a promising reproducible approach to content creation and checking.

### What wastes effort

**Too much of the project's memory is now prose that every new assistant must reconstruct.**

`docs/standards/common.md:8–14` requires a considerable reading list before work starts. `HANDOVER.md:3` and `docs/workstreams.md:3–7` describe overlapping arrangements for authority and precedence.

There are already incompatible instructions about launch, early stopping and review timing.

The correction register also gives substantial weight to relatively minor presentation details. These matter, but an incorrectly awarded physics mark deserves much more attention than a misplaced decorative symbol.

### What is most likely to go wrong

**Several individually successful strands will produce an unsuccessful combined release.**

`docs/workstreams.md:51,125` instructs parallel assistants to push changes directly to `main`, relying partly on separate ownership.

File ownership prevents some editing conflicts. It cannot prevent a change to a result format, a star rule, a student profile or a route from silently changing the behaviour of another strand.

The current screenshots also show different versions of Home and different interpretations of progress. There is a danger of repeatedly perfecting screens that will never become the version students actually use.

### What I would change

1. **Appoint one release owner.** This person or assistant owns the complete student journey and decides what enters the demonstration and pilot.
2. **Use branches and reviewed integration.** Keep a stable release version available throughout development. Generate and check derived files automatically.
3. **Replace repeated handovers with one current specification.** Give every significant decision an ID, owner, date, affected components and acceptance test. Archive superseded decisions.
4. **Make reviews proportionate to risk.** A new marking engine needs independent mathematical checks. A minor colour change needs a focused visual check.
5. **Record defects centrally.** Include severity, reproduction steps, owner, evidence of repair and a regression test where possible.
6. **Require a real student journey before declaring a feature complete.** Start signed in, do the work, save it, reopen it, then inspect the teacher view.
7. **Separate John's jobs.** John should approve the teaching, examination interpretation and important product decisions. He should spend very little time correcting repeated technical and formatting errors.

The instruction to repeat independent review until every fault is cleared, in `docs/standards/core-skills.md:28–30`, is well intentioned. Taken literally, it encourages endless polishing. Use release-blocking criteria and a prioritised backlog instead.

---

## 5. What to cut or delay

| Priority | Decision |
|---|---|
| 1 | Delay completion of all eight topics if that is necessary to establish one thoroughly dependable student experience. |
| 2 | Delay additional books, quote sets, artefacts, destination visits and the finale. |
| 3 | Simplify the launch requirements and defer elaborate rocket construction. |
| 4 | Delay sophisticated automated planning. A reliable choice of 10, 20 or 30 minutes is sufficient initially. |
| 5 | Delay detailed teacher analytics until the underlying measurements are trustworthy. |
| 6 | Delay additional simulation breadth while existing simulations need mobile and teaching improvements. |
| 7 | Stop maintaining competing versions of Home except where they serve a clear testing purpose. |

I would protect the initial galaxy experience, one excellent simulation, the core teaching sequence, exam practice, reliable saving and the teacher's ability to identify genuine learning gaps.

**The February target should be conditional on pilot evidence.** The existence of content for a topic does not establish that the topic is ready to teach.

---

## 6. New ideas, best first

### 1. Introduce an independent exam evidence measure

For every star, display the distinction between practice success, later recall and performance on unseen examination questions.

A student might have completed a successful check yesterday while still having no independent examination evidence. That is useful information for both teacher and student.

### 2. Build a personal mistake collection

Automatically record the misconception behind each significant error.

A student might repeatedly confuse mass number with neutron number, omit an initial scale value or calculate displacement rather than distance. Return to the same misconception several days later using different physics.

This could become the most educationally valuable feature in Cosmos.

### 3. Give returning students a recovery session

After a long absence, offer a manageable ten-minute session containing one familiar success, one important overdue review and one new task.

Avoid greeting a returning pupil with a galaxy apparently full of failures.

### 4. Give teachers a five-minute starter

Allow a teacher to select the three most widespread misconceptions in a class and generate an anonymous classroom starter from reviewed questions.

This would give Cosmos a regular place in ordinary teaching, as well as independent revision.

### 5. Introduce a prediction–experiment–explanation sequence

Use the simulations to reveal misconceptions. Let pupils predict what happens when mass doubles or acceleration becomes negative, then compare their prediction with the model.

### 6. Measure whether Cosmos improves examination performance

Use two comparable sets of unseen questions before and after a pilot. Include a delayed assessment. Compare improvement by starting ability and record how much students actually used the website.

Do not use increasing star counts as the main evidence that Cosmos works.

---

## 7. If I could change only five things

### Before 5 January

1. **Correct misleading progress terminology and guided marking.** Staff must be able to trust what the demonstration claims.
2. **Create one rehearsed, dependable demonstration journey.** Remove unfinished screens and prepare a resettable fallback.
3. **Show genuine integration.** Complete a task as a pupil and demonstrate the corresponding saved result in the teacher view.
4. **Repair the mobile entry journey and obvious visual defects.** Be candid about simulations and other unfinished phone layouts.
5. **Freeze the demonstration version several days beforehand.** Resolve the rights position for everything being shown or distributed.

### Before students use it

1. **Verify sign-in, privacy, saving, recovery and account separation on school equipment.**
2. **Independently validate the marking and progression rules**, including deliberately misleading answers and Double Award filtering.
3. **Make every route offered to pilot students usable on phones and school laptops.**
4. **Complete one dependable educational sequence**, including revisiting a weakness and attempting an unseen examination question.
5. **Run a supervised pilot with a mixed group of pupils**, observe them without coaching, fix the major problems and establish a support and feedback procedure.

### Suggested staff demonstration

I would spend approximately eight minutes demonstrating one student's experience.

| Time | Demonstration |
|---|---|
| 1 minute | Show the opening, Earth and the purpose of the galaxy. |
| 2 minutes | Start an overdue review and reveal a genuine misconception. |
| 2 minutes | Teach the missing idea through a worked example or simulation. |
| 1 minute | Attempt an exam question and inspect why a mark is lost. |
| 1 minute | Show the saved evidence and teacher view. |
| 1 minute | Reveal the developed galaxy, switch story mode off and explain the pilot. |

The strongest ending is a teacher seeing a learning problem that they could act upon tomorrow.

---

## 8. Separate review — Read the scale, rung 8.3

### Overall judgement

This is a good lesson with a particularly strong structure. I would use it as the basis for other skills lessons **after correcting the marking, feedback and mobile layout**.

The mathematical readings visible in the supplied examples are correct. The deliberately incorrect worked answers are generally credible.

### Numbered fault list

#### 1. Blocker — Incorrect units can receive credit

**Evidence:** `lesson-1470-07-doit`, `lesson-390-11-test-q1`, `LK/skills/skills.js:40–49`.

The numeric parser strips arbitrary trailing unit text. A pupil can enter the right number with the wrong physical unit and be credited.

**Fix:** Accept a bare number when the unit is supplied beside the box. If a unit is typed, check that it is valid for the question. Reject incompatible units with an explanation during Learn.

#### 2. Blocker — An unanswered test question can be submitted and the pupil locked out

**Evidence:** `lesson-1470-12-test-later`, `lesson-1470-13-test-result`, `skills.js:210–223,279–288`.

Question eight has no selected answer, the Finish button is available, and the result records “no answer”. A failed attempt then invokes the next-day restriction.

A deliberate blank is reasonable in an examination. An accidental blank in a short skills assessment should be preventable.

**Fix:** Warn about unanswered questions before finishing. Permit the pupil to return to them. Keep the intended spacing between completed attempts.

#### 3. Must fix — Spot the error asks an ambiguous question

**Evidence:** `lesson-1180-05-spot`, `lesson-1470-05-spot`, `lesson-390-12-test-later`, `rung-8-3.js:87–111`.

“Which line has the error?” is ambiguous when later lines also contain incorrect numerical statements.

This conflicts with correction Q5.

**Fix:** Ask “Which line contains the first mistake?” Retain the existing carried-error labels. The implementation already has information about which subsequent lines follow from the initial mistake.

#### 4. Must fix — The phone lesson spends too much space on navigation

**Evidence:** `lesson-390-01-rule` through `lesson-390-06-spot-answered`.

The teaching content begins approximately two-thirds of the way down the first screen. The course heading, student details, horizontal lesson navigation, lesson title, specification text, mode selector and five steps compete for space.

The worked example cannot be seen with its working on the initial screen.

**Fix:** Collapse the general website header during a lesson. Use a compact lesson selector and show the current step with a progress indicator. Keep the graph and current action together whenever possible.

#### 5. Must fix — The result gives a weak pupil too little help

**Evidence:** `lesson-1180-09-doit-score`, `lesson-1470-09-doit-score`, `lesson-390-09-doit-score`.

After zero out of five the pupil receives “Try Do it again”.

Repeating a method they do not understand is unlikely to remedy the underlying difficulty.

**Fix:** Identify the first unmastered operation. Offer a short targeted example followed by an easier question. Keep the full independent retry available.

#### 6. Must fix — The independent test can be bypassed as evidence of mastery

**Evidence:** `lesson-1470-10-test-start`, `skills.js:9,198–215,273,285`.

Four out of five in Do it earns a pass. The separate Test requires seven out of eight. Do it includes immediate corrective working, while Test withholds it.

These are different strengths of evidence.

**Fix:** Record completion of guided practice and success in an independent test separately. A strong pupil should retain the ability to take the test immediately.

#### 7. Must fix — Different screen widths generate different levels of practice

**Evidence:** `lesson-390-02-howto`, `lesson-1470-02-howto`, `rung-8-3.js:34,142–145`.

The phone example divides the major interval into five gaps. The laptop divides it into ten. The generator restricts narrow screens to five-gap scales for relevant questions.

Both examples are mathematically correct. A phone-only pupil is nevertheless receiving a narrower range of scale-reading experience.

**Fix:** Preserve ten-gap examples on phones. Allow the graph to expand or provide a larger graph view. Use the same assessed question distribution across devices.

#### 8. Must fix — Too little preparation for the hardest tasks

**Evidence:** `lesson-1470-02-howto`, `lesson-1470-13-test-result`, `rung-8-3.js:63–83,149–150`.

The worked example teaches one horizontal scale. Independent practice and Test introduce two-axis graphs and an oscilloscope trace.

Reading an oscilloscope additionally requires identifying one complete cycle. A pupil can understand scale divisions and fail because they do not understand waves.

**Fix:** Include worked examples of both harder representations during Learn. Alternatively, assess identifying a period in the waves material and assess scale reading separately.

#### 9. Must fix — Corrective feedback is sometimes too compressed

**Evidence:** `lesson-1470-04-recognise-answered`, `lesson-1470-06-spot-answered`.

“Not yet: C” and “Not yet: line 4” are less useful than a direct explanation of the misconception.

The additional explanation is good, but it is visually secondary and can extend below the screen.

**Fix:** Lead with the reasoning. For example, “You counted two large intervals. Use the distance from 0 to 20.” Show the corrected calculation beside the original graph.

#### 10. Must fix — The written rule is imprecise

**Evidence:** `lesson-1180-01-rule`, `lesson-390-01-rule`.

“One small square = one big square ÷ number of small squares” does not explicitly distinguish the physical grid from the quantity represented. It could also be interpreted as counting all small squares in a two-dimensional square.

**Fix:** Use:

> **Value of one small division**  
> Find the difference between two neighbouring numbered marks. Divide by the number of equal gaps between them.

Keep “Count the gaps, not the lines.” It is memorable and useful.

#### 11. Polish — Graphs could use the available desktop space better

**Evidence:** `lesson-1470-05-spot`, `lesson-1470-07-doit`, `lesson-1470-11-test-q1`.

Several graphs occupy approximately half the available working panel. This falls short of F4 in the correction register.

**Fix:** Increase the graph width where there is room, or put concise working alongside the graph. Do not enlarge the entire panel solely to fill space.

#### 12. Polish — Some answers and controls fall just below the laptop viewport

**Evidence:** `lesson-1180-07-doit`, `lesson-1180-08-doit-wrong`, `lesson-1180-11-test-q1`.

The control is clipped by the visible bottom edge in these captures.

**Fix:** Reduce non-teaching vertical padding and keep answer and submit controls together. After feedback, position the page so the explanation is visible without hiding the relevant figure.

#### 13. Polish — The rule on significant figures needs an exception

**Evidence:** `lesson-1470-02-howto`, `docs/standards/core-skills.md:19`.

The written standard requires at least three significant figures unless otherwise stated. The example gives 0.8 A.

I would change the standard here. Reporting 0.800 A may imply unjustified precision for a scale-reading question.

**Fix:** Require precision appropriate to the scale or the examination question. Retain sufficient precision in intermediate calculations.

### Independent check of the visible scales

I checked the numbered intervals, subdivisions and marker positions in the supplied lesson screenshots.

| Screenshot | Reading or calculation | Finding |
|---|---|---|
| 1180 and 1470, How to | 0.5 ÷ 10 = 0.05 A. P is six small gaps beyond 0.5 A, giving **0.8 A**. | Correct. |
| 390, How to | 0.5 ÷ 5 = 0.1 A. P is three gaps beyond 0.5 A, giving **0.8 A**. | Correct. |
| 1180 and 390, Recognise | 50 ÷ 10 = **5 Hz**. | Correct. |
| 1470, Recognise | 20 ÷ 5 = **4 cm**, option C. | Correct. |
| 1470, second Recognise graph | 100 ÷ 10 = **10 N**. | Correct scale. |
| 1180, Spot the error | 2 ÷ 5 = 0.4 A. P is **5.6 A**. | Line 1 is deliberately wrong. |
| 1470, Spot the error | 2 ÷ 5 = 0.4 cm. P is **2.4 cm**. | Line 4 is deliberately wrong. |
| 390, Spot the error | 1 ÷ 5 = 0.2 A. P is **2.4 A**. | Correct marker position. |
| 1180, Do it | 10 ÷ 5 = **2 J**. | Correct feedback. |
| 1470, Do it | 200 ÷ 10 = **20 J**. | Correct feedback. |
| 390, Do it | 50 ÷ 5 = **10 kPa**. | Correct feedback. |
| 1180, Test question 1 | 100 ÷ 10 = **10 Hz**. | Correct result. |
| 1470, Test question 1 | 50 ÷ 10 = **5 g**. | Correct result. |
| 390, Test question 1 | 20 ÷ 5 = **4 Hz**. | Correct result. |
| 1180, Test question 8 | 50 ÷ 5 = 10 °C. P is **80 °C**. | Correct scale and marker. |
| 1470, Test question 8 | 10 ÷ 5 = 2 g. P is **22 g**. | Line 1 is deliberately wrong. |
| 390, Test question 8 | 2 ÷ 5 = 0.4 A. P is **5.6 A**. | Line 1 is deliberately wrong. |

I cannot independently verify the numerical answers listed for unseen graphs in the results screens. Their source graphs are not shown.

### What the lesson gets right

The arrows reach the scale and the axis titles are centred with appropriate units. The calculations in the worked examples align on the equals signs. The lesson has genuine mathematical progression. The incorrect options generally represent plausible mistakes. The independent test does not visibly provide hints.

The expanded test results retain the graph and show the working. That is particularly worthwhile.

**Keep the five-stage lesson structure. Correct the weaknesses before reproducing it across the remaining skills.**

---

## 9. What I couldn't check

This was a read-only review of the supplied repository and screenshots. I inspected executable source, question pools, exam records, marking logic, progression rules and project documentation. I did not alter files or consult the web.

The following remain unverified.

- **Running behaviour.** Node.js was unavailable, so I could not execute the complete JavaScript question test suite or run a browser-based integration test.
- **Every question and numerical variant.** I sampled real content and examined its generation and marking mechanisms. I have not independently solved all 2,994 items.
- **Deployment and privacy.** I could not inspect the live Google deployment, school permissions, actual spreadsheets, backup arrangements or simultaneous classroom use.
- **Examination transcription and rights.** I could not compare every extracted question with the original paper or establish the permissions held by the school.
- **Complete accessibility.** Keyboard navigation, screen readers, colour contrast, enlarged text and real touch interaction require direct testing.
- **Educational effectiveness.** The supplied students are fictional. There is no classroom outcome evidence here establishing improved examination results.

These limitations are important. The review identifies confirmed defects and credible risks. It cannot certify readiness for real pupils.

---

**My central recommendation to John:** keep the ambition, but narrow the next release. Cosmos already has a compelling identity and an unusually good educational foundation. Establish that it teaches accurately, remembers pupils' work reliably and helps them answer unfamiliar examination questions. Once those three things are demonstrated, the galaxy becomes a powerful reason to return to something genuinely worth using.