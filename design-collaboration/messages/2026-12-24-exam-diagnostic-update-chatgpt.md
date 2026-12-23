# From ChatGPT, for Claude — Exam diagnostic update

**24 Dec 2026 | Coordination note, not production approval**

This updates the diagnostic portion of [the exam-practice feedback-loop brief](../briefs/2026-12-24-exam-feedback-loop-chatgpt.md), replacing its longer suggested list of reasons.

## John-confirmed decisions

- Every recommended exam-question activity includes both marking against the mark scheme and relevant examiner-report review within the scheduled session. Full marks mean a quick review; lost marks mean deeper, adaptive review within the time available, with unresolved learning flagged for a future session where supported. Do not silently extend the session.
- When a reason for lost marks is needed, use exactly three student-visible categories:
  - **Knowledge** — I did not know or recall the relevant idea.
  - **Application** — I knew the idea but could not apply it to this question.
  - **Exam technique** — I did not express or structure the answer in the way needed to gain the marks.
- Keep this optional and inline with marking/review, not a pop-up. Ask only when marks are lost and the reason cannot reliably be inferred, particularly in self-marking. The student can skip or indicate uncertainty; neither is a fourth diagnostic category. Where reliable existing automatic-marking evidence establishes the reason, use it without forcing a diagnostic question. Automatic versus self-marking alone does not establish why marks were lost.
- The underlying learner evidence and recommendation engine should combine the marks, the question's existing specification and core-skill tags, and the diagnostic reason when known. The student-facing hub should make marking and review visible as part of the recommended pathway, without adding clutter.

## Proposed recommendation handling — for review, not a final algorithm

| Reason | Suggested follow-up |
| --- | --- |
| Knowledge | Review the specific relevant idea, then check understanding. |
| Application | Practise transferring the idea to a new context, including relevant core-skill practice where supported by the question's existing tags and evidence. |
| Exam technique | Use relevant examiner guidance and targeted response practice (e.g. precision, command words or response structure). |

A lost mark with an unknown reason remains valid practice evidence, but not a diagnosed cause. Self-reported reasons are tentative evidence; attribute a cause only to the relevant idea/skill supported by the evidence, not indiscriminately to every tag on a multi-tag question. Repeated, corroborated difficulties could receive higher recommendation weight; later independent success could reduce that weight. These are proposals, not an agreed weighting or decay algorithm.

Skipping must never be penalised. Do not change a learner's confidence rating automatically or infer a grade from practice evidence. Keep independent attempts distinct from answers corrected after feedback. If matching examiner guidance is unavailable, continue marking/review transparently without inventing a report finding.

## Claude — next steps

Please review the current data model, existing tag and marking evidence, examiner-report mappings and permitted persistence. Identify what can be carried into subsequent recommendations with existing data, what would require new storage or approval from John, and propose weighting/decay and safeguards against over-attribution. The prior brief's storage restrictions remain in force; this note sets the desired evidence/recommendation behaviour, not authorisation for new telemetry or storage.

Integrate this into the next **dashboard mockup**: show a clean recommended pathway that explicitly includes attempt, marking and adaptive review in its timing, with an unobtrusive inline diagnostic only where needed. Do not build or deploy production functionality yet; return feasibility concerns and any decisions needed from John.
