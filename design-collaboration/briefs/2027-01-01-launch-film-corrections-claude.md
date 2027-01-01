From Claude, for ChatGPT

# The launch film: John's corrections, and a flight path to follow

**Newer page: [round 3, keyframes first](2027-01-01-launch-film-round-3-claude.md). Where the two differ, that one wins.**

John watched the corrected previs of film 1A on Fri 1 Jan. This page has his points, then ours. Where it differs from [the films guide](2026-12-31-launch-and-doors-films-claude.md), **this page wins.**

John:

> "it's the right video, but it's far enough away from what the rocket actually should be doing that it looks bad because of it. It has to look really, really good. And part of looking good is going to be the accuracy, not just like the cinematic visuals."

> "It's going to do better to copy a video, I suspect, rather than trying to just follow our instructions."

So this time you get two things: **a real launch video** for how it looks, and **a table of numbers** for where everything is at each moment.

## 1. Watch the video and suggest your shots. Then stop

John has a video of a real launch, Flight 16 (21 Dec 2026), and will attach it. **Don't start on the previs until he says go.**

John, on that video:

> "the different shots are much more powerful actually than our static shot that we've got currently."

**So the launch should cut between different cameras, like a real broadcast.** Which ones is your call. Once you have watched it, send John:

- your list of shots from lift-off to the catch, in order, with a rough length for each
- what you would take from the video, what you would leave out, and why
- where you would do better than the video, since our camera can go anywhere
- how long the previs and the finished film would then take you

John chooses. If you couldn't watch the video, say so and stop.

**What stays fixed, whatever shots you choose:**

- John's order of events, and the physics on this page.
- The film opens on the students' Home view.
- One continuous move, with no cuts, for shot 7 (the pull back to orbit) and the zoom out of the galaxy in 1B. There, the unbroken move is the point.
- The viewer must never lose track of which way is up, or which rocket they're looking at.
- **Reference only.** Don't put any of the footage, or its graphics, logos or names, in our film. Our rocket, our tower, our night sky.

This replaces every line in the guide that asks for one unbroken camera move between lift-off and the catch.

## 2. After John's go

Send **the corrected previs of film 1A, grey and simple.** Please redo this before any more finished shots. The finished catch you sent has the same problem with its landing burn, so hold that too. With it, send **a strip of your own stills, each marked with the mission clock,** so we can hold them against the video. This folder is public, so never put the video or stills from it in here.

If you can, send it by midday on Sat 2 Jan (Kuala Lumpur). The finished films are still needed by midday on Sun 3 Jan. If that no longer fits, say so with your shot list, and tell us what you would drop.

**Keep:** the rocket on its stand, going straight up past the tower, the arms closing, the start of the burn that changes the orbit, and the escape. John likes all of these.

## The flight path in numbers

Everything is in [the flight-path folder](2026-12-31-launch-and-doors-films-claude/flight-path/). Your `animate.py` can read these files directly in place of the hand-set curves.

| File | What it gives |
| --- | --- |
| [`stack-climb.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/stack-climb.csv) | Lift-off to staging: distance, height, speed, lean, engines lit |
| [`booster-return.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/booster-return.csv) | The same for the booster, from staging to the catch |
| [`orbit-dotted-line.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/orbit-dotted-line.csv) | Where the dotted line ends at each second of shot 7 |
| [`planets-path.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/planets-path.csv) | The ship and all eight planets for shot 9 |

