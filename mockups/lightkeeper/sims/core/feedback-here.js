/* The website's one Feedback box in a lab (../feedback.js, docs/hub.md "Feedback"): says which question, step or simulation is on screen, and gives the box the lab's own colours.
   Load after ../feedback.js and the lab's scripts. The buttons are the lab's own `sugLink`: after an answer, on a Learn step's answer card, and on the score page. */
(function(){
  document.documentElement.dataset.feedbackTheme = 'dark';
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '../feedback.css';
  /* feedback.css takes its colours from tokens.css, which a lab doesn't load */
  const st = document.createElement('style'); st.textContent = `html[data-feedback-theme=dark] .cfb{--f-card:#16252d;--f-ink:var(--text);--f-soft:#b9cdd6;--f-line:#5f8391;--f-hover:#24404c;--f-on:#1d4f6b;--f-on-ink:#fff;--f-focus:#56B4E9;--change-edge:#34505c;--lt-main:#1d4f6b;--lt-main-hover:#286889;--lt-white:#fff;--lt-soft:#c3d3da;--stu-gold:#F5B301;--stu-gold-hover:#FFC632;--stu-gold-ink:#151107;--stu-off:#3a4b54;--font-body:"Inter",system-ui,sans-serif;--font-head:var(--font-body)}`;
  document.head.append(l, st);
  CosmosFeedback.here(() => { const s = app.sim, c = app.mode === 'check' && CHK[s.id], q = c && c.set && c.card !== 'done' && c.set[c.i], L = app.mode === 'learn' && lrn();
    if(q && q.code) return {about:'question', item:/^S\d+-/.test(q.code) ? q.code : `${LAB.id}-${q.code}`, name:`Question ${c.i + 1} of ${c.set.length}, ${s.name}`};
    if(L && L.steps && L.steps[L.i]) return {about:'page', item:`${LAB.id}-${s.id}-learn-${L.i + 1}`, name:`Learn step ${L.i + 1}, ${s.name}`};
    return {about:'page', item:`${LAB.id}-${s.id}`, name:s.name}; });
})();
