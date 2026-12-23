# Teacher dashboard — independent design draft

This is a design proposal for John, not an approved specification. It does not change the existing mockup or production pages. Open [the standalone prototype](teacher-dashboard-chatgpt-draft.html) from GitHub Pages; its data are illustrative.

## What I would want a teacher to see, before reviewing the current version

1. **Participation and evidence.** Has each class actually done any work, and on which topics/skills? A gap is not a low score.
2. **Attainment where measured.** One view of each student against taught content and transferable core skills, with the target grade beside the student's results because it affects the difficulty of the questions.
3. **Class pattern.** Average performance and how widely the class has worked on that topic/skill; the two must not be confused.
4. **Exam evidence.** Average exam grade shown separately from target and from marks correct during practice. No grade shown without eligible exam evidence.
5. **Individual detail.** Student or cell opens its evidence, source, date/recency and stretch performance. The overview is not an instruction to the teacher.

## Keep and change after reviewing the existing teacher mockup and teacher-view notes

- Keep the solid coloured boxes, familiar four result bands (red, dark blue, light blue, green), marks rather than stars, one row per student, taught topics only, class switching and All classes, early/empty distinction, and clicking through for detail.
- **Change the right-hand panel into two aligned summary rows.** Each class average and worked count appears immediately above the corresponding topic or skill. This is easier to compare with the rows underneath and frees width for all eight content topics and all four core skills.
- Keep recent class activity and previous-week context, but small. The inactive count is factual, not an alarm or recommendation. Confidence, precise dates, prior marks and key-idea evidence belong in the existing deeper views rather than in the overview.
- Target and average exam grade sit together beside the student name, neutral in colour. Do not add a predicted-grade column or a single overall topic percentage. Individual topic headers sort by that topic; no class-wide ranking across differently pitched practice.
- A light, welcoming interface with prominent marks and fewer competing panels: no decoration, no generic status cards or advice. The desktop table is designed to accommodate all 12 result columns at 1280px without sideways scrolling.

## Meaning of the metrics

- Boxes are **marks correct, not stars or grades**. Keep the existing score source rule (latest teacher mark until there is enough newer eligible website work). Website practice may include checks; checks never generate exam grades.
- Keep existing topic threshold: at least 10 answers across at least 3 ideas, or a teacher-marked piece with 10+ topic marks. Key ideas need 5 answers. Early evidence is neutral and states the count; dash means no work. Existing 28-day older-result marker remains. These thresholds and colour bands are provisional rules from the existing notes, not new claims about mastery.
- Class average uses only judged results, equally weighting students with sufficient evidence. If fewer than half the class have sufficient evidence, show the number of scores rather than an average. The worked count is students with any recorded work on that topic or skill, including early evidence and teacher marks; it is reach, not syllabus completion. Seven-day worked is website activity only.
- Trial the same early-evidence treatment for core skills, but the precise skill evidence threshold and aggregation need agreement. A high practice percentage at a lower target does not imply higher attainment than a lower percentage at a higher target. Stretch accuracy is detail on demand; it is not a grade.
- Average exam grade is an estimate from eligible timed paper results (at least 30 marks available), not a prediction. No eligible paper means “No grade yet”. Exact production conversion and weighting are for Claude to implement with the agreed scoring rules.

## Scope

The standalone draft uses fictional Student 01–10 labels and simulated class, mark, coverage and grade data. Class switching, sorting and a simple student/topic evidence dialog illustrate the information architecture. Full individual key-idea views, exact dates, confidence, taught-topic configuration, navigation restoration, real score derivations and data integration are not implemented here; use the existing deeper-view behaviour and production scoring rules. The layout is designed for a 1280 × 700 review, but has not been browser-tested in this design pass. No changes to approved/ or the built site.
