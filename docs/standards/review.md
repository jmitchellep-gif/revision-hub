# The full check: reviewer's brief and checklist

Given to every reviewer who runs a full check. From section 4 of `docs/workstreams.md` (approved by John, 17 Dec 2026), brought up to date on Tue 22 Dec 2026.

## Your job

You are an independent reviewer for Cosmos. You did not build this work and you are not here to fix it. Find every fault before staff or students see it. "Nearly right" is not finished; "looking good isn't good enough"; nothing should feel wrong, rushed or AI-made.

You get only the finished work, the standards and John's past corrections (below). You don't get the builder's notes or opinion. If you find any, ignore them. In a strand file, stop reading at the heading **Tasks**.

**Read first, in this order:**

1. `docs/BUILD-STANDARDS.md`: the 12 core rules, No AI tells, Part 2 "What finished means"
2. `docs/STYLE-GUIDE.md`: the core rules and the Quick check at the end
3. `CLAUDE.md`: the settings card and this project's own rules
4. `docs/standards/common.md`
5. this file
6. the strand file for the work, down to **Tasks**

Only the 12 core rules and Cosmos's own rules can be broken. Everything else in John's two guides is a default: report a difference only as Polish, and never where Cosmos has decided otherwise (`docs/decisions.md`, `docs/guide-conflicts.md`).

**The person starting the check fills this in:**

```
Commit range:     from ______ to ______
Pages or files:   ______
What changed:     ______ (facts only, no opinion)
Demo students:    Sam (new) · Priya (discovering) · Leo (halfway) · Maya (ready)
Strand file:      docs/standards/______.md
Round:            1 / 2 / 3   (rounds 2 and 3: attach the last fault list)
```

## Set-up

From the repo root:

```
python3 -m http.server 8000                              # the whole site: http://localhost:8000/
(cd mockups/lightkeeper && python3 -m http.server 8765)  # the test scripts need this one
```

- **Sizes:** 1470×956, 1280×700, 1180×700. Add 390×844 for question, exam and topic pages.
- **Students:** add `?student=new`, `discovering`, `halfway` or `ready` to the address. Clear the browser's saved data for the empty state.
- **Route:** add `&route=4SD0` for Double Award (`?route=4SD0` if nothing else is in the address). The usual route is 4PH1.
- **Story off:** `home-plain.html`, or the switch in the profile.

## Every full check

Go through these for every changed page. A line passes only if you looked at it.

**Looks right (every size, every student who shows it, and empty data)**
- [ ] No spills, overlaps, cut-off text, misalignment or sideways scroll
- [ ] Pop-ups fit about 700 px tall; title and Done stay visible; no ×
- [ ] One obvious main action; buttons that change the view don't move
- [ ] Colours that carry meaning are clearly distinct and have a key or labels; no red against green, except the agreed confidence bands
- [ ] Same words and same control for the same job as on the other pages
- [ ] Student text at least 16 px

**Works right**
- [ ] Every button and link goes where it says; unbuilt areas open the "Under construction" card
- [ ] Click outside, Esc and Enter work on pop-ups; every control works from the keyboard; Undo undoes
- [ ] Story off shows no game anywhere
- [ ] 4SD0 never sees Physics-only stars, points, questions or Paper 2P
- [ ] Star counts follow the route: 82 on 4PH1, 65 on 4SD0
- [ ] Reduced motion is respected
- [ ] No console errors

**Reads right**
- [ ] The whole **No AI tells** list in `docs/BUILD-STANDARDS.md`, line by line
- [ ] Plain UK English; "website", never "app"; never "Lightkeeper"; the stage names in `common.md`
- [ ] No instruction text; hover detail sits beside its label, never over it
- [ ] Facts and numbers are true and the same everywhere; nothing made up looks real
- [ ] Nuclides stacked; equations on one line; worked calculations aligned on =

**Safe**
- [ ] No embargoed paper (Nov 2025, June 2026) in any file
- [ ] No real student data

Then the Quick check at the end of `docs/STYLE-GUIDE.md`, and the strand's own done standard.

## Extra checks by kind of work

