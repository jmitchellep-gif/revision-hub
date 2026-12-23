/* What alpha, beta and gamma are made of (John, 23 Dec: "Show the particles"). Drawn the same way wherever radiation moves:
   alpha is 2 protons and 2 neutrons, beta is an electron, gamma is a wave with no particles. Colours match the Atom simulation. */
"use strict";
const ELECTRON = '#56B4E9';
/* one nucleon or electron: a flat disc with its charge */
function nucleon(x, y, r, kind){ const c = {p:C.proton, n:C.neutron, e:ELECTRON}[kind]; dot(x, y, r, c, '#10202a', Math.max(1, r*.14)); if(kind !== 'n' && r >= 4){ ctx.strokeStyle = kind === 'p' ? '#fff' : '#06202e'; ctx.lineWidth = Math.max(1.3, r*.22); ctx.beginPath(); ctx.moveTo(x - r*.5, y); ctx.lineTo(x + r*.5, y); if(kind === 'p'){ ctx.moveTo(x, y - r*.5); ctx.lineTo(x, y + r*.5); } ctx.stroke(); } }
/* r is the radius of one nucleon; an alpha particle is about four of them across */
function particle(k, x, y, r, angle = 0){
  if(k === 'alpha'){ const d = r*.94; nucleon(x + d, y - d, r, 'n'); nucleon(x - d, y + d, r, 'n'); nucleon(x - d, y - d, r, 'p'); nucleon(x + d, y + d, r, 'p'); return; }
  if(k === 'beta'){ nucleon(x, y, r, 'e'); return; }
  const L = r*3.6, A = r*.95; ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.lineCap = 'round'; ctx.strokeStyle = C.gamma; ctx.lineWidth = Math.max(2, r*.42); ctx.beginPath();
  for(let q = -L; q <= L + .01; q += L/16){ const yy = Math.sin(q/L*Math.PI*2.5)*A*Math.cos(q/L*Math.PI/2.1); q === -L ? ctx.moveTo(q, yy) : ctx.lineTo(q, yy); } ctx.stroke(); ctx.restore(); }
/* an ion made in the air: an open ring with its sign, so it never looks like part of an alpha particle */
function airIon(x, y, pos, r){ const c = pos ? '#F0E442' : '#9fd8f7'; dot(x, y, r, '#132229', c, 2); ctx.strokeStyle = c; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - r*.5, y); ctx.lineTo(x + r*.5, y); if(pos){ ctx.moveTo(x, y - r*.5); ctx.lineTo(x, y + r*.5); } ctx.stroke(); }
/* the information card: the particle large, with its parts named, then how far it gets */
function cardMade(r, k){ const y = r.y + 40, name = (s, x, yy, x1, y1) => { ctx.strokeStyle = 'rgba(234,242,245,.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x - 6, yy); ctx.stroke(); txt(s, x, yy, {size:16, w:700}); };
  if(k === 'alpha'){ particle(k, r.x + 64, y, 17); name('2 protons (+)', r.x + 128, y - 17, r.x + 66, y - 26); name('2 neutrons', r.x + 128, y + 19, r.x + 98, y + 17); }
  else if(k === 'beta'){ particle(k, r.x + 64, y, 17); name('1 fast electron (−)', r.x + 114, y, r.x + 84, y); }
  else { particle(k, r.x + 72, y, 17); txt('A wave.', r.x + 156, y - 11, {size:16, w:700}); txt('No particles', r.x + 156, y + 11, {size:16, w:700}); }
  cardPen({x:r.x, y:r.y + 88, w:r.w, h:134}, k); }
/* the key on the wall of the lab: all three, with the chosen source picked out */
const MADE = [['alpha', '2 protons + 2 neutrons'], ['beta', 'A fast electron'], ['gamma', 'An electromagnetic wave']];
const madeSvg = k => k === 'alpha' ? [[-7, 7, 'n'], [7, -7, 'n'], [-7, -7, 'p'], [7, 7, 'p']].map(([x, y, t]) => madeDot(x + 20, y + 16, t)).join('') : k === 'beta' ? madeDot(20, 16, 'e')
  : `<path d="M2 16${Array.from({length:36}, (_, i) => { const q = (i + 1)/18 - 1; return `L${(20 + q*18).toFixed(1)} ${(16 - Math.sin(q*Math.PI*2.5)*9*Math.cos(q*Math.PI/2.1)).toFixed(1)}`; }).join('')}" fill="none" stroke="${C.gamma}" stroke-width="2.6" stroke-linecap="round"/>`;
const madeDot = (x, y, t) => `<circle cx="${x}" cy="${y}" r="7.6" fill="${{p:C.proton, n:C.neutron, e:ELECTRON}[t]}" stroke="#10202a" stroke-width="1.2"/>${t === 'n' ? '' : `<path d="M${x - 3.8} ${y}h7.6${t === 'p' ? `M${x} ${y - 3.8}v7.6` : ''}" stroke="${t === 'p' ? '#fff' : '#06202e'}" stroke-width="1.8" stroke-linecap="round"/>`}`;
const madeHTML = on => `<div class="oh">What each type is made of</div><table class="madet"><tbody>${MADE.map(([k, t]) => `<tr class="${!on.length || on.includes(k) ? '' : 'off'}"><td><svg viewBox="0 0 40 32" width="40" height="32" aria-hidden="true">${madeSvg(k)}</svg></td><th>${RAD[k].name}</th><td>${t}</td></tr>`).join('')}</tbody></table>`;
{ const st = document.createElement('style'); st.textContent = '.pcp{display:inline-flex;align-items:center;gap:6px}.pcp svg{display:block}.madet{border-collapse:collapse;font-size:1rem;line-height:1.2}.madet td,.madet th{padding:1px 10px 1px 0;text-align:left;font-weight:600;white-space:nowrap}.madet th{font-weight:800}.madet td svg{display:block}.madet tr.off{opacity:.42}'; document.head.append(st); }
