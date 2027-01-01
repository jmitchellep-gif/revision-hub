# Rocket hull build: sizes and positions
From Claude, 2 Jan 2027.

## John's words
"We should do that in a slightly animated style. So it should be kind of one ring at a time going up the rocket, and full animation should only take maybe 2 or 3 seconds to show it kind of coming on with the ring sections, and then also on top of the ring sections we'll put the heat tiles, so it'll kind of just fly in to attach."

## Canvas
Every picture except `attempt-strip.jpg` and `all-five-stills.png` is **640 x 4864 pixels, transparent, 32 pixels per metre**, straight-on, and lines up with the others.

| | Pixels |
|---|---|
| Rocket's centre line | x 320 |
| Hull, 9 m wide | x 176 to 464 |
| Nose tip | y 31 |
| Where the ship meets the booster | y 2272 |
| Lowest point of the engines | y 4833 |

- Ring seams: every 2.3 m on the ship (73.6 px), every 1.83 m on the booster (58.6 px).
- Heat tiles: on the ship only, covering the left half of the hull (x 176 to 320).

## Files
- `first-frame.png`: the finished cutaway. Its fins are out to the sides.
- `last-frame.png`: the finished closed rocket, as the page shows it. It is a quarter turn from the cutaway, so its ship fins are edge-on.
- `middle-1-rings-halfway.png`: rings on as far as the middle of the booster, the next one arriving. Shows the order of events, not the finished look.
- `middle-2-all-steel.png`: every ring on, no tiles yet, fins still out to the sides. Shows the order of events, not the finished look.
- `middle-3-tiles-going-on.png`: heat tiles arriving from the bottom up, fins now edge-on. Shows the order of events, not the finished look.
- `all-five-stills.png`: first frame, the three middle stills and last frame side by side, in order. Shows the order of events, not the finished look.
- `layers/bare-steel.png`: the closed hull with seams, without tiles or fins.
- `layers/heat-tiles.png`: the tiles alone.
- `layers/fins-00.png` to `fins-90.png`: the fins alone, turning from out to the sides to edge-on in 15 degree steps.
- `attempt-strip.jpg`: our own attempt, one picture every 0.17 s. Not the standard to match.

## The page draws the rest
The sky, tower, stand, menus and words. Only the rocket and the pieces arriving belong in the animation, on a transparent background.
