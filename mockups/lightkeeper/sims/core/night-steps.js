/* Steps written for one key idea's lesson, used beside the lab's own (COSMOS_LAB_LESSONS in ../lab-map.js says where each goes). Same fields as a lab's learnSteps(), plus teach. */
window.NIGHT_STEPS = {
  /* Series circuits */
  S18:() => { const go = (s, o) => s.cfg(o), sl = k => `input[data-k="${k}"]`; return eNb({
    supply:{title:'A bigger supply voltage', teach:'A bigger supply voltage pushes a <b>bigger current</b> round the whole circuit.', do:'Move the <b>supply</b> from 6 V to <b>12 V</b> and watch both ammeters.', setup:s => go(s, {V:6, R1:20, R2:20}), test:s => s.V === 12, glow:sl('V'),
      pred:{q:'The voltage doubled. What happened to the current?', o:['It doubled at both ammeters', 'It doubled at the first ammeter only', 'It stayed the same'], c:0, w:{1:'There is one path, so both ammeters always read the same.', 2:'Look at the readings: 0.150 A with 6 V. What are they now?'}}, ok:'0.150 A became 0.300 A. The resistance stayed the same, so twice the voltage gives <b>twice the current</b>.'},
    lamps:{title:'Another lamp', teach:'Another lamp in series adds <b>resistance</b>.', do:'Move <b>Lamps</b> to <b>3</b>. Watch the lamps and the ammeter.', setup:s => go(s, {view:'lamp', n:1}), test:s => s.n === 3, glow:sl('n'),
      pred:{q:'What happened to the lamps?', o:['They all became dimmer', 'Only the new lamps were dim', 'They all stayed as bright'], c:0, w:{1:'The same current passes through every lamp, so identical lamps are equally bright.', 2:'Compare them with one lamp on its own.'}}, ok:'The total resistance increased, so the <b>current decreased everywhere</b>, and every lamp is dimmer.'},
    explain:{title:'Explain it in an exam', q:'Another lamp is added in series. Why do all the lamps become dimmer? Put the steps in order.', dd:ddOrder(['The extra lamp adds resistance', 'The total resistance increases', 'The supply voltage is the same, so the current decreases', 'Less current passes through every lamp, so they are dimmer']), setup:s => go(s, {view:'lamp', n:3}),
      ok:'Don’t write that the current doesn’t change because it is “the same everywhere”. It is the same at every <b>point</b>, but its size <b>decreases</b> when resistance is added.'}
  }); }
};
