/* Made-up students for the teacher view. No real names or results. The same numbers come out every time. */
var TeacherDemo = (function () {
  'use strict';
  var DAY = 86400000, NOW = Date.UTC(2026, 11, 22, 4);
  function d(m, day) { return Date.UTC(2026, m - 1, day, 4); }
  var seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function near(p, spread) { return Math.max(0.03, Math.min(0.99, p + (rnd() + rnd() - 1) * spread)); }
  function marks(p, of) { return Math.max(0, Math.min(of, Math.round(of * near(p, 0.22)))); }

  // name, how strong (0 to 1), how much work (0 to 1), then topics that go differently
  var A = [['Amir', .62, .7], ['Beth', .58, .8], ['Callum', .44, .5], ['Dina', .7, .7, { 2: -.4 }], ['Ewan', .81, .6], ['Farah', .9, .8], ['Gabriel', .66, .5, { 6: -.28 }],
    ['Hana', .74, .7], ['Idris', .52, .5], ['Jess', .85, .7, { 3: -.3 }], ['Kai', .38, .7], ['Leila', .77, .5], ['Marcus', .6, .4], ['Nadia', .93, .9], ['Oscar', .48, .4, { 1: .2 }],
    ['Priya', .8, .8], ['Quinn', .57, .5], ['Rosa', .68, .6, { 4: .2 }], ['Sam', .34, .3], ['Tariq', .72, .6, { 5: -.3 }], ['Uma', .64, .7], ['Victor', .5, .5], ['Wei', .88, .7], ['Yasmin', .7, .5], ['Zac', .55, 0]];
  var B = [['Aaron', .7, .6], ['Bella', .55, .6], ['Chen', .86, .8], ['Daisy', .47, .5], ['Elias', .63, .5], ['Freya', .78, .7], ['Grace', .9, .8], ['Hugo', .42, .5], ['Isla', .73, .6], ['Jamal', .6, .6, { 2: -.25 }],
    ['Kira', .82, .7], ['Luca', .51, .4], ['Mei', .76, .7], ['Noah', .36, .5], ['Olive', .67, .6], ['Pablo', .58, .5], ['Ravi', .84, .6], ['Sofia', .71, .6], ['Theo', .45, .4], ['Vera', .8, .7], ['Will', .62, .5], ['Zara', .69, .6]];
  var HARD = { S28: -.34, S23: -.24, S29: -.22, S16: -.26, S19: -.2, S55: -.18, S48: -.3, S49: -.28, S10: -.24, S69: -.2, S77: -.24, S44: -.18, S80: -.3, S81: -.2, S31: -.14, S1: .12, S2: .12, S34: .12, S45: .14, S25: .14, S22: .1, S37: .1, S32: .1, S51: .1 };
  var CLASSES = [
    { id: '11B', taught: [1, 2, 3, 4, 5, 6, 7, 8], people: A, starts: { 1: d(9, 3), 4: d(9, 8), 3: d(9, 28), 2: d(10, 12), 5: d(9, 14), 6: d(11, 2), 7: d(11, 30), 8: d(12, 14) },
      exams: [{ name: 'Waves test', t: d(11, 10), topics: [3], per: 4 }, { name: 'Mock exam', t: d(11, 27), topics: [1, 4, 5, 6], per: 2.4 }, { name: 'Electricity test', t: d(12, 11), topics: [2], per: 3 }] },
    { id: '10A', taught: [1, 2, 3, 4], people: B, starts: { 1: d(9, 3), 4: d(10, 5), 2: d(11, 2), 3: d(12, 1) },
      exams: [{ name: 'Forces test', t: d(10, 16), topics: [1], per: 3 }, { name: 'Electricity test', t: d(12, 8), topics: [2], per: 3 }] }];

  // How sure these classes feel about each topic, whatever their scores: Forces to Astrophysics
  var FEEL = [0, .5, -.7, .6, .1, -.2, -.6, .3, .7];
  function build(stars) {
    var out = [];
    CLASSES.forEach(function (c) {
      c.people.forEach(function (p) {
        var s = { id: (c.id + '-' + p[0]).toLowerCase(), name: p[0], cls: c.id, target: Math.max(4, Math.min(9, Math.round(3 + p[1] * 6))), results: [], ratings: {} };
        var bias = (rnd() - .5) * 1.4, off = p[3] || {}, chance = {};
        stars.forEach(function (x) { chance[x.id] = near(p[1] + (off[x.t] || 0) + (HARD[x.id] || 0), .16); });
        c.exams.forEach(function (e) {
          stars.filter(function (x) { return e.topics.indexOf(x.t) >= 0; }).forEach(function (x, i) {
            var of = Math.floor(e.per) + (i % 3 ? 1 : 0) + (rnd() < .3 ? 2 : 0);
            s.results.push({ star: x.id, t: e.t, kind: 'Teacher exam', name: e.name, got: marks(chance[x.id] - .04, of), of: of });
          });
        });
        if (p[2]) stars.forEach(function (x) {
          if (c.taught.indexOf(x.t) < 0) return;
          var from = c.starts[x.t], room = NOW - DAY - from;
          if (rnd() < .3 + p[2] * .75) x.pts.forEach(function (q) { s.ratings[q] = Math.max(1, Math.min(5, Math.round(1 + chance[x.id] * 3.6 + bias + FEEL[x.t] + (rnd() - .5)))); });
          var n = Math.floor(rnd() * p[2] * 4.2 * (x.t === 8 ? .5 : 1));
          for (var i = 0; i < n; i++) {
            var check = rnd() < .55, of = check ? 5 + Math.floor(rnd() * 4) : 1 + Math.floor(rnd() * 4), grow = i * .05;
            s.results.push({ star: x.id, t: from + Math.floor(room * near(.55 + i * .12, .4) / DAY) * DAY, kind: check ? 'Star check' : 'Exam question', part: x.id + '-' + i, got: marks(chance[x.id] + grow, of), of: of, auto: true });
          }
        });
        script(s, stars);
        out.push(s);
      });
    });
    return out;
  }
  // The few students whose story has to be there
  function script(s, stars) {
    function add(star, t, got, of) { s.results.push({ star: star, t: t, kind: 'Star check', got: got, of: of, auto: true }); }
    function rate(topic, v) { stars.forEach(function (x) { if (x.t === topic) x.pts.forEach(function (q) { s.ratings[q] = v[x.id.length % v.length]; }); }); }
    function drop(test) { s.results = s.results.filter(function (r) { return !test(r); }); }
    var topic = {}; stars.forEach(function (x) { topic[x.id] = x.t; });
    if (s.name === 'Dina') { drop(function (r) { return topic[r.star] === 2 && r.auto && r.t > d(12, 11); }); rate(2, [4, 4]); add('S30', d(12, 21), 5, 6); }
    if (s.name === 'Beth') {        // low in the mock on Forces, then worked at it
      s.results.forEach(function (r) { if (r.name === 'Mock exam' && topic[r.star] === 1) r.got = Math.round(r.of * .42); });
      drop(function (r) { return r.auto && topic[r.star] === 1 && r.t > d(11, 27); });
      ['S4', 'S5', 'S7', 'S8', 'S10', 'S12'].forEach(function (x, i) { add(x, d(12, 5 + 3 * i > 21 ? 21 : 5 + 3 * i), i % 3 ? 5 : 4, 6); });
    }
    if (s.name === 'Kai') { drop(function (r) { return r.star === 'S28' && r.auto; }); [1, 1, 2, 1].forEach(function (g, i) { add('S28', d(12, 4 + 5 * i), g, 6); }); }
    if (s.name === 'Marcus') drop(function (r) { return r.auto && r.t > d(11, 30); });
    if (s.name === 'Leila') { drop(function (r) { return r.auto && topic[r.star] === 5 && r.t > d(11, 27); }); s.results.forEach(function (r) { if (r.name === 'Mock exam' && topic[r.star] === 5) r.got = Math.round(r.of * .8); }); ['S39', 'S40', 'S41', 'S44'].forEach(function (x, i) { add(x, d(12, 12 + 2 * i), 3, 6); }); }
    if (s.name === 'Theo') drop(function (r) { return r.auto && r.t > d(12, 4); });
  }
  return { NOW: NOW, CLASSES: CLASSES, build: build };
})();
if (typeof module !== 'undefined') module.exports = TeacherDemo;
