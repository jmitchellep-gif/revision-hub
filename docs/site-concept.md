# Cosmos: what the site is and how it works

Working document, started Thu 24 Dec 2026. John decides, and ChatGPT and Claude both work from it.

**How to read it:** plain statements are John's decisions. *Suggested* marks an idea from Claude or ChatGPT that John hasn't confirmed. Open questions are numbered at the end. This page describes how the site is meant to work, and section 9 says what exists today.

## 1. The idea

Cosmos is a revision website for Edexcel International GCSE Physics, for students aged 14 to 16 on 4PH1 (separate Physics) or 4SD0 (Double Award).

The course is a galaxy. Each of the 8 topics is an arm, and each arm is made of stars. A star is one key idea, a small group of related specification points. There are 81 topic stars on 4PH1 and 64 on 4SD0.

At the centre is the core: 15 more stars for the four skills used in every topic.

| Core skill | Its stars |
| --- | --- |
| Calculations (6) | Equation-sheet symbols and units; Substituting and calculating; Rearranging; Prefixes and conversions; Standard form; Significant figures and rounding |
| Data and graphs (4) | Reading data; Drawing graphs; Describing and explaining graphs; Gradient and area |
| Practical skills (2) | Variables and planning; Measuring well |
| Exam technique (3) | Command words; Explanations and extended answers; Precise language |

**A star gets brighter when the student proves they know its physics.** Rating yourself, logging in or spending time never brightens one.

Four principles sit behind everything:

- **Student led.** The site suggests and the student chooses, and no choice is blocked. Setting work for a class is being built, switched off (John, 31 Dec: `docs/set-work.md`); it will sit beside a student's own next step, never replace it.
- **Everything has an outcome.** If an activity counts, it changes something the student can see. Topic notes and flashcards are plain revision tools, and a quiz is offered after them.
- **Doors.** Each place exists once. There can be several ways in, and each opens it with the student's topic already chosen.
- **Simple to look at.** Information is useful or it isn't there.

## 2. How one star works

| Step | What the student does | Needed? |
| --- | --- | --- |
| Learn | Teaching, activities and worked examples, in the simulation. The site also has a short lesson for each topic star (notes, flashcards and an activity) | Optional |
| **Star check** | 10 questions at the end of the simulation, on this star only | Yes: this sets the star's stage |
| Exam questions | Real past paper questions on this star | The student's choice |
| **Quick check** | 5 questions, once the Star check has reached 5 out of 10 (the 5 is *suggested*) | When it needs a review, or to move up |

Every topic star has a simulation, and its Star check is there. A check always runs to its last question. Questions a student got wrong come back in a later check, with changed numbers.

**Core skill stars follow the same rules.** Learn is the skill's own lessons, with no simulation. Then comes a 10-question Star check, and quick checks after it. The 48 smaller skill points stay underneath, for lessons and questions. *Suggested:* one confidence rating covers all of a star's points, and an exam question counts for every core star it is tagged with.

**The Star check sets the stage:**

| Score out of 10 | Story mode on | Story mode off |
| --- | --- | --- |
| 0 | Nebula. *Suggested: it looks different from a star that has never been tried* | Not started, or Started once it has been tried |
| 1 to 4 | Protostar | Started |
| 5 to 8 | Igniting star | Started |
| 9 or 10 | Main-sequence star | Strong |

The marks are the same for every target grade. *Suggested:* with story mode off there are three stages, not four, so Protostar and Igniting both show as Started (question 9). This matches the dashboard design John approved. A star counts as **lit** from Igniting upwards.

**Then it fades.** A main-sequence star is due for review after 1 day (longer if the diagnostic test finished it, below), then 3 days, 1 week, 1 month, 3 months, 6 months and 1 year. Each passed review moves it to the next gap, and a failed one repeats the gap (*suggested*). Reviewing late doesn't skip a gap. Fading only means "review me": the stage and any rewards are kept.

**The quick check:**

| Score out of 5 | Result |
| --- | --- |
| 5 | The star becomes Main-sequence. If it already was, it stays bright |
| 4 | The star keeps its stage. A fading star is bright again (*suggested*) |
| 3 or less | The star keeps its stage. The site points to what went wrong (*suggested*) |

**Before the quick check opens**, the Star check has to reach a threshold: 5 out of 10 (*suggested*, question 1). Under that, the next step is the Star check again.

*Suggested:* the quick check is taken on a later day than the Star check, and asks first about what the student got wrong.

**Example:** Chloe scores 6 out of 10 in the simulation, so the star is Igniting. Two days later she gets 5 out of 5 on a quick check. The star becomes Main-sequence, and fades a day later.

