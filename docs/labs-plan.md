# Simulation labs: order and plan

22 Dec 2026. John: "There are no other labs" (only Radioactivity, and Forces as a first draft), so the other six are built from scratch.
The order and the sections below are Claude's proposal. John has not agreed them yet.

Marks are the released exam marks tagged to each topic's stars in `data/exam/parts-per-star.csv`.

| Order | Lab | Marks | State | Why here |
|---|---|---|---|---|
| done | Radioactivity | 407 | Complete, results reach the star pages. The website uses John's version 39 (December 2026), with the website's own layout, marking and wording fixes added. His own copy is untouched | |
| done | Forces | 743 | John's first draft, corrected and linked to its 16 stars and two Astrophysics stars | |
| 1 | Electricity | 598 | Three sections built: Current and voltage (S15, S16), Series and parallel (S18, S19), Charge and energy (S13, S14, S20) | One circuit model serves seven stars |
| 2 | Waves | 641 | Not started | Most marks left, but needs several separate models |
| 3 | Energy resources and energy transfers | 555 | Not started | |
| 4 | Solids, liquids and gases | 545 | Not started | |
| 5 | Magnetism and electromagnetism | 424 | Not started | Transformers alone carry 125 marks |
| 6 | Astrophysics | 398 | Two stars covered by the Forces Lab | Fewest marks |

## Proposed sections

- **Electricity:** Current and voltage (S15, S16, built); Series and parallel circuits (S18, S19, built); Charge and energy (S13, S14, S20, built); LDRs and thermistors (S17); Static electricity (S70 to S72, Physics only); Mains safety (S21).
- **Waves:** Waves on a string and in a ripple tank (S22 to S24); Refraction and total internal reflection (S28, S29); Reflection and ray diagrams (S27); The electromagnetic spectrum (S25, S26); Sound and the oscilloscope (S73, S74).
- **Energy:** Energy stores and efficiency (S30, S31); Conduction, convection and radiation (S32, S33); Work, GPE, KE and power (S34 to S36); Power stations (S75).
- **Solids, liquids and gases:** Density (S37, S38); Pressure (S39, S40); Heating and changes of state (S76, S77); Gas laws (S41 to S44).
- **Magnetism:** Magnetic fields (S45 to S47, S78); The motor effect (S48); Induced voltage and generators (S49, S50); Transformers (S79).
- **Astrophysics:** Stars and the HR diagram (S64, S65, S80); Red-shift and the Big Bang (S81, S82); Galaxies and gravity on other worlds (S60, S61).

## How a lab is built

- `mockups/lightkeeper/sims/<topic>-lab.html` is a short page. The shared frame is `sims/core/labs.css` and `labs.js`.
- Those two files are generated from `forces-lab.html`. Never edit them: change the Forces Lab, then run `python3 tools/labs/make_core.py`.
- Each section is one file in `sims/<topic>/` with Explore, Learn (steps) and Check (questions). Every Check question names its star.
- `sims/lab-map.js` says which section each star page opens. `sims/lab-results.js` saves finished Check rounds to the star pages.
- `../live.js` is the first script in every lab page.
- Pictures are never made here. They go on `docs/IMAGES-TO-REPLACE.md`.

## Phones

- `sims/core/phone.css` and `phone.js` give every lab one column at 760 px wide or less: question or step, picture, controls, notes. Load `phone.js` last, before `labStart`.
- The numbers box (`roBox`) and the live graph (`miniGraph`) move to a strip above the picture. When a section has both, a switch picks one.
- A section that needs a taller picture on a phone gives `phoneH()` (or `tallOn()` in an Electricity section). Two panels side by side come from `eSplit`, which stacks them on a phone.
