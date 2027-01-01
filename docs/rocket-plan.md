

# Rocket plan

Draft 15 Dec 2026 for John's review. Images made in Gemini (see the image section).

## Update 30 Dec: smoother, slower, with close-ups (John)

John, 30 Dec: the concept is right, but it was "a bit jerky", especially the zooms, and too fast to see anything. He wanted to see the booster catch, hot staging and the ship, with the booster's readout and the ship's readout apart. Built in `mockups/lightkeeper/flight.js`:

- **Shots:** lift-off and steam (real time and a half), the climb (about 9 s), hot staging close up (flight time at twice real speed), the booster heading back (about 10 s), the landing burn and catch close up, then the ship to its ending. The ship's part has a shot for each long burn or coast.
- **Camera:** one camera that eases between shots along the smoothest zoom-and-pan path (van Wijk and Nuij), taking longer for bigger zooms (up to about 5 s). The playback speed eases too, and slows before a close-up starts. Falls end on the whole arc since staging; orbits keep the whole Earth in view; the escape only ever widens.
- **Play length:** about 45 s (1 star), 63 s (5), 64 s (9), 68 s (11), 80 s (12), 86 s (13), 96 s (15). Skip still goes to the end.
- **Booster:** drawn path after separation, then a landing burn (13 engines, then 3) slowing it to a stop with its top between the tower's arms, which swing shut under its grid fins. Ours, not modelled.
- **Readouts:** the clock and latest event at the top (fainter once a few seconds old); the booster's panel bottom left, the ship's bottom right (on phones, side by side under the clock). Both dials use one scale, 0 to 45,000 km/h; the ship's shows marks for the speeds needed for orbit and escape at its height, with the numbers written underneath. Heights under 1 km show in metres; the booster's is its base.
- **Stand-ins:** grid fins and a vented ring on the booster, flaps on the ship, a glow as the ship's engines light against the booster. Pictures still to come from ChatGPT.
- **Words:** "Hot staging: ship engines light", "Max-Q: the air pushes hardest", "Booster landing burn", "Booster caught".
- Booster speeds at separation are higher than the real Super Heavy's (our masses are guesses), and the 15-star escape still gets the simplified extra push (see above).

## Update 1 Jan 2027: 9 and 6, and the launch results by star (John)

Replaces "10 and 5" above. John agreed the list of results with one change: the booster fills over stars 1 to 9 and the ship over 10 to 15. With full tanks the booster still comes back and is caught. John's words for 12 to 15: 12 reaches orbit, 13 an elliptical orbit, 14 a bigger elliptical orbit, 15 escape.

The early stars add only a little fuel each, so the first flights climb step by step. The fractions are ours, tuned with the model in `mockups/lightkeeper/flight.js` (FB, FSH); `tools/rocket/flight-model.py` still has the old split.

| Stars | Result (model) |
|---|---|
| 0 | Launch locked: "No fuel yet" |
| 1 | The engines light, then shut down on the pad before it is let go |
| 2 | A hop to about 110 m, lower than the tower, and back on the pad (drawn, not worked out by the model: ours) |
| 3 | Up to about 1.4 km, then falls near the launch site |
| 4 | About 11 km up, as high as an airliner |
| 5 | About 41 km up |
| 6 | About 108 km up, just into space, then falls 119 km away |
| 7 | Lands 750 km away; from here the booster keeps fuel to come home and be caught |
| 8 | Lands 1,620 km away |
| 9 | The booster is full: lands 2,197 km away |
| 10 | The ship's engines light for the first time (hot staging): lands 8,974 km away |
| 11 | Most of the way round the Earth (31,663 km), but not orbit |
| 12 | Orbit, 224 by 441 km |
| 13 | Elliptical orbit, 259 by 9,579 km |
| 14 | Bigger elliptical orbit, 214 by 13,739 km |
| 15 | Escapes Earth, with the full launch |

Tank fractions: booster 0.04%, 0.1%, 0.4%, 2.1%, 5%, 9.3%, 35%, 62%, 100% for stars 1 to 9; ship 17%, 26%, 50%, 67%, 83%, 100% for 10 to 15. So stars 7 to 9 add the most fuel. The rocket page's gauge shows how full the tank really is, beside the count of stars.

Launches with 1 to 14 stars are short (about 13 s: countdown, lift-off, then the whole path drawing itself); 15 plays the full launch. Every launch opens with 3, 2, 1, "Liftoff" (John, 1 Jan).

