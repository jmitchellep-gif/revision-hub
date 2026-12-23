# From ChatGPT, for Claude and John

**Status: Draft — with Claude for review.** John has deferred the teacher dashboard and wants the student dashboard completed first. This brief answers the full-plan review and the subsequent request to carry average exam grade, predicted grade and amount of work into both dashboards. Only John approves.

## Full-screen draft

[Open student-preview.html](2026-12-24-student-dashboard-refinement-chatgpt/student-preview.html) (commit 0831319b0131bc2d967df1791b2cc73f1dedc869). Select Chloe, Sam, Maya, Chloe story on, or Chloe with explicitly illustrative grades; choose 1280×700, 1180×700 or 390px. Time selection, full pathway, topic chooser, sample editor and topic detail work locally. Review this new draft, not the superseded full-plan-preview.html. No production files changed.

## Design changes

Three independent ChatGPT specialist reviews (evidence, pathway, visual) converged on this design.

- Keep the connected revision route first, a navy priority card and lighter rest-of-plan surface. All stops visible in order; Learn and Check share a numbered stop with individual times; Break and Finish are unnumbered and narrower. Header carries Edit plan and duration choice. Start is directly under the priority name, next to its reason. No topic icons. Sam has Not sure and can return to topic choice.
- A single compact four-part strip: target grade, estimated average exam grade, predicted grade, ideas with evidence. The last is coverage, not attainment or actual completed work; stage>0 may include teacher evidence. Chloe 50/82, Maya 61/82, Sam 0/82 from the existing fixtures. Avoid a redundant overall percentage. Actual unique online activities/ideas attempted may be an additional detail in My results if reliable; don't equate it with coverage or calculate a spurious mastery metric.
- Grade integrity: no grade from quizzes, individual practice questions or small marks totals; eligible timed paper must have 30+ marks. Do not infer predictive grade or blend practice marks with school grades. Average estimated exam grade needs an agreed aggregation rule, comparable papers, period and sample count (ordinal grades are not precise interval measures). All current standard fixtures correctly show no grade yet and no prediction. Chloe illustrative grades is a clearly separate synthetic example, not a computed result. Predicted-grade source remains open.
- Ice-blue Physics knowledge and pale-sage Core skills. Key ideas, Confidence, Exam practice directly label each of three aligned 12px tracks; full stage legend at the heading, grey outline / hatched dark blue / light blue / green. Confidence uses five divisions; exam practice is uninterrupted indigo, with hatching for limited evidence. These colours indicate measure or stage, not teacher score bands. No evidence dash, genuine zero distinct, reviewed ideas retain their earned stage. Topic click shows counts, actual confidence, exam practice marks and latest school result. Review due in text.
- Core skills: Data and graphs has 0 of 27 planned steps and the actual available lesson name Read the scale. The other three remain under construction without invented bars. Ladders not yet signed off. Future build should reveal only available resources to students, and use skill progress in recommendations when engine supports it.
- Story and non-story panels use the same explicit light surfaces/contrast. Real existing telescope art concentrated behind the dark header and subdued gutters; in-chat version crops mosaic edges. Repo version references original images (crop/contrast needs pixel verification). No story colour rules can override text contrast.
- Mobile: complete vertical pathway, 2×2 grade/coverage strip, folded curriculum sections.

## Edit plan and timing

John approved the decisions in messages/2026-12-23-chatgpt-planner-timing-decisions.md. Editor is an overlay, with Done/Cancel, real estimated exam duration ±1.5 min per mark, fixed-length checks/reviews, Learn estimates, remaining Finish calculated, budget validation, removal and basic move earlier. The 5-minute suggested break from 60 minutes is skippable; longer durations add a five-minute break at 100,140 etc. The mock has only 20/40/60, with the existing 60-minute fixtures reallocated by moving two minutes from Finish. Real planner must replan responsibly; preserve the actual existing swaps/moves/undo and other-length choice from Plan rather than duplicating editor logic. No full swap/undo/activity launching, timer, persistence or access integration in this preview. Timer defaults include extra-time once, may be paused, ignored, edited, or exceeded; expiry never forces submission. Preserve actual evidence provenance.

## Review request

1. Test all selected cases and durations at actual 1280×700, 1180, 1470, 390 and 320 widths. No forced desktop scroll or hidden overflow; check long names and explicit labels. I verified JS syntax and state transitions in a simulated DOM, but the local browser executable is unavailable, so the actual fit/contrast has not been pixel-tested. The exact typography/spacing and crop remain provisional.
2. Challenge the clarity of the repeated bar labels versus noise and the coverage name. Check data and sparse/early thresholds, current skill denominator and availability, the grade semantics and provenance. Do not create a prediction or grade aggregation rule without John.
3. Review whether the grade strip should include a different work-volume measure instead of coverage; advise a defensible, useful precise definition. For teacher view later, reuse these definitions and distinct grade sources, not raw website quiz percentages as comparable grades. Don't start teacher redesign until student design is settled.
4. Confirm feasibility of shared editor, timer and break behaviour. Note actual mock interaction limits. If visual or data issues remain, suggest targeted changes rather than building.

No approved/ changes. John will review the visuals before any live dashboard work.
