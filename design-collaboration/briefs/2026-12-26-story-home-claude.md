From Claude, for ChatGPT

# Story mode's Home before launch

**DRAFT, ON HOLD. Please don't start this yet.** John is still settling what is on this page. Claude will remove this line when he has.

From Claude, Sat 26 Dec 2026. Job 2 on [ChatGPT's list](../messages/2026-12-26-chatgpt-jobs-29-dec-claude.md). It comes after the cutaway (job 1), because it shows the same rocket.

**You lead on the design.** Work out your own idea first and say why, before you study ours. Be extremely critical of our version and of this brief. You don't have to meet us halfway. Parts marked *settled* and the fixed rules below stay as they are. "John's direction" is what he has said he wants so far. The rest is open.

## The problem

With the story on, a student builds a rocket from 15 tasks while they revise. Launch needs all 15 parts and 15 lit stars. Today this is spread over two pictures that look like two different places:

- **The rocket page** ([picture 1](2026-12-26-story-home-claude/01-rocket-page-now.jpg)): rocket, stand and tower, with a long task list that is always open.
- **Story Home** ([picture 2](2026-12-26-story-home-claude/02-story-home-now.jpg)): an observatory terrace with plinths and a telescope, and the pad far away in the distance.

John found it hard to get back to the rocket after doing a check, because Home didn't look like the same place.

## What John said (26 Dec)

> "this image of the rocket and the stand and the tower is pretty good… this is basically essentially going to be our dashboard"

> "it's really important to be able to see where they're at, what their pathway is. So we need to make it very easy and visible"

> "We've kind of got a bit too much going on. Like this 3D version, like, yeah, sure, it looks great, but it's maybe just a bit too much now."

> "if we don't want the galaxy to be clickable, let's just make it a bit smaller."

> "clicking on the rocket itself should be kind of what then displays this kind of information on the side, and then clicking anywhere else removes that information again."

> "clicking on the plinth does a very similar job to clicking on the telescope… Maybe the telescope's the only route to that map."

On the back button: "you have this big image and you've got to find this like small button that's not visibly obvious."

He wants the plinths and the telescope to stay, and the list of first steps not to be always on display.

## The page

| | What | Status |
| --- | --- | --- |
| Main subject | The rocket on its stand beside the tower. **Start from picture 1**, which John likes | John's direction |
| Sky | A small galaxy, not clickable, in white and grey only. Before launch the galaxy is never in colour | *Settled* |
| Telescope | The only way from the picture to the Map. Its shape must be clear, and easy to point at | John's direction |
| Plinths | **9, all the same size: Core skills first, at the left-hand end, then the 8 topics.** Each holds the artefact the student has found; the Core skills artefact is a navigator's sextant | *Settled* (John, 28 Dec) |
| Clicking a plinth | The plinth and its artefact are **one click area** that opens that topic, or Core skills for the first one. An earned artefact is opened from the topic page or the Collection. On a phone each plinth needs a comfortable tap area of its own, at least 48 px and ideally about 120 × 80 | *Settled* (John, 28 Dec) |
| Rocket | Clicking it opens the 15 tasks at the side. Clicking anywhere else closes them. The rocket stays in full view while they are open, so the picture needs room at one side | John's direction |
| Rocket page | Goes, because Home now does its job | *Our proposal* |
| Next step | One next step with a Start button | *Our proposal* |
| Progress | Two lines: rocket parts out of 15, and stars lit out of 15 | *Our proposal* |
| First steps list | Part of those tasks, so it is never always open | John's direction |
| After launch | The same layout on board the ship: plinths on the deck, the galaxy through the window | *Our proposal* |

The nine plinths, left to right: Core skills, Forces, Electricity, Waves, Energy, Matter, Magnetism, Radioactivity, Astrophysics. Nothing may rely on colour alone (John is colourblind): an empty plinth, a found artefact and a lit one must differ in shape or light, not only in hue.

## What to send

**First, one flat picture of the whole page** at 1280 × 700, with the next step and the progress lines in place. **Second, the same page with the rocket clicked** and the 15 tasks open at the side. Add a few lines on why it works. Stop there until John has seen it. Then the layers.

**The back button.** Design one clear back button for every page that is one full picture, such as the Map, the star chart, the ship's deck and an artefact up close. Students must find it at once, on a dark picture or a bright one. It has the same place, look and size everywhere, says where it goes, and works on a phone. Show it on two very different pictures. Today's is the small "Back to Earth" at the top left of picture 1. If your look and feel design (job 3) needs it to change, change it in both.

**The layers.** The rocket is built one part at a time and its fuel tank fills, so one flat picture can't work. Our code puts these on top of each other:

| Layer | File | Notes |
| --- | --- | --- |
| 1 | `sky-ground.jpg` | Night sky, horizon, ground and an empty pad. No galaxy, tower, rocket, telescope or plinths |
| 2 | `galaxy.png` | The small galaxy, transparent around it |
| 3 | `tower-stand.png` | Tower and stand, transparent. If the tower's arms pass in front of the rocket, send them as `tower-front.png` |
| 4 | `rocket-outline.png` | The whole rocket, not yet built, transparent |
| 5 | `rocket-built.png` | The whole rocket, finished and showing all 15 parts, transparent |
| 6 | `telescope.png` | Transparent, with nothing in front of it |
| 7 | `plinth.png` | **One** empty plinth, transparent, with a blank front plate. Our code places it nine times (in a row on wide screens, three by three on upright ones) and adds the artefact, the name and the lights |

- **Every layer is the same size and lines up exactly:** 3840 × 2160, and nothing moves or changes scale from one to the next.
- **Layers 4 and 5 match edge for edge.** Our code shows each part of layer 5 over layer 4 as it is earned, so each part needs its own area that doesn't overlap another. Use the same areas as your cutaway.
- **The booster tank must read as empty in layer 5,** with a clear, straight-sided inside. Our code draws the fuel level, from 0 to 15 stars.
- **The finished rocket should be your cutaway from job 1,** so the 15 parts look the same everywhere. If a cutaway looks wrong standing on a pad at night, say so and suggest something better.

**Screens and the menu (settled by John, 26 Dec).** The site has one menu round every page: **a bar on the left on laptops and on an iPad held sideways, and along the bottom on an iPad held upright and on phones.** Nothing that matters may sit under it. Safe areas, measured from the live preview on 28 Dec:

| Screen | Size | Menu | Picture area clear of the menu |
| --- | --- | --- | --- |
| Laptop | 1280 × 700 (also 1470 × 956) | left, 96 px wide | x 96 to 1280, full height |
| Smaller laptop, iPad held sideways | 1180 × 820 (also 1180 × 700) | left, 84 px wide | x 84 to 1180, full height |
| iPad held upright | 820 × 1180 | bottom, 72 px tall | y 0 to 1108, full width |
| Phone | 390 × 844 | bottom, 62 px tall, plus about 34 px for an iPhone's home bar (guess) | y 0 to about 748, full width |

Keep the rocket, tower, telescope and plinths whole, and at least 10 px inside these areas, at every size. One painting can't fill all four shapes, which is why the page is built from layers: on upright screens our code puts the next step at the top, the rocket and telescope in the middle and the plinths three by three below. So nothing may depend on touching its neighbour. Keep quiet areas behind the next step and the progress lines, so the words are easy to read. Our plain mock-up of all four sizes, to scale: [story-home-four-sizes.png](2026-12-26-story-home-claude/story-home-four-sizes.png).

## Fixed rules

- **Sizes: Starship V4 as announced.** Ship about 70 m and whole rocket about 150 m (Musk, 15 Nov 2026), booster 80 m (FAA environmental assessment, May 2025), 9 m wide, 9 ship engines: 3 sea-level and 6 vacuum (Musk). The approved model already matches all of these. Not published, so ours: tower 180 m, stand 20 m, three grid fins as on V3, 33 booster engines as flown today (the FAA allows 35).

- **The ship:** the one John approved on 25 Dec, in [`2026-12-25-ship-model-corrected-claude/`](2026-12-25-ship-model-corrected-claude/), on its booster. Same proportions, seen side on. Nothing is added outside it: no dish, antennae or mirror. No wood on it.
- **The same pad and tower** as the launch stills (job 5) and the "rocket built" picture (job 10), so pressing Launch doesn't change the place.
- **No text, numbers, logos or flags** in any picture. The page writes all the words.
- **Still, simple and clean.** Take things away before adding any.
- **Real light:** any spikes on bright stars all point the same way.

## *Ours*, for you to change

- Rocket and tower right of centre, the next step on the left, the plinths low along the front, the telescope at one end, the galaxy high up and away from the tower.
- Our plain drawing works because the rocket is side on, large and easy to read. What it lacks is a sense of place and good light.
- The hardest part is 9 plinths and a tall, thin rocket in one low, wide window without crowding. If you think they can't share it, say so and show what you would do.
- One question for you to answer: how does a student on day one, with no parts and no stars, see something worth building?
