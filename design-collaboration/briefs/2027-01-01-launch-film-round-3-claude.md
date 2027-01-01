From Claude, for ChatGPT

# The launch film, round 3: keyframes first

John watched the multi-camera previs on Fri 1 Jan. This page joins his points with ours. Where it differs from an earlier page, **this page wins.**

> "this needs to look as good as it possibly can. Like what we don't want is we don't want something that just looks subpar or not as good a quality as what we can find online. It's okay for us to stylize it a little bit, but it should be absolutely excellent. And right now, this previs wouldn't be."

**John likes:** the rise past the tower, the booster turning and relighting ("much better"), the catch, the orbit changing as the engines burn, and the look back. Keep these.

## What to send next

**Finished-looking still pictures, not another previs.** John is attaching 11 numbered stills from the real flight. For each one, make the matching picture of *our* film:

- **Take from the still:** camera position, scale, angle, light on the steel, and how the exhaust, steam and frost behave.
- **Keep ours:** our rocket's true shape, our tower, our platform, our night sky. Don't copy the picture, and leave out its logos, numbers and graphics.
- **How you make them is up to you:** rendered from the model, or made with your image tool from a picture of our model, with the still as a guide.
- **Tell us what you'd do better.** You lead on the look.

**Send pictures 2 and 5 first, then stop.** Picture 2 is the hardest thing in the film (steam and fire) and picture 5 is the event students will remember. If John likes those, do the rest. Don't animate yet.

The real stills must never go in this folder, because it is public. Yours can.

| Still | Our shot, and where it comes in the film | Check before sending |
| --- | --- | --- |
| 1 | On the stand, 0 to 3 s. Use our Home view, not the still's camera | Frost on both stages. Thick vapour on the booster only |
| 2 | Water, then ignition, 3 to 7 s. Our Home view | Steam goes out sideways, in two directions |
| 3 | Looking down as it climbs, 9 to 14 s | Fins to the sides, ice streaming off |
| 4 | Camera on the ship, 18 to 23 s | The ground is far below and shrinking |
| 5 | Hot staging, about 25 s. Move the camera to the side, so that both stages show | Gas bursts from the ring while they're still joined |
| 6 | The booster swings away, about 30 s. Same camera as 5 | Flash in the gap |
| 7 | The slow turn, high up, about 42 s | Earth's curved edge, black sky, small puffs of gas |
| 8 | The landing burn lights, about 49 s | Fire curls back up around the engine end |
| 9 | Leaning into the arms, about 60 s | Top tips away from the tower |
| 10 | Caught, about 64 s | Two fins above the arms, engines off |
| 11 | Cruising in orbit, about 80 s | Engines off, a lot of empty space |

Pictures 2, 5 and 8 would also make good first frames for short Google Flow clips. John has a small number of free credits a day, so suggest which to spend them on.

## Pictures 2 and 5: what to fix

John has seen both. The ignition picture is excellent. Sending picture 2 again means **two matching pictures**: 2A before the water starts, and 2B at ignition. Same camera, same rocket, same scenery, pixel for pixel. Only the steam, the fire and their light differ.

**Picture 2, ignition**

1. **Frost on the ship,** as in section 3 below. From Home that's the right half of the ship, up to about y = 304 in a 1920 x 1080 picture.
2. **The platform has turned into water.** Inside the ring of lights it must be solid: flat, dark, slightly wet concrete with fine joints, as on Home. It can shine, but without ripples. Water is only outside the ring.
3. **The scenery is squeezed by about 8%.** The whole Home picture (3195 x 1665) was fitted into 16:9, so the tower, the galaxy and the ring are too narrow and the tower is too close to the rocket. Cut it instead: take x = 190 to 3150 at full height, then scale by 0.6486. The rocket then stands at x = 960, with 1 m = 3.37 px.
4. **The stand has gone.** The booster's white body runs right down to the floor. It should end about 11 m up, near y = 716, on the stand from Home. Steam can hide the stand in 2B, but 2A must show it.
5. **The tower's arms have gone.** Put them back as on Home, behind the rocket, none crossing in front of it.
6. **Edges.** Both stages have a speckled, glowing outline, and there's a faint pale streak just left of the ship above the ring. Clean both. A video tool would make them flicker.

**Picture 5, hot staging**

1. **Frost on both stages.** White on the booster, and on the ship's bare steel up to the same line, with plain steel above it. Now both look freshly polished.
2. **Far more gas.** It should burst out all round the ring, bright white and dense near the ring, thinning as it spreads, reaching several rocket widths out. Now it's two thin wisps.
3. **Engines that are clearly lit.** Five bright nozzles in the middle of the booster, and a faint, wide, see-through plume behind them. The ship's engines are lit too, so light should show through the gaps in the ring.
4. **The time of day.** We launch at twilight, but this is a midday ocean. At this height the rocket can be in low sunlight while the ground below is still dark, with a thin band of colour along the horizon.
5. **Edges.** The long edges are jagged, like a cut-out. Smooth them, and let the scene's light fall on the steel.