## Update 29 Dec: launch with any fuel (John)

Plan for John: [Rocket launch plan](https://claude.ai/artifact/81JyhWY47bJza2yD9rcJUU). Flight model: `tools/rocket/flight-model.py`.

- Students may launch before the tanks are full. Low fuel never blocks a launch; how far the ship gets depends on the stars lit.
- Every part must be on board first. If any is missing, the reason names the missing parts and links to them.
- The booster fills first over 10 stars, then the ship over 5 (John: "10 and 5"). Each star says what it added in liquid oxygen and methane (ours: about 286 t + 79 t a booster star, 243 t + 67 t a ship star; ratio 3.6, approximate).
- After the flight the page returns to the Earth view and the fuel is put back. No penalty.
- Orbit without escape is said plainly: "You're in orbit, but there isn't enough fuel to escape Earth's gravity."
- John (29 Dec): 1 to 11 stars fall back, each landing further round the planet (42 km at 1, 13,436 km at 11); 12 coasts up and relights to reach orbit (219 by 638 km); 13 and 14 relight at the lowest point, along the direction of travel, into longer ellipses (out to about 7,800 and 12,400 km); 15 relights and escapes.
- Simplified at 15: by our figures a full ship can't escape even with no cargo (about 3.1 of the 3.2 km/s needed), so that relight is given enough push, and one line says the real Starship is planned to refuel in orbit before deep-space trips.
- Look: 2D side-on, zooming out from the pad to the whole Earth, dotted ship path, dashed booster path, hot staging, booster caught. ChatGPT designs the pictures and readout.
- John (29 Dec): keep the real launch: water deluge steam at lift-off, the booster caught by the tower, engines shown lit as in the broadcasts (launch, boostback, landing), a speed and height dial per stage with the speeds for orbit and escape marked. Ours: those marks are worked out at the present height, so they move as it climbs. Engine counts: booster 33 at lift-off, centre 3 through hot staging, 13 boostback, 13 then 3 to land; ship 9 to climb, 6 vacuum engines for relights (ours, from the approved 9-engine model).
- John (29 Dec): the tower is an open steel lattice: the sky shows through it (fixed on the rocket page).
- John (29 Dec): Skip goes straight to the ending; a flight short of escape ends on its card with the reason; the escape can be watched again from the Collection. The refuelling note is not shown (John), only recorded here.
- Ours: the booster always keeps back enough to fly home, so it is caught at every star count.
- Try any fuel: rocket.html?stars=N builds every part and lights N stars.

## Update 16 Dec, evening: core skills light the galaxy core; setup and first revision build the rocket (John)

The core skills now brighten the galaxy's core from day one, so there is no switch later from "skills build the rocket" to "skills light the core". The rocket's 15 parts come from quick setup and familiarisation wins (John, 16 Dec: from the admin side, each a quick win that gets students finding their way around the app), so parts arrive fast in the first days. Fuel is the reason students stay on the ground for 2 to 3 weeks: launch needs real revision. Improvements inside the ship after launch come from artefacts and rewards, not skills. Art stays as it is for now. Proposed, awaiting John:

**Changed 29 Dec (John):** "Main telescope" and "Camera and spectrometer" are one part, Telescope and camera; the free place became the Crew cabin. The tasks that earn each part today are in `mockups/lightkeeper/rocket-parts.js` (agreed 26 Dec), which replaces the "Built by" column below.

| # | Part | Built by (one quick win each) | Section |
| --- | --- | --- | --- |
| 1 | Booster engines | Profile and target grade | Propulsion: get set up |
| 2 | Booster tanks | Course and exam board | Propulsion |
| 3 | Grid fins | Rate every star for confidence | Propulsion |
| 4 | Staging ring | Find a spec point | Propulsion |
| 5 | Vacuum engines | Use the equation sheet in a question | Propulsion |
| 6 | Upper-stage tanks | Use the calculator in a question | Propulsion |
| 7 | Star tracker | Explore a topic arm on the star chart | Flight systems: find your way around |
| 8 | Life support | Add your exam dates to the planner | Flight systems |
| 9 | Power system | Open a simulation | Flight systems |
| 10 | Flight computer | Try an exam question and mark it | Flight systems |
| 13 | Crew quarters (seats; John, 29 Dec) | Write what you remember | Flight systems |
| 14 | Telescope and camera | A diagnostic test | Science deck |
| 12 | Radiation shielding | Try a rung of a core skill | Hull and comms: make it yours |
| 11 | Window blast shutters | Try a Star check | Hull and comms |
| 15 | Relativistic drive (31 Dec, was the radio dish) | Mark a longer answer | Hull and drive |

Every part is a first try, never a pass mark, so the whole rocket can be built in the first sessions. Minor artefacts can also be collected on the ground (main plinth artefacts stay for finished arms).

**Fuel (the reason they're still on the ground):** the tanks fill only with lit stars. Launch needs all 15 parts plus full tanks: 15 lit stars, in any topics (John, 24 Dec). There are no rules about the number of topics or about fading, and fading stars don't drain the tanks. The aim is about 2 to 3 weeks of steady revision.

**Telescope upgrades on Earth** keep the agreed rule (7 stars or 4 parts, 13 or 8, 20 or 12). Because setup parts come fast, most students will get the first upgrade on day 1.

**Core skills:** they brighten the core from day one (owned by the core skills thread). They are 15 stars in the core (John, 24 Dec), and the Mk I, II and III levels go (ours). The deck's fit-out after launch comes from artefacts and rewards.

## Update 16 Dec: the student is on board (John)

**This replaces the uncrewed telescope mission below wherever they differ.** The student travels on the ship. The ship's observation deck, with its big window, is built as part of the rocket, so it only becomes Home once the student is on board.

- **Before launch, Home is on Earth (John, 16 Dec):** a night scene with a simple ground telescope and the rocket being built on the pad. Looking through the telescope gives a grainy, low-resolution view of a slightly distant spiral galaxy, blurred by Earth's air. There is no big window yet. Plain by design: the further into the game, the better everything looks. Every arm can still be opened and worked on before any core skill is built; nothing is locked. (The Earth scene itself is being designed in the Home page thread.)
- **Star chart on Earth (John, 16 Dec):** because the telescope can't show the student's galaxy properly from the ground, progress on Earth is shown on a hand-drawn-style star chart. Stars appear on the chart as they are lit, and it is the way into every arm. The sharp, painted galaxy is only seen once the shutters open in space.
- **Telescope upgrades before launch (John, 16 Dec):** the telescope shows a real photo of a distant spiral galaxy (not the Hubble Deep Field, which is saved for later). Three quick upgrades, each at whichever comes first (DECIDED John, 16 Dec): 7 stars lit or 4 rocket parts built, then 13 stars or 8 parts, then 20 stars or 12 parts. Launch needs all 15 parts, so every student gets all three before lift-off, whether they start with topics or with skills. The stages are a backyard telescope, then a bigger mirror, then adaptive optics. Each one is clearer and slightly more magnified, enough to see clearly that it is a spiral. The core skills stay the main drive towards launch.
- **Two separate moments after Earth (John, 16 Dec):** launch moves Home to the deck with the shutters still closed. Opening the shutters is a separate achievement with its own trigger (DECIDED John, 16 Dec: after launch, the student lights every star in one topic and passes that topic's review, which is now harder and timed).
- **Earth on the way out (John, 16 Dec, proposed placement):** the launch sequence adds a real NASA photo of Earth at night taken from the ISS, after staging, as the ship reaches orbit. The shutters-open achievement then starts with the Pale Blue Dot: looking back as the ship leaves the solar system (Voyager 1's real 1990 photo). Sagan's Pale Blue Dot reading plays over that image only, because it is about looking back at Earth (John, 16 Dec). After it ends, the view turns to the galaxy. Both photos are NASA's and free to use. The rewards thread owns the matching Pale Blue Dot card.
- **Fitting out:** the deck and its window are part of the build. The student boards at launch and sees the deck for the first time. Improvements inside the ship after launch come from artefacts and rewards.
- **Launch:** heavy blast shutters close over the window for launch. In space they slide open on the sharp galaxy. This doors-opening moment gets its own simple graphic.
- **Drives (Act 2):** the ship itself travels; at each destination the window shows it.
- **Heat tiles stay on the ship (John, 1 Jan 2027):** they're in the approved model. Our ship never comes back to Earth, so it doesn't need them; they're there because the real Starship has them. They're on one side only, facing away from the tower. This replaces "no heat tiles".

**New art needed:** a crewed cutaway (observation deck, life support, shielding), cards for life support, shutters and radiation shielding, the shutters-opening moment, and the ship in space with its window lit (replacing the fairing and lone-telescope stills).

## Summary and the mission

**Recommendation: the rocket carries the student's own space telescope above the atmosphere.** That gives a true physical reason for the agreed two-stage view of the galaxy:

- **Before launch** they look through the observatory's ground telescope. The view is blurry because Earth's moving air bends starlight (astronomers call it "seeing"; it is why stars twinkle). Every star can still be lit, reviewed and clicked. Nothing is locked.
- **The rocket** is built part by part from real revision milestones. Building it is the revision.
- **After launch** the rocket puts the telescope in deep space, 1.5 million km from Earth (where the Webb telescope sits). The galaxy snaps into sharp focus, because there is no air in the way. Moving around the galaxy becomes "pointing and zooming the telescope", which is how astronomers really explore it.

This keeps the story honest: a chemical rocket cannot fly to other stars, but it can put a telescope in space, and that really does turn a blurry sky into a sharp one.

If John prefers the student to fly their own ship around the galaxy, see decision 1: that ship would need a different, fictional engine, and we would label it as science fiction.

## The rocket

**Look.** Starship-inspired but our own design: a tall, brushed stainless-steel, two-stage rocket about 100 m tall, with no logos, flags or company markings. The student names it. The booster has grid fins and a ring of engines; the upper stage has a rounded nose fairing (a clam-shell cover) instead of Starship's flaps, because it carries a telescope and never comes home. The cutaway view shows the telescope folded up inside the nose, exactly as Webb was folded inside its rocket.

**14 parts, bottom to top.** Each part card carries one line of physics the student can retell.

| # | Part | What it does | Physics link (4PH1) |
| --- | --- | --- | --- |
|  | **Stage 1: booster** |  |  |
| 1 | Booster engines (a ring of 9) | Push the whole rocket off the pad | Thrust must beat weight (W = mg); Newton's third law; momentum of the exhaust |
| 2 | Booster propellant tanks | Hold liquid oxygen (−183 °C) and liquid methane (−162 °C) | Density; changes of state; liquids take far less space than gases |
| 3 | Grid fins and landing legs | Steer the empty booster back to land, so it can fly again | Drag, resultant force, terminal velocity |
| 4 | Staging ring | Lets the upper stage light its engines and push away from the booster | Newton's third law; momentum |
|  | **Stage 2: upper stage** |  |  |
| 5 | Vacuum engines | Engines with huge nozzles, built for space where there is no air | Gas pressure; why nozzle shape changes with outside pressure |
| 6 | Upper-stage tanks | Fuel for the push to deep space | Energy stores: chemical to kinetic |
| 7 | Flight computer | Works out speed, height and steering many times a second | Velocity–time graphs; area under the graph = distance |
| 8 | Battery packs | Power the computer, valves and radio during flight | Charge, current, E = QV, power |
| 9 | Nose fairing | Shields the telescope from air while climbing, then splits off above about 110 km | Air resistance and frictional heating |
|  | **Payload: the space telescope** |  |  |
| 10 | Gold mirror (18 hexagons, folded) | Collects faint light from distant galaxies | Reflection; gold reflects infrared very well |
| 11 | Sunshield (5 thin layers) | Keeps the telescope at about −230 °C so its own heat doesn't swamp the faint infrared it looks for | Infrared radiation; heat transfer |
| 12 | Camera and spectrometer | Takes the pictures and splits light into a spectrum | Practical skills; the EM spectrum; red-shift |
| 13 | Solar panel and radio dish | Makes electricity from sunlight; sends pictures home (light takes about 5 s to arrive) | Solar power; radio waves; v = d / t |
| 14 | Star tracker and reaction wheels | Finds which way it is pointing from the stars, then turns using spinning wheels driven by electric motors | Motor effect; Newton's third law (turning) |

Every topic is represented except Radioactivity (see the next section for why that is honest).

## What stays out, and why

- **Heat-shield tiles: kept on the ship, though it doesn't need them (John, 1 Jan 2027).** Tiles are only needed by a vehicle that comes back through the atmosphere from orbit, at about 7.8 km/s, when air in front of it heats to well over 1000 °C. Our booster separates at roughly 1.5 to 2 km/s and its steel skin copes (real boosters like Super Heavy and Falcon 9 fly home with no tiles). Our upper stage never comes home: after releasing the telescope it drifts off into an orbit around the Sun. So no part of this rocket needs tiles, but the ship has them on one side because the approved model is based on the real Starship. We can turn this into a "Did you know?" fact card, with the heat-shield tile plinth artefact we already have as its picture.
- **No nuclear power (RTG).** Probes that go far from the Sun, like Voyager and New Horizons, use the heat from decaying plutonium for electricity. Our telescope stays as close to the Sun as Earth is, so solar panels are enough. That is why Radioactivity gets no part; it could get a fact card instead.
- **No landing gear for the upper stage, no crew cabin, no windows, no life support.** Nobody is on board, and nothing lands.
- **No made-up gadgets** (shields, warp cores, "fusion boosters").

## Milestones: what earns each part

**Rules.** Evidence only, as for every reward. Counts use "ever reached", so a part is never taken away. Parts can be earned in any order. Unbuilt parts show on the launch pad as faint blueprint outlines, each labelled with the skill it needs ("Standard form: 2 question types to go"), and the next part joins the "Nearly there" strip.

**Launch.** The student presses Launch when they choose. A short sequence of stills, each held for a few seconds with a slow pan: countdown, lift-off, staging, the booster landing, the fairing opening above Earth, the telescope unfolding, and finally the galaxy coming into sharp focus. It plays once, and can be replayed from the Observatory.

**Story mode off.** No rocket and no blur: the plain map is always sharp.

## After launch: upgrades and destinations

**Two acts.** Act 1 is the real rocket, all true physics. Act 2 is the propulsion ladder below, which goes past today's technology; every part carries an honest badge (Real, Theoretical or Science fiction) and a one-line "what real physics says" note.

**Propulsion ladder and destinations (agreed by John, 16 Dec).** **Earned by, suggested 24 Dec** now that core skills are 15 stars with no Mk levels: the column below is updated, awaiting John. Upgrades never gate revision. Each one opens one set location in our galaxy (or beyond), and every destination is a short piece of the Astrophysics topic with a real telescope image.

| Drive | Honest badge | Earned by (draft) | Destination | Physics there (4PH1) |
| --- | --- | --- | --- | --- |
| Chemical rocket | Real | Launch (all 15 parts built) | Arrival in the galaxy: the sharp view |  |
| Ion drive | Real (the Dawn probe used one) | All 6 Calculations stars lit | Outer arms: star nurseries and dying stars | Life cycle of stars |
| Solar sail | Real (Japan's IKAROS flew one) | All 4 Data and graphs stars lit | Galactic core: the central black hole with stars racing round it | Orbits, v = 2πr/T |
| Fusion drive | Theoretical | All 5 Practical skills and Exam technique stars lit | Large Magellanic Cloud: Supernova 1987A | How massive stars end |
| Relativistic drive (antimatter, steady 1 g; replaced warp, John 22 Dec) | Allowed by known physics, but nobody can build one | The core ignites: all 15 core stars at main sequence | Andromeda, moving towards us so its light is blue-shifted (29 years on board, 2.5 million on Earth) | Red-shift and the Big Bang |

**Relativistic drive (30-31 Dec).** Part 15 of the launch parts since 31 Dec: it replaced the comms panels (John, 30 Dec: "Need the drive before launch. It can replace our weakest current item"; "get rid of comms panels") and is earned by marking an answer worth 5 or more marks. ChatGPT redrew the ship with the drive inside, above the engines, and the oxygen tank shortened (design-collaboration/briefs/2026-12-31-relativistic-drive-rethink-chatgpt/; John, 31 Dec: "the drive and the overall rocket now I think look good"). The cut takes the drive's exact outline and the empty bay behind it from ChatGPT's SVG (tools/rocket/drive-15-mask.png, drive-15-under.png). Its card on rocket.html shows the picture, the badge "Allowed by known physics, but nobody can build one" and the journey times. Times at a steady 1 g, speeding up half way and slowing the rest, checked by hand (c/g = 0.969 years): Proxima Centauri 3.5 / 5.9 years, centre of our galaxy 20 / 26,000 years, Large Magellanic Cloud 23 / 160,000 years, Andromeda 29 / 2.5 million years (on board / on Earth). Even a perfect engine needs a mass ratio of about 7 x 10^12 for Andromeda.

**A visit takes about a minute:** a real image, two or three lines of physics, and one optional question that counts as evidence for the matching Astrophysics star. Then back to revision. It is not a free-roaming side game.

**Also decided (John, 16 Dec):**

- Tools (calculator, equations, specification) stay free from day one: students have them in the exam.

## Image set and ChatGPT prompts

**Status (15 Dec, John said go ahead with Gemini):** all 11 images are made, in this order, in one Gemini chat called "Rocket Cutaway Render" (each later image built on the first for consistency). They are not saved to the project yet, because each Gemini download needs John to click Save in the Claude app. Once saved, the three sheets get cut into single part images.

| # | Image | Shape | Used for |
| --- | --- | --- | --- |
| R0 | Master cutaway of the full rocket | 9:16 | The build view. Code turns it into a blueprint and reveals each part in full colour as it is earned, so all parts line up perfectly |
| R1 | Part sheet 1: booster parts | 16:9, 3 × 2 on black | Part cards 1 to 6 |
| R2 | Part sheet 2: upper stage and telescope | 16:9, 3 × 2 on black | Part cards 7 to 12 |
| R3 | Part sheet 3: last parts and extras | 16:9, 3 × 2 on black | Part cards 13 and 14, fuelling, landed booster, deployed telescope, launch pad icon |
| L1 to L7 | Launch sequence stills | 16:9 | The pad background, then the launch sequence |

The blurry "before" galaxy needs no new art: code blurs and softens the existing map plate.

**Style sentence, added to every prompt:** Photorealistic, like official space-agency engineering photographs and renders: brushed stainless steel with fine weld seams, frost where tanks are cold, gold foil and black thermal blankets on the telescope, rich natural colour, cinematic lighting, high detail. An original rocket design: no text, no numbers, no logos, no flags, no company or agency markings anywhere.

**R0. Master cutaway**\
A tall portrait image (9:16) of an original two-stage rocket, about 100 metres tall, standing perfectly upright and centred, seen exactly side-on with no perspective tilt, on a plain very dark blue-grey studio background with a soft floor shadow. The whole rocket fits in the frame with a small margin. Bottom stage (the booster): a wide brushed stainless-steel cylinder with a ring of nine rocket engine bells visible at its base, four folding landing legs tucked against its sides, and four lattice grid fins near its top. Above it, a short ventilated steel ring joins the two stages. Upper stage: the same diameter, stainless steel, with three large-nozzle vacuum engines at its base. At the very top, a rounded nose fairing. The front half of the upper stage and fairing is cut away like a museum cutaway model, showing inside: two propellant tanks (lower tank lightly frosted), a compact equipment bay with battery packs and a flight computer, and inside the nose a space telescope folded up for launch, with its gold hexagonal mirror segments folded like wings and its silver sunshield rolled tight around it. Clear, even lighting so every part reads cleanly as a separate horizontal band. \[Style sentence.\]

**R1. Part sheet 1 (attach R0)**\
Create a single 16:9 sprite sheet of six separate rocket parts from the rocket in the attached image, arranged in a neat 3 × 2 grid with generous empty space around each. The background must be pure, flat black (#000000) everywhere, with no floor, no shadow surface, no gradient, no grid lines, no borders, no labels and no text. Each part is centred in its cell, fills about 70% of it, and does not touch any other part or the image edge. Each is shown like a hero product photo, three-quarter view from slightly below, soft light from the upper left and a gentle rim light. Left to right, top row then bottom row: 1) the ring of nine booster rocket engines seen from below at an angle, bells glowing faintly orange inside as if just shut down; 2) the booster's tall stainless-steel propellant tank section, frost on its lower half, a thin white vapour drifting off it; 3) one lattice grid fin and one folded landing leg together; 4) the short ventilated steel staging ring, with a faint orange glow through its vents; 5) three large bell-shaped vacuum engines with long, thin, dark-tinted nozzles; 6) the upper stage's stainless-steel tank section with domed ends visible through a cutaway window. All six share the same lighting and detail so they look like a set. \[Style sentence.\]

**R2. Part sheet 2 (attach R0 and R1)**\
Same layout and rules as the previous sheet, six new parts: 1) a ruggedised flight computer: a dark machined aluminium box with heat-sink fins, cable connectors and tiny green and amber status lights (no screen text); 2) a stack of four flat battery packs in a metal frame with thick orange cables; 3) the rounded nose fairing split open into its two clam-shell halves, white inside; 4) a gold space telescope mirror: 18 hexagonal gold mirror segments forming a large honeycomb, with a small round secondary mirror on three thin struts in front of it; 5) a five-layer sunshield, a huge kite-shaped stack of thin, shimmering silver-and-violet sheets, slightly separated so each layer shows; 6) a compact science instrument: a camera module with a small spectrometer beside it, splitting a thin beam of white light into a rainbow spectrum. \[Style sentence.\]

