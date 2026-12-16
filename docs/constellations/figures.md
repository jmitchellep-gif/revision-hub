# Sub-topic constellations: draft figures (16 Dec 2026)

Rule (decided): when every star in a sub-topic is Bright, thin lines join its stars into a named figure that stays for good. If a star in it later fades, the lines turn dashed until it is reviewed.

Source of truth: `mockups/lightkeeper/constellations.js` (shared by `map.html` and `chart.html`, so both views line up).
Preview: `mockups/lightkeeper/constellations.html` (switch Star chart / Colour galaxy; "All constellations" shows every figure as if earned). Either page also takes `?const=all`.

| Topic | Sub-topic | Stars | Figure |
|---|---|---|---|
| Forces | Movement and position | 4 | The Arrow |
| Forces | Forces, movement, shape and momentum | 8 | The Spring |
| Electricity | Energy and voltage in circuits | 7 | The Circuit |
| Electricity | Mains electricity | 2 + 2 faint | The Plug |
| Waves | Properties of waves | 3 | The Wave |
| Waves | The electromagnetic spectrum | 2 + 2 faint | The Prism |
| Waves | Light and sound | 3 | The Bent Ray |
| Energy | Energy transfers | 4 | The Sankey |
| Energy | Work and power | 3 | The Ramp |
| Matter | Density and pressure | 4 | The Brick |
| Matter | Ideal gas molecules | 4 | The Wanderer |
| Magnetism | Magnetism | 2 + 2 faint | The Horseshoe |
| Magnetism | Electromagnetism | 2 + 2 faint | The Compass |
| Magnetism | Electromagnetic induction | 2 + 2 faint | The Spark |
| Radioactivity | Radioactivity | 6 | The Nucleus |
| Radioactivity | Fission and fusion | 3 + 1 faint | The Split |
| Astrophysics | Motion in the universe | 4 | The Comet |
| Astrophysics | Stellar evolution | 2 + 3 faint | The Lantern |

Layout changes that come with the figures:
- Each sub-topic's stars draw together into a compact cluster on their arm (kept off the crowded core and clear of the arm-tip titles).
- "Scalars and vectors" (S1) moves from the start of the Forces arm to join its own sub-topic, after "Movement and position".
- 2-star sub-topics use faint unnamed field stars to complete the figure, as real constellations do. They are not clickable and carry no data.
- Lines are thin white (no gold: gold means every lab at 10/10). Earned figures are kept in `localStorage` `lk-const` for the mock-up.
