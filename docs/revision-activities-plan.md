<!-- Copy of the 'Revision activities' tab of the design doc https://claude.ai/artifact/4XvHbxJCKqaGNwV9zpKqVX (copied 16 Dec 2026). The doc is the master; the two diagrams are only in the doc. -->

# Revision activities

## Recommendation

Give every star a short **learning loop** (check, fix, check again later), not a quiz button. Quizzes are how the hub *measures* learning; the learning itself happens in worked examples, explanations, misconception tasks, sims and exam questions. Stars light only from evidence the student could not have farmed, and rewards pay for stars rescued and kept, never for quizzes taken.

Five rules carry the design:

1. **Check first, study second.** A fading star opens with a 4-question check on that star only. The result decides what comes next, so strong students skip re-study and weak students get help before more questions.
2. **Fix with learning activities, matched to the error.** Missed a calculation: worked example, then a faded example. Fell for a misconception: a "which is right?" refutation task. Can't explain a process: an explain-it prompt against model points. Needs to see it: the sim.
3. **A fix sticks only after a second look the next day.** A quiz straight after re-study measures short-term fluency, not memory. So a pass straight after a fix relights the star at once, but it fades again within 24 hours until a fresh Star check the next day confirms it.
4. **Nothing to gain from bright stars.** Once a star is bright and not due, more quizzes on it change nothing and earn nothing. The hub says so and points to what is due.
5. **Mix it up weekly.** One optional cumulative "expedition" per arm per week interleaves its stars with exam-style questions.

## What the hub has and what is missing

The hub already has six strong ways to **practise and prove** knowledge, but almost nothing for **learning or relearning** it. Sims are the closest thing, and they suit some stars only, so they cannot be the whole answer.

| Already planned | What it is, in research terms | Role in the loop |
| --- | --- | --- |
| Confidence rating (5 levels in red, amber, green bands, over time) | Self-assessment; feeds calibration | Shown beside evidence, never lights a star |
| Quizzes (MCQ, short answer) | Retrieval practice | The Star check |
| Simulations and their quizzes | Guided inquiry plus retrieval | Repair for hard stars; sim stars as now |
| Core skill builders | Practice of procedures (units, rearranging, graphs) | Repair for calculation errors; worked and faded examples fit here |
| Exam skill builders | Modelling of command words and mark schemes | Stretch once a star is bright |
| Exam questions (auto- or self-marked) | Transfer and independent practice | Stretch, expeditions, teacher evidence |

**Missing: the learning step between a wrong answer and the next try.** The new activities below fill it: Key idea card, Worked then faded example, Explain it, Which is right?, Spot the error, Plan the practical, and the offline Blank page and Draw it tasks. They are short (2-6 minutes), tied to one star, and chosen by the hub from the error the student just made. Worked and faded examples can live inside the core skill builders rather than as a separate area.

## What the research says

Retrieval and spacing have the strongest evidence, but the science-specific guidance adds three things quizzes alone miss: tackling misconceptions, modelling with worked examples, and building self-regulation.

| Strategy | Evidence | Key source | What it means for the hub |
| --- | --- | --- | --- |
| Practice testing (retrieval) | High | Dunlosky et al. 2013; EEF Secondary Science rec. 4 | Short checks are the main measure and a strong learning tool, but only with feedback |
| Distributed (spaced) practice | High | Dunlosky et al. 2013; Learning Scientists | The fading curve schedules reviews; no cramming one star |
| Successive relearning | High | Rawson and Dunlosky 2022 | Missed items return in the same session until right once, then again on later days |
| Interleaving | Moderate (strong for maths-like problem choice) | Dunlosky 2013; Rohrer and Taylor 2007 | Star checks stay on one star; mixing happens in topic reviews (expeditions) and across a session's stars |
| Worked and faded examples | Strong for novices | Sweller; Renkl and Atkinson 2003 | Calculations start from a full model, then steps disappear; drop the model once secure (expertise reversal) |
| Self-explanation, elaborative interrogation | Moderate | Chi et al. 1989; Dunlosky 2013 | "Explain why" prompts against model points, after a worked example |
| Addressing misconceptions | Strong in science | EEF Secondary Science rec. 1; refutation-text research | Two-tier "which is right?" items; wrong answers get a refutation, not just the right answer |
| Erroneous examples (spot the error) | Moderate, best after correct examples | Große and Renkl 2007; McLaren et al. 2016 | Spot the error tasks in five formats; pair with a correct worked example first |
| Confidence plus feedback (hypercorrection) | Moderate | Butterfield and Metcalfe 2001 | Confident errors are the most fixable, so ask confidence and flag them |
| Metacognition (plan, monitor, evaluate) | High, low cost | EEF Metacognition guidance | Predict a score, compare with the result, plan the next session |
| Daily, weekly and monthly review; \~80% success | Strong (classroom) | Rosenshine 2012 | Today list, weekly expedition; pitch checks so most students get most right |
| Guided sims, predict-observe-explain | Good when guided | Wieman et al. 2008; White and Gunstone 1992 | Sims set a prediction first; unguided play is not revision |
| Purposeful practical work | Moderate | EEF Secondary Science rec. 5 | Practical-planning tasks tied to the spec's practical points |
| Dual coding, concrete examples | Moderate | Learning Scientists | Draw-it tasks (circuits, ray and force diagrams), real-world examples |
| Rereading, highlighting, summarising | Low | Dunlosky 2013 | Never offered as revision; key-idea cards are short and followed by a check |

