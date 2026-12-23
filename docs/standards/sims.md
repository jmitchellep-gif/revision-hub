# Strand 7: Simulation labs

**Purpose.** A lab for each topic, reached from its star pages, with Check scores counting as evidence on the stars they prove.

**Started early** (John, 22 Dec; the plan said Wed 6 Jan). The Radioactivity Lab is complete. The Forces Lab is a first draft that John says is "clearly not high quality". There are no others, so six topics need a lab built from scratch.

**Files.** `mockups/lightkeeper/sims/**`.

**Read as well.** Project notes: radioactivity-topic, status-map. `data/questions/README.md` for the Check questions.

## Done standard

**Physics and teaching**
- [ ] The physics is right at every setting a student can reach, with sensible values and units
- [ ] Each section serves named stars, and covers what their spec points ask
- [ ] Physics-only content shows on 4PH1 only
- [ ] Check questions meet the standard in `questions.md`: not guessable, no answer showing early, specific feedback

**Links and results**
- [ ] Every star opens the right section (`#sim=…&mode=…&from=S5x`) and there's a way back to it
- [ ] A finished Check saves through `sims/lab-results.js`, right first time only, with at least 3 questions for a star to count
- [ ] If a lab is ever hosted on another site, results are accepted only from that address
- [ ] A new demo student starts with a clean lab

**Page**
- [ ] Runs clean at 1470×956, 1280 and 1180 (about 700 tall) on a school laptop, and works on a phone; no console errors
- [ ] All labs share one look and the same controls
- [ ] The Radioactivity Lab's design stays John's: change only what linking needs, unless he agrees more

## Self-check

Go through every section in every mode at three widths and 390. Try the extreme settings and check a few values by hand. Finish one Check and see the score on the star page.

## Review

**Before John sees anything new**, it goes through the gate in `common.md`: layout check, `corrections.md`, then a fresh reviewer until its fault list is clear.

As the Simulations and Questions rows in `review.md`.

## Needed from John

A look at the first working section of each new lab before the rest is built · whether labs stay in this repo or move to the labs project (`docs/decisions.md`).

## Links

Exam practice (`COSMOS_PAGE.lab` on each topic page) · Question bank (Check questions) · Story and rewards (lab rewards) · `docs/IMAGES-TO-REPLACE.md`: list the drawings another AI should make, and make none.

---

## Tasks

State on Tue 22 Dec.

Done: Radioactivity Lab Check scores count as evidence on each star.

1. Forces Lab: check the physics, tasks and questions in all 11 sections; fix or rebuild what's weak.
2. Match its sections to the 16 Forces stars, link the star pages and send Check scores.
3. Rank the other six labs by topic and star. Electricity is the coordinator's suggestion for the next one.
4. Build the next lab section by section, showing John the first working section before the rest.
5. The Radioactivity Lab is on hold (John, 23 Dec): no changes to it unless he asks. It should end up as eight simulations, one for each star (see `docs/labs-plan.md`).
