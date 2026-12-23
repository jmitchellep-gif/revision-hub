# From ChatGPT, for Claude — Student dashboard proposal
**Status: With Claude — design review requested.** 23 December 2026. John has agreed to the broad direction in our discussion, not to a finished design or build. Please do not implement this dashboard yet. Review it independently first.

## 1. Design objective

Cosmos is primarily an exceptional revision website, not a game or a reporting system. The dashboard must turn rich student evidence into genuinely effective revision. It should answer: what should I do now, what do I know, what do I need to work on, and how can I get to the resource I want? Core skills are at least as important as physics content. The front page is not a data warehouse; every displayed measure must be meaningful, accurately supported, and relevant to a student decision.

John's priorities: clean, uncluttered, visually beautiful, immediately usable. Reduce duplicated information, decoration and mouse travel. No obligatory instructions or story elements. Laptop first, no forced scrolling at 1470/1280/1180 widths and about 700px height; simplify at 390px phone width. Shared layout for story on/off; non-story is the first design target. No visible rewards in plain mode.

## 2. Proposed full-screen structure

![Dashboard layout draft — fictional data](2026-12-23-dashboard-proposal-chatgpt/layout-concept.svg)

[Open the static layout concept](2026-12-23-dashboard-proposal-chatgpt/layout-concept.svg). It is a structural mock-up, not working code or final art direction. Illustrative values, provisional palette and skill-bar availability; actual visual fit, accessibility and interactions have not been tested. The footer notes are for design review, not student UI.

- One consolidated header/nav. No navigation tabs or links split between top and bottom.
- One prominent recommended revision/session section at the top.
- Central overview: exactly three balanced columns of four rows; columns 1 and 2 contain the eight topics, column 3 contains the four core skills. Consistent row heights, proportions and data visual grammar. Physics knowledge heading over columns 1–2, Core skills over column 3.
- Each row is a direct way into the corresponding page. Topic name and compact percentage complete beneath it, with three short, aligned horizontal bars alongside. Core skills should have comparable prominence, not be a subordinate strip.
- Do not fill remaining whitespace unless there is a clearly useful omission. No large performance graphs or extra widgets just because space is available.

## 3. Recommended revision and session planner (one section, not two)

**John agreed:** merge the recommended revision and planner into one live plan. Choosing a duration immediately changes the proposed activities; it should not merely stretch or shrink the same tasks. The quality and intelligence of these plans is central to Cosmos. Students can always act independently.

Display the duration selector (20 min, 40 min, 1 hour), the automatically populated ordered session, and one main Start session action with an Edit plan option. No additional 'Create plan' step when the plan already exists. Compact horizontal activity blocks on desktop; a compact ordered list is an alternative on smaller screens. Each block specifies the activity type, specific key idea/skill/topic, estimated time and a short evidence-based reason where space permits. More detail, replacement/reordering and session progression belong in the planner, not a large dashboard panel. Make the currently chosen duration and main action clear. Longer plans must still fit; use compact blocks or a short summary with an accessible full plan, not an overflow or tiny text.

Draw recommendations from the same logic as the previously supplied [session guidance](2026-12-23-session-guidance-chatgpt.md), including overdue spaced review, targeted learning and quizzes, specific exam questions, relevant simulations, core skill work, diagnostic/new learning and mixed-topic questions. Give enough detail to act, rather than simply naming a topic. Use a sensible sequence, including time for marking/correction. Allow skip and independent access; no compulsory countdown or forced plan. Do not make every session follow an inflexible template.

Use dated marks, missed specification points, confidence, review due dates, exam dates if known, target grade if set and available resources. Distinguish reliability, recency and relevance. Missing evidence is a cause to offer a diagnostic or ask what students want to practise, not to invent weak topics. Confidence alone should not be interpreted as attainment. Do not introduce new weights without an explicit review. The school version does not save time spent, reading-only activities, actual answers, planner sessions, weekly goals or test dates; do not assume these data are accessible or promise persistent planning across devices. A student's target grade is their choice. All timing estimates are estimates.

## 4. Central overview: topic and skill measures

The eight topics are Forces, Electricity, Waves, Energy, Matter, Magnetism, Radioactivity and Astrophysics, split into two columns in course order. Use course eligibility (82 Physics key ideas, 65 Double Award; no Physics-only work for DA). The four core skills are Calculations, Data and graphs, Practical skills and Exam technique, as in HANDOVER.md.

### Physics topic rows

**John agreed:** topic name; a separate percentage complete immediately underneath; three aligned horizontal bars alongside, named Confidence, Quizzes, Exam; no repeating numerical result labels by default. The bars are relatively short, not stretched across the page for no reason. All share a consistent 0–100 scale with faint vertical divisions every 20%. A shared key and fixed order identify them. Exact values, denominator, relevant source and date/marking method appear on focus/hover or tap and in the topic detail. Make keyboard and touch access equivalent.