## The activity menu

Eleven activities cover learning, retrieval and exam skill. Only marked, fresh answers light stars; the rest are the learning that makes those answers possible.

| Activity | What the student does | Research basis | Offered when | Lights a star? |
| --- | --- | --- | --- | --- |
| Star check | Unseen questions on that star only: about 10 the first time it is lit (two or more per spec point), 4-6 on later reviews (one per spec point); mixed formats (MCQ, numeric entry, label, order steps); confidence on each | Retrieval, hypercorrection | A star is due or fading; start of every fix | Yes, if fresh and not straight after re-study |
| Key idea card | Reads the star's Key idea and What this means (already drafted), then closes it and answers one recall question | Rosenshine small steps | Before a worked example, after a poor check | No |
| Worked then faded example | Studies a full worked calculation, then completes two versions with steps missing (last step, then two steps); equation sheet shown | Worked examples, fading | Missed calculation items; first time on a star with equations | No (practice); marked for feedback |
| Explain it | Types a 2-3 sentence answer to a why/how prompt, then ticks which model points it contained | Self-explanation, elaborative interrogation | After a worked example; missed explanation items | No (self-checked) |
| Which is right? | Two-tier misconception item: pick an answer and a reason; a wrong pick shows a short refutation ("Many people think... but...") | Misconception research, EEF rec. 1 | Missed misconception items; confident errors | Counts inside a Star check |
| Spot the error (core activity) | Finds and fixes the mistake in one of five formats: a flawed worked calculation (wrong rearrangement, unit, power of ten), a wrong explanation, a mislabelled diagram (circuit, ray, force), a misconception statement, or a wrong graph (axes, gradient, line of best fit). Taps the faulty line or part, picks what is wrong, then writes or picks the correction | Erroneous examples (Große and Renkl 2007; McLaren et al. 2016), misconception research; works best once the student has seen a correct model | Patch route after a worked example; the hub reuses the student's own common errors; also good as a Bright-star stretch | Yes when fresh: locating the error and choosing the fix are auto-marked, so items can sit inside a Star check |
| Sim lab | Makes a prediction, runs the sim, explains the difference; the sim's questions are scored | Guided inquiry, predict-observe-explain | Stuck after a fix; star has a sim; sim story unlocks | Yes, by the sim star rule (best attempt) |
| Plan the practical | Orders method steps, names variables, picks equipment, spots an error, reads a results table | Purposeful practical work, EEF rec. 5 | Stars that include practical spec points | Yes (auto-marked parts) |
| Exam question | Past-paper style questions with command words; short parts auto-marked, long answers self-marked against the mark scheme or teacher-marked | Transfer, Rosenshine independent practice | Star is bright (stretch); weekly expedition | Auto or teacher-marked parts only |
| Blank page / draw it (offline) | 3 minutes writing everything they know, or drawing the circuit, ray or force diagram; compare with the key idea card | Free recall, dual coding | Suggested at the start of a session | No (suggested, not tracked) |
| Expedition | Topic review: about 40 minutes across one arm, mostly exam questions plus our own spec-point questions, no hints, mixing its stars, sub-topics and spec points (see Review timing) | Cumulative review, interleaving | Once a topic has been taught and its stars lit; optional, once per arm per week | Yes; also counts as a review for every star it covers |

A **weekly reflection** sits alongside the menu: before each check the student predicts their score (one tap), and on Fridays the hub shows prediction versus result and asks them to pick next week's three stars (EEF plan, monitor, evaluate).

