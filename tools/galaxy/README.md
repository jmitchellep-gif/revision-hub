# Galaxy arm map tools

Rebuild `mockups/lightkeeper/img/arm-map.png` and the arm spines + star spots in `galaxy-layout.js` from the painted galaxy.

All 8 arms are ONE logarithmic spiral rotated round the core (John, 17 Dec). Steps:
1. `seg_arms.py` / `refine_arms.py` – rough colour tracing (only used to seed the fit and each arm's outer reach).
2. `fit.py` – fit the shared spiral (centre, tilt, pitch, one phase per arm) → `spiral.npy`.
3. `border.py` – move each border between neighbouring arms to where the painted colour changes, per radius, smoothed → `borders.npy`.
4. `gen3.py` – write `arm-map.png` (R = arm × 28, G = progress along the arm × 255, B = soft alpha × 255; alpha also follows the painting's brightness, so dark lanes stay unlit) and `layout3.json` (spines down the middle of each arm, stars kept in order and inside their own arm). Also draws an outline check picture.

Needs numpy, scipy, scikit-image, Pillow. Paths inside point at a scratch folder; edit before running.

## Which topic sits on which arm (John, 26 Dec)

The biggest topics now have the longest arms. The painted arms keep their numbers from the tracing above; topic t sits on painted arm ((t+1) mod 8) + 1, so the clockwise order of topics is unchanged:
Forces 3 (long blue arm, right), Electricity 4, Waves 5, Energy 6, Matter 7 (long teal arm, left), Magnetism 8, Radioactivity 1, Astrophysics 2.
`galaxy-layout.js` ARMS and STAR_XY are already in topic order, `arm-map.png` R is relabelled to topic numbers, and `--arm1..8` in tokens.css are each topic's painted colour. If the tracing is ever rerun, apply the same turn by two before writing those three.