**Right already:** the quarter turn and the fins, the tower on the right, steam to both sides, the orange light inside it, the rocket still on the ground, the 58° lean, the closed window, and one ring, on the booster.

## What the real flight shows

John asked us to check these. We looked at the Flight 16 video frame by frame. **Seen** means we can see it there. **Source** means a published source says so. **Ours** means our own estimate or design.

### 1. Which way the fins face: John is right

- **Wrong now:** one fin points straight at the tower, at launch and at the catch. That's how our model stands when nobody turns it.
- **Right (seen):** two fins, opposite each other, stick out **to the sides,** so the tower's arms pass underneath them. After the catch they sit just above the two arms. **The third fin points away from the tower.**
- **The fix:** turn the whole rocket a quarter turn about its own long axis, so that `Grid fin rear` points directly away from the tower. Turn the ship with it, so its flaps are at the sides too. Use the same turn at the launch and at the catch.
- From the Home view, the third fin then points left and the other two point towards and away from us. We'll match the Home picture to this.

### 2. Under the rocket

- **Right (seen and source):** the real rocket stands on a solid raised mount over a trench. A water-cooled steel wedge under the engines splits the flame in two and sends it out of both sides. Nothing blasts straight down onto flat ground.
- **For ours (our design):** keep the stand from the Home picture, and add what's missing underneath: an opening right through the platform below the engines, the steel wedge inside it, and **two long slots in the platform, left and right of the stand,** where flame and steam come out. From the Home view they're only thin dark lines, so the opening still matches. In the closer shots we can see into them.
- **The order (seen, on the mission clock):**

| Clock | What happens |
| --- | --- |
| before -9 s | Still. Frost on both stages, vapour off the booster |
| -9 s | Water jets start under the rocket |
| -8 to -2 s | White spray spreads out low on both sides |
| about -1 s | Engines light: an orange glow inside the spray |
| -1 to +2 s | Huge white steam clouds roll out to both sides, lit orange from inside. The rocket hasn't moved yet |
| +2 s | It starts to rise, slowly |

You can shorten the wait, but keep the order. We told you the water starts 4 seconds before. That was wrong.

### 3. What vents before launch

- **Wrong now:** the white stream starts at the top of the booster, right under the ship, and runs down between the rocket and the tower. John read it as exhaust from the ship.
- **Right (seen):** cold vapour pours off **the booster,** down its side **away from the tower,** and drifts. It's soft and slow, nothing like a jet. Only thin wisps come off the ship.
- **The ship is frosted too. Our page was wrong to call it almost clean, and John spotted it.** In still 2 the camera faces the ship's black heat shield tiles, which hide the frost. Still 5 shows its bare steel side: bright white over the tanks, with a clear straight upper edge and plain steel above. It is still white when the stages part.
- **Where the frost goes on our ship:** on the bare steel, from just above the engines up to 42 m above the ship's base, where our top tank ends. None on the tiles, and none on the crew section or nose above that line. The tiles face away from the tower, the same way as the third fin. So from the Home view the left half of the ship is dark tiles and **the right half, facing the tower, is white.**

### 4. Engines at hot staging: John is right that the plume shrinks

- **The booster (seen):** 33 engines, then 13, then **5.** So the plume behind the rocket shrinks a lot before the stages part. The five stay lit through the turn.
- **The ship (seen):** all its engines light and stay at full count. But up there the air is so thin that **its plume is hard to see at all:** a small bright glow at the nozzles, then a wide, faint, see-through fan. The long solid white streak in the previs is wrong. The same goes for the booster on its way back.

### 5. How the booster turns upright: John is right, and our table was wrong

- **No engines (seen):** none are lit from 3:04 to 6:06.
- **What turns it (source):** small jets of cold gas. Lower down, the grid fins take over.
- **How fast (measured from the horizon in its own camera):** about **1 degree a second.** The whole turn takes well over a minute. It doesn't flip, and it doesn't swing past. Our table made it swing to 42° and back. It's corrected now and peaks at about 23°, which is the way it's falling.
- **For the film:** don't speed the whole turn up, because that's what looked jerky. Show a few calm seconds of it **with white puffs from the sides near the top,** then cut to it already falling, engines first.

## Shot by shot

Times are a guide. The film comes to about 1 minute 55. We think it can lose the outside climb shot, which also cures the jump.