## Fading star flow

A fading star moves from retrieval to learning and back to retrieval, and a fix only sticks once the star passes again the next day.

*Diagram: A fix only sticks after a second Star check the next day (Fading star flow · check, fix, delayed check)*

The first check costs a strong student under two minutes, so nobody re-studies what they already know. The next-day Star check is the anti-cramming rule: re-reading then quizzing at once feels like knowing (fluency), but only recall after a gap predicts the exam. It is never shown as a wait or a penalty. The star relights straight after a passed fix and simply fades again within 24 hours, with a friendly line such as "Lit! One more look tomorrow keeps it bright." Successive relearning sits inside both fix routes: a missed item comes back later in the same session until answered correctly once, then again in the next-day Star check.

**Check length and mixing (decided by John, Wed 16 Dec).** *Changed by John on Thu 24 Dec: the ten-question check is in the star's simulation, and a five-question quick check comes afterwards (docs/decisions.md).* Star checks use questions from that star only. The first Star check that lights a star from dark has about 10 questions, at least two per spec point, because the questions are quick and a first pass needs to be thorough (decided by John, Wed 16 Dec). Review Star checks on a star that has been lit before are shorter: one question per spec point, 4 to 6 in all. Either kind stops early once a pass is no longer possible, going straight to the fix. It passes at the target grade's pass mark with every point answered correctly at least once. Mixing topics belongs in topic reviews (expeditions) once a topic is taught and lit, and these lean on exam-style questions. A session still visits stars from different topics one after another, which keeps some of the benefit of mixing without muddling a single check.

## Review timing (proposal)

Recommendation: each star climbs a ladder of growing gaps, the hub offers at most 2 Star checks a day, and as the exams near, exam practice takes over as the main way stars stay lit. A student never logs in to a pile of overdue stars.

### 1. Growing gaps per star

| Step | Gap until the next Star check | How a star gets here |
| --- | --- | --- |
| Rescue | 1 day | Rescue: the star failed a Star check (or a weak exam result queued it), the student did a fix, then passed a Star check that same day. It relights at once with a 1-day gap (the 24-hour fade); passing again the next day completes the rescue and earns the rescue reward |
| 1 | 7 days | First lit, or confirmed the day after a rescue |
| 2 | 14 days | Passed at step 1 |
| 3 | 30 days | Passed at step 2 |
| 4 | 60 days | Passed at step 3 |
| 5 | 90 days (longest) | Passed at step 4 |

- **A pass moves the star up one step.** A pass with every question right on an overdue star moves it up two, because remembering after a long gap is strong evidence.
- **A near miss keeps the same step.** A fail starts a fix, then the Rescue step, then step 1.
- **Other evidence counts as a review.** A strong result on exam questions, a sim quiz or a topic review that covers the star moves it up the ladder too, so students don't repeat a Star check on something they've just shown they know.
- **The ladder is the same for every target grade**, because forgetting doesn't depend on the target.

The 7/14/30/60 gaps are John's original influence rule; 90 days is added so a star learned early isn't checked every 2 months right up to May.

### 2. Never a pile on login

- **Home suggests 2 Star checks a day** (1 in the exam weeks). This is only what Home puts forward: a "Keep going" button always lets a student relight more, and every extra check on a due or fading star counts fully. Checks on stars that are bright and not due are practice only, as before. Home never shows a count of what is waiting.
- **Due windows, not due dates.** Each review can happen any time from a little before to a little after its date (about 15% of the gap either side), and the hub spreads reviews across days so no day is crowded.
- **Most at risk first.** When more stars are due than the cap allows, the hub picks by how far past their gap they are, then weakest evidence, then stars from different topics.
- **Topic reviews clear a backlog.** When 4 or more stars in one arm are due, the next step offers that arm's topic review instead of separate checks; it counts as a review for every star it covers.
- **Fading is gentle on the map.** A star past its date dims slowly over days, not overnight, and only the stars in today's queue show "Needs a look".
- **Coming back after a break** (holidays, illness): the backlog is spread over the next 1-2 weeks at the daily cap, most at risk first, and the gaps restart from where each star was, not from zero.

### 3. Shift towards exam practice

The hub reads the first physics paper date from the planner. Until a date is entered it uses the normal phase.

