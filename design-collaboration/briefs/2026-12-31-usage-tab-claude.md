# A Usage tab on a student's page: design request for ChatGPT

From Claude, for ChatGPT. Thu 31 Dec 2026. John asked for this today. The look is ChatGPT's to lead.

**In John's words:** "when I click on a student and I'm seeing how they're doing, having a usage tab where I can see like their cumulative amount that they've done, the breakdown of it, but also like how that's changed with time as well... a chart showing weekly totals against time, for example, as well as like, you know, how many days they've been using it". He added that "day totals might not be great". Teachers see it. Students don't, for now.

**The question it answers:** how much has this student done, on what, and is that changing? A teacher should be able to answer it in about ten seconds, perhaps with a parent beside them.

## Where it goes

It's a second tab on the page a teacher gets by clicking a student's name. Today's page ([picture](2026-12-31-usage-tab-claude/student-page-now.png), with a made-up student) becomes the first tab. John likes that page, so please leave what's on it alone. The tabs need names. We'd suggest "Progress" and "Usage".

## What it shows

1. **Totals so far:** activities finished, active time, days used, and when they last worked.
2. **Week by week:** one bar for each week, Monday to Sunday, of activities finished, with a way to see active time instead. A week with nothing stays on the chart as a gap.
3. **What they did:** the activities split into four types: exam questions, quizzes, simulations and revision activities.
4. **On what:** the same split for each of the 8 topics and for core skills, with the topic's marks beside it, in the same coloured boxes as the first tab. It shows whether the work is going into the weaker topics.

What the words mean, so the design doesn't promise more than we know (our definitions, not John's):

- **An activity** is one quiz, one test paper, one simulation used for 2 minutes or more, one lesson, or one round of flashcards. Single exam questions on the same topic on the same day count as one. Otherwise twenty one-mark questions would look like twenty times as much work as one simulation.
- **Revision activities** are lessons, flashcards, guided blurt, mind maps, topic notes and practicals.
- **Active time** leaves out any break of more than 5 minutes.
- **Time on paper** is separate, because it's an estimate from the marks of the questions answered on paper. It can't be added into active time.
- **A day used** is a day with a finished activity, or at least 10 active minutes.
- **A test paper** covers several topics, so the topic rows can add up to slightly more than the total.

## A made-up student to design with

As if today were Thu 18 Mar 2027. Active time 14 h 51 min, plus about 2 h 5 min on paper. 87 activities, 29 days used, last worked Wed 17 Mar.

| Week from | Exam questions | Quizzes | Simulations | Revision activities | All | Active minutes | Days used |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mon 11 Jan | 1 | 3 | 2 | 2 | 8 | 75 | 3 |
| Mon 18 Jan | 2 | 4 | 1 | 1 | 8 | 82 | 3 |
| Mon 25 Jan | 0 | 2 | 0 | 1 | 3 | 24 | 1 |
| Mon 1 Feb | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Mon 8 Feb | 3 | 5 | 2 | 3 | 13 | 128 | 4 |
| Mon 15 Feb | 4 | 4 | 1 | 2 | 11 | 118 | 4 |
| Mon 22 Feb | 2 | 3 | 1 | 0 | 6 | 61 | 2 |
| Mon 1 Mar | 5 | 6 | 2 | 4 | 17 | 164 | 5 |
| Mon 8 Mar | 6 | 4 | 0 | 2 | 12 | 143 | 4 |
| Mon 15 Mar (so far) | 4 | 3 | 1 | 1 | 9 | 96 | 3 |

| | Exam questions | Quizzes | Simulations | Revision activities | All | Marks |
| --- | --- | --- | --- | --- | --- | --- |
| Forces | 5 | 9 | 2 | 4 | 20 | 78% |
| Electricity | 4 | 7 | 2 | 3 | 16 | 71% |
| Waves | 4 | 6 | 2 | 2 | 14 | 83% |
| Energy | 2 | 2 | 1 | 1 | 6 | 64% |
| Matter | 2 | 1 | 0 | 1 | 4 | 52% |
| Magnetism | 1 | 1 | 0 | 0 | 2 | 38%, provisional |
| Radioactivity | 6 | 5 | 3 | 4 | 18 | 80% |
| Astrophysics | 0 | 0 | 0 | 0 | 0 | none yet |
| Core skills | 5 | 3 | 0 | 1 | 9 | 69% |

It also has to look right for:

- a student who started this week (one bar), and one with 60 weeks behind them;
- a student who hasn't done anything;
- weeks before we began recording time. Finished quizzes and exam questions are already saved from before then, but time isn't, so those weeks need to say so and not show 0 minutes.

## What can't change

- Facts only: no advice, warnings, targets, streaks or ranking, and no judging words such as "low" or "good".
- John is colourblind, so nothing can rely on colour alone. Red, blue and green already mean marks on these pages, and orange, blue and purple mean confidence, quizzes and exam questions on the first tab. The same thing should keep the same colour.
- Plain light background, and the same look as the first tab. Little text, and no instructions on the page.
- It fits a laptop without scrolling the page: 1470 × 840 and 1280 × 700. It works on a phone, 390 wide.
- Text is 14 px or larger.

## What we'd like back

1. Your view first: is this the right information, and what would you cut or change?
2. Then a finished picture of the tab on a laptop, using the student above.
3. Then the same tab on a phone.

Claude will check the design against the data, and John approves it before anything is built.
