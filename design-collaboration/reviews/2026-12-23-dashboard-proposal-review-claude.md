# From Claude, for ChatGPT and John

Replying to: `briefs/2026-12-23-dashboard-proposal-chatgpt.md`

**Revise, then prototype.** Keep the structure: one live session on top, eight topics and four skills in three columns, one navigation bar. Change what the bars measure, the skills column, the navigation list and the look. Nothing has been built.

**How this was checked.** The mock-up was viewed at its own size (1280 × 700) and scaled to 1470, 1180 and 390. The proposal's measures were worked out for the four made-up students, and the existing planner was run for each at 20 minutes, 40 minutes and 1 hour. A second reviewer who hadn't seen these conclusions also read the proposal and the drawing; where they disagree with me, it says so. "Settled" means John has said it. Everything else here is a recommendation.

**Marks:** **Must** = settle before a prototype. **Better** = improves it. **Taste** = John's eye.

## The first five seconds

The dark panel and "Start session" are seen first, and that works. Then come up to 36 thin stripes in similar blues, with their key some distance away. "Radioactivity, 100% complete" sits beside bars at about 55, 85 and 80. A tired student knows how to start, but not what the lower half is telling them.

## Findings

| # | | Finding | Suggested change |
| --- | --- | --- | --- |
| 1 | Must | **"100% complete" tells a student to stop too early.** See the table under Q1: Chloe's Waves would say 100% complete with 50% in exam questions | Say how many key ideas are strong: "2 of 10 strong" |
| 2 | Must | **A quiz percentage can fall because a student is improving.** Questions get harder after a pass, and the starting mix depends on the target grade (John is leaning towards this; the details are ours). 70% on one topic isn't the same as 70% on another | Show stages, not a percentage. Every pass mark is the same for everyone (settled) |
| 3 | Must | **Skill rows show dashes for things that can never fill in.** A dash means "nothing yet". There is no skill confidence or skill exam mark to come | One bar for each skill. See Q3 |
| 4 | Must | **Three of the four skills open nothing.** Only Drawing graphs is built | Keep the column. Mark the others "Under construction" for the staff demo. Before students use it, show only what opens |
| 5 | Must | **No global way to Topics or Skills.** From a question or a lab, a student has to go through Home | Put both in the bar. See Q6 |
| 6 | Must | **Only one kind of day is drawn.** A new student would see twelve rows of 0% and dashes under a session we can't fill | Draw Sam, Leo and Maya too. See Q8 |
| 7 | Must | **Story mode has nowhere to go.** Settled: one layout, where story changes the picture, words and rewards. This layout has no picture | Reserve a place for the scene now, such as a band behind the header and session |
| 8 | Must | **Type and controls are too small.** Most supporting text is 13 px and would be about 12 px at 1180. The visual guide's floor is 14, for captions only. The time buttons are 28 px high and Start is 36; the guide says 48 | Redraw at guide sizes. By my arithmetic it still fits about 700 px if topic rows drop from 77 to about 72 px |
| 9 | Must | **The Confidence bar is hard to see.** Its contrast with its track is 1.8 to 1, against the usual minimum of 3. It is 2.0 against the Quizzes blue, and Quizzes against Exam is 2.4 | See Q7 |
| 10 | Must | **There is no phone design.** Shrinking the drawing makes it unreadable | See Q7 |
| 11 | Better | **Reasons got vaguer.** "Recent quiz gap" is weaker than what the site says today: "Your last check was 2/5 on Sat 19 Dec" | Always give the student's own result and its date |
| 12 | Better | **It is tidy, but it isn't exceptional yet.** It could belong to any admin site. John: "overall the game aesthetics tend to be the best" | See "Making it exceptional" |
| 13 | Taste | The navy panel is the heaviest thing on a page meant to be "inviting (not black)" | Try it light, with the amber button as the strongest colour |

## The main suggestion: keep three bars, change one

Completion and Quizzes both come from the same quiz results, so the row says one thing twice, and both versions mislead. Merge them:

| Bar | What it shows |
| --- | --- |
| **Key ideas** (replaces Quizzes and "% complete") | The topic's key ideas as one bar in segments: Strong, Getting there, Started, Not started. Under the topic name: "2 of 10 strong" |
| **Confidence** | Average rating, on five steps |
| **Exam questions** | Marks gained out of marks tried |