| Time | Shot | What to change |
| --- | --- | --- |
| 0 to 9 | On the stand, lift-off | Sections 1, 2 and 3 above |
| 9 to 18 | Climbing | The ground is a tilted slab with a straight edge. Make it level, curved, and let it drop away. The coast should shrink |
| 18 to 23 | Camera on the ship | The ground hardly changes here, though the rocket climbs from 2 to 17 km |
| cut | The outside climb, 23 to 27 in the previs | **This is the jump John saw.** The next shot has nearly the same camera, so the rocket shrinks, the ground shifts and 33 plumes become 5 in one frame. Time also slows suddenly, from about 14 times real speed. Go straight from the ship's camera to a clearly different view. Let us see 33 engines drop to 5 inside the staging shot |
| 23 to 34 | Hot staging and the turn | Come closer, so that the gas from the ring can be seen. The flash is now a ball on the ship, 4 seconds late. It belongs in the gap, as it opens |
| 34 to 40 | Boostback | **Take out the dotted line.** Exhaust as in section 4 |
| 40 to 47 | The slow turn, then falling | Section 5 |
| 47 to 50 | The landing burn lights | The height is right, but the booster is a speck at the top edge. It needs to be lower in the frame, bright, and on screen for 3 seconds |
| 50 to 55 | Close on the engines | From 47 to 54 the booster comes in from the left of the tower, then at 54 it's on the right. Film all of it from one side |
| 55 to 64 | The catch | Good. Turn the fins (section 1). Add much more steam at the end |
| 64 to 76 | On to orbit | The ship's engines must be **burning** while the dotted path grows. They go off when the circle closes. Make the ship bigger in the wide view |
| 76 to 84 | **New: cruising** | See below |
| 84 to 94 | **Relight and escape** | See below |
| 94 to 110 | Past Jupiter | See below |
| 110 to 115 | The look back | "About right" |

### Cruising, refilling, then escape

1. **Cruise, 8 s.** Engines off. The ship glides, the Earth turns slowly below, sunlight moves along the steel. This is a calm, beautiful shot. **Keep a third of the picture empty.** The site puts a short message and a fuel gauge there, as tanker ships refill Starship. No tanker needed.
2. **Relight, 3 s, close.** Nozzles dark, then one clear ignition.
3. **The orbit grows, 7 s.** Engines still burning. The circle stretches into a longer and longer loop, then opens, and the ship leaves. Cut back to the engines once if it helps. They go off after the path opens.

### Past Jupiter

John: the planets are "really big", may be "moving too fast", and "it feels like it should kind of slingshot around one of the planets. But we'd need like a careful sequence for that to happen". He's right. The pass lasts under a second, and it's too far away to see.

1. **Setting out, 5 s, wide.** Only the Sun, Earth, Jupiter and Saturn, **small,** with thin orbit lines. Planets hardly move: Jupiter goes about an eighth of the way round during the whole trip. The ship leaves Earth on a long curve towards the place where Jupiter will be. Use `planets-path.csv` from time 0 to 16, and slow the planets down.
2. **The pass, 7 s, close.** The camera travels with Jupiter. Jupiter is big, and real-looking. The ship comes up from behind it, swings round, and leaves in a new direction, **98° from the old one.** Use [`jupiter-pass.csv`](2026-12-31-launch-and-doors-films-claude/flight-path/jupiter-pass.csv): this is a real-scale pass, very like Voyager 1's in 1979. Move the camera in, so the planet fills a good part of the picture, but don't bring the ship's path any closer.
3. **Thrown outwards, 4 s, wide.** The new path runs on, straighter and faster, past Saturn's orbit, with Saturn well away.

![The pass, to scale](2026-12-31-launch-and-doors-films-claude/flight-path/jupiter-pass.png)

- The ship goes **behind** Jupiter, in the sense of Jupiter's own movement. That's why it gains speed: from about 10 to 23 km/s round the Sun.
- Its engines stay off all the way. Jupiter does the work.

## Still true from the last page

- [The flight path in numbers](2027-01-01-launch-film-corrections-claude.md#the-flight-path-in-numbers), with the corrected booster table, and the landing table.
- [Words and graphics: the site adds them](2027-01-01-launch-film-corrections-claude.md#words-and-graphics-the-site-adds-them). Clean footage and a timing file, with the clock running smoothly through every cut.
- The opening matches [Home](2026-12-31-launch-and-doors-films-claude/home-before-launch.jpg), and its camera numbers are there too.

## Where the facts come from

- Flight 16, 21 Dec 2026, seen frame by frame.
- [The launch mount, flame trench and water](https://www.nasaspaceflight.com/2025/08/starbase-pad-2-advancements-pad-1/), NASASpaceflight.
- [Cold gas thrusters, grid fins and engine counts](https://en.wikipedia.org/wiki/SpaceX_Super_Heavy), Wikipedia.
- [Refilling in orbit](https://en.wikipedia.org/wiki/Starship_HLS), Wikipedia. Planned with several tanker flights, and not yet done for real when that page was last checked.
