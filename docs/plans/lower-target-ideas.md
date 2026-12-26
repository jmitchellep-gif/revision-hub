# Key ideas for students with a target of 5 or below (agreed 26 Dec 2026)

**Status:** John agreed both lists and the rule, 26 Dec 2026 ("conceptually this is good... Let's build this in"). The planner reads them from `mockups/student/idea-groups.js`. The version he reads, with reasons and limits: https://claude.ai/artifact/LqoZWC5vXvLjPjNA9UEGqP

John, 26 Dec: some topics "a student needs to know very, very well", others "don't come up often enough for us to be concerned about".

**Double Award comes first** (John, 26 Dec): a student with a target of 4 or 5 is more likely to be on Double Award than separate physics.

**The rule it needs (replaces rule 1, and the order in rules 3 and 13, for these students only):** the first group comes first, and each idea comes back until 8 out of 10, with no more than three part-learned at once; reviews go to this group first. The second group gets one pass, moving on at 5 out of 10, easier exam questions first. The third is suggested only when the rest is done, but stays open on the Map and in a school test.

**How it was sorted:** `tools/student/plan-trial/groups.js`, released papers only. **Trial:** `compare-groups.js` in the same folder. First-group ideas known well by 25 May, agreed rules then three groups: 1 h a week 7 and 12, 2 h 9 and 17, Double Award 1 h 7 and 12, 2 h 9 and 15. Easier marks barely change (43% and 43%, 48% and 52%, 45% and 48%).

**The live planner** (a24be62, 26 Dec; weaker student, 8 runs, weak points recorded). First-group ideas known well, then ideas covered:

| Time each week | Double Award | Separate physics |
|---|---|---|
| 1 h (3 × 20 min) | 12 of 18, 16 | 12 of 22, 16 |
| 1 h 20 (4 × 20 min) | 14, 23 | 15, 22 |
| 1 h 20 (2 × 40 min) | 13, 17 | 10, 18 |
| 2 h (3 × 40 min) | 17, 30 | 18, 29 |
| 3 h (3 × 60 min) | 16, 49 | 19, 52 |

The first live version (70ef111) gave 10 and 11 at 2 h, fewer than at 1 h: in the last four weeks 40-minute sessions filled with mixed exam questions and the main ideas faded. Protecting them costs about 5 ideas covered at 2 h and gains about 2 points of easier marks. Short, frequent sessions suit these students better.

**November 2025 papers (added to the site 26 Dec, after John was sent the lists):** counting them too would move only ideas sitting on a cut-off: Stopping distances up to Worth a go on both lists, and Fission down to Leave until last for Double Award. The lists below are the ones John agreed; `groups.js` now prints the newer count.

## Double Award (Paper 1P only)

**Know very well:** S2 Speed; S4 Acceleration; S5 Velocity-time graphs; S8 Force, mass and acceleration (F = ma); S13 Charge, current, a.c. and d.c.; S15 Resistance and V = IR; S20 Heating effect, power and energy; S22 Wave basics; S23 Wave equations; S28 Refraction and refractive index; S29 Total internal reflection; S30 Energy stores and conservation; S35 GPE and KE; S40 Pressure in liquids and gases; S44 Gas laws; S51 Atoms and isotopes; S52 Alpha, beta, gamma and detection; S55 Activity and half-life

**Worth a go:** S3 Distance-time graphs; S6 Types of force and friction; S7 Resultant force; S9 Weight and gravitational field strength; S14 Voltage and energy; S16 I-V graphs; S18 Series circuits; S19 Parallel circuits and junctions; S24 Doppler, reflection and refraction; S25 The EM spectrum; S26 Uses and dangers of EM waves; S27 Light, sound and ray diagrams; S31 Efficiency and Sankey diagrams; S32 Conduction, convection and radiation; S33 Radiation and insulation; S34 Work done; S37 Density; S39 Pressure; S42 Absolute zero and the Kelvin scale; S46 Magnetic field patterns; S48 The motor effect; S53 Nuclear equations; S56 Uses and dangers; S57 Fission; S58 Chain reactions and reactors; S62 Orbits; S63 Orbital speed; S64 Star colour and temperature; S65 Life cycles of stars

**Leave until last:** S1 Scalars and vectors; S10 Falling objects and terminal velocity; S11 Stopping distances; S12 Stretching and Hooke's law; S17 LDRs and thermistors; S21 Mains safety; S36 Power; S38 Measuring density (practical); S41 Gas molecules and pressure; S43 Temperature and molecular speed; S45 Magnets and materials; S47 Magnetic field of a current; S49 Induced voltage; S50 Generators; S59 Fusion; S60 Galaxies and the universe; S61 Gravity on other worlds

## Separate physics

**Know very well:** S2 Speed; S4 Acceleration; S5 Velocity-time graphs; S8 Force, mass and acceleration (F = ma); S66 Momentum; S69 Moments; S13 Charge, current, a.c. and d.c.; S15 Resistance and V = IR; S20 Heating effect, power and energy; S22 Wave basics; S23 Wave equations; S28 Refraction and refractive index; S29 Total internal reflection; S30 Energy stores and conservation; S35 GPE and KE; S36 Power; S40 Pressure in liquids and gases; S77 Specific heat capacity; S79 Transformers; S51 Atoms and isotopes; S52 Alpha, beta, gamma and detection; S55 Activity and half-life

**Worth a go:** S3 Distance-time graphs; S6 Types of force and friction; S7 Resultant force; S9 Weight and gravitational field strength; S12 Stretching and Hooke's law; S67 Momentum and safety; S14 Voltage and energy; S16 I-V graphs; S18 Series circuits; S19 Parallel circuits and junctions; S70 Charging by friction; S71 Forces between charges; S24 Doppler, reflection and refraction; S25 The EM spectrum; S26 Uses and dangers of EM waves; S27 Light, sound and ray diagrams; S73 Sound and hearing; S74 Oscilloscope traces; S31 Efficiency and Sankey diagrams; S32 Conduction, convection and radiation; S33 Radiation and insulation; S34 Work done; S75 Power stations; S37 Density; S38 Measuring density (practical); S39 Pressure; S76 Changes of state; S42 Absolute zero and the Kelvin scale; S44 Gas laws; S46 Magnetic field patterns; S78 Electromagnets and fields; S48 The motor effect; S53 Nuclear equations; S56 Uses and dangers; S57 Fission; S58 Chain reactions and reactors; S59 Fusion; S62 Orbits; S63 Orbital speed; S64 Star colour and temperature; S65 Life cycles of stars; S80 Absolute magnitude and the HR diagram; S81 Red-shift; S82 The Big Bang

**Leave until last:** S1 Scalars and vectors; S10 Falling objects and terminal velocity; S11 Stopping distances; S68 Newton's third law; S17 LDRs and thermistors; S21 Mains safety; S72 Static: dangers and uses; S41 Gas molecules and pressure; S43 Temperature and molecular speed; S45 Magnets and materials; S47 Magnetic field of a current; S49 Induced voltage; S50 Generators; S60 Galaxies and the universe; S61 Gravity on other worlds
