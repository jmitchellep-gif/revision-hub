# Teacher view: what is on it, and why

22 Dec 2026. For us, not for the page. Anything that doesn't help a teacher decide something is left out. Choices here are Claude's unless marked John.

## Getting around
Class, then student, then topic. The trail at the top left (11B > Dina > Waves) is the one way back. The class picker is always in the same place. Clicking a topic heading on the class page sorts the class by that topic, lowest first, and shows a button that opens the topic for the whole class (11B > Waves).

Going back, with the trail or the browser, returns to the page as it was left: same class or All classes, same sort, same scroll position.  It survives a page refresh, until the tab is closed.

## Class page
| On the page | The decision it helps with |
|---|---|
| Class picker, and All classes grouped by class (John) | Which class am I planning for? |
| **Teach next:** the three key ideas most students are stuck on, with how many | What is my next starter or reteach? |
| **Check in with:** five students, one reason each, one of each kind first, with the rest behind "Show all" | Who do I speak to this lesson? |
| One row per student, one solid box per taught topic (John liked this) | Who goes in which group? |
| Sort by name, by who needs help, or by a topic | Who is weakest at this? |

Topics the teacher hasn't ticked as taught aren't shown, so there are no empty columns.

## Topic page, for the class
| On the page | The decision it helps with |
|---|---|
| Students against the key ideas in that topic, weakest key idea first | Who needs this bit retaught? |

## Student page
| On the page | The decision it helps with |
|---|---|
| One line: the two key ideas to work on first | What do I tell them, or their parents? |
| Each taught topic: last teacher mark with its date, exam questions, stars lit, average confidence (John) | Which topic do we talk about? |
| A topic opened: every key idea by name, weakest first, with the same measures (John) | Which key idea do we go over together? |
| A test's marks, such as "18 of 50 marks", beside its percentage and date | How much is this score worth? |
| When they last worked | Is the problem effort or understanding? |

## Reasons for "Check in with"
One reason per student, the first that fits:
1. No website work yet, or none for 14 days
2. Under 40% in at least half their topics
3. Stuck: three or more tries on a key idea and still under 40%
4. Slipping: at least 10 points below their last teacher mark
5. Sure but wrong: confidence 4 or 5, results under 50%

## What a box's colour means
Red under 40%, dark blue from 40%, light blue from 60%, green from 80%. It uses the latest teacher mark until there is enough newer work on that topic to judge it, then the newer work. Work the student marked themselves doesn't count towards the colour. Work not done is a dash, never a coloured 0%. The cut-offs are guesses to test with real results.

## Too few answers: an early result
John, 22 Dec: "we build in a threshold", showing "not enough answers yet" instead of an early judgement, "or at least show it differently (eg. smaller/fainter?)". The numbers are ours, the same in the student view, and live only in `RULES.judge` in `mockups/lightkeeper/star-rules.js`.
- A key idea (star): 5 answers.
- A topic: 10 answers across at least 3 stars.
- Teacher-marked work: one piece with 10 or more marks on a topic colours that topic by itself, however many stars it covers. With fewer, its marks and date still show, but the box still looks early.

An answer means a question, or a mark on a longer question. Work the student marked themselves doesn't count. Below the threshold the box keeps its size but is plain white, with small grey words ("4 answers") and a small dot in its usual colour. Coloured outlines were tried, and reviewers read them as alarms. If there are 10 or more answers but on fewer than 3 key ideas, it says "2 ideas" instead, so the box always names what is short. Not "4 of 10", which reads as a score. It fills in solid once there are enough. No answers at all is a dash. "Teach next" and the "stuck", "slipping" and "sure but wrong" reasons use only stars and topics that have passed it.

## Older results
A topic score is marked with a small clock when the newest work behind it is more than 28 days old (ours; 28 days was ChatGPT's suggestion). It keeps its colour. Opened, the topic gives the date. Only whole topics are marked, so the grids stay calm. The number is `OLD` in `mockups/teacher/rules.js`.

## Left out
John said no on 22 Dec to teachers setting work ("too much teacher led", the website is student led), to showing common wrong answers, and to saving each answer a student gives.

Overall averages, total stars, share automarked, questions done each week, core skills and lab scores (too little yet), league tables, time logged in, rewards, predicted grades.

## Needs building before it is real
- A tick for each topic taught, per class.
- A star that is already lit stays lit after a bad teacher mark, so stars never set a box's colour.

## Tasks for the reviewer, with no guidance
1. Who needs help in Waves? 2. What should I teach 11B next, and who needs it most? 3. Who should I speak to today, and why? 4. A parent asks how Dina is doing in Electricity. 5. Has Beth improved since the mock? 6. Get back to the class. 7. Switch to 10A.

## The visual test, before John sees it
John, 22 Dec: our interfaces "always start with something so visually weak". So the page is built only from ChatGPT's finished design and its parts, never from a sketch of ours. A fresh reviewer then sees our page at real size beside that design two or three of the best real dashboards, and two or three well-designed game interfaces (John: "game aesthetics tend to be the best"), and says whether ours looks weaker and why. If it does, it is fixed first.
