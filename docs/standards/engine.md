# Strand 8: Engine and teacher view

**Purpose.** Turn the pages into a working student website on the school's Google Workspace: sign-in, saved progress, a basic teacher view, then a pilot with one class.

**Started early** (John, 22 Dec, "a better hub"; the plan said Wed 6 Jan). The thread is reading "a better hub" as this working version.

**Files.** New `hub/` (Apps Script) and `mockups/lightkeeper/live.js`, and the teacher view pages.

**Read as well.** Project notes: revision-hub-build, revision-hub, student-profile, revision-activities.

## Done standard

**Data**
- [ ] No real student data in Claude, this repo or any shared file. Tests use made-up students
- [ ] Student data stays in the school's Google Workspace; students never get access to the Sheet itself
- [ ] A student can only ever see their own data, even with two students signed in on one browser
- [ ] Every past rating and result is kept: new rows are added, none overwritten

**Saving**
- [ ] 30 students saving at once lose nothing
- [ ] Every write is locked (LockService); reads are cached
- [ ] Saved progress survives an update to the website

**Rules**
- [ ] Stars follow the student's route: 82 or 65
- [ ] Marks and gaps come from `star-rules.js`; a missed spec point is saved with the result
- [ ] The target grade never changes a stored score. Lowering it flags the teacher
- [ ] Made-up demo numbers never show to a signed-in student

**Pages**
- [ ] Pages load in under 3 seconds
- [ ] Teacher view shows, at least: the class by star, "rated high, scored low" flags, and answers to moderate
- [ ] Teacher view always shows real scores, in the same text sizes as School Tool
- [ ] The public demo works exactly as before

## Self-check

`node hub/test/hub.test.js` (rules, saving, access) and `node hub/test/check-layout.js <folder>` (every state of Home and the teacher view at every size, using the shared layout check; needs the repo root served on port 8123).

Save as 30 made-up students at once and count the rows. Update the site and check that nothing is lost. Time page loads before and after caching. Sign in as one student and try to open another's data. Open the public demo.

## Review

**Before John sees anything new**, it goes through the gate in `common.md`: layout check, `corrections.md`, then a fresh reviewer until its fault list is clear.

As the Saving and Pages rows in `review.md`, before any real student signs in.

## Needed from John

Sheet access on his school account · the pilot class and dates · mark sheet headings.

## Links

Home (`student.js`) · Question bank (what a Star check saves) · Exam practice (marks) · Simulations (lab results).

---

## Tasks

State on Tue 22 Dec, 2:50 PM: paused until the evening. Pushed: saving, sign-in, star rule, signed-in Home, teacher view. Nothing is on Google yet.

1. Fix the code review's findings (list in the project files: `revision-hub/reviews/hub-code-review-22-dec.md`). First: exam questions and topic reviews stopped saving when `topic-views.js` began giving results their own ids.
2. Gate, round 2, for Home and the teacher view (round 1: 1 Blocker, 22 Must fixes). All fixed or passed on, except answers to moderate (task 5). First run `hub/test/check-layout.js` again on the latest drawer and profile.
3. `questions/index.html` belongs to the question bank strand again, which is making a student-only Star check view. Then point Home's links at the address they give.
4. On John's go-ahead: test Sheet, 30 at once, load times before and after caching.
5. Moderation: save written answers, then show them in the teacher view.
6. Core skills in the teacher view.
7. Pilot checklist: 1 class, 1 topic, 2 weeks.