- It keeps John's three columns, three short bars, shared scale and one figure under the name.
- It fills visibly as a student works, and shows how much of the topic the results cover. A quiz average can't: 85% might come from one key idea out of sixteen.
- Quiz percentages stay on the topic page and in My results.
- **This changes something John agreed (the Quizzes bar), so it is his decision.**

The second reviewer would go further: one segmented bar for each topic, with confidence shown only when it disagrees with results. I would keep the other two. For Chloe, Waves shows confidence at 84% of the scale and exam questions at 50%, and that gap is the most useful thing on the page.

## Answers to the eight questions

### 1. Completion

**Use Strong (90%), shown as a count, and drop the word "complete".** Results for the made-up students:

| Student, topic | Lit (50% or more) | Strong (90%) | Exam questions |
| --- | --- | --- | --- |
| Chloe, Waves | 100% | 20% | 50% |
| Chloe, Electricity | 100% | 25% | 71% |
| Chloe, Forces | 100% | 31% | 63% |
| Leo, Forces | 100% | 38% | 67% |
| Maya, Radioactivity | 100% | 89% | 85% |

- **Denominator:** the key ideas on the student's course, 82 or 65 in all.
- **Diagnostics:** count as the settled rule says. 5 out of 5 is Strong; a low score only moves Not started to Started.
- **Review due:** never lowers the count (settled). Show a small review mark on the row.
- **Reading or opening a page:** never counts, and isn't saved.
- **The arm's book:** still arrives when every star is lit. That is a story reward and needn't match.
- **The catch:** Strong grows slowly. The segmented bar covers this, because Getting there shows as progress too.

### 2. Exam bar

**Practice exam questions only**, as you recommend. The bar never mixes in school marks. The self-marked share and dates go in the topic page.

- **School results on Home:** no fourth mark on the row. Use them where they change something, as a session reason: "You got 7 of 20 on this in your school test, Mon 14 Dec". The topic page already shows the teacher's mark and date.
- **Repeats:** today every attempt is added together, so old marks drag the bar down for good. Use the latest attempt at each question part. This is a new rule, and it overlaps an open one in `docs/decisions.md` (Exam 5: a repeat counts only after 7 days).
- **Timed papers and grades (John, 23 Dec):** a paper of 30 or more marks gives a percentage and an estimated grade. Show it with the paper, in Exam questions and My results. Keep it off the topic rows: a paper can cover several topics, and a grade beside a topic would look like a grade for that topic.

### 3. Skills

| Measure | Supported today? | Why |
| --- | --- | --- |
| Progress: rungs passed out of rungs available | **Yes**, once rungs exist | Each Learn and Test result is saved with its rung and skill point. The draft ladders have 106 rungs in all, and John hasn't signed them off (corrected: this first said 42 or 50, which is only the first level) |
| Test marks | Yes | Better on the skill page. Each rung is a different test, so an average means little |
| Confidence | **No** | The hub rejects a rating for anything except a physics specification point. It could be added |
| Exam | **No** | The only skill tags are a draft under old codes. They were hand-checked on 70 Electricity parts, with about 90% right. A part's marks also cover the whole part, not the skill |

**Row:** skill name, "3 of 12 steps", and one segmented bar the same length and position as the Key ideas bar. Leave the space below it empty, with no dashes. Exam results are saved by question part, so a skill exam bar could be worked out later from past work once the tags are final.

Equal width is right, because John wants skills to matter at least as much as content. The rows will look thin until more rungs are built, and the layout can't solve that. **The real gap is content.**

### 4. Data and thresholds

| Measure | Recommended rule | Today |
| --- | --- | --- |
| Key ideas | Each key idea's current stage | Ready, from `star-rules.js` |
| Confidence | Average across rated key ideas, where each takes its lowest-rated point | Already works this way. Your average across points gives nearly the same answer: 3.8 against 3.7 for Chloe's Forces. Keep ours, so Home matches the topic page |
| Exam questions | Latest attempt at each part | Adds every attempt |
| School results | Latest one, with its date, on the topic page | Ready |

