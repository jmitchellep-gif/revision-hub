# Cosmos decisions log

Every open and settled decision in one place. Started Tue 22 Dec 2026 from the project notes, `HANDOVER.md`, the plans in `docs/`, the design doc's "Decisions to make" tab, and the strand threads. The coordinator keeps it up to date.

- **Before asking John anything, look here.** An open item already has a recommendation: carry on with it unless the step can't be undone.
- A decision counts as John's only when he has said it. Working choices made for him are marked **guess** or **building on it**.
- When two decisions disagree, John's later one wins.

**Contents:** 1 Open, needed for the demo · 2 Open, needed before students use it · 3 Open, can wait · 4 Rules that look out of date · 5 Waiting on John for something other than a decision · 6 Settled · 7 Dropped or replaced

The split between sections 1, 2 and 3 is Claude's suggestion.

---

## 1. Open: needed for the staff demo (Mon 4 Jan 2027)

| Strand | Question | Recommendation | Now |
| --- | --- | --- | --- |
| 1 | Is the demo path right (`docs/demo-path.md`)? | Yes: four students, one per chapter | Built this way |
| 1 | Is the story-off Home (v4) right? | Review it on the live site | Built; not reviewed |
| All | After today's full check, run one after every busy day without asking each time? | Yes | John's "Yes" on 22 Dec may cover this. Until he confirms, each one still needs his yes |

## 2. Open: needed before students use it (mid January)

**Questions and Star checks**

