# Sound for the big scenes (1 Jan 2027)

Asked for by John, 1 Jan 2027 ("might want to think about sounds for these scenes too"). **Nothing here is on the site until he says yes.** Door trial: `mockups/lightkeeper/door-sound-trial.html`, linked from nowhere.

## The rule: if you could hear it from where you are, you hear it
No air, no sound. On the ground, sound comes through the air. On board, it comes through the hull and the cabin air. Nothing outside the ship in space ever makes a noise. Music is allowed, because it is the film's, not the galaxy's.

## 1. Blast doors, first opening
| Moment | Sound |
|---|---|
| Room goes out | one dull switch; the room's hum dies away |
| Door lights | three small clicks |
| Three locks | the ring grinds round, then a clunk. Each is lower and heavier than the last. In B each also rings a note |
| Bolts | a breath of air, two bars drawn back |
| Everything dark | **total silence**, about 0.8 s. The most important moment in the track |
| Crack, heave | a sharp knock, then metal groaning under load |
| Roll and land | slow, deep grinding, ended by one heavy jolt |
| Grey galaxy held | the echo dies to **nothing** |
| The arm lights, the flare | A: silent. B: a string chord gathers from the bottom up, and is whole at the flare |
| Lamps return | two clicks and the hum |

Everyday opening: bolts, a short roll and a softer landing, no music. Not made yet.

## 2. Launch
Real recordings. Heard from the ground until the ship is too far away, then from on board.

| Moment | Sound |
|---|---|
| Countdown | wind and the pad; no voice |
| Ignition | **light first, sound after.** A viewer 1 km away would hear it about 3 s late (speed of sound about 340 m/s). Worth keeping as a shorter gap: it is real and teachable |
| Lift-off | a crackling roar that builds, then fades and dulls with distance |
| Climb, staging | on board: a deep shake through the structure, a thump as the stages part, then the ship's own engines |
| Engines off | silence, held. The best moment in this scene |
| Booster landing | on the ground again: sonic booms, short roar, the clank of the arms |

Sources: NASA's historical sounds page has clean launch sound, e.g. STS-131 `https://www.nasa.gov/wp-content/uploads/2015/01/590189main_ringtone_131_launchNats.mp3` (19 s, no clipping measured) and the Space Launch System test fire (too distorted to use: its peaks are over full scale). NASA's terms: generally not copyright in the US; free for educational and informational use, including web pages; credit NASA; no logo, and nothing that suggests NASA endorses us. Anything of a third party's on NASA's site is not covered, so avoid recordings from SpaceX's own feed unless NASA made them. Longer NASA recordings exist on images.nasa.gov, but this workspace's network blocks that download site.

## 3. Foil card pack
Close, small and dry: foil crinkle as it is held, one clean tear, the card sliding out. A short pause before it turns over. A rare card gets one quiet note, not a fanfare. CC0 recordings again. Not made yet.

## In the classroom
- Nothing ever sounds before a click.
- At a first opening or launch, two buttons: **Play with sound** and **Play quietly**. That choice is remembered, and a speaker button beside Skip changes it at any time.
- Everyday actions stay silent. Sound is for the big scenes.
- Nothing depends on hearing it: every sound goes with something visible.
- The Pale Blue Dot recording already remembers a choice (`lk-sound`). Use the same one.

## For whoever builds it in
`door-sound.js` knows only named moments, not times. Load it, call `start()` inside the click, then `cue('lock-1')` and so on as each thing happens; `stop()` on Skip. The list of moments is at the top of the file. Changed timings need no new sound unless a ring turns for more than 3 s, the roll lasts more than 9 s, or the arm takes more than 6 s.
