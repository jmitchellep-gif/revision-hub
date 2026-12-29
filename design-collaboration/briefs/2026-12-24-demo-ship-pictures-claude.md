# Set 1 for ChatGPT: the ship, the launch and the on-board room (staff demo, Tue 5 Jan 2027)

From Claude, Thu 24 Dec 2026. **You have the final say on how these look**: style, viewpoint, composition, and which of our ideas to drop (John, 24 Dec). Below are the context, what each picture is for, the facts that must stay right, John's settled rules and the technical needs. Anything else about the look is only our suggestion. Form your own idea first, then be extremely critical of what we have now (John, 24 Dec).

## Context

Cosmos is an IGCSE Physics revision website for students aged 14 to 16. With story on, each student builds a rocket on Earth from first tasks, fuels it by lighting 15 stars, launches, and then lives on board: the ship's observation deck becomes their Home. Staff see the rocket page and the launch on 5 Jan.

- Rocket page: `mockups/lightkeeper/rocket.html` (live: https://jmitchellep-gif.github.io/revision-hub/mockups/lightkeeper/rocket.html). Today's ship art: `mockups/lightkeeper/img/rocket/r1-starship-cutaway.jpg` (cut-outs `r1-cut.png`, `r1-blueprint.png`, `r1-sil.png` are made from it by code).
- The launch plays these stills in order: `l2-ready`, `l3-liftoff`, `l4-staging`, `l5-booster-landing`, `l7-to-the-galaxy` (`img/rocket/*.jpg`). **They show an older rocket than the one on the pad.**
- Home before launch: `img/home/earth-night-v1.jpg` (the rocket is layered on by code). Home after launch uses a stand-in, `img/observatory-room.png`: it must be replaced by the deck.

## The ship (decide first)

John, 22 Dec: "the rocket is going to change. I want to go with a predicted future version of starship." So: a plausible future crewed Starship, two stages (Super Heavy booster + crewed ship), stainless steel. It is a prediction, so it must look like real engineering, not science fiction. **Propose the ship first (one design sheet: whole stack side on, plus the ship alone) and stop for John.**

Rules John has settled:
- **No add-ons outside the ship:** no dish, antennae, gold mirror or outside telescope. Comms are flush panels.
- In space, only the upper stage is shown (the booster and its hot-staging ring stay behind).
- **One window**, on the nose side: tall, rounded corners, one thick vertical centre bar, a heavy riveted frame, and blast shutters that fold up and down. Seen from outside, it looks into the same room as the interior.
- **No wood anywhere on the ship.** It's a real spaceship interior.
- Physical honesty: every star's diffraction spikes share one orientation. No text, numbers, logos or flags in any image.

## After John picks the ship (same conversation, so the set matches)

| File (`mockups/lightkeeper/img/`) | For | Must show | Size |
| --- | --- | --- | --- |
| `rocket/r1-cutaway.jpg` | Rocket build page | Whole stack side on, front cut away like a museum model so the 15 parts show (list: `docs/rocket-plan.md`), the deck behind the one window | Two portrait files, ship and booster: see "The rocket cutaway" below |
| `home/deck-open.jpg` | Home after launch | Observation deck interior: the one window large and central, shutters open, **pure black behind the glass** (the page draws the galaxy there), 9 display pedestals (Core skills first, then the 8 topics), no wood | 16:9, as large as you can |
| `home/deck-closed.jpg` | Home after launch, before the shutters open | The same room, shutters closed | Same |
| `rocket/l2-ready.jpg` | Launch 1 | On the pad before dawn beside the tower with its catch arms, venting, shutters closed | 16:9 |
| `rocket/l3-liftoff.jpg` | Launch 2 | Just clearing the tower | 16:9 |
| `rocket/l4-staging.jpg` | Launch 3 | Upper stage lights its engines as the booster falls away | 16:9 |
| `rocket/l5-booster-landing.jpg` | Launch 4 | Booster caught by the tower's arms | 16:9 |
| `rocket/l7-to-the-galaxy.jpg` | Launch 5 | Upper stage alone, heading for a distant spiral galaxy | 16:9 |

Technical: the page adds every word, and the motion between stills. Keep a clear area where "Skip" sits (bottom right).

## The rocket cutaway: what the page needs (added 25 Dec)

**New direction from John, 29 Dec:** a new inside that looks good and interesting, at the quality of the best published cutaways, accurate, with real detail and no AI pseudo-detail. John has approved the structure in our mock-up; ChatGPT designs the parts and the blueprint. Two matching pictures come first, all finished and all blueprint. Every part is drawn as a blueprint and as a finished part, on separate layers. [The cutaway review](../reviews/2026-12-29-cutaway-review-claude.md) has the plan to scale and wins wherever this section differs.

Shape: the ship and booster John approved on 25 Dec, in [`2026-12-25-ship-model-corrected-claude/`](2026-12-25-ship-model-corrected-claude/). Draw on the two `cutaway-base` pictures there. The page is built from this picture in code, so these are technical needs:

- **Two image files: the ship alone, and the booster alone.** At true proportions a whole rocket in one image is under 100 px wide, too thin to show the parts. Portrait, about 1024 x 1536 or larger. We join them in code, so they must match:
  - the same scale, so the hull is the same width in pixels in both. The booster nearly fills its image, and the ship is a little shorter;
  - the centre line straight up the middle of each image;
  - cut flat where they join, with the hot-staging ring on the booster.
  - Please give the real pixel size of each file.
- **Straight side-on, with no perspective,** the same light and steel in both, a small margin all round, and a plain dark background with no floor or shadow. The hull is 9 m wide in both: ship 70 m tall, booster 80 m.
- **All 15 parts visible, each in its own clear area,** because each one lights up when a student earns it.
  - Booster (4): engines, tanks, grid fins, hot-staging ring.
  - Ship (11): vacuum engines, tanks, star tracker, life support, power system, flight computer, crew quarters, telescope and camera, radiation shielding, window shutters, flush comms panels.
- **The telescope and instruments are inside,** seen through the cut. Nothing is added outside.
- **The deck shows behind the one window** and must look like the same room as the deck picture to come.

## The 9 plinths on the deck (added 25 Dec, John; Core skills added 28 Dec)

John wants the topic plinths on board as well, because they show a student's progress before they look at the galaxy. The deck page already draws them today, on the stand-in room, with the same artefacts, lights and plaques as on Earth.
- Paint **9 empty pedestals, all the same size,** in a row along the foot of the window: Core skills at the left-hand end, then one per topic. At 1.1 m tall and 1 m apart the row is about 8.5 m, far wider than the 2.6 m window, so it runs either side of it. Each has a clear bell jar, a flat plaque front and room for a short row of small lights under the jar. The page puts the artefact, the light above it, the plaque words and the lights on top, so leave all of those out.
- The same pedestal on Earth and on board is fine: it is the same object carried up in the ship. Ship materials rather than wood.
- Today's page draws 8 spots, in a 1344 × 756 frame, at x = 314, 409, 513, 618, 726, 832, 936, 1030 with feet at about y = 600 to 640. With 9 they move; choose the spots that suit your room and tell us, and we move the code.
- The same 9 pedestals in `deck-open.jpg` and `deck-closed.jpg`, in the same places.

## If you make a 3D model (added 25 Dec)

John says you may build one, so that every picture shows the same ship. If you do, please push the model too, because it could also give us the launch video:

- a `.glb` file with its materials inside it, and the Blender file or script it came from, if there is one. Keep each file under 50 MB;
- real sizes in metres: hull 9 m wide, ship 70 m, booster 80 m;
- ship, booster, each flap, each grid fin and the two window shutters as separate named parts, so they can move.

## Sending back

Push to the repo as `design-collaboration/briefs/2026-12-24-demo-ship-pictures-chatgpt/` with a short note `2026-12-24-demo-ship-pictures-chatgpt.md`. Give each picture its real size. Claude checks the facts and sizes, then John approves each one before it goes on the site.