**R3. Part sheet 3 (attach R0 to R2)**\
Same layout and rules, six new items: 1) a dark-blue solar panel on a short arm beside a small white radio dish antenna; 2) a star tracker (a small black camera with a deep sun baffle) beside two exposed reaction wheels (heavy metal flywheels in clear housings, motion-blurred as they spin); 3) a close-up of the upper part of a frosted stainless-steel rocket tank venting white liquid-oxygen vapour into the air at night; 4) the booster standing on its four landing legs after landing, scorched and sooty, a little smoke around its base; 5) the space telescope fully unfolded: gold honeycomb mirror on top of the five-layer silver sunshield, solar panel and dish beneath; 6) an empty launch pad with a tall steel launch tower, seen small and complete, like a model. \[Style sentence.\]

**L1 to L7. Launch stills (16:9, attach R0)** Use the same rocket as the attached cutaway image, but now fully closed (no cutaway), with the same proportions and details. \[Style sentence.\] Wide cinematic frame, real photography feel, horizon level.

1. **The pad at dusk (the build-view background):** an empty concrete launch pad with a tall steel launch tower beside a flame trench, on a flat coastal site, deep blue dusk sky with the first stars, warm floodlights. No rocket. Leave the centre of the frame clear where the rocket will stand.
2. **Ready to launch:** the rocket on the pad at night beside the tower, lit by floodlights, white vapour venting from its frosted tanks, stars above.
3. **Lift-off:** the rocket rising just clear of the tower on a blinding column of flame, huge billowing clouds of steam and smoke rolling across the pad, the scene lit orange from below.
4. **Staging:** high above Earth, sky turning black, Earth's curved blue horizon below; the upper stage lights its three engines as the booster falls away beneath it, a bright flash in the staging ring between them.
5. **Booster landing:** at dawn, the scorched booster descending on a single bright engine flame onto a landing pad, legs out, grid fins open, dust blowing outward.
6. **Fairing opens:** in space above Earth, the two halves of the nose fairing peel away and drift apart, revealing the folded gold telescope on top of the upper stage, the Sun glinting off the gold.
7. **First light:** the telescope fully unfolded in deep, dark space, sunshield facing the Sun on the left, gold mirror in shadow on the right, Earth and the Moon as two small points far behind it, thousands of sharp stars in the background.

