# Brief: make Cosmos feel like one website

From Claude, Sat 26 Dec 2026, for John. **ChatGPT and Gemini get the same task, words and sizes** (Gemini worked before the last three lists under "What John wants" were added), and neither sees the other's designs until both are in. John then picks the best, or the best parts of each. Nothing is built before he has.

If you can't open the links, John will attach the pictures. Everything else you need is on this page.

**For ChatGPT (added 30 Dec):** John wants the creativity to come from you. The goal, John's words, "The words to use" and "Fixed rules" are what hold. Everything else, including our counts and our thinking, is there to be challenged. Tell us what you think is good or bad, and what you would do that we haven't thought of. The task itself is unchanged, so that your design and Gemini's can be compared fairly.

## What John wants

> "I want this to feel like one website. Not one where we kind of go from this page to that page to that page, it should kind of feel very much more coherent."

Cosmos is a physics revision website for students aged 14 to 16 (Pearson Edexcel International GCSE). It works. The physics, questions and marking are not in question here: the look, the layout and the movement between pages are.

An outside reviewer said on 26 Dec that it "feels like three websites":

| Problem | See |
| --- | --- |
| **Four looks for a quiz or lesson question:** the website, an older dark page, the simulations ("labs") and the core skills | [03](2026-12-26-look-and-feel-claude/03-quiz-website.jpg), [04](2026-12-26-look-and-feel-claude/04-quiz-older-page.jpg), [05](2026-12-26-look-and-feel-claude/05-quiz-in-a-lab.jpg), [06](2026-12-26-look-and-feel-claude/06-core-skills-lesson.jpg) |
| **The menu changes or vanishes:** full on Home, missing on exam questions and core skills, different in the labs and in story mode | [01](2026-12-26-look-and-feel-claude/01-home.jpg), [07](2026-12-26-look-and-feel-claude/07-exam-question-answering.jpg), [09](2026-12-26-look-and-feel-claude/09-lab-explore.jpg), [10](2026-12-26-look-and-feel-claude/10-story-home.jpg) |
| **The exam question page is the most cramped on the site:** two narrow boxes that each scroll, while the topic list and tools take about 40% of the width | [07](2026-12-26-look-and-feel-claude/07-exam-question-answering.jpg), [08](2026-12-26-look-and-feel-claude/08-exam-question-marking.jpg) |
| **Every move is a jump:** the background, header and layout all change at once | 01, then [02](2026-12-26-look-and-feel-claude/02-map-topic.jpg), 09 and 07 |

**What John has said since (26 Dec, as passed on by another Claude thread, not his exact words):**

- **One frame for every page is the right direction.** He settled the position later that day: **on the left** on laptops and on a tablet held sideways, and **along the bottom** on phones and on a tablet held upright. The menu's look, items and names are yours to design.
- The bar may look a bit different in the galaxy view, as long as it stays in the same place.
- **The background is quiet whenever a question is on screen.**
- He may want students to be able to choose light or dark. Say how your design would handle that. You don't need to draw it.

**What we counted on our own pages (26 Dec, 1280 wide):**

- Seven different page tops: the dashboard, story Home, the rocket, exam questions, core skills, the simulations and the teacher view.
- Home has four differently coloured panels and a navy card, on a starry background.
- Exams, Plan and My results each have a Home button directly under the Home item in the menu.
- The topic panel lists the key ideas that the map beside it already names.
- Resources is over three screens long.

**An interface John likes.** John built another tool for school, and wants its interface as inspiration. Don't look for its design or colours, because he doesn't want those copied. What makes it clean:

- The frame never moves. Only the middle of the page changes.
- Each kind of control has its own place, and there is one main action.
- The background is quiet, so strong colour is left for meaning.
- Detail opens over the page and closes back to exactly where you were.
- A few parts are used everywhere: one choice control, one switch, one button shape.

Its weak points for our students are small text, crowded pages and a pop-up for everything.

## How to work

1. **Form your own view first.** Decide what would make this feel like one excellent website before you read "Our thinking" at the end.
2. **Then be extremely critical of our pages and our thinking.** You don't have to find a compromise. If your idea is better, it replaces ours.
3. **Use the exact words, numbers and sizes given below,** so that the two sets of designs can be compared fairly.

