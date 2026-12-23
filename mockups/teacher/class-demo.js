/* Made-up extras for the class page mock-up, added to demo-data.js: a course for each class, core skill results, and the gaps a real class has.
   Exam questions already save their part id and marks, and part-skills.js says which skill points each part tests, so real skill results have this shape. */
var ClassDemo = (function () {
  'use strict';
  var ROUTE = { '11B': '4PH1', '10A': '4SD0' }, SIZE = [19, 14, 6, 9], SHARE = [.39, .57, .7, 1], HARD = [.02, .06, -.12, -.16];
  var seed = 11;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function build() {
    var only = {}; LK_STARS_ALL.forEach(function (x) { if (x.route) only[x.id] = 1; });
    return TeacherDemo.build(LK_STARS_ALL).map(function (s) {
      s.route = ROUTE[s.cls];
      if (s.route === '4SD0') { s.results = s.results.filter(function (r) { return !only[r.star]; }); s.target = s.target + '-' + (s.target - (s.name.length % 2)); }
      if (s.name === 'Sam' || s.name === 'Will') s.results = s.results.filter(function (r) { return r.kind !== 'Teacher exam'; });     // away for every exam
      if (s.name === 'Idris' || s.name === 'Pablo') s.target = null;                                                                  // not entered yet
      s.skills = [];
      s.results.forEach(function (r) {
        if (r.kind !== 'Exam question') return;
        var x = rnd(), k = 0; while (x > SHARE[k]) k++;
        var p = Math.max(.05, Math.min(.98, r.got / r.of * .5 + .32 + HARD[k] + (rnd() - .5) * .3)), got = 0;
        for (var i = 0; i < r.of; i++) if (rnd() < p) got++;
        s.skills.push({ star: 'S' + (k + 1) + '.' + (1 + Math.floor(Math.pow(rnd(), 1.4) * SIZE[k])), t: r.t, kind: r.kind, got: got, of: r.of, auto: true });
      });
      return s;
    });
  }
  return { ROUTE: ROUTE, SIZE: SIZE, build: build };
})();
