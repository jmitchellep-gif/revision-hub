/* "Trail of ions" with three trails to compare (John, 29 Dec: one trail alone doesn't show whether it is a lot of ions or a few).
   Same 10 cm of air for all three. Alpha is packed and stops after about 4 cm; beta crosses with ions spread out; gamma crosses with
   hardly any. The numbers of ions drawn are ours, far fewer than the real numbers, with the order right. */
"use strict";
{
/* phones: the three short answers side by side, so all three trails are on the screen with them */
{ const s = document.createElement('style'); s.textContent = '@media(max-width:760px){.cb-opts:has(.tr1){display:grid!important;grid-template-columns:repeat(3,1fr)!important}.cb-opts:has(.tr1) .tile{text-align:center;justify-content:center}}'; document.head.append(s); }
const TR = {alpha:{len:.4, n:26}, beta:{len:1, n:11}, gamma:{len:1, n:2}}, L3 = ['P', 'Q', 'R'];
const draw = (order, seeds) => { const r = boardBg('Three trails of ions'), nar = narrow(), x0 = r.x + (nar ? 48 : 90), x1 = r.x + r.w - (nar ? 16 : 50), w = x1 - x0, top = r.y + (nar ? 2 : 14), gap = nar ? 66 : (r.h - 74)/3, bh = nar ? 56 : Math.min(gap - 14, 92), R = nar ? 5 : 6.5;
  order.forEach((t, i) => { const y = top + gap*(i + .5), S = TR[t]; let sd = seeds[i]; const rnd = () => (sd = (sd*16807) % 2147483647)/2147483647;
    rr(x0, y - bh/2, w, bh, 8); ctx.fillStyle = 'rgba(255,255,255,.06)'; ctx.fill(); txt(L3[i], x0 - (nar ? 22 : 40), y, {size:nar ? 22 : 28, w:800, align:'center'});
    const a = x0 + 12, step = (w*S.len - 24)/S.n;
    for(let k = 0; k < S.n; k++){ const x = a + step*(k + .5) + (rnd() - .5)*step*.6, dy = (t === 'alpha' ? (k % 3 - 1)*bh*.2 : 0) + (rnd() - .5)*bh*.2, up = rnd() < .5 ? -1 : 1;
      fIon(x, y + dy, true, R); fIon(x + R*1.2, y + dy + up*R*1.9, false, R*.72); } });
  const y = top + gap*3 + 14; ctx.strokeStyle = '#cfe0e6'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.moveTo(x0, y - 6); ctx.lineTo(x0, y + 6); ctx.moveTo(x1, y - 6); ctx.lineTo(x1, y + 6); ctx.stroke(); txt('10 cm of air', (x0 + x1)/2, y + 18, {size:16, w:700, align:'center'}); };
const WHY = {alpha:'It has the most ions close together, and it stops after a few cm. Alpha is the most ionising, so it uses up its energy quickly.', beta:'Its ions are more spread out than alpha’s, but there are more of them than gamma’s. Beta is less ionising than alpha, so it goes further.', gamma:'It has the fewest ions. Gamma is the least ionising, so it goes furthest.'};
[['DS23', 'alpha'], ['DS24', 'beta'], ['DS25', 'gamma']].forEach(([code, t]) => { const b = LAB_BANK[code], f = b.f; b.f = () => { const q = f(), order = shuffle(['alpha', 'beta', 'gamma'].slice()) || ['alpha', 'beta', 'gamma'], seeds = order.map(() => 1 + Math.floor(Math.random()*9999)), i = order.indexOf(t);
  return Object.assign(q, {q:`These three trails of ions were made by alpha, beta and gamma. Which one was made by ${t}?`, a:{type:'mc', o:L3.map(l => `<span class="tr1">Trail ${l}</span>`), c:i}, why:` Trail ${L3[i]}. ${WHY[t]}`, hint:'Compare how close together the ions are, and how far each trail goes.', fig:() => draw(order, seeds)}); }; });
}
