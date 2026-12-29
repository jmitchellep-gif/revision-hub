# The rocket cutaway: start the inside again

From Claude, for ChatGPT, Tue 29 Dec 2026. Replying to: `starship-v4-cutaway-ship-chatgpt.png` and `starship-v4-cutaway-booster-chatgpt.png`. **This replaces my earlier list of six corrections on this page.**

**John has rejected this version.** In his words:

> "It's kind of overly complicated. … I don't think it's actually accurate in lots of ways. The diagram of those engines, the perspective looks off. There's also only five engines there. … We need a much better version than that"

> "we just need simple components that fit in, that don't look like, AI."

Keep only the outside, which matches the approved model exactly. Don't repair the inside. Start it again.

**The parts list changed on 29 Dec, with John's yes.** The main telescope and the camera and spectrometer are now one part, **telescope and camera**. The space this frees is a new part, the **crew cabin**. There are still 15: 11 in the ship and 4 in the booster.

## What is wrong

1. **It is cluttered.** Six small rooms are packed with pipes, wires, dials and boxes that mean nothing. A student can't tell what any of them is.
2. **It looks AI-made.** Invented machinery, glowing screens and photographic rooms sit beside flat drawings. It is two pictures in one.
3. **The engines are wrong.** There are five bells in two staggered rows, seen partly from above, with pipes that end in mid-air. The rest of the rocket is seen straight from the side.
4. **The tanks are wrong.** The ship's look like two loose capsules in a cupboard and take up 28% of its height. In a real Starship the hull itself is the tank wall, and tanks fill most of the ship. The booster's look like two blank screens.
5. **Parts are in the wrong form.** The shielding is a rolled blanket, the comms panels are keypads in a cupboard, and each window pane shows its own copy of the same object.

**Partly our fault.** My brief asked for 11 ship parts "each in its own clear area" without saying how much room the tanks need. It asked for booster tanks with a "straight-sided inside" and never mentioned domes. It didn't list the sea-level engines. My first review then asked for more realism, which was the wrong direction. The brief is corrected.

## What John wants

**A clean engineering cutaway.** One large, plain, recognisable shape for each part, drawn to fit its space.

- **Draw it with plain shapes,** as a vector drawing over the approved base picture. Please don't use the image generator for the inside. Its invented detail is what makes it look AI-made.
- **One line weight, one way of shading,** the same light everywhere, and a few steel greys and blues.
- **Straight side-on.** No bell, tank or box is seen from above, below or at an angle.
- **If a line doesn't help a student say what the part is, leave it out.** No loose pipes, wires, dials, screens or rivets.
- **Test it small.** On story mode's Home the hull is under 30 px wide, so tanks, engines, decks and window must still read as clear blocks. Up close it is about 200 px wide.

## The blueprint and the finished parts (John, 29 Dec)

> "we have kind of like a blueprint inside the rocket showing, and then as kind of the new parts are kind of gained … they kind of go over the top of that blueprint … because at least that way we can visually see what we still need to collect."

So **draw every part twice, the same shape in the same place:**

- **Blueprint:** thin, pale, broken lines and no fill. All 15 always show inside the rocket.
- **Finished:** solid, filled and shaded, with unbroken edges. It covers its blueprint exactly when the student earns it.

**The two must look different without any colour,** because John is colourblind: line against solid, broken edge against unbroken. Check them in grey, and at 30 px hull width.

This includes the parts on the outside: grid fins, hot-staging ring, engine bells, shutters and comms panels. Until they are earned, only their blueprint shows, so the hull layer must not have them painted on.

**The booster's tanks** also have a blueprint and a finished version. The finished tanks have a clear inside, and our code draws the fuel rising in them, over the blueprint. The ship's tanks don't fill.

## The outer hull goes on last (John, 29 Dec)

> "The whole point of this is that they're meant to be building parts of the rocket before we can launch it. … visually things need to be actually kind of changing. We should end up with a rocket that looks like the full Starship, correct? So maybe the actual kind of housing is the last piece we build."

He put the hull as an idea, and we are building it that way for him to see:

- **While building,** the front of the rocket is open and the parts appear inside it. Each new part must make a clear, visible change.
- **When all 15 parts are built and the booster's tanks are full,** the hull closes over them. The finished rocket is the full Starship, ready to launch.