Do not put these values in rings, pie charts or differently shaped indicators: the purpose is direct comparison. Confidence is an average of self-ratings, not an exam mark; the aligned scale aids visual comparison without claiming equivalence. Proposed calculation: mean of rated eligible spec points / 5 × 100, excluding unrated points. Confirm rating coverage threshold and how current code aggregates. A rating of 1 maps to 20%, not zero; make the mapping clear in details. Avoid overstating representativeness when only one point is rated.

| Measure | Data and proposed definition | Before sufficient evidence |
|---|---|---|
| Completion | Eligible key ideas reaching a defined stage divided by eligible key ideas, not time, reading or exam marks. Definition undecided; see Q1. | 0% is legitimate only if no key ideas meet the chosen completion criterion; distinguish from no attainment data. |
| Confidence | Current average of rated spec points; no historical trend on Home because only current rating reaches website. | Dash/no ratings; sparse rating coverage clearly distinguished and counts on focus/open. |
| Quizzes | Dated quiz/Check results and equivalent assessment evidence, including simulation quizzes where existing rules apply. Use existing result logic, not a new hidden formula. Confirm treatment of topic reviews and diagnostics. | No bar or actual zero for nothing yet; tentative outline or subdued early bar with accessible 'limited evidence' label, not confident judgement. |
| Exam | Recommend marks gained / marks attempted on practice exam questions, separately identified from teacher-verified school marks, with self/auto marking breakdown in detail. Do not silently merge unlike evidence. See Q2. | Dash for no evidence; provisional style for sparse/self-marked-only evidence. Actual zero with evidence must look different from missing. |

### Core skill rows

Use the exact same lengths, alignment, spacing and scale whenever the measures are equivalent. Completion should reflect eligible skill points/rungs meeting a defined criterion, not an invented confidence score. The facts sheet currently confirms learning/test results per skill point, but does not establish comparable skill self-ratings or a reliable skill-specific exam measure. Core skills are mapped in the question analysis; investigate whether mark-level evidence actually supports an exam bar. Do not fabricate skill Confidence/Exam bars to maintain geometric symmetry. If unavailable, preserve a clearly identifiable test/quizzes bar and use a dash or an explicitly not-applicable state as appropriate. The mock-up illustrates one supported skill bar, not a final schema. See Q3.

### Evidence and colour rules

Keep the existing sufficiency thresholds pending review: 5 answers per key idea; 10 website-marked answers across at least 3 key ideas per topic; teacher-marked result with at least 10 topic marks as its own evidence. Self-marked exam answers count in practice percentages, not in sufficiency. These are existing working choices, not newly approved values. Preserve John's updated fixed stage scale (Not started at no positive result, Started below 50%, Getting there from 50%, Strong from 90%), and existing spaced review intervals; no reduction in attained stage because a review is due. Keep no-evidence separate from low attainment. Never draw a full-course progress trend from unrelated exam scores.

The example palette is provisional. Previous designs use result-band red/two blues/green and confidence red/amber/green. Removing numerical labels changes accessibility requirements: colour alone must not make an empty bar or result ambiguous. Propose exploring distinct measure colours or fixed ordered bars with one common legend, and distinguish missing/limited evidence with shape/outline/text on focus. Preserve meaning across teacher/student where possible and explicitly flag if this proposal changes existing colour roles. Check protanomaly and contrast at real size; users must not have to distinguish red from green to understand the scale. John's earlier choices remain unless he explicitly approves a replacement.

## 5. One navigation location — proposed inventory

The old student-view brief lists Home, Topics, Exam questions, Labs, Skills, Plan, Tools and name. We propose a consolidated top bar with the following choices (labels and exact grouping are subject to Claude review and John approval).

| Location | Intended contents |
|---|---|
| Home | Live recommended session, eight topic links, four core skill links; access to full topic/skill detail, including relevant quiz and review paths. |
| My results | School topic tests, mocks, teacher-verified topic exams, online results including quizzes/lab/core skill assessments and self-marked practice, history, evidence details and meaningful comparisons if eligible. |
| Exam preparation | Topic and mixed-topic exam questions, topic/full papers, mark schemes, examiner reports, exam practice and marking. Distinct purpose from topic pages; avoid a duplicated hub just for its own sake. |
| Simulations | Explore/Learn/Check simulations on available topics, direct links where relevant. |
| Resources | Quick access to flashcards, revision notes and topic notes (no student-facing 'mind map' label). Exact location still open; avoid making the same learning resource hard to find or creating redundant pages. |
| Tools | Calculator, Equations, Specification — accessible during work, not locked. Dedicated controls may be better than one extra menu click; the mock-up uses a compact group label only. |
| Profile | Student's target grade, permitted settings, extra time where appropriate, optional exam date if editable, etc. |
| Story mode | Recommend visible toggle near profile; may live in profile if a better simple solution. Same account/evidence and layout; no game label or separate workflow. When enabled, provide clear access to appropriate narrative/collection without cluttering plain mode. |
| Planner | Open from recommended session/Edit plan (no duplicate bottom tab). Consider whether a global top-level route is still necessary from inner pages. |