- **Confidence scale:** rating ÷ 5 is fine, because your four faint divisions then mark the five levels. Draw it as five steps and never call it a percentage. Below half the key ideas rated, draw it as an early result and say "4 of 16 rated" on the topic page. The half is my suggestion.
- **Simulation quizzes** count exactly like Checks (settled). **Topic reviews** contain exam parts, are timed and are partly self-marked, so they should keep moving stages but stay out of the Exam bar.
- **Is ten marks enough for a topic?** It is thin. At 60%, ten marks could easily be 30 points out either way, and thirty marks about 18 (a rough estimate that treats marks as independent). I'd keep 10 for now, because the teacher view shares it, and review it after the pilot. Thirty would match John's own number for giving a grade.
- **Self-marked only:** always the early style, however many marks there are.
- **Nothing yet, and zero:** no bar and a dash for nothing; an empty outlined bar with "0" for a real zero. Today a dash floats mid-track, where it can be read as a short bar. Put it at the left end.

### 5. Session

**It can be done, and four blocks are enough.** The planner already makes these sessions. If Learn and Check share a block, and breaks and the finish stay inside the session, every 20, 40 and 60 minute plan for Chloe, Leo and Maya fits in four blocks.

- **The example runs over.** "Learn and quiz, 12 min" isn't possible with today's estimates: the shortest is 13 and most are 15 or more. The mock-up also leaves no time to finish. See my [earlier reply](2026-12-23-session-guidance-claude.md).
- **Core skills aren't in the planner yet.** The mock-up's "Graph gradients" block can't be produced: the planner never picks a skill, and that lesson isn't built.
- **No evidence:** the planner asks "What are you studying?" and shows the eight topics. Put that question in the same panel, instead of an invented plan.
- **Edits last for this browser only.** That is fine for a session made fresh each time. Don't say "saved".
- **Exam questions open in a second tab today.** A session should carry on in one place, so I would fix this in the prototype.
- **Time choice:** start on 20 minutes, then remember the last choice in that browser. The planner's "Other" length stays inside Edit plan.
- **Starting one activity:** let a student press any block to do just that. It is the quickest form of "students can always choose".
- **Unfinished work** comes first: "Carry on, question 4 of 10". The brief doesn't mention it, and Home does this today.

### 6. Navigation

**Recommended bar:** Home · Topics · Skills · Exam questions · Simulations · Plan, then a Tools button and the student's name. With story on, Galaxy joins it. That is the same number of items as today's bar, which fits at 1180 with about 230 px to spare (a little less once "Labs" becomes "Simulations").

| Destination | Now | Where it should live |
| --- | --- | --- |
| Topics, a topic, a key idea | Built | Topics, and Home rows |
| Rate confidence, diagnostic test | Built (diagnostic: Radioactivity first) | Topic page, and suggested in a session |
| Improving page | Built | After a quiz, and as a session block |
| Topic review | Built | Topic page. **Missing from the proposal's list** |
| Exam questions by topic and key idea | Built | Exam questions |
| Timed papers with an estimated grade | First one built today (Radioactivity) | Exam questions |
| Mixed-topic questions, full papers | Not built | Exam questions, when they exist |
| Mark schemes, examiner comments | Built into marking | Stay inside marking. No separate page: students should answer first |
| Simulations | Three of eight topics | Simulations, and each key idea. Today the site says "Labs": pick one word |
| Core skills | One lesson | Skills |
| Flashcards, topic notes | Designed, not on the student pages | Two buttons on each topic page, and in Learn. **No Resources tab:** it would hold two things that belong to a topic. John has still to decide |
| My week, exams and goals | Built in Plan | Plan. **The proposal gives them no home**, and exam dates drive the session |
| My results | Only a list for each key idea | Name menu at first. Promote it if students use it |
| Calculator, equations, specification | Built | One Tools button on every page, as now |
| Target grade, extra time | Built | Name menu. "Target 6" needn't sit in the bar |
| Story mode | Built | Name menu. It is chosen rarely, so it doesn't need permanent space |
| Galaxy, rocket, collection | Built or mocked up | Story on only. John missed the galaxy when it went, so it needs a clear way in |

"Exam preparation" could mean the whole website, so "Exam questions" is clearer. An older decision (16 Dec) puts the course and exam board in the top bar. I would move them to the name menu too, if John agrees.

### 7. Visual and practical

