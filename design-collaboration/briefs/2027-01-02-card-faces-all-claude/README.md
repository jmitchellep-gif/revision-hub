# All the card sides, set in ChatGPT's frames (2 Jan 2027)

Not live. They wait for John. ChatGPT drew the frames and most portraits; Claude placed the words, photos and glimpses.

John, 2 Jan: a front should suggest what is on the back, not recreate it.

- `cards.js`: every word, photo and crop. `draw.js`: the layout of each side
- To run again: `1-frames.py` (empties ChatGPT's frames), serve the folder above `cards/` on 127.0.0.1:8123, `2-build.js` (makes every side in about 10 seconds), `3-sheets.py` (one sheet per set)
- All art has arrived: ChatGPT drew Sagan and Sarah Williams (2 Jan, evening)

Kept off GitHub, in the project files only: the 2026 back (Andrew McCarthy's picture, no permission yet), the 1957 back (Sputnik photo, source not traced), and the rocketry sheet, which shows both.

Known small points: the Bell Burnell portrait is a smaller file than the others, so it is slightly soft. The 2026 picture is soft because our copy is small. The V-2 photo crops off the base of the fins. Long photo credits are shortened on the card to the agencies; the full credits in `rewards.js` must still show on the website.

Iconic Photos fronts: John chose the line drawings (2 Jan, 8:30 PM). `-front.png` is the line drawing by Claude over the photo (`source/lines.js`), `-front-photo.png` the same close-up as a greyscale photo, `-front-muted.png` the muted version he passed over.

Rocketry fronts (2 Jan, 8:40 PM): one small line-drawn clue each on the flight path, in `source/clues.js`. They replace the small craft pictures.

Iconic fronts after ChatGPT's finished set arrived (2 Jan, 10 PM): The Blue Marble is ChatGPT's drawing, enlarged to fill the circle with finer lines; Pluto was redrawn by Claude as packed ice blocks (`source/pluto-blocks.py`); the other six are Claude's. Sheet 3c shows ChatGPT's eight on the cards for comparison.