## Send back: one HTML file with five screens, and one page of notes

**One complete HTML file,** with its CSS inside it and nothing loaded from elsewhere except the two fonts from Google Fonts. Show the five screens one under another. A to D are exactly 1280 x 700 each. E is 1280 wide and as tall as it needs. Claude takes the pictures for John from both files in the same way. It only has to look right: no working buttons needed.

| | Screen | Must show |
| --- | --- | --- |
| **A** | Quiz question, before answering | The one quiz design for the whole website. Option C is selected but not yet checked |
| **B** | The same question, just marked wrong | The right answer, the student's answer and the reason, without anything jumping |
| **C** | Exam question, answering | The question, circuit and answer all in view together |
| **D** | The same exam question, marking | The answer, circuit and mark scheme in view together |
| **E** | One journey in six small frames | Home, a topic on the Map, a lesson, a quiz inside a lab, the quiz result, and Home in story mode. What stays still, what moves and what the student's eye follows |

**Notes, one page at most:** the idea in one sentence; the menu's exact items, with story mode off and on, and what opens under Exams; what each move between pages does; how A and C rearrange on a phone 390 wide; what you would remove; and where you disagree with us.

The same pages on a phone today: [picture 11](2026-12-26-look-and-feel-claude/11-phones.jpg).

If you can't make all five, send A, D and E first.

After John chooses, round 2 covers the phone pages, the other question types and the rest of the site.

## The words to use

**A and B.** Student: Leo, target grade 7. Quick check, "Resistance and V = IR", question 1 of 5.

> A resistor is connected in series with an LED. What is the resistor for?
>
> A. To make the current flow through the LED in one direction only
> B. To keep the LED current constant if the battery voltage changes
> C. To make the current leaving the LED smaller than the current entering
> D. To keep the current small enough not to damage the LED

- Controls in A: Stop, I don't know, Check.
- In B, Leo chose C and the answer is D. Heading: "Not this time". Button: "Next question".
- Reason: "The same current enters and leaves the LED. The resistor makes that current smaller. Adding resistance makes the current smaller. A series resistor keeps the current through an LED low enough not to damage it."
- Key terms: resistance, current.

**C and D.** Heading: "Jan 2020 Paper 1P, Question 3(c)(iii)", 3 marks, question 1 of 36 on this idea. The circuit is [picture 12](2026-12-26-look-and-feel-claude/12-circuit-for-c-and-d.png): use `<img src="12-circuit-for-c-and-d.png">` (931 x 625, any size in that shape), captioned "Diagram 1", and don't redraw it.

> This question is about electric circuits. Diagram 1 shows an electric circuit with two resistors, R and S. Some of the values of the current are also shown.
>
> Resistor R has a resistance of 11 Ω. Calculate the voltage across resistor R.

- C has space for working, a box for the final answer "voltage = ____ V", and the button "Commit answer". Calculator, Equations and Specification are within reach.
- In D, Leo wrote the working "V = I × R" and "V = 0.25 × 11", and the final answer 2.75 V.
- The mark scheme has three points: "voltage = current × resistance (formula seen or implied)", "substitution, 0.40 × 11" and "evaluation, 4.4 V".
- Leo ticks the first point: **1 of 3 marks.** The website has checked his final answer and it is wrong, so the third point is closed to him. A wrong final answer can only earn working marks (John, 26 Dec). Make that clear and fair, not a telling-off. Button: "Done".
- Leave room for one more line in the marking, for questions where a mark can still be earned by carrying forward an earlier wrong answer.

**E.** Use Leo, Electricity and "Series circuits". Small text may be simplified there, but the menu must be real.

## What the designs have to cope with

**One quiz design** has to hold every question type the website has: choose one, choose several, one answer in each column, choose an answer and then its reason, type a number with a unit, type a word, put in order, spot the error in a worked solution, and nuclear equations. Some have a diagram or graph as wide as the question. Checks are 5, 10 or 15 questions long. In a lab the simulation's own picture is sometimes part of the question.

