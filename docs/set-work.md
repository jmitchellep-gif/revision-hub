# Work a teacher sets for a class

John, 31 Dec 2026: "teachers might actually want to assign work to a class... we might as well build in the functionality, whether we're using it now or not." On the plan: "I think that's a good approach... Go ahead." This changes his 22 Dec rule that teachers set no work.

**Now:** the rules and the Google side are built and tested. They are switched off, not loaded on Google, and no page uses them yet. The look is ChatGPT's to lead: `design-collaboration/messages/2026-12-31-claude-teachers-setting-work.md`.

## Agreed with John

- **What can be set:** a star's quiz, a simulation, an activity, exam questions (topics and marks), a past paper, or a goal such as "light 2 new stars".
- For whole classes, one or several at once, with a due date if wanted. It can be copied to another class later with a date of its own. One student: not built, with room left for it.
- **Done** = finished after it was set, whatever the score. Late work counts, marked late.
- **The teacher sees** who has done it, who hasn't, and scores. Facts only.
- **Students see** a "Set by your teacher" section on Home beside their own next step. It never replaces their plan, and nothing is locked.

## Details (ours)

- A new star is one the student hadn't lit when the work was set. Lit is the site's own rule (`star-rules.js`): 5 out of 10 on its Star check, or another way that lights it.
- The score shown is from the first time they finished it. Doing it again changes their stars as usual.
- A due date lasts until midnight in Malaysia.
- A paper or test with under half the marks answered isn't finished, as elsewhere on the site.
- Flashcards and guided blurt must be finished. A mind map, topic notes or practical has no end, so 2 active minutes counts: call those "used".
- Something that isn't on a student's course, or a goal when they have nothing left to light, isn't asked of them (`none`). A goal bigger than what is left becomes what is left.
- Exam questions: a seed like `setab12cd` gives every student the same test, whatever they have done before (`paperDef` in `topic-views.js`). A Double Award student's leaves out Paper 2P questions.

## Files

| File | What it does |
|---|---|
| `mockups/lightkeeper/set-work.js` | What can be set, its name in words, and how a student stands on it (`CosmosSetWork.status`). For the website and Google |
| `hub/script/SetWorkRules.js` | A copy for Google, made by `node hub/tools/make-set-work.js` |
| `hub/script/SetWork.js` | The `Set work` tab: `api_setWork`, `api_setWorkAdd`, `api_setWorkCopy`, `api_setWorkChange` for teachers; `setWorkFor_` for a student's page |
| `hub/test/set-work.test.js` | The tests: `node hub/test/set-work.test.js` |

Students save nothing extra: done is worked out from the results saved anyway. The tab has one row for each class. Copies share a `Piece`, and rows are never deleted.

## To switch it on

1. The screens, once John has approved their design.
2. In `Code.js` (the hub thread): `out.setWork = setWorkFor_(s);` in `start_`; and `setWorkActs_()`, giving each address its rows from the activity tab as `{t, act, how, topic, star, item, got, of}`, with `act` one of `cards`, `blurt`, `map`, `notes`, `practical` and `topic` a number from 1 to 8. Until then, activities never show as done.
3. A Google update with both new files.
4. In the Sheet's Config tab, a row `Teachers can set work` with `yes` beside it. Take it out to switch it off.
5. About (`mockups/student/about.js`) says "Teachers don't set work here". True until then: change it the same day.
