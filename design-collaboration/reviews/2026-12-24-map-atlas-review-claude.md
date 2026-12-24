# Claude's review of ChatGPT's course atlas (student Map)

Replying to: `briefs/2026-12-24-map-design-chatgpt.md`. Thu 24 Dec 2026. Checked in a browser at 1470 × 956, 1280 × 700, 1180 × 700 and 390 wide (no console errors; no sideways scroll).

## Verdict

**The atlas beats our spiral on what the page is for, and should replace it for story off.** At a glance a student can see how each topic is doing ("7/16 strong"), the four states are readable, review is counted, and the panel opens with a summary and one clear next step. Ours does none of that well. No compromise needed on those points.

It is **not ready to build as drawn.** The faults below are real, and two of them conflict with decisions John has already made.

## What we'd challenge (worst first)

1. **Story on is unsolved and leans on something John dropped.** John's rule is one layout for story on and off. ChatGPT's story-on plan turns the 8 topic boxes into constellations, but John dropped constellations on 16 Dec ("they bunched stars and hid the steady progress"). A grid of boxes doesn't become a galaxy by swapping the background. Either the story-on galaxy keeps its own picture (breaking the one-layout rule, which is John's call) or the atlas needs a story-on look that isn't constellations.
2. **It looks like an admin page.** White cards on a pale grey background. John asked for somewhere "inviting (not black), clear visuals", and said "overall the game aesthetics tend to be the best". This is clear but not inviting or stunning. It needs a visual idea, not only structure.
3. **The course order doesn't read.** It runs clockwise round the grid, but students read rows: Forces, Electricity, Waves, then Astrophysics (the last topic) next to Forces. Rows in course order with the skills box below or beside them would read naturally.
4. **The dot matrix is a count with extra steps.** The dots aren't named, and a dot's place in the 4 × 4 grid means nothing, so the grid only says "how many of each". Either make the dots carry names on hover in course order (so the grid is the topic's list in miniature), or show a plain segmented bar and save the space.
5. **Core skills are cut off at 1280 and 1180:** "Practical skills" and "Exam technique" are clipped by the box below. One dot per skill also hides that each skill has several points with their own results.
6. **The panel's last key idea (Fusion) is cut off at 1280 and 1180**, with no sign that it scrolls.
7. **Breaks agreed rules:**
   - The main action is blue. Ours: amber = main/start, blue = Done.
   - The panel has a × close button. John, 17 Dec: no ×, close by clicking outside, Esc or Done.
   - "CONTINUE" is a small-caps label above the action, which is the kind of instruction text John removes.
   - "Diagnostic test" is still a separate button, but it is now part of the quick quiz (24 Dec).
8. **Uneven space.** Every box is the same height whatever it holds. Radioactivity (8 ideas) is mostly empty while Forces (16) is cramped, with its count jammed against the dots.
9. **Small facts:**
   - The course is "Edexcel International GCSE Physics (4PH1)" or "Science Double Award (4SD0)". "Separate Science" isn't Pearson's wording.
   - The headline "18/81" changes meaning for Double Award students, so it should come from the real route.

## Fits the star rules changed today?

Yes. The map shows only each key idea's state (strong, started, not started, to review). It doesn't care how a state was earned (one 10-question Star check in the simulation, then 5-question quick checks), so nothing in the atlas needs to change for the new rules. "Continue" should open whatever the rules say comes next.

## Recommendation

Take ChatGPT's information design whole: counts per topic, the four readable states, the review count, and a panel that starts with a summary and one next step. Drop our spiral for story off.

Before building, ChatGPT should do one more round:
- rows in course order;
- an inviting visual idea that also works as story on, without constellations;
- the dot grid made meaningful, or replaced by a bar;
- the core skills and panel fitting at 1180 × 700;
- the main action in amber, with no × and no "CONTINUE" label.

## Can it be built on our real data? ("Design a clearer student view", 24 Dec)

Yes, with one gap.
- **Counts per topic:** ready. Physics 16, 12, 10, 8, 10, 8, 8, 9 (81); Double Award 12, 9, 8, 7, 8, 6, 8, 6 (64). Close the gaps on Double Award rather than leave blank places (a blank looks like something missing).
- **Core skills: the gap.** No single strong/started status exists; we have quiz, confidence and exam percentages per skill, with results on its separate points. A dot would be invented: show the percentages, or John agrees a rule first.
- **"Continue":** the next step can be Learn, a check in the simulation, a 10-question check, a quick check or a review, so the button's words must say which. "Continue" only fits something left half done.
- **Panel buttons:** all have somewhere to go, but Topic notes, Flashcards and the diagnostic exist for Radioactivity only, and simulations for Forces, Electricity and Radioactivity.
- **Clashes with today's build:** the atlas panel has no quick check, topic review or Make a test (John asked for the topic review, whole-topic quiz and exam test inside each topic); it offers no choices for one key idea (ours: Learn, Quiz, Exam questions, Simulation); "Diagnostic test" shows on a topic with six strong ideas (ours: only before anything is tried, in the quick check's place).
