/* ChatGPT's pictures of 24 Dec (numbers 51a and 73 to 79c), on the preview only until John says yes.
   The page still draws every ray, number, cable and label. A mystery source never shows what it gives out. */
"use strict";
/* change a simulation's Learn steps. Easier is made from the Standard steps by their number, so it must be given them unchanged */
const learnChange = (sim, std, easy) => { const s0 = sim.learnSteps, e0 = sim.learnStepsEasy; let raw = false;
  sim.learnSteps = function(){ const S = s0.call(this); return raw ? S : std(S); };
  sim.learnStepsEasy = function(){ raw = true; let S; try{ S = e0.call(this); } finally { raw = false; } return easy(S); }; };
{
for(const k of ['n73', 'n74', 'n75', 'n77', 'n78', 'n79a', 'n79b', 'n79c']){ BEYIMG[k] = 'radioactivity/v41/img/' + k.slice(1) + '.webp'; JLAB.push(k); }
BEYIMG.j51a = 'radioactivity/v41/img/51a.webp';

/* one source and one GM tube in every question and card */
const src0 = fSource, tube0 = fTube;
fSource = function(x, y, col, lbl){ if(!bImg('n77')) return src0(x, y, col, lbl);
  ctx.fillStyle = '#6d7880'; ctx.fillRect(x - 9, y + 18, 6, 18); rr(x - 22, y + 34, 32, 6, 2); ctx.fill();
  bJ('n77', x - 38, y - 23, 64, 46, {pad:0}); if(lbl) fLab(lbl, x - 2, y + 58, {size:14, color:C.muted}); };
fTube = function(x, y, len, lbl){ len = len || 120; if(!bImg('n78')) return tube0(x, y, len, lbl);
  const w = Math.min(len + 5, 118), h = w*200/560; ctx.beginPath(); ctx.moveTo(x - 5 + w - 4, y); ctx.bezierCurveTo(x + len + 20, y, x + len + 14, y + 20, x + len + 34, y + 22); ctx.lineWidth = 4; ctx.strokeStyle = '#222b30'; ctx.stroke();
  bJ('n78', x - 5, y - h/2, w, h, {pad:0}); if(lbl !== '') fLab(lbl || 'GM tube', x + len/2, y + 36, {size:14, color:C.muted}); };

/* turned: 0 points right, -PI/2 up, PI/2 down */
const turned = (k, x, y, w, h, a) => { if(!bImg(k)) return false; ctx.save(); ctx.translate(x, y); ctx.rotate(a); bJ(k, -w/2, -h/2, w, h, {pad:0}); ctx.restore(); return true; };
srcPic = (x, y, w, a) => turned('n77', x, y, w, w*340/480, a);
/* a tube pointing down, its window at (x, y) */
tubePic = (x, y, len) => turned('n78', x, y - len/2, len, len*200/560, -Math.PI/2);

/* a tube pointing left, its window at (x, y) */
tubeLeft = (x, y, len) => turned('n78', x + len/2, y, len, len*200/560, 0);

/* what alpha, beta and gamma are made of: only on cards that teach it, never in a question */
const PART = {alpha:'n73', beta:'n74', gamma:'n75'}, pen0 = cardPen;
cardPen = function(r, hl, sum){ pen0(r, hl, sum); const i = ['alpha', 'beta', 'gamma'].indexOf(hl); if(i < 0 || !bImg(PART[hl])) return;
  const y = r.y + 30 + i*40; const g = hl === 'gamma', z = g ? 30 : 34; ctx.clearRect(r.x + 2, y - 17, g ? 40 : 36, 34); bJ(PART[hl], r.x + 4, y - z/2, z, z, {pad:0, z:hl === 'beta' ? 2.2 : 1}); };
const dist0 = cardDist;
cardDist = function(r){ dist0(r); if(bImg('n77')) for(const y of [34, 126]) { ctx.clearRect(r.x - 6, r.y + y - 16, 40, 32); bJ('n77', r.x - 2, r.y + y - 13, 36, 26, {pad:0}); } };
const eq = SIMS.find(s => s.id === 'equation'), info0 = eq.info;
eq.info = function(){ const h = info0.call(this), k = [, 'alpha', 'beta', 'gamma'][this.cardNow()]; if(!k) return h;
  return h.replace(/(<div class="eqd".*?<\/div>)/s, `$1<img class="v41p ${k}" alt="${k === 'alpha' ? 'Two protons and two neutrons' : k === 'beta' ? 'One electron' : 'A wave'}" src="${BEYIMG[PART[k]]}">`); };
/* the short background step, after the one about radon. The rates are our estimates, see docs/labs-plan.md */
const pen = SIMS.find(s => s.id === 'geiger'), PLACE = [['n79a', 'At sea', 10], ['n79c', 'Granite house', 40], ['n79b', 'On a plane', 700]];
const places = () => `<div class="v41b">${PLACE.map(([k, n, c]) => `<figure><img src="${BEYIMG[k]}" alt=""><figcaption>${n}<b>About ${c} counts/min</b></figcaption></figure>`).join('')}</div>`;
const step = () => ({pred:{q:'Why is the count rate so much higher on a <b>plane</b>?', o:['There is less air above to absorb cosmic rays', 'The plane is further from the rocks', 'The engines give out radiation'], c:0,
    w:{1:'Being further from the rocks would make it lower.', 2:'Engines burn fuel. That is chemical, not nuclear.'}},
  teach:'<b>Cosmic rays</b> come from space, and the air absorbs most of them. Rocks give out radiation too, and some give out <b>radon gas</b>.' + places(), hint:'What does the plane have less of above it?',
  ok:'High up there is <b>less air</b> above, so more <b>cosmic rays</b> arrive. At sea the count rate is low, because deep water absorbs the radiation from the rocks below.'});
{ const put = S => { const i = S.findIndex(x => /Radon gas/.test(String(x.ok)) || (x.pred && /most background/.test(x.pred.q))); if(i < 0) throw new Error('No radon step'); S.splice(i + 1, 0, step()); return S; };
  learnChange(pen, put, put); }
I.fission = '<g transform="scale(.8333)"><path d="M9 3.8 A8.1 8.1 0 0 0 8 19.4 L10.5 15 L7.8 12.2 L10 8.9 Z"/><path d="M15 4.6 A8.1 8.1 0 0 1 14 20.3 L13 16.3 L16.2 12.1 L13.2 8.2 Z"/></g>';
SIMS.find(s => s.id === 'fission').icon = 'fission';
const css = document.createElement('style'); css.textContent = '.v41p{display:block;height:60px;margin:2px auto 8px}.v41p.beta{height:120px;margin:-46px auto -42px}.v41b{display:grid;gap:6px;margin-top:8px}.v41b figure{margin:0;display:flex;align-items:center;gap:10px}.v41b img{width:104px;flex:none}.v41b figcaption{line-height:1.3}.v41b b{display:block;white-space:nowrap}'; document.head.append(css);
}
