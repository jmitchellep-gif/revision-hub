// Self-check for exam practice (strand 4): run before every push that touches the marking screen.
// Run: node tools/topic/check-exam.js [topic]   (with a server on :8765 serving mockups/lightkeeper)
//   e.g. (cd mockups/lightkeeper && python3 -m http.server 8765) &
// 1. No embargoed series (every 2026 series, "26xx": June and November 2026; Nov 2025 is allowed, John 29 Dec) in any exam data file.
// 2. At every settings-card width and a phone: no sideways scroll, no console errors, on the exam list,
//    a written part (commit, tick, Guided on and off, Done), a multiple-choice part and the topic review.
// 3. Guided off = tick boxes and Done only; Done stays one tap; the scheme never shows before commit.
// 4. Route 4SD0 never lists a Paper 2P part.
// Screenshots go to /tmp/exam-shots (or SHOTS=...).
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const TOPIC = process.argv[2] || "radioactivity";
const BASE = (process.env.BASE || "http://localhost:8765") + "/topic/" + TOPIC + ".html";
const SHOTS = process.env.SHOTS || "/tmp/exam-shots";
const SIZES = [[1470, 956], [1280, 700], [1180, 700], [390, 844]];
fs.mkdirSync(SHOTS, { recursive: true });

let fail = 0;
const bad = (m) => { fail++; console.log("FAIL", m); };

// 1. embargo
const dir = path.join(__dirname, "../../mockups/lightkeeper/topic");
for (const f of fs.readdirSync(dir).filter(f => /-exam\.js$/.test(f))) {
  const t = fs.readFileSync(path.join(dir, f), "utf8");
  if (/IG-PH-\dP-(26\d\d)/.test(t)) bad("embargoed paper in " + f);
}