**Two other ways to move a star:**

- **The diagnostic test**, one topic at a time and always optional, asks three questions on each star. A student who already knows a star can take it straight to Main-sequence without the simulation: 3 out of 3 makes it Main-sequence. With any wrong, the star stays as it was and goes on the list to learn next. The first review of a star finished this way comes at least a week later, because the student probably didn't learn it that day. *Suggested:* these reviews are spread over 7 to 12 days, with no more than 3 stars of a topic due on one day, and the next gap is 1 month.
- **Exam marks** can light a star but take it no further than Igniting (*suggested*, question 2).

**Leaving a quiz.** There are three ways, and each button says what it does: **Pause and leave** (come back to it later), **Submit now** (finish early) and **Reset** (start again). *Suggested:* the score is out of the full number of questions, so unanswered ones get no marks, and one Paused button on Home lists everything paused.

**Confidence** is separate. Students rate themselves from 1 (Can't do it yet) to 5 (Exam-ready) and update it as they go. It sits beside their results, so they can see where the two disagree, and it never changes a star.

## 3. Where everything is

| Page | What it's for |
| --- | --- |
| Home | "Tell me what to do": one recommended session, which can be edited, with progress below |
| Map | "I know my topic": the galaxy, with a panel beside it for the whole course, one topic or one star. On a phone, the panel is the Map |
| Exams | Your exam (dates for the student's exam year, what is in each paper, what is given, marks per topic from released papers, marks for each grade), Do questions, Make a test, Past papers |
| Resources (*suggested*: one tab for all of this) | For every topic: the simulations, topic notes with a mind map, flashcards, and two videos on other sites that John approved |
| Plan | Today's session, the week, exam dates, upcoming tests |
| Confidence | The student's own ratings, in one place, with what each star covers |
| My results | Confidence, quizzes and exam questions for each topic and skill, and progress over time |
| Covered in school | Which topics the student has started or finished in class, with dates. The same question is at the top of each topic on Confidence. It never changes a star. Make a test can use only what has been covered |
| About | The one guide (John, 26 Dec), from the top bar: using the site and where everything is, why it's built this way, marks and grades (the old How it works page), and for teachers. With story mode on it also has "Your rocket", the 15 tasks that build the parts |
| Tools | Calculator, equation sheet and specification, opening beside the work |

A small Feedback button on the student pages, simulations and skill lessons sends a comment, and can name the exact question.

**Teachers** have their own website: a page for each class and one for each student, showing every topic, core skill and exam. Setting work for a class is being built, switched off.

**Inside a topic on the Map** the student picks the whole topic or one star, then Learn, Quiz, Exam questions or Simulation:

- **One star:** Learn, Quiz (its Star check, which opens in the simulation, or its quick check), Exam questions, and the simulation by itself.
- **Whole topic:** Learn (the next star to learn, topic notes, flashcards), Quiz (mixed check, topic review, diagnostic test), Exam questions (all of them, or make a test), and the simulations.

One suggested step is always marked.

The whole-topic tests do different jobs. *Suggested:* each button shows how many questions or marks it has, or how long it takes.

| Test | What it is |
| --- | --- |
| Mixed check | A quick check on up to three stars together, five questions on each, chosen from those that most need it (*suggested*) |
| Diagnostic test | Three questions on each star, to find where to start. Offered on every topic until it has been taken, and never compulsory: it can be skipped before starting or part way, which saves nothing and goes straight to learning (*suggested*) |
| Topic review | Every star in the topic, with exam questions, against a timer |
| Make a test | The student picks one topic or several, the marks, and timed or untimed. The site picks the questions |

**On every page** (*suggested*): it works on a phone and from the keyboard, a stage is never shown by brightness or colour alone, story moments can be skipped, and work is kept if the page closes part-way.

## 4. The pathways

The six reasons for arriving are *suggested*. We haven't asked any students yet.

| The student thinks | Where they go |
| --- | --- |
| "Just tell me what to do" | Home, press Start. They can change the time, topic or tasks first |
| "I've got a test on Electricity" | **Revise for a test**, from Home or Plan. Or Map, Electricity, and choose for themselves |
| "I don't get this" | Map, topic, star, Learn |
| "Quiz me" | Map, topic, Quiz. Or one star's check |
| "Give me exam questions" | Exams. Or a topic on the Map, with that topic already chosen |
| "How am I doing?" | My results, then straight to the star that needs work |

**Revise for a test.** The student enters the topic, the date and the time they have on each day. They can also change the marks in the timed test and which key ideas are on it. They get a plan for each day. Every key idea gets at least a short visit, and the plan says when time is tight. The sessions show in My week.

- *Test tomorrow:* a short check, the weakest idea, exam questions on it, then corrections.
- *Two weeks to go:* find the gaps, learn them over several sessions with earlier ideas coming back, sit a timed test, then fix what it showed.
- *A missed day:* the plan drops the least useful work and says so.

(The three plans are *suggested*, and they are how it is built now.)

**A plan over weeks or months** (John agreed the rules, 26 Dec; built). An idea is *covered* after 5 out of 10 on its check and 5 marks of exam questions. The student then moves on, and reviews make it Strong. New ideas start with those worth most marks in every topic, unless the student chooses a topic, and come only from what school has taught. About a quarter of the time is review, and the last four weeks are mostly exam questions. The aim is the best grade possible in the time a student has, not mastery of everything: with under an hour and a half a week the plan starts with a few big ideas in every topic, and with a target of 5 or below the easier exam questions come first. For a target of 5 or below the key ideas are also in three groups, with a separate list for Double Award: know very well (back until 8 out of 10), worth a go, and leave until last (John agreed, 26 Dec; live). The plan says how much will be covered by the exam. Rules: [`plans/revision-plan-rules.md`](plans/revision-plan-rules.md).

**Doors into the same places:**

| Place | Ways in |
| --- | --- |
| Exam questions | Exams, a topic, a star, a core skill, a session |
| A star | Map, My results, a session |
| A simulation | Resources, its star, a session |
| Flashcards and topic notes | Resources, a topic |
| Confidence | Its own page, a topic, My results |
| An upcoming test | Home, Edit plan, Plan |
| A test on what school has covered | Covered in school, Make a test |
| Past mistakes | My results, the end of a quiz or test |

**After each piece of work** the site makes one suggestion and gives the reason (*suggested*):

- No Star check yet: do the simulation and its check.
- Low score: learn the point that went wrong.
- High score: try exam questions on it.
- Lost exam marks: it depends why. Knowledge leads to Learn. Application leads to different exam questions on that star, from the next day. Exam technique, three times in four weeks, leads to an Exam technique lesson. The site works out the reason where it can, and the student can add it where it can't.

## 5. Exam questions and grades

- **Do questions:** choose a topic, then all of it, one star or one core skill point. No timer and no grade.
- **Past papers:** done on the site or printed. On the site, the timer gives the real exam time.
- **Time on our own tests:** the same ratio as the real papers, about 1.1 minutes a mark (Paper 1P is 2 hours for 110 marks, Paper 2P is 1 hour 15 minutes for 70). A student's extra time is added on top.
- **Marking** teaches. The student sees the mark scheme and the examiners' comments. Guidance can be switched off.
- **Estimated grade:** only on timed papers of 30 marks or more, always labelled as an estimate. This includes tests students make themselves.
- **Average exam grade:** school exams, and timed papers and tests of 30 marks or more. Practice questions, topic reviews, and untimed or paused papers don't count.
- **Unfinished papers:** a student can leave a paper and carry on later, and the clock stops while they are away. *Suggested:* handing one in with under half the marks answered gives marks but no grade, and the student can choose not to count it.
- **Target grade:** one grade, 1 to 9, entered by the student or imported. It sets how hard the questions start, and never changes a score. Lowering it shows a warning, and raising it asks first.

## 6. Story mode on and off

Story mode starts on. New students are offered the option to turn it off, and the switch then sits in the top bar, so they can change it at any time. (John also calls it game mode.)

**The revision is identical either way.** Stars, checks, marks, plans and pages work the same, and things stay in the same place. Only the pictures, words and rewards change.

| | Off | On |
| --- | --- | --- |
| Feel | A clear revision dashboard | A journey through your own galaxy |
| Words | Key idea; Not started to Strong; Due for review | Star; Nebula to Main-sequence; Fading |
| Map | The galaxy, with no artefacts, rocket or story words. *Suggested: in full colour from the start (question 8)* | The same galaxy, with the rewards. Before launch it is the black and white star chart |
| Home | The dashboard | The same dashboard, with the story's scene added to it (question 5) |
| Rocket and launch | Hidden | Shown |
| Rewards | Hidden, but still recorded | Shown |

**Switching on later loses nothing.** Everything earned while it was off is waiting.

## 7. Story mode: the story

1. **On Earth.** It's night. The rocket is being built beside a telescope that gives only a grainy view of a distant galaxy. Progress appears as white stars on a black star chart. Every topic is open from the first day.
2. **Building the rocket.** First tries around the site build its 15 parts. Each lit star adds fuel, and 15 lit stars in any topics fill the tanks. *Suggested:* core skill stars count towards the 15. There are no rules about the number of topics or about fading. Launch needs all the parts and full tanks.
3. **Launch.** The student goes on board. The launch includes the Pale Blue Dot picture and Carl Sagan's words. Home becomes the ship's deck, with its window shutters closed.
4. **The shutters open** after launch, when every star in one topic is lit. *Ours:* its topic review is no longer needed. The galaxy appears in full colour for the first time, and the shutters stay open.
5. **Exploring.** New engines open short visits to real places in space. They never hold up revision. Core skills earn them (question 4).
6. **Finishing.** An arm goes to full brightness when all its stars are main-sequence. The four core skills brighten the core from day one, and it ignites when all 15 core stars are Main-sequence. Every star lit brings distant galaxies into view around ours, and every star at Main-sequence brings them into full colour.

**Every big moment leaves something for good** (John, 25 Dec): the rocket on the pad, the deck as Home, the open shutters and full colour, the gold core lighting the deck, the distant galaxies. Fading never takes any of it away. Each moment ends with its quote, and its video can be skipped at the time and watched again later.

## 8. Story mode: the rewards

**Rules**

- Rewards come from evidence and real milestones, never from logging in, streaks or repeating what is already bright.
- What is earned stays earned. Nothing is lost by missing a week.
- No leaderboards, and no comparison with other students.
- Students can always see what each reward needs.

**The rewards** (John, 25 Dec): four sets of 8, plus a quote for each of the 8 big moments. On 28 Dec John added a ninth artefact for the core skills, the silicon-28 sphere.

| Set | What it marks | How it's earned | What the student gets |
| --- | --- | --- | --- |
| **Artefacts** | Starting a topic, or the core skills | The topic's first star is lit; for the core skills, the first core skill star (ours) | A famous object, such as Marie Curie's notebook. Its light grows as more of the topic's stars reach Main-sequence |
| **Space images** | Finishing a topic | Every star in the topic is lit | A famous space photograph, each further from home |
| **Books** | Mastering a topic | Every star in the topic is Main-sequence | A real book that opens at a passage chosen to make them want to read it |
| **Rocketry** | Core skills | Finishing, then mastering, each of the 4 core skills | A card from the history of rockets, Goddard to the first Starship double catch |
| **Quotes** | The big moments | Reaching the moment | A quote card, engraved on the ship afterwards (ours) |

**Big moments**, in order: first visit, first star lit, rocket built, launch, doors open, core ignites, every star lit, every star at Main-sequence. Triggers, what each leaves behind, and every card are in [`reward-paths.md`](reward-paths.md).

**On hold:** the 18 discoveries in the galaxy (John, 24 Dec). They may come back later. *Suggested:* the 12 blueprint cards are dropped.

**Seeing them**

- **When one is earned:** *suggested:* it is revealed at the end of that piece of work, never in the middle of a question. Several earned together are shown together, and so is anything waiting when story mode is switched on.
- **The collection:** all 32 slots, plus a Moments shelf with each moment's quote and "Watch again", in one place that opens at any time. An empty slot says in a few words what earns it.
- **In the scene:** artefacts stand on plinths, and books on a shelf. John's idea (25 Dec) is that every space image, rocketry reward and quote is a card with a wrapper to open, kept in a binder beside the books. Artefacts have no card. Everything starts on Earth and travels on the ship after launch.
- **How to reach it:** *suggested:* one Collection link on Home and in the student's menu, shown only with story mode on. The objects in the scene are doors into the same collection.

## 9. What exists today

Checked against the live site on Sat 26 Dec 2026. Every student on it is made up.

**Working now**

| Part | What is there |
| --- | --- |
| [Front page](https://jmitchellep-gif.github.io/revision-hub/) | Four made-up students, each with story mode on or off, and the teacher website |
| [Student website, story mode off](https://jmitchellep-gif.github.io/revision-hub/mockups/student/dashboard.html?as=chloe) | Every page in section 3. It replaced the old Home on 24 Dec |
| Map | One galaxy picture with the panel beside it. A topic's arm turns and names its stars; the core opens the same way |
| Simulations | Every star in all 8 topics has one, with its own 10-question check. The pictures are stand-ins, except in Radioactivity. Motion graphs still has its old layout, and its new version waits for John |
| Topic notes, mind maps, flashcards, diagnostic tests | All 8 topics |
| Core skills | Lessons and checks for all 15 stars |
| Exams | All 1,974 released question parts, whole past papers to sit or print, Make a test, and one ready-made topic paper (Radioactivity) |
| Revise for a test, Covered in school, three ways to leave a quiz, reasons for lost marks | Built |
| Story mode: opening, rocket, launch, shutters, Collection | Built and playable. The rocket's parts are earned by doing the real tasks |
| Rewards | All 9 artefacts have a page, all 8 books open at John's chosen passages, and the Collection has its five shelves. The 16 space and rocketry cards are a plain first draft |

**Built, but not what this page describes yet**

| Part | Difference |
| --- | --- |
| Home with story mode on | An earlier design: the night scene or the ship's deck, one suggested check, and links to Galaxy, Collection, Plan and Tools. It has no Exams, Resources, Confidence or My results in its top bar (question 5) |
| Map with story mode on | Still the older star chart and colour galaxy. The new Map is drawn for both modes but only opens with story mode off |
| Learn on a topic star | John said Learn is the simulation (24 Dec). In the Map panel he approved later that day, Learn and Simulation are two buttons, and Learn opens the short lesson |
| Core skill stars | Exam marks show in a core star's results but don't change its stage, and they don't count towards the 15 stars for launch (question 3) |

**Not built or not finished**

| Part | State |
| --- | --- |
| Visits to real places after launch | No visit pages. The engines follow the suggestion in question 4 |
| Cards with a wrapper, and the binder | Waiting for ChatGPT's design |
| Final pictures | Ship, launch, deck, big moments and simulations use stand-ins. ChatGPT's list is in [`IMAGES-TO-REPLACE.md`](IMAGES-TO-REPLACE.md) |
| Saving to real student accounts | Works on a test copy with made-up students, and most work is saved. The planner, paused quizzes, Covered in school and the new teacher pages wait for John to put the next version live. Story mode works on the try-it page and is switched off at the school. Not ready for real students yet |

## 10. Open questions for John

Suggestions updated after [ChatGPT's review](../design-collaboration/reviews/2026-12-24-site-concept-review-chatgpt.md).

| # | Question | Suggestion |
| --- | --- | --- |
| 1 | What Star check score opens the quick check? John has decided there is a threshold | 5 out of 10, the score that lights the star (built this way). So the rule is: light a star first, then quick checks can finish it |
| 2 | Can exam marks and teachers' exams only take a star as far as Igniting? | Yes (built this way), so Main-sequence always comes from questions chosen to cover that star. An exam often has only a mark or two on it |
| 3 | Do core skill stars count towards the 15 for launch, and do the Mk I, II and III levels go? John agreed to the plan without mentioning either | Yes to both. One kind of star with one set of rules is easier to follow. The levels have gone, but the rocket counts topic stars only so far |
| 4 | What earns each engine after launch, now that the Mk levels go? | Ion drive: all 6 Calculations stars lit. Solar sail: all 4 Data and graphs stars lit. Fusion drive: all 5 Practical skills and Exam technique stars lit. Relativistic drive (replaced warp, John 22 Dec): the core ignites. (Built this way as a draft) |
| 5 | What does Home look like with story mode on? Two decisions pull apart here: the same layout for both modes, and a full scene with the rocket or the ship's deck | The dashboard comes first, with the scene in one part of it. It opens full screen only when the student chooses. ChatGPT agrees |
| 6 | ~~Are the milestones for quotes, rocketry and space images right?~~ | Settled by John, 25 Dec (`reward-paths.md`) |
| 7 | ~~What ignites the core?~~ | Settled 25 Dec: the 15 core stars, all Main-sequence (the coordinator's proposal, which John agreed) |
| 8 | With story mode off, is the galaxy in full colour from the start? With it on, colour waits until the shutters open after launch | Yes, because there is no launch to save it for. The Map is built this way, in softer colours so the stars show |
| 9 | With story mode off, do students see three stages (Not started, Started, Strong) instead of four? An earlier decision had a fourth, Getting there, for 5 to 8 out of 10 | Yes, three everywhere, as on the dashboard John approved (built this way). The next step still changes at 5 out of 10, from the Star check to a quick check |

## 11. Keeping this up to date

- **This page** says how the site works. When John decides something that changes it, Claude updates it the same day.
- **ChatGPT** suggests changes in `design-collaboration/reviews/`, naming the section. John decides.
- **Detail lives elsewhere, once:** [`decisions.md`](decisions.md) (what John decided and when), [`reward-paths.md`](reward-paths.md) (every reward), [`rocket-plan.md`](rocket-plan.md), [`labs-plan.md`](labs-plan.md), [`visual-guide.md`](visual-guide.md) (how it looks). Some of these hold older ideas. Where they disagree with this page, the later decision from John wins.