| Phase | When | Star checks | Main next steps |
| --- | --- | --- | --- |
| Learning | Until 10 weeks before the first physics paper | Ladder as above, cap 2 a day | Fixes, Star checks, sims, some exam questions |
| Run-in | 10 to 4 weeks before | Gaps are trimmed so every lit star is checked once in this window; cap 2 a day; topic reviews preferred | Topic reviews and exam questions, mixed across topics |
| Exam weeks | Last 4 weeks | No scheduled Star checks. A star is rechecked only when exam practice shows a weakness on it ("as required"); cap 1 a day | Exam questions and timed paper sections; fixes for what they reveal |

In the exam weeks, exam questions keep stars lit: every exam question is tagged to its stars, so a good answer counts as a review, and a poor one queues that star's Star check and fix. Higher targets get more 6-mark and multi-step questions in this phase.

### 4. Where this sits in the next-step rules

Priority 2 (fading stars) becomes "today's Star checks, up to the cap". Once the cap is used, Home moves on to the next rule (rating checks, fixes, stretch). In the exam weeks, priority 6 (exam questions) moves up to priority 2.

### 5. Topic reviews and past papers count as reviews

A **topic review** reviews a whole arm in one sitting instead of star by star, and it is built mostly from exam questions, so exam practice refreshes stars instead of competing with them.

|  | Star check | Topic review | Past paper or paper section |
| --- | --- | --- | --- |
| Covers | One star, one question per spec point | One arm: every lit star at least once | Whatever the paper covers, across arms |
| Questions | Short, star-only, 4-6 | A harder challenge than a Star check: mostly exam questions (application), plus our own questions that check each spec point directly; one own question per spec point plus about twice as many marks from exam parts; no hints; mixed order | Real or practice paper parts, each tagged to its stars |
| Length | About 5 min | About 40 min | 45 min section to a full paper |
| Marking | Automatic | Auto-marked parts at once; written parts self-marked point by point against the mark scheme | Same as topic review; teacher-marked mocks count fully |
| Offered when | A star is due (cap 2 a day) | Always available for any arm, finished or not. Home suggests it when 4 or more of an arm's stars are due, and prefers it in the run-in | Run-in and exam weeks, or when set by the teacher |

**How results map to stars.** Every question part is already tagged to spec points, and so to stars. After a topic review or paper, each star it covered is judged on its own parts:

- **At or above the target's pass mark:** counts as a review. The star moves up the ladder (or relights if it had faded).
- **Below the pass mark:** the star is queued for a Star check and a fix on a later day, within the daily cap, so one bad paper never floods Home.
- **Too few marks on a star to judge** (under 3 marks): no change.

