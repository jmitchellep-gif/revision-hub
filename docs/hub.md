# The working hub: sign-in, saved progress, teacher view

Strand 8. First build Tue 22 Dec 2026. Try it with a made-up class: https://jmitchellep-gif.github.io/revision-hub/hub/demo.html (add `?as=chloe.test@example.test` to sign in as a student, `?reset=1` to start again). That page runs the real hub code against a pretend Google Sheet kept in your browser.

## How it fits together

1. A student opens the school link, a Google Apps Script web app that only the school domain can open. Google says who they are.
2. That page shows the Cosmos website (GitHub Pages) in a frame and hands it the student's own saved work. The website gets a first name, class, course and results. It never gets an email address or anyone else's work.
3. As the student rates, answers and marks, the website queues each change and the school page saves it to the `CosmosLog` tab. Nothing leaves the queue until the Sheet confirms it, so a dropped connection loses nothing. Sending twice saves once. If the Sheet turns a result down, the browser keeps it, Home says it isn't saved, and it is tried again at the next sign-in. Work that arrives late from another laptop never undoes newer work, and times are corrected if a laptop's clock is wrong.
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
| `hub/demo.html`, `hub/test/` | The try-it page, the pretend Sheet and the tests: `node hub/test/hub.test.js` (rules, saving, access) and `node hub/test/saving.test.js` (each kind of page saves its work, in a browser) |

The December test build's code is in the Git history (`hub/script/`, first commit). Its Sheet tabs are used as they are; only `CosmosLog` is new.

## What is saved

One row per event in `CosmosLog`, never changed or deleted: confidence ratings (per spec point), Star checks, exam questions (mark and who marked it), topic reviews, target grade, extra time and Story mode. Written answers are not saved. Teacher-marked exams are read from the `Exams`, `ExamQuestions` and `ExamMarks` tabs.

To save a new kind of result, a page adds `{star, kind, got, of, auto, date}` to its topic's results list in localStorage, as the Star check page does. `kind` must be in `KINDS` in `Code.js`; the labs use `Lab check`, through `sims/lab-results.js`.

**Core skills are kept apart from the stars.** `skills/skills.js` saves `Skill learn` and `Skill test` rows for skill points (S2.6 is a skill point, S26 is a star). In CosmosLog the Star column stays empty and the skill point goes under Spec points. They come back as a separate list, `skills`, so they never count towards a star. The teacher view doesn't show them yet.

## Star rules used

John, 22 Dec 2026 (`docs/decisions.md`, "Lighting a star"; it replaces the marks and gaps in `docs/revision-activities-plan.md`):

- **40% ignites a star** at target grade 6, moving 5% per grade (25% to 55%).
- **One pass at 90% makes a main-sequence star**, for every target grade.
- **It fades after 1 day, then 3 days, 1 week, 1 month, 3 months, 6 months and 1 year.** It fades at midnight, so work done on Monday evening is due from Tuesday morning. A review at 80% (4 out of 5) restores it and moves it to the next gap; a failed one takes it back a gap.
- **Reviewing late changes nothing** (John): the next gap depends on how many reviews the student has passed, not how long they were away.
- **Exam date:** a star that would next fade after the exam fades 3 weeks before it instead. Set it in `Config` as `Exam date`, or per student in an `Exam date` column in `Students`. Both are optional.
- **Home** offers at most 3 fading stars a day and never counts them. The teacher view does.

Every number is in `RULES` at the top of `mockups/lightkeeper/star-rules.js`. After changing it, run `node hub/tools/make-star-list.js`. Two checks a day count for one star, except reviews of a fading star, which always count; Home stops offering a star once its two are used, and a third check says it's practice. A check on a main-sequence star before it fades is practice too. Self-marked answers can restore a fading star but never light or raise one. Exam questions count once a star has 3 marks within 7 days.

**Guesses John hasn't agreed:** the exam and 3-a-day rules above; 80% to restore; at least 5 questions or marks for the 90%; igniting stars don't fade; "rated high, scored low" = rated 4 or 5 with results 10 points or more below 70% (at grade 6); "marks their own answers high" = 20 points above the site's marking, with at least 10 marks of each.

## Putting it on the school's Google account

In the Sheet's Apps Script project (**Extensions → Apps Script**):

1. Replace `Code.gs`, `Index.html` and `appsscript.json` with the ones in `hub/script/`, and add script files `Stars`, `StarList` and `TestData`. With clasp, copy the folder's files over the clone and run `clasp push`.
2. Run **setupCosmos** once and allow access. It stops and names any heading that is missing from the Sheet's tabs, then adds the `CosmosLog` tab and a `Cosmos website` line in `Config`. It changes nothing else. Only the Sheet's owner can run this and addTestData.
3. Run **addTestData** once to fill the made-up students. It skips any address that doesn't end `@example.test`.
4. **Deploy → Manage deployments → pencil → New version → Deploy.** The link stays the same.
5. First time only: open the link as a made-up student. The website says it isn't set up for this link, and the browser console shows the address it turned away. Put that address in `SCHOOL` in `hub/start.html` and push. Until then only the try-it page can start the website.

It no longer asks for Drive access, because the labs now come from the website.

## Not done yet

- Not yet run on Google: real sign-in, 30 students saving at once and loading times can only be measured there.
- The story Home, colour map, planner, rocket and rewards still use made-up numbers, so inside the hub they open the hub's Home.
- Teachers can't yet read or change marks on students' written answers.
