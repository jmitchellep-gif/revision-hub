/* Question pictures that gave the answer away, or didn't match their question (ChatGPT's review, 24 Dec). Live since
   29 Dec (John's yes). The questions, answers and marking are unchanged: only what the picture shows. */
"use strict";
{
/* draw with some of the page's own drawing functions swapped, then put them back */
const using = (swap, draw) => { const old = {}; for(const k in swap){ old[k] = window[k]; window[k] = swap[k]; } try{ draw(); } finally { Object.assign(window, old); } };
const redraw = (codes, fig) => { for(const c of codes.split(' ')){ const b = LAB_BANK[c], f = b.f; b.f = () => { const q = f(), was = q.fig; q.fig = () => fig(was); return q; }; } };

/* what an alpha particle is made of is the answer, so the particle is a disc with its symbol, never a question mark (John, 29 Dec).
   Learn steps keep the drawn particle, with its protons and neutrons */
const hidden = {drawParticle:(t, x, y, z = 1) => { y -= z < 2 ? 7 : 0; dot(x, y, 17*z, '#0c171e', C.alpha, 2.5); txt('α', x, y, {size:24*z, w:800, color:C.alpha, align:'center'}); }};
redraw('DS11 DE9 DS34 DE28', was => using(hidden, was));

/* beta decay before the change: no nucleon picked out, and as many protons and neutrons as the label says */
const plainNucleus = drawNucleus;
redraw('DS12 DE29', was => using({drawNucleus:(x, y, A, Z, b) => plainNucleus(x, y, A, Z, b, {})}, was));

/* any ionising radiation, not a wave that looks like gamma */
const anyArrow = fArrow;
redraw('PS27', was => using({fArrow:(a, b, c, d, col, o) => anyArrow(a, b, c, d, '#eaf2f5', {...o, wave:false})}, was));

redraw('UE18', () => figRT(boardBg('Radiotherapy'), 3, {dose:false}));
/* no arrows: short arrows into the nearest cells are the answer */
redraw('UE24', () => using({fArrow:() => {}}, () => figBody(boardBg('Inside the body'), 'in')));
redraw('FE21', () => figRepel());

/* the element's name is left out: a different name says a different element */
const anyTxt = txt, anyLab = fLab;
redraw('AS21', was => using({txt:(s, ...a) => /^[A-Z][a-z]+-\d+$/.test(s) ? 0 : anyTxt(s, ...a)}, was));

/* the real number of protons and neutrons, in place of one large ball */
redraw('AE32', was => using({figAtomLabel:(r, L) => { const [Z, N] = L.map(l => parseInt(l.t)); figNucCaption(r, Z + N, Z, L); }}, was));

/* the activity belongs to the source. The counter shows a count rate */
redraw('HE7', () => using({txt:(s, ...a) => anyTxt(s === 'Activity' ? 'Count rate' : s, ...a), fLab:(s, ...a) => anyLab(s === 'Source' ? 'Activity 200 Bq' : s, ...a)}, () => figActivity(boardBg('Activity and count rate'), '?', '')));

/* three neutrons, all in view: one was hidden behind a daughter nucleus. CE23 also asks about 2 neutrons: then only two are drawn */
const split0 = figSplit, anyBall = ball; let show = 3;
figSplit = (r, mode, o) => { let n = 0; using({ball:(x, y, b, c, ...a) => { const third = b === 8 && c === C.neutron && ++n === 3; if(!third || show > 2) anyBall(third ? x - 54 : x, y, b, c, ...a); }}, () => split0(r, mode, o)); };
{ const b = LAB_BANK.CE23, f = b.f; b.f = () => { const q = f(), was = q.fig, k = +(q.q.match(/gives out (\d)/) || [0, 3])[1]; q.fig = () => { show = k; try{ was(); } finally { show = 3; } }; return q; }; }
}
