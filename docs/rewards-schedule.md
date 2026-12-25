# Cosmos rewards schedule

> **Replaced for rewards on 25 Dec 2026:** what earns each reward and each big moment is now in [`reward-paths.md`](reward-paths.md). Rows below that disagree with it (books, quote sets, the shutters, the album cards) are out of date.

Version 2, Tue 22 Dec 2026 (strand 5; v1 17 Dec). One table of every reward: what earns it, and the page that shows it. Built from John's decisions up to 16 Dec (rewards plan, rocket plan, quote cards, book excerpts). **Decided** = John's call; **Proposed** = drafted, waiting for John; **Guess** = strand 5's working choice, easy to change.

Rules for all of them: evidence only (Star checks, exam questions, sims, marked tests; never logins, time or self-ratings); counts use "ever reached", so nothing is taken away; nothing can be farmed by re-checking Main-sequence stars that aren't due; with story mode off nothing is shown, but everything is tracked and appears if story mode is turned on.

## The schedule

| Reward | How many | Earned by | Shown on | Status |
| --- | --- | --- | --- | --- |
| Opening quote card (Sarah Williams, "The Old Astronomer") | 1 | First visit, after the opening quote | Opening, then the album (`quote-cards.html` demo) | Decided |
| Book for the shelf | 8 | Every star on an arm lit (the arm complete); books come in shelf order | Shelf in the field cabin (on the deck after launch); opens in `book-open.html` | Decided (John, 22 Dec; was half an arm) |
| Plinth artefact | 8 | Found when the arm's first star is lit | Its plinth on the Earth Home terrace; close-up in `artefact.html` | Decided (John, 22 Dec; was the arm complete). Suggested, not agreed: the close-up opens up in stages as the arm fills |
| Plinth light | 8 | Grows with the share of the arm's stars at Main-sequence star, so a found artefact starts dim and blazes as the arm is mastered | Plinth on Home | Decided |
| Lab gems | 1 per sim thread | That sim thread at 10/10 | Front of the topic's plinth | Proposed (Home mock-up) |
| Discovery (object in the galaxy + card) | 18 | A sub-topic complete (every star in it lit) | Galaxy map / star chart; card in the album | Decided; 2 art swaps open |
| Finished arm at full brightness | 8 | Every star on the arm at Main-sequence star | Galaxy map | Decided (constellation lines dropped) |
| Rocket part | 15 | Setup tasks (profile and target, all confidence ratings, equation sheet, calculator, find a spec point) and first-revision tasks (first Star check, sim lab, marked exam question) | `rocket.html` launch pad | Decided |
| Telescope upgrade | 3 | 7 stars lit or 4 parts, then 13 or 8, then 20 or 12 | Telescope on the Earth Home | Decided |
| Launch | 1 | All 15 parts plus real revision (about 2 to 3 weeks on the ground; "fuel" is the suggested reason) | `rocket.html` launch sequence | Decided; fuel not confirmed |
| Shutters open + Pale Blue Dot card (gold, Sagan's full passage; audio only with this image) | 1 | First topic review passed after launch | Shutters moment, then the album | Proposed trigger |
| Galaxy core brightens | 4 skills × Mk I–III | Core skill ladders | Galaxy core | Decided |
| % lit milestone cards | 3 | Best-ever 25%, 50%, 75% of the 65 stars lit (17, 33, 49 stars) | Album | Decided (dome opening retired) |
| Blue Marble card (Apollo 17) | 1 | Every star lit | Album | Decided |
| 100% finale | 1 | Every star reached Main-sequence + every sim 10/10 + every core skill Mk III | Window view + gold card | Proposed |
| Quote cards: 3 running sets (Looking up, Discoverers, Leaving Earth) | about 24 | The next card in the running order every 3rd star lit, plus a card for each first topic review | Pack-opening reveal (`quote-cards.html`), then the album | Sets decided; trigger is a **guess** |
| Achievement cards (Launch pad and Telescope eyes sets) | 16 | Named firsts and feats, e.g. First light, Ignition, Second wind (first fading star reviewed), Pathfinder (first arm complete), Lift-off (rocket launches), Sharpshooter (10/10 on a Star check of 10 or more) | Achievements list; card in the album | Decided list; "Honest judge" now = predicted-score calibration |
| Probe postcards | 8 | Chance roll (1 in 5) only on real progress: a rescue, first light, topic review pass, strong exam result; at most 1 a week, guaranteed after 3 active weeks | Glint on the map, then the album | Proposed odds |
| Secret finds | 6 | Chance roll (1 in 12) on the same events; at most 1 a fortnight | Glint somewhere unexpected; "??" in the album until found | Proposed odds |
| Mission patches | 12 | Every 3rd mission week (a week with 3 or more marked results) | Album | Set decided; list drafted |
| Blueprint cutaways | 12 | One per core-skill Mk upgrade | Album | Set decided; list drafted |
| Sounds of space | 8 | An arm's first topic review passed | Radio on the captain's desk / field cabin | Set decided; list drafted; place proposed |
| Sim story | 1 per sim | Every thread of the sim at 1 or more | Inside the sim | Decided |
| Instrument card | 1 per mastered sim | Every thread of the sim at 10/10 | Deck cabinet (cloud chamber for the half-life lab) | Proposed |

## Demo students (check that every page agrees)

Checked on both routes (4PH1 and 4SD0), 22 Dec. The rules live in one place: `LK_RULES` in `mockups/lightkeeper/artefacts.js`.

| Student | Artefacts found (first star lit) | Books (arm complete) |
| --- | --- | --- |
| Sam, brand new | 0 | 0 |
| Priya, discovering | 3: Forces, Electricity, Radioactivity | 0 |
| Leo, halfway | 7: every arm but Astrophysics | 1: Radioactivity |
| Maya, exam-ready | 8 | 7: every arm but Astrophysics |

Books are taken in the demo's topic order (Radioactivity first), because demo students have no history of which arm was completed first.

## Open for John

- Quote card trigger (guess above: every 3rd star lit, plus each first topic review).
- Shutters trigger, 100% finale, surprise odds, lab gems, instrument cards (proposed).
- Discovery art swaps (Mains, Electromagnetism).
