/* Electricity Lab: what its sections share in the new format. Load after waves/common.js, core/cards.js and energy/common.js.
   The picture fills the bench (enBench), and the information cards have small drawings made from the circuit symbols below. */
/* paints behind a scene, out to the edges; y: where a bench top starts, if it has one */
function elBack(a, y){ const F = a.full; ctx.save(); rr(F.x, F.y, F.w, F.h, 8); ctx.clip(); ctx.fillStyle = '#0b1a20'; ctx.fillRect(F.x, F.y, F.w, F.h); if(y != null){ ctx.fillStyle = '#8a5a36'; ctx.fillRect(F.x, y, F.w, F.y + F.h - y); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(F.x, y, F.w, 3); } ctx.restore(); }

/* ----- drawings for the cards, in a space 280 wide ----- */
const qC = '#dbe7ec', qBg = '#0c1a28', q1 = v => +v.toFixed(1);
/* a wire through some points, a resistor, a lamp (g: how bright, 0 to 1), a battery, a meter and a joint */
const qW = (...p) => `<path d="M${p.map(a => a.join(' ')).join('L')}" fill="none" stroke="${qC}" stroke-width="2.4"/>`;
const qR = (x, y, t = '', c = C.yellow) => `<rect x="${x - 20}" y="${y - 8}" width="40" height="16" fill="${qBg}" stroke="${c}" stroke-width="2.4"/>` + (t ? wbT(x, y - 14, t) : '');
const qL = (x, y, g = 0) => (g ? `<circle cx="${x}" cy="${y}" r="${q1(11 + 9*g)}" fill="${C.yellow}" opacity="${.3 + .3*g}"/>` : '') + `<circle cx="${x}" cy="${y}" r="11" fill="${g ? '#5a5218' : qBg}" stroke="${qC}" stroke-width="2.4"/><path d="M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16" stroke="${qC}" stroke-width="2.4"/>`;
const qB = (x, y) => `<rect x="${x - 6}" y="${y - 4}" width="12" height="8" fill="${qBg}"/><path d="M${x - 5} ${y - 13}v26" stroke="${qC}" stroke-width="2.4"/><path d="M${x + 5} ${y - 7}v14" stroke="${qC}" stroke-width="5"/>`;
const qM = (x, y, k) => `<circle cx="${x}" cy="${y}" r="13" fill="${qBg}" stroke="${qC}" stroke-width="2.4"/>` + wbT(x, y + 6, k, k === 'A' ? EC.I : EC.V), qJ = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${qC}"/>`;
/* a charge with its sign, a box of words, and an arrow down between two boxes */
const qQ = (x, y, s, r = 9) => `<circle cx="${q1(x)}" cy="${q1(y)}" r="${r}" fill="${s > 0 ? C.purple : C.sky}" stroke="#0b1a20"/><path d="M${q1(x - r*.55)} ${q1(y)}h${q1(r*1.1)}${s > 0 ? `M${q1(x)} ${q1(y - r*.55)}v${q1(r*1.1)}` : ''}" stroke="#0b1a20" stroke-width="2.4"/>`;
const qChain = L => wbS(L.length*42 - 8, L.map(([t, c], i) => nBox(30, 2 + i*42, 220, t, c || C.sky, 28) + (i ? wbA(140, i*42 - 11, 140, i*42 + 1, qC) : '')).join(''));
/* current against voltage, both ways: f(u) for u from −1 to 1 */
const qIV = (L, more = '') => wbS(122, nLine(70, 58, 210, 58) + nLine(140, 4, 140, 112) + L.map(([f, c]) => `<path d="${Array.from({length:81}, (_, i) => { const u = i/40 - 1; return (i ? 'L' : 'M') + q1(140 + 62*u) + ' ' + q1(58 - 48*f(u)); }).join('')}" fill="none" stroke="${c}" stroke-width="3"/>`).join('') + wbT(216, 63, 'Voltage', EC.V, 'start') + wbT(132, 18, 'Current', EC.I, 'end') + more);
/* the words of a card, with numbers kept beside their units */
const eNbS2 = s => s.replace(/(\d) (?=(?:N|A|V|Ω|mA|mV|kV|C|nC|J|W|kW|s|minutes|lux|kΩ|°C|mm|cm|m|litres)(?![a-z]))/g, '$1\u00a0');
