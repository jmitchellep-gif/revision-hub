# Galaxy arm map tools

Rebuild `mockups/lightkeeper/img/arm-map.png` and the arm spines + star spots in `galaxy-layout.js` from the painted galaxy.

All 8 arms are ONE logarithmic spiral rotated round the core (John, 17 Dec). Steps:
1. `seg_arms.py` / `refine_arms.py` – rough colour tracing (only used to seed the fit and each arm's outer reach).
2. `fit.py` – fit the shared spiral (centre, tilt, pitch, one phase per arm) → `spiral.npy`.
3. `border.py` – move each border between neighbouring arms to where the painted colour changes, per radius, smoothed → `borders.npy`.
4. `gen3.py` – write `arm-map.png` (R = arm × 28, G = progress along the arm × 255, B = soft alpha × 255; alpha also follows the painting's brightness, so dark lanes stay unlit) and `layout3.json` (spines down the middle of each arm, stars kept in order and inside their own arm). Also draws an outline check picture.

Needs numpy, scipy, scikit-image, Pillow. Paths inside point at a scratch folder; edit before running.
