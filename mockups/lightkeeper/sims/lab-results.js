/* Sends a lab's Check scores to the stars they prove (window.COSMOS_LAB). Every lab page loads this before its own script.
   A finished Check round is split by star and saved in the same list the Star checks use, so the star page shows it under
   "Your evidence". It counts exactly like a Star check (John, 23 Dec). It works because the labs and the website share one address; a lab hosted somewhere else would need
   to post its results to the website instead.

   COSMOS_LAB.fresh(prefix)            call before the lab reads its own saved work: a new demo student starts with a clean lab
   COSMOS_LAB.save(topic, answers)     topic: "radioactivity"; answers: [{star: "S55", ok: true}, ...] with ok = right first time;
                                       pt (the spec point, "P1.7") is optional: points with nothing right are saved as miss.
                                       id (the question, "S55-12" or "waves-BS3") is optional: saved as asked, so a missed question can come back
   Returns the rows it saved. */
window.COSMOS_LAB = (function(){
  var MIN = 3;   // a star needs at least this many questions in the round: one lucky answer isn't evidence
  var D = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"], MO = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  function key(topic){ return topic === "radioactivity" ? "lk-rad-results" : "lk-" + topic + "-results"; }   // same names as topic-views.js
  function fresh(prefix){
    try {
      var now = localStorage.getItem("lk-student") || "none", was = localStorage.getItem(prefix + "student");   // none = the site's own sample student
      if (now === was) return;
      if (was) Object.keys(localStorage).forEach(function(k){ if (k.indexOf(prefix) === 0 && k !== prefix + "sound") localStorage.removeItem(k); });
      localStorage.setItem(prefix + "student", now);
    } catch (e) {}
  }
  function save(topic, answers){
    var by = {}, d = new Date(), rows;
    answers.forEach(function(a){ if (!a.star) return; var r = by[a.star] = by[a.star] || {got: 0, of: 0}; r.of++; if (a.ok) r.got++; if (a.id) (r.asked = r.asked || []).push([a.id, a.ok ? 1 : 0]); if (a.pt) (r.pts = r.pts || {})[a.pt] = (r.pts && r.pts[a.pt]) || a.ok; });
    rows = Object.keys(by).filter(function(s){ return by[s].of >= MIN; }).sort().map(function(s){
      var miss = Object.keys(by[s].pts || {}).filter(function(p){ return !by[s].pts[p]; });
      var row = {t: d.getTime(), id: d.getTime() + "-" + Math.random().toString(36).slice(2, 7), star: s, kind: "Lab check", auto: true, got: by[s].got, of: by[s].of, date: D[d.getDay()] + " " + d.getDate() + " " + MO[d.getMonth()]};
      if (miss.length) row.miss = miss;
      if (by[s].asked) row.asked = by[s].asked;
      return row; });
    if (rows.length) try { localStorage.setItem(key(topic), JSON.stringify((JSON.parse(localStorage.getItem(key(topic))) || []).concat(rows))); } catch (e) { return []; }
    return rows;
  }
  return {fresh: fresh, save: save};
})();
