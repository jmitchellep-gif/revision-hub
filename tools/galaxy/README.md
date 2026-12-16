# Galaxy arm map tools

Rebuild `mockups/lightkeeper/img/arm-map.png` and the star spots in `galaxy-layout.js` from the painted galaxy.

1. `node dump.js` – dump the old arm centre-lines and star distances (`arms.json`).
2. `python3 seg_arms.py` – segment the painting into the 8 arms (colour distance + distance prior) → `masks.npy`.
3. `python3 refine_arms.py` – smooth, make masks exclusive, refine spines down the middle of each arm.
4. `python3 gen_arm_map.py` – write `arm-map.png` (R = arm × 28, G = progress along the arm × 255, B = soft alpha × 255) and `layout.json` (spines + star spots for `galaxy-layout.js`).

Needs numpy, scipy, scikit-image, Pillow. Paths inside the scripts point at a scratch folder; edit them before running.