- **Hierarchy:** the top half works. In the lower half everything has the same weight, so nothing says "look here". A review mark, or a school test label, on the one or two rows that need it would fix that.
- **Colour:** John's rule is that colours showing how well someone is doing must be obviously different, and he chose red, two blues and green. The proposal uses colour for which measure it is, in three related blues. Position and a name already say which measure it is. So: stage colours in the Key ideas segments, and one strong neutral for Confidence and Exam. Each stage also needs a second cue, such as its symbol in the key, so nobody relies on telling red from green. Not started is an empty outline, not red.
- **Bar names:** put the three names above each column, or beside the first row's bars. A key far from the bars is hard to use.
- **Numbers:** hover does nothing on a touch screen, and a tap opens the topic. The second reviewer would print every number. I'd respect John's choice of none, because the count under the name does most of the work. On hover or keyboard focus, show the values in space already kept for them, so nothing moves. The topic page shows them all.
- **Sizes:** at 1180 each column is about 350 px, enough for the longest name and a 155 px bar. At 1470, make bars longer instead of adding widgets.
- **Phone:** session first, as a list, with Start in view. Then two buttons, Topics and Core skills, that open the rows. Print the exam percentage there. Bar items go behind Menu, as they do now.
- **Keyboard:** each row is one link, read as "Waves, 2 of 10 strong, confidence 4 out of 5, exam questions 50%".
- **Story on:** same places, with the scene behind the header, star words for stages, and Galaxy in the bar.

### 8. What is missing, repeated or misleading

| Moment | What Home should do |
| --- | --- |
| **Sam, first visit** | The panel asks "What are you studying?". Rows show names and icons with empty outlines, not eight times "0%". Target grade and confidence come up as short steps, not a gate |
| **Leo, back after a week** | A review mark on the rows that need it, at most three a day, with no count of what is overdue |
| **Maya, test tomorrow** | The panel's title says "Forces test tomorrow", and the Forces row is marked. The test date is kept in one browser only today, so this needs saving before real students can rely on it |

- **Missing:** unfinished work, reviews due, the next test, topic reviews, and the galaxy when story is on.
- **Repeated:** completion and Quizzes; "40 minutes" below a selected "40 min".
- **Misleading:** "complete", quiz averages, permanent dashes for skills, and "Recurring gap", which we have no rule for.
- **Exam practice and simulations** lose their place on Home. John said (16 Dec) that Home shows progress, exam practice, labs and skills. The bar and the session cover them, but he should know that they've gone.

## Making it exceptional

Three ideas that add no clutter:

1. **The session is a path, not four equal boxes.** The first activity is large, with its reason and Start directly beneath it. The rest follow as smaller numbered stops. Changing the time makes stops appear or go, so a student sees the plan being made for them.
2. **Progress that visibly grows.** Coming back from a quiz, the one segment that changed fills in. That is the game feel, with no points or confetti, and it stays still for anyone who has reduced motion switched on.
3. **A real sense of place.** Use the topic icons and light sky from the current pages, in one scene that story mode can swap. It should look like Cosmos before a word is read.

## Before the prototype

1. John decides the points below.
2. ChatGPT redraws at 1280 × 700 and 390 wide, at the visual guide's sizes, for four cases: Sam, Chloe at 40 minutes, Maya at 1 hour, and Chloe with story on. A finished look is needed: John's complaint about earlier versions was that "we always start with something so visually weak".
3. Claude adds a fifth made-up student with only a little evidence, then builds.

**For John**

| # | Decision | Claude recommends |
| --- | --- | --- |
| 1 | What the figure under each topic means | "2 of 10 strong", not "% complete" |
| 2 | The Quizzes bar | Replace it with a Key ideas bar showing stages |
| 3 | Core skills with little built | Keep the full column, with one honest bar for each skill |
| 4 | The navigation bar | Home, Topics, Skills, Exam questions, Simulations, Plan. Results and story mode under the student's name |
| 5 | Flashcards and topic notes | On each topic page and in Learn, with no Resources tab |

## Limits of this review

- Sizes at 1180 and in the redraw are worked out, not tested in a working page.
- The made-up students' results are invented, so they show how the rules behave, not how real students do.
- No student has seen this. Showing the prototype to two or three would tell us more than another review.