| Ref | Question | Recommendation | Now |
| --- | --- | --- | --- |
| Learn cards | Should Learn cards tell students to learn equations so they can write them down? | No, to match "equations are never recalled". Say "choose it from the sheet" instead | Done (ours, 25 Dec, applying John's 16 Dec rule): re-counted, no Learn card asks students to recall an equation now; they were reworded on 24 Dec, and tools/questions/check-learn.js fails any recall wording |
| Activities 15 | When the target changes, re-judge stars at once? | Yes, with a one-line note; rewards already earned are kept | Not built |
| Activities 19 | Exam phases | Learning until 10 weeks before the first physics paper, run-in from 10 to 4 weeks, then exam weeks | Not built |
| Unit points | Where do the "use these units" spec points go? | The Calculations core skill, not a star | Ours, 26 Dec: the exam parts asking only for a unit are served on the key idea whose quantity they ask about (current, charge, power) and listed under their Calculations core skill point; the points themselves have no star. 2P-2306-R-Q1a (match five quantities to their units, a picture) stays out for now |

**Activities and Home**

| Ref | Question | Recommendation |
| --- | --- | --- |
| Activities 4 | Learning activities never light stars; they pay off through rescues? | Yes |
| Activities 5 | Add the new set (Key idea card, Worked then faded, Spot the error, Which is right?, Explain it, Plan the practical, Blank page, Draw it)? | Yes, Spot the error and worked examples first |
| Activities 6 | Labs as repair with their own lab stars, not routine review? | Yes. Since 22 Dec a finished lab Check also counts as evidence on a star, so this needs re-reading |
| Activities 7 | Weekly expedition: optional, once per arm, counts as a review? | Yes |
| Activities 8 | Students predict their score before each check? | Yes |
| Activities 10 | Home leads with one next step? | Yes, with two "Or" options and a one-line reason. Built this way |
| Activities 11 | Weekly target counts due reviews? | Yes, 3 a week |
| Activities 12 | Fold the expedition cards into the "Or" options? | Yes |
| Activities 21 | Self-marked exam answers count as reviews? | Yes, for stars already lit; never lights a dark star; paused if the honesty check flags |

**Exam practice**

| Ref | Question | Recommendation | Now |
| --- | --- | --- | --- |
| Exam 2 | Commit an answer before the scheme opens? | Yes, or "I've drawn it on paper" | Built |
| Exam 5 | Repeats | First try counts in full; a repeat counts only after 7 days or more | Not built |
| Exam 7 | The Fix it step | One rewrite; never changes the score | Built, optional |
| Exam 8 | Teacher moderation | About 1 in 10 self-marked written answers, plus honesty flags | Not built |
| Exam 13 | Does Guided start on or off? | On | Built, starts on |
| Exam 14 | Key words for each mark-scheme point | Claude drafts, John checks a sample | Electricity sample of 20 waiting for John |
| Topic review | Radioactivity's comes out at about 50 minutes, but 40 was agreed | Trim to 40, or accept 50 for the bigger topics | Built at about 50 |

**Core skills**

| Ref | Question | Recommendation |
| --- | --- | --- |
| Mk I rungs | Move 8 common exam skills into Mk I (42 rungs become 50)? | Yes, all 8 |
| Core skills 1 | Four graph topics inside S2? | Yes |
| Core skills 2 | Five steps on every rung (Rule, How to, Recognise, Spot the error, Do it)? | Yes |
| Core skills 3 | A thorough Test (7 out of 8) lets a student skip Learn? | Yes |
| Core skills 6 | Interpreting graphs opens after "Read the scale"? | Yes |
| Core skills 7 | First build: Drawing graphs as a clickable mock-up? | Yes |
| Skill ladders | Read the drafted ladders | Flag anything wrong |
| Long answers | When is a long-answer rung done? | Marks three examples within 1 mark on 2 of 3, and own rewrite scores 4 out of 6 or more |

**Labs and website**

| Strand | Question | Recommendation |
| --- | --- | --- |
| 7 | Do labs stay in this repo, or move to the labs project which John said was "probably fine" on 17 Dec? | Keep them here for now, because all the new ones are being built here and scores save directly |
| 1, 5 | Are the 25%, 50% and 75% milestone cards counted on the student's own route? | Yes: out of 82 on 4PH1 and 65 on 4SD0 |

## 3. Open: can wait until after the pilot

| Ref | Question | Recommendation |
| --- | --- | --- |
| Fuel | How do the tanks fill? | **Decided (John, 24 Dec):** each lit star adds fuel; 15 stars in any topics fill the tanks, shown as "9 of 15 stars". The 4-topic and 2-fading rules are gone |
| Topic map | How should the Overview of a topic's notes look? | John, 24 Dec: a real, visual mind map that shows how ideas affect each other; Forces first, then the other seven. **Claude's choices, easy to change:** a small drawing for each idea; four branch colours (Motion, Forces, Effects, Momentum); solid branches and dashed arrows, each with a few words; pointing at an idea fades what isn't joined to it; phones and small tablets get the same ideas in a list, by branch; the topic in the middle is called "Forces and motion". **Notes beside the map (John's idea, 25 Dec):** pointing at an idea shows its notes in a panel, pressing it keeps them. Claude's choices: a 0.13 s wait so passing over an idea doesn't flash it; the notes go back to the kept idea when the pointer leaves; the first idea is kept to start with; shorter link words so map and notes fit one screen. **Cleaner and roomier (John, 25 Dec: "too cramped and too busy", keep the content):** the map spreads out to fill the window and its pictures grow on a tall one; Claude's choice: the dashed arrows are pale, and their words show only for the idea pointed at or kept **25 Dec: all eight topics, on John’s yes.** Claude’s choices: short idea names, group names and which ideas are joined in each topic; Double Award gets its own layout where Physics only ideas would leave gaps; a table too wide for the notes panel is shown one row under another. |
| Flashcards | How should a topic's flashcards work? | John, 25 Dec: one set of cards, not two; they must look like flashcards; students choose which to include; random order; check against their own answer; turn back over; bigger text, examples and only the one or two fundamental words highlighted; doubts about a tick and cross. Forces first, for him to try. **Claude's choices, easy to change:** Flashcards takes the place of From memory in the topic notes; two piles, "See it again" (comes back once more in the same game) and "Got it" (kept for the student, left out next time unless they ask); "Only you can see your piles"; nothing counts towards a star or reaches the teacher; typing an answer is optional; longer questions start unticked; a "Physics only" label on cards Double Award students never see. **25 Dec: all eight topics, on John’s yes.** Claude’s choices: examples only where they help; the facts From memory had are now cards; no card asks for an equation. |
| Rewards C | What counts as 100%? | Settled 25 Dec for books: every star in the topic at Main-sequence (section 6) |
| Rewards 1 | Discovery swaps for Mains and Electromagnetism | Two versions drafted; agree one when images restart |
| Rewards 2 | Reward for full marks in a lab | A cabinet instrument, such as a cloud chamber. John has turned down free mode |
| Rewards 3 | Draft lists: achievements, facts, patches, blueprints, sounds | Send them as one short list to tick |
| Rewards 4 | Surprise odds | 1 in 5 for postcards, 1 in 12 for secret finds, only on real progress |
| Quote cards | When does a card arrive? | Every 3rd star lit, plus each first topic review (**guess**) |
| Lab gems | Show each lab's result as a gem on the plinth? | Yes; mocked up, not confirmed |
| Finished arms | Does a fading star still count towards a bright arm? | Yes, earned stays earned (**guess**) |
| Core skills, exam cards | Where does feedback go on an exam question card with an answer or mark scheme? | Beside Next, in a space kept from the start, so the panel never grows; under the card when the card has one part (Claude's call, 24 Dec) |
| Core skills, word choices | One row of word buttons, or a list? | A list for anything worded; one row only for bare numbers such as marks (Claude's call after review, 24 Dec) |
| Core skills, exam technique mix | How does the target grade change an Exam technique check? | Each of K11, K12 and K15 has at least 5 easy, 5 middle and 4 hard kinds of question, so the grade's mix (5/4/1, 3/5/2, 1/5/4) is met exactly (Claude's call, 24 Dec) |
| Core skills, practical words | Which word for results that come out the same when repeated? | "Reliable", the word in the 4PH1 skill point (accuracy, precision, reliability, validity); "repeatable" is not used, so no question turns on the difference. Table headings are "Extension (cm)" (correction F3) (Claude's call, 25 Dec) |
| Books 1 | Tom Robbins | Quote card only |
| Books 2 | Dawkins | Quote card, not a reserve book |
| Books 3 | The Martian | Classroom Edition |
| Exam 10 | AI marking of written answers | Not now; a trial after the pilot, with school approval |
| Planner 1 | Where the planner lives | Its own page, opened from Home |
| Planner 2 | Breaks | 5 minutes after about 25; none under 35 |
| Planner 3 | Quick checks in a row | Up to three, then a learning step |
| Planner 4 | Spare time | About 5% |
| Planner 5 | Other subjects | Plain blocks for now |
| Planner 6 | Phase lengths | Same as Activities 19 |
| Planner 7 | Who sets weekly targets? | The student |
| Planner 8 | Missed blocks | Just marked; nothing to make students feel guilty |
| Planner 9 | Teacher view of plans | Later |
| Guides | The open items in `docs/guide-conflicts.md` (B1 to B8, B10, B11) | Keep ours for all. For B4 ("Weakest"), Claude leans towards "Needs most work" |

---

## 4. Rules that look out of date: for John to review

Nothing here has been changed. Each stays as it is until John says so.

| # | Where | What it says | What looks wrong | Suggested fix |
| --- | --- | --- | --- | --- |
| 1 | Learn cards (`tools/questions/topics/*/learn_*.json`) | Used to say "Learn this equation well enough to write it down" | Settled (ours, 25 Dec, applying John's 16 Dec rule "equations are never recalled"): re-counted 25 Dec, 0 cards say it; all 345 cards pass check-learn.js, which fails recall wording | Nothing more to do |
| 2 | `HANDOVER.md`, opening lines | "If this file and an older doc disagree, this file wins" | John, 17 Dec: it's a guide and never replaces a rule on its own | Say so in the opening lines |
| 3 | `HANDOVER.md` section 3, rule 2 | Confidence colours always need a second cue (icon or text) | John, 16 Dec: they're fine without icons, because the colours are distinct | Match it to `CLAUDE.md` |
| 4 | `HANDOVER.md` sections 1, 3, 5 and 6; `docs/workstreams.md` strands 1 and 2 | Final art is a demo must-have | John, 22 Dec: not focusing on visuals at all | Say that ChatGPT makes the images and John chooses, that Claude's strands don't work on visuals, and that rocket art is on hold |
| 5 | `docs/workstreams.md`, strand 4 | Calculations: right final value gives full marks | John, 21 Dec: only if exactly right, never on "Show that", and ask before self-marked full marks | Update the wording |
| 6 | `HANDOVER.md`, `docs/rewards-plan.md`, `docs/rewards-schedule.md`, `docs/workstreams.md` strand 8 | 65 stars | John, 21 Dec: 17 Physics-only stars, and 23 Dec: Detection joined to Alpha, beta and gamma, so 81 on 4PH1 and 64 on 4SD0 | Give both numbers |
| 7 | `docs/workstreams.md`, strand 7 | Starts Wed 6 Jan; get the other labs from John; don't redesign his labs | John, 22 Dec: build the new labs; there are no others; the Forces Lab is a first draft and not high quality | Update the brief |
| 8 | `docs/workstreams.md`, strand 8 | Starts Wed 6 Jan | John, 22 Dec: "a better hub" is a priority now | Update the start |
| 9 | `docs/rocket-plan.md`, decisions 3 and 4 | Rocket parts come only from core skills; launch depends on skills due for review | John, 16 Dec (later the same day): skills light the core; parts come from setup and first tries | Remove the old decisions |
| 10 | `docs/rewards-plan.md` | Book when an arm is complete; artefact when it's fully bright; the dome opens at 25%; Pale Blue Dot for every star lit | John, 16 Dec: book at half an arm; artefact when all are lit; no dome; Pale Blue Dot belongs to the shutters | Bring it in line with `docs/rewards-schedule.md` |
| 11 | `docs/rewards-schedule.md`; `HANDOVER.md` open questions | The shutters trigger is still proposed or open | John, 16 Dec: one topic fully lit, and its topic review passed | Mark it decided |
| 12 | Design doc, "Decisions to make" tab | Constellation lines, Mk I needed for launch, and skills building the rocket are shown as decided | John dropped all three later on 16 Dec | Point the tab to this log |
| 13 | `docs/guide-conflicts.md`, A3 | No full check has been run yet | Still true for the pages as far as the records show, so today's will be the first. Question pools have had their own blind reviews | Remove A3 once it's done |
| 14 | `CLAUDE.md`: "students 16px+ body" | 16 px is enough for students | The visual guide (John, 22 Dec) sets 19 px for lessons, 20 px for questions, 16 px for controls and 14 px for captions only. John will judge these on the real pages | Point the line to the visual guide once John has settled the sizes |
| 15 | `CLAUDE.md` (check 1470, 1280 and 1180; laptops first) | Phones only have to work, with 390 checked for question pages | The visual guide (John, 22 Dec) checks every page at 390 and 320 too | Add 390 and 320 to the sizes |
| 16 | `CLAUDE.md`: confirm only when saved work would be lost | One reason to ask "are you sure" | The visual guide also allows it when an assessment rule needs it, such as "Give yourself full marks anyway?" (John, 21 Dec) | Add the second reason |
| 17 | `HANDOVER.md` section 4: Igniting star is small, soft and warm, with no spikes | How the stage looks | The visual guide's symbol for it in lists is a four-point star, which has points | Keep the galaxy as it is; use the four-point symbol only in lists and keys |
| 18 | `HANDOVER.md` section 4 and the visual guide, section 8 | The rocket is the real Starship V3; the guide says "keep the approved exterior" | John, 22 Dec: the rocket will change to a predicted future Starship | Update both once John picks the design |
| 19 | `docs/BUILD-STANDARDS.md` (John's master) and `CLAUDE.md`, Images lines | Gemini makes images, ChatGPT upscales | John, 22 Dec: ChatGPT makes them, and the visual guide says the same | John changes his master if he wants to. New wording for `CLAUDE.md` is with him |
| 20 | `docs/visual-guide.md` sections 2 and 3; `CLAUDE.md`, theme | Study pages have a solid midnight background | John, 22 Dec: "inviting (not black)" | Update both once ChatGPT's light look is chosen |

**Added while writing the checklists, for John's OK:** what counts as a Blocker, Must fix or Polish (`review.md`; the plan named the three but didn't define them), and the check that one signed-in student can't see another's data (`engine.md`); and which small fixes can skip the gate's reviewer (`common.md`).

---

## 5. Waiting on John for something other than a decision

| What | For |
| --- | --- |
| The exam figures file (`05_prototype_figures.zip`) | Every exam part that needs a diagram |
| A check of the 20-keyword Electricity sample (`data/exam/keywords/electricity-sample-for-John.md`) | Key words for the other topics |
| The recording of Sagan's Pale Blue Dot | The shutters moment |
| Edits to the Welcome card, and to the About page's wording (built 26 Dec, `mockups/student/about.js`) | Final wording |
| A check of the three draft quote sets (`docs/quote-sets.md`) | Building the sets |
| Page numbers for excerpts marked Check or Located | Reward books |
| Sheet access, pilot class and dates, mark sheet headings | The working website |
| A glance at whether changes of state and specific heat capacity really are outside Double Award | Stars S76 and S77 |

---

## 6. Settled by John

**How we work**

| Date | Decision |
| --- | --- |
| 7 Dec | Physics first; Edexcel International GCSE, both routes. Apps Script is approved for use |
| 15 Dec | The GitHub repo always holds the latest version; push after every change |
| 15 Dec | Big idea rounds aren't held to the style guide; the chosen idea is |
| 16 Dec | Staff demo fixed for Tue 5 Jan 2027. It needn't be complete or on school systems |
| 16 Dec | Keep working in bursts across areas |
| 16 Dec | Everything can go in the public repo, including in-copyright media John supplies. Embargoed papers never |
| 16 Dec | Old versions are deleted, not archived |
| 16 Dec | Working name "Cosmos"; "website", not "app"; no "Lightkeeper" in student text |
| 17 Dec | The 8-strand plan. No limit on builds a day; no scheduled summary |
| 17 Dec | The full check: a fresh reviewer, about once a day after a busy day, on John's yes |
| 17 Dec | `HANDOVER.md` is a guide; rule changes go to John first |
| 17 Dec | Pop-ups have no ×; anything editable looks subtly clickable |
| 22 Dec | Claude's strands don't work on visuals. ChatGPT makes the images from `docs/IMAGES-TO-REPLACE.md`, with creative control, and John chooses. Replaces "Gemini creates, ChatGPT upscales" |
| 22 Dec | The visual guide that Claude and ChatGPT agreed is in use (`docs/visual-guide.md`). John's two masters are unchanged |
| 22 Dec | Text sizes: use the visual guide's for now. **Not final:** John will judge them on the real pages |
| 22 Dec | No wood inside the ship, the deck included: metal and glass |
| 22 Dec | The mobile version, when we come to it: simplify by hiding elements behind buttons |
| 22 Dec | The student's rocket will change to a predicted future Starship. Its pictures are on hold until John picks the design |
| 22 Dec | Priorities: all quiz questions, all exam questions, new labs, a better hub |
| 22 Dec | For every strand: a fresh reviewer checks anything new, and it reaches John only once the fault list is clear; an automatic layout check on every page at every size; one shared list of his corrections (`docs/standards/corrections.md`) |
| 22 Dec | A full check of everything today, later in the day |
| 23 Dec | John, Claude and ChatGPT have set roles, and design work goes through `design-collaboration/`. Decisions agreed there are in `design-collaboration/decisions.md`. Claude's own dashboard design is paused. The roles are in `CLAUDE.md`, on John's yes |
| 24 Dec | Get one simulation right first, then copy its format to the others. The Radioactivity Lab is good; the other simulations are not good enough yet. We make small design choices ourselves and list them here or in the plan. First one: Wave basics (details in `docs/labs-plan.md`, "Wave basics, new version") |
| 29 Dec | Embargo: every 2026 series (June and November 2026) stays off GitHub. Nov 2025 papers may be included |

**Course, stars and ratings**

| Date | Decision |
| --- | --- |
| 7 Dec | Master spec list from Pearson's current specifications, with official and student wording |
| 14 Dec | Spec points are grouped into stars, the main unit everywhere |
| 16 Dec | One 5-level confidence scale; red, amber and green bands stay |
| 16 Dec | Rate by star; level 3 or "Not sure" opens the spec points |
| 16 Dec | One target grade the student can edit. It never changes real scores, and the site never suggests one |
| 16 Dec | Physics-only content shows only on 4PH1 |
| 16 Dec | Stages: Nebula, Protostar, Igniting star, Main-sequence star; Fading for review |
| 22 Dec | "Review" replaces "Rescue" for fading stars, in everything students read |
| 16 Dec | Three tools only. The equation list matches Pearson's exactly. Equations are never recalled |
| 21 Dec | 17 Physics-only stars (S66–S82) on their own arms |

**Checks, reviews and questions**

| Date | Decision |
| --- | --- |
| 16 Dec | Star checks use that star's questions only: about 10 the first time, 4 to 6 for a review; stop early once a pass is impossible. Stopping early was replaced (ours, 25 Dec) by the fixed 10-question check that sets the stage (John, 23 Dec: one scale out of 10). The old question page no longer stops early (25 Dec); the student website's player (mockups/student/player.js) still does, and its thread has been asked to take it out |
| 16 Dec | A pass relights at once, then a next-day check makes it stick; always worded kindly |
| 16 Dec | Home suggests 2 checks a day (1 in exam weeks); students can always keep going |
| 16 Dec | Topic review: always available, much harder, can light stars; one own question per spec point plus about twice as many exam marks; no hints; about 40 minutes |
| 16 Dec | One timer: compulsory in topic reviews, optional elsewhere; about 1 minute a mark (replaced 24 Dec, see below); unanswered parts score zero |
| 16 Dec | Students tick "I get extra time" themselves (25%) |
| 23 Dec | Extra time is set in the student's profile: 25% as standard, with another amount for the exceptions, and it is added to a paper's timer by itself. The choices None, 25%, 50% and Other (1 to 100) are ours |
| 24 Dec | Whole papers use the real exam time, and "that's the ratio we want to use for our own papers too": about 1.1 minutes a mark (1P: 120 minutes for 110 marks; 2P: 75 for 70). Replaces 1 minute a mark |
| 24 Dec | Three ways to leave a quiz: pause and leave, submit now "even if it's not finished", and cancel or reset, "one of those two" (Reset is our choice) |
| 24 Dec | Videos and other sites: John wants a short list for each topic to approve before any are added |
| 16 Dec | At least 50 versions per star; not guessable; parts don't answer each other; equations never break across lines |
| 16 Dec | Spelling: slips allowed, "Did you mean…?" for sound-alikes, never for another physics word |
| 16 Dec | Radioactivity is the first complete topic |

**Exam practice**

| Date | Decision |
| --- | --- |
| 16 Dec | Marking teaches, but guidance is never forced. One switch, "Guided" |
| 16 Dec | Drawing questions are done on paper, then marked against the points |
| 16 Dec | Skill-tagging of exam questions belongs to another project |
| 22 Dec | Calculations are laid out as formula, substitute, rearrange, answer with its unit, with = signs lined up. All our own working; Pearson's mark schemes stay as printed |
| 21 Dec | Calculations: full marks only if exactly right, never on "Show that"; otherwise show the scheme and self-mark, and ask before full marks |
| 21 Dec | Show how candidates did, in the examiners' words |

**Core skills**

| Date | Decision |
| --- | --- |
| 16 Dec | Four skills, with the earlier 15 as topics inside |
| 16 Dec | Skills brighten the galaxy core from day one |
| 16 Dec | A starting check that only suggests; tests keep their integrity |
| 16 Dec | Command words are taught as lessons; hints in Learn only |
| 16 Dec | Long answers: answer, scheme, mark three examples, rewrite |
| 16 Dec | GCSE only; prefixes from nano to giga |

**Story, Home, rocket and rewards**

| Date | Decision |
| --- | --- |
| 14 Dec | Rewards need evidence; story off shows none but still tracks |
| 15 Dec | No spoilers; pick passages for how good they are, not how famous |
| 16 Dec | Opening quote: Sarah Williams, "The Old Astronomer", also the first card |
| 16 Dec | Real quotes only; John writes any words of his own |
| 16 Dec | Before launch Home is Earth at night, with a black and white star chart; after launch it's the ship's deck |
| 16 Dec | Telescope upgrades at 7 stars or 4 parts, 13 or 8, 20 or 12 |
| 16 Dec | Shutters open after launch when one topic is fully lit and its topic review is passed. **25 Dec, ours:** the topic review is dropped, so the first topic finished after launch opens them (John told, no answer yet) |
| 16 Dec | The rocket is based on the real Starship, with nothing added outside (the design is changing: see 22 Dec, under "How we work") |
| 16 Dec | After launch, drives open short visits and never hold up revision |
| 16 Dec | A finished arm goes to full brightness; all arms finished sets off the core |
| 16 Dec | The shelf's 8 books; a book at half an arm |
| 16 Dec | The 8 plinth artefacts, each when its arm is fully lit |
| 16 Dec | Mission patches, blueprints and sounds of space are in |
| 16 Dec | Three running quote sets of about 8: Looking up, Discoverers, Leaving Earth |
| 21 Dec | In a focused arm's list, the stage sits under the star's name |
| 22 Dec | One Home layout for story on and story off. Story mode changes the picture, words and rewards, not where things are (`docs/student-view-brief.md`) |
| 22 Dec | Students see their average confidence for each topic beside that topic's other measures, and click to open and see everything |
| 22 Dec | The site should be "somewhere inviting (not black), clear visuals, easy to navigate. Info should be useful, or not exist". John wants us to take the initiative on design. **Our reading, not confirmed:** working pages become light; the galaxy, star chart and launch keep their night sky |
| 22 Dec | Build in a threshold: show "not enough answers yet" instead of an early judgement, "or at least show it differently (eg. smaller/fainter?)". **Ours:** a white box with small grey words and a dot in its usual colour until there are enough answers. **The numbers are ours:** 5 answers for a star; 10 answers across at least 3 stars for a topic; one teacher-marked piece with 10 or more marks on a topic judges it by itself. In `RULES.judge`, `mockups/lightkeeper/star-rules.js` |
| 22 Dec | No to teachers setting work through the teacher view: the website is student led. No to common wrong answers for the class |
| 31 Dec | **Changes the row above.** Teachers can set work for a class: a quiz, simulation, activity, exam questions, past paper or a goal such as "light 2 new stars"; copied to a second class if wanted; a "Set by your teacher" section on Home. Built "whether we're using it now or not", so it stays switched off. **Ours:** the details in `docs/set-work.md` |
| 23 Dec | Teacher view: fine for now, with the topic icons as placeholders. "Teach next" comes out, because it tells the teacher what to do. A class overview can take the right-hand panel. **Ours:** "Check in with" and "Work on first" came out too, and what the overview shows (`docs/teacher-view.md`) |
| 26 Dec | Teacher view, page for one student: "looks pretty good". No key for the percentages, because the numbers are shown. Too few results: show the percentage anyway, marked as provisional. **Ours:** its own colour, faded and striped, no edge, the same on the class page |
| 26 Dec | Teacher view: our class page (`mockups/teacher/class.html`) "looks right for the moment. I think we can roll that out." **Ours:** a page for one student in the same look, then both replace the teacher view in the hub, which John puts live himself |
| 26 Dec | Home plinth plaques (John: names spilling onto two lines "doesn't look great"). **Ours:** each plaque shows only its topic name, on one line; before launch the plinths stand in two staggered rows so long names fit; the count stays in the hover line and the dots. |
| 24 Dec | Teacher view: ChatGPT redesigns it from John's notes, and the built page doesn't change until he approves. He wants exam grades, predicted grades, core skills averages and how much has been done, not percentages alone, and less in the right-hand panel. His notes are in `docs/teacher-view.md` **Later the same day:** predicted grade and target grade are the same thing, so there is only one, entered by the student or imported |
| 23 Dec | Student dashboard: the direction is agreed, but not the final look or the build. **John agreed, as recorded by ChatGPT** in [its response](../design-collaboration/reviews/2026-12-23-dashboard-review-response-chatgpt.md): "2 of 10 strong" instead of "% complete"; Key ideas, Confidence and Exam bars; core skills as an equal column that also feeds the sessions; My results in the navigation bar; no Resources tab. The full list is in `design-collaboration/decisions.md` |
| 22 Dec | Question pages: one large question on a calm page, with a clear marked state and the reason |
| 22 Dec | After a quiz, the student can go straight to an improving page built from what they just got wrong (John's idea). The details in `docs/student-view-brief.md` are ours |
| 22 Dec | **Ours, not John's:** a finished task offers the next one, and a star's page shows one step at a time. Asked by card, then withdrawn when he asked us to take the initiative |

**Lighting a star** (John, 22 and 23 Dec, by card and in the project chat)

| Question | Answer |
| --- | --- |
| What does a score make a star? (John, 23 Dec) | One scale for everything: checks, simulation quizzes and the diagnostic test. Out of 10: 0 is a nebula, 1 to 4 a protostar, 5 to 8 igniting, 9 or 10 main-sequence. Replaces "40% at target grade 6, moving 5% per grade" (22 Dec) |
| Does the target grade move the marks? (John, 23 Dec) | He first asked for slightly shifting ranges, then leaned towards adjusting the questions instead: "in a way it makes sense to adjust the questions". He hasn't signed off the details. His worry: a student aiming for a 4 could do the same work as one aiming for a 9 "and not see any kind of notable difference". "Where the difference would still come, though, is with the exam questions. And maybe that's okay then" |
| Question mix: ours, not confirmed | Out of 10 questions, recall, apply and stretch: 5, 4, 1 for targets 1 to 4; 3, 5, 2 for targets 5 to 7 and with no target; 1, 5, 4 for targets 8 and 9. On each star, a main-sequence score makes the next questions one step harder and a score below half one step easier. The mix is fixed during a check. We set the difficulty labels ourselves, and no students have tested them yet |
| Stretch questions: ours, not confirmed | How many stretch questions a student has got right is shown on each star and topic page once one has been answered, as a fact only: never a grade, and never advice to change the target |
| Later idea, not being built | Showing a range of grades from exam marks. John is interested in telling students the level they're working at, but at first we would be guessing |
| Exam marks: ours, not confirmed | Exam questions and teacher-marked exams use the same scale |
| Simulation quizzes (John, 23 Dec) | They keep their 10 questions and count the same as a Star check: they raise a star or renew it. The diagnostic test has three questions a star (24 Dec) |
| Where is a star's check? (John, 24 Dec) | In its simulation: "if they want to do the star check, that is actually going to be in the simulation". Ten questions, and "each simulation test only covers 1 star". The Learn steps in the lab are optional, the test isn't. Ours: a star with no simulation test of its own has the same ten-question check by itself |
| What is a quick check for? (John, 24 Dec) | Five questions, afterwards: "I think the quick check is valuable". It replaces the ten-question first quiz outside the lab. It keeps a main-sequence star bright (4 out of 5, as before) |
| 6/10 in the simulation, then 5/5 on a quick check? (John, 24 Dec) | It becomes main-sequence and starts fading after one day: "I suggest we keep 5 out of 5 as going to main sequence". Quick checks open only once the star reaches a threshold on its ten-question check: "They need to meet a threshold of that before they move on to the kind of 5-question refresh stage". Below it, they take the check again. Ours: the figure of 5 out of 10 (`RULES.open`). Ours: it has to be on a later day than the check |
| Story and rewards (John, 24 Dec) | Story mode starts on; students are offered the option to turn it off, and the switch sits in the top bar. Discoveries are on hold: "We can reintroduce them if we need them later". Rocket fuel stays, before launch only ("yes to your idea about the lit stars"): first tries build the 15 parts, each lit star adds fuel, and 15 lit stars in any topics fill the tanks. No topic or fading rules, which replaces the 16 Dec fuelling rule. |
| Core skills as stars (John, 24 Dec) | 15 stars in the core, one for each topic within the four skills ("let's go with these 15 then, and we'll have the same rule"), not 48, which "does seem like a lot". Learn is the skills lessons, with no simulation; then a 10-question check, a threshold, and 5-question quick checks. The 48 points stay underneath. Ours: they count towards the 15 for launch, the Mk I, II and III levels go, and rewards for a quarter and half of the stars count topic stars only. On the student website, 24 Dec: the Map, My results, Confidence and How it works show the 15 (a rating covers all of a star's points); one opens for study once `COSMOS_SKILL_READY` lists it, and until then it opens its exam results |
| Inside a star (John, 24 Dec) | Three choices: Learn (the simulation), Check, Exam questions. Replaces the four of earlier that day. Flashcards and mind maps go on the topic page, under the whole topic, and can also be reached from the main hub, with simulations. Links to other sites or videos, if we add any, sit in revision materials. Built, ours: one tab, Resources, in place of Simulations (`mockups/student/resources.js`). Videos (John, 24 Dec): two for each topic, the same two makers throughout, in Revision materials (`mockups/student/videos.js`); no outside notes or flashcards |
| The diagnostic test, exam marks and teachers' exams (John, 24 Dec, on the diagnostic) | The diagnostic isn't capped: "if a student comes in and they are extremely confident, then there's no reason for us to kind of limit them". "I think we just raise the thresholds": full marks makes a star main-sequence (John: "5 out of 5 would give it main sequence"; three out of three since the change in the next row). So they don't all fade the next day, which he didn't want, and because "the assumption is that they've not just simply learned this", their first review is "at least a week after": 7 to 12 days, spread by star number so no more than 3 of a topic fade on one day (the spread is ours, `RULES.settle`), then 1 month and on. Exam marks and teachers' exams still stop at igniting (ours). `RULES.strongBy`. All eight topics have one (24 Dec) |
| Three questions a star in the diagnostic (John, 24 Dec, 17:23 UTC) | "80 questions is a lot, though. Let's reduce it down actually to 3 questions per star... It's only a overall review anyway, and if they kind of get any wrong, then that star doesn't reignite." Forces is now 48 questions, Electricity 36, Waves and Matter 30, Astrophysics 27, the rest 24. Three out of three makes a main-sequence star, or restores a fading one. Anything less leaves the star's stage as it was and puts it first on the list to learn. Ours: the three cover three different spec points (or every one, on a star with fewer) and at least two kinds of question; with the story off such a key idea says Started |
| The new dashboard is the student website (John, 24 Dec, 17:23 UTC) | "the new dashboard should replace the old one now". With the story off, Home is `mockups/student/dashboard.html`; its Story switch opens Home with the story on, and that page's switch comes back. `home-plain.html` and the older `mockups/student/index.html` forward to it |
| The Map's side panel (John, 24 Dec, 17:22 UTC: "Build it with our changes") | A light panel beside the galaxy, from ChatGPT's design: how much is strong, started and not started, a link to what is due, one suggested step, then Learn, Quiz, Exam questions and Simulation inside each topic, then the key ideas. Nothing chosen shows the whole course, with Home's own next step. My results suggests the same step as the Map. Ours: `#map/review`; the four things on a single key idea and on core skills; on a phone the panel is the Map, without the galaxy |
| Reasons for lost marks guide the next session (John, 24 Dec: "we can use that data to help us kind of create better revision strategies and revision plans") | Rules ours, agreed between the exam practice and student view threads, awaiting John. Knowledge: Learn then Check on that key idea, until a later quiz gets half right; a key idea that is already strong gets only the lesson, once. Application: different exam questions on it, from the next day, until one gets full marks; it waits while there are corrections to do. Only the newest open reason, one a session, after due reviews and corrections, and not in a test plan, nothing older than 4 weeks; a 20-minute session leaves Application out. Exam technique three times in 4 weeks: one of the Exam technique skills (K11, K12, K15, live 25 Dec), until a check on one gets half right; only when there is no other open reason, no exam close and no topic chosen. Reasons change no stars, grades or difficulty. Shown in How it works |
| Plan page on the dashboard (26 Dec; ours, easy to undo) | No new design. Same frame and words as the other pages; pressing a line opens the one Edit plan, which now has Swap (agreed 23 Dec); My week shows tests and exams on their day. A recommended session of about an hour, with no topic chosen and no exam close, has at most one core skill step: due for review, then lowest quiz, then no quiz yet (John agreed 23 Dec that core skills feed sessions; the choice and the hour are ours) |
| Progress over time, a tab on My results (John, 26 Dec: stars and when, average confidence for each topic, exam results) | **Ours:** key ideas started and made strong as a running total, with the days they became strong; one small confidence chart a topic; exams in order, each with its estimated grade, the average so far and the target grade. Exams under 30 marks, untimed or part finished show as rings outside the average. The website keeps a topic's new average on days its ratings change (`confLog`, newest 100 days), so a signed-in student's confidence history starts from 26 Dec. Files: `mockups/student/progress.js`, `progress.css` |
| Topic diagnostics cover a range of difficulty (John, 26 Dec, said of the core skills one; the coordinator applied it here) | **Ours:** each key idea gets one easy, one medium and one hard question, on different spec points; the first question is easy, every part of the test has all three levels and three hard ones never come in a row; the result shows the easy, medium and hard scores in the same words as the core skills one, unless nothing was right. Still three a key idea, and 3 out of 3 for strong. Every key idea in the eight topics has all three levels. Code: `pick()`, `build()`, `levels()` in `mockups/student/diagnostic.js` |
| The student website opens quickly (John, 26 Dec: "unbelievably quick") | **Ours:** Home is drawn from the files it needs; the lessons, notes, flashcards, tools and other pages are fetched straight after (`mockups/student/later.js`, list `COSMOS_LATER`; style sheets marked `data-late` in dashboard.html). A page or button pressed first waits for them. A new script for a page other than Home goes in that list. Fonts are kept with the site (`fonts.css`), and the sky and Map pictures are smaller |
| Target grade 1 to 9 on the student website (26 Dec) | Lowering shows a warning, raising asks first, as John agreed on 16 Dec. The first choice is kept without asking |
| Diagnostic test on every topic of the Map (26 Dec, ours) | Under Quiz while there is one to take, and beside the suggested step on a topic not started. The key idea's Quiz button opens the simulation at its Check |
| Front page (26 Dec, ours) | Student website: four students, each with Story on or Story off. Teacher website: one card. The older mock-ups are no longer linked from it, so they don't look like part of the site; none are deleted, and the list is still at https://jmitchellep-gif.github.io/revision-hub/mockups.html (coordinator, 26 Dec). One setting, `lk-game`, says whether the story is on for every page |
| Confidence shows what each key idea covers (25 Dec) | JOHN: opening a key idea on Confidence says what a student needs to know and be able to do. JOHN: confidence first, then quizzes, then exam questions, and clearly different colours for the last two. Ours: the wording (mockups/student/covers.js, one to three sentences from the specification points), the same for core skills, exam questions in plum (--dash-exam), the same order and colours on Home and My results. |
| Leaving a quiz part way (John, 24 Dec) | Three choices. Pause and leave keeps the answers and comes back to the same question, also if the page is closed. Submit now scores out of the full number, so questions with no answer get no marks. Reset clears the answers, saves nothing and starts again with new questions. The names and details are ours; in the diagnostic and in a quick check on several stars, a star with nothing answered is left as it was. Everything paused is listed under one Paused button on Home |
| Topic notes and flashcards (John, 24 Dec) | They "can just be literal revision tools", and "after using them, we can offer a quiz on it". Using them counts for nothing; the quiz counts |
| What makes a main-sequence star? | One pass at 90%. This replaced "two passes at 70%, a set time apart" the same day |
| Then what? | It fades after a growing gap: 1 day, 3 days, 1 week, 1 month, 3 months, 6 months, 1 year |
| Reviewing late (John) | It changes nothing: the next gap depends on how many reviews they've passed. "They have still effectively only learnt it twice" |
| Suggested by Claude, John told | Failing a review takes it back one gap. Home offers at most 3 fading stars a day, longest faded first, and never shows a count. If the next fade would fall after the exam, it comes 3 weeks before it, where an exam date is set |
| Also suggested by Claude, not confirmed | Restoring a fading star takes 80% (4 out of 5). 90% is the same for every target grade. The limit of two checks a day doesn't apply to reviews of a fading star. A 90% pass needs at least 5 questions or marks, marked by the website or the teacher. Only main-sequence stars fade; an igniting star waits for its 90% |
| Diagnostic test (John, 23 Dec) | One topic at a time, optional, three questions on each star (24 Dec; ten, then five, before that), mixed, with nothing marked until the end. All three right is a main-sequence star straight away, and its first review is the safety net. The end shows every star tested with its score and stage, then where to start, with no overall score. Radioactivity first |
| Diagnostic test: ours, not confirmed | Every star gets all three questions, because stopping early would hint at how it is going. Its mark is shown, on the result and on the topic page (this replaces our first rule, which hid it: John finished the test and couldn't see a result). Main-sequence stars are left out unless they are fading. It is taken once a topic, and doesn't use up the two checks a day. A fading star with all three right is restored, never set back. A sound-alike spelling counts as right without asking "Did you mean", which would show how it is going. A student can go back one question, which clears its answer. The end lists the stars best first. Each opens the questions it was asked, wrong ones first, with the right answers and the reason. The student's own answers aren't shown, because they are never saved. Nothing on Home says a test is part done, because Home is paused |
| Practicals pages (John, 26 Dec: "going to be useful and important"; on density: "actually really good", "a little bit too wordy in places") | One page for each of the 14 practicals named in the specification (current and voltage, 2.9, is written into its point rather than listed as a practical). Ours: density cut to about half its words, and the other 13 follow it: method, variables, results, common mistakes, past exam questions. They sit with the content, by topic; general practical skills stay in the core skills. Every mistake comes from a released mark scheme or examiner's report. "Go through all" opens only that practical's questions (#go/P5.4) |
| Skipping a diagnostic test (John, 26 Dec) | "If they choose to kind of skip that diagnostic or whatever it might be, then we just simply don't give them a starting grade and they go straight through to the learn sections. The diagnostics shouldn't be compulsory." |
| Skipping: ours, not confirmed | Skip the test is beside Start on Home, Plan and the Map, and under Stop part way through. Skipping saves nothing, even key ideas already 3 out of 3; Submit now is there for a student who wants their answers to count. The session is planned again with lessons first, the test isn't suggested on that topic again, and it can still be taken from the Map under Quiz |
| Exam year at sign-up (John, 26 Dec) | "On sign up we're going to have to find out what year the student is going to be sitting their exams, because it might not only be year 11 using this, it could also be year 10, year 9". Either question will do: "we could either ask them when their exam is, or we could ask them what year they're in" |
| Exam year: ours, not confirmed | One question on the first visit to Home, "What year are you in?", with choices that show both: Year 11, exams in summer 2027. Only the exam year is kept, so the year group moves up by itself each September. The target grade is asked next if it isn't set. It can be changed from the student's menu. The science papers' dates are written down once, in state.js, and a summer without a published timetable shows no dates, only about how many months away it is |
| Revision plan rules (John, 26 Dec) | He chose "Yes, big ideas first" for rules 1 to 12 in [`plans/revision-plan-rules.md`](plans/revision-plan-rules.md): "how can we get the best grade possible with that amount of time". Every daily session and test plan follows them. The figures are ours, kept in one place (`R` in `mockups/student/plan-rules.js`) and shown to students on How it works. Ours too: Home shows "Exam marks covered" as a share of all exam marks and the number of key ideas; Plan says what the weekly physics time should cover by the last physics paper, and what another hour would add; a new student is asked their year, then their target grade, then what they have covered in school; mixed exam questions (15 marks) in the last four weeks. Not built: anything special for a target of 5 or below or very little time, which John is still deciding |
| In school, on Confidence (John, 26 Dec) | The top of each topic asks "In school:" with "Topic not started", "Learning it now" and "Topic completed" (his words), so a topic not started is complete in one press. Ours, agreed with the coordinator: one record with Covered in school (`Stu.mine.school`), the same words in both; while learning it, every key idea has a "Not learnt yet" tick box beside its rating (John's idea, 26 Dec), and a ticked one can't be rated, isn't in the average and isn't in the plan's new ideas; so ratings 1 and 2 became "Can't do it yet" and "Can do parts of it" (ours, John told); a topic not started has no low rating and stays out of "Worth checking again". Every topic is rated when `StudentSchool.rated(t).all` is true for all eight |
| Diagnostic result (26 Dec, ours, after the outside review) | A sentence on what the student knows and one next step. The list of every key idea with its mark is open beside it, or behind one press when most of the marks would be 0/3. The test shows "Question 5 of 36" |
| A low score in a session (26 Dec, ours, after the outside review) | The step in the simulation is called "Simulation and quiz" and shows the quiz's score. Under 5 out of 10, the next step is to go back over the idea (a point that was missed, or the lesson after 0), instead of its exam questions |
| What the stages are called (John) | Teachers see the star names, with the percentage and no other explanation: Nebula, Protostar, Igniting star 50%, Main-sequence star 90%. Students with the story off see Not started, Started, Getting there (50%), Strong (90%). "Secure" is gone: it sounded too generous for 40% |
| How exam results are shown (John) | Exam questions are one mark, kept apart from Star checks, with a smaller line under it such as "40% automarked" (the share, by marks, that the website marked) |
| Kept | Fading never takes back a stage, artefact or book |
| Where the numbers live | `RULES` in `mockups/lightkeeper/star-rules.js`, and nowhere else |
| Test dates and progress over time (John, 23 Dec) | Save a student's test dates, just the date and topic. Keep dated data even where nothing shows it yet, so progress over time can be shown later. (What a student answered: changed on 24 Dec, next row) |
| Revision plan rules (John, 26 Dec, card) | "Yes, big ideas first": the 12 rules in `docs/plans/revision-plan-rules.md`. A student moves on at 5 out of 10, about a quarter of the time is review, the last four weeks are mostly exam questions, and new ideas start with those worth most marks in every topic. A chosen topic always wins. The figures are ours. Replaces waiting for Strong before a new idea, and the phases in Activities 19. Not built yet |
| Easier marks first (John, 26 Dec, card) | "Yes, add the rule": rule 13 in `docs/plans/revision-plan-rules.md`. Under an hour and a half a week, a plan starts with the biggest quarter of ideas in every topic. With a target of 5 or below, the exam questions most students got right come first within each idea. His aim: "how can we get the best grade possible with that amount of time". Live 26 Dec (70ef111, easiest questions first in 24bb78d) |
| What a student aiming for a 4 or 5 should know (John, 26 Dec) | "Let's build this in": the key ideas are in three groups, know very well, worth a go and leave until last, with a separate list for Double Award, which most of these students take. Some fundamentals are known "very, very well" (8 out of 10, not 5) and rarely examined ideas wait. Rule 14 in `docs/plans/revision-plan-rules.md`, lists in `docs/plans/lower-target-ideas.md`. Which ideas are in which group is our sorting, which John approved as a concept. Live 26 Dec (70ef111; a24be62 keeps the main ideas known in the last weeks, so more hours help) |
| Revise for a test (John, 24 Dec) | "Yes, build it now", with "a tiny bit of optionality": students "should be able to choose how many marks it's going to be and so on". They choose the topic, date, time on each day, marks in the timed test and which key ideas are on it, and get a plan for each day. Ours, not his: plans start 28 days before; a day's time starts from the student's own physics blocks, or 40 min on Mon, Wed, Fri and Sun; the timed test takes 1 min a mark (about 1.1 since the timing decision of 24 Dec) plus 10 min to mark it, starts at up to 30 marks, and is the last session but one so there is time for corrections; if time runs short, every key idea still gets at least a short visit (its lesson without the quiz, or a five-question review of one tried before), weak ideas get the full visits, and the plan says so (26 Dec, after the outside review; before that the last new ideas were left out). Only when even short visits of 3 min don't fit are the last ideas left out, by name; My week shows the sessions; two tests under four days apart take turns |
| Rules students can see (John, 24 Dec) | Thresholds such as the 30 marks are shown to students. Ours: a few words where each one matters (the average exam grade, check buttons, Make a test) and one page, How it works, in the student menu (`mockups/student/how.js`). Its numbers come from `star-rules.js`; rules still waiting for John are left out |
| Grade on a test students make themselves (John, 24 Dec) | Yes, an estimated grade from 30 marks, the same rule as every other timed paper, and it counts in the average exam grade. Claude and ChatGPT had suggested marks and percentage only |
| Answers and reasons for lost marks (John, 24 Dec, replaces "never save answers") | Save the option chosen or number typed, to help review questions later, and why marks were lost, to guide revision. The website works the reason out where it can ("if we're able to do it, we should"); the student can change it. Long written answers are not saved, and none of it goes on the teacher pages |
| Feedback names (John, 24 Dec: "give them the option to be anonymous") | Sent with the student's name unless they tick "Send without my name". How far that goes: `docs/hub.md`, "Feedback" |
| Barely started papers (coordinator, 24 Dec, not John; easy to undo) | A paper with nothing answered gets no marks or grade and is not saved (coordinator). Under half its marks answered: marks kept, no grade, and it does not count in the average exam grade (Claude's choice). Shown under Grades in How it works. Code: `tooFew()` in topic-views.js, `counts: false` on the saved row |
| Covered in school (John, 25 Dec) | Students say when each topic was started and finished in school, with dates, so that tests can be built "only on the content they covered", kept apart from what they have covered on the website. Ours: Not started, Started or Finished with editable dates; key ideas to tick while a topic is part-way; Make a test offers Everything or Covered in school, and starts on Covered in school once there is enough to fill a test; a question with any part that needs something not covered, in any topic, is left out whole (second needs are in `data/exam/also-needs.json`). It never changes a star, a mark or a rating. Code: `mockups/student/school.js` |
| Naming the force on an object (John, 25 Dec: "we should just use one term only, and our term is going to be weight") | Our own text calls it "weight", and defines weight as the force on an object due to gravity. Not "force of gravity", "pull of gravity", "gravitational pull" or "gravitational force". Pearson's printed text is unchanged, and typed answers still accept every term the mark schemes accept. Where "weight" is wrong (orbits, stars and nebulae, the types of force, third-law pairs) we say "gravitational force", because Pearson's specification does; that part is ours (John, 25 Dec: "I will just defer to your judgment on this one"). Rule T14 in `docs/standards/corrections.md` |
| Reasons for lost marks (John, 24 Dec: three reasons, worked out where the answer shows it, skippable) | Ours: one reason per part that lost marks, never for blank parts. The website sets it from a wrong option's cause tag (data/exam/causes.json), or Exam technique when the number is right but a typed unit is wrong or it is within 1% (rounding). Clicking the chosen reason again clears it. On a single question it saves at once; on a paper, test or topic review all parts are written together when marking ends, then each change at once. Label "Reason for lost marks"; hover names say what each reason means |
| Exam parts that weren't ready (coordinator, 25 Dec, while ChatGPT is out; ours, easy to undo) | 1,967 of 1,974 released parts now served, up from 1,795. Single questions get the ruler, protractor and pen tools wherever a part is measured or drawn on its picture, and parts that build on the student's own graph or line show the earlier question so the student draws it there. Held-back schemes are rewritten by hand in data/exam/part-fixes.json as one mark point a line, in the scheme's words; a group capped at two, or levels such as '2 rows correct = 2 marks', become points that add up the same way. Where our scheme copy lost the answer grid, the answer is worked out from the physics and listed for John to check in data/exam/part-fixes-for-John.md. 7 parts stay held, listed there |
| Join the boxes (John, 25 Dec: "draggable rather than trying to draw lines... if we have a function to kind of draw a line, that's just as good") | Ours: the paper's own picture with a line that snaps from dot to dot (press one box then the other, or drag; the same pair again takes it away; Undo and Redo). The website marks it from data/exam/join-lines.json with each scheme's rule: minus one per extra line, a box's mark lost for a second, wrong line, or "at least N right". 8 released parts, on single questions, papers and tests |
| Papers not finished (John, 25 Dec: no mark recorded for a student who answers one or two and leaves) | Ours, from the coordinator's suggestions: leaving keeps a paper paused and saves nothing. Handing in with parts blank asks first; with under half the marks answered, "Have you finished this paper?" (Not yet pauses it). Time running out asks nothing unless under a tenth was answered. Saved as " few" (under half) or " early" (handed in before time with blanks); only those show a "Don't count it" button, which sets the sitting aside as Not counted (lk-not-counted, docs/hub.md); "Count it" puts it back. One threshold, half the marks, for both |
| A circuit drawn from scratch, then added to (coordinator, 25 Dec: carry the student's circuit forward to 2101-R Q12(a)(ii)) | Ours: the paper's printed variable resistor in a blank space the size of the paper's answer space (faint edge), used in both parts; in a paper the drawing from (a)(i) is still there in (a)(ii). On its own (a)(ii) shows that space to draw on: a voltmeter across the printed variable resistor earns both marks, so a student who skipped (a)(i) can still answer. All 1,974 released parts now served |
| A paper left part way (John, 25 Dec: students who "have to go off somewhere") | Ours: a started paper or test is kept in the browser with its answers and drawings (it already was); its clock now stops from the moment the tab is closed or put away, and after more than a minute it opens paused, so time away is never lost. A reload or a quick look at another tab changes nothing |
| Extra time set in one place (walk-through before the outside review, 26 Dec) | Ours, agreed with the coordinator: the story menu (profile pop-up) gets the student view's choice, None, 25%, 50% or Other with a typed amount, saved as lk-profile extra and extraPct; a paper, test or topic review start page no longer has its own control and says "Extra time: 25%" in a plain line, with the minutes already including it |
| A wrong final answer took full marks (outside review, 26 Dec; builds on John's 21 Dec calculation rule) | Ours: 352 calculations now carry the scheme's final value, read from the schemes by `tools/topic/extract_answers.py` and checked by a fresh reviewer (88 corrected in `data/exam/answers/_auto-fixes.json`; for John to spot-check). The answer mark (the last mark point) can be ticked only when the typed final answer is one the scheme accepts, allowing for rounding and units, or, only where the scheme allows an error carried forward, after the student says "I carried an earlier answer forward" (John, 26 Dec: a wrong final answer earns the working marks only; this replaced "I think I'm right", which unlocked the mark on any part). Method marks stay the student's to judge. Ticking marks with nothing typed asks once, "Did you answer on paper?". This replaces "Give yourself full marks anyway?". After a fresh review the same day: values, ranges and "rounds to" notes in the scheme's accept lines count too; a unit typed another way counts (volts, m/s², a prefix such as 79.4 kPa, 29% for 0.29); where the last mark point is for significant figures, the lock sits on the evaluation point; schemes that cap marks per group ("max four from") stop at each cap (`data/exam/mark-groups.json`, 15 parts) |
| Coming back to an exam question (John, 26 Dec: the website flags a question done poorly, and a student can flag any question to revisit; "marks back" not going ahead) | Ours on his idea: a part marked with under half its marks is flagged by the website; every finished part, on single questions and on marked papers, tests and topic reviews, has a "Come back to this" toggle. A website flag clears itself when the part is next answered with half its marks or more; the student can clear either kind. Saved in `lk-flags` (one entry per part: part, star, by site or student, t, who, got, of, done), ids and marks only; format agreed with "Build a better working hub". Blank paper parts are not flagged. No list page yet. |
| Topic review length (John, 26 Dec: 55 to 70 minutes "should be like a full exam, not a topic review"; 40 minutes as agreed earlier) | Ours: every topic review is 36 marks, 40 minutes at the papers' rate, plus extra time. About a third are quick questions (at least one per star), the rest exam parts, one per star first, then picked so the marks by kind of question follow the topic's released questions. Never under 33 marks, so the estimated grade still shows. Replaces "one question per spec point plus about as many exam marks". |
| Kinds of made test (John, 26 Dec: "choose the right kind of test"; notes on a weak spots paper too; reattempt questions; the weak spots grade "add to their record") | Make a test: Questions = Fair paper, My weak spots or Reattempt questions; Notes = Off or On (our topic notes for each question's key ideas open above it). Every kind shows an estimated grade on screen under the usual rules (30+ marks, timed). Recorded: a fair paper without notes; a weak spots paper without notes only if the student presses "Add to my record" (can be taken off). Never recorded: notes on, reattempt questions (they have seen those schemes). Ours: the weights that pick weak spots (flagged or under half marks first, then marks lost per key idea); reattempts show "Last time X out of Y, now A out of B" after marking; saved ids end -weak, -redo, -notes; lk-on-record {sit: true}. |
| Reasons for lost marks on papers (John, 26 Dec: only makes sense question by question; at the end of a paper "an extra chore") | Papers, tests and topic reviews no longer ask; the website still keeps the reasons it can work out itself. Marked results show "Where the marks went" by type of question (our groups of the bank's types). Single questions keep the row for now. |
| A typed answer out by a power of ten (John, 26 Dec, shortlist idea 1, the simple part) | The marking feedback says the digits are right but the answer is 10, 100 or 1 000 times too big or small; marks never change. Not for answers whose sign matters or whole-number counts (ours). |
| Difficulty ratings: the hard test's name (coordinator, 28 Dec, from John's "challenge me on what I get wrong"; John can change it) | Make a test's test of mostly hard questions (ratings 4 and 5) is called "Challenge". Built once John's ratings are in (docs/plans/difficulty-ratings.md). |
| Difficulty ratings: questions rated 5 (coordinator, 28 Dec; John can change it) | Never locked: a student can choose any level. Suggestions (plans, runs, "next level up") offer a 5 only once the key idea is lit. |
| Book passages (John, 15 and 16 Dec; in the books 25 Dec) | All 8 are in `books.js`, exactly as John pasted them, credited with author, book and chapter. Our note that they were still missing was wrong |
| Arm complete (earns the space image; earned the book until 25 Dec) | Every star on the arm lit, so Igniting or better |
| Rewards (John, 25 Dec; replaces the 22 Dec draft) | Artefact: a topic's first star lit. Space image: a topic finished, every star lit. Book: a topic mastered, every star Main-sequence ("we should have a different reward for completing the topic at 100%"). Rocketry: finishing, then mastering, each of the 4 core skills. Quotes belong to the big moments, one each ("these are much cooler… I think that's agreed"); he rejected eight exam and review benchmarks for them. Whole-course milestones stay big moments and each leaves something for good ("something should stay"); the blast doors stay open. Videos can be skipped at the time and watched again later; the launch ends on the Pale Blue Dot card, itself playable with Sagan's voice. Triggers and what stays: the coordinator's proposals, which he liked. Ours: the doors need the first topic finished after launch, without its topic review; space images and rocketry cards arrive in a fixed order; demo core skill level 2 = finished, 3 = mastered. Full list: `docs/reward-paths.md`; code `LK_RULES` (`artefacts.js`) and `rewards.js` |
| Core skills artefact (John, 28 Dec) | A ninth plinth and artefact for the core skills, the same size as the others, in the middle of the row; clicking a plinth opens its topic. The object: the silicon-28 sphere ("go with the sphere"). **Ours:** sphere AVO28-S5, found when the first core skill star is lit |
| Rocket parts are built for real (ours, 25 Dec; easy to undo) | "Go to" on a setup task opens the place where it is done, and the part is built when it is done there: the profile's target and course, every star rated, first use of each tool, an arm explored on the star chart, exam dates or weekly times in the planner, a lab check, a Star check, an exam question, a core skill result, the telescope. Opening a simulation or Spot the error counts as soon as it is opened. "Try a core skill rung" is now "Try a core skill", since the skills are stars |
| Galaxy Map details (ours, 25 Dec; easy to undo) | Pointing at an arm or the core dims the picture under its stars (John's idea); a chosen topic turns its arm upright with every key idea named; story on, the centre is softened a little so the core stars show. Full notes: `design-collaboration/briefs/2026-12-24-map-core-claude.md` |
| Galaxy Map, finishing (ours, 25 Dec; easy to undo) | Choosing a core skill group zooms into the core and names each of its stars. Keyboard: Tab reaches the names (14 stops, not 96), arrows move between names of the same kind, Enter opens, Esc steps back one level. Story on, before the shutters open, the picture is a colourless chart (as agreed in the Map plan); the marks keep their colours because they carry meaning. |
| Galaxy Map, John's 25 Dec feedback (ours where his words left it open; easy to undo) | Pointing at a star in the whole course names it in its topic's label (in place of the count); a long name moves the label a little, gets a little smaller or takes two lines, whichever covers least. Core stars show "group · star" in the Core skills label. In an opened topic its key ideas are already named beside their points, so the label stays as it is, and faded stars of other topics are not named. Clicking empty Map space in any opened view (topic, key idea, core group, review) goes to the whole course; a drag does not count. The opened arm runs down the page. Painting slightly brighter: filter saturate .34, brightness .74, dim .14 (was .3, .62, .22). |
| Using the website without signing in | Not possible, other than the demo (John, 28 Dec). **Ours:** the front page says "This is a demo. Students sign in through the school page, where their work is saved."; the menu says Demo by a made-up student's name (in More on a phone), never for anyone signed in |
| 1 Jan 2027 | After the outside audit (John). **Class trial:** after the demo, in January, not before. **Rounding:** follow Pearson's mark scheme: an answer rounded to 2 significant figures scores wherever the scheme accepts it, and is refused only where the scheme says not to. **Story:** on from the start. **3 out of 3 on a diagnostic test:** stays Strong; how to make a lucky guess less likely is still being discussed, so nothing is built |
| 1 Jan 2027 | Rounding rule for our own questions, which have no scheme. **Ours, not built yet (after the demo):** a correct answer rounded to 2 significant figures scores when the calculation multiplies or divides, as Pearson's schemes usually do ("any answer that rounds to 4.8", 4400 for 4383, 370 for 371.4). It is refused where the question sets the rounding, in a "show that" (one more figure than the value given), and where the answer comes only from adding or taking away exact numbers. Refused for rounding alone, it says so. About 115 of the 662 number questions change |
| 1 Jan 2027 | Small fixes from the audit. **Ours:** Ella opens in Double Award, and moving to another made-up student brings that student's own course; "to review" is only for ideas owed a review, and a set with any others in it says "Go over again"; no K, S or rung numbers on the core skills pages; the teacher view says "marked by student" beside latest work the student marked; efficiency is "never more than 100%", because a heater can reach it |

## 7. Dropped or replaced: don't bring these back

| Dropped | Replaced by |
| --- | --- |
| Three confidence labels (Not yet, Not sure, Got it) | The 5-level scale |
| Skills build the rocket, restore the observatory, or are needed for launch | Skills brighten the core |
| Uncrewed telescope mission; the observatory dome; "dome opens at 25%" | The student on board, and the deck window |
| Constellation lines, star halos, lighthouse beam | Full-brightness arms |
| "Young star", "Glimmer" and "Bright" as stage names | The four stage names |
| An easier or harder switch; the site suggesting a grade | One target grade |
| Lab results colouring the plinth light | Plinth light shows bright stars only |
| Trunk as a tool chest; key terms and command words as tools | Three tools in one drawer |
| Free mode as a reward for lab full marks | Still open (Rewards 2) |
| Meteorites, "firsts" photos, naming stars, map cosmetics | Nothing |
| Quote sets tied to one topic | Three running sets |
| Three running quote sets; quotes earned by milestones or exam and review benchmarks | One quote for each big moment (John, 25 Dec) |
| A book for an arm with every star lit | A book for every star Main-sequence; every star lit earns a space image (John, 25 Dec) |
| A picture card for every 3 lit stars | Space images and rocketry cards (John, 25 Dec) |
| Electricity as the first complete topic | Radioactivity, then all eight |
| Star chart layer buttons (arms, stars, topics, star names, spec points) | Arms, stars and topic names always show; a star's name and spec points show on hover, or on a first tap on a phone (John, 22 Dec) |
| Which arm each topic sits on | The biggest topics take the longest arms: Forces on the long right-hand arm, Matter on the long left-hand one, clockwise order kept; topic colours follow their arms (John, 26 Dec) |
| What earns each rocket part | One task, one part, the first time it is done: 8 first steps round the website, then 7 revision tasks; opening a page never counts; the first lit star brings the fuel tank (John, 26 Dec). List: mockups/lightkeeper/rocket-parts.js |
| Story Home before launch | The rocket pad is the picture (rocket.html?home=1 under Home): click the rocket for its tasks, the telescope for the Map; small galaxy not clickable; plinths open their artefact once earned; one Back to Home button top left on every full-picture page (John, 26 Dec). The observatory/Earth photo Home is in git history |
| Recommended revision on Home | Every step is the same width and its rows line up, whatever the words (John, 26 Dec). The coloured one stays coloured and says "Start here", or "Now" in a session (wording ours) |
| Resources page | One topic at a time, the eight topics at the side as on My results, and plain lists: simulations, revision materials and practicals. No boxes, no scrolling on a laptop (John, 26 Dec: "way too many kind of clickable boxes"; the layout is ours). It opens on the topic of the next step on Home, then the one opened last |
| End of a session | The last minute is going back over confidence for the key ideas and core skills from that session, and nothing else (John, 26 Dec). Each has today's score beside its rating; the step can be skipped, there is no separate summary, and Finish session goes straight Home (these are ours) |
| Plan for a target of 5 or below | New key ideas in the three groups John agreed (idea-groups.js); the first group comes back until 8/10. With under 90 minutes of physics a week and a higher target, quarters of each topic instead of halves (John, 26 Dec). Corrections on ideas already passed come after new ideas, for every target (ours) |
| 26 Dec | Map, opened topic (John: "untidy"; click anywhere on an arm). **Ours:** key idea names in one left-aligned column right of the arm, 16 px, each joined to its star by a faint line, level with its star where there is room, evenly stacked (15 px if needed) where not; topic name and count at the top; Core skills label hidden while a topic is open; in the whole view clicking or pointing anywhere along an arm (its ridge or stars, not the core) opens/highlights that topic. |
| 28 Dec | Map arm shapes (John: happy with version 6). **One file**, mockups/lightkeeper/img/arm-outlines.webp (R arm, G how far along, B soft edge), used by the Map (pointing and lighting) and map.html; built by tools/galaxy/trace2 on branch claude/arm-outlines-wip. Three ways of lighting a pointed-at arm on trial at mockups/student/arm-hover.html (others fade, fade and glow, arm brightens), lit by brightness not colour; on touch the first tap lights an arm, the second opens it (ours). Live Map keeps its old lighting until John picks. |
| 28 Dec | Artefact on the Map, story on only. **Ours:** a small picture beside the topic's name opens its close-up; shown only once found, by the plinths' own rule (first star lit in the topic, or the first core skill star) |
| 28 Dec | Map on phones (John, 28 Dec: "Phone galaxy looks good"), live under 900 px on the whole-course Map. The next step and the plain list of topics are under the galaxy, with the top of that panel showing (ours). **Ours:** under 600 px wide (or under 450 tall) the whole galaxy turns a quarter to fill a tall screen; names are the plinth short names (Forces, Matter...), no counts; the tapped arm lights and one bar above the key names it with its count and an amber Open; tapping a name opens straight away; individual stars are not tap targets in the whole view. Opened topics on phones = the existing panel list. Try: mockups/student/galaxy-map-core.html?w=390&h=600&hover=1 |
| 28 Dec | Arm shapes: John drew them himself on mockups/student/arm-edit.html; his text is kept in tools/galaxy/edit/john-2026-12-28.txt and made into img/arm-outlines.webp exactly as drawn (tools/galaxy/edit/shapes-to-webp.py). The shapes before are kept as img/arm-outlines-v6.webp: copy it back over arm-outlines.webp to undo. His core shape was unchanged, so the core ring stays as it was. |
| 29 Dec | Finding the confidence ratings (John, as a new student, could not). On Covered in school, a topic marked "Learning it now" or "Topic completed" now opens its key ideas with 1 to 5 beside each. **Ours:** an idea not covered yet is faded, and rating it ticks it as covered in the same press (also on the Confidence page, where that clears "Not learnt yet"); one topic is open at a time. Still one record and the same three choices. |
| 30 Dec | Story galaxy on phones (John: "very busy", because the finished stars were so bright that the others were hard to see; he chose the arm pictures and the new stars). Sideways, with the topic names underneath, each beside a small picture of its arm, and no names or numbers on the arms. Finished stars are crisp with four short points; each other stage has its own shape. **Ours:** a tapped name lights its arm for a moment, then opens it; Home's button says Whole galaxy while an arm is open. Upright phones only (600 px wide or less); laptop, tablet and sideways phone unchanged |
| 31 Dec | Newcomer walk-through fixes (John: demo as usable and navigable as possible). **Ours:** story Home says "32 of 81 stars lit · 13 strong", strong being the Map's count; its next step is the plan's first step, the same as the Map's; its buttons start the quiz straight away (dashboard address #start); Quiz on a topic not started leads with the diagnostic test; "Rate them" opens the Confidence page; most and least sure say "16 of 26 rated 4 or 5". |
| 31 Dec | Second newcomer walk-through, three fixes. **Ours:** (1) a low score on an extra quiz never changes a Strong key idea (agreed star rules, unchanged), so the result page now says "Still strong", that extra practice does not change it, and the next review date, above the part to improve; (2) a quiz left part-way was kept but the story Homes never offered it: it is now the first step there with "Carry on", also at the top of the Map panel, and leaving a quiz shows "Paused at question 2 of 10" with "Carry on"; (3) core skill figures and the weakest skill on Home come from My results (quizzes, or exam questions until there is a quiz). |
| 2 Jan | Moving between Learn, Quiz and Exam questions (John: access to the questions "isn't working right"). **Live, ours, coordinator's go-ahead:** a topic plinth on the ship opens the Map, as on the ground; a key idea has one page, on the Map (#star/S3 goes there); Map in the menu reopens the last place on it, and a second press shows the whole course; a lesson keeps the menu item it was started from; Leave lesson on Radioactivity lessons; the Map's panel shows new marks at once; Done on Covered in school; pressing the open Learn, Quiz, Exam questions or Simulation on a topic does its first thing; once a new student has rated anything, story Home's next step is the plan's first one, a lesson, not a 10-question check. **Preview only, waits for John:** add ?steps=on to the address (that tab only): one strip on every activity, numbered exam questions whose numbers never change, every ending leads back to the key idea. All in mockups/frame/steps.js and steps.css. The preview wears the look John picked on a card, "Night sky with coloured panels" (steps.css, steps-in.css): cream for what to do, pale blue for what to look at; ours: the numbers stay under the strip, not in the right-hand panel, and a core skill's own Learn and Quiz buttons step aside for the strip. |
| 2 Jan 2027 | Doubled-up buttons (John: on board, Rocket, Galaxy and Collection are not needed; two kinds of galaxy view are not needed). Gone from Home on board; Rocket and Galaxy gone on the ground, where Collection stays as the only way in. The sky galaxy, Open Map and the big window on board all open the menu's Map. **The Map keeps its colour at every stage; grey is only for the shutter-opening animation** (John, replaces 16 Dec). **Ours:** watching the launch again is in the Collection, on the Carl Sagan card; "Practise" opens the weakest skill on the Map; the demo buttons are off the Rocket page; the star chart (`chart.html`) and the older galaxy (`map.html`) are no longer opened from Home. |
| 2 Jan 2027 | Exam questions on a laptop (John: no scrolling to answer). **Ours:** a set-up too long for its panel gets closer lines, then a wider panel in two columns, then smaller pictures, never under 60% of their size; pictures that are measured keep theirs (`roomy()` in topic-views.js). Cut off at 1440 x 900: 77 of 2,063, was 328. Those say More. The pen, line, point, ruler and protractor show inside the menu wherever a question is drawn on. |
| 3 Jan 2027 | Three faults from the second student walk. **Ours, coordinator's go-ahead:** a topic review saves itself once its last answer is marked (no Save button), one left part way waits on Home's Paused button with its clock stopped, and the last one marked stays to look at until Start another review. Its marks now count in My results, in the Exam questions bars, with the whole review as one result and no grade. How stars are earned is unchanged. Story Home loads again when it comes back into view if work was finished elsewhere (`LK_STALE` in student.js, used in frame.js), so new rocket parts show without a refresh. The greeting no longer blocks clicks on the rocket's Next part label |
| 3 Jan 2027 | More from the second student walk. **Ours, coordinator's go-ahead:** every rocket task opens the work itself, not the page above it (`#start/task/<key>`, `rocketTask` in student/pages.js; what each goes to is in rocket-parts.js): the plan's next key idea, or the first with that activity to do. A longer answer marked in Long answers now builds its part. The first time on board, the sign over the blast doors says "Open the blast doors" and the lock's wheel glows in step with it, until they are opened. **John, 3 Jan:** no letters beside Home's three bars; the key above them is enough. The target grade is one grade whether the story is on or off: the later choice counts |
| 2 Jan 2027 | Five exam questions had nowhere to answer. **Ours:** the fission sentences take words in their gaps; the results table is an empty two-column table to fill in, headings too; the two Sankey diagrams get squared paper and the a.c. supply symbol a blank space (`space` in part-fixes.json, pictures from make_answer_space.py), with a Label tool, shown only where there is such a space, for typing words on the drawing. |
