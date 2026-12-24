# Revision hub

**Start with [HANDOVER.md](HANDOVER.md)**: the current overview, decisions, status and plans (16 Dec 2026).

**How the site works:** [docs/site-concept.md](docs/site-concept.md) covers stars, pathways, game mode and rewards.

A GCSE physics revision hub for Pearson Edexcel International GCSE Physics (4PH1), Double Award. The live hub is a Google Apps Script web app on a Google Sheet. For now, its code history is kept on the teacher's own computer, not in this repository.

This repository holds the design mock-ups. They use made-up student data only.

## mockups/lightkeeper

The site mock-ups (the folder name is historical; the working name is Cosmos). They use the real 4PH1 spec points and made-up students only. HANDOVER.md has the full file map.

- `home-7.html` is the Home with story mode on; with story mode off, Home is the student dashboard, `mockups/student/dashboard.html` (`home-plain.html` forwards to it).
- `chart.html` is the pre-launch star chart; `map.html` is the colour galaxy after launch.
- `rocket.html` is the rocket build and launch; `moment.html` holds the opening and shutters moments.
- `topic/radioactivity.html` is the first topic, star by star; `questions/` holds the Star check pool and marking engine.
- `index.html` is the earlier full dashboard (v2), kept for its Observatory and tool chest views.
- `student.js` holds the demo students (`?student=new|discovering|halfway|ready`) and the Demo tab.
- `data.js` is built from `data/master-spec-points.csv` by `python3 src/gen.py`.
- Images in `img/` include NASA images (credit: NASA, STScI, Caltech/IPAC).

To view it, serve the repository root and open `index.html`:

    python3 -m http.server 8000

Old Home versions and the first dashboard build were removed on 16 Dec 2026; git history keeps them.

## data/master-spec-points.csv

The master spec-point list for biology (4BI1), chemistry (4CH1) and physics (4PH1): 553 statements in all, with Double Award and paper flags. Every statement has an ID that is unique across the three subjects, such as P7.13. It was taken from Pearson's current specifications (Issue 3 or 4, September 2024).

Design and review notes are in the project's design doc, in the "Mock-up strategy" and "Graphics and unlocks" tabs.
