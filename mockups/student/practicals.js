/* Practicals (dashboard.html#practicals, the list by topic; #practicals/<id>, one of them): the method, what to do with the results, common mistakes and its
   released exam questions. The words come from practicals-data.js (tools/student/practicals/). A practical belongs with its topic (John asked, 26 Dec); the general
   skills stay in the core skills K13 and K14, linked here. Practicals.forStar(star) gives other pages the way in. */
window.Practicals = (function () {
  'use strict';
  var S = Stu, X = window.COSMOS_PRACTICALS, I = Art.icon;
  function mine(x) { return !x.only || x.only === LK_ROUTE; }
  function top(back, name, title, extra) { return '<div class="r-top"><div class="r-tt"><a class="r-back" href="#' + back + '">' + I('back') + name + '</a><h1 tabindex="-1">' + title + '</h1></div>' + (extra || '') + '</div>'; }
  function list() {
    var L = X.list.filter(mine), ts = L.map(function (x) { return x.t; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
    return '<main class="dsh pr-pg" id="main">' + top('resources', 'Resources', 'Practicals') + '<section class="h-card rs-pg pr-l">' + ts.map(function (t) {
      return '<div class="rs-t"><h2>' + Art.topic(t) + S.TOPICS[t] + '</h2><ul>' + L.filter(function (x) { return x.t === t; }).map(function (x) {
        return '<li>' + (x.id ? '<a href="#practicals/' + x.id + '">' + x.name + '</a>' : '<span class="pr-no">' + x.name + '<small>Under construction</small></span>') + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</section></main>';
  }
  function eq(e) { return '<p class="pr-eq">' + e + '</p>'; }
  function method(m) {
    return '<section class="pr-m"><h3>' + m.name + '</h3>' + m.svg + '<ol>' + m.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' + eq(m.eq) + (m.also ? '<div class="pr-also"><p>' + m.also + '</p>' + (m.alsoEq ? eq(m.alsoEq) : '') + '</div>' : '') + '</section>';
  }
  function results(r) {
    return '<p>' + r.intro + '</p><div class="pr-res"><table><tr><th scope="col">' + r.head + '</th></tr>' + r.values.map(function (v, i) { return '<tr' + (i === r.odd ? ' class="pr-odd"' : '') + '><td><b>' + v + '</b>' + (i === r.odd ? '<small>' + r.oddWord + '</small>' : '') + '</td></tr>'; }).join('') + '</table>' +
      '<div class="work">' + r.lines.map(function (l) { return '<span>' + l[0] + '</span><span class="weq">=</span><span>' + l[1] + '</span>'; }).join('') + '</div></div>';
  }
  function mark(k) { return '<svg viewBox="0 0 20 20" role="img" aria-label="' + (k ? 'Right' : 'Wrong') + '"><path d="' + (k ? 'M3 11L8 16L17 4' : 'M4 4L16 16M16 4L4 16') + '" fill="none" stroke="var(--ans-' + (k ? 'right' : 'wrong') + ')" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  /** A released question; the student's latest marks on the parts of it they have done. */
  function question(q) {
    var got = 0, of = 0, last = {}; S.onStar(q.star).forEach(function (r) { if (r.kind === 'Exam question' && q.parts.indexOf(r.part) >= 0) last[r.part] = r; });
    Object.keys(last).forEach(function (k) { got += last[k].got; of += last[k].of; });
    return '<li><a class="x-rw" href="' + S.examUrl(q.star) + '/' + q.parts[0] + '" target="_blank" rel="noopener"><span class="r-nm"><b>' + q.name + '</b><small>' + q.paper.replace(/Q\S+/, '<span class="nw">$&</span>') + '</small></span><span class="r-sc">' + (of ? got + ' / ' + of : q.marks + ' mark' + (q.marks === 1 ? '' : 's')) + (of ? '<small>' + (of < q.marks ? 'so far, of ' + q.marks : 'your marks') + '</small>' : '') + '</span>' + I('go') + '</a></li>';
  }
  function one(P) {
    var lab = S.lab(P.star), Q = P.questions.filter(function (q) { return LK_ROUTE !== '4SD0' || q.pp !== '2P'; }), core = {};
    LK_SKILL_STARS.forEach(function (k) { core[k.id] = k; });
    var skills = P.skills.map(function (k) { return { n: core[k].n, u: Dash.coreUrl(k) }; }).filter(function (k) { return k.u; });
    return '<main class="dsh pr-pg" id="main">' + top('practicals', 'Practicals', P.title, '<div class="pr-go"><a class="r-back pr-b" href="#map/' + P.t + '/' + P.star + '">' + S.TOPICS[P.t] + '</a>' + (lab ? '<a class="r-back pr-b" href="' + lab.url + '">Simulation</a>' : '') + '</div>') +
      '<section class="h-card"><div class="pr-hd"><h2>Method</h2>' + (P.formula ? eq(P.formula) : '') + '</div><div class="pr-ms pr-n' + P.methods.length + '">' + P.methods.map(method).join('') + '</div></section>' +
      '<div class="pr-two"><section class="h-card"><h2>Results</h2><p class="pr-v">' + P.variables + '</p>' + results(P.results) + '<h3>Better results</h3><ul class="pr-bt">' + P.better.map(function (b) { return '<li><b>' + b[0] + '</b> ' + b[1] + '</li>'; }).join('') + '</ul></section>' +
      '<section class="h-card"><h2>Common mistakes</h2><ul class="pr-x">' + P.mistakes.map(function (m) { return '<li><p class="no">' + mark(0) + m.wrong + '</p><p>' + mark(1) + m.right + '</p></li>'; }).join('') + '</ul></section></div>' +
      '<section class="h-card x-main"><div class="pr-hd"><h2>Past exam questions</h2><a class="gold" href="' + S.examUrl(P.star).replace(/#.*$/, '#go/' + P.star) + '" target="_blank" rel="noopener">Go through all</a></div><ul class="pr-q">' + Q.map(question).join('') + '</ul>' +
      (skills.length ? '<div class="pr-sk"><h3>Core skills</h3>' + skills.map(function (k) { return '<a href="' + k.u + '">' + k.n + '</a>'; }).join('') + '</div>' : '') + '</section></main>';
  }
  /** The practical on a key idea, {name, url}, or null if there is none or its page isn't written yet. */
  function forStar(star) { var k = Object.keys(X.pages).filter(function (i) { return X.pages[i].star === star; })[0]; return k ? { name: X.pages[k].name, url: '#practicals/' + k } : null; }
  return { page: function (id) { var P = X.pages[id]; return P ? one(P) : list(); }, forStar: forStar };
})();
