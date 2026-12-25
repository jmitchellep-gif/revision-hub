"""Takes the shared Physics Labs code out of the Forces Lab, so new labs look and work the same way.

    python3 tools/labs/make_core.py

Reads  mockups/lightkeeper/sims/forces-lab.html (one self-contained file, left as it is)
Writes mockups/lightkeeper/sims/core/labs.css and labs.js. Never edit those two by hand: change the Forces Lab or this file, then run it again.

A new lab page sets window.LAB_DEF before loading core/labs.js, loads its section files, then calls labStart([section ids in order]).
See sims/electricity-lab.html and sims/electricity/current-voltage.js.
"""
import re
from pathlib import Path

SIMS = Path(__file__).resolve().parents[2] / "mockups/lightkeeper/sims"
src = (SIMS / "forces-lab.html").read_text(encoding="utf-8")


def between(a, b, start=0):
    i = src.index(a, start)
    return src[i:src.index(b, i)]


def swap(text, old, new, count=1):
    assert text.count(old) == count, (text.count(old), old[:80])
    return text.replace(old, new)


css = between("<style>", "</style>")[len("<style>"):]
css += "\n" + between("<style>.backstar", "</style>")[len("<style>"):] + "\n"

js = between("/* ===== Physics Labs: core =====", "/* ===================== Tab: Motion graphs")
js = re.sub(r"const LAB = \{id:'forces'.*?\};", "const LAB = window.LAB_DEF; /* {id, title, version, topic, starsOf} */", js, count=1)
js = re.sub(r"const QLET = \{.*?\};", "const QLET = LAB.letters;", js, count=1)
js = re.sub(r"const STARS_OF = \{.*?\}\};", "const STARS_OF = LAB.starsOf;", js, count=1, flags=re.S)
js = re.sub(r"const ph = \['S66'.*?a\.filter\(astro\)\); \}",
            "const only = LAB.physicsOnly || [];\n"
            "  COSMOS_LAB.save(LAB.topic, c.set.map((q, i) => ({star:starOf(app.sim.id, q), ok:!!(c.res && c.res[i])})).filter(x => x.star && !(app.dbl && only.includes(x.star)))); }",
            js, count=1, flags=re.S)
js = re.sub(r"const TEACH = \{.*?\n\};", "const TEACH = {}; /* {section: {step number: text}}, filled in by each section */", js, count=1, flags=re.S)
# the side panel never shrinks its text below 16 px, and fits again once the fonts have loaded
js = swap(js, "while(z > .8 + 1e-9 && fitOver(bar))", "while(z > 1 + 1e-9 && fitOver(bar))", 2)
js = swap(js, "  addEventListener('resize', () => { for(const b of [$('#learnbar')", "  document.fonts.ready.then(() => dispatchEvent(new Event('resize')));\n  addEventListener('resize', () => { for(const b of [$('#learnbar')")
# the shared code keeps its own number format; only the Forces Lab writes 1000 and 10 000 itself
js = re.sub(r"const fmt = \(v, d=0\) => \{.*?\}; \};|const fmt = \(v, d=0\) => \{.*?; \};", "const fmt = (v, d=0) => Number(v).toLocaleString('en-GB', {minimumFractionDigits:d, maximumFractionDigits:d});", js, count=1)
js = swap(js, "txt(title, x + 12, y + 14, {size:11.5,", "txt(title, x + 12, y + 17, {size:15,")
for gone in ("'forces', a", "motion:{S2", "Speed</b> is"):
    assert gone not in js, gone
# a lab with lookFirst does the lab part, then looks, then answers (the Radioactivity Lab's order), with no teaching card first
js = swap(js, "const tStep = st => !!(st &&", "const tStep = st => !!(!LAB.lookFirst && st &&")
js = js.replace("Forces Lab v11: Learn teaches first", "Learn teaches first").replace("Forces Lab: shared drawing", "Shared drawing")

# Key words, Common mistakes and Exam notes: the three buttons under every section's cards
style = between("{ const st = document.createElement('style'); st.textContent = `\n#fbdCard", "/* ---------- force diagram")
x9 = between("function x9Open(kind)", "/* Newton's law tags on the cards")
x9 = re.sub(r"\n    if\(s\.id === 'fall'\).*?\n    else \{ const cur = .*?; body = ", "\n    { const cur = -1; body = ", x9, count=1, flags=re.S)
assert "stgList" not in x9 and "liftStage" not in x9
js += ("/* ===== Key words, Common mistakes, Exam notes: each section fills in KW9, CM9 and EN9 under its own id ===== */\n"
       "const DEF9 = {}, KW9 = {}, CM9 = {}, EN9 = {};\n" + style + x9 +
       "{ const ich = infoCardsHTML; infoCardsHTML = (...a) => ich(...a) + XROW9; }\n")

js += r"""
/* ===== start: order = section ids, top to bottom ===== */
function labStart(order){
  SIMS.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const snd = store('sound'); app.sound = snd == null ? true : !!snd; app.dbl = !!store('dbl'); renderTop();
  const id = store('sim'), list = visibleSims(); new ResizeObserver(resize).observe($('#wrap'));
  selectSim(list.find(s => s.id === id) || list[0]); requestAnimationFrame(frame);
  /* open at a section and mode from a star page: electricity-lab.html#sim=iv&mode=learn&from=S16 */
  const go = () => { const h = new URLSearchParams(location.hash.slice(1)), sim = visibleSims().find(x => x.id === h.get('sim')), mode = h.get('mode'), from = h.get('from');
    if(sim && sim !== app.sim) selectSim(sim);
    if(sim && mode && mode !== app.mode){ const b = document.querySelector('#modeSeg [data-mode="' + mode + '"]'); if(b) b.click(); }
    const st = (window.LK_STARS_ALL || []).find(x => x.id === from), bk = $('#backStar');
    if(st){ bk.href = '../topic/' + LAB.topic + '.html#' + from; bk.title = 'Back to ' + st.n; bk.querySelector('span').textContent = st.n; bk.classList.remove('hidden'); } };
  go(); addEventListener('hashchange', go); }
"""
note = "Made by tools/labs/make_core.py from forces-lab.html. Don't edit by hand."
(SIMS / "core").mkdir(exist_ok=True)
(SIMS / "core/labs.css").write_text(f"/* {note} */\n{css}", encoding="utf-8")
(SIMS / "core/labs.js").write_text(f"/* {note} */\n{js}", encoding="utf-8")
print("labs.css", len(css) // 1024, "KB; labs.js", len(js) // 1024, "KB")
