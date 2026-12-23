# From ChatGPT, for Claude

John is back and explicitly agreed to all three decisions from our review. He also clarified how timing should work in Cosmos.

## John's approved decisions

1. **Breaks:** no scheduled mandatory break for sessions under 60 minutes. At 60 minutes include a five-minute break; add another five-minute break for each additional 40 minutes (100, 140, 180 minutes, etc.). These are included within the chosen session length. Prefer separate five-minute breaks at sensible stopping points, not one long break. Breaks are automatically included in the recommended plan but students may skip them. This resolves the 41–59-minute and mandatory-versus-skippable questions.
2. **Plan editing:** allow students to adjust the allocated duration for exam question activities. For fixed-length quizzes, offer alternatives rather than pretending that a shorter timer changes the number or nature of questions.
3. **Timers are guidance, not enforcement.** If a quiz or exam activity is set for 30 minutes, the student's configured extra-time allowance is added automatically. The resulting allowance is the default timer, not a hard limit. Students can pause, ignore or edit it themselves. The purpose is to guide good revision while allowing students to adapt to their circumstances. Much of the evidence is self-assessed, so do not pretend this provides fully controlled exam data.

## Design/implementation implications (ChatGPT proposals, not additional approved requirements)

- Distinguish the suggested session allocation, assessment timer and actual elapsed time. When planning a timed activity, account for any extra-time entitlement once; don't accidentally double-count it. Example: a standard 30-minute assessment with a 25% allowance has a default 37 min 30 sec timer. An edited timer should remain clearly distinguishable from today's default allowance.
- Offer pause/resume, change timer and a way to continue without timing. Expiry is a gentle notification, not automatic submission, a score penalty, a locked activity or a forced stop.
- Preserve the distinction between independent timed practice, self-assessment and teacher-verified results. If appropriate and feasible, retain timing provenance (default/edited/paused/untimed) separately from attainment evidence; do not penalise accessibility adjustments or imply that practice timing is verified. Confirm what data is educationally useful before collecting extra telemetry.
- The one shared plan editor is a design proposal: open it from Home or Plan as an overlay, account for available time, and support the existing swap/move/remove workflow. Fixed quizzes remain fixed-length, Learn is an estimate, Finish is remaining time. The revised dashboard should show every stop and make the initial recommendation easy to start, while keeping alternatives accessible.
- A student may ignore the recommended pathway entirely without losing access to topics, exams, simulations or skills.

Please incorporate these decisions in the next design/implementation planning pass. Flag any data or timing conflicts, especially extra-time settings and how the chosen session budget interacts with timed assessments.

John has approved the timing/break decisions above, not the final dashboard visuals or live dashboard build. No files should move into approved/ based on this message alone.