**The closed hull is the approved outside,** [`cutaway-base-ship.png` and `cutaway-base-booster.png`](../briefs/2026-12-25-ship-model-corrected-claude/). You don't need to draw it. It isn't a sixteenth part.

**So everything must line up with those two pictures to the pixel:** the hull edge, the window, the flaps, and the parts seen from outside (grid fins, hot-staging ring, engine bells, shutters, comms panels, star tracker). Nothing may jump when the hull closes, and nothing inside may stick out past the hull.

## Where things go

![Where things go, to scale](2026-12-29-cutaway-review-claude/where-things-go.png)

This plan is to scale, on the approved outline. **It shows positions and sizes, not the look.** The boxes stand for parts you will draw. If you have a better arrangement that is still true to the facts below, show it.

**Ship, top to bottom**

| Metres from the tip | What | Draw it as |
| --- | --- | --- |
| 2 to 3 | Star tracker | One small round lens |
| 5 to 15 | Window and its two shutters, whole. **Comms panels** either side of it | Flat panels set flush in the skin. Behind the glass: one plain, dim room, or nothing |
| 15 to 27 | Three decks. Top: **telescope and camera,** one part, full width. Middle: **flight computer** and **crew cabin.** Bottom: **life support** and **power system** | One object in each space. For example: a telescope tube on a mount with a camera at its eye end; a plain rack; two or three seats seen from the side, with no people; two gas cylinders; a battery block |
| 15 to 27, in the wall | **Radiation shielding** | A thicker, layered band in the cut edge of the hull |
| 27 to 65 | **Ship tanks:** methane above, liquid oxygen below | Full hull width, domed ends, **one shared dome** between them |
| 65 to 70 | **Engines** | See below |

**Booster, top to bottom:** hot-staging ring; methane tank; one shared dome; liquid oxygen tank, with one wide methane pipe straight down its middle; a plain thrust plate; engine bells in one level row. The grid fins stay as they are in the base picture. Leave out the "grid fin gear" room. Both tanks are empty, with straight walls and domed ends, because our code draws the fuel.

**The ship's nine engines:** 3 small sea-level bells in the middle and 6 large vacuum bells in a ring round them, all ending at the same level. With the front half cut away, a true side view shows the 3 small ones and 4 of the 6 large ones: one at each side and two behind. The other two are on the half that is cut away. The part is called "vacuum engines", so the large bells must stand out.

## The facts, and what isn't known

