"""Copies the labs' look (its fonts and "mission" colours) out of core/labs.js, for the lab page that has no simulation.

    python3 tools/labs/star_look.py

Writes mockups/lightkeeper/sims/star-lab/look.css. Run it after make_core.py if the look changes. Never edit look.css by hand.
"""
import json
import re
from pathlib import Path

SIMS = Path(__file__).resolve().parents[2] / "mockups/lightkeeper/sims"
js = (SIMS / "core/labs.js").read_text(encoding="utf-8")
text = re.search(r"st\.textContent = '((?:[^'\\]|\\.)*)'", js, re.S).group(1)
css = json.loads('"' + text.replace("\\'", "'").replace('"', '\\"') + '"')
keep = [r for r in css.split("\n") if "Barlow Condensed Lab" in r or "[data-look=mission]" in r or r.startswith(".rail")]
assert len([r for r in keep if r.startswith("@font-face")]) == 2 and any("--card:" in r for r in keep)
# the font has the powers 1, 2 and 3 but not the rest: leave them all to the next font, so 10⁸ and 10³ match
keep = [r.replace("{", "{unicode-range:U+0-B1,U+B4-B8,U+BA-206F,U+20A0-10FFFF;", 1) if r.startswith("@font-face") else r for r in keep]
(SIMS / "star-lab/look.css").write_text("/* Made by tools/labs/star_look.py from core/labs.js. Don't edit by hand. */\n" + "\n".join(keep) + "\n", encoding="utf-8")
