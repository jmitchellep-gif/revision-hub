/* For the browser tests: signed in, the website is one menu with two pages inside it (mockups/frame). These find the page on show, and go to another as the menu does. */
const SITE = 'http://localhost:8123/mockups/', outer = p => p.frame({ name: 'cosmos-frame' });
/** The page on show inside the menu, or the frame itself while there is no menu yet. */
const inner = p => { const o = outer(p); if (!o || !/mockups\/frame\//.test(o.url())) return o; const k = o.childFrames(), own = /#~/.test(o.url()); return k.find(x => own !== /student\//.test(x.url()) && x.url() !== 'about:blank') || k[0] || o; };
/** Go to a page. The dashboard and the other pages change place inside the menu; the opening page replaces the menu, as a new visit does. */
const visit = async (p, url) => {
  if (/start\.html/.test(url)) return outer(p).goto(url);
  const place = /student\/dashboard\.html/.test(url) ? url.split('#')[1] || 'home' : '~' + url.slice(SITE.length);
  if (outer(p).url().split('#')[1] === place) await outer(p).evaluate(() => { location.reload(); }); else await outer(p).evaluate(x => { location.hash = x; }, place);
  await p.waitForTimeout(1200);
};
module.exports = { outer, inner, visit };
