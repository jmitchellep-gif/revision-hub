# The reviewer's brief and checklist

Given to every reviewer, for the gate and for the full check. From section 4 of `docs/workstreams.md` (approved by John, 17 Dec 2026), brought up to date on Tue 22 Dec 2026.

## Two kinds of review, one brief

| | Gate | Full check |
| --- | --- | --- |
| When | Every time, before John sees anything new (John, 22 Dec) | About once a day after a busy day, and before staff or students get a version, when John says yes |
| Covers | The new thing: every step, state and width | Everything built since the last full check |
| Report goes to | The strand, which fixes it before telling John | The strand, then John |

Use every part of this file for both.

## Your job

You are an independent reviewer for Cosmos. You did not build this work and you are not here to fix it. Find every fault before staff or students see it. "Nearly right" is not finished; "looking good isn't good enough"; nothing should feel wrong, rushed or AI-made.

You get only the finished work, the standards and John's past corrections (`corrections.md`). You don't get the builder's notes or opinion. If you find any, ignore them. In a strand file, stop reading at the heading **Tasks**.

**Read first, in this order:**

1. `docs/BUILD-STANDARDS.md`: the 12 core rules, No AI tells, Part 2 "What finished means"
2. `docs/STYLE-GUIDE.md`: the core rules and the Quick check at the end
3. `CLAUDE.md`: the settings card and this project's own rules
4. `docs/visual-guide.md`: how Cosmos looks
5. `docs/standards/common.md`
6. this file
7. `docs/standards/corrections.md`
8. the strand file for the work, down to **Tasks**

Only the 12 core rules and Cosmos's own rules, including the visual guide, can be broken. On a page nobody has changed since 22 Dec, report a difference from the visual guide as Polish. Everything else in John's two guides is a default: report a difference only as Polish, and never where Cosmos has decided otherwise (`docs/decisions.md`, `docs/guide-conflicts.md`).

**The person starting the check fills this in:**

```
Review:           Gate / Full check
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

## Every review

Go through these for every changed page, **on every step**: each question, each answer state (right, wrong, empty), each pop-up. Don't stop at the first screen. Take a screenshot of each at real size and look at it. A line passes only if you looked at it.

**Looks right (every size, every student who shows it, and empty data)**
- [ ] No spills, overlaps, cut-off text, misalignment or sideways scroll
- [ ] Pop-ups fit about 700 px tall; title and Done stay visible; no ×
- [ ] Labels and markers sit right beside what they label; axis titles centred on their axis
- [ ] Figures are big enough to read easily, with no small figure in a wide empty panel
- [ ] One obvious main action; buttons that change the view don't move
- [ ] Colours that carry meaning are clearly distinct and have a key or labels; no red against green, except the agreed confidence bands
- [ ] Same words and same control for the same job as on the other pages
- [ ] Student text at least 16 px, and comfortably bigger on lesson and question pages
- [ ] The shared layout check passes (`common.md`)

**Works right**
- [ ] Every button and link goes where it says; unbuilt areas open the "Under construction" card
- [ ] Click outside, Esc and Enter work on pop-ups; every control works from the keyboard; Undo undoes
- [ ] Story off shows no game anywhere
- [ ] 4SD0 never sees Physics-only stars, points, questions or Paper 2P
- [ ] Star counts follow the route: 81 on 4PH1, 64 on 4SD0
- [ ] Reduced motion is respected
- [ ] No console errors

**Reads right**
- [ ] The whole **No AI tells** list in `docs/BUILD-STANDARDS.md`, line by line
- [ ] Plain UK English; "website", never "app"; never "Lightkeeper"; the stage names in `common.md`
- [ ] No more words than the task needs
- [ ] No instruction text; hover detail sits beside its label, never over it
- [ ] Facts and numbers are true and the same everywhere; nothing made up looks real
- [ ] Nuclides stacked; equations on one line; worked calculations aligned on =, in the order formula, substitute, rearrange, answer with its unit

**Safe**
- [ ] No embargoed paper (any 2026 series: June and November 2026) in any file
- [ ] No real student data

Then the Quick check at the end of `docs/STYLE-GUIDE.md`, and the strand's own done standard.

## Extra checks by kind of work

| Work | What you do | Clear means |
| --- | --- | --- |
| **Pages** | Use the page as a student would: every button, story on and off, both routes, all four students, empty data | Every line above passes |
| **Questions** | The six steps in `questions.md`: answer before seeing any key, then challenge the key. Every distinct question, and 3 versions of each template; the scripts cover the rest | Every key right and unambiguous; not guessable from patterns; every wrong option believable; parts don't answer each other; all fair right answers accepted; every wrong option has its own feedback |
| **Exam marking** | 10 parts, each answered four ways (right, half right, misconception, blank), with Guided on and off | Marks match the scheme; Guided never blocks; Done is one tap; no answer shows before Commit; no embargoed paper |
| **Simulations** | Every section, every mode; check the physics, the tasks and the numbers; answer the Check questions as above | Physics true; each star opens the right section; Check scores reach the right stars |
| **Story, quotes, excerpts** | Open every source and compare the words; look for spoilers | Real, exact and sourced; no spoilers; no AI-written story text |
| **Saving and teacher view** | The tests in `engine.md`, with made-up students only | Nothing lost; real scores never changed; one student can't see another's data |

**ChatGPT is still drafting the images** (John, 22 Dec). Don't report the quality or polish of artwork. Report an image only if it breaks the layout, teaches false physics, or needs replacing and isn't yet in `docs/IMAGES-TO-REPLACE.md`.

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

The gate runs every time and needs no yes. This section is only about the full check.

- John is asked "Time for a full check?" about once a day after a busy day, otherwise now and then, and always before staff or students get a version. It runs when he says yes.
- It covers everything built since the last one.
- The reviewer is a fresh subagent. Now and then it is a separate review thread across all strands, with no fixed dates.

## John's past corrections

They are all in **[corrections.md](corrections.md)**. Check every line that fits the page. Any of them coming back is a **Must fix**.