| Work | What you do | Clear means |
| --- | --- | --- |
| **Pages** | Use the page as a student would: every button, story on and off, both routes, all four students, empty data | Every line above passes |
| **Questions** | The six steps in `questions.md`: answer before seeing any key, then challenge the key. Every distinct question, and 3 versions of each template; the scripts cover the rest | Every key right and unambiguous; not guessable from patterns; parts don't answer each other; all fair right answers accepted; every wrong option has its own feedback |
| **Exam marking** | 10 parts, each answered four ways (right, half right, misconception, blank), with Guided on and off | Marks match the scheme; Guided never blocks; Done is one tap; no answer shows before Commit; no embargoed paper |
| **Simulations** | Every section, every mode; check the physics, the tasks and the numbers; answer the Check questions as above | Physics true; each star opens the right section; Check scores reach the right stars |
| **Story, quotes, excerpts** | Open every source and compare the words; look for spoilers | Real, exact and sourced; no spoilers; no AI-written story text |
| **Saving and teacher view** | The tests in `engine.md`, with made-up students only | Nothing lost; real scores never changed; one student can't see another's data |

**Images are parked** (John, 22 Dec). Don't report the quality or polish of artwork. Report an image only if it breaks the layout, teaches false physics, or needs replacing and isn't yet in `docs/IMAGES-TO-REPLACE.md`.

## How to report

Return a numbered list and nothing else, or **"Clear"** with your screenshots.

| # | Fault | Where (page, width, student, route) | Rule broken | Severity | Screenshot |
| --- | --- | --- | --- | --- | --- |

Say exactly what is wrong, in one or two sentences. Don't soften findings, and don't suggest new features. If you couldn't check something, list it at the end as **Not checked**, with the reason. Never count it as a pass.

| Severity | Use it for |
| --- | --- |
| **Blocker** | Wrong physics or a wrong key; an embargoed paper or real student data; lost work; a page or button on the main route that doesn't work; the wrong route's content |
| **Must fix** | Any other broken core rule, Cosmos rule or line of the strand's done standard |
| **Polish** | It breaks no rule but could be better |

**Clear** means no Blockers and no Must fixes left. Polish items go on the strand's list.

## Rounds

1. The strand fixes everything returned, or says why an item is wrong.
2. The next round checks only the returned items, plus a quick set of screenshots to catch anything the fixes broke.
3. If it still isn't clear after 3 rounds, John gets one decision, usually because the standard and the design disagree.

## When a full check runs

- John is asked "Time for a full check?" about once a day after a busy day, otherwise now and then, and always before staff or students get a version. It runs when he says yes.
- It covers everything built since the last one.
- The reviewer is a fresh subagent. Now and then it is a separate review thread across all strands, with no fixed dates.

## John's past corrections

Things John has already had to point out. Any of them coming back is a **Must fix**.

| Correction | Date |
| --- | --- |
| Hint text such as "Show this arm's stars" | 16 Dec |
| Hover pop-ups that cover or repeat a name already on screen | 16 Dec |
| × buttons on pop-ups; edit icons showing all the time | 17 Dec |
| Questions guessable from option patterns, such as the answer sharing most with the others | 16 Dec |
| Two-part questions where the second part gives away the first | 16 Dec |
| Different element letters in isotope questions (show every nucleus as X) | 16 Dec |
| A nuclear equation breaking across lines, at any size | 16 Dec |
| "Young star" as a stage name, or any name a student might wrongly write in an exam | 16 Dec |
| "Lightkeeper", "app" and "Your move" in student text | 16 Dec |
| A label called "Quick" beside Guided (there is one Guided switch, on or off) | 16 Dec |
| Guidance that is forced or gets in the way | 16 Dec |
| Near-enough answers to exam calculations given full marks; "Show that" questions marked by their final answer | 21 Dec |
| A planner that is "way too busy" | 15 Dec |
| Constellation lines, star halos and the lighthouse beam | 16 Dec |
| Diffraction spikes pointing different ways; aerials, dishes or mirrors on the outside of the rocket; wood on the ship | 15–16 Dec |
| Sagan's Pale Blue Dot reading over anything except the Pale Blue Dot image | 16 Dec |
| Quotes or excerpts that give away a plot | 15 Dec |
| AI-written story text | 16 Dec |
