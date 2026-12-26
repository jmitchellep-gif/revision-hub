/* Mock-ups only (John, 26 Dec 2026): the student website's top bar, drawn here so the two pages look as they would on the site. */
window.Mock = (function () {
  'use strict';
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  var LINKS = [['Home', '#home'], ['Map', '#map'], ['Exams', '#exams'], ['Resources', '#resources'], ['Plan', '#plan'], ['Confidence', '#results/conf'], ['My results', '#results']];
  function bar(show, on, name) {
    var site = '../student/dashboard.html?as=leo';
    return '<a class="brand" href="' + site + '#home"><span class="gal" aria-hidden="true"></span>Cosmos</a><nav class="nav" aria-label="Main">' +
      LINKS.filter(function (l) { return show.indexOf(l[0]) >= 0; }).map(function (l) { return '<a href="' + site + l[1] + '"' + (l[0] === on ? ' aria-current="page"' : '') + '>' + l[0] + '</a>'; }).join('') +
      '</nav><div class="me"><span class="who"><span class="wn">' + name + '</span><span class="d-av" aria-hidden="true">' + name.charAt(0) + '</span></span></div>';
  }
  return { esc: esc, bar: bar, ALL: LINKS.map(function (l) { return l[0]; }) };
})();