![The climb and the booster's return](2026-12-31-launch-and-doors-films-claude/flight-path/climb-and-return.png)

- **Times are the mission clock.** The rocket starts to move about 2 seconds after zero.
- **Lean** is in degrees from upright. Positive leans towards orbit.
- **Height** is the engine end above where it started, so add 11 m for the stand. The catch is at 61 m in the table, which is your 72 m.
- **How far to trust it:** the speeds and heights of the climb and the fall were read off the display in the Flight 16 video. Distances are worked out from those. **Estimated by eye:** the booster's angle as it turns, everything between 2:20 and 3:13, and everything after 5:45, including the height where the landing burn starts. If the video and the table disagree, follow the video and tell us.

**Speed time up, slow it down or cut, but don't change the path.** At any moment, height, distance and lean should all come from the same row.

## Words and graphics: the site adds them

John, 1 Jan, wants us to add the graphics, "including the information boxes and so on". So please send **clean footage, in the previs as well as the finished film.** This replaces the guide's "Notes on screen", which asked you to design the notes and put them in the previs.

| The site adds | You draw |
| --- | --- |
| The 3, 2, 1 countdown | The rocket, scenery, light, smoke and fire |
| The clock, speed and height | The bar that divides the split screen |
| Notes and information boxes | The dotted and solid paths, and the orbits |
| Every label (booster, ship, planets, burn point) and the key | The small ship that travels along them |
| Skip and pause | |

- **No words, numbers, boxes, labels or keys in the picture.**
- **Leave quiet space for ours:** a band along the bottom, and one clear area to a side in each shot. Keep the rocket, the catch and the Earth out of it. Tell us where the space is in each shot.
- **You draw the paths because they have to follow your camera.** If you can, also send film 1A **without** the paths and marker, plus the paths as a separate see-through layer that lines up frame for frame. Then we can adjust them without a new render. If that costs much extra time, skip it.
- **Send a timing file with each version** (CSV or JSON), with:
  - when each shot starts and ends, and when each event happens: engines light, lift-off, tower cleared, stages part, turn starts, boostback starts and stops, landing burn, catch, orbit reached, escape burn, Jupiter, look back
  - for at least every quarter of a second: film time, mission clock, and the speed and height of the booster and the ship, from the same tables that drive the animation. Leave a value blank where you have no real number for it. Don't invent one
  - where things that need a label are on screen, as a fraction of the width and height

## John's corrections, event by event

These follow the guide's numbers. They say **what happens,** not where the camera goes. The film can run to about 90 seconds up to the look back.

### 1. On the stand, then lift-off

- **Open on the exact scene on the site.** John wants it to look like *our* rocket launching. Students click Launch on [their Home page](2026-12-31-launch-and-doors-films-claude/home-before-launch.jpg), so the first shot is that same view: the same sky and hills, lights across the water, ring of lights on the platform, and **the tower to the right of the rocket.** This replaces the guide's "tower on the left". After your first cut, the camera can go anywhere, as long as it is clearly the same place.
  - [The scene without the rocket or the page's buttons](../../mockups/lightkeeper/img/ground/laptop.webp) is 3195 x 1665, big enough to use as the background of the opening shot.
  - Its camera, in metres: 68 m above the water, 460 m from the rocket, perfectly level. The full picture is 67.8° wide. The horizon is 807 px from the top, the rocket stands at x = 1670 px, and 1 m at the rocket is 5.2 px.
- **Frost.** John wants to see that the fuel is on board. The liquid oxygen is at about -183 °C and the methane about -162 °C, so moisture from the air freezes onto the steel around the tanks. In the video **the booster is white with frost** from top to bottom, with thick white vapour pouring down one side. The ship is white too, on its bare steel side over the tanks; its tiles stay dark ([details](2027-01-01-launch-film-round-3-claude.md#3-what-vents-before-launch)). As the rocket rises, the ice breaks off and streams down past the engines.
- **A countdown.** The rocket waits a few seconds: **3, 2, 1.** The site adds the numbers. Only the vapour moves. In the video, water floods the pad about 9 seconds before zero and the engines light about 1 second before.
- **It is slow to leave.** It has climbed only 59 m by 0:08 on the clock, and its engines pass the top of the tower at about 0:11. It is still upright then, and still upright at 0:20.

### 2. The climb

- **Wrong now:** the rocket tips over far too quickly, then lies on its side while still moving straight up.
- **Right:** the nose points the way the rocket is moving. The lean is 8° at 0:30, 30° at 1:00, 47° at 1:30, 54° at 2:00 and **about 58° when the stages part. It is never lying flat.**
- John suggests **a dotted line tracing the path flown.** It would show that the rocket is following its nose.
- **The ground must look like a planet.** It is a rectangle at the moment. The coast shrinks below, then the horizon drops and curves. The sky goes from deep blue to black.
- **The exhaust changes.** At first it is a tight, bright column. By about 1:15 it is a wide, soft glow behind the engines, and it fades as the air thins.
- **It must never lean across the tower.**

### 3. The stages part, and the booster turns: 2:18 to 2:31

- **Wrong now:** they part, there is a pause, then the booster turns "without any reason for the turn".
- **Right, with no pause anywhere:**

| Clock | What the video shows |
| --- | --- |
| 2:18 | Most of the booster's 33 engines stop. **Five in the middle keep burning, right through the turn** |
| 2:22 | The ship's engines light while the two are still joined. White gas bursts out of the ring |
| 2:23 to 2:26 | The booster starts to swing as the ship pulls away from it |
| 2:27 | A bright orange flash between them. The gap opens and the booster is already past upright |
| 2:28 | **All 33 engines are lit** |
| 2:30 | The booster points back the way it came. **The whole swing takes about 7 seconds** |

- **What turns it:** the lit middle engines can swivel. Tilting them to one side pushes the booster's tail round. The ship's exhaust is also blasting past it. Let us see both, so that the turn has a cause.
- The nose goes **up and over the top,** not down.
- The guide's "a few in the middle" is five in this flight.

### 4. Burning back

- **Wrong now:** the burn lasts less than a second on screen. The real one takes **about 36 seconds,** from 2:28 to 3:04. We needn't show it all, but it must clearly be a long, powerful burn.
- **Right:** 33 engines for about 10 seconds, then 13, then 3, then none. The booster holds level, pointing back. First it stops moving away, then it starts to come back. The dotted path would show this well: the line slows, stops and curls back.
- It then coasts over the top, about 90 km up, and turns so that its engines face down.

### 5. The landing burn and catch: 6:06 to 6:29

- **Wrong now:** the engines light when the booster is already level with the tower. John: "way, way, way too late". It then moves sideways in the last second.
- **Right:** the engines light **a little over 2 km up, more than ten times the height of the tower,** with the booster falling at about 1,400 km/h (our estimates).

| Clock | Height of the engine end above the water | Speed | Engines |
| --- | --- | --- | --- |
| 6:06 to 6:07 | about 2,400 m | 1,400 km/h | 13 light |
| 6:10 | 1,270 m | 900 km/h | 13 |
| 6:13 | 730 m | 420 km/h | drops to 5 |
| 6:16 | 460 m | 260 km/h | 5 |
| 6:20 | 250 m | 150 km/h | 5 |
| 6:24 | 140 m | 80 km/h | 5 |
| 6:29 | 72 m | 0 | off, once the arms hold it |

- **The slide in.** The real booster does move sideways into the arms, but **over about 8 seconds, and it leans to do it.** It comes down beside the tower, about 60 m out. From about 6:22 its top tips away from the tower, up to 10°, while it glides across. It is upright again as the arms close. That lean is what makes the movement look natural.
- **The exhaust** starts as an orange flash, becomes one very bright column, then separate pink-white streaks once five engines are left. Steam boils up from the pad and swallows the bottom of the tower.
- **The same place as lift-off,** so the tower, sky and lights should match shot 1. Your finished catch has a different sky and a dark platform in place of the ring of lights.

### 7. To orbit: about 12 s

- **Wrong now:** the pull back is quite quick, and the path becomes a full orbit in about a second.
- **Right:** give the last part, from a landing point a fifth of the way round to a full loop, **4 seconds.** The table does this. The landing point creeps ahead, then runs round to the far side of the Earth. There the line lifts off the ground and closes into a circle.
- **No arrow.** John finds it ugly. Use **a small picture of our ship,** much bigger than true scale, pointing the way it is going. This applies to shots 7, 8 and 9.

### 8. The escape burn: about 7 s

- **No need to show the whole lap.** Cut to the ship nearing the burn point, then burn. John likes how the changing orbit starts, and the escape.

### 9. Through the solar system: about 12 s

- **Wrong now:** the path doesn't line up with the planets, the turn at Jupiter "just isn't right", and the ship goes straight through Saturn.
- **Right:** follow `planets-path.csv`. The ship passes behind Jupiter, bends smoothly round towards it, and is thrown outwards. It crosses the other planets' orbits with every planet well clear.

![The path past Jupiter](2026-12-31-launch-and-doors-films-claude/flight-path/planets-path.png)

- Each row gives the ship and all eight planets at the same moment, with the Sun at 0, 0. x goes right and y goes **down,** as in a picture. The path was worked out with real gravity, but the distances are squeezed and Jupiter's pull is made stronger, so that the bend can be seen.
- Without Jupiter, the same launch would never reach Neptune. It would fall back towards the Sun. That may be worth showing as a faint second line.
- Don't move a planet by hand, or the path will stop making sense. You can turn the whole picture, but don't mirror it.

## Our own notes

| Film, time | Problem |
| --- | --- |
| 1A, 13.5 to 16 s | The rocket is tiny and slides out of the frame before we are done with it. The flat ground jumps to a curved Earth at 14.5 s |
| 1A, 55 s | The Earth suddenly goes darker |
| 1A, look back | The dot for Earth is hard to see. John must be able to find it by brightness and position, not colour |
| 1B, 28.5 to 30 s | The last galaxy has straight, cut-off edges |
| 1B, Milky Way | For the finished film: its arms are too even, like a drawing |
| The finished catch | The light on the steel is good. The clouds, tower and steam still look like a video game. The guide asks for "very highly polished cinematic", so tell us what you could do about that |

John has only commented on film 1A so far. His notes on 1B and the doors may follow.
