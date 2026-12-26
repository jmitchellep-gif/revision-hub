/* Mock-up of idea 11, "The words that keep earning marks": every mark scheme on one question, laid together. */
(function () {
  'use strict';
  var W = window.WORDS, esc = Mock.esc, at = Math.max(0, W.map(function (w) { return w.key; }).indexOf(location.hash.slice(1))), paper = 0, hidden = false, shown = {};
  function $(q) { return document.querySelector(q); }
  function whole(t) { return t.replace(/p = F [÷/] A|Pin = Pout|VinIin = VoutIout|50 Hz/g, '<span class="nw">$&</span>'); }     // an equation, or a number and its unit, stays on one line
  function rich(t) { return whole(esc(t)).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function short(name) { return name.replace(/ Paper.*/, ''); }
  function hits(w, r) { return w.papers.map(function (p) { return p.ms.some(function (m) { return m[1].some(function (h) { return h[0] === r; }); }); }); }
  function scheme(p) {
    return p.ms.map(function (m) {
      var t = whole(esc(m[0])), words = m[1].map(function (h) { return esc(h[1]); }).filter(function (x, i, a) { return a.indexOf(x) === i; });
      words.forEach(function (x) { t = t.replace(x, '<mark>' + x + '</mark>'); });
      return '<li' + (words.length ? '' : ' class="w-other"') + '>' + t + '</li>';
    }).join('');
  }
  function draw() {
    var w = W[at], n = w.papers.length, p = w.papers[paper];
    var rows = w.rows.map(function (t, r) {
      var h = hits(w, r), c = h.filter(Boolean).length;
      return '<li class="w-row' + (2 * c < n ? ' w-few' : '') + (hidden && !shown[r] ? ' w-hid' : '') + '"><button class="w-tx" data-row="' + r + '"' + (hidden && !shown[r] ? ' aria-label="Show line ' + (r + 1) + '"' : ' tabindex="-1"') + '><span>' + rich(t) + '</span></button>' +
        '<span class="w-ds" aria-hidden="true">' + h.map(function (on, i) { return '<i class="' + (on ? 'on' : '') + (i === paper ? ' now' : '') + '"></i>'; }).join('') + '</span><span class="w-n"><b>' + c + '</b> of ' + n + '</span></li>';
    }).join('');
    $('#main').innerHTML =
      '<div class="w-wrap"><p class="trail"><a href="../student/dashboard.html?as=leo#star/' + w.star + '">' + w.topic + ' · ' + esc(w.idea) + '</a></p>' +
      '<h1>Words that keep earning marks</h1>' +
      '<div class="w-qs" role="group" aria-label="Question">' + W.map(function (x, i) { return '<button data-q="' + i + '" aria-pressed="' + (i === at) + '">' + esc(x.q) + '</button>'; }).join('') + '</div>' +
      '<div class="w-two"><section class="w-card w-all" style="--n:' + n + '"><header><h2>' + esc(w.q) + '</h2><button class="line w-hide" data-hide>' + (hidden ? 'Show the words' : 'Hide the words') + '</button></header>' +
      '<div class="w-ps"><span></span><span class="w-ds">' + w.papers.map(function (x, i) { var s = short(x.name).split(' '); return '<button data-p="' + i + '" aria-pressed="' + (i === paper) + '" aria-label="' + x.name + '">' + s[0] + '<br>' + s[1] + '</button>'; }).join('') + '</span><span class="w-n">Papers</span></div>' +
      '<ol>' + rows + '</ol>' +
      '<div class="w-no' + (hidden ? ' w-off' : '') + '"><h3>Doesn’t score</h3><ul>' + w.slips.map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ul></div></section>' +
      '<section class="w-card w-one"><header><h2>' + p.name + '</h2><span>Question ' + p.label + ' · ' + p.marks + ' marks</span></header><p class="w-ask">' + esc(p.q) + '</p>' + (hidden ? '' : '<h3>Mark scheme' + (p.any ? ': any ' + p.any : '') + '</h3><ul class="w-ms">' + scheme(p) + '</ul>') + '</section></div></div>';
    var q = $('.w-qs'), b = q.querySelector('[aria-pressed=true]'); q.scrollLeft = b.offsetLeft - (q.clientWidth - b.offsetWidth) / 2;     // on a phone the questions don't all fit
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'), d = b && b.dataset, f; if (!b) return;
    if (d.q) { at = +d.q; paper = 0; hidden = false; shown = {}; history.replaceState(null, '', '#' + W[at].key); f = '[data-q="' + d.q + '"]'; }
    else if (d.p) { paper = +d.p; f = '[data-p="' + d.p + '"]'; }
    else if ('hide' in d) { hidden = !hidden; shown = {}; f = '[data-hide]'; }
    else if (d.row && hidden) shown[d.row] = 1; else return;
    draw(); if (f) $(f).focus({ preventScroll: true });
  });
  $('#bar').innerHTML = Mock.bar(Mock.ALL, 'Exams', 'Leo'); draw();
})();