(async () => {
  const browser = await chromium.launch();
  const data = await (async () => {
    const p = await browser.newPage(); await p.goto(BASE + "#map");
    const d = await p.evaluate(() => ({ exam: window.COSMOS_EXAM, stars: S.map(s => s.id) }));
    await p.close(); return d;
  })();
  // a written answer in the answer box (not one typed in boxes on the question: gaps, equations, tables)
  const inPlace = p => /complete the (sentences?|passage|table|(nuclear )?equation)|blank spaces?|in each (space|gap)|fill in|in the boxes/i.test(String(p.text).replace(/\[\[fig:[^\]]*\]\]/g, ""));
  const star = data.stars.find(s => data.exam.some(p => p.star === s && !p.opts.length && p.ms.length > 1 && p.type !== "sketch or draw" && !p.onpaper && !p.join && !inPlace(p)));
  const written = data.exam.find(p => p.star === star && !p.opts.length && p.ms.length > 1 && p.type !== "sketch or draw" && !p.onpaper && !p.join && !inPlace(p) && !p.ans) || data.exam.find(p => p.star === star && !p.opts.length && p.ms.length > 1 && p.type !== "sketch or draw" && !p.onpaper && !p.join && !inPlace(p));
  const mcq = data.exam.find(p => p.opts.length);
  for (const [w, h] of SIZES) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    // single questions keep their answers through a reload (sessionStorage, written as the page goes), so a check that
    // needs a fresh question reloads with a flag that clears the store before the page's own scripts run
    await page.addInitScript(() => { if (sessionStorage.getItem("cosmos-test-fresh")){ sessionStorage.clear(); Object.keys(localStorage).filter(k => /^lk-paper-now-|^lk-papers-open$/.test(k)).forEach(k => localStorage.removeItem(k)); } });
    const fresh = async () => { await page.evaluate(() => sessionStorage.setItem("cosmos-test-fresh", "1")); await page.reload(); };
    const errs = []; page.on("pageerror", e => errs.push(e.message)); page.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    await page.goto(BASE + "#map"); await page.evaluate(() => { localStorage.removeItem("lk-route"); localStorage.setItem("lk-guided", "on"); });
    const over = async (where) => {
      const o = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (o > 1) bad(`${w}px ${where}: page scrolls sideways by ${o}px`);
    };
    const shot = (n) => page.screenshot({ path: `${SHOTS}/${TOPIC}-${w}-${n}.png`, fullPage: false });

    await page.goto(BASE + "#" + star + "/exam"); await page.waitForSelector(".prow"); await over("exam list"); await shot("1-list");
    await page.goto(BASE + "#" + star + "/exam/" + encodeURIComponent(written.id)); await page.waitForSelector("[data-commit]");
    if (await page.$("ol.ms")) bad(`${w}px: mark scheme visible before commit`);
    await page.fill("[data-ans]", "A made-up answer about the " + (written.ms[0] || "").split(" ").slice(0, 4).join(" "));
    await page.click("[data-commit]"); await page.waitForTimeout(300); if (!(await page.$("ol.ms"))) { await shot("x-debug"); console.log(await page.evaluate(() => location.hash + " " + document.querySelector("#main").innerText.slice(0, 400))); }
    // Guided on
    await page.click("[data-tick='" + Math.max(0, written.ms.findIndex(m => /\(\d\)\s*$/.test(m))) + "']"); await over("marking, Guided on"); await shot("2-marking-guided");
    // Guided off: only ticks and Done
    if (await page.$(".tog.on")) await page.click("[data-guided]");
    const off = await page.evaluate(() => ({ kw: document.querySelectorAll(".kw").length, acc: !!document.querySelector(".acc"), did: !!document.querySelector(".didyou"), hint: !!document.querySelector(".hint"), done: !!document.querySelector("[data-done]") }));
    if (off.kw || off.acc || off.did || off.hint) bad(`${w}px: Guided off still shows guidance ${JSON.stringify(off)}`);
    if (!off.done) bad(`${w}px: no Done button`);
    await over("marking, Guided off"); await shot("3-marking-off");
    await page.click("[data-done]"); await page.waitForSelector("[data-fix]"); await over("after Done"); await shot("4-after-done");
    // the result is saved where the star pages and the student site read it (a second RKEY once hid it, 23 Dec)
    const kept = await page.evaluate((id) => { const k = Object.keys(localStorage).filter(k => /^lk-(rad|[a-z]+)-results$/.test(k)); return k.some(x => (localStorage.getItem(x) || "").indexOf(id) >= 0); }, written.id);
    if (!kept) bad(`${w}px: the marked question's result isn't in the topic's results key`);
    await page.evaluate(() => localStorage.setItem("lk-guided", "on"));
    // multiple choice
    if (mcq) {
      await page.goto(BASE + "#" + mcq.star + "/exam/" + encodeURIComponent(mcq.id)); await page.waitForSelector("[data-pick]");
      await page.click("[data-pick='" + mcq.key + "']"); await page.click("[data-commit]"); await page.waitForSelector(".verdict");
      await over("multiple choice result"); await shot("5-mcq");
    }
    // calculation that marks itself: right final value = full marks; wrong = tick the method points
    const calc = data.exam.find(p => p.ans && p.ans.v.length);
    if (calc) {
      for (const [val, want] of [[calc.ans.v[0], "right"], ["123456", "wrong"]]) {
        await page.goto(BASE + "#" + calc.star); await page.goto(BASE + "#" + calc.star + "/exam/" + encodeURIComponent(calc.id)); await fresh(); await page.waitForSelector("[data-fin]");
        await page.fill("[data-ans]", "working"); await page.fill("[data-fin]", val); await page.click("[data-commit]"); await page.waitForTimeout(200);
        const r = await page.evaluate(() => ({ ok: !!document.querySelector(".result.ok"), done: !!document.querySelector("[data-done]") }));
        if (want === "right" && (!r.ok || r.done)) bad(`${w}px: right final answer ${val} not given full marks (${calc.id})`);
        if (want === "wrong" && (r.ok || !r.done)) bad(`${w}px: wrong final answer not sent to method marking (${calc.id})`);
        await over("calculation " + want); await shot("5-calc-" + want);
        if (want === "wrong") {   // a wrong final answer can't take the answer mark until "I think I'm right" (review, 26 Dec)
          const ticks = await page.$$eval("[data-tick]:not([disabled])", bs => bs.map(b => b.dataset.tick));
          for (const k of ticks) await page.click(`[data-tick="${k}"]`);
          if (!(await page.$("[data-tick][disabled]"))) bad(`${w}px: answer mark not held back after a wrong final answer (${calc.id})`);
          // John, 26 Dec: working marks only; an error carried forward (ans.ecf) is the student's to claim
          if (!!(await page.$("[data-claim]")) !== !!calc.ans.ecf) bad(`${w}px: carried-forward button ${calc.ans.ecf ? "missing" : "shown"} after a wrong final answer (${calc.id})`);
          await over("answer mark held"); await shot("5-calc-held");
          if (calc.ans.ecf) { await page.click("[data-claim]"); await page.waitForTimeout(150); }
          const last = await page.$$eval("[data-tick]", bs => bs.filter(b => !b.disabled && b.getAttribute("aria-pressed") === "false").map(b => b.dataset.tick));
          for (const k of last) await page.click(`[data-tick="${k}"]`);
          await page.click("[data-done]"); await page.waitForTimeout(150);
          if (!(await page.$("[data-fix]"))) bad(`${w}px: Done after a wrong final answer didn't finish marking`);
        }
      }
      // nothing typed, marks ticked: asks once whether it was answered on paper
      await page.goto(BASE + "#" + calc.star); await page.goto(BASE + "#" + calc.star + "/exam/" + encodeURIComponent(calc.id)); await fresh(); await page.waitForSelector("[data-fin]");
      await page.click("[data-commit]"); await page.waitForTimeout(200);
      const t0 = await page.$("[data-tick]:not([disabled])"); if (t0) await t0.click();
      await page.click("[data-done]"); await page.waitForTimeout(150);
      if (!(await page.$("[data-tick][disabled]"))) bad(`${w}px: the answer mark isn't held back when no final answer is typed`);
      if (!(await page.$(".sure"))) bad(`${w}px: marks for a blank answer didn't ask "Did you answer on paper?"`);
      else { await over("on paper?"); await shot("5-calc-paper"); await page.click("[data-sure]"); await page.waitForTimeout(150); if (!(await page.$("[data-fix]"))) bad(`${w}px: "Yes, on paper" didn't finish marking`); }
      {
      }
    }
    // topic review
    await page.goto(BASE + "#review"); await page.waitForSelector("[data-start]"); await over("review intro"); await shot("6-review-intro");
    await page.click("[data-start]"); await page.waitForSelector("#clock"); await over("review running"); await shot("7-review-running");
    await page.click("[data-submit]"); if (await page.$("[data-submit][data-sure]")) await page.click("[data-submit]");   // parts left blank: a second press submits
    await page.waitForSelector(".rtab"); await over("review results"); await shot("8-review-results");
    // route 4SD0: no Paper 2P parts
    await page.evaluate(() => localStorage.setItem("lk-route", "4SD0"));
    for (const s of data.stars) {
      await page.goto(BASE + "#" + s + "/exam"); await fresh();
      const n = await page.evaluate(() => [...document.querySelectorAll(".prow .src")].filter(e => / Paper 2P/.test(e.textContent)).length);
      if (n) bad(`${w}px ${s}: 4SD0 sees ${n} Paper 2P parts`);
    }
    await page.evaluate(() => localStorage.removeItem("lk-route"));
    errs.forEach(e => bad(`${w}px console: ${e}`));
    await page.close();
  }
  await browser.close();
  console.log(fail ? fail + " problems" : "all checks pass", "· screenshots in " + SHOTS);
  process.exit(fail ? 1 : 0);
})();
