# Skill ladders: all 15 topics of the 4 core skills (draft, 16 Dec 2026)

Copy of the "Skill ladders" tab: https://claude.ai/artifact/4XvHbxJCKqaGNwV9zpKqVX#8853243e-d8cb
Each rung: Rule, How to, Recognise, Spot the error, Do it; Learn route + Test. Graph skills 7-10 are in docs/core-skills-plan.md. Students see FOUR skills (John, 16 Dec): S1 Calculations (topics 1-6), S2 Data and graphs (7-10), S3 Practical skills (13-14), S4 Exam technique (11, 12, 15). Topic and rung numbers below are unchanged.
Skill spec points (S1.1-S4.9, 48) for confidence ratings: data/skill-spec-points.csv; old codes: data/skill-spec-points-old-to-new.csv.
Format: rung | what students do | error to spot | level.

How rungs get harder (John, 16 Dec: difficulty must visibly rise): each rung turns up one of three dials:
1 Steps (one, two, several); 2 Support (told what to do, then worded question, then spotting it's needed);
3 Context (familiar, exam-style, unfamiliar). Mk I turns one dial at a time; Mk III turns all three.

## Maths (routine for every calculation: convert to SI, write the equation, substitute, rearrange)

### 1 Equation-sheet symbols and units
- 1.1 What the symbol means (v, u, a, s, rho, lambda, f, Q) | u as "unknown", s as seconds | Mk I
- 1.2 SI unit of each quantity | mass in g, energy in W | Mk I
- 1.3 Find the equation linking named quantities | equation with two unknowns | Mk I
- 1.4 Choose from a worded question: label givens, pick equation with one unknown | diameter for radius, total for change | Mk II
- 1.5 Derived units (N, Pa, J/kg C, unit of a gradient) | m/s^2 written m/s | Mk II
- 1.6 Chain two equations | stopping after the first | Mk III

### 2 Substituting and calculating
- 2.1 Write, substitute, calculate | numbers with no equation | Mk I
- 2.2 Units on the answer | no unit | Mk I
- 2.3 Calculator: squares, roots, brackets, x10^x key | not squaring in 1/2mv^2 | Mk I
- 2.4 Percentages and ratios, incl. efficiency (spec Maths 1C) | efficiency over 100% or in J | Mk I
- 2.5 Areas of rectangles and triangles; surface area and volume of cubes/cuboids (Maths 5C) | wrong face counted | Mk II
- 2.6 sin and sin^-1 in degrees (Maths 1E) | dividing angles not sines | Mk II
- 2.7 Carry a value through 2-3 steps | rounding mid-way | Mk II
- 2.8 A change, not a final value | final temp for a rise | Mk II
- 2.9 Signs and directions (momentum) | ignoring sign | Mk III
- 2.10 "What does this show?" | number with no conclusion | Mk III

### 3 Rearranging
- 3.1 Two quantities multiplied (V = IR, F = ma) | dividing wrong way | Mk I
- 3.2 Substitute first, then rearrange | letters rearranged wrongly | Mk I
- 3.3 Fractions (rho = m/V, P = E/t) | V = rho m | Mk II
- 3.4 Squares and roots (KE, v^2 = u^2 + 2as) | missing square root | Mk II
- 3.5 Ratios (transformer, unknown on top) | ratio upside down | Mk II
- 3.6 Brackets and minus signs (a = (v - u)/t) | subtracting before multiplying | Mk III

### 4 Prefixes and conversions (most Mk II practice: units are the top maths error)
Spec lists no prefixes. John (16 Dec): keep giga and nano, to show the steps of 10^3. A GHz conversion carried its own
mark on one 1P paper; nano appears only in red-shift ratios (units cancel). Rungs ordered so difficulty rises.
- 4.1 The ladder of thousands: n, u, m, k, M, G on a 10^3 ladder; c the odd one (10^-2) | milli read as mega | Mk I
- 4.2 One step up (multiply): km, MJ, GHz to base unit | GHz left as Hz | Mk I
- 4.3 One step down (divide): mA, cm; g to kg | g used as kg | Mk I
- 4.4 Convert, then substitute | kV left in P = IV | Mk II
- 4.5 Time (min, h, days to s) and C to K | hours x60 | Mk II
- 4.6 Answer in the unit asked | J when kJ asked | Mk II
- 4.7 Two conversions in one question (oscilloscope ms/div then f = 1/T; nm in red-shift cancels) | timebase left in ms | Mk III
- 4.8 Area and volume (cm^2 to m^2 x10^-4, cm^3 to m^3 x10^-6) | cm^3 to m^3 by /100 | Mk III

### 5 Standard form
- 5.1 Read and write | 3.2x10^-3 as 0.32 | Mk I
- 5.2 Calculator entry | x10^ typed as multiply | Mk I
- 5.3 Prefixes as powers | power of ten off by three | Mk II
- 5.4 Estimate without a calculator; sense-check order of magnitude (Maths 1D, 2I) | absurd value accepted | Mk II
- 5.5 Very big and very small (astro, nm, days) | nm left in | Mk III

### 6 Significant figures and rounding
Extra figures are almost never penalised: in the question bank a mark depends on precision in ~55 of ~2,200 parts
(28 show-that, 17 where the question states the figures, 7 means of data, 3 other). Default rule: at least 3 s.f.
(not decimal places, which fail for small numbers: 0.0035 to 2 d.p. = 0.00).
- 6.1 Count significant figures incl. zeros | 0.0350 as 4 s.f. | Mk I
- 6.2 Default: at least 3 s.f., never round mid-way | small value rounded to 0.00 | Mk I
- 6.3 Follow the instruction (2 s.f., 3 s.f.): its own mark | instruction ignored | Mk I
- 6.4 Show that: working + at least one more figure than printed | only the printed value | Mk II
- 6.5 Means of data to the same d.p. as the readings | extra d.p. on a mean | Mk II
- 6.6 Readings to instrument resolution | 12 cm from mm ruler | Mk III

## Exam and practical

### 11 Command words (all 27 in Issue 4 Appendix 5; hint in Learn only, never in Tests)
- 11.1 State, Give, Name, Identify, Which | paragraph for one word | Mk I
- 11.2 Calculate, Determine, Estimate, Show that | no working | Mk I
- 11.3 Draw, Sketch, Plot, Complete, Add/Label (Plot = scale + best fit; Sketch = no scale) | sketch scaled, plot with no line | Mk I
- 11.4 Describe or explain | the wrong one | Mk I
- 11.5 Instructions in the question ("use ideas about forces", "analyse the data to explain") | ignored | Mk II
- 11.6 Suggest, Predict, Justify, Give a reason | no physics | Mk II
- 11.7 Deduce, Comment on, Discuss, Evaluate, Design | one side; cost as an energy point | Mk III

### 12 Explanations and extended answers
- 12.1 One idea per mark | one idea for 2 marks | Mk I
- 12.2 Link the steps (so, because) | unlinked facts | Mk I
- 12.3 Compare properly (both things) | only one described | Mk II
- 12.4 Don't repeat the question | question restated | Mk II
- 12.5 Common confusions (motor/induction, moment/momentum, current used up) | the confusion | Mk II
- 12.6 Plan a 6-mark answer | logic out of order | Mk III
- 12.7 Mark it like an examiner (links to exam question hub) | credit for a hinted point | Mk III

### 13 Variables and planning
- 13.1 IV, DV, control from a description | swapped | Mk I
- 13.2 Specific controls | "fair test" | Mk I
- 13.3 Results tables: IV first, units in headings only | units in cells | Mk I
- 13.4 Repeats: mean + anomalies | "repeat" alone | Mk II
- 13.5 Write a method: instrument, what, how, order | what not how | Mk II
- 13.6 Safety: specific hazard + matching precaution | vague 'be careful', lab coat | Mk II
- 13.7 Improve: change the quantity being found | bald repeat and average | Mk III
- 13.8 Plan a named practical (6 marks) | recalled not done | Mk III

### 14 Measuring well
- 14.1 Name the instrument | "a scale" | Mk I
- 14.2 Ammeter series, voltmeter parallel | voltmeter in series | Mk I
- 14.3 Read to the resolution | wrong precision | Mk I
- 14.4 Angles from the normal | from the surface | Mk II
- 14.5 Measure many, divide | one swing timed | Mk II
- 14.6 Say exactly how (eye level, fixed marker) | "human error", "avoid parallax" | Mk II
- 14.7 Zero error, accuracy vs precision, reliability and validity (AO3) | mixed up | Mk III
- 14.8 Uncertainty = half the range | whole range | Mk III

### 15 Precise language (John, 16 Dec: 15th skill, builds the radio dish)
Precise wording: 318 of 1,694 named examiner errors. Most common in examiner comments: vague size words, vague answers
(pollution, cost, harm, human error, fair test), vibration not linked to direction of travel, electrons/current for charge,
missing comparison words, wrong store names, "heat" for energy/IR. Frame for every rung: "as X increases, Y increases/decreases".
- 15.1 Increase/decrease frame | "it goes up" | Mk I
- 15.2 Name the quantity (volume, mass, density, acceleration) | "bigger", "higher speed of acceleration" | Mk I
- 15.3 Comparison words with both things named | "it is hot" | Mk I
- 15.4 Rate words ("at a decreasing rate", constant gradient) | direction with no rate | Mk II
- 15.5 Word pairs (weight/gravity, nucleus/atom, induced voltage/current, mass/weight, charge/electrons, contamination/irradiation) | wrong one | Mk II
- 15.6 Phrases that earn marks (stores + transferred to surroundings; collisions with the walls, more frequent; oscillation direction vs energy transfer; activity halves) | "heat lost" | Mk II
- 15.7 Replace the vague word | bald "pollution" | Mk III
- 15.8 Rewrite a whole answer precisely | one vague word kept | Mk III

## Spec check (Issue 4, Sept 2024)
Maths appendix + experimental skills: 35 of 37 covered (left out: 2E sampling, 5B 2D/3D drawings - no physics use).
All 27 command words covered by skill 11. Beyond spec (examiner-backed): S4.4-S4.6 explanations, S4.8-S4.9 wording, half-range uncertainty.