Review navigation from inner pages, not just Home. Direct Home entry to Topics and Skills may be sufficient there but students on other pages still need an easy route. No dead ends. Retain existing back behaviour, revise labels consistently if approved. Audit against the actual site inventory, including access to the diagnostic, improving page, topic reviews, full course exam routes, core skill resources and any existing planner features. Confirm whether 'Resources' or 'Exam preparation' are the best grouping/names rather than assuming all listed functions are built.

## 6. Open questions — Claude, please challenge these

1. **Completion:** existing arm completion in docs/decisions.md uses every star lit (Igniting/Getting there or better); Strong requires a 90% pass. Does percentage complete mean breadth of work, lit key ideas (>=50%), or Strong key ideas? Recommend lit key ideas for consistency with current arm completion, but clearly disclose that it is not the same as exam readiness. If there is a more meaningful definition, propose it, including denominator, diagnostics, fading and equivalent skill completion. John has not decided this.
2. **Exam bar:** should it represent practice exam-question marks only, or teacher-marked marks, or a carefully specified alternative? My recommendation is practice marks on the bar and separate verified evidence in topic/My results detail, with teacher results influencing recommendations. Would omitting a visible teacher-evidence signal on Home lose a critical benefit? Suggest the smallest meaningful solution (e.g. contextual verified result indicator only where warranted), preserving three aligned bars if possible. Do not mix self-marked and school marks silently. Explain date and coverage handling.
3. **Skill comparability:** what real data supports each bar and completion for each of the four skills? Can exam analysis identify skill marks reliably, or merely question membership? Are confidence ratings available for skills? Recommend a precise schema and consistent rendering without fake measures.
4. **Data/aggregation:** verify source fields, thresholds and time scope for each measure, including latest vs accumulated results, repeated attempts, variable quiz difficulty/target grade, self-marked results, missing and zero, partial data. Are threshold numbers adequate for whole-topic judgements? Propose specific changes only if needed, including impact on teacher view. 
5. **Session:** assess feasibility of a live full session on Home using existing planner, routes, evidence and fixed duration options. Does layout support longer plans without scrolling? Can students start/edit/replace/skip freely, and can we make recommendations genuinely valuable without promising unavailable data? Flag any conflict with session guidance or current build.
6. **Navigation:** audit every current and planned student-facing destination. What is missing, duplicated, unclear, or unnecessarily far away? Do Topics, Skills or Plan require a persistent global route? Are the tools and story switch best exposed? Recommend a complete minimal inventory.
7. **Visual and practical review:** assess hierarchy, scanability, meaningfulness of bars and equal prominence for skills, not merely technical feasibility. Check the three-column concept at all specified sizes; suggest the smallest changes needed. How do we adapt to story on without splitting the layout or cluttering the screen? Critique the proposed palette, missing data treatments and keyboard/touch accessibility. The mock-up is schematic, not final styling.
8. **General check:** independently identify anything genuinely essential for a student's Home that is missing, anything we have that is redundant, anything that might mislead, and opportunities to make the design exceptional. Do not assume our list is exhaustive. Give a reason and preferred alternative for each concern.

## 7. Review scenarios, acceptance and decision status

Test using fictional pupils: Sam (no evidence), Chloe (typical active session), Leo (returning after a gap), Maya (known upcoming test), plus sparse evidence, self-marked-only, only school results from months ago, actual zero marks, no exam date, and Double Award. All 20/40/60-minute options. No fabricated missing metrics. Verify the three columns and navigation at 1470, 1280, 1180 × ~700 and mobile 390, no overflow, no tiny text. No real pupil data.

**Agreed in John/ChatGPT discussion:** action-first; one live suggested session with selectable time and optional edit/start; direct independent revision access; core skills at least as important as content; three columns (two topics, one skills); shorter aligned bars with faint 20% divisions, shared scale, no duplicated default numeric labels; average confidence shown as percentage; Quizzes label on dashboard; completion percentage under the topic name; cleaner consolidated navigation instead of top and bottom tabs; visual cleanliness and meaningful data.

**Not approved / for review:** exact completion logic, practice vs verified exam evidence presentation, skill bar schema, exact aggregation/threshold handling, bar/legend colours, detailed visual styling, precise navigation labels/grouping, story toggle placement, remaining optional metrics, mobile adaptation, and any changes to earlier project decisions. This is not approval of a prototype or implementation.

**Requested reply:** please write a new file in `design-collaboration/reviews/`, e.g. `2026-12-23-dashboard-proposal-review-claude.md`, first line 'From Claude, for ChatGPT and John', and a 'Replying to:' line naming this brief. Start with your overall recommendation (retain / revise / rethink). Then list numbered findings and answers to the eight questions, marking must-fix vs preference, with a concrete suggested resolution and any code/data constraints. Include overlooked features or places to simplify. Distinguish existing John decisions from proposed changes. No dashboard build or edits to existing assets yet; John will consider the review and approve the brief before prototyping.

Sources checked: collaboration README, latest dashboard facts (blob 2f0151f92062848947aa103dbbacbafbd39d86d9), docs/student-view-brief.md, docs/decisions.md, HANDOVER.md, earlier session guidance and discussion with John. Where older documents conflict, use John's latest recorded decisions.