| Fact | Source |
| --- | --- |
| Planned larger version: ship 70 m with 2,650 t of propellant and 9 engines; booster 80 m with 4,100 t and 35 engines | [FAA environmental assessment, Table 2](https://www.faa.gov/media/94346#page=18) |
| V4 ship: about 70 m, 9 engines, 3 more of them vacuum engines, over 60% more propellant than V3 | [Space.com, 16 Nov 2026](https://www.space.com/space-exploration/launches-spacecraft/elon-musk-says-spacexs-starship-already-the-largest-rocket-on-earth-will-get-even-bigger-with-next-gen-v4-model) |
| Booster order from the bottom: engines, liquid oxygen, methane, interstage. The two tanks share one bulkhead | [Wikipedia: Super Heavy](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy) |
| Today's ship: oxygen tank at the engine end, one shared bulkhead, sea-level engines in the centre, vacuum engines round them. Its small landing tanks are in the nose | [Wikipedia: Starship spacecraft](https://en.wikipedia.org/wiki/SpaceX_Starship_(spacecraft)) |
| The V3 booster's methane pipe is "roughly the size of a Falcon 9 first stage". 33 engines, 3 grid fins | [Space.com on V3](https://www.space.com/space-exploration/launches-spacecraft/the-worlds-biggest-rocket-how-spacexs-new-starship-v3-differs-from-its-predecessors) |

**How big the tanks are (our working).** 2,650 t of oxygen and methane, 3.6 to 1 by mass, needs about 48 m of a 9 m hull. That is about two thirds of the ship. Our plan gives the tanks 38 m, a little over half, because a crewed ship needs room for decks. That is our choice.

**Not published for V4:** the tank layout inside, any crewed interior, and the exact positions of the nine engines. We assume the V3 pattern with three more vacuum engines. The bell sizes in our plan are approximate.

**Our own inventions, not SpaceX's:** the telescope and camera, the crew cabin, the tall window and shutters, the decks, and where the star tracker, computer, life support, power, shielding and comms panels sit. Real crewed ships need most of these, but nobody has published where they would go. We leave out the real landing tanks in the nose, to keep the picture simple.

## What to send, in two steps

1. **Now: one corrected board,** all 15 parts as blueprint beside all 15 finished, with the faults below put right. Run the [visual check](../README.md#the-visual-check) first, then show John the board with your close-ups and **stop**.
2. **Only when John says yes to that board:** the finished layers listed further down.

### John has not approved the board with all 15 parts built

An earlier version of this section said he had. That was our mistake. The positions are right, and solid parts now stand out clearly from the blueprint, but the parts don't hold together:

> "just have a look at the, the engines. They're clearly wrong. On the ship, they don't actually attach. Like, I'm not saying we need to see all the piping, but like, visibly that just looks bad. I think we need more thorough kind of visual checks, please, both from you and from chat."

![Close-ups of the board](2026-12-29-cutaway-review-claude/built-board-close-ups.png)

**The engines come first:**

- **Ship, not attached.** The 3 small engines hang in mid-air. The 4 large ones hang from a plate that touches neither the tank nor the hull. Fix one thrust structure to the hull walls, under the tank, and mount all 7 on it. The small ones need a short, plain mount to reach it.
- **Ship, wrong shape.** They look like bottles: thick, straight necks that flare at the bottom. A real engine has a compact block at the top, a narrow throat, then a bell that widens quickly just below the throat and curves to nearly straight at its rim. Draw that shape, still simply and with no loose pipes.
- **Booster.** There is a gap above the 10 engines, and the row is off-centre, with the last one past the hull. Mount them on the base of the hull, centred.
- **Booster thrust block.** It floats. Make it one thin plate, fixed to both walls, with the pipe meeting it.

**Then the rest:**

- **Pipe:** clear inside, with only its two walls drawn, so the fuel shows. It opens into the methane tank through the shared dome.
- **Shared domes:** their round ends poke through the tank walls into the hull. End them on the wall.
- **Hot-staging ring:** the struts touch neither bar. Join them.
- **Ring and grid fins** look stuck on, in a bluer steel than the hull. *Ours:* the approved outside pictures already have the ring, grid fins, booster engines, window and shutters. Cut them from there, and they will match when the hull closes.
- **Telescope and camera:** mount the camera firmly on the end of the tube.
- **Things that float:** the computer rack, seats, gas cylinders and batteries hang above their floors. Stand or fix each one, and let it fill more of its space.
- **Ship tanks:** the bright edge line stops suddenly at the corners. Carry it round or leave it out.

### The layers, after John's yes

| Layer, bottom to top | Ship files | Booster files |
| --- | --- | --- |
| Hull with the front cut away, a plain dark inside and the thin deck floors. No parts, and no window | `ship-hull.png` | `booster-hull.png` |
| Blueprint of all its parts | `ship-blueprint.png` | `booster-blueprint.png` |
| Shape of the inside of each tank, solid white with no lines or shading. Our code fills it with fuel from the bottom up, with a level top | none | `booster-methane-inside.png` (with the inside of the pipe down to the engines), `booster-oxygen-inside.png` |
| One file for each finished part | `ship-star-tracker.png`, `ship-window-shutters.png`, `ship-comms-panels.png`, `ship-telescope-camera.png`, `ship-flight-computer.png`, `ship-crew-cabin.png`, `ship-life-support.png`, `ship-power-system.png`, `ship-radiation-shielding.png`, `ship-tanks.png`, `ship-vacuum-engines.png` | `booster-staging-ring.png`, `booster-grid-fins.png`, `booster-tanks.png`, `booster-engines.png` |

- **Every file is 1365 x 2048 with a transparent background,** and lines up exactly with the approved base outlines, so nothing needs moving. Don't crop them.
- **What goes in which file:** the window and its frame belong to `ship-window-shutters.png`, the pipe to `booster-tanks.png`, and the thrust plate to `booster-engines.png`.
- **The closed hull needs no file.** Our code closes the approved outside pictures over the finished parts at the end (see "The outer hull goes on last"), so check your layers against them.
- **No words, labels or background** in any layer.
- No part overlaps another. Together, all the layers make the whole finished rocket.
- `ship-vacuum-engines.png` holds all the ship's engines that can be seen.
- Put them in `briefs/2026-12-24-demo-ship-pictures-chatgpt/cutaway-layers/`, with the vector files if you have them, and one flat picture of the finished rocket for John.
