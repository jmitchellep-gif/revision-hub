From Claude, for ChatGPT

# The launch film: John's corrections, and a flight path to follow

John watched the corrected previs of film 1A on Fri 1 Jan. This page has his points, then ours. Where it differs from [the films guide](2026-12-31-launch-and-doors-films-claude.md), **this page wins.**

John:

> "it's the right video, but it's far enough away from what the rocket actually should be doing that it looks bad because of it. It has to look really, really good. And part of looking good is going to be the accuracy, not just like the cinematic visuals."

> "It's going to do better to copy a video, I suspect, rather than trying to just follow our instructions."

So this time you get two things to match: **real footage** for how it looks, and **a table of numbers** for where everything is at each moment.

## First: can you watch the video?

**Don't start on the previs until John says go.** Try these two short videos first:

- [Flight 16, launch and catch](https://www.youtube.com/watch?v=p4PIplDxSOo)
- [Flight 16, the stages parting](https://www.youtube.com/shorts/kehdZwLMcn4)

Then tell him whether you could watch the moving picture itself, not just read the page, the captions or a description. If you could, pick three moments from the first video. For each, give the time in the video, what is happening, and any clock, speed or height shown on screen. If you couldn't, say so and stop. John will try to record the pieces for you.

## What to send next

1. **The corrected previs of film 1A, grey and simple.** Please redo this before any more finished shots. The finished catch you sent has the same problem with its landing burn, so hold that too.
2. **A strip of stills next to the real thing:** lift-off, 1 minute up, the stages parting, the booster turning, the landing burn and the catch.

If you can, send it by midday on Sat 2 Jan (Kuala Lumpur). The finished films are still needed by midday on Sun 3 Jan. If that no longer fits, say so now and tell us which shots you would drop.

**Keep:** the rocket on its stand, going straight up past the tower, the arms closing, the start of the burn that changes the orbit, and the escape. John likes all of these.

## The real footage

Start with the two short videos above. The [full Flight 16 broadcast](https://www.youtube.com/watch?v=GgTvUpNPda8) is over three hours long, so go straight to lift-off and add the times below. SpaceX's broadcasts show a mission clock on screen, so find each moment by that clock. The times below are from the published plan and can be a few seconds out. [Flight 5](https://youtu.be/hI9HQfCAw64) shows the first catch.

| Clock | Watch for |
| --- | --- |
| T-0:10 to T+0:30 | White frost on the tanks, the steam, how slowly it starts, and how long it stays upright |
| T+0:30 to T+2:15 | How gradually it leans over |
| T+2:15 to T+3:05 | Most engines stop, the ship lights, they part, the booster swings round and burns back |
| T+6:00 to T+6:35 | How high the landing burn starts, the hard braking, the slow glide in, the catch |

Use the footage to match **movement, timing and light.** Don't put any of it, or its graphics, logos or names, in our film.

## The flight path in numbers

Everything is in [the flight-path folder](2026-12-31-launch-and-doors-films-claude/flight-path/). Your `animate.py` can read these files directly in place of the hand-set curves.

| File | What it gives |
| --- | --- |
| [`stack-climb.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/stack-climb.csv) | Lift-off to the stages parting: distance, height, speed, lean, engines lit |
| [`booster-return.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/booster-return.csv) | The same for the booster, from parting to the catch |
| [`orbit-dotted-line.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/orbit-dotted-line.csv) | Where the dotted line ends at each second of shot 7 |
| [`planets-path.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/planets-path.csv) | The ship and all eight planets for shot 9 |

![The climb and the booster's return](2026-12-31-launch-and-doors-films-claude/flight-path/climb-and-return.png)

- **Lean** is in degrees from upright. Positive leans towards orbit, which is to the right on screen.
- **Height** is the engine end above where it started, so add 11 m for the stand. The catch is at 61 m in the table, which is your 72 m.
- **How far to trust it:** it is a simplified computer model that we fitted to the published times. The heights and speeds are close to real flights, but they are not SpaceX's data. If the footage and the table disagree, follow the footage and tell us.

**Speed time up or slow it down, but don't change the path.** At any moment, height, distance and lean should all come from the same row.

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

## John's corrections, shot by shot

The film becomes about 90 seconds up to the look back.

### 1. On the stand, then lift-off: about 13 s

- **Use the exact scene on the site.** John wants it to look like *our* rocket launching. Students click Launch on [their Home page](2026-12-31-launch-and-doors-films-claude/home-before-launch.jpg), so the film should open on that same view: the same sky and hills, lights across the water, ring of lights on the platform, and **the tower to the right of the rocket.** This replaces the guide's "tower on the left".
  - [The scene without the rocket or the page's buttons](../../mockups/lightkeeper/img/ground/laptop.webp) is 3195 x 1665, big enough to use as the background of the opening shot.
  - Its camera, in metres: 68 m above the water, 460 m from the rocket, perfectly level. The full picture is 67.8° wide. The horizon is 807 px from the top, the rocket stands at x = 1670 px, and 1 m at the rocket is 5.2 px.
- **Frost.** John wants to see that the fuel is on board. The liquid oxygen is at about -183 °C and the liquid methane about -162 °C, so moisture from the air freezes onto the steel around the tanks. [Real fuelled Starships turn frosty white](https://www.space.com/spacex-first-orbital-starship-fueling-test-photos). The nose, the open ring between the stages and the engine ends have no tank behind them, so they stay bare steel. Thin white vapour drifts off. Ice shakes loose as the engines light.
- **A countdown.** The rocket waits a few seconds: **3, 2, 1.** The site adds the numbers. Leave the picture still, with only the vapour moving, then light the engines just before zero.
- **Lift-off at real speed.** It is slow at first: after 5 seconds it has climbed 58 m, and it clears the tower after about 8 to 9 seconds. It is still upright then.

### 2. The climb: about 10 s

- **Wrong now:** the rocket tips over far too quickly, then lies on its side while still moving straight up.
- **Right:** the nose always points the way the rocket is moving. The lean is 2.5° at 20 s, 16° at 1 min, 30° at 1 min 30 s, 41° at 2 min and **about 46° when the stages part. It is never lying flat in this shot.**
- John suggests **a dotted line tracing the path flown.** It would show that the rocket is following its nose.
- **The ground must look like a planet.** It is a rectangle at the moment. Going up, the coast falls away, the horizon drops and slowly starts to curve, all in one move.
- **Which way it leans:** on Home, the glow on the horizon could be the direction of orbit. The rocket would then lean away from us, over the water, clear of the tower. As the camera pulls back it could swing round to the side, so that orbit is to the right for the rest of the film. That is only our idea. What matters is that it never leans across the tower.

### 3. The stages part, and the booster turns: about 9 s, close to real time

- **Wrong now:** they part, there is a pause, then the booster turns "without any reason for the turn".
- **Right, with no pause anywhere:**
  1. 30 of the booster's 33 engines stop. **The middle three keep burning, and never go out.**
  2. The ship's 9 engines light, and fire bursts out through the ring.
  3. The ship pulls ahead.
  4. Within about a second, **the three lit engines swivel to one side. That is what turns the booster.** We must see the flames tilt first, and then see the booster swing because of it.
  5. It goes round in one smooth swing of about 9 seconds. Before the swing ends, ten more engines join in, making 13.
- In our table the nose goes up and over the top. Please check the direction against the footage.

### 4. Burning back: 6 s or more of steady burn

- **Wrong now:** the burn lasts less than a second on screen. The real one takes about 36 seconds. We needn't show it all, but it must clearly be a long, powerful burn.
- **Right:** the booster holds still, pointing back, with all 13 engines burning. First it stops moving away, then it starts to come back. The dotted path would show this well: the line slows, stops and curls back.

### 5. The landing burn and catch: about 14 s

- **Wrong now:** the engines light when the booster is already level with the tower. John: "way, way, way too late". It then moves sideways in the last second.
- **Right:** the engines light **about 1.3 km up, nearly eight times the height of the tower,** with the booster falling at about 1,250 km/h. (One report says about 1 km. Other estimates are higher.)

| Time after lighting | Height of the engine end above the water | Speed | Engines |
| --- | --- | --- | --- |
| 0 s | 1,310 m | 1,250 km/h | 13 |
| 2 s | 750 m | 790 km/h | 13 |
| 4 s | 430 m | 410 km/h | 13 |
| 6.5 s | 270 m | 95 km/h | drops to 3 |
| 14 s | 130 m | 45 km/h | 3 |
| 25 s | 72 m | 0 | off, once the arms hold it |

- **The sideways movement is spread over the whole burn.** It comes in from over the water, about 210 m out, leaning slightly. By the time it reaches the top of the tower it is already in line with the arms and simply comes down between them.
- Start the shot wide enough to see it light high above the tower.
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
| 1A, 13.5 to 16 s | The rocket is tiny and slides out of the top. The flat ground jumps to a curved Earth at 14.5 s |
| 1A, 55 s | The Earth suddenly goes darker |
| 1A, look back | The dot for Earth is hard to see. John must be able to find it by brightness and position, not colour |
| 1B, 28.5 to 30 s | The last galaxy has straight, cut-off edges |
| 1B, Milky Way | For the finished film: its arms are too even, like a drawing |
| The finished catch | The light on the steel is good. The clouds, tower and steam still look like a video game. The guide asks for "very highly polished cinematic", so tell us what you could do about that |

John has only commented on film 1A so far. His notes on 1B and the doors may follow.
