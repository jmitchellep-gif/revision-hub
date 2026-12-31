/* Made-up use of the website, for a made-up student: adds the activities, days and finished lessons the hub will send (docs/teacher-view.md, "Usage tab").
   It goes on the days they already have work, so the two tabs agree, and comes out the same every time. from = when time began to be recorded. Used by class-demo.js and hub/demo.html. */
function usageDemo(s, stars, from) {
  'use strict';
  var seed = 1, by = {}, topicOf = {}; stars.forEach(function (x) { topicOf[x.id] = x.t; });
  s.id.split('').forEach(function (c) { seed = (seed * 31 + c.charCodeAt(0)) % 2147483647; });
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  s.acts = []; s.days = []; s.learned = []; s.recorded = from;
  s.results.concat(s.core || []).forEach(function (r) { if (r.kind === 'Teacher exam') return; var d = new Date(r.t + 8 * 3600000).toISOString().slice(0, 10); (by[d] = by[d] || []).push(r); });
  Object.keys(by).sort().forEach(function (d) {
    var l = by[d], t = l[0].t, star = l[0].star, topic = topicOf[star] || 9, min = 0;
    function act(name, how, item) { s.acts.push({ t: t, act: name, how: how, topic: topic, star: '', item: item || '' }); }
    l.forEach(function (r) { min += r.kind === 'Star check' ? 8 : 2 * r.of; });
    if (rnd() < .3) { s.learned.push({ star: star, t: t }); min += 11; }
    if (t < from) return;
    if (rnd() < .4 && topic < 9) { act('Simulation', 'opened', star); min += 12; }
    if (rnd() < .25) { act('Flashcards', 'finished'); min += 6; }
    if (rnd() < .15) { act('Topic notes', 'opened'); min += 8; }
    if (rnd() < .1) { act('Practical', 'opened', 'density'); min += 7; }
    s.days.push({ d: d, min: Math.round(min * (.8 + rnd() * .4)), paper: rnd() < .12 ? 11 : 0 });
  });
  return s;
}