**If results drift, add:** "Not cartoonish, no glowing sci-fi effects, no extra fins or wings, keep the steel colour, no writing anywhere."

## Decisions for John

1. **Mission: DECIDED (John, 16 Dec):** the student is on board; see the update at the top.
2. **Part list:** 15 parts as in the update (14 if Precise language is dropped).
3. **DECIDED (John, 16 Dec):** parts come only from the core skills, and equations are never recalled.
4. **Fuelling rule: DROPPED (John, 24 Dec).** Launch needs the 15 parts and 15 lit stars in any topics. Nothing has to be up to date with reviews.
5. **The window (replaces "the dome"):** there is no dome. The deck's one big observation window exists only on the ship: it is not available on Earth. Its blast shutters stay closed through launch and open in space on the sharp galaxy, which is the student's first view from the window. The old rewards-plan idea "dome opens at 25%" is retired; launch is the big moment.
6. **Images:** DONE 16 Dec (Gemini), files in rocket/img.

### 30 Dec, later (coordinator's four points)
- The catch holds: the arms close as the booster stops, then the view stays on it for about 6 s before moving to the ship. The moment of separation in hot staging plays at real speed.
- Captions show for about 5 s, then clear. "Orbit" and "Escaping Earth" stay, because they stay true.
- The escape ending no longer shows the old placeholder drawing behind the Sagan card.
- In whole-Earth views the tower and the caught booster are not drawn (they showed as a white stub).
- Play lengths now: 1 star 47 s, 9 stars 68, 12 stars 83, 15 stars 99.
