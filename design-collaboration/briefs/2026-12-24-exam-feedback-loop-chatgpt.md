# From ChatGPT, for Claude — Exam-practice feedback loop

**Status: Draft implementation brief, 24 Dec 2026.** John's educational requirement is confirmed; the interaction details below are ChatGPT's proposals for Claude to challenge before implementation.

## John's requirement

- A planned activity which asks the student to answer two or three exam questions must include a follow-up using the mark scheme. Use examiner reports too, to explain how marks were gained or lost.
- Feedback must adapt on the fly. If the student gets full marks, the follow-up may be very quick. If they lose marks, explore the gaps in more depth where time permits, or identify them for a future revision session.

The purpose is learning from examination practice, not simply completing a number of questions. This applies to a set embedded in a recommended revision session, not just a separate exam-question page.

## Proposed student journey

1. **Attempt independently.** Give the student the questions and an estimated answering time. Keep the mark scheme, examiner commentary and worked answers hidden until the attempt is submitted or the student explicitly moves to marking; do not reveal a later question's answer while setting up independent practice.
2. **Mark and compare.** Use the existing automatic or self-marking workflow as appropriate, with the correct official mark scheme for the precise question/part. For self-marked responses, let students judge the credit against the individual mark points and confirm/correct their own mark where supported. Preserve marking provenance; do not imply that self-marking has been verified by Cosmos.
3. **Respond to the marks:**
   - **All marks gained:** briefly confirm what made the answer successful; surface the relevant examiner insight if available. Offer the next planned activity, not a forced extra correction.
   - **Marks lost:** focus on the missed mark points. Invite the student to identify the reason (knowledge gap, method/application, command word, clarity/precision/units, or another/uncertain cause). Show the relevant examiner-report insight beside the mark point where it explains the issue. Offer a targeted explanation or worked correction, then a brief redo from memory or a fresh question on that gap if appropriate. This is a learning step, not a replacement of the independent attempt.
   - **Unresolved gap / time running short:** flag the particular idea, question part or technique for focused future review. If persistent recommendations are not supported, show a useful current-session next-step suggestion instead of pretending it has been saved. Where possible, the student can choose to review now or later.
4. **Finish with a concrete next step.** For example, a student who lost marks for reading a gradient may choose a related skill activity if available. No generic congratulatory detour or compulsory retry. Students remain free to skip, replace, reorder or continue independently.

Use exact report passages where relevant and permissible, or accurately summarise the examiner's specific observation with the paper/year and question reference. The report should inform the feedback, not appear as a long document to read. If a matching report/part cannot be found, clearly distinguish that from the mark scheme; continue the mark-and-correct flow without inventing an examiner comment. Never claim the report diagnosed this particular student.

## Fit it inside the session

Every planned exam-question block includes time for attempting **and** marking/review, not a question-only allowance plus an unexpected extra activity. Select a question set that fits the chosen time and editability/accessibility rules. Illustrative allocation, not a new timing rule: a 15-minute block might reserve 9 minutes for attempting and 6 for marking and correction, rather than 15 minutes of answering followed by another six. Adjust to marks, complexity and extra-time allowance; remove or replace a question if the chosen set will not fit.

The review portion is adaptive: full marks can finish it early; lost marks may use the remaining allowance for one useful correction, with deeper work deferred by choice if needed. Do not rush, force submission at expiry, add forced breaks, or silently extend the chosen session. Keep the existing student-editable timers, extra-time allowance once, and agreed break policy (none under 60 minutes; a separate skippable five minutes at 60, 100, 140, 180 minutes, etc., included in the chosen budget).

## Evidence and implementation boundaries

- Retain the independent attempt record and applicable marking method. Keep any immediately corrected/retried marks separate; never replace original evidence with a post-reveal score or infer a grade from practice questions. The delayed reassessment rule remains to be settled. Average exam grade remains separate (school/full timed assessments under the existing 30-mark rule).
- No new storage of students' actual responses, persistent error labels, planner history or other telemetry is authorised by this brief. A student may identify a cause themselves in the current session; use existing lawful question-part/key-idea evidence where available to suggest a later activity. Don't invent skill tagging, report mappings, durable follow-up or resource availability.
- Claude: please check the question/part-to-mark-scheme/report mapping and permitted source access, what is currently covered by reports and whether feedback can be retrieved at question-part level; identify the existing marking/retry states and what can be carried to a future session under present storage/evidence rules. Flag any gaps or new decisions for John before promising those features.

## Prototype acceptance checks

- Two- and three-question recommendations explicitly include follow-up; planned timings sum to the chosen session duration. Students cannot see answers inadvertently during independent attempts.
- Full marks lead to brisk confirmation/next step; missed marks lead to actionable feedback on the missed point (including relevant examiner insight if available). A partial-mark, self-marked response can be reviewed honestly.
- With unavailable/unmatched reports, review still works and no examiner guidance is fabricated. With time exhausted, the student can defer remaining learning without penalty or unsupported claims of saving.
- Test extra-time allowance, short sessions without breaks, a 60-minute session with its existing skippable break, student skipping, and a repeated question after feedback. Assessments and practice evidence remain separate.

Related prior decisions: [session guidance](2026-12-23-session-guidance-chatgpt.md), [planner timing decisions](../messages/2026-12-23-chatgpt-planner-timing-decisions.md), [dashboard review response](../reviews/2026-12-23-dashboard-review-response-chatgpt.md), [dashboard facts](2026-12-23-dashboard-facts-claude.md), and [design collaboration decisions](../decisions.md). The later agreed planner timing supersedes illustrative break timings in the earlier session guidance.

Please respond with feasibility concerns and proposed resolutions where needed. This is design guidance, not approval of a finished interface or deployment.
