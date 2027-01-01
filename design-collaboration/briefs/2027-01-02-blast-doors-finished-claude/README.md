# Blast doors, first opening: concept for ChatGPT to finish
From Claude. John, 2 Jan 2027 (KL): "Conceptually, what we've got is good, but it needs work."

- `concept-in-the-room.mp4`: our whole scene on the laptop page, 12.3 s, silent, 1470 x 840. The concept, not the standard to match.
- `concept-doors-shut-lit.jpg`, `concept-window-open.jpg`: stills from it.

## Fixed by the page (laptop, 1470 x 840, pixels)
- The film area is x 423 to 1143, y 13.5 to 418.5 (16:9), delivered at 1920 x 1080.
- The glass is an octagon: 500.4,66.6 / 1065.6,66.6 / 1108.2,109.2 / 1108.2,323.9 / 1065.6,366.6 / 500.4,366.6 / 457.8,323.9 / 457.8,109.2. To convert to the 1920 x 1080 film: (x - 423) x 2.6667, (y - 13.5) x 2.6667.
- The page draws each student's own galaxy behind the glass, so the glass area must be transparent in the delivered frames.
- The page also draws the room, menus, sign and Skip, and brings the colour into the galaxy. Nothing in the film may depend on a particular galaxy.
- After the scene, students open and close the doors every day, so the movement must also work backwards.

## Our timing, as a starting point
Lock rings 0.7 to 3.6 s, bars draw back 4.0, doors part 4.6 to 7.9, grey galaxy held to 9.2, finished arm lights to 10.9, card at 12.3.

## Clean starting pictures (no menus, sign, cards or plinth names)
The first three are 1920 x 1080 and cover exactly the film area above, so they lie on top of each other.
- `start-doors-shut.png`: the doors shut, at rest before anything moves, with the three-ring lock.
- `end-window-open.png`: the doors gone, showing the window frame and glass with the grey galaxy behind. The galaxy is an example: each student's own is drawn by the page.
- `end-window-open-clear.png`: the same, with the glass area fully transparent (the glass reflections are left out too).
- `room-clean.png`: the whole laptop room with the doors shut, for context. 2940 x 1680, twice the page's size. The lettering on the wall plaques and poster is part of the room.

The octagon above is the opening in the wall. Our window frame sits inside it, so the see-through area in `end-window-open-clear.png` is smaller: x 161 to 1759, y 189 to 889 in the 1920 x 1080 picture, with cut corners of about 100.
