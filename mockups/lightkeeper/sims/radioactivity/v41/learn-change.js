"use strict";
/* change a simulation's Learn steps. Easier is made from the Standard steps by their number, so it must be given them unchanged */
const learnChange = (sim, std, easy) => { const s0 = sim.learnSteps, e0 = sim.learnStepsEasy; let raw = false;
  sim.learnSteps = function(){ const S = s0.call(this); return raw ? S : std(S); };
  sim.learnStepsEasy = function(){ raw = true; let S; try{ S = e0.call(this); } finally { raw = false; } return easy(S); }; };