**One menu** has to work on every page, labs and story mode included. It must fit at 1280 x 700 and at 1180 wide without wrapping or scrolling, in a bar on the left.

- **Today:** Home, Map, Exams, Resources, Plan, Confidence, My results, then Feedback, Tools, the Story switch and the student's name. Story mode also has Collection and the rocket.
- **New (John, 26 Dec): exam information.** The dates of the student's exams, how many papers and marks there are, what to bring, what is given to them, what they do and don't need to know, and what is likely to come up. John would call the heading "Your exam" or just "Exams".
- **New (John, 26 Dec): About.** A guide to using the website, and why it is built this way, for students and teachers. It doesn't open on arrival.
- **John doesn't want too many buttons.** Today's list plus two is already too long, so group, rename or move items, and say why.

Exam information and exam practice must not look like two rival "Exams" pages. Today's Exams page has three parts: Do questions, Make a test and Past papers. Show where the information goes, so that a student can find both "When is my exam?" and "Give me exam questions" without thinking.

Two of John's decisions stand:

- Quiz and Learn stay inside each topic, not in the menu (24 Dec).
- The Story switch stays easy to reach.

**During a quiz, exam question or timed paper,** decide how much of the menu shows. A student needs a clear way out and no temptation to wander.

**Moving between pages:** the website is a set of separate pages. We can hold the menu still, carry one item across from page to page and fade the rest for up to 0.3 seconds. Where a browser can't, the change is instant, so nothing may depend on the movement. Pages are still once they have opened.

## Fixed rules

- **No scrolling** to read or answer a question at 1280 x 700. Long exam questions may scroll as one page, never in small boxes.
- **Text:** 16 px or more for students, about 20 px for questions. Fonts: Exo 2 for headings, Nunito Sans for everything else.
- **Buttons:** gold #F5B301 for the main action (one on each screen), blue #0072B2 for Done, navy for edit and reset. Pressable things are about 48 px tall.
- **Right and wrong:** bright green and bright red, always with a tick or cross and a word as well. John is firm that the right answer must be very easy to see.
- **Bar colours for a student's results** are set: Confidence orange, Quizzes blue, Exam questions plum.
- **Words:** plain UK English. No instructions on the page, no slogans, no praise, no emoji. "Website", never "app".
- **Decoration:** no stripes, no icons that add nothing. Leave empty space empty.
- **Equations** stay on one line, with a space before the unit.
- **Working pages are light;** the night sky belongs to the Map, Home's background and story mode. You may argue against this one.
- **Story mode changes the scenery, not where things are.**
- Pop-ups have no × button: they close by clicking outside, Esc or Done.
- No logos, real people or real student data.

## How John will compare them

1. Does it feel like one website, from Home to an exam question and back?
2. Can a tired 15-year-old tell what to do next within two seconds?
3. Is the question the biggest thing on the page, with everything needed in view?
4. Is it clear and kind when the answer is wrong?
5. Is it beautiful without being busy, and would a Year 11 not find it childish?
6. Will it hold up on a phone and with the longest questions?

## Our thinking (read this last, then attack it)

- Use the light quiz (picture 03) everywhere, labs included, and retire the older dark page (04).
- Keep one slim menu bar in the same place on every page. Hide the topic list while an exam question is open, and give the question the full width.
- Shrink the menu to a way out and the tools during a quiz or a paper.
- One Exams heading with four parts: Your exam, Do questions, Make a test and Past papers. About goes in the menu under the student's name, or beside Feedback. Confidence could move inside My results, which leaves six main headings: Home, Map, Exams, Resources, Plan and My results.
- Weakness we can see in our own quiz: it is tidy but plain, and it doesn't look as if it belongs to the same place as the Map.

## Sending back

- **ChatGPT:** push to `design-collaboration/briefs/2026-12-26-look-and-feel-chatgpt/`.
- **Gemini:** reply with the HTML file in one code block, then the notes. Gemini works from a [version of this brief with the pictures described in words](2026-12-26-look-and-feel-claude/gemini-version.md). Its design is kept out of this repository until ChatGPT's is in.
