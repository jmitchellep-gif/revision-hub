# The working hub: sign-in, saved progress, teacher view

Strand 8. First build Tue 22 Dec 2026. Try it with a made-up class: https://jmitchellep-gif.github.io/revision-hub/hub/demo.html (add `?as=chloe.test@example.test` to sign in as a student, `?reset=1` to start again). That page runs the real hub code against a pretend Google Sheet kept in your browser.

## How it fits together

1. A student opens the school link, a Google Apps Script web app that only the school domain can open. Google says who they are.
2. That page shows the Cosmos website (GitHub Pages) in a frame and hands it the student's own saved work. The website gets a first name, class, course and results. It never gets an email address or anyone else's work.
3. As the student rates, answers and marks, the website queues each change and the school page saves it to the `CosmosLog` tab. Nothing leaves the queue until the Sheet confirms it, so a dropped connection loses nothing. Sending twice saves once.
4. A teacher sees the teacher view instead. It is served by Google and never goes through GitHub, so students' names stay inside the school's Google account.

| File | What it does |
| --- | --- |
| `hub/script/Code.js` | Sign-in, saving, reading, teacher view data (Apps Script) |
| `hub/script/Index.html` | The page Google serves: the website's frame, or the teacher view |
| `mockups/lightkeeper/star-rules.js` | The star rules, used by the website and the teacher view. `hub/script/Stars.js` is a copy for Google |
| `hub/script/StarList.js` | The 82 stars, made from `stars.js` by `node hub/tools/make-star-list.js`. Run that after changing `stars.js` or `star-rules.js`; it copies both |
| `hub/script/TestData.js` | Made-up results for students whose address ends `@example.test` |
| `hub/start.html`, `hub/home.html` | The website's first page and a signed-in student's Home |
| `mockups/lightkeeper/live.js` | Inside the hub, swaps the demo student for the signed-in one and queues saves. Does nothing on the public site |
| `hub/demo.html`, `hub/test/` | The try-it page, the pretend Sheet and the tests (`node hub/test/hub.test.js`) |

The December test build's code is in the Git history (`hub/script/`, first commit). Its Sheet tabs are used as they are; only `CosmosLog` is new.

## What is saved

One row per event in `CosmosLog`, never changed or deleted: confidence ratings (per spec point), Star checks, exam questions (mark and who marked it), topic reviews, target grade, extra time and Story mode. Written answers are not saved. Teacher-marked exams are read from the `Exams`, `ExamQuestions` and `ExamMarks` tabs.

To save a new kind of result, a page adds `{star, kind, got, of, auto, date}` to its topic's results list in localStorage, as the Star check page does. `kind` must be in `KINDS` in `Code.js`; the labs use `Lab check`, through `sims/lab-results.js`.

**Core skills are kept apart from the stars.** `skills/skills.js` saves `Skill learn` and `Skill test` rows for skill points (S2.6 is a skill point, S26 is a star). In CosmosLog the Star column stays empty and the skill point goes under Spec points. They come back as a separate list, `skills`, so they never count towards a star. The teacher view doesn't show them yet.

## Star rules used

From `docs/revision-activities-plan.md`. **40% lights a star** at target grade 6 (John, 22 Dec). The next check comes after 7, 14, 30, 60, then 90 days. **Two separate passes at 70% or more, at least 7 days apart,** make it a main-sequence star (John, 22 Dec), and the gaps lengthen from there; until then the 7-day gap repeats. A first check at 70% counts as the first of the two. Both marks move 5% per target grade (25% to 55%, and 55% to 85%), and are set in one place: `MARKS` (and `STRONG_GAP` for the 7 days) at the top of `mockups/lightkeeper/star-rules.js`. A failed review makes it fade; a pass the same day gives one day's grace. Two Star checks a day count. Self-marked answers keep a star lit but never light one. Exam questions count once a star has 3 marks within 7 days.

**Guesses John hasn't agreed:** the 7 days between the two passes; every spec point right at least once across them; a failed check in between starts them again; "rated high, scored low" = rated 4 or 5 with results 10 points or more below the main-sequence mark; "marks their own answers high" = 20 points above the site's marking, with at least 10 marks of each.

## Putting it on the school's Google account

In the Sheet's Apps Script project (**Extensions → Apps Script**):

1. Replace `Code.gs`, `Index.html` and `appsscript.json` with the ones in `hub/script/`, and add script files `Stars`, `StarList` and `TestData`. With clasp, copy the folder's files over the clone and run `clasp push`.
2. Run **setupCosmos** once and allow access. It adds the `CosmosLog` tab and a `Cosmos website` line in `Config`. It changes nothing else.
3. Run **addTestData** once to fill the made-up students. It skips any address that doesn't end `@example.test`.
4. **Deploy → Manage deployments → pencil → New version → Deploy.** The link stays the same.

It no longer asks for Drive access, because the labs now come from the website.

## Not done yet

- Not yet run on Google: real sign-in, 30 students saving at once and loading times can only be measured there.
- The story Home, colour map, planner, rocket and rewards still use made-up numbers, so inside the hub they open the hub's Home.
- Teachers can't yet read or change marks on students' written answers.
