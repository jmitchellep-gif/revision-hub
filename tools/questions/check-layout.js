// Layout check for the question review page.
// Run: node tools/questions/check-layout.js (with a server on :8765 serving mockups/lightkeeper).
// 1. Every nuclear equation stays on ONE line (John, 16 Dec), at laptop sizes and on a phone.
// 2. At laptop sizes no equation needs scrolling sideways.
// 3. Every typing box can be clicked and typed into.
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:8765/questions/index.html";
// [page query, star] for every topic built so far
const STARS = ["S51", "S52", "S53", "S54", "S55", "S56", "S57", "S58", "S59"].map(s => ["", s])
  .concat(["S13", "S14", "S15", "S16", "S17", "S18", "S19", "S20", "S21"].map(s => ["?topic=electricity", s]))
  .concat(Array.from({length: 12}, (_, i) => "S" + (i + 1)).map(s => ["?topic=forces", s]))
  .concat(Array.from({length: 8}, (_, i) => "S" + (i + 22)).map(s => ["?topic=waves", s]))
  .concat(Array.from({length: 7}, (_, i) => "S" + (i + 30)).map(s => ["?topic=energy", s]))
  .concat(["S66", "S67", "S68", "S69"].map(s => ["?topic=forces", s]))
  .concat(["S70", "S71", "S72"].map(s => ["?topic=electricity", s]))
  .concat(["S73", "S74"].map(s => ["?topic=waves", s]))
  .concat(["S75"].map(s => ["?topic=energy", s]))
  .concat(["S37", "S38", "S39", "S40", "S41", "S42", "S43", "S44", "S76", "S77"].map(s => ["?topic=matter", s]))
  .concat(["S45", "S46", "S47", "S48", "S49", "S50", "S78", "S79"].map(s => ["?topic=magnetism", s]))
  .concat(["S60", "S61", "S62", "S63", "S64", "S65", "S80", "S81", "S82"].map(s => ["?topic=astrophysics", s]));
const WIDTHS = [1470, 1280, 1180, 390];

(async () => {
  const browser = await chromium.launch();
  let fail = 0, eqs = 0, boxes = 0;
  for (const w of WIDTHS) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    for (const [q, s] of STARS) {
      await page.goto(BASE + q + "#" + s + "/try");
      await page.reload();
      await page.waitForSelector(".card");
      const res = await page.evaluate((laptop) => {
        const out = [];
        document.querySelectorAll(".eq").forEach(eq => {
          const tops = [...eq.querySelectorAll(".nuc")].map(n => Math.round(n.getBoundingClientRect().top));
          if (Math.max(...tops) - Math.min(...tops) > 4) out.push("equation on more than one line: " + eq.textContent);
          if (laptop && eq.scrollWidth > eq.clientWidth + 1) out.push("equation needs scrolling: " + eq.textContent);
        });
        document.querySelectorAll(".card .nuc").forEach(n => {
          const p = n.parentElement;
          if (!n.closest(".eq") && p.textContent.indexOf("→") >= 0) out.push("symbol next to an arrow but not in an equation span: " + p.textContent);
        });
        document.querySelectorAll(".card .choice, .card .opts li, .card .cols > div").forEach(el => {
          if (el.scrollWidth > el.clientWidth + 1) out.push("text spills out of its box: " + el.textContent.slice(0, 60));
        });
        if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) out.push("page scrolls sideways");
        return { out, n: document.querySelectorAll(".eq").length };
      }, w >= 1180);
      eqs += res.n;
      res.out.forEach(m => { fail++; console.log("FAIL " + w + "px " + s + ": " + m); });
      if (w === 1280) {
        const count = (await page.$$("input.tx")).length;
        for (let i = 0; i < count; i++) {
          const box = (await page.$$("input.tx"))[i];
          if (!(await box.isEnabled())) continue;
          await box.click();
          await page.keyboard.type("12");
          const v = await (await page.$$("input.tx"))[i].inputValue();
          boxes++;
          if (v !== "12") { fail++; console.log("FAIL " + s + ": typing box " + i + " did not take typing (got '" + v + "')"); }
        }
      }
    }
    await page.close();
  }
  await browser.close();
  console.log(eqs + " equations checked at " + WIDTHS.join(", ") + " px, " + boxes + " typing boxes typed into, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
