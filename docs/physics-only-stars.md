# Physics-only spec points: 17 extra stars for 4PH1

Strand 1. Proposed Thu 17 Dec 2026; **agreed by John Mon 21 Dec and built** (ids S66 to S82, `route: "4PH1"` in `mockups/lightkeeper/stars.js`). The 65 stars in `mockups/lightkeeper/stars.js` cover the points both routes share. 48 Physics-only points (4PH1, not in Double Award 4SD0) and 8 unit points have no star, so about 490 released exam parts have nowhere to live (counts from `data/exam/parts_index.csv`, primary tag only).

**Proposal:** 17 extra stars, shown only on the 4PH1 route, each placed on its own topic arm in spec order (for example Momentum sits just after F = ma on Forces). A 4SD0 student's arm simply has fewer stars. 4PH1 total: 82 stars (81 since 23 Dec, when S54 joined S52).

| Arm | Star | Spec points | Exam parts |
| --- | --- | --- | --- |
| Forces | S66 Momentum | P1.25, P1.27 | 37 |
| Forces | S67 Momentum and safety | P1.26, P1.28 | 16 |
| Forces | S68 Newton's third law | P1.29 | 11 |
| Forces | S69 Moments | P1.30, P1.31, P1.32, P1.33 | 51 |
| Electricity | S70 Charging by friction | P2.22, P2.23, P2.24 | 27 |
| Electricity | S71 Forces between charges | P2.25, P2.26 | 23 |
| Electricity | S72 Static: dangers and uses | P2.27, P2.28 | 9 |
| Waves | S73 Sound and hearing | P3.24, P3.25 | 35 |
| Waves | S74 Oscilloscope traces | P3.26, P3.27, P3.28, P3.29 | 34 |
| Energy | S75 Power stations | P4.18, P4.19 | 33 |
| Solids, liquids and gases | S76 Changes of state | P5.8, P5.9, P5.10, P5.11 | 41 |
| Solids, liquids and gases | S77 Specific heat capacity | P5.12, P5.13, P5.14 | 32 |
| Magnetism | S78 Electromagnets and fields | P6.9, P6.10, P6.11 | 24 |
| Magnetism | S79 Transformers | P6.17, P6.18, P6.19, P6.20 | 53 |
| Astrophysics | S80 Absolute magnitude and the HR diagram | P8.11, P8.12 | 29 |
| Astrophysics | S81 Red-shift | P8.15, P8.16, P8.17 | 23 |
| Astrophysics | S82 The Big Bang | P8.13, P8.14, P8.18 | 15 |

**Unit points** (P1.1, P1.2, P2.1, P3.1, P4.1, P5.1, P5.2, P6.1, P7.1, P8.1; 7 exam parts): proposed home is the Calculations core skill (units and prefixes), not a star.

**To check:** the master spec list marks P5.8 to P5.14 (changes of state, specific heat capacity) as not in Double Award; worth a glance against the 4SD0 spec before building.

**What changed (21 Dec):** `stars.js` adds the 17 stars and filters by route (`LK_STARS` = this route, `LK_STARS_ALL` = all 82; Double Award also drops Physics-only points from `LK.points`); `data.js` now holds all 195 Physics points (`src/gen.py` appends the 56 Physics-only ones with no sample evidence, so shared points are unchanged); `galaxy-layout.js` re-spaces an arm evenly along its traced ridge when it has Physics-only stars (Double Award arms keep their traced spots); demo students cover all 82 stars. Still to do elsewhere: `stars.js` (route field on each star), star positions in `galaxy-layout.js`, `map.html` and `chart.html` (route filter), demo students' star strings in `student.js`, Home plinth counts, the Radioactivity-style star pages for the new stars (strand 3), exam parts mapping (strand 4).
