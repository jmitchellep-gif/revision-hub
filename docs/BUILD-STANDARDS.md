# John's build standards (all projects)

**Version 1.2, 16 Dec 2026. Master copy.** Companion file: **`docs/STYLE-GUIDE.md`** (John's style guide, v4.2), which covers how things look. This file covers how things get built, checked and handed over. It replaces the old efficiency guide (`ks4-revision/EFFICIENCY-GUIDE.md`, now retired). This version merges 10 feedback reports from John's own projects with his project memory and the Nov–Dec 2026 reviews. The reports are kept in `feedback/`, and the earlier draft is `BUILD-STANDARDS-v0.1-draft.md`.

**How to use it**
- Put this file in the project as `docs/BUILD-STANDARDS.md`, next to `docs/STYLE-GUIDE.md`. That's John's style guide v4.1, the master copy for how things look.
- Fill in the **project settings card** (Part 6) once per project.
- Paste the matching short block from the end into `CLAUDE.md` or the project instructions.
- If this file and the style guide disagree on a visual rule, the style guide wins. A project's own settings card beats both.

**How this file is organised**
- Part 0, No AI tells and the independent review pass come first, because they explain the whole file.
- Part 1 is for everyone.
- Parts 2 and 3 cover every project.
- Part 4 covers apps, sims and tools.
- Part 5 covers teaching resources and reports.
- Part 6 has the per-project settings and the points where projects disagree.

**Where the rules come from.** Most rules are John's own words from his reports. "(inferred)" means a project worked the rule out from his reactions, but he never actually said it. In Part 1, the codes show which projects raised each pattern:

| Code | Project | Code | Project |
| --- | --- | --- | --- |
| AL | A Level Physics | PR | Paper reviews |
| IG | IGCSE Physics revision | COS | Cosmos revision hub |
| SIM | Physics simulations | ST | School Tool |
| K3R | KS3 review | K3A | KS3 unit audits (Forces, Waves) |
| MAP | Marauder's Map | RES | Styles of learning research |

**About John.** He's a physics teacher in Malaysia (UTC+8), and he is **colourblind (protanomaly)**. Users are teachers and students on school laptops. He's on Claude Max with a weekly limit, and Fable is the tight part of it.

---

## Part 0. Why this exists (John's words, condensed)

> For a long time the barrier to my ideas was the building. AI changed that: I can now build what I imagine. I'm the **creative director**. I want to see things, experiment, change my mind, and make the creative calls. What I don't want is to spend my time correcting things and bringing them up to scratch when that could have been done anyway. I'm building big projects alongside a full-time job, so I need to be far more efficient **without lowering the bar**. Everything I make must be extremely high quality. Nothing should feel wrong, rushed or AI-made. People should feel they're using excellent professional software that just happens to have been built by me.

**What that means for Claude**
- John decides **what** to build and how it should feel. Changing his mind is part of the process, not a failure. Make experiments cheap: quick mock-ups and options at real size.
- Claude owns **bringing it up to standard**. Anything in this file or the style guide is fixed *before* John sees the work, never by him afterwards.
- If John has to point out something this file already covers, that's a miss. Add it to the project's past corrections so it doesn't happen again.

## No AI tells (check before every handover)

The work must read as professional software or a professional resource, not something AI generated.

- [ ] No explainer text, hints, on-screen instructions, "Tip:" boxes or tooltips that repeat a visible label.
- [ ] No filler: no intro paragraphs, recap boxes, "Great job!" messages, or "In this lesson we will…" where it isn't needed.
- [ ] No gimmicky or invented names, themed titles or branding. Use plain, real names (his names for things).
- [ ] No emoji or typed symbols used as icons. Use the app's real icon set.
- [ ] No placeholder, stand-in image or invented data that looks real. Mark it honestly or leave it out.
- [ ] No sameness: lessons and screens aren't all built from one template, and formats vary on purpose.
- [ ] No hedging or over-explaining in the content ("It's important to note…", definitions nobody asked for).
- [ ] No leftover build talk on user screens: version numbers, "to build", counts of items, code names.
- [ ] No generic stock look: one deliberate style, with real photos or proper artwork. It should feel finished, not "a little bit PowerPoint".

## Independent review pass (required before every handover)

The builder can't see its own blind spots, so every handover gets a second, separate check.

1. **Use a fresh reviewer:** a new subagent, or a new thread where subagents aren't available. Give it only the finished file or screenshots, this file, the style guide and the project's past corrections. **Don't** give it the builder's notes or its opinion, so it isn't anchored on them.
2. The reviewer checks at real size (all widths, or every changed slide), runs Part 2 and the No AI tells list, and reports problems as a numbered list.
3. The builder fixes everything the reviewer found, or explains why an item is wrong. Repeat until the list is clear.
4. The handover says the review was done and lists anything left open. John should only ever see work that has passed it.

## Part 1. The patterns that cost the most rounds

These came up in several projects. Get them right and most review rounds disappear.

1. **Check it yourself before John sees it.** [AL, IG, SIM, K3R, K3A, PR, COS, ST, MAP]
   - Open the exact file at real size.
   - Look at screenshots of every changed screen or slide. Check for overlaps, spills, font size, backgrounds that don't fit, missing answers and notation.
   - Review it a second time, independently, against this file, the style guide and the project's past corrections.
   - Never report "done" from the code alone.
2. **Do exactly what was asked, and propose the minimum.** [AL, K3A, ST, COS, SIM, MAP]
   - Don't add panels, slides, videos, practicals or features.
   - Put extras in a "Suggestions" list, not in the build.
   - Start small. Videos went 16 → 7 → 3 and slides 22 → 16, and a 28-slide deck was cut.
3. **Set the limits before the first draft.** [K3A, AL, IG, PR]
   - Agree lesson length, slide and page caps, year group and level, exam board and route, file formats and usage budget.
   - "50 minutes" arriving after six lessons were built cost a full round.
4. **List first, build on "go".** [SIM, MAP, K3R, K3A, AL, IG, ST]
   - Collect changes as a numbered list (U.1, 7.1 …).
   - Build only when John says "the list is complete", "go ahead", "agree to all, build" or "start".
   - "Don't build yet" means keep listing.
5. **Ask once, up front, then run without stopping.** [IG, AL, ST, PR, K3A, SIM]
   - Ask every question in one short numbered list, each with your best guess. Then work through to the end while he's away.
   - Minor calls are yours: decide, and list your guesses afterwards.
   - When he says "make an executive choice", decide.
   - Once he's said build, stop re-asking.
6. **Make decisions easy to answer.** [K3A, K3R, MAP, COS, ST]
   - Batch them so he can reply in a word ("keep / keep / delete").
   - Lead with a recommendation he can accept wholesale ("make all suggested fixes").
   - Use a picture for anything spatial. An A/B/C diagram got an instant answer where "North Wing" didn't.
7. **Never make things up, and never let a placeholder look real.** [MAP, SIM, K3R, COS, PR]
   - Read **every** file he sends, and list what each one covers, before you build or say something is missing.
   - Trace from the real source (a photo, the current version), not a simplified one.
   - Where data is missing, show an honest "not available yet" notice.
   - Check facts by search, and say when a fact is from memory.
   - Fact-check John too, and tell him when he's wrong.
8. **Simple and plain, not gimmicky.** [AL, K3A, K3R, COS, SIM, MAP]
   - Use plain activity names, with no game titles or branding. Past examples: "claim it or leave it", the auction, the trunk tool chest.
   - Use real stories and real objects, not themes.
   - Keep lines clean, not detailed.
   - Don't "AI" the lessons or make them formulaic. Formats are a menu, not a checklist.
9. **Questions must be excellent, not "okay".** [AL, SIM, COS, K3A, K3R, IG]
   - Every question has an answer, and the answer is clear and quick to mark.
   - Difficulty rises, with the hardest at the end or the centre.
   - Nothing can be guessed from option patterns.
   - Nothing is tested before it's taught.
   - The level fits the year group.
   - The material can answer 1–2 real past-paper questions per topic.
10. **Deliverables are easy to find, open and edit.** [AL, K3A, K3R, IG, PR]
    - Say exactly where every file is.
    - Use editable formats, saved in his school account.
    - Give one zip at the end.
    - When he asks for the files, give the files, not a list of options.
11. **Keep one living decisions file.** [COS, K3A, PR, ST]
    - Remove superseded rules so they can't come back. "Young star", the wood deck and Electricity as the pilot topic all came back.
    - Don't ask about anything he's already decided.
    - Don't say a rule is his when he didn't set it ("This isn't my rule").
    - Don't treat pasted outside reviews as his decisions.
    - "This is good" approves only the thing he was shown.
12. **Usage is a requirement.** [PR, ST]
    - Plan lean: few threads, no redoing work, one combined build per review.
    - Say up front if something will use a big share of the weekly limit.

## Part 2. What "finished" means (every project)

1. **It does exactly what was asked.** Nothing is added, and nothing is removed without his OK for that exact thing.
2. **The self-check is done** (pattern 1). It was done at real size, with sample data **and** with an empty start.
3. **It matches reality and the sources.** Nothing invented looks real. Facts are the same everywhere (not 23 on one slide and 25 on another).
4. **It fits its limits:** lesson length, page and slide caps, screen size.
5. **It's colourblind-safe, even in projects where he never mentioned it.**
   - It still makes sense in greyscale.
   - Red and green never sit side by side on their own.
   - It uses Okabe–Ito colours, with labels and keys.
   - Pale tints never carry meaning.
6. **The independent review pass and the No AI tells check are done** (see above).
7. **The handover says:**
   - where the files are;
   - what to test, in 3–6 clicks or checks;
   - which guesses you made;
   - your suggestions, kept separate from the build.
8. **John's sign-off is the finish line.** "ok, this is good now" means done. A first pass is a starting point, not the end.

## Part 3. How to work with John

**Starting a project or task**
- Read every file supplied and list what each covers.
- Fill in the settings card (Part 6) and confirm it in your first reply.
- Ask all your questions at once, as a short numbered list with your best guesses.
- Wait for "start" or "go".
- Early on, list anything he must supply, such as photos, sources or account access.

**While working**
- Run without stopping, and keep a running list of guesses.
- New topic, new thread. If a message seems to belong in another thread, say so.
- Never delete, share or publish without his OK for that exact thing.
- Never edit his master files (style guide, coordination files). Send suggestions instead.
- Nothing runs on a schedule unless he starts it.

**Reviews and audits**
- Write the report first, as numbered fixes, each with a recommendation. Make no edits until he picks the fixes.
- Every problem comes with its fix. For example, a timing flag gives the specific cuts, the minutes saved and the new total.
- Be blunt. Give a considered review, not a quick "top 5".
- If he has already approved something, list changes to it as recommendations. Don't apply them.

**Replies**
- Keep replies short, with the summary first.
- Recommend one option. Don't list every possible option.
- **Show, don't describe.** A link must open the exact view, or attach a screenshot.
- Flag any change you made that he didn't ask for.

## Part 4. Apps, sims and tools

**Structure** (the delivery method is a per-project setting, see Part 6)
- Keep content as data (JSON/CSV), not code.
- Keep colours, spacing and fonts as tokens or CSS variables.
- Keep images as separate files, never base64.
- Saved progress must survive every update. Build storage before features, and run a data round-trip test on every build.
- Number every version and build each one from the last.
- Keep the source, and list deletions in a review note.
- No patch-on-patch layers and no `!important` wars (from the Nov 2026 review).
- Use only fake or demo data. Call it "Demo", never "dummy".
- Design the empty, loading and error states as well.

**Layout**
- Check at 1470×956, 1280 and 1180 wide. Pop-ups and panels fit about 700 px tall without scrolling.
- Compare against the real app's own parts (icons, buttons, sizes). Never use emoji or typed symbols as stand-ins.
- Nothing jumps. Buttons keep their width across modes, and view buttons never move.
- Main mode buttons are big and obvious, at the top in the middle.

**Interaction rules** (apply them to every page at once)
- Clicking something shows only that thing.
- Detail opens beside the item or in place where possible.
- Never open a pop-up on top of another pop-up.
- Any pop-up closes on a click outside, Esc or ×.
- Hover detail goes beside the label, never over it or repeating it.
- No instructions or example text on screen.
- No scrolling drop-downs or pop-up time pickers. Use visible chips or lists. Clicking a field selects everything in it, and typing replaces it.
- Undo works on the current page.
- No movement that isn't needed, such as zooming out and in between items.
- Diagram labels never look like buttons.
- Maps and charts get a key, and maps show north.

**Graphics**
- Agree a short **graphics spec before the first image**: style, perspective, the mix of people (skin, hair, gender) and sizes.
- Claude lays out the page in code. Gemini makes the image, ChatGPT upscales it, then Claude places it and adds the labels.
- Images are physically honest and accurate:
  - perspective stays consistent;
  - inside and outside views match;
  - nothing on a rocket that wouldn't really be there;
  - diagrams are complete for the level (a GCSE cell has a membrane, cytoplasm and a nucleus).
- Images fill the space and look real, not basic or "a little bit PowerPoint".
- Colours make sense (a pool is blue).
- Check every generated image against the story it illustrates.

**Student apps (revision, sims)**
- **Teach first.** Learn works in this order:
  1. teach the point;
  2. say what to look at;
  3. offer Ready or Look again;
  4. give a quick check.
- Never ask students to predict before teaching. It "makes them feel stupid".
- Real testing happens in Check:
  - everything in Check is taught in Learn;
  - students can't pass Check by button-mashing;
  - answers never leak, even for a moment.
- Multiple-choice options are believable and give nothing away:
  - the right answer isn't the longest option (it was in 59 of 158 questions);
  - no word is repeated across options;
  - the answer can't be found by picking the most common option.
- Misconceptions are taught, shown in the lab, then tested.
- Names and wording can't lead to a wrong exam answer. Never use "mastery".
- Appeal to all students without pandering. Use real people and stories from Malaysia, India and beyond.

**Efficiency and bulk work** (merged from the retired efficiency guide)
- Modules talk to each other only through the shared core, never directly. All storage goes through one layer: IndexedDB for apps that store progress, not localStorage. Keep content and student progress apart.
- At most 1 or 2 builds a day. Work in deadline order: what users need first comes first.
- Every build runs a full-size fake-data test (a realistic class and realistic amount of content), so speed and storage problems show early. Keep a fake-data generator in the repo.
- Bulk content (tagging, question banks):
  - Pilot 5 to 10 items, measure the usage, then estimate the full run before starting it.
  - Work on disk, not in chat, and save each item as soon as it's done (one file or row per item).
  - Store a page reference plus a crop box instead of thousands of images.
  - Tag once. Then run a second check on low-confidence items plus a 10% random sample, and aim for 90%+ agreement.
  - Every run has a fixed cap and **only runs when John starts it** (no scheduled runs).
  - On a usage-limit error, save progress, write down where it stopped and exit. The next run resumes from there.
  - Use a cheaper model for routine write-out and the strongest model (Fable) only for judgement.
- Shared work between projects: one coordination file, owned by one project. Other projects propose changes in a `HANDOFF.md` and never edit it directly. Physics sims stay in the labs project; other projects link to them rather than copying them in.

**Teacher reports and data views**
- Ask first: "What do teachers find most useful, in order?"
- Use percentages, not "1 in 8".
- Show real bars (count out of total).
- Hide results based on only a few questions.
- Group spec points into ideas a teacher can teach.
- Put one misconception on each row, in full sentences. Never label anything "weak".
- Make two versions: a full report, and a visual teacher summary of around 10 pages, not 2.

## Part 5. Teaching resources (decks, worksheets, quizzes, schemes of work)

**Settle these before drafting**
- Course and level.
- Lesson length: 50 min for KS3. For A level, take it from his school timeline spreadsheet, not estimates.
- Slide cap and page caps.
- Answer style (see Part 6).
- The full set of outputs.

**Formats**
- Always editable: PPTX and DOCX, never PDF images pasted onto slides.
- Offer a .pptx alongside any link.
- Use Word for teacher resources, Google Sheets for trackers and Blooket CSV for quizzes.
- Save to his **school** account, never the personal one.
- Give one zip at the end ("slides, printing, notes etc").
- Render and check every changed slide after every edit.
- Build the completed version first, then remove parts to make the pupil fill-in version.

**Slides**
- Big text: 38 px+ body on 1920-wide slides.
- Few words, with images leading.
- Real photos. He supplies many himself, so list what's needed at the start.
- Backgrounds fit the slide.
- "Same format as the last one" means copy that layout.
- Reference decks are for style, not content.
- No lesson-plan labels on student slides ("hook", "starter", "must learn").
- Keep decks short: under about 15–16 slides.

**Content**
- Check the spec first, then pick the really important points.
- Keep the exam board's spec wording word for word. No "I can…" rewrites.
- The level fits the year group. KS3 has no superposition, wave equation or EM spectrum.
- Explanations are textbook-simple, without over-explaining.
- Never ask about anything untaught.
- Never give away a practical's result before the practical.
- Every question slide has what pupils need, such as the photo for a photo vote.
- Use real science stories, not themes.
- Use videos only if they are "genuinely interesting and inspiring".
- Formats are a **menu**, not a checklist. Judge the mix in each lesson and the variety across the unit.
- "If you finish" activities are fine, but they never hold essential content.
- Group work is self-paced: one tiered sheet with an extension, not one task per slide.
- No card sorts and no relying on homework.
- Add new practicals only if they are really worthwhile.
- Questions:
  - quick to mark: a number, letter or order, not long explanations;
  - every question has an answer;
  - the hardest step comes last or in the centre.
- Test each deck against 1–2 real past-paper questions before delivering it.

**Wording**
- Use stacked nuclide notation (never ¹⁶O inline). Equations, units and symbols are exact.
- Use these words instead:
  - "this isn't given on the data sheet", not "you must learn it";
  - "a different pen", not "green pen";
  - "artificial", not "man-made";
  - "Paper 1 / Paper 2".
- Never use "settler".
- Use his definitions where he has them (N1, N3, resultant force), and his names for things.

**Completeness**
- Every lesson appears in the scheme of work and the requisitions.
- Both need a practical column of about 15 words.
- Checklists fit on 1 page.
- Printouts go two per page where he asks for that.

## Part 6. Project settings card, and where projects disagree

Fill this in once per project, put it in `CLAUDE.md`, and confirm it in the first reply.

```
Project:          ____________
Type:             app / sim / resource set / report / research
Course & board:   ____ (e.g. AQA 7408 · Edexcel IGCSE 4PH1 + 4SD0 · Double Award only · KS3, no board)
Users & devices:  teachers / students · laptops 1470x956, 1280, 1180 (~700 tall) · phones?
Delivery:         Git repo + push after every change  OR  one numbered offline HTML file (vNNN)
Old versions:     archive / delete dead ends / keep numbered source
Outputs:          e.g. deck + worksheet (<=4 pp) + mark scheme + 1-page summary + pupil version
Limits:           lesson ___ min · slides <= ___ · pages <= ___
Answers on slides: on click / next slide / next slide in red
Red/amber/green:  not used / used with ▲■▼ or words (agreed exception)
Theme:            see style guide section 12
Images:           from Gemini → ChatGPT / John supplies photos / none
```

**Where projects disagree.** Each project uses its own setting until John picks a default.

| Topic | What the projects said | Until he picks |
| --- | --- | --- |
| Answers on slides | A Level: on click, never on duplicate slides. IGCSE and KS3 audits: on the next slide. KS3 review: on the next slide, in red | Settings card |
| Red/amber/green | School Tool: never red against green for feedback. Cosmos: RAG allowed if the shades are distinct | Avoid it. Use it only where agreed, always with an icon or word |
| Delivery | Cosmos and Paper reviews: Git, modules, push every change. Sims, Map and School Tool: one numbered offline HTML file | Settings card |
| Old versions | Cosmos: delete dead ends. Sims: keep numbered source and a deletions page | Keep the source in Git, delete dead-end pages |
| Pop-up position | Sims: in the centre (except graphs). Map and the style guide: beside the item or in place | Editors beside or in place; short messages in the centre |
| Opening slide | KS3 audits: big question, starter and objectives on one slide. A Level: no "hook" or "starter" labels | Show the content without the label (inferred) |
| Screen size | ST: design at 1470×956. Sims and Map: 1280 and 1180 wide at ~700 tall | Check all three widths at ~700 tall |
| Exam board | AQA 7408; Edexcel IGCSE (Physics with a Double Award switch, or Double Award only); KS3 | Settings card, no default |

## Part 7. Data, privacy and copyright

- **No real student data in Claude, in any repo or in any file.** Demos use made-up students. Real data lives in the school's Google Workspace.
- Staff names, codes and timetables are fine for internal tools. The real staff directory with photos stays out of Git.
- Treat access arrangements such as "extra time" as SEN data: teachers only. (inferred)
- Anything that will hold real data goes in a private repo. (inferred)
- **Embargoed papers** never go on GitHub or into revision files. They can appear in teacher reports, flagged.
- For Cosmos, John has chosen to put released papers in a public repo. His licence check on 8 Dec covered content behind sign-in, so check before publishing exam content publicly anywhere. (inferred)
- Students need a way in without a login. Zips and Claude artifact links don't work for them.
- Copies for other people are generic. The hidden "Made by John" credit and School Tool's easter egg stay unchanged.

## Part 8. Already rejected (don't suggest these again)

- **Resources:**
  - auction scoring and "claim it or leave it";
  - PDF images on slides;
  - 28-slide decks, and one task per slide;
  - written answers in races;
  - starters that aren't on the spec for that lesson (E=mc²);
  - easy centre questions;
  - "I can" rewrites;
  - card sorts and the vibration circus;
  - endings that are a summary and then a tick-list;
  - the stadium-wave analogy;
  - long checklists and partial requisition sheets;
  - most of the videos.
- **Apps:**
  - predict-then-test Learn steps;
  - pop-up time pickers and pop-up floor plans;
  - pace warnings on the Dashboard;
  - an icon on every lesson;
  - Edit drop-downs;
  - card side stripes;
  - "go and do it elsewhere" messages;
  - box layouts for floors that haven't been traced;
  - detailed scanned plans.
- **Cosmos:**
  - constellation lines and star halos;
  - the lighthouse beam;
  - the wood deck;
  - the telescope-and-logbook Home;
  - the trunk tool chest;
  - traced arm outlines;
  - "Lightkeeper" and "Young star".
- **Reports:**
  - "top 5 to fix";
  - a picture for each question;
  - 2-page summaries;
  - "weak" and "1 in N";
  - capped skill tags;
  - nightly automatic runs.

---

## Short block for CLAUDE.md: app projects

```
Follow docs/BUILD-STANDARDS.md (how to build) and docs/STYLE-GUIDE.md (how it looks).
Settings: [paste the Part 6 settings card here]
- John is the creative director; Claude brings everything up to standard before he sees it.
- Read every supplied file first and list what each covers. Ask all questions once, numbered, with best guesses. Build only on "go".
- Do exactly what was asked; extras go in a Suggestions list. Never delete or share without OK for that exact thing.
- Before handing over: screenshot the exact file at 1470/1280/1180 (~700 tall), sample + empty data, and review it against both guides and past corrections.
- I am colourblind: never colour alone, no red vs green, Okabe-Ito, keys and labels.
- Interaction: click shows only that thing; no pop-up on a pop-up; close on outside click/Esc; no on-screen instructions; nothing moves or jumps; per-page Undo.
- Nothing invented may look real: show "not available yet". Check facts; tell me when I'm wrong.
- Student apps: teach before testing; Check can't be button-mashed; MCQs pattern-free; no answer leaks.
- Fake data only. Saved progress survives updates. Keep HANDOVER/decisions file current; remove superseded rules.
- No AI tells: no explainer text, hints, filler, gimmicky names, emoji icons or real-looking placeholders.
- Before every handover, a fresh subagent (not anchored on your notes) reviews it against both guides; fix what it finds.
- Hand over: where files are, What to test (3-6 steps), guesses, suggestions.
```

## Short block for project instructions: teaching resources

```
Follow BUILD-STANDARDS.md Part 5 and the style guide.
Settings: course/board ___, level ___, lesson ___ min, slides <= ___, pages <= ___, answers ___, outputs ___.
- Ask all questions once up front, then work without stopping. List photos you need from me at the start.
- Propose the minimum; formats are a menu, not a checklist; no card sorts, no homework reliance, no gimmicky names.
- Editable PPTX/DOCX only (+ .pptx with any link), in my school account, one zip at the end; say where every file is.
- Big text (38px+ on 1920 wide), few words, real photos, no hook/starter/must-learn labels.
- Every question answered, quick to mark, level-appropriate, never on untaught content; hardest last; test each deck on 1-2 real past-paper questions.
- Facts checked and consistent across lessons; stacked nuclide notation; spec wording verbatim.
- No AI tells: no filler, recap boxes, themed titles, emoji or formulaic sameness.
- Render and check every changed slide, then have a fresh reviewer (subagent or new thread) check it against both guides before handing over. Timing flags come with cuts, minutes saved and the new total.
```

---

## Questions for John (what the reports didn't settle)

1. **Answers on slides:** do you want one default (on click, or on the next slide), or keep choosing it per project?
2. **Red answer text** (KS3 review): keep it, or switch to blue or bold so it fits your colourblind rule?
3. **Apps:** should Git plus modules be the default, with a single offline HTML file only when a project needs one (sims, Map)? Or keep choosing per project?
4. **Opening slide:** for KS3, can the slide show the big question, starter task and objectives without "Starter" as a label?
5. **Public past papers:** is "released papers may be public" a rule for every project, or only for Cosmos?
6. **One file or two:** this is one file with separate parts for apps and resources. Would you rather have two separate files?
