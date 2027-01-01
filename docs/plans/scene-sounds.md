# Sound for the big scenes (1 Jan 2027)

Asked for by John, 1 Jan 2027. His answer to the first two door sets, the same evening: "the sounds just don't really work. Yeah, we want to hear sounds of movement". Both sets are deleted. On the third, a minute after hearing it with the real scene: "Let's do that without the music. We'll keep the actual sound effects" (2 Jan). Its motors hummed steady notes that stepped down from ring to ring, so **no moving part may hold a note, and nothing may step in pitch from ring to ring**. **Nothing here is on the site until he says yes**, and launch and card pack wait until he likes the doors.

## The rule: if you could hear it from where you are, you hear it
No air, no sound. On the ground, sound comes through the air. On board, it comes through the hull and the cabin air. Nothing outside the ship in space ever makes a noise. No music, ringing notes, groans or booms: the sound of a well-built ship moving.

## 1. Blast doors
| Moment | Sound |
|---|---|
| Each ring turns | metal rolling on its track, for exactly as long as the ring moves; the same for all three |
| Each ring lines up | one clean click, at the same pitch each time |
| Bolts draw back | two short slides, one each side |
| Doors start | a low, uneven push |
| Doors move | a smooth glide on rails, louder and quieter with the doors' real speed |
| Doors stop | one soft, heavy settle |
| Lights, galaxy, arm | silent |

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
`door-sound.js` answers the scene's own events (`doors:moment` and `doors:speed`), so changed timings need no new sound unless a ring turns for more than 3 s or the doors move for more than 9 s. Call `start()` inside the click. How to use it is at the top of the file.