**Self-marked answers.** These count as reviews for stars that are already lit, because ticking against the mark scheme point by point is honest enough for a refresh and is itself good practice. They can't light a star from dark on their own. If a student's self-marks run well above their auto-marked results on the same stars (the exam hub's honesty check), their self-marks stop counting until a teacher has moderated them. Teacher-marked mocks always count fully.

**A topic review can light stars, not just refresh them.** Because it is always available, a student who already knows a topic can take it instead of working through one Star check at a time. It is deliberately a much harder, more intense exercise than Star checks (decided by John, Wed 16 Dec), so it is no shortcut. Its questions are a mix (decided by John, Wed 16 Dec): mostly exam questions, which test whether students can apply the physics, plus some of our own questions that check each spec point directly. Split (decided by John, Wed 16 Dec): one of our own questions per spec point, plus about twice as many marks from exam parts (including multi-step or explain parts), no hints, about 40 minutes. To light a star from dark, those marks must be auto-marked or teacher-marked (self-marked parts refresh only). Each star that passes at the target's pass mark lights; the rest are queued for Star checks and fixes. The fresh-question rule still applies, so retaking it the same week draws different questions.

**Timer (decided by John, Wed 16 Dec).** The app gets one timer, used the same way everywhere. It is compulsory in topic reviews and optional for exam questions. Students set their own extra time with an "I get extra time" box in their profile, with no teacher approval (decided by John, Wed 16 Dec). Also decided: about 1 minute per mark (replaced on 24 Dec by the real papers' ratio, about 1.1 minutes a mark); extra time adds 25%; when time runs out, answers so far are submitted and unanswered parts score zero.

**Single exam questions count too.** A correct answer to a momentum question is a review of the momentum star. Marks on a star from exam questions add up over 7 days: once they reach 3 marks at the pass mark, the star moves up the ladder (or relights if it had faded). A 6-mark momentum question does this on its own; three 1-mark questions do it together.

## Evidence rules that stop quiz farming

A star's light should mean "this student can do it now, from memory, on questions they have not just seen". Eight rules protect that meaning.

| Rule | What it blocks | Detail |
| --- | --- | --- |
| Fresh items only | Memorising answers | A Star check never reuses an item the student saw in the last 14 days; calculation items use new numbers each time |
| Delay after re-study | Cramming then quizzing | A pass straight after a fix relights the star with a 24-hour review gap, so it fades again the next day unless a fresh Star check confirms it |
| Due stars only | Farming easy stars | A bright star that is not due can still be practised, but nothing changes and nothing is earned; the hub says "Bright until 12 Jan" and points to what is due |
| At most two counted Star checks per star per day (before and after a fix) | Retrying until lucky | Further attempts that day are practice; they feed successive relearning, not the star |
| Mixed formats, 4 options, two-tier | Guessing | Numeric entry, ordering and labelling sit beside MCQ; misconception items need answer and reason |
| Rapid-guess filter | Click-through | Answers under about 3 seconds on a question that needs reading are flagged and do not count |
| Stronger evidence wins | Quiz-only stars | Teacher-marked exams and auto-marked exam questions outrank quizzes; a weak exam result dims a star and alerts the teacher |
| Self-marked work never lights | Generous self-marking | Explain it and Blank page are learning, shown in the log, but never evidence. Self-marked exam answers can keep an already lit star lit (see Review timing), but can't light one from dark |

The confidence rating stays separate: it is shown beside the evidence so the gap between "I think" and "I showed" is visible, as already planned.

### Confidence ratings: star first, points when unsure (decided by John, Wed 16 Dec)

There is one confidence scale everywhere students rate (decided by John, Wed 16 Dec), with five levels shown in RAG bands:

| Level | Meaning | Band |
| --- | --- | --- |
| 1 | Not learnt yet | Red |
| 2 | Seen it but can't do it yet | Red |
| 3 | Can do it with notes or help | Amber |
| 4 | Can do it from memory | Green |
| 5 | Exam-ready | Green |

Students rate each star on this scale. Choosing level 3, or tapping "Not sure, show me the points", opens that star's spec points so each one can be rated on the same scale, and the star's level then follows from its point ratings. This catches stars that are strong on one point and weak on another without multiplying the taps for everyone. Quizzes still confirm or overturn ratings at either level, and point ratings give the next-step rules a sharper target for Check your rating and the fix activities.

### Target grade sets the bar (proposal)

**Replaced on 23 Dec:** the marks in this section are history. The current ones are in `docs/decisions.md`, "Lighting a star".

The student's target grade (one editable value, decided by John on Wed 16 Dec) moves the game thresholds in steps of 5 percentage points per grade, anchored on target 6, which keeps today's rules (Young at 40%, Bright at 70%). Real scores never change: the student and teacher always see the actual percentage.

| Target grade | Star lit (Young): every point at least | Bright: every point at least | Extra for Bright | Question mix when starting (recall / apply / multi-step or extended) |
| --- | --- | --- | --- | --- |
| 1-3 | 25% | 55% | none | 70 / 30 / 0 |
| 4 | 30% | 60% | none | 60 / 35 / 5 |
| 5 | 35% | 65% | none | 50 / 40 / 10 |
| 6 | 40% | 70% | none | 40 / 40 / 20 |
| 7 | 45% | 75% | one multi-step item right on that star | 30 / 40 / 30 |
| 8 | 50% | 80% | one multi-step or extended item right | 20 / 40 / 40 |
| 9 | 55% | 85% | one extended (6-mark style) item right | 20 / 35 / 45 |

Formula for the build: Young = 40 + 5 × (target − 6), Bright = 70 + 5 × (target − 6), each clamped to 25-55% and 55-85%.

What stays steady, and why:

- **The pass mark on a Star check rises only gently: 60% (targets 1-4), 70% (5-6), 80% (7-9), with every spec point right at least once.** A high success rate is what makes retrieval useful (Rosenshine), so the harder items for higher targets do most of the work, not a much higher pass mark.
- **Review gaps stay the same** (since 22 Dec: 1, 3 and 7 days, 1, 3 and 6 months, 1 year; see `docs/decisions.md`). Forgetting doesn't depend on the target.
- **Questions adapt after the start.** The mix in the table is only where a student begins; two strong checks in a row move them one step harder, two weak ones one step easier.

How the target changes the next step:

- **Targets 1-5: coverage first.** Unlit stars across all topics come before stretch, and exam questions start with low-mark items.
- **Targets 7-9: stretch earlier.** Exam questions and 6-mark items are offered once a star is Young, not only when it is Bright.
- **Rating ahead of the evidence** means a rating of 4 or 5 with results below that target's Bright line.

When the target changes, nothing earned is lost: rewards count stages ever reached. Stars are re-judged against the new bar at once, and a one-line note says what moved ("Your new target asks more: 6 stars need one more check to be Bright"). Lowering is flagged to the teacher, as the profile already does.

## Rewards that pay for learning, not quiz volume

Rewards follow the state of the galaxy and the student's improvement, never the number of questions answered. This fits the rewards plan as it stands; these rules make it farm-proof.

- **Count stars, not attempts.** Books, plinths and milestones already depend on stars lit (Young or Bright), which only the evidence rules above can change.
- **Rescues are the big moment.** A rescue = a star that failed a Star check, went through a fix, then passed again the next day. Rescues roll the semi-random surprise (as drafted) and get a short story-log line, so doing the learning, not the quiz, is what pays.
- **Surprise rolls only on due or new stars.** A strong result on a star that was not due rolls nothing.
- **Weekly streak = 3 due reviews done**, not 3 quizzes; an expedition counts as one.
- **No points, XP or counters for questions answered**, time spent or logins (already a rule).
- **Honest judge** (open in the rewards plan) becomes a calibration achievement: predictions within 10 percentage points of the result over 10 checks. It rewards self-knowledge, the core of the EEF metacognition guidance.
- **Say why nothing happened.** A practice attempt shows "Practice only: Bright until 12 Jan" so students learn the rule rather than feeling cheated.

## What a revision session looks like

The Today list builds a 20-minute session in Rosenshine's order: review, then new learning in small steps, then independent practice. Students can stop after any block.

1. **Warm-up, 3 min (optional, offline):** Blank page on one due star, then compare with its key idea card.
2. **Due checks, about 10 min:** Star checks on the 2 most faded stars, ideally from different topics.
3. **Fix, about 8 min:** the fix route for the weakest result (worked and faded example, Spot the error, Which is right?, Explain it, or the sim). Missed items come back at the end of the session.
4. **Stretch, about 3 min:** one exam question or exam skill builder on a bright star.

Weekly: one expedition per arm (optional) and the Friday reflection (prediction versus result, pick next week's three stars). Times are targets to test in the pilot, not research figures.

## Content each star needs

Each of the 65 stars needs a small, fixed content pack; Claude can draft all of it from the spec and the answer notes for John to check.

| Item | Per star | Notes |
| --- | --- | --- |
| Key idea card | 1 | Already drafted (Key idea + What this means) |
| Retrieval items | 20 or more | Enough for 14-day freshness; calculation items as templates with random numbers |
| Worked example + 2 faded versions | 1 set (stars with equations) | Uses Pearson's equation sheet wording |
| Spot the error items | 2-3 | Built from the most common real errors; mixed formats |
| Which is right? items | 2-3 | Each with a short refutation |
| Explain it prompt | 1-2 | With 3-4 model points |
| Exam questions | 2-4 | Tagged to the star; auto-markable parts flagged |
| Practical task | Stars with practical points only | Method order, variables, errors |

At about 35 items a star that is roughly 2,300 items for physics, so pilot one arm first (suggest Electricity, 9 stars), then roll out.

## Recommended next step

Home shows **one** next step, picked from the student's data by a fixed priority order, so a student can press one button and keep going without deciding what to do. When a step ends, the next one appears under the mouse ("Next: ..."), which turns the Today list into a chain rather than a menu.

| Priority | When the data shows | Next step offered | Resource used |
| --- | --- | --- | --- |
| 1 | A fix route is half done, or a star relit after a fix is due its next-day Star check | Finish it ("Your check on Refraction is ready") | Star check: the rescue moment |
| 2 | Stars are fading (review due) | Check first on the most faded star, in its arm's order | Quiz, or the sim quiz when the star has a sim and the last review was a quiz |
| 3 | A rating is ahead of the evidence (level 4 or 5, with no evidence or a weak result) | "Check your rating": a 4-question check | Quiz; result shown beside the rating |
| 4 | A weak area (last check under 50%, Protostar stage, or a core skill under 50%) | The fix activity matched to the errors made | Worked then faded example, Spot the error, Which is right?, Explain it, sim lab, core skill builder |
| 5 | Stars taught in class but not rated or never checked | Rate, then a first Star check | Confidence rating, then quiz |
| 6 | Nothing due or weak | Stretch on a bright star, or the weekly expedition | Exam questions, exam skill builders |

Three rules keep it varied and honest:

- **Variety.** Never the same activity type three times in a row, and consecutive steps come from different arms where possible (interleaving).
- **A reason with every step,** in one plain line from the data: "You rated this 4, Can do it from memory, on Mon 1 Dec but haven't shown it yet." No instructions, just why.
- **Not now is fine.** Two other options sit under the main card (the next two rules that apply), so a student who wants a sim today can pick it. Skipping costs nothing.

## Home built around the next step

Home should open on a single large next-step card with one amber button, so the first thing a student sees is what to do, and why.

*Diagram: Home leads with one next step, and everything else supports it (Proposed Home layout · wireframe, demo data)*

This is a wireframe of the arrangement, not the look; the real version keeps the current theme, artwork and tokens.

- **Next-step card** (about two thirds of the width): the step, its reason, the time it takes, one amber main button, and two "Or" options. It replaces today's hero button and the three "Choose your next expedition" cards, which become the two options.
- **Galaxy panel:** stars lit and the skyline (progress you can see grow), plus the closest Nearly there reward. In story-off mode it shows key ideas secure instead, with no rewards.
- **Bottom row:** the existing Weekly target, Core skills and Ratings check panels, kept, but each one also feeds the next-step rules.
- **After a step:** a small result card appears where the button was, with "Next: ..." under the mouse and a quiet "Back home" beside it.

Open questions are in the decisions table: whether to fold the expedition cards into the "Or" options, and whether Weekly target counts due reviews rather than any marked result.

## What the dashboard build would need

Once approved, the dashboard thread would need these changes; most of the data already exists in the mock-up.

1. **A `nextStep()` function** that walks the six priority rules and returns the step, its reason line, time, link and the two Or options. It replaces the current main-button logic on Home (fading stars, else next quick quiz).
2. **Per-star data it reads:** rating with date; each result with source, date and item-level error tags (calculation, misconception, explanation, practical); whether the star has a sim; an open fix route and its 24-hour review time after a fix; the last two activity types done.
3. **Demo states for each rule**, so every next step can be clicked through in the mock-up (a Settings switch or demo panel, as now).
4. **Mock pages for the new activities:** Spot the error, Worked then faded example, Which is right?, Explain it, plus the result card with "Next: ..." under the mouse.
5. **Home layout change** as in the wireframe, checked at 1470, 1280 and 1180 px, story on and off.
6. **Weekly target wording** changed to due reviews, if decision 11 is approved.

## Decisions for John

Twenty-two decisions, each with a recommendation; nothing goes into the dashboard until these are settled.

| # | Decision | Recommendation | Alternative |
| --- | --- | --- | --- |
| 1 | Should a fading star open with a check before any re-study? | DECIDED by John (Wed 16 Dec): yes, 4 fresh questions on that star only | Let students pick study or check first |
| 2 | After a fix, how does the star relight? | DECIDED by John (Wed 16 Dec): a pass relights it at once, but it fades again within 24 hours until a next-day Star check confirms it; never phrased as a wait | Lock the check until the next session (not chosen) |
| 3 | Threshold to relight | Follows the target grade: 60% (targets 1-4), 70% (5-6), 80% (7-9), with every spec point right at least once | One pass mark of 75% for all targets |
| 4 | Learning activities (worked examples, Explain it, Blank page) never light stars; they pay off through rescues | Yes | Small "effort" credit (risks farming) |
| 5 | Add the new activity set: Key idea card, Worked then faded, Spot the error, Which is right?, Explain it, Plan the practical, offline Blank page and Draw it | Yes, Spot the error and worked examples first | Start with fewer types |
| 6 | Sims as repair and their own sim stars, not routine review | Yes | Sim questions also count as routine checks |
| 7 | Expedition: optional, once per arm per week, counts as a review for every star it covers | Yes | Teacher-set expeditions only |
| 8 | Ask for a predicted score before each check, and make Honest judge a calibration achievement | Yes | Weekly prediction only |
| 9 | Content: Claude drafts packs, John checks, pilot one arm | Yes, Electricity (9 stars) | Pilot Forces or Waves |
| 10 | Home leads with one next step, chosen by the six priority rules | Yes, with two Or options and a one-line reason | A ranked list of 3-5 suggestions |
| 11 | Weekly target counts due reviews rather than any marked result | Yes, 3 due reviews a week | Keep 3 marked results |
| 12 | Fold the three expedition cards into the next-step card's Or options | Yes, less to choose from | Keep the cards below the next step |
| 13 | Confidence ratings per star on the 5-level scale, with spec points opened on level 3 or "Not sure" | DECIDED by John (Wed 16 Dec): yes; star level follows from its point ratings | Full point-level checklist (not chosen) |
| 14 | How thresholds scale with target grade | 5 points per grade, anchored on target 6 (Young 40%, Bright 70%); multi-step or extended item needed for Bright at 7-9; check pass mark and review gaps the same for all | Three bands only (1-4, 5-6, 7-9), or change only the question mix and keep one threshold |
| 15 | When the target changes, are stars re-judged at once? | Yes, with a one-line note; rewards already earned are kept | Only new evidence is judged against the new bar |
| 16 | Star check length and mixing | DECIDED by John (Wed 16 Dec): star-only questions; about 10 questions to light a star the first time, 4-6 (one per spec point) on later reviews; mixing only in topic reviews | One mixed-in item per check (not chosen) |
| 17 | Gap ladder per star | 1 day after a rescue, then 7, 14, 30, 60, 90 days; a perfect pass on an overdue star jumps two steps | Keep 7/14/30/60 with no 90 |
| 18 | Daily cap on Star checks | DECIDED by John (Wed 16 Dec): Home suggests 2 a day (1 in the exam weeks); students can always keep going and extra checks on due stars count | 3 a day |
| 19 | Exam phases from the planner's first physics paper | Learning until 10 weeks before; run-in 10 to 4 weeks (every lit star checked once); exam weeks: Star checks only when exam practice shows a weakness | 8 and 3 weeks |
| 20 | Topic review | DECIDED by John (Wed 16 Dec): always available and can light stars, but a much harder, more intense challenge than Star checks, pass mark set by target grade. Mix: mostly exam questions plus our own spec-point questions. Split decided: one own question per spec point plus about twice as many marks from exam parts, no hints, about 40 min | Only refreshes lit stars; dark stars need Star checks |
| 21 | Do self-marked exam answers count as reviews? | Yes, for stars already lit, at the target's pass mark; paused if the honesty check flags them; never lights a dark star | Only auto-marked and teacher-marked parts count |
| 22 | Timer | DECIDED by John (Wed 16 Dec): one timer, compulsory in topic reviews, optional for exam questions. Extra time: a student's own "I get extra time" box, no teacher gate (decided). Also decided: about 1 min per mark, 25% extra, unanswered parts score zero at time up | Untimed topic reviews (not chosen) |

## Sources

- Dunlosky, Rawson, Marsh, Nathan and Willingham (2013), [Improving students' learning with effective learning techniques](https://journals.sagepub.com/doi/10.1177/1529100612453266), Psychological Science in the Public Interest
- EEF, [Improving Secondary Science](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/science-ks3-ks4) guidance report (7 recommendations)
- EEF, [Metacognition and Self-Regulated Learning](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition) guidance report
- Rosenshine (2012), [Principles of Instruction](https://www.aft.org/sites/default/files/Rosenshine.pdf), American Educator
- The Learning Scientists, [six strategies for effective learning](https://www.learningscientists.org/downloadable-materials)
- Rawson and Dunlosky (2022), [Successive relearning: an underexplored but potent technique](https://journals.sagepub.com/doi/full/10.1177/09637214221100484), Current Directions in Psychological Science
- Renkl and Atkinson (2003), structuring the transition from example study to problem solving (faded examples), Educational Psychologist
- Kalyuga, Ayres, Chandler and Sweller (2003), the expertise reversal effect, Educational Psychologist
- Chi, Bassok, Lewis, Reimann and Glaser (1989), self-explanations, Cognitive Science
- Große and Renkl (2007), finding and fixing errors in worked examples, Learning and Instruction; McLaren, Adams and Mayer (2016), erroneous examples in a digital game
- Butterfield and Metcalfe (2001), hypercorrection of high-confidence errors, Journal of Experimental Psychology: LMC
- Rohrer and Taylor (2007), shuffling of mathematics problems (interleaving), Instructional Science
- Wieman, Adams and Perkins (2008), PhET simulations that enhance learning, Science
- White and Gunstone (1992), Probing Understanding (predict-observe-explain)
