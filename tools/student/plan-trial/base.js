/* Opens the student website with its clock set to a chosen day, so a plan can be followed day by day. Needs a server on the repo root, port 8123. */
const { chromium } = require('playwright');
module.exports.page = async (as, route, start) => {
  const b = await chromium.launch(), c = await b.newContext({ timezoneId: 'Asia/Kuala_Lumpur' }), p = await c.newPage();
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.addInitScript(t0 => { const D = Date; let off = t0 - D.now(); window.__set = t => { off = t - D.now(); }; class F extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + off); } static now() { return D.now() + off; } } window.Date = F; }, Date.parse(start + 'T09:00:00Z'));
  await p.goto(`http://localhost:8123/mockups/student/dashboard.html?as=${as}&route=${route || '4PH1'}#home`); await p.waitForFunction(() => window.Plan && window.TestPlan && window.Dash);
  return [b, p];
};
