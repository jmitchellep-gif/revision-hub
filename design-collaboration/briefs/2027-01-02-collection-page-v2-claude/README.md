# Collection pop-up, version 2 (2 Jan 2027)

Clickable mock-up for John, laptop only. Not on the real site. Round 1 stays at `../2027-01-02-collection-page-claude/`.

Open `index.html#home=1` or `#home=2` (the Home picture: click Collection, a book on the shelf or a card in the album), or `#look=1&v=main`.
The grey strip under the mock-up is for John only: it swaps the version. Stills are in `stills/`; the message for ChatGPT is `../2027-01-02-collection-page-chatgpt-brief.md`.

- Version 1, case then wall: the lit display case shows everything; opening one thing moves to the gallery wall with its neighbours, named, either side.
- Version 2, one room: everything on one wall; the thing you pick comes out of its row and leaves its name in the gap; picking another puts it back.

From John, 2 Jan: page arrows close to the book and unlike the way to other books; no full cover for books not found; top labels Books, Cards, Artefacts; the word Collection opens a main page with everything; only one side of a card at a time; the ribbon only on the opening page of the extract.
John, 2 Jan, 1:07 PM: no "Not found yet" on covers; muted only, and hover says it is not found or how to find it (applied to cards too).
John, 2 Jan, 1:09 to 1:10 PM: grey covers for books not found; artefacts were slightly too big and overlapped (now smaller, with the topic on each plinth); otherwise the page looks good; it goes to ChatGPT for improvements.
Ours: the two versions, "Return" goes back to where you came from, left and right arrow keys turn pages while a book is open.

Cards: the finished faces from rewards.js (front, back, thumb), since the evening of 2 Jan. Stand-ins: artefacts, case and wall. `source/case.py` (Blender) draws the case and wall, `source/ribbon.py` makes the pages with and without the ribbon (`img/spread/`).
The live book page (`book-open.html`) still shows the ribbon on every page: pass on once John has settled it.
