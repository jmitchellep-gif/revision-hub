/* Draws one topic's notes as a page, from COSMOS_TOPIC_NOTES. ?t=<topic number>. Double Award students don't see the Physics only parts. */
(function () {
  const ask = new URLSearchParams(location.search), FILES = { 1: 'forces', 2: 'electricity', 3: 'waves', 4: 'energy', 5: 'matter', 6: 'magnetism', 7: 'radioactivity', 8: 'astrophysics' }, T = FILES[ask.get('t')] ? ask.get('t') : 7;
  let route = ask.get('route'); if (!route) try { route = localStorage.getItem('lk-route'); } catch (e) {}
  const mine = L => (L || []).filter(x => !x.only || x.only === (route || '4PH1'));
  const file = document.createElement('script'); file.src = FILES[T] + '.js'; file.onload = draw; document.head.append(file);
  function draw() {
  const N = window.COSMOS_TOPIC_NOTES[T], S = mine(N.sections).map(s => ({ ...s, definitions: mine(s.definitions), formulas: mine(s.formulas), notes: s.notes.map(x => mine([x])[0] || { html: '' }), diagrams: mine(s.diagrams), mistakes: mine(s.mistakes) }));
  document.title = N.name + ': topic notes';
  const fig = d => `<figure>${d.svg}<figcaption>${d.label}</figcaption></figure>`;
  const X = '<svg viewBox="0 0 20 20" role="img" aria-label="Wrong"><path d="M4 4L16 16M16 4L4 16" stroke="var(--ans-wrong)" stroke-width="3.4" stroke-linecap="round"/></svg>', V = '<svg viewBox="0 0 20 20" role="img" aria-label="Right"><path d="M3 11L8 16L17 4" fill="none" stroke="var(--ans-right)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const fx = L => L.length ? `<div class="fx">${L.map(f => `<div><span>${f.eq}</span>${f.where ? `<i>${f.where}</i>` : ''}</div>`).join('')}</div>` : '';
  const note = x => !x.html ? '' : /^<table/.test(x.html) ? (/tn-dec/.test(x.html) ? '' : x.html) : /<ol/.test(x.html) ? `<div class="nl">${x.html}</div>` : `<p>${x.html}</p>`;
  const section = s => {
    const wide = s.notes.filter(x => /tn-dec/.test(x.html)).map(x => `<div class="wide">${x.html}</div>`).join('');
    const e = s.example, p = s.practical;
    const mis = `<div class="mis"><h3>Common mistakes</h3><ul>${s.mistakes.map(m => `<li><p class="no">${X}${m.wrong}</p><p>${V}${m.right}</p></li>`).join('')}</ul></div>`, two = s.diagrams.length > 1;
    const words = s.notes.reduce((n, x) => n + x.html.replace(/<[^>]+>/g, ' ').split(/\s+/).length, 0);
    const side = !s.diagrams.length && !wide || !two && !p && !wide && words / 11 + (e ? e.lines.length + 4 : 0) > 4 * s.mistakes.length; // a tall left column: the mistakes go under the diagram
    const k = s.notes.findIndex(x => /tn-dec/.test(x.html)), lead = k > 0 ? s.notes.slice(0, k) : [], rest = s.notes.slice(lead.length);
    return `<section id="${s.star}"${e && e.fig ? ' class="uses"' : ''}><h2>${s.name}</h2>${fx(s.formulas)}<div class="body${two ? ' duo' : ''}">${lead.length ? `<div class="wide">${lead.map(note).join('')}</div>` : ''}${wide}<div>${rest.map(note).join('')}${e ? `<div class="panel"><h3>Example</h3><p>${e.ask}</p>${e.eq ? `<p>${e.eq}</p>` : ''}<div class="work">${e.lines.map(l => `<span>${l[0]}</span><span class="weq">=</span><span>${l[1]}</span>`).join('')}</div>${e.end}</div>` : ''}${two ? mis : ''}</div><div${two ? ' class="two"' : ''}>${s.diagrams.map(fig).join('')}${side ? mis : ''}</div></div>` +
      (p ? `<div class="panel prac"><h3>${p.title}</h3><div><ol>${p.steps.map(x => `<li>${x}</li>`).join('')}</ol>${p.variables ? `<p class="vars">${p.variables.map(v => `<span><b>${v[0]}:</b> ${v[1]}</span>`).join('')}</p>` : ''}${p.results ? `<table class="tn-t"><tr><th>Result</th><th>Meaning</th></tr>${p.results.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>` : ''}</div><figure>${p.svg}</figure></div>` : '') +
      (two || side ? '' : mis) + `</section>`;
  };
  if (!S.some(s => s.notes.some(x => /tn-dec/.test(x.html)))) document.body.className = route === '4SD0' ? 'cols da' : 'cols'; // prints in two columns, unless a table needs the whole width
  document.getElementById('main').innerHTML = `<h1>${N.name}</h1><section><h2>Definitions</h2><dl class="defs">${S.flatMap(s => s.definitions).map(d => `<div><dt>${d.term}</dt><dd>${d.text}</dd></div>`).join('')}</dl></section>` + S.map(section).join('');
  }
})();
